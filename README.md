# JLPT N2 Study Studio

Ứng dụng web luyện thi JLPT N2 chuyên sâu, số hóa trực tiếp từ **4 bộ sách kinh điển** với **2.114 câu hỏi** và **107 bài đọc hiểu** đã được kiểm tra tính toàn vẹn dữ liệu:

| Bộ sách | Nội dung đã số hóa | Quy mô |
| :--- | :--- | :--- |
| **Mimi Kara Oboeru N2 Goi** (Từ vựng) | Đủ **13/13 Unit + まとめ 1** (toàn bộ 11/11 bộ `練習問題 II` + trọn bộ `練習問題 I` cho Unit 03, 05, 06) | **377 câu** (14 bộ bài) |
| **Shin Kanzen Master N2 Bunpou** (Ngữ pháp) | **100% Phần 1** (26 bài `練習` + 5 đề tổng hợp `問題`), **Phần 2** (36 câu dấu sao `★`), **Phần 3** (12 bài ngữ pháp đoạn văn) và **2 Đề thi thử (`模擬試験`)** | **1.109 câu** (36 bộ bài) |
| **Shin Kanzen Master N2 Dokkai** (Đọc hiểu) | **Phần 1** (10 kỹ năng đọc), **Phần 2** (Quảng cáo, Thông báo, Hướng dẫn, Bảng biểu), **Phần 3** (`内容理解`, `主張理解`, `統合理解`, `情報検索`) và **Đề thi thử (`模擬試験`)** | **107 bài đọc · 150 câu** (17 chuyên đề) |
| **Kanji Master N2** (Hán tự & Chữ dễ nhầm) | Đủ **18/18 Chương** (`基本編 1–10章` & `挑戦編 11–18章` + `特別な読み方をする漢字`), gồm **Flashcard Hán Việt**, **Mục Kanji giống nhau hay nhầm**, và bài tập `復習` + `アチーブメントテスト` + `クイズ` | **478 câu** (18 chương) |

---

## 1. Cài đặt & Khởi chạy nhanh

### Yêu cầu hệ thống
- **Node.js** phiên bản `18+` (khuyên dùng `20+` hoặc `24+`)
- **Python 3.10+** + `pymupdf` *(chỉ cần khi muốn trích xuất thêm trang từ PDF)*

### Các bước chạy ứng dụng

```bash
# 1. Di chuyển vào thư mục dự án
cd jlpt-n2-studio

# 2. Cài đặt thư viện (chỉ cần chạy lần đầu)
npm install

# 3. Khởi chạy server phát triển
npm run dev
```

Mở trình duyệt tại địa chỉ hiển thị trên terminal (mặc định: **http://localhost:5173/**).

### Các lệnh kiểm tra & build

| Lệnh | Công dụng |
| :--- | :--- |
| `npm run dev` | Chạy web ở chế độ phát triển (tự động reload khi sửa code/dữ liệu) |
| `npm run validate:data` | Kiểm tra toàn bộ 1.636 câu hỏi & 107 bài đọc (không trùng ID, không lỗi cú pháp Furigana `{漢字\|かんじ}`, 100% dẫn chứng đọc hiểu khớp câu gốc) |
| `npm run build` | Kiểm tra kiểu TypeScript (`tsc -b`) và đóng gói bản production vào thư mục `dist/` |
| `npm run preview` | Xem trước bản build production tại local |
| `npm run lint` | Kiểm tra chất lượng code bằng `oxlint` |

---

## 2. Hướng dẫn sử dụng các tính năng học tập

### Thanh công cụ toàn cục (Top Bar)
- **Bật / Tắt Furigana (`ON / OFF`)**: Hiển thị hoặc ẩn phiên âm Hiragana phía trên chữ Hán trên toàn bộ câu hỏi, đáp án và bài đọc hiểu.
- **Đổi cỡ chữ (`Vừa / Lớn`)**: Phóng to chữ tiếng Nhật để đọc thoải mái hơn trên màn hình lớn hoặc khi luyện đọc hiểu dài.
- **Sổ tay Câu sai**: Tự động tổng hợp toàn bộ các câu bạn chọn sai từ cả 3 cuốn sách. Khi làm lại đúng ở đây, câu đó sẽ được gỡ khỏi danh sách câu sai.

### Tủ sách & Mục lục từng cuốn
- Tại **Trang chủ (Tủ sách)**, bạn theo dõi được tổng số câu đã làm, tỷ lệ chính xác và tiến độ riêng của từng cuốn.
- Bấm **Mục lục** để mở danh sách bài học của cuốn sách đó, hỗ trợ:
  - **Tìm kiếm nhanh** theo tên bài, số Unit hoặc mẫu ngữ pháp.
  - **Lọc theo trạng thái**: *Tất cả* · *Chưa xong* · *Đã xong*.

### Chế độ làm bài Từ vựng (Mimi Goi) & Ngữ pháp (Shin Kanzen Bunpou)
- **2 chế độ làm bài**:
  - **Luyện tập (Xem giải ngay)**: Chọn đáp án là hiển thị ngay đúng/sai, dịch nghĩa tiếng Việt, điểm trọng tâm (`grammarPoint`) và giải thích chi tiết từng phương án.
  - **Thi thử (Nộp mới chấm)**: Làm liền mạch toàn bộ bài rồi bấm **Nộp bài & Xem giải thích** ở cuối trang.
- **Bộ lọc câu hỏi trong bài**:
  - **Tất cả / Từng phần (`Phần I`, `Phần 1~5`,...)**: Chuyển nhanh giữa các phần nhỏ trong sách.
  - **Chưa làm**: Chỉ hiển thị những câu bạn chưa trả lời.
  - **Chỉ câu sai**: Lọc nhanh những câu làm sai ngay trong bài đang học.
- **Đánh dấu (Bookmark)**: Bấm biểu tượng dấu trang ở góc phải mỗi câu để lưu lại các câu cần chú ý.
- **Lưu tiến độ tự động**: Toàn bộ câu đã làm, câu sai, bookmark và cài đặt hiển thị (Furigana, cỡ chữ) được tự động lưu vào `localStorage` của trình duyệt (không mất khi tải lại trang).

### Chế độ ôn Đọc hiểu chuyên sâu (Shin Kanzen Dokkai)
Giao diện chia 2 cột song song giúp rèn kỹ năng đọc hiểu N2 bài bản:

- **Cột trái — Văn bản tiếng Nhật**:
  - **Bấm trực tiếp vào từng câu tiếng Nhật** để bật/tắt bản dịch tiếng Việt của riêng câu đó.
  - **Song ngữ từng câu**: Bật/tắt bản dịch tiếng Việt dưới tất cả các câu trong bài.
  - **Nhãn mạch văn**: Hiển thị vai trò của câu/đoạn trong lập luận (VD: *Mở ý*, *Đối chiếu*, *Ý chính*, *Ví dụ*).
  - **Dẫn chứng**: Tự động tô sáng màu xanh các câu trực tiếp chứng minh cho đáp án đúng.
- **Cột phải — 4 tab hỗ trợ ôn tập**:
  1. **Câu hỏi**: Trắc nghiệm, xem giải thích từng phương án và bật highlight dẫn chứng tương ứng bên trái.
  2. **Dịch Full**: Bản dịch tiếng Việt hoàn chỉnh theo từng đoạn + phần **Tóm tắt toàn bài (`全体をまとめる`)**.
  3. **Cấu trúc**: Chủ đề, từ khóa, sơ đồ luồng lập luận (`対比` / `言い換え` / so sánh A–B) và mẹo làm bài (`ポイント`) trích từ sách.
  4. **Từ vựng**: Bảng tổng hợp từ vựng, cách đọc và cấu trúc ngữ pháp N2 trọng tâm xuất hiện trong bài đọc.

---

## 3. Cấu trúc dự án & Bảo trì mở rộng

```text
jlpt-n2-studio/
├── scripts/
│   ├── validate_data.ts          # Kiểm tra toàn vẹn ID, cú pháp Furigana & evidenceSentenceIds
│   └── extract_pdf_pages.py      # Tool Python tách trang PDF thành PNG để đối chiếu
├── src/
│   ├── components/
│   │   ├── common/FuriganaText.tsx
│   │   ├── layout/TopBar.tsx
│   │   ├── quiz/                 # QuestionCard.tsx, QuizSession.tsx
│   │   └── reading/              # DokkaiStudyView.tsx
│   ├── context/StudyContext.tsx  # Quản lý state học tập + localStorage
│   ├── data/
│   │   ├── books.ts              # Sổ đăng ký trung tâm cho 3 bộ sách
│   │   ├── mimi-goi/             # 14 file bài tập Từ vựng
│   │   ├── shinkanzen-bunpou/    # 36 file bài tập Ngữ pháp + Đề thi thử
│   │   ├── shinkanzen-dokkai/    # 17 file chuyên đề Đọc hiểu
│   │   └── kanji-master/         # 18 file chương Kanji Master N2
│   ├── pages/                    # DashboardPage, BookDetailPage, WrongBankPage
│   ├── types/                    # content.ts, progress.ts
│   └── utils/                    # furigana.ts, storage.ts
└── package.json
```

### Quy ước cú pháp nội dung (`src/types/content.ts`)
- **Furigana**: `{漢字|かんじ}` — tự động render thẻ `<ruby>` khi bật Furigana và chỉ hiện chữ Hán khi tắt.
- **Gạch chân từ khóa**: `[[したく]]` hoặc `[[{世話|せわ}]]`.
- **Chỗ trống điền từ**: `(___)`.

Sau khi chỉnh sửa hoặc bổ sung dữ liệu trong `src/data/`, luôn chạy lệnh sau để đảm bảo không có lỗi trước khi build:

```bash
npm run validate:data && npm run build
```
