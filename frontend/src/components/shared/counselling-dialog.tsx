"use client";

import React, { useState } from "react";
import { CheckCircle2, PhoneCall } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CounsellingDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [stream, setStream] = useState("Engineering");
  const [city, setCity] = useState("Guwahati, Assam");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleClose = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setTimeout(() => {
        setSubmitted(false);
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mb-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
            <PhoneCall className="h-3.5 w-3.5" /> Free Academic Counselling
          </div>
          <DialogTitle>Get Personalized College Guidance</DialogTitle>
          <DialogDescription>
            Demo callback request — explore how students request admission &amp; career support.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h4 className="text-base font-semibold text-slate-900">Request Logged (Prototype Demo)</h4>
            <p className="text-xs text-slate-600">
              In production, an academic counsellor for <strong>{stream}</strong> in{" "}
              <strong>{city}</strong> will reach out to <strong>{name}</strong>.
            </p>
            <Button className="mt-2 w-full" onClick={() => handleClose(false)}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
            <div className="space-y-1.5">
              <Label htmlFor="c-name">Full Name</Label>
              <Input
                id="c-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Borah"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="c-phone">Mobile Number</Label>
                <Input
                  id="c-phone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98640 00000"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-email">Email Address</Label>
                <Input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.in"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Preferred Stream</Label>
                <Select value={stream} onValueChange={setStream}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Management">Management</SelectItem>
                    <SelectItem value="Computer Applications">Computer Apps &amp; IT</SelectItem>
                    <SelectItem value="Sciences">Sciences &amp; Research</SelectItem>
                    <SelectItem value="Pharmacy">Medical &amp; Pharmacy</SelectItem>
                    <SelectItem value="Commerce & Arts">Commerce &amp; Arts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-city">Preferred City</Label>
                <Input
                  id="c-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Guwahati, Assam"
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Prototype notice: No SMS, email, or external CRM submission is performed.
            </p>
            <Button type="submit" variant="secondary" className="w-full">
              Request Counselling Callback
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
