"use client";
import { Cup } from "@/components/shared/cup";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginUser } from "@/lib/auth-actions";
import { loginSchema, type LoginFormData } from "@/lib/validation";
import { Loader2, Lock, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

export function LoginForm() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState<boolean>(false);
  const [serverError, setServrError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormData>({
    mode: "onChange",
  });

  const validateForm = (data: LoginFormData) => {
    try {
      loginSchema.parse(data);
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        error.issues.forEach((err) => {
          setError(err.path[0] as keyof LoginFormData, {
            message: err.message,
          });
        });
      }
      return false;
    }
  };

  const onSubmit = async (data: LoginFormData) => {
    if (!validateForm(data)) return;
    try {
      setLoading(true);
      await loginUser(data);
      setLoading(false);
      router.push("/dashboard");
    } catch {
      setLoading(false);
      setServrError(true);
    }
  };

  return (
    <div className="login-bg relative flex min-h-svh items-center justify-center p-4">
      <div className="absolute inset-0 bg-brand-deep/80" />
      <motion.div
        className="relative w-full max-w-md"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          ease: [0.21, 1, 0.36, 1],
        }}
      >
        <Card className="border-0 bg-white py-8 shadow-2xl">
          <CardHeader className="justify-items-center gap-2 px-6 text-center md:px-8">
            <Image
              src="/logo.png"
              alt="Medical Systems Logo"
              width={183}
              height={99}
              loading="eager"
              className="mb-2 h-14 w-auto"
            />
            <CardTitle className="text-3xl font-bold">Welcome Back</CardTitle>
            <Cup />
            <CardDescription className="text-base">
              Login to your medical dashboard
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-4 px-6 md:px-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email" className="font-semibold">
                    Email
                  </FieldLabel>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      {...register("email")}
                      id="email"
                      type="email"
                      defaultValue="admin@medical-system.com"
                      placeholder="Enter your email"
                      className={`pl-10 h-12 ${
                        errors.email
                          ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25"
                          : ""
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <FieldError className="text-md mt-1 text-destructive">
                      {errors.email.message}
                    </FieldError>
                  )}
                </Field>

                <Field>
                  <FieldLabel
                    htmlFor="password" className="font-semibold"
                  >
                    Password
                  </FieldLabel>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      {...register("password")}
                      id="password"
                      type="password"
                      defaultValue="Admin_123"
                      placeholder="Enter your password"
                      className={`pl-10 pr-10 h-12 ${
                        errors.password
                          ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25"
                          : ""
                      }`}
                    />
                  </div>
                  {errors.password && (
                    <FieldError className="text-sm mt-1 text-destructive">
                      {errors.password.message}
                    </FieldError>
                  )}
                </Field>

                {serverError && (
                  <p className="rounded-lg border border-red-200 bg-red-50 py-2 text-center text-sm text-red-700">
                    Invalid Email or Password
                  </p>
                )}

                <Button
                  disabled={loading}
                  type="submit"
                  className="h-12 w-full text-base"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Login"
                  )}
                </Button>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
