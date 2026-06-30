/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Users, Calendar, ArrowRight, Sparkles } from "lucide-react";
import { getYearAstrology } from "../utils/astrology";

interface AstrologyFormProps {
  onSubmit: (data: {
    husbandName: string;
    husbandYear: number;
    wifeName: string;
    wifeYear: number;
  }) => void;
  isLoading: boolean;
}

export default function AstrologyForm({ onSubmit, isLoading }: AstrologyFormProps) {
  const [husbandYear, setHusbandYear] = useState(1996);
  const [wifeYear, setWifeYear] = useState(1998);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      husbandName: "Chồng",
      husbandYear,
      wifeName: "Vợ",
      wifeYear,
    });
  };

  // Generate years from 1950 to 2020
  const years = Array.from({ length: 71 }, (_, i) => 2020 - i);

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Husband Info Card */}
        <div className="festive-card rounded-2xl p-6 border border-red-100 shadow-md relative overflow-hidden">
          {/* Accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-700" />
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-700">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900">Thông tin người Chồng</h3>
              <p className="text-xs text-gray-500">Chọn niên sinh âm dương để luận giải</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="husbandYear" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Năm Sinh Dương Lịch
              </label>
              <div className="relative">
                <select
                  id="husbandYear"
                  value={husbandYear}
                  onChange={(e) => setHusbandYear(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-all text-gray-800 font-medium appearance-none bg-white"
                >
                  {years.map((y) => {
                    const ast = getYearAstrology(y);
                    return (
                      <option key={y} value={y}>
                        {y} (Tuổi {ast.canChi} - {ast.chiAnimal})
                      </option>
                    );
                  })}
                </select>
                <Calendar className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Wife Info Card */}
        <div className="festive-card rounded-2xl p-6 border border-pink-100 shadow-md relative overflow-hidden">
          {/* Accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-pink-600" />

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-600">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900">Thông tin người Vợ</h3>
              <p className="text-xs text-gray-500">Chọn niên sinh âm dương để luận giải</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="wifeYear" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Năm Sinh Dương Lịch
              </label>
              <div className="relative">
                <select
                  id="wifeYear"
                  value={wifeYear}
                  onChange={(e) => setWifeYear(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all text-gray-800 font-medium appearance-none bg-white"
                >
                  {years.map((y) => {
                    const ast = getYearAstrology(y);
                    return (
                      <option key={y} value={y}>
                        {y} (Tuổi {ast.canChi} - {ast.chiAnimal})
                      </option>
                    );
                  })}
                </select>
                <Calendar className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elegant Submit Button */}
      <div className="flex justify-center">
        <button
          type="submit"
          disabled={isLoading}
          className="relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-bold text-white shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-700 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none w-full max-w-md cursor-pointer overflow-hidden group"
        >
          {/* Inner festive background red-gold gradient */}
          <span className="absolute inset-0 bg-gradient-to-r from-red-800 via-red-700 to-red-800 group-hover:from-red-700 group-hover:to-red-700 transition-all" />
          
          {/* Pulsing glow outline */}
          <span className="absolute inset-0 border border-yellow-400/50 rounded-xl animate-pulse" />

          <span className="relative flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-300 animate-spin-slow" />
            <span>XEM TUỔI VỢ CHỒNG QUA SÁCH CỔ</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </form>
  );
}
