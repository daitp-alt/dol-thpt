import Head from "next/head";
import type { GetStaticPaths, GetStaticProps } from "next";
import { useState } from "react";

import DolFooter from "@/components/DolFooter";
import KtttToc from "@/components/KtttToc";
import { chapters, questions, resourceTabs, slugify, type Chapter } from "@/lib/math12-kttt";

type ChapterPageProps = {
  chapter: Chapter;
  chapterIndex: number;
};

const container = "w-full px-4 sm:px-6 lg:px-8";
const card = "rounded-[24px] border border-[#E3E7ED] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]";

function ConsultationForm({ chapterTitle }: { chapterTitle: string }) {
  return (
    <aside className="lg:block">
      <div className="sticky top-20 p-1">
        <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Tư vấn chương này</p>
        <h2 className="mt-3 text-2xl font-extrabold leading-tight">Cần học {chapterTitle.replace(/^Chương \d+: /, "")} thế nào?</h2>
        <p className="mt-3 text-sm leading-6 text-[#5F6872]">
          Điền thông tin để DOL tư vấn thứ tự học, bài cần luyện và khóa e-learning/offline phù hợp.
        </p>
        <form className="mt-5 grid gap-3">
          <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Họ và tên" />
          <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Số điện thoại" />
          <select className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4">
            <option>Bạn đang gặp khó ở đâu?</option>
            <option>Chưa hiểu lý thuyết</option>
            <option>Sai nhiều khi làm bài</option>
            <option>Cần luyện đề kiểm tra</option>
          </select>
          <button className="min-h-12 rounded-[18px] bg-[#D42525] px-5 font-bold text-white" type="button">
            Nhận tư vấn miễn phí
          </button>
        </form>
        <div className="mt-5 rounded-[16px] bg-[#F7F8FA] p-4 text-sm leading-6 text-[#5F6872]">
          DOL sẽ dựa trên diagnostic và tab practice để gợi ý course phù hợp.
        </div>
      </div>
    </aside>
  );
}

function SkillLegend() {
  const items = [
    ["♛", "Tinh thông", "bg-[#5B3FA6] text-white border-[#5B3FA6]"],
    ["", "Thành thạo", "bg-[#9A92C8] border-[#9A92C8]"],
    ["", "Đã hiểu bài", "bg-white border-[#D98200]"],
    ["", "Cần cố gắng", "bg-white border-[#C85F24]"],
    ["", "Chưa bắt đầu", "bg-white border-[#8E939A]"],
    ["⚡", "Bài kiểm tra nhỏ", "bg-[#ECEEF2] text-[#40506A] border-[#ECEEF2]"],
    ["★", "Bài kiểm tra lớn", "bg-[#ECEEF2] text-[#40506A] border-[#ECEEF2]"],
  ];

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3">
      {items.map(([icon, label, tone]) => (
        <div key={label} className="flex items-center gap-2 text-base font-semibold text-[#313A44]">
          <span className={`grid h-8 w-8 place-items-center rounded-[8px] border-2 text-sm font-extrabold ${tone}`}>{icon}</span>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function SkillGrid({ count, seed = 0 }: { count: number; seed?: number }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Array.from({ length: count }, (_, index) => {
        const marker = (index + seed) % 12 === 0 ? "★" : (index + seed) % 5 === 0 ? "⚡" : "";
        const tone =
          marker
            ? "border-[#ECEEF2] bg-[#ECEEF2] text-[#40506A]"
            : (index + seed) % 8 === 0
              ? "border-[#2B52D4] bg-white ring-2 ring-[#2B52D4]"
              : (index + seed) % 4 === 0
                ? "border-[#D98200] bg-white"
                : "border-[#8E939A] bg-white";

        return (
          <span key={index} className={`grid h-8 w-8 place-items-center rounded-[8px] border-2 text-xs font-extrabold ${tone}`}>
            {marker}
          </span>
        );
      })}
    </div>
  );
}

function ChapterStats({ chapter, chapterIndex }: { chapter: Chapter; chapterIndex: number }) {
  return (
    <section className={`${card} p-6`}>
      <nav className="mb-5 flex flex-wrap gap-3 text-lg font-semibold text-[#2B52D4]">
        <a href="/toan/">Toán</a>
        <span className="text-[#313A44]">•</span>
        <a href="/lop-12/toan/kttt/">Toán 12 KTTT</a>
      </nav>
      <h2 className="text-5xl font-extrabold leading-[1.05]">Thống kê {chapter.shortTitle}</h2>
      <p className="mt-4 text-2xl text-[#313A44]">Có thể đạt được {(chapter.lessons.length * 1900).toLocaleString("vi-VN")} điểm tinh thông</p>
      <div className="mt-7">
        <SkillLegend />
      </div>
      <div className="mt-7 rounded-[20px] bg-[#F7F8FA] p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="text-2xl font-extrabold">Chương {chapterIndex + 1}</h3>
          <span className="font-bold text-[#5F6872]">Nội dung tiếp theo dành cho bạn</span>
        </div>
        <SkillGrid count={Math.max(24, chapter.lessons.length * 8)} seed={chapterIndex + 3} />
      </div>
      <div className="mt-5 grid gap-4">
        {chapter.lessons.map((lesson, index) => (
          <a key={lesson.title} href={`#${slugify(lesson.title)}`} className="grid gap-3 border-t border-[#E3E7ED] pt-4 lg:grid-cols-[260px_1fr]">
            <div>
              <p className="text-lg font-extrabold">{lesson.title.replace(/^Bài \d+: /, "")}</p>
              <p className="mt-1 text-sm text-[#5F6872]">Bài {index + 1} - 60 SGK / 20 practice</p>
            </div>
            <SkillGrid count={20} seed={index + chapterIndex + 1} />
          </a>
        ))}
      </div>
    </section>
  );
}

function VideoPanel({ lessonTitle }: { lessonTitle: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.82fr]">
      <div className="aspect-video overflow-hidden rounded-[20px] bg-[#313A44]">
        <iframe
          className="h-full w-full"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title={`Bài giảng ${lessonTitle}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="rounded-[20px] bg-[#F7F8FA] p-5">
        <h4 className="text-xl font-extrabold">Nội dung bài giảng</h4>
        <p className="mt-3 leading-7 text-[#5F6872]">
          Video đi từ khái niệm, ví dụ mẫu, lỗi sai thường gặp đến cách áp dụng trong bài tập SGK.
        </p>
        <div className="mt-5 rounded-[18px] bg-white p-4">
          <p className="font-extrabold">Bình luận</p>
          <div className="mt-3 rounded-[16px] border border-[#E3E7ED] px-4 py-3 text-[#5F6872]">
            Viết thắc mắc của bạn về bài giảng...
          </div>
        </div>
      </div>
    </div>
  );
}

function AiPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[0.86fr_1fr]">
      <div className="rounded-[20px] bg-[#F7F8FA] p-5">
        <h4 className="text-xl font-extrabold">AI overview</h4>
        <ul className="mt-4 grid gap-3 text-[#5F6872]">
          <li>• Nắm định nghĩa và điều kiện áp dụng trước khi dùng công thức.</li>
          <li>• Chú ý lỗi đổi dấu, thiếu điều kiện và đọc sai bảng biến thiên.</li>
          <li>• Ưu tiên làm bài tương tự nếu sai ở bước nhận diện dạng.</li>
        </ul>
      </div>
      <div className="rounded-[20px] border border-[#E3E7ED] bg-white p-5">
        <p className="text-sm font-extrabold text-[#2B52D4]">AI đã được train theo bài này</p>
        <div className="mt-4 rounded-[18px] bg-[#F7F8FA] p-4 text-sm leading-6 text-[#5F6872]">
          Hỏi AI: “Em chưa hiểu vì sao phải xét dấu đạo hàm ở bước này?”
        </div>
        <div className="mt-4 flex gap-3">
          <input className="min-h-12 flex-1 rounded-[18px] border border-[#E3E7ED] px-4" placeholder="Nhập câu hỏi..." />
          <button className="rounded-[18px] bg-[#D42525] px-5 font-bold text-white" type="button">
            Gửi
          </button>
        </div>
      </div>
    </div>
  );
}

function LessonDetail({ lessonTitle, topic }: { lessonTitle: string; topic: string }) {
  const [activeTab, setActiveTab] = useState<(typeof resourceTabs)[number][0]>("giai-sgk");
  const lessonSlug = slugify(lessonTitle);

  return (
    <article className={`${card} overflow-hidden`}>
      <div className="border-b border-[#E3E7ED] p-6">
        <p className="text-sm font-extrabold uppercase text-[#D42525]">Lesson workspace</p>
        <h3 className="mt-3 text-3xl font-extrabold">{lessonTitle}</h3>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-[#5F6872]">{topic}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {resourceTabs.map(([id, label]) => (
            <button
              key={id}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                activeTab === id
                  ? "border-[#2B52D4] bg-white text-[#2B52D4] shadow-sm"
                  : "border-[#E3E7ED] bg-[#F7F8FA] text-[#313A44]"
              }`}
              onClick={() => setActiveTab(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#F7F8FA] p-5">
        {activeTab === "giai-sgk" && (
        <section id={`${lessonSlug}-giai-sgk`} className="rounded-[22px] bg-white p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold text-[#2B52D4]">Giải SGK</p>
              <h4 className="mt-1 text-2xl font-extrabold">60 câu hỏi có lời giải</h4>
            </div>
            <span className="rounded-full bg-[#E3E7ED] px-4 py-2 text-sm font-bold text-[#2B52D4]">60 questions</span>
          </div>
          <div className="grid max-h-[360px] gap-2 overflow-y-auto rounded-[18px] border border-[#E3E7ED] bg-[#F7F8FA] p-3 sm:grid-cols-2 xl:grid-cols-4">
            {questions(60).map((question) => (
              <a key={question} href={`#${lessonSlug}-${slugify(question)}`} className="rounded-[14px] bg-white px-3 py-2 text-sm font-semibold">
                {question}
              </a>
            ))}
          </div>
        </section>
        )}

        {activeTab === "bai-giang" && (
        <section id={`${lessonSlug}-bai-giang`} className="rounded-[22px] bg-white p-5">
          <p className="mb-4 text-sm font-extrabold text-[#2B52D4]">Bài giảng</p>
          <VideoPanel lessonTitle={lessonTitle} />
        </section>
        )}

        {activeTab === "practice" && (
        <section id={`${lessonSlug}-practice`} className="rounded-[22px] bg-white p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold text-[#2B52D4]">Practice</p>
              <h4 className="mt-1 text-2xl font-extrabold">20 câu luyện tập trực tuyến</h4>
            </div>
            <button className="rounded-[18px] bg-[#D42525] px-5 py-3 font-bold text-white" type="button">
              Bắt đầu làm bài
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {questions(20).map((question) => (
              <label key={question} className="rounded-[18px] border border-[#E3E7ED] bg-[#F7F8FA] p-4">
                <span className="font-extrabold">{question}</span>
                <p className="mt-2 text-sm leading-6 text-[#5F6872]">Demo câu luyện tập theo topic của bài học.</p>
                <div className="mt-3 grid gap-2 text-sm">
                  {["A", "B", "C", "D"].map((answer) => (
                    <span key={answer} className="rounded-[14px] bg-white px-3 py-2">
                      {answer}. Phương án {answer}
                    </span>
                  ))}
                </div>
              </label>
            ))}
          </div>
        </section>
        )}

        {activeTab === "ai-overview" && (
        <section id={`${lessonSlug}-ai-overview`} className="rounded-[22px] bg-white p-5">
          <AiPanel />
        </section>
        )}

        {activeTab === "pdf" && (
        <section id={`${lessonSlug}-pdf`} className="rounded-[22px] bg-white p-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-extrabold text-[#2B52D4]">PDF sách</p>
              <h4 className="mt-2 text-2xl font-extrabold">PDF chương và PDF cả quyển</h4>
              <p className="mt-3 leading-7 text-[#5F6872]">Học sinh có thể tải riêng chương đang học hoặc tải toàn bộ sách Toán 12 KTTT.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a className="rounded-[18px] border border-[#2B52D4] px-5 py-3 font-bold text-[#2B52D4]" href="/pdf/toan-12-kttt-chuong.pdf">
                Tải PDF chương
              </a>
              <a className="rounded-[18px] bg-[#D42525] px-5 py-3 font-bold text-white" href="/pdf/toan-12-kttt-full.pdf">
                Tải cả quyển
              </a>
            </div>
          </div>
        </section>
        )}

        {activeTab === "course" && (
        <section id={`${lessonSlug}-course`} className="rounded-[22px] bg-white p-5">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-[20px] border border-[#E3E7ED] p-5">
              <p className="text-sm font-extrabold text-[#2B52D4]">E-learning</p>
              <h4 className="mt-2 text-2xl font-extrabold">Tự học theo lộ trình</h4>
              <p className="mt-3 leading-7 text-[#5F6872]">Video, bài tập, dashboard và AI tutor hỗ trợ học sinh tự học.</p>
            </div>
            <div className="rounded-[20px] border border-[#E3E7ED] p-5">
              <p className="text-sm font-extrabold text-[#D42525]">Offline</p>
              <h4 className="mt-2 text-2xl font-extrabold">Học cùng giáo viên DOL</h4>
              <p className="mt-3 leading-7 text-[#5F6872]">Lớp nhỏ, chữa bài trực tiếp và bám sát mục tiêu kiểm tra/THPTQG.</p>
            </div>
          </div>
        </section>
        )}
      </div>
    </article>
  );
}

export default function Math12KtttChapterPage({ chapter, chapterIndex }: ChapterPageProps) {
  return (
    <>
      <Head>
        <title>{chapter.title} | Toán 12 KTTT | DOL THPT</title>
        <meta name="description" content={`${chapter.title} gồm Giải SGK, bài giảng, practice, AI overview, PDF và course DOL.`} />
        <link rel="canonical" href={`https://thpt.dolenglish.us/lop-12/toan/kttt/${chapter.slug}/`} />
      </Head>

      <div id="top" className="min-h-screen bg-[#F7F8FA] text-[#313A44]">
        <header className="sticky top-0 z-30 border-b border-[#E3E7ED] bg-white/95 backdrop-blur-xl">
          <nav className={`${container} flex h-16 items-center justify-between gap-4`}>
            <a href="/lop-12/toan/kttt/" className="flex items-center gap-3 font-extrabold">
              <span className="grid h-10 w-10 place-items-center rounded-[16px] bg-[#D42525] text-white">D</span>
              <span>Toán 12 KTTT</span>
            </a>
            <a className="rounded-[20px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white" href="/diagnostic/">
              Làm diagnostic
            </a>
          </nav>
        </header>

        <main className="grid w-full gap-0 py-0 lg:grid-cols-[240px_minmax(0,1fr)_280px] xl:grid-cols-[260px_minmax(0,1fr)_300px]">
          <KtttToc activeChapterSlug={chapter.slug} />

          <div className="grid gap-5 px-5 py-5">
            <section className={`${card} p-7`}>
              <nav className="mb-5 flex flex-wrap gap-2 text-sm font-semibold text-[#5F6872]">
                <a href="/">DOL THPT</a>
                <span>/</span>
                <a href="/lop-12/toan/kttt/">Toán 12 KTTT</a>
                <span>/</span>
                <span>{chapter.shortTitle}</span>
              </nav>
              <p className="mb-4 inline-flex rounded-full bg-[#E3E7ED] px-4 py-2 text-sm font-extrabold text-[#2B52D4]">
                Trang chương riêng
              </p>
              <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.04] tracking-[0]">{chapter.title}</h1>
              <p className="mt-5 max-w-3xl text-xl leading-9 text-[#5F6872]">{chapter.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a className="rounded-[20px] bg-[#D42525] px-6 py-4 font-bold text-white" href="#lesson-list">
                  Xem bài học
                </a>
                <a className="rounded-[20px] border border-[#2B52D4] bg-white px-6 py-4 font-bold text-[#2B52D4]" href="/pdf/toan-12-kttt-full.pdf">
                  Download PDF cả quyển
                </a>
              </div>
            </section>

            <ChapterStats chapter={chapter} chapterIndex={chapterIndex} />

            <section id="lesson-list" className="grid gap-6">
              {chapter.lessons.map((lesson) => (
                <div key={lesson.title} id={slugify(lesson.title)}>
                  <LessonDetail lessonTitle={lesson.title} topic={lesson.topic} />
                </div>
              ))}
            </section>
          </div>

          <div className="border-l border-[#E3E7ED] bg-white p-3">
            <ConsultationForm chapterTitle={chapter.title} />
          </div>
        </main>
        <DolFooter />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: chapters.map((chapter) => ({
    params: { chapter: chapter.slug },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ChapterPageProps> = async ({ params }) => {
  const chapterSlug = String(params?.chapter || "");
  const chapterIndex = chapters.findIndex((chapter) => chapter.slug === chapterSlug);
  const chapter = chapters[chapterIndex];

  if (!chapter) {
    return { notFound: true };
  }

  return {
    props: {
      chapter,
      chapterIndex,
    },
  };
};
