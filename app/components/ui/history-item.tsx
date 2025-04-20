interface HistoryItemProps {
  date: string;
  title: string;
  description: string;
  dateWidth?: string;
}

export default function HistoryItem({
  date,
  title,
  description,
  dateWidth = "9rem",
}: HistoryItemProps) {
  return (
    <div
      className="timeline-item grid items-start gap-x-4"
      style={{ gridTemplateColumns: `${dateWidth} 1fr` }}
    >
      <time className="font-bold text-right whitespace-nowrap">{date}</time>
      <div className="timeline-content">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
