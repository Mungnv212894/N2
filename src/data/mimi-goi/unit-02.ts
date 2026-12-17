import type { QuizUnit } from '../../types/content';
import { mimiVocabU02 } from './vocab/vocab-u02';

export const mimiGoiUnit02: QuizUnit = {
  id: 'mimi-goi-unit-02',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 02 {動詞|どうし} A — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 02: Động từ A (Từ 101 ~ 220) — Bài tập tổng hợp II',
  subtitle: '22 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 48–49 (PDF tr. 49–50) · Đáp án tr. 277',
  vocabEntries: mimiVocabU02,
  sections: [
    {
      id: 'mimi-u02-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Động từ ghép).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u02-1-1',
          number: 1,
          prompt: 'クラスの{問題|もんだい}を{解決|かいけつ}するため、みんなに{呼|よ}び(___){話|はな}し{合|あ}うことにした。',
          translationVi: 'Để giải quyết vấn đề của lớp, chúng tôi đã quyết định kêu gọi mọi người cùng thảo luận.',
          correctKey: 'a',
          grammarPoint: '呼びかける（よびかける）: kêu gọi, gọi với theo',
          explanationVi:
            'Động từ ghép 「呼びかける」 mang nghĩa "kêu gọi (mọi người tham gia/hành động)" hoặc "cất tiếng gọi". Ở đây kêu gọi cả lớp cùng bàn bạc giải quyết vấn đề nên dùng 「呼びかけて」.',
          options: [
            {
              key: 'a',
              text: 'かけて',
              meaningVi: 'kêu gọi (呼びかける)',
              noteVi: 'Đúng: みんなに呼びかけて = kêu gọi mọi người.',
            },
            {
              key: 'b',
              text: '{出|だ}して',
              meaningVi: 'gọi ra (呼び出す)',
              noteVi: '呼び出す là gọi ai đó ra ngoài gặp riêng (không đi với みんなに để kêu gọi chung).',
            },
            {
              key: 'c',
              text: '{集|あつ}めて',
              meaningVi: 'triệu tập (呼び集める)',
              noteVi: '呼び集める đi với trợ từ を (みんなを呼び集めて), không đi với に.',
            },
            {
              key: 'd',
              text: 'たって',
              meaningVi: 'đứng dậy',
              noteVi: 'Không có động từ ghép 呼びたつ.',
            },
          ],
        },
        {
          id: 'mimi-u02-1-2',
          number: 2,
          prompt: '{私|わたし}が{落|お}ち(___)いると、{友人|ゆうじん}たちがはげましてくれた。',
          translationVi: 'Khi tôi đang suy sụp/chán nản thì bạn bè đã động viên tôi.',
          correctKey: 'd',
          grammarPoint: '落ち込む（おちこむ）: suy sụp, buồn bã, chán nản',
          explanationVi:
            'Động từ ghép 「落ち込む（おちこむ）」 nghĩa là tinh thần sa sút, buồn bã, thất vọng. Ngữ cảnh có 「はげましてくれた」 (đã động viên tôi) nên đáp án chính xác là 「こんで」.',
          options: [
            { key: 'a', text: 'きって', meaningVi: 'hết sức, hoàn toàn', noteVi: 'Không có từ 落ちきる với nghĩa chán nản.' },
            { key: 'b', text: 'さげて', meaningVi: 'hạ xuống', noteVi: 'Không có động từ ghép 落ちさげる.' },
            { key: 'c', text: 'くだって', meaningVi: 'đi xuống', noteVi: 'Không có động từ ghép 落ちくだる.' },
            {
              key: 'd',
              text: 'こんで',
              meaningVi: 'chán nản, suy sụp (落ち込む)',
              noteVi: 'Đúng: 落ち込んでいる = đang buồn bã, suy sụp tinh thần.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-u02-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn động từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u02-2-1',
          number: 1,
          prompt: '「せきがひどいですね。{医者|いしゃ}に(___)もらった{方|ほう}がいいですよ」',
          translationVi: '"Bạn ho nặng quá nhỉ. Bạn nên đi khám bác sĩ thì hơn đấy."',
          correctKey: 'a',
          grammarPoint: '医者に診てもらう（いしゃにみてもらう）: đi khám bác sĩ / được bác sĩ khám',
          explanationVi:
            'Động từ 「診る（みる）」 dùng cho bác sĩ khám bệnh cho bệnh nhân. Cấu trúc cố định: 「医者に診てもらう」 (nhờ bác sĩ khám). Chú ý phân biệt với 「医者にかかる」 (đi khám bác sĩ — không dùng dạng かかってもらう).',
          options: [
            {
              key: 'a',
              text: 'みて',
              meaningVi: 'khám bệnh (診る)',
              noteVi: 'Đúng: 医者に診てもらう = được bác sĩ khám bệnh.',
            },
            {
              key: 'b',
              text: 'みまって',
              meaningVi: 'thăm hỏi (見舞う)',
              noteVi: '見舞う là đi thăm người ốm/người gặp nạn, không phải bác sĩ khám.',
            },
            {
              key: 'c',
              text: 'かかって',
              meaningVi: 'đi khám (医者にかかる)',
              noteVi: 'Chủ ngữ của かかる là bệnh nhân nên không thể dùng với もらう (医者にかかる thì đúng).',
            },
            {
              key: 'd',
              text: 'はかって',
              meaningVi: 'đo (測る・量る)',
              noteVi: 'Dùng cho đo nhiệt độ, cân nặng (熱をはかる), không dùng chung chung cho bác sĩ khám.',
            },
          ],
        },
        {
          id: 'mimi-u02-2-2',
          number: 2,
          prompt: '{川|かわ}に{落|お}ち、(___){死|し}にそうになったことがある。',
          translationVi: 'Tôi từng bị ngã xuống sông và suýt chết đuối.',
          correctKey: 'c',
          grammarPoint: 'おぼれる（溺れる）: bị đuối nước, chết đuối',
          explanationVi:
            'Khi ngã xuống sông/biển không bơi được và sặc nước, ta dùng động từ 「おぼれる（溺れる）」 (bị đuối nước).',
          options: [
            { key: 'a', text: 'ころんで', meaningVi: 'bị ngã (転ぶ)', noteVi: 'Ngã trên mặt đất, không dùng cho đuối nước.' },
            { key: 'b', text: 'ひかれて', meaningVi: 'bị xe cán (轢かれる)', noteVi: 'Bị xe cộ cán qua.' },
            {
              key: 'c',
              text: 'おぼれて',
              meaningVi: 'bị đuối nước (溺れる)',
              noteVi: 'Đúng: 川に落ちておぼれる = ngã xuống sông và bị đuối nước.',
            },
            { key: 'd', text: 'つまずいて', meaningVi: 'vấp chân (躓く)', noteVi: 'Vấp phải vật cản khi đang đi.' },
          ],
        },
        {
          id: 'mimi-u02-2-3',
          number: 3,
          prompt: '{小|ちい}さな{子|こ}どもがお{母|かあ}さんにくっついて(___)いる。',
          translationVi: 'Đứa trẻ nhỏ đang dính lấy mẹ làm nũng.',
          correctKey: 'b',
          grammarPoint: '甘える（あまえる）: làm nũng, dựa dẫm',
          explanationVi:
            'Phân biệt cặp tự/tha động từ rất hay thi N2: 「甘える（あまえる）」 (làm nũng, ỷ lại — chủ ngữ là đứa trẻ) và 「甘やかす（あまやかす）」 (nuông chiều quá mức — chủ ngữ là bố mẹ).',
          options: [
            {
              key: 'a',
              text: 'あまやかして',
              meaningVi: 'nuông chiều (甘やかす)',
              noteVi: 'Sai chủ ngữ: Bố mẹ mới là người 甘やかす (nuông chiều con).',
            },
            {
              key: 'b',
              text: 'あまえて',
              meaningVi: 'làm nũng (甘える)',
              noteVi: 'Đúng: 子どもがお母さんに甘えている = đứa trẻ đang làm nũng mẹ.',
            },
            {
              key: 'c',
              text: 'かわいがって',
              meaningVi: 'yêu thương, cưng nựng (可愛がる)',
              noteVi: 'Dùng cho người lớn/chủ nuôi cưng nựng trẻ nhỏ hoặc thú cưng.',
            },
            {
              key: 'd',
              text: 'かかわって',
              meaningVi: 'liên quan, dính líu (関わる)',
              noteVi: 'Không hợp ngữ cảnh.',
            },
          ],
        },
        {
          id: 'mimi-u02-2-4',
          number: 4,
          prompt: '{待|ま}ち{合|あ}わせの{時間|じかん}まで20{分|ぷん}ほどあったので、{本屋|ほんや}に{入|はい}って{時間|じかん}を(___)。',
          translationVi: 'Vì còn khoảng 20 phút nữa mới đến giờ hẹn nên tôi đã vào hiệu sách để giết thời gian.',
          correctKey: 'b',
          grammarPoint: '時間をつぶす（じかんをつぶす）: giết thời gian',
          explanationVi:
            'Cụm thành ngữ cố định cực kỳ thông dụng: 「時間をつぶす」 = giết thời gian trong lúc rảnh/chờ đợi. Chú ý tránh nhầm với 「時間を稼ぐ（かせぐ）」 (câu giờ để trì hoãn).',
          options: [
            {
              key: 'a',
              text: 'かせいだ',
              meaningVi: 'kiếm (tiền) / câu giờ (稼ぐ)',
              noteVi: '時間を稼ぐ mang nghĩa câu giờ/trì hoãn, không phải giết thời gian khi chờ bạn.',
            },
            {
              key: 'b',
              text: 'つぶした',
              meaningVi: 'giết thời gian (潰す)',
              noteVi: 'Đúng: 時間をつぶす = giết thời gian.',
            },
            { key: 'c', text: 'もどした', meaningVi: 'trả lại, quay lại (戻す)', noteVi: 'Không dùng 時間を戻す trong ngữ cảnh này.' },
            { key: 'd', text: 'もうけた', meaningVi: 'kiếm lời (儲ける)', noteVi: 'Dùng cho tiền bạc, lợi nhuận (お金をもうける).' },
          ],
        },
        {
          id: 'mimi-u02-2-5',
          number: 5,
          prompt: 'りんごを{切|き}らずに{丸|まる}ごと(___){食|た}べた。',
          translationVi: 'Tôi không cắt quả táo mà cắn ăn nguyên cả quả.',
          correctKey: 'd',
          grammarPoint: 'かじる（齧る）: cắn, gặm (từng miếng từ vật cứng)',
          explanationVi:
            '「かじる（齧る）」 diễn tả hành động dùng răng cắn, gặm trực tiếp đồ ăn cứng như táo, bánh mì, ngô... mà không cắt nhỏ.',
          options: [
            { key: 'a', text: 'うって', meaningVi: 'đánh, đập (打つ)', noteVi: 'Không hợp nghĩa ăn uống.' },
            { key: 'b', text: 'ついで', meaningVi: 'rót (注ぐ)', noteVi: 'Dùng cho chất lỏng (お茶をつぐ).' },
            { key: 'c', text: 'ついて', meaningVi: 'chống, giã (突く・搗く)', noteVi: 'Dùng cho giã bánh dày (餅をつく) hoặc chống gậy.' },
            {
              key: 'd',
              text: 'かじって',
              meaningVi: 'cắn, gặm (齧る)',
              noteVi: 'Đúng: りんごを丸ごとかじって食べる = cắn ăn nguyên quả táo.',
            },
          ],
        },
        {
          id: 'mimi-u02-2-6',
          number: 6,
          prompt: '「あなたまで{私|わたし}を(___)んですか」',
          translationVi: '"Đến cả bạn cũng nghi ngờ tôi sao?"',
          correctKey: 'c',
          grammarPoint: '疑う（うたがう）: nghi ngờ',
          explanationVi:
            '「〜を疑う」 nghĩa là nghi ngờ ai đó hoặc điều gì đó. Cấu trúc 「あなたまで〜んですか」 (đến cả bạn cũng... sao?) thể hiện sự thất vọng khi bị người tin tưởng nghi ngờ.',
          options: [
            { key: 'a', text: 'にげる', meaningVi: 'chạy trốn (逃げる)', noteVi: 'Tự động từ, đi với から (私から逃げる).' },
            { key: 'b', text: 'うなずく', meaningVi: 'gật đầu (頷く)', noteVi: 'Tự động từ, không đi với trợ từ を.' },
            {
              key: 'c',
              text: 'うたがう',
              meaningVi: 'nghi ngờ (疑う)',
              noteVi: 'Đúng: 私を疑うんですか = bạn nghi ngờ tôi sao?',
            },
            { key: 'd', text: 'このむ', meaningVi: 'ưa thích (好む)', noteVi: 'Không tự nhiên với 「あなたまで〜んですか」.' },
          ],
        },
        {
          id: 'mimi-u02-2-7',
          number: 7,
          prompt: '「{私|わたし}があまり{旅行|りょこう}に{行|い}かないのは、{乗|の}り{物|もの}に(___)からなんです」',
          translationVi: '"Lý do tôi ít đi du lịch là vì tôi bị say tàu xe đấy."',
          correctKey: 'd',
          grammarPoint: '乗り物に酔う（のりものによう）: say tàu xe',
          explanationVi:
            'Động từ 「酔う（よう）」 ngoài nghĩa say rượu (お酒に酔う) còn dùng với phương tiện giao thông: 「乗り物に酔う / 車に酔う / 船に酔う」 (say xe, say tàu).',
          options: [
            { key: 'a', text: 'きらう', meaningVi: 'ghét (嫌う)', noteVi: 'Tha động từ đi với を (乗り物を嫌う).' },
            { key: 'b', text: 'はく', meaningVi: 'nôn, thở ra (吐く)', noteVi: 'Đi với を, không nói 乗り物に吐く.' },
            { key: 'c', text: 'いたむ', meaningVi: 'đau / hỏng (痛む・傷む)', noteVi: 'Không đi với 乗り物に.' },
            {
              key: 'd',
              text: 'よう',
              meaningVi: 'say (酔う)',
              noteVi: 'Đúng: 乗り物に酔う = say tàu xe.',
            },
          ],
        },
        {
          id: 'mimi-u02-2-8',
          number: 8,
          prompt: 'サークルの{新|あたら}しい{会長|かいちょう}になって、{上田|うえだ}{君|くん}はとても(___)いるようだ。',
          translationVi: 'Sau khi trở thành chủ tịch mới của câu lạc bộ, cậu Ueda có vẻ rất hăng hái/nhiệt huyết.',
          correctKey: 'a',
          grammarPoint: '張り切る（はりきる）: hăng hái, phấn chấn, tràn đầy nhiệt huyết',
          explanationVi:
            '「張り切る（はりきる）」 diễn tả tâm trạng phấn khích, tràn đầy khí thế muốn làm tốt một việc gì đó (như khi mới nhậm chức, chuẩn bị thi đấu).',
          options: [
            {
              key: 'a',
              text: 'はりきって',
              meaningVi: 'hăng hái, tràn đầy khí thế (張り切る)',
              noteVi: 'Đúng: とてもはりきっている = đang rất hăng hái, nhiệt tình.',
            },
            { key: 'b', text: 'ひっぱって', meaningVi: 'kéo, dẫn dắt (引っ張る)', noteVi: 'Thiếu tân ngữ を (サークルを引っ張っている thì mới đủ).' },
            { key: 'c', text: 'あばれて', meaningVi: 'làm loạn, quậy phá (暴れる)', noteVi: 'Mang nghĩa tiêu cực, không hợp ngữ cảnh.' },
            { key: 'd', text: 'みおろして', meaningVi: 'nhìn xuống / coi thường (見下ろす)', noteVi: 'Sai nghĩa và thiếu tân ngữ を.' },
          ],
        },
        {
          id: 'mimi-u02-2-9',
          number: 9,
          prompt: '{母|はは}の{調子|ちょうし}が{悪|わる}いと、{昨日|きのう}{姉|あね}から(___){声|こえ}で{連絡|れんらく}があった。',
          translationVi: 'Hôm qua chị gái đã liên lạc bằng giọng trầm buồn báo rằng sức khỏe của mẹ không được tốt.',
          correctKey: 'b',
          grammarPoint: '沈んだ声（しずんだこえ）: giọng nói trầm buồn, ủ rũ',
          explanationVi:
            '「沈む（しずむ）」 nghĩa gốc là chìm xuống (tàu chìm, mặt trời lặn), nghĩa bóng chỉ tâm trạng hoặc giọng nói chùng xuống, buồn bã: 「沈んだ声 / 気持ちが沈む」.',
          options: [
            { key: 'a', text: 'いばった', meaningVi: 'kiêu ngạo, lên mặt (威張る)', noteVi: 'Không hợp với tin mẹ ốm.' },
            {
              key: 'b',
              text: 'しずんだ',
              meaningVi: 'trầm buồn, u sầu (沈む)',
              noteVi: 'Đúng: しずんだ声 = giọng trầm buồn, lo lắng.',
            },
            { key: 'c', text: 'どなった', meaningVi: 'quát tháo (怒鳴る)', noteVi: 'Không dùng どなった声.' },
            { key: 'd', text: '{泣|な}いた', meaningVi: 'khóc (泣く)', noteVi: 'Thường nói 泣き声 (giọng khóc), không nói 泣いた声.' },
          ],
        },
        {
          id: 'mimi-u02-2-10',
          number: 10,
          prompt: '「しおり」というのは、どこまで{読|よ}んだかわかるように、{本|ほん}の{間|あいだ}に(___)おくものです。',
          translationVi: '"Shiori" (kẹp sách) là vật dùng để kẹp vào giữa trang sách để biết mình đã đọc đến đâu.',
          correctKey: 'c',
          grammarPoint: 'はさむ（挟む）: kẹp vào giữa hai vật',
          explanationVi:
            '「はさむ（挟む）」 nghĩa là kẹp một vật vào giữa hai vật khác (VD: kẹp giấy đánh dấu trang vào giữa cuốn sách 「本の間にはさむ」).',
          options: [
            { key: 'a', text: 'かぶせて', meaningVi: 'phủ lên, đậy lên (被せる)', noteVi: 'Phủ lên trên bề mặt, không phải kẹp vào giữa.' },
            { key: 'b', text: 'ほどいて', meaningVi: 'cởi ra, tháo nút (解く)', noteVi: 'Dùng cho dây buộc (ひもをほどく).' },
            {
              key: 'c',
              text: 'はさんで',
              meaningVi: 'kẹp vào giữa (挟む)',
              noteVi: 'Đúng: 本の間にはさんでおく = kẹp sẵn vào giữa trang sách.',
            },
            { key: 'd', text: 'くばって', meaningVi: 'phân phát (配る)', noteVi: 'Sai nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u02-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u02-3-1',
          number: 1,
          prompt: '{生活費|せいかつひ}は{必要|ひつよう}な{分|ぶん}だけ、{少|すこ}しずつ[[おろす]]ことにしている。',
          translationVi: 'Về sinh hoạt phí, tôi cố gắng chỉ rút dần từng ít một đúng phần cần thiết.',
          correctKey: 'd',
          grammarPoint: '（お金を）おろす ＝ 引き出す（ひきだす）: rút tiền (từ tài khoản ngân hàng)',
          explanationVi:
            'Trong giao dịch ngân hàng, 「お金をおろす」 (rút tiền) đồng nghĩa hoàn toàn với 「お金を引き出す（ひきだす）」.',
          options: [
            { key: 'a', text: '{払|はら}い{戻|もど}す', meaningVi: 'hoàn tiền lại', noteVi: 'Nghĩa là hoàn trả tiền khi hủy vé/trả hàng.' },
            { key: 'b', text: '{受|う}け{取|と}る', meaningVi: 'nhận lấy', noteVi: 'Chỉ hành động nhận nói chung, không chuyên cho rút tiền ATM.' },
            { key: 'c', text: '{振|ふ}り{込|こ}む', meaningVi: 'chuyển khoản vào', noteVi: 'Trái hướng với rút tiền.' },
            {
              key: 'd',
              text: '{引|ひ}き{出|だ}す',
              meaningVi: 'rút tiền (từ tài khoản)',
              noteVi: 'Đúng: おろす = 引き出す.',
            },
          ],
        },
        {
          id: 'mimi-u02-3-2',
          number: 2,
          prompt: '{夜|よる}はベッドに[[{転|ころ}がって]]、{音楽|おんがく}を{聞|き}いていることが{多|おお}い。',
          translationVi: 'Buổi tối tôi thường nằm dài trên giường nghe nhạc.',
          correctKey: 'b',
          grammarPoint: '転がる（ころがる）＝ 横になる（よこになる）: nằm dài, nằm nghỉ',
          explanationVi:
            'Ngoài nghĩa "lăn lóc", 「転がる」 (hoặc 寝転がる) dùng cho người còn mang nghĩa "nằm dài ra nghỉ ngơi một cách thoải mái", đồng nghĩa với 「横になる」.',
          options: [
            { key: 'a', text: '{回|まわ}って', meaningVi: 'xoay vòng', noteVi: 'Sai nghĩa.' },
            {
              key: 'b',
              text: '{横|よこ}になって',
              meaningVi: 'nằm xuống, nằm dài',
              noteVi: 'Đúng: ベッドに転がって = ベッドに横になって.',
            },
            { key: 'c', text: '{座|すわ}って', meaningVi: 'ngồi', noteVi: 'Sai tư thế.' },
            { key: 'd', text: '{眠|ねむ}って', meaningVi: 'ngủ', noteVi: 'Nghe nhạc nên chưa ngủ.' },
          ],
        },
        {
          id: 'mimi-u02-3-3',
          number: 3,
          prompt: '{忙|いそが}しくても、なるべく{早|はや}く{帰|かえ}るように[[つとめて]]います。',
          translationVi: 'Dù bận rộn nhưng tôi vẫn cố gắng về nhà sớm nhất có thể.',
          correctKey: 'c',
          grammarPoint: '努める（つとめる）＝ 努力する（どりょくする）: cố gắng, nỗ lực',
          explanationVi:
            'Trong cấu trúc 「〜ように努める（つとめる）」, động từ này mang nghĩa cố gắng hết sức để đạt mục tiêu, đồng nghĩa với 「努力する」. (Phân biệt với 勤める = làm việc ở công ty, 務める = đảm nhận vai trò).',
          options: [
            { key: 'a', text: 'はたして', meaningVi: 'hoàn thành (果たす)', noteVi: 'Dùng cho hoàn thành nhiệm vụ/lời hứa (責任を果たす).' },
            { key: 'b', text: 'はたらいて', meaningVi: 'làm việc (働く)', noteVi: 'Nhầm sang nghĩa của 勤める.' },
            {
              key: 'c',
              text: '{努力|どりょく}して',
              meaningVi: 'nỗ lực, cố gắng',
              noteVi: 'Đúng: 努める = 努力する.',
            },
            { key: 'd', text: '{勤務|きんむ}して', meaningVi: 'công tác, làm việc', noteVi: 'Đồng nghĩa với 勤める, không phải 努める.' },
          ],
        },
        {
          id: 'mimi-u02-3-4',
          number: 4,
          prompt: 'まさかAチームが[[やぶれる]]とは、{思|おも}ってもいなかった。',
          translationVi: 'Tôi không hề nghĩ rằng đội A lại có thể thua cuộc.',
          correctKey: 'b',
          grammarPoint: '敗れる（やぶれる）＝ 負ける（まける）: thua trận, thất bại',
          explanationVi:
            '「敗れる（やぶれる）」 là cách nói trang trọng (thường dùng trong tin tức thể thao, thi đấu) mang nghĩa thua cuộc, đồng nghĩa với 「負ける」.',
          options: [
            { key: 'a', text: '{勝|か}つ', meaningVi: 'thắng', noteVi: 'Trái nghĩa.' },
            {
              key: 'b',
              text: '{負|ま}ける',
              meaningVi: 'thua',
              noteVi: 'Đúng: 敗れる = 負ける.',
            },
            { key: 'c', text: '{戦|たたか}う', meaningVi: 'chiến đấu, thi đấu', noteVi: 'Chưa thể hiện kết quả thắng thua.' },
            { key: 'd', text: '{固|かた}まる', meaningVi: 'đông cứng lại', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u02-3-5',
          number: 5,
          prompt: '{彼|かれ}はいつも{自分|じぶん}から[[{好|この}んで]]{危険|きけん}な{場所|ばしょ}に{行|い}こうとする。',
          translationVi: 'Anh ấy lúc nào cũng tự mình chủ động/tự nguyện muốn đi đến những nơi nguy hiểm.',
          correctKey: 'c',
          grammarPoint: '好んで（このんで）＝ 進んで（すすんで）: tự nguyện, chủ động, thích làm gì',
          explanationVi:
            '「自分から好んで〜する」 diễn tả việc tự mình muốn, chủ động tình nguyện làm điều gì đó (dù người khác có thể ngại), gần nghĩa nhất với 「進んで（すすんで）」 (chủ động, xung phong).',
          options: [
            { key: 'a', text: '{頼|たの}んで', meaningVi: 'nhờ vả', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{突|つ}き{当|あ}たって', meaningVi: 'đâm sầm vào', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: '{進|すす}んで',
              meaningVi: 'chủ động, tự nguyện',
              noteVi: 'Đúng: 自分から好んで = 自分から進んで.',
            },
            { key: 'd', text: '{傾|かたむ}いて', meaningVi: 'nghiêng về', noteVi: 'Sai nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u02-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u02-4-1',
          number: 1,
          targetWord: 'ほうる',
          prompt: '「ほうる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vết thương cỡ này thì cứ kệ nó đó chắc cũng tự khỏi thôi.',
          correctKey: 'c',
          grammarPoint: 'ほうる（放る）: ném đi / bỏ mặc, kệ đó (ほうっておく)',
          explanationVi:
            '「ほうる（放る）」 có 2 nghĩa chính: (1) ném, quăng đi nhẹ nhàng và (2) bỏ mặc không quan tâm (thường dùng dạng 「ほうっておく」 = để mặc đó). Chú ý đừng nhầm phát âm với 「掘る（ほる）」 (đào đất ở câu a) hay dùng cho tưới nước (まく ở câu b) hay phân loại vứt rác (すてる ở câu d — ほうる là quăng lung tung chứ không phải vứt rác phân loại chuẩn tiếng Nhật toàn quốc).',
          options: [
            {
              key: 'a',
              text: '{地面|じめん}を10メートルほど[[ほうって]]みると、{水|みず}が{出|で}てきた。',
              noteVi: 'Sai: Đào đất phải dùng 「掘る（ほる）」.',
            },
            {
              key: 'b',
              text: '{雨|あめ}が{全然|ぜんぜん}{降|ふ}らないので、{毎日|まいにち}{畑|はたけ}に{水|みず}を[[ほうって]]いる。',
              noteVi: 'Sai: Tưới nước cho ruộng/vườn phải dùng 「まく」 hoặc 「やる」.',
            },
            {
              key: 'c',
              text: 'これくらいのけが、[[ほうって]]おいても{治|なお}るだろう。',
              noteVi: 'Đúng: ほうっておく（放っておく）= bỏ mặc, cứ kệ nó đó.',
            },
            {
              key: 'd',
              text: 'ごみは{燃|も}えるものと{燃|も}えないものに{分|わ}けて[[ほうって]]ください。',
              noteVi: 'Sai: Vứt rác dùng 「捨てる（すてる）」 hoặc 「出す（だす）」.',
            },
          ],
        },
        {
          id: 'mimi-u02-4-2',
          number: 2,
          targetWord: '{縮|ちぢ}まる',
          prompt: '「{縮|ちぢ}まる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Doanh thu của công ty A vẫn thấp hơn công ty B, nhưng khoảng cách chênh lệch đang thu hẹp lại.',
          correctKey: 'a',
          grammarPoint: '縮まる（ちぢまる）: thu hẹp lại (khoảng cách, thời gian, chênh lệch)',
          explanationVi:
            'Phân biệt cực kỳ quan trọng ở N2 giữa 「縮む（ちぢむ）」 và 「縮まる（ちぢまる）」:\n- 「縮まる」 dùng cho **khoảng cách, chênh lệch, thời gian, tuổi thọ** được rút ngắn/thu hẹp lại (差が縮まる, 距離が縮まる, 寿命が縮まる).\n- 「縮む」 dùng cho **vật lý kích thước bị co rút lại** như áo len giặt bị co (セーターが縮む ở câu b).\n- Câu c (ngày ngắn lại vào mùa thu) dùng 「日が短くなる」; câu d (tập trung quanh ga) dùng 「集まっている」.',
          options: [
            {
              key: 'a',
              text: 'A{社|しゃ}の{売|う}り{上|あ}げはまだB{社|しゃ}より{下|した}だが、その{差|さ}は[[{縮|ちぢ}まって]]いる。',
              noteVi: 'Đúng: 差が縮まる = khoảng cách chênh lệch thu hẹp lại.',
            },
            {
              key: 'b',
              text: '{洗濯機|せんたくき}でセーターを{洗濯|せんたく}したら、[[{縮|ちぢ}まって]]しまった。',
              noteVi: 'Sai (bẫy kinh điển!): Áo len giặt bị co lại phải dùng 「縮む（ちぢんでしまった）」.',
            },
            {
              key: 'c',
              text: '{秋|あき}になると、{日|ひ}はだんだん[[{縮|ちぢ}まって]]いく。',
              noteVi: 'Sai: Ngày ngắn dần dùng 「日が短くなっていく」.',
            },
            {
              key: 'd',
              text: 'この{町|まち}では、{商店|しょうてん}は{駅|えき}の{周|まわ}りに[[{縮|ちぢ}まって]]いる。',
              noteVi: 'Sai: Tập trung quanh ga dùng 「集まっている」 hoặc 「集中している」.',
            },
          ],
        },
        {
          id: 'mimi-u02-4-3',
          number: 3,
          targetWord: '{散|ち}らかる',
          prompt: '「{散|ち}らかる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Căn phòng đã trở nên khá bừa bộn nên lâu rồi tôi mới dọn dẹp một phen.',
          correctKey: 'b',
          grammarPoint: '散らかる（ちらかる）: bừa bộn, vứt lung tung (phòng ốc, bàn làm việc)',
          explanationVi:
            'Phân biệt cặp từ hay nhầm trong Mimi Kara Oboeru:\n- 「散らかる」: bừa bộn, lộn xộn (mang sắc thái xấu, cần dọn dẹp — dùng cho phòng ốc, giấy tờ, đồ đạc).\n- 「散らばる」: nằm rải rác, phân tán rộng khắp (như hoa văn trên áo ở câu a hoặc cựu sinh viên phân bố khắp thế giới ở câu d).\n- Câu c (hoa anh đào rụng) dùng 「散る（散ってしまった）」.',
          options: [
            {
              key: 'a',
              text: 'この{服|ふく}には{花|はな}もようが[[{散|ち}らかって]]いて、かわいい{感|かん}じがする。',
              noteVi: 'Sai: Họa tiết phân bố rải rác đẹp mắt dùng 「散らばって」 hoặc 「ちりばめられて」.',
            },
            {
              key: 'b',
              text: '{部屋|へや}がずいぶん[[{散|ち}らかって]]きたので、{久|ひさ}しぶりにそうじをした。',
              noteVi: 'Đúng: 部屋が散らかる = căn phòng trở nên bừa bộn.',
            },
            {
              key: 'c',
              text: '{強|つよ}い{風|かぜ}に、{咲|さ}いたばかりのさくらの{花|はな}が[[{散|ち}らかって]]しまった。',
              noteVi: 'Sai: Hoa rơi rụng dùng 「散ってしまった」.',
            },
            {
              key: 'd',
              text: 'この{大学|だいがく}の{卒業生|そつぎょうせい}は、{全世界|ぜんせかい}に[[{散|ち}らかって]]{活躍|かつやく}している。',
              noteVi: 'Sai: Phân tán khắp thế giới dùng 「散らばって」.',
            },
          ],
        },
        {
          id: 'mimi-u02-4-4',
          number: 4,
          targetWord: 'かれる',
          prompt: '「かれる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vì môi trường xấu đi nên rất nhiều cây cối đã bị chết khô.',
          correctKey: 'b',
          grammarPoint: '枯れる（かれる）: khô héo, chết khô (cây cối, thực vật)',
          explanationVi:
            '「枯れる（かれる）」 dùng cho thực vật (cây cối, hoa cỏ) bị héo úa, chết khô (ngoài ra còn có 声が枯れる = khàn giọng, 泉が涸れる = suối cạn). Không dùng cho động vật chết (死ぬ ở câu a), trái cây bị hỏng/thối (腐る・傷む ở câu c), hay tay bị khô nẻ (荒れる ở câu d).',
          options: [
            {
              key: 'a',
              text: 'ペットの{犬|いぬ}が[[かれた]]ときは、{一日中|いちにちじゅう}{泣|な}き{続|つづ}けた。',
              noteVi: 'Sai: Động vật chết dùng 「死ぬ（死んだ）」.',
            },
            {
              key: 'b',
              text: '{環境|かんきょう}が{悪化|あっか}したせいで、{多|おお}くの{木|き}が[[かれた]]。',
              noteVi: 'Đúng: 木が枯れる = cây bị chết khô.',
            },
            {
              key: 'c',
              text: 'このくだものは、{冷蔵庫|れいぞうこ}に{入|い}れておかないとすぐ[[かれて]]しまう。',
              noteVi: 'Sai: Trái cây hỏng/thối dùng 「傷む（いたむ）」 hoặc 「腐る（くさる）」.',
            },
            {
              key: 'd',
              text: '{皿洗|さらあら}いのアルバイトをしているので、{手|て}が[[かれて]]しまった。',
              noteVi: 'Sai: Da tay bị khô ráp/nứt nẻ dùng 「手が荒れる（あれる）」.',
            },
          ],
        },
        {
          id: 'mimi-u02-4-5',
          number: 5,
          targetWord: 'あまる',
          prompt: '「あまる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Khi chia lớp 16 người thành từng nhóm 3 người thì sẽ bị dư ra 1 người.',
          correctKey: 'd',
          grammarPoint: '余る（あまる）: thừa ra, dư ra (khi chia hoặc sau khi dùng)',
          explanationVi:
            '「余る（あまる）」 mang nghĩa còn dư/thừa lại sau khi chia đều hoặc sử dụng (VD: chia 16 cho 3 dư 1 người). Không dùng cho nước tràn ra ngoài (あふれる ở câu a), cảm xúc dâng trào mạnh mẽ (高まる・強まる ở câu b), hay rảnh rỗi có thời gian (時間がある・空いている ở câu c — 時間があまる là sau khi làm xong việc vẫn còn dư thời gian).',
          options: [
            {
              key: 'a',
              text: '{止|と}めるのを{忘|わす}れたので、おふろのお{湯|ゆ}が[[あまって]]しまった。',
              noteVi: 'Sai: Nước tràn khỏi bồn dùng 「あふれる（あふれてしまった）」.',
            },
            {
              key: 'b',
              text: 'どうしても{留学|りゅうがく}したいという{気持|きも}ちが[[あまって]]、{両親|りょうしん}に{頼|たの}み{込|こ}んだ。',
              noteVi: 'Sai: Cảm xúc mãnh liệt/dâng cao dùng 「強まる」 hoặc 「抑えきれず」 (chỉ có cấu trúc 「〜のあまり」 chứ không dùng 気持ちがあまって).',
            },
            {
              key: 'c',
              text: '「{時間|じかん}が[[あまって]]いたら、{明日|あした}、{引|ひ}っ{越|こ}しを{手伝|てつだ}ってもらえませんか」',
              noteVi: 'Sai: Hỏi ai có rảnh không dùng 「時間が空いていたら」 hoặc 「時間があったら」.',
            },
            {
              key: 'd',
              text: '16{人|にん}のクラスを3{人|にん}ずつのグループに{分|わ}けると、{一人|ひとり}[[あまって]]しまう。',
              noteVi: 'Đúng: Chia nhóm bị dư ra 1 người dùng 「一人あまってしまう」.',
            },
          ],
        },
      ],
    },
  ],
};
