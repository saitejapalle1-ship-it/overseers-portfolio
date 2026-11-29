"use client";

import { useState } from "react";

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl px-5 pt-40 pb-20">
      <h1 className="text-6xl font-medium tracking-tight">FAQs</h1>
      <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
        {faqs.map((item, index) => {
          const expanded = open === index;
          return (
            <div key={`${item.q}-${index}`}>
              <button type="button" className="flex w-full items-center justify-between py-4 text-left text-lg font-medium" aria-expanded={expanded} onClick={() => setOpen(expanded ? -1 : index)}>
                {item.q}
                <span aria-hidden>{expanded ? "–" : "+"}</span>
              </button>
              {expanded ? <p className="pb-4 text-sm leading-relaxed text-neutral-700">{item.a}</p> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
