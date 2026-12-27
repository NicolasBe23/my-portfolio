import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProjectActionLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
};

export default function ProjectActionLink({ href, label, icon }: ProjectActionLinkProps) {
  return (
    <Button
      variant="outline"
      size="lg"
      className="border-slate-300 bg-white text-slate-800 shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900 motion-reduce:transition-none"
      asChild
    >
      <a href={href} target="_blank" rel="noopener noreferrer">
        {icon}
        {label}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </Button>
  );
}
