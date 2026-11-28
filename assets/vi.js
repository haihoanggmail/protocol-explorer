import { n as fmtNum } from "./shared-CAKwAg2C.js";

const strings = {
  "LEARN HOW THE INTERNET WORKS": "TÌM HIỂU CÁCH INTERNET HOẠT ĐỘNG",
  "NOW LEARNING": "ĐANG HỌC",
  "OSI LAYER": "TẦNG OSI",
  "LEARNING PROGRESS": "TIẾN ĐỘ HỌC",
  "COMPLETE": "HOÀN TẤT",
  "IN PROGRESS": "ĐANG HỌC",
  "{pct}% complete": "Hoàn tất {pct}%",
  "DESIGNED BY": "THIẾT KẾ BỞI",
  "Dilum Sanjaya on X": "Dilum Sanjaya trên X",
  "Layer {n}: {name}": "Tầng {n}: {name}",
  "Physical": "Vật lý",
  "Data Link": "Liên kết dữ liệu",
  "Network": "Mạng",
  "Transport": "Giao vận",
  "Session": "Phiên",
  "Presentation": "Trình diễn",
  "Application": "Ứng dụng",
  "Search protocols and steps": "Tìm giao thức và bước",
  "Nothing matches.": "Không có kết quả.",
  "to move": "để di chuyển",
  "to open": "để mở",
  "Play": "Phát",
  "Pause": "Tạm dừng",
  "Step": "Bước",
  "Reset": "Đặt lại",
  "Replay": "Phát lại"
};

const patterns = [];

const post = (text) => fmtNum(String(text));

export default {
  strings,
  patterns,
  post
};
