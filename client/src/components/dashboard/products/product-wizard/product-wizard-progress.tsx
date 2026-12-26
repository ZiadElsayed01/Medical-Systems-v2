import { ProductWizardStepId } from "@/hooks/use-product-wizard";
import { cn } from "@/lib/utils";

const STEP_LABELS: Record<ProductWizardStepId, string> = {
  basic: "Basic information",
  specification: "Specification image",
  images: "Product images",
  brochures: "Brochures",
};

interface ProductWizardProgressProps {
  steps: ProductWizardStepId[];
  stepIndex: number;
  className?: string;
}

export function ProductWizardProgress({
  steps,
  stepIndex,
  className,
}: ProductWizardProgressProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="text-sm font-medium text-muted-foreground mb-3">
        Step {stepIndex + 1} of {steps.length}
      </div>
      <ol className="flex flex-wrap gap-2">
        {steps.map((id, i) => {
          const done = i < stepIndex;
          const active = i === stepIndex;
          return (
            <li
              key={id}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                done &&
                  "border-primary/30 bg-accent text-primary",
                active &&
                  "border-primary bg-primary text-white",
                !done &&
                  !active &&
                  "bg-white text-muted-foreground",
              )}
            >
              {STEP_LABELS[id]}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
