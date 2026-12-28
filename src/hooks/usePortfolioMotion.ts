import { useEffect } from "react";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function usePortfolioMotion(ready: boolean): void {
  useEffect(() => {
    if (!ready) return;

    const reduceMotion = prefersReducedMotion();
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    const markVisible = (node: HTMLElement) => {
      node.classList.add("is-visible");
    };

    let observer: IntersectionObserver | undefined;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(markVisible);
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            markVisible(entry.target as HTMLElement);
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 18% 0px" }
      );
      reveals.forEach((node, index) => {
        if (node.closest(".hero")) node.style.setProperty("--delay", `${index * 55}ms`);
        observer?.observe(node);
      });
    }

    const revealSection = (id: string) => {
      document.getElementById(id)?.querySelectorAll<HTMLElement>(".reveal").forEach(markVisible);
    };

    const onHashClick = (event: Event) => {
      const link = (event.target as HTMLElement | null)?.closest("a[href^='#']");
      if (!link) return;
      const id = link.getAttribute("href")?.slice(1);
      if (id) revealSection(id);
    };
    document.addEventListener("click", onHashClick);

    const header = document.querySelector<HTMLElement>(".site-header");
    const progress = document.querySelector<HTMLElement>(".scroll-progress");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav a"));
    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.getAttribute("href") || ""))
      .filter((section): section is HTMLElement => Boolean(section));

    const updateHeader = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
      header?.classList.toggle("is-scrolled", window.scrollY > 12);

      const line = (header?.getBoundingClientRect().bottom ?? 80) + 28;
      let current: string | null = null;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      });
      links.forEach((link) => {
        const active = Boolean(current && link.getAttribute("href") === `#${current}`);
        link.classList.toggle("is-current", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    const onPointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".role-card, .project-card, .skill-group, .contact-item, .resume-panel")
    );
    const onCardMove = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--card-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--card-y", `${event.clientY - rect.top}px`);
    };

    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      cards.forEach((card) => card.addEventListener("pointermove", onCardMove));
    }

    return () => {
      observer?.disconnect();
      document.removeEventListener("click", onHashClick);
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
      window.removeEventListener("pointermove", onPointer);
      cards.forEach((card) => card.removeEventListener("pointermove", onCardMove));
    };
  }, [ready]);
}
