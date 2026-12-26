import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Package } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { ProductFormInput } from "@/lib/validation";

interface BasicInformationSectionProps {
  form: UseFormReturn<ProductFormInput, unknown, ProductFormInput>;
  companies: Array<{ id: string; name: string }>;
}

export function BasicInformationSection({
  form,
  companies,
}: BasicInformationSectionProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const watchedCompanyId = watch("companyId");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex size-8 items-center justify-center rounded-lg bg-accent">
          <Package className="size-4 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">
          Basic Information
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Field>
          <label className="text-sm font-semibold">
            Product Name *
          </label>
          <Input
            {...register("name")}
            placeholder="Enter product name"
            className={`${
              errors.name ? "border-destructive" : ""
            }`}
          />
          {errors.name && <FieldError>{errors.name.message}</FieldError>}
        </Field>

        <Field>
          <label className="text-sm font-semibold">
            Company *
          </label>
          <Select
            value={watchedCompanyId || undefined}
            onValueChange={(value) => {
              setValue("companyId", value, { shouldValidate: true });
            }}
          >
            <SelectTrigger
              className={`${
                errors.companyId ? "border-destructive" : ""
              }`}
            >
              <SelectValue placeholder="Select company" />
            </SelectTrigger>
            <SelectContent>
              {companies.map((company) => (
                <SelectItem key={company.id} value={company.id}>
                  {company.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.companyId && (
            <FieldError>{errors.companyId.message}</FieldError>
          )}
        </Field>
      </div>

      <Field>
        <FieldLabel className="text-sm font-semibold">
          Best Seller
        </FieldLabel>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            className="size-4 rounded border-input accent-primary"
            {...register("isBestSeller")}
          />
          <span className="text-sm">
            Check to mark this product as a best seller.
          </span>
        </label>
      </Field>

      <div className="space-y-2">
        <FieldLabel className="text-sm font-semibold">
          Quick Overview
        </FieldLabel>
        <Textarea
          {...register("quickOverview")}
          placeholder="Enter a quick overview of the product..."
          rows={3}
          className={`w-full resize-none ${
            errors.quickOverview ? "border-destructive" : ""
          }`}
        />
        {errors.quickOverview && (
          <FieldError>{errors.quickOverview.message}</FieldError>
        )}
      </div>

      <div className="space-y-2">
        <FieldLabel className="text-sm font-semibold">
          Description
        </FieldLabel>
        <Textarea
          {...register("description")}
          placeholder="Enter detailed product description..."
          rows={4}
          className={`w-full resize-none ${
            errors.description ? "border-destructive" : ""
          }`}
        />
        {errors.description && (
          <FieldError>{errors.description.message}</FieldError>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <FieldLabel className="text-sm font-semibold">
            Features
          </FieldLabel>
          <Textarea
            {...register("features")}
            placeholder="List product features..."
            rows={4}
            className={`w-full resize-none ${
              errors.features ? "border-destructive" : ""
            }`}
          />
          {errors.features && (
            <FieldError>{errors.features.message}</FieldError>
          )}
        </div>

        <div className="space-y-2">
          <FieldLabel className="text-sm font-semibold">
            Applications
          </FieldLabel>
          <Textarea
            {...register("applications")}
            placeholder="List product applications..."
            rows={4}
            className={`w-full resize-none ${
              errors.applications ? "border-destructive" : ""
            }`}
          />
          {errors.applications && (
            <FieldError>{errors.applications.message}</FieldError>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <FieldLabel className="text-sm font-semibold">
            Equipment Components
          </FieldLabel>
          <Textarea
            {...register("equipmentComponents")}
            placeholder="List equipment components..."
            rows={4}
            className={`w-full resize-none ${
              errors.equipmentComponents ? "border-destructive" : ""
            }`}
          />
          {errors.equipmentComponents && (
            <FieldError>{errors.equipmentComponents.message}</FieldError>
          )}
        </div>

        <div className="space-y-2">
          <FieldLabel className="text-sm font-semibold">
            Options
          </FieldLabel>
          <Textarea
            {...register("options")}
            placeholder="List available options..."
            rows={4}
            className={`w-full resize-none ${
              errors.options ? "border-destructive" : ""
            }`}
          />
          {errors.options && <FieldError>{errors.options.message}</FieldError>}
        </div>
      </div>
    </div>
  );
}
