import Reveal from "./Reveal";
import type { ShippedItem } from "@/content/types";

export default function ShippedGrid({ items }: { items: ShippedItem[] }) {
  return (
    <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.name}
          delay={(i % 2) * 70}
          className="bg-paper p-6 sm:p-7"
        >
          <h3 className="display text-[21px] leading-tight">{item.name}</h3>
          <p className="mt-3 text-[13.5px] leading-[1.65] text-muted">
            {item.problem}
          </p>
          <p className="mt-3 border-l-2 border-accent/50 pl-3 text-[13.5px] leading-[1.65] text-ink-2">
            {item.decision}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
            {item.metrics.map((m) => (
              <li
                key={m}
                className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-faint"
              >
                {m}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </ul>
  );
}
