import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson20: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-20',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}20{課|か} {結果|けっか}はどうなったか — {練習|れんしゅう}',
  titleVi: 'Bài 20: Kết quả đã trở nên như thế nào? (Bài tập thực hành)',
  subtitle: '26 câu luyện tập 6 mẫu ngữ pháp chỉ kết quả: ～たところ, ～たきり, ～あげく（に）, ～末（に）, ～ところだった, ～ずじまいだ',
  sourcePages: 'Sách tr. 92–93 (PDF tr. 102–103) · Đáp án tr. 224',
  sections: [
    {
      id: 'skb-l20-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～たところ」 (Sau khi thử làm ~ thì phát hiện ra / nhận được kết quả ~).',
      focusTag: '① ～たところ',
      questions: [
        {
          id: 'skb-l20-1-1',
          number: 1,
          prompt: '(___)ところ、{気分|きぶん}が{悪|わる}くなってしまった。',
          translationVi: 'Sau khi tôi uống loại thuốc mua về thì lại cảm thấy khó chịu trong người.',
          correctKey: 'a',
          grammarPoint: 'Vた（hành động có ý chí）+ ところ',
          explanationVi:
            'Trước 「～たところ」 phải là **động từ biểu thị hành động có ý chí** mà người nói thực hiện (買ってきた薬を飲んだ — đã uống thuốc mua về) để xem kết quả ra sao. Không dùng với trạng thái vô ý chí (仕事で疲れた) hay tính từ thời tiết (一日中暑かった).',
          options: [
            { key: 'a', text: '{買|か}ってきた{薬|くすり}を{飲|の}んだ', noteVi: 'Đúng: Hành động có ý chí → dẫn tới kết quả bất ngờ phía sau.' },
            { key: 'b', text: '{仕事|しごと}で{疲|つか}れた', noteVi: 'Sai: Trạng thái/biến đổi vô ý chí không đi trước 「ところ」.' },
            { key: 'c', text: '{一日中|いちにちじゅう}{暑|あつ}かった', noteVi: 'Sai: Tính từ đuôi い không dùng với 「～たところ」.' },
          ],
        },
        {
          id: 'skb-l20-1-2',
          number: 2,
          prompt: '{緊急|きんきゅう}の{会議|かいぎ}をするという{連絡|れんらく}を{受|う}けて{急|いそ}いで{会社|かいしゃ}に{戻|もど}ったところ、(___)。',
          translationVi: 'Nhận được liên lạc có cuộc họp khẩn cấp, tôi vội vàng quay về công ty thì thấy cuộc họp đã bắt đầu rồi.',
          correctKey: 'b',
          grammarPoint: 'Sau ～たところ là kết quả/tình huống đã phát hiện ra (thì quá khứ)',
          explanationVi:
            'Vế sau của 「～たところ」 phải là **sự thật/tình huống phát hiện ra ngay lúc đó (thì quá khứ)** → 「会議はもう始まっていた」 (cuộc họp đã bắt đầu rồi). Không dùng thì hiện tại/tương lai (a) hay quyết định chủ quan của bản thân (c).',
          options: [
            { key: 'a', text: '{会議|かいぎ}はもうすぐ{始|はじ}まる', noteVi: 'Sai thì: Vế sau của 「～たところ」 phải là sự việc ở thì quá khứ.' },
            { key: 'b', text: '{会議|かいぎ}はもう{始|はじ}まっていた', noteVi: 'Đúng: Tình huống phát hiện ra ngay khi quay về công ty.' },
            { key: 'c', text: '{会議|かいぎ}に{出|で}ることにした', noteVi: 'Sai: Không dùng quyết định/ý chí của người nói sau 「～たところ」.' },
          ],
        },
        {
          id: 'skb-l20-1-3',
          number: 3,
          prompt: 'メールを{送|おく}ったところ、(___)。',
          translationVi: 'Khi tôi gửi email đi thì ngay lập tức nhận được hồi âm.',
          correctKey: 'b',
          grammarPoint: '～たところ + Kết quả thực tế đã xảy ra ở quá khứ (すぐに返事が来た)',
          explanationVi:
            'Sau 「～たところ」 bắt buộc là **kết quả thực tế đã xảy ra ở thì quá khứ** → 「すぐに返事が来た」. Không dùng câu suy đoán tương lai 「～だろう」 (a) hay trạng thái hiện tại chưa kết thúc (c).',
          options: [
            { key: 'a', text: 'すぐに{返事|へんじ}がもらえるだろう', noteVi: 'Sai: Không đi với câu suy đoán tương lai 「～だろう」.' },
            { key: 'b', text: 'すぐに{返事|へんじ}が{来|き}た', noteVi: 'Đúng: Kết quả thực tế nhận được sau khi gửi email.' },
            { key: 'c', text: '{返事|へんじ}はまだだ', noteVi: 'Sai thì: Không ở thì quá khứ.' },
          ],
        },
        {
          id: 'skb-l20-1-4',
          number: 4,
          prompt: 'なかなか{売|う}れないので{値段|ねだん}を{下|さ}げたところ、(___)。',
          translationVi: 'Vì mãi chẳng bán được nên tôi hạ giá thử, kết quả là bán hết sạch trong nháy mắt.',
          correctKey: 'a',
          grammarPoint: '～たところ + Kết quả khách quan / ngoài tầm kiểm soát (あっと言う間に売り切れた)',
          explanationVi:
            'Vế sau phải là **kết quả khách quan đã xảy ra (quá khứ)** → 「あっと言う間に売り切れた」 (hết sạch hàng trong nháy mắt). Câu b là suy đoán 「はずだ」, còn câu c (全部売ってしまった) diễn tả hành động có chủ ý của người bán chứ không phải kết quả khách quan.',
          options: [
            { key: 'a', text: 'あっと{言|い}う{間|ま}に{売|う}り{切|き}れた', noteVi: 'Đúng: Kết quả khách quan xảy ra ngay sau khi hạ giá.' },
            { key: 'b', text: '{全部|ぜんぶ}{売|う}り{切|き}れるはずだ', noteVi: 'Sai: Suy đoán tương lai không đi với 「～たところ」.' },
            { key: 'c', text: '{全部|ぜんぶ}{売|う}ってしまった', noteVi: 'Sai sắc thái: Hành động chủ động 「売る」 không hợp bằng tự động từ 「売り切れた」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l20-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～たきり」 (Kể từ sau lần ~ đó đến nay vẫn chưa từng ~ lại).',
      focusTag: '② ～たきり',
      questions: [
        {
          id: 'skb-l20-2-1',
          number: 1,
          prompt: 'この{果物|くだもの}は(___)きり、ずっと{食|た}べていない。',
          translationVi: 'Loại trái cây này kể từ lần ăn lúc rời khỏi nước đến giờ tôi vẫn chưa ăn lại lần nào.',
          correctKey: 'a',
          grammarPoint: 'Vた（sự kiện 1 lần duy nhất trong quá khứ）+ きり',
          explanationVi:
            'Trước 「～きり」 phải là **hành động khẳng định xảy ra một lần cụ thể** làm mốc cuối cùng (国を出るとき食べた — ăn lúc rời nước). Không dùng cho thói quen lặp đi lặp lại (毎日食べた) hay thể phủ định (手に入らなかった).',
          options: [
            { key: 'a', text: '{国|くに}を{出|で}るとき{食|た}べた', noteVi: 'Đúng: Mốc sự kiện một lần cuối cùng trong quá khứ.' },
            { key: 'b', text: '{国|くに}では{毎日|まいにち}{食|た}べた', noteVi: 'Sai: 「毎日」 là hành động lặp lại, không làm mốc 1 lần cho 「きり」.' },
            { key: 'c', text: '{国|くに}では{手|て}に{入|はい}らなかった', noteVi: 'Sai: Thể phủ định không nối với 「～たきり」.' },
          ],
        },
        {
          id: 'skb-l20-2-2',
          number: 2,
          prompt: '{新|あたら}しい{本|ほん}を{買|か}ったきり、(___)。',
          translationVi: 'Mua quyển sách mới về để đấy, đến giờ tôi thậm chí còn chưa mở trang nào ra đọc.',
          correctKey: 'c',
          grammarPoint: '～たきり + Trạng thái phủ định kéo dài (～ていない)',
          explanationVi:
            'Vế sau của 「～たきり」 diễn tả **trạng thái không có gì tiến triển/không làm việc đáng lẽ phải làm** (thường ở dạng phủ định 「～ていない」) → 「ページを開いてもいない」. Câu a không phải trạng thái tiếp diễn, còn câu b ("chỉ mới đọc 2 lần") tức là đã đọc rồi nên không dùng 「買ったきり」.',
          options: [
            { key: 'a', text: '{汚|よご}してしまった', noteVi: 'Sai: Sự việc đã xảy ra, không phải trạng thái bỏ bẵng từ lúc mua.' },
            { key: 'b', text: '2{回|かい}しか{読|よ}んでいない', noteVi: 'Sai logic: Đã đọc 2 lần rồi thì không phải "mua xong để nguyên đấy".' },
            { key: 'c', text: 'ページを{開|ひら}いてもいない', noteVi: 'Đúng: Kể từ lúc mua đến nay vẫn chưa từng mở ra.' },
          ],
        },
        {
          id: 'skb-l20-2-3',
          number: 3,
          prompt: '{友達|ともだち}にお{金|かね}を{貸|か}したきり、(___)。',
          translationVi: 'Cho bạn mượn tiền từ bấy đến giờ vẫn chưa được trả lại.',
          correctKey: 'b',
          grammarPoint: '～たきり + Sự việc đáng lẽ xảy ra nhưng vẫn chưa xảy ra (返してもらっていない)',
          explanationVi:
            'Cho mượn tiền xong bặt vô âm tín, đến nay vẫn chưa trả → 「返してもらっていない」. Câu a ("cuối cùng cũng được trả") ngược nghĩa hoàn toàn, còn câu c ("bảo ngày mai trả") là phát ngôn chứ không phải trạng thái phủ định kéo dài.',
          options: [
            { key: 'a', text: 'やっと{返|かえ}してもらった', noteVi: 'Sai nghĩa: Đã được trả thì không dùng 「貸したきり」.' },
            { key: 'b', text: '{返|かえ}してもらっていない', noteVi: 'Đúng: Trạng thái chưa được trả kéo dài từ lúc cho mượn.' },
            { key: 'c', text: 'あした{返|かえ}すと{言|い}っている', noteVi: 'Sai sắc thái: Không diễn tả trạng thái im ắng/chưa xảy ra.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l20-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～あげく（に）」 (Sau bao nhiêu ~ kéo dài thì cuối cùng dẫn tới kết quả xấu/đáng tiếc).',
      focusTag: '③ ～あげく（に）',
      questions: [
        {
          id: 'skb-l20-3-1',
          number: 1,
          prompt: '{彼|かれ}は(___)あげく、{弁護士|べんごし}になるのをあきらめてしまった。',
          translationVi: 'Anh ấy sau suốt 10 năm miệt mài học tập, cuối cùng đã đành từ bỏ ước mơ trở thành luật sư.',
          correctKey: 'c',
          grammarPoint: 'Quá trình kéo dài / vất vả (10年も勉強を続けた) + あげく',
          explanationVi:
            'Trước 「あげく」 phải là **quá trình kéo dài, lặp đi lặp lại hoặc tốn nhiều công sức/thời gian** (10年も勉強を続けた). Không dùng với hành động diễn ra tức thời 1 lần như 「試験に落ちた」 hay 「妻と相談した」.',
          options: [
            { key: 'a', text: '{試験|しけん}に{落|お}ちた', noteVi: 'Sai: Sự việc tức thời 1 lần, không phải quá trình kéo dài.' },
            { key: 'b', text: '{妻|つま}と{相談|そうだん}した', noteVi: 'Sai: Hành động đơn lẻ, thiếu yếu tố kéo dài vất vả.' },
            { key: 'c', text: '10{年|ねん}も{勉強|べんきょう}を{続|つづ}けた', noteVi: 'Đúng: Quá trình dài 10 năm rồi cuối cùng vẫn phải bỏ cuộc.' },
          ],
        },
        {
          id: 'skb-l20-3-2',
          number: 2,
          prompt: 'さんざん{人|ひと}に{迷惑|めいわく}をかけたあげく、(___)。',
          translationVi: 'Sau khi gây phiền phức đủ điều cho mọi người, cuối cùng anh ta đã biến mất tăm.',
          correctKey: 'c',
          grammarPoint: '～あげく + Kết quả xấu đã xảy ra ở thì quá khứ (彼はいなくなってしまった)',
          explanationVi:
            'Vế sau của 「あげく」 là **kết quả tiêu cực/không hay đã xảy ra ở thì quá khứ** → 「彼はいなくなってしまった」 (anh ta bỏ trốn/biến mất). Không dùng kết quả tích cực (a) hay thì hiện tại chưa dứt điểm (b).',
          options: [
            { key: 'a', text: '{彼|かれ}は{成功|せいこう}した', noteVi: 'Sai nghĩa: 「あげく」 luôn đi với kết quả xấu/đáng tiếc.' },
            { key: 'b', text: '{彼|かれ}の{姿|すがた}が{見|み}えない', noteVi: 'Sai thì: Cần kết quả đã ngã ngũ ở thì quá khứ.' },
            { key: 'c', text: '{彼|かれ}はいなくなってしまった', noteVi: 'Đúng: Kết quả xấu đã xảy ra sau hàng loạt rắc rối.' },
          ],
        },
        {
          id: 'skb-l20-3-3',
          number: 3,
          prompt: 'わたしは(___)あげく、{再婚|さいこん}はしないことにした。',
          translationVi: 'Sau bao lâu phân vân đắn đo, cuối cùng tôi đã quyết định sẽ không tái hôn nữa.',
          correctKey: 'a',
          grammarPoint: '迷ったあげく (sau bao lâu băn khoăn/do dự thì cuối cùng...)',
          explanationVi:
            '「迷ったあげく」 (sau một quá trình dài đắn đo suy nghĩ) là cách kết hợp cực kỳ phổ biến của 「あげく」. 「離婚した」 và 「彼と出会った」 là các sự kiện tức thời 1 lần chứ không phải quá trình kéo dài.',
          options: [
            { key: 'a', text: '{迷|まよ}った', noteVi: 'Đúng: Quá trình do dự kéo dài dẫn đến quyết định cuối cùng.' },
            { key: 'b', text: '{離婚|りこん}した', noteVi: 'Sai: Sự kiện nhất thời, không phải quá trình kéo dài.' },
            { key: 'c', text: '{彼|かれ}と{出会|であ}った', noteVi: 'Sai: Sự kiện tức thời, không hợp nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l20-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～末（に）」 (Sau quá trình dài nỗ lực/suy nghĩ thì cuối cùng đạt được kết quả ~).',
      focusTag: '④ ～末（に）',
      questions: [
        {
          id: 'skb-l20-4-1',
          number: 1,
          prompt: '(___){末|すえ}に、やっと{今|いま}の{会社|かいしゃ}に{落|お}ち{着|つ}いた。',
          translationVi: 'Sau nhiều lần chuyển việc liên tục, cuối cùng tôi cũng đã ổn định ở công ty hiện tại.',
          correctKey: 'b',
          grammarPoint: 'Quá trình kéo dài / lặp lại nhiều lần (転職を繰り返した) + 末に',
          explanationVi:
            'Giống 「あげく」, trước 「末に」 phải là **quá trình dài hoặc lặp đi lặp lại** (転職を繰り返した — liên tục chuyển việc). Nhưng khác ở chỗ 「末に」 dùng được cho cả kết quả tích cực (やっと今の会社に落ち着いた). 「退職した」 và 「就職した」 chỉ là hành động 1 lần.',
          options: [
            { key: 'a', text: '{退職|たいしょく}した', noteVi: 'Sai: Sự kiện xảy ra 1 lần.' },
            { key: 'b', text: '{転職|てんしょく}を{繰|く}り{返|かえ}した', noteVi: 'Đúng: Quá trình chuyển việc nhiều lần kéo dài.' },
            { key: 'c', text: '{就職|しゅうしょく}した', noteVi: 'Sai: Sự kiện xảy ra 1 lần.' },
          ],
        },
        {
          id: 'skb-l20-4-2',
          number: 2,
          prompt: '(___){末|すえ}に、チベットに{行|い}くことにした。',
          translationVi: 'Sau khi suy nghĩ đủ đường, cuối cùng tôi đã quyết định đi Tây Tạng.',
          correctKey: 'b',
          grammarPoint: 'あれこれ考えた末に (sau khi cân nhắc đủ mọi chuyện)',
          explanationVi:
            '「あれこれ考えた」 (suy nghĩ đủ điều) diễn tả quá trình cân nhắc kỹ lưỡng kéo dài → rất hợp với 「末に」. Đọc quyển sách đó (a) hay xem phim Tây Tạng (c) chỉ là tác nhân đơn lẻ.',
          options: [
            { key: 'a', text: 'その{本|ほん}を{読|よ}んだ', noteVi: 'Sai: Hành động đơn lẻ, không phải quá trình cân nhắc kéo dài.' },
            { key: 'b', text: 'あれこれ{考|かんが}えた', noteVi: 'Đúng: Quá trình suy nghĩ kỹ lưỡng nhiều bề.' },
            { key: 'c', text: 'チベットの{映画|えいが}を{見|み}た', noteVi: 'Sai: Trải nghiệm một lần, không phải quá trình dài.' },
          ],
        },
        {
          id: 'skb-l20-4-3',
          number: 3,
          prompt: 'あちこち{面接|めんせつ}を{受|う}けた{末|すえ}に、(___)。',
          translationVi: 'Sau khi đi phỏng vấn khắp nơi, cuối cùng tôi cũng đã trúng tuyển vào công ty này.',
          correctKey: 'a',
          grammarPoint: '～末に + Kết quả cuối cùng đã đạt được ở thì quá khứ',
          explanationVi:
            'Vế sau của 「～末に」 phải là **kết quả cuối cùng đã ngã ngũ (thì quá khứ)** → 「やっとこの会社に合格した」. Không dùng mong muốn (b) hay trạng thái hiện tại chưa có kết quả (c).',
          options: [
            { key: 'a', text: 'やっとこの{会社|かいしゃ}に{合格|ごうかく}した', noteVi: 'Đúng: Kết quả tích cực cuối cùng đã đạt được sau nhiều nỗ lực.' },
            { key: 'b', text: 'あの{会社|かいしゃ}にどうしても{入|はい}りたい', noteVi: 'Sai: Mong muốn hiện tại, không phải kết quả đã xong.' },
            { key: 'c', text: 'まだ{就職|しゅうしょく}が{決|き}まっていない', noteVi: 'Sai: Vẫn chưa có kết quả cuối cùng.' },
          ],
        },
        {
          id: 'skb-l20-4-4',
          number: 4,
          prompt: '{両親|りょうしん}や{先生|せんせい}とも{話|はな}し{合|あ}った{末|すえ}に、(___)。',
          translationVi: 'Sau khi bàn bạc kỹ với cả bố mẹ và thầy cô, cuối cùng tôi đã quyết định sẽ đi du học.',
          correctKey: 'c',
          grammarPoint: '～末に + Quyết định cuối cùng đã chốt ở thì quá khứ (留学することに決めた)',
          explanationVi:
            'Sau quá trình bàn bạc là **kết luận/quyết định đã chốt** ở thì quá khứ → 「留学することに決めた」. Câu a là mong muốn, còn câu b ở thì hiện tại/tương lai không khớp với 「末に」.',
          options: [
            { key: 'a', text: '{留学|りゅうがく}したい', noteVi: 'Sai: Mong muốn chưa phải kết quả cuối cùng.' },
            { key: 'b', text: '{来年留学|らいねんりゅうがく}する', noteVi: 'Sai thì: Chưa có động từ chỉ kết quả/quyết định ở thì quá khứ.' },
            { key: 'c', text: '{留学|りゅうがく}することに{決|き}めた', noteVi: 'Đúng: Quyết định cuối cùng đã được đưa ra sau khi bàn bạc.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l20-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ところだった」 (Suýt nữa thì đã ~ — may mà không xảy ra).',
      focusTag: '⑤ ～ところだった',
      questions: [
        {
          id: 'skb-l20-5-1',
          number: 1,
          prompt: 'あの{時|とき}は{危|あぶ}なかった。もう{少|すこ}しで(___)ところだった。',
          translationVi: 'Lúc đó thật nguy hiểm. Suýt chút nữa thì tôi đã chết rồi.',
          correctKey: 'a',
          grammarPoint: 'もう少しで + Vる + ところだった',
          explanationVi:
            'Cấu trúc cố định diễn tả "suýt nữa thì xảy ra chuyện gì đó (nhưng may là không)" là **Vる（thể từ điển）+ ところだった** → 「もう少しで死ぬところだった」. Không dùng Vた (死んだ) hay 「死にそうな」.',
          options: [
            { key: 'a', text: '{死|し}ぬ', noteVi: 'Đúng: Vる + ところだった = suýt nữa thì chết.' },
            { key: 'b', text: '{死|し}んだ', noteVi: 'Sai cách nối: 「死んだところだった」 mang nghĩa "vừa mới chết xong".' },
            { key: 'c', text: '{死|し}にそうな', noteVi: 'Sai cấu trúc: Không dùng 「～そうな」 trước 「ところだった」.' },
          ],
        },
        {
          id: 'skb-l20-5-2',
          number: 2,
          prompt: 'ぼんやりと{歩|ある}いていて、(___)ところだった。',
          translationVi: 'Tôi đang đi bộ lơ đễnh nên suýt nữa thì bị xe đâm.',
          correctKey: 'a',
          grammarPoint: '～ところだった thường đi với sự việc nguy hiểm / không mong muốn',
          explanationVi:
            '「～ところだった」 (suýt nữa thì...) thường đi với **sự cố nguy hiểm/việc xấu** mà may mắn tránh được → 「車にぶつかる」 (đâm vào xe/bị xe đâm). Đến ga (b) hay nhớ chuyện xưa (c) không phải sự cố nguy hiểm bất ngờ.',
          options: [
            { key: 'a', text: '{車|くるま}にぶつかる', noteVi: 'Đúng: Sự cố nguy hiểm suýt xảy ra khi đi bộ mất tập trung.' },
            { key: 'b', text: '{駅|えき}に{着|つ}く', noteVi: 'Sai sắc thái: Việc bình thường, không dùng theo nghĩa "suýt nữa thì".' },
            { key: 'c', text: '{昔|むかし}のことを{思|おも}い{出|だ}す', noteVi: 'Sai sắc thái: Không phải nguy cơ/sự cố đáng tránh.' },
          ],
        },
        {
          id: 'skb-l20-5-3',
          number: 3,
          prompt: '{危|あや}うく{予定|よてい}の{電車|でんしゃ}に{乗|の}り{遅|おく}れるところだったが、(___)。',
          translationVi: 'Suýt chút nữa là tôi đã lỡ chuyến tàu dự định, nhưng cuối cùng cũng kịp vừa khít.',
          correctKey: 'b',
          grammarPoint: '危うく～ところだったが + Kết quả thực tế là đã tránh được (なんとか間に合った)',
          explanationVi:
            'Bản chất của 「～ところだった」 là **sự việc đó THỰC TẾ ĐÃ KHÔNG XẢY RA** → vế sau nối bằng 「が」 phải khẳng định mình đã kịp: 「なんとか間に合った」. Câu c ("quả nhiên bị trễ") mâu thuẫn 100%, còn câu a (đi taxi) không phải kết quả đối lập trực tiếp với "lỡ tàu".',
          options: [
            { key: 'a', text: 'タクシーで{行|い}った', noteVi: 'Sai logic: Đi taxi nghĩa là không đi tàu đó nữa.' },
            { key: 'b', text: 'なんとか{間|ま}に{合|あ}った', noteVi: 'Đúng: May mắn xoay xở kịp chuyến tàu (không bị lỡ).' },
            { key: 'c', text: 'やはり{遅|おく}れた', noteVi: 'Sai logic: Đã trễ thật thì không dùng 「乗り遅れるところだった」.' },
          ],
        },
        {
          id: 'skb-l20-5-4',
          number: 4,
          prompt: 'ああ、よかった。もう{少|すこ}しで(___)ところだった。',
          translationVi: 'Ôi may quá. Suýt chút nữa thì tôi để quên điện thoại di động rồi.',
          correctKey: 'c',
          grammarPoint: 'Suýt nữa thì sơ suất/gặp rắc rối (携帯電話を忘れる)',
          explanationVi:
            'Phản ứng thở phào 「ああ、よかった」 (ôi may quá) đi với sơ suất cá nhân suýt xảy ra rồi kịp phát hiện ra → 「携帯電話を忘れる」 (quên điện thoại). Hiện tượng tự nhiên như mưa rơi (a) hay bão tới (b) không dùng 「もう少しで～ところだった」 theo kiểu này.',
          options: [
            { key: 'a', text: '{雨|あめ}が{降|ふ}る', noteVi: 'Sai: Hiện tượng thời tiết không dùng với sắc thái suýt sơ suất.' },
            { key: 'b', text: '{台風|たいふう}が{来|く}る', noteVi: 'Sai: Thiên tai không dùng theo kiểu suýt nữa trong khoảnh khắc.' },
            { key: 'c', text: '{携帯電話|けいたいでんわ}を{忘|わす}れる', noteVi: 'Đúng: Sơ suất suýt nữa đã xảy ra nhưng kịp tránh được.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l20-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ずじまいだ」 (Cuối cùng đã không làm ~ mà kết thúc luôn — sắc thái tiếc nuối).',
      focusTag: '⑥ ～ずじまいだ',
      questions: [
        {
          id: 'skb-l20-6-1',
          number: 1,
          prompt: 'あの{映画|えいが}は(___)、{忙|いそが}しくて{見|み}ずじまいだった。',
          translationVi: 'Bộ phim đó tôi đã rất muốn xem, nhưng vì bận quá nên cuối cùng vẫn chưa xem được.',
          correctKey: 'a',
          grammarPoint: 'Vế trước của ～ずじまいだ là ý định/mong muốn trong quá khứ (見たかったが)',
          explanationVi:
            '「見ずじまいだった」 diễn tả việc đã kết thúc trong tiếc nuối (phim đã hết chiếu rồi) → vế trước phải ở **thì quá khứ** diễn tả mong muốn trước đó: 「見たかったが」. Câu b và c đều ở hiện tại (cơ hội vẫn còn), mâu thuẫn với 「ずじまいだった」.',
          options: [
            { key: 'a', text: '{見|み}たかったが', noteVi: 'Đúng: Mong muốn trong quá khứ nhưng cuối cùng không thực hiện được.' },
            { key: 'b', text: '{見|み}ようと{思|おも}っているが', noteVi: 'Sai thì: Hiện tại vẫn còn định xem thì chưa kết thúc.' },
            { key: 'c', text: 'まだ{公開|こうかい}しているが', noteVi: 'Sai logic: Vẫn đang chiếu thì vẫn còn xem được.' },
          ],
        },
        {
          id: 'skb-l20-6-2',
          number: 2,
          prompt: 'マレーシアに{行|い}ったらリーさんに{会|あ}おうと{思|おも}っていたが、{会|あ}わずじまいで(___)。',
          translationVi: 'Tôi đã định sang Malaysia sẽ gặp anh Lee, nhưng cuối cùng chưa gặp được đã về nước mất rồi.',
          correctKey: 'b',
          grammarPoint: 'Vずじまいで + Hành động kết thúc cơ hội (帰国した)',
          explanationVi:
            'Để sự việc trở thành 「会わずじまい」 (kết thúc luôn mà không gặp được) thì cơ hội gặp gỡ phải **chấm dứt hoàn toàn** → 「帰国した」 (đã về nước). Câu a (tuần sau gặp) và c (mãi chưa về nước) đều chưa chấm dứt cơ hội.',
          options: [
            { key: 'a', text: '{来週会|らいしゅうあ}うことになった', noteVi: 'Sai logic: Vẫn còn hẹn gặp tuần sau.' },
            { key: 'b', text: '{帰国|きこく}した', noteVi: 'Đúng: Về nước rồi nên chấm dứt luôn cơ hội gặp ở Malaysia.' },
            { key: 'c', text: 'なかなか{帰国|きこく}できなかった', noteVi: 'Sai logic: Không về nước được không làm chấm dứt cơ hội gặp.' },
          ],
        },
        {
          id: 'skb-l20-6-3',
          number: 3,
          prompt: '(___)、{結局買|けっきょくか}わずじまいだった。',
          translationVi: 'Tôi đã đi dạo xem khắp các tiệm quần áo, nhưng cuối cùng lại chẳng mua gì cả.',
          correctKey: 'a',
          grammarPoint: 'Hành động/ý định trong quá khứ (洋服屋を見て回ったが) + 結局～ずじまいだった',
          explanationVi:
            'Cần vế trước ở **thì quá khứ** diễn tả quá trình định mua → 「洋服屋を見て回ったが」. Câu b và c đều ở thì hiện tại nên không khớp với kết cục quá khứ 「結局買わずじまいだった」.',
          options: [
            { key: 'a', text: '{洋服屋|ようふくや}を{見|み}て{回|まわ}ったが', noteVi: 'Đúng: Đã đi xem khắp nơi nhưng cuối cùng chẳng mua.' },
            { key: 'b', text: '{辞書|じしょ}が{必要|ひつよう}なのだが', noteVi: 'Sai thì: Tình trạng hiện tại không đi với 「買わずじまいだった」.' },
            { key: 'c', text: '{扇風機|せんぷうき}が{安|やす}くなっているが', noteVi: 'Sai thì: Đang giảm giá ở hiện tại thì vẫn còn mua được.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l20-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp của Bài 20.',
      focusTag: 'Tổng hợp phân biệt 1~6',
      questions: [
        {
          id: 'skb-l20-7-1',
          number: 1,
          prompt: '{彼|かれ}は{一度|いちど}メールをくれた(___)、その{後連絡|ごれんらく}がない。',
          translationVi: 'Anh ấy chỉ gửi cho tôi đúng một bức email, kể từ đó đến nay chẳng có liên lạc gì nữa.',
          correctKey: 'c',
          grammarPoint: '一度Vたきり + その後～ない',
          explanationVi:
            'Từ khóa 「一度」 (một lần duy nhất) + 「その後連絡がない」 (từ đó về sau không liên lạc nữa) là dấu hiệu chuẩn mực 100% của 「～たきり」. 「あげく」 và 「末に」 phải đi sau quá trình kéo dài.',
          options: [
            { key: 'a', text: 'あげく', noteVi: 'Sai: Không đi sau hành động 1 lần 「一度」.' },
            { key: 'b', text: '{末|すえ}に', noteVi: 'Sai: Không đi sau hành động 1 lần 「一度」.' },
            { key: 'c', text: 'きり', noteVi: 'Đúng: 「一度メールをくれたきり」 = gửi đúng 1 lần rồi bặt tăm.' },
          ],
        },
        {
          id: 'skb-l20-7-2',
          number: 2,
          prompt: 'カレーにちょっとワインを{入|い}れてみた(___)、とても{味|あじ}が{良|よ}くなった。',
          translationVi: 'Tôi thử cho một chút rượu vang vào món cà ri thì thấy vị ngon hẳn lên.',
          correctKey: 'a',
          grammarPoint: 'Vてみたところ (thử làm gì đó thì thấy kết quả bất ngờ)',
          explanationVi:
            'Thử làm một hành động (入れてみた) rồi nhận thấy kết quả ngay sau đó (とても味が良くなった) → chuẩn mẫu 「ところ」. 「きり」 chỉ trạng thái phủ định kéo dài, còn 「あげく」 chỉ kết quả xấu sau quá trình dài.',
          options: [
            { key: 'a', text: 'ところ', noteVi: 'Đúng: 「～てみたところ」 = thử làm ~ thì kết quả là...' },
            { key: 'b', text: 'きり', noteVi: 'Sai nghĩa: Không phải trạng thái để nguyên không làm gì.' },
            { key: 'c', text: 'あげく', noteVi: 'Sai nghĩa: Vế sau là kết quả tốt và vế trước không phải quá trình dài.' },
          ],
        },
        {
          id: 'skb-l20-7-3',
          number: 3,
          prompt: '{外国|がいこく}と{日本|にほん}とを{行|い}ったり{来|き}たりして{迷|まよ}った(___)、{日本|にほん}で{仕事|しごと}を{探|さが}すことにした。',
          translationVi: 'Sau bao lâu phân vân đi đi lại lại giữa nước ngoài và Nhật Bản, cuối cùng tôi đã quyết định tìm việc ở Nhật.',
          correctKey: 'c',
          grammarPoint: '迷ったあげく (sau bao lâu băn khoăn, vất vả thì cuối cùng...)',
          explanationVi:
            'Quá trình đi đi lại lại vất vả và phân vân (行ったり来たりして迷った) rồi đi đến kết luận cuối cùng → chọn 「あげく」. 「ところ」 không đi với quá trình dài + quyết định chủ quan 「ことにした」, còn 「きり」 sai nghĩa.',
          options: [
            { key: 'a', text: 'ところ', noteVi: 'Sai: Không đi với quyết định chủ quan 「～ことにした」.' },
            { key: 'b', text: 'きり', noteVi: 'Sai nghĩa: Không phải trạng thái phủ định kéo dài.' },
            { key: 'c', text: 'あげく', noteVi: 'Đúng: Sau quá trình dài do dự vất vả thì đi đến quyết định cuối.' },
          ],
        },
        {
          id: 'skb-l20-7-4',
          number: 4,
          prompt: '{母|はは}はさんざん{苦労|くろう}した(___)、ついに{幸|しあわ}せを{見|み}つけた。',
          translationVi: 'Sau biết bao nhiêu gian khổ vất vả, cuối cùng mẹ tôi cũng đã tìm thấy hạnh phúc.',
          correctKey: 'b',
          grammarPoint: 'Quá trình vất vả + Kết quả tích cực (ついに幸せを見つけた) → ～末に',
          explanationVi:
            'Quá trình vất vả kéo dài (さんざん苦労した) dẫn đến **kết quả hạnh phúc/tích cực** (ついに幸せを見つけた) → dùng 「末に」. 「きり」 và 「ところ」 đều không diễn tả được sắc thái "trải qua gian truân cuối cùng cũng đạt thành quả".',
          options: [
            { key: 'a', text: 'きり', noteVi: 'Sai nghĩa: Không hợp sắc thái đạt thành quả sau gian khổ.' },
            { key: 'b', text: '{末|すえ}に', noteVi: 'Đúng: 「苦労した末に」 = sau bao gian khổ cuối cùng cũng...' },
            { key: 'c', text: 'ところ', noteVi: 'Sai: Dùng cho hành động thử làm 1 lần, không dùng cho quá trình dài 「さんざん苦労した」.' },
          ],
        },
        {
          id: 'skb-l20-7-5',
          number: 5,
          prompt: 'ジョギングシューズを{持|も}ってハワイに{行|い}ったが、{結局|けっきょく}(___)。',
          translationVi: 'Tôi mang giày chạy bộ đi Hawaii, nhưng cuối cùng lại chẳng xỏ vào lần nào.',
          correctKey: 'b',
          grammarPoint: '結局 + Vずじまいだった (mang theo định dùng nhưng cuối cùng không dùng lần nào)',
          explanationVi:
            'Mang giày đi để chạy nhưng cuối cùng không hề đi lần nào → 「結局はかずじまいだった」. 「はいたきりだった」 nghĩa là "xỏ vào 1 lần rồi để nguyên thế", còn 「はくところだった」 nghĩa là "suýt nữa thì đi giày" đều sai nghĩa.',
          options: [
            { key: 'a', text: 'はいたきりだった', noteVi: 'Sai nghĩa: "đi 1 lần rồi giữ nguyên/không tháo ra".' },
            { key: 'b', text: 'はかずじまいだった', noteVi: 'Đúng: Cuối cùng kết thúc chuyến đi mà không hề xỏ giày chạy lần nào.' },
            { key: 'c', text: 'はくところだった', noteVi: 'Sai nghĩa: "suýt nữa thì đi giày".' },
          ],
        },
      ],
    },
  ],
};
