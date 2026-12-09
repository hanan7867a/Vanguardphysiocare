import Link from "next/link";
import { Fragment } from "react";
import { whatsappUrl } from "../site";
import type { Block, Section } from "../lib/types";

const iconPaths = {
  plus: ["M12 5v14", "M5 12h14"],
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  chat: ["M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"],
  phone: [
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
  ],
  award: ["M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M8.2 13.9 7 22l5-3 5 3-1.2-8.1"],
  home: ["M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  pin: ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z", "M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  tag: ["M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z", "M7 7h.01"],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M22 6l-10 7L2 6"],
  globe: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M2 12h20", "M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"],
  check: ["M20 6 9 17l-5-5"],
  pulse: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  network: [
    "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M8.6 13.5l6.8 4",
    "M15.4 6.5l-6.8 4"
  ],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "M12 8v6", "M9 11h6"]
};

export type IconName = keyof typeof iconPaths;

export function Icon({ name, className = "icon" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

export function WhatsAppLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Light-theme version of an illustration, e.g. pain-relief.svg -> pain-relief-light.svg */
export const lightVariant = (src: string) => src.replace(/\.svg$/, "-light.svg");

/** Renders text, turning "[label](/path/)" into internal links. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return match ? <Link key={i} href={match[2]}>{match[1]}</Link> : <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p><RichText text={block} /></p>;
  if ("list" in block) {
    return <ul>{block.list.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>;
  }
  return (
    <>
      <h3>{block.h3}</h3>
      <p><RichText text={block.text} /></p>
    </>
  );
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading} id={section.id}>
          <h2>{section.heading}</h2>
          {section.blocks.map((block, i) => <BlockView key={i} block={block} />)}
        </section>
      ))}
    </>
  );
}
