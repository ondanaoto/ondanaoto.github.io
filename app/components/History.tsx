import { Card, CardContent, CardHeader } from "@/app/components/ui/card";
import HistoryItem from "./ui/history-item";

const history = [
  {
    date: "2015.04~2019.03",
    title: "Waseda University",
    description:
      "Studied mathematics with a particular interest in algebraic number theory and algebraic geometry.",
  },
  {
    date: "2019.04~2022.03",
    title: "The University of Tokyo",
    description:
      "Conducted research in arithmetic geometry and quasi‑homogeneous vector spaces. Earned a Master’s degree.",
  },
  {
    date: "2022.04~2023.09",
    title: "Interprism Inc.",
    description: "Engaged in system development using Java and GitHub.",
  },
  {
    date: "2023.01~",
    title: "AutoRes",
    description:
      "Involved in the development of an automated theorem‑proving system using Lean4 and Python.",
  },
  {
    date: "2023.10~2024.07",
    title: "Freelance",
    description:
      "Started working as a freelancer, producing video advertisements and developing systems with Go, TypeScript, PostgreSQL and Docker.",
  },
  {
    date: "2024.08~",
    title: "OMRON SINIC X Corporation",
    description:
      "Continuing to develop an automated theorem‑proving system using Lean4 and Python, as a Developer and Project Manager.",
  },
  {
    date: "2024.08~",
    title: "RIKEN TRIP-AGIS",
    description:
      "Developing foundational models for automated theorem proving in the field of mathematical sciences as a visiting engineer.",
  },
];

export default function History() {
  return (
    <>
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Personal History</h2>
        <Card className="mb-8">
          <CardHeader>
            {/* <CardTitle>Personal History</CardTitle> */}
          </CardHeader>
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
    </>
  );
}
