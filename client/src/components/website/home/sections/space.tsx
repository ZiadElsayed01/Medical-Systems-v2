import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Space() {
  return (
    <div
      className="py-24 bg-primary/5 h-125 relative"
      style={{
        backgroundImage: "url('/space.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/65"></div>
      <Reveal className="absolute inset-0 flex flex-col items-center justify-center px-4">
        <h2 className="text-white text-5xl capitalize text-center">
          We Innovates Global Healthcare
        </h2>
        <p className="text-white text-lg text-center mt-4">
          We are committed to providing the best healthcare services to our
          patients.
        </p>
        <Link href="/about">
          <Button className="mt-4 h-12 px-10 text-xl">Learn More</Button>
        </Link>
      </Reveal>
    </div>
  );
}
