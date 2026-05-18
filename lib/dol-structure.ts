export type PageKind = "root-subject" | "grade" | "subject" | "book" | "chapter" | "lesson" | "sgk-page" | "question";

export type RouteContent = {
  kind: PageKind;
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  sections: Array<{ title: string; body: string }>;
  breadcrumbs: Array<{ label: string; href: string }>;
  relatedLinks: Array<{ label: string; href: string }>;
};

const gradeLabels: Record<string, string> = {
  "lop-10": "Lớp 10",
  "lop-11": "Lớp 11",
  "lop-12": "Lớp 12",
};

const subjectLabels: Record<string, string> = {
  toan: "Toán",
  van: "Ngữ văn",
  "ngu-van": "Ngữ văn",
  anh: "Tiếng Anh",
  "tieng-anh": "Tiếng Anh",
  ly: "Vật lí",
  "vat-li": "Vật lí",
  "vat-ly": "Vật lí",
  hoa: "Hóa học",
  "hoa-hoc": "Hóa học",
  sinh: "Sinh học",
  "sinh-hoc": "Sinh học",
  su: "Lịch sử",
  "lich-su": "Lịch sử",
  dia: "Địa lí",
  "dia-li": "Địa lí",
  "dia-ly": "Địa lí",
  tin: "Tin học",
  "tin-hoc": "Tin học",
  "cong-nghe": "Công nghệ",
  gdcd: "GDKT & Pháp luật",
  "kinh-te-phap-luat": "GDKT & Pháp luật",
};

const bookAbbreviations: Record<string, string> = {
  kntt: "Kết Nối Tri Thức",
  kttt: "Kết Nối Tri Thức",
  cd: "Cánh Diều",
  ctst: "Chân Trời Sáng Tạo",
  gs: "Global Success",
};

function parseBookSlug(slug = "") {
  const match = /^sgk-([a-z0-9-]+)-tap-([0-9]+|x)$/.exec(slug);
  if (!match) return null;

  return {
    abbr: match[1],
    volume: match[2],
    label: `${bookAbbreviations[match[1]] || titleFromSlug(match[1])} Tập ${match[2].toUpperCase()}`,
  };
}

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

function labelFor(part: string) {
  return gradeLabels[part] || subjectLabels[part] || parseBookSlug(part)?.label || titleFromSlug(part);
}

function breadcrumbsFor(slug: string[]) {
  const crumbs = [{ label: "DOL THPT", href: "/" }];
  slug.forEach((part, index) => {
    crumbs.push({
      label: labelFor(part),
      href: `/${slug.slice(0, index + 1).join("/")}/`,
    });
  });
  return crumbs;
}

function withDefaults(slug: string[], content: Omit<RouteContent, "path" | "breadcrumbs" | "relatedLinks"> & { relatedLinks?: RouteContent["relatedLinks"] }): RouteContent {
  const [grade, subject, book, chapter = "chuong-1", lesson = "bai-1", page = "trang-1"] = slug;
  return {
    ...content,
    path: pathFromSlug(slug),
    breadcrumbs: breadcrumbsFor(slug),
    relatedLinks:
      content.relatedLinks ||
      [
        { label: "Book hub", href: grade && subject && book ? `/${grade}/${subject}/${book}/` : "/lop-12/toan/sgk-kntt-tap-1/" },
        { label: "Chương hiện tại", href: grade && subject && book ? `/${grade}/${subject}/${book}/${chapter}/` : "/lop-12/toan/sgk-kntt-tap-1/chuong-1/" },
        { label: "Trang SGK mẫu", href: grade && subject && book ? `/${grade}/${subject}/${book}/${chapter}/${lesson}/${page}/` : "/lop-12/toan/sgk-kntt-tap-1/chuong-1/bai-1/trang-1/" },
      ],
  };
}

export function resolveDolRoute(slug: string[]): RouteContent {
  const [first, subject, book, fourth, fifth, sixth, seventh] = slug;
  const gradeLabel = gradeLabels[first];
  const subjectLabel = subjectLabels[subject];
  const rootSubjectLabel = subjectLabels[first];
  const bookInfo = parseBookSlug(book);
  const bookLabel = bookInfo?.label;

  if (rootSubjectLabel && slug.length === 1) {
    return withDefaults(slug, {
      kind: "root-subject",
      eyebrow: "Subject root",
      title: `${rootSubjectLabel} THPT`,
      description: `Tầng môn học cấp 1 cho ${rootSubjectLabel}, dẫn vào lớp 10-12 và các bộ sách tương ứng.`,
      primaryCta: `Xem ${rootSubjectLabel} lớp 12`,
      secondaryCta: "Chọn lớp",
      sections: [],
    });
  }

  if (gradeLabel && slug.length === 1) {
    return withDefaults(slug, {
      kind: "grade",
      eyebrow: "Grade hub",
      title: `${gradeLabel}: chọn môn học`,
      description: `${gradeLabel} gom các môn THPT và dẫn tiếp vào bộ sách, chương, bài, trang SGK và từng câu hỏi.`,
      primaryCta: `Xem Toán ${gradeLabel}`,
      secondaryCta: "Chọn môn khác",
      sections: [],
    });
  }

  if (gradeLabel && subjectLabel && slug.length === 2) {
    return withDefaults(slug, {
      kind: "subject",
      eyebrow: "Subject hub",
      title: `${subjectLabel} ${gradeLabel}`,
      description: `Subject hub cho ${subjectLabel} ${gradeLabel}, dẫn tiếp vào các bộ sách và cấu trúc học theo chương/bài.`,
      primaryCta: "Xem SGK KNTT Tập 1",
      secondaryCta: "Chọn bộ sách",
      sections: [],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && slug.length === 3) {
    return withDefaults(slug, {
      kind: "book",
      eyebrow: "Book hub",
      title: `${subjectLabel} ${gradeLabel} ${bookLabel}`,
      description: "Book hub cover toàn bộ chương, bài, topic, trang SGK, question, practice và course conversion.",
      primaryCta: "Bắt đầu chương 1",
      secondaryCta: "Xem cấu trúc sách",
      sections: [],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("chuong-") && slug.length === 4) {
    return withDefaults(slug, {
      kind: "chapter",
      eyebrow: "Chapter page",
      title: `${subjectLabel} ${gradeLabel} ${bookLabel} ${titleFromSlug(fourth)}`,
      description: "Chapter page hiển thị overview chương, thống kê, các bài trong chương và tabs tài nguyên học tập.",
      primaryCta: "Mở bài 1",
      secondaryCta: "Xem practice",
      sections: [],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("chuong-") && fifth?.startsWith("bai-") && slug.length === 5) {
    return withDefaults(slug, {
      kind: "lesson",
      eyebrow: "Learning workspace",
      title: `${titleFromSlug(fifth)} - ${subjectLabel} ${gradeLabel} ${bookLabel}`,
      description: "Lesson workspace gồm Giải SGK, Bài giảng, Practice, AI overview, PDF và Course DOL.",
      primaryCta: "Mở trang 1",
      secondaryCta: "Luyện tập",
      sections: [],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("chuong-") && fifth?.startsWith("bai-") && sixth?.startsWith("trang-") && !seventh) {
    return withDefaults(slug, {
      kind: "sgk-page",
      eyebrow: "SGK page",
      title: `Giải ${subjectLabel} ${gradeLabel} ${bookLabel} ${titleFromSlug(fifth)} ${sixth.replace("trang-", "trang ")}`,
      description: "SGK page gom các câu hỏi trong một trang, có đáp án nhanh và lời giải chi tiết từng câu.",
      primaryCta: "Xem BT 1",
      secondaryCta: "Về bài học",
      sections: [],
    });
  }

  if (gradeLabel && subjectLabel && bookLabel && fourth?.startsWith("chuong-") && fifth?.startsWith("bai-") && sixth?.startsWith("trang-") && seventh?.startsWith("cau-")) {
    return withDefaults(slug, {
      kind: "question",
      eyebrow: "Question page",
      title: `Giải ${titleFromSlug(seventh)} ${sixth.replace("trang-", "trang ")} - ${titleFromSlug(fifth)}`,
      description: "Question page hiển thị đề bài, lời giải từng bước, đáp án làm mờ trước login và gợi ý luyện lại.",
      primaryCta: "Xem đáp án",
      secondaryCta: "Về trang SGK",
      sections: [],
    });
  }

  return withDefaults(slug, {
    kind: "grade",
    eyebrow: "Not found",
    title: "Không tìm thấy trang",
    description: "Route này không thuộc academic structure hiện tại.",
    primaryCta: "Về lớp 12",
    secondaryCta: "Về trang chủ",
    sections: [],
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
  ["lop-10", "toan"],
  ["lop-11", "toan"],
  ["lop-12", "toan"],
  ["lop-12", "toan", "sgk-kntt-tap-1"],
  ["lop-12", "toan", "sgk-kntt-tap-1", "chuong-1"],
  ["lop-12", "toan", "sgk-kntt-tap-1", "chuong-1", "bai-1"],
  ["lop-12", "toan", "sgk-kntt-tap-1", "chuong-1", "bai-1", "trang-1"],
  ["lop-12", "toan", "sgk-kntt-tap-1", "chuong-1", "bai-1", "trang-1", "cau-1"],
  ["lop-12", "ngu-van", "sgk-kntt-tap-1"],
  ["lop-12", "tieng-anh", "sgk-gs-tap-1"],
  ["lop-12", "vat-li", "sgk-kntt-tap-1"],
  ["lop-12", "hoa-hoc", "sgk-kntt-tap-1"],
  ["lop-12", "sinh-hoc", "sgk-kntt-tap-1"],
  ["lop-12", "lich-su", "sgk-kntt-tap-1"],
  ["lop-12", "dia-li", "sgk-kntt-tap-1"],
];
