import Head from "next/head";
import type { GetStaticPaths, GetStaticProps } from "next";

import DolFooter from "@/components/DolFooter";
import KtttToc from "@/components/KtttToc";
import { chapters, questions, resourceTabs, slugify, type Chapter, type Lesson } from "@/lib/math12-kttt";

type LessonPageProps = {
  chapter: Chapter;
  lesson: Lesson;
  lessonSlug: string;
};

const card = "rounded-[24px] border border-[#E3E7ED] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]";

export default function KtttLessonPage({ chapter, lesson, lessonSlug }: LessonPageProps) {
  return (
    <>
      <Head>
        <title>{lesson.title} | {chapter.shortTitle} | DOL THPT</title>
        <meta name="description" content={`${lesson.title}: Giải SGK, bài giảng, practice và AI overview.`} />
      </Head>

      <div id="top" className="min-h-screen bg-[#F7F8FA] text-[#313A44]">
        <header className="sticky top-0 z-30 border-b border-[#E3E7ED] bg-white/95 backdrop-blur-xl">
          <nav className="flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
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
          <KtttToc activeChapterSlug={chapter.slug} activeLessonSlug={lessonSlug} />

          <div className="grid gap-5 px-5 py-5">
            <section className={`${card} p-7`}>
              <nav className="mb-5 flex flex-wrap gap-2 text-sm font-semibold text-[#5F6872]">
                <a href="/">DOL THPT</a>
                <span>/</span>
                <a href="/lop-12/toan/kttt/">Toán 12 KTTT</a>
                <span>/</span>
                <a href={`/lop-12/toan/kttt/${chapter.slug}/`}>{chapter.shortTitle}</a>
                <span>/</span>
                <span>{lesson.title}</span>
              </nav>
              <p className="mb-4 inline-flex rounded-full bg-[#E3E7ED] px-4 py-2 text-sm font-extrabold text-[#2B52D4]">
                Trang bài học
              </p>
              <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.04] tracking-[0]">{lesson.title}</h1>
              <p className="mt-5 max-w-3xl text-xl leading-9 text-[#5F6872]">{lesson.topic}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {resourceTabs.slice(0, 4).map(([id, label]) => (
                  <a key={id} href={`#${id}`} className="rounded-full border border-[#E3E7ED] bg-[#F7F8FA] px-4 py-2 text-sm font-bold">
                    {label}
                  </a>
                ))}
              </div>
            </section>

            <section id="giai-sgk" className={`${card} p-6`}>
              <h2 className="text-3xl font-extrabold">Giải SGK từng câu hỏi của trang tương ứng</h2>
              <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                {questions(60).map((question) => (
                  <a key={question} href="#" className="rounded-[14px] bg-[#F7F8FA] px-3 py-2 text-sm font-semibold">
                    {question}
                  </a>
                ))}
              </div>
            </section>

            <section id="bai-giang" className={`${card} p-6`}>
              <h2 className="text-3xl font-extrabold">Bài giảng</h2>
              <div className="mt-5 aspect-video overflow-hidden rounded-[20px] bg-[#313A44]">
                <iframe className="h-full w-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title={lesson.title} allowFullScreen />
              </div>
            </section>

            <section id="practice" className={`${card} p-6`}>
              <h2 className="text-3xl font-extrabold">Practice</h2>
              <p className="mt-3 leading-7 text-[#5F6872]">Demo 20 câu luyện tập trực tuyến cho bài này.</p>
            </section>

            <section id="ai-overview" className={`${card} p-6`}>
              <h2 className="text-3xl font-extrabold">AI overview</h2>
              <p className="mt-3 leading-7 text-[#5F6872]">AI đã được train theo bài này để tóm tắt điểm cần học và trả lời câu hỏi.</p>
            </section>
          </div>

          <div className="border-l border-[#E3E7ED] bg-white p-3">
            <div className={`${card} sticky top-20 p-4`}>
              <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Tư vấn bài này</p>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight">Cần học lại phần nào?</h2>
              <form className="mt-5 grid gap-3">
                <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Họ và tên" />
                <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Số điện thoại" />
                <button className="min-h-12 rounded-[18px] bg-[#D42525] px-5 font-bold text-white" type="button">
                  Nhận tư vấn miễn phí
                </button>
              </form>
            </div>
          </div>
        </main>
        <DolFooter />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: chapters.flatMap((chapter) =>
    chapter.lessons.map((lesson) => ({
      params: {
        chapter: chapter.slug,
        lesson: slugify(lesson.title),
      },
    }))
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps<LessonPageProps> = async ({ params }) => {
  const chapterSlug = String(params?.chapter || "");
  const lessonSlug = String(params?.lesson || "");
  const chapter = chapters.find((item) => item.slug === chapterSlug);
  const lesson = chapter?.lessons.find((item) => slugify(item.title) === lessonSlug);

  if (!chapter || !lesson) {
    return { notFound: true };
  }

  return {
    props: {
      chapter,
      lesson,
      lessonSlug,
    },
  };
};
