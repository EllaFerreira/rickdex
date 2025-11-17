"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useQuery } from "@apollo/client/react";
import { GET_CHARACTERS } from "@/graphql/queries";
import { Character, UserInfo, CharactersResponse } from "@/types";
import { loadUserInfo, saveUserInfo } from "@/lib/storage";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CharacterGrid } from "@/components/CharacterGrid";
import { Pagination } from "@/components/Pagination";
import { CharacterModal } from "@/components/CharacterModal";
import { EditUserModal } from "@/components/EditUserModal";


function CharactersPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageParam = searchParams.get("page");
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null
  );
  const [showCharacterModal, setShowCharacterModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    const storedUserInfo = loadUserInfo();
    if (!storedUserInfo) {
      router.push("/");
    } else {
      setUserInfo(storedUserInfo);
    }
  }, [router]);

  const { data, loading, error } = useQuery<CharactersResponse>(GET_CHARACTERS, {
    variables: { page: currentPage },
    skip: !userInfo,
  });

  const handleCharacterClick = (character: Character) => {
    setSelectedCharacter(character);
    setShowCharacterModal(true);
  };

  const handlePageChange = (newPage: number) => {
    router.push(`/characters?page=${newPage}`);
  };

  const handleEditClick = () => {
    setShowEditModal(true);
  };

  const handleEditSave = (updatedUserInfo: UserInfo) => {
    saveUserInfo(updatedUserInfo);
    setUserInfo(updatedUserInfo);
    setShowEditModal(false);
  };

  const handleCloseCharacterModal = () => {
    setShowCharacterModal(false);
    setSelectedCharacter(null);
  };

  if (!userInfo) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-space-dark flex-col gap-4">
        <div className="relative w-32 h-32 animate-loading-spin">
          <Image
            src="/pocket.png"
            alt="Loading"
            fill
            className="object-contain"
            priority
          />
        </div>
        <p className="text-white text-xl font-semibold animate-pulse">Loading...</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-space-dark">
        <Header userInfo={userInfo} onEditClick={handleEditClick} />
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <div className="relative w-32 h-32 animate-loading-spin">
            <Image
              src="/pocket.png"
              alt="Loading"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p className="text-white text-xl font-semibold animate-pulse">Loading characters...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col bg-space-dark">
        <Header userInfo={userInfo} onEditClick={handleEditClick} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-white text-xl text-center">
            <p className="mb-2">Error loading characters</p>
            <p className="text-sm text-gray-400">{error.message}</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const characters = data?.characters?.results || [];
  const totalPages = data?.characters?.info?.pages || 1;

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'rgba(26, 26, 46, 0.8)' }}>
      <Header userInfo={userInfo} onEditClick={handleEditClick} />
      <main className="flex-1 py-8">
        <CharacterGrid
          characters={characters}
          onCharacterClick={handleCharacterClick}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
      <Footer />


      <CharacterModal
        character={selectedCharacter}
        open={showCharacterModal}
        onClose={handleCloseCharacterModal}
      />


      {userInfo && (
        <EditUserModal
          open={showEditModal}
          initialData={userInfo}
          onSave={handleEditSave}
        />
      )}
    </div>
  );
}

export default function CharactersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-space-dark flex-col gap-4">
          <div className="relative w-32 h-32 animate-loading-spin">
            <Image
              src="/pocket.png"
              alt="Loading"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p className="text-white text-xl font-semibold animate-pulse">Loading...</p>
        </div>
      }
    >
      <CharactersPageContent />
    </Suspense>
  );
}

