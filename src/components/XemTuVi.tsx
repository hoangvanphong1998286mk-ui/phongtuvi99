/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BookOpen, Sparkles, BookText, Search } from "lucide-react";

const formatHighlightNumbers = (text: string) => {
  const parts = text.split(/(\d+)/);
  return parts.map((part, i) => {
    if (/^\d+$/.test(part)) {
      return (
        <span key={i} className="text-red-700 dark:text-red-600 font-black text-xl sm:text-2xl mx-1 inline-block drop-shadow-sm">
          {part}
        </span>
      );
    }
    return part;
  });
};

const slugify = (text: string) => {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "");
};

const cleanForSearch = (text: string) => {
  if (!text) return "";
  let res = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
  
  // Standardize common variants
  res = res.replace(/y/g, "i"); // tý -> ti, tỵ -> ti, kỷ -> ki, quý -> qui
  res = res.replace(/meo/g, "mao"); // mẹo -> mao
  
  // Remove all non-alphanumeric characters
  return res.replace(/[^a-z0-9]/g, "");
};

interface SearchItem {
  id: string;
  tab: string;
  category: string;
  content: string;
  keywords: string[];
}

const SEARCH_INDEX: SearchItem[] = [
  // --- ĐỊA CHI PHẠM ---
  {
    id: "tu_tuyet",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Tuyệt",
    content: "Tứ Tuyệt",
    keywords: ["tu tuyet", "pham tu tuyet", "tu_tuyet"]
  },
  {
    id: "tu_tuyet_ti_ty",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Tuyệt",
    content: "Tí-Tỵ (Tứ Tuyệt)",
    keywords: ["ti tye", "ti ty", "tity", "ty", "ti", "ty-ti"]
  },
  {
    id: "tu_tuyet_hoi_ngo",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Tuyệt",
    content: "Hợi-Ngọ (Tứ Tuyệt)",
    keywords: ["hoi ngo", "hoingo", "hoi", "ngo"]
  },
  {
    id: "tu_tuyet_dau_dan",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Tuyệt",
    content: "Dậu-Dần (Tứ Tuyệt)",
    keywords: ["dau dan", "daudan", "dau", "dan"]
  },
  {
    id: "tu_tuyet_than_mao",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Tuyệt",
    content: "Thân-Mão (Tứ Tuyệt)",
    keywords: ["than mao", "thanmao", "than", "mao"]
  },

  {
    id: "luc_hai",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục Hại",
    content: "Lục Hại",
    keywords: ["luc hai", "pham luc hai", "luc_hai"]
  },
  {
    id: "luc_hai_dan_ty",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục Hại",
    content: "Dần-Tỵ (Lục Hại)",
    keywords: ["dan ty", "danty", "dan", "ty"]
  },
  {
    id: "luc_hai_mao_thin",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục Hại",
    content: "Mão-Thìn (Lục Hại)",
    keywords: ["mao thin", "maothin", "mao", "thin"]
  },
  {
    id: "luc_hai_hoi_than",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục Hại",
    content: "Hợi-Thân (Lục Hại)",
    keywords: ["hoi than", "hoithan", "hoi", "than"]
  },
  {
    id: "luc_hai_tuat_dau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục Hại",
    content: "Tuất-Dậu (Lục Hại)",
    keywords: ["tuat dau", "tuatdau", "tuat", "dau"]
  },
  {
    id: "luc_hai_ti_mui",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục Hại",
    content: "Tí-Mùi (Lục Hại)",
    keywords: ["ti mui", "timui", "ti", "mui"]
  },
  {
    id: "luc_hai_suu_ngo",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục Hại",
    content: "Sửu-Ngọ (Lục Hại)",
    keywords: ["suu ngo", "suungo", "suu", "ngo"]
  },

  {
    id: "tu_hanh_xung",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Hành Xung",
    content: "Tứ Hành Xung",
    keywords: ["tu hanh xung", "tuhanhxung", "xung"]
  },
  {
    id: "tu_hanh_xung_dan_than",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Hành Xung",
    content: "Dần-Thân (Tứ Hành Xung)",
    keywords: ["dan than", "danthan", "dan", "than"]
  },
  {
    id: "tu_hanh_xung_ty_hoi",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Hành Xung",
    content: "Tỵ-Hợi (Tứ Hành Xung)",
    keywords: ["ty hoi", "tyhoi", "ty", "hoi"]
  },
  {
    id: "tu_hanh_xung_thin_tuat",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Hành Xung",
    content: "Thìn-Tuất (Tứ Hành Xung)",
    keywords: ["thin tuat", "thintuat", "thin", "tuat"]
  },
  {
    id: "tu_hanh_xung_suu_mui",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Hành Xung",
    content: "Sửu-Mùi (Tứ Hành Xung)",
    keywords: ["suu mui", "suumui", "suu", "mui"]
  },
  {
    id: "tu_hanh_xung_ti_ngo",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Hành Xung",
    content: "Tí-Ngọ (Tứ Hành Xung)",
    keywords: ["ti ngo", "tingo", "ti", "ngo"]
  },
  {
    id: "tu_hanh_xung_mao_dau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tứ Hành Xung",
    content: "Mão-Dậu (Tứ Hành Xung)",
    keywords: ["mao dau", "maodau", "mao", "dau"]
  },

  {
    id: "tuoi_ki_nhau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tuổi kị nhau",
    content: "Tuổi kị nhau",
    keywords: ["tuoi ki nhau", "tuoikinhau", "ki nhau", "ky nhau"]
  },
  {
    id: "tuoi_ki_nhau_ti_mao",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tuổi kị nhau",
    content: "Tí-Mão (Tuổi kị nhau)",
    keywords: ["ti mao", "timao", "ti", "mao"]
  },
  {
    id: "tuoi_ki_nhau_suu_tuat",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tuổi kị nhau",
    content: "Sửu-Tuất (Tuổi kị nhau)",
    keywords: ["suu tuat", "suutuat", "suu", "tuat"]
  },
  {
    id: "tuoi_ki_nhau_thin_mui",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tuổi kị nhau",
    content: "Thìn-Mùi (Tuổi kị nhau)",
    keywords: ["thin mui", "thinmui", "thin", "mui"]
  },
  {
    id: "tuoi_ki_nhau_dan_ty",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tuổi kị nhau",
    content: "Dần-Tỵ (Tuổi kị nhau)",
    keywords: ["dan ty", "danty", "dan", "ty"]
  },
  {
    id: "tuoi_ki_nhau_than_hoi",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tuổi kị nhau",
    content: "Thân-Hợi (Tuổi kị nhau)",
    keywords: ["than hoi", "thanhoi", "than", "hoi"]
  },
  {
    id: "tuoi_ki_nhau_dau_ngo",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tuổi kị nhau",
    content: "Dậu-Ngọ (Tuổi kị nhau)",
    keywords: ["dau ngo", "daungo", "dau", "ngo"]
  },

  {
    id: "xung_pha",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Xung-Phá (Thiên can)",
    keywords: ["xung pha", "xungpha", "pha"]
  },
  {
    id: "xung_pha_giap_canh",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Giáp-Canh (Xung-Phá)",
    keywords: ["giap canh", "giapcanh", "giap", "canh"]
  },
  {
    id: "xung_pha_at_tan",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Ất-Tân (Xung-Phá)",
    keywords: ["at tan", "attan", "at", "tan"]
  },
  {
    id: "xung_pha_nham_binh",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Nhâm-Bính (Xung-Phá)",
    keywords: ["nham binh", "nhambinh", "nham", "binh"]
  },
  {
    id: "xung_pha_dinh_quy",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Đinh-Quý (Xung-Phá)",
    keywords: ["dinh quy", "dinhquy", "dinh", "quy"]
  },
  {
    id: "xung_pha_mau_giap",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Mậu-Giáp (Xung-Phá)",
    keywords: ["mau giap", "maugiap", "mau", "giap"]
  },
  {
    id: "xung_pha_ky_at",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Kỷ-Ất (Xung-Phá)",
    keywords: ["ky at", "kyat", "ky", "at"]
  },
  {
    id: "xung_pha_canh_binh",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Canh-Bính (Xung-Phá)",
    keywords: ["canh binh", "canhbinh", "canh", "binh"]
  },
  {
    id: "xung_pha_tan_dinh",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Tân-Đinh (Xung-Phá)",
    keywords: ["tan dinh", "tandinh", "tan", "dinh"]
  },
  {
    id: "xung_pha_nham_mau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Nhâm-Mậu (Xung-Phá)",
    keywords: ["nham mau", "nhammau", "nham", "mau"]
  },
  {
    id: "xung_pha_quy_ky",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Xung-Phá",
    content: "Quý-Kỷ (Xung-Phá)",
    keywords: ["quy ky", "quyky", "quy", "ky"]
  },

  {
    id: "tuong_hop",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tương Hợp",
    content: "Tương Hợp (Thiên can)",
    keywords: ["tuong hop", "tuonghop", "hop"]
  },
  {
    id: "tuong_hop_giap_ky",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tương Hợp",
    content: "Giáp-Kỷ (Tương Hợp)",
    keywords: ["giap ky", "giapky", "giap-ky", "giap", "ky"]
  },
  {
    id: "tuong_hop_at_canh",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tương Hợp",
    content: "Ất-Canh (Tương Hợp)",
    keywords: ["at canh", "atcanh", "at", "canh"]
  },
  {
    id: "tuong_hop_binh_tan",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tương Hợp",
    content: "Bính-Tân (Tương Hợp)",
    keywords: ["binh tan", "binhtan", "binh", "tan"]
  },
  {
    id: "tuong_hop_dinh_nham",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tương Hợp",
    content: "Đinh-Nhâm (Tương Hợp)",
    keywords: ["dinh nham", "dinhnham", "dinh", "nham"]
  },
  {
    id: "tuong_hop_mau_quy",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tương Hợp",
    content: "Mậu-Quý (Tương Hợp)",
    keywords: ["mau quy", "mauquy", "mau", "quy"]
  },

  {
    id: "tam_hop",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tam-Hợp",
    content: "Tam-Hợp",
    keywords: ["tam hop", "tamhop"]
  },
  {
    id: "tam_hop_than_ti_thin",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tam-Hợp",
    content: "Thân-Tí-THÌN (Tam-Hợp)",
    keywords: ["than ti thin", "thantithin", "than", "ti", "thin"]
  },
  {
    id: "tam_hop_ty_dau_suu",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tam-Hợp",
    content: "Tỵ-Dậu-Sửu (Tam-Hợp)",
    keywords: ["ty dau suu", "tydausuu", "ty", "dau", "suu"]
  },
  {
    id: "tam_hop_dan_ngo_tuat",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tam-Hợp",
    content: "Dần-Ngọ-Tuất (Tam-Hợp)",
    keywords: ["dan ngo tuat", "danngotuat", "dan", "ngo", "tuat"]
  },
  {
    id: "tam_hop_hoi_mao_mui",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Tam-Hợp",
    content: "Hợi-Mão-Mùi (Tam-Hợp)",
    keywords: ["hoi mao mui", "hoimaomui", "hoi", "mao", "mui"]
  },

  {
    id: "luc_hop",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục-Hợp",
    content: "Lục-Hợp",
    keywords: ["luc hop", "luchop"]
  },
  {
    id: "luc_hop_ti_suu",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục-Hợp",
    content: "Tí-Sửu (Lục-Hợp)",
    keywords: ["ti suu", "tisuu", "ti", "suu"]
  },
  {
    id: "luc_hop_hoi_dan",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục-Hợp",
    content: "Hợi-Dần (Lục-Hợp)",
    keywords: ["hoi dan", "hoidan", "hoi", "dan"]
  },
  {
    id: "luc_hop_mao_tuat",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục-Hợp",
    content: "Mão-Tuất (Lục-Hợp)",
    keywords: ["mao tuat", "maotuat", "mao", "tuat"]
  },
  {
    id: "luc_hop_thin_dau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục-Hợp",
    content: "Thìn-Dậu (Lục-Hợp)",
    keywords: ["thin dau", "thindau", "thin", "dau"]
  },
  {
    id: "luc_hop_ty_than",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục-Hợp",
    content: "Tỵ-Thân (Lục-Hợp)",
    keywords: ["ty than", "tythan", "ty", "than"]
  },
  {
    id: "luc_hop_ngo_mui",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Lục-Hợp",
    content: "Ngọ-Mùi (Lục-Hợp)",
    keywords: ["ngo mui", "ngomui", "ngo", "mui"]
  },

  {
    id: "hop_nhau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Hợp nhau",
    content: "Hợp nhau",
    keywords: ["hop nhau", "hopnhau"]
  },
  {
    id: "hop_nhau_ti_suu",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Hợp nhau",
    content: "Tí-Sửu (Hợp nhau)",
    keywords: ["ti suu", "tisuu", "ti", "suu"]
  },
  {
    id: "hop_nhau_meo_dau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Hợp nhau",
    content: "mẹo-Dậu (Hợp nhau)",
    keywords: ["meo dau", "meodau", "meo", "dau"]
  },
  {
    id: "hop_nhau_mao_tuat",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Hợp nhau",
    content: "Mão-Tuất (Hợp nhau)",
    keywords: ["mao tuat", "maotuat", "mao", "tuat"]
  },
  {
    id: "hop_nhau_thin_dau",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Hợp nhau",
    content: "Thìn-Dậu (Hợp nhau)",
    keywords: ["thin dau", "thindau", "thin", "dau"]
  },
  {
    id: "hop_nhau_ty_than",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Hợp nhau",
    content: "Tỵ-Thân (Hợp nhau)",
    keywords: ["ty than", "tythan", "ty", "than"]
  },
  {
    id: "hop_nhau_mui_ngo",
    tab: "địa chi phạm",
    category: "Địa chi phạm - Hợp nhau",
    content: "Mùi-Ngọ (Hợp nhau)",
    keywords: ["mui ngo", "muingo", "mui", "ngo"]
  },

  // --- GIỜ SINH PHẠM ---
  {
    id: "gio_sinh_pham_dan_meo_thin",
    tab: "giờ sinh phạm",
    category: "Giờ sinh phạm",
    content: "Tuổi Dần/Mẹo/Thìn phạm giờ Tỵ, Sửu",
    keywords: ["dan", "meo", "thin", "ty", "suu", "gio ty", "gio suu"]
  },
  {
    id: "gio_sinh_pham_than_dau_tuat",
    tab: "giờ sinh phạm",
    category: "Giờ sinh phạm",
    content: "Tuổi Thân/Dậu/Tuất phạm giờ Hợi, Mùi",
    keywords: ["than", "dau", "tuat", "hoi", "mui", "gio hoi", "gio mui"]
  },
  {
    id: "gio_sinh_pham_hoi_ty_suu",
    tab: "giờ sinh phạm",
    category: "Giờ sinh phạm",
    content: "Tuổi Hợi/Tý/Sửu phạm giờ Dần, Tuất",
    keywords: ["hoi", "ty", "suu", "dan", "tuat", "gio dan", "gio tuat"]
  },
  {
    id: "gio_sinh_pham_ty_ty_mui",
    tab: "giờ sinh phạm",
    category: "Giờ sinh phạm",
    content: "Tuổi Tỵ/Tý/Mùi phạm giờ Thân, Thìn",
    keywords: ["ty", "ty", "mui", "than", "thin", "gio than", "gio thin"]
  },

  // --- THIÊN CAN PHẠM ---
  {
    id: "thien_can_pham_giap",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Giáp phạm Cô Thần (1) Quả Tú (9)",
    keywords: ["giap", "co than 1", "qua tu 9"]
  },
  {
    id: "thien_can_pham_at",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Ất phạm Cô Thần (4) Quả Tú (11)",
    keywords: ["at", "co than 4", "qua tu 11"]
  },
  {
    id: "thien_can_pham_binh",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Bính phạm Cô Thần (4) Quả Tú (12)",
    keywords: ["binh", "co than 4", "qua tu 12"]
  },
  {
    id: "thien_can_pham_dinh",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Đinh phạm Cô Thần (7) Quả Tú (12)",
    keywords: ["dinh", "co than 7", "qua tu 12"]
  },
  {
    id: "thien_can_pham_mau",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Mậu phạm Cô Thần (7) Quả Tú (3)",
    keywords: ["mau", "co than 7", "qua tu 3"]
  },
  {
    id: "thien_can_pham_ky",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Kỷ phạm Cô Thần (10) Quả Tú (3)",
    keywords: ["ky", "co than 10", "qua tu 3"]
  },
  {
    id: "thien_can_pham_canh",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Canh phạm Cô Thần (10) Quả Tú (3)",
    keywords: ["canh", "co than 10", "qua tu 3"]
  },
  {
    id: "thien_can_pham_tan",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Tân phạm Cô Thần (10) Quả Tú (6)",
    keywords: ["tan", "co than 10", "qua tu 6"]
  },
  {
    id: "thien_can_pham_nham",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Nhâm phạm Cô Thần (10) Quả Tú (6)",
    keywords: ["nham", "co than 10", "qua tu 6"]
  },
  {
    id: "thien_can_pham_quy",
    tab: "thiên can phạm",
    category: "Thiên can phạm",
    content: "Thiên can Quý phạm Cô Thần (1) Quả Tú (8)",
    keywords: ["quy", "co than 1", "qua tu 8"]
  },

  // --- NGÀY SINH PHẠM ---
  {
    id: "ngay_sinh_5_11_17_23_29",
    tab: "ngày sinh phạm",
    category: "Ngày sinh phạm",
    content: "Sinh ngày mùng 5 - 11 - 17 - 23 - 29 (Hay chơi, cả nể)",
    keywords: ["5", "11", "17", "23", "29", "mung 5"]
  },
  {
    id: "ngay_sinh_2_8_14_20_26",
    tab: "ngày sinh phạm",
    category: "Ngày sinh phạm",
    content: "Sinh ngày mùng 2 - 8 - 14 - 20 - 26 (Xa xứ phát đạt)",
    keywords: ["2", "8", "14", "20", "26", "mung 2"]
  },
  {
    id: "ngay_sinh_4_10_16_22_28",
    tab: "ngày sinh phạm",
    category: "Ngày sinh phạm",
    content: "Sinh ngày mùng 4 - 10 - 16 - 22 - 28 (Vinh hoa)",
    keywords: ["4", "10", "16", "22", "28", "mung 4"]
  },
  {
    id: "ngay_sinh_3_9_15_21_27",
    tab: "ngày sinh phạm",
    category: "Ngày sinh phạm",
    content: "Sinh ngày mùng 3 - 9 - 15 - 21 - 27 (Hay lo hay buồn)",
    keywords: ["3", "9", "15", "21", "27", "mung 3"]
  },
  {
    id: "ngay_sinh_tu_dai_sat",
    tab: "ngày sinh phạm",
    category: "Ngày sinh phạm",
    content: "Ngày Tứ Đại Sát: mùng 1 - 7 - 13 - 19 - 25",
    keywords: ["1", "7", "13", "19", "25", "tu dai sat", "mung 1"]
  }
];

// Helper for parsing and cleaning individual words for robust matching
const getCleanedWords = (text: string) => {
  if (!text) return [];
  let cleaned = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
  
  // Standardize common typing variants
  cleaned = cleaned.replace(/y/g, "i").replace(/meo/g, "mao");
  return cleaned.split(/[^a-z0-9]+/g).filter(Boolean);
};

const isSearchMatch = (item: SearchItem, queryStr: string) => {
  const queryWords = getCleanedWords(queryStr);
  if (queryWords.length === 0) return false;

  const itemWords = [
    ...getCleanedWords(item.content),
    ...getCleanedWords(item.category),
    ...item.keywords.flatMap(kw => getCleanedWords(kw))
  ];

  // Every single word of the search query must exist as a substring of some word in the item
  return queryWords.every(qw => itemWords.some(iw => iw.includes(qw) || qw.includes(iw)));
};

interface XemTuViProps {
  onBack?: () => void;
  selectedOption?: string;
  onSelectOption?: (option: string) => void;
}

export default function XemTuVi({ selectedOption = "giờ sinh phạm", onSelectOption }: XemTuViProps) {
  const activeTab = selectedOption;

  const [searchQuery, setSearchQuery] = React.useState("");
  const [searchedId, setSearchedId] = React.useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = React.useState(false);

  const filteredSuggestions = React.useMemo(() => {
    if (!searchQuery.trim()) return [];
    return SEARCH_INDEX.filter((item) => isSearchMatch(item, searchQuery)).slice(0, 8);
  }, [searchQuery]);

  const handleSelectSearchItem = (item: SearchItem) => {
    setSearchedId(item.id);
    setShowSuggestions(false);
    
    if (onSelectOption && item.tab !== activeTab) {
      onSelectOption(item.tab);
    }

    let attempts = 0;
    const tryScroll = () => {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (attempts < 12) {
        attempts++;
        setTimeout(tryScroll, 100);
      }
    };
    setTimeout(tryScroll, 150);
  };

  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return;

    if (filteredSuggestions.length > 0) {
      handleSelectSearchItem(filteredSuggestions[0]);
    } else {
      const directMatch = SEARCH_INDEX.find(item => isSearchMatch(item, searchQuery));
      if (directMatch) {
        handleSelectSearchItem(directMatch);
      }
    }
  };

  const handleClearSearch = () => {
    setSearchedId(null);
    setSearchQuery("");
  };

  // List of sub-modules requested by user
  const SUB_TABS = [
    { label: "Giờ sinh phạm", id: "giờ sinh phạm" },
    { label: "Ngày sinh phạm", id: "ngày sinh phạm" },
    { label: "Tháng sinh phạm", id: "tháng sinh phạm" },
    { label: "Thiên can phạm", id: "thiên can phạm" },
    { label: "Địa chi phạm", id: "địa chi phạm" },
    { label: "Cung phạm", id: "cung phạm" },
    { label: "Mạng phạm", id: "mạng phạm" },
  ];

  return (
    <div className="w-full bg-neutral-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6">
        
        {/* Navigation Selector Dashboard inside Workspace */}
        <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm">
          <p className="text-sm sm:text-base text-red-900 font-black uppercase tracking-wider mb-4 text-center sm:text-left">
            Danh Mục Khảo Sát Tử Vi Bản Mệnh
          </p>
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            {SUB_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (onSelectOption) {
                      onSelectOption(tab.id);
                    }
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm sm:text-base font-extrabold transition-all cursor-pointer border-2 ${
                    isActive
                      ? "bg-red-800 border-red-800 text-white shadow-md scale-105"
                      : "bg-neutral-50 border-gray-200 text-gray-800 hover:bg-red-50 hover:text-red-900 hover:border-red-200"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-[#fcfbf7] rounded-2xl p-6 sm:p-12 border-2 border-amber-200/80 shadow-lg relative overflow-hidden">
          {/* Traditional gold and red double accent lines */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-800 via-amber-500 to-red-800" />
          <div className="absolute top-1.5 left-0 right-0 h-[1px] bg-amber-200/40" />

          {/* Công cụ tìm kiếm nhanh */}
          <div className="mb-8 p-4 sm:p-6 bg-[#fdfcf9] border border-amber-200/60 rounded-xl shadow-xs space-y-3 relative z-20">
            <label className="block text-sm sm:text-base text-amber-955 font-serif font-black flex items-center gap-2">
              <Search className="w-5 h-5 text-red-800" />
              Công Cụ Tìm Kiếm Nhanh Tử Vi Diễn Cầm Tam Thế:
            </label>
            
            <div className="relative">
              <div className="flex gap-2.5">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearchSubmit();
                    }
                  }}
                  placeholder="Nhập nội dung cần tra (ví dụ: thân-mão, tứ tuyệt, lục hại, bính-tân...)"
                  className="flex-1 px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-base text-gray-955 placeholder-gray-400 font-bold focus:outline-none focus:border-red-700 focus:ring-2 focus:ring-red-200 transition-all font-sans"
                />
                <button
                  onClick={handleSearchSubmit}
                  className="px-6 py-3 bg-red-800 hover:bg-red-900 border-2 border-red-800 text-white font-extrabold text-base rounded-xl cursor-pointer transition-all shrink-0 hover:scale-[1.02] active:scale-95 shadow-sm"
                >
                  Tìm Kiếm
                </button>
              </div>

              {/* Backdrop to close suggestions when clicking outside */}
              {showSuggestions && searchQuery.trim() !== "" && (
                <div className="fixed inset-0 z-30 cursor-default" onClick={() => setShowSuggestions(false)} />
              )}

              {/* Suggestions Dropdown */}
              {showSuggestions && searchQuery.trim() !== "" && (
                <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden z-50 max-h-64 overflow-y-auto divide-y divide-gray-100">
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleSelectSearchItem(item)}
                        className="w-full text-left px-4 py-3 hover:bg-neutral-50 transition-all flex justify-between items-center cursor-pointer group"
                      >
                        <div className="space-y-0.5">
                          <p className="text-base font-black text-gray-955 group-hover:text-red-850 transition-colors">
                            {item.content}
                          </p>
                          <p className="text-xs text-amber-900 font-bold uppercase tracking-wider">
                            {item.category}
                          </p>
                        </div>
                        <span className="text-xs font-extrabold bg-neutral-100 group-hover:bg-red-50 text-neutral-600 group-hover:text-red-800 px-2.5 py-1 rounded-lg transition-colors border border-transparent group-hover:border-red-200">
                          Xem vị trí ➔
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-4 text-center text-sm font-extrabold text-gray-400 italic">
                      Không tìm thấy kết quả phù hợp cho "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Clear Search & Status indicator if searchedId is active */}
            {searchedId && (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-yellow-50 border border-yellow-200 p-3 rounded-lg text-sm font-bold text-amber-955">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 animate-ping" />
                  <span>
                    Đang hiển thị vị trí: <strong className="text-red-900">
                      {SEARCH_INDEX.find(item => item.id === searchedId)?.content || searchedId}
                    </strong>
                  </span>
                </div>
                <button
                  onClick={handleClearSearch}
                  className="text-xs font-black text-red-700 hover:text-red-900 uppercase cursor-pointer hover:underline"
                >
                  Xóa Đánh Dấu [X]
                </button>
              </div>
            )}
          </div>

          {activeTab === "giờ sinh phạm" && (
            <div className="max-w-3xl mx-auto space-y-8 text-neutral-900 selection:bg-amber-100">
              {/* Introduction / Top lines of the page */}
              <div className="text-center space-y-4 pb-6 border-b-2 border-amber-200/30 font-serif italic text-base sm:text-lg text-gray-900 leading-relaxed font-semibold">
                <p>
                  Số nói trên đây là số tuổi có sanh nhằm tháng đó là phạm, bằng tuổi đó sanh nhằm tháng khác thì không phạm, thì đặng yên bớt của lương duyên.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-8 font-black text-red-900 not-italic mt-3 text-lg sm:text-xl">
                  <span>Nam phạm &quot;Cô Thần &quot; thê ly biệt</span>
                  <span className="hidden sm:inline text-amber-500 font-bold">|</span>
                  <span>Nữ trùng Quả Tú nữ độc phòng trung</span>
                </div>
              </div>

              {/* Main Heading */}
              <div className="text-center space-y-2.5">
                <h2 className="font-serif text-3xl sm:text-4xl font-black text-red-950 tracking-tight flex items-center justify-center gap-2.5">
                  <BookOpen className="w-8 h-8 text-red-900 shrink-0 stroke-[2.5]" />
                  Coi số vợ chồng có không?
                </h2>
                <div className="w-32 h-1 bg-red-900 mx-auto rounded-full" />
              </div>

              {/* Core explanation */}
              <div className="bg-amber-50/60 border-2 border-amber-200/60 rounded-2xl p-6 sm:p-8 text-base sm:text-lg leading-relaxed text-gray-955 text-justify shadow-xs">
                <p className="font-serif font-bold text-gray-950">
                  Bài này coi năm sanh hiệp với giờ sanh, nếu không phạm số này thì tốt còn như phạm số này thì vợ chồng sanh đều không tốt, ngày sau có trắc trở, việc lương duyên, khỏi lấy tháng lấy ngày làm chi cả.
                </p>
                <div className="mt-5 pt-4 border-t-2 border-amber-200/20 space-y-2.5 font-black text-red-900 text-base sm:text-lg">
                  <p>• Trai phạm nhằm tuổi này, giờ này thì không có vợ</p>
                  <p>• Gái phạm nhằm tuổi này, giờ này thì không có chồng.</p>
                </div>
              </div>

              {/* 3 tuổi đồng chung số phận 2 giờ list/table */}
              <div className="space-y-5">
                <h3 className="font-serif text-xl sm:text-2xl font-black text-red-950 flex items-center gap-2.5 border-b-2 border-amber-200/30 pb-2.5">
                  <span className="text-2xl text-amber-500">❖</span> 3 tuổi đồng chung số phận 2 giờ:
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Item 1 */}
                  <div className="bg-white border-2 border-amber-100 rounded-xl p-5 flex justify-between items-center hover:border-red-300 hover:shadow-md transition-all">
                    <div className="space-y-1.5">
                      <span className="text-xs sm:text-sm text-amber-800 uppercase font-black tracking-widest block">Sanh năm</span>
                      <div className="font-serif text-lg sm:text-xl font-black text-gray-950 space-y-1">
                        <p>Tuổi Dần</p>
                        <p>Tuổi Mẹo</p>
                        <p>Tuổi Thìn</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs sm:text-sm text-red-900 uppercase font-black tracking-widest block mb-1">Giờ phạm</span>
                      <span className="font-serif text-base sm:text-lg font-black text-red-950 bg-red-50 border-2 border-red-200 px-4 py-2 rounded-xl inline-block">
                        giờ Tỵ, giờ Sửu phạm
                      </span>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="bg-white border-2 border-amber-100 rounded-xl p-5 flex justify-between items-center hover:border-red-300 hover:shadow-md transition-all">
                    <div className="space-y-1.5">
                      <span className="text-xs sm:text-sm text-amber-800 uppercase font-black tracking-widest block">Sanh năm</span>
                      <div className="font-serif text-lg sm:text-xl font-black text-gray-950 space-y-1">
                        <p>Tuổi Thân</p>
                        <p>Tuổi Dậu</p>
                        <p>Tuổi Tuất</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs sm:text-sm text-red-900 uppercase font-black tracking-widest block mb-1">Giờ phạm</span>
                      <span className="font-serif text-base sm:text-lg font-black text-red-950 bg-red-50 border-2 border-red-200 px-4 py-2 rounded-xl inline-block">
                        giờ Hợi, giờ Mùi phạm
                      </span>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="bg-white border-2 border-amber-100 rounded-xl p-5 flex justify-between items-center hover:border-red-300 hover:shadow-md transition-all">
                    <div className="space-y-1.5">
                      <span className="text-xs sm:text-sm text-amber-800 uppercase font-black tracking-widest block">Sanh năm</span>
                      <div className="font-serif text-lg sm:text-xl font-black text-gray-950 space-y-1">
                        <p>Tuổi Hợi</p>
                        <p>Tuổi Tý</p>
                        <p>Tuổi Sửu</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs sm:text-sm text-red-900 uppercase font-black tracking-widest block mb-1">Giờ phạm</span>
                      <span className="font-serif text-base sm:text-lg font-black text-red-950 bg-red-50 border-2 border-red-200 px-4 py-2 rounded-xl inline-block">
                        giờ Dần, giờ Tuất phạm
                      </span>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="bg-white border-2 border-amber-100 rounded-xl p-5 flex justify-between items-center hover:border-red-300 hover:shadow-md transition-all">
                    <div className="space-y-1.5">
                      <span className="text-xs sm:text-sm text-amber-800 uppercase font-black tracking-widest block">Sanh năm</span>
                      <div className="font-serif text-lg sm:text-xl font-black text-gray-950 space-y-1">
                        <p>Tuổi Tỵ</p>
                        <p>Tuổi Tý</p>
                        <p>Tuổi Mùi</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs sm:text-sm text-red-900 uppercase font-black tracking-widest block mb-1">Giờ phạm</span>
                      <span className="font-serif text-base sm:text-lg font-black text-red-950 bg-red-50 border-2 border-red-200 px-4 py-2 rounded-xl inline-block">
                        giờ Thân, giờ Thìn phạm
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coi số vợ chồng, nam nữ coi chung Section */}
              <div className="space-y-5 pt-6 border-t-2 border-amber-200/30">
                <div className="text-center">
                  <h3 className="font-serif text-2xl font-black text-red-950 tracking-tight">
                    Coi số vợ chồng, nam nữ coi chung
                  </h3>
                  <div className="w-20 h-1 bg-red-900 mx-auto mt-2 rounded-full" />
                </div>
                
                <div className="text-base sm:text-lg leading-relaxed text-gray-950 font-serif text-justify bg-neutral-100/60 border-2 border-neutral-200 rounded-2xl p-6 font-bold shadow-xs">
                  Phàm khi coi thì phải tìm mục lục trước đầu sách, coi tuổi gì? Nhằm mạng gì?hoặc là mạng Kim, Mộc, Thuỷ, Hỏa, Thổ chi đó, rồi sẽ coi lại trang này, nhằm mạng gì? Rồi nhớ lại mẹ sanh tháng mấy, rồi ngó lên đầu hàng coi nhằm chữ gì? Rồi tìm ra trang sau, kiếm chữ đó thì coi 8 câu thơ nói rõ việc vợ chồng tốt xấu thế nào, quyết đoán không sai, chưa cưới thì thôi, cưới rồi bỏ bị quả báo.
                </div>
              </div>

            </div>
          )}

          {activeTab === "tháng sinh phạm" && (
            <div className="max-w-3xl mx-auto space-y-8 text-neutral-900 selection:bg-amber-100">
              
              {/* Antique Page Header */}
              <div className="flex justify-between items-center border-b-2 border-amber-200/40 pb-3 text-sm sm:text-base text-amber-955 font-serif font-black italic tracking-wider">
                <span>58</span>
                <span>DIỄN CẦM TAM THẾ DIỄN NGHĨA</span>
                <span className="w-8" /> {/* Spacer to balance page number */}
              </div>

              {/* Main Section Title */}
              <div className="text-center space-y-2.5">
                <h2 className="font-serif text-3xl sm:text-4xl font-black text-red-955 tracking-tight flex items-center justify-center gap-2.5">
                  <BookText className="w-8 h-8 text-red-900 shrink-0 stroke-[2.5]" />
                  Coi vợ chồng tốt xấu
                </h2>
                <div className="w-32 h-1 bg-red-900 mx-auto rounded-full" />
              </div>

              {/* Introduction Texts */}
              <div className="space-y-5 font-serif text-base sm:text-lg text-gray-950 text-justify leading-relaxed font-bold">
                <p className="indent-10">
                  Phàm làm người nên hiểu số phận gia đình cần yếu việc vợ chồng trong cuộc tương lai thế nào, thì phải biết mình tuổi gì? Rồi mẹ sanh tháng mấy, số trai rủi phạm tháng “Cô Thần” thì trong đời mình phải chịu rắc rối, với cuộc lương duyên trễ chầy và thay đổi có nhiều vợ, phải khổ với tâm sầu.
                </p>
                <p className="indent-10">
                  Còn số gái phải biết mình tuổi gì? Mẹ sanh nhằm tháng mấy; coi có nhằm tháng “Quả Tú” thì trong đời mình phải chịu rắc rối, với cuộc lương duyên trễ chầy và thay đổi có nhiều đời chồng, phải khổ với tâm sầu. Số trai, số gái coi chung một tuổi, nhưng mà khác tháng, nên chú ý nghiệm xem. Chưa cưới thì thôi, cưới rồi mà bỏ mang quả báo.
                </p>
              </div>

              {/* Sách Mục Lục */}
              <div className="space-y-6 pt-6 border-t-2 border-amber-200/30">
                {/* The table exactly as shown in picture 2 styled like picture 3 */}
                <div className="overflow-x-auto border-2 border-gray-900 rounded-lg shadow-md bg-white">
                  <table className="w-full text-center border-collapse text-xl sm:text-2xl font-bold">
                    <thead>
                      <tr className="border-b-2 border-gray-900">
                        <th colSpan={3} className="px-6 py-4 bg-[#c6efce] text-gray-950 font-black text-xl sm:text-3xl border-gray-900">
                          Địa chi phạm cô thần quả tú
                        </th>
                      </tr>
                      <tr className="border-b-2 border-gray-900">
                        <th className="border-r-2 border-gray-900 px-6 py-3 bg-neutral-100 text-gray-950 font-black text-lg sm:text-2xl w-1/3">
                          Tuổi
                        </th>
                        <th className="border-r-2 border-gray-900 px-6 py-3 bg-neutral-100 text-gray-950 font-black text-lg sm:text-2xl w-1/3">
                          Trai
                        </th>
                        <th className="px-6 py-3 bg-neutral-100 text-gray-950 font-black text-lg sm:text-2xl w-1/3">
                          Gái
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { tuoi: "Tý", trai: "1 +7", gai: "2+8" },
                        { tuoi: "Sửu", trai: "1+7", gai: "3+9" },
                        { tuoi: "Dần", trai: "4+10", gai: "4+10" },
                        { tuoi: "Mẹo", trai: "4+10", gai: "5+11" },
                        { tuoi: "Thìn", trai: "4+10", gai: "6+12" },
                        { tuoi: "Tỵ", trai: "1+7", gai: "1+7" },
                        { tuoi: "Ngọ", trai: "1+7", gai: "2+8" },
                        { tuoi: "Mùi", trai: "1+7", gai: "3+9" },
                        { tuoi: "Thân", trai: "4+10", gai: "4+10" },
                        { tuoi: "Dậu", trai: "4+10", gai: "5+11" },
                        { tuoi: "Tuất", trai: "4+10", gai: "6+12" },
                        { tuoi: "Hợi", trai: "1+7", gai: "1+7" }
                      ].map((row, index, arr) => (
                        <tr key={index} className={index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""}>
                          <td className="border-r-2 border-gray-900 px-6 py-3.5 bg-neutral-50/50 text-gray-950 font-black text-lg sm:text-2xl">
                            {row.tuoi}
                          </td>
                          <td className="border-r-2 border-gray-900 px-6 py-3.5 text-red-700 font-black text-2xl sm:text-3xl drop-shadow-sm">
                            {row.trai}
                          </td>
                          <td className="px-6 py-3.5 text-red-700 font-black text-2xl sm:text-3xl drop-shadow-sm">
                            {row.gai}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "thiên can phạm" && (
            <div className="max-w-2xl mx-auto space-y-8 text-neutral-900 selection:bg-amber-100 font-serif">
              {/* Antique / Elegant Title */}
              <div className="text-center space-y-2.5">
                <h2 className="text-3xl sm:text-4xl font-black text-red-955 tracking-tight flex items-center justify-center gap-2.5">
                  <BookText className="w-8 h-8 text-red-900 shrink-0 stroke-[2.5]" />
                  Coi thiên can phạm
                </h2>
                <div className="w-32 h-1 bg-red-900 mx-auto rounded-full" />
              </div>

              {/* The table exactly as shown in picture 2 */}
              <div className="overflow-x-auto border-2 border-gray-900 rounded-lg shadow-md bg-white">
                <table className="w-full text-center border-collapse text-xl sm:text-2xl font-bold">
                  <thead>
                    <tr className="border-b-2 border-gray-900">
                      <th className="border-r-2 border-gray-900 px-6 py-4 bg-neutral-100 text-gray-950 font-black text-xl sm:text-3xl w-1/2">
                        Thiên can
                      </th>
                      <th colSpan={2} className="px-6 py-4 bg-yellow-300 text-gray-950 font-black text-xl sm:text-3xl">
                        pham Cô thần Quả tú
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { can: "Giáp", co: "1", qua: "9" },
                      { can: "Ất", co: "4", qua: "11" },
                      { can: "Bính", co: "4", qua: "12" },
                      { can: "Đinh", co: "7", qua: "12" },
                      { can: "Mậu", co: "7", qua: "3" },
                      { can: "Kỷ", co: "10", qua: "3" },
                      { can: "Canh", co: "10", qua: "3" },
                      { can: "Tân", co: "10", qua: "6" },
                      { can: "Nhâm", co: "10", qua: "6" },
                      { can: "Quý", co: "1", qua: "8" },
                    ].map((row, index, arr) => (
                      <tr key={index} className={index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""}>
                        <td className="border-r-2 border-gray-900 px-6 py-3.5 bg-neutral-50/50 text-gray-950 font-black text-lg sm:text-2xl">
                          {row.can}
                        </td>
                        <td className="border-r-2 border-gray-900 px-6 py-3.5 text-red-700 font-black text-2xl sm:text-3xl drop-shadow-sm">
                          {row.co}
                        </td>
                        <td className="px-6 py-3.5 text-red-700 font-black text-2xl sm:text-3xl drop-shadow-sm">
                          {row.qua}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "ngày sinh phạm" && (
            <div className="max-w-3xl mx-auto space-y-8 text-neutral-900 selection:bg-amber-100 font-serif">
              {/* Antique Page Header */}
              <div className="flex justify-between items-center border-b-2 border-amber-200/40 pb-3 text-sm sm:text-base text-amber-955 font-serif font-black italic tracking-wider">
                <span>59</span>
                <span>DIỄN CẦM TAM THẾ DIỄN NGHĨA</span>
                <span className="w-8" />
              </div>

              {/* Main Section Title */}
              <div className="text-center space-y-2.5">
                <h2 className="text-3xl sm:text-4xl font-black text-red-955 tracking-tight flex items-center justify-center gap-2.5">
                  <BookText className="w-8 h-8 text-red-900 shrink-0 stroke-[2.5]" />
                  Coi ngày sinh phạm
                </h2>
                <div className="w-32 h-1 bg-red-900 mx-auto rounded-full" />
              </div>

              {/* Styled Content Cards */}
              <div className="space-y-6">
                {/* Block 1 */}
                <div className="bg-[#fdfdfa] border-2 border-amber-200/40 rounded-2xl p-6 sm:p-8 space-y-4 hover:border-red-400 hover:shadow-md transition-all">
                  <div className="flex items-center gap-2.5 border-b-2 border-amber-100 pb-2">
                    <span className="w-3 h-3 rounded-full bg-red-800 shadow-xs" />
                    <h4 className="font-black text-red-955 text-xl sm:text-2xl">Mùng 5 - 11 - 17 - 23 - 29</h4>
                  </div>
                  <p className="text-lg sm:text-xl text-gray-950 font-bold leading-relaxed text-justify">
                    {formatHighlightNumbers(
                      "Sinh ngày mùng 5 -11-17-23-29 hay chơi cả Nể bạn bè dễ bị bạn bè lợi dụng bị bạn lừa 70% Phước mỏng thì ăn chơi quá đà như lô đề cờ bạc cá cược trai gái thuốc phiện ma túy vi phạm pháp luật con gái thì khác chồng một số lắm bạn trai"
                    )}
                  </p>
                </div>

                {/* Block 2 */}
                <div className="bg-[#fdfdfa] border-2 border-amber-200/40 rounded-2xl p-6 sm:p-8 space-y-4 hover:border-red-400 hover:shadow-md transition-all">
                  <div className="flex items-center gap-2.5 border-b-2 border-amber-100 pb-2">
                    <span className="w-3 h-3 rounded-full bg-red-800 shadow-xs" />
                    <h4 className="font-black text-red-955 text-xl sm:text-2xl">Mùng 2 - 8 - 14 - 20 - 26</h4>
                  </div>
                  <div className="text-lg sm:text-xl text-gray-950 font-bold space-y-3 leading-relaxed text-justify">
                    <p>
                      {formatHighlightNumbers(
                        "Sinh ngày 2 - 8- 14 -20- 26 số này xa xứ được nhiều người kính trọng 36 tuổi trở lên thì phát đạt"
                      )}
                    </p>
                    <p className="text-red-900 border-l-4 border-red-800 pl-4 font-black">
                      {formatHighlightNumbers(
                        "có số đi xa quê làm ăn tốt đi khác tỉnh sang vùng miền khác hoặc đi xuất ngoại"
                      )}
                    </p>
                  </div>
                </div>

                {/* Block 3 */}
                <div className="bg-[#fdfdfa] border-2 border-amber-200/40 rounded-2xl p-6 sm:p-8 space-y-4 hover:border-red-400 hover:shadow-md transition-all">
                  <div className="flex items-center gap-2.5 border-b-2 border-amber-100 pb-2">
                    <span className="w-3 h-3 rounded-full bg-red-800 shadow-xs" />
                    <h4 className="font-black text-red-955 text-xl sm:text-2xl">Mùng 4 - 10 - 16 - 22 - 28</h4>
                  </div>
                  <div className="text-lg sm:text-xl text-gray-950 font-bold space-y-3 leading-relaxed text-justify">
                    <p>
                      {formatHighlightNumbers(
                        "Sinh ngày 4 - 10- 16 -22- 28 Vinh Hoa gặp may làm giàu và sang trọng"
                      )}
                    </p>
                    <p className="text-red-900 border-l-4 border-red-800 pl-4 font-black">
                      {formatHighlightNumbers(
                        "có số đi xa quê làm ăn tốt đi khác tỉnh sang vùng miền khác hoặc đi xuất ngoại"
                      )}
                    </p>
                  </div>
                </div>

                {/* Block 4 */}
                <div className="bg-[#fdfdfa] border-2 border-amber-200/40 rounded-2xl p-6 sm:p-8 space-y-4 hover:border-red-400 hover:shadow-md transition-all">
                  <div className="flex items-center gap-2.5 border-b-2 border-amber-100 pb-2">
                    <span className="w-3 h-3 rounded-full bg-red-800 shadow-xs" />
                    <h4 className="font-black text-red-955 text-xl sm:text-2xl">Mùng 3 - 9 - 15 - 21 - 27</h4>
                  </div>
                  <p className="text-lg sm:text-xl text-gray-950 font-bold leading-relaxed text-justify">
                    {formatHighlightNumbers(
                      "sinh ngày mùng 3 - 9- 15- 21- 27 tính hay lo hay buồn Kể cả có đầy đủ nhưng vẫn cứ hay lo hay buồn"
                    )}
                  </p>
                </div>

                {/* Block 5 - Ngày Tứ Đại Sát */}
                <div id="ngay_sinh_tu_dai_sat" className={`border-2 rounded-2xl p-6 sm:p-8 space-y-4 hover:border-red-400 hover:shadow-md transition-all ${
                  searchedId === "ngay_sinh_tu_dai_sat" ? "bg-amber-100 border-red-600 ring-4 ring-red-200 scale-[1.02]" : "bg-red-50/30 border-red-200"
                }`}>
                  <div className="flex items-center gap-2.5 border-b-2 border-red-200 pb-2">
                    <span className="w-3 h-3 rounded-full bg-red-900 shadow-xs" />
                    <h4 className="font-black text-red-950 text-xl sm:text-2xl uppercase tracking-wide">
                      Ngày tứ Đại Sát: 1 - 7 - 13 - 19 - 25
                    </h4>
                  </div>
                  <div className="text-lg sm:text-xl text-gray-955 font-bold space-y-3 leading-relaxed text-justify">
                    <p className="text-red-955 font-black">
                      {formatHighlightNumbers("Ngày tứ Đại Sát : ngày sinh Báo cha mẹ Phân Ly: 1-7-13-19-25")}
                    </p>
                    <p>
                      {formatHighlightNumbers("Ngày sinh báo cha mẹ phân ly : Bố mẹ thường mất sớm hoặc bỏ nhau trước tuôit 60,69T")}
                    </p>
                    <p>
                      {formatHighlightNumbers("nếu không chính bản thân người đấy phải mất của hoặc phân ly vợ chồng nặng thì có thể chết non")}
                    </p>
                    <p className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 italic text-amber-955 font-black">
                      {formatHighlightNumbers("Nếu tu được thì bố mẹ và cả bản thân người đó thoát nên ăn ở có đức cho đi nhiều vào làm nhiều việc thiện")}
                    </p>
                    <p className="text-center font-black text-red-900 text-xl sm:text-2xl uppercase tracking-wide">
                      {formatHighlightNumbers("để đức năng thắng số")}
                    </p>
                    <p className="border-t border-red-200/60 pt-3 text-red-955 font-black">
                      {formatHighlightNumbers("có hai dạng phân ly dạng một là ly hôn dạng hai là kẻ còn lại mất")}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === "địa chi phạm" && (
            <div className="max-w-4xl mx-auto space-y-10 text-neutral-900 selection:bg-amber-100 font-serif">
              {/* Antique Page Header */}
              <div className="flex justify-between items-center border-b-2 border-amber-200/40 pb-3 text-sm sm:text-base text-amber-955 font-serif font-black italic tracking-wider">
                <span>60</span>
                <span>DIỄN CẦM TAM THẾ DIỄN NGHĨA</span>
                <span className="w-8" />
              </div>

              {/* Antique / Elegant Title */}
              <div className="text-center space-y-2.5">
                <h2 className="text-3xl sm:text-4xl font-black text-red-955 tracking-tight flex items-center justify-center gap-2.5">
                  <BookText className="w-8 h-8 text-red-900 shrink-0 stroke-[2.5]" />
                  Coi địa chi phạm
                </h2>
                <div className="w-32 h-1 bg-red-900 mx-auto rounded-full" />
              </div>

              {/* Grid of Tables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* 1. Tứ Tuyệt */}
                <div id="tu_tuyet" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "tu_tuyet" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={5} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-950 font-black text-2xl w-1/3">
                          Địa chi phạm
                        </td>
                        <td className="px-6 py-4 bg-white text-red-600 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Tứ Tuyệt
                        </td>
                      </tr>
                      {[
                        { text: "Tí-Tỵ", id: "tu_tuyet_ti_ty" },
                        { text: "Hợi-Ngọ", id: "tu_tuyet_hoi_ngo" },
                        { text: "Dậu-Dần", id: "tu_tuyet_dau_dan" },
                        { text: "Thân-Mão", id: "tu_tuyet_than_mao" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-yellow-100 ring-4 ring-yellow-400 border-2 border-red-600 shadow-lg scale-[1.02] animate-pulse text-red-950 font-black" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all duration-300`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 2. Lục Hại */}
                <div id="luc_hai" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "luc_hai" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={7} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-950 font-black text-2xl w-1/3">
                          Địa chi phạm
                        </td>
                        <td className="px-6 py-4 bg-white text-red-600 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Lục Hại
                        </td>
                      </tr>
                      {[
                        { text: "Dần-Tỵ", id: "luc_hai_dan_ty" },
                        { text: "Mão-Thìn", id: "luc_hai_mao_thin" },
                        { text: "Hợi-Thân", id: "luc_hai_hoi_than" },
                        { text: "Tuất-Dậu", id: "luc_hai_tuat_dau" },
                        { text: "Tí-Mùi", id: "luc_hai_ti_mui" },
                        { text: "Sửu-Ngọ", id: "luc_hai_suu_ngo" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-yellow-100 ring-4 ring-yellow-400 border-2 border-red-600 shadow-lg scale-[1.02] animate-pulse text-red-955 font-black" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all duration-300`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 3. Tứ Hành Xung */}
                <div id="tu_hanh_xung" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "tu_hanh_xung" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={7} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-955 font-black text-2xl w-1/3">
                          Địa chi phạm
                        </td>
                        <td className="px-6 py-4 bg-white text-red-600 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Tứ Hành Xung
                        </td>
                      </tr>
                      {[
                        { text: "Dần-Thân", id: "tu_hanh_xung_dan_than" },
                        { text: "Tỵ-Hợi", id: "tu_hanh_xung_ty_hoi" },
                        { text: "Thìn-Tuất", id: "tu_hanh_xung_thin_tuat" },
                        { text: "Sửu-Mùi", id: "tu_hanh_xung_suu_mui" },
                        { text: "Tí-Ngọ", id: "tu_hanh_xung_ti_ngo" },
                        { text: "Mão-Dậu", id: "tu_hanh_xung_mao_dau" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-yellow-100 ring-4 ring-yellow-400 border-2 border-red-600 shadow-lg scale-[1.02] animate-pulse text-red-955 font-black" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all duration-300`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 4. Tuổi kị nhau */}
                <div id="tuoi_ki_nhau" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "tuoi_ki_nhau" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <thead>
                      <tr className="border-b-2 border-gray-900">
                        <th colSpan={2} className="px-6 py-4 bg-white text-red-600 font-black text-2xl sm:text-3xl">
                          Tuổi kị nhau
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { left: "Tí", right: "Mão", id: "tuoi_ki_nhau_ti_mao" },
                        { left: "Sửu", right: "Tuất", id: "tuoi_ki_nhau_suu_tuat" },
                        { left: "Thìn", right: "Mùi", id: "tuoi_ki_nhau_thin_mui" },
                        { left: "Dần", right: "tỵ", id: "tuoi_ki_nhau_dan_ty" },
                        { left: "Thân", right: "Hợi", id: "tuoi_ki_nhau_than_hoi" },
                        { left: "Dậu", right: "ngọ", id: "tuoi_ki_nhau_dau_ngo" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-yellow-100 ring-4 ring-yellow-400 border-2 border-red-600 shadow-lg scale-[1.02] animate-pulse text-red-955 font-black" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all duration-300`}
                          >
                            <td className={`border-r-2 border-gray-900 px-6 py-3.5 font-black text-lg sm:text-xl w-1/2 ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.left}
                            </td>
                            <td className={`px-6 py-3.5 font-black text-lg sm:text-xl w-1/2 ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.right}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 5. Xung-Phá */}
                <div id="xung_pha" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "xung_pha" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={11} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-950 font-black text-2xl w-1/3">
                          Thiên can
                        </td>
                        <td className="px-6 py-4 bg-[#fce4d6] text-red-600 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Xung-Phá
                        </td>
                      </tr>
                      {[
                        { text: "Giáp-Canh", id: "xung_pha_giap_canh" },
                        { text: "Ất-Tân", id: "xung_pha_at_tan" },
                        { text: "Nhâm-Bính", id: "xung_pha_nham_binh" },
                        { text: "Đinh-Quý", id: "xung_pha_dinh_quy" },
                        { text: "Mậu-Giáp", id: "xung_pha_mau_giap" },
                        { text: "Kỷ-Ất", id: "xung_pha_ky_at" },
                        { text: "Canh-Bính", id: "xung_pha_canh_binh" },
                        { text: "Tân-Đinh", id: "xung_pha_tan_dinh" },
                        { text: "Nhâm-Mậu", id: "xung_pha_nham_mau" },
                        { text: "Quý-Kỷ", id: "xung_pha_quy_ky" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-yellow-100 ring-4 ring-yellow-400 border-2 border-red-600 shadow-lg scale-[1.02] animate-pulse text-red-955 font-black" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all duration-300`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 6. Thiên can - Tương Hợp */}
                <div id="tuong_hop" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "tuong_hop" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={6} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-955 font-black text-2xl w-1/3">
                          Thiên can
                        </td>
                        <td className="px-6 py-4 bg-[#c6efce] text-gray-955 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Tương Hợp
                        </td>
                      </tr>
                      {[
                        { text: "Giáp-kỷ", id: "tuong_hop_giap_ky" },
                        { text: "Ất-Canh", id: "tuong_hop_at_canh" },
                        { text: "Bính-Tân", id: "tuong_hop_binh_tan" },
                        { text: "Đinh-Nhâm", id: "tuong_hop_dinh_nham" },
                        { text: "Mậu-Quý", id: "tuong_hop_mau_quy" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-amber-100 shadow-inner text-red-955" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 7. Địa chi - Tam-Hợp */}
                <div id="tam_hop" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "tam_hop" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={5} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-955 font-black text-2xl w-1/3">
                          Địa chi
                        </td>
                        <td className="px-6 py-4 bg-[#c6efce] text-gray-955 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Tam-Hợp
                        </td>
                      </tr>
                      {[
                        { text: "Thân-Tí-THÌN", id: "tam_hop_than_ti_thin" },
                        { text: "Tỵ-Dậu-Sửu", id: "tam_hop_ty_dau_suu" },
                        { text: "Dần-Ngọ-Tuất", id: "tam_hop_dan_ngo_tuat" },
                        { text: "Hợi-Mão-Mùi", id: "tam_hop_hoi_mao_mui" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-amber-100 shadow-inner text-red-955" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 8. Địa chi - Lục-Hợp */}
                <div id="luc_hop" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "luc_hop" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={7} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-955 font-black text-2xl w-1/3">
                          Địa chi
                        </td>
                        <td className="px-6 py-4 bg-[#c6efce] text-gray-955 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Lục-Hợp
                        </td>
                      </tr>
                      {[
                        { text: "Tí-Sửu", id: "luc_hop_ti_suu" },
                        { text: "Hợi-Dần", id: "luc_hop_hoi_dan" },
                        { text: "Mão-Tuất", id: "luc_hop_mao_tuat" },
                        { text: "Thìn-Dậu", id: "luc_hop_thin_dau" },
                        { text: "Tỵ-Thân", id: "luc_hop_ty_than" },
                        { text: "Ngọ-Mùi", id: "luc_hop_ngo_mui" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-amber-100 shadow-inner text-red-955" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* 9. Địa chi - Hợp nhau */}
                <div id="hop_nhau" className={`overflow-x-auto border-2 rounded-lg shadow-md bg-white h-fit transition-all ${
                  searchedId === "hop_nhau" ? "border-red-600 ring-4 ring-red-200 bg-red-50" : "border-gray-900"
                }`}>
                  <table className="w-full text-center border-collapse text-xl font-bold">
                    <tbody>
                      <tr>
                        <td rowSpan={7} className="border-r-2 border-gray-900 px-4 py-8 bg-neutral-100 text-gray-950 font-black text-2xl w-1/3">
                          Địa chi
                        </td>
                        <td className="px-6 py-4 bg-[#c6efce] text-gray-955 font-black text-2xl sm:text-3xl border-b-2 border-gray-900">
                          Hợp nhau
                        </td>
                      </tr>
                      {[
                        { text: "Tí-Sửu", id: "hop_nhau_ti_suu" },
                        { text: "mẹo-Dậu", id: "hop_nhau_meo_dau" },
                        { text: "Mão-Tuất", id: "hop_nhau_mao_tuat" },
                        { text: "Thìn-Dậu", id: "hop_nhau_thin_dau" },
                        { text: "Tỵ-Thân", id: "hop_nhau_ty_than" },
                        { text: "Mùi-Ngọ", id: "hop_nhau_mui_ngo" }
                      ].map((item, index, arr) => {
                        const isMatch = searchedId === item.id;
                        return (
                          <tr
                            key={index}
                            id={item.id}
                            className={`${isMatch ? "bg-amber-100 shadow-inner text-red-955" : ""} ${
                              index !== arr.length - 1 ? "border-b-2 border-gray-900" : ""
                            } transition-all`}
                          >
                            <td className={`px-6 py-3.5 text-lg sm:text-xl font-black ${isMatch ? "text-red-900" : "text-gray-950"}`}>
                              {item.text}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>
          )}

          {activeTab !== "giờ sinh phạm" && activeTab !== "tháng sinh phạm" && activeTab !== "thiên can phạm" && activeTab !== "ngày sinh phạm" && activeTab !== "địa chi phạm" && (
            <div className="flex flex-col items-center text-center space-y-6 max-w-2xl mx-auto py-10">
              <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-800 shadow-inner">
                <Sparkles className="w-8 h-8 animate-pulse text-red-800" />
              </div>

              <div className="space-y-2.5">
                <h2 className="font-serif text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                  Không Gian Sáng Tạo: <span className="text-red-900 capitalize">{activeTab}</span>
                </h2>
                <p className="text-base text-gray-850 font-bold leading-relaxed">
                  Bạn có thể tự do chỉnh sửa tệp <code className="bg-neutral-100 text-red-700 px-1.5 py-0.5 rounded-sm font-mono text-xs sm:text-sm font-black">src/components/XemTuVi.tsx</code> để thiết lập, lập trình các ý tưởng và tính năng mới của mình cho danh mục này.
                </p>
              </div>

              <div className="w-full border-t border-dashed border-gray-300 my-5" />

              <div className="w-full text-left space-y-5">
                <h4 className="font-black text-base text-gray-950 uppercase tracking-wide flex items-center gap-2">
                  💡 Một số gợi ý ý tưởng bạn có thể tự phát triển:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-neutral-50 border-2 border-neutral-150 text-sm sm:text-base font-bold text-gray-900 leading-relaxed hover:border-red-350 hover:shadow-sm transition-all">
                    <strong>1. Biểu đồ trực quan:</strong> Thiết kế bản đồ sao cá nhân dựa trên các cung phạm phong thủy.
                  </div>
                  <div className="p-5 rounded-xl bg-neutral-50 border-2 border-neutral-150 text-sm sm:text-base font-bold text-gray-900 leading-relaxed hover:border-red-350 hover:shadow-sm transition-all">
                    <strong>2. Lời khuyên hàng tuần:</strong> Gợi ý các mẹo và hướng giải pháp cải vận, tăng sinh khí cát lành.
                  </div>
                  <div className="p-5 rounded-xl bg-neutral-50 border-2 border-neutral-150 text-sm sm:text-base font-bold text-gray-900 leading-relaxed hover:border-red-350 hover:shadow-sm transition-all">
                    <strong>3. Tương tác trực quan:</strong> Form tính toán chi tiết, chọn lọc theo thiên can, địa chi hay ngũ hành.
                  </div>
                  <div className="p-5 rounded-xl bg-neutral-50 border-2 border-neutral-150 text-sm sm:text-base font-bold text-gray-900 leading-relaxed hover:border-red-350 hover:shadow-sm transition-all">
                    <strong>4. Lịch cát hung:</strong> Xem ngày lành tháng tốt phù hợp riêng cho từng đương số theo bản mệnh.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
