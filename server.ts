/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "youtube_videos.json");

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API endpoint for AI consultation
app.post("/api/luandich-ai", async (req, res) => {
  try {
    const { husband, wife, elementComp, canComp, chiComp, cungComp, totalScore, caoLyDauHinh } = req.body;

    if (!husband || !wife) {
      return res.status(400).json({ error: "Thiếu thông tin người chồng hoặc người vợ." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY chưa được cấu hình. Vui lòng thiết lập khóa trong bảng Secrets.",
      });
    }

    const prompt = `
Hãy đóng vai một Chuyên gia phong thủy, Thầy tử vi cổ học phương Đông cao tay, nho nhã, có tâm và có kiến thức uyên thâm. Bạn được yêu cầu lập một quẻ luận giải hôn nhân (Lá số Hợp Hôn) chi tiết cho cặp vợ chồng sau:

THÔNG TIN CẶP ĐÔI:
- Chồng: ${husband.name} (Sinh năm ${husband.year} - Tuổi ${husband.canChi} - Mệnh ${husband.napAm} - Cung phi ${husband.cungPhi.name} - ${husband.cungPhi.element})
- Vợ: ${wife.name} (Sinh năm ${wife.year} - Tuổi ${wife.canChi} - Mệnh ${wife.napAm} - Cung phi ${wife.cungPhi.name} - ${wife.cungPhi.element})

KẾT QUẢ ĐỒNG THANH TƯƠNG ỨNG (Bản tính toán số lý):
- Điểm hòa hợp chung: ${totalScore}/100%
- Ngũ hành bản mệnh: ${elementComp.title} (Điểm: ${elementComp.score}/10) -> ${elementComp.desc}
- Thiên Can: ${canComp.title} (Điểm: ${canComp.score}/10) -> ${canComp.desc}
- Địa Chi: ${chiComp.title} (Điểm: ${chiComp.score}/10) -> ${chiComp.desc}
- Cung Phi Bát San: ${cungComp.title} (Điểm: ${cungComp.score}/10) -> ${cungComp.desc}
- Cao Ly Đầu Hình: ${caoLyDauHinh}

YÊU CẦU LUẬN GIẢI:
Hãy viết bài luận bằng Tiếng Việt giàu chất văn học cổ truyền, lịch thiệp, tôn trọng và giàu tình cảm. Bài luận gồm các phần rõ ràng, sử dụng các tiêu đề markdown đẹp mắt:

1. **Lời Ngỏ & Tổng Quan Vận Mệnh**: Phân tích duyên nợ, nét đẹp bản mệnh của hai vợ chồng dựa trên can chi, tuổi tác. Tránh sử dụng từ ngữ gây sợ hãi hoang mang nếu điểm số thấp, thay vào đó tập trung vào tính tương trợ.
2. **Luận Thần Chi Tiết (Sự Gắn Kết Trực Tiếp)**: Luận giải sâu sắc về sự kết hợp Ngũ hành (Sự đồng điệu thể xác, sinh khí), Thiên Can (Sự thấu hiểu tinh thần, chí hướng), Địa Chi (Ứng xử hàng ngày, tính cách) và Cung Mệnh (Tài lộc, hậu vận).
3. **Ý Nghĩa Cao Ly Đầu Hình**: Phân tích quẻ Cao Ly Đầu Hình cổ xưa của chồng ${husband.can} và vợ ${wife.chi} để chỉ ra bức tranh tương lai dài lâu của gia đình.
4. **Lời Khuyên & Biện Pháp Hóa Giải**: Đây là phần QUAN TRỌNG NHẤT. Dù quẻ rất đẹp hay quẻ khắc, luôn đưa ra ít nhất 3 lời khuyên sâu sắc, thực tế về:
   - Cách ứng xử nuôi dưỡng tình yêu (Tâm lý).
   - Thiết kế phòng ngủ, hướng nhà bếp hợp phong thủy cho hai người.
   - Chọn năm sinh con hòa hợp (như tìm tuổi con làm cầu nối tương sinh).
   - Vật phẩm phong thủy gợi ý tăng cát khí gia đạo.

Lưu ý: Không dùng các từ sáo rỗng của AI. Viết súc tích, tinh tế và sâu sắc, tạo cảm giác như hai vợ chồng đang được diện kiến một bậc hiền triết phương Đông thực sự.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ interpretation: response.text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "Lỗi xử lý luận giải từ AI." });
  }
});

// API endpoints for shared YouTube videos and featured video data
app.get("/api/youtube-data", (req, res) => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      return res.json(JSON.parse(data));
    }
    return res.json({ featuredVideo: null, youtubeVideos: null });
  } catch (error) {
    console.error("Error reading youtube data:", error);
    return res.status(500).json({ error: "Lỗi khi đọc dữ liệu video." });
  }
});

app.post("/api/youtube-data", (req, res) => {
  try {
    const { featuredVideo, youtubeVideos } = req.body;
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify({ featuredVideo, youtubeVideos }, null, 2), "utf-8");
    return res.json({ success: true, featuredVideo, youtubeVideos });
  } catch (error) {
    console.error("Error saving youtube data:", error);
    return res.status(500).json({ error: "Lỗi khi lưu dữ liệu video." });
  }
});

const BOOKS_FILE = path.join(DATA_DIR, "ancient_books.json");

app.get("/api/ancient-books", (req, res) => {
  try {
    if (fs.existsSync(BOOKS_FILE)) {
      const data = fs.readFileSync(BOOKS_FILE, "utf-8");
      return res.json(JSON.parse(data));
    }
    return res.json(null);
  } catch (error) {
    console.error("Error reading ancient books data:", error);
    return res.status(500).json({ error: "Lỗi khi đọc dữ liệu sách cổ." });
  }
});

app.post("/api/ancient-books", (req, res) => {
  try {
    const { books } = req.body;
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(BOOKS_FILE, JSON.stringify(books, null, 2), "utf-8");
    return res.json({ success: true, books });
  } catch (error) {
    console.error("Error saving ancient books data:", error);
    return res.status(500).json({ error: "Lỗi khi lưu dữ liệu sách cổ." });
  }
});

const ACCESS_FILE = path.join(DATA_DIR, "access_control.json");

function getAccessData() {
  const defaultData = {
    approvedEmails: ["hoangvanphong1998.286mk@gmail.com"],
    bankDetails: {
      bankId: "MB",
      accountNo: "0359024580",
      accountName: "HOANG VAN PHONG",
      memoPrefix: "Gieo duyen Tu vi"
    }
  };
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(ACCESS_FILE)) {
      fs.writeFileSync(ACCESS_FILE, JSON.stringify(defaultData, null, 2), "utf-8");
      return defaultData;
    }
    const content = fs.readFileSync(ACCESS_FILE, "utf-8");
    const parsed = JSON.parse(content);
    if (!parsed.approvedEmails) parsed.approvedEmails = [];
    if (!parsed.approvedEmails.map((e: string) => e.toLowerCase()).includes("hoangvanphong1998.286mk@gmail.com")) {
      parsed.approvedEmails.push("hoangvanphong1998.286mk@gmail.com");
    }
    if (!parsed.bankDetails) {
      parsed.bankDetails = defaultData.bankDetails;
    }
    return parsed;
  } catch (error) {
    console.error("Error reading access data:", error);
    return defaultData;
  }
}

function saveAccessData(data: any) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!data.approvedEmails) data.approvedEmails = [];
    if (!data.approvedEmails.map((e: string) => e.toLowerCase()).includes("hoangvanphong1998.286mk@gmail.com")) {
      data.approvedEmails.push("hoangvanphong1998.286mk@gmail.com");
    }
    fs.writeFileSync(ACCESS_FILE, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error saving access data:", error);
    return false;
  }
}

app.get("/api/access/config", (req, res) => {
  const email = (req.query.email as string || "").toLowerCase().trim();
  const data = getAccessData();
  const isApproved = data.approvedEmails.map((e: string) => e.toLowerCase()).includes(email);
  return res.json({
    bankDetails: data.bankDetails,
    isApproved,
    approvedEmailsCount: data.approvedEmails.length
  });
});

app.get("/api/access/admin/data", (req, res) => {
  const requester = (req.query.requester as string || "").toLowerCase().trim();
  if (requester !== "hoangvanphong1998.286mk@gmail.com") {
    return res.status(403).json({ error: "Chỉ Admin mới có quyền truy cập." });
  }
  return res.json(getAccessData());
});

app.post("/api/access/admin/approve", (req, res) => {
  const { requester, email } = req.body;
  const reqEmail = (requester || "").toLowerCase().trim();
  if (reqEmail !== "hoangvanphong1998.286mk@gmail.com") {
    return res.status(403).json({ error: "Chỉ Admin mới có quyền phê duyệt." });
  }
  const targetEmail = (email || "").toLowerCase().trim();
  if (!targetEmail) {
    return res.status(400).json({ error: "Gmail không hợp lệ." });
  }
  const data = getAccessData();
  if (!data.approvedEmails.map((e: string) => e.toLowerCase()).includes(targetEmail)) {
    data.approvedEmails.push(targetEmail);
    saveAccessData(data);
  }
  return res.json({ success: true, approvedEmails: data.approvedEmails });
});

app.post("/api/access/admin/unapprove", (req, res) => {
  const { requester, email } = req.body;
  const reqEmail = (requester || "").toLowerCase().trim();
  if (reqEmail !== "hoangvanphong1998.286mk@gmail.com") {
    return res.status(403).json({ error: "Chỉ Admin mới có quyền thao tác." });
  }
  const targetEmail = (email || "").toLowerCase().trim();
  if (targetEmail === "hoangvanphong1998.286mk@gmail.com") {
    return res.status(400).json({ error: "Không thể xóa quyền truy cập của chính Admin." });
  }
  const data = getAccessData();
  data.approvedEmails = data.approvedEmails.filter((e: string) => e.toLowerCase() !== targetEmail);
  saveAccessData(data);
  return res.json({ success: true, approvedEmails: data.approvedEmails });
});

app.post("/api/access/admin/bank", (req, res) => {
  const { requester, bankDetails } = req.body;
  const reqEmail = (requester || "").toLowerCase().trim();
  if (reqEmail !== "hoangvanphong1998.286mk@gmail.com") {
    return res.status(403).json({ error: "Chỉ Admin mới có quyền thay đổi thông tin ngân hàng." });
  }
  const data = getAccessData();
  data.bankDetails = {
    bankId: bankDetails.bankId || "MB",
    accountNo: bankDetails.accountNo || "0359024580",
    accountName: bankDetails.accountName || "HOANG VAN PHONG",
    memoPrefix: bankDetails.memoPrefix || "Gieo duyen Tu vi"
  };
  saveAccessData(data);
  return res.json({ success: true, bankDetails: data.bankDetails });
});

const LOGO_TEXT_FILE = path.join(DATA_DIR, "logo_base64.txt");

app.get("/api/logo", (req, res) => {
  try {
    if (fs.existsSync(LOGO_TEXT_FILE)) {
      const base64 = fs.readFileSync(LOGO_TEXT_FILE, "utf-8");
      return res.json({ logoBase64: base64 });
    }
    return res.json({ logoBase64: null });
  } catch (error) {
    console.error("Error reading logo base64:", error);
    return res.status(500).json({ error: "Lỗi khi đọc logo từ máy chủ." });
  }
});

app.post("/api/logo", (req, res) => {
  try {
    const { requester, logoBase64 } = req.body;
    const reqEmail = (requester || "").toLowerCase().trim();
    if (reqEmail !== "hoangvanphong1998.286mk@gmail.com") {
      return res.status(403).json({ error: "Chỉ Admin mới có quyền lưu logo." });
    }
    if (!logoBase64) {
      return res.status(400).json({ error: "Thiếu dữ liệu ảnh." });
    }

    // Save to text file
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(LOGO_TEXT_FILE, logoBase64, "utf-8");

    // Also try to write binary to src/assets/images/phong_tu_vi_logo_1782700413999.jpg
    try {
      const matches = logoBase64.match(/^data:image\/([a-zA-Z+]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        const imageBuffer = Buffer.from(matches[2], "base64");
        const targetPath = path.join(process.cwd(), "src", "assets", "images", "phong_tu_vi_logo_1782700413999.jpg");
        const targetDir = path.dirname(targetPath);
        if (!fs.existsSync(targetDir)) {
          fs.mkdirSync(targetDir, { recursive: true });
        }
        fs.writeFileSync(targetPath, imageBuffer);
        
        // Also write to dist/assets/ if in production mode
        const distDir = path.join(process.cwd(), "dist", "assets");
        if (fs.existsSync(distDir)) {
          const files = fs.readdirSync(distDir);
          const logoFile = files.find(f => f.startsWith("phong_tu_vi_logo_1782700413999") && f.endsWith(".jpg"));
          if (logoFile) {
            fs.writeFileSync(path.join(distDir, logoFile), imageBuffer);
          }
        }
      }
    } catch (e) {
      console.error("Failed to write binary image file:", e);
    }

    return res.json({ success: true });
  } catch (error) {
    console.error("Error saving logo:", error);
    return res.status(500).json({ error: "Lỗi khi lưu logo." });
  }
});

// Setup Vite dev server or serve static build
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Static production assets mounted.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
