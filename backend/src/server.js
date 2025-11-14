require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Select provider: 'firebase' or 'supabase'
const PROVIDER = (process.env.STORAGE_PROVIDER || 'firebase').toLowerCase();
let admin, db, bucket;
if (PROVIDER === 'firebase') {
  ({ admin, db, bucket } = require('./firebase'));
}
const { supabase } = require('./supabase');

const app = express();
const PORT = process.env.PORT || 4000;
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || '';

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'votesafe-backend', provider: PROVIDER, time: new Date().toISOString() });
});

// Multer memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// Basic validation
const ALLOWED_MIMES = new Set(['application/pdf', 'image/jpeg', 'image/png']);
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

// Upload a single document (field name: file)
// Body fields: sessionId (required), docId (e.g., 'aadhaar')
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    const { sessionId, docId } = req.body;
    if (!sessionId || !docId) {
      return res.status(400).json({ error: 'Missing sessionId or docId' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Missing file' });
    }

    if (!ALLOWED_MIMES.has(req.file.mimetype)) {
      return res.status(400).json({ error: 'Unsupported file type. Allowed: PDF, JPEG, PNG' });
    }
    if (req.file.size > MAX_SIZE) {
      return res.status(413).json({ error: 'File too large. Max 10MB' });
    }

    const ext = path.extname(req.file.originalname) || '';
    const serverFileName = `${docId}_${uuidv4()}${ext}`;

    if (PROVIDER === 'firebase') {
      const destPath = `documents/${sessionId}/${docId}/${serverFileName}`;
      const file = bucket.file(destPath);
      await file.save(req.file.buffer, {
        metadata: { contentType: req.file.mimetype },
        resumable: false,
        public: false,
        validation: 'crc32c',
      });

      await db
        .collection('sessions')
        .doc(sessionId)
        .collection('uploads')
        .doc(docId)
        .set({
          filePath: destPath,
          originalName: req.file.originalname,
          size: req.file.size,
          contentType: req.file.mimetype,
          uploadedAt: admin.firestore.FieldValue.serverTimestamp(),
        }, { merge: true });

      const [signedUrl] = await file.getSignedUrl({ action: 'read', expires: Date.now() + 60 * 60 * 1000 });
      return res.json({ ok: true, path: destPath, url: signedUrl });
    } else {
      // Supabase
      if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });
      const bucketName = process.env.SUPABASE_BUCKET || 'documents';
      const objectPath = `${sessionId}/${docId}/${serverFileName}`;
      const { error: upErr } = await supabase.storage.from(bucketName).upload(objectPath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });
      if (upErr) {
        console.error('Supabase upload error:', upErr);
        return res.status(500).json({ error: 'Upload failed' });
      }

      // Upsert metadata row (requires uploads table)
      const { error: metaErr } = await supabase.from('uploads').upsert({
        session_id: sessionId,
        doc_id: docId,
        file_path: objectPath,
        original_name: req.file.originalname,
        size: req.file.size,
        content_type: req.file.mimetype,
        uploaded_at: new Date().toISOString(),
      }, { onConflict: 'session_id,doc_id' });
      if (metaErr) {
        console.error('Supabase upsert meta error:', metaErr);
        return res.status(500).json({ error: 'Metadata write failed' });
      }

      const { data: signed, error: signErr } = await supabase.storage.from(bucketName).createSignedUrl(objectPath, 3600);
      if (signErr) {
        console.error('Supabase signed URL error:', signErr);
        return res.json({ ok: true, path: objectPath });
      }
      return res.json({ ok: true, path: objectPath, url: signed?.signedUrl });
    }
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Mark a submission as submitted for manual review
app.post('/api/submit-registration', async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'Missing sessionId' });

    if (PROVIDER === 'firebase') {
      await db.collection('sessions').doc(sessionId).set({
        status: 'submitted',
        submittedAt: admin.firestore.FieldValue.serverTimestamp(),
      }, { merge: true });
      return res.json({ ok: true, submitted: true });
    } else {
      if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });
      const { error: upsertErr } = await supabase
        .from('sessions')
        .upsert({ id: sessionId, status: 'submitted' }, { onConflict: 'id' });
      if (upsertErr) {
        console.error('Supabase session submit error:', upsertErr);
        return res.status(500).json({ error: 'Submit failed' });
      }
      return res.json({ ok: true, submitted: true });
    }
  } catch (err) {
    console.error('Submit error:', err);
    res.status(500).json({ error: 'Submit failed' });
  }
});

// Get session status (and voter id if available)
app.get('/api/session-status', async (req, res) => {
  try {
    const { sessionId } = req.query;
    if (!sessionId || typeof sessionId !== 'string') return res.status(400).json({ error: 'Missing sessionId' });

    if (PROVIDER === 'firebase') {
      const doc = await db.collection('sessions').doc(sessionId).get();
      const data = doc.exists ? doc.data() : {};
      return res.json({ ok: true, data: { id: sessionId, ...data } });
    } else {
      if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });
      const { data, error } = await supabase
        .from('sessions')
        .select('*')
        .eq('id', sessionId)
        .maybeSingle();
      if (error) {
        console.error('Supabase session status error:', error);
        return res.status(500).json({ error: 'Status fetch failed' });
      }
      return res.json({ ok: true, data });
    }
  } catch (err) {
    console.error('Status error:', err);
    res.status(500).json({ error: 'Status fetch failed' });
  }
});

// Verify uploaded documents (demo simulation)
// Body: { sessionId: string }
app.post('/api/verify', async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) {
      return res.status(400).json({ error: 'Missing sessionId' });
    }

    if (PROVIDER === 'firebase') {
      const uploadsSnap = await db
        .collection('sessions')
        .doc(sessionId)
        .collection('uploads')
        .get();

      if (uploadsSnap.empty) {
        return res.status(400).json({ error: 'No documents uploaded' });
      }

      const batch = db.batch();
      uploadsSnap.docs.forEach((d) => {
        batch.set(d.ref, { verified: true, verifiedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
      });
      await batch.commit();

      await db.collection('sessions').doc(sessionId).set({
        status: 'verified',
        verifiedAt: admin.firestore.FieldValue.serverTimestamp(),
      }, { merge: true });

      return res.json({ ok: true, verified: true });
    } else {
      if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });
      const { data: rows, error: selErr } = await supabase
        .from('uploads')
        .select('id')
        .eq('session_id', sessionId);
      if (selErr) {
        console.error('Supabase select error:', selErr);
        return res.status(500).json({ error: 'Verification failed' });
      }
      if (!rows || rows.length === 0) {
        return res.status(400).json({ error: 'No documents uploaded' });
      }

      const { error: updErr } = await supabase
        .from('uploads')
        .update({ verified: true, verified_at: new Date().toISOString() })
        .eq('session_id', sessionId);
      if (updErr) {
        console.error('Supabase update error:', updErr);
        return res.status(500).json({ error: 'Verification failed' });
      }

      const { error: upsertErr } = await supabase
        .from('sessions')
        .upsert({ id: sessionId, status: 'verified', verified_at: new Date().toISOString() }, { onConflict: 'id' });
      if (upsertErr) {
        console.error('Supabase session upsert error:', upsertErr);
        return res.status(500).json({ error: 'Verification failed' });
      }

      return res.json({ ok: true, verified: true });
    }
  } catch (err) {
    console.error('Verify error:', err);
    res.status(500).json({ error: 'Verification failed' });
  }
});

// Generate voter ID (demo generation)
// Body: { sessionId: string }
app.post('/api/generate-voter-id', async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'Missing sessionId' });

    const prefix = 'VOT';
    const rnd = () => Math.random().toString(36).substring(2, 6).toUpperCase();
    const voterId = `${prefix}-${rnd()}-${rnd()}-${rnd()}`;

    if (PROVIDER === 'firebase') {
      const doc = await db.collection('sessions').doc(sessionId).get();
      const status = doc.exists ? doc.data()?.status : undefined;
      if (status !== 'approved') {
        return res.status(403).json({ error: 'Not approved. Admin approval required.' });
      }
      await db.collection('sessions').doc(sessionId).set({
        voterId,
        voterGeneratedAt: admin.firestore.FieldValue.serverTimestamp(),
      }, { merge: true });
      return res.json({ ok: true, voterId });
    } else {
      if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });
      const { data: sess, error: selErr } = await supabase
        .from('sessions')
        .select('status')
        .eq('id', sessionId)
        .maybeSingle();
      if (selErr) {
        console.error('Supabase session fetch error:', selErr);
        return res.status(500).json({ error: 'Failed to generate voter id' });
      }
      if (!sess || sess.status !== 'approved') {
        return res.status(403).json({ error: 'Not approved. Admin approval required.' });
      }
      const { error: upsertErr } = await supabase
        .from('sessions')
        .upsert({ id: sessionId, voter_id: voterId, voter_generated_at: new Date().toISOString() }, { onConflict: 'id' });
      if (upsertErr) {
        console.error('Supabase session upsert error:', upsertErr);
        return res.status(500).json({ error: 'Failed to generate voter id' });
      }
      return res.json({ ok: true, voterId });
    }
  } catch (err) {
    console.error('Generate voter id error:', err);
    res.status(500).json({ error: 'Failed to generate voter id' });
  }
});

// Admin approval endpoint
app.post('/api/admin/approve', async (req, res) => {
  try {
    const adminKey = req.header('x-admin-key');
    if (!ADMIN_API_KEY || adminKey !== ADMIN_API_KEY) return res.status(401).json({ error: 'Unauthorized' });
    const { sessionId } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'Missing sessionId' });

    const prefix = 'VOT';
    const rnd = () => Math.random().toString(36).substring(2, 6).toUpperCase();
    const voterId = `${prefix}-${rnd()}-${rnd()}-${rnd()}`;

    if (PROVIDER === 'firebase') {
      await db.collection('sessions').doc(sessionId).set({ status: 'approved' }, { merge: true });
      await db.collection('sessions').doc(sessionId).set({
        voterId,
        voterGeneratedAt: admin.firestore.FieldValue.serverTimestamp(),
      }, { merge: true });
      return res.json({ ok: true, voterId });
    } else {
      if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });
      const { error: upsertStatusErr } = await supabase
        .from('sessions')
        .upsert({ id: sessionId, status: 'approved' }, { onConflict: 'id' });
      if (upsertStatusErr) {
        console.error('Supabase approve status error:', upsertStatusErr);
        return res.status(500).json({ error: 'Approval failed' });
      }
      const { error: upsertVoterErr } = await supabase
        .from('sessions')
        .upsert({ id: sessionId, voter_id: voterId, voter_generated_at: new Date().toISOString() }, { onConflict: 'id' });
      if (upsertVoterErr) {
        console.error('Supabase approve voterId error:', upsertVoterErr);
        return res.status(500).json({ error: 'Approval failed' });
      }
      return res.json({ ok: true, voterId });
    }
  } catch (err) {
    console.error('Admin approve error:', err);
    res.status(500).json({ error: 'Approval failed' });
  }
});

// Admin rejection endpoint
app.post('/api/admin/reject', async (req, res) => {
  try {
    const adminKey = req.header('x-admin-key');
    if (!ADMIN_API_KEY || adminKey !== ADMIN_API_KEY) return res.status(401).json({ error: 'Unauthorized' });
    const { sessionId } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'Missing sessionId' });

    if (PROVIDER === 'firebase') {
      await db.collection('sessions').doc(sessionId).set({ status: 'rejected' }, { merge: true });
      return res.json({ ok: true, rejected: true });
    } else {
      if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });
      const { error: upsertErr } = await supabase
        .from('sessions')
        .upsert({ id: sessionId, status: 'rejected' }, { onConflict: 'id' });
      if (upsertErr) {
        console.error('Supabase reject error:', upsertErr);
        return res.status(500).json({ error: 'Reject failed' });
      }
      return res.json({ ok: true, rejected: true });
    }
  } catch (err) {
    console.error('Admin reject error:', err);
    res.status(500).json({ error: 'Reject failed' });
  }
});

app.listen(PORT, () => {
  console.log(`[votesafe-backend] listening on http://localhost:${PORT}`);
});
