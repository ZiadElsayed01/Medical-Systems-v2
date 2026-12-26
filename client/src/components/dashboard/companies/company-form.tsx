"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createCompany, updateCompany } from "@/lib/company-actions";
import { Company } from "@/types";
import { Loader2, Save, Upload } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { companySchema } from "@/lib/validation";
import { CompanyFormData } from "@/lib/validation";
import { FormHeader } from "../../shared/product-form-header";
import { useEffect } from "react";

interface CompanyFormProps {
  mode: "add" | "edit";
  companyPromise?: Promise<Company | null>;
}

export function CompanyForm({ mode, companyPromise }: CompanyFormProps) {
  const company = companyPromise ? use(companyPromise) : undefined;

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | string>();

  const [imagePreview, setImagePreview] = useState<string>(
    company && typeof company.logoUrl === "string" ? `${company.logoUrl}` : "",
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: company?.name || "",
      description: company?.description || "",
      logo:
        company && typeof company.logoUrl === "string" ? company.logoUrl : "",
    },
  });

  const onSubmit = async (data: CompanyFormData) => {
    setIsLoading(true);

    try {
      let logoFile: File | undefined;

      if (imageFile instanceof File) {
        logoFile = imageFile;
      } else if (mode === "add") {
        // For new companies, logo is required
        const base64 = `data:image/png;base64,${company?.logoUrl}`;
        logoFile = base64ToFile(base64, "logo.png");
      }
      // For edit mode, if no new file is selected, don't send logo (undefined)

      const companyData = {
        name: data.name,
        description: data.description,
      };

      if (mode === "add") {
        if (!logoFile) {
          throw new Error("Logo is required when creating a company");
        }
        await createCompany({
          companyData: companyData as Company,
          logo: logoFile,
        });
      } else {
        await updateCompany({
          id: company?.id.toString() || "",
          companyData: companyData as Company,
          logo: logoFile,
        });
      }

      toast.success(
        mode === "add"
          ? "Company created successfully"
          : "Company updated successfully",
      );

      // Navigate to companies page - cache revalidation is handled by server actions
      router.push("/dashboard/companies");
      setIsLoading(false);
    } catch (error) {
      console.error("Company form error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to save company";
      toast.error(errorMessage);
      setIsLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setValue("logo", result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Reset form when company data is loaded
  useEffect(() => {
    if (company) {
      setValue("name", company.name || "");
      setValue("description", company.description || "");
      setValue(
        "logo",
        typeof company.logoUrl === "string" ? company.logoUrl : "",
      );
      setImagePreview(
        typeof company.logoUrl === "string" ? company.logoUrl : "",
      );
      setImageFile(undefined);
    }
  }, [company, setValue]);

  function base64ToFile(base64: string, filename: string) {
    const arr = base64.split(",");
    const mime = arr[0].match(/:(.*?);/)?.[1] || "image/png";
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    return new File([u8arr], filename, { type: mime });
  }

  return (
    <div>
      <div className="space-y-6">
        <FormHeader
          formType="Companies"
          linkRoute="/dashboard/companies"
          title={mode === "add" ? "Add New Company" : "Edit Company"}
          description={
            mode === "add"
              ? "Create a new company for your network"
              : "Update company information"
          }
        />

        <Card className="gap-0 p-0">
          <CardHeader className="rounded-none border-b bg-muted p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-white text-primary">
                <Save className="size-5" />
              </div>
              <CardTitle>Company Information</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="p-5 md:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <FieldGroup>
                <Field>
                  <FieldLabel>
                    Company Name <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...register("name")}
                    disabled={isLoading}
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel>
                    Description <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...register("description")}
                    disabled={isLoading}
                    className={errors.description ? "border-destructive" : ""}
                  />
                  {errors.description && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.description.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel>
                    Company Logo <span className="text-destructive">*</span>
                  </FieldLabel>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Upload */}
                    <FieldLabel
                      className={`${imagePreview && "border-green-600 bg-green-50"} ${errors.logo ? "border-destructive" : ""} flex min-h-40 w-full cursor-pointer items-center justify-center rounded-xl border-2 border-dashed p-6 transition-colors hover:border-primary`}
                    >
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        disabled={isLoading}
                      />
                      <div className="text-center">
                        <Upload className="mx-auto mb-2 text-primary" />
                        <p>Click to upload</p>
                        {imagePreview && (
                          <p className="text-md text-green-600">
                            Image selected
                          </p>
                        )}
                      </div>
                    </FieldLabel>

                    {/* Preview */}
                    {imagePreview && (
                      <div className="flex items-center justify-center overflow-hidden rounded-xl border p-3">
                        <Image
                          src={imagePreview}
                          alt="preview"
                          width={500}
                          height={500}
                          className="h-auto max-h-60 w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>
                  {errors.logo && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.logo.message}
                    </p>
                  )}
                </Field>
              </FieldGroup>

              <div className="flex flex-wrap justify-end gap-3 border-t pt-6">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="min-w-32"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Save"
                  )}
                </Button>

                <Button asChild variant="outline" size="lg">
                  <Link href="/dashboard/companies">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
