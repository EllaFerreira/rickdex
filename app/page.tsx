"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { UserInfoModal } from "@/components/UserInfoModal";
import { loadUserInfo, saveUserInfo } from "@/lib/storage";
import { UserInfo } from "@/types";

export default function Home() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const userInfo = loadUserInfo();
    if (userInfo) {
      router.push("/characters?page=1");
    } else {
      setIsChecking(false);
      setShowModal(true);
    }
  }, [router]);

  const handleSave = (userInfo: UserInfo) => {
    saveUserInfo(userInfo);
    setShowModal(false);
    router.push("/characters?page=1");
  };

  if (isChecking) {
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

  return (
    <div className="flex min-h-screen items-center justify-center bg-space-dark">
      <UserInfoModal open={showModal} onSave={handleSave} />
    </div>
  );
}
