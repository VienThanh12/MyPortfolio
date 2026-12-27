export type SocialNetworkType = 'linkedin' | 'github';
export interface ExperienceItem {
  time: string;
  company: string;
  companyURL: string;
  title: string;
  list: string[];
  stack?: string[];
}

export const PROFILE = {
  name: 'Vien Ha',
  headline: 'AI Engineer at Huawei, working on agentic AI and AI safety',
  location: 'Helsinki, Finland',
  email: 'vienha.work@gmail.com',
  about: [
    'I make LLM-powered and agentic systems safer and more reliable in the HarmonyOS ecosystem. Before that, I spent two and a half years at Nokia, where I built agentic and generative AI tools, including one adopted by 1,000+ engineers.',
    'I enjoy turning AI research into production-ready systems.',
  ],
};

export const SOCIAL_NETWORK_LINKS: Record<SocialNetworkType, string> = {
  linkedin: 'https://www.linkedin.com/in/vienha',
  github: 'https://github.com/VienThanh12',
};

export const skillGroups: { name: string; items: string[] }[] = [
  {
    name: 'AI',
    items: [
      'LLMs',
      'RAG',
      'AI agents',
      'multi-agent orchestration',
      'MCP',
      'OpenAI Agents SDK',
      'LangGraph',
      'function calling',
      'AI safety',
    ],
  },
  { name: 'Languages', items: ['Python', 'TypeScript', 'C/C++', 'Rust'] },
  { name: 'Web', items: ['FastAPI', 'Node.js', 'React', 'Next.js'] },
  { name: 'Infrastructure', items: ['Docker', 'Kubernetes', 'CI/CD', 'Prometheus', 'Grafana'] },
  { name: 'Data', items: ['Vector databases', 'PostgreSQL', 'MongoDB', 'Redis'] },
];

export const experienceProps: ExperienceItem[] = [
  {
    time: 'Nov 2026 - Present',
    company: 'Huawei',
    companyURL: 'https://www.huawei.com',
    title: 'AI Engineer',
    list: ['Work on agentic AI alignment, LLM safety and content safety for HarmonyOS'],
  },
  {
    time: 'May 2024 - Nov 2026',
    company: 'Nokia',
    companyURL: 'https://www.nokia.com',
    title: 'AI Engineer',
    list: [
      'Co-developed AI4Code, an agentic knowledge-transfer tool adopted by 1,000+ engineers',
      'Owned the frontend of Nokia AgentOS, an agent runtime adopted by 20+ internal teams; also contributed to backend and containerization',
      'Built and maintained MCP servers for AI-driven workflows',
      'Took code ownership of a 5G RAN control plane feature and delivered it on time',
      'Delivered 10+ AI and automation initiatives and reusable GenAI architectures for R&D',
      'Kept two production systems running through monitoring and fast issue resolution',
    ],
    stack: ['Large Language Models', 'AI agents', 'MCP', 'Python', 'React', 'Docker'],
  },
];

export interface ProjectItem {
  title: string;
  description: string;
  part?: string; // what I did in a team project
  label?: string;
  stack?: string[];
  url?: string;
  image?: string;
}

export const personalProjects: ProjectItem[] = [
  {
    title: 'Flow Optimizer',
    description:
      '2nd place in the Valmet and HSY challenge at Junction 2025. Multi-agent forecasting that schedules pumps in real time and can cut energy costs by up to 15%.',
    part: 'most of the React dashboard, plus work on the FastAPI backend, the agents and the Docker setup.',
    stack: ['FastAPI', 'React', 'Vite', 'Tailwind'],
    url: 'https://github.com/alexha11/Junction-2025',
  },
  {
    title: 'Nokia AgentOS',
    label: 'Internal Nokia work',
    description:
      'Agent runtime with YAML configuration and MCP tooling, built on the OpenAI Agents SDK.',
  },
  {
    title: 'AI4Code',
    label: 'Internal Nokia work',
    description:
      'Agentic knowledge-transfer tool for telecom engineers, built by a 7-engineer global team.',
  },
  {
    title: 'AI Vantage',
    label: 'Internal Nokia work',
    description: 'AI assistant for telecom knowledge and case handling.',
  },
  {
    title: 'Hackathon Junction Project',
    description:
      'Easily visualize and quickly generate simple 3D building models with basic inputs from 2D images.',
    stack: ['React.js', 'Ant Design', 'Neural Networks', 'Spatial AI', 'Machine Learning', 'Python', '2D to 3D Conversion'],
    url: 'https://hackathon-junction-projects.vercel.app',
    image: '/hackathon_project.png',
  },
];

export const education = [
  {
    school: 'University of Helsinki',
    degree: 'MSc Computer Science',
    time: 'Sep 2025 - Dec 2026',
    grade: '4.72/5',
    note: 'Thesis written with Nokia, comparing Rust and C++',
    thesis: 'Performance, Safety, and Engineering Trade-offs of Rust and C++ in Nokia RAN Control-Plane Systems',
  },
  {
    school: 'Seinäjoki University of Applied Sciences (SeAMK)',
    degree: 'B.Eng. Automation Engineering',
    time: 'Sep 2022 - May 2025',
    grade: '4.87/5',
    note: 'Completed a year early',
  },
];

export const certificationsAndAwards: { title: string; detail: string }[] = [
  { title: '2nd place, Valmet and HSY challenge', detail: 'Junction 2025' },
  { title: 'Microsoft Certified: DevOps Engineer Expert', detail: '2025' },
  { title: 'DevOps with Kubernetes', detail: 'University of Helsinki, 2026' },
  { title: 'SeAMK Scholarship', detail: '2025' },
  { title: 'Informatics olympiad medal', detail: 'Vietnam' },
];
