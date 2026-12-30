"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldAlert, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserRole } from "@/types";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

interface PortalLoginConfig {
  role: UserRole;
  badge: string;
  title: string;
  subtitle: string;
  defaultEmail: string;
  redirectTo: string;
  ctaLabel: string;
  accentClass: string;
  features: string[];
  registerHref?: string;
  registerLabel?: string;
  isInternalAdmin?: boolean;
}

export function PortalLoginForm({ config }: { config: PortalLoginConfig }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: config.defaultEmail,
      password: "password123",
    },
  });

  const onSubmit = async (_values: LoginValues) => {
    setSubmitting(true);
    // Production swap point: call authApi.login(values, config.role)
    await new Promise((r) => setTimeout(r, 250));
    router.push(config.redirectTo);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-180px)] max-w-5xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
        {/* Left Branded Context Panel */}
        <div
          className={cn(
            "flex flex-col justify-between p-7 sm:p-9 lg:col-span-5",
            config.isInternalAdmin
              ? "bg-slate-900 text-white"
              : "border-b border-slate-200 bg-gradient-to-br from-blue-50 via-white to-teal-50 lg:border-b-0 lg:border-r"
          )}
        >
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/growthweave-logo.svg"
                alt="GrowthWeave"
                className="h-9 w-9 rounded-xl shadow-sm"
              />
              <span
                className={cn(
                  "text-lg font-extrabold tracking-tight",
                  config.isInternalAdmin ? "text-white" : "text-slate-900"
                )}
              >
                Growth<span className={config.isInternalAdmin ? "text-teal-300" : "text-teal-600"}>Weave</span>
              </span>
            </Link>

            <div className="space-y-2">
              <span
                className={cn(
                  "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold",
                  config.accentClass
                )}
              >
                {config.badge}
              </span>
              <h1
                className={cn(
                  "text-2xl font-bold tracking-tight sm:text-3xl",
                  config.isInternalAdmin ? "text-white" : "text-slate-900"
                )}
              >
                {config.title}
              </h1>
              <p
                className={cn(
                  "text-sm leading-relaxed",
                  config.isInternalAdmin ? "text-slate-300" : "text-slate-600"
                )}
              >
                {config.subtitle}
              </p>
            </div>

            <ul className="space-y-2.5 pt-2">
              {config.features.map((item) => (
                <li
                  key={item}
                  className={cn(
                    "flex items-start gap-2.5 text-xs sm:text-sm",
                    config.isInternalAdmin ? "text-slate-200" : "text-slate-700"
                  )}
                >
                  <CheckCircle2
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      config.isInternalAdmin ? "text-teal-400" : "text-teal-600"
                    )}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p
            className={cn(
              "mt-8 text-[11px]",
              config.isInternalAdmin ? "text-slate-400" : "text-slate-500"
            )}
          >
            Prototype mode — authentication will connect to Django REST Framework JWT endpoints in production.
          </p>
        </div>

        {/* Right Sign In Form */}
        <Card className="border-0 shadow-none lg:col-span-7">
          <CardHeader className="px-6 pt-8 pb-4 sm:px-10">
            <CardTitle className="text-xl sm:text-2xl">Sign in to your account</CardTitle>
            <CardDescription>
              Enter your registered credentials to access your workspace.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 px-6 pb-8 sm:px-10">
            {config.isInternalAdmin && (
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  Restricted internal portal. Authorized GrowthWeave administrators only. All
                  actions are audited in production.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor={`email-${config.role}`}>Email Address</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id={`email-${config.role}`}
                    type="email"
                    autoComplete="email"
                    className="pl-9"
                    {...register("email")}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor={`password-${config.role}`}>Password</Label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs font-medium text-blue-700 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id={`password-${config.role}`}
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="pl-9 pr-10"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                {submitting ? "Signing in..." : config.ctaLabel}
                {!submitting && <ArrowRight className="h-4 w-4" />}
              </Button>
            </form>

            {config.registerHref && config.registerLabel && (
              <p className="text-center text-xs text-slate-600">
                New to GrowthWeave?{" "}
                <Link href={config.registerHref} className="font-semibold text-blue-700 hover:underline">
                  {config.registerLabel}
                </Link>
              </p>
            )}

            {/* Subtle Partner Portal Links — no Super Admin exposed on public pages */}
            {!config.isInternalAdmin && (
              <div className="border-t border-slate-100 pt-4">
                <p className="mb-2 text-center text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Other Portals
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
                  {config.role !== "student" && (
                    <Link href="/auth/login" className="font-medium text-slate-600 hover:text-blue-700 hover:underline">
                      Student Login
                    </Link>
                  )}
                  {config.role !== "college" && (
                    <Link href="/auth/college/login" className="font-medium text-slate-600 hover:text-teal-700 hover:underline">
                      College &amp; Institution Login
                    </Link>
                  )}
                  {config.role !== "recruiter" && (
                    <Link href="/auth/recruiter/login" className="font-medium text-slate-600 hover:text-blue-700 hover:underline">
                      Employer &amp; Recruiter Login
                    </Link>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
