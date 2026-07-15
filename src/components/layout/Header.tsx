import { useWalletStore } from "@/stores/wallet-store";
import { useAppStore } from "@/stores/app-store";
import { truncateAddress } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, Wallet, ChevronDown } from "lucide-react";

export default function Header() {
  const { address, isConnected, disconnect } = useWalletStore();
  const { toggleSidebar } = useAppStore();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-glass-border bg-background/80 backdrop-blur-xl px-4 lg:px-6">
      {/* Mobile menu trigger */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden h-9 w-9 flex items-center justify-center rounded-lg hover:bg-glass cursor-pointer text-foreground/60 hover:text-foreground transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Breadcrumb / Page title area */}
      <div className="flex-1">
        {/* Breadcrumbs handled by the page itself */}
      </div>

      {/* Wallet area */}
      <div className="flex items-center gap-2">
        {isConnected && address ? (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 glass rounded-lg px-3 py-1.5">
              <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
              <span className="font-mono text-xs text-foreground/80">
                {truncateAddress(address)}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={disconnect}
              className="text-xs"
            >
              Disconnect
            </Button>
          </div>
        ) : (
          <Button size="sm">
            <Wallet className="h-4 w-4" />
            <span className="hidden sm:inline">Connect Wallet</span>
          </Button>
        )}
      </div>
    </header>
  );
}