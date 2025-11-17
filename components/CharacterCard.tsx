"use client";

import Image from "next/image";
import { Character } from "@/types";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

interface CharacterCardProps {
  character: Character;
  onClick: () => void;
}

export function CharacterCard({ character, onClick }: CharacterCardProps) {
  const getStatusInfo = () => {
    switch (character.status) {
      case "Alive":
        return {
          bgColor: "bg-green-500",
          text: "Status: Alive",
          bannerColor: "bg-green-600",
        };
      case "Dead":
        return {
          bgColor: "bg-red-500",
          text: "Status: Deceased",
          bannerColor: "bg-red-600",
        };
      default:
        return {
          bgColor: "bg-gray-500",
          text: "Status: Unknown",
          bannerColor: "bg-gray-600",
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <Card
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-lg border border-black bg-white",
        "transition-all duration-300 hover:scale-105 hover:shadow-xl",
        "hover:border-portal-green hover:animate-portal-glow",
        "overflow-hidden relative",
        "flex flex-col animate-card-entrance"
      )}
      style={{ animationDelay: `${Math.random() * 0.3}s` }}
    >
      <div className="relative w-full aspect-square bg-portal-green overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-portal-green via-portal-blue to-portal-green opacity-80 animate-portal-gradient"></div>
        <div className="relative w-full h-full">
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
          />
        </div>
      </div>

      <div className={cn("px-3 py-1.5 flex items-center gap-1.5", statusInfo.bannerColor)}>
        <AlertTriangle className="w-4 h-4 text-white" />
        <span className="text-white text-xs font-medium">{statusInfo.text}</span>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-xl mb-2 text-space-dark leading-tight">
          {character.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {character.species}
          {character.type && ` • ${character.type}`}
        </p>
        {character.origin.name !== "unknown" && (
          <p className="text-xs text-gray-500 mt-1">
            From: {character.origin.name}
          </p>
        )}
      </div>

      <div className="absolute top-2 right-2">
        <span
          className={cn(
            "w-3 h-3 rounded-full border-2 border-white shadow-md animate-status-pulse",
            statusInfo.bgColor
          )}
        />
      </div>
    </Card>
  );
}
