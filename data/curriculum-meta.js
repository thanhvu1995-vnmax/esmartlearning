"use strict";

const COURSE_META = {
  center: "ESmart-Learning",
  program: "P2A – Get Ready for Starter 1 (Toàn khóa 24 buổi)",
  ageGroup: "8 – 9 tuổi",
  cambridgeTarget: "Pre A1 Starters Digital",
  cefrLevel: "Pre-A1",
  vnFramework: "Dưới Bậc 1 (Khung NLNN Việt Nam)",
  mainTextbook: "Get Ready for Starters (Hello! + Units 1–5)",
  supplementaryBook: "Common English (tr. 1–69)",
  flipbuilderUrl: "https://online.flipbuilder.com/sdtta/rubf/",
  durationPerLesson: 60,
  totalLessons: 24,
  durationNote:
    "Ứng dụng thiết kế trọn vẹn 24 bài học với giáo án chuẩn 60 phút/buổi (Warm-up 6' · Trình bày kiến thức 16' · Luyện tập có hướng dẫn 16' · Thực hành giao tiếp/kỹ năng 16' · Tổng kết & Giao BTVN 6'). Khi dạy ca 90 phút tại trung tâm, GV mở rộng thêm 30' luyện cặp/Common English hoặc trò chơi cuối giờ.",
};

const TERM1_OUTCOMES = {
  phase: "Term 1 (P2A): Hello! + Units 1–5 + Practice & Final Tests",
  level: "Pre-A1",
  vocabTarget: "50–150 từ (animals, home, family, food, clothes, colours, numbers)",
  grammarTarget: "This is… / I am… / There is-are / Where is…? / Have got / Like + N / I'm wearing / a-an / Singular & Plural",
  speaking: [
    "Nói từ đơn, cụm từ và câu đơn đầy đủ (3–5+ từ)",
    "Trả lời câu hỏi đơn giản (What's this? Where is…? How old…?)",
    "Lặp lại theo mẫu của giáo viên & đứng lên đọc đồng thanh",
    "Giới thiệu bản thân và thuyết trình 30–45 giây cuối mỗi Unit",
  ],
  listening: [
    "Nhận diện từ vựng quen thuộc về đồ vật, động vật, gia đình, thức ăn, trang phục",
    "Nghe mô tả vị trí, màu sắc, số lượng và chỉ/đánh dấu đúng tranh",
    "Hiểu mệnh lệnh lớp học đơn giản",
  ],
  reading: [
    "Nhận diện chữ cái A–Z, số đếm 1–20 và mặt chữ từ vựng chủ đề",
    "Nối từ với tranh minh họa và đọc câu đơn phân biệt YES / NO",
    "Hiểu ý nghĩa câu ngắn theo định dạng Cambridge Starters",
  ],
  writing: [
    "Viết từ đơn đúng chính tả (Unscramble & Copy)",
    "Điền từ/mạo từ/số lượng vào chỗ trống có hướng dẫn",
    "Viết câu đơn hoàn chỉnh mô tả tranh",
  ],
};

const COL_F_FOUR_STEPS = [
  {
    step: "Step 1: Introduce vocabulary",
    detailEn: "Introduce vocabulary & colours using songs, real-world facts around us, and reading on bestflashcard.",
    detailVi: "Giới thiệu từ vựng & màu sắc qua bài hát, liên hệ sự vật xung quanh và luyện đọc trực quan trên web bestflashcard.",
  },
  {
    step: "Step 2: Practice Q&A & sentence building",
    detailEn: 'Show pictures and ask Q1 ("What animal/object is this?") & Q2 ("What color is it?") -> combine into "This is a yellow cat."',
    detailVi: 'Hỏi 2 câu tách lẻ trước khi hướng dẫn HS ghép 2 ý thành 1 câu hoàn chỉnh: "This is a yellow cat."',
  },
  {
    step: "Step 3: Practice speaking with patterns",
    detailEn: "Teacher models patterns first (record video if needed), then ask students to STAND UP and repeat after teacher.",
    detailVi: "GV làm mẫu câu chuẩn (có thể quay video mẫu), sau đó yêu cầu cả lớp ĐỨNG LÊN đọc lặp lại rõ ràng.",
  },
  {
    step: "Step 4: Extension & Full Sentences",
    detailEn: "Introduce Exercise 3 (singular/plural nouns) when time allows. Remind students to ALWAYS speak in full sentences.",
    detailVi: "Mở rộng Exercise 3 số ít/số nhiều và luôn nhắc HS trả lời ĐẦY ĐỦ CẢ CÂU, tuyệt đối không nói cụt.",
  },
];

const COMMON_ENGLISH_MAP = [
  { unit: "Unit 1 (L3)", pages: "tr. 1–10", topic: "Mạo từ (When to say a or an) & Exercise 3 Singular/Plural" },
  { unit: "Unit 2 (L7)", pages: "tr. 11–22", topic: "Mạo từ (When to say a or an) mở rộng với đồ vật trong nhà" },
  { unit: "Unit 3 (L12)", pages: "tr. 23–38", topic: "Danh từ (Singular and Plural nouns)" },
  { unit: "Unit 4 (L16)", pages: "tr. 38–54", topic: "Danh từ (Singular and Plural nouns) & danh từ không đếm được" },
  { unit: "Unit 5 (L20)", pages: "tr. 55–69", topic: "Tính từ sở hữu (Possessive Adjectives: my, your, his, her, our, their)" },
];

const PRESENTATION_RUBRIC = [
  { criterion: "1. Content & Vocabulary (Nội dung & Từ vựng)", star3: "Đủ tên, tuổi + mô tả đúng ≥ 3 từ vựng & màu sắc của Unit", star2: "Giới thiệu được bản thân + mô tả 1–2 mục chính", star1: "Chỉ nói được từ đơn lẻ, thiếu ý" },
  { criterion: "2. Grammar & Full Sentences (Ngữ pháp & Câu đầy đủ)", star3: "Dùng đúng mẫu câu trọng tâm & luôn nói ĐỦ CÂU", star2: "Nói câu đơn giản, còn 1–2 lỗi nhỏ", star1: "Hay bỏ chủ ngữ/động từ, nói cụt" },
  { criterion: "3. Pronunciation & Voice (Phát âm & Âm lượng)", star3: "Phát âm rõ âm cuối (/s/, /t/, /z/), nói to tự tin", star2: "Nghe rõ, đôi chỗ hơi ngập ngừng", star1: "Nói quá nhỏ hoặc phát âm chưa rõ" },
  { criterion: "4. Confidence & Eye Contact (Tự tin & Giao tiếp mắt)", star3: "Cười tươi, chỉ vào tranh, nhìn cả lớp khi nói", star2: "Đứng ngay ngắn, có nhìn bạn nhưng còn nhìn giấy", star1: "Còn rụt rè, cần GV nhắc nhiều" },
];

const SYLLABUS_24 = [
  { id: 1, lesson: "Lesson 1", unit: "Hello!", topic: "Names, 1–20, A–Z, Colours, Classroom Objects · My name is… / How old are you?", supp: "Khởi động 4 kỹ năng" },
  { id: 2, lesson: "Lesson 2", unit: "Unit 1 – I love animals", topic: "Vocab: cat, dog, cow, duck, fish, bird, horse, goat, sheep", supp: "Quy trình 4 bước Cột F · bestflashcard" },
  { id: 3, lesson: "Lesson 3", unit: "Unit 1 – I love animals", topic: "Grammar: It’s a/an…, colours, singular/plural", supp: "Mạo từ (a/an) · Common English tr. 1–10" },
  { id: 4, lesson: "Lesson 4", unit: "Unit 1 – I love animals", topic: "4 Skills: Listening, Speaking, Reading (yes/no), Writing (words & numbers)", supp: "Tranh Nông trại chuẩn" },
  { id: 5, lesson: "Lesson 5", unit: "Unit 1 – I love animals", topic: "Presentation: My Favourite Animals", supp: "Phiếu nói + Rubric 12 sao" },
  { id: 6, lesson: "Lesson 6", unit: "Unit 2 – At home", topic: "Vocab: sofa, table, bed, door, window, lamp, cupboard, clock", supp: "Quy trình 4 bước · bestflashcard" },
  { id: 7, lesson: "Lesson 7", unit: "Unit 2 – At home", topic: "Grammar: Where is…? in/on/under/next to/between", supp: "Mạo từ (a/an) · Common English tr. 11–22" },
  { id: 8, lesson: "Lesson 8", unit: "Unit 2 – At home", topic: "4 Skills: Listening (position), Speaking, Reading (picture-based), Writing", supp: "Tranh Phòng khách chuẩn" },
  { id: 9, lesson: "Lesson 9", unit: "Unit 2 – At home", topic: "Presentation: My Dream Room", supp: "Phiếu nói + Rubric 12 sao" },
  { id: 10, lesson: "Lesson 10", unit: "Practice Test", topic: "Practice full test 1, 2 (Units 1–2 Review)", supp: "Flipbuilder (rubf)" },
  { id: 11, lesson: "Lesson 11", unit: "Unit 3 – Family and friends", topic: "Vocab: mother, father, sister, brother, grandparents, baby", supp: "Quy trình 4 bước · Gia đình" },
  { id: 12, lesson: "Lesson 12", unit: "Unit 3 – Family and friends", topic: "Grammar: This is my…, He/She is…, How old is…?", supp: "Danh từ số ít/nhiều · Common English tr. 23–38" },
  { id: 13, lesson: "Lesson 13", unit: "Unit 3 – Family and friends", topic: "4 Skills: Listening (family info), Speaking, Reading, Writing", supp: "Tranh Gia đình chuẩn" },
  { id: 14, lesson: "Lesson 14", unit: "Unit 3 – Family and friends", topic: "Presentation: My Lovely Family", supp: "Phiếu nói + Rubric 12 sao" },
  { id: 15, lesson: "Lesson 15", unit: "Unit 4 – Food", topic: "Vocab: banana, apple, mango, rice, bread, beans, fish", supp: "Quy trình 4 bước · Đồ ăn" },
  { id: 16, lesson: "Lesson 16", unit: "Unit 4 – Food", topic: "Grammar: I like/don’t like…, Would you like…?", supp: "Danh từ số ít/nhiều · Common English tr. 38–54" },
  { id: 17, lesson: "Lesson 17", unit: "Unit 4 – Food", topic: "4 Skills: Listening (food choice), Speaking, Reading, Writing", supp: "Tranh Bàn ăn picnic chuẩn" },
  { id: 18, lesson: "Lesson 18", unit: "Unit 4 – Food", topic: "Presentation: My Favourite Food", supp: "Phiếu nói + Rubric 12 sao" },
  { id: 19, lesson: "Lesson 19", unit: "Unit 5 – I like clothes", topic: "Vocab: T-shirt, jeans, dress, skirt, shoes, socks, hat", supp: "Quy trình 4 bước · Trang phục" },
  { id: 20, lesson: "Lesson 20", unit: "Unit 5 – I like clothes", topic: "Grammar: I’m wearing…, colours", supp: "Tính từ sở hữu · Common English tr. 55–69" },
  { id: 21, lesson: "Lesson 21", unit: "Unit 5 – I like clothes", topic: "4 Skills: Listening (clothing), Speaking, Reading, Writing", supp: "Tranh Trang phục chuẩn" },
  { id: 22, lesson: "Lesson 22", unit: "Unit 5 – I like clothes", topic: "Presentation: My Cool Outfit", supp: "Phiếu nói + Rubric 12 sao" },
  { id: 23, lesson: "Lesson 23", unit: "Practice Test", topic: "Practice full test 3 (Comprehensive Units 1–5)", supp: "Flipbuilder (rubf)" },
  { id: 24, lesson: "Lesson 24", unit: "Final Test", topic: "Full test 3, 4 & End-of-Term Celebration", supp: "Flipbuilder (rubf)" },
];

module.exports = {
  COURSE_META,
  TERM1_OUTCOMES,
  COL_F_FOUR_STEPS,
  COMMON_ENGLISH_MAP,
  PRESENTATION_RUBRIC,
  SYLLABUS_24,
};
