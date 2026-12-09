/**
 * Content blocks for long-form pages.
 * A string is a paragraph; "[label](/path/)" inside it becomes an internal link.
 */
export type Block = string | { list: string[] } | { h3: string; text: string };

export type Section = { id?: string; heading: string; blocks: Block[] };

export type Faq = { question: string; answer: string };
