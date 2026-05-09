import Head from "next/head";

import SgkSolutionLayout, { LockedAnswer } from "@/components/SgkSolutionLayout";

const exercises = [
  {
    id: "bt1",
    title: "Bài tập 1",
    question: "Cho hàm số y = x^3 - 3x + 1. Xét tính đơn điệu của hàm số trên R.",
  },
  {
    id: "bt2",
    title: "Bài tập 2",
    question: "Tìm các điểm cực trị của hàm số y = x^4 - 2x^2 + 3.",
  },
  {
    id: "bt3",
    title: "Bài tập 3",
    question: "Cho bảng biến thiên của hàm số. Xác định khoảng đồng biến và nghịch biến.",
  },
  {
    id: "bt4",
    title: "Bài tập 4",
    question: "Tìm m để hàm số y = x^3 - 3mx + 2 có hai điểm cực trị phân biệt.",
  },
];

const card = "rounded-[24px] border border-[#E3E7ED] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)]";

export default function SgkPageOne() {
  return (
    <>
      <Head>
        <title>Giải Toán 12 KTTT Chương 1 Bài 1 Trang 1 | DOL THPT</title>
        <meta name="description" content="Danh sách câu hỏi SGK Toán 12 KTTT Chương 1 Bài 1 Trang 1 kèm đáp án giải thích chi tiết." />
      </Head>

      <SgkSolutionLayout
        title="Giải Toán 12 KTTT Chương 1 Bài 1 Trang 1"
        eyebrow="SGK page"
        activeLessonSlug="bai-1-tinh-don-dieu-va-cuc-tri-cua-ham-so"
      >
        <section className={card}>
          <h2 className="text-3xl font-extrabold">Các câu hỏi cần giải</h2>
          <p className="mt-3 leading-7 text-[#5F6872]">
            Trang này gom các bài tập trong SGK, mỗi câu có đáp án nhanh và lời giải từng bước.
          </p>
          <div className="mt-6 grid gap-4">
            {exercises.map((exercise) => (
              <article key={exercise.id} className="rounded-[20px] border border-[#E3E7ED] bg-[#F7F8FA] p-5">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div>
                    <p className="text-sm font-extrabold text-[#D42525]">{exercise.title}</p>
                    <h3 className="mt-2 text-xl font-extrabold">{exercise.question}</h3>
                  </div>
                  <a className="rounded-[18px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white" href={`/lop-12/toan/kttt/chuong-1/bai-1/trang-1/${exercise.id}/`}>
                    Xem lời giải
                  </a>
                </div>

                <div className="mt-5">
                  <LockedAnswer>
                    <p className="font-extrabold">Đáp án nhanh</p>
                    <p className="mt-2 text-[#5F6872]">Xét đạo hàm, lập bảng xét dấu và kết luận khoảng đơn điệu/cực trị tương ứng.</p>
                  </LockedAnswer>
                </div>
              </article>
            ))}
          </div>
        </section>
      </SgkSolutionLayout>
    </>
  );
}
