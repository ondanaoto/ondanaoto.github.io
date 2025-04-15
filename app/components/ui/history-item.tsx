export default function HistoryItem(props: {
  date: string;
  title: string;
  description: string;
}) {
  return (
    <div className="timeline-item flex">
      <div className="timeline-date w-36 font-bold">{props.date}</div>
      <div className="timeline-content">
        <h3 className="text-xl font-semibold">{props.title}</h3>
        <p>{props.description}</p>
      </div>
    </div>
  );
}
