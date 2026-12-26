import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  description: string;
  addButtonHref: string;
  addButtonText: string;
}

export function PageHeader({
  title,
  description,
  addButtonHref,
  addButtonText,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>
      <Button asChild size="lg">
        <Link href={addButtonHref}>
          <Plus />
          {addButtonText}
        </Link>
      </Button>
    </div>
  );
}
