const footerColumns = [
  {
    title: "KHO ĐỀ THI",
    links: ["Luyện thi THPT", "Luyện thi ĐGNL"],
  },
  {
    title: "VỀ DOL THPT",
    links: ["Giới thiệu", "Chính sách bảo mật", "Điều khoản sử dụng", "Liên hệ"],
  },
  {
    title: "DOL ECOSYSTEM",
    links: ["DOL English", "DOL Tự Học", "DOL Dictionary", "DOL Grammar", "Codex"],
  },
];

export default function DolFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#202638] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 text-[18rem] font-black leading-none tracking-[-0.08em] text-white/[0.025]">
        DOL
      </div>

      <div className="relative grid gap-10 lg:grid-cols-[1.15fr_2.1fr]">
        <div>
          <div className="mb-8 grid h-14 w-14 place-items-center rounded-[18px] bg-white/10 text-3xl font-black">
            D
          </div>
          <p className="max-w-sm text-xl font-extrabold leading-8">
            Luyện thi tốt nghiệp THPT và ĐGNL miễn phí được phát triển bởi DOL ENGLISH dành tặng cho học sinh toàn quốc.
          </p>
          <div className="mt-10 flex gap-5 text-2xl font-black">
            <a href="#" aria-label="Facebook">
              f
            </a>
            <a href="#" aria-label="TikTok">
              ♪
            </a>
            <a href="#" aria-label="YouTube">
              ▶
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-7 text-lg font-extrabold text-slate-400">{column.title}</h3>
              <div className="grid gap-6">
                {column.links.map((link) => (
                  <a key={link} href="#" className="flex items-center justify-between gap-4 text-lg font-bold">
                    <span>{link}</span>
                    <span className="text-slate-500">›</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm font-semibold text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span className="rounded border border-yellow-500/80 px-3 py-1 text-yellow-300">DMCA PROTECTED</span>
        <span>© 2026 DOL THPT</span>
      </div>

      <a
        className="fixed bottom-28 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-white text-3xl font-black text-[#202638] shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
        href="#top"
        aria-label="Back to top"
      >
        ↑
      </a>
      <a
        className="fixed bottom-8 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#2B52D4] text-2xl font-black text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
        href="#"
        aria-label="Messenger"
      >
        ~
      </a>
    </footer>
  );
}
