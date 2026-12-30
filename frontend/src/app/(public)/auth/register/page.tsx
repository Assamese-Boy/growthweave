"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const registerSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  organization: z.string().min(2, "Institution / organization name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid 10-digit mobile number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterValues = z.infer<typeof registerSchema>;

function RegisterForm({ role }: { role: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = () => {
    router.push(`/auth/verify?role=${encodeURIComponent(role)}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${role}-name`}>
            {role === "student" ? "Full Name" : "Primary Contact Name"}
          </Label>
          <Input id={`${role}-name`} placeholder="e.g. Ananya Borah" {...register("fullName")} />
          {errors.fullName && <p className="text-xs text-red-600">{errors.fullName.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${role}-org`}>
            {role === "student"
              ? "Current College / University"
              : role === "college"
                ? "Institution Name"
                : "Company Name"}
          </Label>
          <Input
            id={`${role}-org`}
            placeholder={role === "recruiter" ? "e.g. Brahmaputra Digital" : "e.g. Gauhati University"}
            {...register("organization")}
          />
          {errors.organization && (
            <p className="text-xs text-red-600">{errors.organization.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${role}-email`}>Official Email</Label>
          <Input id={`${role}-email`} type="email" placeholder="name@example.in" {...register("email")} />
          {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${role}-phone`}>Mobile Number</Label>
          <Input id={`${role}-phone`} placeholder="+91 98640 00000" {...register("phone")} />
          {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${role}-pw`}>Create Password</Label>
        <Input id={`${role}-pw`} type="password" placeholder="Minimum 6 characters" {...register("password")} />
        {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
      </div>

      <p className="text-xs text-slate-500">
        Prototype notice: Submitting does not create a real account or send emails. You will be
        redirected to the Account Verification screen preview.
      </p>

      <Button type="submit" size="lg" className="w-full">
        Continue to Verification ({role.charAt(0).toUpperCase() + role.slice(1)})
      </Button>
    </form>
  );
}

function RegisterContent() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") || "student";
  const defaultTab = ["student", "college", "recruiter"].includes(initialRole)
    ? initialRole
    : "student";

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <CardDescription>
            Choose your role to preview the onboarding registration workflow.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={defaultTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="student">Student</TabsTrigger>
              <TabsTrigger value="college">College</TabsTrigger>
              <TabsTrigger value="recruiter">Company</TabsTrigger>
            </TabsList>
            <TabsContent value="student">
              <RegisterForm role="student" />
            </TabsContent>
            <TabsContent value="college">
              <RegisterForm role="college" />
            </TabsContent>
            <TabsContent value="recruiter">
              <RegisterForm role="recruiter" />
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-center text-xs text-slate-600">
            Already registered?{" "}
            <Link href="/auth/login" className="font-semibold text-blue-700 hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading registration...</div>}>
      <RegisterContent />
    </Suspense>
  );
}
