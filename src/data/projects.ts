import { ProjectEntry } from "@/types";

export const projects: ProjectEntry[] = [
  {
    title: "Math4X",
    description:
      "算数から応用数学まで学べるブログ形式の数学学習プラットフォーム。",
    techStack: [
      "React",
      "Go",
      "ent (Go ORM)",
      "gRPC/Connect",
      "Docker",
      "AWS (CloudFront, S3, ECS Fargate, ECR, RDS, Cognito, VPC, Route 53)",
      "Terraform",
    ],
    links: [{ label: "Site", href: "https://math4x.com" }],
    site: "https://math4x.com",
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
    site: "https://github.com/ondanaoto/llm_from_scratch",
  },
  {
    title: "HIIT Timer",
    description:
      "カスタマイズ可能なHIITインターバルタイマー。テンプレート保存対応。",
    techStack: ["React", "TypeScript", "Web Audio API"],
    links: [{ label: "App", href: "/hiit" }],
    site: "/hiit",
  },
  {
    title: "Portfolio",
    description: "このポートフォリオサイト。",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    links: [],
  },
];
