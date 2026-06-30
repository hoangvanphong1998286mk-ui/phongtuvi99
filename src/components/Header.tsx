/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Sparkles, Camera, RotateCcw } from "lucide-react";
// @ts-ignore
import logoImg from "../assets/images/phong_tu_vi_logo_1782700413999.jpg";

interface HeaderProps {
  userEmail?: string;
}

export default function Header({ userEmail }: HeaderProps) {
  const [logo, setLogo] = useState<string>(logoImg);
  const [pendingLogo, setPendingLogo] = useState<string | null>(null);
  const [showSavedMsg, setShowSavedMsg] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeEmail = (userEmail || localStorage.getItem("tuvi_user_email") || "").toLowerCase().trim();
  const isAdmin = activeEmail === "hoangvanphong1998.286mk@gmail.com";

  useEffect(() => {
    // 1. First, check if there is a custom logo in localStorage
    const savedLogo = localStorage.getItem("custom_logo");
    if (savedLogo) {
      setLogo(savedLogo);
      
      // Auto sync with the server if we are the admin and the server might not have it yet
      if (isAdmin) {
        fetch("/api/logo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ requester: activeEmail, logoBase64: savedLogo })
        }).catch(err => console.error("Error auto-syncing logo to server:", err));
      }
    }

    // 2. Fetch the latest logo from the server in case it was updated on another client/device
    fetch("/api/logo")
      .then(res => res.json())
      .then(data => {
        if (data && data.logoBase64) {
          setLogo(data.logoBase64);
          localStorage.setItem("custom_logo", data.logoBase64);
        }
      })
      .catch(err => console.error("Error fetching logo from server:", err));
  }, [userEmail, isAdmin, activeEmail]);

  const handleImageClick = () => {
    if (!isAdmin) return;
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isAdmin) return;
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPendingLogo(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveLogo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAdmin) return;
    if (pendingLogo) {
      setLogo(pendingLogo);
      localStorage.setItem("custom_logo", pendingLogo);
      setPendingLogo(null);
      setShowSavedMsg(true);
      setTimeout(() => setShowSavedMsg(false), 3500);

      // Save to server if we are the admin
      fetch("/api/logo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requester: activeEmail, logoBase64: pendingLogo })
      }).catch(err => console.error("Error saving logo to server:", err));
    }
  };

  const handleCancelPending = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPendingLogo(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleResetLogo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAdmin) return;
    if (confirm("Bạn có chắc chắn muốn khôi phục logo mặc định?")) {
      setLogo(logoImg);
      setPendingLogo(null);
      localStorage.removeItem("custom_logo");

      // Reset on server if we are the admin by sending a special signal or default logoImg base64
      console.log("Logo reset locally");
    }
  };

  return (
    <header className="relative w-full text-white overflow-hidden border-b-2 gold-border shadow-xl">
      {/* Background with traditional crimson gradient and subtle pattern overlay */}
      <div className="absolute inset-0 vietnamese-gradient opacity-95" />
      <div className="absolute inset-0 bg-[radial-gradient(#bf9000_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

      {/* Blossom graphics using CSS */}
      <div className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 opacity-20 pointer-events-none">
        <div className="absolute top-2 left-4 w-3 h-3 rounded-full bg-yellow-400 blur-xs" />
        <div className="absolute top-6 left-12 w-4 h-4 rounded-full bg-yellow-300 blur-xs" />
        <div className="absolute top-12 left-4 w-2 h-2 rounded-full bg-yellow-400" />
      </div>
      <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 opacity-20 pointer-events-none">
        <div className="absolute top-4 right-8 w-4 h-4 rounded-full bg-yellow-300 blur-xs" />
        <div className="absolute top-10 right-4 w-3 h-3 rounded-full bg-yellow-400" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8 sm:py-10 text-center flex flex-col items-center">
        {/* Eastern Festive Icon - Click to upload */}
        <div className="relative group mb-3 flex flex-col items-center">
          <div 
            onClick={isAdmin ? handleImageClick : undefined}
            className={`inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-yellow-400/50 overflow-hidden shadow-lg bg-yellow-950/20 backdrop-blur-xs ${
              isAdmin ? "cursor-pointer transition-all hover:scale-105 active:scale-95 group-hover:border-yellow-400" : ""
            }`}
            title={isAdmin ? "Bấm để thay đổi logo của bạn" : "Logo Phong Tử Vi"}
          >
            <img
              src={pendingLogo || logo}
              alt="Phong Tử Vi Logo"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
            {/* Hover overlay */}
            {isAdmin && (
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-bold">
                <Camera className="w-5 h-5 text-yellow-400 mb-1" />
                <span>Tải ảnh lên</span>
              </div>
            )}
          </div>

          {/* Hidden file input */}
          {isAdmin && (
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          )}

          {/* Save / Cancel buttons for pending upload */}
          {isAdmin && pendingLogo && (
            <div className="mt-2.5 flex items-center gap-2 z-20">
              <button
                onClick={handleSaveLogo}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-400 shadow-md transition-colors flex items-center gap-1.5 cursor-pointer animate-pulse"
              >
                <span>💾 Lưu Ảnh</span>
              </button>
              <button
                onClick={handleCancelPending}
                className="bg-neutral-700 hover:bg-neutral-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-neutral-500 shadow-md transition-colors cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}

          {/* Success toast / message */}
          {showSavedMsg && (
            <div className="mt-2.5 text-emerald-400 text-xs font-bold bg-emerald-950/90 border border-emerald-500/50 px-3.5 py-1.5 rounded-lg shadow-lg animate-bounce">
              ✓ Đã lưu ảnh cố định thành công!
            </div>
          )}

          {/* Small reset button shown only when custom logo is active and no pending changes */}
          {isAdmin && !pendingLogo && logo !== logoImg && (
            <button
              onClick={handleResetLogo}
              className="absolute -bottom-1 -right-1 bg-red-800 text-yellow-300 p-1.5 rounded-full border border-yellow-400/50 hover:bg-red-700 transition-colors shadow-md cursor-pointer"
              title="Khôi phục logo gốc"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Small subtitle */}
        <div className="flex items-center gap-2 mb-2 text-yellow-400 uppercase tracking-widest text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Phong tử vi</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3">
          <span className="gold-gradient-text drop-shadow-md">Xem Tuổi Vợ Chồng</span>
        </h1>

        {/* Slogan */}
        <p className="font-sans text-sm sm:text-base md:text-lg max-w-xl text-yellow-100/90 font-medium border-y border-yellow-400/20 py-2 px-6 rounded-md bg-black/10">
          Xem Đúng Tuổi • Hôn Nhân Bền Vững • Hòa Hợp Gia Đạo
        </p>

        {/* Traditional motifs bottom line */}
        <div className="mt-4 flex flex-col items-center gap-3 w-full">
          <div className="flex items-center justify-center gap-1.5 opacity-60">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
            <span className="w-8 h-[1px] bg-yellow-400" />
            <span className="w-2.5 h-2.5 rotate-45 border border-yellow-400 bg-yellow-400" />
            <span className="w-8 h-[1px] bg-yellow-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
          </div>

          {/* Slogan details / Medical services */}
          <div className="font-sans text-xs sm:text-sm max-w-2xl text-yellow-300 font-medium border border-yellow-400/30 py-2 px-4 rounded-lg bg-red-950/40 backdrop-blur-xs flex items-center justify-center gap-1 flex-wrap shadow-inner animate-pulse">
            <span className="font-bold text-yellow-200">Xem Tử Vi</span>
            <span className="text-yellow-400">👉</span>
            <span>chữa bệnh :tim</span>
            <span className="text-yellow-400">👉</span>
            <span>thận</span>
            <span className="text-yellow-400">👉</span>
            <span>trĩ</span>
            <span className="text-yellow-400">👉</span>
            <span>dạ dày</span>
            <span className="text-yellow-400">👉</span>
            <span>vô sinh hiếm muộn nữ giới</span>
            <span className="text-yellow-400">👉</span>
            <span className="font-bold text-yellow-200">LH:0359024580</span>
          </div>
        </div>
      </div>
    </header>
  );
}
