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
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {title}
        </h1>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>
      <Link href={addButtonHref}>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="h-4 w-4 mr-2" />
          {addButtonText}
        </Button>
      </Link>
    </div>
  );
}
