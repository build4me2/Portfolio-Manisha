export const email = 'chandmanisha00@gmail.com';

export const navLinks = [
  { label: 'Resume', href: `${import.meta.env.BASE_URL}Manisha-Chand-Resume.pdf` },
  { label: 'GitHub', href: 'https://github.com/build4me2' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/manisha-chand-393908304/' },
  { label: 'Blog', href: 'https://build4me2.github.io/Personal-Blog/' },
  { label: 'Email', href: `mailto:${email}` },
];

export const experience = [
  {
    organization: 'AUTONOME RESEARCH LABS',
    href: 'https://autonomeresearch.com/',
    role: 'Research Lead',
    period: '2026',
    description:
      'Research collective focused on OSS and products geared towards self-governance.',
  },
  {
    organization: 'RJLF LLP',
    href: 'https://www.reichmanjorgensen.com/',
    role: 'Member of Technical Staff',
    period: 'JUN 2025 – AUG 2026',
    description:
      'Full stack development, DevOps, and enterprise automation for legal work.',
  },
  {
    organization: "PEOPLE'S SOLAR ENERGY FUND",
    href: 'https://psef.network/',
    role: 'Software Developer & Research Intern',
    period: 'JAN – MAY 2026',
    description:
      'Drafted software and DevOps path for fund networking and resource sharing.',
  },
  {
    organization: 'CITY COLLEGE OF SAN FRANCISCO',
    href: 'https://ccsf.edu/',
    role: 'Programming Tutor & Grader',
    period: '2024',
    description: 'Supported students in introductory Python and Java courses.',
  },
];

export const openSource = [
  { title: 'The-AI-Alliance/tapestry', href: 'https://github.com/The-AI-Alliance/tapestry' },
  { title: 'lean-dojo/TorchLean', href: 'https://github.com/lean-dojo/TorchLean' },
  { title: 'NVIDIA/cuda-rust', href: 'https://github.com/NVIDIA/cuda-rust' },
  { title: 'coredac/neura', href: 'https://github.com/coredac/neura' },
];

export const projects = [
  {
    title: 'DSV4 Spark 1M',
    href: 'https://github.com/autonome-research/dsv4-spark-1m',
    meta: 'PYTHON · VLLM · 1M-TOKEN CONTEXT',
  },
  {
    title: 'FourCastNet 3 Finetune',
    href: 'https://github.com/build4me2/fourcastnet3-finetune',
    meta: 'PYTHON · WEATHER AI · REGIONAL FINE-TUNING',
  },
  {
    title: 'CodexMicro Driver',
    href: 'https://github.com/build4me2/codexmicro-driver',
    meta: 'C · KERNEL MODULE · LINUX',
  },
  {
    title: 'Chiya Pasal',
    href: 'https://github.com/autonome-research/chiya-pasal',
    meta: 'TYPESCRIPT · SQLITE · LLM AGENTS',
  },
  {
    title: 'Hephaestus',
    href: 'https://github.com/autonome-research/hephaestus',
    meta: 'PYTHON · BUILD123D · PARAMETRIC CAD',
  },
  {
    title: 'Basic File System',
    href: 'https://github.com/build4me2/Basic-Filesystem',
    meta: 'C · LINUX · OS',
  },
  {
    title: 'Stack Machine Interpreter',
    href: 'https://github.com/build4me2/Stack-Machine-Interpreter',
    meta: 'JAVA · VM',
  },
  {
    title: 'Police Dispatch Analytics',
    href: 'https://github.com/build4me2/Police-Dispatch-Analytics',
    meta: 'C · POSIX THREADS · OS',
  },
];

export const about = [
  "I'm interested in the places where a good idea runs into a hard limit: a memory budget, a power envelope, a trust boundary. I like asking what a system costs before asking what it can do.",
  'Most of the interesting work happens in the layer between the idea and the machine: the compiler, the kernel, the protocol. Those abstractions decide whether a system can be shared, or whether only the people who can afford it get to use it.',
];
