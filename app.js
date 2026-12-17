/* ==========================================================================
   1. Real Content Data (Verbatim from CONTENT_EN.md + Gmail)
   ========================================================================== */

const P5_SITE_DATA = {
  name: "Lian Zhang",
  affiliation: "Systems Engineering @ UIUC",
  birthday: { month: "09", day: "16", label: "BIRTHDAY ★" },
  intro:
    "I study Systems Engineering at UIUC and do research on AI agents: agent memory, multi-agent systems, and coding agents. I'm looking for a research internship.",
  illinoisEmail: "cz106@illinois.edu",
  gmail: "yukiliannnn@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/lian-zhang-1b2bb4380/",
  researchInterests: [
    "Agentic RL",
    "Coding Agents",
    "Agent Harness",
    "Multi-Agent Systems",
    "Agent Memory",
  ],
  education: {
    school: "University of Illinois Urbana-Champaign",
    degree: "B.S. in Systems Engineering",
    expected: "Expected 2029",
    gpa: "GPA 4.0 / 4.0",
  },
  experience: [
    {
      org: "Carnegie Mellon University",
      role: "Research Assistant (Remote)",
      time: "2026.11 – Present",
      note: "Prof. Andrea Zanette's group",
    },
    {
      org: "ULab, University of Illinois Urbana-Champaign",
      role: "Research Assistant",
      time: "2026.04 – Present",
      note: "",
    },
    {
      org: "Shanghai AI Laboratory",
      role: "Research Assistant",
      time: "2025.10 – 2026.09",
      note: "",
    },
  ],
  researchItems: [
    {
      id: "res-latticemind",
      code: "EMNLP 2026",
      status: "Co-first author",
      org: "Shanghai AI Laboratory · Research Assistant · 2025.10 – 2026.09",
      title: "LatticeMind: A Conflict-Aware Memory Primitive for Multi-Agent Systems",
      summary:
        "A shared memory that settles conflicting claims from multiple agents as they are written, and keeps the source and evidence behind each one.",
      bullets: [
        "Designed write-time conflict checking and reconciliation so that resolved conflicts carry over to later multi-agent queries; kept provenance, dispute status, and supersession history in a traceable shared memory.",
        "Designed a ConflictBank protocol that removes source cues and compares five baselines on identical evidence. Reached 96.5% accuracy on 200 examples, 44 points above the strongest baseline; removing the checker or the reconciler cost 12 to 14 points.",
        "Implemented branch- and environment-aware StateMemory and tests with stale information, branch differences, and documentation noise. Under matched read/write budgets it scored 0.83 against 0.70 for the strongest summary baseline, and raised temporal QA from 0.38 to 0.77.",
      ],
      links: [
        { label: "Paper", url: "https://aclanthology.org/2026.emnlp-main.1564/" },
        { label: "arXiv", url: "https://arxiv.org/abs/2608.08236" },
      ],
    },
    {
      id: "res-sciorch",
      code: "Findings EMNLP 2026",
      status: "Co-author",
      org: "Shanghai AI Laboratory · Research Assistant · 2025.10 – 2026.09",
      title:
        "SciOrch: Learning to Orchestrate Expert LLMs for Solving Frontier Multimodal Scientific Reasoning Tasks",
      summary:
        "An 8B model trained to break down hard science questions and route each step to one of 16 expert models.",
      bullets: [
        "Developed an orchestration workflow on Qwen3-VL-8B-Instruct that decomposes multimodal science questions and delegates subproblems across 16 expert-model APIs; prepared MCTS-derived samples and ran step-level REINFORCE++ training experiments.",
        "Designed single-model, self-consistency, and multi-agent debate baselines and ran them on GPT, Claude, and Gemini; built the API-based evaluation pipeline, answer parsing, and failure analysis.",
        "SciOrch reached 56.66% accuracy on 240 held-out questions, 3.74 points above Gemini-3-Pro alone and 3.33 points above Gemini-3-Pro self-consistency, while cutting API cost from $14.36 to $10.42.",
      ],
      links: [
        { label: "Paper", url: "https://aclanthology.org/2026.findings-emnlp.285/" },
        { label: "arXiv", url: "https://arxiv.org/abs/2606.15872" },
        { label: "Code", url: "https://github.com/llexieguo/SciOrch" },
      ],
    },
    {
      id: "res-vision",
      code: "ULab, UIUC",
      status: "Manuscript in preparation",
      org: "ULab, UIUC · Research Assistant · 2026.04 – Present",
      title:
        "How Much Vision Does Multimodal Reasoning Need? Vision-Stripping for Multimodal Benchmarks",
      summary:
        "Many multimodal benchmarks attach an image to every question. We ask how many of those questions actually need it.",
      bullets: [],
      links: [],
    },
    {
      id: "res-protocol",
      code: "ULab, UIUC · Ongoing",
      status: "Target: ICML 2027",
      org: "ULab, UIUC · Ongoing · Target: ICML 2027 · Project lead · 2026.09 – Present",
      title: "Protocol Maintenance for Multi-Agent LLM Teams under Environment Change",
      summary:
        "Do the rules that help a team of LLM agents start to hurt once the environment changes, and how can the team notice and fix them?",
      bullets: [],
      links: [],
    },
    {
      id: "res-cmu",
      code: "CMU (Remote)",
      status: "Proposal stage",
      org: "Carnegie Mellon University · Prof. Andrea Zanette's group · Research Assistant (Remote) · 2026.11 – Present",
      title: "Task-Aware Capability Monitoring for Continually Evolving Agents",
      summary:
        "How to catch, early on, when an agent that keeps learning new skills gets worse at what it could already do.",
      bullets: [],
      links: [],
    },
    {
      id: "res-skill-induction",
      code: "In preparation",
      status: "Target: COLM 2027",
      org: "In preparation · Target: COLM 2027 · Project lead · 2026.11 – Present",
      title: "Measuring Sample-Efficient Skill Induction in LLM Agents",
      summary:
        "How many demonstrations does a model need before it can write a skill that another agent can actually use?",
      bullets: [],
      links: [],
    },
    {
      id: "res-decision-gym",
      code: "Ongoing",
      status: "Target: ACL 2027",
      org: "Ongoing · Target: ACL 2027 · Three-person project; own the gym, harness, and training data · 2026.10 – Present",
      title: "Coding Decision Gym: Small Decision Models as Advisors for Coding Agents",
      summary:
        "When a coding agent is unsure while fixing a bug, can a small model that only answers multiple-choice questions help?",
      bullets: [],
      links: [],
    },
    {
      id: "res-offline-rsi",
      code: "Ongoing",
      status: "Target: ICML 2027",
      org: "Ongoing · Collaborative project; responsible for the function-library and Reviewer redesign and the ten-task experiment · Target: ICML 2027 · 2026.07 – Present",
      title: "Offline RSI for Agent Manipulation",
      summary:
        "Coding agents write robot control programs from recorded demonstrations alone, then save useful code and lessons in a shared library. Can later agents use that library to write better programs?",
      bullets: [],
      links: [],
    },
  ],
  projectItems: [
    {
      id: "prj-fs-teams",
      code: "Ongoing (prototype stage)",
      status: "2026.12 – Present",
      org: "Ongoing (prototype stage) · 2026.12 – Present",
      title: "Restructuring Coding Agent Teams Mid-Task with a File-System Organization",
      summary:
        "A team of coding agents is laid out as a folder tree. When the user changes the request midway, can moving a folder put a better-suited agent in charge without starting over?",
      bullets: [],
      links: [],
    },
    {
      id: "prj-webshop",
      code: "Personal project",
      status: "2026.11",
      org: "Personal project · 2026.11",
      title: "Agentic RL on WebShop",
      summary:
        "Trained Qwen2.5-1.5B-Instruct on WebShop with the public StraTA code, raising success on 500 test tasks from 0.6% to 61.0% over 150 steps; also ran a GRPO baseline.",
      bullets: [],
      links: [],
    },
  ],
  publications: [
    {
      venue: "EMNLP 2026",
      note: "* Equal contribution",
      authorsBefore: "Heng Zhou*, ",
      highlightAuthor: "Lian Zhang*",
      authorsAfter:
        ", Yutao Fan*, Tiancheng He, Siki Chen, Hejia Geng, Philip Torr, Zhenfei Yin.",
      title: "LatticeMind: A Conflict-Aware Memory Primitive for Multi-Agent Systems.",
      links: [
        { label: "Paper", url: "https://aclanthology.org/2026.emnlp-main.1564/" },
        { label: "arXiv", url: "https://arxiv.org/abs/2608.08236" },
      ],
    },
    {
      venue: "Findings of EMNLP 2026",
      note: "",
      authorsBefore: "Jingru Guo, Xiangyuan Xue, ",
      highlightAuthor: "Lian Zhang",
      authorsAfter:
        ", Wanghan Xu, Siki Chen, Wanli Ouyang, Lei Bai, Philip Torr, Zhenfei Yin.",
      title:
        "SciOrch: Learning to Orchestrate Expert LLMs for Solving Frontier Multimodal Scientific Reasoning Tasks.",
      links: [
        { label: "Paper", url: "https://aclanthology.org/2026.findings-emnlp.285/" },
        { label: "arXiv", url: "https://arxiv.org/abs/2606.15872" },
        { label: "Code", url: "https://github.com/llexieguo/SciOrch" },
      ],
    },
  ],
  skills: [
    {
      category: "Programming & Agent Systems",
      items: [
        "Python",
        "C++",
        "C",
        "Multi-Agent Systems",
        "Agent Orchestration",
        "Model Routing",
        "Agent Harness",
      ],
    },
    {
      category: "Memory & Long-Horizon Agents",
      items: [
        "Conflict-Aware Memory",
        "Long-Horizon State Tracking",
        "Structured State Extraction",
      ],
    },
    {
      category: "Training",
      items: ["GRPO", "REINFORCE++", "LoRA Fine-Tuning"],
    },
    {
      category: "Data & Evaluation",
      items: [
        "SWE-bench",
        "ALFWorld",
        "WebShop",
        "Agent Trajectory Analysis",
        "Controlled Experiments",
        "Ablation Studies",
      ],
    },
  ],
};

const BLADE_TAGS = {
  profile: "UIUC · B.S.",
  research: "08 WORKS",
  projects: "02 BUILDS",
  publications: "02 EMNLP",
  skills: "04 STACKS",
  contact: "DIRECT",
};

const SCENES = [
  {
    id: "s1",
    emblem: "LIAN ZHANG · UIUC",
    src: "assets/char_v2_recline.png",
    anchor: "top-left",
    eyeRange: [0.13, 0.25],
    flipEye: false,
    curve: [
      { id: "profile", label: "PROFILE", sub: "01 // SYSTEMS ENGINEERING @ UIUC", tilt: -12, offX: 52 },
      { id: "research", label: "RESEARCH", sub: "02 // SHANGHAI AI LAB · UIUC · CMU", tilt: -5, offX: 20 },
      { id: "projects", label: "PROJECTS", sub: "03 // AGENT TEAMS & WEBSHOP RL", tilt: -10, offX: -8 },
      { id: "publications", label: "PUBLICATIONS", sub: "04 // EMNLP 2026 PAPERS", tilt: -3, offX: -28 },
      { id: "skills", label: "SKILLS", sub: "05 // AGENT SYSTEMS · MEMORY · RL", tilt: -8, offX: -4 },
      { id: "contact", label: "CONTACT", sub: "06 // EMAIL & LINKEDIN", tilt: 4, offX: 32 },
    ],
  },
  {
    id: "s2",
    emblem: "LIAN ZHANG · UIUC",
    src: "assets/char_v3_highangle.png",
    anchor: "bottom",
    eyeRange: [0.38, 0.51],
    flipEye: false,
    curve: [
      { id: "profile", label: "PROFILE", sub: "01 // SYSTEMS ENGINEERING @ UIUC", tilt: -13, offX: 62 },
      { id: "research", label: "RESEARCH", sub: "02 // SHANGHAI AI LAB · UIUC · CMU", tilt: -7, offX: 36 },
      { id: "projects", label: "PROJECTS", sub: "03 // AGENT TEAMS & WEBSHOP RL", tilt: -10, offX: 10 },
      { id: "publications", label: "PUBLICATIONS", sub: "04 // EMNLP 2026 PAPERS", tilt: -4, offX: -16 },
      { id: "skills", label: "SKILLS", sub: "05 // AGENT SYSTEMS · MEMORY · RL", tilt: -8, offX: -36 },
      { id: "contact", label: "CONTACT", sub: "06 // EMAIL & LINKEDIN", tilt: 3, offX: -14 },
    ],
  },
  {
    id: "s3",
    emblem: "LIAN ZHANG · UIUC",
    src: "assets/char_v1_inverted.png",
    anchor: "top",
    eyeRange: [0.51, 0.65],
    flipEye: true,
    curve: [
      { id: "profile", label: "PROFILE", sub: "01 // SYSTEMS ENGINEERING @ UIUC", tilt: -12, offX: 44 },
      { id: "research", label: "RESEARCH", sub: "02 // SHANGHAI AI LAB · UIUC · CMU", tilt: -6, offX: 12 },
      { id: "projects", label: "PROJECTS", sub: "03 // AGENT TEAMS & WEBSHOP RL", tilt: -11, offX: 28 },
      { id: "publications", label: "PUBLICATIONS", sub: "04 // EMNLP 2026 PAPERS", tilt: -3, offX: -22 },
      { id: "skills", label: "SKILLS", sub: "05 // AGENT SYSTEMS · MEMORY · RL", tilt: -8, offX: 6 },
      { id: "contact", label: "CONTACT", sub: "06 // EMAIL & LINKEDIN", tilt: 4, offX: 30 },
    ],
  },
];

/* ==========================================================================
   2. Global State & Carousel Controller
   ========================================================================== */

let currentSceneIdx = 1; // Starts on 02 SILHOUETTE
let prevSceneIdx = 1;
let sceneMix = 1;
let transitionDir = 1;
let activeSlotKey = "A";

let activeIndex = 1; // Default highlight: RESEARCH
let openSectionId = null;
let selectedResearchId = P5_SITE_DATA.researchItems[0].id;
let selectedProjectId = P5_SITE_DATA.projectItems[0].id;

const processedScenes = {};
const audioState = { sfx: false };
let audioCtx = null;

const reelState = {
  autoPlay: true,
  isHoverPaused: false,
  elapsedMs: 0,
  durationMs: 7500,
  lastWheelAt: 0,
};

function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playP5Sfx(kind = "hover") {
  if (!audioState.sfx) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (kind === "hover") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.045);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.start(now);
    osc.stop(now + 0.06);
  } else if (kind === "cutin") {
    osc.type = "square";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.14);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.start(now);
    osc.stop(now + 0.19);
  } else if (kind === "back") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.11);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.start(now);
    osc.stop(now + 0.13);
  }
}

/* ==========================================================================
   3. Flood-Fill Sticker Matting & Feathered Scanline Silhouette Generator
   ========================================================================== */

function makeFeatheredSilhouette(stampCanvas, baseColor, fadeBottom = true) {
  const w = stampCanvas.width;
  const h = stampCanvas.height;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const cx = c.getContext("2d");

  cx.drawImage(stampCanvas, 0, 0);
  cx.globalCompositeOperation = "source-in";
  cx.fillStyle = baseColor;
  cx.fillRect(0, 0, w, h);

  if (fadeBottom) {
    const mask = document.createElement("canvas");
    mask.width = w;
    mask.height = h;
    const mCtx = mask.getContext("2d");

    const grad = mCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.56, "rgba(255,255,255,0.98)");
    grad.addColorStop(0.82, "rgba(255,255,255,0.45)");
    grad.addColorStop(0.97, "rgba(255,255,255,0)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    mCtx.fillStyle = grad;
    mCtx.fillRect(0, 0, w, h);

    mCtx.globalCompositeOperation = "destination-out";
    mCtx.strokeStyle = "rgba(0,0,0,0.42)";
    mCtx.lineWidth = 4;
    for (let y = Math.floor(h * 0.56); y < h + w; y += 14) {
      mCtx.beginPath();
      mCtx.moveTo(0, y);
      mCtx.lineTo(w, y - w * 0.35);
      mCtx.stroke();
    }

    cx.globalCompositeOperation = "destination-in";
    cx.drawImage(mask, 0, 0);
  }
  cx.globalCompositeOperation = "source-over";
  return c;
}

function processSceneAsset(sceneCfg) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = sceneCfg.src;
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const raw = document.createElement("canvas");
      raw.width = w;
      raw.height = h;
      const rCtx = raw.getContext("2d", { willReadFrequently: true });
      rCtx.drawImage(img, 0, 0);
      const imgData = rCtx.getImageData(0, 0, w, h);
      const data = imgData.data;

      const visited = new Uint8Array(w * h);
      const stack = [];
      const isWhite = (idx) => {
        const p = idx * 4;
        return data[p] > 235 && data[p + 1] > 235 && data[p + 2] > 235;
      };
      const push = (x, y) => {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        const idx = y * w + x;
        if (visited[idx]) return;
        if (isWhite(idx)) {
          visited[idx] = 1;
          stack.push(idx);
        }
      };

      if (sceneCfg.anchor === "bottom") {
        for (let x = 0; x < w; x++) push(x, 0);
        for (let y = 0; y < h; y++) {
          push(0, y);
          push(w - 1, y);
        }
      } else if (sceneCfg.anchor === "top") {
        for (let x = 0; x < w; x++) push(x, h - 1);
        for (let y = 0; y < h; y++) {
          push(0, y);
          push(w - 1, y);
        }
      } else {
        for (let x = 0; x < w; x++) push(x, h - 1);
        for (let y = 0; y < h; y++) {
          push(0, y);
          push(w - 1, y);
        }
        for (let x = Math.floor(w * 0.32); x < w; x++) push(x, 0);
      }

      while (stack.length > 0) {
        const idx = stack.pop();
        data[idx * 4 + 3] = 0;
        const x = idx % w;
        const y = (idx / w) | 0;
        if (x > 0) push(x - 1, y);
        if (x + 1 < w) push(x + 1, y);
        if (y > 0) push(x, y - 1);
        if (y + 1 < h) push(x, y + 1);
      }
      rCtx.putImageData(imgData, 0, 0);

      const makeStamp = (color) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const cx = c.getContext("2d");
        cx.drawImage(raw, 0, 0);
        cx.globalCompositeOperation = "source-in";
        cx.fillStyle = color;
        cx.fillRect(0, 0, w, h);
        return c;
      };

      const whiteStamp = makeStamp("#FFFFFF");
      const blackStamp = makeStamp("#08080A");

      const featheredBlack = makeFeatheredSilhouette(blackStamp, "#08080A", true);
      const featheredWhite = makeFeatheredSilhouette(blackStamp, "#FFFFFF", true);
      const featheredYellow = makeFeatheredSilhouette(blackStamp, "#FFE600", true);
      const featheredCrimson = makeFeatheredSilhouette(blackStamp, "#96000D", true);

      const pad = 26;
      const topPad = sceneCfg.anchor === "bottom" ? pad : 0;
      const botPad = sceneCfg.anchor === "bottom" ? 0 : pad;
      const sticker = document.createElement("canvas");
      sticker.width = w + pad * 2;
      sticker.height = h + topPad + botPad;
      const sCtx = sticker.getContext("2d");

      sCtx.drawImage(blackStamp, pad + 18, topPad + 10);
      const outlineR = 11;
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI * 2) / 16;
        sCtx.drawImage(
          whiteStamp,
          pad + Math.cos(a) * outlineR,
          topPad + Math.sin(a) * outlineR
        );
      }
      sCtx.drawImage(raw, pad, topPad);

      const eyeY = Math.floor(h * sceneCfg.eyeRange[0]);
      const eyeH = Math.floor(h * (sceneCfg.eyeRange[1] - sceneCfg.eyeRange[0]));
      const eyeStrip = document.createElement("canvas");
      eyeStrip.width = w;
      eyeStrip.height = eyeH;
      const eCtx = eyeStrip.getContext("2d");
      if (sceneCfg.flipEye) {
        eCtx.translate(w, eyeH);
        eCtx.rotate(Math.PI);
      }
      eCtx.drawImage(raw, 0, eyeY, w, eyeH, 0, 0, w, eyeH);

      resolve({
        raw,
        sticker,
        featheredBlack,
        featheredWhite,
        featheredYellow,
        featheredCrimson,
        eyeStrip,
      });
    };
    img.onerror = () => resolve(null);
  });
}

function updateCharacterCrossGlide(sceneIdx, instant = false) {
  const scene = SCENES[sceneIdx];
  const asset = processedScenes[scene.id];
  if (!asset) return;

  const slotA = document.getElementById("charSlotA");
  const slotB = document.getElementById("charSlotB");
  const incomingSlot = activeSlotKey === "A" ? slotB : slotA;
  const outgoingSlot = activeSlotKey === "A" ? slotA : slotB;

  incomingSlot.style.setProperty("--dir", String(transitionDir));
  outgoingSlot.style.setProperty("--dir", String(transitionDir));

  const targetCanvas = incomingSlot.querySelector(".character-canvas");
  targetCanvas.width = asset.sticker.width;
  targetCanvas.height = asset.sticker.height;
  const ctx = targetCanvas.getContext("2d");
  ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
  ctx.drawImage(asset.sticker, 0, 0);

  const eyeCanvas = document.getElementById("eyeCutInCanvas");
  if (eyeCanvas && asset.eyeStrip) {
    eyeCanvas.width = asset.eyeStrip.width;
    eyeCanvas.height = asset.eyeStrip.height;
    const eCtx = eyeCanvas.getContext("2d");
    eCtx.clearRect(0, 0, eyeCanvas.width, eyeCanvas.height);
    eCtx.drawImage(asset.eyeStrip, 0, 0);
  }

  if (instant) {
    outgoingSlot.classList.remove("is-current", "is-exiting");
    incomingSlot.classList.remove("is-exiting");
    incomingSlot.classList.add("is-current");
  } else {
    outgoingSlot.classList.remove("is-current");
    outgoingSlot.classList.add("is-exiting");
    incomingSlot.classList.remove("is-exiting");
    void incomingSlot.offsetWidth;
    incomingSlot.classList.add("is-current");
  }

  activeSlotKey = activeSlotKey === "A" ? "B" : "A";
}

/* ==========================================================================
   4. 60fps 3-Scene Canvas + Diagonal Multi-Ribbon Connecting Wipe
   ========================================================================== */

const fxState = {
  mouseX: 0.5,
  mouseY: 0.5,
  coilEnergy: 0,
  cordSparks: [],
  burstStars: [],
};

function drawStarPolygon(ctx, cx, cy, outerR, innerR, points, rot) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / points;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function spawnStarBurst(x, y, count = 8) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const spd = 4 + Math.random() * 7;
    fxState.burstStars.push({
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      size: 10 + Math.random() * 11,
      rot: Math.random() * Math.PI,
      rotSpd: (Math.random() - 0.5) * 0.25,
      alpha: 1,
      color: i % 3 === 0 ? "#FFE600" : i % 3 === 1 ? "#FFFFFF" : "#08080A",
    });
  }
}

function build45HalftoneCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const hCtx = c.getContext("2d");
  hCtx.fillStyle = "#08080A";
  const pitch = Math.max(13, Math.round(w * 0.009));
  const step = pitch * Math.SQRT1_2;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const maxSpan = Math.ceil(Math.hypot(w, h) / step);

  for (let i = -maxSpan; i <= maxSpan; i++) {
    for (let j = -maxSpan; j <= maxSpan; j++) {
      const px = cx + (i - j) * step;
      const py = cy + (i + j) * step;
      if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue;

      const diag = (px / w) * 0.72 + (py / h) * 0.44;
      if (diag > 0.66) {
        const k = Math.min(1, (diag - 0.66) / 0.36);
        const radius = (0.8 + k * 4.4) * Math.max(1, w / 1400);
        hCtx.beginPath();
        hCtx.arc(px, py, radius, 0, Math.PI * 2);
        hCtx.fill();
      } else if (diag < 0.22) {
        const k = Math.min(1, (0.22 - diag) / 0.22);
        const radius = (0.6 + k * 2.1) * Math.max(1, w / 1400);
        hCtx.beginPath();
        hCtx.arc(px, py, radius, 0, Math.PI * 2);
        hCtx.fill();
      }
    }
  }
  return c;
}

function drawStructuredP5BackdropMarks(ctx, sceneId, w, h, t) {
  ctx.save();
  const baseFont = Math.max(58, Math.round(w * 0.052));
  ctx.font = `italic 900 ${baseFont}px Anton, Impact, sans-serif`;
  ctx.textBaseline = "middle";

  // Angled architectural outline stencil watermark across wide viewports
  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.rotate(-0.28);
  ctx.lineWidth = Math.max(1.5, w * 0.0012);
  ctx.strokeStyle = sceneId === "s1" ? "rgba(8, 8, 10, 0.1)" : "rgba(255, 255, 255, 0.075)";
  ctx.strokeText("AI AGENTS // SYSTEMS // UIUC", -w * 0.34, -h * 0.23);
  ctx.strokeStyle = sceneId === "s1" ? "rgba(255, 255, 255, 0.14)" : "rgba(255, 230, 0, 0.075)";
  ctx.strokeText("LIAN ZHANG // 09.16", -w * 0.08, h * 0.32);
  ctx.restore();

  // Diagonal connecting crosshair axis linking Upper-Left and Lower-Right anchors
  ctx.save();
  ctx.setLineDash([10, 14]);
  ctx.strokeStyle = sceneId === "s1" ? "rgba(8, 8, 10, 0.14)" : "rgba(255, 255, 255, 0.13)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.28);
  ctx.lineTo(w * 0.9, h * 0.78);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Fused P5 diagonal speed-slash ribbons + oversized star emblem behind poster name lockup
  const markX = sceneId === "s2" ? w * 0.15 : w * 0.845;
  const markY = sceneId === "s2" ? h * 0.34 : h * 0.73;

  ctx.save();
  ctx.translate(markX, markY);
  ctx.rotate(-0.28);
  const slashLen = Math.max(w * 0.44, 460);
  ctx.fillStyle = sceneId === "s1" ? "rgba(8, 8, 10, 0.42)" : "rgba(217, 0, 18, 0.32)";
  ctx.fillRect(-slashLen * 0.58, -h * 0.055, slashLen, h * 0.095);
  ctx.fillStyle = "rgba(255, 230, 0, 0.42)";
  ctx.fillRect(-slashLen * 0.52, h * 0.052, slashLen * 0.86, 4);
  ctx.fillStyle = "rgba(255, 255, 255, 0.38)";
  ctx.fillRect(-slashLen * 0.46, -h * 0.074, slashLen * 0.8, 3);
  ctx.restore();

  const starR = Math.min(w, h) * 0.175;
  drawStarPolygon(ctx, markX, markY, starR, starR * 0.43, 5, -0.22 + t * 0.06);
  ctx.fillStyle = sceneId === "s1" ? "rgba(8, 8, 10, 0.24)" : "rgba(217, 0, 18, 0.24)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 3;
  ctx.stroke();

  drawStarPolygon(ctx, markX, markY, starR * 0.72, starR * 0.31, 5, -0.22 + t * 0.06);
  ctx.strokeStyle = "rgba(255, 230, 0, 0.22)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Concentric comic target arcs behind character zone to ground wide monitors
  const arcX = sceneId === "s2" ? w * 0.78 : w * 0.2;
  const arcY = sceneId === "s3" ? h * 0.26 : sceneId === "s1" ? h * 0.24 : h * 0.66;
  const maxR = Math.min(w, h) * 0.48;
  ctx.setLineDash([16, 12]);
  ctx.lineDashOffset = -t * 18;
  ctx.strokeStyle = sceneId === "s1" ? "rgba(255, 255, 255, 0.18)" : "rgba(255, 230, 0, 0.14)";
  ctx.lineWidth = 2;
  [0.58, 0.82, 1.0].forEach((scale) => {
    ctx.beginPath();
    ctx.arc(arcX, arcY, maxR * scale, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Crisp architectural seam accent bars at top & bottom corners + lower-left crosshair in s2
  ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.02, h * 0.94);
  ctx.lineTo(w * 0.14, h * 0.94);
  ctx.lineTo(w * 0.16, h * 0.91);
  ctx.stroke();

  if (sceneId === "s2") {
    const lx = w * 0.12;
    const ly = h * 0.76;
    ctx.strokeStyle = "rgba(255, 230, 0, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(lx, ly, Math.min(w, h) * 0.05, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
    ctx.beginPath();
    ctx.moveTo(lx - 26, ly);
    ctx.lineTo(lx + 26, ly);
    ctx.moveTo(lx, ly - 26);
    ctx.lineTo(lx, ly + 26);
    ctx.stroke();
  }
  ctx.restore();
}

function renderSceneLayer(ctx, sceneId, w, h, t, mx, my, halftone) {
  if (sceneId === "s1") {
    ctx.fillStyle = "#D90012";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.48, 0);
    ctx.lineTo(w * 0.14, h * 0.62);
    ctx.lineTo(0, h * 0.62);
    ctx.closePath();
    ctx.fill();

    if (halftone) ctx.drawImage(halftone, 0, 0, w, h);
    drawStructuredP5BackdropMarks(ctx, sceneId, w, h, t);

    ctx.fillStyle = "#08080A";
    ctx.beginPath();
    ctx.moveTo(w * 0.72, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h * 0.34);
    ctx.closePath();
    ctx.fill();

    const s1Asset = processedScenes.s1;
    if (s1Asset && !openSectionId) {
      ctx.save();
      ctx.globalAlpha = 0.46;
      const rw = Math.min(w * 0.39, 920);
      const rh = rw * (s1Asset.featheredCrimson.height / s1Asset.featheredCrimson.width);
      ctx.drawImage(
        s1Asset.featheredCrimson,
        w * 0.02 + (mx - 0.5) * -28,
        h * 0.52 + (my - 0.5) * -14,
        rw,
        rh
      );
      ctx.restore();
    }

    const pullX = (mx - 0.5) * 95 + Math.sin(t * 2.5) * (10 + fxState.coilEnergy * 24);
    const pullY = (my - 0.5) * 75 + Math.cos(t * 2.1) * (10 + fxState.coilEnergy * 20);
    const coils = [
      { w: 96, color: "#08080A", border: "#FFFFFF", bw: 6, amp: 1.0, phase: 0 },
      { w: 64, color: "#D90012", border: "#08080A", bw: 5, amp: 0.75, phase: 1.1 },
      { w: 38, color: "#08080A", border: "#FFFFFF", bw: 4, amp: 1.25, phase: 2.2 },
      { w: 16, color: "#FFE600", border: "#08080A", bw: 3, amp: 0.9, phase: 3.1 },
    ];
    coils.forEach((c) => {
      const wave1 = Math.sin(t * 1.4 + c.phase) * 34 * c.amp;
      const wave2 = Math.cos(t * 1.1 + c.phase) * 42 * c.amp;
      ctx.save();
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-40, h * 0.22 + wave1 * 0.4);
      ctx.bezierCurveTo(
        w * 0.24 + pullX * 0.6,
        h * 0.78 + wave1 + pullY * 0.5,
        w * 0.52 - pullX * 0.7,
        h * 0.16 + wave2 - pullY * 0.6,
        w + 50,
        h * 0.84 + wave1 * 0.5
      );
      ctx.lineWidth = c.w + c.bw * 2;
      ctx.strokeStyle = c.border;
      ctx.stroke();
      ctx.lineWidth = c.w;
      ctx.strokeStyle = c.color;
      ctx.stroke();
      ctx.restore();
    });
  } else if (sceneId === "s2") {
    ctx.fillStyle = "#D90012";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#08080A";
    ctx.beginPath();
    ctx.moveTo(w * 0.16, 0);
    ctx.lineTo(w * 0.74, 0);
    ctx.lineTo(w * 0.36, h);
    ctx.lineTo(0, h);
    ctx.lineTo(0, h * 0.42);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#D90012";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.68);
    ctx.lineTo(w * 0.26, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.83);
    ctx.lineTo(w * 0.16, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.strokeStyle = "#FFE600";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.76);
    ctx.lineTo(w * 0.21, h);
    ctx.stroke();
    ctx.restore();

    if (halftone) ctx.drawImage(halftone, 0, 0, w, h);
    drawStructuredP5BackdropMarks(ctx, sceneId, w, h, t);

    const starScale = Math.max(1, w / 1400);
    const stars = [
      { x: w * 0.06, y: h * 0.24, r: 28 * starScale, rot: t * 0.2 },
      { x: w * 0.11, y: h * 0.32, r: 19 * starScale, rot: -t * 0.25 },
      { x: w * 0.53, y: h * 0.87, r: 22 * starScale, rot: t * 0.18 },
    ];
    stars.forEach((st) => {
      drawStarPolygon(ctx, st.x, st.y, st.r, st.r * 0.44, 5, st.rot);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#08080A";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      drawStarPolygon(ctx, st.x, st.y, st.r * 0.56, st.r * 0.24, 5, st.rot);
      ctx.fillStyle = "#D90012";
      ctx.fill();
    });

    const s2Asset = processedScenes.s2;
    if (s2Asset) {
      const shW = Math.min(w * 0.54, 1180);
      const shH = shW * (s2Asset.featheredBlack.height / s2Asset.featheredBlack.width);
      const sx = w * 0.54 + (mx - 0.5) * 42;
      const sy = h - shH * 0.96 + (my - 0.5) * 24;

      ctx.save();
      ctx.globalAlpha = 0.86;
      ctx.drawImage(s2Asset.featheredWhite, sx - 11, sy - 9, shW, shH);
      ctx.drawImage(s2Asset.featheredYellow, sx + 9, sy - 5, shW, shH);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.94;
      ctx.drawImage(s2Asset.featheredBlack, sx, sy, shW, shH);
      ctx.restore();
    }
  } else {
    ctx.fillStyle = "#D90012";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#08080A";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.36);
    ctx.lineTo(w, h * 0.12);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.42, 0);
    ctx.lineTo(w * 0.14, h * 0.75);
    ctx.lineTo(0, h * 0.75);
    ctx.closePath();
    ctx.fill();

    if (halftone) ctx.drawImage(halftone, 0, 0, w, h);
    drawStructuredP5BackdropMarks(ctx, sceneId, w, h, t);

    const s3Asset = processedScenes.s3;
    if (s3Asset) {
      ctx.save();
      ctx.globalAlpha = 0.58;
      const rw = Math.min(w * 0.52, 1120);
      const rh = rw * (s3Asset.featheredCrimson.height / s3Asset.featheredCrimson.width);
      const rx = (openSectionId ? w * 0.62 : w * 0.14) + (mx - 0.5) * -42;
      const ry = h * 0.04 + (my - 0.5) * -26;
      ctx.drawImage(s3Asset.featheredCrimson, rx, ry, rw, rh);
      ctx.restore();
    }

    const originX = openSectionId ? w * 0.78 : w * 0.25;
    const originY = h * 0.54;
    for (let i = 0; i < 3; i++) {
      const endY = h * (0.28 + i * 0.24);
      const bendY = Math.sin(t * 2.2 + i * 1.3) * 26 + (my - 0.5) * 65;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.bezierCurveTo(originX + w * 0.22, originY + bendY, w * 0.68, endY - bendY * 0.7, w + 30, endY);
      ctx.lineWidth = 10;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.strokeStyle = i === 1 ? "#FFE600" : "#D90012";
      ctx.stroke();
      ctx.restore();
    }

    for (let i = fxState.cordSparks.length - 1; i >= 0; i--) {
      const sp = fxState.cordSparks[i];
      sp.u += 0.036;
      if (sp.u > 1) {
        fxState.cordSparks.splice(i, 1);
        continue;
      }
      const endY = h * (0.28 + sp.cordIdx * 0.24);
      const sx = originX + (w - originX) * sp.u;
      const sy = originY + (endY - originY) * sp.u + Math.sin(sp.u * Math.PI) * 18;
      drawStarPolygon(ctx, sx, sy, 14, 6, 5, t * 8);
      ctx.fillStyle = "#FFE600";
      ctx.fill();
      ctx.strokeStyle = "#08080A";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
}

function drawConnectingRibbonWipe(ctx, w, h, progress, dir, t) {
  const ease = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  const skew = w * 0.24;
  const travel = w + skew * 2 + 120;
  const frontX = dir >= 0 ? -skew - 60 + ease * travel : w + skew + 60 - ease * travel;
  const xTop = frontX + skew * 0.55;
  const xBot = frontX - skew * 0.55;

  return {
    applyClip: () => {
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(-20, -20);
        ctx.lineTo(xTop, -20);
        ctx.lineTo(xBot, h + 20);
        ctx.lineTo(-20, h + 20);
      } else {
        ctx.moveTo(xTop, -20);
        ctx.lineTo(w + 20, -20);
        ctx.lineTo(w + 20, h + 20);
        ctx.lineTo(xBot, h + 20);
      }
      ctx.closePath();
      ctx.clip();
    },
    drawFrontierRibbon: () => {
      ctx.save();
      const drawStripe = (offset, width, color) => {
        ctx.beginPath();
        ctx.moveTo(xTop + offset, -20);
        ctx.lineTo(xBot + offset, h + 20);
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.stroke();
      };
      drawStripe(0, 32, "#08080A");
      drawStripe(-10 * dir, 14, "#FFFFFF");
      drawStripe(6 * dir, 9, "#FFE600");
      drawStripe(18 * dir, 12, "#D90012");

      [0.24, 0.52, 0.78].forEach((ry, idx) => {
        const sx = xTop + (xBot - xTop) * ry;
        const sy = h * ry;
        drawStarPolygon(ctx, sx, sy, 18 - idx * 2, 8, 5, t * 7 + idx);
        ctx.fillStyle = idx === 1 ? "#FFE600" : "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = "#08080A";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      });
      ctx.restore();
    },
  };
}

function initP5Canvas() {
  const canvas = document.getElementById("p5Canvas");
  const ctx = canvas.getContext("2d");
  let halftone = null;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    halftone = build45HalftoneCanvas(w, h);
  };
  resize();
  window.addEventListener("resize", resize);

  let lastFrameTime = performance.now();
  const start = lastFrameTime;

  function frame(now) {
    const dt = Math.min(50, now - lastFrameTime);
    lastFrameTime = now;
    const t = (now - start) * 0.001;
    const w = window.innerWidth;
    const h = window.innerHeight;

    fxState.coilEnergy *= 0.94;

    if (reelState.autoPlay && !reelState.isHoverPaused && !openSectionId) {
      reelState.elapsedMs += dt;
      const bar = document.getElementById("reelProgressBar");
      if (bar) {
        bar.style.width = `${Math.min(100, (reelState.elapsedMs / reelState.durationMs) * 100).toFixed(1)}%`;
      }
      if (reelState.elapsedMs >= reelState.durationMs) {
        reelState.elapsedMs = 0;
        switchToScene((currentSceneIdx + 1) % SCENES.length, 1);
      }
    }

    if (sceneMix < 1) {
      sceneMix = Math.min(1, sceneMix + dt / 760);
    }

    if (sceneMix < 1 && prevSceneIdx !== currentSceneIdx) {
      renderSceneLayer(ctx, SCENES[prevSceneIdx].id, w, h, t, fxState.mouseX, fxState.mouseY, halftone);
      const wipe = drawConnectingRibbonWipe(ctx, w, h, sceneMix, transitionDir, t);
      ctx.save();
      wipe.applyClip();
      renderSceneLayer(ctx, SCENES[currentSceneIdx].id, w, h, t, fxState.mouseX, fxState.mouseY, halftone);
      ctx.restore();
      wipe.drawFrontierRibbon();
    } else {
      renderSceneLayer(ctx, SCENES[currentSceneIdx].id, w, h, t, fxState.mouseX, fxState.mouseY, halftone);
    }

    for (let i = fxState.burstStars.length - 1; i >= 0; i--) {
      const bs = fxState.burstStars[i];
      bs.x += bs.vx;
      bs.y += bs.vy;
      bs.vx *= 0.94;
      bs.vy *= 0.94;
      bs.rot += bs.rotSpd;
      bs.alpha -= 0.026;
      if (bs.alpha <= 0) {
        fxState.burstStars.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = bs.alpha;
      drawStarPolygon(ctx, bs.x, bs.y, bs.size, bs.size * 0.42, 5, bs.rot);
      ctx.fillStyle = bs.color;
      ctx.fill();
      ctx.strokeStyle = "#08080A";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

/* ==========================================================================
   5. Scene Switching & Persistent Staggered Menu Wave
   ========================================================================== */

function getActiveCurve() {
  return SCENES[currentSceneIdx].curve;
}

function switchToScene(nextIdx, explicitDir = null) {
  const targetIdx = ((nextIdx % SCENES.length) + SCENES.length) % SCENES.length;
  if (targetIdx === currentSceneIdx) return;

  transitionDir =
    explicitDir !== null ? explicitDir : targetIdx > currentSceneIdx ? 1 : -1;
  prevSceneIdx = currentSceneIdx;
  currentSceneIdx = targetIdx;
  sceneMix = 0;
  reelState.elapsedMs = 0;
  const bar = document.getElementById("reelProgressBar");
  if (bar) bar.style.width = "0%";

  const scene = SCENES[currentSceneIdx];
  playP5Sfx("hover");

  document.body.setAttribute("data-scene", scene.id);
  document.getElementById("emblemModeText").textContent = scene.emblem;
  document.querySelectorAll(".reel-node").forEach((node) => {
    node.classList.toggle("is-active", Number(node.getAttribute("data-scene-idx")) === currentSceneIdx);
  });

  updateCharacterCrossGlide(currentSceneIdx, false);
  updateMenuCurveInPlace();
  requestAnimationFrame(() => setActiveBlade(activeIndex, false));
  setTimeout(() => alignCursorShard(activeIndex), 620);
}

function renderMainMenuOnce() {
  const listEl = document.getElementById("mainMenuList");
  const curve = getActiveCurve();
  listEl.innerHTML = curve
    .map((item, idx) => {
      const firstChar = item.label.slice(0, 1);
      const restChars = item.label.slice(1);
      const tag = BLADE_TAGS[item.id] || "";
      return `
      <li class="menu-blade-item">
        <button
          type="button"
          class="p5-menu-btn ${idx === activeIndex ? "is-active" : ""}"
          data-idx="${idx}"
          style="--i:${idx}; --tilt:${item.tilt}deg; --off-x:${item.offX}px"
        >
          <span class="blade-plate" aria-hidden="true"></span>
          <span class="blade-idx">0${idx + 1}</span>
          <span class="blade-word">
            <span class="ransom-first">${firstChar}</span>
            <span class="ransom-rest">${restChars}</span>
          </span>
          <span class="blade-tag">${tag}</span>
        </button>
      </li>
    `;
    })
    .join("");

  listEl.querySelectorAll(".p5-menu-btn").forEach((btn) => {
    const idx = Number(btn.getAttribute("data-idx"));
    btn.addEventListener("mouseenter", () => {
      if (activeIndex !== idx) setActiveBlade(idx, true);
    });
    btn.addEventListener("click", () => {
      setActiveBlade(idx, false);
      openSubMenu(getActiveCurve()[idx].id);
    });
  });

  const quickList = document.getElementById("quickNavList");
  quickList.innerHTML = curve
    .map(
      (item, idx) => `
    <li>
      <button
        type="button"
        class="quick-nav-btn"
        data-qid="${item.id}"
        style="--qtilt:${idx % 2 === 0 ? -2.5 : 2}deg"
      >
        ${item.label}
      </button>
    </li>
  `
    )
    .join("");

  quickList.querySelectorAll(".quick-nav-btn").forEach((qbtn, qIdx) => {
    qbtn.addEventListener("click", () => {
      const id = qbtn.getAttribute("data-qid");
      activeIndex = qIdx;
      openSubMenu(id, true);
    });
  });
}

function updateMenuCurveInPlace() {
  const curve = getActiveCurve();
  document.querySelectorAll(".p5-menu-btn").forEach((btn, idx) => {
    const item = curve[idx];
    if (!item) return;
    btn.style.setProperty("--tilt", `${item.tilt}deg`);
    btn.style.setProperty("--off-x", `${item.offX}px`);
  });
}

function setActiveBlade(idx, withEffects = false) {
  const curve = getActiveCurve();
  activeIndex = (idx + curve.length) % curve.length;
  const item = curve[activeIndex];

  document.querySelectorAll(".p5-menu-btn").forEach((b, i) => {
    b.classList.toggle("is-active", i === activeIndex);
  });

  document.getElementById("mainSubText").textContent = item.sub;
  alignCursorShard(activeIndex);

  if (withEffects) {
    playP5Sfx("hover");
    fxState.coilEnergy = 1;
    if (SCENES[currentSceneIdx].id === "s3") {
      fxState.cordSparks.push({ cordIdx: activeIndex % 3, u: 0 });
    }
    const btn = document.querySelector(`.p5-menu-btn[data-idx="${activeIndex}"]`);
    if (btn) {
      const r = btn.getBoundingClientRect();
      spawnStarBurst(r.left + r.width * 0.5, r.top + r.height * 0.5, 6);
    }
  }
}

function alignCursorShard(idx) {
  const stage = document.getElementById("mainMenuStage");
  const shard = document.getElementById("p5CursorShard");
  const btn = document.querySelector(`.p5-menu-btn[data-idx="${idx}"]`);
  const curve = getActiveCurve();
  if (!stage || !shard || !btn || !curve[idx]) return;

  const stRect = stage.getBoundingClientRect();
  const bRect = btn.getBoundingClientRect();
  const cx = bRect.left - stRect.left + bRect.width / 2;
  const cy = bRect.top - stRect.top + bRect.height / 2;
  const w = Math.max(300, btn.offsetWidth + 34);
  const h = Math.max(70, btn.offsetHeight + 18);

  shard.style.width = `${w}px`;
  shard.style.height = `${h}px`;
  shard.style.transform = `translate(${cx - w / 2}px, ${cy - h / 2}px) rotate(${curve[idx].tilt}deg)`;
  shard.classList.add("is-visible");
}

function startBoilingCursorLoop() {
  const gold = document.getElementById("cursorOuterGold");
  const black = document.getElementById("cursorMidBlack");
  const red = document.getElementById("cursorInnerRed");
  const j = (base, amp) => (base + (Math.random() - 0.5) * amp).toFixed(1);

  setInterval(() => {
    gold.setAttribute(
      "points",
      `${j(14, 12)},${j(16, 10)} ${j(364, 12)},${j(6, 10)} ${j(352, 12)},${j(98, 10)} ${j(8, 12)},${j(88, 10)}`
    );
    black.setAttribute(
      "points",
      `${j(10, 9)},${j(12, 8)} ${j(356, 9)},${j(14, 8)} ${j(344, 9)},${j(90, 8)} ${j(16, 9)},${j(94, 8)}`
    );
    red.setAttribute(
      "points",
      `${j(22, 8)},${j(22, 7)} ${j(342, 8)},${j(18, 7)} ${j(334, 8)},${j(82, 7)} ${j(20, 8)},${j(84, 7)}`
    );
  }, 85);
}

/* ==========================================================================
   6. Eye Cut-In & 6 Authentic Content Sub-Menus
   ========================================================================== */

function triggerEyeCutIn() {
  const banner = document.getElementById("eyeCutInBanner");
  banner.classList.remove("is-active");
  void banner.offsetWidth;
  banner.classList.add("is-active");
}

function openSubMenu(sectionId, isQuickSwitch = false) {
  openSectionId = sectionId;
  const curve = getActiveCurve();
  const item = curve.find((m) => m.id === sectionId) || curve[0];

  playP5Sfx("cutin");
  if (!isQuickSwitch) triggerEyeCutIn();

  document.body.classList.add("submenu-open");
  document.getElementById("quickNavRail").setAttribute("aria-hidden", "false");
  document.getElementById("subMenuStage").setAttribute("aria-hidden", "false");

  document.getElementById("subIndexBadge").textContent = `${item.sub.split(" // ")[0]} //`;
  document.getElementById("subTitleText").textContent = item.label;

  document.querySelectorAll(".quick-nav-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-qid") === sectionId);
  });

  renderSubMenuBody(sectionId);
}

function closeSubMenu() {
  if (!openSectionId) return;
  openSectionId = null;
  playP5Sfx("back");
  document.body.classList.remove("submenu-open");
  document.getElementById("quickNavRail").setAttribute("aria-hidden", "true");
  document.getElementById("subMenuStage").setAttribute("aria-hidden", "true");
  setTimeout(() => alignCursorShard(activeIndex), 480);
}

function renderSubMenuBody(sectionId) {
  const body = document.getElementById("subMenuBody");
  if (sectionId === "profile") {
    renderProfileSection(body);
  } else if (sectionId === "research") {
    renderSelectableEntries(body, P5_SITE_DATA.researchItems, "research");
  } else if (sectionId === "projects") {
    renderSelectableEntries(body, P5_SITE_DATA.projectItems, "projects");
  } else if (sectionId === "publications") {
    renderPublicationsSection(body);
  } else if (sectionId === "skills") {
    renderSkillsSection(body);
  } else if (sectionId === "contact") {
    renderContactSection(body);
  }
}

function renderProfileSection(container) {
  const edu = P5_SITE_DATA.education;
  container.innerHTML = `
    <div class="p5-dossier-shard">
      <div class="dossier-head-row">
        <span>${P5_SITE_DATA.affiliation}</span>
        <span>RESEARCH INTERNSHIP</span>
      </div>
      <h2 style="margin:0;font-size:28px;font-weight:900;">${P5_SITE_DATA.name}</h2>
      <p style="margin:0;font-size:14px;line-height:1.65;">${P5_SITE_DATA.intro}</p>
      <div class="p5-tag-row">
        ${P5_SITE_DATA.researchInterests.map((ri) => `<span class="p5-tag">${ri}</span>`).join("")}
      </div>
      <div class="p5-action-row">
        <a class="p5-action-btn primary" href="mailto:${P5_SITE_DATA.illinoisEmail}">
          ✉ ${P5_SITE_DATA.illinoisEmail}
        </a>
        <a class="p5-action-btn secondary" href="${P5_SITE_DATA.linkedinUrl}" target="_blank" rel="noopener noreferrer">
          ↗ LINKEDIN
        </a>
      </div>
    </div>

    <div class="edu-shard exp-shard">
      <div style="font-family:var(--font-mono);font-size:11px;font-weight:800;color:var(--p5-yellow);">
        RESEARCH EXPERIENCE
      </div>
      ${P5_SITE_DATA.experience
        .map(
          (x) => `
        <div class="exp-row">
          <div class="exp-org">${x.org}</div>
          <div class="exp-meta">${x.role} · ${x.time}${x.note ? ` · ${x.note}` : ""}</div>
        </div>`
        )
        .join("")}
    </div>

    <div class="edu-shard">
      <div style="font-family:var(--font-mono);font-size:11px;font-weight:800;color:var(--p5-yellow);">
        EDUCATION
      </div>
      <div style="font-size:17px;font-weight:800;">${edu.school}</div>
      <div style="font-size:13.5px;opacity:0.9;">
        ${edu.degree} · ${edu.expected} · <strong>${edu.gpa}</strong>
      </div>
    </div>
  `;
}

function renderSelectableEntries(container, list, mode, scrollDossier = false) {
  const prevScroll = container.scrollTop;
  let curId = mode === "research" ? selectedResearchId : selectedProjectId;
  if (!list.some((item) => item.id === curId)) {
    curId = list[0].id;
  }
  const active = list.find((item) => item.id === curId) || list[0];

  container.innerHTML = `
    <div class="p5-mission-grid">
      ${list
        .map(
          (item) => `
        <button type="button" class="p5-mission-card ${item.id === active.id ? "is-selected" : ""}" data-eid="${item.id}">
          <div class="mission-meta">
            <span>${item.code}</span>
            <span class="mission-status">${item.status}</span>
          </div>
          <h3 class="mission-title">${item.title}</h3>
          <p class="mission-hook">${item.summary}</p>
        </button>
      `
        )
        .join("")}
    </div>

    <div class="p5-dossier-shard">
      <div class="dossier-head-row">
        <span>${active.org}</span>
        <span>${active.status}</span>
      </div>
      <h3 style="margin:0;font-size:19px;font-weight:800;line-height:1.3;">${active.title}</h3>
      <p style="margin:0;font-size:13.5px;line-height:1.6;">${active.summary}</p>
      ${
        active.bullets.length > 0
          ? `<ul class="dossier-bullets">
               ${active.bullets.map((b) => `<li>${b}</li>`).join("")}
             </ul>`
          : ""
      }
      ${
        active.links.length > 0
          ? `<div class="p5-action-row">
               ${active.links
                 .map(
                   (lnk, i) => `
                 <a class="p5-action-btn ${i === 0 ? "primary" : "secondary"}" href="${lnk.url}" target="_blank" rel="noopener noreferrer">
                   ↗ ${lnk.label}
                 </a>
               `
                 )
                 .join("")}
             </div>`
          : ""
      }
    </div>
  `;

  container.scrollTop = prevScroll;
  if (scrollDossier) {
    const dossier = container.querySelector(".p5-dossier-shard");
    if (dossier) {
      dossier.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  container.querySelectorAll(".p5-mission-card").forEach((card) => {
    card.addEventListener("click", () => {
      playP5Sfx("hover");
      const nextId = card.getAttribute("data-eid");
      if (mode === "research") selectedResearchId = nextId;
      else selectedProjectId = nextId;
      renderSelectableEntries(container, list, mode, true);
    });
  });
}

function renderPublicationsSection(container) {
  container.innerHTML = P5_SITE_DATA.publications
    .map(
      (pub) => `
    <article class="pub-shard">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <span class="pub-venue-badge">${pub.venue}</span>
        ${pub.note ? `<span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--p5-red);">${pub.note}</span>` : ""}
      </div>
      <h3 style="margin:0;font-size:17px;font-weight:800;line-height:1.35;">${pub.title}</h3>
      <p class="pub-citation">
        ${pub.authorsBefore}<strong>${pub.highlightAuthor}</strong>${pub.authorsAfter}
      </p>
      <div class="p5-action-row">
        ${pub.links
          .map(
            (lnk, idx) => `
          <a class="p5-action-btn ${idx === 0 ? "primary" : "secondary"}" href="${lnk.url}" target="_blank" rel="noopener noreferrer">
            ↗ ${lnk.label}
          </a>
        `
          )
          .join("")}
      </div>
    </article>
  `
    )
    .join("");
}

function renderSkillsSection(container) {
  container.innerHTML = `
    <div class="skills-shard-grid">
      ${P5_SITE_DATA.skills
        .map(
          (group) => `
        <div class="skill-shard-card">
          <h3 class="skill-shard-title">${group.category}</h3>
          <div class="p5-tag-row">
            ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderContactSection(container) {
  container.innerHTML = `
    <div class="p5-dossier-shard">
      <div class="dossier-head-row">
        <span>CONTACT // ${P5_SITE_DATA.name}</span>
        <span>${P5_SITE_DATA.affiliation}</span>
      </div>
      <h3 style="margin:0;font-size:20px;font-weight:800;">Direct Channels</h3>
      <p style="margin:0;font-size:13.5px;line-height:1.6;">
        ${P5_SITE_DATA.intro}
      </p>

      <div class="p5-action-row" style="align-items:center;">
        <button id="copyUiucBtn" type="button" class="p5-action-btn primary">
          ★ COPY ${P5_SITE_DATA.illinoisEmail}
        </button>
        <a class="p5-action-btn secondary" href="mailto:${P5_SITE_DATA.illinoisEmail}">
          ✉ ILLINOIS EMAIL
        </a>
      </div>

      <div class="p5-action-row" style="align-items:center;">
        <button id="copyGmailBtn" type="button" class="p5-action-btn primary">
          ★ COPY ${P5_SITE_DATA.gmail}
        </button>
        <a class="p5-action-btn secondary" href="mailto:${P5_SITE_DATA.gmail}">
          ✉ GMAIL
        </a>
      </div>
    </div>

    <div class="calling-card-grid">
      <a class="calling-card-link" href="${P5_SITE_DATA.linkedinUrl}" target="_blank" rel="noopener noreferrer">
        <div>
          <div>LINKEDIN</div>
          <div style="font-family:var(--font-mono);font-size:10.5px;opacity:0.8;margin-top:2px;">lian-zhang-1b2bb4380</div>
        </div>
        <span>↗</span>
      </a>
      <a class="calling-card-link" href="mailto:${P5_SITE_DATA.gmail}">
        <div>
          <div>GMAIL</div>
          <div style="font-family:var(--font-mono);font-size:10.5px;opacity:0.8;margin-top:2px;">${P5_SITE_DATA.gmail}</div>
        </div>
        <span>✉</span>
      </a>
    </div>
  `;

  const wireCopy = (btnId, email) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", () => {
      playP5Sfx("cutin");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      btn.textContent = `COPIED ★ ${email}`;
      btn.classList.remove("primary");
      btn.classList.add("secondary");
    });
  };

  wireCopy("copyUiucBtn", P5_SITE_DATA.illinoisEmail);
  wireCopy("copyGmailBtn", P5_SITE_DATA.gmail);
}

/* ==========================================================================
   7. Global Events, Static Birthday Badge & Initialization
   ========================================================================== */

function toggleSfx() {
  audioState.sfx = !audioState.sfx;
  const btn = document.getElementById("sfxToggleBtn");
  btn.setAttribute("aria-pressed", String(audioState.sfx));
  btn.textContent = audioState.sfx ? "★ SFX: ON" : "★ SFX: OFF";
  if (audioState.sfx) playP5Sfx("cutin");
}

function initGlobalEvents() {
  const charParallax = document.getElementById("characterParallax");
  const subStage = document.getElementById("subMenuStage");
  const quickRail = document.getElementById("quickNavRail");
  const menuStage = document.getElementById("mainMenuStage");
  const reelDock = document.getElementById("reelDock");
  const autoBtn = document.getElementById("autoReelBtn");

  subStage.addEventListener("click", (e) => e.stopPropagation());
  quickRail.addEventListener("click", (e) => e.stopPropagation());

  document.getElementById("sfxToggleBtn").addEventListener("click", toggleSfx);
  document.getElementById("subCloseBtn").addEventListener("click", closeSubMenu);
  document.getElementById("quickBackBtn").addEventListener("click", closeSubMenu);

  autoBtn.addEventListener("click", () => {
    reelState.autoPlay = !reelState.autoPlay;
    autoBtn.classList.toggle("is-playing", reelState.autoPlay);
    autoBtn.setAttribute("aria-pressed", String(reelState.autoPlay));
    autoBtn.textContent = reelState.autoPlay ? "⏯ AUTO" : "⏸ PAUSED";
  });

  document.querySelectorAll(".reel-node").forEach((node) => {
    node.addEventListener("click", () => {
      switchToScene(Number(node.getAttribute("data-scene-idx")));
    });
  });

  [menuStage, reelDock].forEach((el) => {
    el.addEventListener("mouseenter", () => {
      reelState.isHoverPaused = true;
    });
    el.addEventListener("mouseleave", () => {
      reelState.isHoverPaused = false;
    });
  });

  window.addEventListener(
    "wheel",
    (e) => {
      if (openSectionId) return;
      if (Math.abs(e.deltaY) < 28) return;
      const now = performance.now();
      if (now - reelState.lastWheelAt < 700) return;
      reelState.lastWheelAt = now;
      const dir = e.deltaY > 0 ? 1 : -1;
      switchToScene(currentSceneIdx + dir, dir);
    },
    { passive: true }
  );

  window.addEventListener("mousemove", (e) => {
    const nx = e.clientX / window.innerWidth;
    const ny = e.clientY / window.innerHeight;
    fxState.mouseX = nx;
    fxState.mouseY = ny;

    const dx = (nx - 0.5) * 18;
    const dy = (ny - 0.5) * 12;
    charParallax.style.transform = `translate(${-dx * 0.55}px, ${-dy * 0.35}px)`;

    if (!openSectionId) {
      document.querySelectorAll(".p5-menu-btn").forEach((btn) => {
        const r = btn.getBoundingClientRect();
        const bx = r.left + r.width / 2;
        const by = r.top + r.height / 2;
        const dist = Math.hypot(e.clientX - bx, e.clientY - by);
        if (dist < 170) {
          const factor = (1 - dist / 170) * 10;
          btn.style.setProperty("--mag-x", `${((e.clientX - bx) / 170 * factor).toFixed(1)}px`);
          btn.style.setProperty("--mag-y", `${((e.clientY - by) / 170 * factor).toFixed(1)}px`);
        } else {
          btn.style.setProperty("--mag-x", "0px");
          btn.style.setProperty("--mag-y", "0px");
        }
      });

      if (SCENES[currentSceneIdx].id === "s3" && e.clientX > window.innerWidth * 0.3) {
        for (let c = 0; c < 3; c++) {
          const cy = window.innerHeight * (0.28 + c * 0.24);
          if (Math.abs(e.clientY - cy) < 12 && fxState.cordSparks.length < 10) {
            fxState.cordSparks.push({ cordIdx: c, u: 0.15 });
          }
        }
      }
    }
  });

  window.addEventListener("click", (e) => {
    const path = typeof e.composedPath === "function" ? e.composedPath() : [];
    if (
      path.includes(subStage) ||
      path.includes(quickRail) ||
      e.target.closest(".main-menu-stage") ||
      e.target.closest(".p5-calendar-hud") ||
      e.target.closest(".reel-dock")
    ) {
      return;
    }
    spawnStarBurst(e.clientX, e.clientY, 9);
    fxState.coilEnergy = 1;
    if (openSectionId) closeSubMenu();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "1") switchToScene(0);
    else if (e.key === "2") switchToScene(1);
    else if (e.key === "3") switchToScene(2);
    else if (e.key === "ArrowRight" && !openSectionId) switchToScene(currentSceneIdx + 1, 1);
    else if (e.key === "ArrowLeft" && !openSectionId) switchToScene(currentSceneIdx - 1, -1);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveBlade(activeIndex + 1, true);
      if (openSectionId) openSubMenu(getActiveCurve()[activeIndex].id, true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveBlade(activeIndex - 1, true);
      if (openSectionId) openSubMenu(getActiveCurve()[activeIndex].id, true);
    } else if (e.key === "Enter" && !openSectionId) {
      e.preventDefault();
      openSubMenu(getActiveCurve()[activeIndex].id);
    } else if (e.key === "Escape" && openSectionId) {
      e.preventDefault();
      closeSubMenu();
    }
  });

  window.addEventListener("resize", () => alignCursorShard(activeIndex));

  document.getElementById("calMonth").textContent = P5_SITE_DATA.birthday.month;
  document.getElementById("calDay").textContent = P5_SITE_DATA.birthday.day;
  document.getElementById("calWeekday").textContent = P5_SITE_DATA.birthday.label;
}

document.addEventListener("DOMContentLoaded", async () => {
  initP5Canvas();
  renderMainMenuOnce();
  initGlobalEvents();
  startBoilingCursorLoop();

  const results = await Promise.all(SCENES.map((s) => processSceneAsset(s)));
  SCENES.forEach((s, i) => {
    if (results[i]) processedScenes[s.id] = results[i];
  });

  updateCharacterCrossGlide(currentSceneIdx, true);
  requestAnimationFrame(() => setActiveBlade(activeIndex, false));
  setTimeout(() => alignCursorShard(activeIndex), 680);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => alignCursorShard(activeIndex));
  }
});
