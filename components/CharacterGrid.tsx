"use client";

import { Character } from "@/types";
import { CharacterCard } from "./CharacterCard";

interface CharacterGridProps {
  characters: Character[];
  onCharacterClick: (character: Character) => void;
}

export function CharacterGrid({
  characters,
  onCharacterClick,
}: CharacterGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-4 md:px-6">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          onClick={() => onCharacterClick(character)}
        />
      ))}
    </div>
  );
}

