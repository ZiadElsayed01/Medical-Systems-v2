import { Cup } from "@/components/shared/cup";

interface SectionHeaderProps {
  title: string;
  description?: string;
}

export default function SectionHeader({
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col items-center gap-3 text-center md:mb-10">
      <h2 className="text-[28px] font-bold leading-tight capitalize md:text-4xl">
        {title}
      </h2>
      <Cup />
      {description && (
        <p className="max-w-2xl text-lg text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
