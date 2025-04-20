export default function HistoryItem(props: {
  date: string;
  title: string;
  description: string;
}) {
  return (
    <div className="timeline-item grid grid-cols-[9rem_1fr] items-start gap-x-4">
      <time className="font-bold text-right whitespace-nowrap">
        {props.date}
      </time>
      <div className="timeline-content">
        <h3 className="text-xl font-semibold">{props.title}</h3>
        <p>{props.description}</p>
      </div>
    </div>
  );
}
