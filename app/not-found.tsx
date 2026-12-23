import { Metadata } from "next";
import { ConsoleLink } from "@/components/console-link";
import { PageWrapper } from "@/components/page-wrapper";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette page n'existe pas ou a été déplacée.",
};

export default function NotFound() {
  return (
    <PageWrapper className="max-w-[780px]">
      <p className="text-primary text-[11px] tracking-[.24em]">ERREUR 404</p>
      <h1 className="font-pixel text-[18px] leading-[1.6] md:text-[22px]">
        Page introuvable
      </h1>
      <p className="text-muted-foreground text-sm leading-[1.95]">
        Cette page n'existe pas ou a été déplacée.
      </p>
      <div className="flex flex-wrap gap-3">
        <ConsoleLink href="/">← ACCUEIL</ConsoleLink>
      </div>
    </PageWrapper>
  );
}
