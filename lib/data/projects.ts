export interface Project {
  index: string;
  title: string;
  description: string;
  tech: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    index: "01",
    title: "Sistema Digestivo",
    description:
      "Projeto interativo desenvolvido para representar o funcionamento do sistema digestório.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    index: "02",
    title: "La Velle",
    description:
      "Interface de e-commerce com foco em identidade visual e experiência do usuário.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    index: "03",
    title: "Portfólio Cinematográfico",
    description:
      "Meu próprio portfólio desenvolvido para unir tecnologia, criatividade e experiência digital.",
    tech: ["Next.js", "TypeScript", "Framer Motion"],
  },
  {
    index: "04",
    title: "Automações",
    description:
      "Projetos envolvendo automação de processos e integrações.",
    tech: ["n8n", "APIs"],
  },
];