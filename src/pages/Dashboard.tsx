import { useWalletStore } from "@/stores/wallet-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wallet, ArrowUpFromLine, ArrowDownToLine, FileText, ArrowLeftRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { isConnected } = useWalletStore();
  const navigate = useNavigate();

  if (!isConnected) {
    return (
      <div className="flex h-full min-h-[60vh] items-center justify-center">
        <Card className="glass w-full max-w-md p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
            <Wallet className="h-8 w-8 text-primary" />
          </div>
          <h2 className="font-heading text-xl font-semibold mb-2">
            Connect Your Wallet
          </h2>
          <p className="text-sm text-foreground/60 mb-6">
            Connect your Injective or Leap wallet to start sending, receiving, and invoicing.
          </p>
          <Button size="lg" className="w-full">
            <Wallet className="h-4 w-4" />
            Connect Wallet
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-[fade-in-up_300ms_ease-out]">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-foreground/60 mt-1">
          Welcome back to InjectPay
        </p>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass p-4">
          <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">Total Balance</p>
          <p className="font-heading text-2xl font-semibold">$0.00</p>
        </Card>
        <Card className="glass p-4">
          <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">INJ</p>
          <p className="font-heading text-xl font-semibold">0.00</p>
        </Card>
        <Card className="glass p-4">
          <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">USDT</p>
          <p className="font-heading text-xl font-semibold">0.00</p>
        </Card>
        <Card className="glass p-4">
          <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">USDC</p>
          <p className="font-heading text-xl font-semibold">0.00</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => navigate("/send")}
          className="glass rounded-xl p-4 text-left transition-all duration-150 hover:glass-hover active:scale-[0.97] cursor-pointer group"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
            <ArrowUpFromLine className="h-5 w-5 text-primary" />
          </div>
          <p className="font-medium text-sm">Send</p>
          <p className="text-xs text-foreground/40 mt-0.5">Send tokens</p>
        </button>
        <button
          onClick={() => navigate("/receive")}
          className="glass rounded-xl p-4 text-left transition-all duration-150 hover:glass-hover active:scale-[0.97] cursor-pointer group"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-success/20 group-hover:bg-success/30 transition-colors">
            <ArrowDownToLine className="h-5 w-5 text-success" />
          </div>
          <p className="font-medium text-sm">Receive</p>
          <p className="text-xs text-foreground/40 mt-0.5">Get tokens</p>
        </button>
        <button
          onClick={() => navigate("/invoices")}
          className="glass rounded-xl p-4 text-left transition-all duration-150 hover:glass-hover active:scale-[0.97] cursor-pointer group"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20 group-hover:bg-accent/30 transition-colors">
            <FileText className="h-5 w-5 text-accent" />
          </div>
          <p className="font-medium text-sm">Invoices</p>
          <p className="text-xs text-foreground/40 mt-0.5">Create & manage</p>
        </button>
        <button
          onClick={() => navigate("/transactions")}
          className="glass rounded-xl p-4 text-left transition-all duration-150 hover:glass-hover active:scale-[0.97] cursor-pointer group"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20 group-hover:bg-secondary/30 transition-colors">
            <ArrowLeftRight className="h-5 w-5 text-secondary" />
          </div>
          <p className="font-medium text-sm">History</p>
          <p className="text-xs text-foreground/40 mt-0.5">View transactions</p>
        </button>
      </div>

      {/* Recent Activity */}
      <Card className="glass">
        <div className="p-4 border-b border-glass-border">
          <h3 className="font-heading font-semibold">Recent Activity</h3>
        </div>
        <div className="p-8 text-center">
          <p className="text-sm text-foreground/40">No transactions yet</p>
          <p className="text-xs text-foreground/30 mt-1">
            Your transaction history will appear here
          </p>
        </div>
      </Card>
    </div>
  );
}