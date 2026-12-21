export const PROFILE = {
  name: 'Anushka Shakya',
  username: 'furged',
  role: 'AI / Research',
  location: 'Ghaziabad, India',
  email: 'anushkashakyacse@gmail.com',
  photoPath: '/assets/profile.jpg',
  resumePath: '/assets/Anushka_Shakya_Resume.pdf',
  resumeFilename: 'Anushka_Shakya_Resume.pdf',
  aboutParagraph:
    "I'm Anushka, a computer science student exploring the world of AI, machine learning, and language models. I like experimenting with ideas, building things from scratch, and occasionally going down rabbit holes that have absolutely nothing to do with the original problem.",
  meetIntro:
    'B.Tech CSE (AI) undergraduate building retrieval pipelines, tokenization experiments, and neural surrogate models.',
};

export const SKILLS = [
  { id: 'python', name: 'Python', category: 'Programming' },
  { id: 'cpp', name: 'C++', category: 'Programming' },
  { id: 'sql', name: 'SQL', category: 'Programming' },
  { id: 'ml', name: 'Machine Learning', category: 'AI / Machine Learning' },
  { id: 'dl', name: 'Deep Learning', category: 'AI / Machine Learning' },
  { id: 'tensorflow', name: 'TensorFlow', category: 'AI / Machine Learning' },
  { id: 'pytorch', name: 'PyTorch', category: 'AI / Machine Learning' },
  { id: 'sklearn', name: 'Scikit-learn', category: 'AI / Machine Learning' },
  { id: 'numpy', name: 'NumPy', category: 'Data' },
  { id: 'pandas', name: 'Pandas', category: 'Data' },
  { id: 'git', name: 'Git', category: 'Development' },
  { id: 'github', name: 'GitHub', category: 'Development' },
];

export const EDUCATION = [
  {
    period: 'Expected 2028',
    institution: 'KIET Group of Institutions',
    degree: 'B.Tech - Computer Science and Engineering (Artificial Intelligence)',
    location: 'Ghaziabad, India',
  },
];

export const CERTIFICATIONS = [
  {
    year: '2025',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
  },
  {
    year: '2026',
    title: 'AWS Certified Machine Learning Engineer – Associate',
    issuer: 'Amazon Web Services',
  },
];

export const PROJECTS = [
  {
    id: 'nativerag',
    name: 'NativeRAG',
    repo: 'https://github.com/furged/browser-rag',
    demo: null,
    description:
      'A fully browser-based Retrieval-Augmented Generation application that allows users to upload PDFs, extract and chunk text, generate local embeddings, store vectors in IndexedDB, and perform semantic retrieval with local LLM inference.',
    highlights: [
      'Browser-side PDF ingestion',
      'Sentence-aware chunking',
      'Local embeddings',
      'IndexedDB vector storage',
      'Cosine similarity retrieval',
      'Local language model inference',
      'No backend infrastructure required',
    ],
    tech: ['JavaScript', 'React', 'Vite', 'Hugging Face Transformers.js', 'PDF.js', 'IndexedDB'],
  },
  {
    id: 'phonetic-tokenizer',
    name: 'Sound Over Spelling: Phonetic Tokenizer',
    repo: 'https://github.com/furged/phonetic-tokenizer',
    demo: null,
    description:
      'A comparative study of Roman, Devanagari and phonetic BPE tokenization for Hinglish language modelling.',
    highlights: [
      'Three tokenization pipelines',
      'Hinglish normalization',
      'IPA-based phonetic representation',
      'BPE tokenizer comparison',
      'Controlled experiments across four random seeds',
      'Lower mean bits per original Roman character for the phonetic pipeline in the reported experiment',
    ],
    tech: ['Python', 'PyTorch', 'BPE', 'Epitran', 'NLP', 'nanoGPT-style Transformer'],
  },
  {
    id: 'oceanembed',
    name: 'OceanEmbed',
    repo: 'https://github.com/furged/oceanEmbed-Prototype',
    demo: null,
    description:
      'A deep-learning platform for reconstructing three-dimensional ocean temperature structures from multi-satellite surface observations over the North Indian Ocean.',
    highlights: [
      'Interactive 3D ocean visualization',
      'Vertical temperature reconstruction',
      'Neural operator architectures',
      'Argo float validation',
      'Scientific visualization and analysis',
    ],
    tech: ['Python', 'PyTorch', 'FastAPI', 'Next.js', 'React', 'TypeScript', 'Three.js'],
  },
  {
    id: 'neural-surrogate',
    name: 'Neural Surrogate Modelling',
    repo: 'https://github.com/furged/neuro-surrogate-ds',
    demo: null,
    description:
      'A neural surrogate modelling prototype exploring whether trained neural networks can replace computationally expensive numerical solvers for the 2D Heat Equation.',
    highlights: [
      'Finite-difference data generation',
      'CNN baseline',
      'Fourier Neural Operator',
      'Autoregressive rollout evaluation',
      'Error accumulation analysis',
      'Inference speed benchmarking',
    ],
    tech: ['Python', 'PyTorch', 'CNN', 'Fourier Neural Operator', 'NumPy', 'Matplotlib'],
  },
  {
    id: 'discode',
    name: 'DisCode',
    repo: 'https://github.com/furged/DisCode',
    demo: null,
    description:
      'A semantic codebase search and retrieval system that understands natural-language questions and retrieves relevant functions and classes from code repositories.',
    highlights: [
      'Multi-language code parsing',
      'Tree-sitter-based function extraction',
      'Semantic code search',
      'Gemini embeddings',
      'SQLite and sqlite-vec storage',
      'Self-correcting retrieval',
      'MCP server integration',
    ],
    tech: ['Python', 'Tree-sitter', 'Gemini API', 'FastAPI', 'SQLite', 'sqlite-vec', 'MCP'],
  },
  {
    id: 'sentinel-ai',
    name: 'Sentinel AI',
    repo: 'https://github.com/furged/meta-model-failure-prediction',
    demo: 'https://huggingface.co/spaces/furged/sentinel-ai',
    description:
      'A meta-learning system that predicts when a sentiment classification transformer is likely to make an incorrect prediction.',
    highlights: [
      'DistilBERT failure prediction',
      'VADER and TF-IDF features',
      'Confidence and entropy features',
      'Calibrated Random Forest meta-model',
      'Interactive Flask dashboard',
      'Deployed on Hugging Face Spaces',
    ],
    tech: ['Python', 'PyTorch', 'DistilBERT', 'Hugging Face Transformers', 'Scikit-learn', 'Flask', 'VADER'],
  },
];

export const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@furged',
    url: 'https://github.com/furged',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'anushka-shakya-profile',
    url: 'https://www.linkedin.com/in/anushka-shakya-profile',
  },
  {
    id: 'huggingface',
    label: 'Hugging Face',
    handle: '@furged',
    url: 'https://huggingface.co/furged',
  },
  {
    id: 'kaggle',
    label: 'Kaggle',
    handle: '@anushkashakya',
    url: 'https://www.kaggle.com/anushkashakya',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: '@furged',
    url: 'https://leetcode.com/u/furged/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@6chiya',
    url: 'https://www.instagram.com/6chiya/',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'anushkashakyacse@gmail.com',
    url: 'mailto:anushkashakyacse@gmail.com',
  },
];
