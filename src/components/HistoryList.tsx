/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HistoryItem } from "../types";
import { Clock, Trash2, Heart, Calendar } from "lucide-react";

interface HistoryListProps {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export default function HistoryList({ items, onSelect, onDelete, onClearAll }: HistoryListProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs animate-fade-in">
      <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-4">
        <h3 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-red-700" />
          <span>Lịch Sử Luận Đôi</span>
        </h3>
        <button
          onClick={onClearAll}
          className="text-xs font-semibold text-red-600 hover:text-red-700 transition-colors"
        >
          Xóa tất cả
        </button>
      </div>

      <div className="space-y-3 max-h-[250px] overflow-y-auto custom-scrollbar pr-1">
        {items.map((item) => {
          const { husbandName, husbandYear, wifeName, wifeYear, result } = item;
          return (
            <div
              key={item.id}
              className="group p-3 border border-gray-100 hover:border-red-200 hover:bg-red-50/20 rounded-xl flex justify-between items-center gap-4 transition-all"
            >
              <button
                onClick={() => onSelect(item)}
                className="flex-1 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 cursor-pointer"
              >
                <div>
                  <p className="font-serif text-sm font-bold text-gray-800 flex items-center gap-1.5">
                    <span>{husbandName}</span>
                    <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                    <span>{wifeName}</span>
                  </p>
                  <p className="text-[11px] text-gray-500 flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" />
                    <span>
                      Chồng {husbandYear} ({result.husband.canChi}) • Vợ {wifeYear} ({result.wife.canChi})
                    </span>
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold font-mono ${
                    result.totalScore >= 75 
                      ? "bg-green-100 text-green-800" 
                      : result.totalScore >= 50
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}>
                    {result.totalScore}% Hợp
                  </span>
                </div>
              </button>

              <button
                onClick={() => onDelete(item.id)}
                className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-gray-100 transition-all shrink-0 cursor-pointer"
                title="Xóa bản ghi"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
