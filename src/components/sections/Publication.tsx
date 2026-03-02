import { Card, CardContent, CardHeader } from "@/components/ui/card";
import HistoryItem from "@/components/ui/history-item";
import { publications } from "@/data/publications";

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
