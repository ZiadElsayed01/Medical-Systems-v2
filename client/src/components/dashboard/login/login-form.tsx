"use client";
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
    <div className="flex min-h-svh items-center justify-center p-4 login-bg">
      <motion.div
        className="w-full max-w-xl"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          ease: [0.21, 1, 0.36, 1],
        }}
      >
        <Card className="border border-primary shadow-2xl backdrop-blur-sm bg-white/90">
          <CardHeader className="text-center p-8">
            <CardTitle className="text-3xl font-bold text-primary">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              Login to your medical dashboard
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email" className="text-lg font-medium">
                    Email
                  </FieldLabel>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-black" />
                    <Input
                      {...register("email")}
                      id="email"
                      type="email"
                      defaultValue="admin@medical-system.com"
                      placeholder="Enter your email"
                      className={`pl-10 h-12 ${
                        errors.email
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : ""
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <FieldError className="text-md text-red-600 mt-1">
                      {errors.email.message}
                    </FieldError>
                  )}
                </Field>

                <Field>
                  <FieldLabel
                    htmlFor="password"
                    className="text-lg font-medium"
                  >
                    Password
                  </FieldLabel>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-black" />
                    <Input
                      {...register("password")}
                      id="password"
                      type="password"
                      defaultValue="Admin_123"
                      placeholder="Enter your password"
                      className={`pl-10 pr-10 h-12 ${
                        errors.password
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : ""
                      }`}
                    />
                  </div>
                  {errors.password && (
                    <FieldError className="text-sm text-red-600 mt-1">
                      {errors.password.message}
                    </FieldError>
                  )}
                </Field>

                {serverError && (
                  <p className="bg-red-200 text-red-600 py-2 rounded-md text text-center">
                    Invalid Email or Password
                  </p>
                )}

                <Button
                  disabled={loading}
                  type="submit"
                  className="w-full h-12 bg-primary text-lg"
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
