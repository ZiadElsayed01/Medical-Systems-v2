import { useState } from "react";
import {
  useForm,
  UseFormRegister,
  UseFormHandleSubmit,
  FieldErrors,
  UseFormReset,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactWebsiteFormSchema,
  ContactWebsiteFormData,
} from "@/lib/validation";
import emailjs from "@emailjs/browser";

interface UseContactFormReturn {
  // Form state
  isSubmitting: boolean;
  isSubmitted: boolean;
  submitError: string | null;
  showFallback: boolean;
  lastFormData: ContactWebsiteFormData | null;

  // Form methods
  register: UseFormRegister<ContactWebsiteFormData>;
  handleSubmit: UseFormHandleSubmit<ContactWebsiteFormData>;
  errors: FieldErrors<ContactWebsiteFormData>;
  reset: UseFormReset<ContactWebsiteFormData>;

  // Actions
  onSubmit: (data: ContactWebsiteFormData) => Promise<void>;
  resetForm: () => void;
}

export function useContactForm(): UseContactFormReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showFallback, setShowFallback] = useState(false);
  const [lastFormData, setLastFormData] =
    useState<ContactWebsiteFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactWebsiteFormData>({
    resolver: zodResolver(contactWebsiteFormSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: ContactWebsiteFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setLastFormData(data);

    try {
      const templateParams = {
        name: data.name,
        email: data.email,
        title: data.subject,
        time: new Date().toLocaleString("en-US", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
        from_name: data.name,
        from_email: data.email,
        phone: data.phone || "N/A",
        subject: data.subject,
        message: data.message,
        to_email: process.env.NEXT_PUBLIC_EMAILJS!,
      };

      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!);

      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        templateParams,
      );

      if (result.status === 200) {
        setIsSubmitted(true);
        reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("EmailJS error:", error);

      if (
        error instanceof Error &&
        error.message.includes("insufficient authentication scopes")
      ) {
        setSubmitError(
          "Email service configuration error. Please check your EmailJS settings and ensure proper Gmail API scopes are configured.",
        );
        setShowFallback(true);
      } else if (
        error instanceof Error &&
        error.message.includes("INITIALIZATION_ERROR")
      ) {
        setSubmitError(
          "Email service not properly initialized. Please check your EmailJS public key configuration.",
        );
        setShowFallback(true);
      } else {
        setSubmitError(
          error instanceof Error
            ? error.message
            : `Failed to send message. Please try again later or contact us directly at ${process.env.NEXT_PUBLIC_EMAILJS}`,
        );
        setShowFallback(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setSubmitError(null);
    setShowFallback(false);
    setLastFormData(null);
    reset();
  };

  return {
    // Form state
    isSubmitting,
    isSubmitted,
    submitError,
    showFallback,
    lastFormData,

    // Form methods
    register,
    handleSubmit,
    errors,
    reset,

    // Actions
    onSubmit,
    resetForm,
  };
}
