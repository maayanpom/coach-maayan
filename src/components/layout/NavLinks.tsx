"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation } from "@/config/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavLinksProps = {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
  firstLinkRef?: React.Ref<HTMLAnchorElement>;
};

export function NavLinks({ orientation = "horizontal", onNavigate, firstLinkRef }: NavLinksProps) {
  const pathname = usePathname();
  const vertical = orientation === "vertical";

  return (
    <ul className={cn(vertical ? "flex flex-col" : "flex items-center")}>
      {navigation.map((item, index) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative block font-medium transition-colors",
                vertical
                  ? "border-b border-line py-4 text-xl text-forest-deep"
                  : "whitespace-nowrap rounded-lg px-2 py-2 text-sm text-ink/80 hover:text-forest",
                active && "text-forest",
                active &&
                  !vertical &&
                  "after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
