"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ContactFormData, contactSchema } from "@/lib/validation";
import { Contact } from "@/types";
import { createContact, updateContact } from "@/lib/contact-actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface ContactFormProps {
  contactPromise: Promise<Contact[]>;
}

export function ContactForm({ contactPromise }: ContactFormProps) {
  let mode = "add";
  const contactData = use(contactPromise);
  const existingContactId = contactData.length > 0 ? contactData[0].id : null;

  if (contactData.length) {
    mode = "edit";
  }

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      address: contactData[0]?.address || "",
      lan: contactData[0]?.lan || "",
      lat: contactData[0]?.lat || "",
      email: contactData[0]?.email || "",
      fax: contactData[0]?.fax || "",
      phone: contactData[0]?.phone || "",
    },
  });

  const handleFormSubmit = async (data: ContactFormData) => {
    setIsLoading(true);

    try {
      if (mode === "add") {
        await createContact(data);
        toast.success("Contact information created successfully");
      } else {
        if (existingContactId) {
          await updateContact({
            id: existingContactId.toString(),
            contactData: data,
          });
          toast.success("Contact information updated successfully");
        }
      }

      router.push("/dashboard/contact");
      setIsLoading(false);
    } catch {
      toast.error(`Failed to ${mode} contact information`);
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="space-y-4">
        <Card className="gap-0 p-0">
          <CardHeader className="rounded-none border-b bg-muted p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-white text-primary">
                <Save className="size-5" />
              </div>
              <CardTitle>Contact Information</CardTitle>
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
                    Address <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...register("address")}
                    disabled={isLoading}
                    className={errors.address ? "border-destructive" : ""}
                    placeholder="Enter your organization's address..."
                  />
                  {errors.address && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.address.message}
                    </p>
                  )}
                </Field>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel>
                      Latitude <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      {...register("lat")}
                      disabled={isLoading}
                      className={errors.lat ? "border-destructive" : ""}
                      placeholder="Enter latitude..."
                    />
                    {errors.lat && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.lat.message}
                      </p>
                    )}
                  </Field>

                  <Field>
                    <FieldLabel>
                      Longitude <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      {...register("lan")}
                      disabled={isLoading}
                      className={errors.lan ? "border-destructive" : ""}
                      placeholder="Enter longitude..."
                    />
                    {errors.lan && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.lan.message}
                      </p>
                    )}
                  </Field>
                </div>

                <Field>
                  <FieldLabel>
                    Email <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...register("email")}
                    type="email"
                    disabled={isLoading}
                    className={errors.email ? "border-destructive" : ""}
                    placeholder="Enter email address..."
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </Field>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel>
                      Phone <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      {...register("phone")}
                      disabled={isLoading}
                      className={errors.phone ? "border-destructive" : ""}
                      placeholder="Enter phone number..."
                    />
                    {errors.phone && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </Field>

                  <Field>
                    <FieldLabel>
                      Fax <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      {...register("fax")}
                      disabled={isLoading}
                      placeholder="Enter fax number..."
                    />
                    {errors.fax && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.fax.message}
                      </p>
                    )}
                  </Field>
                </div>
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
    </div>
  );
}
