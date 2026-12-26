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
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={linkRoute}>
            <Button
              variant="outline"
              size="sm"
              className="rounded-md border-primary bg-white/80 backdrop-blur-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 shadow-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {`Back to ${formType}`}
            </Button>
          </Link>
        </div>
      </div>

      <div className="space-y-1 px-2">
        <h1 className="text-3xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
          {title}
        </h1>
        <p className="text-slate-600 font-medium">{description}</p>
      </div>
    </>
  );
}
