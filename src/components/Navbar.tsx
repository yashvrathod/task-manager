"use client";

import { useSession, signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const { data: session } = useSession();

  const initials = session?.user?.name
    ? session.user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 sm:px-6">
        <span className="text-sm font-medium text-foreground">TaskFlow</span>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {session?.user?.name && (
            <span className="text-xs text-muted-foreground hidden sm:inline mr-1">
              {session.user.name}
            </span>
          )}
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
            {initials}
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-xs text-muted-foreground hover:text-foreground ml-1"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
