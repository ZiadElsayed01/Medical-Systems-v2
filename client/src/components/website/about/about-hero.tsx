import { Button } from "@/components/ui/button";
import { getAbout } from "@/lib/about-actions";
import Link from "next/link";

export default async function AboutHero() {
  const aboutData = await getAbout();

  const info = aboutData?.[0];
  return (
    <div
      className="relative overflow-hidden bg-white"
      style={{
        backgroundImage: "url('/about.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* Content */}
      <div className="relative mx-auto px-4 sm:px-6 lg:px-20 py-20 text-white flex flex-col justify-center min-h-screen">
        {/* Badge */}
        <div className="inline-flex w-fit items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-100 rounded-md text-blue-800 text-xs sm:text-sm font-medium mb-6">
          Introduction
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          {info?.Introduction?.title ? (
            info.Introduction.title
          ) : (
            <>
              Pioneering Excellence in{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Medical Equipment
              </span>
            </>
          )}
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg md:text-xl max-w-7xl leading-relaxed text-justify">
          {info?.Introduction?.description
            ? info.Introduction.description
            : `For over two decades, Medical Systems has been at the forefront of
          healthcare innovation, providing cutting-edge medical equipment and
          solutions to healthcare facilities worldwide. Our commitment to
          quality, reliability, and patient care has made us a trusted partner
          in the medical community.`}
        </p>

        <div className="text-xl mt-4 space-y-2">
          <p>Ashraf Ezz El-Din</p>
          <p>President and Chief Executive Officer</p>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-white h-10 px-6"
          >
            <Link href="/contact">Get in Touch</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="text-primary hover:bg-blue-50 h-10 px-6 hover:text-primary/90"
          >
            <Link href="/products">Browse Products</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
