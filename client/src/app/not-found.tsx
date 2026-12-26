"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  error: Error;
};

export default function GlobalError({ error }: Props) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <motion.div
        className="w-full max-w-6xl"
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Card className="w-full border border-border/50 bg-transparent shadow-none">
          <CardContent className="p-8 text-center space-y-6">
            {/* 404 Image */}
            <div className="flex justify-center w-6xl">
              <Image
                src="/404.jpg"
                alt="Error illustration"
                width={500}
                height={500}
                className="opacity-90 object-contain"
              />
            </div>

            {/* Title */}
            <h1 className="text-2xl font-semibold tracking-tight">
              Something went wrong
            </h1>

            {/* Message */}
            <p className="text-muted-foreground text-sm">
              {process.env.NODE_ENV === "development"
                ? error?.message
                : "An unexpected error occurred. Please try again."}
            </p>

            <Button onClick={() => (window.location.href = "/")}>
              Go Home
            </Button>

            {/* Footer */}
            <p className="text-md text-gray-700">
              If this issue persists, contact support.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
