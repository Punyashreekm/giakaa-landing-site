import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-sand px-6 text-center">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-ink/50">404</p>
        <h1 className="text-4xl font-display text-ink">Page not found</h1>
        <p className="text-sm text-ink/70">
          The page you are looking for is not available.
        </p>
      </div>
      <Button asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
