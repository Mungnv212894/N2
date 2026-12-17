import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson22: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-22',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}22{課|か} ～だろうと{思|おも}う — {練習|れんしゅう}',
  titleVi: 'Bài 22: Phán đoán / Suy đoán 「～だろうと思う」 (Bài tập thực hành)',
  subtitle: '24 câu luyện tập 6 mẫu ngữ pháp: ～とみえて／とみえる, ～かねない, ～おそれがある, ～まい／ではあるまいか, ～に違いない／に相違ない, ～にきまっている',
  sourcePages: 'Sách tr. 102–103 (PDF tr. 112–113) · Đáp án tr. 224',
  sections: [
    {
      id: 'skb-l22-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～とみえて・～とみえる」 (Có vẻ như ~ — suy đoán khách quan từ dấu hiệu bên ngoài).',
      focusTag: '① ～とみえて・～とみえる',
      questions: [
        {
          id: 'skb-l22-1-1',
          number: 1,
          prompt: '(___){風邪|かぜ}を{引|ひ}いたとみえて、せきをしていた。',
          translationVi: 'Anh Yamaguchi có vẻ như bị cảm rồi, thấy cứ ho mãi.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ ngôi thứ 3 + とみえて',
          explanationVi:
            '「～とみえて」 diễn tả suy đoán về người khác dựa trên biểu hiện quan sát được bên ngoài (thấy đang ho → đoán bị cảm). Không dùng cho bản thân (わたし) hay hỏi/nói trực tiếp với người nghe (あなた).',
          options: [
            { key: 'a', text: 'わたしは', noteVi: 'Sai: Không dùng 「とみえて」 để suy đoán về chính bản thân.' },
            { key: 'b', text: '{山口|やまぐち}さんは', noteVi: 'Đúng: Chủ ngữ ngôi thứ 3 phù hợp với suy đoán từ quan sát.' },
            { key: 'c', text: 'あなたは', noteVi: 'Sai: Không dùng ngôi thứ 2 với 「とみえて」.' },
          ],
        },
        {
          id: 'skb-l22-1-2',
          number: 2,
          prompt: '{夜中|よなか}に{雨|あめ}が{降|ふ}ったとみえて、(___)。',
          translationVi: 'Có vẻ như nửa đêm trời đã mưa, nên đường đang bị ướt.',
          correctKey: 'a',
          grammarPoint: 'Suy đoán (A) + とみえて、căn cứ quan sát (B)',
          explanationVi:
            'Vế sau của 「～とみえて」 phải là **căn cứ trực tiếp quan sát được** dẫn đến suy đoán ở vế trước. Đường ướt (道路がぬれている) là bằng chứng trực quan cho thấy đêm qua có mưa.',
          options: [
            { key: 'a', text: '{道路|どうろ}がぬれている', noteVi: 'Đúng: Dấu hiệu quan sát được chứng minh trời đã mưa.' },
            { key: 'b', text: '{今日|きょう}はいい{天気|てんき}だ', noteVi: 'Sai logic: Hôm nay trời đẹp không phải căn cứ suy ra đêm qua mưa.' },
            { key: 'c', text: '{天気予報|てんきよほう}でそう{言|い}った', noteVi: 'Sai: Nghe dự báo là truyền đạt thông tin, không phải suy đoán từ hiện tượng.' },
          ],
        },
        {
          id: 'skb-l22-1-3',
          number: 3,
          prompt: '{木村|きむら}さんは{朝|あさ}から{機嫌|きげん}がいい。(___)とみえる。',
          translationVi: 'Anh Kimura từ sáng đến giờ tâm trạng rất tốt. Có vẻ như đã có chuyện gì vui xảy ra.',
          correctKey: 'c',
          grammarPoint: 'Căn cứ quan sát。+ Suy đoán + とみえる',
          explanationVi:
            'Trước 「とみえる」 phải là **nội dung suy đoán** giải thích cho biểu hiện đã nêu ở câu trước ("từ sáng tâm trạng tốt" → suy đoán "chắc có chuyện gì hay"). Câu a và b chỉ lặp lại biểu hiện bên ngoài.',
          options: [
            { key: 'a', text: '{何|なん}だか{楽|たの}しそう', noteVi: 'Sai: Trùng lặp biểu hiện suy đoán 「そう」 + 「とみえる」.' },
            { key: 'b', text: 'にこにこしている', noteVi: 'Sai: Đây là biểu hiện quan sát được, không phải nguyên nhân suy đoán.' },
            { key: 'c', text: '{何|なに}かいいことがあった', noteVi: 'Đúng: Nội dung suy đoán hợp lý từ việc tâm trạng tốt.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l22-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～かねない」 (E rằng có thể xảy ra điều xấu).',
      focusTag: '② ～かねない',
      questions: [
        {
          id: 'skb-l22-2-1',
          number: 1,
          prompt: '{正|ただ}しい{表現|ひょうげん}を{使|つか}わなければ、{間違|まちが}った{意味|いみ}を(___)かねない。',
          translationVi: 'Nếu không dùng cách diễn đạt chính xác thì e rằng có thể truyền đạt sai ý nghĩa.',
          correctKey: 'b',
          grammarPoint: 'Vます (bỏ ます) + かねない',
          explanationVi:
            'Cách chia của 「～かねない」 là **động từ thể ます bỏ ます + かねない**. Động từ 「伝える」 → 「伝え」 + 「かねない」.',
          options: [
            { key: 'a', text: '{伝|つた}える', noteVi: 'Sai chia thể: Không dùng thể từ điển trước 「かねない」.' },
            { key: 'b', text: '{伝|つた}え', noteVi: 'Đúng: Thể ます bỏ ます (伝え) + かねない.' },
            { key: 'c', text: '{伝|つた}えて', noteVi: 'Sai chia thể: Không dùng thể て.' },
          ],
        },
        {
          id: 'skb-l22-2-2',
          number: 2,
          prompt: 'こんなに{買|か}い{物|もの}ばかりしていたら、{給料日|きゅうりょうび}までにお{金|かね}が(___)。',
          translationVi: 'Nếu cứ mua sắm suốt như thế này thì e rằng chưa tới ngày nhận lương đã hết sạch tiền.',
          correctKey: 'a',
          grammarPoint: 'Vます + かねない (kết quả tiêu cực/xấu)',
          explanationVi:
            '「～かねない」 chỉ đi với **kết quả xấu, không mong muốn** (tiền hết sạch: なくなりかねない). 「少しだけありかねない」 hay 「足りかねない」 (đủ tiền) đều là điều tốt hoặc sai logic.',
          options: [
            { key: 'a', text: 'なくなりかねない', noteVi: 'Đúng: Kết quả xấu (hết tiền trước ngày lương).' },
            { key: 'b', text: '{少|すこ}しだけありかねない', noteVi: 'Sai sắc thái: Không tự nhiên và không mang nghĩa nguy cơ xấu rõ ràng.' },
            { key: 'c', text: '{足|た}りかねない', noteVi: 'Sai nghĩa: "có nguy cơ đủ tiền" là vô lý.' },
          ],
        },
        {
          id: 'skb-l22-2-3',
          number: 3,
          prompt: 'こんなところにかばんを{置|お}いておいたら、だれかに(___)。',
          translationVi: 'Nếu cứ để cặp ở chỗ thế này thì e rằng sẽ bị ai đó lấy mất đấy.',
          correctKey: 'b',
          grammarPoint: 'V bị động (bỏ ます) + かねない',
          explanationVi:
            'Bị ai đó lấy mất là 「とられる」 → bỏ ます thành 「とられ」 + 「かねない」 = 「とられかねない」 (có nguy cơ bị lấy mất). 「かねる」 mang nghĩa "khó lòng làm được".',
          options: [
            { key: 'a', text: 'とられかねる', noteVi: 'Sai: 「かねる」 có nghĩa là "không thể / khó mà", ngược nghĩa hoàn toàn.' },
            { key: 'b', text: 'とられかねない', noteVi: 'Đúng: "Có nguy cơ bị lấy mất".' },
            { key: 'c', text: 'とられかねられない', noteVi: 'Sai cấu trúc: Không tồn tại dạng chia này.' },
          ],
        },
        {
          id: 'skb-l22-2-4',
          number: 4,
          prompt: '{音楽|おんがく}を{聞|き}きながら{仕事|しごと}をすると(___)。',
          translationVi: 'Nếu vừa nghe nhạc vừa làm việc thì e rằng sẽ dễ buồn ngủ đấy.',
          correctKey: 'c',
          grammarPoint: '～かねない chỉ dùng cho kết quả bất lợi/xấu',
          explanationVi:
            'Vì 「～かねない」 chỉ diễn tả khả năng xảy ra **điều xấu**, nên tâm trạng vui vẻ (気分が明るくなる) hay công việc tiến triển nhanh (仕事がどんどん進む) đều là kết quả tốt → sai. Chỉ có buồn ngủ (眠くなりかねない) là kết quả xấu.',
          options: [
            { key: 'a', text: '{気分|きぶん}が{明|あか}るくなりかねない', noteVi: 'Sai sắc thái: Kết quả tốt không đi với 「かねない」.' },
            { key: 'b', text: '{仕事|しごと}がどんどん{進|すす}みかねない', noteVi: 'Sai sắc thái: Kết quả tích cực không đi với 「かねない」.' },
            { key: 'c', text: '{眠|ねむ}くなりかねない', noteVi: 'Đúng: Kết quả xấu khi làm việc (buồn ngủ).' },
          ],
        },
      ],
    },
    {
      id: 'skb-l22-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～おそれがある」 (Có nguy cơ / e ngại sẽ xảy ra điều xấu — văn trang trọng).',
      focusTag: '③ ～おそれがある',
      questions: [
        {
          id: 'skb-l22-3-1',
          number: 1,
          prompt: '{梅雨|つゆ}の{間|あいだ}に{雨|あめ}が{十分|じゅうぶん}{降|ふ}らなければ、{夏|なつ}に{水不足|みずぶそく}に(___)おそれがある。',
          translationVi: 'Nếu trong mùa mưa mà mưa không rơi đủ, mùa hè có nguy cơ sẽ bị thiếu nước.',
          correctKey: 'b',
          grammarPoint: 'Vる / Nの + おそれがある',
          explanationVi:
            'Trước 「おそれがある」 dùng **động từ thể từ điển (Vる)** hoặc **Nの**. Không dùng kèm các đuôi suy đoán khác như 「～そうな」 hay 「～かもしれない」 vì sẽ bị trùng lặp ý suy đoán.',
          options: [
            { key: 'a', text: 'なりそうな', noteVi: 'Sai: Trùng lặp sắc thái suy đoán với 「おそれがある」.' },
            { key: 'b', text: 'なる', noteVi: 'Đúng: Động từ thể từ điển (なる) + おそれがある.' },
            { key: 'c', text: 'なるかもしれない', noteVi: 'Sai: Trùng lặp 「かもしれない」 và 「おそれがある」.' },
          ],
        },
        {
          id: 'skb-l22-3-2',
          number: 2,
          prompt: 'この{病気|びょうき}は{魚|さかな}に{特有|とくゆう}のもので、{人|ひと}が{食|た}べても(___)おそれはありません。',
          translationVi: 'Căn bệnh này đặc hữu ở cá, nên dù người có ăn vào cũng không có nguy cơ bị lây.',
          correctKey: 'a',
          grammarPoint: 'Vる (điều xấu) + おそれはない',
          explanationVi:
            'Để nói "không có nguy cơ bị lây", ta đặt động từ thể khẳng định chỉ điều xấu (うつる - bị lây) trước 「おそれはありません」. Không dùng tính từ (体に悪い) hay thể phủ định (うつらない) trước 「おそれ」.',
          options: [
            { key: 'a', text: 'うつる', noteVi: 'Đúng: Vる (うつる) + おそれはありません = không có nguy cơ bị lây.' },
            { key: 'b', text: 'うつらない', noteVi: 'Sai nghĩa: "không có nguy cơ không bị lây" là phủ định kép sai.' },
            { key: 'c', text: '{体|からだ}に{悪|わる}い', noteVi: 'Sai kết nối: Tính từ đuôi い không đứng trước 「おそれがある」.' },
          ],
        },
        {
          id: 'skb-l22-3-3',
          number: 3,
          prompt: '{歯|は}を{抜|ぬ}いた{後|あと}(___)おそれがあります。',
          translationVi: 'Sau khi nhổ răng có nguy cơ sẽ bị sốt.',
          correctKey: 'c',
          grammarPoint: 'Động từ biến đổi (Vる) + おそれがある',
          explanationVi:
            'Trước 「おそれがある」 dùng động từ diễn tả sự việc xấu có thể phát sinh (熱が出る - phát sốt), không dùng tính từ đuôi い (食欲がない, 熱が高い).',
          options: [
            { key: 'a', text: '{食欲|しょくよく}がない', noteVi: 'Sai kết nối: Dạng tính từ/phủ định trạng thái không đi với 「おそれがある」.' },
            { key: 'b', text: '{熱|ねつ}が{高|たか}い', noteVi: 'Sai kết nối: Tính từ đuôi い không đi trước 「おそれがある」.' },
            { key: 'c', text: '{熱|ねつ}が{出|で}る', noteVi: 'Đúng: Động từ thể từ điển diễn tả triệu chứng xấu phát sinh.' },
          ],
        },
        {
          id: 'skb-l22-3-4',
          number: 4,
          prompt: 'こんなに{人|ひと}が{大勢|おおぜい}いる{所|ところ}では{子供|こども}が(___)おそれがある。',
          translationVi: 'Ở nơi đông người thế này, trẻ con có nguy cơ bị lạc.',
          correctKey: 'a',
          grammarPoint: 'Điều xấu/bất lợi + おそれがある',
          explanationVi:
            '「～おそれがある」 chỉ dùng cho **nguy cơ xấu, đáng lo ngại** (bị lạc: 迷子になる). Chơi với bố hay vui mừng khôn xiết không phải điều xấu.',
          options: [
            { key: 'a', text: '{迷子|まいご}になる', noteVi: 'Đúng: Nguy cơ xấu dễ xảy ra ở chỗ đông người.' },
            { key: 'b', text: 'お{父|とう}さんと{遊|あそ}んでいる', noteVi: 'Sai sắc thái: Không phải điều xấu.' },
            { key: 'c', text: '{大喜|おおよろこ}びする', noteVi: 'Sai sắc thái: Điều tích cực không đi với 「おそれがある」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l22-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～まい／～ではあるまいか」 (Chắc không ~ / Chẳng phải là ~ hay sao — văn viết).',
      focusTag: '④ ～まい・～ではあるまいか',
      questions: [
        {
          id: 'skb-l22-4-1',
          number: 1,
          prompt: '{外国|がいこく}のこんな{小|ちい}さな{村|むら}では(___)まいと{思|おも}ったのだが、{予想外|よそうがい}だった。',
          translationVi: 'Tôi cứ nghĩ ở ngôi làng nhỏ bé thế này ở nước ngoài chắc sẽ chẳng có chuyện nghe thấy tiếng Nhật đâu, vậy mà thật ngoài dự đoán.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ không phải ngôi thứ 1 + Vる + まい (suy đoán phủ định)',
          explanationVi:
            'Khi dùng 「～まい」 với nghĩa suy đoán ("chắc không ~"), thông thường chủ ngữ **không phải là ngôi thứ 1 (わたし)** (nếu chủ ngữ là わたし thì thành ý chí "quyết không làm"). Do đó chọn a (日本語を耳にすることはある + まい).',
          options: [
            { key: 'a', text: '{日本語|にほんご}を{耳|みみ}にすることはある', noteVi: 'Đúng: Chủ ngữ sự việc khách quan + まい = chắc sẽ không có chuyện nghe thấy tiếng Nhật.' },
            { key: 'b', text: 'わたしは{仕事|しごと}を{探|さが}す', noteVi: 'Sai: Chủ ngữ ngôi thứ 1 khiến 「まい」 mang nghĩa ý chí, không hợp 「予想外だった」.' },
            { key: 'c', text: 'わたしは{家|いえ}を{買|か}う', noteVi: 'Sai: Chủ ngữ ngôi thứ 1 không hợp nghĩa suy đoán.' },
          ],
        },
        {
          id: 'skb-l22-4-2',
          number: 2,
          prompt: '{彼|かれ}から{来|く}るはずの{連絡|れんらく}がない。{事故|じこ}にでも(___)。',
          translationVi: 'Đáng lẽ phải có liên lạc từ anh ấy mà lại không thấy. Chẳng lẽ anh ấy gặp tai nạn rồi hay sao?',
          correctKey: 'c',
          grammarPoint: 'Thể thông thường + のではあるまいか (chẳng phải là ~ sao)',
          explanationVi:
            'Cấu trúc 「～のではあるまいか」 dùng để đưa ra suy đoán/lo ngại một cách uyển chuyển ("chẳng phải đã gặp tai nạn rồi sao?"). Sau động từ thể thông thường (あった) phải có 「の」 trước 「ではあるまいか」.',
          options: [
            { key: 'a', text: 'あったではあるまい', noteVi: 'Sai kết nối & thiếu 「か」: Động từ không nối thẳng 「ではあるまい」.' },
            { key: 'b', text: 'あったではあるまいか', noteVi: 'Sai kết nối: Thiếu 「の」 sau động từ 「あった」.' },
            { key: 'c', text: 'あったのではあるまいか', noteVi: 'Đúng: Thể thông thường + のではあるまいか.' },
          ],
        },
        {
          id: 'skb-l22-4-3',
          number: 3,
          prompt: 'パソコンから{変|へん}な{音|おと}がする。(___)。',
          translationVi: 'Máy tính phát ra âm thanh lạ. Chẳng lẽ nó bị hỏng rồi hay sao?',
          correctKey: 'c',
          grammarPoint: 'Vた + のではあるまいか (chẳng phải đã ~ rồi sao)',
          explanationVi:
            'Nghe thấy tiếng lạ nên lo ngại "chẳng phải máy đã hỏng rồi sao" → dùng 「故障したのではあるまいか」. Câu b (故障したのではあるまい) mang nghĩa ngược lại ("chắc không phải hỏng đâu").',
          options: [
            { key: 'a', text: '{故障|こしょう}しまいか', noteVi: 'Sai nghĩa & kết nối: 「しまいか」 = "chắc không hỏng chứ?", không hợp ngữ cảnh đã có tiếng lạ.' },
            { key: 'b', text: '{故障|こしょう}したのではあるまい', noteVi: 'Sai nghĩa: Thiếu 「か」 nên mang nghĩa phủ định "chắc không phải bị hỏng".' },
            { key: 'c', text: '{故障|こしょう}したのではあるまいか', noteVi: 'Đúng: Suy đoán lo ngại "chẳng phải là đã hỏng rồi sao?".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l22-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に違いない・～に相違ない」 (Chắc chắn là ~, dựa trên căn cứ).',
      focusTag: '⑤ ～に違いない・～に相違ない',
      questions: [
        {
          id: 'skb-l22-5-1',
          number: 1,
          prompt: 'えみさんは{今日|きょう}なんだか{元気|げんき}がない。{何|なに}かあった(___)。',
          translationVi: 'Hôm nay chị Emi trông chẳng có sức sống gì cả. Chắc chắn là đã có chuyện gì xảy ra rồi.',
          correctKey: 'c',
          grammarPoint: 'Thể thông thường + に違いない (cố định)',
          explanationVi:
            'Mẫu ngữ pháp cố định là 「～に違いない」 (chắc chắn là ~). Không đọc là 「に間違いない」 (dùng với danh từ kiểu 間違いはない) và không thêm 「は」 thành 「に違いはない」 trong mẫu suy đoán này.',
          options: [
            { key: 'a', text: 'に{間違|まちが}いない', noteVi: 'Sai: Cách viết đúng của mẫu ngữ pháp suy đoán là 「に違いない」.' },
            { key: 'b', text: 'に{違|ちが}いはない', noteVi: 'Sai: Không chèn trợ từ 「は」 vào giữa mẫu 「に違いない」.' },
            { key: 'c', text: 'に{違|ちが}いない', noteVi: 'Đúng: Cấu trúc chuẩn 「普通形 + に違いない」.' },
          ],
        },
        {
          id: 'skb-l22-5-2',
          number: 2,
          prompt: '{税金問題|ぜいきんもんだい}に{関心|かんしん}が{高|たか}まっているため、{今回|こんかい}の{投票率|とうひょうりつ}は(___)に{相違|そうい}ない。',
          translationVi: 'Vì sự quan tâm đến vấn đề thuế đang tăng cao, tỷ lệ đi bỏ phiếu lần này chắc chắn sẽ tăng.',
          correctKey: 'a',
          grammarPoint: 'Thể thông thường + に相違ない',
          explanationVi:
            'Trước 「に相違ない」 dùng thể thông thường trực tiếp (高くなる). Không dùng kèm các đuôi suy đoán khác như 「だろう」 hay 「そう」 vì sẽ bị lặp nghĩa suy đoán.',
          options: [
            { key: 'a', text: '{高|たか}くなる', noteVi: 'Đúng: Thể thông thường trực tiếp + に相違ない.' },
            { key: 'b', text: '{高|たか}くなるだろう', noteVi: 'Sai: Trùng lặp ý suy đoán với 「だろう」.' },
            { key: 'c', text: '{高|たか}くなりそう', noteVi: 'Sai: Trùng lặp ý suy đoán với 「そう」.' },
          ],
        },
        {
          id: 'skb-l22-5-3',
          number: 3,
          prompt: 'これは(___)に{相違|そうい}ない。',
          translationVi: 'Đây chắc chắn là một biện pháp hữu hiệu để bảo vệ môi trường.',
          correctKey: 'b',
          grammarPoint: 'Văn phong trang trọng/cứng của ～に相違ない',
          explanationVi:
            '「～に相違ない」 là **cách nói cứng, trang trọng** (硬い言い方), thường dùng trong bài luận, tin tức, nghị luận (như bảo vệ môi trường: 環境保護のための有効な手段), không dùng cho chuyện đời thường suồng sã như táo ngọt hay cơm hộp mẹ làm.',
          options: [
            { key: 'a', text: '{甘|あま}くておいしいりんご', noteVi: 'Sai sắc thái: Chủ đề đời thường không hợp văn phong cứng 「に相違ない」.' },
            { key: 'b', text: '{環境保護|かんきょうほご}のための{有効|ゆうこう}な{手段|しゅだん}', noteVi: 'Đúng: Nội dung trang trọng, hợp văn phong 「に相違ない」.' },
            { key: 'c', text: 'お{母|かあ}さんが{作|つく}ってくれたお{弁当|べんとう}', noteVi: 'Sai sắc thái: Quá thân mật, không hợp với 「に相違ない」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l22-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にきまっている」 (Chắc chắn / đương nhiên là ~ — phán đoán chủ quan, văn nói).',
      focusTag: '⑥ ～にきまっている',
      questions: [
        {
          id: 'skb-l22-6-1',
          number: 1,
          prompt: '{兄|あに}が{選|えら}んだ{女性|じょせい}なんだから、{絶対|ぜったい}に(___)にきまっている。',
          translationVi: 'Vì là người phụ nữ do anh trai chọn nên chắc chắn là người tuyệt vời rồi.',
          correctKey: 'a',
          grammarPoint: 'Tính từ đuôi な (bỏ だ) + にきまっている',
          explanationVi:
            'Cách kết nối với tính từ đuôi な và danh từ: **bỏ だ** rồi nối thẳng với 「にきまっている」 (すてき + にきまっている). Không thêm 「の」 hay 「な」.',
          options: [
            { key: 'a', text: 'すてき', noteVi: 'Đúng: Tính từ đuôi な bỏ だ + にきまっている.' },
            { key: 'b', text: 'すてきの', noteVi: 'Sai kết nối: Không thêm 「の」.' },
            { key: 'c', text: 'すてきな', noteVi: 'Sai kết nối: Không thêm 「な」.' },
          ],
        },
        {
          id: 'skb-l22-6-2',
          number: 2,
          prompt: 'こんなにたくさんの{仕事|しごと}、1{日|にち}では(___)にきまっている。',
          translationVi: 'Nhiều việc thế này thì trong một ngày chắc chắn là không làm nổi đâu.',
          correctKey: 'c',
          grammarPoint: 'Thể thông thường + にきまっている (không lặp suy đoán)',
          explanationVi:
            'Trước 「にきまっている」 dùng trực tiếp thể thông thường 「できない」. Không dùng kèm 「かもしれない」 hay 「そうもない」 vì trùng lặp sắc thái phán đoán.',
          options: [
            { key: 'a', text: 'できないかもしれない', noteVi: 'Sai: Trùng lặp suy đoán và mâu thuẫn độ chắc chắn.' },
            { key: 'b', text: 'できそうもない', noteVi: 'Sai: Trùng lặp sắc thái suy đoán 「そうもない」.' },
            { key: 'c', text: 'できない', noteVi: 'Đúng: Thể thông thường trực tiếp + にきまっている.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l22-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp Bài 22.',
      focusTag: 'Tổng hợp Bài 22 (1~6)',
      questions: [
        {
          id: 'skb-l22-7-1',
          number: 1,
          prompt: 'あしたは{大雨|おおあめ}が(___)ため、{注意|ちゅうい}が{必要|ひつよう}です。',
          translationVi: 'Vì ngày mai có nguy cơ mưa lớn nên cần phải chú ý.',
          correctKey: 'a',
          grammarPoint: '～おそれがある (cảnh báo thời tiết/thiên tai trang trọng)',
          explanationVi:
            'Trong dự báo thời tiết hoặc cảnh báo thiên tai mang tính trang trọng, người ta dùng 「大雨が降るおそれがある」. 「とみえる」 là suy đoán từ dấu hiệu hiện tại, còn 「降りかねない」 không tự nhiên bằng 「おそれがある」 cho thiên tai.',
          options: [
            { key: 'a', text: '{降|ふ}るおそれがある', noteVi: 'Đúng: Cách diễn đạt chuẩn trong cảnh báo thiên tai/thời tiết.' },
            { key: 'b', text: '{降|ふ}るとみえる', noteVi: 'Sai: Dùng để suy đoán từ biểu hiện quan sát thấy, không dùng cho dự báo ngày mai.' },
            { key: 'c', text: '{降|ふ}りかねない', noteVi: 'Sai sắc thái: Không tự nhiên bằng 「おそれがある」 trong thông báo chính thức.' },
          ],
        },
        {
          id: 'skb-l22-7-2',
          number: 2,
          prompt: '{今日|きょう}(___){荷物|にもつ}がまだ{届|とど}かない。',
          translationVi: 'Hàng đáng lẽ hôm nay phải đến mà vẫn chưa thấy tới.',
          correctKey: 'b',
          grammarPoint: 'Vる + はずの + N (bổ nghĩa danh từ)',
          explanationVi:
            'Ở đây cần cụm định ngữ bổ nghĩa cho danh từ 「荷物」 ("kiện hàng đáng lẽ hôm nay đến") → dùng 「届くはずの」. 「～に違いない」 và 「～にきまっている」 không đứng trước danh từ để bổ nghĩa trực tiếp như vậy.',
          options: [
            { key: 'a', text: '{届|とど}くに{違|ちが}いない', noteVi: 'Sai ngữ pháp: Không dùng để bổ nghĩa danh từ trong ngữ cảnh trái kỳ vọng này.' },
            { key: 'b', text: '{届|とど}くはずの', noteVi: 'Đúng: 「～はずの + N」 = đáng lẽ phải ~ (nhưng thực tế lại chưa).' },
            { key: 'c', text: '{届|とど}くにきまっている', noteVi: 'Sai ngữ pháp: Không dùng làm định ngữ bổ nghĩa 「荷物」.' },
          ],
        },
        {
          id: 'skb-l22-7-3',
          number: 3,
          prompt: '{最近|さいきん}{夫|おっと}は{一人|ひとり}で{黙|だま}っていることが{多|おお}い。{何|なに}か{悩|なや}みごとが(___)。',
          translationVi: 'Gần đây chồng tôi hay ngồi im lặng một mình. Chắc chắn là đang có chuyện gì phiền lòng rồi.',
          correctKey: 'b',
          grammarPoint: 'Căn cứ quan sát → ～に違いない',
          explanationVi:
            'Có căn cứ rõ ràng ("dạo này hay im lặng một mình") nên người nói khẳng định chắc chắn "chắc là có chuyện phiền lòng" → 「あるに違いない」. Câu a (あるのではあるまい) nghĩa là "chắc không có đâu" (ngược nghĩa), còn c (ありかねない) sai sắc thái.',
          options: [
            { key: 'a', text: 'あるのではあるまい', noteVi: 'Sai nghĩa: Nghĩa là "chắc không có đâu" (thiếu 「か」).' },
            { key: 'b', text: 'あるに{違|ちが}いない', noteVi: 'Đúng: Khẳng định chắc chắn dựa trên biểu hiện gần đây.' },
            { key: 'c', text: 'ありかねない', noteVi: 'Sai sắc thái: 「かねない」 nói về nguy cơ xảy ra trong tương lai.' },
          ],
        },
        {
          id: 'skb-l22-7-4',
          number: 4,
          prompt: '{宝|たから}くじを{買|か}った。どうせ(___)とは{思|おも}ったが………。',
          translationVi: 'Tôi đã mua vé số. Dẫu biết kiểu gì cũng chẳng trúng đâu nhưng mà...',
          correctKey: 'a',
          grammarPoint: 'どうせ + Vる + まい (đằng nào chắc cũng không ~)',
          explanationVi:
            '「どうせ」 (đằng nào thì cũng...) thường đi với suy đoán phủ định → 「当たるまい」 (chắc sẽ không trúng đâu). Câu b (当たるに違いない) mâu thuẫn với 「どうせ」, còn c (当たらないおそれがある) quá trang trọng/nghiêm trọng cho việc mua vé số.',
          options: [
            { key: 'a', text: '{当|あ}たるまい', noteVi: 'Đúng: "Đằng nào chắc cũng chẳng trúng".' },
            { key: 'b', text: '{当|あ}たるに{違|ちが}いない', noteVi: 'Sai sắc thái: 「どうせ」 không đi với kết quả tích cực chắc chắn.' },
            { key: 'c', text: '{当|あ}たらないおそれがある', noteVi: 'Sai sắc thái: 「おそれがある」 quá cứng và không hợp với 「どうせ」.' },
          ],
        },
        {
          id: 'skb-l22-7-5',
          number: 5,
          prompt: 'このままのペースで{仕事|しごと}を{進|すす}めると、8{月|がつ}{中|ちゅう}に(___)。',
          translationVi: 'Nếu cứ tiến hành công việc với tốc độ này thì có nguy cơ sẽ không xong kịp trong tháng 8.',
          correctKey: 'c',
          grammarPoint: 'Điều kiện giả định → ～おそれがある (nguy cơ xấu)',
          explanationVi:
            'Kết quả xấu dự báo trước là "không xong trong tháng 8" → 「終わらないおそれがある」. Câu b (終わりかねない) nghĩa là "có nguy cơ sẽ XONG" (ngược nghĩa!), còn a (終わらないとみえる) dùng cho hiện tượng đã/đang quan sát được.',
          options: [
            { key: 'a', text: '{終|お}わらないとみえる', noteVi: 'Sai: 「とみえる」 không đi với giả định điều kiện 「～と」.' },
            { key: 'b', text: '{終|お}わりかねない', noteVi: 'Sai nghĩa: "có nguy cơ xong mất" — ngược hoàn toàn ý câu.' },
            { key: 'c', text: '{終|お}わらないおそれがある', noteVi: 'Đúng: Có nguy cơ không kịp hoàn thành trong tháng 8.' },
          ],
        },
      ],
    },
  ],
};
