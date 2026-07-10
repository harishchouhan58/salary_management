"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);

  return (
    <div className="flex h-[70vh] flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">
        Something went wrong
      </h1>

      <p className="text-slate-500">
        An unexpected error occurred.
      </p>

      <Button onClick={reset}>
        Try Again
      </Button>
    </div>
  );
}