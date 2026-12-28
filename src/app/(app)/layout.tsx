import type { ReactNode } from "react";
import AppShell from "@/components/AppShell";
import { ProgressProvider } from "@/lib/progress";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <ProgressProvider>
      <AppShell>{children}</AppShell>
    </ProgressProvider>
  );
}
