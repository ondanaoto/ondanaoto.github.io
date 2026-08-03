import { PublicationEntry } from "@/types";

export const publications: PublicationEntry[] = [
  {
    title:
      "Automated Theorem Proving by HyperTree Proof Search with Retrieval-Augmented Tactic Generator",
    venues: [
      { label: "SLACS2024", href: "https://sites.google.com/view/slacs-2024" },
      {
        label: "AITP2024",
        href: "https://aitp-conference.org/2024/abstract/AITP_2024_paper_19.pdf",
      },
      {
        label: "IBIS2024",
        href: "https://ibisml.org/ibis2024/posters/#wed",
      },
      {
        label: "TPP2024",
        href: "https://www.math.nagoya-u.ac.jp/~garrigue/tpp2024/slides/sonoda.pdf",
      },
    ],
  },
  {
    title:
      "数学推論能力を向上させる大規模言語モデルのファインチューニングに関する研究",
    venues: [
      {
        label: "NLP2025",
        href: "https://llm-jp.github.io/tuning-competition/2025/pdfs/bmb_paper.pdf",
      },
    ],
  },
  {
    title:
      "Lean Formalization of Generalization Error Bound by Rademacher Complexity and Dudley's Entropy Integral",
    venues: [
      {
        label: "PPL2025",
        href: "https://jssst-ppl.org/workshop/2025/program.html",
      },
      {
        label: "ITP2026",
        href: "https://itp-conference-2026.github.io/index.html",
      },
      { label: "arXiv", href: "https://arxiv.org/abs/2503.19605" },
    ],
  },
  {
    title:
      "Discovering New Theorems via LLMs with In-Context Proof Learning in Lean",
    venues: [{ label: "arXiv", href: "https://arxiv.org/abs/2509.14274" }],
  },
];
