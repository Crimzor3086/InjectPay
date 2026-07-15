import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Send() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-[fade-in-up_300ms_ease-out]">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="font-heading text-2xl font-semibold">Send</h1>
          <p className="text-sm text-foreground/60">Send tokens to any Injective address</p>
        </div>
      </div>

      <Card className="glass p-6">
        <div className="space-y-6">
          <p className="text-sm text-foreground/60 text-center py-8">
            Send flow will be implemented in the next phase.
          </p>
          <Button className="w-full" disabled>
            Review & Send
          </Button>
        </div>
      </Card>
    </div>
  );
}