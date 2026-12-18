import NextLink from "next/link";
import { Icon } from "./Icons";

interface ExternalLinkProps {
  title: string;
  url: string;
  label?: string;
  className?: string;
  fill?: boolean;
  small?: boolean;
}

export function ExternalLink({
  title,
  url,
  label = "",
  className = "",
  fill = false,
  small = false,
}: ExternalLinkProps) {
  const words = title.trim().split(" ");
  const lastWord = words.pop() ?? "";
  const rest = words.join(" ");

  return (
    <a
      className={`inline-flex items-baseline font-medium leading-tight text-slate-200 ${className} group/link ${
        small ? "text-sm" : "text-base"
      }`}
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${label || title} (opens in a new tab)`}
    >
      {fill && (
        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
      )}
      <span>
        {rest}{" "}
        <span className="inline-block">
          {lastWord}
          <Icon
            use="arrow-external"
            className={`inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ${
              small ? "ml-0.5" : "ml-1 translate-y-px"
            }`}
          />
        </span>
      </span>
    </a>
  );
}

interface InternalArrowLinkProps {
  title: string;
  url: string;
  className?: string;
  border?: boolean;
}

export function InternalArrowLink({
  title,
  url,
  className = "",
  border = true,
}: InternalArrowLinkProps) {
  const words = title.trim().split(" ");
  const lastWord = words.pop() ?? "";
  const rest = words.join(" ");
  const borderClass = border
    ? "pb-px transition motion-reduce:transition-none"
    : "";

  return (
    <NextLink
      className={`inline-flex items-center font-medium leading-tight text-slate-200 ${className} group`}
      href={url}
      aria-label={title}
    >
      <span>
        <span className={borderClass}>{rest} </span>
        <span className="whitespace-nowrap">
          <span className={borderClass}>{lastWord}</span>
          <Icon
            use="arrow-internal"
            className="ml-1 inline-block h-4 w-4 shrink-0 -translate-y-px transition-transform group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none"
          />
        </span>
      </span>
    </NextLink>
  );
}
