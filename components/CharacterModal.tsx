"use client";

import Image from "next/image";
import { Character } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CharacterModalProps {
  character: Character | null;
  open: boolean;
  onClose: () => void;
}

export function CharacterModal({
  character,
  open,
  onClose,
}: CharacterModalProps) {
  if (!character) return null;

  const getStatusColor = () => {
    switch (character.status) {
      case "Alive":
        return "bg-green-500";
      case "Dead":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="border-4 border-portal-blue bg-white max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
            <Image
              src={character.image}
              alt={character.name}
              fill
              className="object-cover"
              sizes="700px"
            />
          </div>
          <DialogTitle className="text-3xl text-space-dark">
            {character.name}
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Character Details
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex items-center gap-2">
            <span className={cn("w-3 h-3 rounded-full", getStatusColor())} />
            <span className="font-semibold text-space-dark">Status:</span>
            <span className="text-gray-700">{character.status}</span>
          </div>
          <div>
            <span className="font-semibold text-space-dark">Species:</span>
            <span className="text-gray-700 ml-2">{character.species}</span>
          </div>
          <div>
            <span className="font-semibold text-space-dark">Gender:</span>
            <span className="text-gray-700 ml-2">{character.gender}</span>
          </div>
          <div>
            <span className="font-semibold text-space-dark">Origin:</span>
            <span className="text-gray-700 ml-2">{character.origin.name}</span>
          </div>
          <div>
            <span className="font-semibold text-space-dark">Location:</span>
            <span className="text-gray-700 ml-2">
              {character.location.name}
            </span>
          </div>
          <div>
            <span className="font-semibold text-space-dark mb-2 block">
              Episodes ({character.episode.length}):
            </span>
            <div className="max-h-48 overflow-y-auto border border-portal-green rounded-lg p-3 bg-gray-50">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {character.episode.map((ep) => (
                  <Badge
                    key={ep.id}
                    variant="outline"
                    className="border-portal-green text-space-dark justify-start"
                  >
                    {ep.episode}: {ep.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pt-4">
          <Button
            onClick={onClose}
            className="bg-portal-green hover:bg-slime text-white w-full"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

