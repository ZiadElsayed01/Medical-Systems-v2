"use client";

import { Button } from "@/components/ui/button";
import { TriangleAlert } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  error: Error;
  reset: () => void;
};

export default function GlobalError({ error, reset }: Props) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-6">
      <motion.div
        className="max-w-md w-full text-center space-y-6"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Icon */}
        <motion.div
          className="mx-auto grid size-16 place-items-center rounded-full bg-white text-destructive"
          initial={reduceMotion ? false : { scale: 0.85 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : 0.08 }}
        >
          <TriangleAlert className="size-8" strokeWidth={1.75} />
        </motion.div>

        {/* Title */}
        <h1 className="text-3xl font-bold tracking-tight">
          Something went wrong
        </h1>

        {/* Message */}
        <p className="text-muted-foreground">
          {error?.message || "An unexpected error occurred. Please try again."}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => reset()}
            className="bg-white"
          >
            Try Again
          </Button>

          <Button
            size="lg"
            onClick={() => (window.location.href = "/")}
          >
            Go Home
          </Button>
        </div>

        {/* Footer note */}
        <p className="text-sm text-muted-foreground">
          If this keeps happening, please contact support.
        </p>
      </motion.div>
    </div>
  );
}
