/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { CompatibilityResult } from "../utils/astrology";
import { 
  Heart, 
  Calendar, 
  Info, 
  HelpCircle, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle, 
  RotateCcw, 
  CheckCircle2, 
  Bot, 
  MessageSquare,
  Hourglass,
  Pencil,
  Trash2,
  Plus,
  X
} from "lucide-react";
import Markdown from "react-markdown";

interface AstrologyResultProps {
  husbandName: string;
  wifeName: string;
  result: CompatibilityResult;
  onReset: () => void;
}

export default function AstrologyResult({ husbandName, wifeName, result, onReset }: AstrologyResultProps) {
  const [aiInterpretation, setAiInterpretation] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const { husband, wife, elementComp, canComp, chiComp, cungComp, totalScore, caoLyDauHinh, harmonyRemedies, weddingConsultation } = result;

  const getInitialState = (res: CompatibilityResult) => ({
    nguHanh: {
      title: "Ngũ Hành Bản Mệnh",
      score: res.elementComp.score,
      subtitle: res.elementComp.title,
      desc: res.elementComp.desc,
      visible: true,
    },
    thienCan: {
      title: "Thiên Can (Chí hướng)",
      score: res.canComp.score,
      subtitle: res.canComp.title,
      desc: res.canComp.desc,
      visible: true,
    },
    diaChi: {
      title: "Địa Chi (Tính cách)",
      score: res.chiComp.score,
      subtitle: res.chiComp.title,
      desc: res.chiComp.desc,
      visible: true,
    },
    cungPhi: {
      title: "Cung Phi Bát San",
      score: res.cungComp.score,
      subtitle: res.cungComp.title,
      desc: res.cungComp.desc,
      visible: true,
    },
    caoLy: {
      title: "Phương Pháp Cao Ly Đầu Hình",
      subtitle: `Chồng chữ ${res.husband.can} - Vợ tuổi ${res.wife.chi}`,
      desc: res.caoLyDauHinh,
      visible: true,
    },
    hoaGiai: {
      title: "Biện Pháp Hóa Giải Xung Khắc",
      remedies: [...res.harmonyRemedies],
      visible: true,
    },
    tuVan: {
      title: "Tư Vấn Năm Cưới & Ngày Giờ Cát Tường",
      bestYears: res.weddingConsultation.bestYears.map(y => ({ ...y })),
      daiCat: [...res.weddingConsultation.recommendedMonths.daiCat],
      tieuCat: [...res.weddingConsultation.recommendedMonths.tieuCat],
      visible: true,
    }
  });

  const [sectionsData, setSectionsData] = useState(() => getInitialState(result));

  // Reset/sync when result prop changes
  useEffect(() => {
    setSectionsData(getInitialState(result));
  }, [result]);

  // Edit / Delete section handlers
  const [editingKey, setEditingKey] = useState<string | null>(null);

  // Form edit states
  const [editTitle, setEditTitle] = useState("");
  const [editSubtitle, setEditSubtitle] = useState("");
  const [editScore, setEditScore] = useState(0);
  const [editDesc, setEditDesc] = useState("");
  const [editRemedies, setEditRemedies] = useState<string[]>([]);
  const [editBestYears, setEditBestYears] = useState<any[]>([]);
  const [editDaiCat, setEditDaiCat] = useState<string[]>([]);
  const [editTieuCat, setEditTieuCat] = useState<string[]>([]);

  const handleOpenEdit = (key: string) => {
    const s = sectionsData[key as keyof typeof sectionsData] as any;
    setEditingKey(key);
    setEditTitle(s.title);
    setEditSubtitle(s.subtitle || "");
    setEditScore(s.score || 0);
    setEditDesc(s.desc || "");
    setEditRemedies(s.remedies ? [...s.remedies] : []);
    setEditBestYears(s.bestYears ? s.bestYears.map((y: any) => ({ ...y })) : []);
    setEditDaiCat(s.daiCat ? [...s.daiCat] : []);
    setEditTieuCat(s.tieuCat ? [...s.tieuCat] : []);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingKey) return;

    setSectionsData((prev: any) => ({
      ...prev,
      [editingKey]: {
        ...prev[editingKey],
        title: editTitle,
        subtitle: editSubtitle,
        score: editScore,
        desc: editDesc,
        remedies: editingKey === 'hoaGiai' ? editRemedies : prev[editingKey].remedies,
        bestYears: editingKey === 'tuVan' ? editBestYears : prev[editingKey].bestYears,
        daiCat: editingKey === 'tuVan' ? editDaiCat : prev[editingKey].daiCat,
        tieuCat: editingKey === 'tuVan' ? editTieuCat : prev[editingKey].tieuCat,
      }
    }));

    setEditingKey(null);
  };

  const handleDelete = (key: string) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa mục "${(sectionsData as any)[key].title}"?`)) {
      setSectionsData((prev: any) => ({
        ...prev,
        [key]: {
          ...prev[key],
          visible: false
        }
      }));
    }
  };

  // Determine core vibe based on score
  let scoreVibe = {
    title: "Cần hóa giải xung khắc",
    color: "text-red-600 bg-red-50 border-red-200",
    ringColor: "stroke-red-500",
    desc: "Vợ chồng có khá nhiều điểm bất tương hợp về thiên can, địa chi hoặc cung mệnh. Cổ nhân dạy: 'Nhân định thắng thiên', việc ứng xử yêu thương nhường nhịn và bố trí phong thủy hóa giải sẽ giúp mái ấm bền vững, hanh thông."
  };
  if (totalScore >= 75) {
    scoreVibe = {
      title: "Đại cát đại lợi - Thiên duyên tiền định",
      color: "text-green-700 bg-green-50 border-green-200",
      ringColor: "stroke-green-600",
      desc: "Chỉ số hòa hợp tuyệt vời! Hai bạn sinh ra dường như dành cho nhau, các phương diện hầu hết đều bổ trợ, sinh tài hưng vượng. Gia đạo ấm êm hạnh phúc lâu bền."
    };
  } else if (totalScore >= 50) {
    scoreVibe = {
      title: "Cát tường phong thủy - Nhân duyên hòa hợp",
      color: "text-yellow-700 bg-yellow-50 border-yellow-200",
      ringColor: "stroke-yellow-500",
      desc: "Nhân duyên ở mức khá tốt. Vợ chồng tương hợp ở các điểm cốt lõi, mâu thuẫn nhỏ không đáng ngại. Chỉ cần duy trì thấu hiểu và áp dụng vài điểm phong thủy nhỏ để tài lộc thêm trọn vẹn."
    };
  }

  const loadingSteps = [
    "Khởi động tế đàn Tử Vi...",
    "Thiết lập lá số Can Chi nam nữ...",
    "Tính toán quẻ Cung Mệnh Bát San...",
    "Tra cứu Cổ thư Cao Ly Đầu Hình...",
    "Thỉnh ý Thầy Tử Vi AI (Gemini) biên dịch sớ văn..."
  ];

  const handleAskAI = async () => {
    setIsAiLoading(true);
    setAiError(null);
    setLoadingStep(0);

    // Dynamic loading text effect
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 2000);

    try {
      const response = await fetch("/api/luandich-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          husband: {
            name: husbandName,
            year: husband.year,
            canChi: husband.canChi,
            napAm: husband.napAm,
            cungPhi: husband.cungPhi
          },
          wife: {
            name: wifeName,
            year: wife.year,
            canChi: wife.canChi,
            napAm: wife.napAm,
            cungPhi: wife.cungPhi
          },
          elementComp,
          canComp,
          chiComp,
          cungComp,
          totalScore,
          caoLyDauHinh
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gặp sự cố khi gọi trí tuệ nhân tạo.");
      }

      setAiInterpretation(data.interpretation);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Không thể kết nối đến máy chủ AI.");
    } finally {
      clearInterval(interval);
      setIsAiLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Header Overview Card */}
      <div className="festive-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        {/* Subtle decorative background flower */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-red-500/5 blur-xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
          {/* Radial Progress Score Gauge */}
          <div className="relative flex items-center justify-center shrink-0">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="64"
                className="stroke-gray-100"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r="64"
                className={`${scoreVibe.ringColor} transition-all duration-1000 ease-out`}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 64}
                strokeDashoffset={2 * Math.PI * 64 * (1 - totalScore / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="font-mono text-4xl font-bold text-gray-900 block leading-none">
                {totalScore}
                <span className="text-xl font-sans">%</span>
              </span>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1 block">
                Hòa Hợp
              </span>
            </div>
          </div>

          {/* Quick Summary Text */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-bold mb-3 uppercase tracking-wider shadow-xs bg-white text-yellow-800 border-yellow-300">
              <Heart className="w-4 h-4 fill-current text-red-500 animate-pulse" />
              <span>{scoreVibe.title}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
              Lá Số Hợp Tuổi: {husbandName} &amp; {wifeName}
            </h2>
            
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl">
              {scoreVibe.desc}
            </p>

            {/* Husband & Wife short tags */}
            <div className="mt-4 flex flex-wrap justify-center lg:justify-start gap-3">
              <span className="px-3 py-1 bg-red-50 text-red-800 text-xs font-bold rounded-lg border border-red-100 font-mono">
                Nam mệnh: {husband.canChi} ({husband.napAm.split(" (")[0]})
              </span>
              <span className="px-3 py-1 bg-pink-50 text-pink-800 text-xs font-bold rounded-lg border border-pink-100 font-mono">
                Nữ mệnh: {wife.canChi} ({wife.napAm.split(" (")[0]})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Detailed Compatibility Breakdown Grid */}
      {(sectionsData.nguHanh.visible || sectionsData.thienCan.visible || sectionsData.diaChi.visible || sectionsData.cungPhi.visible) && (
        <div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-4 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <Info className="w-6 h-6 text-red-700" />
              <span>Chi Tiết Luận Bản Mệnh</span>
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card: Ngũ Hành Bản Mệnh */}
            {sectionsData.nguHanh.visible && (
              <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-sky-500" />
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h4 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2 pl-2">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    {sectionsData.nguHanh.title}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-sky-50 text-sky-700 text-xs font-bold rounded-full font-mono">
                      {sectionsData.nguHanh.score}/10 Điểm
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleOpenEdit('nguHanh')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
                        title="Sửa"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('nguHanh')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-red-100 hover:text-red-900 transition-colors cursor-pointer"
                        title="Xóa"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="pl-2 space-y-2">
                  <div className="text-xs font-mono text-gray-500 flex gap-2">
                    <span>Chồng: <strong className="text-gray-800">{husband.napAm}</strong></span>
                    <span>•</span>
                    <span>Vợ: <strong className="text-gray-800">{wife.napAm}</strong></span>
                  </div>
                  {sectionsData.nguHanh.subtitle && (
                    <p className="text-sm font-semibold text-gray-800">{sectionsData.nguHanh.subtitle}</p>
                  )}
                  <p className="text-xs text-gray-600 leading-relaxed">{sectionsData.nguHanh.desc}</p>
                </div>
              </div>
            )}

            {/* Card: Thiên Can */}
            {sectionsData.thienCan.visible && (
              <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-purple-500" />
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h4 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2 pl-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    {sectionsData.thienCan.title}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-full font-mono">
                      {sectionsData.thienCan.score}/10 Điểm
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleOpenEdit('thienCan')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
                        title="Sửa"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('thienCan')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-red-100 hover:text-red-900 transition-colors cursor-pointer"
                        title="Xóa"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="pl-2 space-y-2">
                  <div className="text-xs font-mono text-gray-500 flex gap-2">
                    <span>Chồng: Thiên can <strong className="text-gray-800">{husband.can}</strong></span>
                    <span>•</span>
                    <span>Vợ: Thiên can <strong className="text-gray-800">{wife.can}</strong></span>
                  </div>
                  {sectionsData.thienCan.subtitle && (
                    <p className="text-sm font-semibold text-gray-800">{sectionsData.thienCan.subtitle}</p>
                  )}
                  <p className="text-xs text-gray-600 leading-relaxed">{sectionsData.thienCan.desc}</p>
                </div>
              </div>
            )}

            {/* Card: Địa Chi */}
            {sectionsData.diaChi.visible && (
              <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-amber-500" />
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h4 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2 pl-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    {sectionsData.diaChi.title}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-full font-mono">
                      {sectionsData.diaChi.score}/10 Điểm
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleOpenEdit('diaChi')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
                        title="Sửa"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('diaChi')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-red-100 hover:text-red-900 transition-colors cursor-pointer"
                        title="Xóa"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="pl-2 space-y-2">
                  <div className="text-xs font-mono text-gray-500 flex gap-2">
                    <span>Chồng: Tuổi <strong className="text-gray-800">{husband.chi} ({husband.chiAnimal})</strong></span>
                    <span>•</span>
                    <span>Vợ: Tuổi <strong className="text-gray-800">{wife.chi} ({wife.chiAnimal})</strong></span>
                  </div>
                  {sectionsData.diaChi.subtitle && (
                    <p className="text-sm font-semibold text-gray-800">{sectionsData.diaChi.subtitle}</p>
                  )}
                  <p className="text-xs text-gray-600 leading-relaxed">{sectionsData.diaChi.desc}</p>
                </div>
              </div>
            )}

            {/* Card: Cung Phi Bát San */}
            {sectionsData.cungPhi.visible && (
              <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-rose-500" />
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h4 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2 pl-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    {sectionsData.cungPhi.title}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-full font-mono">
                      {sectionsData.cungPhi.score}/10 Điểm
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleOpenEdit('cungPhi')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
                        title="Sửa"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('cungPhi')}
                        className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-red-100 hover:text-red-900 transition-colors cursor-pointer"
                        title="Xóa"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="pl-2 space-y-2">
                  <div className="text-xs font-mono text-gray-500 flex gap-2">
                    <span>Chồng: Cung <strong className="text-gray-800">{husband.cungPhi.name}</strong></span>
                    <span>•</span>
                    <span>Vợ: Cung <strong className="text-gray-800">{wife.cungPhi.name}</strong></span>
                  </div>
                  {sectionsData.cungPhi.subtitle && (
                    <p className="text-sm font-semibold text-gray-800">{sectionsData.cungPhi.subtitle}</p>
                  )}
                  <p className="text-xs text-gray-600 leading-relaxed">{sectionsData.cungPhi.desc}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Cao Ly Đầu Hình & Remedies */}
      {(sectionsData.caoLy.visible || sectionsData.hoaGiai.visible) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Cao Ly Đầu Hình */}
          {sectionsData.caoLy.visible && (
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 shadow-xs relative">
              <div className="absolute top-4 right-4 text-amber-500 opacity-25">
                <HelpCircle className="w-12 h-12" />
              </div>
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-serif text-lg font-bold text-amber-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-700" />
                  {sectionsData.caoLy.title}
                </h4>
                <div className="flex items-center gap-1 shrink-0 relative z-10">
                  <button
                    onClick={() => handleOpenEdit('caoLy')}
                    className="p-1 rounded-md bg-amber-100/80 text-amber-800 hover:bg-amber-200 transition-colors cursor-pointer"
                    title="Sửa"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleDelete('caoLy')}
                    className="p-1 rounded-md bg-amber-100/80 text-amber-800 hover:bg-red-100 hover:text-red-900 transition-colors cursor-pointer"
                    title="Xóa"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
              {sectionsData.caoLy.subtitle && (
                <p className="text-xs font-semibold text-amber-800 font-mono mb-2 uppercase tracking-wider">
                  {sectionsData.caoLy.subtitle}
                </p>
              )}
              <p className="text-sm text-gray-700 leading-relaxed bg-white/60 rounded-xl p-4 border border-amber-100">
                {sectionsData.caoLy.desc}
              </p>
              <p className="text-[11px] text-amber-700 italic mt-3 leading-relaxed">
                *Cao Ly Đầu Hình là bí pháp tử vi cung đình cổ đại dùng để xem duyên nợ gối chăn bền vững theo Thập can phu và Thập nhị chi thê.
              </p>
            </div>
          )}

          {/* Remedies */}
          {sectionsData.hoaGiai.visible && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 shadow-xs relative">
              <div className="absolute top-4 right-4 text-green-500 opacity-25">
                <ShieldCheck className="w-12 h-12" />
              </div>
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-serif text-lg font-bold text-green-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-green-700" />
                  {sectionsData.hoaGiai.title}
                </h4>
                <div className="flex items-center gap-1 shrink-0 relative z-10">
                  <button
                    onClick={() => handleOpenEdit('hoaGiai')}
                    className="p-1 rounded-md bg-green-100 text-green-800 hover:bg-green-200 transition-colors cursor-pointer"
                    title="Sửa"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleDelete('hoaGiai')}
                    className="p-1 rounded-md bg-green-100 text-green-800 hover:bg-red-100 hover:text-red-900 transition-colors cursor-pointer"
                    title="Xóa"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {sectionsData.hoaGiai.remedies.map((remedy: string, idx: number) => (
                  <div key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-gray-700 bg-white/60 rounded-xl p-3 border border-green-100">
                    <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>{remedy}</span>
                  </div>
                ))}
                {sectionsData.hoaGiai.remedies.length === 0 && (
                  <p className="text-xs text-stone-500 italic">Không có biện pháp hóa giải nào được liệt kê.</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Wedding Year & Month Consultation */}
      {sectionsData.tuVan.visible && (
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs relative">
          <div className="absolute top-4 right-4 flex items-center gap-1.5 shrink-0 z-10">
            <button
              onClick={() => handleOpenEdit('tuVan')}
              className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
              title="Sửa"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleDelete('tuVan')}
              className="p-1 rounded-md bg-stone-100 text-stone-600 hover:bg-red-100 hover:text-red-900 transition-colors cursor-pointer"
              title="Xóa"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-red-700" />
            <span>{sectionsData.tuVan.title}</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar list next 5 years */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                Khảo sát hạn kết hôn cho cô dâu {wifeName} (Tính theo hạn Kim Lâu &amp; Tam Tai):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sectionsData.tuVan.bestYears.map((item: any) => (
                  <div 
                    key={item.year} 
                    className={`p-3.5 rounded-xl border flex flex-col justify-between gap-1 transition-colors ${
                      item.isKimLau 
                        ? "bg-red-50/50 border-red-200" 
                        : "bg-green-50/50 border-green-200"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-base font-bold text-gray-900">Năm {item.year}</span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                        item.isKimLau ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
                      }`}>
                        {item.isKimLau ? "Cần tránh" : "Đại cát"}
                      </span>
                    </div>
                    <span className="text-xs text-gray-600">
                      Tuổi âm cô dâu: <strong className="text-gray-900 font-mono">{item.lunarAge} tuổi</strong>
                    </span>
                    <p className="text-xs text-gray-500 italic leading-snug mt-1">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* recommended months */}
            <div className="bg-red-50/30 rounded-xl p-4 border border-red-100 flex flex-col justify-between">
              <div>
                <h5 className="text-xs font-bold text-red-900 uppercase tracking-widest mb-3 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-red-700" />
                  Tháng nghênh hôn đại cát
                </h5>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div>
                    <span className="font-semibold text-green-800 block mb-0.5">Tháng Đại Cát:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {sectionsData.tuVan.daiCat.map((m: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-green-100 text-green-900 font-medium rounded-md text-xs">
                          {m}
                        </span>
                      ))}
                      {sectionsData.tuVan.daiCat.length === 0 && (
                        <span className="text-stone-500 italic text-xs">Không có</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="font-semibold text-yellow-800 block mb-0.5">Tháng Tiểu Cát:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {sectionsData.tuVan.tieuCat.map((m: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-yellow-100 text-yellow-950 font-medium rounded-md text-xs">
                          {m}
                        </span>
                      ))}
                      {sectionsData.tuVan.tieuCat.length === 0 && (
                        <span className="text-stone-500 italic text-xs">Không có</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-red-700/80 leading-relaxed italic mt-4 pt-4 border-t border-red-200/40">
                *Hôn lễ cử hành vào tháng Đại Cát mang lại sinh vượng dồi dào, vợ chồng đồng thuận trăm năm hòa hợp.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Restore banner if any section is hidden */}
      {Object.values(sectionsData).some((s: any) => !s.visible) && (
        <div className="bg-amber-50 border border-dashed border-amber-300 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-900 font-medium">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-700" />
            <span>Có mục luận giải đang được ẩn khỏi lá số. Quý vị có thể phục hồi chúng bất cứ lúc nào.</span>
          </div>
          <button
            onClick={() => {
              setSectionsData((prev: any) => {
                const updated = { ...prev };
                Object.keys(updated).forEach(k => {
                  updated[k].visible = true;
                });
                return updated;
              });
            }}
            className="px-3.5 py-1.5 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-lg transition-colors cursor-pointer"
          >
            Hiển thị lại tất cả mục
          </button>
        </div>
      )}

      {/* 5. Edit Overlay Dialog */}
      {editingKey && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-amber-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-4 text-left relative my-8">
            <button
              type="button"
              onClick={() => setEditingKey(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h4 className="font-serif font-extrabold text-red-950 text-base border-b border-stone-200 pb-2">
              Chỉnh Sửa Mục Luận Giải: {editTitle}
            </h4>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-amber-950 mb-1">Tiêu đề mục</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-stone-300 bg-white focus:outline-amber-700 font-medium"
                  required
                />
              </div>

              {editingKey !== 'caoLy' && editingKey !== 'hoaGiai' && editingKey !== 'tuVan' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-amber-950 mb-1">Điểm số (trên 10)</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={editScore}
                      onChange={(e) => setEditScore(Math.min(10, Math.max(0, parseInt(e.target.value) || 0)))}
                      className="w-full text-xs p-2.5 rounded-lg border border-stone-300 bg-white focus:outline-amber-700 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-amber-950 mb-1">Phụ đề luận văn</label>
                    <input
                      type="text"
                      value={editSubtitle}
                      onChange={(e) => setEditSubtitle(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-stone-300 bg-white focus:outline-amber-700 font-medium"
                    />
                  </div>
                </div>
              )}

              {editingKey === 'caoLy' && (
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">Chi tiết tương quan</label>
                  <input
                    type="text"
                    value={editSubtitle}
                    onChange={(e) => setEditSubtitle(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-stone-300 bg-white focus:outline-amber-700 font-medium"
                  />
                </div>
              )}

              {editingKey !== 'hoaGiai' && editingKey !== 'tuVan' && (
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">Nội dung luận giải chi tiết</label>
                  <textarea
                    rows={4}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-stone-300 bg-white focus:outline-amber-700 leading-relaxed font-medium"
                    required
                  />
                </div>
              )}

              {/* Remedies specific editor */}
              {editingKey === 'hoaGiai' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-amber-950 mb-1">Danh sách các biện pháp hóa giải</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {editRemedies.map((rem, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          value={rem}
                          onChange={(e) => {
                            const updated = [...editRemedies];
                            updated[idx] = e.target.value;
                            setEditRemedies(updated);
                          }}
                          className="flex-1 text-xs p-2 rounded-lg border border-stone-300 bg-white"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setEditRemedies(editRemedies.filter((_, i) => i !== idx))}
                          className="p-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    {editRemedies.length === 0 && (
                      <p className="text-xs text-stone-500 italic py-2">Danh sách trống. Bấm nút bên dưới để thêm mới.</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditRemedies([...editRemedies, ""])}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Thêm biện pháp
                  </button>
                </div>
              )}

              {/* Wedding Consultation specific editor */}
              {editingKey === 'tuVan' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-amber-950">Khảo sát năm cưới kết hôn</label>
                    <div className="space-y-3 max-h-48 overflow-y-auto pr-1 border border-stone-200 p-2.5 rounded-xl bg-stone-50">
                      {editBestYears.map((item, idx) => (
                        <div key={idx} className="p-2 border border-stone-200 rounded-lg bg-white space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-stone-800">Năm {item.year}</span>
                            <label className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700">
                              <input
                                type="checkbox"
                                checked={item.isKimLau}
                                onChange={(e) => {
                                  const updated = [...editBestYears];
                                  updated[idx].isKimLau = e.target.checked;
                                  setEditBestYears(updated);
                                }}
                                className="rounded text-red-700 border-stone-300"
                              />
                              Xung khắc cần tránh
                            </label>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-[10px] font-bold text-stone-500 block mb-0.5">Tuổi âm cô dâu:</span>
                              <input
                                type="number"
                                value={item.lunarAge}
                                onChange={(e) => {
                                  const updated = [...editBestYears];
                                  updated[idx].lunarAge = parseInt(e.target.value) || 0;
                                  setEditBestYears(updated);
                                }}
                                className="w-full text-xs p-1.5 border border-stone-300 rounded"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-stone-500 block mb-0.5">Lời bình/Ghi chú:</span>
                              <input
                                type="text"
                                value={item.note}
                                onChange={(e) => {
                                  const updated = [...editBestYears];
                                  updated[idx].note = e.target.value;
                                  setEditBestYears(updated);
                                }}
                                className="w-full text-xs p-1.5 border border-stone-300 rounded"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-amber-950 mb-0.5">Tháng Đại Cát (phân tách bởi dấu phẩy)</label>
                      <input
                        type="text"
                        value={editDaiCat.join(", ")}
                        onChange={(e) => setEditDaiCat(e.target.value.split(",").map(m => m.trim()).filter(Boolean))}
                        className="w-full text-xs p-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-amber-950 mb-0.5">Tháng Tiểu Cát (phân tách bởi dấu phẩy)</label>
                      <input
                        type="text"
                        value={editTieuCat.join(", ")}
                        onChange={(e) => setEditTieuCat(e.target.value.split(",").map(m => m.trim()).filter(Boolean))}
                        className="w-full text-xs p-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-800 hover:bg-amber-900 text-white font-extrabold rounded-xl text-xs transition-colors cursor-pointer text-center"
              >
                Cập Nhật Mục Luận Giải
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 5. AI Consultation panel (Thầy Tử Vi AI) */}
      <div className="bg-gradient-to-r from-red-950 via-stone-900 to-red-950 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-yellow-600/30">
        {/* Decorative background stars */}
        <div className="absolute inset-0 bg-[radial-gradient(#bf9000_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-white/10 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                <Bot className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif text-xl font-bold text-yellow-300 flex items-center gap-1.5">
                  Luận Giải Toàn Thư Bởi Thầy Tử Vi AI
                </h4>
                <p className="text-xs text-gray-300">Kết nối Trí tuệ Nhân tạo Gemini phân tích sâu sắc bản mệnh, hướng nhà, con cái</p>
              </div>
            </div>

            {!aiInterpretation && !isAiLoading && (
              <button
                onClick={handleAskAI}
                className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer text-sm"
              >
                <MessageSquare className="w-4 h-4 fill-black" />
                <span>BẮT ĐẦU LUẬN GIẢI CHI TIẾT AI</span>
              </button>
            )}
          </div>

          {/* Loading panel */}
          {isAiLoading && (
            <div className="py-10 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <Hourglass className="w-10 h-10 text-yellow-400 animate-spin" />
                <span className="absolute inset-0 rounded-full border-2 border-yellow-400/30 animate-ping" />
              </div>
              <div className="space-y-1.5 max-w-sm">
                <p className="font-serif text-lg text-yellow-300 font-bold">
                  {loadingSteps[loadingStep]}
                </p>
                <p className="text-xs text-gray-400">
                  Hệ thống AI đang tra cứu sách cổ tử vi và phân tích tương quan bản mệnh của cặp đôi... Vui lòng đợi trong giây lát.
                </p>
              </div>
            </div>
          )}

          {/* Error state */}
          {aiError && (
            <div className="bg-red-950/40 border border-red-500/30 rounded-xl p-4 flex gap-3 items-center text-red-200 text-sm mb-4">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
              <div className="flex-1">
                <p className="font-semibold">Lỗi khởi tạo AI:</p>
                <p className="text-xs text-red-300">{aiError}</p>
              </div>
              <button 
                onClick={handleAskAI}
                className="px-3 py-1.5 bg-red-800 hover:bg-red-700 text-white font-bold rounded-lg text-xs"
              >
                Thử lại
              </button>
            </div>
          )}

          {/* Completed AI Interpretation text */}
          {aiInterpretation && (
            <div className="bg-stone-900/90 border border-yellow-500/15 rounded-xl p-6 sm:p-8 text-gray-100 max-h-[600px] overflow-y-auto custom-scrollbar shadow-inner animate-fade-in">
              <div className="prose prose-invert max-w-none text-gray-100 leading-relaxed space-y-4 text-sm sm:text-base prose-headings:font-serif prose-headings:text-yellow-300 prose-headings:font-bold prose-p:text-gray-200">
                <Markdown>{aiInterpretation}</Markdown>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <button
                  onClick={handleAskAI}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-yellow-300 border border-yellow-500/30 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Luận lại lá số AI
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 6. Footer navigation buttons */}
      <div className="pt-4 flex justify-center">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span>LUẬN GIẢI CHO TUỔI KHÁC</span>
        </button>
      </div>
    </div>
  );
}
