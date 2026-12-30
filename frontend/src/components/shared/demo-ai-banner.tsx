import React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function DemoAiBanner({
  title = "AI Demonstration Preview — Sample Data Only",
  description = "Outputs shown below are simulated examples to illustrate the proposed product workflow. No live AI model is connected in this prototype; human reviewers retain full decision responsibility.",
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm text-indigo-950",
        className
      )}
    >
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="space-y-0.5">
        <p className="font-semibold">{title}</p>
        <p className="text-xs leading-relaxed text-indigo-800">{description}</p>
      </div>
    </div>
  );
}
