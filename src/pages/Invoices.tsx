import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Invoices() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-[fade-in-up_300ms_ease-out]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold">Invoices</h1>
          <p className="text-sm text-foreground/60">Create and manage invoices</p>
        </div>
        <Button onClick={() => navigate("/invoices/new")}>
          <Plus className="h-4 w-4" />
          New Invoice
        </Button>
      </div>

      <Card className="glass p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
          <FileText className="h-6 w-6 text-accent" />
        </div>
        <h3 className="font-heading font-semibold mb-1">No invoices yet</h3>
        <p className="text-sm text-foreground/60 mb-4">
          Create your first invoice to start getting paid in crypto.
        </p>
        <Button onClick={() => navigate("/invoices/new")}>
          <Plus className="h-4 w-4" />
          Create Invoice
        </Button>
      </Card>
    </div>
  );
}