// Newest first. To add one: put the image in public/ and add an entry at the top.

export interface ICertificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string; // file in public/
  certificateUrl?: string; // public credential page; without one, the card opens the image
}

export const certificates: ICertificate[] = [
  {
    id: 'devops-with-kubernetes',
    title: 'DevOps with Kubernetes',
    issuer: 'University of Helsinki',
    date: 'Jan 2026',
    imageUrl: '/DevOps_with_Kubernetes_cert.jpg',
    certificateUrl: 'https://courses.mooc.fi/certificates/validate/j93hfxqfi8akt4h',
  },
  {
    id: 'big-data-platforms',
    title: 'Big Data Platforms',
    issuer: 'University of Helsinki',
    date: 'Dec 2025',
    imageUrl: '/Big_Data_Platforms_cert.jpg',
    certificateUrl: 'https://certificates.mooc.fi/validate/0rt6l0mpulo',
  },
  {
    id: 'fundamentals-of-mcp',
    title: 'Fundamentals of MCP',
    issuer: 'Hugging Face',
    date: 'Jun 2025',
    imageUrl: '/Fundamentals_of_MCP_cert.jpg',
    certificateUrl: 'https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/Vien114/2025-06-15.png',
  },
  {
    id: 'introduction-to-kubernetes',
    title: 'Introduction to Kubernetes',
    issuer: 'Microsoft',
    date: 'Dec 2024',
    imageUrl: '/Intro_to_Kuber.png',
  },
  {
    id: 'introduction-to-docker-containers',
    title: 'Introduction to Docker containers',
    issuer: 'Microsoft',
    date: 'Dec 2024',
    imageUrl: '/Intro_to_docker_containers.png',
  },
  {
    id: 'deploy-and-run-a-containerized-web-app-with-azure-app-service',
    title: 'Deploy and run a containerized web app with Azure App Service',
    issuer: 'Microsoft',
    date: 'Dec 2024',
    imageUrl: '/Deploy_Azure.png',
  },
  {
    id: 'describe-cloud-computing',
    title: 'Describe cloud computing',
    issuer: 'Microsoft',
    date: 'Dec 2024',
    imageUrl: '/Describe_cloud_computing_cert.png',
  },
  {
    id: 'describe-cloud-service-types',
    title: 'Describe cloud service types',
    issuer: 'Microsoft',
    date: 'Dec 2024',
    imageUrl: '/Describe_cloud_ser_cert.png',
  },
  {
    id: 'describe-the-benefits-of-using-cloud-services',
    title: 'Describe the benefits of using cloud services',
    issuer: 'Microsoft',
    date: 'Dec 2024',
    imageUrl: '/Describe_the_benefits_cert.png',
  },
  {
    id: 'introduction-to-cloud-computing',
    title: 'Introduction to Cloud Computing',
    issuer: 'Skillsoft',
    date: 'Dec 2024',
    imageUrl: '/Intro_to_cloud_computing_cert.png',
    certificateUrl: 'https://skillsoft.digitalbadges-eu.skillsoft.com/4e902c99-cfac-445d-a053-5097fa490075',
  },
  {
    id: 'junction-2024-certificate',
    title: 'Junction 2024 Certificate',
    issuer: 'Junction',
    date: 'Nov 2024',
    imageUrl: '/Junction_Cert.png',
  },
  {
    id: 'learning-kubernetes',
    title: 'Learning Kubernetes',
    issuer: 'LinkedIn',
    date: 'Oct 2024',
    imageUrl: '/Learning_Kuber_cert.jpg',
  },
  {
    id: 'react-js-essential-training',
    title: 'React.js Essential Training',
    issuer: 'LinkedIn',
    date: 'Jun 2024',
    imageUrl: '/ReactJS_cert.jpg',
  },
  {
    id: 'introduction-to-large-language-models',
    title: 'Introduction to Large Language Models',
    issuer: 'LinkedIn',
    date: 'May 2024',
    imageUrl: '/Intro_LLM_cert.jpg',
  },
  {
    id: 'full-stack-web-development',
    title: 'Full-Stack Web Development',
    issuer: 'University of Helsinki',
    date: 'July 2023',
    imageUrl: '/fullstack_cert.png',
    certificateUrl: 'https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/823ad579ac4a3d9b137f32456f0d5f32',
  },
];
