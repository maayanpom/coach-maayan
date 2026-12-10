import { Fragment } from "react";

import { externalLinkProps } from "@/lib/links";

const URL_PATTERN = /(https?:\/\/[^\s]+)/g;
const TRAILING_PUNCTUATION = /[.,!?;:)\]״"']+$/;

/**
 * Renders post text as plain text: line breaks are kept and URLs become links.
 * No HTML is ever interpreted, so admin input can't inject markup.
 */
export function PostBody({ text }: { text: string }) {
  const parts = text.split(URL_PATTERN);
  return (
    <div className="whitespace-pre-line break-words text-[1.05rem] leading-8 text-ink">
      {parts.map((part, index) => {
        if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
        const trailing = part.match(TRAILING_PUNCTUATION)?.[0] ?? "";
        const url = trailing ? part.slice(0, -trailing.length) : part;
        return (
          <Fragment key={index}>
            <a
              href={url}
              {...externalLinkProps}
              rel="noopener noreferrer nofollow"
              dir="ltr"
              className="break-all text-forest underline decoration-accent underline-offset-4 hover:text-forest-deep"
            >
              {url}
            </a>
            {trailing}
          </Fragment>
        );
      })}
    </div>
  );
}
