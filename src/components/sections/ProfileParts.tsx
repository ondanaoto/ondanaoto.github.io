import type { ReactNode } from "react";
import type { ValueGroup } from "@/types/content";

export interface ProfileRow {
  label: string;
  value: ReactNode;
}

export function ProfileList({ items }: { items: ProfileRow[] }) {
  return (
    <dl className="space-y-2 text-[1.0625rem] leading-[1.75]">
      {items.map((p) => (
        <div key={p.label} className="grid grid-cols-[6rem_1fr]">
          <dt className="font-bold">{p.label}</dt>
          <dd>{p.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SubSection({
  title,
  level = 3,
  children,
}: {
  title: string;
  level?: 3 | 4;
  children: ReactNode;
}) {
  const Heading = level === 3 ? "h3" : "h4";
  return (
    <section>
      <Heading
        className={
          level === 3
            ? "mb-3 text-[1.1875rem] font-bold leading-snug"
            : "mb-2 text-[1rem] font-bold leading-snug"
        }
      >
        {title}
      </Heading>
      {children}
    </section>
  );
}

export function ValueGroupList({
  groups,
  level = 3,
}: {
  groups: ValueGroup[];
  level?: 3 | 4;
}) {
  return groups.map((g) => (
    <SubSection key={g.title} title={g.title} level={level}>
      <ul className="list-disc space-y-1.5 pl-5 text-[1.0625rem] leading-[1.75]">
        {g.items.map((item) =>
          typeof item === "string" ? (
            <li key={item}>{item}</li>
          ) : (
            <li key={item.text}>
              {item.text}
              <p className="mt-0.5 text-[0.9375rem] text-mute">
                {item.items.join(", ")}
              </p>
            </li>
          ),
        )}
      </ul>
    </SubSection>
  ));
}
