import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson07: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-07',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}7{課|か} ～について・～を{相手|あいて}にして — {練習|れんしゅう}',
  titleVi: 'Bài 7: Về ~ / Hướng tới đối tượng ~ (Bài tập thực hành)',
  subtitle: '23 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～に関して, ～をめぐって, ～にかけては, ～に対して, ～にこたえて',
  sourcePages: 'Sách tr. 36–37 (PDF tr. 46–47) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l07-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に関して・～に関する」 (Liên quan đến ~ — phạm vi rộng và trang trọng).',
      focusTag: '① ～に関して',
      questions: [
        {
          id: 'skb-l07-1-1',
          number: 1,
          prompt: '{本人|ほんにん}の{了解|りょうかい}がなければ、(___)に{関|かん}してはお{答|こた}えできません。',
          translationVi: 'Nếu không có sự đồng ý của đương sự, chúng tôi không thể trả lời các vấn đề liên quan đến thông tin cá nhân.',
          correctKey: 'b',
          grammarPoint: 'N（khái niệm/chủ đề rộng）＋に関して',
          explanationVi:
            '「～に関して」 đi với **danh từ mang tính khái quát, rộng lớn** (như 個人情報 — thông tin cá nhân nói chung), KHÔNG đi với câu nghi vấn (今年何歳か) hay một mục thông tin quá cụ thể đơn lẻ (メールアドレス — thường dùng 「について」).',
          options: [
            { key: 'a', text: '{今年何歳|ことしなんさい}か', noteVi: 'Sai kết nối: 「に関して」 chỉ đi sau Danh từ, không đi sau mệnh đề câu hỏi.' },
            { key: 'b', text: '{個人情報|こじんじょうほう}', noteVi: 'Đúng: Danh từ khái quát, phạm vi rộng và trang trọng.' },
            { key: 'c', text: 'メールアドレス', noteVi: 'Không tự nhiên: Quá cụ thể, hẹp; 「に関して」 dùng cho phạm vi rộng.' },
          ],
        },
        {
          id: 'skb-l07-1-2',
          number: 2,
          prompt: 'ここには{日本語能力試験|にほんごのうりょくしけん}(___)ことが{詳|くわ}しく{書|か}いてある。',
          translationVi: 'Ở đây có viết rất chi tiết những điều liên quan đến kỳ thi Năng lực tiếng Nhật.',
          correctKey: 'b',
          grammarPoint: 'N＋に関する＋N (bổ nghĩa cho danh từ)',
          explanationVi:
            'Trước danh từ 「こと」, mẫu này bắt buộc phải biến đổi thành dạng định ngữ 「に関する」. 「に関して」 dùng bổ nghĩa cho động từ, còn 「に関している」 không tồn tại dạng này.',
          options: [
            { key: 'a', text: 'に{関|かん}して', noteVi: 'Sai kết nối: Không bổ nghĩa trực tiếp cho danh từ 「こと」.' },
            { key: 'b', text: 'に{関|かん}する', noteVi: 'Đúng: Dạng bổ nghĩa danh từ 「～に関する＋N」.' },
            { key: 'c', text: 'に{関|かん}している', noteVi: 'Sai ngữ pháp: Không chia dạng ている.' },
          ],
        },
        {
          id: 'skb-l07-1-3',
          number: 3,
          prompt: 'わたしはこの{地域|ちいき}の{植物|しょくぶつ}に{関|かん}して(___)。',
          translationVi: 'Tôi đã thử tìm hiểu qua sách về các loài thực vật của khu vực này.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～に関して là động từ tri nhận/nghiên cứu/truyền đạt',
          explanationVi:
            'Sau 「～に関して」 phải là động từ mang tính nghiên cứu, tìm hiểu, nói, viết, hỏi (như 本で調べてみた). Không dùng cho hành động tác động trực tiếp lên vật thể như chăm sóc (世話をしている) hay chụp ảnh (写真に撮っている).',
          options: [
            { key: 'a', text: '{本|ほん}で{調|しら}べてみた', noteVi: 'Đúng: Hành động tìm hiểu/nghiên cứu thông tin liên quan.' },
            { key: 'b', text: '{世話|せわ}をしている', noteVi: 'Sai: Hành động chăm sóc trực tiếp, phải dùng 「の」.' },
            { key: 'c', text: '{写真|しゃしん}に{撮|と}っている', noteVi: 'Sai: Tác động trực tiếp lên đối tượng, phải dùng 「を」.' },
          ],
        },
        {
          id: 'skb-l07-1-4',
          number: 4,
          prompt: '{選挙結果|せんきょけっか}に{関|かん}する(___)。',
          translationVi: 'Tôi muốn xem dữ liệu liên quan đến kết quả bầu cử.',
          correctKey: 'a',
          grammarPoint: '～に関する＋Danh từ ngay phía sau',
          explanationVi:
            'Sau 「に関する」 bắt buộc phải là một **Danh từ** trực tiếp ngay sau nó (データを見たい). Câu b (何か〜) và c (インターネットで〜) không bắt đầu bằng danh từ được bổ nghĩa trực tiếp (nếu muốn dùng b hoặc c thì phải đổi thành 「に関して」).',
          options: [
            { key: 'a', text: 'データを{見|み}たい', noteVi: 'Đúng: Danh từ 「データ」 đứng ngay sau 「に関する」.' },
            { key: 'b', text: '{何|なに}か{意見|いけん}はありませんか', noteVi: 'Sai kết nối: Nếu dùng câu này phải là 「に関して」.' },
            { key: 'c', text: 'インターネットで{調|しら}べた', noteVi: 'Sai kết nối: Không bổ nghĩa trực tiếp cho danh từ 「インターネット」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l07-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～をめぐって」 (Xoay quanh một vấn đề có nhiều ý kiến tranh cãi/đối lập).',
      focusTag: '② ～をめぐって',
      questions: [
        {
          id: 'skb-l07-2-1',
          number: 1,
          prompt: '(___){子供|こども}の{教育問題|きょういくもんだい}をめぐっていろいろと{議論|ぎろん}した。',
          translationVi: 'Chúng tôi đã thảo luận nhiều điều xoay quanh vấn đề giáo dục trẻ em.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ của ～をめぐって phải là nhiều người / nhiều phía',
          explanationVi:
            '「～をめぐって」 diễn tả sự tranh luận, thảo luận, đối lập giữa **nhiều người/nhiều bên** xoay quanh một chủ đề. Do đó chủ ngữ phải là số nhiều 「わたしたちは」, không thể là một cá nhân đơn lẻ (わたしは, 父は).',
          options: [
            { key: 'a', text: 'わたしは', noteVi: 'Sai: Một cá nhân không thể tự thảo luận/tranh cãi.' },
            { key: 'b', text: 'わたしたちは', noteVi: 'Đúng: Số nhiều, phù hợp với 「議論した」.' },
            { key: 'c', text: '{父|ちち}は', noteVi: 'Sai: Chỉ một cá nhân đơn lẻ.' },
          ],
        },
        {
          id: 'skb-l07-2-2',
          number: 2,
          prompt: '{旅行|りょこう}のスケジュールをめぐって(___)。',
          translationVi: 'Ý kiến của các thành viên đã bị chia rẽ xoay quanh lịch trình chuyến du lịch.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～をめぐって là sự đối lập, tranh luận, chia rẽ ý kiến',
          explanationVi:
            'Sau 「～をめぐって」 phải là hành động mang tính tranh luận, đối lập, nhiều ý kiến khác nhau (メンバーの意見が割れた — ý kiến các thành viên bị chia rẽ). Không dùng cho việc giải thích đơn thuần (a) hay ghi chép trên giấy (b).',
          options: [
            { key: 'a', text: 'ご{説明|せつめい}いたします', noteVi: 'Sai: Giải thích một chiều, phải dùng 「について」.' },
            { key: 'b', text: 'このプリントに{書|か}いてある', noteVi: 'Sai: Mô tả nội dung giấy in, không có tranh luận.' },
            { key: 'c', text: 'メンバーの{意見|いけん}が{割|わ}れた', noteVi: 'Đúng: Có sự chia rẽ/đối lập ý kiến giữa nhiều người.' },
          ],
        },
        {
          id: 'skb-l07-2-3',
          number: 3,
          prompt: '{新年度|しんねんど}の{予算案|よさんあん}をめぐって(___)。',
          translationVi: 'Sự đối lập vẫn đang tiếp diễn xoay quanh dự thảo ngân sách năm tài khóa mới.',
          correctKey: 'c',
          grammarPoint: '～をめぐって＋対立・争い・論争 (sự đối lập, tranh chấp)',
          explanationVi:
            '「対立はまだ続いている」 (sự đối lập vẫn tiếp diễn) thể hiện rõ nét nhất sự xung đột giữa nhiều phía xung quanh dự thảo ngân sách. Câu a (không quan tâm) và câu b (nhận nhiều câu hỏi) đều thiếu yếu tố đối lập/tranh cãi đa chiều điển hình của 「をめぐって」.',
          options: [
            { key: 'a', text: '{国民|こくみん}はあまり{関心|かんしん}がない', noteVi: 'Sai: Không có sự tranh luận/đối lập (thường dùng 「に対して」/「に」).' },
            { key: 'b', text: '{首相|しゅしょう}は{多|おお}くの{質問|しつもん}を{受|う}けた', noteVi: 'Không chuẩn bằng c: Hỏi đáp một chiều dùng 「について／に関して」 tự nhiên hơn.' },
            { key: 'c', text: '{対立|たいりつ}はまだ{続|つづ}いている', noteVi: 'Đúng: Sự đối lập trực diện xoay quanh vấn đề nóng.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l07-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にかけては」 (Riêng về lĩnh vực/năng lực ~ thì nổi trội, không ai bằng).',
      focusTag: '③ ～にかけては',
      questions: [
        {
          id: 'skb-l07-3-1',
          number: 1,
          prompt: '{父|ちち}は(___)にかけては{親戚|しんせき}の{中|なか}で{一番|いちばん}だ。',
          translationVi: 'Bố tôi mà nói riêng về tài ăn nói khéo léo thì đứng số một trong họ hàng.',
          correctKey: 'b',
          grammarPoint: 'N（năng lực, kỹ năng, lĩnh vực）＋にかけては',
          explanationVi:
            'Trước 「にかけては」 phải là **năng lực, kỹ năng hoặc lĩnh vực thể hiện tài năng/ưu điểm** (như 話のうまさ — sự khéo ăn nói). Không dùng với đặc điểm thể chất thuần túy (背の高さ) hay tuổi tác (年齢).',
          options: [
            { key: 'a', text: '{背|せ}の{高|たか}さ', noteVi: 'Sai: Chỉ đặc điểm hình thể, không phải năng lực/tài năng.' },
            { key: 'b', text: '{話|はなし}のうまさ', noteVi: 'Đúng: Năng lực/tài khéo ăn nói.' },
            { key: 'c', text: '{年齢|ねんれい}', noteVi: 'Sai: Tuổi tác không phải lĩnh vực năng lực.' },
          ],
        },
        {
          id: 'skb-l07-3-2',
          number: 2,
          prompt: '{花子|はなこ}は(___)にかけてはすごい{腕|うで}を{持|も}っている。',
          translationVi: 'Hanako mà nói về nấu ăn thì có tay nghề cực kỳ xuất sắc.',
          correctKey: 'a',
          grammarPoint: '料理にかけてはすごい腕を持っている',
          explanationVi:
            '「すごい腕を持っている」 (có tay nghề cừ khôi) chỉ đi được với kỹ năng thực hành như 「料理」 (nấu ăn). 「読書」 là sở thích đọc sách (không nói có tay nghề), còn 「おいしいもの」 là đồ vật chứ không phải kỹ năng.',
          options: [
            { key: 'a', text: '{料理|りょうり}', noteVi: 'Đúng: Kỹ năng nấu nướng khớp hoàn toàn với 「腕を持っている」.' },
            { key: 'b', text: '{読書|どくしょ}', noteVi: 'Sai: Đọc sách không đi với 「腕を持っている」.' },
            { key: 'c', text: 'おいしいもの', noteVi: 'Sai: Chỉ đồ ăn chứ không phải kỹ năng/lĩnh vực.' },
          ],
        },
        {
          id: 'skb-l07-3-3',
          number: 3,
          prompt: 'わたしは{足|あし}の{速|はや}さにかけては(___)。',
          translationVi: 'Riêng về tốc độ chạy thì tôi không thua kém bất kỳ ai.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～にかけては phải là đánh giá cực kỳ cao/nổi trội',
          explanationVi:
            'Sau 「～にかけては」 phải là câu đánh giá **rất cao, xuất sắc vượt trội** (như だれにも負けない — không thua ai). Không dùng đánh giá tiêu cực (全くダメだ) hay mức trung bình yếu (速いほうだ — thuộc loại nhanh).',
          options: [
            { key: 'a', text: '{全|まった}くだめだ', noteVi: 'Sai: Không dùng cho đánh giá tiêu cực/kém cỏi.' },
            { key: 'b', text: '{速|はや}いほうだ', noteVi: 'Sai: Đánh giá quá khiêm tốn/nhẹ, không đủ độ xuất sắc.' },
            { key: 'c', text: 'だれにも{負|ま}けない', noteVi: 'Đúng: Khẳng định vượt trội, cực kỳ tự tin.' },
          ],
        },
        {
          id: 'skb-l07-3-4',
          number: 4,
          prompt: 'うちの{子|こ}は{魚|さかな}のことにかけては(___)。',
          translationVi: 'Con nhà tôi riêng về kiến thức các loài cá thì có thể nói là giỏi như tiến sĩ vậy.',
          correctKey: 'a',
          grammarPoint: '～にかけては＋đánh giá cực cao (博士と言ってもいいくらいだ)',
          explanationVi:
            'Tương tự câu 3, vế sau của 「にかけては」 phải thể hiện trình độ xuất sắc vượt trội (博士と言ってもいいくらいだ — giỏi đến mức có thể gọi là tiến sĩ). Câu b (không quan tâm) sai nghĩa hoàn toàn, câu c (khá thích) chỉ nói về sở thích ở mức độ vừa phải chứ không phải năng lực xuất chúng.',
          options: [
            { key: 'a', text: '{博士|はかせ}と{言|い}ってもいいくらいだ', noteVi: 'Đúng: Đánh giá trình độ hiểu biết ở mức cực cao.' },
            { key: 'b', text: 'あまり{関心|かんしん}がないようだ', noteVi: 'Sai: Phủ định/tiêu cực.' },
            { key: 'c', text: 'かなり{好|す}きらしい', noteVi: 'Sai: Chỉ sở thích thông thường, không phải đánh giá xuất sắc.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l07-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に対して」 (A: Đối với đối tượng ~ / B: Trái ngược với ~).',
      focusTag: '④ ～に対して',
      questions: [
        {
          id: 'skb-l07-4-1',
          number: 1,
          prompt: '{外国人|がいこくじん}に{対|たい}してこの{国|くに}は(___)。',
          translationVi: 'Đất nước này có những chính sách hỗ trợ như thế nào đối với người nước ngoài?',
          correctKey: 'b',
          grammarPoint: 'Aに対して＋hành động/thái độ hướng trực tiếp về phía A',
          explanationVi:
            'Chủ ngữ là 「この国は」, hướng tới đối tượng 「外国人に対して」, nên vị ngữ phải là **hành động/chính sách của đất nước tác động lên người nước ngoài** (どんなサポートをするのか). Câu a (dễ sống) và c (đất nước đáng mơ ước) là cảm nhận từ phía người nước ngoài (khi đó phải dùng 「外国人にとって」).',
          options: [
            { key: 'a', text: '{暮|く}らしやすいか', noteVi: 'Sai: Cảm nhận từ lập trường người nước ngoài (phải dùng にとって).' },
            { key: 'b', text: 'どんなサポートをするのか', noteVi: 'Đúng: Hành động/chính sách hướng tới đối tượng người nước ngoài.' },
            { key: 'c', text: '{憧|あこが}れの{国|くに}なのか', noteVi: 'Sai: Đánh giá từ phía người nước ngoài (phải dùng にとって).' },
          ],
        },
        {
          id: 'skb-l07-4-2',
          number: 2,
          prompt: '{田中|たなか}さんはわたしに{対|たい}して(___)。',
          translationVi: 'Chị Tanaka đặc biệt đối xử rất tốt bụng với tôi.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ (田中さん) ＋ Đối tượng (わたしに対して) ＋ thái độ/cách đối xử',
          explanationVi:
            'Chủ ngữ là 「田中さんは」, nên vế sau phải diễn tả hành động/thái độ của chị Tanaka hướng về tôi: 「特別に親切にしてくれる」. Câu a và b lại là nhận xét từ phía tôi nhìn sang chị Tanaka (khi đó phải nói 「わたしにとって」).',
          options: [
            { key: 'a', text: 'お{姉|ねえ}さんのような{人|ひと}だ', noteVi: 'Sai: Đánh giá từ phía "tôi" (dùng わたしにとって).' },
            { key: 'b', text: '{最|もっと}も{信頼|しんらい}できる', noteVi: 'Sai: Cảm nhận từ phía "tôi" (dùng わたしにとって).' },
            { key: 'c', text: '{特別|とくべつ}に{親切|しんせつ}にしてくれる', noteVi: 'Đúng: Thái độ/hành động của chị Tanaka hướng trực tiếp tới tôi.' },
          ],
        },
        {
          id: 'skb-l07-4-3',
          number: 3,
          prompt: 'A{校|こう}は(___)に{対|たい}して、B{校|こう}は{文化施設|ぶんかしせつ}をたくさん{持|も}っている。',
          translationVi: 'Trái ngược với trường A có cơ sở vật chất thể thao tốt, trường B lại có rất nhiều cơ sở văn hóa.',
          correctKey: 'b',
          grammarPoint: 'Thể thông thường＋の＋に対して (so sánh đối lập hai vế)',
          explanationVi:
            'Khi nối hai mệnh đề mang nghĩa đối chiếu/trái ngược bằng 「～に対して」, mệnh đề phía trước bắt buộc phải danh từ hóa bằng 「の」: 「スポーツ施設がいいのに対して」.',
          options: [
            { key: 'a', text: 'スポーツ{施設|しせつ}がいい', noteVi: 'Sai kết nối: Thiếu 「の」 trước 「に対して」.' },
            { key: 'b', text: 'スポーツ{施設|しせつ}がいいの', noteVi: 'Đúng: Mệnh đề + の + に対して (so sánh tương phản).' },
            { key: 'c', text: 'スポーツ{施設|しせつ}の{良|よ}さ', noteVi: 'Sai cấu trúc: Không khớp với chủ ngữ 「A校は」.' },
          ],
        },
        {
          id: 'skb-l07-4-4',
          number: 4,
          prompt: '{昨年|さくねん}、6{月|がつ}は{雨量|うりょう}が{多|おお}かったのに{対|たい}して、(___)。',
          translationVi: 'Năm ngoái, trái ngược với tháng 6 có lượng mưa nhiều, tháng 5 lại ít mưa.',
          correctKey: 'a',
          grammarPoint: '～のに対して: hai vế phải có sự khác biệt/tương phản rõ rệt',
          explanationVi:
            '「～のに対して」 dùng để đối chiếu hai sự việc **khác biệt rõ rệt / trái ngược nhau**. Vế trước là 「雨量が多かった」 (nhiều mưa), nên vế sau phải là 「少なかった」 (ít mưa) → 「5月は少なかった」. Câu b và c đều là 「多かった」 (cùng nhiều) nên không tạo sự tương phản.',
          options: [
            { key: 'a', text: '5{月|がつ}は{少|すく}なかった', noteVi: 'Đúng: Tương phản rõ rệt giữa "nhiều" và "ít".' },
            { key: 'b', text: '3{月|がつ}も{多|おお}かった', noteVi: 'Sai: Cùng giống nhau, không có sự đối lập.' },
            { key: 'c', text: '9{月|がつ}は{少|すこ}し{多|おお}かった', noteVi: 'Sai: Vẫn là nhiều, không tạo tương phản rõ rệt.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l07-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にこたえて」 (Đáp lại sự kỳ vọng, yêu cầu, mong muốn, tràng pháo tay...).',
      focusTag: '⑤ ～にこたえて',
      questions: [
        {
          id: 'skb-l07-5-1',
          number: 1,
          prompt: '{皆様|みなさま}の(___)にこたえて{精|せい}いっぱい{頑張|がんば}ります。',
          translationVi: 'Để đáp lại sự kỳ vọng của quý vị, tôi sẽ cố gắng hết sức mình.',
          correctKey: 'a',
          grammarPoint: '期待・要望・希望・アンコール＋にこたえて',
          explanationVi:
            '「～にこたえて」 chỉ đi với một số danh từ cố định mang nghĩa mong đợi/yêu cầu/cổ vũ như 「期待 (kỳ vọng), 要望 (yêu cầu), 希望 (hy vọng), アンコール (yêu cầu diễn thêm), 声援 (tiếng cổ vũ)」. Không đi với 「満足」 (sự hài lòng) hay 「不満」 (sự bất mãn).',
          options: [
            { key: 'a', text: 'ご{期待|きたい}', noteVi: 'Đúng: 「期待にこたえる」 (đáp lại sự kỳ vọng) là cụm cố định chuẩn.' },
            { key: 'b', text: 'ご{満足|まんぞく}', noteVi: 'Sai kết hợp từ: Không nói 「満足にこたえる」.' },
            { key: 'c', text: 'ご{不満|ふまん}', noteVi: 'Sai kết hợp từ: Không đi với 「不満」.' },
          ],
        },
        {
          id: 'skb-l07-5-2',
          number: 2,
          prompt: '{市|し}では{市民|しみん}の{要求|ようきゅう}にこたえて(___)。',
          translationVi: 'Đáp lại yêu cầu của người dân, thành phố đã tăng thêm số nhà trẻ.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～にこたえて phải là động từ hành động có chủ ý của chủ thể',
          explanationVi:
            'Chủ thể 「市では」 thực hiện một hành động có chủ đích để đáp ứng yêu cầu của người dân → phải là tha động từ có ý chí 「保育所を増やした」 (tăng thêm nhà trẻ). Câu a là tính từ trạng thái, câu b là tự động từ 「できた」 (không khớp với chủ thể hành động 「市では」).',
          options: [
            { key: 'a', text: '{商店街|しょうてんがい}が{明|あか}るい', noteVi: 'Sai: Câu tính từ mô tả trạng thái, không phải hành động đáp ứng.' },
            { key: 'b', text: '{公園|こうえん}ができた', noteVi: 'Sai: Tự động từ, không khớp với chủ thể hành động 「市では」.' },
            { key: 'c', text: '{保育所|ほいくじょ}を{増|ふ}やした', noteVi: 'Đúng: Hành động cụ thể có chủ đích để đáp ứng yêu cầu.' },
          ],
        },
        {
          id: 'skb-l07-5-3',
          number: 3,
          prompt: '{歴史的|れきしてき}な{大記録|だいきろく}を{作|つく}った{斉藤選手|さいとうせんしゅ}は、{祝福|しゅくふく}の{拍手|はくしゅ}にこたえて(___)。',
          translationVi: 'Tuyển thủ Saito, người vừa lập kỷ lục lịch sử, đã cởi mũ và cúi chào nhẹ để đáp lại tràng pháo tay chúc mừng.',
          correctKey: 'a',
          grammarPoint: '祝福の拍手にこたえて＋hành động đáp lễ phù hợp ngữ cảnh',
          explanationVi:
            'Đáp lại tràng pháo tay chúc mừng của khán giả là hành động đáp lễ 「帽子をとって軽くおじぎをした」 (cởi mũ cúi chào nhẹ). 「返事をした」 (trả lời to) dùng cho lời gọi/hỏi chứ không dùng cho tiếng vỗ tay; câu c là mô tả trạng thái chứ không phải động từ hành động.',
          options: [
            { key: 'a', text: '{帽子|ぼうし}をとって{軽|かる}くおじぎをした', noteVi: 'Đúng: Hành động đáp lễ tự nhiên trước tràng pháo tay.' },
            { key: 'b', text: '{大|おお}きな{声|こえ}で{返事|へんじ}をした', noteVi: 'Sai logic: Không ai "trả lời" lại tiếng vỗ tay.' },
            { key: 'c', text: 'とても{満足|まんぞく}した{様子|ようす}だった', noteVi: 'Sai: Câu mô tả trạng thái, không phải hành động đáp lại.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l07-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 7 (và phân biệt với ～にとって).',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l07-6-1',
          number: 1,
          prompt: 'この{問題|もんだい}はわたし(___){難|むずか}しい。',
          translationVi: 'Vấn đề/bài toán này đối với tôi thì khó.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～にとって (đánh giá từ lập trường) vs ～に対して (hành động/thái độ hướng tới)',
          explanationVi:
            'Đứng từ lập trường của tôi để đánh giá mức độ (khó, dễ, quan trọng...) phải dùng 「わたしにとって」. Không dùng 「に対して」 (hành động/thái độ hướng về) hay 「に関して」 (liên quan về mặt chủ đề).',
          options: [
            { key: 'a', text: 'に{対|たい}して', noteVi: 'Sai: Không dùng để đánh giá từ lập trường của ai đó.' },
            { key: 'b', text: 'に{関|かん}して', noteVi: 'Sai: Mang nghĩa "liên quan đến chủ đề".' },
            { key: 'c', text: 'にとって', noteVi: 'Đúng: Đánh giá từ lập trường của người nói (đối với tôi).' },
          ],
        },
        {
          id: 'skb-l07-6-2',
          number: 2,
          prompt: '{所長|しょちょう}は{今回|こんかい}の{事件|じけん}(___)どう{責任|せきにん}をとるつもりなのか。',
          translationVi: 'Giám đốc viện định chịu trách nhiệm như thế nào đối với vụ việc lần này đây?',
          correctKey: 'b',
          grammarPoint: '問題・事件に対して＋hành động/thái độ trực tiếp (責任をとる)',
          explanationVi:
            'Chịu trách nhiệm trực tiếp đối với một sự cố/vụ việc là thái độ/hành động hướng trực tiếp vào đối tượng đó → dùng 「に対して」. 「をめぐって」 dùng cho tranh luận nhiều phía, còn 「にこたえて」 chỉ đi với kỳ vọng/yêu cầu.',
          options: [
            { key: 'a', text: 'をめぐって', noteVi: 'Sai: Chủ ngữ chỉ có 1 người (所長), không phải tranh luận đa chiều.' },
            { key: 'b', text: 'に{対|たい}して', noteVi: 'Đúng: Thái độ/trách nhiệm hướng trực tiếp về vụ việc.' },
            { key: 'c', text: 'にこたえて', noteVi: 'Sai: Không dùng với 「事件」 (vụ việc).' },
          ],
        },
        {
          id: 'skb-l07-6-3',
          number: 3,
          prompt: 'エンジンの{開発|かいはつ}(___)、{日本|にほん}ではN{社|しゃ}が{一番進|いちばんすす}んでいると{思|おも}う。',
          translationVi: 'Riêng về lĩnh vực phát triển động cơ thì tôi nghĩ ở Nhật Bản công ty N là tiên tiến nhất.',
          correctKey: 'c',
          grammarPoint: 'N（lĩnh vực năng lực）＋にかけては＋đánh giá số một',
          explanationVi:
            'Vế sau đánh giá cực cao ở một lĩnh vực kỹ thuật chuyên biệt (N社が一番進んでいる) → mẫu chuẩn là 「にかけては」.',
          options: [
            { key: 'a', text: 'に{対|たい}しては', noteVi: 'Sai nghĩa: Không phải hành động hướng tới hay đối lập.' },
            { key: 'b', text: 'にこたえては', noteVi: 'Sai nghĩa và cách dùng.' },
            { key: 'c', text: 'にかけては', noteVi: 'Đúng: Riêng về lĩnh vực kỹ thuật này thì là số một.' },
          ],
        },
        {
          id: 'skb-l07-6-4',
          number: 4,
          prompt: '{今回|こんかい}の{選挙|せんきょ}では、{環境税|かんきょうぜい}(___){候補者|こうほしゃ}たちの{意見|いけん}が{対立|たいりつ}している。',
          translationVi: 'Trong cuộc bầu cử lần này, ý kiến của các ứng cử viên đang đối lập nhau xoay quanh vấn đề thuế môi trường.',
          correctKey: 'b',
          grammarPoint: 'N＋をめぐって＋意見が対立している',
          explanationVi:
            'Từ khóa kinh điển 「候補者たちの意見が対立している」 (ý kiến của nhiều ứng cử viên đối lập nhau) → chọn ngay 「をめぐって」.',
          options: [
            { key: 'a', text: 'に{対|たい}して', noteVi: 'Chưa sát bằng b: Khi có sự đối lập đa chiều xoay quanh một chủ đề, dùng 「をめぐって」.' },
            { key: 'b', text: 'をめぐって', noteVi: 'Đúng: Xoay quanh thuế môi trường có sự tranh cãi/đối lập.' },
            { key: 'c', text: 'にこたえて', noteVi: 'Sai nghĩa hoàn toàn.' },
          ],
        },
        {
          id: 'skb-l07-6-5',
          number: 5,
          prompt: '{政治問題|せいじもんだい}(___){若|わか}い{人|ひと}たちはあまり{興味|きょうみ}がないようだ。',
          translationVi: 'Dường như giới trẻ không mấy hứng thú với các vấn đề chính trị.',
          correctKey: 'a',
          grammarPoint: 'N（chủ đề rộng）＋に関して＋興味がある／ない',
          explanationVi:
            'Nói về mức độ quan tâm/hứng thú đối với một chủ đề rộng lớn (政治問題 — các vấn đề chính trị) → dùng 「に関して」. 「にかけて」 không đi với đánh giá phủ định/thiếu hứng thú, còn 「をめぐって」 đòi hỏi sự tranh luận/đối lập chứ không phải "không quan tâm".',
          options: [
            { key: 'a', text: 'に{関|かん}して', noteVi: 'Đúng: Chủ đề rộng + 興味がない.' },
            { key: 'b', text: 'にかけて', noteVi: 'Sai nghĩa và sai dạng (thiếu は, lại đi với phủ định).' },
            { key: 'c', text: 'をめぐって', noteVi: 'Sai: Không có sự tranh cãi hay đối lập.' },
          ],
        },
      ],
    },
  ],
};
