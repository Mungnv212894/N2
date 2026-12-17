import type { QuizUnit } from '../../types/content';
import { mimiVocabU10 } from './vocab/vocab-u10';

export const mimiGoiUnit10: QuizUnit = {
  id: 'mimi-goi-unit-10',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 03/10 {形容詞|けいようし} A・B — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 10: Tính từ A・B (Từ 221 ~ 270 / 841 ~ 890) — Bài tập tổng hợp II',
  subtitle: '21 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 192–193 (PDF tr. 193–194) · Đáp án tr. 284 (解答 11)',
  vocabEntries: mimiVocabU10,
  sections: [
    {
      id: 'mimi-u10-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn tính từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u10-1-1',
          number: 1,
          prompt: '{動物園|どうぶつえん}の{動物|どうぶつ}を{見|み}て、{野生|やせい}の{動物|どうぶつ}が{閉|と}じ{込|こ}められているようで(___){感|かん}じがするという{人|ひと}もいる。',
          translationVi: 'Cũng có người nói rằng khi nhìn các con vật trong sở thú, họ có cảm giác thật tội nghiệp vì trông như động vật hoang dã đang bị giam cầm vậy.',
          correctKey: 'c',
          grammarPoint: 'かわいそうな: tội nghiệp, đáng thương (dùng được cho cả động vật & người)',
          explanationVi:
            'Phân biệt kinh điển ở N2: 「かわいそうな」 dùng được cho cả người và động vật/sinh vật yếu thế khi thấy chúng đáng thương; còn 「気の毒な（きのどくな）」 chỉ dùng để bày tỏ sự thương cảm lịch sự đối với **con người** gặp chuyện bất hạnh, KHÔNG dùng cho động vật.',
          options: [
            { key: 'a', text: '{気|き}の{毒|どく}な', meaningVi: 'đáng thương, tội nghiệp (chỉ dùng cho người)', noteVi: 'Bẫy N2: 気の毒な không dùng cho động vật!' },
            { key: 'b', text: '{貴重|きちょう}な', meaningVi: 'quý giá', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: 'かわいそうな',
              meaningVi: 'tội nghiệp, đáng thương',
              noteVi: 'Đúng: かわいそうな感じがする = có cảm giác tội nghiệp (dùng chuẩn cho động vật).',
            },
            { key: 'd', text: '{怪|あや}しい', meaningVi: 'đáng ngờ, kỳ quái', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u10-1-2',
          number: 2,
          prompt: '{夜中|よなか}なのに(___){音|おと}がする。だれかいるのだろうか。',
          translationVi: 'Đã nửa đêm rồi mà lại có âm thanh kỳ lạ vang lên. Không biết có ai ở đó không nhỉ?',
          correctKey: 'b',
          grammarPoint: '妙な（みょうな）: kỳ lạ, kỳ quặc, khó hiểu',
          explanationVi:
            '「妙な（みょうな）」 mang nghĩa kỳ lạ, khác thường một cách khó hiểu hoặc hơi đáng ngờ (妙な音がする = có tiếng động lạ, 妙な気分 = cảm giác kỳ lạ).',
          options: [
            { key: 'a', text: '{細|こま}かい', meaningVi: 'nhỏ nhặt, chi tiết', noteVi: 'Không hợp với ngữ cảnh tiếng động lúc nửa đêm.' },
            {
              key: 'b',
              text: '{妙|みょう}な',
              meaningVi: 'kỳ lạ, khác thường',
              noteVi: 'Đúng: 妙な音がする = có âm thanh kỳ lạ.',
            },
            { key: 'c', text: 'けむい', meaningVi: 'cay mắt vì khói (煙い)', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{過剰|かじょう}な', meaningVi: 'quá mức, dư thừa', noteVi: 'Không đi với 音がする.' },
          ],
        },
        {
          id: 'mimi-u10-1-3',
          number: 3,
          prompt: '「どうしたの？　{息|いき}が(___)わよ」「{階段|かいだん}を6{階|かい}まで{上|のぼ}って{来|き}たんだよ」',
          translationVi: '"Có chuyện gì vậy? Anh đang thở gấp (hổn hển) kìa." — "Tôi vừa leo cầu thang bộ lên tận tầng 6 đấy."',
          correctKey: 'd',
          grammarPoint: '息が荒い（いきがあらい）: thở gấp, thở hổn hển',
          explanationVi:
            'Cụm collocation cố định: 「息が荒い（いきがあらい）」 (hơi thở gấp gáp, hổn hển sau khi vận động mạnh hoặc lúc tức giận).',
          options: [
            { key: 'a', text: 'きつい', meaningVi: 'chật, nặng nhọc, gắt', noteVi: 'Không nói 息がきつい.' },
            { key: 'b', text: 'かたい', meaningVi: 'cứng, cứng nhắc', noteVi: 'Không đi với 息.' },
            { key: 'c', text: '{険|けわ}しい', meaningVi: 'hiểm trở, nghiêm nghị', noteVi: 'Dùng cho núi dốc (険しい山) hoặc nét mặt cau có (険しい顔).' },
            {
              key: 'd',
              text: '{荒|あら}い',
              meaningVi: 'dữ dội, gấp gáp, thô bạo',
              noteVi: 'Đúng: 息が荒い = hơi thở hổn hển, gấp gáp.',
            },
          ],
        },
        {
          id: 'mimi-u10-1-4',
          number: 4,
          prompt: '{彼|かれ}は{優|やさ}しいが、{金銭|きんせん}に(___)ところがある。',
          translationVi: 'Anh ấy thì hiền lành, nhưng có điểm cẩu thả (không rõ ràng/vung tay quá trán) về chuyện tiền bạc.',
          correctKey: 'a',
          grammarPoint: '金銭にだらしない: cẩu thả, thiếu kỷ luật trong tiền bạc',
          explanationVi:
            '「だらしない」 đi với trợ từ 「に」 trong các cụm cố định như 「お金／金銭にだらしない」 (cẩu thả trong tiền bạc, hay vay không trả), 「時間にだらしない」 (hay trễ giờ, thiếu kỷ luật thời gian).',
          options: [
            {
              key: 'a',
              text: 'だらしない',
              meaningVi: 'cẩu thả, thiếu kỷ luật',
              noteVi: 'Đúng: 金銭にだらしない = cẩu thả, không minh bạch về tiền bạc.',
            },
            { key: 'b', text: 'ずうずうしい', meaningVi: 'mặt dày, trơ trẽn', noteVi: 'Không đi theo cấu trúc 金銭に〜.' },
            { key: 'c', text: 'そそっかしい', meaningVi: 'hấp tấp, đoảng', noteVi: 'Chỉ tính cách vội vàng hay làm đổ vỡ/quên đồ.' },
            { key: 'd', text: 'とんでもない', meaningVi: 'không thể tin nổi, vô lý', noteVi: 'Không đi với 金銭に〜.' },
          ],
        },
        {
          id: 'mimi-u10-1-5',
          number: 5,
          prompt: '{私|わたし}の{妹|いもうと}は(___){教育|きょういく}を{受|う}けていない。{独学|どくがく}で{資格|しかく}を{取|と}り、{会社|かいしゃ}を{作|つく}った。',
          translationVi: 'Em gái tôi không được đào tạo chính quy. Em ấy tự học lấy bằng cấp rồi lập công ty.',
          correctKey: 'd',
          grammarPoint: '正式な教育（せいしきなきょういく）: giáo dục chính quy / bài bản',
          explanationVi:
            'Đối lập với 「独学（どくがく）」 (tự học) ở vế sau là 「正式な教育（せいしきなきょういく）」 (nền giáo dục chính thức, chính quy theo trường lớp bài bản).',
          options: [
            { key: 'a', text: '{主|おも}な', meaningVi: 'chính, chủ yếu', noteVi: 'Không đối lập nghĩa với 独学.' },
            { key: 'b', text: '{主要|しゅよう}な', meaningVi: 'chủ yếu, trọng yếu', noteVi: 'Dùng cho sản phẩm, thành phố, nguyên nhân chính.' },
            { key: 'c', text: '{適度|てきど}な', meaningVi: 'vừa phải, điều độ', noteVi: 'Đi với 適度な運動 (vận động vừa phải), không đi với 教育.' },
            {
              key: 'd',
              text: '{正式|せいしき}な',
              meaningVi: 'chính thức, chính quy',
              noteVi: 'Đúng: 正式な教育を受けていない = chưa qua đào tạo chính quy.',
            },
          ],
        },
        {
          id: 'mimi-u10-1-6',
          number: 6,
          prompt: '{学費|がくひ}がどうしても{払|はら}えない。{退学処分|たいがくしょぶん}も(___)。',
          translationVi: 'Dù thế nào tôi cũng không thể đóng nổi học phí. Việc bị buộc thôi học cũng đành chịu (bất khả kháng) thôi.',
          correctKey: 'c',
          grammarPoint: 'やむをえない: đành chịu, không còn cách nào khác, bất khả kháng',
          explanationVi:
            '「やむをえない（止むを得ない）」 mang nghĩa "vì hoàn cảnh bắt buộc nên không còn cách nào khác, đành phải chấp nhận" — rất phù hợp với sắc thái cam chịu bị buộc thôi học vì không đóng nổi học phí.',
          options: [
            { key: 'a', text: '{残念|ざんねん}だ', meaningVi: 'đáng tiếc', noteVi: 'Không tự nhiên khi đi với trợ từ も để diễn tả sự chấp nhận hệ quả tất yếu.' },
            { key: 'b', text: '{明|あき}らかだ', meaningVi: 'rõ ràng', noteVi: 'Thiếu sắc thái "đành chấp nhận vì hết cách" của やむをえない.' },
            {
              key: 'c',
              text: 'やむをえない',
              meaningVi: 'đành chịu, bất khả kháng',
              noteVi: 'Đúng: 退学処分もやむをえない = việc bị buộc thôi học cũng không còn cách nào khác.',
            },
            { key: 'd', text: 'じゃまだ', meaningVi: 'vướng víu, cản trở', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u10-1-7',
          number: 7,
          prompt: '{自分|じぶん}の{都合|つごう}で、{私|わたし}にアルバイトを{休|やす}めなんて、なんて{自分|じぶん}(___){人|ひと}だろう。',
          translationVi: 'Chỉ vì việc riêng của bản thân mà bảo tôi nghỉ làm thêm, đúng là con người ích kỷ (tự tiện) hết sức!',
          correctKey: 'a',
          grammarPoint: '自分勝手な（じぶんかってな）: ích kỷ, chỉ nghĩ cho bản thân',
          explanationVi:
            '「自分勝手な（じぶんかってな）」 là tính từ ghép cố định nghĩa là "ích kỷ, tự tiện, chỉ làm theo ý mình mà không quan tâm đến người khác".',
          options: [
            {
              key: 'a',
              text: '{勝手|かって}な',
              meaningVi: 'tự tiện, ích kỷ (自分勝手な)',
              noteVi: 'Đúng: 自分勝手な人 = người ích kỷ, chỉ nghĩ đến lợi ích bản thân.',
            },
            { key: 'b', text: '{強気|つよき}な', meaningVi: 'mạnh miệng, cứng rắn', noteVi: 'Không ghép thành 自分強気な.' },
            { key: 'c', text: '{強引|ごういん}な', meaningVi: 'cưỡng ép, độc đoán', noteVi: 'Không ghép thành 自分強引な.' },
            { key: 'd', text: '{気楽|きらく}な', meaningVi: 'vô tư, thoải mái', noteVi: 'Không ghép thành 自分気楽な.' },
          ],
        },
        {
          id: 'mimi-u10-1-8',
          number: 8,
          prompt: '{卒業式|そつぎょうしき}に{招|まね}いた{政治家|せいじか}のスピーチは(___)て、{嫌|いや}になった。',
          translationVi: 'Bài phát biểu của vị chính trị gia được mời tới lễ tốt nghiệp dài dòng, lải nhải quá khiến tôi phát ngán.',
          correctKey: 'd',
          grammarPoint: 'くどい: dài dòng, lải nhải, lặp đi lặp lại gây ngán (lời nói / vị món ăn)',
          explanationVi:
            '「くどい」 dùng để mô tả lời nói/bài phát biểu quá dài dòng, nói đi nói lại nhiều lần gây khó chịu (hoặc đồ ăn quá ngấy/đậm dầu mỡ).',
          options: [
            { key: 'a', text: 'ずるく', meaningVi: 'gian lận, láu cá', noteVi: 'Không hợp để mô tả bài phát biểu.' },
            { key: 'b', text: '{偉|えら}く', meaningVi: 'vĩ đại, đáng nể', noteVi: 'Nghĩa tích cực, mâu thuẫn với 嫌になった.' },
            { key: 'c', text: '{怪|あや}しく', meaningVi: 'đáng ngờ', noteVi: 'Không tự nhiên cho bài phát biểu lễ tốt nghiệp.' },
            {
              key: 'd',
              text: 'くどく',
              meaningVi: 'dài dòng, lải nhải (くどい)',
              noteVi: 'Đúng: スピーチがくどくて嫌になった = bài phát biểu dài dòng lải nhải phát chán.',
            },
          ],
        },
        {
          id: 'mimi-u10-1-9',
          number: 9,
          prompt: '{子|こ}ども{時代|じだい}の{友|とも}だちに{会|あ}い、あの{頃|ころ}を(___){思|おも}い{出|だ}した。',
          translationVi: 'Gặp lại người bạn thời thơ ấu, tôi nhớ về khoảng thời gian ấy với niềm hoài niệm (nhung nhớ).',
          correctKey: 'b',
          grammarPoint: '懐かしく思い出す（なつかしくおもいだす）: hồi tưởng lại một cách đầy hoài niệm',
          explanationVi:
            '「懐かしい（なつかしい）」 diễn tả cảm xúc bồi hồi, hoài niệm khi nhớ về quá khứ tốt đẹp → cụm rất tự nhiên là 「あの頃を懐かしく思い出す」. Phân biệt với 「恋しい（こいしい）」 là nỗi nhớ da diết muốn gặp/muốn về (như 故郷が恋しい, 母が恋しい).',
          options: [
            { key: 'a', text: '{恋|こい}しく', meaningVi: 'nhớ nhung da diết', noteVi: 'Thường dùng 「〜が恋しくなる」 (nhớ quê, nhớ người yêu), ít dùng 「恋しく思い出す」.' },
            {
              key: 'b',
              text: '{懐|なつ}かしく',
              meaningVi: 'hoài niệm, bồi hồi nhớ lại',
              noteVi: 'Đúng: あの頃を懐かしく思い出した = nhớ về thời thơ ấu đầy hoài niệm.',
            },
            { key: 'c', text: 'ありがたく', meaningVi: 'biết ơn', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{幼|おさな}く', meaningVi: 'ngây thơ, non nớt', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u10-1-10',
          number: 10,
          prompt: '{初|はじ}めて{夜行|やこう}バスに{乗|の}ったが、{洗面所|せんめんじょ}もあり、(___){旅|たび}ができた。',
          translationVi: 'Lần đầu tiên tôi đi xe buýt đêm, nhưng trên xe có cả nhà vệ sinh/bồn rửa mặt nên tôi đã có một chuyến đi rất thoải mái.',
          correctKey: 'c',
          grammarPoint: '快適な（かいてきな）: thoải mái, tiện nghi, dễ chịu',
          explanationVi:
            '「快適な（かいてきな）」 mô tả trạng thái tiện nghi, thoải mái, dễ chịu về mặt môi trường hoặc điều kiện sinh hoạt/di chuyển (快適な旅, 快適な部屋, 快適な温度).',
          options: [
            { key: 'a', text: 'さいわいな', meaningVi: 'may mắn (幸いな)', noteVi: 'Không nói さいわいな旅.' },
            { key: 'b', text: 'さわやかな', meaningVi: 'sảng khoái, trong lành', noteVi: 'Dùng cho gió, buổi sáng, nụ cười, ấn tượng.' },
            {
              key: 'c',
              text: '{快適|かいてき}な',
              meaningVi: 'thoải mái, tiện nghi',
              noteVi: 'Đúng: 快適な旅ができた = có một chuyến đi thoải mái, dễ chịu.',
            },
            { key: 'd', text: 'ぜいたくな', meaningVi: 'xa xỉ, sang trọng', noteVi: 'Xe buýt đêm có chỗ rửa mặt chỉ là tiện nghi (快適), không phải xa xỉ (ぜいたく).' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u10-s2',
      code: 'II',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u10-2-1',
          number: 1,
          prompt: '{学生|がくせい}に、こんな{上等|じょうとう}なスーツは[[もったいない]]。',
          translationVi: 'Đối với sinh viên mà nói, bộ vest cao cấp thế này thì thật quá xa xỉ (lãng phí).',
          correctKey: 'b',
          grammarPoint: 'もったいない ＝ ぜいたくだ: quá xa xỉ, không tương xứng với địa vị/hoàn cảnh',
          explanationVi:
            'Ngoài nghĩa "lãng phí" (thức ăn, đồ dùng), 「もったいない」 còn có nghĩa là "quá sang trọng/quá tốt so với mức cần thiết của một người" → đồng nghĩa với 「ぜいたくだ」 (xa xỉ).',
          options: [
            { key: 'a', text: '{惜|お}しい', meaningVi: 'đáng tiếc', noteVi: 'Dùng khi suýt đạt được gì đó hoặc tiếc khi bỏ đi.' },
            {
              key: 'b',
              text: 'ぜいたくだ',
              meaningVi: 'xa xỉ, quá mức cần thiết',
              noteVi: 'Đúng: 学生に上等なスーツはもったいない = quá xa xỉ đối với sinh viên.',
            },
            { key: 'c', text: '{残念|ざんねん}だ', meaningVi: 'đáng tiếc', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'ありがたい', meaningVi: 'đáng quý, biết ơn', noteVi: 'Sai nghĩa trong câu này.' },
          ],
        },
        {
          id: 'mimi-u10-2-2',
          number: 2,
          prompt: '{会場|かいじょう}で、[[{思|おも}いがけない]]{人|ひと}と{会|あ}った。',
          translationVi: 'Ở hội trường, tôi đã gặp một người hoàn toàn không ngờ tới.',
          correctKey: 'a',
          grammarPoint: '思いがけない ＝ 意外な（いがいな）: bất ngờ, không ngờ tới',
          explanationVi:
            '「思いがけない（おもいがけない）」 nghĩa là vượt ngoài dự tính, hoàn toàn không ngờ tới — đồng nghĩa trực tiếp với 「意外な（いがいな）」.',
          options: [
            {
              key: 'a',
              text: '{意外|いがい}な',
              meaningVi: 'bất ngờ, ngoài dự đoán',
              noteVi: 'Đúng: 思いがけない人 = 意外な人.',
            },
            { key: 'b', text: 'よく{知|し}らない', meaningVi: 'không biết rõ', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{変|へん}な', meaningVi: 'kỳ lạ', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{好|す}きな', meaningVi: 'yêu thích', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u10-2-3',
          number: 3,
          prompt: 'あの{俳優|はいゆう}は、[[さわやかな]]ところが{魅力|みりょく}だ。',
          translationVi: 'Diễn viên đó có sức hút ở nét tươi tắn, sáng sủa (gọn gàng, dễ chịu).',
          correctKey: 'b',
          grammarPoint: 'さわやかな ＝ すっきりしている: tươi tắn, sáng sủa, dễ chịu, không rườm rà',
          explanationVi:
            '「さわやかな」 khi miêu tả con người/phong thái mang nghĩa tươi mát, sáng sủa, gọn gàng, tạo cảm giác dễ chịu → gần nghĩa nhất với 「すっきりしている」.',
          options: [
            { key: 'a', text: '{姿|すがた}がいい', meaningVi: 'dáng vẻ đẹp', noteVi: 'Chỉ hình dáng bên ngoài, không mang sắc thái tươi tắn/dễ chịu.' },
            {
              key: 'b',
              text: 'すっきりしている',
              meaningVi: 'sáng sủa, gọn gàng, sảng khoái',
              noteVi: 'Đúng: さわやかな = すっきりしている.',
            },
            { key: 'c', text: '{優|やさ}しい', meaningVi: 'hiền lành, dịu dàng', noteVi: 'Sai sắc thái.' },
            { key: 'd', text: '{快|こころよ}い', meaningVi: 'vui vẻ, dễ chịu (sẵn lòng)', noteVi: 'Thường dùng 快い返事 (câu trả lời sẵn lòng), không dùng tả nét quyến rũ của diễn viên.' },
          ],
        },
        {
          id: 'mimi-u10-2-4',
          number: 4,
          prompt: '{彼|かれ}は[[{頭|あたま}がかたい]]。',
          translationVi: 'Anh ấy rất cứng đầu (bảo thủ, không chịu tiếp thu ý kiến mới).',
          correctKey: 'c',
          grammarPoint: '頭がかたい ＝ 頑固だ（がんこだ）: cứng đầu, bảo thủ',
          explanationVi:
            'Thành ngữ 「頭がかたい（頭が固い）」 nghĩa là suy nghĩ cứng nhắc, bảo thủ, không linh hoạt — đồng nghĩa với 「頑固だ（がんこだ）」.',
          options: [
            { key: 'a', text: '{堅実|けんじつ}だ', meaningVi: 'chắc chắn, vững vàng', noteVi: 'Nghĩa tích cực (làm ăn/sống chắc chắn).' },
            { key: 'b', text: 'しっかりしている', meaningVi: 'chín chắn, vững vàng', noteVi: 'Nghĩa tích cực, khác với 頭がかたい.' },
            {
              key: 'c',
              text: '{頑固|がんこ}だ',
              meaningVi: 'cứng đầu, bảo thủ',
              noteVi: 'Đúng: 頭がかたい = 頑固だ.',
            },
            { key: 'd', text: '{古|ふる}い', meaningVi: 'cũ kỹ', noteVi: 'Chưa sát nghĩa tính cách cứng nhắc bằng 頑固だ.' },
          ],
        },
        {
          id: 'mimi-u10-2-5',
          number: 5,
          prompt: '{仕事|しごと}を{聞|き}かれて、[[あやふやに]]{答|こた}えた。',
          translationVi: 'Khi bị hỏi về công việc, tôi đã trả lời một cách mập mờ (lấp lửng).',
          correctKey: 'a',
          grammarPoint: 'あやふやに ＝ あいまいに: mập mờ, mơ hồ, không rõ ràng',
          explanationVi:
            '「あやふやな」 đồng nghĩa hoàn toàn với 「あいまいな（曖昧な）」 — đều mang nghĩa mập mờ, không rõ ràng, lấp lửng.',
          options: [
            {
              key: 'a',
              text: 'あいまいに',
              meaningVi: 'mập mờ, mơ hồ (曖昧に)',
              noteVi: 'Đúng: あやふやに答えた = あいまいに答えた.',
            },
            { key: 'b', text: 'はっきり', meaningVi: 'rõ ràng', noteVi: 'Trái nghĩa.' },
            { key: 'c', text: '{簡単|かんたん}に', meaningVi: 'đơn giản', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{詳|くわ}しく', meaningVi: 'chi tiết', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u10-2-6',
          number: 6,
          prompt: '{私|わたし}は[[そそっかしくて]]、よく{失敗|しっぱい}をする。',
          translationVi: 'Tôi tính hay hấp tấp (thiếu bình tĩnh, đoảng) nên rất hay mắc lỗi.',
          correctKey: 'd',
          grammarPoint: 'そそっかしい ＝ 落ち着きがない: hấp tấp, vội vàng, thiếu bình tĩnh',
          explanationVi:
            '「そそっかしい」 mô tả tính cách vội vàng, bộp chộp, thiếu bình tĩnh cẩn thận nên hay nhầm lẫn hoặc làm rơi vỡ đồ → đồng nghĩa với 「落ち着きがなくて」 (thiếu điềm tĩnh).',
          options: [
            { key: 'a', text: '{慎重|しんちょう}すぎて', meaningVi: 'quá thận trọng', noteVi: 'Trái nghĩa.' },
            { key: 'b', text: '{中途半端|ちゅうとはんぱ}で', meaningVi: 'nửa vời, dở dang', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{人|ひと}の{言|い}うことを{聞|き}かなくて', meaningVi: 'không nghe lời người khác', noteVi: 'Sai nghĩa.' },
            {
              key: 'd',
              text: '{落|お}ち{着|つ}きがなくて',
              meaningVi: 'thiếu bình tĩnh, hấp tấp',
              noteVi: 'Đúng: そそっかしくて = 落ち着きがなくて.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-u10-s3',
      code: 'III',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u10-3-1',
          number: 1,
          targetWord: '{何|なに}げない',
          prompt: '「{何|なに}げない」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Một câu nói vô tình (không có ác ý) của tôi đã làm bạn tôi nổi giận.',
          correctKey: 'd',
          grammarPoint: '何げない一言（なにげないひとこと）: lời nói vô tình, bâng quơ, không chủ ý',
          explanationVi:
            '「何げない（なにげない）」 mang nghĩa "vô tình, bâng quơ, không có chủ ý đặc biệt hay ác ý gì" (cụm cực kỳ kinh điển: 何げない一言 = câu nói vô tình, 何げない日常 = đời thường giản dị). Không dùng cho hành động mang chủ ý mạnh như khiển trách (責める ở câu a), không dùng cho việc đi không để ý đâm vào người (ぼんやり歩いて ở câu b), và không dùng cho âm thanh không rõ (かすかな声 / よくわからない声 ở câu c).',
          options: [
            {
              key: 'a',
              text: '{上司|じょうし}は[[{何|なに}げなく]]{部下|ぶか}を{責|せ}めた。',
              noteVi: 'Sai: Khiển trách cấp dưới là hành động có chủ đích rõ ràng, mâu thuẫn với 何げなく (vô tình, không chủ ý).',
            },
            {
              key: 'b',
              text: '[[{何|なに}げなく]]{歩|ある}いていたら、{人|ひと}にぶつかってしまった。',
              noteVi: 'Sai: Đi lơ đãng không chú ý nên đâm vào người khác dùng 「ぼんやり歩いていたら」 hoặc 「うっかり」.',
            },
            {
              key: 'c',
              text: '{隣|となり}の{部屋|へや}から[[{何|なに}げない]]{声|こえ}が{聞|き}こえてきた。',
              noteVi: 'Sai: Không dùng 何げない để tả âm lượng/tính chất giọng nói từ phòng bên (dùng かすかな声 hoặc 不思議な声).',
            },
            {
              key: 'd',
              text: '{私|わたし}の[[{何|なに}げない]]{一言|ひとこと}が{友|とも}だちを{怒|おこ}らせた。',
              noteVi: 'Đúng: 何げない一言 = lời nói vô tình, buột miệng không có ác ý.',
            },
          ],
        },
        {
          id: 'mimi-u10-3-2',
          number: 2,
          targetWord: 'うるさい',
          prompt: '「うるさい」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Anh ấy rất khó tính (sành sỏi, kén chọn) về hương vị của mì ramen.',
          correctKey: 'b',
          grammarPoint: '〜にうるさい: khó tính, sành sỏi, cầu kỳ về chuyện gì đó',
          explanationVi:
            'Ngoài nghĩa "ồn ào", 「〜にうるさい」 ở trình độ N2 là cách dùng rất hay thi, mang nghĩa **khó tính, cầu kỳ, kén chọn, sành sỏi** về một lĩnh vực (味にうるさい = kén ăn/sành ăn, 時間にうるさい = rất khắt khe về giờ giấc). Câu a phải dùng 「あわただしく／バタバタと」; câu c phải dùng 「話題になっている / 騒がれている」; câu d không nói 「うるさい声の人」 (nên nói 大声の人 / にぎやかだ).',
          options: [
            {
              key: 'a',
              text: '{遅刻|ちこく}しそうな{学生|がくせい}が[[うるさく]]{教室|きょうしつ}に{入|はい}ってきた。',
              noteVi: 'Sai: Vội vã chạy vào lớp dùng 「あわただしく」 hoặc 「騒がしく」.',
            },
            {
              key: 'b',
              text: '{彼|かれ}はラーメンの{味|あじ}に[[うるさい]]。',
              noteVi: 'Đúng: 味にうるさい = rất sành/khó tính về hương vị món ăn.',
            },
            {
              key: 'c',
              text: '{人気|にんき}{歌手|かしゅ}グループの{解散|かいさん}が{芸能界|げいのうかい}で[[うるさく]]なっている。',
              noteVi: 'Sai: Gây xôn xao trong giới giải trí dùng 「大きな話題になっている」 hoặc 「騒ぎになっている」.',
            },
            {
              key: 'd',
              text: '{金曜日|きんようび}の{夜|よる}、{駅前|えきまえ}は[[うるさい]]{声|こえ}の{人|ひと}でいっぱいだ。',
              noteVi: 'Sai: Không nói 「うるさい声の人」 (dùng 大きな声の人 hoặc 騒がしい人でいっぱいだ).',
            },
          ],
        },
        {
          id: 'mimi-u10-3-3',
          number: 3,
          targetWord: '{明|あき}らかな',
          prompt: '「{明|あき}らかな」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Những gì viết trong cuốn tạp chí này rõ ràng là sai lầm.',
          correctKey: 'c',
          grammarPoint: '明らかな（あきらかな）: rõ ràng, hiển nhiên, không còn nghi ngờ gì',
          explanationVi:
            '「明らかな（あきらかな）」 chỉ sự việc, bằng chứng, sai sót hiển nhiên, rõ rành rành không thể chối cãi (明らかに間違いだ = rõ ràng là sai). Chú ý tránh bẫy đồng chữ Hán với 「明るい（あかるい）」 (tươi sáng, vui vẻ): câu a phải là 性格が明るくなった, câu d phải là 未来はもっと明るくなる; còn câu b nói thẳng thắn rõ ràng dùng 「はっきり言った方がいい」.',
          options: [
            {
              key: 'a',
              text: '{恋人|こいびと}ができて{性格|せいかく}が[[{明|あき}らか]]になったと{言|い}われる。',
              noteVi: 'Sai (bẫy chữ 明): Tính cách trở nên cởi mở, vui vẻ hơn phải dùng 「明るくなった（あかるくなった）」.',
            },
            {
              key: 'b',
              text: '{言|い}いたいことは[[{明|あき}らかに]]{言|い}った{方|ほう}がいい。',
              noteVi: 'Sai: Nói rõ ràng thẳng thắn điều muốn nói dùng 「はっきり言った方がいい」.',
            },
            {
              key: 'c',
              text: 'この{雑誌|ざっし}に{書|か}かれていることは、[[{明|あき}らかに]]{間違|まちが}いだ。',
              noteVi: 'Đúng: 明らかに間違いだ = rõ ràng/hiển nhiên là sai.',
            },
            {
              key: 'd',
              text: '{環境問題|かんきょうもんだい}が{解決|かいけつ}できれば、{未来|みらい}はもっと[[{明|あき}らか]]になるだろう。',
              noteVi: 'Sai (bẫy chữ 明): Tương lai tươi sáng hơn phải dùng 「明るくなるだろう」.',
            },
          ],
        },
        {
          id: 'mimi-u10-3-4',
          number: 4,
          targetWord: 'なだらかな',
          prompt: '「なだらかな」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Đường trượt tuyết dành cho người mới bắt đầu có độ dốc thoai thoải, nên ngay cả tôi cũng trượt ổn.',
          correctKey: 'a',
          grammarPoint: 'なだらかな: thoai thoải, dốc nhẹ (địa hình, sườn núi, đường trượt tuyết)',
          explanationVi:
            '「なだらかな」 dùng để miêu tả **độ dốc địa hình** (dốc thoai thoải, không gắt — như なだらかな坂, なだらかな斜面, スキーのコースはなだらかだ). Không dùng cho khúc cua (ゆるやかにカーブしている ở câu b), không dùng cho điều kiện gia nhập dễ dàng (ゆるやかで ở câu c), và không dùng cho nới lỏng eo váy (ゆるくしてください ở câu d).',
          options: [
            {
              key: 'a',
              text: 'スキーの{初心者向|しょしんしゃむ}けのコースは[[なだらか]]で、{私|わたし}でも{大丈夫|だいじょうぶ}だった。',
              noteVi: 'Đúng: Đường trượt tuyết có độ dốc thoai thoải, dễ trượt cho người mới.',
            },
            {
              key: 'b',
              text: 'この{道|みち}は、[[なだらかに]]カーブしている。',
              noteVi: 'Sai: Đường uốn cong nhẹ (khúc cua rộng) dùng 「ゆるやかにカーブしている」.',
            },
            {
              key: 'c',
              text: '{私|わたし}の{入|はい}っている{趣味|しゅみ}の{会|かい}は{入会資格|にゅうかいしかく}が[[なだらか]]で、だれでも{入|はい}れる。',
              noteVi: 'Sai: Điều kiện dễ/không khắt khe dùng 「ゆるやかで」 hoặc 「厳しくなくて」.',
            },
            {
              key: 'd',
              text: 'このスカートはウエストがきついので、{少|すこ}し[[なだらかに]]してください。',
              noteVi: 'Sai: Nới lỏng cạp váy phải dùng 「ゆるくしてください」.',
            },
          ],
        },
        {
          id: 'mimi-u10-3-5',
          number: 5,
          targetWord: '{深刻|しんこく}な',
          prompt: '「{深刻|しんこく}な」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vấn đề môi trường hiện nay là một trong những vấn đề nghiêm trọng nhất trên thế giới.',
          correctKey: 'd',
          grammarPoint: '深刻な問題（しんこくなもんだい）: vấn đề nghiêm trọng, trầm trọng',
          explanationVi:
            '「深刻な（しんこくな）」 mang nghĩa **nghiêm trọng, trầm trọng, đáng lo ngại** (thường đi với 問題, 状況, 事態, 被害, 顔). Rất hay bị nhầm với 「真剣な（しんけんな）」 (nghiêm túc — dùng cho câu a: 真剣に決める, câu b: 真剣に受け止める/本気にする) và 「誠実な（せいじつな）」 (chân thành, nghiêm chỉnh — câu c: 誠実な人柄).',
          options: [
            {
              key: 'a',
              text: 'そろそろ[[{深刻|しんこく}に]]{将来|しょうらい}のことを{決|き}める{時期|じき}だ。',
              noteVi: 'Sai (bẫy cặp 深刻/真剣): Quyết định nghiêm túc về tương lai phải dùng 「真剣に（しんけんに）」.',
            },
            {
              key: 'b',
              text: 'あの{人|ひと}はすぐに{冗談|じょうだん}を[[{深刻|しんこく}に]]するから{困|こま}る。',
              noteVi: 'Sai: Coi chuyện đùa là thật phải dùng 「本気（ほんき）にする」 hoặc 「真に受ける」.',
            },
            {
              key: 'c',
              text: '[[{深刻|しんこく}な]]{人柄|ひとがら}で、{結婚相手|けっこんあいて}としてはすばらしいと{思|おも}いますよ。',
              noteVi: 'Sai: Tính cách chân thành, đáng tin cậy dùng 「誠実な（せいじつな）人柄」 hoặc 「まじめな人柄」.',
            },
            {
              key: 'd',
              text: '{環境問題|かんきょうもんだい}は、{今|いま}や{世界|せかい}で{最|もっと}も[[{深刻|しんこく}な]]{問題|もんだい}の{一|ひと}つである。',
              noteVi: 'Đúng: 深刻な問題 = vấn đề nghiêm trọng.',
            },
          ],
        },
      ],
    },
  ],
};
