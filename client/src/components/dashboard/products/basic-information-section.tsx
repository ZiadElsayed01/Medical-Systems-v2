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
  companies: Array<{ id: number; name: string }>;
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
        <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
          <Package className="h-4 w-4 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">
          Basic Information
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Field>
          <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
            Product Name *
          </label>
          <Input
            {...register("name")}
            placeholder="Enter product name"
            className={`rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 ${
              errors.name ? "border-red-500" : ""
            }`}
          />
          {errors.name && <FieldError>{errors.name.message}</FieldError>}
        </Field>

        <Field>
          <label className="text-sm font-medium text-slate-700 uppercase tracking-wide">
            Company *
          </label>
          <Select
            value={
              watchedCompanyId && watchedCompanyId !== 0
                ? watchedCompanyId.toString()
                : undefined
            }
            onValueChange={(value) => {
              const companyId = parseInt(value) || 0;
              setValue("companyId", companyId, { shouldValidate: true });
            }}
          >
            <SelectTrigger
              className={`rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 ${
                errors.companyId ? "border-red-500" : ""
              }`}
            >
              <SelectValue placeholder="Select company" />
            </SelectTrigger>
            <SelectContent>
              {companies.map((company) => (
                <SelectItem key={company.id} value={company.id.toString()}>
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
        <FieldLabel className="text-sm font-medium text-slate-700 uppercase tracking-wide">
          Best Seller
        </FieldLabel>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
            {...register("isBestSeller")}
          />
          <span className="text-sm text-slate-700">
            Check to mark this product as a best seller.
          </span>
        </label>
      </Field>

      <div className="space-y-2">
        <FieldLabel className="text-sm font-medium text-slate-700 uppercase tracking-wide">
          Quick Overview
        </FieldLabel>
        <Textarea
          {...register("quickOverview")}
          placeholder="Enter a quick overview of the product..."
          rows={3}
          className={`w-full rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none ${
            errors.quickOverview ? "border-red-500" : ""
          }`}
        />
        {errors.quickOverview && (
          <FieldError>{errors.quickOverview.message}</FieldError>
        )}
      </div>

      <div className="space-y-2">
        <FieldLabel className="text-sm font-medium text-slate-700 uppercase tracking-wide">
          Description
        </FieldLabel>
        <Textarea
          {...register("description")}
          placeholder="Enter detailed product description..."
          rows={4}
          className={`w-full rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none ${
            errors.description ? "border-red-500" : ""
          }`}
        />
        {errors.description && (
          <FieldError>{errors.description.message}</FieldError>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <FieldLabel className="text-sm font-medium text-slate-700 uppercase tracking-wide">
            Features
          </FieldLabel>
          <Textarea
            {...register("features")}
            placeholder="List product features..."
            rows={4}
            className={`w-full rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none ${
              errors.features ? "border-red-500" : ""
            }`}
          />
          {errors.features && (
            <FieldError>{errors.features.message}</FieldError>
          )}
        </div>

        <div className="space-y-2">
          <FieldLabel className="text-sm font-medium text-slate-700 uppercase tracking-wide">
            Applications
          </FieldLabel>
          <Textarea
            {...register("applications")}
            placeholder="List product applications..."
            rows={4}
            className={`w-full rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none ${
              errors.applications ? "border-red-500" : ""
            }`}
          />
          {errors.applications && (
            <FieldError>{errors.applications.message}</FieldError>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <FieldLabel className="text-sm font-medium text-slate-700 uppercase tracking-wide">
            Equipment Components
          </FieldLabel>
          <Textarea
            {...register("equipmentComponents")}
            placeholder="List equipment components..."
            rows={4}
            className={`w-full rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none ${
              errors.equipmentComponents ? "border-red-500" : ""
            }`}
          />
          {errors.equipmentComponents && (
            <FieldError>{errors.equipmentComponents.message}</FieldError>
          )}
        </div>

        <div className="space-y-2">
          <FieldLabel className="text-sm font-medium text-slate-700 uppercase tracking-wide">
            Options
          </FieldLabel>
          <Textarea
            {...register("options")}
            placeholder="List available options..."
            rows={4}
            className={`w-full rounded-md border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none ${
              errors.options ? "border-red-500" : ""
            }`}
          />
          {errors.options && <FieldError>{errors.options.message}</FieldError>}
        </div>
      </div>
    </div>
  );
}
