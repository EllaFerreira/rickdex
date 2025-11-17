"use client";

import { useState, useEffect } from "react";
import { UserInfo } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface EditUserModalProps {
  open: boolean;
  initialData: UserInfo;
  onSave: (userInfo: UserInfo) => void;
}

export function EditUserModal({
  open,
  initialData,
  onSave,
}: EditUserModalProps) {
  const [name, setName] = useState(initialData.name);
  const [email, setEmail] = useState(initialData.email);

  useEffect(() => {
    setName(initialData.name);
    setEmail(initialData.email);
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && email.includes("@")) {
      onSave({ name: name.trim(), email: email.trim() });
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="border-4 border-portal-green bg-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-space-dark">
            Edit Your Information
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Update your name and email
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name" className="text-space-dark">
                Name
              </Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="border-portal-green focus:border-portal-blue"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email" className="text-space-dark">
                Email
              </Label>
              <Input
                id="edit-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="border-portal-green focus:border-portal-blue"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              className="bg-portal-green hover:bg-slime text-white w-full"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

