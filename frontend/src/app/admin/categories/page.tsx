"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";

export default function AdminCategoriesPage() {
  const { categories, addCategory, deleteCategory } = useDemoStore();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState<"Course" | "Academic" | "Job" | "Assessment">("Course");
  const [description, setDescription] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCategory({
      name,
      type,
      count: 0,
      status: "Active",
      description: description || "Platform taxonomy category.",
    });
    setName("");
    setDescription("");
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Categories"
        description="Manage course, academic, job, and assessment taxonomies across the ecosystem."
        breadcrumbs={[
          { label: "Super Admin", href: "/admin" },
          { label: "Categories" },
        ]}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Add Category
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Card key={cat.id} className="p-5 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="info">{cat.type}</Badge>
                <Button variant="ghost" size="icon" onClick={() => deleteCategory(cat.id)} aria-label="Delete category">
                  <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                </Button>
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-900">{cat.name}</h3>
              <p className="mt-1 text-xs text-slate-600">{cat.description}</p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
              <span>{cat.count} linked items</span>
              <Badge variant="success">{cat.status}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Platform Category</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Category Name</Label>
              <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Healthcare & Allied Sciences" />
            </div>
            <div className="space-y-1.5">
              <Label>Category Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Course">Course</SelectItem>
                  <SelectItem value="Academic">Academic</SelectItem>
                  <SelectItem value="Job">Job</SelectItem>
                  <SelectItem value="Assessment">Assessment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Input value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Category</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
