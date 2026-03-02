import { Card, CardContent, CardHeader } from "@/components/ui/card";
import HistoryItem from "@/components/ui/history-item";
import { history } from "@/data/history";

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
