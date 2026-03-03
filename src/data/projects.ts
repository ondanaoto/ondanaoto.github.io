import { ProjectEntry } from "@/types";

export const projects: ProjectEntry[] = [
  {
    title: "Curripedia",
    description:
      "算数から応用数学まで学べるブログ形式の数学学習プラットフォーム。Netflix のような体験を目指した MVP。",
    techStack: [
      "React",
      "Go",
      "ent",
      "gRPC/Connect",
      "Docker",
      "AWS (CloudFront, S3, ECS Fargate, RDS, Cognito)",
      "Terraform",
    ],
    links: [{ label: "Site", href: "https://curripedia.com" }],
  },
  {
    title: "LLM from Scratch",
    description: "大規模言語モデルの再現実装。",
    techStack: ["Python"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ondanaoto/llm_from_scratch",
      },
    ],
  },
  {
    title: "Portfolio",
    description: "このポートフォリオサイト。",
    techStack: ["Astro", "TypeScript", "Tailwind CSS"],
    links: [],
  },
];
