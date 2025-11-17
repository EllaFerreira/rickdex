"use client";

import { useState } from "react";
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

interface UserInfoModalProps {
  open: boolean;
  onSave: (userInfo: UserInfo) => void;
}

export function UserInfoModal({ open, onSave }: UserInfoModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      onSave({ name: name.trim(), email: email.trim() });
      setName("");
      setEmail("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="border-4 border-portal-green bg-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-space-dark">
            Welcome to RickDex!
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Please enter your information to get started
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-space-dark">
                Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="border-portal-green focus:border-portal-blue"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-space-dark">
                Email
              </Label>
              <Input
                id="email"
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
              Get Started
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

