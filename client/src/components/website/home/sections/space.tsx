import { Reveal } from "@/components/motion/reveal";
import { Rail } from "@/components/shared/rail";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Space() {
  return (
    <Rail className="py-12 md:py-20">
      <div className="relative overflow-hidden rounded-xl">
        <Image
          src="/space.jpg"
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1216px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-deep/80" />
        <Reveal className="relative flex min-h-96 flex-col items-center justify-center gap-4 px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-bold capitalize md:text-5xl">
            We Innovate Global Healthcare
          </h2>
          <p className="max-w-xl text-lg text-white/90">
            We are committed to providing the best healthcare services to our
            patients.
          </p>
          <Button
            asChild
            className="mt-2 h-12 bg-white px-8 text-base text-brand-deep hover:bg-white/90"
          >
            <Link href="/about">Learn More</Link>
          </Button>
        </Reveal>
      </div>
    </Rail>
  );
}
