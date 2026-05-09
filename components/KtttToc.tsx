import { chapters, slugify } from "@/lib/math12-kttt";

type KtttTocProps = {
  activeChapterSlug?: string;
  activeLessonSlug?: string;
};

export default function KtttToc({ activeChapterSlug = "chuong-1", activeLessonSlug }: KtttTocProps) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-16 h-[calc(100vh-64px)] border-r border-[#D7DAE0] bg-[#EEF0F4] p-3">
        <div className="h-full overflow-y-auto pr-2 [scrollbar-color:#9B9DA3_#E1E4EA] [scrollbar-width:thin]">
          <div className="grid gap-2">
            {chapters.map((chapter, chapterIndex) => {
              const isActiveChapter = activeChapterSlug === chapter.slug;

              return (
                <div key={chapter.slug}>
                  <a
                    className={`flex items-start gap-2 p-2.5 text-sm font-extrabold transition ${
                      isActiveChapter ? "bg-[#DDE6F8] text-[#2B52D4]" : "text-[#313A44] hover:bg-white"
                    }`}
                    href={`/lop-12/toan/kttt/${chapter.slug}/`}
                  >
                      <span className="mt-0.5 text-base">▣</span>
                    <span className="min-w-0 flex-1">
                      <span className="block">Chương {chapterIndex + 1}</span>
                      <span className="mt-1 block leading-5">{chapter.shortTitle}</span>
                    </span>
                  </a>

                  {isActiveChapter && (
                    <div className="mt-1.5 grid gap-1.5 pl-5">
                      {chapter.lessons.map((lesson, lessonIndex) => {
                        const lessonSlug = slugify(lesson.title);
                        const isActiveLesson = activeLessonSlug === lessonSlug;

                        return (
                          <a
                            key={lesson.title}
                            href={`/lop-12/toan/kttt/${chapter.slug}/${lessonSlug}/`}
                            className={`flex gap-2 px-2.5 py-1.5 text-xs font-semibold leading-5 ${
                              isActiveLesson ? "bg-white text-[#2B52D4]" : "text-[#4F5D73] hover:bg-white hover:text-[#2B52D4]"
                            }`}
                          >
                            <span>□</span>
                            <span>
                              <span className="font-extrabold">Bài {lessonIndex + 1}</span>
                              <span className="block">{lesson.title.replace(/^Bài \d+: /, "")}</span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
