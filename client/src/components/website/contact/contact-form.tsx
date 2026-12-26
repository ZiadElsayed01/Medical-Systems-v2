"use client";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "motion/react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { useContactForm } from "@/hooks/useContactForm";
import FallbackEmail from "./fallback-email";

export default function ContactForm() {
  const reduceMotion = useReducedMotion();
  const {
    isSubmitting,
    isSubmitted,
    submitError,
    showFallback,
    lastFormData,
    register,
    handleSubmit,
    errors,
    resetForm,
    onSubmit,
  } = useContactForm();

  if (isSubmitted) {
    return (
      <motion.div
        className="h-fit rounded-xl border bg-white p-6 text-center md:p-8"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-green-100 rounded-full p-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Message Sent!</h2>
          <p className="text-muted-foreground">
            Thank you for contacting us. We&apos;ll get back to you within 24
            hours.
          </p>
          <Button onClick={resetForm} variant="outline">
            Send Another Message
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="h-fit rounded-xl border bg-white p-6 md:p-8"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <h2 className="mb-6 text-2xl font-bold">
        Send us a Message
      </h2>

      {submitError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md text-red-700">
          {submitError}
        </div>
      )}

      {showFallback && lastFormData && (
        <div className="mb-6">
          <FallbackEmail formData={lastFormData} />
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label
              htmlFor="name"
              className="mb-2 block text-sm font-medium"
            >
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              {...register("name")}
              placeholder="John Doe"
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email Address <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="john@example.com"
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <Label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium"
          >
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder="+1 (555) 123-4567"
            className={errors.phone ? "border-red-500" : ""}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <Label
            htmlFor="subject"
            className="mb-2 block text-sm font-medium"
          >
            Subject <span className="text-red-500">*</span>
          </Label>
          <Input
            id="subject"
            {...register("subject")}
            placeholder="How can we help you?"
            className={errors.subject ? "border-red-500" : ""}
          />
          {errors.subject && (
            <p className="mt-1 text-sm text-red-600">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <Label
            htmlFor="message"
            className="mb-2 block text-sm font-medium"
          >
            Message <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="message"
            rows={5}
            {...register("message")}
            placeholder="Tell us about your medical equipment needs..."
            className={errors.message ? "border-red-500" : ""}
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          size="lg"
          className="w-full font-semibold"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Send Message</span>
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
}
