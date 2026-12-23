// ---------------------------------------------------------------
// Site config
// ---------------------------------------------------------------

// Set to false to hide "// Runs Linux. Mains Viego. Ships anyway."
// under the hero buttons (e.g. for conservative applications).
export const SHOW_TAGLINE = true;

export const LINKS = {
  email: "harrisadnan12@gmail.com",
  github: "https://github.com/harris-ali1",
  linkedin: "https://www.linkedin.com/in/harris-ali1/",
  resume: "assets/resume.pdf",
};

// ---------------------------------------------------------------
// Projects
// images: first one is shown by default; the rest appear as
// thumbnails under it. Leave images empty for a labeled placeholder.
// ---------------------------------------------------------------

export const PROJECTS = [
  {
    title: "TaskIQ",
    tags: ["AI / Automation", "Python", "React", "Node.js", "PostgreSQL", "Gemini API"],
    desc: "An AI automation startup I founded. TaskIQ answers inbound leads for service businesses like med spas and home services in 1–3 minutes, where 24–48 hours is normal for the industry. Each message is scored 0–100, classified by intent and urgency, and given a drafted reply in the business's voice. Gemini 2.5 Flash returns structured JSON that streams into the UI as it's parsed, and a revenue-at-risk engine estimates what an ignored lead would cost using per-vertical ticket values and the model's confidence score. React frontend, Node.js REST API, PostgreSQL.",
    features: [
      "Lead scoring 0–100",
      "Intent and urgency detection",
      "Replies drafted in the business's voice",
      "Revenue-at-risk estimate per ignored lead",
    ],
    result: "Replies in 1–3 minutes, where 24–48 hours is normal.",
    images: [
      { src: "assets/taskiq-demo.png", caption: "TaskIQ lead inbox with scored leads and drafted replies" },
      { src: "assets/taskiq-landing.png", caption: "TaskIQ landing page" },
    ],
    live: "https://taskiq.dev/",
  },
  {
    title: "UH Receptionist Robot",
    tags: ["AI / LLM", "Python", "RAG", "ChromaDB", "Llama 3.1", "HRI"],
    desc: "An LLM receptionist robot that answers questions about the University of Houston and tells you how sure it is, built with Ilan Lipsky for a Human-Robot Interaction course. Questions go through dense retrieval (BGE embeddings in ChromaDB, with a BM25 baseline) over a knowledge base of public UH pages, and Llama-3.1-8B answers from the top 5 passages. To measure confidence, the robot samples 10 answers, groups them by meaning with an NLI model, and turns the agreement into a calibrated probability with isotonic regression. It then answers plainly, says \"I believe…\", or says \"I'm not sure, but…\". The LLM's own stated confidence couldn't tell right answers from wrong ones (AUROC 0.50); the calibrated score could (0.94). In 45 simulated user sessions, showing calibrated confidence cut how often users followed a wrong answer from 73% to 27%.",
    features: [
      "Dense retrieval with a BM25 baseline",
      "Self-consistency with NLI grouping",
      "Isotonic calibration (ECE, Brier, AUROC)",
      "Three ways of stating confidence",
    ],
    result: "Calibrated confidence cut users following wrong answers from 73% to 27%.",
    images: [{ src: "assets/uhr-results.png", caption: "Calibrated confidence vs. the LLM's own: over-reliance and AUROC" }],
    github: "https://github.com/harris-ali1/uh_receptionist",
  },
  {
    title: "Opinion Spam Detection",
    tags: ["ML / NLP", "Python", "scikit-learn", "XGBoost"],
    desc: "Compared 10 models (Naive Bayes, SVM, Random Forest, XGBoost, DistilBERT) for detecting Yelp-filtered reviews on 1,000 Yelp reviews, testing word n-grams against engineered behavioral features like temporal bursts and rating deviation. The first Random Forest caught only 1 of 80 fake reviews (0.01 recall); switching to TF-IDF, balanced class weights, and macro-F1 GridSearchCV tuning raised that to 24 of 80. Unregularized XGBoost hit 99.5% training accuracy, a clear overfit, which L2 regularization and shallower trees exposed. With this little data, plain Naive Bayes on word n-grams had the best test accuracy (63.5%), ahead of DistilBERT.",
    features: ["10 models compared", "Yelp review data", "Classic and boosted models"],
    // 63.5% is the best test accuracy from the existing project description and report.
    result: "Best of ten models reached 63.5% test accuracy on held-out Yelp reviews.",
    images: [
      { src: "assets/osd.png", caption: "Opinion Spam Detection" },
      { src: "assets/osd-results-table.png", caption: "Test accuracy for all 10 models" },
      { src: "assets/osd-cm-naive-bayes-rf.png", caption: "Naive Bayes vs. the original Random Forest, which caught 1 of 80 fake reviews" },
      { src: "assets/osd-cm-tuned-rf.png", caption: "Random Forest after balanced class weights and tuning: 24 of 80 caught" },
      { src: "assets/osd-cm-xgboost.png", caption: "XGBoost, unregularized vs. regularized" },
      { src: "assets/osd-cm-distilbert.png", caption: "DistilBERT: 14 of 80 caught" },
    ],
    github: "https://github.com/harris-ali1/Opinion_Spam_Detection",
    report: "assets/opinion-spam-detection-report.pdf",
  },
  {
    title: "Trajectory Optimizer",
    tags: ["Optimization", "Python", "NumPy", "SciPy"],
    desc: "Minimum-fuel climb to 3,000 m for a nonlinear aircraft model (altitude, velocity, mass; thrust and flight path angle as controls), solved two ways. Single shooting with SciPy's root finder is limited to constant controls and burns 130.48 kg; with a bad initial guess (5,000 N, −15°) its Jacobian goes ill-conditioned and the solver fails outright. Trapezoidal direct collocation in CasADi, with exact derivatives passed to IPOPT, schedules thrust and flight path angle over time and burns 127.10 kg, a 2.6% improvement. A mesh refinement study over 20 to 150 nodes measured how fuel burn and compute time change with grid size.",
    features: ["Direct collocation", "Minimum-fuel objective", "NumPy / SciPy solvers"],
    result: "Cuts minimum fuel burn by 2.6%.",
    images: [
      { src: "assets/ato.png", caption: "Aircraft Trajectory Optimization" },
      { src: "assets/ato-climb-trajectory.png", caption: "Optimized climb: 0 to 3,000 m over 30 km in a fixed 240 s" },
      { src: "assets/ato-velocity-thrust.png", caption: "Thrust ramps up gradually instead of running at maximum" },
      { src: "assets/ato-gamma-mass.png", caption: "Flight path angle stays shallow through the main climb; mass drops from 8,000 kg" },
      { src: "assets/ato-mesh-convergence.png", caption: "Mesh refinement: fuel burn and compute time for N = 20 to 150 nodes" },
    ],
    github: "https://github.com/harris-ali1/Aircraft_Trajectory_Optimization",
    report: "assets/aircraft-trajectory-optimization-report.pdf",
  },
  {
    title: "Coogs Music",
    tags: ["Full-Stack", "Go", "SQL", "HTML"],
    desc: "A full-featured music database application built with a team. Users can browse, add, update, and delete music records. Features artist pages, album listings, and song management with a clean UI backed by a relational database.",
    features: ["Full CRUD", "Relational SQL schema", "Built with a team in Go"],
    result: "A fully functional music app.",
    images: [{ src: "assets/coogs-music.png", caption: "Coogs Music app" }],
    github: "https://github.com/harris-ali1/CoogMusic",
  },
];

// ---------------------------------------------------------------
// Experience
// ---------------------------------------------------------------

export const SUMMARY = [
  { label: "Now", items: ["Founder, TaskIQ", "M.S. CS student, UH"] },
  {
    label: "Highlights",
    items: [
      "TaskIQ: lead replies in 1–3 min vs 24–48 hrs",
      "3.7 GPA, M.S. CS",
      "$5,100 research fellowship",
      "Red Bull, Gen.G, TDECU and Monster partners",
    ],
  },
];

// current: true gives the entry the teal "active" marker.
export const TIMELINE = [
  { date: "Nov 2025 – Present", title: "Founder, TaskIQ", detail: "AI lead automation for service businesses", current: true },
  { date: "2025 – 2027", title: "M.S. Computer Science", detail: "University of Houston", current: true },
  { date: "Aug 2026 – Dec 2026", title: "Director of Tutoring, CougarCS", detail: "University of Houston · Tutors and workshops for core CS courses" },
  { date: "Summer 2024", title: "Research Assistant", detail: "Summer Research Fellowship, UH · Dr. Weihang Zhu · RAG over 2,000+ offshore crane incident reports" },
  { date: "2024", title: "President, Coog Esports", detail: "1,000+ members · CougarCon, 2,100 attendees" },
  { date: "Jan – May 2024", title: "Coding Instructor", detail: "Code Ninjas · Python and JavaScript for students aged 8–16" },
  { date: "2022 – 2024", title: "B.S. Computer Science", detail: "University of Houston · Dean's List" },
  { date: "2020 – 2022", title: "A.S. Computer Science", detail: "Houston Community College" },
];

export const SKILLS = [
  { title: "Languages", items: ["Python", "JavaScript / TypeScript", "Java", "C++ / C#", "SQL", "PHP", "Go"] },
  { title: "Frontend", items: ["React", "Next.js", "Vue / Nuxt", "Tailwind CSS"] },
  { title: "Backend & Cloud", items: ["Node.js / Express", "REST APIs", "PostgreSQL / MySQL", "AWS / GCS", "Docker / Kubernetes"] },
  { title: "AI / ML", items: ["Gemini API", "RAG / ChromaDB", "Structured outputs", "scikit-learn / XGBoost", "DistilBERT"] },
];