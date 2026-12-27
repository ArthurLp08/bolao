"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

type TabId = "palpites" | "resultados" | "ranking";

const tabIds: TabId[] = ["palpites", "resultados", "ranking"];

export default function PoolTabs({
  palpites,
  resultados,
  ranking,
}: {
  palpites: ReactNode;
  resultados: ReactNode;
  ranking: ReactNode;
}) {
  const [active, setActive] = useState<TabId>("palpites");
  const tabs: Record<TabId, { label: string; content: ReactNode }> = {
    palpites: { label: "Palpites", content: palpites },
    resultados: { label: "Resultados", content: resultados },
    ranking: { label: "Ranking", content: ranking },
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const next = tabIds[(index + offset + tabIds.length) % tabIds.length];
    setActive(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Seções do bolão"
        className="flex items-center gap-7 border-b border-line"
      >
        {tabIds.map((id, index) => (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={active === id}
            aria-controls={`panel-${id}`}
            tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`relative -mb-px pb-3 text-sm font-medium transition-colors duration-150 ${
              active === id
                ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent-ink"
                : "text-muted hover:text-ink"
            }`}
          >
            {tabs[id].label}
          </button>
        ))}
      </div>

      {tabIds.map((id) => (
        <div
          key={id}
          id={`panel-${id}`}
          role="tabpanel"
          aria-labelledby={`tab-${id}`}
          hidden={active !== id}
          tabIndex={0}
          className="pt-8"
        >
          {tabs[id].content}
        </div>
      ))}
    </div>
  );
}
