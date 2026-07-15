import { Card } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function Analytics() {
  return (
    <div className="space-y-6 animate-[fade-in-up_300ms_ease-out]">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Analytics</h1>
        <p className="text-sm text-foreground/60">Payment analytics and insights</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {["Total Revenue", "Total Volume", "Avg Payment", "Success Rate"].map((label) => (
          <Card key={label} className="glass p-4">
            <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">{label}</p>
            <p className="font-heading text-2xl font-semibold">—</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="glass p-6">
          <h3 className="font-heading font-semibold mb-4">Revenue Trend</h3>
          <div className="flex items-center justify-center h-48 text-foreground/40">
            <BarChart3 className="h-8 w-8" />
          </div>
        </Card>
        <Card className="glass p-6">
          <h3 className="font-heading font-semibold mb-4">Transaction Volume</h3>
          <div className="flex items-center justify-center h-48 text-foreground/40">
            <BarChart3 className="h-8 w-8" />
          </div>
        </Card>
      </div>
    </div>
  );
}