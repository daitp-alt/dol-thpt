export type Lesson = {
  title: string;
  topic: string;
};

export type Chapter = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  lessons: Lesson[];
};

export const chapters: Chapter[] = [
  {
    slug: "chuong-1",
    title: "Chương 1: Ứng dụng đạo hàm đề khảo sát và vẽ đồ thị hàm số",
    shortTitle: "Ứng dụng đạo hàm",
    summary: "Nắm tính đơn điệu, cực trị, giá trị lớn nhất/nhỏ nhất, tiệm cận và khảo sát đồ thị hàm số.",
    lessons: [
      { title: "Bài 1: Tính đơn điệu và cực trị của hàm số", topic: "Đạo hàm, khoảng đồng biến/nghịch biến, điểm cực trị" },
      { title: "Bài 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số", topic: "GTLN, GTNN trên khoảng, đoạn và bài toán thực tế" },
      { title: "Bài 3: Đường tiệm cận của đồ thị hàm số", topic: "Tiệm cận đứng, ngang, xiên và giới hạn hàm số" },
      { title: "Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số", topic: "Bảng biến thiên, đồ thị, giao điểm và nhận dạng hàm" },
      { title: "Bài 5: Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn", topic: "Tối ưu hóa, mô hình hóa và bài toán cực trị thực tế" },
      { title: "Bài tập cuối chương 1", topic: "Tổng ôn ứng dụng đạo hàm và khảo sát hàm số" },
    ],
  },
  {
    slug: "chuong-2",
    title: "Chương 2: Vectơ và hệ trục tọa độ trong không gian",
    shortTitle: "Vectơ trong không gian",
    summary: "Xây nền hình học không gian bằng vectơ, hệ tọa độ Oxyz và biểu thức tọa độ của phép toán vectơ.",
    lessons: [
      { title: "Bài 6: Vectơ trong không gian", topic: "Vectơ, phép cộng, phép trừ, nhân vectơ với số" },
      { title: "Bài 7: Hệ trục toạ độ trong không gian", topic: "Tọa độ điểm, trục Ox/Oy/Oz và mặt phẳng tọa độ" },
      { title: "Bài 8: Biểu thức toạ độ của các phép toán vectơ", topic: "Tọa độ vectơ, độ dài, trung điểm và tích vô hướng" },
      { title: "Bài tập cuối chương 2", topic: "Tổng ôn vectơ và tọa độ trong không gian" },
    ],
  },
  {
    slug: "chuong-3",
    title: "Chương 3: Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm",
    shortTitle: "Số đặc trưng phân tán",
    summary: "Hiểu cách đo độ phân tán dữ liệu bằng khoảng biến thiên, tứ phân vị, phương sai và độ lệch chuẩn.",
    lessons: [
      { title: "Bài 9: Khoảng biến thiên và khoảng tứ phân vị", topic: "Khoảng biến thiên, Q1, Q3, IQR và dữ liệu ghép nhóm" },
      { title: "Bài 10: Phương sai và độ lệch chuẩn", topic: "Phương sai, độ lệch chuẩn và ý nghĩa phân tán" },
      { title: "Bài tập cuối chương 3", topic: "Tổng ôn thống kê và phân tán mẫu số liệu" },
    ],
  },
  {
    slug: "thuc-hanh",
    title: "Hoạt động thực hành trải nghiệm",
    shortTitle: "Thực hành trải nghiệm",
    summary: "Ứng dụng GeoGebra và hoạt động đo đạc để kết nối kiến thức Toán với thao tác trực quan.",
    lessons: [
      { title: "Khảo sát và vẽ đồ thị hàm số với phần mềm GeoGebra", topic: "GeoGebra, đồ thị hàm số và bảng biến thiên" },
      { title: "Vẽ vectơ tổng của ba vectơ trong không gian bằng phần mềm GeoGebra", topic: "Vectơ tổng, tọa độ và trực quan hóa 3D" },
      { title: "Độ dài gang tay (gang tay của bạn dài bao nhiêu?)", topic: "Thu thập dữ liệu, phân tích mẫu và thống kê mô tả" },
    ],
  },
];

export const resourceTabs = [
  ["giai-sgk", "Giải SGK"],
  ["bai-giang", "Bài giảng"],
  ["practice", "Practice"],
  ["ai-overview", "AI overview"],
  ["pdf", "PDF sách"],
  ["course", "Course DOL"],
] as const;

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function questions(length: number) {
  return Array.from({ length }, (_, index) => `Question ${index + 1}`);
}

export function countLessons() {
  return chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0);
}
