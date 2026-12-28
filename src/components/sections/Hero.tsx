import identity from "@/content/identity.json";
import type { Identity } from "@/types/content";
import RetroWindow from "@/components/retro/RetroWindow";
import RetroButton from "@/components/retro/RetroButton";

const id = identity as Identity;

const nav: { label: string; href: string }[] = [
  { label: "プロフィール", href: "#profile" },
  { label: "大切にしたいこと", href: "#values" },
  { label: "経歴", href: "#trajectory" },
  { label: "個人開発", href: "#projects" },
  { label: "研究実績", href: "#research" },
  { label: "スキル", href: "#skills" },
];

export default function Hero() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center gap-12 py-16 md:gap-16">
      <RetroWindow
        className="w-full max-w-[34rem]"
        bodyClassName="px-6 py-8 text-center md:px-12 md:py-10"
      >
        <h1 className="text-[2.25rem] md:text-[3.25rem] font-black leading-[1.15] tracking-[0.02em]">
          {id.name}
        </h1>
        <p className="mt-2 font-mono text-[0.8125rem] md:text-[0.875rem] tracking-[0.06em]">
          Forward Deployed Engineer
        </p>
        <p className="mt-6 text-left text-[0.9375rem] leading-[1.8] text-mute">
          {id.summary}
        </p>
      </RetroWindow>

      <nav aria-label="セクション" className="w-full">
        <ul className="flex flex-wrap justify-center gap-5 md:gap-x-10 md:gap-y-8">
          {nav.map((item) => (
            <li
              key={item.label}
              className="w-[calc((100%-1.25rem)/2)] md:w-[calc((100%-5rem)/3)]"
            >
              <RetroButton href={item.href}>{item.label}</RetroButton>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
