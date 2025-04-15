import { Card, CardContent, CardHeader } from "@/app/components/ui/card";
import HistoryItem from "./ui/history-item";

const history = [
  {
    date: "2015.04~2019.03",
    title: "Waseda University",
    description:
      "高校卒業。代数的整数論と代数幾何に興味を持ち、プログラミングを独学で学ぶ。",
  },
  {
    date: "2019.04~2022.03",
    title: "The University of Tokyo",
    description:
      "東京大学に入学。数学とプログラミングの基礎を学ぶ。修士号を取得。",
  },
  {
    date: "2022.04~2023.09",
    title: "Interprism Inc.",
    description:
      "Interprism株式会社に入社。Java/GitHubを使ったシステム開発に携わる。",
  },
  {
    date: "2023.01~",
    title: "AutoRes",
    description:
      "AutoResプロジェクトに参加。Lean4を用いた自動定理証明システムの開発に従事。",
  },
  {
    date: "2023.10~2024.07",
    title: "Freelance",
    description:
      "フリーランスとして活動開始。動画広告制作や、Go/TypeScript/Dockerを用いたシステム開発を行う。",
  },
  {
    date: "2024.08~",
    title: "OMRON SINIC X Corporation",
    description:
      "OMRON SINIC X株式会社に入社。Lean4を用いた自動定理証明システムの開発を続ける。",
  },
];
export default function History() {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Personal History</h2>
      <Card className="mb-8">
        <CardHeader>{/* <CardTitle>Personal History</CardTitle> */}</CardHeader>
        <CardContent>
          <div className="timeline space-y-8">
            {history.map((item, index) => (
              <HistoryItem
                key={index}
                date={item.date}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
