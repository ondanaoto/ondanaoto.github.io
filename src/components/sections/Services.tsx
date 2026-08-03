import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceEntry, VideoEntry } from "@/types";

const AUTO_SCROLL_INTERVAL_MS = 4000;

function VideoEmbed({ video }: { video: VideoEntry }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-secondary">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}`}
        title={video.title ?? `SUGAKUBOYZ video ${video.id}`}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function VideoCarousel({ videos }: { videos: VideoEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || reducedMotion) return;
    if (videos.length <= 1) return;
    const container = containerRef.current;
    if (!container) return;

    const interval = window.setInterval(() => {
      const firstItem = container.querySelector<HTMLElement>(
        "[data-carousel-item]",
      );
      if (!firstItem) return;
      const step = firstItem.offsetWidth + 16;
      const N = videos.length;

      const currentIndex = Math.round(container.scrollLeft / step);
      const nextIndex = (currentIndex + 1) % N;
      container.scrollTo({
        left: nextIndex * step,
        behavior: "smooth",
      });
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [visible, paused, reducedMotion, videos]);

  return (
    <div
      ref={containerRef}
      className="mt-6 -mx-4 overflow-x-auto snap-x snap-mandatory scroll-smooth scroll-px-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="flex gap-4 px-4 pb-2">
        {videos.map((video) => (
          <div
            key={video.id}
            data-carousel-item
            className="snap-start shrink-0 w-[80vw] max-w-xl"
          >
            <VideoEmbed video={video} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceArticle({ service }: { service: ServiceEntry }) {
  return (
    <article className="min-h-screen snap-start flex flex-col justify-center py-16">
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
          お手伝いできること
        </p>
        <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          {service.title}
        </h3>
        <p className="text-lg text-muted-foreground leading-relaxed mb-10">
          {service.description}
        </p>
        <div className="pt-6 border-t border-border">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
            実績
          </p>
          {service.evidence.href ? (
            <a
              href={service.evidence.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-start gap-1 text-base font-medium hover:underline underline-offset-4"
            >
              <span>{service.evidence.text}</span>
              <ArrowUpRight className="size-4 mt-1 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>
          ) : (
            <p className="text-base font-medium">{service.evidence.text}</p>
          )}
          {service.videos && service.videos.length > 0 && (
            <VideoCarousel videos={service.videos} />
          )}
          {service.links && service.links.length > 0 && (
            <ul className="mt-6 space-y-2">
              {service.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1 text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5 mt-0.5 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section>
      <h2 className="sr-only">こんなお手伝いができます</h2>
      {services.map((service) => (
        <ServiceArticle key={service.title} service={service} />
      ))}
    </section>
  );
}
