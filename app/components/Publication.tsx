import { Card, CardContent, CardHeader } from "@/app/components/ui/card";
import HistoryItem from "./ui/history-item";

const publications = [
  {
    date: "2024.08",
    title:
      "Automated Theorem Proving by HyperTree Proof Search with Retrieval-Augmented Tactic Generator",
    description: "SLACS2024",
    link: "https://sites.google.com/view/slacs-2024",
    dateWidth: "3rem",
  },
  {
    date: "2024.09",
    title:
      "Automated Theorem Proving by HyperTree Proof Search with Retrieval-Augmented Tactic Generator",
    description: "AITP2024",
    link: "https://aitp-conference.org/2024/abstract/AITP_2024_paper_19.pdf",
    dateWidth: "3rem",
  },
  {
    date: "2024.11",
    title:
      "Automated Theorem Proving by HyperTree Proof Search with Retrieval-Augmented Tactic Generator",
    description: "IBIS2024",
    link: "https://ibisml.org/ibis2024/posters/#wed",
    dateWidth: "3rem",
  },
  {
    date: "2024.11",
    title:
      "Automated Theorem Proving by HyperTree Proof Search with Retrieval-Augmented Tactic Generator",
    description: "TPP2024",
    link: "https://www.math.nagoya-u.ac.jp/~garrigue/tpp2024/slides/sonoda.pdf",
    dateWidth: "3rem",
  },
  {
    date: "2025.02",
    title:
      "数学推論能力を向上させる大規模言語モデルの ファインチューニングに関する研究",
    description: "NLP2025",
    link: "https://llm-jp.github.io/tuning-competition/pdfs/bmb_paper.pdf",
    dateWidth: "3rem",
  },
  {
    date: "2025.03",
    title: "LeanによるRademacher複雑度の形式化に向けて",
    description: "PPL2025",
    link: "https://jssst-ppl.org/workshop/2025/program.html",
    dateWidth: "3rem",
  },
  {
    date: "2025.03",
    title:
      "Lean Formalization of Generalization Error Bound by Rademacher Complexity",
    description: "preprint",
    link: "https://arxiv.org/abs/2503.19605",
    dateWidth: "3rem",
  },
];

export default function Publication() {
  return (
    <>
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">
          Past Publications, Lectures, and Poster Sessions
        </h2>
        <Card className="mb-8">
          <CardHeader>{/* <CardTitle>Achievements</CardTitle> */}</CardHeader>
          <CardContent>
            <div className="timeline space-y-8">
              {publications.map((pub, index) => (
                <HistoryItem
                  key={index}
                  date={pub.date}
                  title={pub.title}
                  description={pub.description}
                  link={pub.link}
                  dateWidth={pub.dateWidth}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
