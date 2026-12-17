import type { QuizUnit } from '../../types/content';
import { mimiVocabU12 } from './vocab/vocab-u12';

export const mimiGoiUnit12: QuizUnit = {
  id: 'mimi-goi-unit-12',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 12 {動詞|どうし} C — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 12: Động từ C (Từ 991 ~ 1090) — Bài tập tổng hợp II',
  subtitle: '20 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 238–239 (PDF tr. 239–240) · Đáp án tr. 287',
  vocabEntries: mimiVocabU12,
  sections: [
    {
      id: 'mimi-u12-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Động từ ghép).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u12-1-1',
          number: 1,
          prompt: 'けがをした{父|ちち}に(___){添|そ}って{病院|びょういん}へ{行|い}った。',
          translationVi: 'Tôi đã đi kèm (hộ tống/chăm sóc bên cạnh) bố bị thương đến bệnh viện.',
          correctKey: 'b',
          grammarPoint: '付き添う（つきそう）: đi kèm, ở bên cạnh chăm sóc/hộ tống',
          explanationVi:
            'Động từ ghép 「付き添う（つきそう）」 mang nghĩa "đi theo sát bên cạnh để trông nom, chăm sóc" (nhất là với người ốm, người bị thương, người già hoặc trẻ nhỏ).',
          options: [
            { key: 'a', text: '{当|あ}て', meaningVi: 'đặt vào, áp vào', noteVi: 'Không có động từ ghép 当て添う.' },
            {
              key: 'b',
              text: '{付|つ}き',
              meaningVi: 'đi kèm, theo sát',
              noteVi: 'Đúng: 付き添う（つきそう）= đi kèm bên cạnh chăm sóc.',
            },
            { key: 'c', text: '{連|つ}れ', meaningVi: 'dẫn theo', noteVi: '連れ添う dùng cho vợ chồng chung sống gắn bó lâu dài, không dùng cho việc đưa bố đi viện.' },
            { key: 'd', text: '{助|たす}け', meaningVi: 'giúp đỡ', noteVi: 'Không có động từ ghép 助け添う.' },
          ],
        },
        {
          id: 'mimi-u12-1-2',
          number: 2,
          prompt: '{今度|こんど}の{選挙|せんきょ}への{立候補|りっこうほ}は{見|み}(___)ことにした。',
          translationVi: 'Tôi đã quyết định tạm gác lại (bỏ qua không tham gia) việc ra ứng cử trong cuộc bầu cử lần này.',
          correctKey: 'd',
          grammarPoint: '見送る（みおくる）: tạm hoãn, bỏ qua (không thực hiện lần này)',
          explanationVi:
            'Ngoài nghĩa "tiễn đưa", 「見送る（みおくる）」 ở trình độ N2 còn có nghĩa rất quan trọng là "tạm hoãn, bỏ qua không thực hiện quyết định/kế hoạch lần này để chờ dịp khác" (VD: 立候補を見送る, 購入を見送る).',
          options: [
            { key: 'a', text: 'かける', meaningVi: 'tình cờ nhìn thấy', noteVi: '見かける = bắt gặp, không hợp nghĩa.' },
            { key: 'b', text: 'つめる', meaningVi: 'nhìn chằm chằm', noteVi: '見つめる = nhìn chằm chằm, sai nghĩa.' },
            { key: 'c', text: '{放|はな}す', meaningVi: 'bỏ mặc', noteVi: '見放す = bỏ rơi, từ bỏ ai đó, không dùng cho kế hoạch ứng cử.' },
            {
              key: 'd',
              text: '{送|おく}る',
              meaningVi: 'tạm hoãn, bỏ qua',
              noteVi: 'Đúng: 立候補を見送る = quyết định bỏ qua không ra ứng cử đợt này.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-u12-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u12-2-1',
          number: 1,
          prompt: '{洗剤|せんざい}で{洗|あら}った{食器|しょっき}はよく(___)こと。',
          translationVi: 'Bát đĩa đã rửa bằng nước rửa bát cần phải tráng lại thật kỹ.',
          correctKey: 'a',
          grammarPoint: 'すすぐ（濯ぐ）: tráng, xả sạch (bát đĩa, quần áo, miệng)',
          explanationVi:
            '「すすぐ」 nghĩa là tráng/xả sạch xà phòng bằng nước sạch (dùng cho bát đĩa, quần áo, súc miệng). Cần phân biệt với 3 động từ đồng dạng rất dễ nhầm: 「すする」 (húp mì/súp), 「そそぐ」 (rót nước/đổ tâm huyết), 「ゆする」 (rung lắc).',
          options: [
            {
              key: 'a',
              text: 'すすぐ',
              meaningVi: 'tráng, xả sạch',
              noteVi: 'Đúng: 食器をよくすすぐ = tráng kỹ bát đĩa.',
            },
            { key: 'b', text: 'すする', meaningVi: 'húp (mì, súp)', noteVi: 'Dùng khi húp mì ramen, súp hoặc khịt mũi.' },
            { key: 'c', text: 'そそぐ', meaningVi: 'rót, đổ vào', noteVi: 'Dùng khi rót trà/nước vào cốc.' },
            { key: 'd', text: 'ゆする', meaningVi: 'rung, lắc', noteVi: 'Dùng khi lay/lắc vai ai đó hoặc rung cành cây.' },
          ],
        },
        {
          id: 'mimi-u12-2-2',
          number: 2,
          prompt: '{台風|たいふう}{4号|よんごう}は{多|おお}くの{被害|ひがい}を{与|あた}えて{東|ひがし}の{海上|かいじょう}に(___)。',
          translationVi: 'Cơn bão số 4 sau khi gây ra nhiều thiệt hại đã rời đi ra vùng biển phía đông.',
          correctKey: 'd',
          grammarPoint: '去る（さる）: rời đi, đi qua (bão, mùa, thời gian)',
          explanationVi:
            '「去る（さる）」 nghĩa là rời khỏi, di chuyển đi xa (dùng cho bão di chuyển ra biển 「東の海上に去る」, hay mùa/quá khứ trôi qua). 「おさまる」 là lắng xuống/dịu đi (không đi với địa điểm di chuyển 「東の海上に」).',
          options: [
            { key: 'a', text: 'おさまった', meaningVi: 'lắng dịu xuống', noteVi: 'Không đi với đích di chuyển 「東の海上に」.' },
            { key: 'b', text: '{訪|おとず}れた', meaningVi: 'ghé thăm, đến', noteVi: 'Nghĩa ngược lại (bão rời đi chứ không phải mới đến thăm).' },
            { key: 'c', text: '{及|およ}んだ', meaningVi: 'lan rộng tới, đạt tới', noteVi: 'Thường đi với 被害が及ぶ (thiệt hại lan tới), không dùng chủ ngữ là 台風.' },
            {
              key: 'd',
              text: '{去|さ}った',
              meaningVi: 'rời đi, đi qua',
              noteVi: 'Đúng: 台風が東の海上に去った = bão đã rời đi ra vùng biển phía đông.',
            },
          ],
        },
        {
          id: 'mimi-u12-2-3',
          number: 3,
          prompt: 'A{教授|きょうじゅ}は{東京大学|とうきょうだいがく}の{招|まね}きに(___){来日|らいにち}した。',
          translationVi: 'Giáo sư A đã đến Nhật Bản theo lời mời của Đại học Tokyo.',
          correctKey: 'b',
          grammarPoint: '～の招きに応じる（まねきにおうじる）: nhận lời mời của ~',
          explanationVi:
            '「応じる（おうじる）」 đi với trợ từ 「に」 mang nghĩa "đáp lại, nhận lời" (yêu cầu, lời mời, nguyện vọng). Cụm 「招きに応じて」 (nhận lời mời của...) là cách diễn đạt trang trọng cực kỳ hay gặp.',
          options: [
            { key: 'a', text: '{承|うけたまわ}って', meaningVi: 'vâng lệnh, tiếp nhận (khiêm nhường ngữ)', noteVi: 'Đi với trợ từ 「を」 và là khiêm nhường ngữ của người nói.' },
            {
              key: 'b',
              text: '{応|おう}じて',
              meaningVi: 'đáp lại, nhận lời',
              noteVi: 'Đúng: 招きに応じて = nhận lời mời.',
            },
            { key: 'c', text: '{頂戴|ちょうだい}して', meaningVi: 'nhận (khiêm nhường ngữ)', noteVi: 'Đi với trợ từ 「を」 và dùng cho bản thân.' },
            { key: 'd', text: '{伴|ともな}って', meaningVi: 'đi kèm với, cùng với', noteVi: 'Chỉ hai sự việc biến đổi song song, không hợp với 招き.' },
          ],
        },
        {
          id: 'mimi-u12-2-4',
          number: 4,
          prompt: '{佐藤|さとう}さんはよく{勉強|べんきょう}して、すばらしい{成績|せいせき}を(___)。',
          translationVi: 'Anh Sato đã học tập rất chăm chỉ và đạt được thành tích xuất sắc.',
          correctKey: 'c',
          grammarPoint: '成績を収める（せいせきをおさめる）: đạt được thành tích / kết quả',
          explanationVi:
            '「収める（おさめる）」 kết hợp với các danh từ chỉ kết quả tích cực như 「成績（せいせき）」 (thành tích), 「成果（せいか）」 (thành quả), 「成功（せいこう）」 (thành công), 「勝利（しょうり）」 (chiến thắng) với nghĩa "gặt hái, đạt được".',
          options: [
            { key: 'a', text: '{学|まな}んだ', meaningVi: 'đã học', noteVi: 'Không nói 成績を学ぶ.' },
            { key: 'b', text: '{努|つと}めた', meaningVi: 'đã nỗ lực', noteVi: 'Đi với trợ từ 「に」 (〜に努める).' },
            {
              key: 'c',
              text: '{収|おさ}めた',
              meaningVi: 'đạt được, gặt hái được',
              noteVi: 'Đúng: すばらしい成績を収めた = đã đạt được thành tích xuất sắc.',
            },
            { key: 'd', text: '{狙|ねら}った', meaningVi: 'nhắm tới, hướng tới', noteVi: 'Chỉ mục tiêu nhắm tới chứ chưa phải kết quả đạt được sau khi học chăm.' },
          ],
        },
        {
          id: 'mimi-u12-2-5',
          number: 5,
          prompt: '{父|ちち}は{何|なん}でも{大事|だいじ}にする{人|ひと}で、(___)かばんも{捨|す}てようとしない。',
          translationVi: 'Bố tôi là người rất biết giữ gìn mọi thứ, ngay cả cái cặp đã cũ sờn rồi cũng không chịu vứt đi.',
          correctKey: 'a',
          grammarPoint: 'くたびれる: cũ sờn, nhàu nát (đồ vật); mệt mỏi rã rời (người)',
          explanationVi:
            'Ngoài nghĩa "mệt mỏi" (dùng cho người), động từ 「くたびれる」 còn mang nghĩa "bị cũ sờn, biến dạng do dùng lâu ngày" (dùng cho quần áo, cặp sách, giày dép: くたびれたかばん / くたびれた背広).',
          options: [
            {
              key: 'a',
              text: 'くたびれた',
              meaningVi: 'cũ sờn, tã (do dùng lâu)',
              noteVi: 'Đúng: くたびれたかばん = chiếc cặp đã cũ sờn.',
            },
            { key: 'b', text: 'めぐまれた', meaningVi: 'được ban tặng, may mắn có được', noteVi: 'Không hợp nghĩa trong câu.' },
            { key: 'c', text: 'あらたまった', meaningVi: 'trang trọng, trịnh trọng', noteVi: 'Dùng cho thái độ, trang phục lịch sự (改まった場).' },
            { key: 'd', text: 'あじわった', meaningVi: 'nếm trải, thưởng thức', noteVi: 'Không dùng bổ nghĩa trực tiếp cho かばん.' },
          ],
        },
        {
          id: 'mimi-u12-2-6',
          number: 6,
          prompt: '「なべが{熱|あつ}いので、{手|て}を(___)ように{注意|ちゅうい}してください」',
          translationVi: '“Vì nồi rất nóng nên xin hãy cẩn thận đừng chạm tay vào.”',
          correctKey: 'd',
          grammarPoint: '手を触れる（てをふれる）: chạm tay vào',
          explanationVi:
            'Chú ý trợ từ 「を」 đứng sau 「手」! Động từ 「触る（さわる）」 chỉ đi với trợ từ 「に」 (なべにさわらない), còn 「触れる（ふれる）」 có thể dùng cụm cố định 「手を触れる」 (chạm tay vào, VD: 展示品に手を触れないでください).',
          options: [
            { key: 'a', text: 'そえない', meaningVi: 'không đặt kèm vào', noteVi: '手を添える = đỡ tay / đặt tay kèm theo để nâng đỡ, không hợp cảnh báo bỏng.' },
            { key: 'b', text: 'さわらない', meaningVi: 'không chạm vào', noteVi: 'Sai trợ từ: さわる không dùng 「手をさわる」, phải là 「なべにさわる」.' },
            { key: 'c', text: 'つかまない', meaningVi: 'không nắm bắt', noteVi: 'Không nói 手をつかむ cho cái nồi.' },
            {
              key: 'd',
              text: 'ふれない',
              meaningVi: 'không chạm vào',
              noteVi: 'Đúng: 手を触れないように = chú ý đừng chạm tay vào.',
            },
          ],
        },
        {
          id: 'mimi-u12-2-7',
          number: 7,
          prompt: 'その{話|はなし}を{聞|き}いて、{大勢|おおぜい}の{人|ひと}が{関心|かんしん}を(___)。',
          translationVi: 'Nghe câu chuyện đó, rất nhiều người đã bày tỏ sự quan tâm.',
          correctKey: 'c',
          grammarPoint: '関心を示す（かんしんをしめす）: thể hiện / bày tỏ sự quan tâm',
          explanationVi:
            '「示す（しめす）」 (cho thấy, thể hiện) đi rất chuẩn với các danh từ trừu tượng như 「関心を示す」 (bày tỏ sự quan tâm), 「興味を示す」 (thể hiện hứng thú), 「態度を示す」 (thể hiện thái độ).',
          options: [
            { key: 'a', text: '{抱|かか}えた', meaningVi: 'ôm, gánh vác (vấn đề/nỗi lo)', noteVi: '抱える dùng cho 問題・悩み・借金 (vấn đề tiêu cực), không dùng cho 関心.' },
            { key: 'b', text: '{担|かつ}いだ', meaningVi: 'vác lên vai', noteVi: 'Chỉ hành động vác vật nặng lên vai.' },
            {
              key: 'c',
              text: '{示|しめ}した',
              meaningVi: 'thể hiện, bày tỏ',
              noteVi: 'Đúng: 関心を示す = bày tỏ sự quan tâm.',
            },
            { key: 'd', text: '{指|さ}した', meaningVi: 'chỉ (bằng ngón tay)', noteVi: 'Không kết hợp thành 関心を指す.' },
          ],
        },
        {
          id: 'mimi-u12-2-8',
          number: 8,
          prompt: '{赤信号|あかしんごう}で{止|と}まっている{車|くるま}の{間|あいだ}を(___){道|みち}を{渡|わた}った。',
          translationVi: 'Tôi đã băng qua đường bằng cách luồn lách qua giữa các xe ô tô đang dừng đèn đỏ.',
          correctKey: 'b',
          grammarPoint: '～の間を縫う（あいだをぬう）: luồn lách qua giữa ~',
          explanationVi:
            'Ngoài nghĩa "may vá", 「縫う（ぬう）」 còn có nghĩa mở rộng rất đặc trưng là "luồn lách qua khe hở giữa đám đông hoặc xe cộ" — cụm cố định 「人混み／車の間を縫って歩く・渡る」.',
          options: [
            { key: 'a', text: '{沿|そ}って', meaningVi: 'dọc theo', noteVi: 'Đi với trợ từ 「に」 (道に沿って).' },
            {
              key: 'b',
              text: '{縫|ぬ}って',
              meaningVi: 'luồn lách qua',
              noteVi: 'Đúng: 車の間を縫って渡る = luồn lách qua giữa các xe để sang đường.',
            },
            { key: 'c', text: '{避|さ}けて', meaningVi: 'tránh né', noteVi: 'Không nói 車の間を避けて (chỉ nói 車を避けて).' },
            { key: 'd', text: 'それて', meaningVi: 'chệch hướng', noteVi: 'Tự động từ, đi với trợ từ 「から」 hoặc 「が」 (話がそれる).' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u12-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u12-3-1',
          number: 1,
          prompt: '{前|まえ}を{走|はし}っている{車|くるま}がスピードを[[ゆるめた]]。',
          translationVi: 'Chiếc xe đang chạy phía trước đã giảm tốc độ.',
          correctKey: 'a',
          grammarPoint: 'スピードをゆるめる ＝ スピードを落とす: giảm tốc độ',
          explanationVi:
            '「ゆるめる（緩める）」 nghĩa là nới lỏng, làm chậm lại; khi đi với 「スピード」 thì 「スピードをゆるめる」 đồng nghĩa hoàn toàn với 「スピードを落とす（おとす）」 (giảm tốc độ).',
          options: [
            { key: 'a', text: '{落|お}とした', meaningVi: 'giảm xuống (tốc độ)', noteVi: 'Đúng: スピードをゆるめる = スピードを落とす.' },
            { key: 'b', text: '{上|あ}げた', meaningVi: 'tăng lên', noteVi: 'Trái nghĩa.' },
            { key: 'c', text: '{減|へ}らした', meaningVi: 'giảm bớt (số lượng)', noteVi: 'Không dùng collocation スピードを減らす.' },
            { key: 'd', text: '{改|あらた}めた', meaningVi: 'sửa đổi, chấn chỉnh', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u12-3-2',
          number: 2,
          prompt: '{亡|な}くなった{母|はは}との{約束|やくそく}を[[{守|まも}る]]ことができた。',
          translationVi: 'Tôi đã có thể giữ trọn lời hứa với người mẹ quá cố.',
          correctKey: 'c',
          grammarPoint: '約束を守る ＝ 約束を果たす（はたす）: thực hiện trọn vẹn lời hứa',
          explanationVi:
            '「果たす（はたす）」 mang nghĩa "hoàn thành trọn vẹn" (trách nhiệm, nghĩa vụ, vai trò, lời hứa). 「約束を果たす」 đồng nghĩa trực tiếp với 「約束を守る」.',
          options: [
            { key: 'a', text: '{負|お}う', meaningVi: 'gánh vác (trách nhiệm, thương tích)', noteVi: 'Dùng cho 責任を負う, 傷を負う.' },
            { key: 'b', text: '{達|たっ}する', meaningVi: 'đạt tới (mức độ, mục tiêu)', noteVi: 'Đi với trợ từ 「に」 (目標に達する).' },
            { key: 'c', text: '{果|は}たす', meaningVi: 'thực hiện trọn vẹn', noteVi: 'Đúng: 約束を守る = 約束を果たす.' },
            { key: 'd', text: '{引|ひ}き{受|う}ける', meaningVi: 'đảm nhận, nhận lời làm', noteVi: 'Chỉ hành động đồng ý nhận việc, không phải giữ trọn lời hứa.' },
          ],
        },
        {
          id: 'mimi-u12-3-3',
          number: 3,
          prompt: '{書類|しょるい}を{忘|わす}れたことに{気付|きづ}き、{事務所|じむしょ}に[[{戻|もど}った]]。',
          translationVi: 'Nhận ra mình quên tài liệu, tôi đã quay ngược trở lại văn phòng.',
          correctKey: 'b',
          grammarPoint: '戻る ＝ 引き返す（ひきかえす）: quay ngược trở lại',
          explanationVi:
            '「引き返す（ひきかえす）」 nghĩa là đang đi giữa chừng thì quay đầu ngược trở lại nơi xuất phát — đồng nghĩa với 「戻る」 trong ngữ cảnh quên đồ phải quay lại.',
          options: [
            { key: 'a', text: '{取|と}り{返|かえ}した', meaningVi: 'lấy lại, gỡ gạc lại', noteVi: 'Tha động từ đi với 「を」 (遅れを取り返す).' },
            { key: 'b', text: '{引|ひ}き{返|かえ}した', meaningVi: 'quay ngược trở lại', noteVi: 'Đúng: 事務所に戻った = 事務所に引き返した.' },
            { key: 'c', text: '{振|ふ}り{返|かえ}った', meaningVi: 'ngoảnh lại nhìn, hồi tưởng', noteVi: 'Chỉ hành động quay đầu nhìn lại phía sau.' },
            { key: 'd', text: '{裏返|うらがえ}った', meaningVi: 'bị lộn trái, lật ngược', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u12-3-4',
          number: 4,
          prompt: '{司会|しかい}には{大山|おおやま}さんが{一番|いちばん}[[{適|てき}している]]と{思|おも}う。',
          translationVi: 'Tôi nghĩ anh Ooyama là người phù hợp nhất cho vị trí dẫn chương trình (MC).',
          correctKey: 'c',
          grammarPoint: '適している（てきしている）＝ ふさわしい: thích hợp, xứng đáng',
          explanationVi:
            '「適している（てきしている）」 nghĩa là phù hợp, thích hợp với vai trò/điều kiện nào đó — đồng nghĩa trực tiếp với tính từ 「ふさわしい」.',
          options: [
            { key: 'a', text: '{当然|とうぜん}だ', meaningVi: 'đương nhiên', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{合理的|ごうりてき}だ', meaningVi: 'hợp lý, có lý trí', noteVi: 'Chỉ cách làm khoa học, hợp lý.' },
            { key: 'c', text: 'ふさわしい', meaningVi: 'phù hợp, xứng đáng', noteVi: 'Đúng: 司会に適している = 司会にふさわしい.' },
            { key: 'd', text: 'こころよい', meaningVi: 'dễ chịu, sảng khoái', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u12-3-5',
          number: 5,
          prompt: '{部屋|へや}の[[{至|いた}る{所|ところ}]]にごみが{落|お}ちている。',
          translationVi: 'Rác rơi vãi khắp mọi nơi trong phòng.',
          correctKey: 'd',
          grammarPoint: '至る所（いたるところ）＝ あちこち: khắp nơi, chỗ này chỗ kia',
          explanationVi:
            '「至る所（いたるところ）」 nghĩa là khắp mọi nơi, chỗ nào cũng thấy — đồng nghĩa với 「あちこち」 (khắp nơi, đó đây).',
          options: [
            { key: 'a', text: 'どこそこ', meaningVi: 'nơi này nơi nọ (ẩn danh)', noteVi: 'Dùng thay cho tên địa điểm không muốn nêu rõ.' },
            { key: 'b', text: 'あれこれ', meaningVi: 'cái này cái kia (sự việc/đồ vật)', noteVi: 'Chỉ sự việc/đồ vật, không chỉ địa điểm.' },
            { key: 'c', text: 'だれかれ', meaningVi: 'ai nấy (người)', noteVi: 'Chỉ người (VD: だれかれかまわず).' },
            { key: 'd', text: 'あちこち', meaningVi: 'khắp nơi, đó đây', noteVi: 'Đúng: 部屋の至る所 = 部屋のあちこち.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u12-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u12-4-1',
          number: 1,
          targetWord: '{語|かた}る',
          prompt: '「{語|かた}る」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Anh Yoshida đã kể lại những kinh nghiệm ngày xưa cho các đàn em nghe.',
          correctKey: 'd',
          grammarPoint: '語る（かたる）: kể lại một cách sâu sắc, tường tận (câu chuyện, kinh nghiệm, ước mơ)',
          explanationVi:
            '「語る（かたる）」 dùng khi kể lại một câu chuyện, kinh nghiệm, tâm sự, ước mơ một cách có đầu có đuôi và sâu lắng (VD: 経験を語る, 夢を語る, 語って聞かせる). Không dùng cho lời chào ngắn gọn (câu a dùng 挨拶をする/申し上げる), không dùng thay cho 「言う」 khi dặn giữ bí mật (câu b), và không dùng để chỉ khả năng nói ngoại ngữ (câu c phải dùng 話す).',
          options: [
            {
              key: 'a',
              text: 'ひとことご{挨拶|あいさつ}を[[{語|かた}らせて]]いただきます。',
              noteVi: 'Sai: Phát biểu lời chào dùng 「ご挨拶させていただきます」 hoặc 「申し上げます」.',
            },
            {
              key: 'b',
              text: 'これは{秘密|ひみつ}だから、だれにも[[{語|かた}らないで]]ください。',
              noteVi: 'Sai: Đừng nói cho ai biết dùng 「言わないで」 hoặc 「話さないで」.',
            },
            {
              key: 'c',
              text: 'ロシア{語|ご}は、{聞|き}くことはできるが[[{語|かた}る]]ことはできない。',
              noteVi: 'Sai: Nói được ngoại ngữ phải dùng 「話す（はなす）」.',
            },
            {
              key: 'd',
              text: '{吉田|よしだ}さんは{昔|むかし}の{経験|けいけん}を{後輩|こうはい}たちに[[{語|かた}って]]{聞|き}かせた。',
              noteVi: 'Đúng: 昔の経験を語って聞かせる = kể lại kinh nghiệm xưa cho đàn em nghe.',
            },
          ],
        },
        {
          id: 'mimi-u12-4-2',
          number: 2,
          targetWord: 'さびる',
          prompt: '「さびる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vì bị ướt mưa nên chiếc xe đạp đã bị gỉ sét mất rồi.',
          correctKey: 'a',
          grammarPoint: 'さびる（錆びる）: bị gỉ sét (kim loại)',
          explanationVi:
            '「さびる（錆びる）」 chỉ hiện tượng kim loại (sắt, xe đạp, dao kéo) bị oxy hóa, gỉ sét. Tránh nhầm với: quần áo lỗi mốt dùng 「廃れる（すたれる）」 (câu b); thị trấn tiêu điều/vắng vẻ là 「さびれる（寂れる）」 (câu c — rất hay bẫy vì gần âm!); bát đĩa bị mẻ là 「欠ける（かける）」 (câu d).',
          options: [
            {
              key: 'a',
              text: '{雨|あめ}にぬれて{自転車|じてんしゃ}が[[さびて]]しまった。',
              noteVi: 'Đúng: 自転車がさびる = xe đạp bị gỉ sét.',
            },
            {
              key: 'b',
              text: '{流行|りゅうこう}の{服|ふく}も、{2|に}〜{3年|さんねん}すると[[さびて]]しまう。',
              noteVi: 'Sai: Lỗi mốt dùng 「廃れる（すたれる）」 hoặc 「時代遅れになる」.',
            },
            {
              key: 'c',
              text: '{昔|むかし}はにぎやかだったこの{町|まち}も、すっかり[[さびて]]しまった。',
              noteVi: 'Sai (bẫy âm gần giống!): Thị trấn trở nên đìu hiu phải là 「さびれて（寂れて）しまった」.',
            },
            {
              key: 'd',
              text: '{洗|あら}っているときに{落|お}としたので、{皿|さら}のふちが[[さびて]]しまった。',
              noteVi: 'Sai: Mẻ viền đĩa phải dùng 「欠けて（かけて）しまった」.',
            },
          ],
        },
        {
          id: 'mimi-u12-4-3',
          number: 3,
          targetWord: '{眺|なが}める',
          prompt: '「{眺|なが}める」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi thích ngồi từ cửa sổ quán cà phê ngắm nhìn dòng người qua lại một cách thẫn thờ.',
          correctKey: 'b',
          grammarPoint: '眺める（ながめる）: ngắm nhìn (phong cảnh, dòng người, từ khoảng cách xa/thong thả)',
          explanationVi:
            '「眺める（ながめる）」 mang sắc thái "ngắm nhìn bao quát, thong thả trong một khoảng thời gian" (như ngắm cảnh, ngắm biển, ngắm người qua lại từ cửa sổ). Không dùng khi ai đó nhìn chằm chằm vào mình (câu a dùng 見つめる), không dùng khi lỡ nhìn thấy cảnh tai nạn (câu c dùng 見る / 目撃する), và không dùng cho việc lâu rồi không gặp (câu d dùng 見かけない).',
          options: [
            {
              key: 'a',
              text: '{電車|でんしゃ}の{中|なか}で、{見知|みし}らぬ{人|ひと}が{私|わたし}をじっと[[{眺|なが}めて]]いた。',
              noteVi: 'Sai: Nhìn chằm chằm vào ai đó dùng 「見つめていた」.',
            },
            {
              key: 'b',
              text: '{喫茶店|きっさてん}の{窓|まど}から、{道行|みちゆ}く{人|ひと}をぼんやり[[{眺|なが}める]]のが{好|す}きだ。',
              noteVi: 'Đúng: 窓から道行く人をぼんやり眺める = ngắm dòng người qua lại từ cửa sổ.',
            },
            {
              key: 'c',
              text: '{交通事故|こうつうじこ}の{現場|げんば}を[[{眺|なが}めて]]しまい、{気分|きぶん}が{悪|わる}くなった。',
              noteVi: 'Sai: Lỡ nhìn thấy hiện trường tai nạn dùng 「見てしまい」.',
            },
            {
              key: 'd',
              text: '{最近|さいきん}あのおばあさんを[[{眺|なが}め]]ないが、{元気|げんき}だろうか。',
              noteVi: 'Sai: Dạo này không thấy bóng dáng ai dùng 「見かけない」.',
            },
          ],
        },
        {
          id: 'mimi-u12-4-4',
          number: 4,
          targetWord: 'ふさがる',
          prompt: '「ふさがる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vì cả hai tay đều đang bận (cầm đồ) nên tôi đã mở cửa bằng chân.',
          correctKey: 'd',
          grammarPoint: 'ふさがる（塞がる）: bị bịt kín, bị chiếm hết chỗ / bận tay (両手がふさがる)',
          explanationVi:
            '「ふさがる（塞がる）」 nghĩa là bị lấp đầy/bít lại (vết thương, lỗ hổng, con đường) hoặc bị chiếm kín không còn trống (chỗ ngồi, điện thoại, hai tay: 両手がふさがっている = hai tay đang bận cầm đồ). Chú ý bẫy ở câu a: thành ngữ "tâm trạng u uất" là 「気がふさぐ」 chứ không phải 「気がふさがる」; câu b cửa hàng đóng cửa là 「閉まっていた」; câu c suối nước nóng đông khách là 「混んでいた / いっぱいだった」.',
          options: [
            {
              key: 'a',
              text: 'ミスをして{上司|じょうし}に{怒|おこ}られ、{気|き}が[[ふさがって]]いる。',
              noteVi: 'Sai (bẫy dễ nhầm!): Thành ngữ đúng là 「気がふさぐ（気がふさいでいる）」, không dùng ふさがる.',
            },
            {
              key: 'b',
              text: '{夜|よる}{10時|じゅうじ}に{行|い}ったら、その{店|みせ}はもう[[ふさがって]]いた。',
              noteVi: 'Sai: Cửa hàng đóng cửa dùng 「閉まっていた」.',
            },
            {
              key: 'c',
              text: '{三連休|さんれんきゅう}なので、{温泉|おんせん}は{観光客|かんこうきゃく}で[[ふさがって]]いた。',
              noteVi: 'Sai: Đông nghịt khách du lịch dùng 「いっぱいだった」 hoặc 「混んでいた」.',
            },
            {
              key: 'd',
              text: '{両手|りょうて}が[[ふさがって]]いたので、{足|あし}でドアを{開|あ}けた。',
              noteVi: 'Đúng: 両手がふさがっている = cả hai tay đều đang bận cầm đồ.',
            },
          ],
        },
        {
          id: 'mimi-u12-4-5',
          number: 5,
          targetWord: 'はがす',
          prompt: '「はがす」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vì sở thích của tôi là sưu tầm tem nên những con tem hiếm tôi đều bóc ra thật đẹp rồi cất giữ.',
          correctKey: 'c',
          grammarPoint: 'はがす（剥がす）: bóc ra, gỡ ra (vật được dán chặt như tem, poster, băng dính)',
          explanationVi:
            '「はがす（剥がす）」 chỉ hành động bóc/gỡ thứ đang dính chặt trên bề mặt (tem thư 切手, áp phích ポスター, nhãn dán シール, giấy dán tường). Câu a cởi quần áo cho trẻ là 「脱がせる」; câu b tháo đồng hồ treo tường là 「外す（はずす）」; câu d lật trang sách là 「めくる」.',
          options: [
            {
              key: 'a',
              text: '{母親|ははおや}は{子|こ}どもの{汚|よご}れた{服|ふく}を[[はがして]]、{新|あたら}しい{服|ふく}を{着|き}せた。',
              noteVi: 'Sai: Cởi quần áo cho con dùng 「脱がせて（ぬがせて）」.',
            },
            {
              key: 'b',
              text: 'ここにかかっていた{時計|とけい}を、だれかが[[はがして]]{持|も}って{行|い}ったらしい。',
              noteVi: 'Sai: Tháo đồng hồ treo tường dùng 「外して（はずす）」.',
            },
            {
              key: 'c',
              text: '{切手|きって}を{集|あつ}めるのが{趣味|しゅみ}なので、{珍|めずら}しいものはきれいに[[はがして]]とってある。',
              noteVi: 'Đúng: 切手をきれいにはがす = bóc con tem (đang dán trên phong bì) ra thật đẹp.',
            },
            {
              key: 'd',
              text: '{教室|きょうしつ}の{中|なか}はとても{静|しず}かで、ページを[[はがす]]{音|おと}しか{聞|き}こえなかった。',
              noteVi: 'Sai: Lật trang giấy phải dùng 「ページをめくる」.',
            },
          ],
        },
      ],
    },
  ],
};
