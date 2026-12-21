(function (global) {
  "use strict";

  const SKILL_MENU = [
    {
      id: "vocab",
      label: "Từ vựng (Vocabulary)",
      icon: "📖",
      status: "active",
      badge: "20 chủ đề · 2.000 từ",
      desc: "Ôn 2.000 từ vựng thuộc 20 chủ đề qua Flashcard câu hỏi đố & Điền từ vào ô trống",
    },
    {
      id: "grammar",
      label: "Ngữ pháp (Grammar)",
      icon: "🧩",
      status: "soon",
      badge: "Sắp ra mắt",
      desc: "Luyện mạo từ a/an, số ít - số nhiều và mẫu câu giao tiếp",
    },
    {
      id: "skills",
      label: "Nghe & Đọc (4 Skills)",
      icon: "🎧",
      status: "soon",
      badge: "Sắp ra mắt",
      desc: "Bài tập nghe hiểu và đọc tranh theo chuẩn Cambridge Starters",
    },
  ];

  const TOPICS = [
    {
      id: "health",
      title: "Sức khỏe",
      titleEn: "Health & Body",
      icon: "🏥",
      level: "100 từ · 10 bài",
      accent: "#DC2626",
      softBg: "#FEE2E2",
      desc: "Cơ thể, triệu chứng, khám bệnh, dinh dưỡng và thói quen sống khỏe.",
    },
    {
      id: "music",
      title: "Âm nhạc",
      titleEn: "Music",
      icon: "🎵",
      level: "100 từ · 10 bài",
      accent: "#9333EA",
      softBg: "#F3E8FF",
      desc: "Nhạc cụ, thể loại nhạc, giai điệu, ca hát và biểu diễn sân khấu.",
    },
    {
      id: "education",
      title: "Giáo dục",
      titleEn: "Education",
      icon: "🎓",
      level: "100 từ · 10 bài",
      accent: "#1E3A8A",
      softBg: "#DBEAFE",
      desc: "Trường học, môn học, đồ dùng học tập, thi cử và kỹ năng học.",
    },
    {
      id: "movies",
      title: "Phim ảnh",
      titleEn: "Movies & Cinema",
      icon: "🎬",
      level: "100 từ · 10 bài",
      accent: "#DB2777",
      softBg: "#FCE7F3",
      desc: "Thể loại phim, rạp chiếu, diễn viên, đạo diễn và hậu trường.",
    },
    {
      id: "sports",
      title: "Thể thao",
      titleEn: "Sports",
      icon: "⚽",
      level: "100 từ · 10 bài",
      accent: "#15803D",
      softBg: "#DCFCE7",
      desc: "Các môn thể thao, dụng cụ, sân thi đấu, giải đấu và vận động.",
    },
    {
      id: "people",
      title: "Con người",
      titleEn: "People & Feelings",
      icon: "👨‍👩‍👧‍👦",
      level: "100 từ · 10 bài",
      accent: "#0D9488",
      softBg: "#CCFBF1",
      desc: "Gia đình, bạn bè, ngoại hình, tính cách, cảm xúc và giao tiếp.",
    },
    {
      id: "jobs",
      title: "Nghề nghiệp",
      titleEn: "Jobs & Careers",
      icon: "💼",
      level: "100 từ · 10 bài",
      accent: "#B45309",
      softBg: "#FEF3C7",
      desc: "Các nghề nghiệp quen thuộc, nơi làm việc, kỹ năng và công việc mơ ước.",
    },
    {
      id: "fashion",
      title: "Thời trang",
      titleEn: "Fashion & Clothes",
      icon: "👗",
      level: "100 từ · 10 bài",
      accent: "#E11D48",
      softBg: "#FFE4E6",
      desc: "Trang phục, giày dép, phụ kiện, chất liệu, họa tiết và mua sắm.",
    },
    {
      id: "transport",
      title: "Giao thông & Du lịch",
      titleEn: "Transportation",
      icon: "🚗",
      level: "100 từ · 10 bài",
      accent: "#0284C7",
      softBg: "#E0F2FE",
      desc: "Phương tiện đi lại, biển báo, đường phố, sân bay và hành trình.",
    },
    {
      id: "weather",
      title: "Thời tiết & Thiên nhiên",
      titleEn: "Weather & Nature",
      icon: "☀️",
      level: "100 từ · 10 bài",
      accent: "#EA580C",
      softBg: "#FFEDD5",
      desc: "Nắng, mưa, gió, bão, bốn mùa, nhiệt độ và hiện tượng tự nhiên.",
    },
    {
      id: "culture",
      title: "Văn hóa & Xã hội",
      titleEn: "Culture & Society",
      icon: "🏛️",
      level: "100 từ · 10 bài",
      accent: "#7C3AED",
      softBg: "#EDE9FE",
      desc: "Phong tục, lễ hội, truyền thống, di sản, cộng đồng và giao lưu văn hóa.",
    },
    {
      id: "geography",
      title: "Địa lý",
      titleEn: "Geography",
      icon: "🌍",
      level: "100 từ · 10 bài",
      accent: "#0F766E",
      softBg: "#CCFBF1",
      desc: "Châu lục, địa hình, sông núi, đại dương, khí hậu, bản đồ và tài nguyên.",
    },
    {
      id: "biology",
      title: "Sinh học",
      titleEn: "Biology",
      icon: "🧬",
      level: "100 từ · 10 bài",
      accent: "#16A34A",
      softBg: "#DCFCE7",
      desc: "Tế bào, thực vật, động vật, hệ sinh thái, di truyền và thế giới tự nhiên.",
    },
    {
      id: "it",
      title: "Công nghệ thông tin",
      titleEn: "Information Technology",
      icon: "💻",
      level: "100 từ · 10 bài",
      accent: "#2563EB",
      softBg: "#DBEAFE",
      desc: "Máy tính, phần mềm, lập trình, mạng Internet, dữ liệu và an toàn thông tin.",
    },
    {
      id: "food",
      title: "Ẩm thực & Nấu ăn",
      titleEn: "Food & Cooking",
      icon: "🍲",
      level: "100 từ · 10 bài",
      accent: "#D97706",
      softBg: "#FEF3C7",
      desc: "Món ăn, nguyên liệu, gia vị, dụng cụ bếp, hương vị và thói quen ăn uống.",
    },
    {
      id: "environment",
      title: "Môi trường & Sinh thái",
      titleEn: "Environment & Ecology",
      icon: "🌱",
      level: "100 từ · 10 bài",
      accent: "#059669",
      softBg: "#D1FAE5",
      desc: "Bảo vệ thiên nhiên, tái chế, năng lượng sạch, ô nhiễm và phát triển bền vững.",
    },
    {
      id: "space",
      title: "Vũ trụ & Thiên văn",
      titleEn: "Space & Astronomy",
      icon: "🚀",
      level: "100 từ · 10 bài",
      accent: "#4338CA",
      softBg: "#E0E7FF",
      desc: "Hành tinh, ngôi sao, hệ Mặt Trời, phi hành gia, tàu vũ trụ và khám phá bầu trời.",
    },
    {
      id: "history",
      title: "Lịch sử",
      titleEn: "History",
      icon: "📜",
      level: "100 từ · 10 bài",
      accent: "#92400E",
      softBg: "#FEF3C7",
      desc: "Thời đại, văn minh cổ đại, nhân vật lịch sử, bảo tàng, di tích và sự kiện.",
    },
    {
      id: "business",
      title: "Kinh doanh & Tài chính",
      titleEn: "Business & Finance",
      icon: "📈",
      level: "100 từ · 10 bài",
      accent: "#0369A1",
      softBg: "#E0F2FE",
      desc: "Mua bán, tiền tệ, ngân hàng, doanh nghiệp, tiếp thị và quản lý chi tiêu.",
    },
    {
      id: "art",
      title: "Nghệ thuật & Thiết kế",
      titleEn: "Art & Design",
      icon: "🎨",
      level: "100 từ · 10 bài",
      accent: "#C026D3",
      softBg: "#FAE8FF",
      desc: "Hội họa, điêu khắc, màu sắc, kiến trúc, nhiếp ảnh và sáng tạo mỹ thuật.",
    },
  ];

  const SYNONYMS = {
    bike: ["bicycle"],
    plane: ["airplane", "aeroplane"],
    truck: ["lorry"],
    motorbike: ["motorcycle"],
    movie: ["film"],
    film: ["movie"],
    soccer: ["football"],
    sneakers: ["trainers"],
    autumn: ["fall"],
    glasses: ["eyeglasses"],
    "table tennis": ["ping-pong", "ping pong"],
    "cell phone": ["mobile phone"],
    wifi: ["wi-fi", "wireless"],
    "wi-fi": ["wifi"],
    email: ["e-mail"],
    website: ["web site", "webpage"],
    webpage: ["web page", "website"],
    cybersecurity: ["cyber security"],
    ecommerce: ["e-commerce"],
    "e-commerce": ["ecommerce"],
    biodiversity: ["bio-diversity"],
    rainforest: ["rain forest"],
    spacecraft: ["spaceship"],
    spaceship: ["spacecraft"],
    watercolor: ["watercolour"],
    color: ["colour"],
    center: ["centre"],
  };

  function computeMissingIndices(word) {
    const letterPositions = [];
    for (let i = 0; i < word.length; i++) {
      if (/[a-zA-Z]/.test(word[i])) {
        letterPositions.push(i);
      }
    }
    if (letterPositions.length <= 1) return [0];
    if (letterPositions.length === 2) return [letterPositions[1]];

    // Keep first letter visible for shorter words (<= 5 letters) for kid-friendliness
    const candidates = letterPositions.length <= 5 ? letterPositions.slice(1) : letterPositions;
    const targetCount = Math.max(
      1,
      Math.min(4, Math.round(letterPositions.length * 0.36))
    );

    const picked = [];
    const step = Math.max(1, Math.floor(candidates.length / targetCount));
    for (let idx = 0; idx < candidates.length && picked.length < targetCount; idx += step) {
      picked.push(candidates[idx]);
    }
    if (picked.length < targetCount) {
      for (let i = candidates.length - 1; i >= 0 && picked.length < targetCount; i--) {
        if (!picked.includes(candidates[i])) picked.push(candidates[i]);
      }
    }
    return picked.sort((a, b) => a - b);
  }

  function loadRawPack(topicId) {
    if (typeof module !== "undefined" && typeof require === "function") {
      try {
        return require("./vocab-packs/" + topicId + ".js");
      } catch {
        return [];
      }
    }
    return (global.IGEM_VOCAB_PACKS && global.IGEM_VOCAB_PACKS[topicId]) || [];
  }

  function buildVocabItems() {
    const all = [];
    for (const topic of TOPICS) {
      const pack = loadRawPack(topic.id);
      pack.forEach((row, index) => {
        const [word, ipa, vi, pos, icon, riddleEn, riddleVi, clozeSentence, clozeVi] = row;
        const slug = String(word)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "_")
          .replace(/^_|_$/g, "");
        const isSvg = typeof icon === "string" && icon.startsWith("svg:");
        const lower = String(word).toLowerCase();
        const extraAccept = SYNONYMS[lower] || [];
        all.push({
          id: `${topic.id}_${index + 1}_${slug}`,
          topic: topic.id,
          setNum: Math.floor(index / 10) + 1,
          word,
          accept: [word, ...extraAccept],
          ipa,
          vi,
          pos,
          svgKey: isSvg ? icon.slice(4) : "",
          emoji: isSvg ? "" : icon,
          riddleEn,
          riddleVi,
          clozeSentence,
          clozeVi,
          sentence: String(clozeSentence).replace("___", word),
          sentenceVi: String(clozeVi).replace("___", vi),
          missingIndices: computeMissingIndices(word),
        });
      });
    }
    return all;
  }

  const VOCAB_ITEMS = buildVocabItems();

  function getItemsByTopic(topicId, setNum = null) {
    let list =
      !topicId || topicId === "mixed" || topicId === "all"
        ? VOCAB_ITEMS.slice()
        : VOCAB_ITEMS.filter((it) => it.topic === topicId);
    if (setNum !== null && setNum !== undefined && setNum !== "all") {
      const n = Number(setNum);
      if (n > 0) list = list.filter((it) => it.setNum === n);
    }
    return list;
  }

  function getTopicSets(topicId) {
    const items = getItemsByTopic(topicId);
    const maxSet = items.reduce((m, it) => Math.max(m, it.setNum || 1), 0);
    const sets = [];
    for (let s = 1; s <= maxSet; s++) {
      sets.push({
        setNum: s,
        label: `Bài ${s}`,
        items: items.filter((it) => it.setNum === s),
      });
    }
    return sets;
  }

  const DATA = {
    SKILL_MENU,
    TOPICS,
    VOCAB_ITEMS,
    getItemsByTopic,
    getTopicSets,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = DATA;
  } else {
    global.IGEM_PRACTICE_DATA = DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
