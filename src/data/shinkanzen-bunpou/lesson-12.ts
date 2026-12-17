import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson12: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-12',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}12{課|か} {強|つよ}く{否定|ひてい}する・{強|つよ}く{否定|ひてい}しない — {練習|れんしゅう}',
  titleVi: 'Bài 12: Phủ định mạnh / Phủ định nhẹ (Bài tập thực hành)',
  subtitle: '23 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～わけがない, ～どころではない／～どころか, ～ものか, ～わけではない, ～というものではない',
  sourcePages: 'Sách tr. 58–59 (PDF tr. 68–69) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l12-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～わけがない」 (Chắc chắn không đời nào ~ / Không thể nào có chuyện ~).',
      focusTag: '① ～わけがない',
      questions: [
        {
          id: 'skb-l12-1-1',
          number: 1,
          prompt: 'うちの{母|はは}が{毎日|まいにち}(___)わけがない。{三|みっ}つも{仕事|しごと}を{抱|かか}えているのだ。',
          translationVi: 'Không đời nào mẹ tôi ngày nào cũng rảnh rỗi được. Mẹ đang ôm tận ba công việc đấy.',
          correctKey: 'c',
          grammarPoint: 'Tính từ đuôi な (な) + わけがない',
          explanationVi:
            'Cách kết nối của 「わけがない」: Tính từ đuôi な phải chia về **な** trước 「わけがない」 (暇なわけがない). Không dùng 「暇わけがない」 hay 「暇だわけがない」.',
          options: [
            { key: 'a', text: '{暇|ひま}', noteVi: 'Sai kết nối: Thiếu な trước わけがない.' },
            { key: 'b', text: '{暇|ひま}だ', noteVi: 'Sai kết nối: Không giữ だ trước わけがない.' },
            { key: 'c', text: '{暇|ひま}な', noteVi: 'Đúng: Tính từ đuôi な + なわけがない.' },
          ],
        },
        {
          id: 'skb-l12-1-2',
          number: 2,
          prompt: 'あれ？ {西本|にしもと}さんはまだ？ {大事|だいじ}な{約束|やくそく}があるから(___)わけがないんだけど。',
          translationVi: 'Ủa? Anh Nishimoto vẫn chưa tới à? Có cuộc hẹn quan trọng thế kia nên không đời nào anh ấy không tới đâu mà.',
          correctKey: 'b',
          grammarPoint: 'Vない + わけがない (không đời nào không ~ = chắc chắn sẽ ~)',
          explanationVi:
            'Vì có cuộc hẹn quan trọng (大事な約束がある) nên chắc chắn anh ấy sẽ đến → 「来ないわけがない」 (không đời nào lại không đến). Nếu chọn 「来るわけがない」 sẽ bị ngược nghĩa thành "không đời nào đến".',
          options: [
            { key: 'a', text: '{来|く}る', noteVi: 'Sai nghĩa: "không đời nào đến" mâu thuẫn với việc có hẹn quan trọng.' },
            { key: 'b', text: '{来|こ}ない', noteVi: 'Đúng: Phủ định kép 「来ないわけがない」 = chắc chắn sẽ đến.' },
            { key: 'c', text: 'わからない', noteVi: 'Sai nghĩa: Không khớp với tình huống chờ người đến.' },
          ],
        },
        {
          id: 'skb-l12-1-3',
          number: 3,
          prompt: 'あの{人|ひと}が{事故|じこ}を{起|お}こす(___)。とても{注意深|ちゅういぶか}い{人|ひと}なんだから。',
          translationVi: 'Không thể nào có chuyện người đó gây ra tai nạn được. Vì anh ấy là người vô cùng cẩn trọng cơ mà.',
          correctKey: 'a',
          grammarPoint: 'Phân biệt ～わけがない (phủ định tuyệt đối) vs ～わけではない (phủ định một phần)',
          explanationVi:
            'Vế sau đưa ra lý do chắc nịch 「とても注意深い人なんだから」 (vì là người cực kỳ cẩn thận cơ mà) để bác bỏ hoàn toàn khả năng gây tai nạn → dùng 「わけがない」 (không đời nào). 「わけではない」 chỉ là phủ định nhẹ/một phần (không hẳn là).',
          options: [
            { key: 'a', text: 'わけがない', noteVi: 'Đúng: Phủ định mạnh mẽ dựa trên căn cứ rõ ràng.' },
            { key: 'b', text: 'わけではない', noteVi: 'Sai sắc thái: Chỉ mang nghĩa "không hẳn là", quá yếu.' },
            { key: 'c', text: 'というわけではない', noteVi: 'Sai sắc thái: Mang nghĩa "không có nghĩa là", không hợp ngữ cảnh.' },
          ],
        },
        {
          id: 'skb-l12-1-4',
          number: 4,
          prompt: '5{時|じ}に(___)わけがないでしょう。{仕事|しごと}がこんなにたまっているんです。',
          translationVi: 'Làm gì có chuyện 5 giờ về được chứ. Công việc đang chất đống thế này cơ mà.',
          correctKey: 'a',
          grammarPoint: 'V（ thể thường） + わけがない (không dùng そうな trước わけがない)',
          explanationVi:
            'Công việc chất đống nên **không thể về lúc 5 giờ** → 「帰れるわけがない」 (không đời nào có thể về được). Câu c bị ngược nghĩa (không đời nào không về được), còn câu b 「帰れそうな」 mang nghĩa phỏng đoán dư thừa không đi với 「わけがない」.',
          options: [
            { key: 'a', text: '{帰|かえ}れる', noteVi: 'Đúng: Thể khả năng 「帰れるわけがない」 = không thể nào về được.' },
            { key: 'b', text: '{帰|かえ}れそうな', noteVi: 'Sai: Không dùng dạng phỏng đoán 「～そうな」 trước 「わけがない」.' },
            { key: 'c', text: '{帰|かえ}れない', noteVi: 'Sai nghĩa: Thành ra "chắc chắn về được lúc 5 giờ".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l12-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～どころではない・～どころか」 (Nào có phải lúc ~ / Đừng nói là ~ mà thậm chí còn ngược lại).',
      focusTag: '② ～どころではない・～どころか',
      questions: [
        {
          id: 'skb-l12-2-1',
          number: 1,
          prompt: 'わたしの{家|いえ}の{近|ちか}くは(___)どころか、うるさくて{眠|ねむ}れないこともあるんですよ。',
          translationVi: 'Gần nhà tôi đừng nói là yên tĩnh, có những lúc còn ồn ào đến mức không ngủ được ấy chứ.',
          correctKey: 'c',
          grammarPoint: 'Tính từ đuôi な (な) + どころか',
          explanationVi:
            'Trước 「どころか」, tính từ đuôi な có thể dùng dạng bỏ だ hoặc **な** (静かどころか / 静かなどころか). Không dùng 「静かの」 hay 「静かだ」.',
          options: [
            { key: 'a', text: '{静|しず}かの', noteVi: 'Sai kết nối: Tính từ đuôi な không dùng の.' },
            { key: 'b', text: '{静|しず}かだ', noteVi: 'Sai kết nối: Không giữ だ trước どころか.' },
            { key: 'c', text: '{静|しず}かな', noteVi: 'Đúng: 「静かなどころか」 = đừng nói là yên tĩnh.' },
          ],
        },
        {
          id: 'skb-l12-2-2',
          number: 2,
          prompt: 'A「バーゲンどうだった？ {少|すこ}しは{買|か}いたい{物|もの}があった？」\nB「{少|すこ}しどころじゃないよ。(___)。」',
          translationVi: 'A: "Đợt giảm giá thế nào? Có chút đồ nào muốn mua không?" — B: "Đâu chỉ một chút đâu. Có cực kỳ nhiều luôn ấy."',
          correctKey: 'b',
          grammarPoint: 'A どころじゃない (vượt xa mức A rất nhiều)',
          explanationVi:
            '「少しどころじゃない」 nghĩa là "nào có phải chỉ một chút — mà là **nhiều hơn thế rất nhiều**" → chọn 「すごくたくさんあったよ」. Câu a (hầu như không có) và c (tàm tạm) không tạo được sự nhấn mạnh vượt trội.',
          options: [
            { key: 'a', text: 'あまりなかったよ', noteVi: 'Sai: Đi ngược chiều nhấn mạnh mức độ cao hơn của 「少しどころじゃない」.' },
            { key: 'b', text: 'すごくたくさんあったよ', noteVi: 'Đúng: Vượt xa mức "một chút" -> cực kỳ nhiều.' },
            { key: 'c', text: 'まあまあだったよ', noteVi: 'Sai: Mức độ bình thường, không tương xứng.' },
          ],
        },
        {
          id: 'skb-l12-2-3',
          number: 3,
          prompt: '{弟|おとうと}のアパートにはエアコンどころか(___)。',
          translationVi: 'Căn hộ của em trai tôi đừng nói là điều hòa, ngay cả quạt máy cũng không có.',
          correctKey: 'a',
          grammarPoint: 'A どころか B もない (đừng nói A, đến mức thấp hơn là B cũng không có)',
          explanationVi:
            '「エアコンどころか」 (đừng nói là điều hòa — thứ cao cấp/đắt hơn) phải đi với một thứ **cơ bản hơn cùng loại** nhưng cũng không có → 「扇風機もない」 (ngay cả quạt máy cũng không có). Câu b (có tivi) sai chiều phủ định, câu c (không có ô tô) sai thang bậc (ô tô còn đắt hơn điều hòa).',
          options: [
            { key: 'a', text: '{扇風機|せんぷうき}もない', noteVi: 'Đúng: Ngay cả quạt máy (cơ bản hơn điều hòa) cũng không có.' },
            { key: 'b', text: 'テレビはある', noteVi: 'Sai: Không cùng chiều nhấn mạnh sự thiếu thốn.' },
            { key: 'c', text: '{車|くるま}がない', noteVi: 'Sai thang bậc: Ô tô không phải thứ nhỏ/cơ bản hơn điều hòa trong phòng trọ.' },
          ],
        },
        {
          id: 'skb-l12-2-4',
          number: 4,
          prompt: 'わたしは{外国旅行|がいこくりょこう}どころか(___)',
          translationVi: 'Tôi đừng nói là du lịch nước ngoài, đến du lịch trong nước cũng hiếm khi đi được.',
          correctKey: 'b',
          grammarPoint: 'A どころか B もめったにできない (ngay cả mức thấp hơn cũng khó làm)',
          explanationVi:
            'Vế trước là 「外国旅行どころか」 (đừng nói là du lịch nước ngoài), nên vế sau phải nói đến mức **thấp hơn nhưng vẫn mang nghĩa phủ định/khó khăn** → 「国内旅行もめったにできない」 (du lịch trong nước cũng hiếm khi làm được).',
          options: [
            { key: 'a', text: '{国内旅行|こくないりょこう}には{何度|なんど}も{行|い}った', noteVi: 'Sai: Mang nghĩa khẳng định tích cực, không hợp 「どころか」.' },
            { key: 'b', text: '{国内旅行|こくないりょこう}もめったにできない', noteVi: 'Đúng: Ngay cả du lịch trong nước cũng hiếm khi đi nổi.' },
            { key: 'c', text: '{国内旅行|こくないりょこう}に{行|い}ってみたい', noteVi: 'Sai: Câu bày tỏ mong muốn không tạo tương phản thực tế.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l12-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものか・～もんか」 (Đời nào mà ~ / Làm gì có chuyện ~ — phủ định mạnh mang cảm xúc).',
      focusTag: '③ ～ものか・～もんか',
      questions: [
        {
          id: 'skb-l12-3-1',
          number: 1,
          prompt: 'こんなきついアルバイト、ひろしが(___)もんか。',
          translationVi: 'Công việc làm thêm nặng nhọc thế này, đời nào Hiroshi làm nổi chứ!',
          correctKey: 'b',
          grammarPoint: 'V（khẳng định thể thường） + もんか (đời nào làm được)',
          explanationVi:
            '「～もんか」 tự bản thân đã là **phủ định mạnh** (đời nào có chuyện ~), nên động từ phía trước phải ở dạng **khẳng định** (できる → できるもんか = đời nào làm nổi). Nếu dùng 「しないもんか」 hay 「辞めるもんか」 sẽ sai hoàn toàn về nghĩa.',
          options: [
            { key: 'a', text: 'しない', noteVi: 'Sai: Phủ định + もんか không dùng kiểu này và sai nghĩa.' },
            { key: 'b', text: 'できる', noteVi: 'Đúng: 「できるもんか」 = đời nào mà làm nổi chứ!' },
            { key: 'c', text: '{辞|や}める', noteVi: 'Sai nghĩa: "đời nào bỏ việc" mâu thuẫn với việc nặng nhọc.' },
          ],
        },
        {
          id: 'skb-l12-3-2',
          number: 2,
          prompt: 'A「あしたからフランスですか。いいなあ。」\nB「{何|なに}がいいもんですか。(___)。」',
          translationVi: 'A: "Từ ngày mai chị đi Pháp à? Thích quá đi." — B: "Có gì mà thích chứ! Ngày nào cũng lịch trình công việc dày đặc ấy."',
          correctKey: 'a',
          grammarPoint: '何がいいもんですか (có gì mà thích chứ — phản bác mạnh mẽ)',
          explanationVi:
            'Người B phản bác lời khen của A bằng 「何がいいもんですか」 (có gì mà tốt đẹp chứ!), nên câu tiếp theo phải nêu **lý do vất vả/không hề thích thú** → 「毎日仕事でハードスケジュールですよ」 (ngày nào cũng lịch công việc căng thẳng).',
          options: [
            { key: 'a', text: '{毎日|まいにち}{仕事|しごと}でハードスケジュールですよ', noteVi: 'Đúng: Giải thích lý do chuyến đi rất vất vả, chẳng có gì thích.' },
            { key: 'b', text: 'いいところがあったら{教|おし}えてください', noteVi: 'Sai: Mâu thuẫn với thái độ phủ định "chẳng có gì thích".' },
            { key: 'c', text: 'お{土産|みやげ}を{買|か}ってきますよ', noteVi: 'Sai: Không giải thích cho lời phản bác trước đó.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l12-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～わけではない・～というわけではない」 (Không hẳn là ~ / Không phải lúc nào cũng ~).',
      focusTag: '④ ～わけではない・～というわけではない',
      questions: [
        {
          id: 'skb-l12-4-1',
          number: 1,
          prompt: 'わたしは(___)というわけではありませんよ。{今日|きょう}はたまたま{休|やす}みなのです。',
          translationVi: 'Tôi không phải lúc nào cũng rảnh rỗi đâu nhé. Chẳng qua hôm nay tình cờ được nghỉ thôi.',
          correctKey: 'c',
          grammarPoint: 'Từ chỉ sự toàn bộ (いつも) + というわけではない (phủ định một phần)',
          explanationVi:
            'Vế sau giải thích 「今日はたまたま休みなのです」 (hôm nay tình cờ nghỉ thôi), tức là phủ định suy nghĩ "lúc nào cũng rảnh" → 「いつも暇だというわけではありません」. Câu a (bây giờ rảnh) lại mâu thuẫn vì hôm nay đúng là đang nghỉ, còn câu b (lúc nào cũng bận) lệch logic giải thích.',
          options: [
            { key: 'a', text: '{今|いま}、{暇|ひま}だ', noteVi: 'Sai logic: Hôm nay đúng là đang nghỉ nên không phủ định "bây giờ rảnh".' },
            { key: 'b', text: 'いつも{忙|いそが}しい', noteVi: 'Sai ngữ cảnh: Không khớp với câu giải thích "hôm nay tình cờ nghỉ".' },
            { key: 'c', text: 'いつも{暇|ひま}だ', noteVi: 'Đúng: Phủ định một phần với 「いつも」 = không phải lúc nào cũng rảnh.' },
          ],
        },
        {
          id: 'skb-l12-4-2',
          number: 2,
          prompt: '{両親|りょうしん}には{僕|ぼく}の{気持|きも}ちを{丁寧|ていねい}に{説明|せつめい}したが、{説明|せつめい}したからといって(___)わけではない。',
          translationVi: 'Tôi đã giải thích cẩn thận cảm xúc của mình với bố mẹ, nhưng không phải cứ giải thích là sẽ được hiểu cho.',
          correctKey: 'b',
          grammarPoint: '～からといって + V（khẳng định）+ わけではない',
          explanationVi:
            'Cấu trúc 「～からといって〜わけではない」 (không phải cứ hễ A thì sẽ B) phủ định kết quả tích cực vốn được kỳ vọng từ hành động giải thích → 「わかってもらえるわけではない」 (không hẳn sẽ được bố mẹ hiểu cho).',
          options: [
            { key: 'a', text: 'わからない', noteVi: 'Sai nghĩa: Thành phủ định kép "không phải là không hiểu".' },
            { key: 'b', text: 'わかってもらえる', noteVi: 'Đúng: Không phải cứ giải thích là được bố mẹ hiểu cho.' },
            { key: 'c', text: 'わかってもらえない', noteVi: 'Sai nghĩa: Ngược với mạch 「〜が、説明したからといって」.' },
          ],
        },
        {
          id: 'skb-l12-4-3',
          number: 3,
          prompt: '{実際|じっさい}に(___)わけではないが、{女優|じょゆう}の{松井|まつい}あやこは{優|やさ}しい{人|ひと}だと{思|おも}う。',
          translationVi: 'Tuy không phải là đã từng gặp mặt trực tiếp, nhưng tôi nghĩ nữ diễn viên Ayako Matsui là một người dịu dàng.',
          correctKey: 'a',
          grammarPoint: '実際にVたわけではないが (tuy không phải là thực sự đã ~ nhưng...)',
          explanationVi:
            '「～わけではないが」 dùng để rào trước một điều mình không có/chưa làm (không phải là đã gặp trực tiếp: 実際に会ったわけではないが) rồi đưa ra suy đoán/cảm nhận. Nếu dùng phủ định (会っていない / 知らない) trước 「わけではない」 sẽ thành nghĩa "không phải là chưa gặp (= đã gặp)" — sai logic.',
          options: [
            { key: 'a', text: '{会|あ}った', noteVi: 'Đúng: 「実際に会ったわけではないが」 = tuy chưa từng gặp ngoài đời nhưng...' },
            { key: 'b', text: '{会|あ}っていない', noteVi: 'Sai nghĩa: Phủ định kép thành "không phải là chưa gặp".' },
            { key: 'c', text: '{知|し}らない', noteVi: 'Sai nghĩa và không khớp với 「実際に」.' },
          ],
        },
        {
          id: 'skb-l12-4-4',
          number: 4,
          prompt: '{生物|せいぶつ}の{先生|せんせい}が{生物|せいぶつ}のことを(___)わけではない。',
          translationVi: 'Không phải hễ là giáo viên sinh học thì cái gì về sinh vật cũng biết hết đâu.',
          correctKey: 'b',
          grammarPoint: 'Từ chỉ sự toàn bộ (何でも) + わけではない',
          explanationVi:
            'Để phủ định một phần sự hiểu biết của giáo viên sinh học, cần từ chỉ toàn bộ **「何でも」** (cái gì cũng) kết hợp với 「わけではない」 → 「何でも知っているわけではない」 (không phải cái gì cũng biết). Nếu nói 「知っているわけではない」 (không biết) thì sai sự thật, còn 「何も知らない」 thì lại thành phủ định kép thiếu tự nhiên.',
          options: [
            { key: 'a', text: '{知|し}っている', noteVi: 'Sai nghĩa: Nói giáo viên sinh học không biết về sinh vật là vô lý.' },
            { key: 'b', text: '{何|なん}でも{知|し}っている', noteVi: 'Đúng: Phủ định một phần "không phải cái gì cũng biết hết".' },
            { key: 'c', text: '{何|なに}も{知|し}らない', noteVi: 'Sai logic: Không tự nhiên trong câu nhận định chung.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l12-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～というものではない・～というものでもない」 (Không phải cứ ~ là xong / Không phải bản chất là ~).',
      focusTag: '⑤ ～というものではない・～というものでもない',
      questions: [
        {
          id: 'skb-l12-5-1',
          number: 1,
          prompt: '(___)というものではない。{品質|ひんしつ}が{問題|もんだい}だ。',
          translationVi: 'Không phải cứ rẻ là được đâu. Chất lượng mới là vấn đề.',
          correctKey: 'a',
          grammarPoint: 'Điều kiện (～ばいい) + というものではない',
          explanationVi:
            '「～というものではない」 thường đi kèm dạng điều kiện **「～ばいい」** để bác bỏ quan niệm phiến diện (chỉ cần thỏa mãn điều kiện đó là đủ) → 「安ければいいというものではない」 (không phải cứ rẻ là xong).',
          options: [
            { key: 'a', text: '{安|やす}ければいい', noteVi: 'Đúng: Mẫu kinh điển 「～ばいいというものではない」.' },
            { key: 'b', text: '{安|やす}いといい', noteVi: 'Sai: 「～といい」 mang nghĩa ước mong (giá mà rẻ), không hợp.' },
            { key: 'c', text: '{安|やす}くてもいい', noteVi: 'Sai nghĩa: "dù rẻ cũng được" sai logic.' },
          ],
        },
        {
          id: 'skb-l12-5-2',
          number: 2,
          prompt: '{便利|べんり}なものなら(___)というものでもない。',
          translationVi: 'Không phải cứ là đồ tiện lợi thì nhất định sẽ bán chạy đâu.',
          correctKey: 'c',
          grammarPoint: '～なら必ず～ + というものでもない',
          explanationVi:
            '「～というものでもない」 bác bỏ tính **tất yếu/chắc chắn** (必ず売れる — nhất định bán được). Không đi với các từ vốn đã mang nghĩa phỏng đoán không chắc chắn như 「たぶん〜だろう」 hay 「～かもしれない」.',
          options: [
            { key: 'a', text: 'たぶん{売|う}れるだろう', noteVi: 'Sai: Không dùng câu phỏng đoán 「たぶん〜だろう」 trước というものでもない.' },
            { key: 'b', text: '{売|う}れるかもしれない', noteVi: 'Sai: 「かもしれない」 vốn đã không khẳng định chắc chắn.' },
            { key: 'c', text: '{必|かなら}ず{売|う}れる', noteVi: 'Đúng: Bác bỏ sự khẳng định tuyệt đối 「必ず売れる」.' },
          ],
        },
        {
          id: 'skb-l12-5-3',
          number: 3,
          prompt: '{責任|せきにん}をとって(___)というものではない。それでは{何|なに}も{解決|かいけつ}しない。',
          translationVi: 'Không phải cứ nhận trách nhiệm rồi từ chức là xong chuyện đâu. Làm thế chẳng giải quyết được gì cả.',
          correctKey: 'a',
          grammarPoint: '～ばそれですむ + というものではない',
          explanationVi:
            'Cụm cố định rất hay gặp ở N2: 「辞めればそれですむというものではない」 (không phải cứ nghỉ việc là xong chuyện đâu), khớp hoàn toàn với câu sau 「それでは何も解決しない」.',
          options: [
            { key: 'a', text: '{辞|や}めればそれですむ', noteVi: 'Đúng: "cứ từ chức là xong" -> bác bỏ cách xử lý hời hợt.' },
            { key: 'b', text: '{辞|や}めなくてもすむ', noteVi: 'Sai nghĩa: "không cần nghỉ cũng xong" ngược logic.' },
            { key: 'c', text: '{辞|や}めたほうがいい', noteVi: 'Sai: Không đi với lời khuyên 「～たほうがいい」 theo kiểu này.' },
          ],
        },
        {
          id: 'skb-l12-5-4',
          number: 4,
          prompt: 'タクシーで{行|い}けば(___)というものではない。',
          translationVi: 'Không phải cứ đi bằng taxi là sẽ đến sớm đâu (còn tùy tắc đường nữa).',
          correctKey: 'b',
          grammarPoint: '～というものではない nói về quy luật/nhận định chung, không nói con số cụ thể',
          explanationVi:
            '「～というものではない」 diễn tả **chủ trương/nhận định chung về bản chất sự việc** (đi taxi chưa chắc đã đến sớm: 早く着く), KHÔNG dùng cho con số thực tế cụ thể (20 phút, 1.500 yên).',
          options: [
            { key: 'a', text: '20{分|ぷん}でかかる', noteVi: 'Sai: Số liệu cụ thể (và 「20分でかかる」 cũng sai trợ từ).' },
            { key: 'b', text: '{早|はや}く{着|つ}く', noteVi: 'Đúng: Nhận định chung "không phải cứ đi taxi là đến nhanh".' },
            { key: 'c', text: '1,500{円|えん}{必要|ひつよう}だ', noteVi: 'Sai: Không dùng cho con số thực tế cụ thể.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l12-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 12.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l12-6-1',
          number: 1,
          prompt: '{何|なん}でもお{金|かね}で{買|か}える(___)。お{金|かね}では{買|か}えないものもある。',
          translationVi: 'Không phải cái gì cũng mua được bằng tiền. Cũng có những thứ không thể mua bằng tiền.',
          correctKey: 'c',
          grammarPoint: '何でも～ + わけではない (phủ định một phần)',
          explanationVi:
            'Từ khóa 「何でも」 (cái gì cũng) kết hợp với vế sau 「買えないものもある」 (cũng có thứ không mua được) → mẫu phủ định một phần chuẩn mực 「～わけではない」. 「ものではない」 có nghĩa "không nên" (đạo lý) nên sai nghĩa ở đây.',
          options: [
            { key: 'a', text: 'どころではない', noteVi: 'Sai nghĩa: Không phải tình huống bận rộn/nghiêm trọng.' },
            { key: 'b', text: 'ものではない', noteVi: 'Sai: 「Vるものではない」 mang nghĩa khuyên răn "không nên làm".' },
            { key: 'c', text: 'わけではない', noteVi: 'Đúng: Phủ định một phần "không phải thứ gì cũng mua được bằng tiền".' },
          ],
        },
        {
          id: 'skb-l12-6-2',
          number: 2,
          prompt: '{国|くに}に{何度|なんど}も{電話|でんわ}をかけたので、{今月|こんげつ}の{電話代|でんわだい}は2{万円|まんえん}ぐらいかかるとは{思|おも}っていたが、2{万円|まんえん}(___)。5{万円|まんえん}もかかった。',
          translationVi: 'Vì gọi điện về nước nhiều lần nên tôi cứ nghĩ tiền điện thoại tháng này tốn khoảng 2 man yên, ai ngờ đâu chỉ 2 man. Tốn tận 5 man yên cơ.',
          correctKey: 'a',
          grammarPoint: 'N + どころではなかった (vượt xa mức N rất nhiều)',
          explanationVi:
            'Dự đoán tốn 2 man nhưng thực tế tốn tới 5 man (vượt xa 2 man) → dùng 「2万円どころではなかった」 (nào có phải chỉ 2 man!).',
          options: [
            { key: 'a', text: 'どころではなかった', noteVi: 'Đúng: Vượt xa con số 2 man yên.' },
            { key: 'b', text: 'かかるもんか', noteVi: 'Sai nghĩa: "đời nào tốn 2 man" (ý là ít hơn/không tốn).' },
            { key: 'c', text: 'というものでもなかった', noteVi: 'Sai: Không dùng cho số tiền thực tế cụ thể.' },
          ],
        },
        {
          id: 'skb-l12-6-3',
          number: 3,
          prompt: 'わたしは、{納豆|なっとう}は{嫌|きら}いな(___)のですが、めったに{食|た}べません。',
          translationVi: 'Tôi không hẳn là ghét đậu nành lên men (natto), nhưng cũng hiếm khi ăn.',
          correctKey: 'b',
          grammarPoint: 'Tính từ đuôi な (な) + わけではない (không hẳn là ~)',
          explanationVi:
            'Vế sau là 「めったに食べません」 (hiếm khi ăn), nên vế trước là phủ định nhẹ nhàng "không phải là ghét" → 「嫌いなわけではない」. Nếu dùng 「わけがない」 (không đời nào ghét) thì quá mạnh và vô lý.',
          options: [
            { key: 'a', text: 'わけがない', noteVi: 'Sai sắc thái: Quá mạnh, không hợp logic "hiếm khi ăn".' },
            { key: 'b', text: 'わけではない', noteVi: 'Đúng: Phủ định nhẹ "không hẳn là ghét".' },
            { key: 'c', text: 'どころではない', noteVi: 'Sai nghĩa và sai cách dùng.' },
          ],
        },
        {
          id: 'skb-l12-6-4',
          number: 4,
          prompt: '{携帯電話|けいたいでんわ}は{便利|べんり}だが、いつでも{好|す}きな{時|とき}に{使|つか}っていい(___)。マナーが{必要|ひつよう}だ。',
          translationVi: 'Điện thoại di động tuy tiện lợi nhưng không phải cứ thích lúc nào dùng cũng được đâu. Cần phải có phép lịch sự.',
          correctKey: 'b',
          grammarPoint: '～ていい + というものではない (không phải cứ ~ là được)',
          explanationVi:
            'Đây là câu nêu chủ trương chung về cách cư xử (マナーが必要だ) nhằm bác bỏ suy nghĩ "lúc nào dùng cũng được" → chuẩn mẫu 「～というものではない」.',
          options: [
            { key: 'a', text: 'どころではない', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'というものではない', noteVi: 'Đúng: Bác bỏ quan niệm sai lầm "cứ tiện là dùng tùy tiện".' },
            { key: 'c', text: 'ものですか', noteVi: 'Sai sắc thái: 「ものですか」 dùng để phản bác cảm tính cá nhân.' },
          ],
        },
        {
          id: 'skb-l12-6-5',
          number: 5,
          prompt: '{大|おお}きい{地震|じしん}があっても、この{家|いえ}が{倒|たお}れたりする(___)。{絶対大丈夫|ぜったいだいじょうぶ}だよ！',
          translationVi: 'Dù có động đất lớn đi nữa, đời nào ngôi nhà này bị đổ được chứ! Chắc chắn an toàn tuyệt đối mà!',
          correctKey: 'a',
          grammarPoint: 'Vる + もんか (phủ định cảm tính cực mạnh trong văn nói)',
          explanationVi:
            'Câu cuối mang giọng điệu văn nói khẳng định chắc nịch đầy cảm xúc 「絶対大丈夫だよ！」 (chắc chắn ổn mà!) → khớp 100% với 「もんか」 (đời nào có chuyện bị đổ!). 「わけではない」 quá yếu, còn 「どころではない」 sai nghĩa.',
          options: [
            { key: 'a', text: 'もんか', noteVi: 'Đúng: Phủ định mạnh mẽ, giàu cảm xúc, đồng điệu với 「絶対大丈夫だよ！」.' },
            { key: 'b', text: 'どころではない', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'わけではない', noteVi: 'Sai sắc thái: Quá nhẹ ("không hẳn là đổ"), lệch tông với 「絶対大丈夫」.' },
          ],
        },
      ],
    },
  ],
};
