import Head from "next/head";
import { useMemo, useState } from "react";

type Locale = "vi" | "en";
type AuthState = "guest" | "member";

const copy = {
  vi: {
    metaTitle: "DOL THPT | Giải SGK, đề thi và practice",
    metaDescription:
      "DOL THPT là nền tảng học tập THPT với giải SGK, đề thi, practice cá nhân hóa và dashboard song ngữ VI/EN.",
    nav: ["Lớp 10", "Lớp 11", "Lớp 12"],
    auth: {
      signIn: "Đăng nhập",
      signedIn: "Đã đăng nhập",
      viewGuest: "Xem before login",
      viewMember: "Xem after login",
    },
    hero: {
      eyebrow: "Nền tảng học tập THPT cho lớp 10-12",
      title: "Học chắc kiến thức. Luyện đúng điểm yếu. Theo dõi tiến bộ mỗi ngày.",
      body:
        "DOL THPT gom giải SGK, ngân hàng đề thi và practice cá nhân hóa vào một dashboard sạch, dễ dùng cho học sinh THPT.",
      primary: "Bắt đầu luyện tập",
      secondary: "Xem SGK mẫu",
    },
    metrics: [
      ["78%", "Tiến độ ôn tập"],
      ["8.2", "Điểm thực tế"],
      ["9.0", "Điểm mục tiêu"],
      ["12", "Ngày streak"],
    ],
    pillarsTitle: "Một hệ sinh thái học tập rõ ràng, không thừa bước.",
    pillarsSubtitle:
      "Thiết kế theo hướng product-first: mọi block đều giúp học sinh hiểu mình đang yếu ở đâu và cần làm gì tiếp theo.",
    pillars: [
      ["Giải SGK", "Lời giải theo lớp, môn, chương, có gợi ý tư duy và kiểm tra hiểu bài sau mỗi phần."],
      ["Kho đề thi", "Đề 15 phút, 1 tiết, giữa kỳ, cuối kỳ và ôn tốt nghiệp được phân loại theo ma trận kiến thức."],
      ["Practice AI", "Bài luyện thích ứng theo điểm yếu, kèm giải thích lỗi sai và đề xuất bài tiếp theo."],
    ],
    guestTitle: "Before login",
    guestSubtitle: "Trải nghiệm mở để user hiểu giá trị trước khi đăng ký.",
    guestItems: ["Tra cứu giải SGK", "Xem đề mẫu", "Làm thử 5 câu/ngày", "Đọc roadmap ôn thi"],
    memberTitle: "After login",
    memberSubtitle: "Dashboard cá nhân để tăng retention và tương tác hằng ngày.",
    memberItems: ["Lưu tiến độ", "Phân tích điểm yếu", "Gợi ý bài tiếp theo", "Theo dõi streak"],
    subjectsTitle: "Nội dung theo môn học và mục tiêu thi.",
    subjects: ["Toán", "Ngữ văn", "Tiếng Anh", "Vật lý", "Hóa học", "Sinh học", "Lịch sử", "Địa lý"],
    flowTitle: "Luồng học cá nhân hóa cho học sinh.",
    flow: [
      ["01", "Chọn mục tiêu", "Đặt môn, điểm mục tiêu và deadline ôn thi."],
      ["02", "Làm diagnostic", "Hệ thống xác định lỗ hổng kiến thức và dạng bài yếu."],
      ["03", "Practice theo điểm yếu", "Nhận bài luyện, lời giải và feedback ngắn gọn."],
      ["04", "Theo dõi dashboard", "Cập nhật tiến độ, streak, điểm thực tế và bài học kế tiếp."],
    ],
    ctaTitle: "Sẵn sàng biến DOL THPT thành nền tảng học tập thật?",
    ctaBody:
      "Bản giao diện này đã áp dụng design system: light mode, primary đỏ, accent xanh, radius 24px, card mềm và dashboard product-first.",
    ctaButton: "Đăng ký nhận tư vấn",
  },
  en: {
    metaTitle: "DOL THPT | Textbook solutions, exams and practice",
    metaDescription:
      "DOL THPT is a high-school learning platform with textbook solutions, exam banks, personalized practice, and a bilingual VI/EN dashboard.",
    nav: ["Grade 10", "Grade 11", "Grade 12"],
    auth: {
      signIn: "Sign in",
      signedIn: "Signed in",
      viewGuest: "View before login",
      viewMember: "View after login",
    },
    hero: {
      eyebrow: "High-school learning for grades 10-12",
      title: "Master concepts. Practice weak spots. Track progress every day.",
      body:
        "DOL THPT brings textbook solutions, exam banks, and personalized practice into one clean dashboard for high-school students.",
      primary: "Start practice",
      secondary: "View sample textbook",
    },
    metrics: [
      ["78%", "Study progress"],
      ["8.2", "Current score"],
      ["9.0", "Target score"],
      ["12", "Day streak"],
    ],
    pillarsTitle: "A focused learning system with no extra steps.",
    pillarsSubtitle:
      "Product-first design: every block helps students understand weak spots and the next action to take.",
    pillars: [
      ["Solutions", "Chapter-based textbook solutions with reasoning hints and quick comprehension checks."],
      ["Exam bank", "Quizzes, unit tests, midterms, finals, and graduation prep mapped to knowledge areas."],
      ["AI practice", "Adaptive drills based on weak spots with mistake explanations and next-step practice."],
    ],
    guestTitle: "Before login",
    guestSubtitle: "Open experience that helps users understand value before signing up.",
    guestItems: ["Search solutions", "Preview exams", "Try 5 questions/day", "Read prep roadmaps"],
    memberTitle: "After login",
    memberSubtitle: "A personal dashboard designed for retention and daily engagement.",
    memberItems: ["Save progress", "Analyze weak spots", "Get next lessons", "Track streaks"],
    subjectsTitle: "Content by subject and exam goal.",
    subjects: ["Math", "Literature", "English", "Physics", "Chemistry", "Biology", "History", "Geography"],
    flowTitle: "Personalized learning flow for students.",
    flow: [
      ["01", "Choose a target", "Set subject, target score, and exam deadline."],
      ["02", "Take diagnostic", "The system identifies knowledge gaps and weak question types."],
      ["03", "Practice weak spots", "Get drills, explanations, and concise feedback."],
      ["04", "Track dashboard", "Monitor progress, streak, current score, and next lessons."],
    ],
    ctaTitle: "Ready to turn DOL THPT into a real learning platform?",
    ctaBody:
      "This UI now follows the design system: light mode, red primary, blue accent, 24px radius, soft cards, and a product-first dashboard.",
    ctaButton: "Request a consultation",
  },
};

const container = "mx-auto w-[min(1200px,calc(100%-32px))]";
const card =
  "rounded-[24px] border border-[#E3E7ED] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition duration-[250ms] ease-out hover:-translate-y-1 hover:border-[#2B52D4]/35 hover:shadow-[0_16px_32px_rgba(0,0,0,0.1)]";
const primaryButton =
  "inline-flex min-h-14 items-center justify-center rounded-[24px] bg-[#D42525] px-6 py-4 font-bold text-white transition duration-200 ease-in-out hover:scale-[1.02]";
const secondaryButton =
  "inline-flex min-h-14 items-center justify-center rounded-[24px] border border-[#2B52D4] bg-white px-6 py-4 font-bold text-[#2B52D4] transition duration-200 ease-in-out hover:scale-[1.02]";

function DashboardMockup({ locale, authState }: { locale: Locale; authState: AuthState }) {
  const isMember = authState === "member";
  const target = locale === "vi" ? "Mục tiêu Toán 9.0" : "Math target 9.0";
  const nextLesson = locale === "vi" ? "Bất phương trình bậc hai" : "Quadratic inequalities";

  return (
    <div className="rounded-[24px] border border-[#E3E7ED] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <div className="rounded-[20px] bg-[#F7F8FA] p-4">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#2B52D4]">{isMember ? "After login" : "Before login"}</p>
            <h3 className="mt-1 text-2xl font-extrabold text-[#313A44]">{target}</h3>
          </div>
          <span className="rounded-full bg-[#D42525] px-4 py-2 text-sm font-bold text-white">
            {isMember ? "Live" : "Preview"}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["78%", locale === "vi" ? "Tiến độ" : "Progress"],
            ["12", "Streak"],
            ["8.2", locale === "vi" ? "Điểm hiện tại" : "Current"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-[20px] bg-white p-4">
              <strong className="block text-2xl font-extrabold text-[#313A44]">{value}</strong>
              <span className="text-sm font-semibold text-[#6B7280]">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.82fr]">
          <div className="rounded-[20px] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="font-bold text-[#313A44]">{locale === "vi" ? "Tiến độ ôn luyện" : "Study progress"}</p>
              <p className="font-bold text-[#2B52D4]">78%</p>
            </div>
            <div className="mt-4 h-3 rounded-full bg-[#E3E7ED]">
              <div className="h-3 w-[78%] rounded-full bg-[#D42525]" />
            </div>
            <div className="mt-5 space-y-3">
              {[
                [locale === "vi" ? "Hàm số" : "Functions", "92%"],
                [locale === "vi" ? "Xác suất" : "Probability", "64%"],
                [locale === "vi" ? "Hình không gian" : "3D geometry", "51%"],
              ].map(([name, value]) => (
                <div key={name} className="flex items-center justify-between rounded-[20px] bg-[#F7F8FA] px-4 py-3">
                  <span className="font-semibold text-[#313A44]">{name}</span>
                  <span className="font-bold text-[#2B52D4]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] bg-white p-5">
            <p className="font-bold text-[#313A44]">{locale === "vi" ? "Gợi ý tiếp theo" : "Next recommendation"}</p>
            <div className="mt-4 rounded-[20px] border border-[#E3E7ED] p-4">
              <p className="text-sm font-bold text-[#2B52D4]">AI highlight</p>
              <h4 className="mt-2 text-xl font-extrabold text-[#313A44]">{nextLesson}</h4>
              <p className="mt-2 text-sm leading-6 text-[#5F6872]">
                {locale === "vi"
                  ? "Ưu tiên vì bạn sai 4/6 câu ở dạng biến đổi điều kiện."
                  : "Prioritized because 4/6 mistakes came from condition transforms."}
              </p>
            </div>
            <button className="mt-4 w-full rounded-[24px] bg-[#D42525] px-5 py-4 font-bold text-white" type="button">
              {locale === "vi" ? "Luyện ngay" : "Practice now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DolThptHome() {
  const [locale, setLocale] = useState<Locale>("vi");
  const [authState, setAuthState] = useState<AuthState>("guest");
  const t = copy[locale];

  const experience = useMemo(
    () =>
      authState === "member"
        ? { title: t.memberTitle, subtitle: t.memberSubtitle, items: t.memberItems }
        : { title: t.guestTitle, subtitle: t.guestSubtitle, items: t.guestItems },
    [authState, t]
  );

  return (
    <>
      <Head>
        <title>{t.metaTitle}</title>
        <meta name="description" content={t.metaDescription} />
        <meta property="og:title" content={t.metaTitle} />
        <meta property="og:description" content={t.metaDescription} />
      </Head>

      <div className="min-h-screen bg-white text-[#313A44]">
        <header className="sticky top-0 z-30 border-b border-[#E3E7ED] bg-white/90 backdrop-blur-xl">
          <nav className={`${container} flex h-20 items-center justify-between gap-4`}>
            <a href="#" className="flex items-center gap-3 font-extrabold">
              <span className="grid h-11 w-11 place-items-center rounded-[20px] bg-[#D42525] text-white">D</span>
              <span>DOL THPT</span>
            </a>

            <div className="hidden items-center gap-7 text-sm font-bold text-[#5F6872] lg:flex">
              {t.nav.map((label, index) => (
                <a key={label} href={["/lop-10/", "/lop-11/", "/lop-12/"][index]}>
                  {label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="grid grid-cols-2 rounded-[24px] border border-[#E3E7ED] bg-[#F7F8FA] p-1 text-xs font-extrabold">
                {(["vi", "en"] as Locale[]).map((item) => (
                  <button
                    key={item}
                    className={`rounded-[20px] px-3 py-2 transition ${
                      locale === item ? "bg-white text-[#D42525] shadow-sm" : "text-[#5F6872]"
                    }`}
                    onClick={() => setLocale(item)}
                    type="button"
                  >
                    {item.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                className="hidden rounded-[24px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white transition duration-200 hover:scale-[1.02] sm:inline-flex"
                onClick={() => setAuthState(authState === "guest" ? "member" : "guest")}
                type="button"
              >
                {authState === "guest" ? t.auth.signIn : t.auth.signedIn}
              </button>
            </div>
          </nav>
        </header>

        <main>
          <section className={`${container} grid min-h-[720px] items-center gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr]`}>
            <div className="animate-[fadeUp_0.4s_ease-out]">
              <p className="mb-5 inline-flex rounded-full bg-[#E3E7ED] px-4 py-2 text-sm font-bold text-[#2B52D4]">
                {t.hero.eyebrow}
              </p>
              <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[0] text-[#313A44] sm:text-6xl">
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5F6872]">{t.hero.body}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a className={primaryButton} href="/lop-12/toan/sgk-kntt-tap-1/chuong-1/bai-1/trang-1/">
                  {t.hero.primary}
                </a>
                <a className={secondaryButton} href="/lop-12/toan/sgk-kntt-tap-1/">
                  {t.hero.secondary}
                </a>
              </div>
            </div>
            <DashboardMockup locale={locale} authState={authState} />
          </section>

          <section className={`${container} grid grid-cols-2 gap-4 pb-24 lg:grid-cols-4`}>
            {t.metrics.map(([value, label]) => (
              <div key={label} className={card}>
                <strong className="block text-4xl font-extrabold text-[#D42525]">{value}</strong>
                <span className="mt-2 block font-semibold text-[#5F6872]">{label}</span>
              </div>
            ))}
          </section>

          <section id="solutions" className={`${container} py-24`}>
            <div className="mb-10 grid gap-4 lg:grid-cols-[1fr_0.55fr] lg:items-end">
              <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[0] sm:text-5xl">
                {t.pillarsTitle}
              </h2>
              <p className="text-base font-medium leading-7 text-[#5F6872]">{t.pillarsSubtitle}</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {t.pillars.map(([title, body], index) => (
                <a
                  key={title}
                  className={card}
                  href={["/lop-11/toan/sgk-cd-tap-1/", "/lop-12/toan/sgk-kntt-tap-1/chuong-1/", "/lop-12/toan/sgk-kntt-tap-1/chuong-1/bai-1/trang-1/"][index]}
                >
                  <div className="grid h-12 w-12 place-items-center rounded-[20px] bg-[#E3E7ED] font-extrabold text-[#2B52D4]">
                    {index + 1}
                  </div>
                  <h3 className="mt-8 text-2xl font-extrabold text-[#313A44]">{title}</h3>
                  <p className="mt-3 leading-7 text-[#5F6872]">{body}</p>
                </a>
              ))}
            </div>
          </section>

          <section id="exams" className="bg-[#F7F8FA] py-24">
            <div className={`${container} grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start`}>
              <div>
                <h2 className="text-4xl font-extrabold leading-[1.08] tracking-[0] sm:text-5xl">{t.subjectsTitle}</h2>
                <div className="mt-8 flex flex-wrap gap-3">
                  {t.subjects.map((subject) => (
                    <span key={subject} className="rounded-[24px] border border-[#E3E7ED] bg-white px-4 py-3 text-sm font-bold text-[#313A44]">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {t.flow.map(([step, title, body]) => (
                  <article key={step} className={card}>
                    <span className="text-sm font-extrabold text-[#D42525]">{step}</span>
                    <h3 className="mt-5 text-xl font-extrabold text-[#313A44]">{title}</h3>
                    <p className="mt-2 leading-7 text-[#5F6872]">{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="practice" className={`${container} grid gap-6 py-24 lg:grid-cols-[0.95fr_1.05fr]`}>
            <div className="rounded-[24px] border border-[#E3E7ED] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
              <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Practice engine</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[0]">{t.flowTitle}</h2>
              <div className="mt-8 grid gap-4">
                {t.flow.map(([step, title]) => (
                  <div key={step} className="flex items-center justify-between rounded-[24px] border border-[#E3E7ED] bg-[#F7F8FA] p-4">
                    <span className="font-extrabold text-[#D42525]">{step}</span>
                    <span className="text-right font-bold text-[#313A44]">{title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="dashboard" className={card}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Dashboard</p>
                  <h2 className="mt-3 text-3xl font-extrabold">{experience.title}</h2>
                  <p className="mt-2 max-w-xl leading-7 text-[#5F6872]">{experience.subtitle}</p>
                </div>
                <button
                  className={secondaryButton}
                  onClick={() => setAuthState(authState === "guest" ? "member" : "guest")}
                  type="button"
                >
                  {authState === "guest" ? t.auth.viewMember : t.auth.viewGuest}
                </button>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {experience.items.map((item, index) => (
                  <div key={item} className="rounded-[24px] bg-[#F7F8FA] p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-[20px] bg-white font-extrabold text-[#D42525]">
                      {index + 1}
                    </span>
                    <p className="mt-5 font-bold text-[#313A44]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className={`${container} pb-24`}>
            <div className="grid gap-6 rounded-[24px] bg-[#313A44] p-8 text-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="text-4xl font-extrabold leading-[1.08] tracking-[0]">{t.ctaTitle}</h2>
                <p className="mt-4 max-w-3xl leading-7 text-white/76">{t.ctaBody}</p>
              </div>
              <a className={primaryButton} href="mailto:hello@dolthpt.vn">
                {t.ctaButton}
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
