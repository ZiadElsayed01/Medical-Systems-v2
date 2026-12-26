interface SectionHeaderProps {
  title: string;
}

export default function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="p-4">
      <h2 className="text-2xl p-2 md:text-4xl font-bold text-gray-900 capitalize mb-10 border-b-2 border-primary w-fit mx-auto text-center">
        {title}
      </h2>
    </div>
  );
}
