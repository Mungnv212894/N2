import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson23: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-23',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}23{課|か} {感想|かんそう}を{言|い}う・{主張|しゅちょう}する — {練習|れんしゅう}',
  titleVi: 'Bài 23: Nêu cảm tưởng / Khẳng định chủ trương (Bài tập thực hành)',
  subtitle: '26 câu luyện tập 7 mẫu ngữ pháp: ～ものだ, ～というものだ, ～にすぎない, ～にほかならない, ～に越したことはない, ～しかない／よりほかない, ～べきだ',
  sourcePages: 'Sách tr. 106–107 (PDF tr. 116–117) · Đáp án tr. 224',
  sections: [
    {
      id: 'skb-l23-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものだ」 (Vốn dĩ là thế — bản chất tự nhiên/chân lý hiển nhiên).',
      focusTag: '① ～ものだ',
      questions: [
        {
          id: 'skb-l23-1-1',
          number: 1,
          prompt: '{赤|あか}ちゃんは(___)ものだ。そんなに{心配|しんぱい}する{必要|ひつよう}はない。',
          translationVi: 'Trẻ sơ sinh vốn dĩ là hay khóc mà. Không cần phải lo lắng đến thế đâu.',
          correctKey: 'b',
          grammarPoint: 'Vる (thể từ điển) + ものだ (bản chất tự nhiên)',
          explanationVi:
            'Mẫu 「～ものだ」 diễn tả bản chất đương nhiên của sự vật/con người dùng trực tiếp **động từ thể từ điển (泣く)** + 「ものだ」. Không dùng 「～という」 hay thể tiếp diễn 「泣いている」.',
          options: [
            { key: 'a', text: '{泣|な}くという', noteVi: 'Sai kết nối: Không chèn 「という」 khi nói bản chất tự nhiên.' },
            { key: 'b', text: '{泣|な}く', noteVi: 'Đúng: Vる + ものだ = "Trẻ con vốn dĩ là khóc".' },
            { key: 'c', text: '{泣|な}いている', noteVi: 'Sai kết nối: Thể tiếp diễn không dùng để nói bản chất chung.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l23-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～というものだ」 (Quả đúng là ~ — đánh giá cảm thán về bản chất sự việc).',
      focusTag: '② ～というものだ',
      questions: [
        {
          id: 'skb-l23-2-1',
          number: 1,
          prompt: '1か{月|げつ}{夏休|なつやす}みがあればいいなあと{思|おも}うが、それは{普通|ふつう}の{会社員|かいしゃいん}には(___)というものだ。',
          translationVi: 'Tôi ước gì có 1 tháng nghỉ hè, nhưng đối với nhân viên công ty bình thường thì điều đó quả là xa xỉ.',
          correctKey: 'a',
          grammarPoint: 'Từ đánh giá/khái niệm + というものだ',
          explanationVi:
            '「～というものだ」 đứng sau danh từ hoặc tính từ mang tính **đánh giá khách quan/bản chất** (ぜいたく - xa xỉ), không dùng với tính từ biểu thị cảm xúc cá nhân đơn thuần như 「うれしい」 hay 「うらやましい」.',
          options: [
            { key: 'a', text: 'ぜいたく', noteVi: 'Đúng: Danh từ/tính từ đánh giá bản chất sự việc ("quả là xa xỉ").' },
            { key: 'b', text: 'うれしい', noteVi: 'Sai sắc thái: Cảm xúc cá nhân không đi với 「というものだ」.' },
            { key: 'c', text: 'うらやましい', noteVi: 'Sai sắc thái: Cảm xúc cá nhân không hợp.' },
          ],
        },
        {
          id: 'skb-l23-2-2',
          number: 2,
          prompt: '{彼|かれ}は{仕事|しごと}を{辞|や}めて{妻|つま}の{看病|かんびょう}をするという。これこそ(___)というものだ。',
          translationVi: 'Nghe nói anh ấy nghỉ việc để chăm sóc vợ ốm. Đây quả thực chính là tình yêu chân chính.',
          correctKey: 'c',
          grammarPoint: 'これこそ + Danh từ đánh giá cao/trừu tượng + というものだ',
          explanationVi:
            '「これこそ～というものだ」 dùng để định nghĩa/đánh giá cảm thán bản chất đích thực của một hành động. "Tình yêu chân chính" (真の愛情) là khái niệm đánh giá chuẩn xác, còn 「夫」 (người chồng) hay 「忙しい」 (bận rộn) không hợp nghĩa.',
          options: [
            { key: 'a', text: '{夫|おっと}', noteVi: 'Sai nghĩa: "Đây chính là chồng" không hợp ngữ cảnh cảm thán.' },
            { key: 'b', text: '{忙|いそが}しい', noteVi: 'Sai nghĩa: Không phải từ đánh giá cảm thán cho việc nghỉ việc chăm vợ.' },
            { key: 'c', text: '{真|しん}の{愛情|あいじょう}', noteVi: 'Đúng: Khái niệm đánh giá cảm thán phù hợp với 「これこそ～というものだ」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l23-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にすぎない」 (Chỉ là ~ mà thôi — nhấn mạnh mức độ nhỏ bé, không có gì to tát).',
      focusTag: '③ ～にすぎない',
      questions: [
        {
          id: 'skb-l23-3-1',
          number: 1,
          prompt: 'この{作曲家|さっきょくか}はほとんど{無名|むめい}である。この{作品|さくひん}だけが(___)にすぎない。',
          translationVi: 'Nhà soạn nhạc này hầu như vô danh. Chỉ có duy nhất tác phẩm này là nổi tiếng mà thôi.',
          correctKey: 'c',
          grammarPoint: 'Tính từ đuôi な (である) + にすぎない',
          explanationVi:
            'Khi nối tính từ đuôi な với 「にすぎない」, ta dùng dạng **である + にすぎない** (有名であるにすぎない). Không dùng dạng bỏ だ (有名) hay dạng だ (有名だ).',
          options: [
            { key: 'a', text: '{有名|ゆうめい}', noteVi: 'Sai kết nối: Tính từ đuôi な cần 「である」 trước 「にすぎない」.' },
            { key: 'b', text: '{有名|ゆうめい}だ', noteVi: 'Sai kết nối: Không dùng 「だ」 trước 「にすぎない」.' },
            { key: 'c', text: '{有名|ゆうめい}である', noteVi: 'Đúng: Tính từ đuôi な + である + にすぎない.' },
          ],
        },
        {
          id: 'skb-l23-3-2',
          number: 2,
          prompt: 'わたしが{知|し}っているフランス{語|ご}は、(___){程度|ていど}にすぎない。',
          translationVi: 'Tiếng Pháp mà tôi biết chỉ ở mức độ có thể chào hỏi được mà thôi.',
          correctKey: 'a',
          grammarPoint: 'Mức độ thấp/khiêm tốn + 程度にすぎない',
          explanationVi:
            '「～にすぎない」 mang sắc thái coi nhẹ, hạ thấp mức độ ("chỉ ở mức ~ mà thôi"). Biết chào hỏi (あいさつができる) là mức độ thấp, còn viết luận văn hay đọc báo là trình độ cao, không hợp sắc thái hạ thấp.',
          options: [
            { key: 'a', text: 'あいさつができる', noteVi: 'Đúng: Mức độ cơ bản/nhỏ bé, hợp với 「程度にすぎない」.' },
            { key: 'b', text: '{論文|ろんぶん}が{書|か}ける', noteVi: 'Sai sắc thái: Viết được luận văn là trình độ rất cao.' },
            { key: 'c', text: '{新聞|しんぶん}が{読|よ}める', noteVi: 'Sai sắc thái: Đọc được báo là trình độ cao, không khớp ý khiêm tốn.' },
          ],
        },
        {
          id: 'skb-l23-3-3',
          number: 3,
          prompt: '{大統領|だいとうりょう}も{一人|ひとり}の{人間|にんげん}にすぎないのだから、(___)はずだ。',
          translationVi: 'Tổng thống suy cho cùng cũng chỉ là một con người bình thường thôi, nên chắc hẳn cũng có lúc phải phiền não đủ điều.',
          correctKey: 'b',
          grammarPoint: 'N + にすぎないのだから (cũng chỉ là ~ thôi nên...)',
          explanationVi:
            'Vế trước nhấn mạnh tổng thống cũng chỉ là một con người bình thường (giống mọi người), nên vế sau phải nói về đặc điểm bình thường của con người: "cũng có nhiều nỗi trăn trở" (いろいろ悩むこともある).',
          options: [
            { key: 'a', text: '{重要|じゅうよう}な{命令|めいれい}ができる', noteVi: 'Sai logic: Đây là quyền lực đặc biệt, ngược với ý "chỉ là một con người".' },
            { key: 'b', text: 'いろいろ{悩|なや}むこともある', noteVi: 'Đúng: Đặc điểm chung của con người bình thường.' },
            { key: 'c', text: '{世界各国|せかいかっこく}の{人|ひと}と{会|あ}う{機会|きかい}が{多|おお}い', noteVi: 'Sai logic: Đặc quyền của tổng thống, không liên quan ý "chỉ là con người".' },
          ],
        },
        {
          id: 'skb-l23-3-4',
          number: 4,
          prompt: '{漫画|まんが}をかくことはわたしの(___)であるにすぎず、{専門|せんもん}に{勉強|べんきょう}したわけではない。',
          translationVi: 'Vẽ truyện tranh chỉ là sở thích của tôi thôi, chứ tôi không học chuyên môn về nó.',
          correctKey: 'c',
          grammarPoint: 'N + であるにすぎず (chỉ là ~ chứ không phải...)',
          explanationVi:
            'Vế sau giải thích "không học chuyên môn", nên vế trước phải nói vẽ truyện tranh chỉ là **sở thích** (趣味) chứ không phải mục đích sống hay công việc.',
          options: [
            { key: 'a', text: '{目的|もくてき}', noteVi: 'Sai nghĩa: "chỉ là mục đích" không hợp logic câu.' },
            { key: 'b', text: '{仕事|しごと}', noteVi: 'Sai nghĩa: Nếu là công việc thì không hạ thấp kiểu "chỉ là công việc, không học chuyên môn".' },
            { key: 'c', text: '{趣味|しゅみ}', noteVi: 'Đúng: "Chỉ là sở thích mà thôi".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l23-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にほかならない」 (Chính là ~ chứ không gì khác — khẳng định mạnh mẽ).',
      focusTag: '④ ～にほかならない',
      questions: [
        {
          id: 'skb-l23-4-1',
          number: 1,
          prompt: '{外来語|がいらいご}も{日本語|にほんご}の(___)にほかならない。{元|もと}の{語|ご}とは{意味|いみ}や{使|つか}い{方|かた}が{異|こと}なるのだ。',
          translationVi: 'Từ ngoại lai cũng chính là một bộ phận của tiếng Nhật chứ không gì khác. Ý nghĩa và cách dùng của nó khác với từ gốc.',
          correctKey: 'a',
          grammarPoint: 'Danh từ (trực tiếp) + にほかならない',
          explanationVi:
            '「～にほかならない」 nối **trực tiếp sau danh từ** (không có だ hay である). Do đó 「一部にほかならない」 là chính xác.',
          options: [
            { key: 'a', text: '{一部|いちぶ}', noteVi: 'Đúng: Danh từ nối trực tiếp + にほかならない.' },
            { key: 'b', text: '{一部|いちぶ}だ', noteVi: 'Sai kết nối: Không thêm 「だ」.' },
            { key: 'c', text: '{一部|いちぶ}である', noteVi: 'Sai kết nối: Không thêm 「である」.' },
          ],
        },
        {
          id: 'skb-l23-4-2',
          number: 2,
          prompt: 'ご{両親|りょうしん}が{厳|きび}しいことを{言|い}うのは、あなたのことを(___)にほかならない。',
          translationVi: 'Việc bố mẹ bạn nói những lời nghiêm khắc chẳng qua chính là vì họ lo lắng cho bạn mà thôi.',
          correctKey: 'b',
          grammarPoint: 'Thể thông thường + から + にほかならない (chính là vì ~)',
          explanationVi:
            'Khi nhấn mạnh nguyên nhân/lý do, ta dùng cấu trúc **「普通形 + から + にほかならない」** (không thêm 「だ」 sau 「から」).',
          options: [
            { key: 'a', text: '{心配|しんぱい}している', noteVi: 'Sai kết nối: Động từ không nối thẳng vào 「にほかならない」, cần 「から」.' },
            { key: 'b', text: '{心配|しんぱい}しているから', noteVi: 'Đúng: 「～からにほかならない」 = chính là vì ~.' },
            { key: 'c', text: '{心配|しんぱい}しているからだ', noteVi: 'Sai kết nối: Không thêm 「だ」 trước 「にほかならない」.' },
          ],
        },
        {
          id: 'skb-l23-4-3',
          number: 3,
          prompt: '{文章|ぶんしょう}を{書|か}くことは(___)にほかならない。',
          translationVi: 'Viết văn chính là suy nghĩ chứ không gì khác.',
          correctKey: 'c',
          grammarPoint: 'Danh từ / Vること + にほかならない',
          explanationVi:
            'Trước 「にほかならない」 phải là **danh từ** (hoặc cụm danh từ hóa bằng 「こと」). Tính từ 「楽しい」 hay 「難しくないの」 đều sai kết nối.',
          options: [
            { key: 'a', text: '{楽|たの}しい', noteVi: 'Sai kết nối: Tính từ đuôi い không đi trước 「にほかならない」.' },
            { key: 'b', text: '{難|むずか}しくないの', noteVi: 'Sai kết nối: Không dùng trợ từ danh từ hóa 「の」.' },
            { key: 'c', text: '{考|かんが}えること', noteVi: 'Đúng: Cụm danh từ (考えること) + にほかならない.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l23-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に越したことはない」 (Không gì bằng ~ / Càng ~ càng tốt).',
      focusTag: '⑤ ～に越したことはない',
      questions: [
        {
          id: 'skb-l23-5-1',
          number: 1,
          prompt: 'けんかなど(___)に{越|こ}したことはないが、けんかして{初|はじ}めてわかりあえることもある。',
          translationVi: 'Chuyện cãi nhau thì tất nhiên không cãi là tốt nhất, nhưng cũng có khi phải cãi nhau rồi mới hiểu được nhau.',
          correctKey: 'a',
          grammarPoint: 'Thể thông thường hiện tại (Vる／Vない) + に越したことはない',
          explanationVi:
            '「～に越したことはない」 nối trực tiếp với **thể thông thường hiện tại** (しない + に越したことはない). Không thêm 「こと」 hay 「の」.',
          options: [
            { key: 'a', text: 'しない', noteVi: 'Đúng: Thể thông thường hiện tại (Vない) + に越したことはない.' },
            { key: 'b', text: 'しないこと', noteVi: 'Sai kết nối: Bị lặp từ 「こと」.' },
            { key: 'c', text: 'しないの', noteVi: 'Sai kết nối: Không dùng 「の」.' },
          ],
        },
        {
          id: 'skb-l23-5-2',
          number: 2,
          prompt: '{人間|にんげん}は{外見|がいけん}ではなく{中身|なかみ}だとは{思|おも}うが、もちろん{外見|がいけん}が(___)に{越|こ}したことはない。',
          translationVi: 'Tôi nghĩ con người quan trọng là nội tâm chứ không phải vẻ bề ngoài, nhưng tất nhiên ngoại hình đẹp thì vẫn là tốt nhất.',
          correctKey: 'c',
          grammarPoint: 'Điều mong muốn/tốt hơn + に越したことはない',
          explanationVi:
            '「～に越したことはない」 có nghĩa "tất nhiên là ~ thì tốt hơn / không gì bằng ~", nên trước nó phải là điều tích cực/mong muốn (ngoại hình đẹp: いい).',
          options: [
            { key: 'a', text: '{関係|かんけい}ない', noteVi: 'Sai nghĩa: "không liên quan là tốt nhất" không hợp vế đối lập 「が、もちろん」.' },
            { key: 'b', text: '{悪|わる}い', noteVi: 'Sai nghĩa: Không ai nói "ngoại hình xấu thì tốt hơn".' },
            { key: 'c', text: 'いい', noteVi: 'Đúng: Ngoại hình đẹp vẫn là tốt nhất.' },
          ],
        },
        {
          id: 'skb-l23-5-3',
          number: 3,
          prompt: '{人|ひと}によって{好|この}みは{違|ちが}うから、{客|きゃく}にとって{商品|しょうひん}の{選択肢|せんたくし}は(___)に{越|こ}したことはないだろう。',
          translationVi: 'Vì sở thích mỗi người mỗi khác, nên đối với khách hàng thì lựa chọn sản phẩm càng nhiều càng tốt.',
          correctKey: 'b',
          grammarPoint: 'Tính từ đuôi い + に越したことはない',
          explanationVi:
            'Vì sở thích đa dạng nên khách hàng có **nhiều** lựa chọn (多い) là tốt nhất. Ít (少ない) thì ngược nghĩa, còn 「ある」 (có) quá hiển nhiên.',
          options: [
            { key: 'a', text: '{少|すく}ない', noteVi: 'Sai logic: Sở thích khác nhau thì nhiều lựa chọn mới tốt.' },
            { key: 'b', text: '{多|おお}い', noteVi: 'Đúng: Lựa chọn càng nhiều càng tốt.' },
            { key: 'c', text: 'ある', noteVi: 'Sai sắc thái: "có lựa chọn" không nhấn mạnh mức độ tốt hơn như 「多い」.' },
          ],
        },
        {
          id: 'skb-l23-5-4',
          number: 4,
          prompt: '(___)に{越|こ}したことはないだろうが、{失敗|しっぱい}を{恐|おそ}れていては{何|なに}もできない。',
          translationVi: 'Không thất bại thì đương nhiên là tốt nhất rồi, nhưng nếu cứ sợ thất bại thì chẳng làm được gì cả.',
          correctKey: 'b',
          grammarPoint: 'Vない + に越したことはないが',
          explanationVi:
            'Vế sau là "nhưng nếu sợ thất bại thì chẳng làm được gì", nên vế trước nhượng bộ rằng "tất nhiên là **không thất bại** (失敗はしない) thì vẫn tốt nhất".',
          options: [
            { key: 'a', text: '{失敗|しっぱい}から{学|まな}ぶ', noteVi: 'Sai logic: Không tạo quan hệ tương phản với vế sau.' },
            { key: 'b', text: '{失敗|しっぱい}はしない', noteVi: 'Đúng: Nhượng bộ "không thất bại là tốt nhất, nhưng..."' },
            { key: 'c', text: '{失敗|しっぱい}がある', noteVi: 'Sai nghĩa: Không ai nói "có thất bại là tốt nhất".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l23-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～しかない・～よりほかない」 (Chỉ còn cách ~ / Không còn lựa chọn nào khác).',
      focusTag: '⑥ ～しかない・～よりほかない',
      questions: [
        {
          id: 'skb-l23-6-1',
          number: 1,
          prompt: '{家|いえ}を{買|か}うには{銀行|ぎんこう}からお{金|かね}を(___)よりほかない。',
          translationVi: 'Để mua nhà thì chỉ còn cách vay tiền từ ngân hàng thôi.',
          correctKey: 'a',
          grammarPoint: 'Vる (thể từ điển) + よりほかない',
          explanationVi:
            '「～よりほかない」 luôn nối với **động từ thể từ điển (Vる)** → 「借りるよりほかない」. Không dùng thể quá khứ (借りた) hay bị động/khả năng (借りられる).',
          options: [
            { key: 'a', text: '{借|か}りる', noteVi: 'Đúng: Vる (借りる) + よりほかない.' },
            { key: 'b', text: '{借|か}りた', noteVi: 'Sai chia thể: Không dùng thể た trước 「よりほかない」.' },
            { key: 'c', text: '{借|か}りられる', noteVi: 'Sai nghĩa/thể: Động từ khả năng không đi với 「よりほかない」.' },
          ],
        },
        {
          id: 'skb-l23-6-2',
          number: 2,
          prompt: '{今年|ことし}は{夏休|なつやす}みもずっと{忙|いそが}しかったから、{旅行|りょこう}は(___)よりほかなかった。',
          translationVi: 'Năm nay kỳ nghỉ hè tôi cũng bận rộn suốt nên đành phải từ bỏ chuyến du lịch.',
          correctKey: 'a',
          grammarPoint: 'Vる (khẳng định, hành động cụ thể) + よりほかなかった',
          explanationVi:
            'Trước 「よりほかない」 dùng động từ thể khẳng định (あきらめる - từ bỏ), không dùng thể phủ định (あきらめない, しない).',
          options: [
            { key: 'a', text: 'あきらめる', noteVi: 'Đúng: Vる khẳng định + よりほかなかった = đành phải từ bỏ.' },
            { key: 'b', text: 'あきらめない', noteVi: 'Sai ngữ pháp & nghĩa: Không dùng thể ない trước 「よりほかない」.' },
            { key: 'c', text: 'しない', noteVi: 'Sai ngữ pháp: Thể phủ định không nối với 「よりほかない」.' },
          ],
        },
        {
          id: 'skb-l23-6-3',
          number: 3,
          prompt: 'もう{後|あと}には{引|ひ}き{返|かえ}せない。ここまできたら(___)しかない。',
          translationVi: 'Đã không thể quay đầu lại được nữa rồi. Đi đến nước này rồi thì chỉ còn cách tiến về phía trước thôi.',
          correctKey: 'b',
          grammarPoint: 'Vる + しかない (chỉ còn cách ~)',
          explanationVi:
            'Câu trước nói "đã không thể quay đầu lại được nữa", nên kết luận hợp logic là "chỉ còn cách tiến về phía trước" (前に進むしかない).',
          options: [
            { key: 'a', text: 'もう{止|や}める', noteVi: 'Sai logic: Mâu thuẫn với "không thể quay đầu lại nữa".' },
            { key: 'b', text: '{前|まえ}に{進|すす}む', noteVi: 'Đúng: Khớp hoàn toàn với ý không còn đường lui.' },
            { key: 'c', text: '{戻|もど}る', noteVi: 'Sai logic: Đã nói không thể quay lại (引き返せない).' },
          ],
        },
      ],
    },
    {
      id: 'skb-l23-s7',
      code: '7',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～べきだ／～べきではない」 (Nên / Không nên — nêu chủ trương, lẽ phải).',
      focusTag: '⑦ ～べきだ・～べきではない',
      questions: [
        {
          id: 'skb-l23-7-1',
          number: 1,
          prompt: '{子供|こども}はできるだけたくさん{外|そと}で(___)べきです。',
          translationVi: 'Nên cho trẻ con chơi ở ngoài trời càng nhiều càng tốt.',
          correctKey: 'c',
          grammarPoint: 'Vる (thể từ điển) + べきだ',
          explanationVi:
            '「～べきだ」 nối với **động từ thể từ điển (Vる)**. Thể sai khiến của 「遊ぶ」 là 「遊ばせる」 → 「遊ばせるべきです」.',
          options: [
            { key: 'a', text: '{遊|あそ}ばせ', noteVi: 'Sai chia thể: Thiếu る (phải là thể từ điển).' },
            { key: 'b', text: '{遊|あそ}ばせている', noteVi: 'Sai chia thể: Không dùng thể ている với 「べきだ」 ở ngữ cảnh này.' },
            { key: 'c', text: '{遊|あそ}ばせる', noteVi: 'Đúng: Vる (遊ばせる) + べきです.' },
          ],
        },
        {
          id: 'skb-l23-7-2',
          number: 2,
          prompt: '{目上|めうえ}の{人|ひと}にそんな{失礼|しつれい}なことを(___)。',
          translationVi: 'Không nên nói những lời thất lễ như thế với người bề trên.',
          correctKey: 'a',
          grammarPoint: 'Phủ định của ～べきだ là ～べきではない',
          explanationVi:
            'Dạng phủ định chuẩn là **「Vる + べきではない」** (言うべきではない), KHÔNG chia động từ phía trước sang thể phủ định thành 「言わないべきだ」 hay 「言わぬべきだ」.',
          options: [
            { key: 'a', text: '{言|い}うべきではない', noteVi: 'Đúng: Cấu trúc phủ định chuẩn 「Vる + べきではない」.' },
            { key: 'b', text: '{言|い}わないべきだ', noteVi: 'Sai ngữ pháp: Không dùng Vない trước 「べきだ」.' },
            { key: 'c', text: '{言|い}わぬべきだ', noteVi: 'Sai ngữ pháp: Không tồn tại dạng kết nối này.' },
          ],
        },
        {
          id: 'skb-l23-7-3',
          number: 3,
          prompt: '{大学|だいがく}に{入|はい}るには{入学試験|にゅうがくしけん}に(___)。',
          translationVi: 'Để vào đại học thì bắt buộc phải đỗ kỳ thi tuyển sinh.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～べきだ (chủ trương) vs ～なければならない (quy tắc bắt buộc)',
          explanationVi:
            '「～べきだ」 diễn tả chủ trương, quan điểm cá nhân về lẽ phải, **KHÔNG dùng cho quy định/điều kiện bắt buộc đã định sẵn** như điều kiện thi đỗ đại học. Với quy định khách quan phải dùng 「合格しなければならない」.',
          options: [
            { key: 'a', text: '{合格|ごうかく}したほうがいい', noteVi: 'Sai sắc thái: Nghe như lời khuyên nhẹ, không đúng tính bắt buộc.' },
            { key: 'b', text: '{合格|ごうかく}するべきだ', noteVi: 'Sai cách dùng: 「べきだ」 không dùng cho quy tắc/điều kiện khách quan.' },
            { key: 'c', text: '{合格|ごうかく}しなければならない', noteVi: 'Đúng: Diễn tả điều kiện bắt buộc theo quy định.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l23-s8',
      code: '1~7',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 7 mẫu ngữ pháp Bài 23.',
      focusTag: 'Tổng hợp Bài 23 (1~7)',
      questions: [
        {
          id: 'skb-l23-8-1',
          number: 1,
          prompt: '{借|か}りたものは{必|かなら}ず{返|かえ}す(___)。',
          translationVi: 'Đồ đã mượn thì nhất định phải trả lại.',
          correctKey: 'b',
          grammarPoint: '～べきだ (đạo lý/nghĩa vụ đương nhiên phải làm)',
          explanationVi:
            'Khẳng định lẽ phải, nghĩa vụ đạo đức "đã mượn nhất định phải trả" → dùng 「返すべきた」. 「に越したことはない」 mang nghĩa quá nhẹ ("trả được thì tốt hơn", không hợp với 「必ず」).',
          options: [
            { key: 'a', text: 'にほかならない', noteVi: 'Sai kết nối & nghĩa: Động từ không đi thẳng với 「にほかならない」.' },
            { key: 'b', text: 'べきだ', noteVi: 'Đúng: Khẳng định lẽ phải "nhất định nên/phải trả".' },
            { key: 'c', text: 'に{越|こ}したことはない', noteVi: 'Sai sắc thái: Không hợp với phó từ bắt buộc 「必ず」.' },
          ],
        },
        {
          id: 'skb-l23-8-2',
          number: 2,
          prompt: 'この{問題集|もんだいしゅう}もだいぶ{進|すす}んだ{気|き}がするが、まだ{半分|はんぶん}{終|お}わった(___)。',
          translationVi: 'Tôi có cảm giác cuốn sách bài tập này cũng đã làm được khá nhiều rồi, nhưng thực ra mới chỉ xong có một nửa mà thôi.',
          correctKey: 'a',
          grammarPoint: 'Vた + にすぎない (mới chỉ ~ mà thôi)',
          explanationVi:
            'Nhấn mạnh mức độ vẫn còn ít ("mới chỉ xong một nửa thôi") → 「終わったにすぎない」. 「に越したことはない」 không nối với thể quá khứ (Vた).',
          options: [
            { key: 'a', text: 'にすぎない', noteVi: 'Đúng: "Mới chỉ xong một nửa mà thôi".' },
            { key: 'b', text: 'にほかならない', noteVi: 'Sai kết nối & nghĩa.' },
            { key: 'c', text: 'に{越|こ}したことはない', noteVi: 'Sai kết nối & nghĩa: Không đi với Vた và sai ý câu.' },
          ],
        },
        {
          id: 'skb-l23-8-3',
          number: 3,
          prompt: 'わたしが{禁煙|きんえん}をうるさく{言|い}うのは、{夫|おっと}の{健康|けんこう}を{心配|しんぱい}するから(___)。',
          translationVi: 'Việc tôi cứ cằn nhằn chuyện bỏ thuốc lá chẳng qua chính là vì tôi lo lắng cho sức khỏe của chồng mình.',
          correctKey: 'c',
          grammarPoint: '～からにほかならない (chính là vì ~ chứ không vì gì khác)',
          explanationVi:
            'Cấu trúc nhấn mạnh lý do duy nhất: **「～のは、～からにほかならない」**.',
          options: [
            { key: 'a', text: 'というものだ', noteVi: 'Sai kết nối: Không đi sau 「～から」.' },
            { key: 'b', text: 'にすぎない', noteVi: 'Sai sắc thái: Câu đang khẳng định lý do thực sự, và kết nối chuẩn cho 「～のは～から」 là 「にほかならない」.' },
            { key: 'c', text: 'にほかならない', noteVi: 'Đúng: 「～からにほかならない」 = chính là vì ~.' },
          ],
        },
        {
          id: 'skb-l23-8-4',
          number: 4,
          prompt: 'やるといった{仕事|しごと}を{途中|とちゅう}で{投|な}げ{出|だ}すなんて、{無責任|むせきにん}(___)。',
          translationVi: 'Đã nói làm rồi mà lại bỏ dở giữa chừng thì đúng là vô trách nhiệm.',
          correctKey: 'a',
          grammarPoint: 'Từ đánh giá (無責任) + というものだ',
          explanationVi:
            'Đánh giá cảm thán bản chất của hành vi ("bỏ dở giữa chừng đúng là vô trách nhiệm") → dùng 「無責任というものだ」. 「にすぎない」 cần 「である」 (và sai nghĩa), còn 「よりほかない」 chỉ nối với động từ.',
          options: [
            { key: 'a', text: 'というものだ', noteVi: 'Đúng: Đánh giá cảm thán "quả đúng là vô trách nhiệm".' },
            { key: 'b', text: 'にすぎない', noteVi: 'Sai kết nối & nghĩa.' },
            { key: 'c', text: 'であるよりほかない', noteVi: 'Sai ngữ pháp & nghĩa.' },
          ],
        },
        {
          id: 'skb-l23-8-5',
          number: 5,
          prompt: 'どんな{仕事|しごと}も{早|はや}めに{手|て}をつける(___)。',
          translationVi: 'Bất cứ công việc nào thì bắt tay vào làm sớm vẫn là tốt nhất.',
          correctKey: 'c',
          grammarPoint: 'Vる + に越したことはない (làm sớm vẫn tốt hơn)',
          explanationVi:
            'Bắt tay vào làm sớm thì "càng sớm càng tốt / không gì bằng làm sớm" → 「手をつけるに越したことはない」. 「よりほかない」 (đành phải) hay 「べきではない」 (không nên) đều sai nghĩa.',
          options: [
            { key: 'a', text: 'よりほかない', noteVi: 'Sai nghĩa: "đành phải làm sớm" không tự nhiên.' },
            { key: 'b', text: 'べきではない', noteVi: 'Sai nghĩa: "không nên làm sớm" là ngược nghĩa.' },
            { key: 'c', text: 'に{越|こ}したことはない', noteVi: 'Đúng: "Bắt tay vào làm sớm vẫn là tốt nhất".' },
          ],
        },
        {
          id: 'skb-l23-8-6',
          number: 6,
          prompt: '{冬|ふゆ}は(___)。あまり{寒|さむ}い{寒|さむ}いと{言|い}うな。',
          translationVi: 'Mùa đông vốn dĩ là lạnh mà. Đừng có kêu lạnh mãi thế.',
          correctKey: 'b',
          grammarPoint: 'Tính từ + ものだ (bản chất tự nhiên hiển nhiên)',
          explanationVi:
            'Diễn tả bản chất tự nhiên không thể tránh khỏi của mùa đông ("mùa đông vốn dĩ là lạnh") → 「寒いものだ」.',
          options: [
            { key: 'a', text: '{寒|さむ}いに{越|こ}したことはない', noteVi: 'Sai nghĩa: "càng lạnh càng tốt" là vô lý.' },
            { key: 'b', text: '{寒|さむ}いものだ', noteVi: 'Đúng: Bản chất tự nhiên "mùa đông vốn dĩ là lạnh".' },
            { key: 'c', text: '{寒|さむ}いにすぎない', noteVi: 'Sai nghĩa: "chỉ là lạnh thôi" không hợp sắc thái khuyên nhủ.' },
          ],
        },
      ],
    },
  ],
};
