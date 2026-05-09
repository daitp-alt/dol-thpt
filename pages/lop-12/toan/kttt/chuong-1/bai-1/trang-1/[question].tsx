import Head from "next/head";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";

import SgkSolutionLayout, { LockedAnswer } from "@/components/SgkSolutionLayout";

type Exercise = {
  id: string;
  title: string;
  question: string;
  quickAnswer: string;
  steps: string[];
  commonMistake: string;
  retryPrompt: string;
};

const exercises: Exercise[] = [
  {
    id: "bt1",
    title: "Bài tập 1",
    question: "Cho hàm số y = x^3 - 3x + 1. Xét tính đơn điệu của hàm số trên R.",
    quickAnswer: "Hàm số đồng biến trên (-infinity, -1) và (1, +infinity), nghịch biến trên (-1, 1).",
    steps: [
      "Tính đạo hàm: y' = 3x^2 - 3 = 3(x - 1)(x + 1).",
      "Tìm nghiệm của y': y' = 0 khi x = -1 hoặc x = 1.",
      "Xét dấu y': dương ngoài khoảng (-1, 1), âm trong khoảng (-1, 1).",
      "Kết luận theo dấu đạo hàm: y tăng khi y' > 0 và giảm khi y' < 0.",
    ],
    commonMistake: "Nhiều bạn kết luận ngược khoảng vì chỉ nhìn nghiệm đạo hàm mà không lập bảng xét dấu.",
    retryPrompt: "Hãy thử đổi hàm thành y = x^3 - 12x + 2 và tự tìm các khoảng đơn điệu.",
  },
  {
    id: "bt2",
    title: "Bài tập 2",
    question: "Tìm các điểm cực trị của hàm số y = x^4 - 2x^2 + 3.",
    quickAnswer: "Hàm số có cực đại tại x = 0, y = 3 và cực tiểu tại x = -1, x = 1 với y = 2.",
    steps: [
      "Tính đạo hàm: y' = 4x^3 - 4x = 4x(x - 1)(x + 1).",
      "Giải y' = 0 được x = -1, 0, 1.",
      "Xét dấu y' qua các mốc -1, 0, 1 để nhận biết đổi dấu.",
      "Nếu y' đổi từ âm sang dương thì là cực tiểu; từ dương sang âm thì là cực đại.",
    ],
    commonMistake: "Chỉ tìm x cực trị nhưng quên thay lại vào hàm số để lấy tung độ.",
    retryPrompt: "Tự luyện thêm với y = x^4 - 4x^2 + 1.",
  },
  {
    id: "bt3",
    title: "Bài tập 3",
    question: "Cho bảng biến thiên của hàm số. Xác định khoảng đồng biến và nghịch biến.",
    quickAnswer: "Đọc các khoảng mũi tên đi lên là đồng biến, mũi tên đi xuống là nghịch biến.",
    steps: [
      "Xác định các mốc chia khoảng trên hàng x của bảng biến thiên.",
      "Quan sát chiều biến thiên của y trên từng khoảng.",
      "Ghi các khoảng y tăng vào nhóm đồng biến.",
      "Ghi các khoảng y giảm vào nhóm nghịch biến.",
    ],
    commonMistake: "Nhầm khoảng xác định với khoảng đơn điệu, đặc biệt khi bảng có tiệm cận hoặc điểm loại.",
    retryPrompt: "Vẽ lại bảng biến thiên bằng lời rồi tự kiểm tra từng khoảng.",
  },
  {
    id: "bt4",
    title: "Bài tập 4",
    question: "Tìm m để hàm số y = x^3 - 3mx + 2 có hai điểm cực trị phân biệt.",
    quickAnswer: "Điều kiện là m > 0.",
    steps: [
      "Tính đạo hàm: y' = 3x^2 - 3m = 3(x^2 - m).",
      "Hàm số có hai điểm cực trị phân biệt khi y' = 0 có hai nghiệm phân biệt.",
      "Phương trình x^2 - m = 0 có hai nghiệm phân biệt khi m > 0.",
      "Kết luận: m > 0.",
    ],
    commonMistake: "Cho rằng m khác 0 là đủ, nhưng nếu m < 0 thì phương trình x^2 = m vô nghiệm thực.",
    retryPrompt: "Thử tiếp với y = x^3 - 3(m + 1)x + 5.",
  },
];

const card = "rounded-[24px] border border-[#E3E7ED] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)]";
const activeLessonSlug = "bai-1-tinh-don-dieu-va-cuc-tri-cua-ham-so";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: exercises.map((exercise) => ({
    params: { question: exercise.id },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ exercise: Exercise }> = ({ params }) => {
  const exercise = exercises.find((item) => item.id === params?.question);

  if (!exercise) {
    return { notFound: true };
  }

  return {
    props: { exercise },
  };
};

export default function QuestionPage({ exercise }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{`Giải ${exercise.title} Trang 1 Toán 12 KTTT | DOL THPT`}</title>
        <meta name="description" content={`${exercise.title} trang 1 Toán 12 KTTT được giải từng bước, có đáp án khóa sau login.`} />
      </Head>

      <SgkSolutionLayout title={`Giải ${exercise.title} Trang 1`} eyebrow="Question page" activeLessonSlug={activeLessonSlug}>
        <section className={card}>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div>
              <p className="text-sm font-extrabold uppercase text-[#2B52D4]">Đề bài mẫu</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight">{exercise.question}</h2>
            </div>
            <a className="rounded-[18px] border border-[#2B52D4] px-5 py-3 text-sm font-bold text-[#2B52D4]" href="/lop-12/toan/kttt/chuong-1/bai-1/trang-1/">
              Về trang 1
            </a>
          </div>
        </section>

        <section className={card}>
          <h2 className="text-2xl font-extrabold">Phân tích hướng làm</h2>
          <p className="mt-3 leading-7 text-[#5F6872]">
            Câu này thuộc nhóm xét tính đơn điệu và cực trị. Trọng tâm là đọc đúng dấu đạo hàm, sau đó chuyển dấu thành kết luận bằng lời.
          </p>
          <div className="mt-5 grid gap-3">
            {exercise.steps.map((step, index) => (
              <div key={step} className="flex gap-3 rounded-[18px] bg-[#F7F8FA] p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#D42525] text-sm font-extrabold text-white">{index + 1}</span>
                <p className="leading-7 text-[#313A44]">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <LockedAnswer>
          <p className="text-xl font-extrabold">{exercise.quickAnswer}</p>
          <div className="mt-4 rounded-[16px] bg-[#F7F8FA] p-4">
            <p className="font-extrabold text-[#D42525]">Lỗi sai thường gặp</p>
            <p className="mt-2 leading-7 text-[#5F6872]">{exercise.commonMistake}</p>
          </div>
        </LockedAnswer>

        <section className={card}>
          <h2 className="text-2xl font-extrabold">Luyện lại ngay</h2>
          <p className="mt-3 leading-7 text-[#5F6872]">{exercise.retryPrompt}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className="rounded-[18px] bg-[#D42525] px-5 py-3 text-sm font-bold text-white" href="/lop-12/toan/kttt/chuong-1/bai-1/#practice">
              Làm practice
            </a>
            <a className="rounded-[18px] border border-[#2B52D4] px-5 py-3 text-sm font-bold text-[#2B52D4]" href="/ai/hoi-bai/">
              Hỏi AI đã train
            </a>
          </div>
        </section>
      </SgkSolutionLayout>
    </>
  );
}
