import Head from "next/head";
import type { GetStaticPaths, GetStaticProps } from "next";
import { useState, type ReactNode } from "react";

import DolFooter from "@/components/DolFooter";
import { resolveDolRoute, sampleStaticRoutes, type RouteContent } from "@/lib/dol-structure";

type DolRoutePageProps = {
  route: RouteContent;
};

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
    "kinh-te-phap-luat": "GDKT & Pháp luật",
  } as Record<string, string>,
  books: {
    "sgk-kntt-tap-1": "SGK Kết nối tri thức Tập 1",
    "sgk-kntt-tap-2": "SGK Kết nối tri thức Tập 2",
    "sgk-kntt-tap-x": "SGK Kết nối tri thức Tập X",
    "sgk-kttt-tap-1": "SGK Kết nối tri thức Tập 1",
    "sgk-kttt-tap-2": "SGK Kết nối tri thức Tập 2",
    "sgk-cd-tap-1": "SGK Cánh Diều Tập 1",
    "sgk-cd-tap-2": "SGK Cánh Diều Tập 2",
    "sgk-ctst-tap-1": "SGK Chân Trời Sáng Tạo Tập 1",
    "sgk-ctst-tap-2": "SGK Chân Trời Sáng Tạo Tập 2",
    "sgk-gs-tap-1": "SGK Global Success Tập 1",
    "sgk-gs-tap-2": "SGK Global Success Tập 2",
  } as Record<string, string>,
};

const subjectSlugs = Object.keys(labelMaps.subjects);
const bookSlugs = Object.keys(labelMaps.books);
const lessonTabs = [
  ["giai-sgk", "Giải SGK"],
  ["bai-giang", "Bài giảng"],
  ["faq", "FAQ"],
  ["practice", "Practice"],
  ["cam-nang", "Cẩm nang"],
] as const;
const card = "rounded-[18px] border border-[#E3E7ED] bg-white p-6";

const bookAbbreviations: Record<string, string> = {
  kntt: "Kết nối tri thức",
  kttt: "Kết nối tri thức",
  cd: "Cánh Diều",
  ctst: "Chân Trời Sáng Tạo",
  gs: "Global Success",
};

function parseBookSlug(slug = "") {
  const match = /^sgk-([a-z0-9-]+)-tap-([0-9]+|x)$/.exec(slug);
  if (!match) return null;
  return `${bookAbbreviations[match[1]] || cleanTitleFromSlug(match[1])} Tập ${match[2].toUpperCase()}`;
}

function pathParts(route: RouteContent) {
  return route.path.split("/").filter(Boolean);
}

function isRootSubjectRoute(route: RouteContent) {
  const parts = pathParts(route);
  return parts.length === 1 && Boolean(labelMaps.subjects[parts[0]]);
}

function isGradeRoute(route: RouteContent) {
  const parts = pathParts(route);
  return parts.length === 1 && Boolean(labelMaps.grades[parts[0]]);
}

function isSubjectRoute(route: RouteContent) {
  const parts = pathParts(route);
  return parts.length === 2 && Boolean(labelMaps.grades[parts[0]]) && Boolean(labelMaps.subjects[parts[1]]);
}

function isAcademicRoute(route: RouteContent) {
  const parts = pathParts(route);
  return parts.length >= 3 && Boolean(labelMaps.grades[parts[0]]) && Boolean(labelMaps.subjects[parts[1]]) && Boolean(parseBookSlug(parts[2]));
}

function isAllowedRoute(route: RouteContent) {
  return isRootSubjectRoute(route) || isGradeRoute(route) || isSubjectRoute(route) || isAcademicRoute(route);
}

function cleanTitleFromSlug(value = "") {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function activeFromParts(route: RouteContent) {
  const [grade, subject, book, chapter = "chuong-1", lesson, page, question] = pathParts(route);
  const gradeLabel = labelMaps.grades[grade] || cleanTitleFromSlug(grade);
  const subjectLabel = labelMaps.subjects[subject] || labelMaps.subjects[grade] || cleanTitleFromSlug(subject || grade);
  const bookLabel = parseBookSlug(book) || cleanTitleFromSlug(book);
  return { grade, subject, book, chapter, lesson, page, question, gradeLabel, subjectLabel, bookLabel };
}

function universalChapters(subjectLabel: string) {
  const isMath = subjectLabel === "Toán";
  const isLiterature = subjectLabel === "Ngữ văn";
  const isEnglish = subjectLabel === "Tiếng Anh";

  const names = isMath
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
        : [`Nền tảng ${subjectLabel}`, "Chủ đề trọng tâm 1", "Chủ đề trọng tâm 2", "Thực hành vận dụng", "Đề kiểm tra theo chương", "Ôn tập học kỳ"];

  return names.map((name, chapterIndex) => ({
    slug: `chuong-${chapterIndex + 1}`,
    title: `Chương ${chapterIndex + 1}: ${name}`,
    points: [3000, 2000, 1500, 1500, 1200, 900][chapterIndex],
    lessons: Array.from({ length: chapterIndex === 0 ? 5 : 4 }, (_, lessonIndex) => ({
      slug: `bai-${lessonIndex + 1}`,
      title: `Bài ${lessonIndex + 1}: ${
        isMath && chapterIndex === 0
          ? ["Tính đơn điệu và cực trị của hàm số", "Giá trị lớn nhất và giá trị nhỏ nhất", "Đường tiệm cận", "Khảo sát đồ thị hàm số", "Ứng dụng thực tiễn"][lessonIndex]
          : `${name} - phần ${lessonIndex + 1}`
      }`,
      questions: 8 + lessonIndex * 2,
      practice: 20,
    })),
  }));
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

function Shell({ route, children }: { route: RouteContent; children: ReactNode }) {
  const canonical = `https://thpt.dolenglish.us${route.path}`;

  return (
    <>
      <Head>
        <title>{route.title} | DOL THPT</title>
        <meta name="description" content={route.description} />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(route)) }} />
      </Head>
      {children}
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E3E7ED] bg-white/95 backdrop-blur-xl">
      <nav className="flex h-16 w-full items-center justify-between gap-4 px-4">
        <a href="/" className="flex items-center gap-3 font-extrabold">
          <span className="grid h-10 w-10 place-items-center rounded-[16px] bg-[#D42525] text-white">D</span>
          <span>DOL THPT</span>
        </a>
        <div className="hidden gap-5 text-sm font-bold text-[#5F6872] lg:flex">
          <a href="/lop-10/">Lớp 10</a>
          <a href="/lop-11/">Lớp 11</a>
          <a href="/lop-12/">Lớp 12</a>
        </div>
        <a className="rounded-[18px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white" href="/lop-12/toan/sgk-kntt-tap-1/chuong-1/bai-1/trang-1/cau-1/">
          Xem mẫu
        </a>
      </nav>
    </header>
  );
}

function HubPage({ route }: { route: RouteContent }) {
  const parts = pathParts(route);
  const isSubjectRoot = isRootSubjectRoute(route);
  const grade = isGradeRoute(route) ? parts[0] : isSubjectRoute(route) ? parts[0] : "lop-12";
  const subject = isSubjectRoot ? parts[0] : parts[1];
  const title = isGradeRoute(route)
    ? `${labelMaps.grades[grade]} - chọn môn học`
    : isSubjectRoot
      ? `${labelMaps.subjects[subject]} THPT - chọn lớp`
      : `${labelMaps.subjects[subject]} ${labelMaps.grades[grade]} - chọn bộ sách`;

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#313A44]">
      <Header />
      <main className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-5 py-8">
        <section className={card}>
          <nav className="mb-4 flex flex-wrap gap-2 text-sm font-semibold text-[#5F6872]">
            {route.breadcrumbs.map((crumb, index) => (
              <span key={crumb.href} className="flex gap-2">
                {index > 0 && <span>/</span>}
                <a href={crumb.href}>{crumb.label}</a>
              </span>
            ))}
          </nav>
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Academic hub</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-tight">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#5F6872]">
            Hub này chỉ làm nhiệm vụ điều hướng đúng structure: lớp, môn, bộ sách, chương, bài, trang SGK và câu hỏi.
          </p>
        </section>

        <section className={card}>
          <h2 className="text-3xl font-extrabold">{isSubjectRoot ? "Chọn lớp" : isGradeRoute(route) ? "Chọn môn" : "Chọn bộ sách"}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {isSubjectRoot &&
              Object.entries(labelMaps.grades).map(([slug, label]) => (
                <a key={slug} className="rounded-[16px] bg-[#F7F8FA] p-5 font-extrabold" href={`/${slug}/${subject}/`}>
                  {label}
                </a>
              ))}
            {isGradeRoute(route) &&
              subjectSlugs.slice(0, 12).map((slug) => (
                <a key={slug} className="rounded-[16px] bg-[#F7F8FA] p-5 font-extrabold" href={`/${grade}/${slug}/`}>
                  {labelMaps.subjects[slug]}
                </a>
              ))}
            {isSubjectRoute(route) &&
              bookSlugs.slice(0, 8).map((slug) => (
                <a key={slug} className="rounded-[16px] bg-[#F7F8FA] p-5 font-extrabold" href={`/${grade}/${subject}/${slug}/`}>
                  {labelMaps.books[slug]}
                </a>
              ))}
          </div>
        </section>
      </main>
      <DolFooter />
    </div>
  );
}

function UniversalToc({ route, onToggle }: { route: RouteContent; onToggle: () => void }) {
  const meta = activeFromParts(route);
  const chaptersData = universalChapters(meta.subjectLabel);
  const activeChapter = chaptersData.find((chapter) => chapter.slug === meta.chapter)?.slug || "chuong-1";
  const base = `/${meta.grade}/${meta.subject}/${meta.book}`;

  return (
    <aside className="max-h-[calc(100vh-64px)] overflow-y-auto border-r border-[#E3E7ED] bg-[#F7F8FA] px-3 py-4">
      <div className="mb-3 flex items-center justify-between gap-2 rounded-[16px] bg-white px-3 py-3">
        <span className="text-[12px] font-bold text-[#5F6872]">{meta.gradeLabel} / {meta.subjectLabel} / {meta.bookLabel}</span>
        <button
          aria-label="Thu gọn mục lục"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] border border-[#E3E7ED] bg-[#F7F8FA] text-[#5F6872]"
          onClick={onToggle}
          type="button"
        >
          <span className="h-4 w-4 rounded-[5px] border-4 border-current" />
        </button>
      </div>
      <div className="grid gap-1">
        {chaptersData.map((chapter) => {
          const isActive = chapter.slug === activeChapter;
          return (
            <div key={chapter.slug}>
              <a className={`block rounded-[14px] px-3 py-3 text-sm font-extrabold leading-5 ${isActive ? "bg-[#E7EDFF] text-[#2B52D4]" : "text-[#313A44] hover:bg-white"}`} href={`${base}/${chapter.slug}/`}>
                {chapter.title}
              </a>
              {isActive && (
                <div className="ml-3 mt-1 grid gap-1 border-l border-[#D5DCE6] pl-3">
                  {chapter.lessons.map((lesson) => (
                    <a key={lesson.slug} className={`rounded-[12px] px-2 py-2 text-xs font-semibold leading-5 ${meta.lesson === lesson.slug ? "bg-white text-[#D42525]" : "text-[#5F6872] hover:bg-white"}`} href={`${base}/${chapter.slug}/${lesson.slug}/`}>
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

function TocRail({ isOpen, onToggle, route }: { isOpen: boolean; onToggle: () => void; route: RouteContent }) {
  if (isOpen) return <UniversalToc route={route} onToggle={onToggle} />;

  return (
    <aside className="hidden border-r border-[#E3E7ED] bg-white p-3 lg:block">
      <button
        aria-label="Mở mục lục"
        className="sticky top-20 flex h-14 w-14 items-center justify-center rounded-[18px] border border-[#E3E7ED] bg-white text-[#2B52D4] shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
        onClick={onToggle}
        type="button"
      >
        <span className="grid gap-1">
          <span className="block h-[3px] w-6 rounded-full bg-current" />
          <span className="block h-[3px] w-6 rounded-full bg-current" />
          <span className="block h-[3px] w-6 rounded-full bg-current" />
        </span>
      </button>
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

function LessonTabs({ base, activeLesson, subjectLabel, gradeLabel }: { base: string; activeLesson: { title: string }; subjectLabel: string; gradeLabel: string }) {
  const [activeTab, setActiveTab] = useState<(typeof lessonTabs)[number][0]>("giai-sgk");

  const sgkPages = [
    {
      page: "trang-3",
      title: `Giải ${subjectLabel} ${gradeLabel} trang 3`,
      items: ["Khởi động trang 3", "HĐ1 trang 3", "Luyện tập 1 trang 4"],
    },
    {
      page: "trang-5",
      title: `Giải ${subjectLabel} ${gradeLabel} trang 5`,
      items: ["Định nghĩa trang 5", "HĐ2 trang 5", "Vận dụng trang 6"],
    },
    {
      page: "trang-7",
      title: `Giải ${subjectLabel} ${gradeLabel} trang 7`,
      items: ["Bài 1.1 trang 7", "Bài 1.2 trang 7", "Bài 1.3 trang 8", "Bài 1.4 trang 8"],
    },
  ];

  const setTab = (tab: (typeof lessonTabs)[number][0]) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${tab}`);
    }
  };

  return (
    <section className={card} id={activeTab}>
      <div className="flex flex-wrap gap-2">
        {lessonTabs.map(([fragment, label]) => (
          <a
            key={fragment}
            className={`rounded-[14px] px-4 py-2 text-sm font-bold ${activeTab === fragment ? "bg-[#2B52D4] text-white" : "bg-[#F7F8FA] text-[#313A44]"}`}
            href={`#${fragment}`}
            onClick={(event) => {
              event.preventDefault();
              setTab(fragment);
            }}
          >
            {label}
          </a>
        ))}
      </div>

      {activeTab === "giai-sgk" && (
        <div className="mt-6 grid gap-5">
          {sgkPages.map((pageGroup) => (
            <article key={pageGroup.page} className="rounded-[18px] bg-[#F7F8FA] p-5">
              <h3 className="text-2xl font-extrabold">{pageGroup.title}</h3>
              <p className="mt-3 leading-7 text-[#5F6872]">
                Mở đầu phần này bằng một tình huống ngắn trong bài học, giúp học sinh xác định kiến thức cần dùng trước khi xem lời giải.
              </p>
              <div className="mt-5 grid gap-3">
                {pageGroup.items.map((item, index) => (
                  <div key={item} className="flex flex-col justify-between gap-3 rounded-[16px] bg-white p-4 lg:flex-row lg:items-center">
                    <div>
                      <p className="font-extrabold">{item} {subjectLabel} {gradeLabel} Tập 1</p>
                      <p className="mt-1 text-sm leading-6 text-[#5F6872]">Đề bài demo được rút gọn, có hướng dẫn đọc đề và lời giải từng bước.</p>
                    </div>
                    <a className="shrink-0 rounded-[14px] bg-[#D42525] px-4 py-2 text-sm font-bold text-white" href={`${base}/${pageGroup.page}/cau-${index + 1}/`}>
                      Xem lời giải
                    </a>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {activeTab === "bai-giang" && (
        <div className="mt-6 grid gap-5">
          <div className="aspect-video overflow-hidden rounded-[18px] bg-[#313A44]">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Bài giảng demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="rounded-[18px] bg-[#FFF8D8] p-5">
              <p className="text-sm font-extrabold uppercase text-[#D42525]">Đang giảng</p>
              <h3 className="mt-3 text-2xl font-extrabold">Khái niệm trọng tâm của bài</h3>
              <p className="mt-3 leading-7 text-[#313A44]">
                Khi video đi tới đoạn lý thuyết nào, phần tương ứng được highlight để học sinh biết giáo viên đang giải thích ý nào trong sách.
              </p>
            </article>
            <article className="rounded-[18px] border border-[#DCE4CF] bg-white p-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-3xl font-extrabold text-[#0A8F4B]">1. Nội dung SGK</p>
                  <p className="mt-4 leading-7 text-[#313A44]">Một đoạn lý thuyết demo mô phỏng phần được trích xuất từ sách, có thuật ngữ, công thức và ví dụ ngắn.</p>
                  <p className="mt-4 rounded-[14px] bg-[#E7F6EA] p-3 font-extrabold text-[#0A8F4B]">Công thức / ý chính đang được nhấn mạnh</p>
                </div>
                <div className="rounded-[16px] bg-[#F7F8FA] p-4">
                  <div className="h-36 rounded-[14px] border-2 border-dashed border-[#9BC8A8] bg-white" />
                  <p className="mt-3 text-sm font-semibold text-[#5F6872]">Ảnh minh họa nội dung SGK demo.</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}

      {activeTab === "faq" && (
        <div className="mt-6 grid gap-4">
          {[
            { question: "Vì sao bài này thường bị nhầm công thức?", answer: "Vì học sinh nhớ kết quả nhưng chưa phân biệt điều kiện áp dụng.", verified: true },
            { question: "Có cách kiểm tra nhanh đáp án không?", answer: "Có thể thay lại dữ kiện hoặc xét đơn vị/miền giá trị để phát hiện sai sót.", verified: false },
          ].map(({ question, answer, verified }) => (
            <article key={question} className="rounded-[18px] bg-[#F7F8FA] p-5">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <h3 className="text-xl font-extrabold">{question}</h3>
                {verified && <span className="rounded-full bg-[#E7F6EA] px-3 py-2 text-xs font-extrabold text-[#0A8F4B]">Đã kiểm duyệt bởi QTV</span>}
              </div>
              <p className="mt-3 leading-7 text-[#5F6872]">{answer}</p>
            </article>
          ))}
          <article className="rounded-[18px] border border-[#E3E7ED] bg-white p-5">
            <h3 className="text-2xl font-extrabold">Gửi câu hỏi hoặc trả lời</h3>
            <div className="mt-4 grid gap-3">
              <input className="min-h-12 rounded-[14px] border border-[#E3E7ED] px-4" placeholder="Nhập câu hỏi ngoài SGK liên quan tới bài này" />
              <textarea className="min-h-28 rounded-[14px] border border-[#E3E7ED] p-4" placeholder="Bạn biết câu trả lời? Hãy đóng góp tại đây." />
              <button className="w-fit rounded-[14px] bg-[#D42525] px-5 py-3 font-bold text-white" type="button">
                Gửi chờ duyệt
              </button>
            </div>
          </article>
        </div>
      )}

      {activeTab === "practice" && (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="rounded-[18px] bg-[#F7F8FA] p-5">
            <h3 className="text-2xl font-extrabold">Làm lại bài tập trong SGK</h3>
            <div className="mt-5 grid gap-3">
              {["Câu 1 trang 3", "Câu 2 trang 5", "Câu 3 trang 7", "Câu 4 trang 8"].map((item) => (
                <button key={item} className="rounded-[14px] bg-white p-4 text-left font-bold" type="button">{item}</button>
              ))}
            </div>
          </article>
          <article className="rounded-[18px] bg-[#F7F8FA] p-5">
            <h3 className="text-2xl font-extrabold">Practice DOL soạn thêm</h3>
            <div className="mt-5 grid gap-3">
              {["Nhận biết kiến thức", "Thông hiểu", "Vận dụng", "Vận dụng cao"].map((item) => (
                <button key={item} className="rounded-[14px] bg-white p-4 text-left font-bold" type="button">{item}</button>
              ))}
            </div>
          </article>
        </div>
      )}

      {activeTab === "cam-nang" && (
        <div className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-[18px] bg-[#F7F8FA] p-5">
            <h3 className="text-2xl font-extrabold">PDF bài học</h3>
            <div className="mt-4 grid h-72 place-items-center rounded-[16px] bg-white text-center">
              <div>
                <p className="text-5xl font-extrabold text-[#D42525]">PDF</p>
                <p className="mt-2 font-semibold text-[#5F6872]">Cẩm nang demo cho {activeLesson.title}</p>
              </div>
            </div>
          </article>
          <article className="rounded-[18px] bg-[#F7F8FA] p-5">
            <h3 className="text-2xl font-extrabold">Overview & mindmap DOL</h3>
            <ul className="mt-4 grid gap-3 text-[#5F6872]">
              <li className="rounded-[14px] bg-white p-4">Ý chính cần nhớ trong bài.</li>
              <li className="rounded-[14px] bg-white p-4">Mindmap demo nối khái niệm, công thức và dạng bài.</li>
              <li className="rounded-[14px] bg-white p-4">Đóng góp của user sẽ chờ DOL duyệt trước khi hiển thị công khai.</li>
            </ul>
            <textarea className="mt-4 min-h-24 w-full rounded-[14px] border border-[#E3E7ED] p-4" placeholder="Đóng góp cẩm nang hoặc mindmap cho bài này" />
            <button className="mt-3 rounded-[14px] bg-[#D42525] px-5 py-3 font-bold text-white" type="button">Gửi đóng góp</button>
          </article>
        </div>
      )}
    </section>
  );
}

function CtrRail({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) {
  if (!isOpen) {
    return (
      <aside className="hidden border-l border-[#E3E7ED] bg-white p-3 lg:block">
        <button
          aria-label="Mở cột CTR"
          className="sticky top-20 grid h-14 w-14 place-items-center rounded-[18px] border border-[#E3E7ED] bg-white text-[#2B52D4] shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          onClick={onToggle}
          type="button"
        >
          <span className="h-5 w-5 rounded-[6px] border-4 border-current" />
        </button>
      </aside>
    );
  }

  return (
    <aside className="hidden max-h-[calc(100vh-64px)] overflow-y-auto border-l border-[#E3E7ED] bg-white p-3 lg:block">
      <div className="sticky top-20 rounded-[20px] border border-[#E3E7ED] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between gap-3 border-b border-[#E3E7ED] p-4">
          <div>
            <p className="text-xs font-extrabold uppercase text-[#2B52D4]">CTR</p>
            <h2 className="text-lg font-extrabold">Học tiếp</h2>
          </div>
          <button
            aria-label="Thu gọn cột CTR"
            className="grid h-11 w-11 place-items-center rounded-[14px] border border-[#E3E7ED] bg-[#F7F8FA] text-[#5F6872]"
            onClick={onToggle}
            type="button"
          >
            <span className="h-5 w-5 rounded-[6px] border-4 border-current" />
          </button>
        </div>
        <div className="grid gap-4 p-4">
          <a className="rounded-[18px] bg-[#D42525] p-4 font-extrabold text-white" href="#practice">
            Làm practice
          </a>
          <a className="rounded-[18px] border border-[#2B52D4] bg-white p-4 font-extrabold text-[#2B52D4]" href="#giai-sgk">
            Xem lời giải SGK
          </a>
          <div className="rounded-[18px] bg-[#F7F8FA] p-4">
            <p className="font-extrabold">Tiến độ chương</p>
            <div className="mt-4 h-3 rounded-full bg-[#E3E7ED]">
              <div className="h-3 w-[64%] rounded-full bg-[#D42525]" />
            </div>
            <p className="mt-3 text-sm font-semibold text-[#5F6872]">64% nội dung đã có lời giải mẫu.</p>
          </div>
          <div className="rounded-[18px] bg-[#F7F8FA] p-4">
            <p className="text-sm font-extrabold text-[#2B52D4]">Gợi ý</p>
            <p className="mt-2 text-sm leading-6 text-[#5F6872]">Nếu sai câu này, quay lại lý thuyết trong bài rồi làm 5 câu tương tự.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function AcademicContent({ route }: { route: RouteContent }) {
  const meta = activeFromParts(route);
  const chaptersData = universalChapters(meta.subjectLabel);
  const activeChapter = chaptersData.find((chapter) => chapter.slug === meta.chapter) || chaptersData[0];
  const activeLesson = activeChapter.lessons.find((lesson) => lesson.slug === meta.lesson) || activeChapter.lessons[0];
  const base = `/${meta.grade}/${meta.subject}/${meta.book}`;
  const currentPage = meta.page || "trang-1";

  if (route.kind === "question") {
    return (
      <div className="grid gap-4">
        <section className={card}>
          <p className="text-sm font-extrabold uppercase text-[#D42525]">{meta.question?.toUpperCase() || "CAU-1"}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">Câu hỏi mẫu trong {activeLesson.title}</h1>
          <p className="mt-4 text-lg leading-8 text-[#5F6872]">Cho một nội dung thuộc {meta.subjectLabel}. Hãy xác định yêu cầu chính, trình bày cách làm và kết luận đáp án.</p>
        </section>
        <section className={card}>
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
        <section className={card}>
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">SGK page</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">Giải {meta.subjectLabel} {meta.gradeLabel} {meta.bookLabel} {currentPage.replace("-", " ")}</h1>
          <p className="mt-4 leading-7 text-[#5F6872]">Các câu hỏi trong trang này được gom lại để học sinh xem nhanh đề, đáp án và mở lời giải chi tiết từng câu.</p>
        </section>
        <div className="grid gap-3">
          {Array.from({ length: 8 }, (_, index) => (
            <article key={index} className={card}>
              <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
                <div>
                  <p className="text-sm font-extrabold text-[#D42525]">Câu {index + 1}</p>
                  <h2 className="mt-2 text-xl font-extrabold">Câu hỏi mẫu {index + 1} của {activeLesson.title}</h2>
                </div>
                <a className="rounded-[14px] bg-[#D42525] px-4 py-2 text-sm font-bold text-white" href={`${base}/${activeChapter.slug}/${activeLesson.slug}/${currentPage}/cau-${index + 1}/`}>
                  Xem lời giải
                </a>
              </div>
              <div className="mt-4">
                <LockedSolution>
                  <p className="font-extrabold">Đáp án nhanh cho câu {index + 1}</p>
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
        <section className={card}>
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">{activeChapter.title}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">{activeLesson.title}</h1>
          <p className="mt-4 leading-7 text-[#5F6872]">Workspace bài học gồm giải SGK theo trang, bài giảng có highlight lý thuyết, FAQ, practice và cẩm nang.</p>
          <a className="mt-5 inline-flex rounded-[14px] bg-[#D42525] px-4 py-3 text-sm font-bold text-white" href={`${base}/${activeChapter.slug}/${activeLesson.slug}/trang-1/`}>
            Mở trang 1
          </a>
        </section>
        <LessonTabs base={`${base}/${activeChapter.slug}/${activeLesson.slug}`} activeLesson={activeLesson} subjectLabel={meta.subjectLabel} gradeLabel={meta.gradeLabel} />
      </div>
    );
  }

  if (route.kind === "chapter") {
    return (
      <div className="grid gap-4">
        <section className={card}>
          <p className="text-sm font-extrabold uppercase text-[#2B52D4]">{meta.subjectLabel} / {meta.bookLabel}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">{activeChapter.title}</h1>
          <p className="mt-4 leading-7 text-[#5F6872]">Có thể đạt {activeChapter.points.toLocaleString("vi-VN")} điểm tinh thông khi hoàn thành chương này.</p>
        </section>
        <section className={card}>
          <h2 className="text-2xl font-extrabold">Các bài trong chương</h2>
          <div className="mt-5 grid gap-3">
            {activeChapter.lessons.map((lesson) => (
              <a key={lesson.slug} className="rounded-[16px] bg-[#F7F8FA] p-4" href={`${base}/${activeChapter.slug}/${lesson.slug}/`}>
                <strong className="block text-lg">{lesson.title}</strong>
                <span className="mt-1 block text-sm text-[#5F6872]">{lesson.questions} câu SGK, {lesson.practice} câu practice, bài giảng, FAQ và cẩm nang.</span>
              </a>
            ))}
          </div>
        </section>
        <section className={card}>
          <h2 className="text-2xl font-extrabold">Tài nguyên trong từng bài</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-5">
            {lessonTabs.map(([fragment, label]) => (
              <a key={fragment} className="rounded-[14px] bg-[#F7F8FA] p-4 text-sm font-extrabold text-[#313A44]" href={`${base}/${activeChapter.slug}/${activeChapter.lessons[0].slug}/#${fragment}`}>
                {label}
              </a>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <section className={card}>
        <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Book hub</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight">{meta.subjectLabel} {meta.gradeLabel} {meta.bookLabel}</h1>
        <p className="mt-4 leading-7 text-[#5F6872]">Landing tổng cover toàn bộ chương, bài, topic, trang SGK, question, practice và course conversion.</p>
        <a className="mt-5 inline-flex rounded-[14px] bg-[#D42525] px-4 py-3 text-sm font-bold text-white" href={`${base}/chuong-1/`}>
          Bắt đầu chương 1
        </a>
      </section>
      <section className={card}>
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

function AcademicPage({ route }: { route: RouteContent }) {
  const [isCtrOpen, setIsCtrOpen] = useState(true);
  const [isTocOpen, setIsTocOpen] = useState(true);

  const leftColumn = isTocOpen ? "220px" : "80px";
  const leftColumnXl = isTocOpen ? "240px" : "88px";
  const rightColumn = isCtrOpen ? "280px" : "80px";
  const rightColumnXl = isCtrOpen ? "320px" : "88px";

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#313A44]">
      <Header />
      <main
        className="grid w-full gap-0 lg:grid-cols-[var(--toc)_minmax(0,1fr)_var(--ctr)] xl:grid-cols-[var(--toc-xl)_minmax(0,1fr)_var(--ctr-xl)]"
        style={{
          "--toc": leftColumn,
          "--toc-xl": leftColumnXl,
          "--ctr": rightColumn,
          "--ctr-xl": rightColumnXl,
        } as React.CSSProperties}
      >
        <TocRail isOpen={isTocOpen} onToggle={() => setIsTocOpen((value) => !value)} route={route} />
        <section className="min-w-0 p-4 xl:p-6">
          <AcademicContent route={route} />
        </section>
        <CtrRail isOpen={isCtrOpen} onToggle={() => setIsCtrOpen((value) => !value)} />
      </main>
      <DolFooter />
    </div>
  );
}

export default function DolRoutePage({ route }: DolRoutePageProps) {
  return <Shell route={route}>{isAcademicRoute(route) ? <AcademicPage route={route} /> : <HubPage route={route} />}</Shell>;
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: sampleStaticRoutes.filter((slug) => isAllowedRoute(resolveDolRoute(slug))).map((slug) => ({ params: { slug } })),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<DolRoutePageProps> = async ({ params }) => {
  const slug = Array.isArray(params?.slug) ? params.slug : [];
  const route = resolveDolRoute(slug);

  if (!isAllowedRoute(route)) {
    return { notFound: true };
  }

  return {
    props: { route },
    revalidate: 60 * 60 * 24,
  };
};
