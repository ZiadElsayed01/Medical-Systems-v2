import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface ProductFormHeaderProps {
  title: string;
  description: string;
  formType: "Products" | "Companies" | "About" | "Home";
  linkRoute: string;
}

export function FormHeader({
  formType,
  linkRoute,
  title,
  description,
}: ProductFormHeaderProps) {
  return (
    <>
      <Button asChild variant="outline" size="sm" className="bg-white">
        <Link href={linkRoute}>
          <ArrowLeft />
          {`Back to ${formType}`}
        </Link>
      </Button>

      <div>
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>
    </>
  );
}
