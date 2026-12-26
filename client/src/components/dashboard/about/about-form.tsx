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
        <Card className="gap-0 p-0">
          <CardHeader className="rounded-none border-b bg-muted p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-white text-primary">
                <Save className="size-5" />
              </div>
              <CardTitle>About Information</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="p-5 md:p-8">
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="space-y-6"
            >
              <FieldGroup>
                <Field>
                  <FieldLabel>
                    Introduction Title <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Textarea
                    {...register("Introduction.title")}
                    disabled={isLoading}
                    className={`${
                      errors.Introduction?.title ? "border-destructive" : ""
                    }`}
                    placeholder="Enter title..."
                  />
                  {errors.Introduction?.title && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.Introduction.title.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel>
                    Introduction Description{" "}
                    <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Textarea
                    {...register("Introduction.description")}
                    disabled={isLoading}
                    className={`min-h-30 ${
                      errors.Introduction?.description ? "border-destructive" : ""
                    }`}
                    placeholder="Enter description..."
                  />
                  {errors.Introduction?.description && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.Introduction.description.message}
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

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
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
