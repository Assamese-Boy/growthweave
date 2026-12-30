import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { DesignSampleProvider } from "@/components/shared/design-sample-context";
import { AiAssistantWidget } from "@/components/shared/ai-assistant-widget";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <DesignSampleProvider>
      <div className="flex min-h-screen flex-col bg-slate-50/60">
        <PublicHeader />
        <main className="flex-1 w-full">{children}</main>
        <PublicFooter />
      </div>
      <AiAssistantWidget role="public" />
    </DesignSampleProvider>
  );
}
