"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface AISuggestButtonProps {
  title: string;
  onSuggestion: (description: string, priority: string) => void;
}

export default function AISuggestButton({ title, onSuggestion }: AISuggestButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleSuggest() {
    if (!title.trim()) {
      toast.error("Enter a task title first");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "AI suggestion failed");
      }

      const data = await res.json();
      onSuggestion(data.description, data.priority);
      toast.success("AI suggestion applied");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to get AI suggestion");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleSuggest}
      disabled={loading}
    >
      <Sparkles className={`mr-1 h-3.5 w-3.5 ${loading ? "animate-pulse" : ""}`} />
      {loading ? "Thinking..." : "Suggest"}
    </Button>
  );
}
