interface HistoryItemProps {
  date: string;
  title: string;
  description: React.ReactNode;
  dateWidth?: string;
  link?: string;
}

export default function HistoryItem({
  date,
  title,
  description,
  dateWidth = "9rem",
  link,
}: HistoryItemProps) {
  return (
    <div
      className="timeline-item grid items-start gap-x-4"
      style={{ gridTemplateColumns: `${dateWidth} 1fr` }}
    >
      <time className="font-bold text-right whitespace-nowrap">{date}</time>
      <div className="timeline-content">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p>
          {description}
          {link && (
            <span className="ml-2">
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline break-words transition-colors duration-150"
              >
                link
              </a>
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
