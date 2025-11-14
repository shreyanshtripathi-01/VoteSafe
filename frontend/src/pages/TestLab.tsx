import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

import {
  Cpu,
  ListPlus,
  Shuffle,
  Trash2,
  ArrowRight,
  Layers,
  Network,
  ShieldCheck,
  Hash,
  Database,
  Server,
  Plus,
  Minus,
} from 'lucide-react';

type BlockchainBlock = {
  index: number;
  data: string;
  nonce: number;
  prevHash: string;
  hash: string;
};

const randomValue = () => Math.floor(Math.random() * 90) + 10;

const pseudoHash = (input: string) => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }

  const parts: string[] = [];
  let value = hash >>> 0;
  for (let i = 0; i < 8; i += 1) {
    value = Math.imul(value ^ (i * 0x9e3779b9), 0x85ebca6b) >>> 0;
    parts.push(value.toString(16).padStart(8, '0'));
  }
  return parts.join('').slice(0, 64);
};

const computeMerkle = (values: string[]) => {
  const leaves = values.map((value) => pseudoHash(value));
  const parents: string[][] = [leaves];

  while (parents[parents.length - 1].length > 1) {
    const current = parents[parents.length - 1];
    const next: string[] = [];
    for (let i = 0; i < current.length; i += 2) {
      const left = current[i];
      const right = current[i + 1] ?? current[i];
      next.push(pseudoHash(`${left}${right}`));
    }
    parents.push(next);
  }

  return {
    levels: parents,
    root: parents[parents.length - 1][0] ?? leaves[0] ?? '',
  };
};

const blockchainSamples = [
  'Precinct tally batch',
  'Ward turnout summary',
  'District certification digest',
  'Postal ballot reconciliation',
  'Audit trail notarisation',
];

const createBlock = (index: number, prevHash: string, payload: string): BlockchainBlock => {
  const nonce = Math.floor(Math.random() * 9000) + 1000;
  const hash = pseudoHash(`${index}|${prevHash}|${payload}|${nonce}`);
  return { index, data: payload, nonce, prevHash, hash };
};

const initialChain = (): BlockchainBlock[] => {
  const genesis = createBlock(0, '0'.repeat(64), 'Genesis: election bootstrap');
  const block1 = createBlock(1, genesis.hash, 'Voter registry sealed snapshot');
  const block2 = createBlock(2, block1.hash, 'Live voting window digest');
  return [genesis, block1, block2];
};

const treeNodes = [
  { id: 1, label: 'Root Integrity', description: 'Election seed & keys', col: 2, row: 1 },
  { id: 2, label: 'Eligibility Proof', description: 'KYC & citizen checks', col: 1, row: 2 },
  { id: 3, label: 'Vote Cryptography', description: 'Ballot encryption', col: 3, row: 2 },
  { id: 4, label: 'District Filters', description: 'Geo validation', col: 1, row: 3 },
  { id: 5, label: 'Fraud Screen', description: 'Duplicate guard', col: 2, row: 3 },
  { id: 6, label: 'Signature Proofs', description: 'Key challenge', col: 3, row: 3 },
  { id: 7, label: 'Audit Sync', description: 'Ledger witness', col: 4, row: 3 },
];

const treeTraversalOrder = [1, 2, 4, 5, 3, 6, 7];

const merkleLeavesBase = ['Vote #531', 'Vote #784', 'Vote #812', 'Vote #990'];

const shaSamples = [
  { label: 'Vote payload', input: '{"session":"SID-9F22","ballot":"Candidate A","nonce":8721}' },
  { label: 'Vote payload +1', input: '{"session":"SID-9F22","ballot":"Candidate B","nonce":8721}' },
  { label: 'Vote payload new nonce', input: '{"session":"SID-9F22","ballot":"Candidate A","nonce":8722}' },
];

const hashTableSize = 8;
const defaultHashKeys = ['SID-7210', 'SID-8433', 'SID-9021', 'SID-4408', 'SID-1205', 'SID-3309', 'SID-5512'];

const hashBucket = (key: string) => {
  let total = 0;
  for (let i = 0; i < key.length; i += 1) {
    total += key.charCodeAt(i);
  }
  return total % hashTableSize;
};

const formatHash = (hash: string) => `${hash.slice(0, 6)}··${hash.slice(-6)}`;

const TestLab = () => {
  // Array structure
  const [arrayValues, setArrayValues] = useState<number[]>([randomValue(), randomValue(), randomValue(), randomValue()]);
  const [arrayPointer, setArrayPointer] = useState(0);
  const [arrayAuto, setArrayAuto] = useState(false);

  // Linked list pipeline
  const linkedStages = ['Session Created', 'Eligibility Verified', 'Docs Approved', 'Ballot Released', 'Receipt Generated', 'Ledger Anchored'];
  const [linkedNodes, setLinkedNodes] = useState<string[]>(linkedStages.slice(0, 4));
  const [linkedPointer, setLinkedPointer] = useState(0);

  // Queue + stack
  const [queueItems, setQueueItems] = useState<string[]>(['Ward-11 batch', 'Ward-03 batch', 'Ward-22 batch']);
  const [queueCounter, setQueueCounter] = useState(24);
  const [stackItems, setStackItems] = useState<string[]>(['Sealed Vote', 'Ballot Signature']);

  // Tree traversal
  const [treeStep, setTreeStep] = useState(0);

  // Merkle tree toggle
  const [merkleTamper, setMerkleTamper] = useState(false);

  // Blockchain chain
  const [chain, setChain] = useState<BlockchainBlock[]>(initialChain);
  const [tamperChain, setTamperChain] = useState(false);

  // SHA-256 demo
  const [shaIndex, setShaIndex] = useState(0);
  const [customInput, setCustomInput] = useState('{"session":"SID-5021","ballot":"Candidate C","nonce":7784}');

  // Hash table demo
  const [tableKeys, setTableKeys] = useState<string[]>(defaultHashKeys.slice(0, 5));

  useEffect(() => {
    if (!arrayAuto || arrayValues.length === 0) return undefined;
    const timer = setInterval(() => {
      setArrayPointer((prev) => (prev + 1) % arrayValues.length);
    }, 1200);
    return () => clearInterval(timer);
  }, [arrayAuto, arrayValues.length]);

  useEffect(() => {
    if (arrayValues.length === 0) {
      setArrayValues([randomValue()]);
      setArrayPointer(0);
      return;
    }
    setArrayPointer((prev) => Math.min(prev, arrayValues.length - 1));
  }, [arrayValues]);

  useEffect(() => {
    setLinkedPointer((prev) => Math.min(prev, linkedNodes.length - 1));
  }, [linkedNodes]);

  const handleArrayPush = () => {
    setArrayValues((values) => [...values, randomValue()]);
  };

  const handleArrayPop = () => {
    setArrayValues((values) => (values.length > 1 ? values.slice(0, -1) : values));
  };

  const handleArrayInsert = () => {
    setArrayValues((values) => {
      const next = [...values];
      next.splice(arrayPointer + 1, 0, randomValue());
      return next;
    });
    setArrayPointer((prev) => Math.min(prev + 1, arrayValues.length));
  };

  const handleArrayDelete = () => {
    setArrayValues((values) => {
      if (values.length <= 1) return values;
      const next = [...values];
      next.splice(arrayPointer, 1);
      const nextPointer = Math.max(0, Math.min(arrayPointer, next.length - 1));
      setArrayPointer(nextPointer);
      return next;
    });
  };

  const handleLinkedExtend = () => {
    setLinkedNodes((nodes) => {
      if (nodes.length >= linkedStages.length) return nodes;
      return [...nodes, linkedStages[nodes.length]];
    });
  };

  const handleLinkedTrim = () => {
    setLinkedNodes((nodes) => (nodes.length > 1 ? nodes.slice(0, -1) : nodes));
  };

  const handleLinkedAdvance = () => {
    setLinkedPointer((prev) => (prev + 1) % linkedNodes.length);
  };

  const handleLinkedReset = () => {
    setLinkedPointer(0);
  };

  const handleEnqueue = () => {
    setQueueItems((items) => [...items, `Ward-${queueCounter.toString().padStart(2, '0')} batch`]);
    setQueueCounter((count) => count + 1);
  };

  const handleDequeue = () => {
    setQueueItems((items) => (items.length ? items.slice(1) : items));
  };

  const handleStackPush = () => {
    setStackItems((items) => [...items, `Audit Step ${items.length + 1}`]);
  };

  const handleStackPop = () => {
    setStackItems((items) => (items.length ? items.slice(0, -1) : items));
  };

  const visitedTreeNodes = useMemo(() => new Set(treeTraversalOrder.slice(0, treeStep + 1)), [treeStep]);

  const merkleLeaves = useMemo(
    () => (merkleTamper ? [...merkleLeavesBase.slice(0, 3), 'Vote #990 (edited)'] : merkleLeavesBase),
    [merkleTamper],
  );

  const baseMerkleRoot = useMemo(() => computeMerkle(merkleLeavesBase).root, []);
  const currentMerkle = useMemo(() => computeMerkle(merkleLeaves), [merkleLeaves]);
  const merkleValid = currentMerkle.root === baseMerkleRoot;

  const displayChain = useMemo(() => {
    if (!tamperChain) return chain;
    return chain.map((block, idx) => {
      if (idx !== 1) return block;
      const alteredData = `${block.data} (tampered)`;
      return {
        ...block,
        data: alteredData,
        hash: pseudoHash(`${block.index}|${block.prevHash}|${alteredData}|${block.nonce}`),
      };
    });
  }, [chain, tamperChain]);

  const chainAnalysis = useMemo(
    () =>
      displayChain.map((block, idx) => {
        const expectedPrev = idx === 0 ? '0'.repeat(64) : displayChain[idx - 1].hash;
        const prevOk = block.prevHash === expectedPrev;
        const recalculated = pseudoHash(`${block.index}|${expectedPrev}|${block.data}|${block.nonce}`);
        const hashOk = block.hash === recalculated;
        return {
          prevOk,
          hashOk,
          valid: prevOk && hashOk,
        };
      }),
    [displayChain],
  );

  const activeShaSample = shaSamples[shaIndex];
  const sampleHash = useMemo(() => pseudoHash(activeShaSample.input), [activeShaSample]);
  const customHash = useMemo(() => pseudoHash(customInput), [customInput]);

  const hashBuckets = useMemo(() => {
    const buckets: string[][] = Array.from({ length: hashTableSize }, () => []);
    tableKeys.forEach((key) => {
      buckets[hashBucket(key)].push(key);
    });
    return buckets;
  }, [tableKeys]);

  const handleAddKey = () => {
    const newKey = `SID-${(Math.floor(Math.random() * 9000) + 1000).toString().padStart(4, '0')}`;
    setTableKeys((keys) => [...keys, newKey]);
  };

  const handleRemoveKey = () => {
    setTableKeys((keys) => (keys.length ? keys.slice(0, -1) : keys));
  };

  const handleAppendBlock = () => {
    setChain((current) => {
      const last = current[current.length - 1];
      const nextPayload = blockchainSamples[current.length % blockchainSamples.length];
      const nextBlock = createBlock(current.length, last.hash, nextPayload);
      return [...current, nextBlock];
    });
  };

  const handleResetChain = () => {
    setChain(initialChain());
    setTamperChain(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-blue-50 via-sky-50 to-emerald-50 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,_189,_248,_0.12),_transparent_60%)]" />
        <div className="absolute bottom-20 right-20 h-52 w-52 rounded-full bg-gradient-to-tr from-blue-200/40 to-emerald-200/30 blur-3xl" />
        <div className="absolute top-16 left-16 h-40 w-40 rounded-full bg-gradient-to-tr from-cyan-200/40 to-blue-200/30 blur-2xl" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/50 bg-white/60 p-10 shadow-2xl backdrop-blur-xl"
        >
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-emerald-500 p-3 shadow-xl">
                <Cpu className="h-10 w-10 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-black text-slate-900">VoteSafe Data Structure Lab</h1>
                <p className="mt-2 max-w-2xl text-lg text-slate-600">
                  Explore how core data structures keep the platform secure — from buffering votes and validating pipelines to
                  hashing, Merkle proofs, and ledger anchoring.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Array Playground */}
            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-blue-100/60">
              <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600">
                    <ListPlus className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-500">Array Buffer</p>
                    <h2 className="text-2xl font-bold text-slate-800">Vote Intake Operations</h2>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <button
                    onClick={() => setArrayAuto((prev) => !prev)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2 shadow-md transition ${
                      arrayAuto ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 ring-1 ring-blue-200'
                    }`}
                  >
                    <Shuffle className="h-4 w-4" />
                    Traverse
                  </button>
                  <button
                    onClick={handleArrayPush}
                    className="flex items-center gap-2 rounded-xl bg-green-500 px-3 py-2 text-white shadow-md"
                  >
                    <Plus className="h-4 w-4" />
                    Push
                  </button>
                  <button
                    onClick={handleArrayPop}
                    className="flex items-center gap-2 rounded-xl bg-red-500 px-3 py-2 text-white shadow-md"
                  >
                    <Minus className="h-4 w-4" />
                    Pop
                  </button>
                  <button
                    onClick={handleArrayInsert}
                    className="hidden items-center gap-2 rounded-xl bg-indigo-500 px-3 py-2 text-white shadow-md lg:flex"
                  >
                    <Plus className="h-4 w-4" />
                    Insert
                  </button>
                  <button
                    onClick={handleArrayDelete}
                    className="hidden items-center gap-2 rounded-xl bg-slate-200 px-3 py-2 text-slate-700 shadow-inner lg:flex"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </header>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {arrayValues.map((value, idx) => (
                    <motion.div
                      key={`arr-${idx}-${value}`}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`relative rounded-2xl border-2 p-4 text-center shadow-lg transition ${
                        idx === arrayPointer
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-800'
                      }`}
                    >
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">index {idx}</span>
                      <div className="mt-2 text-2xl font-bold">{value}</div>
                      {idx === arrayPointer && (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-xl"
                        >
                          Pointer
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </div>
                <p className="rounded-2xl bg-slate-50/70 p-4 text-sm text-slate-600">
                  Arrays buffer incoming votes. We support sequential traversal plus push, pop, insert, and delete to simulate
                  dynamic batches without losing ordering guarantees.
                </p>
              </div>
            </section>

            {/* Linked list */}
            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-emerald-100/60">
              <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-500">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-emerald-500">Linked Pipeline</p>
                    <h2 className="text-2xl font-bold text-slate-800">Sequential Verification Stages</h2>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <button
                    onClick={handleLinkedAdvance}
                    className="rounded-xl bg-emerald-500 px-3 py-2 text-white shadow-md"
                  >
                    Advance
                  </button>
                  <button
                    onClick={handleLinkedReset}
                    className="rounded-xl bg-white px-3 py-2 text-emerald-600 shadow-inner ring-1 ring-emerald-100"
                  >
                    Reset
                  </button>
                  <button
                    onClick={handleLinkedExtend}
                    className="hidden rounded-xl bg-emerald-600 px-3 py-2 text-white shadow-md sm:block"
                  >
                    Add node
                  </button>
                  <button
                    onClick={handleLinkedTrim}
                    className="hidden rounded-xl bg-emerald-100 px-3 py-2 text-emerald-600 shadow-inner sm:block"
                  >
                    Trim tail
                  </button>
                </div>
              </header>

              <div className="space-y-6">
                <div className="relative flex flex-wrap items-center justify-center gap-4 rounded-3xl bg-gradient-to-r from-emerald-50 via-white to-blue-50 p-6">
                  {linkedNodes.map((label, idx) => {
                    const active = idx === linkedPointer;
                    return (
                      <motion.div
                        key={`linked-${label}`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`relative flex h-28 w-48 flex-col justify-center gap-2 rounded-2xl border bg-white/90 p-4 text-center shadow-md transition ${
                          active ? 'border-emerald-400 shadow-emerald-100' : 'border-emerald-100'
                        }`}
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-emerald-400">step {idx + 1}</span>
                        <span className="text-lg font-semibold text-slate-800">{label}</span>
                        {idx < linkedNodes.length - 1 && (
                          <span className="absolute -right-6 top-1/2 hidden -translate-y-1/2 text-emerald-500 md:block">➜</span>
                        )}
                        {active && (
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-xl"
                          >
                            Current
                          </motion.span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
                <p className="rounded-2xl bg-emerald-50/70 p-4 text-sm text-emerald-700">
                  Each node locks in one verification checkpoint. Linked traversal demonstrates how a ballot progresses only when
                  every stage clears integrity checks.
                </p>
              </div>
            </section>

            {/* Queue & Stack */}
            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-blue-100/60">
              <header className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600">
                  <ArrowRight className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-500">Queue</p>
                  <h2 className="text-2xl font-bold text-slate-800">Batch Ingestion</h2>
                </div>
              </header>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <button onClick={handleEnqueue} className="flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-white shadow-md">
                    <Plus className="h-4 w-4" />
                    Enqueue
                  </button>
                  <button
                    onClick={handleDequeue}
                    className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-blue-600 shadow-inner ring-1 ring-blue-200"
                  >
                    <Minus className="h-4 w-4" />
                    Dequeue
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {queueItems.map((item, idx) => (
                    <span
                      key={`queue-${item}`}
                      className={`rounded-2xl px-4 py-2 text-sm font-semibold shadow ${
                        idx === 0 ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                  {!queueItems.length && <span className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-500">Queue empty</span>}
                </div>
                <p className="text-sm text-slate-600">FIFO ensures fairness — the first batch submitted is the first batch verified.</p>
              </div>
            </section>

            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-purple-100/60">
              <header className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-purple-500/10 p-3 text-purple-600">
                  <Layers className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-purple-500">Stack</p>
                  <h2 className="text-2xl font-bold text-slate-800">Last-In First-Out Checks</h2>
                </div>
              </header>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <button onClick={handleStackPush} className="flex items-center gap-2 rounded-xl bg-purple-600 px-3 py-2 text-white shadow-md">
                    <Plus className="h-4 w-4" />
                    Push
                  </button>
                  <button
                    onClick={handleStackPop}
                    className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-purple-600 shadow-inner ring-1 ring-purple-200"
                  >
                    <Minus className="h-4 w-4" />
                    Pop
                  </button>
                </div>
                <div className="flex flex-col-reverse gap-2">
                  {stackItems.map((item, idx) => (
                    <span
                      key={`stack-${item}`}
                      className={`rounded-2xl px-4 py-2 text-sm font-semibold shadow ${
                        idx === stackItems.length - 1 ? 'bg-purple-600 text-white' : 'bg-purple-50 text-purple-700'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                  {!stackItems.length && <span className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-500">Stack empty</span>}
                </div>
                <p className="text-sm text-slate-600">Stacks model nested validations — the latest security challenge must resolve before earlier layers unwind.</p>
              </div>
            </section>

            {/* Tree traversal */}
            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-cyan-100/60">
              <header className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-600">
                  <Network className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-cyan-500">Decision Tree</p>
                  <h2 className="text-2xl font-bold text-slate-800">Security Gateways</h2>
                </div>
              </header>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-6">
                  {treeNodes.map((node) => {
                    const visited = visitedTreeNodes.has(node.id);
                    return (
                      <div
                        key={node.id}
                        className={`col-span-2 flex flex-col gap-2 rounded-2xl border p-4 shadow-inner transition ${
                          visited ? 'border-cyan-500 bg-cyan-50 text-cyan-700' : 'border-slate-200 bg-white text-slate-700'
                        }`}
                        style={{ gridColumn: `${node.col} / span 2`, gridRow: node.row }}
                      >
                        <span className="text-xs font-semibold uppercase tracking-widest">{node.label}</span>
                        <p className="text-sm">{node.description}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setTreeStep((prev) => Math.min(prev + 1, treeTraversalOrder.length - 1))}
                    className="rounded-xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md"
                  >
                    Next check
                  </button>
                  <button
                    onClick={() => setTreeStep(0)}
                    className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-cyan-600 shadow-inner ring-1 ring-cyan-200"
                  >
                    Reset
                  </button>
                  <span className="text-sm text-slate-600">
                    Traversal: {treeTraversalOrder.slice(0, treeStep + 1).map((id) => `N${id}`).join(' → ')}
                  </span>
                </div>
              </div>
            </section>

            {/* Merkle & blockchain */}
            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-green-100/60">
              <header className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-green-500/10 p-3 text-green-600">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-green-500">Merkle Tree</p>
                  <h2 className="text-2xl font-bold text-slate-800">Proof of Inclusion</h2>
                </div>
              </header>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  {merkleLeaves.map((leaf, idx) => (
                    <div
                      key={`leaf-${leaf}`}
                      className={`rounded-2xl border px-4 py-2 text-xs font-semibold shadow ${
                        idx === merkleLeaves.length - 1 && merkleTamper ? 'border-red-500 bg-red-50 text-red-600' : 'border-green-200 bg-green-50 text-green-700'
                      }`}
                    >
                      {leaf}
                    </div>
                  ))}
                </div>
                <div className="grid gap-2">
                  {currentMerkle.levels.map((level, levelIdx) => (
                    <div key={`level-${levelIdx}`} className="flex flex-wrap gap-2">
                      {level.map((hashValue, idx) => (
                        <span
                          key={`node-${levelIdx}-${idx}`}
                          className="rounded-xl bg-slate-900/90 px-3 py-2 text-xs font-mono text-blue-100"
                        >
                          {formatHash(hashValue)}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-green-50/80 p-4 text-sm font-semibold">
                  <span>Root: {formatHash(currentMerkle.root)}</span>
                  <span className={merkleValid ? 'text-green-600' : 'text-red-600'}>
                    {merkleValid ? 'Tree intact' : 'Integrity broken'}
                  </span>
                  <button
                    onClick={() => setMerkleTamper((prev) => !prev)}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold shadow ${
                      merkleTamper ? 'bg-red-500 text-white' : 'bg-white text-green-600 ring-1 ring-green-200'
                    }`}
                  >
                    {merkleTamper ? 'Undo tamper' : 'Tamper leaf'}
                  </button>
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-slate-100/60">
              <header className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-slate-500/10 p-3 text-slate-600">
                  <Server className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Blockchain</p>
                  <h2 className="text-2xl font-bold text-slate-800">Immutable Ledger Blocks</h2>
                </div>
              </header>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  {displayChain.map((block, idx) => (
                    <div
                      key={`block-${block.index}`}
                      className={`flex min-w-[220px] flex-1 flex-col gap-2 rounded-2xl border p-4 shadow ${
                        chainAnalysis[idx]?.valid ? 'border-slate-200 bg-white' : 'border-red-400 bg-red-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
                        <span>Block {block.index}</span>
                        <span>Nonce {block.nonce}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-800">{block.data}</p>
                      <span className="text-[10px] font-mono text-slate-500">Prev: {formatHash(block.prevHash)}</span>
                      <span className="text-[10px] font-mono text-slate-500">Hash: {formatHash(block.hash)}</span>
                      <span className={`text-xs font-semibold ${chainAnalysis[idx]?.valid ? 'text-green-600' : 'text-red-600'}`}>
                        {chainAnalysis[idx]?.valid ? 'Valid linkage' : 'Broken linkage'}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                  <button onClick={handleAppendBlock} className="rounded-xl bg-slate-900 px-3 py-2 text-white shadow-md">
                    Append block
                  </button>
                  <button
                    onClick={() => setTamperChain((prev) => !prev)}
                    className={`rounded-xl px-3 py-2 shadow-inner ${
                      tamperChain ? 'bg-red-500 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200'
                    }`}
                  >
                    {tamperChain ? 'Undo tamper' : 'Tamper block #1'}
                  </button>
                  <button
                    onClick={handleResetChain}
                    className="rounded-xl bg-white px-3 py-2 text-slate-600 shadow-inner ring-1 ring-slate-200"
                  >
                    Reset chain
                  </button>
                </div>
              </div>
            </section>

            {/* SHA-256 & Hash table */}
            <section className="rounded-3xl bg-slate-900 text-slate-50 shadow-2xl">
              <div className="rounded-t-3xl bg-gradient-to-r from-slate-800 to-slate-900 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-blue-400">SHA-256 Playground</p>
                    <h3 className="mt-2 text-2xl font-bold">Avalanche Effect</h3>
                  </div>
                  <Hash className="h-6 w-6 text-blue-400" />
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-blue-200">{activeShaSample.label}</span>
                  <div className="flex gap-2 text-xs font-semibold">
                    <button
                      onClick={() => setShaIndex((idx) => (idx === 0 ? shaSamples.length - 1 : idx - 1))}
                      className="rounded-lg bg-slate-800/80 px-3 py-2 text-blue-200"
                    >
                      Prev
                    </button>
                    <button
                      onClick={() => setShaIndex((idx) => (idx + 1) % shaSamples.length)}
                      className="rounded-lg bg-blue-500 px-3 py-2 text-white"
                    >
                      Next
                    </button>
                  </div>
                </div>
                <code className="block rounded-2xl bg-slate-800/80 p-3 text-xs text-blue-100">
                  {activeShaSample.input}
                </code>
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-blue-400">256-bit hash</p>
                  <p className="mt-2 break-all rounded-2xl bg-slate-800/60 p-3 font-mono text-sm text-blue-100">{sampleHash}</p>
                </div>
                <div className="grid grid-cols-8 gap-2">
                  {sampleHash.slice(0, 32).split('').map((char, idx) => (
                    <motion.span key={`sample-${idx}`} whileHover={{ scale: 1.1 }} className="flex h-10 items-center justify-center rounded-lg bg-slate-800/80 text-sm font-semibold text-blue-200">
                      {char}
                    </motion.span>
                  ))}
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.35em] text-blue-400">Try your payload</label>
                  <textarea
                    value={customInput}
                    onChange={(event) => setCustomInput(event.target.value)}
                    className="h-24 w-full rounded-2xl bg-slate-800/80 p-3 text-xs text-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <p className="rounded-xl bg-slate-800/80 p-3 text-xs font-mono text-blue-100">{customHash}</p>
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-amber-100/60">
              <header className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-amber-500/10 p-3 text-amber-600">
                  <Database className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-amber-500">Hash Table</p>
                  <h2 className="text-2xl font-bold text-slate-800">Session Lookup Buckets</h2>
                </div>
              </header>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <button onClick={handleAddKey} className="rounded-xl bg-amber-500 px-3 py-2 text-white shadow-md">
                    Add session
                  </button>
                  <button
                    onClick={handleRemoveKey}
                    className="rounded-xl bg-white px-3 py-2 text-amber-600 shadow-inner ring-1 ring-amber-200"
                  >
                    Remove session
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {hashBuckets.map((bucket, idx) => (
                    <div key={`bucket-${idx}`} className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-inner">
                      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-500">
                        <Server className="h-4 w-4" />
                        Bucket {idx}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {bucket.length ? (
                          bucket.map((key) => (
                            <span key={key} className="rounded-2xl bg-white px-3 py-1 text-xs font-semibold text-amber-700 shadow">
                              {key}
                            </span>
                          ))
                        ) : (
                          <span className="rounded-2xl bg-white px-3 py-1 text-xs text-slate-400">Empty</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-600">Consistent hashing spreads session IDs, while collisions stay controllable inside each bucket.</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TestLab;
