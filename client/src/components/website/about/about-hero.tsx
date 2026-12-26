import { Rail } from "@/components/shared/rail";
import { Button } from "@/components/ui/button";
import { getAbout } from "@/lib/about-actions";
import Image from "next/image";
import Link from "next/link";

export default async function AboutHero() {
  const aboutData = await getAbout();

  const info = aboutData?.[0];
  return (
    <Rail className="py-4 pb-12 md:pb-20">
      <div className="relative overflow-hidden rounded-xl text-white">
        <Image
          src="/about.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1216px"
          className="object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-brand-deep/90" />

        {/* Content */}
        <div className="relative flex min-h-[32rem] flex-col justify-center px-6 py-16 md:px-12">
          <p className="mb-4 text-lg font-medium text-white/70">Introduction</p>

          {/* Title */}
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl">
            {info?.Introduction?.title
              ? info.Introduction.title
              : "Pioneering Excellence in Medical Equipment"}
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/90">
            {info?.Introduction?.description
              ? info.Introduction.description
              : `For over two decades, Medical Systems has been at the forefront of
          healthcare innovation, providing cutting-edge medical equipment and
          solutions to healthcare facilities worldwide. Our commitment to
          quality, reliability, and patient care has made us a trusted partner
          in the medical community.`}
          </p>

          <div className="mt-6 border-l-2 border-white/40 pl-4">
            <p className="text-lg font-semibold">Ashraf Ezz El-Din</p>
            <p className="text-white/70">
              President and Chief Executive Officer
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>

            <Button
              asChild
              size="lg"
              className="bg-white text-brand-deep hover:bg-white/90"
            >
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </Rail>
  );
}
