import { Card } from "@/components/ui/card";
import { ArrowLeftRight } from "lucide-react";

export default function Transactions() {
  return (
    <div className="space-y-6 animate-[fade-in-up_300ms_ease-out]">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Transactions</h1>
        <p className="text-sm text-foreground/60">View your transaction history</p>
      </div>

      <Card className="glass p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
          <ArrowLeftRight className="h-6 w-6 text-secondary" />
        </div>
        <h3 className="font-heading font-semibold mb-1">No transactions yet</h3>
        <p className="text-sm text-foreground/60">
          Your transaction history will appear here once you start sending or receiving tokens.
        </p>
      </Card>
    </div>
  );
}