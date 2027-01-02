"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useUi } from "@/lib/locale";
import { newIssueUrl } from "@/lib/repo";

export function SubmitModButton({ className }: { className?: string }) {
  const m = useUi();
  return (
    <Button asChild variant="outline" className={className}>
      <a href={newIssueUrl(m.issueTitle, m.issueBody)} target="_blank" rel="noreferrer" title={m.submitHint}>
        <Plus data-icon="inline-start" />
        {m.submitMod}
      </a>
    </Button>
  );
}
