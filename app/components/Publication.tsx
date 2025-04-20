import { Card, CardContent, CardHeader } from "@/app/components/ui/card";
import HistoryItem from "./ui/history-item";

const publications = [
  {
    date: "2020",
    title: "Publication: Sample Publication Title",
    description: "Description of the sample publication goes here.",
  },
  {
    date: "2021",
    title: "Lecture: Sample Lecture Title",
    description: "Description of the sample lecture goes here.",
  },
  {
    date: "2022",
    title: "Poster Session: Sample Poster Title",
    description: "Description of the sample poster session goes here.",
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
                  dateWidth={"3rem"}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
