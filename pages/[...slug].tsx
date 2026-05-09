import Head from "next/head";
import type { GetStaticPaths, GetStaticProps } from "next";
import { useState, type ReactNode } from "react";

import DolFooter from "@/components/DolFooter";
import { resolveDolRoute, sampleStaticRoutes, type RouteContent } from "@/lib/dol-structure";

type DolRoutePageProps = {
  route: RouteContent;
};

const container = "mx-auto w-[min(1200px,calc(100%-32px))]";
const card =
  "rounded-[24px] border border-[#E3E7ED] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition duration-[250ms] ease-out hover:-translate-y-1 hover:border-[#2B52D4]/35 hover:shadow-[0_16px_32px_rgba(0,0,0,0.1)]";
const primaryButton =
  "inline-flex min-h-14 items-center justify-center rounded-[24px] bg-[#D42525] px-6 py-4 font-bold text-white transition duration-200 ease-in-out hover:scale-[1.02]";
const secondaryButton =
  "inline-flex min-h-14 items-center justify-center rounded-[24px] border border-[#2B52D4] bg-white px-6 py-4 font-bold text-[#2B52D4] transition duration-200 ease-in-out hover:scale-[1.02]";

const subjects = ["Toán", "Ngữ văn", "Tiếng Anh", "Vật lí", "Hóa học", "Sinh học", "Lịch sử", "Địa lí"];
const books = ["Cánh Diều", "Kết Nối Tri Thức", "Chân Trời Sáng Tạo", "Global Success"];
const chapters = ["Chương 1: Hàm số", "Chương 2: Xác suất", "Chương 3: Hình học", "Chương 4: Ôn tập học kỳ"];
const lessons = ["Bài 1: Đạo hàm", "Bài 2: Cực trị hàm số", "Bài 3: Xác suất có điều kiện", "Bài 4: Hình không gian"];

const labelMaps = {
  grades: { "lop-10": "Lớp 10", "lop-11": "Lớp 11", "lop-12": "Lớp 12" } as Record<string, string>,
  subjects: {
    toan: "Toán",
    van: "Ngữ văn",
    "ngu-van": "Ngữ văn",
    anh: "Tiếng Anh",
    "tieng-anh": "Tiếng Anh",
    ly: "Vật lí",
    "vat-li": "Vật lí",
    "vat-ly": "Vật lí",
    hoa: "Hóa học",
    "hoa-hoc": "Hóa học",
    sinh: "Sinh học",
    "sinh-hoc": "Sinh học",
    su: "Lịch sử",
    "lich-su": "Lịch sử",
    dia: "Địa lí",
    "dia-li": "Địa lí",
    "dia-ly": "Địa lí",
    tin: "Tin học",
    "tin-hoc": "Tin học",
    "cong-nghe": "Công nghệ",
    gdcd: "GDKT & Pháp luật",
  } as Record<string, string>,
  books: {
    kntt: "Kết nối tri thức",
    kttt: "Kết nối tri thức",
    "ket-noi-tri-thuc": "Kết nối tri thức",
    cd: "Cánh Diều",
    "canh-dieu": "Cánh Diều",
    cts: "Chân Trời Sáng Tạo",
    "chan-troi-sang-tao": "Chân Trời Sáng Tạo",
    gs: "Global Success",
    "global-success": "Global Success",
  } as Record<string, string>,
};

const universalTabs = ["Giải SGK", "Bài giảng", "Practice", "AI overview", "PDF", "Course DOL"];

function pathParts(route: RouteContent) {
  return route.path.split("/").filter(Boolean);
}

function isUniversalAcademicRoute(route: RouteContent) {
  const parts = pathParts(route);
  return (
    parts.length >= 3 &&
    Boolean(labelMaps.grades[parts[0]]) &&
    Boolean(labelMaps.subjects[parts[1]]) &&
    Boolean(labelMaps.books[parts[2]]) &&
    ["book", "chapter", "lesson", "sgk-page", "question"].includes(route.kind)
  );
}

function cleanTitleFromSlug(value = "") {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function universalChapters(subjectLabel: string) {
  const isMath = subjectLabel === "Toán";
  const isLiterature = subjectLabel === "Ngữ văn";
  const isEnglish = subjectLabel === "Tiếng Anh";

  const chapterNames = isMath
    ? [
        "Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
        "Vectơ và hệ trục tọa độ trong không gian",
        "Các số đặc trưng đo mức độ phân tán",
        "Nguyên hàm và tích phân",
        "Phương pháp tọa độ trong không gian",
        "Xác suất có điều kiện",
      ]
    : isLiterature
      ? ["Đọc hiểu văn bản", "Thực hành tiếng Việt", "Viết bài nghị luận", "Nói và nghe", "Tác giả tác phẩm", "Ôn tập học kỳ"]
      : isEnglish
        ? ["Grammar foundation", "Vocabulary by unit", "Reading", "Listening", "Writing", "Exam practice"]
        : [
            `Nền tảng ${subjectLabel}`,
            "Chủ đề trọng tâm 1",
            "Chủ đề trọng tâm 2",
            "Thực hành và vận dụng",
            "Đề kiểm tra theo chương",
            "Ôn tập học kỳ",
          ];

  return chapterNames.map((name, chapterIndex) => ({
    slug: `chuong-${chapterIndex + 1}`,
    title: `Chương ${chapterIndex + 1}: ${name}`,
    points: [3000, 2000, 1500, 1500, 1200, 900][chapterIndex],
    lessons: Array.from({ length: chapterIndex === 0 ? 5 : 4 }, (_, lessonIndex) => ({
      slug: `bai-${lessonIndex + 1}`,
      title: `Bài ${lessonIndex + 1}: ${isMath && chapterIndex === 0 ? ["Tính đơn điệu và cực trị của hàm số", "Giá trị lớn nhất và giá trị nhỏ nhất", "Đường tiệm cận", "Khảo sát đồ thị hàm số", "Ứng dụng thực tiễn"][lessonIndex] : `${name} - phần ${lessonIndex + 1}`}`,
      questions: 8 + lessonIndex * 2,
      practice: 20,
    })),
  }));
}

function activeFromParts(route: RouteContent) {
  const [grade, subject, book, chapter = "chuong-1", lesson, page, question] = pathParts(route);
  const gradeLabel = labelMaps.grades[grade] || cleanTitleFromSlug(grade);
  const subjectLabel = labelMaps.subjects[subject] || cleanTitleFromSlug(subject);
  const bookLabel = labelMaps.books[book] || cleanTitleFromSlug(book);
  return { grade, subject, book, chapter, lesson, page, question, gradeLabel, subjectLabel, bookLabel };
}

function UniversalToc({ route }: { route: RouteContent }) {
  const meta = activeFromParts(route);
  const chaptersData = universalChapters(meta.subjectLabel);
  const activeChapter = chaptersData.find((chapter) => chapter.slug === meta.chapter)?.slug || "chuong-1";
  const base = `/${meta.grade}/${meta.subject}/${meta.book}`;

  return (
    <aside className="max-h-[calc(100vh-64px)] overflow-y-auto border-r border-[#E3E7ED] bg-[#F7F8FA] px-3 py-4">
      <div className="mb-3 rounded-[16px] bg-white px-3 py-3 text-[12px] font-bold text-[#5F6872]">
        {meta.gradeLabel} / {meta.subjectLabel} / {meta.bookLabel}
      </div>
      <div className="grid gap-1">
        {chaptersData.map((chapter) => {
          const isActive = chapter.slug === activeChapter;
          return (
            <div key={chapter.slug}>
              <a
                className={`block rounded-[14px] px-3 py-3 text-sm font-extrabold leading-5 ${isActive ? "bg-[#E7EDFF] text-[#2B52D4]" : "text-[#313A44] hover:bg-white"}`}
                href={`${base}/${chapter.slug}/`}
              >
                {chapter.title}
              </a>
              {isActive && (
                <div className="ml-3 mt-1 grid gap-1 border-l border-[#D5DCE6] pl-3">
                  {chapter.lessons.map((lesson) => (
                    <a
                      key={lesson.slug}
                      className={`rounded-[12px] px-2 py-2 text-xs font-semibold leading-5 ${meta.lesson === lesson.slug ? "bg-white text-[#D42525]" : "text-[#5F6872] hover:bg-white"}`}
                      href={`${base}/${chapter.slug}/${lesson.slug}/`}
                    >
                      {lesson.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function ConsultationRail() {
  return (
    <aside className="border-l border-[#E3E7ED] bg-white p-3">
      <div className="sticky top-20 rounded-[18px] border border-[#E3E7ED] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
        <p className="text-xs font-extrabold uppercase text-[#2B52D4]">Tư vấn học tập</p>
        <h2 className="mt-2 text-xl font-extrabold leading-tight">Nhận lộ trình cá nhân</h2>
        <form className="mt-4 grid gap-2">
          <input className="min-h-11 rounded-[14px] border border-[#E3E7ED] px-3 text-sm" placeholder="Họ và tên" />
          <input className="min-h-11 rounded-[14px] border border-[#E3E7ED] px-3 text-sm" placeholder="Số điện thoại" />
          <select className="min-h-11 rounded-[14px] border border-[#E3E7ED] px-3 text-sm">
            <option>Muốn học online</option>
            <option>Muốn học offline</option>
            <option>Cần test đầu vào</option>
          </select>
          <button className="min-h-11 rounded-[16px] bg-[#D42525] px-4 text-sm font-bold text-white" type="button">
            Gửi thông tin
          </button>
        </form>
      </div>
    </aside>
  );
}

function LockedSolution({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div className="rounded-[18px] border border-[#E3E7ED] bg-[#F7F8FA] p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-extrabold text-[#2B52D4]">Đáp án chi tiết</p>
          <p className="mt-1 text-sm text-[#5F6872]">{isLoggedIn ? "Đáp án đang mở." : "Chưa login nên đáp án được làm mờ."}</p>
        </div>
        <button className="rounded-[14px] bg-[#D42525] px-4 py-2 text-sm font-bold text-white" onClick={() => setIsLoggedIn(true)} type="button">
          {isLoggedIn ? "Đã login" : "Mô phỏng login"}
        </button>
      </div>
      <div className={`mt-4 rounded-[16px] bg-white p-4 transition ${isLoggedIn ? "" : "select-none blur-sm"}`}>{children}</div>
    </div>
  );
}

function ResourceTabs() {
  const [activeTab, setActiveTab] = useState("Giải SGK");
  return (
    <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-5">
      <div className="flex flex-wrap gap-2">
        {universalTabs.map((tab) => (
          <button
            key={tab}
            className={`rounded-[14px] px-4 py-2 text-sm font-bold ${activeTab === tab ? "bg-[#2B52D4] text-white" : "bg-[#F7F8FA] text-[#313A44]"}`}
            onClick={() => setActiveTab(tab)}
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-[16px] bg-[#F7F8FA] p-5">
        <h3 className="text-2xl font-extrabold">{activeTab}</h3>
        <p className="mt-3 leading-7 text-[#5F6872]">
          {activeTab === "Giải SGK" && "Danh sách câu hỏi theo trang, mỗi câu có đáp án nhanh và lời giải từng bước."}
          {activeTab === "Bài giảng" && "Video bài giảng demo, nội dung tóm tắt và vùng bình luận cho học sinh hỏi thêm."}
          {activeTab === "Practice" && "20 câu luyện tập trực tuyến để phát hiện lỗi sai và gợi ý học lại."}
          {activeTab === "AI overview" && "AI đã train theo chương/bài này, tóm tắt điểm cần chú ý và trả lời câu hỏi."}
          {activeTab === "PDF" && "PDF sách theo chương, kèm nút tải PDF toàn bộ quyển ở đầu book hub."}
          {activeTab === "Course DOL" && "Gợi ý e-learning, Zoom hoặc offline theo trình độ và mục tiêu điểm."}
        </p>
      </div>
    </section>
  );
}

function UniversalAcademicContent({ route }: { route: RouteContent }) {
  const meta = activeFromParts(route);
  const chaptersData = universalChapters(meta.subjectLabel);
  const activeChapter = chaptersData.find((chapter) => chapter.slug === meta.chapter) || chaptersData[0];
  const activeLesson = activeChapter.lessons.find((lesson) => lesson.slug === meta.lesson) || activeChapter.lessons[0];
  const base = `/${meta.grade}/${meta.subject}/${meta.book}`;
  const currentPage = meta.page || "trang-1";

  if (route.kind === "question") {
    return (
      <div className="grid gap-4">
        <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
          <p className="text-sm font-extrabold uppercase text-[#D42525]">{meta.question?.toUpperCase() || "BT-1"}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">Câu hỏi mẫu trong {activeLesson.title}</h1>
          <p className="mt-4 text-lg leading-8 text-[#5F6872]">
            Cho một nội dung thuộc {meta.subjectLabel}. Hãy xác định yêu cầu chính, trình bày cách làm và kết luận đáp án.
          </p>
        </section>
        <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
          <h2 className="text-2xl font-extrabold">Lời giải từng bước</h2>
          <div className="mt-5 grid gap-3">
            {["Đọc đề và xác định dữ kiện quan trọng.", "Chọn công thức hoặc phương pháp phù hợp.", "Thực hiện biến đổi/tính toán theo từng bước.", "Kết luận đáp án và kiểm tra điều kiện."].map((step, index) => (
              <div key={step} className="flex gap-3 rounded-[16px] bg-[#F7F8FA] p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#D42525] text-sm font-extrabold text-white">{index + 1}</span>
                <p className="leading-7">{step}</p>
              </div>
            ))}
          </div>
        </section>
        <LockedSolution>
          <p className="text-xl font-extrabold">Đáp án mẫu: hoàn thành theo đúng phương pháp của bài, kèm giải thích vì sao chọn bước đó.</p>
          <p className="mt-3 leading-7 text-[#5F6872]">Nếu sai, học sinh nên quay lại phần lý thuyết trong bài và làm thêm 5 câu practice cùng dạng.</p>
        </LockedSolution>
      </div>
    );
  }

  if (route.kind === "sgk-page") {
    return (
      <div className="grid gap-4">
        <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">SGK page</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">
            Giải {meta.subjectLabel} {meta.gradeLabel} {meta.bookLabel} {currentPage.replace("-", " ")}
          </h1>
          <p className="mt-4 leading-7 text-[#5F6872]">Các câu hỏi trong trang này được gom lại để học sinh xem nhanh đề, đáp án và mở lời giải chi tiết từng câu.</p>
        </section>
        <div className="grid gap-3">
          {Array.from({ length: 8 }, (_, index) => (
            <article key={index} className="rounded-[18px] border border-[#E3E7ED] bg-white p-5">
              <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
                <div>
                  <p className="text-sm font-extrabold text-[#D42525]">BT {index + 1}</p>
                  <h2 className="mt-2 text-xl font-extrabold">Câu hỏi mẫu {index + 1} của {activeLesson.title}</h2>
                </div>
                <a className="rounded-[14px] bg-[#D42525] px-4 py-2 text-sm font-bold text-white" href={`${base}/${activeChapter.slug}/${activeLesson.slug}/${currentPage}/bt-${index + 1}/`}>
                  Xem lời giải
                </a>
              </div>
              <div className="mt-4">
                <LockedSolution>
                  <p className="font-extrabold">Đáp án nhanh cho BT {index + 1}</p>
                  <p className="mt-2 text-[#5F6872]">Áp dụng kiến thức của bài, giải theo 3-4 bước và kiểm tra lại điều kiện.</p>
                </LockedSolution>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (route.kind === "lesson") {
    return (
      <div className="grid gap-4">
        <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">{activeChapter.title}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">{activeLesson.title}</h1>
          <p className="mt-4 leading-7 text-[#5F6872]">Workspace bài học gồm giải SGK, bài giảng, practice, AI overview, PDF và course DOL.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className="rounded-[14px] bg-[#D42525] px-4 py-3 text-sm font-bold text-white" href={`${base}/${activeChapter.slug}/${activeLesson.slug}/trang-1/`}>
              Mở trang 1
            </a>
            <a className="rounded-[14px] border border-[#2B52D4] px-4 py-3 text-sm font-bold text-[#2B52D4]" href="#practice">
              Làm practice
            </a>
          </div>
        </section>
        <ResourceTabs />
      </div>
    );
  }

  if (route.kind === "chapter") {
    return (
      <div className="grid gap-4">
        <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">{meta.subjectLabel} / {meta.bookLabel}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">{activeChapter.title}</h1>
          <p className="mt-4 leading-7 text-[#5F6872]">Có thể đạt {activeChapter.points.toLocaleString("vi-VN")} điểm tinh thông khi hoàn thành chương này.</p>
        </section>
        <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
          <h2 className="text-2xl font-extrabold">Các bài trong chương</h2>
          <div className="mt-5 grid gap-3">
            {activeChapter.lessons.map((lesson) => (
              <a key={lesson.slug} className="rounded-[16px] bg-[#F7F8FA] p-4" href={`${base}/${activeChapter.slug}/${lesson.slug}/`}>
                <strong className="block text-lg">{lesson.title}</strong>
                <span className="mt-1 block text-sm text-[#5F6872]">{lesson.questions} câu SGK, {lesson.practice} câu practice, AI overview và PDF.</span>
              </a>
            ))}
          </div>
        </section>
        <ResourceTabs />
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
        <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Book hub</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight">
          {meta.subjectLabel} {meta.gradeLabel} {meta.bookLabel}
        </h1>
        <p className="mt-4 leading-7 text-[#5F6872]">Landing tổng cover toàn bộ chương, bài, topic, trang SGK, question, practice và course conversion.</p>
        <a className="mt-5 inline-flex rounded-[14px] bg-[#D42525] px-4 py-3 text-sm font-bold text-white" href="/pdf-demo.pdf">
          Download PDF cả quyển
        </a>
      </section>
      <section className="rounded-[18px] border border-[#E3E7ED] bg-white p-6">
        <h2 className="text-2xl font-extrabold">Toàn bộ cấu trúc sách</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {chaptersData.map((chapter) => (
            <a key={chapter.slug} className="rounded-[18px] border border-[#E3E7ED] bg-[#F7F8FA] p-5" href={`${base}/${chapter.slug}/`}>
              <span className="text-sm font-extrabold text-[#D42525]">{chapter.points.toLocaleString("vi-VN")} điểm</span>
              <h3 className="mt-3 text-xl font-extrabold">{chapter.title}</h3>
              <p className="mt-2 text-sm text-[#5F6872]">{chapter.lessons.length} bài, {chapter.lessons.reduce((sum, lesson) => sum + lesson.questions, 0)} câu SGK demo.</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function UniversalAcademicPage({ route }: { route: RouteContent }) {
  const meta = activeFromParts(route);
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#313A44]">
      <header className="sticky top-0 z-30 border-b border-[#E3E7ED] bg-white/95 backdrop-blur-xl">
        <nav className="flex h-16 w-full items-center justify-between gap-4 px-4">
          <a href="/" className="flex items-center gap-3 font-extrabold">
            <span className="grid h-10 w-10 place-items-center rounded-[16px] bg-[#D42525] text-white">D</span>
            <span>DOL THPT</span>
          </a>
          <div className="hidden gap-5 text-sm font-bold text-[#5F6872] lg:flex">
            <a href={`/${meta.grade}/`}>{meta.gradeLabel}</a>
            <a href={`/${meta.grade}/${meta.subject}/`}>{meta.subjectLabel}</a>
            <a href="/dashboard/">Dashboard</a>
          </div>
          <a className="rounded-[18px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white" href="/diagnostic/">
            Test năng lực
          </a>
        </nav>
      </header>
      <main className="grid w-full gap-0 lg:grid-cols-[220px_minmax(0,1fr)_250px] xl:grid-cols-[240px_minmax(0,1fr)_270px]">
        <UniversalToc route={route} />
        <section className="min-w-0 p-4">
          <UniversalAcademicContent route={route} />
        </section>
        <ConsultationRail />
      </main>
      <DolFooter />
    </div>
  );
}

function breadcrumbSchema(route: RouteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: route.breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `https://thpt.dolenglish.us${crumb.href}`,
    })),
  };
}

function RoutePreview({ route }: { route: RouteContent }) {
  if (route.kind === "lesson") {
    return (
      <aside className="rounded-[24px] border border-[#E3E7ED] bg-[#F7F8FA] p-5">
        <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
          <p className="text-sm font-extrabold text-[#2B52D4]">Workspace bài học</p>
          <h2 className="mt-2 text-2xl font-extrabold">Đạo hàm trong 30 phút</h2>
          <div className="mt-5 h-3 rounded-full bg-[#E3E7ED]">
            <div className="h-3 w-[62%] rounded-full bg-[#D42525]" />
          </div>
          <p className="mt-3 text-sm font-semibold text-[#5F6872]">62% học sinh hoàn thành phần hiểu bài trước khi làm quiz.</p>
        </div>
        <div className="mt-4 grid gap-3">
          {["Lý thuyết cốt lõi", "Ví dụ mẫu", "Quiz 8 câu", "Gợi ý bài tiếp theo"].map((item) => (
            <div key={item} className="rounded-[20px] bg-white p-4 font-bold text-[#313A44]">
              {item}
            </div>
          ))}
        </div>
      </aside>
    );
  }

  if (route.kind === "question" || route.kind === "sgk-page") {
    return (
      <aside className="rounded-[24px] border border-[#E3E7ED] bg-[#F7F8FA] p-5">
        <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
          <p className="text-sm font-extrabold text-[#D42525]">Đáp án nhanh</p>
          <h2 className="mt-3 text-3xl font-extrabold">x = 2</h2>
          <p className="mt-3 leading-7 text-[#5F6872]">Lời giải chi tiết đi theo từng bước, kèm vì sao dùng công thức này.</p>
        </div>
        <div className="mt-4 rounded-[20px] bg-white p-5">
          <p className="font-extrabold">Bạn hay sai ở đâu?</p>
          <p className="mt-2 text-sm leading-6 text-[#5F6872]">Dấu hiệu: nhầm điều kiện xác định và rút gọn biểu thức quá sớm.</p>
        </div>
      </aside>
    );
  }

  if (route.kind === "private") {
    return (
      <aside className="rounded-[24px] border border-[#E3E7ED] bg-[#F7F8FA] p-5">
        <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
          <p className="text-sm font-extrabold text-[#2B52D4]">Dashboard cá nhân</p>
          <h2 className="mt-2 text-2xl font-extrabold">Tuần này cần học 4 bài</h2>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            ["78%", "Tiến độ"],
            ["8.2", "Điểm hiện tại"],
            ["3", "Chủ đề yếu"],
            ["12", "Streak"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-[20px] bg-white p-4">
              <strong className="block text-2xl font-extrabold text-[#D42525]">{value}</strong>
              <span className="text-sm font-semibold text-[#5F6872]">{label}</span>
            </div>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <aside className="rounded-[24px] border border-[#E3E7ED] bg-[#F7F8FA] p-5">
      <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
        <p className="text-sm font-extrabold text-[#2B52D4]">Tìm nhanh nội dung</p>
        <div className="mt-4 rounded-[20px] border border-[#E3E7ED] px-4 py-3 text-[#5F6872]">
          Nhập tên bài, trang SGK hoặc dạng đề...
        </div>
      </div>
      <div className="mt-4 grid gap-3">
        {["Giải SGK mới nhất", "Đề kiểm tra", "Luyện tập theo điểm yếu"].map((item) => (
          <a key={item} className="rounded-[20px] bg-white p-4 font-bold text-[#313A44]" href="/diagnostic/">
            {item}
          </a>
        ))}
      </div>
    </aside>
  );
}

function SectionHeading({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="mb-10 grid gap-4 lg:grid-cols-[0.8fr_0.52fr] lg:items-end">
      <div>
        <p className="text-sm font-extrabold uppercase text-[#2B52D4]">{kicker}</p>
        <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[0]">{title}</h2>
      </div>
      <p className="leading-7 text-[#5F6872]">{body}</p>
    </div>
  );
}

function GradeSections() {
  return (
    <>
      <section className={`${container} py-20`}>
        <SectionHeading
          kicker="Chọn điểm bắt đầu"
          title="Học theo môn, bộ sách hoặc mục tiêu điểm."
          body="Grade hub đưa học sinh đi nhanh tới đúng nhu cầu: giải SGK, luyện đề, học lại mất gốc hoặc làm diagnostic."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((subject) => (
            <a key={subject} className={card} href="/lop-11/toan/">
              <h3 className="text-2xl font-extrabold">{subject}</h3>
              <p className="mt-3 leading-7 text-[#5F6872]">Giải SGK, lý thuyết, dạng bài, trắc nghiệm và đề kiểm tra.</p>
            </a>
          ))}
        </div>
      </section>
      <section className="bg-[#F7F8FA] py-20">
        <div className={container}>
          <SectionHeading
            kicker="Lộ trình theo mục tiêu"
            title="Không biết bắt đầu ở đâu? Làm test trước."
            body="DOL phân nhóm học sinh mất gốc, cần điểm 8+ hoặc đang ôn THPTQG để gợi ý lộ trình phù hợp."
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {["Mất gốc học lại từ đâu", "Target 8+ trong 8 tuần", "Ôn thi THPTQG 3 tháng"].map((item) => (
              <article key={item} className={card}>
                <h3 className="text-2xl font-extrabold">{item}</h3>
                <p className="mt-3 leading-7 text-[#5F6872]">Test nhanh, xác định điểm yếu và nhận kế hoạch học theo tuần.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function AcademicHubSections({ route }: { route: RouteContent }) {
  return (
    <>
      <section className={`${container} py-20`}>
        <SectionHeading
          kicker="Nội dung học tập"
          title="Từ mục lục đến luyện tập, mọi thứ nằm trong một flow."
          body="Các khối dưới đây là giao diện thật cho book/subject/chapter hub, thay vì chỉ hiển thị checklist cấu trúc."
        />
        <div className="grid gap-4 lg:grid-cols-4">
          {(route.kind === "book" ? chapters : books).map((item) => (
            <a key={item} className={card} href={route.relatedLinks[0]?.href || "/diagnostic/"}>
              <span className="text-sm font-extrabold text-[#D42525]">Hub</span>
              <h3 className="mt-5 text-xl font-extrabold">{item}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5F6872]">Lý thuyết, bài giải, quiz và đề luyện liên quan.</p>
            </a>
          ))}
        </div>
      </section>
      <section className="bg-[#F7F8FA] py-20">
        <div className={container}>
          <SectionHeading
            kicker="Học và luyện"
            title="Bài học nổi bật và đề kiểm tra gần nhất."
            body="User có thể đọc lời giải, làm bài tương tự và chuyển sang diagnostic nếu sai nhiều."
          />
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className={card}>
              <h3 className="text-2xl font-extrabold">Danh sách bài học</h3>
              <div className="mt-5 grid gap-3">
                {lessons.map((lesson) => (
                  <a key={lesson} className="rounded-[20px] bg-[#F7F8FA] px-4 py-3 font-bold" href="/lop-11/toan/canh-dieu/chuong-5/bai-1-dao-ham/">
                    {lesson}
                  </a>
                ))}
              </div>
            </div>
            <div className={card}>
              <h3 className="text-2xl font-extrabold">Đề kiểm tra gợi ý</h3>
              <p className="mt-3 leading-7 text-[#5F6872]">20 câu, 35 phút, có phân tích điểm yếu sau khi nộp bài.</p>
              <a className={`${primaryButton} mt-6 w-full`} href="/diagnostic/">
                Làm đề thử
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function LessonSections() {
  return (
    <section className={`${container} py-20`}>
      <div className="grid gap-4 lg:grid-cols-[0.78fr_0.42fr]">
        <article id="hieu-bai" className={card}>
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Hiểu bài</p>
          <h2 className="mt-4 text-3xl font-extrabold">Đạo hàm dùng để đo tốc độ thay đổi.</h2>
          <p className="mt-4 leading-7 text-[#5F6872]">
            Trước khi áp dụng công thức, học sinh cần hiểu đạo hàm là độ dốc tức thời của đồ thị tại một điểm.
          </p>
          <div className="mt-6 rounded-[20px] bg-[#F7F8FA] p-5">
            <p className="font-extrabold">Ví dụ mẫu</p>
            <p className="mt-2 text-[#5F6872]">Nếu y = x² thì y&apos; = 2x. Tại x = 3, tốc độ thay đổi là 6.</p>
          </div>
        </article>
        <aside className={card}>
          <p className="text-sm font-extrabold uppercase text-[#D42525]">Công thức cần nhớ</p>
          <div className="mt-5 space-y-3">
            {["(xⁿ)' = n.xⁿ⁻¹", "(u + v)' = u' + v'", "(u.v)' = u'v + uv'"].map((formula) => (
              <div key={formula} className="rounded-[20px] bg-[#F7F8FA] p-4 font-extrabold text-[#313A44]">
                {formula}
              </div>
            ))}
          </div>
        </aside>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {[
          ["giai-sgk", "Giải SGK trong bài", "Câu hỏi được nhóm theo trang, có đáp án nhanh và lời giải từng bước."],
          ["luyen-tap", "Làm bài tương tự", "Quiz 8 câu thích ứng theo mức độ, nộp bài để xem điểm yếu."],
          ["kiem-tra-nhanh", "Phân tích lỗi sai", "Nếu sai nhiều ở công thức, DOL gợi ý học lại phần nền trước."],
        ].map(([id, title, body]) => (
          <article key={id} id={id} className={card}>
            <h2 className="text-2xl font-extrabold">{title}</h2>
            <p className="mt-3 leading-7 text-[#5F6872]">{body}</p>
            <a className={`${secondaryButton} mt-6 w-full`} href="/diagnostic/">
              Mở bài luyện
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function SolutionSections({ route }: { route: RouteContent }) {
  const isQuestion = route.kind === "question";

  return (
    <section className={`${container} py-20`}>
      <div className="grid gap-4 lg:grid-cols-[0.72fr_0.4fr]">
        <article className={card}>
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">{isQuestion ? "Đề bài" : "Danh sách câu"}</p>
          <h2 className="mt-4 text-3xl font-extrabold">
            {isQuestion ? "Cho hàm số y = x² - 4x + 3. Tính đạo hàm và tìm điểm cực trị." : "Trang này có 4 câu cần giải"}
          </h2>
          <div className="mt-6 grid gap-3">
            {["Câu 1", "Câu 2", "Câu 3", "Câu 4"].map((item) => (
              <a key={item} className="rounded-[20px] bg-[#F7F8FA] px-4 py-3 font-bold" href="/lop-11/toan/canh-dieu/trang-25/cau-1/">
                {item}: xem đáp án nhanh và lời giải chi tiết
              </a>
            ))}
          </div>
        </article>
        <aside className={card}>
          <p className="text-sm font-extrabold uppercase text-[#D42525]">Đáp án nhanh</p>
          <h3 className="mt-4 text-3xl font-extrabold">y&apos; = 2x - 4</h3>
          <p className="mt-3 leading-7 text-[#5F6872]">Điểm cực trị tại x = 2. Thay vào hàm số được y = -1.</p>
        </aside>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {["Lời giải từng bước", "Vì sao làm như vậy?", "Bài tương tự để luyện"].map((title) => (
          <article key={title} className={card}>
            <h2 className="text-2xl font-extrabold">{title}</h2>
            <p className="mt-3 leading-7 text-[#5F6872]">
              DOL giải thích ngắn gọn, chỉ ra công thức liên quan và tạo bài luyện cùng dạng để kiểm tra hiểu bài.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function IntentSections({ route }: { route: RouteContent }) {
  const cards =
    route.kind === "ai-tool"
      ? ["Nhập câu hỏi", "Nhận lời giải", "Lưu lịch sử sau login", "Tạo lộ trình từ lỗi sai"]
      : route.kind === "course"
        ? ["Outcome khóa học", "Test đầu vào", "Lộ trình học", "Lịch học thử"]
        : route.kind === "private"
          ? ["Tiếp tục học", "Điểm yếu", "Bài làm sai", "Gợi ý tuần này"]
          : ["Test nhanh", "Lộ trình 7 ngày", "Bài nền tảng", "Khóa học phù hợp"];

  return (
    <section className="bg-[#F7F8FA] py-20">
      <div className={container}>
        <SectionHeading
          kicker="Learning flow"
          title="Biến nhu cầu thành hành động học cụ thể."
          body="Các page intent không chỉ để đọc. Mục tiêu là đưa user vào test, practice, dashboard và tư vấn khóa học."
        />
        <div className="grid gap-4 lg:grid-cols-4">
          {cards.map((item, index) => (
            <article key={item} className={card}>
              <span className="grid h-11 w-11 place-items-center rounded-[20px] bg-[#D42525] text-sm font-extrabold text-white">
                {index + 1}
              </span>
              <h2 className="mt-7 text-xl font-extrabold">{item}</h2>
              <p className="mt-3 text-sm leading-6 text-[#5F6872]">Giao diện thật để user thao tác, không phải mô tả cấu trúc nội bộ.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RealPageSections({ route }: { route: RouteContent }) {
  if (route.kind === "grade") return <GradeSections />;
  if (route.kind === "lesson") return <LessonSections />;
  if (route.kind === "sgk-page" || route.kind === "question") return <SolutionSections route={route} />;
  if (["intent-hub", "ai-tool", "private", "course"].includes(route.kind)) return <IntentSections route={route} />;
  return <AcademicHubSections route={route} />;
}

export default function DolRoutePage({ route }: DolRoutePageProps) {
  const canonical = `https://thpt.dolenglish.us${route.path}`;

  if (isUniversalAcademicRoute(route)) {
    return (
      <>
        <Head>
          <title>{route.title} | DOL THPT</title>
          <meta name="description" content={route.description} />
          <link rel="canonical" href={canonical} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(route)) }}
          />
        </Head>
        <UniversalAcademicPage route={route} />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{route.title} | DOL THPT</title>
        <meta name="description" content={route.description} />
        <link rel="canonical" href={canonical} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(route)) }}
        />
      </Head>

      <div className="min-h-screen bg-white text-[#313A44]">
        <header className="sticky top-0 z-30 border-b border-[#E3E7ED] bg-white/90 backdrop-blur-xl">
          <nav className={`${container} flex h-20 items-center justify-between gap-4`}>
            <a href="/" className="flex items-center gap-3 font-extrabold">
              <span className="grid h-11 w-11 place-items-center rounded-[20px] bg-[#D42525] text-white">D</span>
              <span>DOL THPT</span>
            </a>
            <div className="hidden items-center gap-7 text-sm font-bold text-[#5F6872] lg:flex">
              <a href="/lop-10/">Lớp 10</a>
              <a href="/lop-11/">Lớp 11</a>
              <a href="/lop-12/">Lớp 12</a>
              <a href="/thptqg/">THPTQG</a>
              <a href="/ai/hoi-bai/">AI</a>
            </div>
            <a className="rounded-[24px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white" href="/diagnostic/">
              Test năng lực
            </a>
          </nav>
        </header>

        <main>
          <section className={`${container} grid gap-10 py-16 lg:grid-cols-[0.88fr_0.58fr] lg:items-start`}>
            <div>
              <nav className="mb-6 flex flex-wrap gap-2 text-sm font-semibold text-[#5F6872]" aria-label="Breadcrumb">
                {route.breadcrumbs.map((crumb, index) => (
                  <span key={crumb.href} className="flex items-center gap-2">
                    {index > 0 && <span>/</span>}
                    <a className="hover:text-[#2B52D4]" href={crumb.href}>
                      {crumb.label}
                    </a>
                  </span>
                ))}
              </nav>

              <p className="mb-5 inline-flex rounded-full bg-[#E3E7ED] px-4 py-2 text-sm font-bold text-[#2B52D4]">
                {route.eyebrow}
              </p>
              <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.04] tracking-[0] text-[#313A44]">
                {route.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5F6872]">{route.description}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a className={primaryButton} href="/diagnostic/">
                  {route.primaryCta}
                </a>
                <a className={secondaryButton} href="/learning-path/">
                  {route.secondaryCta}
                </a>
              </div>

              {route.tabs && (
                <div className="mt-8 flex flex-wrap gap-3 rounded-[24px] border border-[#E3E7ED] bg-[#F7F8FA] p-3">
                  {route.tabs.map((tab) => (
                    <a key={tab.fragment} className="rounded-[20px] bg-white px-4 py-3 text-sm font-bold text-[#2B52D4]" href={tab.fragment}>
                      {tab.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <RoutePreview route={route} />
          </section>

          <RealPageSections route={route} />

          <section className={`${container} py-20`}>
            <div className="grid gap-6 rounded-[24px] bg-[#313A44] p-8 text-white lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
              <div>
                <p className="text-sm font-extrabold uppercase text-white/60">Bước tiếp theo</p>
                <h2 className="mt-4 text-4xl font-extrabold leading-[1.08]">Không dừng ở lời giải.</h2>
                <p className="mt-4 leading-7 text-white/76">
                  Sau khi đọc xong, user nên luyện ngay, xem điểm yếu và nhận lộ trình học cá nhân.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {route.relatedLinks.map((link) => (
                  <a key={link.href} className="rounded-[24px] bg-white p-5 text-[#313A44]" href={link.href}>
                    <span className="text-sm font-extrabold text-[#D42525]">Tiếp tục</span>
                    <p className="mt-4 text-xl font-extrabold">{link.label}</p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: sampleStaticRoutes.map((slug) => ({ params: { slug } })),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<DolRoutePageProps> = async ({ params }) => {
  const slug = Array.isArray(params?.slug) ? params.slug : [];
  const route = resolveDolRoute(slug);

  return {
    props: {
      route,
    },
    revalidate: 60 * 60 * 24,
  };
};
