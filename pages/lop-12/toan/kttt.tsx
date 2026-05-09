import Head from "next/head";
import { useState } from "react";

import DolFooter from "@/components/DolFooter";
import KtttToc from "@/components/KtttToc";
import { chapters, countLessons, questions, resourceTabs, slugify } from "@/lib/math12-kttt";

const container = "w-full px-4 sm:px-6 lg:px-8";
const card = "rounded-[20px] border border-[#E3E7ED] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]";

function ConsultationForm() {
  return (
    <aside className="lg:block">
      <div className="sticky top-20 p-1">
        <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Tư vấn học Toán 12</p>
        <h2 className="mt-3 text-2xl font-extrabold leading-tight">Nhận lộ trình KTTT Kỳ 1 cá nhân</h2>
        <p className="mt-3 text-sm leading-6 text-[#5F6872]">
          DOL sẽ gọi lại để tư vấn chương nên học trước, hình thức e-learning/offline và lịch test đầu vào.
        </p>
        <form className="mt-5 grid gap-3">
          <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Họ và tên" />
          <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Số điện thoại" />
          <select className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4">
            <option>Mục tiêu điểm</option>
            <option>5 - 6.5</option>
            <option>7 - 8</option>
            <option>8.5 - 9+</option>
          </select>
          <select className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4">
            <option>Hình thức học</option>
            <option>E-learning</option>
            <option>Offline</option>
            <option>Chưa rõ, cần tư vấn</option>
          </select>
          <button className="min-h-12 rounded-[18px] bg-[#D42525] px-5 font-bold text-white" type="button">
            Nhận tư vấn miễn phí
          </button>
        </form>
        <div className="mt-5 rounded-[16px] bg-[#F7F8FA] p-4 text-sm leading-6 text-[#5F6872]">
          Gợi ý: nếu đang yếu Chương 1, hãy làm diagnostic trước khi chọn khóa.
        </div>
      </div>
    </aside>
  );
}

function LessonOverview({ chapterSlug, title, topic }: { chapterSlug: string; title: string; topic: string }) {
  const [activeTab, setActiveTab] = useState<(typeof resourceTabs)[number][0]>("giai-sgk");
  const lessonSlug = slugify(title);
  const tabContent = {
    "giai-sgk": ["Giải SGK", "60 câu hỏi có lời giải chi tiết, đáp án nhanh và liên kết sang bài tương tự."],
    "bai-giang": ["Bài giảng", "Một video YouTube, nội dung tóm tắt ngắn và khu vực bình luận cho học sinh."],
    practice: ["Practice", "20 câu luyện tập trực tuyến để hệ thống phát hiện dạng bài còn yếu."],
    "ai-overview": ["AI overview", "AI đã train tóm tắt điểm cần học, lỗi sai thường gặp và trả lời thắc mắc."],
    pdf: ["PDF sách", "PDF của chương, kèm nút tải PDF cả quyển ở đầu trang."],
    course: ["Course DOL", "Gợi ý e-learning và offline theo năng lực hiện tại của học sinh."],
  } satisfies Record<(typeof resourceTabs)[number][0], [string, string]>;
  const [tabTitle, tabBody] = tabContent[activeTab];

  return (
    <article className="rounded-[18px] border border-[#E3E7ED] bg-white p-4">
      <div className="grid gap-4 lg:grid-cols-[0.56fr_1fr]">
        <div>
          <p className="text-xs font-extrabold uppercase text-[#D42525]">Lesson</p>
          <h3 className="mt-2 text-lg font-extrabold leading-snug">{title}</h3>
          <div className="mt-3 rounded-[14px] bg-[#F7F8FA] p-3">
            <p className="text-xs font-extrabold text-[#2B52D4]">Topic</p>
            <p className="mt-1 text-sm leading-6 text-[#5F6872]">{topic}</p>
          </div>
        </div>

        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            {resourceTabs.map(([id, label]) => (
              <button
                key={id}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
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
          <div id={`${chapterSlug}-${lessonSlug}-${activeTab}`} className="rounded-[14px] bg-[#F7F8FA] p-4">
            <p className="font-extrabold">{tabTitle}</p>
            <p className="mt-1 text-sm leading-6 text-[#5F6872]">{tabBody}</p>
            {activeTab === "practice" && (
              <div className="mt-3 flex flex-wrap gap-2">
                {questions(5).map((question) => (
                  <span key={question} className="rounded-full bg-white px-3 py-1 text-xs font-bold">
                    {question}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Math12KtttLanding() {
  const lessonCount = countLessons();
  const totalPractice = lessonCount * 20;
  const totalSgkQuestions = lessonCount * 60;

  return (
    <>
      <Head>
        <title>Toán lớp 12 KTTT Kỳ 1 | DOL THPT</title>
        <meta
          name="description"
          content="Landing Toán lớp 12 Kết nối tri thức Kỳ 1 gồm overview chương, bài, topic, Giải SGK, bài giảng, practice, AI overview, PDF và course DOL."
        />
        <link rel="canonical" href="https://thpt.dolenglish.us/lop-12/toan/kttt/" />
      </Head>

      <div id="top" className="min-h-screen bg-[#F7F8FA] text-[#313A44]">
        <div className="border-b border-[#DCE3EE] bg-[#EAF1FF]">
          <div className={`${container} flex items-center justify-between gap-4 py-2 text-sm font-semibold text-[#2B52D4]`}>
            <span>Toán lớp 12 KTTT Kỳ 1 - học theo chương, bài, practice, AI và course DOL.</span>
            <a href="/diagnostic/" className="font-extrabold underline underline-offset-4">
              Làm test năng lực
            </a>
          </div>
        </div>

        <header className="sticky top-0 z-30 border-b border-[#E3E7ED] bg-white/95 backdrop-blur-xl">
          <nav className={`${container} flex h-16 items-center justify-between gap-4`}>
            <a href="/" className="flex items-center gap-3 font-extrabold">
              <span className="grid h-10 w-10 place-items-center rounded-[16px] bg-[#D42525] text-white">D</span>
              <span>DOL THPT</span>
            </a>
            <div className="hidden items-center gap-6 text-sm font-bold text-[#5F6872] lg:flex">
              <a href="/lop-12/">Lớp 12</a>
              <a href="/toan/">Toán</a>
              <a href="/thptqg/">THPTQG</a>
              <a href="/dashboard/">Dashboard</a>
            </div>
            <a className="rounded-[20px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white" href="/hoc-cung-dol/toan-12/">
              Học thử
            </a>
          </nav>
        </header>

        <main className="grid w-full gap-0 py-0 lg:grid-cols-[240px_minmax(0,1fr)_280px] xl:grid-cols-[260px_minmax(0,1fr)_300px]">
          <KtttToc activeChapterSlug="chuong-1" />

          <div className="grid gap-5 px-5 py-5">
            <section className={`${card} overflow-hidden`}>
              <div className="grid gap-6 p-6 lg:grid-cols-[1fr_340px]">
                <div>
                  <nav className="mb-5 flex flex-wrap gap-2 text-sm font-semibold text-[#5F6872]">
                    <a href="/">DOL THPT</a>
                    <span>/</span>
                    <a href="/lop-12/">Lớp 12</a>
                    <span>/</span>
                    <a href="/toan/">Toán</a>
                    <span>/</span>
                    <span>KTTT Kỳ 1</span>
                  </nav>
                  <p className="mb-4 inline-flex rounded-full bg-[#E3E7ED] px-4 py-2 text-sm font-extrabold text-[#2B52D4]">
                    Overview học kỳ 1
                  </p>
                  <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.04] tracking-[0]">
                    Toán lớp 12 KTTT Kỳ 1
                  </h1>
                  <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5F6872]">
                    Một landing tổng để học sinh scan toàn bộ chương, bài và tài nguyên học: Giải SGK, bài giảng, practice, AI overview, PDF và khóa học DOL.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a className="rounded-[20px] bg-[#D42525] px-6 py-4 font-bold text-white" href="#chuong-1">
                      Bắt đầu chương 1
                    </a>
                    <a className="rounded-[20px] border border-[#2B52D4] bg-white px-6 py-4 font-bold text-[#2B52D4]" href="/pdf/toan-12-kttt-full.pdf">
                      Download PDF cả quyển
                    </a>
                  </div>
                </div>

                <div className="rounded-[20px] border border-[#E3E7ED] bg-[#F7F8FA] p-5">
                  <p className="text-sm font-extrabold text-[#2B52D4]">Course map</p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      [chapters.length, "Chương"],
                      [lessonCount, "Bài"],
                      [totalSgkQuestions, "SGK questions"],
                      [totalPractice, "Practice"],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-[16px] bg-white p-4">
                        <strong className="block text-3xl font-extrabold text-[#D42525]">{value}</strong>
                        <span className="text-sm font-semibold text-[#5F6872]">{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-[16px] bg-white p-4">
                    <p className="font-extrabold">AI đã train theo học kỳ này</p>
                    <p className="mt-2 text-sm leading-6 text-[#5F6872]">
                      Chatbot ưu tiên giải thích theo chương, bài, topic và lỗi sai thường gặp của Toán 12 KTTT.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className={`${card} p-5`}>
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Map chương</p>
                  <h2 className="mt-3 text-3xl font-extrabold">Toàn bộ cấu trúc học kỳ 1</h2>
                </div>
                <a href="/learning-path/" className="rounded-[20px] border border-[#2B52D4] px-5 py-3 text-sm font-bold text-[#2B52D4]">
                  Tạo lộ trình học
                </a>
              </div>
              <div className="mt-6 grid gap-4 lg:grid-cols-4">
                {chapters.map((chapter, index) => (
                  <a
                    key={chapter.title}
                    href={`/lop-12/toan/kttt/${chapter.slug}/`}
                    className="rounded-[20px] border border-[#E3E7ED] bg-[#F7F8FA] p-5"
                  >
                    <span className="text-sm font-extrabold text-[#D42525]">Chương {index + 1}</span>
                    <h3 className="mt-3 font-extrabold">{chapter.shortTitle}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#5F6872]">{chapter.lessons.length} bài / {chapter.lessons.length * 60} SGK questions</p>
                  </a>
                ))}
              </div>
            </section>

            {chapters.map((chapter, chapterIndex) => (
              <section key={chapter.title} id={chapter.slug} className={`${card} scroll-mt-24 overflow-hidden`}>
                <div className="border-b border-[#E3E7ED] bg-white p-5">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div>
                      <p className="text-xs font-extrabold uppercase text-[#2B52D4]">Chapter {chapterIndex + 1}</p>
                      <h2 className="mt-2 text-2xl font-extrabold">{chapter.title}</h2>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5F6872]">{chapter.summary}</p>
                    </div>
                    <a className="rounded-[18px] bg-[#F7F8FA] px-5 py-3 text-sm font-bold text-[#2B52D4]" href={`/lop-12/toan/kttt/${chapter.slug}/`}>
                      Mở trang chương
                    </a>
                  </div>
                </div>

                <div className="grid gap-4 bg-[#F7F8FA] p-4">
                  {chapter.lessons.map((lesson) => (
                    <div key={lesson.title} id={`${chapter.slug}-bai-${chapter.lessons.indexOf(lesson) + 1}`} className="scroll-mt-24">
                      <LessonOverview chapterSlug={chapter.slug} title={lesson.title} topic={lesson.topic} />
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className={`${card} grid gap-5 p-6 lg:grid-cols-[1fr_auto] lg:items-center`}>
              <div>
                <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Next step</p>
                <h2 className="mt-3 text-3xl font-extrabold">Muốn biết đang yếu chương nào?</h2>
                <p className="mt-3 max-w-2xl leading-7 text-[#5F6872]">
                  Làm diagnostic Toán 12 để DOL tự gợi ý thứ tự học: đạo hàm, vectơ Oxyz hay thống kê.
                </p>
              </div>
              <a className="rounded-[20px] bg-[#D42525] px-6 py-4 font-bold text-white" href="/diagnostic/">
                Làm test năng lực
              </a>
            </section>
          </div>

          <div className="border-l border-[#E3E7ED] bg-white p-3">
            <ConsultationForm />
          </div>
        </main>
        <DolFooter />
      </div>
    </>
  );
}
