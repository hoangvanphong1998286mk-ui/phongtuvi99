/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import AstrologyForm from "./components/AstrologyForm";
import AstrologyResult from "./components/AstrologyResult";
import HistoryList from "./components/HistoryList";
import XemTuVi from "./components/XemTuVi";
import { calculateCompatibility, CompatibilityResult, getYearAstrology } from "./utils/astrology";
import { HistoryItem } from "./types";
import { 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  Star, 
  Calendar, 
  Youtube, 
  Play, 
  Plus, 
  Trash2, 
  Pencil,
  ExternalLink, 
  MessageSquare, 
  PhoneCall, 
  ShoppingBag, 
  HeartPulse, 
  Info, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  X,
  RotateCcw,
  QrCode,
  Coins,
  BookOpen,
  FileText,
  Lock,
  Unlock,
  Settings,
  User,
  Copy,
  Check,
  RefreshCw,
  LogOut,
  Key,
  ShieldAlert
} from "lucide-react";

const DEFAULT_BOOKS = [
  {
    id: 1,
    title: "Sách Số Coi Tuổi Làm Nhà Và Dựng Vợ Gả Chồng",
    author: "Chiêm Tinh Gia Huỳnh Liên Tử",
    linkText: "Xem và tải tiểu truyện: Sách Số Coi Tuổi Làm Nhà Và Mộc Vợ Gả Chồng – Chiêm Tinh Gia Huỳnh Liên Tử",
    url: "https://drive.google.com/file/d/1RJqXe_yKi1F4Xl-e8PBYxMMv07E_EFAt/view"
  },
  {
    id: 2,
    title: "Cao Ly Đầu Hình - Trận số vợ chồng",
    author: "Sách Cổ Đông Phương",
    linkText: "Xem và tải: Cao Ly Đầu Hình",
    url: "https://drive.google.com/file/d/10iNBuL_uANt_zzB7AFCsJpvmujP5cGK7/view"
  },
  {
    id: 3,
    title: "Căn Duyên Tiền Định",
    author: "Dương Công Hầu",
    linkText: "Xem và tải: Căn Duyên Tiền Định - Dương Công Hầu.PDF",
    url: "https://fr.scribd.com/doc/130366161/C%C4%82N-DUYEN-TI%E1%BB%80N-%C4%90%E1%BB%8ANH"
  },
  {
    id: 4,
    title: "Diễn cầm Tam Thế Diễn nghĩa",
    author: "Viên Thiên Can",
    linkText: "Xem và tải MIỄN PHÍ: Tam Thế Diễn Cầm – Viên Thiên Can.PDF",
    url: "https://drive.google.com/file/d/1DJiN8_w5sDNOScVHjPmGGTT3omyNFhGI/view"
  },
  {
    id: 5,
    title: "Xem Sách Quẻ Chân Gà (Xem Giò Gà, Xem Chân Gà)",
    author: "Bảo Đường",
    linkText: "Xem và tải: Xem Quẻ Chân Gà (Xem Giò Gà, Xem Chân Gà) - Bảo Đường",
    url: "https://www.huyenhocvietnam.vn/upload/attach/hhvn2021723112337qvl8PC.pdf"
  },
  {
    id: 6,
    title: "Bí Bí Bí Quyết Bói Bài",
    author: "Sách Cổ Đông Phương",
    linkText: "Xem và tải Phủ Phủ: Bí Quyết Bói Bài",
    url: "https://drive.google.com/file/d/1-NH1BL7VjZwDsmpXKmKsfVVWAbz9ic4f/view"
  }
];

function decodeJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

const ASTROLOGY_HOURS = [
  {
    group: "THÁNG GIÊNG, THÁNG 9 - Giờ ban ngày",
    hours: [
      "đến 6 giờ 19 điểm là giờ Dần",
      "đến 8 giờ 19 điểm là giờ Mẹo",
      "đến 10 giờ 19 điểm là giờ Thìn",
      "đến 12 giờ 19 điểm là giờ Tỵ",
      "đến 2 giờ 19 điểm là giờ Ngọ",
      "đến 4 giờ 19 điểm là giờ Mùi"
    ]
  },
  {
    group: "THÁNG GIÊNG, THÁNG 9 - Giờ ban đêm",
    hours: [
      "đến 6 giờ 19 điểm là giờ Thân",
      "đến 8 giờ 19 điểm là giờ Dậu",
      "đến 10 giờ 19 điểm là giờ Tuất",
      "đến 12 giờ 19 điểm là giờ Hợi",
      "đến 2 giờ 19 điểm là giờ Tý",
      "đến 4 giờ 19 điểm là giờ Sửu"
    ]
  },
  {
    group: "THÁNG 2, THÁNG 8 - Giờ ban ngày",
    hours: [
      "đến 5 giờ 59 điểm là giờ Dần",
      "đến 7 giờ 59 điểm là giờ Mẹo",
      "đến 9 giờ 59 điểm là giờ Thìn",
      "đến 11 giờ 59 điểm là giờ Tỵ",
      "đến 1 giờ 59 điểm là giờ Ngọ",
      "đến 3 giờ 59 điểm là giờ Mùi"
    ]
  },
  {
    group: "THÁNG 2, THÁNG 8 - Giờ ban đêm",
    hours: [
      "đến 5 giờ 59 điểm là giờ Thân",
      "đến 7 giờ 59 điểm là giờ Dậu",
      "đến 9 giờ 59 điểm là giờ Tuất",
      "đến 11 giờ 59 điểm là giờ Hợi",
      "đến 1 giờ 59 điểm là giờ Tý",
      "đến 3 giờ 59 điểm là giờ Sửu"
    ]
  },
  {
    group: "THÁNG 3, THÁNG 7 - Giờ ban ngày",
    hours: [
      "đến 6 giờ 29 điểm là giờ Dần",
      "đến 8 giờ 29 điểm là giờ Mẹo",
      "đến 10 giờ 29 điểm là giờ Thìn",
      "đến 12 giờ 29 điểm là giờ Tỵ",
      "đến 2 giờ 29 điểm là giờ Ngọ",
      "đến 4 giờ 29 điểm là giờ Mùi"
    ]
  },
  {
    group: "THÁNG 3, THÁNG 7 - Giờ ban đêm",
    hours: [
      "đến 6 giờ 29 điểm là giờ Thân",
      "đến 8 giờ 29 điểm là giờ Dậu",
      "đến 10 giờ 29 điểm là giờ Tuất",
      "đến 12 giờ 29 điểm là giờ Hợi",
      "đến 2 giờ 29 điểm là giờ Tý",
      "đến 4 giờ 29 điểm là giờ Sửu"
    ]
  },
  {
    group: "THÁNG 4, THÁNG 6 - Giờ ban ngày",
    hours: [
      "đến 6 giờ 39 điểm là giờ Dần",
      "đến 8 giờ 39 điểm là giờ Mẹo",
      "đến 10 giờ 39 điểm là giờ Thìn",
      "đến 12 giờ 39 điểm là giờ Tỵ",
      "đến 2 giờ 39 điểm là giờ Ngọ",
      "đến 4 giờ 39 điểm là giờ Mùi"
    ]
  },
  {
    group: "THÁNG 4, THÁNG 6 - Giờ ban đêm",
    hours: [
      "đến 6 giờ 39 điểm là giờ Thân",
      "đến 8 giờ 39 điểm là giờ Dậu",
      "đến 10 giờ 39 điểm là giờ Tuất",
      "đến 12 giờ 39 điểm là giờ Hợi",
      "đến 2 giờ 39 điểm là giờ Tý",
      "đến 4 giờ 39 điểm là giờ Sửu"
    ]
  },
  {
    group: "THÁNG 5 - Giờ ban ngày",
    hours: [
      "đến 7 giờ 19 điểm là giờ Dần",
      "đến 9 giờ 19 điểm là giờ Mẹo",
      "đến 11 giờ 19 điểm là giờ Thìn",
      "đến 1 giờ 19 điểm là giờ Tỵ",
      "đến 3 giờ 19 điểm là giờ Ngọ",
      "đến 5 giờ 19 điểm là giờ Mùi"
    ]
  },
  {
    group: "THÁNG 5 - Giờ ban đêm",
    hours: [
      "đến 7 giờ 19 điểm là giờ Thân",
      "đến 9 giờ 19 điểm là giờ Dậu",
      "đến 11 giờ 19 điểm là giờ Tuất",
      "đến 1 giờ 19 điểm là giờ Hợi",
      "đến 3 giờ 19 điểm là giờ Tý",
      "đến 5 giờ 19 điểm là giờ Sửu"
    ]
  },
  {
    group: "THÁNG 11 - Giờ ban ngày",
    hours: [
      "đến 5 giờ 39 điểm là giờ Dần",
      "đến 7 giờ 39 điểm là giờ Mẹo",
      "đến 9 giờ 39 điểm là giờ Thìn",
      "đến 11 giờ 39 điểm là giờ Tỵ",
      "đến 1 giờ 39 điểm là giờ Ngọ",
      "đến 3 giờ 39 điểm là giờ Mùi"
    ]
  },
  {
    group: "THÁNG 11 - Giờ ban đêm",
    hours: [
      "đến 5 giờ 39 điểm là giờ Thân",
      "đến 7 giờ 39 điểm là giờ Dậu",
      "đến 9 giờ 39 điểm là giờ Tuất",
      "đến 11 giờ 39 điểm là giờ Hợi",
      "đến 1 giờ 39 điểm là giờ Tý",
      "đến 3 giờ 39 điểm là giờ Sửu"
    ]
  },
  {
    group: "THÁNG 10, THÁNG 12 - Giờ ban ngày",
    hours: [
      "đến 5 giờ 59 điểm là giờ Dần",
      "đến 7 giờ 59 điểm là giờ Mẹo",
      "đến 9 giờ 59 điểm là giờ Thìn",
      "đến 11 giờ 59 điểm là giờ Tỵ",
      "đến 1 giờ 59 điểm là giờ Ngọ",
      "đến 3 giờ 59 điểm là giờ Mùi"
    ]
  },
  {
    group: "THÁNG 10, THÁNG 12 - Giờ ban đêm",
    hours: [
      "đến 5 giờ 59 điểm là giờ Thân",
      "đến 7 giờ 59 điểm là giờ Dậu",
      "đến 9 giờ 59 điểm là giờ Tuất",
      "đến 11 giờ 59 điểm là giờ Hợi",
      "đến 1 giờ 59 điểm là giờ Tý",
      "đến 3 giờ 59 điểm là giờ Sửu"
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"xem_tuoi" | "xem_tu_vi">("xem_tuoi");
  const [activeMenuLabel, setActiveMenuLabel] = useState<string>("TRANG CHỦ");
  const [isTuViDropdownOpen, setIsTuViDropdownOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isCungTuoiModalOpen, setIsCungTuoiModalOpen] = useState(false);
  const [activeCungTuoiTab, setActiveCungTuoiTab] = useState<"Càn" | "Khảm" | "Cấn" | "Chấn" | "Tốn" | "Ly" | "Khôn">("Càn");
  const [selectedTuViOption, setSelectedTuViOption] = useState<string>("giờ sinh phạm");
  const [husbandName, setHusbandName] = useState("");
  const [wifeName, setWifeName] = useState("");
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Access Control states
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("tuvi_user_email") || "");
  const [userName, setUserName] = useState(() => localStorage.getItem("tuvi_user_name") || "");
  const [userPicture, setUserPicture] = useState(() => localStorage.getItem("tuvi_user_picture") || "");
  const [isAccessApproved, setIsAccessApproved] = useState(false);
  
  // Booking Form states
  const [bookingHusbandYear, setBookingHusbandYear] = useState(1996);
  const [bookingWifeYear, setBookingWifeYear] = useState(1998);
  const [bookingHusbandHour, setBookingHusbandHour] = useState("đến 6 giờ 19 điểm là giờ Dần");
  const [bookingWifeHour, setBookingWifeHour] = useState("đến 6 giờ 19 điểm là giờ Dần");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingName, setBookingName] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [bookingStep, setBookingStep] = useState<"form" | "payment" | "success">("form");
  const [copiedBooking, setCopiedBooking] = useState(false);

  const [bankDetails, setBankDetails] = useState({
    bankId: "MB",
    accountNo: "0359024580",
    accountName: "HOANG VAN PHONG",
    memoPrefix: "Gieo duyen Tu vi"
  });
  const [adminAccessData, setAdminAccessData] = useState<any>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [newApproveEmail, setNewApproveEmail] = useState("");
  const [editBankDetails, setEditBankDetails] = useState({
    bankId: "MB",
    accountNo: "0359024580",
    accountName: "HOANG VAN PHONG",
    memoPrefix: "Gieo duyen Tu vi"
  });
  const [manualEmailInput, setManualEmailInput] = useState("");
  const [isAccessLoading, setIsAccessLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldName: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  // Sync access status with server
  const fetchAccessConfig = async (emailToCheck: string) => {
    if (!emailToCheck) {
      setIsAccessApproved(false);
      return;
    }
    setIsAccessLoading(true);
    try {
      const res = await fetch(`/api/access/config?email=${encodeURIComponent(emailToCheck.toLowerCase().trim())}`);
      if (res.ok) {
        const data = await res.json();
        setIsAccessApproved(data.isApproved);
        if (data.bankDetails) {
          setBankDetails(data.bankDetails);
          setEditBankDetails(data.bankDetails);
        }
      }
    } catch (e) {
      console.error("Error fetching access config:", e);
    } finally {
      setIsAccessLoading(false);
    }
  };

  useEffect(() => {
    fetchAccessConfig(userEmail);
  }, [userEmail]);

  // Fetch admin data if logged in as the admin
  const fetchAdminData = async () => {
    if (userEmail.toLowerCase().trim() !== "hoangvanphong1998.286mk@gmail.com") {
      return;
    }
    try {
      const res = await fetch(`/api/access/admin/data?requester=${encodeURIComponent(userEmail.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setAdminAccessData(data);
      }
    } catch (e) {
      console.error("Error fetching admin data:", e);
    }
  };

  useEffect(() => {
    if (userEmail.toLowerCase().trim() === "hoangvanphong1998.286mk@gmail.com") {
      fetchAdminData();
    }
  }, [userEmail]);

  // Google Login initialize
  useEffect(() => {
    const initGoogleGSI = () => {
      if ((window as any).google && (window as any).google.accounts) {
        (window as any).google.accounts.id.initialize({
          client_id: "898565111100-mockid.apps.googleusercontent.com",
          callback: (response: any) => {
            const payload = decodeJwt(response.credential);
            if (payload && payload.email) {
              const email = payload.email.toLowerCase().trim();
              setUserEmail(email);
              setUserName(payload.name || "");
              setUserPicture(payload.picture || "");
              localStorage.setItem("tuvi_user_email", email);
              localStorage.setItem("tuvi_user_name", payload.name || "");
              localStorage.setItem("tuvi_user_picture", payload.picture || "");
            }
          }
        });
        
        const btnContainer = document.getElementById("google-signin-btn");
        if (btnContainer) {
          (window as any).google.accounts.id.renderButton(
            btnContainer,
            { theme: "outline", size: "large", text: "signin_with", width: "100%" }
          );
        }
      }
    };

    const interval = setInterval(() => {
      if ((window as any).google && (window as any).google.accounts) {
        initGoogleGSI();
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Books states
  const [books, setBooks] = useState<any[]>([]);
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);
  const [isEditBookOpen, setIsEditBookOpen] = useState(false);
  const [editingBookId, setEditingBookId] = useState<number | null>(null);

  // Book fields
  const [bookTitle, setBookTitle] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [bookLinkText, setBookLinkText] = useState("");
  const [bookUrl, setBookUrl] = useState("");

  // YouTube states
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [videoCategory, setVideoCategory] = useState<string>("Tất cả");
  const [youtubeVideos, setYoutubeVideos] = useState<any[]>([]);
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newVideoTitle, setNewVideoTitle] = useState("");
  const [newVideoCategory, setNewVideoCategory] = useState("Xem tuổi vợ chồng");
  const [isAddVideoOpen, setIsAddVideoOpen] = useState(false);

// Edit Video states
  const [isEditVideoOpen, setIsEditVideoOpen] = useState(false);
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [editVideoTitle, setEditVideoTitle] = useState("");
  const [editVideoUrl, setEditVideoUrl] = useState("");
  const [editVideoCategory, setEditVideoCategory] = useState("Xem tuổi vợ chồng");
  const [editVideoDuration, setEditVideoDuration] = useState("");
  const [editVideoViews, setEditVideoViews] = useState("");

  // Featured Video states
  const [featuredVideo, setFeaturedVideo] = useState<any>({
    id: "70oOa-gCjO8",
    title: "Cách Tra Giờ Sinh Phạm Đới Giờ, Quan Sát, Diêm Vương & Hóa Giải Bản Mệnh Chi Tiết",
    description: "Luận giải cổ thư chỉ rõ các cung giờ phạm của trẻ em và người lớn, cách lập đàn dâng sớ hóa giải tại nhà đơn giản, giúp bổ trợ vận số bình an cho cả gia đình. Đừng quên bấm Đăng ký kênh để theo dõi toàn bộ video mới nhất.",
    channelLink: "https://www.youtube.com/channel/UCJTyhRxRyokbhMjQeEgKrog",
    channelName: "UCJTyhRxRyokbhMjQeEgKrog"
  });
  const [isEditFeaturedOpen, setIsEditFeaturedOpen] = useState(false);
  const [editFeaturedTitle, setEditFeaturedTitle] = useState("");
  const [editFeaturedUrl, setEditFeaturedUrl] = useState("");
  const [editFeaturedDescription, setEditFeaturedDescription] = useState("");
  const [editFeaturedChannelLink, setEditFeaturedChannelLink] = useState("");
  const [editFeaturedChannelName, setEditFeaturedChannelName] = useState("");

  // Lunar wedding calendar state
  const [selectedWeddingMonth, setSelectedWeddingMonth] = useState<number>(1);

  // Products states for "Mua Thuốc Nam"
  const DEFAULT_PRODUCTS = [
    {
      id: "1",
      title: "Thuốc Thảo Dược Đặc Trị Dạ Dày & Tá Tràng",
      price: "290,000 đ / hộp",
      treats: "Trào ngược dạ dày, viêm loét hang vị, ợ hơi chua, diệt vi khuẩn HP.",
      ingredients: "Lá khôi tía, Bồ công anh, Khổ sâm, Dạ cẩm, Nghệ đen bồi bổ vị quản.",
      usage: "Uống ngày 2 lần trước bữa ăn 30 phút. Kiêng đồ cay nóng, chất kích thích.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: "2",
      title: "Cao Thảo Dược Tiêu Búi Trĩ Nội & Trĩ Ngoại",
      price: "380,000 đ / hũ",
      treats: "Chữa trĩ nội trĩ ngoại độ 1-2-3, đại tiện ra máu, đau rát hậu môn.",
      ingredients: "Rấp cá, Huyết dụ, Kim ngân hoa, Thăng ma, Chỉ xác bí truyền tiêu độc.",
      usage: "Uống đều đặn mỗi ngày kết hợp bôi thảo dược làm co rút búi trĩ tự nhiên.",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: "3",
      title: "Thảo Dược Bồi Bổ Thận Khí & Tráng Dương",
      price: "450,000 đ / liệu trình",
      treats: "Thận yếu, đau lưng mỏi gối, tiểu đêm nhiều lần, suy giảm sinh lực nam.",
      ingredients: "Dâm dương hoắc, Nhục thung dung, Ba kích thiên, Sâm cau, Đỗ trọng.",
      usage: "Pha nước ấm uống hàng ngày hoặc ngâm rượu bồi bổ nguyên khí gân cốt cực mạnh.",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: "4",
      title: "Thảo Dược Hỗ Trợ Vô Sinh Hiếm Muộn Nữ Giới",
      price: "550,000 đ / liệu trình",
      treats: "Ấm tử cung, điều hòa kinh nguyệt, bồi bổ buồng trứng, tăng khả năng thụ thai.",
      ingredients: "Đương quy, Thục địa, Bạch thược, Xuyên khung, Hương phụ, Ích mẫu.",
      usage: "Uống liên tục vào các ngày chu kỳ để bổ huyết điều kinh, chuẩn bị niêm mạc.",
      image: "https://images.unsplash.com/photo-1515516969-d4008cc6241a?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: "5",
      title: "Trà Thảo Dược Định Tâm & Ôn Định Tim Mạch",
      price: "320,000 đ / hộp",
      treats: "Rối loạn nhịp tim, hồi hộp lo âu, mất ngủ kinh niên, suy nhược thần kinh.",
      ingredients: "Liên tâm, Toan táo nhân sao, Long nhãn, Lạc tiên, Lá vông nem bảo mạch.",
      usage: "Hãm như trà uống trước khi đi ngủ 1 tiếng giúp an thần dễ ngủ, tim đập ôn hòa.",
      image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const [products, setProducts] = useState<any[]>(() => {
    const saved = localStorage.getItem("thuoc_nam_products");
    return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
  });

  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState({
    title: "",
    price: "",
    treats: "",
    ingredients: "",
    usage: "",
    image: ""
  });

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      const updated = products.map((p) => (p.id === editingProduct.id ? { ...editingProduct } : p));
      setProducts(updated);
      localStorage.setItem("thuoc_nam_products", JSON.stringify(updated));
      setEditingProduct(null);
    } else if (isAddingProduct) {
      const newProduct = {
        id: Date.now().toString(),
        ...productForm
      };
      const updated = [...products, newProduct];
      setProducts(updated);
      localStorage.setItem("thuoc_nam_products", JSON.stringify(updated));
      setIsAddingProduct(false);
      setProductForm({ title: "", price: "", treats: "", ingredients: "", usage: "", image: "" });
    }
  };

  const handleDeleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem("thuoc_nam_products", JSON.stringify(updated));
  };

  const handleResetProducts = () => {
    setProducts(DEFAULT_PRODUCTS);
    localStorage.setItem("thuoc_nam_products", JSON.stringify(DEFAULT_PRODUCTS));
  };

  const DEFAULT_VIDEOS = [
    {
      id: "70oOa-gCjO8",
      title: "Cách Tra Giờ Sinh Phạm Đới Giờ, Quan Sát, Diêm Vương & Cách Hóa Giải Chi Tiết",
      category: "Giờ sinh phạm",
      duration: "18:30",
      views: "12,450 lượt xem",
      thumbnail: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: "n1R6fVnI2A0",
      title: "Bí Truyền Cân Xương Tính Số - Tra Cứu Số Mệnh Giàu Nghèo Sang Hèn",
      category: "Cân xương tính số",
      duration: "22:10",
      views: "8,920 lượt xem",
      thumbnail: "https://images.unsplash.com/photo-1515516969-d4008cc6241a?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: "EwOq3L2V0iM",
      title: "Luận Giải Chi Tiết Xem Tuổi Vợ Chồng Theo Diễn Cầm Tam Thế Từ Sách Cổ",
      category: "Xem tuổi vợ chồng",
      duration: "15:45",
      views: "6,150 lượt xem",
      thumbnail: "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: "T7w_A8vB9C0",
      title: "Hóa Giải Điềm Hung Tuyệt Mệnh, Ngũ Quỷ Trong Hôn Nhân Để Gia Đình Bình An",
      category: "Hóa giải xung khắc",
      duration: "20:15",
      views: "4,580 lượt xem",
      thumbnail: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: "V8zP7mQ6rW4",
      title: "Hướng Dẫn Chọn Ngày Cưới Hỏi Cát Tường - Tránh Hạn Kim Lâu & Tam Tai Cô Dâu",
      category: "Xem ngày cưới hỏi",
      duration: "14:20",
      views: "3,820 lượt xem",
      thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: "M9p_L8kN7j6",
      title: "Bài Thuốc Đông Y Truyền Thống Chữa Dạ Dày, Đại Tràng & Trĩ Nội Trĩ Ngoại Hiệu Quả",
      category: "Mua thuốc nam",
      duration: "28:40",
      views: "5,290 lượt xem",
      thumbnail: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400",
    }
  ];

  // Helper to sync YouTube videos and featured video data to the backend
  const saveYoutubeDataToServer = async (updatedFeatured: any, updatedVideos: any[]) => {
    try {
      await fetch("/api/youtube-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          featuredVideo: updatedFeatured,
          youtubeVideos: updatedVideos
        })
      });
    } catch (e) {
      console.error("Failed to sync youtube data with server", e);
    }
  };

  // Load history and YouTube data on mount
  useEffect(() => {
    const saved = localStorage.getItem("xem_tuoi_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    // Load from server first so shared users see everything
    const fetchYoutubeData = async () => {
      try {
        const res = await fetch("/api/youtube-data");
        const serverData = await res.json();
        
        let loadedVideos = DEFAULT_VIDEOS;
        let loadedFeatured: any = {
          id: "70oOa-gCjO8",
          title: "Cách Tra Giờ Sinh Phạm Đới Giờ, Quan Sát, Diêm Vương & Hóa Giải Bản Mệnh Chi Tiết",
          description: "Luận giải cổ thư chỉ rõ các cung giờ phạm của trẻ em và người lớn, cách lập đàn dâng sớ hóa giải tại nhà đơn giản, giúp bổ trợ vận số bình an cho cả gia đình. Đừng quên bấm Đăng ký kênh để theo dõi toàn bộ video mới nhất.",
          channelLink: "https://www.youtube.com/channel/UCJTyhRxRyokbhMjQeEgKrog",
          channelName: "UCJTyhRxRyokbhMjQeEgKrog"
        };

        let needsSync = false;

        // 1. Handle Youtube Videos List
        if (serverData && serverData.youtubeVideos !== null && serverData.youtubeVideos !== undefined) {
          loadedVideos = serverData.youtubeVideos;
          localStorage.setItem("custom_youtube_videos_v3", JSON.stringify(loadedVideos));
        } else {
          // If server has no data yet, check local storage
          const savedVideos = localStorage.getItem("custom_youtube_videos_v3");
          if (savedVideos) {
            try {
              loadedVideos = JSON.parse(savedVideos);
              needsSync = true;
            } catch (e) {
              loadedVideos = DEFAULT_VIDEOS;
            }
          } else {
            loadedVideos = DEFAULT_VIDEOS;
            needsSync = true;
          }
        }
        setYoutubeVideos(loadedVideos);

        // 2. Handle Featured Video
        if (serverData && serverData.hasOwnProperty("featuredVideo") && serverData.featuredVideo !== undefined) {
          loadedFeatured = serverData.featuredVideo;
          localStorage.setItem("custom_featured_video_v1", loadedFeatured === null ? "null" : JSON.stringify(loadedFeatured));
        } else {
          // Check local storage if server has no data
          const savedFeatured = localStorage.getItem("custom_featured_video_v1");
          if (savedFeatured) {
            try {
              if (savedFeatured === "null") {
                loadedFeatured = null;
              } else {
                loadedFeatured = JSON.parse(savedFeatured);
              }
              needsSync = true;
            } catch (e) {
              // keep default
            }
          } else {
            needsSync = true;
          }
        }
        setFeaturedVideo(loadedFeatured);

        // If server was empty but we found client data, sync it to server so everyone sees it!
        if (needsSync) {
          await fetch("/api/youtube-data", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              featuredVideo: loadedFeatured,
              youtubeVideos: loadedVideos
            })
          });
        }

      } catch (error) {
        console.error("Failed to load youtube data from server, using local storage", error);
        // Fallback to local storage if API fails
        const savedVideos = localStorage.getItem("custom_youtube_videos_v3");
        if (savedVideos) {
          try {
            setYoutubeVideos(JSON.parse(savedVideos));
          } catch (e) {
            setYoutubeVideos(DEFAULT_VIDEOS);
          }
        } else {
          setYoutubeVideos(DEFAULT_VIDEOS);
        }

        const savedFeatured = localStorage.getItem("custom_featured_video_v1");
        if (savedFeatured) {
          try {
            if (savedFeatured === "null") {
              setFeaturedVideo(null);
            } else {
              setFeaturedVideo(JSON.parse(savedFeatured));
            }
          } catch (e) {
            // keep state default
          }
        }
      }
    };

    fetchYoutubeData();
  }, []);

  // Load ancient books on mount
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch("/api/ancient-books");
        const serverData = await res.json();
        if (serverData && Array.isArray(serverData)) {
          setBooks(serverData);
          localStorage.setItem("custom_ancient_books_v1", JSON.stringify(serverData));
        } else {
          const savedBooks = localStorage.getItem("custom_ancient_books_v1");
          if (savedBooks) {
            try {
              const parsed = JSON.parse(savedBooks);
              setBooks(parsed);
              await fetch("/api/ancient-books", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ books: parsed })
              });
            } catch (e) {
              setBooks(DEFAULT_BOOKS);
            }
          } else {
            setBooks(DEFAULT_BOOKS);
            await fetch("/api/ancient-books", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ books: DEFAULT_BOOKS })
            });
          }
        }
      } catch (error) {
        console.error("Failed to load books from server, using local storage", error);
        const savedBooks = localStorage.getItem("custom_ancient_books_v1");
        if (savedBooks) {
          try {
            setBooks(JSON.parse(savedBooks));
          } catch (e) {
            setBooks(DEFAULT_BOOKS);
          }
        } else {
          setBooks(DEFAULT_BOOKS);
        }
      }
    };
    fetchBooks();
  }, []);

  const saveBooksData = async (updatedBooks: any[]) => {
    setBooks(updatedBooks);
    localStorage.setItem("custom_ancient_books_v1", JSON.stringify(updatedBooks));
    try {
      await fetch("/api/ancient-books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ books: updatedBooks })
      });
    } catch (e) {
      console.error("Failed to sync books with server", e);
    }
  };

  const handleAddBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !bookUrl.trim()) return;

    const newBook = {
      id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
      title: bookTitle.trim(),
      author: bookAuthor.trim(),
      linkText: bookLinkText.trim() || `Xem và tải: ${bookTitle.trim()}`,
      url: bookUrl.trim()
    };

    const updated = [...books, newBook];
    saveBooksData(updated);
    setIsAddBookOpen(false);

    setBookTitle("");
    setBookAuthor("");
    setBookLinkText("");
    setBookUrl("");
  };

  const handleOpenEditBook = (book: any) => {
    setEditingBookId(book.id);
    setBookTitle(book.title);
    setBookAuthor(book.author || "");
    setBookLinkText(book.linkText || "");
    setBookUrl(book.url);
    setIsEditBookOpen(true);
  };

  const handleSaveEditBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !bookUrl.trim() || editingBookId === null) return;

    const updated = books.map(b => {
      if (b.id === editingBookId) {
        return {
          ...b,
          title: bookTitle.trim(),
          author: bookAuthor.trim(),
          linkText: bookLinkText.trim() || `Xem và tải: ${bookTitle.trim()}`,
          url: bookUrl.trim()
        };
      }
      return b;
    });

    saveBooksData(updated);
    setIsEditBookOpen(false);
    setEditingBookId(null);

    setBookTitle("");
    setBookAuthor("");
    setBookLinkText("");
    setBookUrl("");
  };

  const handleDeleteBook = (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa cuốn sách cổ này?")) {
      const updated = books.filter(b => b.id !== id);
      saveBooksData(updated);
    }
  };

  const handleOpenEditFeatured = () => {
    if (featuredVideo) {
      setEditFeaturedTitle(featuredVideo.title);
      setEditFeaturedUrl(`https://www.youtube.com/watch?v=${featuredVideo.id}`);
      setEditFeaturedDescription(featuredVideo.description);
      setEditFeaturedChannelLink(featuredVideo.channelLink || "");
      setEditFeaturedChannelName(featuredVideo.channelName || "");
    } else {
      setEditFeaturedTitle("");
      setEditFeaturedUrl("");
      setEditFeaturedDescription("");
      setEditFeaturedChannelLink("");
      setEditFeaturedChannelName("");
    }
    setIsEditFeaturedOpen(true);
  };

  const handleSaveEditFeatured = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editFeaturedTitle.trim() || !editFeaturedUrl.trim()) return;

    // Extract ID from youtube URL
    let videoId = "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = editFeaturedUrl.match(regExp);
    if (match && match[2].length === 11) {
      videoId = match[2];
    } else {
      videoId = editFeaturedUrl.trim();
    }

    if (!videoId || videoId.length !== 11) {
      alert("Đường dẫn hoặc mã ID YouTube không hợp lệ! Vui lòng nhập link đúng định dạng (11 ký tự mã video).");
      return;
    }

    const updated = {
      id: videoId,
      title: editFeaturedTitle,
      description: editFeaturedDescription,
      channelLink: editFeaturedChannelLink || "https://www.youtube.com/channel/UCJTyhRxRyokbhMjQeEgKrog",
      channelName: editFeaturedChannelName || "UCJTyhRxRyokbhMjQeEgKrog"
    };

    setFeaturedVideo(updated);
    localStorage.setItem("custom_featured_video_v1", JSON.stringify(updated));
    saveYoutubeDataToServer(updated, youtubeVideos);
    setIsEditFeaturedOpen(false);
  };

  const handleDeleteFeatured = () => {
    if (confirm("Bạn có chắc chắn muốn xóa video nổi bật này?")) {
      setFeaturedVideo(null);
      localStorage.setItem("custom_featured_video_v1", "null");
      saveYoutubeDataToServer(null, youtubeVideos);
    }
  };

  const handleRestoreDefaultFeatured = () => {
    const defaultFeatured = {
      id: "70oOa-gCjO8",
      title: "Cách Tra Giờ Sinh Phạm Đới Giờ, Quan Sát, Diêm Vương & Hóa Giải Bản Mệnh Chi Tiết",
      description: "Luận giải cổ thư chỉ rõ các cung giờ phạm của trẻ em và người lớn, cách lập đàn dâng sớ hóa giải tại nhà đơn giản, giúp bổ trợ vận số bình an cho cả gia đình. Đừng quên bấm Đăng ký kênh để theo dõi toàn bộ video mới nhất.",
      channelLink: "https://www.youtube.com/channel/UCJTyhRxRyokbhMjQeEgKrog",
      channelName: "UCJTyhRxRyokbhMjQeEgKrog"
    };
    setFeaturedVideo(defaultFeatured);
    localStorage.setItem("custom_featured_video_v1", JSON.stringify(defaultFeatured));
    saveYoutubeDataToServer(defaultFeatured, youtubeVideos);
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVideoTitle.trim() || !newVideoUrl.trim()) return;

    // Extract ID from youtube URL
    let videoId = "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = newVideoUrl.match(regExp);
    if (match && match[2].length === 11) {
      videoId = match[2];
    } else {
      videoId = newVideoUrl.trim();
    }

    if (!videoId || videoId.length !== 11) {
      alert("Đường dẫn hoặc mã ID YouTube không hợp lệ! Vui lòng nhập link đúng định dạng (11 ký tự mã video).");
      return;
    }

    const newVideo = {
      id: videoId,
      title: newVideoTitle,
      category: newVideoCategory,
      duration: "Tự do",
      views: "Mới đăng",
      thumbnail: `https://img.youtube.com/vi/${videoId}/0.jpg`
    };

    const updated = [newVideo, ...youtubeVideos];
    setYoutubeVideos(updated);
    localStorage.setItem("custom_youtube_videos_v3", JSON.stringify(updated));
    saveYoutubeDataToServer(featuredVideo, updated);
    setNewVideoTitle("");
    setNewVideoUrl("");
    setIsAddVideoOpen(false);
  };

  const handleDeleteVideo = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa video này khỏi danh sách?")) {
      const updated = youtubeVideos.filter(v => v.id !== id);
      setYoutubeVideos(updated);
      localStorage.setItem("custom_youtube_videos_v3", JSON.stringify(updated));
      saveYoutubeDataToServer(featuredVideo, updated);
    }
  };

  const handleOpenEditVideo = (video: any) => {
    setEditingVideoId(video.id);
    setEditVideoTitle(video.title);
    setEditVideoUrl(`https://www.youtube.com/watch?v=${video.id}`);
    setEditVideoCategory(video.category);
    setEditVideoDuration(video.duration || "Tự do");
    setEditVideoViews(video.views || "Mới đăng");
    setIsEditVideoOpen(true);
  };

  const handleSaveEditVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideoId || !editVideoTitle.trim() || !editVideoUrl.trim()) return;

    // Extract ID from youtube URL
    let videoId = "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = editVideoUrl.match(regExp);
    if (match && match[2].length === 11) {
      videoId = match[2];
    } else {
      videoId = editVideoUrl.trim();
    }

    if (!videoId || videoId.length !== 11) {
      alert("Đường dẫn hoặc mã ID YouTube không hợp lệ! Vui lòng nhập link đúng định dạng (11 ký tự mã video).");
      return;
    }

    const updated = youtubeVideos.map(v => {
      if (v.id === editingVideoId) {
        return {
          ...v,
          id: videoId,
          title: editVideoTitle,
          category: editVideoCategory,
          duration: editVideoDuration,
          views: editVideoViews,
          thumbnail: `https://img.youtube.com/vi/${videoId}/0.jpg`
        };
      }
      return v;
    });

    setYoutubeVideos(updated);
    localStorage.setItem("custom_youtube_videos_v3", JSON.stringify(updated));
    saveYoutubeDataToServer(featuredVideo, updated);
    setIsEditVideoOpen(false);
    setEditingVideoId(null);
  };

  // Save history helper
  const saveHistory = (newHistory: HistoryItem[]) => {
    setHistory(newHistory);
    localStorage.setItem("xem_tuoi_history", JSON.stringify(newHistory));
  };

  const handleFormSubmit = (data: {
    husbandName: string;
    husbandYear: number;
    wifeName: string;
    wifeYear: number;
  }) => {
    setIsLoading(true);
    setHusbandName(data.husbandName);
    setWifeName(data.wifeName);

    // Calculate compatibility
    const compResult = calculateCompatibility(
      data.husbandName,
      data.husbandYear,
      data.wifeName,
      data.wifeYear
    );

    // Save to history
    const newItem: HistoryItem = {
      id: crypto.randomUUID(),
      husbandName: data.husbandName,
      husbandYear: data.husbandYear,
      wifeName: data.wifeName,
      wifeYear: data.wifeYear,
      timestamp: new Date().toLocaleDateString("vi-VN"),
      result: compResult,
    };

    const updatedHistory = [newItem, ...history.filter(h => 
      !(h.husbandName === data.husbandName && 
        h.husbandYear === data.husbandYear && 
        h.wifeName === data.wifeName && 
        h.wifeYear === data.wifeYear)
    )].slice(0, 15); // Limit to top 15 entries

    saveHistory(updatedHistory);
    setResult(compResult);
    setIsLoading(false);
    setIsBookModalOpen(true);
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setHusbandName(item.husbandName);
    setWifeName(item.wifeName);
    setResult(item.result);
  };

  const handleDeleteHistory = (id: string) => {
    const filtered = history.filter((h) => h.id !== id);
    saveHistory(filtered);
  };

  const handleClearAllHistory = () => {
    if (confirm("Bạn có chắc chắn muốn xóa tất cả lịch sử luận giải?")) {
      saveHistory([]);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between font-sans selection:bg-red-200">
      <style>{`
        @keyframes blink-text {
          0%, 100% { opacity: 1; filter: brightness(1.2) drop-shadow(0 0 4px rgba(253, 224, 71, 0.6)); }
          50% { opacity: 0.3; filter: brightness(0.85); }
        }
        .animate-text-blink {
          animation: blink-text 1.2s infinite;
        }
      `}</style>
      <div className="w-full">
        {/* Banner / Header */}
        <Header userEmail={userEmail} />

        {/* Tab Navigation Bar */}
        <div className="w-full bg-gradient-to-r from-red-950 via-red-800 to-red-950 border-t-2 border-[#bf9000] border-b-2 border-[#bf9000] shadow-md relative z-10 py-3.5 px-4">
          {/* Backdrop overlay to close dropdown */}
          {isTuViDropdownOpen && (
            <div className="fixed inset-0 z-40 cursor-default" onClick={() => setIsTuViDropdownOpen(false)} />
          )}

          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-6 flex-nowrap relative z-50">
            {/* Yin-Yang symbol container with Bank QR trigger on the left */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Bank QR Code trigger with 2-line flashing layout requested by user */}
              <button
                onClick={() => setIsQrModalOpen(true)}
                className="bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-400 hover:to-amber-400 text-black px-2.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer border border-yellow-300 relative group shrink-0"
                title="Quét mã gieo duyên chuyển khoản"
              >
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <QrCode className="w-4 h-4 shrink-0 text-black" />
                <div className="flex flex-col items-start leading-none text-left animate-text-blink">
                  <span className="font-extrabold text-[9px] sm:text-[10px] tracking-tight uppercase">QUÉT MÃ</span>
                  <span className="font-extrabold text-[9px] tracking-tight uppercase text-red-950">GIEO DUYÊN</span>
                </div>
              </button>

              <div className="relative w-11 h-11 rounded-full overflow-hidden bg-gradient-to-br from-red-950 to-red-900 border border-yellow-400/40 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] flex items-center justify-center animate-[pulse_3s_infinite] shrink-0">
                <svg viewBox="0 0 100 100" className="w-9 h-9 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] animate-[spin_40s_linear_infinite]">
                  <circle cx="50" cy="50" r="48" fill="#ffffff" stroke="#bf9000" strokeWidth="1" />
                  <path d="M 50 2 A 24 24 0 0 0 50 50 A 24 24 0 0 1 50 98 A 48 48 0 0 0 50 2 Z" fill="#000000" />
                  <circle cx="50" cy="26" r="8" fill="#ffffff" />
                  <circle cx="50" cy="74" r="8" fill="#000000" />
                </svg>
              </div>
            </div>

            {/* Menu Items */}
            <div className="flex-1 min-w-0 flex items-center justify-start gap-3 sm:gap-6 md:gap-8 overflow-x-auto scrollbar-none flex-nowrap py-1 pl-2">
              {[
                { label: "TRANG CHỦ", tab: "xem_tuoi" },
                { label: "XEM TỬ VI", tab: "xem_tu_vi" },
                { label: "XEM TUỔI VỢ CHỒNG", tab: "xem_tuoi" },
                { label: "MUA THUỐC NAM", tab: "xem_tuoi" },
                { label: "ĐẶT LỊCH XEM TỬ VI", tab: "xem_tu_vi" },
                { label: "XEM NGÀY CƯỚI HỎI", tab: "xem_tuoi" },
                { label: "TỬ VI", tab: "xem_tu_vi" },
              ].map((item, idx) => {
                const isActive = activeMenuLabel === item.label;
                return (
                  <div key={idx} className="relative shrink-0">
                    <button
                      onClick={() => {
                        if (item.label === "XEM TỬ VI") {
                          setIsTuViDropdownOpen(!isTuViDropdownOpen);
                        } else {
                          setIsTuViDropdownOpen(false);
                        }
                        setActiveMenuLabel(item.label);
                        setActiveTab(item.tab as "xem_tuoi" | "xem_tu_vi");
                        if (item.tab === "xem_tuoi") {
                          setResult(null); // Reset result when switching back to form
                        }
                      }}
                      className={`text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center gap-1 hover:text-white ${
                        isActive
                          ? "text-white underline decoration-yellow-400 decoration-2 underline-offset-4 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                          : "text-yellow-300 hover:scale-105"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.label === "XEM TỬ VI" && <span className="text-[10px] text-yellow-400">▼</span>}
                    </button>

                    {item.label === "XEM TỬ VI" && isTuViDropdownOpen && (
                      <div className="absolute left-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-2xl py-1 z-50 overflow-hidden divide-y divide-gray-100 animate-fade-in">
                        {[
                          "Tử vi 2026",
                          "Tử vi hàng ngày",
                          "Tử vi theo năm",
                          "Tử vi trọn đời",
                          "Tử vi 12 con giáp",
                          "Lập lá số tứ trụ",
                          "Cân xương tính số",
                          "Thống kê cân xương"
                        ].map((subOpt, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTuViOption(subOpt === "Cân xương tính số" ? "Cân xương tính số" : "giờ sinh phạm");
                              setActiveMenuLabel("XEM TỬ VI");
                              setActiveTab("xem_tu_vi");
                              setIsTuViDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-3 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-neutral-50 hover:text-red-800 transition-all cursor-pointer"
                          >
                            <span>{subOpt}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Workspace Container */}
        <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
          {activeTab === "xem_tu_vi" ? (
            activeMenuLabel === "ĐẶT LỊCH XEM TỬ VI" ? (
              bookingStep === "payment" ? (
                <div className="bg-[#fcfbf7] rounded-3xl p-6 sm:p-10 border-2 border-amber-200/80 shadow-lg text-neutral-900 space-y-6 animate-fade-in relative overflow-hidden max-w-xl mx-auto text-center">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-800 via-amber-500 to-red-800" />
                  
                  <div className="space-y-2">
                    <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 shadow-sm mx-auto">
                      <Coins className="w-6 h-6 text-amber-700 animate-bounce" />
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-black text-gray-950 tracking-tight uppercase">
                      QUÉT MÃ GIEO DUYÊN
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                      Quý bản mệnh vui lòng quét mã QR dưới đây bằng ứng dụng Ngân hàng để chuyển khoản thanh toán số tiền <strong className="text-red-900">20.000 đồng</strong> gieo duyên đặt lịch.
                    </p>
                  </div>

                  {/* QR code and bank info */}
                  <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm max-w-sm mx-auto space-y-4">
                    <div className="bg-stone-50 p-2 rounded-xl border border-stone-100 flex flex-col items-center justify-center aspect-square max-w-[240px] mx-auto w-full relative">
                      <img 
                        src={`https://img.vietqr.io/image/MB-0359024580-compact2.jpg?amount=20000&addInfo=${encodeURIComponent("DAT LICH " + bookingId + " " + bookingPhone)}&accountName=HOANG%20VAN%20PHONG`}
                        alt="Mã QR Chuyển khoản MB Bank gieo duyên"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>

                    <div className="text-left text-xs space-y-2 border-t border-stone-100 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500">Ngân hàng:</span>
                        <span className="font-bold text-stone-800">MB Bank (Ngân hàng Quân Đội)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500">Chủ tài khoản:</span>
                        <span className="font-bold text-stone-800 uppercase">HOANG VAN PHONG</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500">Số tài khoản:</span>
                        <span className="font-mono font-bold text-red-900 text-sm">0359024580</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500">Số tiền:</span>
                        <span className="font-bold text-emerald-700 text-sm">20.000đ</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500">Nội dung CK:</span>
                        <span className="font-mono font-bold text-red-900 bg-red-50 px-2 py-0.5 rounded text-xs">DAT LICH {bookingId} {bookingPhone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col items-center gap-3 pt-2">
                    <button
                      onClick={() => setBookingStep("success")}
                      className="relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold text-white shadow-lg transition-all focus:outline-none hover:scale-[1.02] active:scale-[0.98] cursor-pointer overflow-hidden group w-full max-w-sm"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-emerald-800 via-emerald-600 to-emerald-700 group-hover:from-emerald-600 group-hover:to-emerald-600 transition-all" />
                      <span className="relative flex items-center gap-2 font-serif font-black tracking-wider uppercase">
                        <CheckCircle2 className="w-5 h-5 text-yellow-300 animate-bounce" />
                        XÁC NHẬN ĐÃ THANH TOÁN
                      </span>
                    </button>

                    <button
                      onClick={() => setBookingStep("form")}
                      className="text-xs text-stone-500 font-bold hover:text-stone-700 underline cursor-pointer"
                    >
                      Quay lại chỉnh sửa thông tin
                    </button>
                  </div>
                </div>
              ) : bookingStep === "success" ? (
                <div className="bg-[#fcfbf7] rounded-3xl p-6 sm:p-10 border-2 border-amber-200/80 shadow-lg text-neutral-900 space-y-6 max-w-xl mx-auto text-center animate-fade-in relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-800 via-amber-500 to-red-800" />
                  
                  <div className="space-y-2">
                    <div className="w-14 h-14 rounded-full bg-green-50 border border-green-200 flex items-center justify-center text-green-700 shadow-md mx-auto animate-pulse">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-black text-green-800 tracking-tight uppercase">
                      ĐẶT LỊCH THÀNH CÔNG!
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                      Để Thầy Phong nhận được thông tin lịch hẹn đã đặt, quý bản mệnh vui lòng bấm nút <strong className="text-red-800">SAO CHÉP THÔNG TIN</strong>, sau đó quét mã QR hoặc bấm nút <strong className="text-blue-600">KẾT BẠN ZALO</strong> dưới đây để gửi tin nhắn cho Thầy.
                    </p>
                  </div>

                  {/* Booking Info summary to copy */}
                  <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm text-left text-xs space-y-2.5 max-w-md mx-auto relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-red-100 text-red-900 px-3 py-1 rounded-bl-xl font-mono font-bold text-[10px]">
                      MÃ: #{bookingId}
                    </div>
                    <p className="font-bold text-gray-900 border-b border-stone-100 pb-1.5 uppercase tracking-wider text-[11px] text-stone-500">Thông tin lịch đã đặt:</p>
                    {bookingName && (
                      <p><strong className="text-stone-500 font-bold">Người đặt:</strong> <span className="font-bold text-gray-800">{bookingName}</span></p>
                    )}
                    <p><strong className="text-stone-500 font-bold">Số điện thoại/Zalo:</strong> <span className="font-bold text-gray-800 font-mono">{bookingPhone}</span></p>
                    <div className="grid grid-cols-2 gap-4 border-t border-stone-100 pt-2.5 mt-2">
                      <div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase">Người Chồng</p>
                        <p className="font-semibold text-stone-800 mt-0.5">Năm: {bookingHusbandYear} ({getYearAstrology(bookingHusbandYear).canChi})</p>
                        <p className="text-stone-600 text-[11px]">Giờ: {bookingHusbandHour}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase">Người Vợ</p>
                        <p className="font-semibold text-stone-800 mt-0.5">Năm: {bookingWifeYear} ({getYearAstrology(bookingWifeYear).canChi})</p>
                        <p className="text-stone-600 text-[11px]">Giờ: {bookingWifeHour}</p>
                      </div>
                    </div>
                  </div>

                  {/* Elegant Zalo Business Card style UI requested by user */}
                  <div className="bg-gradient-to-b from-[#e5f0ff] to-[#f4f8ff] rounded-3xl p-6 border-2 border-blue-200/60 shadow-lg text-center space-y-4 max-w-sm mx-auto relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#0068ff]" />
                    
                    {/* Zalo Profile Avatar frame matching uploaded image style */}
                    <div className="relative mx-auto w-16 h-16 rounded-full border-2 border-white shadow-md bg-white flex items-center justify-center overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-black tracking-widest uppercase">
                        PK
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif text-lg font-bold text-blue-950 tracking-tight flex items-center justify-center gap-1.5">
                        P̂ĥôn̂ĝ K̂â
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      </h4>
                      <p className="text-[11px] text-blue-600 font-bold uppercase tracking-widest">Danh thiếp Zalo</p>
                    </div>

                    {/* Zalo QR Code Card Container */}
                    <div className="bg-white p-3 rounded-2xl shadow-inner border border-blue-100 flex flex-col items-center justify-center aspect-square max-w-[210px] mx-auto w-full relative">
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https%3A%2F%2Fzalo.me%2F0359024580" 
                        alt="Zalo QR Code Danh thiếp P̂ĥôn̂ĝ K̂â" 
                        className="w-full h-full object-contain rounded-xl"
                      />
                      <div className="absolute bg-white p-1 rounded-full border border-blue-100 shadow-sm top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center">
                        <span className="text-[8px] font-black text-blue-600 tracking-tighter uppercase font-sans">Zalo</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-stone-500 leading-normal px-2">
                      Quét mã QR bằng camera điện thoại hoặc ứng dụng Zalo để tìm kiếm và kết bạn ngay.
                    </p>
                  </div>

                  {/* Buttons for Step 3 */}
                  <div className="flex flex-col items-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        const copyText = `MÃ ĐẶT LỊCH: #${bookingId}
Họ tên người đặt: ${bookingName || "Chưa cung cấp"}
Số điện thoại/Zalo: ${bookingPhone}
---
Người Chồng: Năm sinh ${bookingHusbandYear} (${getYearAstrology(bookingHusbandYear).canChi}) - Giờ sinh: ${bookingHusbandHour}
Người Vợ: Năm sinh ${bookingWifeYear} (${getYearAstrology(bookingWifeYear).canChi}) - Giờ sinh: ${bookingWifeHour}
---
Đã chuyển khoản gieo duyên: 20.000đ`;
                        navigator.clipboard.writeText(copyText);
                        setCopiedBooking(true);
                        setTimeout(() => setCopiedBooking(false), 3000);
                      }}
                      className="w-full max-w-sm px-6 py-3 rounded-xl text-sm font-bold border-2 border-red-700 text-red-800 hover:bg-red-50 transition-all flex items-center justify-center gap-2 cursor-pointer bg-white shadow-sm font-serif"
                    >
                      {copiedBooking ? (
                        <>
                          <Check className="w-5 h-5 text-green-600 animate-bounce" />
                          <span className="text-green-700 uppercase font-black">ĐÃ SAO CHÉP LỊCH HẸN!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-red-800" />
                          <span className="uppercase tracking-wide font-black">1. SAO CHÉP THÔNG TIN LỊCH</span>
                        </>
                      )}
                    </button>

                    <a
                      href="https://zalo.me/0359024580"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer bg-[#0068ff] hover:bg-[#005ad4] w-full max-w-sm"
                    >
                      <MessageSquare className="w-5 h-5 text-white" />
                      <span className="uppercase tracking-wider font-serif font-black">2. MỞ ZALO KẾT BẠN NGAY</span>
                    </a>

                    <button
                      onClick={() => {
                        setBookingStep("form");
                        setBookingSuccess(false);
                        setBookingName("");
                        setBookingPhone("");
                        setCopiedBooking(false);
                      }}
                      className="text-xs text-amber-800 font-bold underline hover:text-amber-900 cursor-pointer mt-2"
                    >
                      Quay lại đặt lịch mới
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[#fcfbf7] rounded-3xl p-6 sm:p-10 border-2 border-amber-200/80 shadow-lg text-neutral-900 space-y-8 animate-fade-in relative overflow-hidden max-w-3xl mx-auto">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-800 via-amber-500 to-red-800" />
                  
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-800 shadow-sm mx-auto">
                      <Calendar className="w-6 h-6 text-red-800" />
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                      ĐẶT LỊCH XEM TỬ VI
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
                      Quý bản mệnh vui lòng điền thông tin của vợ chồng và số điện thoại liên hệ. Thầy Phong sẽ liên hệ lại ngay để sắp xếp thời gian gieo duyên và luận giải chi tiết.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Column 1: Husband Info */}
                    <div className="bg-white rounded-2xl p-5 border border-red-100 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-red-700" />
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center text-red-700">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-serif text-base font-bold text-gray-900">Thông tin người Chồng</h4>
                          <p className="text-[11px] text-gray-400">Chọn niên sinh âm dương để luận giải</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">
                            Năm Sinh Âm Lịch
                          </label>
                          <div className="relative">
                            <select
                              value={bookingHusbandYear}
                              onChange={(e) => setBookingHusbandYear(Number(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-1 focus:ring-red-700 focus:border-red-700 text-xs text-gray-800 font-medium appearance-none bg-white cursor-pointer"
                            >
                              {Array.from({ length: 71 }, (_, i) => 2020 - i).map((y) => {
                                const ast = getYearAstrology(y);
                                return (
                                  <option key={y} value={y}>
                                    {y} (Tuổi {ast.canChi} - {ast.chiAnimal})
                                  </option>
                                );
                              })}
                            </select>
                            <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">
                            Giờ Sinh Âm Lịch
                          </label>
                          <div className="relative">
                            <select
                              value={bookingHusbandHour}
                              onChange={(e) => setBookingHusbandHour(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-1 focus:ring-red-700 focus:border-red-700 text-xs text-gray-800 font-medium appearance-none bg-white cursor-pointer"
                            >
                              {ASTROLOGY_HOURS.map((groupObj) => (
                                <optgroup key={groupObj.group} label={groupObj.group}>
                                  {groupObj.hours.map((hour) => (
                                    <option key={hour} value={hour}>
                                      {hour}
                                    </option>
                                  ))}
                                </optgroup>
                              ))}
                            </select>
                            <Clock className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Wife Info */}
                    <div className="bg-white rounded-2xl p-5 border border-pink-100 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-pink-500" />
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-full bg-pink-50 flex items-center justify-center text-pink-600">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-serif text-base font-bold text-gray-900">Thông tin người Vợ</h4>
                          <p className="text-[11px] text-gray-400">Chọn niên sinh âm dương để luận giải</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">
                            Năm Sinh Âm Lịch
                          </label>
                          <div className="relative">
                            <select
                              value={bookingWifeYear}
                              onChange={(e) => setBookingWifeYear(Number(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pink-500 focus:border-pink-500 text-xs text-gray-800 font-medium appearance-none bg-white cursor-pointer"
                            >
                              {Array.from({ length: 71 }, (_, i) => 2020 - i).map((y) => {
                                const ast = getYearAstrology(y);
                                return (
                                  <option key={y} value={y}>
                                    {y} (Tuổi {ast.canChi} - {ast.chiAnimal})
                                  </option>
                                );
                              })}
                            </select>
                            <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">
                            Giờ Sinh Âm Lịch
                          </label>
                          <div className="relative">
                            <select
                              value={bookingWifeHour}
                              onChange={(e) => setBookingWifeHour(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-1 focus:ring-pink-500 focus:border-pink-500 text-xs text-gray-800 font-medium appearance-none bg-white cursor-pointer"
                            >
                              {ASTROLOGY_HOURS.map((groupObj) => (
                                <optgroup key={groupObj.group} label={groupObj.group}>
                                  {groupObj.hours.map((hour) => (
                                    <option key={hour} value={hour}>
                                      {hour}
                                    </option>
                                  ))}
                                </optgroup>
                              ))}
                            </select>
                            <Clock className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booking Contact Section */}
                  <div className="bg-amber-50/50 border border-amber-200/40 rounded-2xl p-5 space-y-4 max-w-xl mx-auto">
                    <h4 className="font-serif text-sm font-bold text-amber-900 border-b border-amber-200/50 pb-1 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-700" />
                      Thông Tin Liên Hệ Nhận Kết Quả
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                      <div>
                        <label className="block text-[11px] font-bold text-stone-600 mb-1">Họ tên của quý vị:</label>
                        <input
                          type="text"
                          placeholder="Ví dụ: Nguyễn Văn A"
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          className="w-full bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:border-red-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-600 mb-1">Số điện thoại hoặc Zalo (*):</label>
                        <input
                          type="text"
                          placeholder="Nhập số điện thoại liên hệ"
                          value={bookingPhone}
                          onChange={(e) => setBookingPhone(e.target.value)}
                          className="w-full bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:border-red-700 font-mono"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Elegant Booking Button */}
                  <div className="flex flex-col items-center gap-4">
                    <button
                      onClick={() => {
                        if (!bookingPhone.trim()) {
                          alert("Vui lòng điền số điện thoại hoặc Zalo liên hệ!");
                          return;
                        }
                        const randomId = Math.floor(1000 + Math.random() * 9000).toString();
                        setBookingId(randomId);
                        setBookingStep("payment");
                      }}
                      className="relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold text-white shadow-lg transition-all focus:outline-none hover:scale-[1.02] active:scale-[0.98] cursor-pointer overflow-hidden group w-full max-w-sm"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-red-800 via-red-700 to-red-800 group-hover:from-red-700 group-hover:to-red-700 transition-all" />
                      <span className="absolute inset-0 border border-yellow-400/30 rounded-xl animate-pulse" />
                      <span className="relative flex items-center gap-2 font-serif font-black tracking-wider uppercase">
                        <CheckCircle2 className="w-5 h-5 text-yellow-300 animate-bounce" />
                        ĐẶT LỊCH NGAY
                      </span>
                    </button>

                    <div className="bg-amber-100/30 border border-amber-200/30 rounded-xl p-3 inline-block max-w-md">
                      <p className="text-xs text-stone-600 font-medium">
                        * Hoặc liên hệ trực tiếp Thầy Phong qua SĐT / Zalo: <strong className="text-red-900 font-black">0359.024.580</strong>
                      </p>
                    </div>
                  </div>
                </div>
              )
            ) : isAccessApproved ? (
              <XemTuVi
                selectedOption={selectedTuViOption}
                onSelectOption={(opt) => {
                  setSelectedTuViOption(opt);
                  setActiveMenuLabel("XEM TỬ VI");
                  setActiveTab("xem_tu_vi");
                }}
              />
            ) : (
              <div className="bg-gradient-to-b from-[#4a0e10] via-[#1c0304] to-black text-stone-100 p-6 sm:p-8 rounded-3xl border border-yellow-500/30 shadow-2xl space-y-8 animate-fade-in max-w-2xl mx-auto">
                <div className="text-center space-y-3 pb-4 border-b border-yellow-500/20">
                  <div className="mx-auto w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-400 border border-yellow-500/20 shadow-lg animate-pulse">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-yellow-400 tracking-wide uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    Mở Khóa Luận Giải Tử Vi
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto leading-relaxed">
                    Vui lòng gieo duyên <strong className="text-yellow-400 font-extrabold text-base">200.000đ</strong> để mở khóa quyền xem tất cả các thư mục tử vi trọn đời, lá số tứ trụ, cân xương tính số...
                  </p>
                </div>

                {/* STEP 1: LOGIN/AUTHENTICATE GMAIL */}
                <div className="bg-stone-900/80 p-5 rounded-2xl border border-yellow-500/10 space-y-4">
                  <h3 className="font-semibold text-sm sm:text-base text-yellow-300 flex items-center gap-2 border-b border-stone-800 pb-2">
                    <span className="w-6 h-6 rounded-full bg-yellow-500/10 flex items-center justify-center text-xs font-bold text-yellow-400 border border-yellow-500/20">1</span>
                    Xác Thực Địa Chỉ Gmail Của Bạn
                  </h3>
                  
                  {userEmail ? (
                    <div className="flex items-center justify-between gap-4 p-3.5 bg-yellow-500/5 rounded-xl border border-yellow-500/15">
                      <div className="flex items-center gap-3">
                        {userPicture ? (
                          <img src={userPicture} alt="Avatar" className="w-10 h-10 rounded-full border border-yellow-500/20" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-400 border border-yellow-500/20">
                            <User className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-xs text-stone-400">Tài khoản hiện tại</p>
                          <p className="font-mono text-sm font-semibold text-yellow-100 truncate max-w-[200px] sm:max-w-none">{userEmail}</p>
                          {userEmail.toLowerCase().trim() === "hoangvanphong1998.286mk@gmail.com" ? (
                            <span className="inline-block mt-1 text-[10px] bg-red-950 text-red-400 px-2 py-0.5 rounded-full border border-red-500/20 font-bold">Quản trị viên (Được duyệt)</span>
                          ) : (
                            <span className="inline-block mt-1 text-[10px] bg-yellow-950 text-yellow-400 px-2 py-0.5 rounded-full border border-yellow-500/20 font-bold">Chờ Admin phê duyệt</span>
                          )}
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setUserEmail("");
                          setUserName("");
                          setUserPicture("");
                          localStorage.removeItem("tuvi_user_email");
                          localStorage.removeItem("tuvi_user_name");
                          localStorage.removeItem("tuvi_user_picture");
                        }}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors font-bold flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <LogOut className="w-4 h-4" />
                        Thoát
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-xs text-stone-400 leading-relaxed">
                        Địa chỉ Gmail này sẽ được Admin cấp quyền truy cập sau khi nhận được khoản gieo duyên của quý vị.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Google Sign-In button wrapper */}
                        <div className="flex flex-col justify-center">
                          <div id="google-signin-btn" className="w-full"></div>
                        </div>

                        {/* Fallback Manual Email */}
                        <div className="flex flex-col justify-center space-y-2 border-t md:border-t-0 md:border-l border-stone-800 pt-3 md:pt-0 md:pl-4">
                          <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">Hoặc nhập Gmail thủ công</label>
                          <div className="flex gap-2">
                            <input 
                              type="email" 
                              placeholder="vidu@gmail.com"
                              value={manualEmailInput}
                              onChange={(e) => setManualEmailInput(e.target.value)}
                              className="flex-1 bg-stone-950/80 border border-stone-700 rounded-lg px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-yellow-500 font-mono"
                            />
                            <button 
                              onClick={() => {
                                const trimmed = manualEmailInput.trim().toLowerCase();
                                if (trimmed && trimmed.includes("@")) {
                                  setUserEmail(trimmed);
                                  localStorage.setItem("tuvi_user_email", trimmed);
                                } else {
                                  alert("Vui lòng nhập địa chỉ Gmail hợp lệ!");
                                }
                              }}
                              className="bg-yellow-600 hover:bg-yellow-500 text-stone-950 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Xác thực
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* STEP 2: BANK TRANSFER QR CODE */}
                <div className="bg-stone-900/80 p-5 rounded-2xl border border-yellow-500/10 space-y-5">
                  <h3 className="font-semibold text-sm sm:text-base text-yellow-300 flex items-center gap-2 border-b border-stone-800 pb-2">
                    <span className="w-6 h-6 rounded-full bg-yellow-500/10 flex items-center justify-center text-xs font-bold text-yellow-400 border border-yellow-500/20">2</span>
                    Gieo Duyên Mở Khóa Truy Cập
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* VietQR code image */}
                    <div className="flex flex-col items-center justify-center bg-white p-4 rounded-2xl border border-stone-200 shadow-lg relative overflow-hidden group">
                      <div className="absolute top-1 bg-blue-600 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider z-10 animate-pulse">
                        QUÉT MÃ MỞ APP NGÂN HÀNG
                      </div>
                      <img 
                        src={`https://img.vietqr.io/image/${bankDetails.bankId}-${bankDetails.accountNo}-compact2.jpg?amount=200000&addInfo=${encodeURIComponent(bankDetails.memoPrefix + " " + (userEmail || "Gieo duyen"))}&accountName=${encodeURIComponent(bankDetails.accountName)}`}
                        alt="Mã QR Chuyển khoản"
                        className="w-full max-w-[200px] aspect-square object-contain rounded-lg mt-2 cursor-zoom-in transition-transform duration-300 hover:scale-105"
                      />
                      <span className="text-[9px] text-stone-500 mt-2 font-semibold">Tự động điền 200.000đ &amp; nội dung</span>
                    </div>

                    {/* Bank Details Table with individual Copy buttons */}
                    <div className="space-y-3 text-xs">
                      <div className="bg-stone-950/80 rounded-xl p-3 border border-stone-800 divide-y divide-stone-800/50">
                        <div className="flex justify-between items-center py-1.5">
                          <span className="text-stone-400">Ngân hàng:</span>
                          <span className="font-bold text-stone-200">{bankDetails.bankId}</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5">
                          <span className="text-stone-400">Số tài khoản:</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-yellow-400">{bankDetails.accountNo}</span>
                            <button 
                              onClick={() => copyToClipboard(bankDetails.accountNo, "accountNo")}
                              className="p-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors cursor-pointer"
                            >
                              {copiedField === "accountNo" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-between items-center py-1.5">
                          <span className="text-stone-400">Chủ tài khoản:</span>
                          <span className="font-bold text-stone-200 uppercase">{bankDetails.accountName}</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5">
                          <span className="text-stone-400">Số tiền:</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-yellow-400">200.000 đ</span>
                            <button 
                              onClick={() => copyToClipboard("200000", "amount")}
                              className="p-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors cursor-pointer"
                            >
                              {copiedField === "amount" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-between items-center py-1.5">
                          <span className="text-stone-400">Nội dung chuyển:</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-red-400 truncate max-w-[120px]">{bankDetails.memoPrefix} {userEmail || "Guest"}</span>
                            <button 
                              onClick={() => copyToClipboard(`${bankDetails.memoPrefix} ${userEmail || "Guest"}`, "memo")}
                              className="p-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors cursor-pointer"
                            >
                              {copiedField === "memo" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="bg-amber-950/20 border border-amber-500/20 rounded-xl p-3 text-amber-300 text-[11px] leading-relaxed">
                        ⚠️ <strong>Lưu ý quan trọng:</strong> Quý vị nên quét mã QR bằng camera điện thoại hoặc app ngân hàng để tránh sai lệch thông tin và số tiền gieo duyên.
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEP 3: CHECK AND APPROVAL STATUS */}
                <div className="text-center pt-2 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button 
                      onClick={() => fetchAccessConfig(userEmail)}
                      disabled={isAccessLoading || !userEmail}
                      className="bg-yellow-500 hover:bg-yellow-400 text-stone-950 font-bold px-6 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-yellow-500/20 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-4 h-4 ${isAccessLoading ? "animate-spin" : ""}`} />
                      {isAccessLoading ? "Đang kiểm tra..." : "Kiểm tra trạng thái phê duyệt"}
                    </button>
                    
                    {userEmail.toLowerCase().trim() === "hoangvanphong1998.286mk@gmail.com" && (
                      <button 
                        onClick={() => {
                          fetchAdminData();
                          setIsAdminOpen(true);
                        }}
                        className="bg-stone-800 hover:bg-stone-700 text-yellow-400 border border-yellow-500/30 font-bold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Settings className="w-4 h-4" />
                        Bảng Quản Trị Admin
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-stone-400 italic">
                    * Sau khi gieo duyên, vui lòng liên hệ Thầy Phong qua SĐT: <strong className="text-yellow-400">0359.024.580</strong> nếu muốn duyệt nhanh nhất.
                  </p>
                </div>
              </div>
            )
          ) : (
            <div>
              {/* 1. TRANG CHỦ TAB VIEW */}
              {activeMenuLabel === "TRANG CHỦ" && (
                <div className="space-y-12 animate-fade-in">
                  {/* Slogan & Welcome Banner */}
                  <div className="bg-gradient-to-r from-red-950 via-stone-900 to-red-950 border border-yellow-500 rounded-2xl py-4 px-6 text-center shadow-xl relative overflow-hidden">
                    <div className="relative z-10 flex flex-col items-center justify-center gap-2">
                      <div className="font-sans font-extrabold text-yellow-400 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed tracking-wide">
                        Xem Tử Vi 👉 chữa bệnh :tim 👉 thận 👉 trĩ 👉 dạ dày 👉 vô sinh hiếm muộn nữ giới 👉
                      </div>
                      <div className="font-sans font-extrabold text-yellow-400 text-sm sm:text-base md:text-lg lg:text-xl tracking-wider">
                        LH:0359024580
                      </div>
                    </div>
                  </div>

                  {/* CUSTOM USER REQUIREMENT: YouTube Channel and Videos Section */}
                  <div id="youtube_section" className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 relative">
                    {/* TikTok & Fanpage buttons placed above YouTube header */}
                    <div className="flex flex-wrap items-center justify-center gap-3 pb-4 border-b border-stone-100">
                      <a
                        href="https://www.tiktok.com/@phongtuvi98bg?_r=1&_t=ZS-97dcXwNkHmm"
                        onClick={(e) => {
                          const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
                          const isAndroid = /Android/.test(navigator.userAgent);
                          if (isIOS || isAndroid) {
                            e.preventDefault();
                            const appUri = "tiktok://user?username=phongtuvi98bg";
                            const start = Date.now();
                            window.location.href = appUri;
                            setTimeout(() => {
                              if (Date.now() - start < 1500) {
                                window.open("https://www.tiktok.com/@phongtuvi98bg?_r=1&_t=ZS-97dcXwNkHmm", "_blank");
                              }
                            }, 1000);
                          }
                        }}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-black hover:bg-stone-900 text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md hover:scale-105 cursor-pointer"
                      >
                        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.2-.42-.43-.6-.67-.03 2.89-.01 5.79-.02 8.68-.06 2.05-.75 4.15-2.22 5.6-1.73 1.77-4.39 2.53-6.85 2.11-2.94-.44-5.55-2.73-6.1-5.65-.67-3.13.91-6.52 3.91-7.46V12.4c-1.4.38-2.48 1.63-2.61 3.07-.21 1.79.91 3.6 2.64 4.09 1.55.48 3.39-.14 4.13-1.6.43-.8.41-1.72.41-2.6-.01-5.1-.01-10.21-.01-15.31l.01-.03z"/>
                        </svg>
                        <span>Kênh TikTok Phong Tử Vi</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>

                      <a
                        href="https://www.facebook.com/share/15uPgA6Ti34/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md hover:scale-105 cursor-pointer"
                      >
                        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        <span>Kênh Fanpage Phong Tử Vi</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 shadow-sm shrink-0">
                          <Youtube className="w-7 h-7" />
                        </div>
                        <div>
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-1.5">
                            Kênh YouTube Phong Tử Vi
                          </h3>
                          <p className="text-xs text-stone-500 font-medium">Bản quyền video chia sẻ kiến thức Tử Vi & Thuốc Nam</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap shrink-0">
                        <a
                          href="https://www.youtube.com/channel/UCJTyhRxRyokbhMjQeEgKrog"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md hover:scale-105 cursor-pointer"
                        >
                          <Youtube className="w-4 h-4 fill-current" />
                          <span>ĐĂNG KÝ KÊNH</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <button
                          onClick={() => setIsAddVideoOpen(true)}
                          className="inline-flex items-center gap-1 px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Thêm Video</span>
                        </button>
                      </div>
                    </div>

                    {/* Featured Channel Intro Card */}
                    {featuredVideo ? (
                      <div className="bg-stone-50 rounded-2xl p-4 sm:p-5 border border-stone-200 flex flex-col md:flex-row gap-5 items-center relative group/featured">
                        <a 
                          href={`https://www.youtube.com/watch?v=${featuredVideo.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full md:w-80 shrink-0 aspect-video rounded-xl overflow-hidden bg-stone-900 relative group shadow-sm block cursor-pointer"
                          title="Xem video trên YouTube"
                        >
                          <img 
                            src={`https://img.youtube.com/vi/${featuredVideo.id}/hqdefault.jpg`} 
                            alt={featuredVideo.title} 
                            className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=600";
                            }}
                          />
                          <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                            <div 
                              className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-red-500 active:scale-95 transition-all"
                            >
                              <Play className="w-6 h-6 fill-current ml-1" />
                            </div>
                          </div>
                          <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/75 text-white text-[10px] font-mono rounded font-bold">Xem nhiều nhất</span>
                        </a>
                        
                        <div className="space-y-2 flex-1 w-full">
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 bg-red-50 text-red-700 text-[10px] font-bold uppercase rounded border border-red-100">Video nổi bật</span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={handleOpenEditFeatured}
                                className="text-stone-500 hover:text-blue-600 font-bold text-xs transition-colors p-1.5 rounded-lg hover:bg-blue-50 flex items-center gap-1 cursor-pointer animate-fade-in"
                                title="Sửa video nổi bật"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Sửa</span>
                              </button>
                              <button
                                onClick={handleDeleteFeatured}
                                className="text-stone-500 hover:text-red-600 font-bold text-xs transition-colors p-1.5 rounded-lg hover:bg-red-50 flex items-center gap-1 cursor-pointer animate-fade-in"
                                title="Xóa video nổi bật"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Xóa</span>
                              </button>
                            </div>
                          </div>
                          <h4 className="font-serif text-lg font-bold text-stone-950 leading-snug">
                            {featuredVideo.title}
                          </h4>
                          <p className="text-xs text-stone-600 leading-relaxed">
                            {featuredVideo.description}
                          </p>
                          <div className="pt-2 text-xs text-red-600 font-bold flex items-center gap-1.5">
                            <span>Kênh chính thức:</span>
                            <a 
                              href={featuredVideo.channelLink || "https://www.youtube.com/channel/UCJTyhRxRyokbhMjQeEgKrog"} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="underline hover:text-red-700 flex items-center gap-0.5"
                            >
                              {featuredVideo.channelName || "UCJTyhRxRyokbhMjQeEgKrog"} <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-stone-50 rounded-2xl p-6 border-2 border-dashed border-stone-300 text-center space-y-4 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[200px]">
                        <div className="space-y-1">
                          <h4 className="font-bold text-stone-700 text-sm">Chưa có Video Nổi bật</h4>
                          <p className="text-xs text-stone-500 max-w-md">Bạn có thể tự thêm video YouTube của mình để hiển thị nổi bật ở khu vực này, hoặc khôi phục video mặc định của trang web.</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={handleOpenEditFeatured}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs transition-all shadow-xs cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            <span>Thêm Video Nổi Bật</span>
                          </button>
                          <button
                            onClick={handleRestoreDefaultFeatured}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Khôi phục mặc định</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Category Tabs */}
                    <div className="flex flex-wrap items-center gap-2 border-b border-stone-100 pb-2 overflow-x-auto scrollbar-none">
                      {["Tất cả", "Xem tuổi vợ chồng", "Cân xương tính số", "Giờ sinh phạm", "Hóa giải xung khắc", "Xem ngày cưới hỏi", "Mua thuốc nam"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setVideoCategory(cat)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                            videoCategory === cat
                              ? "bg-red-600 text-white shadow-xs"
                              : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Videos Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {youtubeVideos
                        .filter((v) => videoCategory === "Tất cả" || v.category === videoCategory)
                        .map((video) => (
                          <div 
                            key={video.id} 
                            className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition-all flex flex-col h-full group"
                          >
                            {/* Video Thumbnail */}
                            <a 
                              href={`https://www.youtube.com/watch?v=${video.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="aspect-video w-full bg-stone-900 relative overflow-hidden shrink-0 block cursor-pointer"
                              title="Xem video trên YouTube"
                            >
                              <img 
                                src={video.thumbnail} 
                                alt={video.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                                <div
                                  className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-md"
                                >
                                  <Play className="w-5 h-5 fill-current ml-0.5" />
                                </div>
                              </div>
                            </a>

                            {/* Info */}
                            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                              <div className="space-y-1.5">
                                <span className="px-2 py-0.5 bg-red-50 text-red-800 text-[9px] font-bold rounded border border-red-100 uppercase tracking-wider">
                                  {video.category}
                                </span>
                                <a 
                                  href={`https://www.youtube.com/watch?v=${video.id}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block font-bold text-sm text-stone-950 leading-snug line-clamp-2 hover:text-red-700 transition-colors cursor-pointer"
                                  title="Xem video trên YouTube"
                                >
                                  {video.title}
                                </a>
                              </div>

                              <div className="flex items-center justify-end gap-3 pt-2 border-t border-stone-100">
                                <button
                                  onClick={() => handleOpenEditVideo(video)}
                                  className="text-stone-500 hover:text-blue-600 font-bold text-xs transition-colors p-1.5 rounded-lg hover:bg-blue-50 flex items-center gap-1 cursor-pointer"
                                  title="Sửa thông tin video"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span>Sửa</span>
                                </button>
                                <button
                                  onClick={() => handleDeleteVideo(video.id)}
                                  className="text-stone-500 hover:text-red-600 font-bold text-xs transition-colors p-1.5 rounded-lg hover:bg-red-50 flex items-center gap-1 cursor-pointer"
                                  title="Xóa video"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Xóa</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>

                    {youtubeVideos.filter((v) => videoCategory === "Tất cả" || v.category === videoCategory).length === 0 && (
                      <div className="text-center py-12 bg-stone-50 rounded-2xl border border-dashed border-stone-200">
                        <p className="text-sm text-stone-500 font-bold">Chưa có video nào thuộc chuyên mục này.</p>
                        <p className="text-xs text-stone-400 mt-1">Bấm nút "Thêm Video" ở trên để cập nhật các video mới nhất từ kênh của bạn!</p>
                      </div>
                    )}
                  </div>

                  {/* Add Video Popup Modal */}
                  {isAddVideoOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
                      <div className="bg-white border border-stone-200 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 relative">
                        <button 
                          onClick={() => setIsAddVideoOpen(false)}
                          className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 transition-colors cursor-pointer"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        
                        <div className="text-center space-y-1">
                          <h4 className="font-serif text-lg font-bold text-stone-950">Thêm Video YouTube Mới</h4>
                          <p className="text-xs text-stone-500">Video sẽ được hiển thị và phát trực tiếp trên trang chủ của bạn</p>
                        </div>

                        <form onSubmit={handleAddVideo} className="space-y-4">
                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Tên Tiêu Đề Video</label>
                            <input
                              type="text"
                              required
                              placeholder="Ví dụ: Cách Xem Tuổi Hôn Nhân Hợp Nhau"
                              value={newVideoTitle}
                              onChange={(e) => setNewVideoTitle(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Đường dẫn YouTube hoặc Mã Video ID</label>
                            <input
                              type="text"
                              required
                              placeholder="https://www.youtube.com/watch?v=..."
                              value={newVideoUrl}
                              onChange={(e) => setNewVideoUrl(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium font-mono"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Chuyên Mục</label>
                            <select
                              value={newVideoCategory}
                              onChange={(e) => setNewVideoCategory(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium"
                            >
                              {["Xem tuổi vợ chồng", "Cân xương tính số", "Giờ sinh phạm", "Hóa giải xung khắc", "Xem ngày cưới hỏi", "Mua thuốc nam"].map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer mt-2"
                          >
                            LƯU VÀO TRANG CHỦ
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Edit Video Popup Modal */}
                  {isEditVideoOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
                      <div className="bg-white border border-stone-200 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 relative">
                        <button 
                          onClick={() => {
                            setIsEditVideoOpen(false);
                            setEditingVideoId(null);
                          }}
                          className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 transition-colors cursor-pointer"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        
                        <div className="text-center space-y-1">
                          <h4 className="font-serif text-lg font-bold text-stone-950">Chỉnh Sửa Video</h4>
                          <p className="text-xs text-stone-500">Cập nhật thông tin chi tiết cho video hiển thị trên trang chủ của bạn</p>
                        </div>

                        <form onSubmit={handleSaveEditVideo} className="space-y-4">
                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Tên Tiêu Đề Video</label>
                            <input
                              type="text"
                              required
                              placeholder="Ví dụ: Cách Xem Tuổi Hôn Nhân Hợp Nhau"
                              value={editVideoTitle}
                              onChange={(e) => setEditVideoTitle(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Đường dẫn YouTube hoặc Mã Video ID</label>
                            <input
                              type="text"
                              required
                              placeholder="https://www.youtube.com/watch?v=..."
                              value={editVideoUrl}
                              onChange={(e) => setEditVideoUrl(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium font-mono"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Chuyên Mục</label>
                            <select
                              value={editVideoCategory}
                              onChange={(e) => setEditVideoCategory(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium"
                            >
                              {["Xem tuổi vợ chồng", "Cân xương tính số", "Giờ sinh phạm", "Hóa giải xung khắc", "Xem ngày cưới hỏi", "Mua thuốc nam"].map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer mt-2"
                          >
                            CẬP NHẬT VIDEO
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Edit Featured Video Popup Modal */}
                  {isEditFeaturedOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
                      <div className="bg-white border border-stone-200 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 relative">
                        <button 
                          onClick={() => {
                            setIsEditFeaturedOpen(false);
                          }}
                          className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 transition-colors cursor-pointer"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        
                        <div className="text-center space-y-1">
                          <h4 className="font-serif text-lg font-bold text-stone-950">Chỉnh Sửa Video Nổi Bật</h4>
                          <p className="text-xs text-stone-500">Cập nhật thông tin chi tiết cho Video Nổi Bật hiển thị của bạn</p>
                        </div>

                        <form onSubmit={handleSaveEditFeatured} className="space-y-4">
                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Tên Tiêu Đề Video</label>
                            <input
                              type="text"
                              required
                              placeholder="Ví dụ: Cách Xem Tuổi Hôn Nhân Hợp Nhau"
                              value={editFeaturedTitle}
                              onChange={(e) => setEditFeaturedTitle(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Đường dẫn YouTube hoặc Mã Video ID</label>
                            <input
                              type="text"
                              required
                              placeholder="https://www.youtube.com/watch?v=..."
                              value={editFeaturedUrl}
                              onChange={(e) => setEditFeaturedUrl(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium font-mono"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Mô Tả Video</label>
                            <textarea
                              rows={3}
                              placeholder="Nhập mô tả chi tiết cho video..."
                              value={editFeaturedDescription}
                              onChange={(e) => setEditFeaturedDescription(e.target.value)}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium resize-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                              <label className="block text-xs font-bold text-stone-700 uppercase">Tên Kênh YouTube</label>
                              <input
                                type="text"
                                placeholder="Ví dụ: UCJTyhRx..."
                                value={editFeaturedChannelName}
                                onChange={(e) => setEditFeaturedChannelName(e.target.value)}
                                className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="block text-xs font-bold text-stone-700 uppercase">Đường Dẫn Kênh</label>
                              <input
                                type="text"
                                placeholder="https://www.youtube.com/..."
                                value={editFeaturedChannelLink}
                                onChange={(e) => setEditFeaturedChannelLink(e.target.value)}
                                className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-red-600 focus:border-red-600 text-gray-800 font-medium font-mono"
                              />
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer mt-2"
                          >
                            CẬP NHẬT VIDEO NỔI BẬT
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Elegant Bento Grid Quick Actions */}
                  <div className="space-y-4">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 border-l-4 border-red-700 pl-3">
                      Các Tiện Ích Luận Giải Nổi Bật
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                        <div className="space-y-2">
                          <Heart className="w-8 h-8 text-red-600" />
                          <h4 className="font-bold text-base text-stone-900">Xem Tuổi Kết Hôn</h4>
                          <p className="text-xs text-stone-600">Luận giải tương hợp can chi ngũ hành phu thê theo Diễn Cầm Tam Thế cổ thư chi tiết.</p>
                        </div>
                        <button
                          onClick={() => {
                            setActiveMenuLabel("XEM TUỔI VỢ CHỒNG");
                            setActiveTab("xem_tuoi");
                          }}
                          className="mt-4 text-xs font-bold text-red-700 flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <span>Trải nghiệm ngay</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                        <div className="space-y-2">
                          <ShoppingBag className="w-8 h-8 text-emerald-600" />
                          <h4 className="font-bold text-base text-stone-900">Mua Thuốc Nam Thảo Dược</h4>
                          <p className="text-xs text-stone-600">Đại lý thuốc thảo dược trị bệnh Tim, Thận, Trĩ, Dạ dày, Vô sinh hiếm muộn nữ.</p>
                        </div>
                        <button
                          onClick={() => {
                            setActiveMenuLabel("MUA THUỐC NAM");
                            setActiveTab("xem_tuoi");
                          }}
                          className="mt-4 text-xs font-bold text-emerald-700 flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <span>Xem cửa hàng</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                        <div className="space-y-2">
                          <Calendar className="w-8 h-8 text-amber-600" />
                          <h4 className="font-bold text-base text-stone-900">Ngày Cưới Đại Cát</h4>
                          <p className="text-xs text-stone-600">Tra cứu ngày rước dâu nghênh hôn hoàng đạo, tránh tuổi hạn Kim Lâu cô dâu.</p>
                        </div>
                        <button
                          onClick={() => {
                            setActiveMenuLabel("XEM NGÀY CƯỚI HỎI");
                            setActiveTab("xem_tuoi");
                          }}
                          className="mt-4 text-xs font-bold text-amber-700 flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <span>Tra cứu lịch</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. XEM TUỔI VỢ CHỒNG TAB VIEW */}
              {activeMenuLabel === "XEM TUỔI VỢ CHỒNG" && (
                <div className="space-y-10 animate-fade-in">
                  {result ? (
                    <div className="space-y-6">
                      <div className="flex justify-center">
                        <button
                          onClick={() => setIsBookModalOpen(true)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-extrabold rounded-full text-xs sm:text-sm transition-all shadow-xs border border-amber-200 cursor-pointer hover:scale-105 active:scale-95"
                        >
                          <BookOpen className="w-4 h-4 text-red-700 animate-pulse" />
                          <span>MỞ TỦ SÁCH CỔ COI TUỔI VỢ CHỒNG</span>
                        </button>
                      </div>
                      <AstrologyResult
                        husbandName={husbandName}
                        wifeName={wifeName}
                        result={result}
                        onReset={handleReset}
                      />
                    </div>
                  ) : (
                    <div className="space-y-8">
                      <div className="text-center max-w-2xl mx-auto space-y-3">
                        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-red-950 tracking-tight flex items-center justify-center gap-2">
                          <Sparkles className="w-7 h-7 text-yellow-600 animate-pulse" />
                          Xem Tuổi Vợ Chồng Luận Giải Chi Tiết
                        </h2>
                        
                        <div className="flex flex-wrap justify-center gap-4 pt-2">
                          <button
                            onClick={() => setIsBookModalOpen(true)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-extrabold rounded-2xl text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-md border border-yellow-400 cursor-pointer"
                          >
                            <BookOpen className="w-4 h-4 text-yellow-200" />
                            <span>TỦ SÁCH CỔ COI TUỔI &amp; BẢN MỆNH (MIỄN PHÍ)</span>
                          </button>
                          
                          <button
                            onClick={() => setIsCungTuoiModalOpen(true)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-700 to-rose-600 hover:from-red-600 hover:to-rose-500 text-white font-extrabold rounded-2xl text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-md border border-yellow-400 cursor-pointer"
                          >
                            <Heart className="w-4 h-4 text-yellow-200 fill-yellow-200 animate-pulse" />
                            <span>CUNG TUỔI VỢ CHỒNG</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* History list if any */}
                  {history.length > 0 && !result && (
                    <HistoryList
                      items={history}
                      onSelect={handleSelectHistory}
                      onDelete={handleDeleteHistory}
                      onClearAll={handleClearAllHistory}
                    />
                  )}
                </div>
              )}

              {/* 3. MUA THUỐC NAM TAB VIEW */}
              {activeMenuLabel === "MUA THUỐC NAM" && (
                <div className="space-y-10 animate-fade-in">
                  <div className="text-center max-w-2xl mx-auto space-y-3">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-xs">
                      <HeartPulse className="w-4 h-4 text-emerald-600" />
                      Y học Cổ truyền Đông Y
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                      Nhà Thuốc Nam Thảo Dược Thầy Phong
                    </h2>
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                      Bài thuốc gia truyền được bào chế 100% từ thảo dược thiên nhiên núi rừng Việt Nam, không tác dụng phụ, hiệu quả triệt để. Liên hệ trực tiếp hotline hoặc kết bạn Zalo để nhận tư vấn phác đồ chuẩn xác.
                    </p>
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md">
                      <PhoneCall className="w-4 h-4 animate-bounce" />
                      <span>Hotline Tư Vấn: 0359024580</span>
                    </div>
                  </div>

                  {/* Admin controls to add / reset */}
                  <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto bg-stone-50 border border-stone-200 rounded-2xl p-4">
                    <button
                      onClick={() => {
                        setIsAddingProduct(true);
                        setEditingProduct(null);
                        setProductForm({ title: "", price: "", treats: "", ingredients: "", usage: "", image: "" });
                      }}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-1.5 shadow-xs hover:scale-[1.01] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Thêm Bài Thuốc Mới
                    </button>
                    <button
                      onClick={handleResetProducts}
                      className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300 font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Khôi Phục Mặc Định
                    </button>
                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {products.map((prod) => (
                      <div key={prod.id} className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative">
                        <div>
                          <div className="aspect-video w-full bg-stone-100 overflow-hidden relative">
                            <img src={prod.image} alt={prod.title} className="w-full h-full object-cover" />
                            <div className="absolute top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-sm">
                              {prod.price}
                            </div>
                            
                            {/* Edit / Delete overlay buttons */}
                            <div className="absolute top-4 left-4 flex gap-2 z-10">
                              <button
                                onClick={() => {
                                  setEditingProduct(prod);
                                  setProductForm({
                                    title: prod.title,
                                    price: prod.price,
                                    treats: prod.treats,
                                    ingredients: prod.ingredients,
                                    usage: prod.usage,
                                    image: prod.image
                                  });
                                }}
                                className="bg-white/95 hover:bg-amber-50 text-amber-700 p-2 rounded-full shadow-md hover:scale-105 transition-all cursor-pointer border border-amber-200"
                                title="Sửa bài thuốc"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeletingProductId(prod.id)}
                                className="bg-white/95 hover:bg-rose-50 text-rose-700 p-2 rounded-full shadow-md hover:scale-105 transition-all cursor-pointer border border-rose-200"
                                title="Xóa bài thuốc"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Inline confirmation overlay for deleting */}
                            {deletingProductId === prod.id && (
                              <div className="absolute inset-0 bg-stone-900/90 flex flex-col items-center justify-center p-4 z-20 text-center animate-fade-in">
                                <p className="text-white text-sm font-bold mb-3">Xóa bài thuốc này khỏi ứng dụng?</p>
                                <div className="flex gap-3">
                                  <button
                                    onClick={() => {
                                      handleDeleteProduct(prod.id);
                                      setDeletingProductId(null);
                                    }}
                                    className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg transition-all cursor-pointer"
                                  >
                                    Xác Nhận Xóa
                                  </button>
                                  <button
                                    onClick={() => setDeletingProductId(null)}
                                    className="px-3.5 py-1.5 bg-stone-600 hover:bg-stone-500 text-white font-bold text-xs rounded-lg transition-all cursor-pointer"
                                  >
                                    Hủy
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <div className="p-5 space-y-4">
                            <h4 className="font-serif text-lg font-bold text-stone-900 leading-snug">
                              {prod.title}
                            </h4>
                            
                            <div className="space-y-2 text-xs text-stone-600">
                              <p>
                                <strong className="text-emerald-800 uppercase text-[10px] block">Công Dụng Đặc Trị:</strong>
                                <span>{prod.treats}</span>
                              </p>
                              <p>
                                <strong className="text-stone-800 uppercase text-[10px] block">Thành Phần Thảo Dược:</strong>
                                <span className="italic">{prod.ingredients}</span>
                              </p>
                              <p>
                                <strong className="text-stone-800 uppercase text-[10px] block">Hướng Dẫn Sử Dụng:</strong>
                                <span>{prod.usage}</span>
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="p-5 pt-0">
                          <a
                            href={`https://zalo.me/0359024580`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer"
                          >
                            <MessageSquare className="w-4 h-4 fill-current" />
                            <span>KẾT BẠN ZALO TƯ VẤN ĐẶT HÀNG</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Edit / Add Product Popup Modal */}
                  {(editingProduct || isAddingProduct) && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
                      <div className="bg-white border border-stone-200 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-4 relative overflow-y-auto max-h-[90vh]">
                        <button 
                          onClick={() => {
                            setEditingProduct(null);
                            setIsAddingProduct(false);
                          }}
                          className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 transition-colors cursor-pointer"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        
                        <div className="text-center space-y-1">
                          <h4 className="font-serif text-lg font-bold text-stone-950">
                            {editingProduct ? "Chỉnh Sửa Bài Thuốc" : "Thêm Bài Thuốc Nam Mới"}
                          </h4>
                          <p className="text-xs text-stone-500">
                            {editingProduct ? "Cập nhật thông tin chi tiết cho bài thuốc nam" : "Nhập thông tin chi tiết cho bài thuốc nam mới"}
                          </p>
                        </div>

                        <form onSubmit={handleSaveProduct} className="space-y-4 text-left">
                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Tên Bài Thuốc</label>
                            <input
                              type="text"
                              required
                              value={editingProduct ? editingProduct.title : productForm.title}
                              onChange={(e) => {
                                if (editingProduct) {
                                  setEditingProduct({ ...editingProduct, title: e.target.value });
                                } else {
                                  setProductForm({ ...productForm, title: e.target.value });
                                }
                              }}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Giá bán / Quy cách</label>
                            <input
                              type="text"
                              required
                              placeholder="Ví dụ: 290,000 đ / hộp"
                              value={editingProduct ? editingProduct.price : productForm.price}
                              onChange={(e) => {
                                if (editingProduct) {
                                  setEditingProduct({ ...editingProduct, price: e.target.value });
                                } else {
                                  setProductForm({ ...productForm, price: e.target.value });
                                }
                              }}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Công dụng đặc trị</label>
                            <textarea
                              required
                              rows={2}
                              value={editingProduct ? editingProduct.treats : productForm.treats}
                              onChange={(e) => {
                                if (editingProduct) {
                                  setEditingProduct({ ...editingProduct, treats: e.target.value });
                                } else {
                                  setProductForm({ ...productForm, treats: e.target.value });
                                }
                              }}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Thành phần thảo dược</label>
                            <textarea
                              required
                              rows={2}
                              value={editingProduct ? editingProduct.ingredients : productForm.ingredients}
                              onChange={(e) => {
                                if (editingProduct) {
                                  setEditingProduct({ ...editingProduct, ingredients: e.target.value });
                                } else {
                                  setProductForm({ ...productForm, ingredients: e.target.value });
                                }
                              }}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Hướng dẫn sử dụng</label>
                            <textarea
                              required
                              rows={2}
                              value={editingProduct ? editingProduct.usage : productForm.usage}
                              onChange={(e) => {
                                if (editingProduct) {
                                  setEditingProduct({ ...editingProduct, usage: e.target.value });
                                } else {
                                  setProductForm({ ...productForm, usage: e.target.value });
                                }
                              }}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-gray-800 font-medium"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-xs font-bold text-stone-700 uppercase">Đường dẫn ảnh (URL)</label>
                            <input
                              type="text"
                              required
                              placeholder="Nhập đường dẫn ảnh sản phẩm"
                              value={editingProduct ? editingProduct.image : productForm.image}
                              onChange={(e) => {
                                if (editingProduct) {
                                  setEditingProduct({ ...editingProduct, image: e.target.value });
                                } else {
                                  setProductForm({ ...productForm, image: e.target.value });
                                }
                              }}
                              className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-gray-800 font-medium"
                            />
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer mt-2"
                          >
                            {editingProduct ? "CẬP NHẬT BÀI THUỐC" : "THÊM MỚI BÀI THUỐC"}
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Ordering guide footer */}
                  <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 text-center space-y-2 max-w-xl mx-auto">
                    <p className="font-serif text-sm font-bold text-stone-900">Chính Sách Giao Nhận Thuốc Nam</p>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Hỗ trợ giao thuốc tận nhà trên toàn quốc qua bưu điện EMS, nhận hàng kiểm tra thuốc rồi mới thanh toán tiền (COD). Cam kết thuốc sắc nấu đúng quy trình sạch sẽ vệ sinh. LH: 0359024580.
                    </p>
                  </div>
                </div>
              )}

              {/* 4. XEM NGÀY CƯỚI HỎI TAB VIEW */}
              {activeMenuLabel === "XEM NGÀY CƯỚI HỎI" && (
                <div className="space-y-10 animate-fade-in">
                  <div className="text-center max-w-2xl mx-auto space-y-3">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider shadow-xs">
                      <Calendar className="w-4 h-4 text-amber-600" />
                      Lịch Cát Tường Hôn Sự 2026
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                      Xem Ngày Cưới Hỏi Đại Cát Đại Lợi
                    </h2>
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                      Chọn tháng lành và ngày cát tường hoàng đạo giúp cuộc sống hôn nhân vợ chồng hòa hợp như ý, bách niên giai lão.
                    </p>
                  </div>

                  <div className="bg-white border-2 border-stone-200 rounded-3xl p-4 sm:p-8 shadow-lg max-w-4xl mx-auto overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-center border-collapse min-w-[650px] border border-stone-800 text-stone-900 font-sans">
                        <thead>
                          <tr className="bg-white border-b border-stone-800">
                            <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[16%]">
                              Năm Tuổi <br /> i Con Gái <br /> Xuất Giá
                            </th>
                            <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[14%]">
                              Tháng <br /> Đại Lợi
                            </th>
                            <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[14%]">
                              Tháng <br /> tiểu Lợi
                            </th>
                            <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[14%]">
                              kỵ cha <br /> mẹ <br /> chồng
                            </th>
                            <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[14%]">
                              kỵ <br /> cha mẹ <br /> ruột
                            </th>
                            <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[14%]">
                              kỵ <br /> với <br /> chồng
                            </th>
                            <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 align-middle w-[14%]">
                              kỵ <br /> bản thân
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-800">
                          <tr className="border-b border-stone-800">
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">Tý - Ngọ</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">6,12</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">1,7</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">2,8</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">3,9</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">4,10</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900">5,11</td>
                          </tr>
                          <tr className="border-b border-stone-800">
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">Sửu-Mùi</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">5,11</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">4,10</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">3,9</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">2,8</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">1,7</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900">6,12</td>
                          </tr>
                          <tr className="border-b border-stone-800">
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">Dần-Thân</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">2,8</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">3,9</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">4,10</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">5,11</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">6,12</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900">1,7</td>
                          </tr>
                          <tr className="border-b border-stone-800">
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">Mão-Dậu</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">1,7</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">6,12</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">5,11</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">4,10</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">3,9</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900">2,8</td>
                          </tr>
                          <tr className="border-b border-stone-800">
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">Thìn-Tuất</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">4,10</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">5,11</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">6,12</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">1,7</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">2,8</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900">3,9</td>
                          </tr>
                          <tr>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">Tỵ - Hợi</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">3,9</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">2,8</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">1,7</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">6,12</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">5,11</td>
                            <td className="px-2 py-4 text-xs sm:text-sm font-bold text-stone-900">4,10</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* New side-by-side tables */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-8">
                    {/* Left Table - Hoàng Đạo */}
                    <div className="bg-white border-2 border-stone-200 rounded-3xl p-4 sm:p-6 shadow-lg overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-center border-collapse border border-stone-800 text-stone-900 font-sans">
                          <thead>
                            <tr className="bg-white border-b border-stone-800">
                              <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[30%]">
                                Tháng
                              </th>
                              <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 align-middle">
                                sẽ có 4 ngày hoàng đạo
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-800">
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">1+7</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Tý-Sửu-Tỵ-Mùi</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">2+8</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Dần-Mão-Mùi-Dậu</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">3+9</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Thìn-Tỵ-Dậu-Hợi</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">4+10</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Ngọ-Mùi-Sửu-Dậu</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">5+11</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Thân-Dậu-Sửu-Mão</td>
                            </tr>
                            <tr>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">6+12</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Tuất-Hợi-Mão-Tỵ</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Right Table - Hoắc Đạo */}
                    <div className="bg-white border-2 border-stone-200 rounded-3xl p-4 sm:p-6 shadow-lg overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-center border-collapse border border-stone-800 text-stone-900 font-sans">
                          <thead>
                            <tr className="bg-white border-b border-stone-800">
                              <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800 align-middle w-[30%]">
                                Tháng
                              </th>
                              <th className="px-2 py-3 text-xs sm:text-sm font-bold text-stone-900 align-middle">
                                sẽ có 4 ngày hoắc đạo
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-800">
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">1+7</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Ngọ-Mão-Hợi-Dậu</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">2+8</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Thân-Tỵ-Sửu-Hợi</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">3+9</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Tuất-Mùi-Sửu-Hợi</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">4+10</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Tý-Dậu-Tỵ-Mão</td>
                            </tr>
                            <tr className="border-b border-stone-800">
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">5+11</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Dần-Hợi-Mùi-Tỵ</td>
                            </tr>
                            <tr>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900 border-r border-stone-800">6+12</td>
                              <td className="px-2 py-3.5 text-xs sm:text-sm font-bold text-stone-900">Thìn-Sửu-Dậu-Mùi</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Embedded Playable Video Modal Lightbox */}
      {activeVideoId && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="w-full max-w-3xl aspect-video bg-black rounded-3xl overflow-hidden border-2 border-yellow-500/20 shadow-2xl relative">
            <button
              onClick={() => setActiveVideoId(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-all z-50 cursor-pointer"
              title="Đóng video"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="no-referrer"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Elegant Eastern footer */}
      <footer className="w-full bg-stone-900 text-stone-400 py-6 text-center text-xs sm:text-sm border-t-2 gold-border mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-yellow-500" />
            <span className="font-medium text-stone-300">© 2026 Phong Tử Vi - Xem Tuổi Vợ Chồng</span>
          </div>
          <p className="text-stone-500 italic max-w-md text-xs text-center sm:text-right">
            “Đức năng thắng số, nhân hòa thắng địa khí” - Xem phong thủy cốt ở tâm lành, lấy yêu thương và nhường nhịn làm gốc rễ hạnh phúc gia đình.
          </p>
        </div>
      </footer>

      {/* Banking QR Modal */}
      {isQrModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="bg-gradient-to-b from-stone-900 to-stone-950 border-2 border-yellow-500 rounded-3xl p-6 w-full max-w-2xl shadow-2xl space-y-5 relative text-center my-8">
            {/* Close button */}
            <button 
              onClick={() => setIsQrModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-800 text-stone-400 hover:text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h4 className="font-serif text-xl font-bold text-yellow-100 flex items-center justify-center gap-2">
                <Coins className="w-6 h-6 text-yellow-500 animate-bounce" />
                Gieo Duyên &amp; Ủng Hộ Tác Giả
              </h4>
              <p className="text-xs text-stone-400">Quét một trong hai mã QR dưới đây bằng app Ngân hàng để chuyển khoản nhanh 24/7</p>
            </div>

            {/* 2 Columns Layout for QR Codes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              
              {/* Vietcombank Column */}
              <div className="bg-stone-900/60 p-4 rounded-2xl border border-emerald-500/20 flex flex-col justify-between space-y-4">
                <div className="text-emerald-400 font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 border-b border-emerald-500/10 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                  Mã QR VIETCOMBANK (VCB)
                </div>
                
                {/* QR Card Container */}
                <div className="bg-white p-3 rounded-xl shadow-inner border border-stone-200 flex flex-col items-center justify-center aspect-square max-w-[210px] mx-auto w-full">
                  <img 
                    src="https://img.vietqr.io/image/VCB-0351001013590-compact2.jpg?accountName=HOANG%20VAN%20PHONG" 
                    alt="Mã QR Chuyển khoản Vietcombank HOANG VAN PHONG" 
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>

                {/* Text Information */}
                <div className="bg-stone-950/80 border border-emerald-500/10 rounded-xl p-3 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Chủ tài khoản:</span>
                    <span className="font-bold text-yellow-100 uppercase">HOANG VAN PHONG</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Số tài khoản:</span>
                    <span className="font-mono font-bold text-yellow-400 text-sm">0351001013590</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Ngân hàng:</span>
                    <span className="font-bold text-stone-300">Vietcombank</span>
                  </div>
                </div>
              </div>

              {/* MB Bank Column */}
              <div className="bg-stone-900/60 p-4 rounded-2xl border border-blue-500/20 flex flex-col justify-between space-y-4">
                <div className="text-blue-400 font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 border-b border-blue-500/10 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse inline-block" />
                  Mã QR MB BANK
                </div>
                
                {/* QR Card Container */}
                <div className="bg-white p-3 rounded-xl shadow-inner border border-stone-200 flex flex-col items-center justify-center aspect-square max-w-[210px] mx-auto w-full">
                  <img 
                    src="https://img.vietqr.io/image/MB-0359024580-compact2.jpg?accountName=HOANG%20VAN%20PHONG" 
                    alt="Mã QR Chuyển khoản MB Bank HOANG VAN PHONG" 
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>

                {/* Text Information */}
                <div className="bg-stone-950/80 border border-blue-500/10 rounded-xl p-3 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Chủ tài khoản:</span>
                    <span className="font-bold text-yellow-100 uppercase">HOANG VAN PHONG</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Số tài khoản:</span>
                    <span className="font-mono font-bold text-yellow-400 text-sm">0359024580</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Ngân hàng:</span>
                    <span className="font-bold text-stone-300">MB Bank (Quân Đội)</span>
                  </div>
                </div>
              </div>

            </div>

            <p className="text-[10px] text-stone-500 italic pt-2">
              * Quét mã QR bằng ứng dụng ngân hàng di động của bạn để tự động điền số tài khoản, chủ tài khoản và nhận diện chuyển khoản nhanh 24/7.
            </p>
          </div>
        </div>
      )}

      {/* Ancient Books Modal */}
      {isBookModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="bg-[#fcf8f2] border-2 border-amber-700 rounded-3xl p-6 sm:p-8 w-full max-w-2xl shadow-2xl space-y-6 relative my-8">
            {/* Close button */}
            <button 
              onClick={() => {
                setIsBookModalOpen(false);
                setIsAddBookOpen(false);
                setIsEditBookOpen(false);
              }}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-amber-100/50 text-amber-900 hover:bg-amber-200 transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 border-b border-amber-700/20 pb-4">
              <h4 className="font-serif text-2xl font-bold text-red-950 flex items-center justify-center gap-2">
                <BookOpen className="w-6 h-6 text-red-800 animate-pulse" />
                Thư Viện Sách Cổ Xem Tuổi Vợ Chồng
              </h4>
              <p className="text-xs text-amber-800 font-bold">Tài liệu tuyển chọn chính thống - Xem &amp; tải MIỄN PHÍ qua Google Drive</p>
              
              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => {
                    setBookTitle("");
                    setBookAuthor("");
                    setBookLinkText("");
                    setBookUrl("");
                    setIsAddBookOpen(true);
                    setIsEditBookOpen(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Thêm Sách Cổ
                </button>
              </div>
            </div>

            {/* Add Book Form */}
            {isAddBookOpen && (
              <form onSubmit={handleAddBookSubmit} className="bg-amber-100/40 p-4 border border-amber-700/20 rounded-2xl space-y-3 animate-fade-in text-left">
                <div className="flex justify-between items-center pb-1 border-b border-amber-700/10">
                  <h5 className="font-serif font-extrabold text-red-950 text-sm">Thêm Sách Cổ Mới</h5>
                  <button 
                    type="button" 
                    onClick={() => setIsAddBookOpen(false)} 
                    className="text-stone-500 hover:text-stone-700 text-xs font-bold"
                  >
                    Hủy
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Tên sách <span className="text-red-600">*</span></label>
                    <input 
                      type="text" 
                      value={bookTitle} 
                      onChange={(e) => setBookTitle(e.target.value)} 
                      placeholder="Nhập tên sách..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Tác giả / Nguồn</label>
                    <input 
                      type="text" 
                      value={bookAuthor} 
                      onChange={(e) => setBookAuthor(e.target.value)} 
                      placeholder="Tác giả hoặc nguồn..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Đường dẫn xem sách <span className="text-red-600">*</span></label>
                    <input 
                      type="url" 
                      value={bookUrl} 
                      onChange={(e) => setBookUrl(e.target.value)} 
                      placeholder="https://drive.google.com/..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Chữ hiển thị trên nút tải (Không nhập sẽ tự động tạo)</label>
                    <input 
                      type="text" 
                      value={bookLinkText} 
                      onChange={(e) => setBookLinkText(e.target.value)} 
                      placeholder="Ví dụ: Xem và tải MIỄN PHÍ..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-lg text-xs transition-colors cursor-pointer">
                  Lưu Sách Cổ Mới
                </button>
              </form>
            )}

            {/* Edit Book Form */}
            {isEditBookOpen && (
              <form onSubmit={handleSaveEditBook} className="bg-amber-100/40 p-4 border border-amber-700/20 rounded-2xl space-y-3 animate-fade-in text-left">
                <div className="flex justify-between items-center pb-1 border-b border-amber-700/10">
                  <h5 className="font-serif font-extrabold text-red-950 text-sm">Chỉnh Sửa Sách Cổ</h5>
                  <button 
                    type="button" 
                    onClick={() => { setIsEditBookOpen(false); setEditingBookId(null); }} 
                    className="text-stone-500 hover:text-stone-700 text-xs font-bold"
                  >
                    Hủy
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Tên sách <span className="text-red-600">*</span></label>
                    <input 
                      type="text" 
                      value={bookTitle} 
                      onChange={(e) => setBookTitle(e.target.value)} 
                      placeholder="Nhập tên sách..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Tác giả / Nguồn</label>
                    <input 
                      type="text" 
                      value={bookAuthor} 
                      onChange={(e) => setBookAuthor(e.target.value)} 
                      placeholder="Tác giả hoặc nguồn..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Đường dẫn xem sách <span className="text-red-600">*</span></label>
                    <input 
                      type="url" 
                      value={bookUrl} 
                      onChange={(e) => setBookUrl(e.target.value)} 
                      placeholder="https://drive.google.com/..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-amber-950 mb-1">Chữ hiển thị trên nút tải</label>
                    <input 
                      type="text" 
                      value={bookLinkText} 
                      onChange={(e) => setBookLinkText(e.target.value)} 
                      placeholder="Ví dụ: Xem và tải MIỄN PHÍ..." 
                      className="w-full text-xs p-2 rounded-lg border border-amber-700/20 bg-white focus:outline-amber-700"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-2 bg-amber-700 hover:bg-amber-800 text-white font-extrabold rounded-lg text-xs transition-colors cursor-pointer">
                  Cập Nhật Thay Đổi
                </button>
              </form>
            )}

            <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar">
              {books.map((book, index) => (
                <div 
                  key={book.id} 
                  className="bg-white rounded-2xl p-4 border border-amber-700/10 hover:border-amber-700/30 hover:bg-amber-50/30 transition-all shadow-xs flex flex-col justify-between gap-3 text-left"
                >
                  <div className="space-y-1">
                    <div className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-100 text-red-800 text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex justify-between items-start gap-2">
                          <h5 className="font-serif font-extrabold text-red-950 text-sm leading-snug">
                            {book.title}
                          </h5>
                          {/* Edit / Delete action buttons */}
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => handleOpenEditBook(book)}
                              className="p-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer"
                              title="Sửa sách cổ"
                            >
                              <Pencil className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteBook(book.id)}
                              className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                              title="Xóa sách cổ"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        {book.author && (
                          <p className="text-[10px] text-stone-500 font-bold">Tác giả / Nguồn: {book.author}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-red-700 hover:bg-red-800 text-white font-extrabold rounded-xl text-xs transition-all shadow-xs cursor-pointer text-center whitespace-normal break-words hover:scale-[1.02] active:scale-[0.98]"
                    title={book.linkText}
                  >
                    <FileText className="w-4 h-4 shrink-0 text-yellow-300 animate-pulse" />
                    <span className="text-left text-[11px] font-bold line-clamp-2 leading-tight">{book.linkText}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              ))}
              {books.length === 0 && (
                <div className="text-center py-8 text-stone-500 font-medium text-xs">
                  Chưa có sách cổ nào trong thư viện. Quý vị vui lòng bấm "Thêm Sách Cổ" để thêm tài liệu mới!
                </div>
              )}
            </div>

            <div className="bg-amber-100/50 rounded-xl p-3 text-center border border-amber-700/10">
              <p className="text-[10px] text-amber-950 font-bold italic">
                * Tất cả liên kết trên trỏ tới Google Drive chính thức dạng PDF/Hình ảnh chất lượng cao để quý vị lưu trữ miễn phí.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cung Tuổi Vợ Chồng Input Modal */}
      {isCungTuoiModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="bg-[#fcf8f2] border-2 border-red-800 rounded-3xl p-6 sm:p-8 w-full max-w-2xl shadow-2xl space-y-6 relative my-8">
            {/* Close button */}
            <button 
              onClick={() => setIsCungTuoiModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-red-100/50 text-red-900 hover:bg-red-200 transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 border-b border-red-800/20 pb-4">
              <h4 className="font-serif text-2xl font-bold text-red-950 flex items-center justify-center gap-2">
                <Heart className="w-6 h-6 text-red-700 fill-red-700" />
                Cung Tuổi Vợ Chồng Luận Giải Chi Tiết
              </h4>
              <p className="text-xs text-amber-800 font-bold uppercase tracking-wider">Cổ Thư Di Lục Truyền Đời</p>
            </div>

            {/* Tab Selector */}
            <div className="flex flex-wrap border-b border-red-800/10 -mt-2 bg-stone-100/50 p-1 rounded-xl gap-1">
              <button
                onClick={() => setActiveCungTuoiTab("Càn")}
                className={`flex-1 min-w-[120px] py-1.5 text-center font-serif font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer ${
                  activeCungTuoiTab === "Càn"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-stone-600 hover:text-red-900 hover:bg-stone-200/50"
                }`}
              >
                Chồng Cung Càn (Bức ảnh 1)
              </button>
              <button
                onClick={() => setActiveCungTuoiTab("Khảm")}
                className={`flex-1 min-w-[120px] py-1.5 text-center font-serif font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer ${
                  activeCungTuoiTab === "Khảm"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-stone-600 hover:text-red-900 hover:bg-stone-200/50"
                }`}
              >
                Chồng Cung Khảm (Bức ảnh 2)
              </button>
              <button
                onClick={() => setActiveCungTuoiTab("Cấn")}
                className={`flex-1 min-w-[120px] py-1.5 text-center font-serif font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer ${
                  activeCungTuoiTab === "Cấn"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-stone-600 hover:text-red-900 hover:bg-stone-200/50"
                }`}
              >
                Chồng Cung Cấn (Bức ảnh 3)
              </button>
              <button
                onClick={() => setActiveCungTuoiTab("Chấn")}
                className={`flex-1 min-w-[120px] py-1.5 text-center font-serif font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer ${
                  activeCungTuoiTab === "Chấn"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-stone-600 hover:text-red-900 hover:bg-stone-200/50"
                }`}
              >
                Chồng Cung Chấn (Bức ảnh 4)
              </button>
              <button
                onClick={() => setActiveCungTuoiTab("Tốn")}
                className={`flex-1 min-w-[120px] py-1.5 text-center font-serif font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer ${
                  activeCungTuoiTab === "Tốn"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-stone-600 hover:text-red-900 hover:bg-stone-200/50"
                }`}
              >
                Chồng Cung Tốn (Bức ảnh 5)
              </button>
              <button
                onClick={() => setActiveCungTuoiTab("Ly")}
                className={`flex-1 min-w-[120px] py-1.5 text-center font-serif font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer ${
                  activeCungTuoiTab === "Ly"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-stone-600 hover:text-red-900 hover:bg-stone-200/50"
                }`}
              >
                Chồng Cung Ly (Bức ảnh 6)
              </button>
              <button
                onClick={() => setActiveCungTuoiTab("Khôn")}
                className={`flex-1 min-w-[120px] py-1.5 text-center font-serif font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer ${
                  activeCungTuoiTab === "Khôn"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-stone-600 hover:text-red-900 hover:bg-stone-200/50"
                }`}
              >
                Chồng Cung Khôn (Bức ảnh 7)
              </button>
            </div>

            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2 text-gray-950 font-serif leading-relaxed text-sm sm:text-base [&_p]:text-gray-950 [&_p]:font-bold [&_p]:not-italic">
              {activeCungTuoiTab === "Càn" && (
                <div className="space-y-6 text-center">
                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng cung Càn lấy vợ cung Đoài (Sanh khí)</p>
                    <p className="text-stone-800 italic">Ấm êm gia đạo trong ngoài êm vui</p>
                    <p className="text-stone-800 italic">Nợ duyên gắn bó trọn đời,</p>
                    <p className="text-stone-850 italic font-medium">Thê vinh tứ quí số người giàu sang.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Càn lấy vợ cung Chấn (Ngũ Qủy)</p>
                    <p className="text-stone-800 italic">Trước sau bất tường nợ duyên lận đận.</p>
                    <p className="text-stone-800 italic">Tâm lý chồng vợ không hoà,</p>
                    <p className="text-stone-850 italic font-medium">Khiến nên sinh kế quanh năm túng quẩn.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng càn lấy vợ cung Khôn (Phước đức)</p>
                    <p className="text-stone-800 italic">Được soó phước đức trường tồn ấm no.</p>
                    <p className="text-stone-800 italic">Lộc tài như nước tràn vô,</p>
                    <p className="text-stone-850 italic font-medium">Cửa nhà đồ sộ quy mô ruộng vườn.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Càn lấy vợ cung Khảm (Lục sát)</p>
                    <p className="text-stone-800 italic">Lục sát phạm ắt phu thê buồn thảm!</p>
                    <p className="text-stone-800 italic">Kim cải dở dang nửa đời,</p>
                    <p className="text-stone-850 italic font-medium">Duyên nợ đổi dời tương tư ly tán…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Càn lấy vợ cung Tốn (Hoạ hại)</p>
                    <p className="text-stone-800 italic">Trước hợp sau lìa vô cùng khốn đốn!</p>
                    <p className="text-stone-800 italic">Con cái trưởng thành cút côi,</p>
                    <p className="text-stone-850 italic font-medium">Hình ngục oan khiên vợ chồng thương tổn!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Càn lấy vợ cung Cấn (Thiên y)</p>
                    <p className="text-stone-800 italic">May mắn cuộc đời vượng tài phấn chấn.</p>
                    <p className="text-stone-800 italic">Tình yêu lửa đượm hương nồng…</p>
                    <p className="text-stone-850 italic font-medium">Rể thảo, dâu hiền an nhàn hậu vận…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Càn lấy vợ cung Ly (Tuyệt mạng)</p>
                    <p className="text-stone-800 italic">Nợ duyên cầm chắc sầu bi khóc thầm!</p>
                    <p className="text-stone-800 italic">Ái ân lỡ nhịp sắc cầm,</p>
                    <p className="text-stone-850 italic font-medium">Mới hay căn kiếp số phần hẩm hiu!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Càn lấy vợ cung Càn (Phục vị)</p>
                    <p className="text-stone-800 italic">Bậc trung được số giàu sang tuổi già.</p>
                    <p className="text-stone-800 italic">Vợ chồng bạch thủ thanh gia,</p>
                    <p className="text-stone-850 italic font-medium">Trung niên gây dựng cửa nhà yên vui…</p>
                  </div>
                </div>
              )}

              {activeCungTuoiTab === "Khảm" && (
                <div className="space-y-6 text-center">
                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Tốn (Sanh khí)</p>
                    <p className="text-stone-800 italic">Mạng thọ duyên bền sống vui an ổn,</p>
                    <p className="text-stone-800 italic">Số không sang nhưng no lành,</p>
                    <p className="text-stone-850 italic font-medium">Gia đạo thuận hoà và con cái tốt...</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Cấn (Ngũ quỷ)</p>
                    <p className="text-stone-800 italic">Giàu có mấy lần hồi cũng phá sản!</p>
                    <p className="text-stone-800 italic">Duyên nợ ắt phải lỡ làng,</p>
                    <p className="text-stone-850 italic font-medium">Con cái lớn lên đàn điếm du đãng...</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Ly (Phước đức)</p>
                    <p className="text-stone-800 italic">Thuỷ chung như nhứt ai bì phong lưu!</p>
                    <p className="text-stone-800 italic">Vợ chồng có số sang giàu,</p>
                    <p className="text-stone-850 italic font-medium">Hưởng của phụ ấm trước sau an nhàn...</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Càn (Lục sát)</p>
                    <p className="text-stone-800 italic">Tang thương từ thuở hai đàng hiệp hôn.</p>
                    <p className="text-stone-800 italic">Buồn cho duyên nợ long đong,</p>
                    <p className="text-stone-850 italic font-medium">Bất hoà tâm lý vợ chồng đảo điên...</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Đoài (Họa hại)</p>
                    <p className="text-stone-800 italic">Ấm êm bỗng chốc ách tai buộc ràng.</p>
                    <p className="text-stone-800 italic">Số phần chồng vợ đeo mang,</p>
                    <p className="text-stone-850 italic font-medium">Suốt đời khổ hận sầu than đêm ngày!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Chấn (Thiên y)</p>
                    <p className="text-stone-800 italic">Quan lộc uy quyền đời sống sung mãn</p>
                    <p className="text-stone-800 italic">Thế vinh tử quý rõ ràng,</p>
                    <p className="text-stone-850 italic font-medium">Duyên nợ vợ chồng da mồi tóc bạc…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Khôn (Tuyệt mạng)</p>
                    <p className="text-stone-800 italic">Lo âu mắc phải dập dồn ốm đau.</p>
                    <p className="text-stone-800 italic">Tiền bạc hết biệt ly sầu,</p>
                    <p className="text-stone-850 italic font-medium">Không chồng thì vợ cũng vào cõi âm!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khảm lấy vợ cung Khảm (Phục vị)</p>
                    <p className="text-stone-800 italic">Bình thường cuộc sống nợ duyên êm thấm.</p>
                    <p className="text-stone-800 italic">Gia đạo tiền định an bài,</p>
                    <p className="text-stone-850 italic font-medium">Một đời keo sơn áo cơm no ấm!</p>
                  </div>
                </div>
              )}

              {activeCungTuoiTab === "Cấn" && (
                <div className="space-y-6 text-center">
                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lấy vợ cung Khảm (ngũ quỷ)</p>
                    <p className="text-stone-800 italic">Duyên nợ nửa đời chuốc nhiều ảm đạm.</p>
                    <p className="text-stone-800 italic">Số ắt dời đổi hai lần,</p>
                    <p className="text-stone-850 italic font-medium">Nếu không thì phải lâm vòng hoạn nạn!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lấy vợ cung Khôn (sanh khí)</p>
                    <p className="text-stone-800 italic">Sống đời loan phụng phước tồn hậu lai.</p>
                    <p className="text-stone-800 italic">Quan lộc có hưởng hoạch tài,</p>
                    <p className="text-stone-850 italic font-medium">Nhà cao cửa rộng quyền oai vô cùng…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lấy vợ cung Đoài (phước đức)</p>
                    <p className="text-stone-800 italic">Đẹp duyên cá nước tiền tài vượng hưng.</p>
                    <p className="text-stone-800 italic">Số nầy thời vận đáng mừng,</p>
                    <p className="text-stone-850 italic font-medium">Hào con hào của bậc trung thanh nhàn…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lấy vợ cung Chấn (lục sát)</p>
                    <p className="text-stone-800 italic">Sản nghiệp sẵn sàng lần hồi tẩu tán.</p>
                    <p className="text-stone-800 italic">Phu phụ tâm lý nghịch thường,</p>
                    <p className="text-stone-850 italic font-medium">Sau trước hạnh phúc gia đình hư nát!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lầy vợ cung Ly (hoạ hại)</p>
                    <p className="text-stone-800 italic">Bất tường tai ách sầu bi gia đình!</p>
                    <p className="text-stone-800 italic">Yêu đương một tấm chân tình,</p>
                    <p className="text-stone-850 italic font-medium">Cũng chưa được đôi mình sánh đôi…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lấy vợ cung Càn (thiên y)</p>
                    <p className="text-stone-800 italic">Phu thê dẫu có nghèo nàn không lo.</p>
                    <p className="text-stone-800 italic">Trung niên được tuổi trời cho</p>
                    <p className="text-stone-850 italic font-medium">Hậu vận sung mãn quy mô ruộng vườn.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lấy vợ cung Tốn (tuyệt mạng)</p>
                    <p className="text-stone-800 italic">Căn phần khó tránh tóc tang thương tổn.</p>
                    <p className="text-stone-800 italic">Trong hai chắc mất một người,</p>
                    <p className="text-stone-850 italic font-medium">Tử biệt đừng hòng tìm phương chạy chốn!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Cấn lấy vợ cung Cấn (phục vị)</p>
                    <p className="text-stone-800 italic">Số được vui hưởng thê hoà phu thuận</p>
                    <p className="text-stone-800 italic">Phong lưu nhàn hạ bậc trung</p>
                    <p className="text-stone-850 italic font-medium">Một đời ái tình nợ duyên an phận…</p>
                  </div>
                </div>
              )}

              {activeCungTuoiTab === "Chấn" && (
                <div className="space-y-6 text-center">
                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lấy vợ cung Ly (Sanh khí)</p>
                    <p className="text-stone-800 italic">Hiệp hôn cang lệ trọn nghi thuỷ chung.</p>
                    <p className="text-stone-800 italic">Mạng phú quý, cháu con hùng,</p>
                    <p className="text-stone-850 italic font-medium">Lớn lên số ắt phước hồng quyền uy!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lấy vợ cung Càn (Ngũ quỷ)</p>
                    <p className="text-stone-800 italic">Gia đình xáo trộn điêu tàn lửa hương.</p>
                    <p className="text-stone-800 italic">Nửa chừng xuân mộng thê lương,</p>
                    <p className="text-stone-850 italic font-medium">Uyên ương bỏ gánh cang thường từ đây…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lấy vợ cung Tốn (Phước đức)</p>
                    <p className="text-stone-800 italic">Trung niên hậu vận sang giàu hưởng trọn.</p>
                    <p className="text-stone-800 italic">Cuộc tình bền vững mặn nồng,</p>
                    <p className="text-stone-850 italic font-medium">Sanh trai đầu lòng trưởng thành quan lớn!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lấy vợ cung Cấn (Lục sát)</p>
                    <p className="text-stone-800 italic">Có số phu thê âm thầm tủi hận.</p>
                    <p className="text-stone-800 italic">Gia đạo lục đục bất hoà,</p>
                    <p className="text-stone-850 italic font-medium">Đời sống cơ hàn, con cái lận đận…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lấy vợ cung Khôn (Hoạ hại)</p>
                    <p className="text-stone-800 italic">Nợ duyên khốn đốn dập dồn oan khiên.</p>
                    <p className="text-stone-800 italic">Trong ngoài thân thế đảo điên,</p>
                    <p className="text-stone-850 italic font-medium">Tai ương tật bệnh dính liền bên lưng!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lấy vợ cung Khảm (Thiên y)</p>
                    <p className="text-stone-800 italic">Trăm tuổi phu thê nghĩa tình nồng thắm.</p>
                    <p className="text-stone-800 italic">Vinh hiển thụ hưởng vững bền,</p>
                    <p className="text-stone-850 italic font-medium">Rể thảo dâu hiền cả nhà êm ấm…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lấy vợ cung Đoài (Tuyệt mạng)</p>
                    <p className="text-stone-800 italic">Nợ duyên sau trước thiệt thòi lứa đôi.</p>
                    <p className="text-stone-800 italic">Vợ chồng không ở trọn đời,</p>
                    <p className="text-stone-850 italic font-medium">Cháu con bất lợi cút côi luỵ phiền!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Chấn lầy vợ cung Chấn (phục vị)</p>
                    <p className="text-stone-800 italic">Trong tình duyên nợ tiền hậu như nhứt.</p>
                    <p className="text-stone-800 italic">Có số no ấm cả đời,</p>
                    <p className="text-stone-850 italic font-medium">Gia đạo yên vui trên hoà dưới thuận!</p>
                  </div>
                </div>
              )}

              {activeCungTuoiTab === "Tốn" && (
                <div className="space-y-6 text-center">
                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Khảm (Sanh khí)</p>
                    <p className="text-stone-800 italic">Tiền định phu thê hiệp vầy duyên thắm.</p>
                    <p className="text-stone-800 italic">Lộc tài phát vượng huy hoàng,</p>
                    <p className="text-stone-850 italic font-medium">Con cái lớn lên sống đời nhung gấm…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Khôn (Ngũ quỷ)</p>
                    <p className="text-stone-800 italic">Sanh cơ khốn đốn bôn chôn cũng hoài!</p>
                    <p className="text-stone-800 italic">Nợ duyên vốn đã an bài,</p>
                    <p className="text-stone-850 italic font-medium">Trung niên ắt phải đổi thay cuộc tình…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Chấn (Phước đức)</p>
                    <p className="text-stone-800 italic">Được số phú quý trọn đời an phận.</p>
                    <p className="text-stone-800 italic">Bạc tiền điền sản thặng dư,</p>
                    <p className="text-stone-850 italic font-medium">Duyên nợ vợ chồng trăm năm viên mãn!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Đoài (Lục sát)</p>
                    <p className="text-stone-800 italic">Hiệp hôn đã thấy đeo đai khổ phiền.</p>
                    <p className="text-stone-800 italic">Cửa nhà sa sút ngửa nghiêng,</p>
                    <p className="text-stone-850 italic font-medium">Gây điều đổi nợ thay duyên phũ phàng.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Càn (Hoạ hại)</p>
                    <p className="text-stone-800 italic">Yêu đương tác hợp buồn than đêm ngày.</p>
                    <p className="text-stone-800 italic">Triền miên tai ách không hay,</p>
                    <p className="text-stone-850 italic font-medium">Nợ duyên sầu muộn đắng cay cuộc đời.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Ly (Thiên y)</p>
                    <p className="text-stone-800 italic">Mạng trường thân thế ai bì được đâu.</p>
                    <p className="text-stone-800 italic">Uy quyền tiền bạc bền lâu,</p>
                    <p className="text-stone-850 italic font-medium">Nợ duyên hạnh hưởng sang giàu trăm năm.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Cấn (Tuyệt mạng)</p>
                    <p className="text-stone-800 italic">Chưa chung gối chăn ái tình thoả mãn.</p>
                    <p className="text-stone-800 italic">Số goá lẻ mạng khó toàn,</p>
                    <p className="text-stone-850 italic font-medium">Duyên nợ đôi đàng rã rời ân hận!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Tốn lấy vợ cung Tốn (Phục vị)</p>
                    <p className="text-stone-800 italic">Bình thường đời sống thân danh tốt…</p>
                    <p className="text-stone-800 italic">Ba sinh duyên đẹp tình nồng,</p>
                    <p className="text-stone-850 italic font-medium">Sự nghiệp tử tôn tấn tài vượng lộc!</p>
                  </div>
                </div>
              )}

              {activeCungTuoiTab === "Ly" && (
                <div className="space-y-6 text-center">
                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Chấn (Sanh khí)</p>
                    <p className="text-stone-800 italic">Ý hợp tâm đầu làm nên gia thất.</p>
                    <p className="text-stone-800 italic">Trọn đời nhàn hạ phong lưu,</p>
                    <p className="text-stone-850 italic font-medium">Trung niên hậu vận thành công mọi mặt.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Đoài (Ngũ quỷ)</p>
                    <p className="text-stone-800 italic">Bạc tiền bạo phát, nhưng hoài công lao;</p>
                    <p className="text-stone-800 italic">Nửa đời căn kiếp ba đào,</p>
                    <p className="text-stone-850 italic font-medium">Cửa nhà điền sản tiêu hao không còn!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Khảm (Phước đức)</p>
                    <p className="text-stone-800 italic">Được số hiển đạt phu vinh thê ấm.</p>
                    <p className="text-stone-800 italic">Tình yêu hương lửa mặn nồng,</p>
                    <p className="text-stone-850 italic font-medium">Tương lai con cái trưởng thành khoa bảng.</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Khôn (Lục sát)</p>
                    <p className="text-stone-800 italic">Kiết hung luân chuyển dập dồn âu lo.</p>
                    <p className="text-stone-800 italic">Trai sa đọa gái lẳng lơ,</p>
                    <p className="text-stone-850 italic font-medium">Trước sau rồi cũng hững hờ nợ duyên…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Cấn (Hoạ hại)</p>
                    <p className="text-stone-800 italic">Tiền hậu phu thê thuỷ chung bất nhứt;</p>
                    <p className="text-stone-800 italic">Sống đời tật ách đeo mang,</p>
                    <p className="text-stone-850 italic font-medium">Vợ chồng đa đoan thiệt thòi thân phận!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Tốn (Thiên y)</p>
                    <p className="text-stone-800 italic">Căn mạng nợ duyên trời cho yên ổn!</p>
                    <p className="text-stone-800 italic">Cả đời ấm cúng giàu sang,</p>
                    <p className="text-stone-850 italic font-medium">Con cái gái trai vẹn toàn căn bổn…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Càn (Tuyệt mạng)</p>
                    <p className="text-stone-800 italic">Nợ duyên gãy gánh giữa đàng thảm thương!</p>
                    <p className="text-stone-800 italic">Cho hay cái số đoạn trường,</p>
                    <p className="text-stone-850 italic font-medium">Lụy phiền ly tán bất tường phu thê!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Ly lấy vợ cung Ly (Phục vị)</p>
                    <p className="text-stone-800 italic">Ái tình hương lửa trọn nghì thuỷ chung.</p>
                    <p className="text-stone-800 italic">Bạc tiền giàu có bậc trung,</p>
                    <p className="text-stone-850 italic font-medium">Thân danh hậu vận lãy lừng tiếng thơm!</p>
                  </div>
                </div>
              )}

              {activeCungTuoiTab === "Khôn" && (
                <div className="space-y-6 text-center">
                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khôn lấy vợ cung Cấn (sanh khí)</p>
                    <p className="text-stone-800 italic">Sanh cơ mọi bề thời hưng phấn chấn.</p>
                    <p className="text-stone-800 italic">Gia đạo sau trước thuận hoà,</p>
                    <p className="text-stone-850 italic font-medium">Thừa thãi trong ngoài ruộng vườn điền sản…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khôn lấy vợ cung Tốn (ngũ quỷ)</p>
                    <p className="text-stone-800 italic">Cuộc đời chật vật số cực thiếu thốn.</p>
                    <p className="text-stone-800 italic">Duyên nợ lận đận nghịch thường,</p>
                    <p className="text-stone-850 italic font-medium">Con cái bất hoà lớn lên cùng khốn!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khôn lấy vợ cung Càn (phước đức)</p>
                    <p className="text-stone-800 italic">Hay duyên phải nợ tiền căn định phần;</p>
                    <p className="text-stone-800 italic">Bổn mạng lại có quý nhân,</p>
                    <p className="text-stone-850 italic font-medium">Được số phú quý vinh thân an nhàn…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khôn lấy vợ cung Ly (lục sát)</p>
                    <p className="text-stone-800 italic">Nợ duyên ắt chịu sầu bi tháng ngày.</p>
                    <p className="text-stone-800 italic">Đa truân hộ luỵ nạn tai,</p>
                    <p className="text-stone-850 italic font-medium">Căn định lục hại tương lai mơ hồ!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khôn lấy vợ cung Chấn (hoạ hại)</p>
                    <p className="text-stone-800 italic">Không hình ngục thì cũng bị bịnh tật;</p>
                    <p className="text-stone-800 italic">Duyên nợ lắm vấp khổ buồn,</p>
                    <p className="text-stone-850 italic font-medium">Đời sống lầm than sinh cơ chật vật…</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khôn lấy vợ cung Đoài (thiên y)</p>
                    <p className="text-stone-800 italic">Mạng tường hưởng thọ lộc tài dài lâu.</p>
                    <p className="text-stone-800 italic">Con trai hiển đạt công hầu,</p>
                    <p className="text-stone-850 italic font-medium">Gái hiền rể thảo trước sau toại lòng</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chông Khôn lấy vợ cung Khảm (tuyệt mạng)</p>
                    <p className="text-stone-800 italic">Căn phần nợ duyên chuốc lấy sầu thảm!</p>
                    <p className="text-stone-800 italic">Số phải dở dang nửa đời,</p>
                    <p className="text-stone-850 italic font-medium">Chồng vợ hai người đổi dời ly tán!</p>
                  </div>

                  <div className="text-red-800/40 font-sans text-xs select-none font-bold">o0o</div>

                  <div className="bg-white/60 p-4 sm:p-5 rounded-2xl border border-red-800/10 shadow-xs">
                    <p className="font-bold text-red-850 text-base sm:text-lg mb-1">Chồng Khôn lấy vợ cung Khôn (phục vị)</p>
                    <p className="text-stone-800 italic">Keo sơn gắn bó cháu con vẹn toàn.</p>
                    <p className="text-stone-800 italic">Trung niên mấy lượt thăng trầm,</p>
                    <p className="text-stone-850 italic font-medium">Hậu vận phú quý trăm phần phong lưu!</p>
                  </div>
                </div>
              )}
            </div>

            <div className="text-center pt-2 border-t border-red-800/10">
              <button 
                onClick={() => setIsCungTuoiModalOpen(false)}
                className="px-6 py-2 bg-red-800 hover:bg-red-900 text-white font-bold text-sm rounded-xl transition-all shadow-md cursor-pointer"
              >
                Đóng Luận Giải
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Control Panel Modal */}
      {isAdminOpen && userEmail.toLowerCase().trim() === "hoangvanphong1998.286mk@gmail.com" && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="bg-[#fcf8f2] border-2 border-amber-700 rounded-3xl p-6 sm:p-8 w-full max-w-2xl shadow-2xl space-y-6 relative my-8 text-neutral-900">
            {/* Close button */}
            <button 
              onClick={() => setIsAdminOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-amber-100/50 text-amber-900 hover:bg-amber-200 transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 border-b border-amber-700/20 pb-4">
              <h4 className="font-serif text-2xl font-bold text-red-950 flex items-center justify-center gap-2">
                <Settings className="w-6 h-6 text-red-800 animate-[spin_10s_linear_infinite]" />
                Bảng Quản Trị Hệ Thống Tử Vi
              </h4>
              <p className="text-xs text-amber-800 font-bold">Quản lý quyền truy cập Gmail &amp; Cấu hình tài khoản ngân hàng</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Approved Emails */}
              <div className="space-y-4">
                <h5 className="font-bold text-sm text-red-950 uppercase border-b border-amber-700/10 pb-2 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-amber-800" />
                  Danh Sách Gmail Được Duyệt
                </h5>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {adminAccessData?.approvedEmails?.map((email: string, idx: number) => {
                    const isOwner = email.toLowerCase().trim() === "hoangvanphong1998.286mk@gmail.com";
                    return (
                      <div key={idx} className="flex justify-between items-center p-2 bg-amber-50 rounded-lg border border-amber-200/50 text-xs">
                        <span className="font-mono font-bold text-stone-700 truncate max-w-[140px] sm:max-w-none">{email}</span>
                        {isOwner ? (
                          <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold">Chủ sở hữu</span>
                        ) : (
                          <button 
                            onClick={async () => {
                              if (confirm(`Bạn chắc chắn muốn thu hồi quyền truy cập của ${email}?`)) {
                                try {
                                  const res = await fetch("/api/access/admin/unapprove", {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ requester: userEmail, email })
                                  });
                                  if (res.ok) {
                                    fetchAdminData();
                                    alert(`Đã xóa quyền truy cập của ${email}`);
                                  }
                                } catch (e) {
                                  console.error(e);
                                }
                              }
                            }}
                            className="text-[10px] text-red-600 hover:text-red-800 font-bold underline cursor-pointer"
                          >
                            Xóa
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Form to Add Email */}
                <div className="space-y-2 pt-2 border-t border-amber-700/10">
                  <label className="text-xs font-bold text-stone-600">Thêm Gmail mới được phép xem tử vi:</label>
                  <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="tenkhach@gmail.com"
                      value={newApproveEmail}
                      onChange={(e) => setNewApproveEmail(e.target.value)}
                      className="flex-1 bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 focus:outline-none focus:border-amber-700 font-mono"
                    />
                    <button 
                      onClick={async () => {
                        const targetEmail = newApproveEmail.trim().toLowerCase();
                        if (!targetEmail || !targetEmail.includes("@")) {
                          alert("Vui lòng nhập một Gmail hợp lệ!");
                          return;
                        }
                        try {
                          const res = await fetch("/api/access/admin/approve", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ requester: userEmail, email: targetEmail })
                          });
                          if (res.ok) {
                            setNewApproveEmail("");
                            fetchAdminData();
                            alert(`Đã thêm thành công Gmail: ${targetEmail}`);
                          } else {
                            const err = await res.json();
                            alert(err.error || "Có lỗi xảy ra");
                          }
                        } catch (e) {
                          console.error(e);
                        }
                      }}
                      className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Thêm
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Bank Details Config */}
              <div className="space-y-4">
                <h5 className="font-bold text-sm text-red-950 uppercase border-b border-amber-700/10 pb-2 flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-amber-800" />
                  Cấu Hình Tài Khoản Gieo Duyên
                </h5>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Mã ngân hàng (ví dụ: MB, VCB, TCB...):</label>
                    <input 
                      type="text" 
                      value={editBankDetails.bankId}
                      onChange={(e) => setEditBankDetails({ ...editBankDetails, bankId: e.target.value })}
                      className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-none focus:border-amber-700 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Số tài khoản ngân hàng:</label>
                    <input 
                      type="text" 
                      value={editBankDetails.accountNo}
                      onChange={(e) => setEditBankDetails({ ...editBankDetails, accountNo: e.target.value })}
                      className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-none focus:border-amber-700 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Họ tên chủ tài khoản (không dấu):</label>
                    <input 
                      type="text" 
                      value={editBankDetails.accountName}
                      onChange={(e) => setEditBankDetails({ ...editBankDetails, accountName: e.target.value.toUpperCase() })}
                      className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-none focus:border-amber-700 font-bold uppercase font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Nội dung chuyển khoản (phần đầu):</label>
                    <input 
                      type="text" 
                      value={editBankDetails.memoPrefix}
                      onChange={(e) => setEditBankDetails({ ...editBankDetails, memoPrefix: e.target.value })}
                      className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-none focus:border-amber-700"
                    />
                  </div>

                  <button 
                    onClick={async () => {
                      try {
                        const res = await fetch("/api/access/admin/bank", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ requester: userEmail, bankDetails: editBankDetails })
                        });
                        if (res.ok) {
                          setBankDetails(editBankDetails);
                          alert("Lưu thông tin tài khoản thành công!");
                        } else {
                          const err = await res.json();
                          alert(err.error || "Có lỗi xảy ra");
                        }
                      } catch (e) {
                        console.error(e);
                      }
                    }}
                    className="w-full bg-red-950 hover:bg-red-900 text-white font-bold py-2.5 rounded-xl transition-all cursor-pointer shadow-md text-center flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Lưu Thay Đổi Cấu Hình
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Admin Button */}
      {userEmail.toLowerCase().trim() === "hoangvanphong1998.286mk@gmail.com" && (
        <button
          onClick={() => {
            fetchAdminData();
            setIsAdminOpen(true);
          }}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-stone-950 font-bold p-3.5 sm:p-4 rounded-full shadow-2xl z-40 border-2 border-yellow-300/50 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer group"
          title="Bảng điều khiển Admin"
        >
          <Settings className="w-5 h-5 animate-[spin_10s_linear_infinite]" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-black tracking-wider whitespace-nowrap">QUẢN TRỊ VIÊN</span>
        </button>
      )}

    </div>
  );
}
