"use client";

import Image from "next/image";
import { UserInfo } from "@/types";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  userInfo: UserInfo | null;
  onEditClick: () => void;
}

export function Header({ userInfo, onEditClick }: HeaderProps) {
  return (
      <header className="bg-space-dark border-b-4 border-portal-green">
        <div className="relative w-full h-50 overflow-hidden">
          <Image 
            src="/image.png" 
            alt="Rick & Morty" 
            fill
            className="object-center object-cover animate-shimmer"
            quality={100}
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-portal-green/20 to-transparent animate-shimmer"></div>
        </div>
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {userInfo && (
          <div className="flex items-center gap-4">
            <span className="text-white hidden sm:inline">
              Welcome, {userInfo.name}!
            </span>
            <Button
              onClick={onEditClick}
              className="bg-portal-green hover:bg-slime text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-portal-green/50"
            >
              Edit Info
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

