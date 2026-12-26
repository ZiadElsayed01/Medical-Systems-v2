"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { AboutFormData, aboutSchema } from "@/lib/validation";
import { About } from "@/types";
import { createAbout, updateAbout } from "@/lib/about-actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface AboutFormProps {
  aboutPromise: Promise<About[]>;
}

export function AboutForm({ aboutPromise }: AboutFormProps) {
  let mode = "add";
  const abouteDate = use(aboutPromise);
  const existingAboutId = abouteDate.length > 0 ? abouteDate[0].id : null;

  if (abouteDate.length) {
    mode = "edit";
  }

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AboutFormData>({
    resolver: zodResolver(aboutSchema),
    defaultValues: {
      Introduction: {
        title: abouteDate[0]?.Introduction?.title || "",
        subTitle: " ",
        description: abouteDate[0]?.Introduction?.description || "",
      },
      managerMessage: " ",
      about: " ",
    },
  });

  const handleFormSubmit = async (data: AboutFormData) => {
    setIsLoading(true);

    try {
      if (mode === "add") {
        await createAbout(data);
        toast.success("About information created successfully");
      } else {
        if (existingAboutId) {
          await updateAbout({
            id: existingAboutId.toString(),
            aboutData: data,
          });
          toast.success("About information updated successfully");
        }
      }

      router.push("/dashboard/about");
      setIsLoading(false);
    } catch {
      toast.error(`Failed to ${mode} about information`);
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="space-y-4">
        <Card className="p-0 shadow-lg bg-white/80 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-gray-100 rounded-none p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-md flex items-center justify-center">
                <Save className="h-5 w-5 text-blue-600" />
              </div>
              <CardTitle>About Information</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="px-8">
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="space-y-6"
            >
              <FieldGroup>
                <Field>
                  <FieldLabel>
                    Introduction Title <span className="text-red-500">*</span>
                  </FieldLabel>
                  <Textarea
                    {...register("Introduction.title")}
                    disabled={isLoading}
                    className={`w-full border p-2 rounded ${
                      errors.Introduction?.title ? "border-red-500" : ""
                    }`}
                    placeholder="Enter title..."
                  />
                  {errors.Introduction?.title && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.Introduction.title.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel>
                    Introduction Description{" "}
                    <span className="text-red-500">*</span>
                  </FieldLabel>
                  <Textarea
                    {...register("Introduction.description")}
                    disabled={isLoading}
                    className={`min-h-30 ${
                      errors.Introduction?.description ? "border-red-500" : ""
                    }`}
                    placeholder="Enter description..."
                  />
                  {errors.Introduction?.description && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.Introduction.description.message}
                    </p>
                  )}
                </Field>
              </FieldGroup>

              <div className="flex gap-4 py-6 border-t border-primary">
                <Button type="submit" disabled={isLoading} className="flex-1">
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Save"
                  )}
                </Button>

                <Button
                  type="button"
                  variant="destructive"
                  className="flex-1"
                  onClick={() => router.push("/dashboard")}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
