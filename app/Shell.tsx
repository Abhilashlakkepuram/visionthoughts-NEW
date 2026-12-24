"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { SiteFooter } from "./SiteFooter";
export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        const d = document.querySelector(
          "header details",
        ) as HTMLDetailsElement | null;
        if (d?.open) {
          d.open = false;
          (d.querySelector("summary") as HTMLElement).focus();
        }
      }
    }
    document.addEventListener("keydown", close);
    let last = 0;
    function route(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest("a");
      if (
        a instanceof HTMLAnchorElement &&
        a.origin === location.origin &&
        a.pathname !== location.pathname
      ) {
        const now = performance.now();
        if (now - last < 600) return;
        last = now;
        document.documentElement.classList.add("leaving");
        setTimeout(
          () => document.documentElement.classList.remove("leaving"),
          460,
        );
      }
    }
    document.addEventListener("click", route);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("click", route);
    };
  }, []);
  return (
    <>
      <Header />
      <a className="skip" href="#content">
        Skip to content
      </a>
      {children}
      {pathname !== "/" && <SiteFooter />}
    </>
  );
}
