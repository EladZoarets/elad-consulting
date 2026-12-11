"use client";

import { useEffect, useRef, useState } from "react";

const ORDER = ["ticket", "spec", "plan", "gate", "agents", "tests", "review", "pr"] as const;

type Copy = {
  approve: string;
  approveHelp: string;
  autoApproved: string;
  nextLabel: string;
  liveApproved: string;
  liveNext: string;
  labels: string[];
};

export default function FactoryControls(copy: Copy) {
  const approvedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [awaiting, setAwaiting] = useState(false);
  const [auto, setAuto] = useState(false);
  const [live, setLive] = useState("");
  const [cursor, setCursor] = useState(3);

  useEffect(() => {
    const root = document.getElementById("factory-line");
    if (!root) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-i]"));
    items.forEach((item) => {
      const node = item.querySelector<HTMLElement>(".node");
      if (!node || node.dataset.bound) return;
      node.dataset.bound = "1";
      node.tabIndex = 0;
      node.setAttribute("role", "button");
      const open = () => {
        const next = item.getAttribute("data-open") === "true" ? "false" : "true";
        items.forEach((other) => other.setAttribute("data-open", "false"));
        item.setAttribute("data-open", next);
        node.setAttribute("aria-expanded", next);
      };
      node.addEventListener("click", open);
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });

    const onMq = () => setReduced(mq.matches);
    mq.addEventListener("change", onMq);
    setReady(true);
    if (mq.matches) {
      setReduced(true);
      items[3]?.setAttribute("data-cursor", "1");
      return () => mq.removeEventListener("change", onMq);
    }

    let cancelled = false;
    const flags = { hidden: document.hidden, seen: true, scrolled: false };
    const io = new IntersectionObserver(([entry]) => {
      flags.seen = entry.isIntersecting;
    }, { threshold: 0.2 });
    io.observe(root);
    const onVis = () => {
      flags.hidden = document.hidden;
    };
    const onScroll = () => {
      const hero = document.getElementById("top");
      if (!hero) return;
      flags.scrolled = -hero.getBoundingClientRect().top / hero.offsetHeight > 0.25;
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sleep = async (ms: number) => {
      let left = ms;
      while (left > 0 && !cancelled) {
        await new Promise((resolve) => setTimeout(resolve, 40));
        if (!flags.hidden && flags.seen) left -= 40;
      }
    };

    const paint = (phase: string, approved: boolean, review = 0, tests = 0) => {
      const at = phase === "hold" ? 8 : ORDER.indexOf(phase as (typeof ORDER)[number]);
      root.dataset.run = "1";
      root.dataset.phase = phase;
      root.dataset.approved = approved ? "1" : "0";
      items.forEach((item) => {
        const i = Number(item.dataset.i);
        item.dataset.state = i < at ? "done" : i === at ? "active" : "idle";
        const marks = item.querySelector(".marks");
        if (!marks) return;
        const artifact = marks.getAttribute("data-artifact") || marks.textContent?.split(" ✓")[0] || "";
        if (!marks.getAttribute("data-artifact")) marks.setAttribute("data-artifact", artifact);
        let extra = "";
        if (item.dataset.step === "gate" && approved) extra = " ✓";
        if (item.dataset.step === "tests") extra = tests ? ` ${"✓".repeat(tests)}` : "";
        if (item.dataset.step === "review") extra = review ? ` ${"✓".repeat(review)}` : "";
        marks.textContent = `${artifact}${extra}`;
      });
      const ticket = root.querySelector<HTMLElement>(".ticket");
      const current = items[Math.min(at, items.length - 1)];
      if (ticket && current) {
        const rootBox = root.getBoundingClientRect();
        const box = current.getBoundingClientRect();
        const vertical = window.matchMedia("(max-width: 767px)").matches;
        const x = vertical ? 12 : box.left - rootBox.left + box.width / 2 - 7;
        const y = box.top - rootBox.top + (vertical ? 10 : 8);
        ticket.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        ticket.style.opacity = phase === "hold" ? "0" : "1";
      }
    };

    const waitGate = async () => {
      setAwaiting(true);
      let left = 7000;
      while (!cancelled && !approvedRef.current && left > 0 && !flags.scrolled) {
        await new Promise((resolve) => setTimeout(resolve, 40));
        if (!flags.hidden && flags.seen) left -= 40;
      }
      setAwaiting(false);
      if (cancelled || approvedRef.current) return;
      approvedRef.current = true;
      setAuto(true);
      setLive(copy.autoApproved);
    };

    const run = async () => {
      while (!cancelled) {
        approvedRef.current = false;
        setAuto(false);
        setLive("");
        paint("ticket", false);
        await sleep(800);
        if (cancelled) return;
        paint("spec", false);
        await sleep(1100);
        if (cancelled) return;
        paint("plan", false);
        await sleep(1100);
        if (cancelled) return;
        paint("gate", false);
        await waitGate();
        if (cancelled) return;
        paint("agents", true);
        await sleep(700);
        if (cancelled) return;
        paint("tests", true, 0, 1);
        await sleep(180);
        if (cancelled) return;
        paint("tests", true, 0, 2);
        await sleep(180);
        if (cancelled) return;
        paint("tests", true, 0, 3);
        await sleep(220);
        if (cancelled) return;
        paint("review", true, 1, 3);
        await sleep(450);
        if (cancelled) return;
        paint("review", true, 2, 3);
        await sleep(450);
        if (cancelled) return;
        paint("pr", true, 2, 3);
        await sleep(800);
        if (cancelled) return;
        paint("hold", true, 2, 3);
        await sleep(2500);
      }
    };

    void run();
    root.addEventListener("factory-approve", () => {
      approvedRef.current = true;
    });

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, [copy.autoApproved]);

  function approve() {
    approvedRef.current = true;
    setAwaiting(false);
    setAuto(false);
    setLive(copy.liveApproved);
    document.getElementById("factory-line")?.dispatchEvent(new Event("factory-approve"));
  }

  function nextStep() {
    const root = document.getElementById("factory-line");
    const items = root?.querySelectorAll<HTMLElement>("[data-i]");
    if (!items?.length) return;
    const next = (cursor + 1) % items.length;
    items.forEach((item, index) => item.setAttribute("data-cursor", index === next ? "1" : "0"));
    setCursor(next);
    setLive(`${copy.liveNext} ${copy.labels[next]}`);
  }

  return (
    <>
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
      {ready && !reduced && awaiting && (
        <div className="mt-4 max-w-md">
          <button
            type="button"
            onClick={approve}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-human-fill px-5 font-semibold text-on-human"
          >
            {copy.approve}
          </button>
          <p className="mt-2 text-sm text-muted">{copy.approveHelp}</p>
        </div>
      )}
      {auto ? <p className="mt-3 text-sm font-semibold text-human">{copy.autoApproved}</p> : null}
      {ready && reduced && (
        <div className="mt-4">
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-line-strong bg-surface px-5 font-semibold text-fg"
          >
            {copy.nextLabel}
          </button>
          <p className="mt-2 text-sm text-muted">
            {copy.liveNext} {copy.labels[cursor]}
          </p>
        </div>
      )}
    </>
  );
}
