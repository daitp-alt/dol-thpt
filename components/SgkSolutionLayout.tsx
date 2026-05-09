import { useState, type ReactNode } from "react";

import DolFooter from "@/components/DolFooter";
import KtttToc from "@/components/KtttToc";

type SgkSolutionLayoutProps = {
  title: string;
  eyebrow: string;
  children: ReactNode;
  activeLessonSlug?: string;
};

const card = "rounded-[24px] border border-[#E3E7ED] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]";

export function LockedAnswer({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="rounded-[20px] border border-[#E3E7ED] bg-[#F7F8FA] p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-extrabold text-[#2B52D4]">Đáp án</p>
          <p className="mt-1 text-sm text-[#5F6872]">{isLoggedIn ? "Bạn đang xem đáp án đầy đủ." : "Đăng nhập để xem đáp án rõ ràng."}</p>
        </div>
        <button
          className="rounded-[18px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white"
          onClick={() => setIsLoggedIn(true)}
          type="button"
        >
          {isLoggedIn ? "Đã đăng nhập" : "Mô phỏng login"}
        </button>
      </div>
      <div className={`mt-5 rounded-[18px] bg-white p-5 transition ${isLoggedIn ? "" : "select-none blur-sm"}`}>{children}</div>
    </div>
  );
}

export default function SgkSolutionLayout({ title, eyebrow, children, activeLessonSlug }: SgkSolutionLayoutProps) {
  return (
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
        <KtttToc activeChapterSlug="chuong-1" activeLessonSlug={activeLessonSlug} />

        <div className="grid gap-5 px-5 py-5">
          <section className={`${card} p-7`}>
            <nav className="mb-5 flex flex-wrap gap-2 text-sm font-semibold text-[#5F6872]">
              <a href="/">DOL THPT</a>
              <span>/</span>
              <a href="/lop-12/toan/kttt/">Toán 12 KTTT</a>
              <span>/</span>
              <a href="/lop-12/toan/kttt/chuong-1/">Chương 1</a>
              <span>/</span>
              <span>{title}</span>
            </nav>
            <p className="mb-4 inline-flex rounded-full bg-[#E3E7ED] px-4 py-2 text-sm font-extrabold text-[#2B52D4]">
              {eyebrow}
            </p>
            <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.04] tracking-[0]">{title}</h1>
          </section>

          {children}
        </div>

        <div className="border-l border-[#E3E7ED] bg-white p-3">
          <div className={`${card} sticky top-20 p-4`}>
            <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Cần hỗ trợ câu này?</p>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight">Hỏi giáo viên DOL</h2>
            <form className="mt-5 grid gap-3">
              <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Họ và tên" />
              <input className="min-h-12 rounded-[16px] border border-[#E3E7ED] px-4" placeholder="Số điện thoại" />
              <button className="min-h-12 rounded-[18px] bg-[#D42525] px-5 font-bold text-white" type="button">
                Nhận tư vấn
              </button>
            </form>
          </div>
        </div>
      </main>
      <DolFooter />
    </div>
  );
}
