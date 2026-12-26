import type { ReactNode } from "react";
import type { ProfileItem, ValueGroup } from "@/types/content";

export function ProfileList({ items }: { items: ProfileItem[] }) {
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
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-3 text-[1.1875rem] font-bold leading-snug">{title}</h3>
      {children}
    </section>
  );
}

export function ValueGroupList({ groups }: { groups: ValueGroup[] }) {
  return groups.map((g) => (
    <SubSection key={g.title} title={g.title}>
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
