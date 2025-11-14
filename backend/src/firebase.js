require('dotenv').config();
const admin = require('firebase-admin');

// Initialize Firebase Admin using GOOGLE_APPLICATION_CREDENTIALS
// Ensure env has FIREBASE_PROJECT_ID and FIREBASE_STORAGE_BUCKET configured
if (!admin.apps.length) {
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  });
}

const db = admin.firestore();
const bucket = admin.storage().bucket();

module.exports = { admin, db, bucket };
