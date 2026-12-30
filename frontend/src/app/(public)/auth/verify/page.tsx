"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function VerifyContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "student";
  const [code, setCode] = useState("482910");
  const [verified, setVerified] = useState(false);

  const portalHref =
    role === "college" ? "/college" : role === "recruiter" ? "/recruiter" : "/student";

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            {verified ? <CheckCircle2 className="h-6 w-6 text-emerald-600" /> : <ShieldCheck className="h-6 w-6" />}
          </div>
          <CardTitle className="text-xl">
            {verified ? "Account Verified (Demo)" : "Verify Your Account"}
          </CardTitle>
          <CardDescription>
            {verified
              ? "Demonstration verification succeeded. You may now explore your portal workspace."
              : "Enter the 6-digit sample verification code (pre-filled for demo convenience)."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!verified ? (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="otp">One-Time Verification Code</Label>
                <Input
                  id="otp"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="text-center text-lg font-bold tracking-[0.4em]"
                  maxLength={6}
                />
              </div>
              <Button className="w-full" onClick={() => setVerified(true)}>
                Verify Account
              </Button>
            </>
          ) : (
            <Button className="w-full" asChild>
              <Link href={portalHref}>Open {role.charAt(0).toUpperCase() + role.slice(1)} Portal</Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading verification...</div>}>
      <VerifyContent />
    </Suspense>
  );
}
