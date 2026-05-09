export type PageKind =
  | "grade"
  | "subject"
  | "book"
  | "chapter"
  | "lesson"
  | "sgk-page"
  | "question"
  | "subject-hub"
  | "intent-hub"
  | "ai-tool"
  | "private"
  | "course"
  | "generic";

export type RouteSection = {
  title: string;
  body: string;
};

export type RouteContent = {
  kind: PageKind;
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  sections: RouteSection[];
  breadcrumbs: Array<{ label: string; href: string }>;
  tabs?: Array<{ label: string; fragment: string }>;
  relatedLinks: Array<{ label: string; href: string }>;
};

const gradeLabels: Record<string, string> = {
  "lop-10": "Lớp 10",
  "lop-11": "Lớp 11",
  "lop-12": "Lớp 12",
};

const subjectLabels: Record<string, string> = {
  toan: "Toán",
  "ngu-van": "Ngữ văn",
  van: "Ngữ văn",
  "tieng-anh": "Tiếng Anh",
  anh: "Tiếng Anh",
  "vat-li": "Vật lí",
  "vat-ly": "Vật lí",
  ly: "Vật lí",
  "hoa-hoc": "Hóa học",
  hoa: "Hóa học",
  "sinh-hoc": "Sinh học",
  sinh: "Sinh học",
  "lich-su": "Lịch sử",
  su: "Lịch sử",
  "dia-li": "Địa lí",
  "dia-ly": "Địa lí",
  dia: "Địa lí",
  "tin-hoc": "Tin học",
  tin: "Tin học",
  "cong-nghe": "Công nghệ",
  gdcd: "GDKT & Pháp luật",
  "kinh-te-phap-luat": "GDKT & Pháp luật",
};

const bookLabels: Record<string, string> = {
  "canh-dieu": "Cánh Diều",
  cd: "Cánh Diều",
  "ket-noi-tri-thuc": "Kết Nối Tri Thức",
  kntt: "Kết Nối Tri Thức",
  kttt: "Kết Nối Tri Thức",
  "chan-troi-sang-tao": "Chân Trời Sáng Tạo",
  cts: "Chân Trời Sáng Tạo",
  "global-success": "Global Success",
  gs: "Global Success",
};

const topLevelLabels: Record<string, string> = {
  "de-thi": "Đề thi",
  thptqg: "THPTQG",
  target: "Target điểm",
  "mat-goc": "Mất gốc",
  "ky-nang-hoc-tap": "Kỹ năng học tập",
  "truong-dai-hoc": "Trường đại học",
  "nganh-nghe": "Ngành nghề",
  ai: "AI tools",
  dashboard: "Dashboard",
  "learning-path": "Learning Path",
  diagnostic: "Diagnostic",
  "hoc-cung-dol": "Học cùng DOL",
};

const subjectHubLabels: Record<string, string> = {
  "giai-sgk": "Giải SGK",
  sbt: "SBT",
  "ly-thuyet": "Lý thuyết",
  "dang-bai": "Dạng bài",
  "cong-thuc": "Công thức",
  "trac-nghiem": "Trắc nghiệm",
  "de-thi": "Đề thi",
  casio: "Casio",
  "mat-goc": "Mất gốc",
  "target-8": "Target 8+",
  "target-9-plus": "Target 9+",
  "soan-van": "Soạn văn",
  "soan-ngan": "Soạn ngắn",
  "soan-sieu-ngan": "Soạn siêu ngắn",
  "tac-gia-tac-pham": "Tác giả tác phẩm",
  "tom-tat": "Tóm tắt",
  "van-mau": "Văn mẫu",
  "dan-chung-nghi-luan-xa-hoi": "Dẫn chứng nghị luận xã hội",
  "doc-hieu": "Đọc hiểu",
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  writing: "Writing",
  listening: "Listening",
  "phuong-trinh": "Phương trình",
  "chuoi-phan-ung": "Chuỗi phản ứng",
  "meo-ghi-nho": "Mẹo ghi nhớ",
  "hien-tuong": "Hiện tượng",
};

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function pathFromSlug(slug: string[]) {
  return `/${slug.join("/")}/`;
}

function breadcrumbFor(slug: string[]) {
  const crumbs = [{ label: "DOL THPT", href: "/" }];
  slug.forEach((part, index) => {
    const href = `/${slug.slice(0, index + 1).join("/")}/`;
    crumbs.push({
      label:
        gradeLabels[part] ||
        subjectLabels[part] ||
        bookLabels[part] ||
        topLevelLabels[part] ||
        subjectHubLabels[part] ||
        titleFromSlug(part),
      href,
    });
  });
  return crumbs;
}

const baseRelatedLinks = [
  { label: "Làm diagnostic test", href: "/diagnostic/" },
  { label: "Xem learning path", href: "/learning-path/" },
  { label: "Học cùng DOL", href: "/hoc-cung-dol/" },
];

function withDefaults(
  slug: string[],
  content: Omit<RouteContent, "path" | "breadcrumbs" | "relatedLinks"> & {
    relatedLinks?: RouteContent["relatedLinks"];
  }
): RouteContent {
  return {
    ...content,
    path: pathFromSlug(slug),
    breadcrumbs: breadcrumbFor(slug),
    relatedLinks: content.relatedLinks || baseRelatedLinks,
  };
}

export function resolveDolRoute(slug: string[]): RouteContent {
  const [first, subject, book, fourth, fifth, sixth, seventh] = slug;
  const gradeLabel = gradeLabels[first];
  const rootSubjectLabel = subjectLabels[first];
  const subjectLabel = subjectLabels[subject];
  const bookLabel = bookLabels[book];

  if (rootSubjectLabel && slug.length === 1) {
    return withDefaults(slug, {
      kind: "subject",
      eyebrow: "Subject root",
      title: `${rootSubjectLabel} THPT cùng DOL`,
      description:
        "Subject root là tầng môn học cấp 1, gom toàn bộ nội dung lớp 10-12, giải SGK, dạng bài, đề thi, mất gốc, target điểm và khóa học phù hợp.",
      primaryCta: `Test năng lực ${rootSubjectLabel}`,
      secondaryCta: "Xem lớp 10-12",
      sections: [
        { title: "Chọn lớp", body: "Đi vào lớp 10, 11 hoặc 12 để học theo chương trình và bộ sách đang dùng." },
        { title: "Giải SGK / SBT", body: "Tổng hợp lời giải theo bài, trang và câu hỏi cho từng bộ sách." },
        { title: "Lý thuyết trọng tâm", body: "Tóm tắt kiến thức cốt lõi, ví dụ mẫu và lỗi sai thường gặp." },
        { title: "Dạng bài / phương pháp", body: "Học theo dạng bài để tăng điểm nhanh hơn khi luyện đề." },
        { title: "Đề kiểm tra / THPTQG", body: "Đề theo học kỳ, đề thi thử và chiến lược từng mức điểm." },
        { title: "Khóa học DOL", body: "Gợi ý lớp mất gốc, target 8+/9+ hoặc ôn thi theo deadline." },
      ],
      relatedLinks: [
        { label: `${rootSubjectLabel} lớp 10`, href: `/lop-10/${first === "van" ? "ngu-van" : first}/` },
        { label: `${rootSubjectLabel} lớp 11`, href: `/lop-11/${first === "van" ? "ngu-van" : first}/` },
        { label: `${rootSubjectLabel} lớp 12`, href: `/lop-12/${first === "van" ? "ngu-van" : first}/` },
      ],
    });
  }

  if (gradeLabel && slug.length === 1) {
    return withDefaults(slug, {
      kind: "grade",
      eyebrow: "Core SEO tree",
      title: `Học tốt ${gradeLabel} cùng DOL THPT`,
      description:
        "Grade hub gom môn học, bộ sách, giải SGK mới nhất, đề thi, lộ trình theo mục tiêu và hướng dẫn cho học sinh mất gốc.",
      primaryCta: `Làm bài test năng lực ${gradeLabel}`,
      secondaryCta: "Nhận lộ trình học cá nhân",
      sections: [
        { title: "Chọn môn học", body: "Toán, Ngữ văn, Tiếng Anh, Vật lí, Hóa học, Sinh học, Lịch sử, Địa lí." },
        { title: "Chọn bộ sách", body: "Cánh Diều, Kết Nối Tri Thức, Chân Trời Sáng Tạo và Global Success cho Tiếng Anh." },
        { title: "Giải SGK mới nhất", body: "Đi từ chương, bài, trang và câu hỏi để giải đúng intent Google Search." },
        { title: "Đề kiểm tra / đề thi", body: "Đề 15 phút, 1 tiết, giữa kỳ, cuối kỳ và đề luyện theo năng lực." },
        { title: "Mất gốc học từ đâu", body: "Diagnostic ngắn để xác định phần nền tảng cần học lại trước khi luyện đề." },
        { title: "Khóa học DOL phù hợp", body: "Gợi ý Zoom, e-learning hoặc offline theo deadline và target điểm." },
      ],
      relatedLinks: [
        { label: `${gradeLabel} Toán`, href: `/${first}/toan/` },
        { label: `${gradeLabel} Ngữ văn`, href: `/${first}/ngu-van/` },
        { label: `${gradeLabel} Tiếng Anh`, href: `/${first}/tieng-anh/` },
      ],
    });
  }

  if (gradeLabel && subjectLabel && slug.length === 2) {
    return withDefaults(slug, {
      kind: "subject",
      eyebrow: "Subject page",
      title: `${subjectLabel} ${gradeLabel}: học chắc, luyện đúng dạng`,
      description:
        "Subject hub tổ chức overview, bộ sách, giải SGK/SBT, lý thuyết, dạng bài, trắc nghiệm, đề kiểm tra và target điểm.",
      primaryCta: `Test năng lực ${subjectLabel}`,
      secondaryCta: "Xem bộ sách",
      sections: [
        { title: "Overview môn học", body: "Tóm tắt mục tiêu năm học, nhóm kiến thức trọng tâm và các lỗi thường gặp." },
        { title: "Chọn bộ sách", body: "Đi tiếp vào Cánh Diều, Kết Nối Tri Thức hoặc Chân Trời Sáng Tạo." },
        { title: "Giải SGK / SBT", body: "Điều hướng đến chapter, lesson, trang SGK và từng câu hỏi." },
        { title: "Lý thuyết và dạng bài", body: "Kết nối knowledge graph với công thức, phương pháp, quiz và đề thi." },
        { title: "Mất gốc môn này", body: "Đưa user vào diagnostic và lộ trình học lại nền tảng." },
        { title: "Target điểm", body: "Tách luồng 5 -> 8 -> 9+ để tăng conversion theo outcome." },
      ],
      relatedLinks: [
        { label: "Cánh Diều", href: `/${first}/${subject}/canh-dieu/` },
        { label: "Kết Nối Tri Thức", href: `/${first}/${subject}/ket-noi-tri-thuc/` },
        { label: "Chân Trời Sáng Tạo", href: `/${first}/${subject}/chan-troi-sang-tao/` },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && slug.length === 3) {
    return withDefaults(slug, {
      kind: "book",
      eyebrow: "Book hub",
      title: `${subjectLabel} ${gradeLabel} ${bookLabel}`,
      description:
        "Book hub là trung tâm SEO cho intent theo bộ sách: mục lục chương, bài học, giải SGK theo trang, SBT, lý thuyết, trắc nghiệm và đề thi.",
      primaryCta: "Làm test năng lực",
      secondaryCta: "Học thử DOL",
      sections: [
        { title: "Mục lục chương", body: "Danh sách chương được dùng làm tầng điều hướng chính cho Google và user." },
        { title: "Danh sách bài học", body: "Mỗi bài học trở thành learning workspace với tabs UX bằng fragment." },
        { title: "Giải SGK theo trang", body: "Bắt intent mạnh như giải trang 25, bài tập trang 25." },
        { title: "Lý thuyết theo bài", body: "Mỗi entity gắn công thức, phương pháp, video, quiz và mindmap." },
        { title: "Nếu mất gốc, bắt đầu ở đâu?", body: "Dẫn sang weak foundation path để user không bị kẹt ở lời giải." },
        { title: "Schema", body: "Dùng BreadcrumbList, Article và VideoObject khi có video thật." },
      ],
      relatedLinks: [
        { label: "Chương 1", href: `/${first}/${subject}/${book}/chuong-1/` },
        { label: "Trang 25", href: `/${first}/${subject}/${book}/trang-25/` },
        { label: "Dạng bài", href: `/${first}/${subject}/${book}/dang-bai/` },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("chuong-") && slug.length === 4) {
    return withDefaults(slug, {
      kind: "chapter",
      eyebrow: "Chapter page",
      title: `${subjectLabel} ${gradeLabel} ${bookLabel} ${titleFromSlug(fourth)}`,
      description:
        "Chapter page giúp user hiểu chương này học gì, cần nền tảng nào, công thức trọng tâm, dạng bài và quiz chẩn đoán chương.",
      primaryCta: "Làm quiz chẩn đoán chương",
      secondaryCta: "Xem danh sách bài học",
      sections: [
        { title: "Tổng quan chương", body: "Nêu mục tiêu học và vai trò của chương trong cả năm học." },
        { title: "Kiến thức nền cần biết", body: "Liên kết về các lesson nền tảng nếu user đang mất gốc." },
        { title: "Công thức trọng tâm", body: "Tóm tắt công thức, ký hiệu, điều kiện áp dụng." },
        { title: "Dạng bài thường gặp", body: "Dẫn sang dạng bài, ví dụ mẫu và bài vận dụng." },
        { title: "Lỗi sai thường gặp", body: "Dùng dữ liệu practice để dự đoán lỗi và gợi ý học lại." },
        { title: "Đề kiểm tra chương", body: "Tạo entry vào quiz và diagnostic layer." },
      ],
      relatedLinks: [
        { label: "Bài 1", href: `/${first}/${subject}/${book}/${fourth}/bai-1-dao-ham/` },
        { label: "Trắc nghiệm chương", href: `/${first}/${subject}/${book}/trac-nghiem/` },
        { label: "Đề thi học kỳ", href: `/${first}/${subject}/${book}/de-thi/` },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("chuong-") && fifth?.startsWith("bai-") && sixth?.startsWith("trang-") && seventh?.startsWith("bt-")) {
    return withDefaults(slug, {
      kind: "question",
      eyebrow: "Question page",
      title: `Giải ${titleFromSlug(seventh)} ${sixth.replace("trang-", "trang ")} - ${titleFromSlug(fifth)} ${subjectLabel} ${gradeLabel} ${bookLabel}`,
      description:
        "Question page xử lý một câu hỏi có đáp án rõ ràng: đề bài, đáp án nhanh, lời giải từng bước, lỗi sai, mini quiz và gợi ý học lại.",
      primaryCta: "Lưu bài / hỏi AI",
      secondaryCta: "Làm câu tương tự",
      sections: [
        { title: "Đề bài", body: "Hiển thị đề rõ ràng, không làm user phải kéo tìm lại trong trang SGK." },
        { title: "Đáp án nhanh", body: "Cho đáp án trước để thỏa intent tức thì." },
        { title: "Lời giải từng bước", body: "Giải thích logic từng bước thay vì chỉ đưa kết quả." },
        { title: "Vì sao làm như vậy?", body: "Đưa bản chất kiến thức để user hiểu, không học vẹt lời giải." },
        { title: "Lỗi sai thường gặp", body: "Gắn lỗi với knowledge entity và weak foundation path." },
        { title: "Internal link flow", body: "Question -> SGK page -> Lesson -> Dạng bài -> Quiz -> Learning path -> Course." },
      ],
      relatedLinks: [
        { label: "Về trang SGK", href: `/${first}/${subject}/${book}/${fourth}/${fifth}/${sixth}/` },
        { label: "Học lại bài này", href: `/${first}/${subject}/${book}/${fourth}/${fifth}/` },
        { label: "Hỏi AI", href: "/ai/hoi-bai/" },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("chuong-") && fifth?.startsWith("bai-") && sixth?.startsWith("trang-")) {
    const pageNumber = sixth.replace("trang-", "");
    return withDefaults(slug, {
      kind: "sgk-page",
      eyebrow: "SGK page intent",
      title: `Giải ${subjectLabel} ${gradeLabel} ${bookLabel} ${titleFromSlug(fifth)} trang ${pageNumber}`,
      description:
        "SGK page bắt intent cực mạnh theo bài và trang: danh sách câu, đáp án nhanh, lời giải chi tiết, bài tương tự và link về bài học gốc.",
      primaryCta: "Làm lại bài này và nhận chấm điểm",
      secondaryCta: "Về bài học gốc",
      sections: [
        { title: "Danh sách câu trong trang", body: "Tách từng câu để user đi thẳng vào đúng bài cần giải." },
        { title: "Đáp án nhanh", body: "Trả lời intent nhanh trước, sau đó mới mở rộng lời giải chi tiết." },
        { title: "Lời giải chi tiết từng câu", body: "Mỗi lời giải đi theo từng bước, có giải thích vì sao làm vậy." },
        { title: "Kiến thức liên quan", body: "Link về lesson, công thức, dạng bài và lỗi sai thường gặp." },
        { title: "Bài tương tự để luyện", body: "Đẩy user sang practice để DOL phát hiện điểm yếu." },
        { title: "Trang trước / trang sau", body: "Điều hướng tuyến tính giúp crawl và user tiếp tục học." },
      ],
      relatedLinks: [
        { label: "BT 1", href: `/${first}/${subject}/${book}/${fourth}/${fifth}/${sixth}/bt-1/` },
        { label: "Bài học gốc", href: `/${first}/${subject}/${book}/${fourth}/${fifth}/` },
        { label: "Luyện 5 câu tương tự", href: "/diagnostic/" },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fifth?.startsWith("bai-")) {
    return withDefaults(slug, {
      kind: "lesson",
      eyebrow: "Learning workspace",
      title: `${titleFromSlug(fifth)} - ${subjectLabel} ${gradeLabel} ${bookLabel}`,
      description:
        "Lesson page không chỉ là article mà là workspace: hiểu bài, giải SGK, luyện tập, phân tích lỗi sai, video, mindmap và gợi ý bài tiếp theo.",
      primaryCta: "Làm quiz nhanh",
      secondaryCta: "Hỏi AI khi chưa hiểu",
      tabs: [
        { label: "Hiểu bài", fragment: "#hieu-bai" },
        { label: "Giải SGK", fragment: "#giai-sgk" },
        { label: "Luyện tập", fragment: "#luyen-tap" },
        { label: "Video", fragment: "#video" },
        { label: "Mindmap", fragment: "#mindmap" },
        { label: "Kiểm tra nhanh", fragment: "#kiem-tra-nhanh" },
      ],
      sections: [
        { title: "Bài này cần nắm gì?", body: "Mục tiêu học tập ngắn gọn để user biết đầu ra trước khi đọc lời giải." },
        { title: "Giải thích dễ hiểu", body: "Ngôn ngữ học sinh, ví dụ gần gũi, đi từ bản chất đến công thức." },
        { title: "Giải SGK trong bài", body: "Liên kết tới từng trang/câu để gom tín hiệu SEO về lesson canonical." },
        { title: "Làm bài tương tự ngay trên page", body: "Practice inline để chuyển user từ đọc sang làm." },
        { title: "Phân tích lỗi sai", body: "Nếu sai, DOL phát hiện weak point và gợi ý học lại phần nền." },
        { title: "CTA khóa học DOL", body: "Chỉ hiện mạnh sau khi user đã tương tác practice/quiz." },
      ],
      relatedLinks: [
        { label: "Trang 25", href: `/${first}/${subject}/${book}/trang-25/` },
        { label: "Dạng bài liên quan", href: `/${first}/${subject}/${book}/dang-bai/cuc-tri-ham-so/` },
        { label: "Learning path", href: "/learning-path/" },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("trang-") && !fifth) {
    const pageNumber = fourth.replace("trang-", "");
    return withDefaults(slug, {
      kind: "sgk-page",
      eyebrow: "SGK page intent",
      title: `Giải ${subjectLabel} ${gradeLabel} ${bookLabel} trang ${pageNumber}`,
      description:
        "SGK page bắt intent cực mạnh theo trang: danh sách câu, đáp án nhanh, lời giải chi tiết, bài tương tự và link về bài học gốc.",
      primaryCta: "Làm lại bài này và nhận chấm điểm",
      secondaryCta: "Về bài học gốc",
      sections: [
        { title: "Danh sách câu trong trang", body: "Tách từng câu để user đi thẳng vào đúng bài cần giải." },
        { title: "Đáp án nhanh", body: "Trả lời intent nhanh trước, sau đó mới mở rộng lời giải chi tiết." },
        { title: "Lời giải chi tiết từng câu", body: "Mỗi lời giải đi theo từng bước, có giải thích vì sao làm vậy." },
        { title: "Kiến thức liên quan", body: "Link về lesson, công thức, dạng bài và lỗi sai thường gặp." },
        { title: "Bài tương tự để luyện", body: "Đẩy user sang practice để DOL phát hiện điểm yếu." },
        { title: "Trang trước / trang sau", body: "Điều hướng tuyến tính giúp crawl và user tiếp tục học." },
      ],
      relatedLinks: [
        { label: "Câu 1", href: `/${first}/${subject}/${book}/${fourth}/cau-1/` },
        { label: "Bài học gốc", href: `/${first}/${subject}/${book}/chuong-5/bai-1-dao-ham/` },
        { label: "Luyện 5 câu tương tự", href: "/diagnostic/" },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("trang-") && fifth?.startsWith("cau-")) {
    return withDefaults(slug, {
      kind: "question",
      eyebrow: "Question page",
      title: `Giải ${titleFromSlug(fifth)} ${fourth.replace("trang-", "trang ")} ${subjectLabel} ${gradeLabel} ${bookLabel}`,
      description:
        "Question page xử lý một câu hỏi có đáp án rõ ràng: đề bài, đáp án nhanh, lời giải từng bước, lỗi sai, mini quiz và gợi ý học lại.",
      primaryCta: "Lưu bài / hỏi AI",
      secondaryCta: "Làm câu tương tự",
      sections: [
        { title: "Đề bài", body: "Hiển thị đề rõ ràng, không làm user phải kéo tìm lại trong trang SGK." },
        { title: "Đáp án nhanh", body: "Cho đáp án trước để thỏa intent tức thì." },
        { title: "Lời giải từng bước", body: "Giải thích logic từng bước thay vì chỉ đưa kết quả." },
        { title: "Vì sao làm như vậy?", body: "Đưa bản chất kiến thức để user hiểu, không học vẹt lời giải." },
        { title: "Lỗi sai thường gặp", body: "Gắn lỗi với knowledge entity và weak foundation path." },
        { title: "Internal link flow", body: "Question -> SGK page -> Lesson -> Dạng bài -> Quiz -> Learning path -> Course." },
      ],
      relatedLinks: [
        { label: "Về trang SGK", href: `/${first}/${subject}/${book}/${fourth}/` },
        { label: "Học lại phần liên quan", href: `/${first}/${subject}/${book}/chuong-5/bai-1-dao-ham/` },
        { label: "Hỏi AI", href: "/ai/hoi-bai/" },
      ],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth) {
    const hubLabel = subjectHubLabels[fourth] || titleFromSlug(fourth);
    const detailLabel = fifth ? titleFromSlug(fifth) : "";
    return withDefaults(slug, {
      kind: "subject-hub",
      eyebrow: "Subject-specific intent hub",
      title: `${hubLabel}${detailLabel ? `: ${detailLabel}` : ""} - ${subjectLabel} ${gradeLabel}`,
      description:
        "Intent hub giúp DOL xây topical authority theo môn: soạn văn, văn mẫu, dạng bài, công thức, trắc nghiệm, đề thi, Casio hoặc grammar.",
      primaryCta: "Làm quiz chẩn đoán",
      secondaryCta: "Nhận lộ trình học",
      sections: [
        { title: "Intent chính", body: "Giải quyết nhu cầu riêng của user thay vì ép mọi thứ vào bài SGK." },
        { title: "Kiến thức nền", body: "Tóm tắt nền tảng cần biết trước khi luyện." },
        { title: "Ví dụ mẫu / dàn ý / công thức", body: "Thay đổi theo môn: Toán có phương pháp, Văn có dàn ý, Anh có cấu trúc." },
        { title: "Bài tập luyện", body: "Chia cơ bản, vận dụng, vận dụng cao hoặc đáp án theo từng phần." },
        { title: "Lỗi sai thường gặp", body: "Liên kết sang weakness detection để cá nhân hóa." },
        { title: "CTA theo outcome", body: "Target 8+/9+, học lại mất gốc hoặc lớp ôn thi phù hợp." },
      ],
      relatedLinks: [
        { label: "Book hub", href: `/${first}/${subject}/${book}/` },
        { label: "Diagnostic", href: "/diagnostic/" },
        { label: "Course matching", href: "/hoc-cung-dol/" },
      ],
    });
  }

  if (first === "ai") {
    return withDefaults(slug, {
      kind: "ai-tool",
      eyebrow: "Public AI tool",
      title: `${fifth || slug[1] ? titleFromSlug(slug.slice(1).join("-")) : "AI tools"} cho học sinh THPT`,
      description:
        "AI tool public cho dùng miễn phí giới hạn, sau đó mời login để lưu lịch sử, nhận phân tích sâu, dashboard, diagnostic và learning path.",
      primaryCta: "Dùng thử miễn phí",
      secondaryCta: "Đăng nhập để lưu lịch sử",
      sections: [
        { title: "Input của user", body: "Hỏi bài, giải bài tập, tạo đề luyện, chấm bài văn hoặc kiểm tra điểm yếu." },
        { title: "Kết quả tức thì", body: "Trả lời ngắn gọn, đúng trọng tâm và dẫn sang bài học liên quan." },
        { title: "Giới hạn miễn phí", body: "Cho user thấy giá trị trước khi yêu cầu đăng nhập." },
        { title: "Sau login", body: "Lưu lịch sử, tạo weakness profile và đưa vào dashboard." },
        { title: "Learning path", body: "Gợi ý lộ trình học từ lỗi sai thực tế." },
        { title: "Course conversion", body: "Nếu lỗi lặp lại hoặc deadline gần, gợi ý học thử/tư vấn." },
      ],
    });
  }

  if (["dashboard", "diagnostic", "learning-path"].includes(first)) {
    return withDefaults(slug, {
      kind: "private",
      eyebrow: "Private layer sau login",
      title: topLevelLabels[first] || titleFromSlug(first),
      description:
        "Private layer là nơi DOL tăng retention: tiếp tục học, điểm mạnh/yếu, bài sai, lộ trình tuần này, AI tutor, khóa học và booking tư vấn.",
      primaryCta: "Tiếp tục học",
      secondaryCta: "Booking học thử",
      sections: [
        { title: "Tiếp tục học", body: "Đưa user về đúng lesson, quiz hoặc course gần nhất." },
        { title: "Điểm mạnh / điểm yếu", body: "Tổng hợp từ quiz, diagnostic, AI tool và lịch sử học." },
        { title: "Bài vừa làm sai", body: "Biến lỗi sai thành bài luyện và link học lại." },
        { title: "Lộ trình tuần này", body: "Kế hoạch học có deadline, target điểm và mức ưu tiên." },
        { title: "Gợi ý bài học tiếp theo", body: "Recommendation dựa trên knowledge graph." },
        { title: "Course conversion", body: "Gợi ý khóa học phù hợp đúng lúc user thấy vấn đề." },
      ],
    });
  }

  if (first === "hoc-cung-dol") {
    return withDefaults(slug, {
      kind: "course",
      eyebrow: "Course conversion layer",
      title: slug.length > 1 ? `Khóa học ${titleFromSlug(slug.slice(1).join(" "))} cùng DOL` : "Học cùng DOL",
      description:
        "Course landing page chuyển đổi user có intent rõ: outcome, ai phù hợp, test đầu vào, lộ trình học, giáo viên, lịch học và học thử.",
      primaryCta: "Đăng ký test đầu vào",
      secondaryCta: "Nhận tư vấn",
      sections: [
        { title: "Outcome rõ ràng", body: "Nêu kết quả học tập theo target điểm, deadline và hình thức học." },
        { title: "Ai phù hợp?", body: "Tách mất gốc, target 8+/9+, THPTQG hoặc học theo môn." },
        { title: "Test đầu vào", body: "Chẩn đoán năng lực để xếp lớp và tạo learning path." },
        { title: "Lộ trình học", body: "Zoom, e-learning hoặc offline theo giai đoạn." },
        { title: "Case study", body: "Dùng bằng chứng học sinh cải thiện để tăng trust." },
        { title: "FAQ và chính sách", body: "Giảm rào cản trước khi user đăng ký." },
      ],
    });
  }

  if (topLevelLabels[first]) {
    return withDefaults(slug, {
      kind: "intent-hub",
      eyebrow: "Intent entry page",
      title: slug.length > 1 ? `${topLevelLabels[first]}: ${titleFromSlug(slug.slice(1).join(" "))}` : topLevelLabels[first],
      description:
        "Intent entry page kéo user vào learning flow từ nhu cầu riêng: mất gốc, target điểm, THPTQG, chọn trường, ngành nghề hoặc kỹ năng học tập.",
      primaryCta: "Làm test nhanh",
      secondaryCta: "Tạo lịch học cá nhân",
      sections: [
        { title: "Vấn đề user đang gặp", body: "Mở đầu bằng pain point hoặc outcome rõ ràng để tăng conversion." },
        { title: "Test nhanh", body: "Diagnostic 5-10 câu giúp DOL phát hiện nhóm điểm yếu." },
        { title: "Lộ trình 7/30/90 ngày", body: "Chuyển user từ đọc thông tin sang kế hoạch hành động." },
        { title: "Bộ nội dung liên quan", body: "Liên kết về core SEO tree, lesson, đề thi và practice." },
        { title: "Nguồn dữ liệu", body: "Nhóm trường/ngành/điểm chuẩn cần cập nhật hằng năm và có nguồn rõ ràng." },
        { title: "CTA khóa học", body: "Gợi ý khóa Zoom, e-learning hoặc offline khi user đã có goal rõ." },
      ],
    });
  }

  return withDefaults(slug, {
    kind: "generic",
    eyebrow: "DOL THPT route",
    title: titleFromSlug(slug.join(" ")),
    description: "Trang này nằm trong sitemap DOL THPT và sẽ được gắn template chi tiết khi có content thật.",
    primaryCta: "Làm diagnostic",
    secondaryCta: "Về trang chủ",
    sections: [
      { title: "Intent", body: "Xác định intent chính trước khi quyết định index URL." },
      { title: "Canonical", body: "Canonical trỏ về page chính nếu đây là biến thể gần giống." },
      { title: "Internal links", body: "Liên kết về lesson, quiz, diagnostic, learning path và course." },
    ],
  });
}

export const sampleStaticRoutes = [
  ["toan"],
  ["van"],
  ["tieng-anh"],
  ["vat-li"],
  ["hoa-hoc"],
  ["sinh-hoc"],
  ["lich-su"],
  ["dia-li"],
  ["lop-10"],
  ["lop-11"],
  ["lop-12"],
  ["lop-11", "toan"],
  ["lop-11", "toan", "canh-dieu"],
  ["lop-11", "toan", "canh-dieu", "chuong-1"],
  ["lop-11", "toan", "canh-dieu", "chuong-5", "bai-1-dao-ham"],
  ["lop-11", "toan", "canh-dieu", "trang-25"],
  ["lop-11", "toan", "canh-dieu", "trang-25", "cau-1"],
  ["lop-12", "ngu-van", "ket-noi-tri-thuc", "soan-van", "ai-da-dat-ten-cho-dong-song"],
  ["lop-12", "ngu-van", "van-mau", "phan-tich-ai-da-dat-ten-cho-dong-song"],
  ["lop-12", "toan", "ket-noi-tri-thuc", "dang-bai", "cuc-tri-ham-so"],
  ["lop-12", "vat-li", "ket-noi-tri-thuc", "cong-thuc"],
  ["lop-12", "hoa-hoc", "ket-noi-tri-thuc", "phuong-trinh"],
  ["lop-12", "tieng-anh", "global-success", "grammar"],
  ["mat-goc"],
  ["mat-goc", "toan-12", "hoc-lai-tu-dau"],
  ["target"],
  ["target", "toan-8"],
  ["target", "thptqg-a01-26-diem"],
  ["thptqg"],
  ["thptqg", "toan"],
  ["thptqg", "to-hop", "a01"],
  ["truong-dai-hoc", "bach-khoa"],
  ["nganh-nghe", "cong-nghe-thong-tin"],
  ["ky-nang-hoc-tap", "lich-hoc-lop-12"],
  ["ai", "hoi-bai"],
  ["ai", "giai-bai-tap"],
  ["ai", "cham-bai-van"],
  ["dashboard"],
  ["diagnostic"],
  ["learning-path"],
  ["hoc-cung-dol"],
  ["hoc-cung-dol", "toan-12", "target-8"],
  ["hoc-cung-dol", "thptqg-a01"],
];
