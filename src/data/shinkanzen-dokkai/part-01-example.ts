import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01Example: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-example',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 2-5) [{例|れい}] {例|れい}を{問|と}う',
  titleVi: 'Phần 1 · Kỹ năng 10: [Ví dụ cụ thể] Câu hỏi chọn ví dụ phù hợp (例を問う)',
  subtitle:
    '1 bài đọc mẫu (例題16) & 3 bài luyện tập (練習39–41) kèm dịch song ngữ từng câu, sơ đồ đối chiếu nguyên tắc với ví dụ mới, từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 68–72 (PDF tr. 75–79)',
  introNoteJp:
    '{筆者|ひっしゃ}が{本文|ほんぶん}で{述|の}べていることに{合|あ}う「{具体的|ぐたいてき}な{例|れい}」を{選択肢|せんたくし}から{選|えら}ぶ{問題|もんだい}である。{選択肢|せんたくし}の{内容|ないよう}は{本文|ほんぶん}に{書|か}かれていないことに{注意|ちゅうい}しよう。{下線部|かせんぶ}の{文|ぶん}や{問|と}い、{本文|ほんぶん}{全体|ぜんたい}（{特|とく}に{本文中|ほんぶんちゅう}の{具体例|ぐたいれい}）から{条件|じょうけん}やルールをつかみ、それに{当|あ}てはまる{選択肢|せんたくし}を{選|えら}ぶ。',
  introNoteVi:
    'Đây là dạng câu hỏi yêu cầu chọn một "ví dụ cụ thể" phù hợp với điều tác giả trình bày trong bài. Lưu ý quan trọng: nội dung của các đáp án KHÔNG xuất hiện trực tiếp trong bài đọc! Trình tự làm bài: (1) Đọc kỹ phần gạch chân/câu hỏi và cả bài để rút ra quy tắc hoặc điều kiện cốt lõi (nếu trong bài đã có sẵn một ví dụ minh họa như 「たとえば…」 thì hãy lấy nó làm mẫu đối chiếu); (2) So sánh 4 đáp án xem tình huống nào thỏa mãn đúng điều kiện đó.',
  passages: [
    {
      id: 'dokkai-p1-s10-ex16',
      badge: '例題 16',
      titleVi: 'Sức mạnh của hình dung tích cực ở người thành công (イメージ力)',
      sourceCitation: '岡本正善『めげても立ちなおる心の習慣』筑摩書房',
      strategyTipJp:
        '{本文|ほんぶん}に{具体例|ぐたいれい}（「たとえば〜」の{魚釣|さかなつ}りの{例|れい}）がある{場合|ばあい}は、それを{参考|さんこう}にして{選択肢|せんたくし}と{構造|こうぞう}を{比|くら}べよう！',
      strategyTipVi:
        'Dù câu gạch chân hơi trừu tượng, đoạn 2 đã cho sẵn ví dụ mẫu về câu cá: 「『明日は朝から釣りに行ってこうしよう』と思うと、もうその時点で頭の中では魚を釣っている」 (chỉ cần nghĩ ngày mai làm gì thì ngay lúc đó trong đầu đã thấy mình đang làm thành công rồi). Đối chiếu mẫu này với 4 đáp án về buổi thuyết trình!',
      keywordsJp: ['{目標|もくひょう}', 'モチベーション', 'イメージ', '{体感|たいかん}'],
      themeVi: 'Người thành công luôn tạo sẵn hình ảnh tích cực sống động trong đầu trước khi hành động thực tế',
      paragraphs: [
        {
          id: 's10-ex16-p1',
          sentences: [
            {
              id: 's10-ex16-p1-s1',
              jp: 'この{先|さき}に{何|なに}か{目標|もくひょう}があって、そこに{向|む}かっていくときにはモチベーションというのはどんどん{高|たか}まっていくのだと{思|おも}います。',
              vi: 'Tôi nghĩ rằng khi phía trước có một mục tiêu nào đó và ta đang tiến về phía nó, thì động lực (motivation) sẽ ngày càng dâng cao.',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 's10-ex16-p1-s2',
              jp: '{目標|もくひょう}さえあれば、その{目標|もくひょう}に{向|む}かって、よし、こうしよう、ああしようとイメージを{先|さき}へ{先|さき}へと{進|すす}められる。',
              vi: 'Chỉ cần có mục tiêu, ta có thể hướng về mục tiêu đó mà phát triển trí tưởng tượng tiến dần về phía trước rằng "được rồi, mình sẽ làm thế này, sẽ làm thế kia".',
            },
            {
              id: 's10-ex16-p1-s3',
              jp: '{成功|せいこう}する{人|ひと}はみな、{明日|あした}こうしよう、{明後日|あさって}こうしようと{思|おも}った{瞬間|しゅんかん}、{実|じつ}は{頭|あたま}の{中|なか}で①[[{明日|あした}、{明後日|あさって}の「こうしよう」を{一足先|ひとあしさき}に、{体感|たいかん}として{身|み}につけてしまっている]]のです。',
              vi: 'Những người thành công đều vậy: ngay khoảnh khắc họ nghĩ ngày mai sẽ làm thế này, ngày kia sẽ làm thế kia, thì thực ra trong đầu họ "đã đi trước một bước, cảm nhận như thể đã thực sự trải nghiệm điều \'sẽ làm thế này\' của ngày mai, ngày kia rồi".',
              roleTag: 'Câu chứa phần gạch chân',
            },
          ],
        },
        {
          id: 's10-ex16-p2',
          sentences: [
            {
              id: 's10-ex16-p2-s1',
              jp: 'たとえば、まだ{今日|きょう}なのに、「{明日|あした}は{朝|あさ}から{釣|つ}りに{行|い}ってこうしよう」と{思|おも}うと、もうその{時点|じてん}で{頭|あたま}の{中|なか}では{魚|さかな}を{釣|つ}っています。',
              vi: 'Ví dụ, dù vẫn đang là hôm nay, nhưng hễ nghĩ "Ngày mai sáng sớm sẽ đi câu cá rồi làm thế này", thì ngay tại thời điểm đó trong đầu họ đã đang câu cá rồi.',
              roleTag: 'Đoạn 2: Ví dụ mẫu (Dẫn chứng)',
            },
            {
              id: 's10-ex16-p2-s2',
              jp: 'それがイメージ{力|りょく}なのです。',
              vi: 'Đó chính là sức mạnh của trí tưởng tượng.',
            },
            {
              id: 's10-ex16-p2-s3',
              jp: 'つまり、まだ{明日|あした}じゃないのに{情報|じょうほう}を{作|つく}ってしまってある。',
              vi: 'Nói cách khác, dù chưa đến ngày mai nhưng họ đã tạo sẵn dữ liệu trải nghiệm trong đầu rồi.',
            },
            {
              id: 's10-ex16-p2-s4',
              jp: '{明日|あした}になったらそれを{引|ひ}っ{張|ぱ}り{出|だ}すだけなのです。',
              vi: 'Đến ngày mai họ chỉ việc lôi hình ảnh đó ra thực hiện mà thôi.',
            },
            {
              id: 's10-ex16-p2-s5',
              jp: '{成功|せいこう}する{人|ひと}たちというのは、だいたいそういうプラスのイメージをいつも{働|はたら}かせている。',
              vi: 'Những người thành công thường luôn vận hành kiểu hình ảnh tích cực như thế.',
              roleTag: 'Khái quát nguyên tắc',
            },
            {
              id: 's10-ex16-p2-s6',
              jp: 'だから{実際|じっさい}に{目標達成|もくひょうたっせい}するのです。',
              vi: 'Vì thế mà trên thực tế họ đạt được mục tiêu.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '本文中の具体例（魚釣り）',
          contentJp: '「{明日|あした}は{朝|あさ}から{釣|つ}りに{行|い}ってこうしよう」と{思|おも}う → その{時点|じてん}で{頭|あたま}の{中|なか}では{魚|さかな}を{釣|つ}っている。',
          contentVi: 'Ví dụ mẫu trong bài: Nghĩ "ngày mai sẽ đi câu cá" → ngay lúc đó trong đầu đã thấy mình đang câu được cá.',
          accent: 'neutral',
        },
        {
          label: '一般化したルール',
          contentJp: '{実際|じっさい}に{始|はじ}める{前|まえ}にプラスのイメージを{作|つく}って、{頭|あたま}の{中|なか}ではすでに{成功|せいこう}している{気分|きぶん}になる。',
          contentVi: 'Nguyên tắc: Tạo hình ảnh tích cực trước khi thực hiện → cảm giác như mình đang thành công ngay trong đầu.',
          accent: 'main',
        },
      ],
      summaryJp:
        '成功する人は、実際に始める前から「明日こうしよう」と思うだけで、頭の中でプラスのイメージを働かせてすでに成功している体感・気分になっている。',
      summaryVi:
        'Người thành công chỉ cần nghĩ "ngày mai sẽ làm thế này" là ngay từ trước khi bắt đầu, họ đã hình dung tích cực và có cảm giác như đang thực hiện thành công rồi.',
      readingTipsVi: [
        'Mẹo vàng sách tr. 69: 「本文に具体例がある場合は、それを参考にして考えよう」 (Khi bài đọc có sẵn ví dụ cụ thể, hãy đối chiếu cấu trúc y hệt với các lựa chọn).',
        'Trong bài: 「明日〜しよう」と思う → 「その時点で頭の中では〜している」 tương ứng 1–1 với đáp án 2: 「明日は上手に発表しよう」と思うだけで → 「実際にうまく発表している気分になる」!',
      ],
      vocabNotes: [
        {
          term: 'モチベーション',
          type: 'vocab',
          meaningVi: 'động lực (chú thích 1: 目的に向けて行動し、続ける力)',
        },
        {
          term: '一足先に',
          reading: 'ひとあしさきに',
          type: 'expression',
          meaningVi: 'đi trước một bước, sớm hơn một nhịp',
        },
        {
          term: '体感',
          reading: 'たいかん',
          type: 'vocab',
          meaningVi: 'cảm nhận trực tiếp bằng cơ thể/giác quan',
        },
        {
          term: '引っ張り出す',
          reading: 'ひっぱりだす',
          type: 'vocab',
          meaningVi: 'lôi ra, kéo ra (từ trong trí nhớ/đầu óc)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s10-ex16-q1',
          number: 1,
          promptJp: '①[[{明日|あした}、{明後日|あさって}の「こうしよう」を{一足先|ひとあしさき}に、{体感|たいかん}として{身|み}につけてしまっている]]の{例|れい}として、{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào là ví dụ phù hợp nhất cho ① "đi trước một bước, cảm nhận như thể đã trải nghiệm điều \'sẽ làm thế này\' của ngày mai, ngày kia"?',
          correctKey: '2',
          evidenceSentenceIds: ['s10-ex16-p1-s3', 's10-ex16-p2-s1', 's10-ex16-p2-s5'],
          explanationVi:
            'Đối chiếu với ví dụ đi câu cá ở đoạn 2: chỉ cần nghĩ 「明日は〜しよう」 thì ngay lúc đó trong đầu đã thấy mình đang làm thành công. Đáp án 2 ("Chỉ cần nghĩ \'ngày mai sẽ thuyết trình thật tốt\' là đã có cảm giác như mình đang thực sự thuyết trình tốt rồi") có cấu trúc tương đồng hoàn toàn.',
          options: [
            {
              key: '1',
              text: '「{明日|あした}は{上手|じょうず}に{発表|はっぴょう}しよう」と{思|おも}うのをやめて、{今|いま}すぐに{発表|はっぴょう}の{練習|れんしゅう}を{始|はじ}める。',
              meaningVi: 'Ngừng nghĩ "ngày mai sẽ thuyết trình tốt" mà bắt đầu luyện tập thuyết trình ngay lập tức.',
              noteVi: 'Sai: Bài nhấn mạnh sức mạnh hình dung (イメージ力), KHÔNG được từ bỏ việc nghĩ/hình dung.',
            },
            {
              key: '2',
              text: '「{明日|あした}は{上手|じょうず}に{発表|はっぴょう}しよう」と{思|おも}うだけで、{実際|じっさい}にうまく{発表|はっぴょう}している{気分|きぶん}になる。',
              meaningVi: 'Chỉ cần nghĩ "ngày mai sẽ thuyết trình tốt" là đã có cảm giác như đang thực sự thuyết trình thành công.',
              noteVi: 'Đúng: Khớp 1–1 với cấu trúc ví dụ câu cá ở đoạn 2.',
            },
            {
              key: '3',
              text: '「{明後日|あさって}は{上手|じょうず}に{発表|はっぴょう}しよう」と{思|おも}うと、{明日|あした}{発表|はっぴょう}したくなる。',
              meaningVi: 'Khi nghĩ "ngày kia sẽ thuyết trình tốt" thì lại muốn thuyết trình ngay vào ngày mai.',
              noteVi: 'Sai: Bài không hề nói đến việc muốn làm sớm hơn lịch trình.',
            },
            {
              key: '4',
              text: '「{明後日|あさって}は{上手|じょうず}に{発表|はっぴょう}しよう」と{思|おも}わなくても、だれよりもうまく{発表|はっぴょう}できる。',
              meaningVi: 'Dù không nghĩ "ngày kia sẽ thuyết trình tốt" vẫn có thể thuyết trình giỏi hơn bất kỳ ai.',
              noteVi: 'Sai ngược nghĩa: Việc chủ động hình dung tích cực mới là chìa khóa thành công.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s10-pr39',
      badge: '練習 39',
      titleVi: 'Thiết kế "cơ chế" để duy trì tập thể dục mà không cần ý chí (続けられる仕組み)',
      sourceCitation: '勝間和代「人生を変えるコトバ」朝日新聞 2009年5月16日',
      strategyTipJp:
        '「{仕組み|しくみ}」の{条件|じょうけん}は「{意志|いし}の{力|ちから}に{頼|たよ}らなくても、{自然|しぜん}に・やらざるを{得|え}ない{状況|じょうきょう}を{作|つく}ること」！{各|かく}{選択肢|せんたくし}が「{意志|いし}に{頼|たよ}っているか／{状況|じょうきょう}で{強制|きょうせい}しているか」を{判定|はんてい}しよう。',
      strategyTipVi:
        'Điều kiện cốt lõi của 「運動を続けられる仕組み」 là KHÔNG dựa vào sức mạnh ý chí (意志の力に頼らない), mà tạo ra hoàn cảnh buộc bản thân tự nhiên phải vận động (giống ví dụ chọn nhà cách ga 15 phút đi bộ).',
      keywordsJp: ['{運動|うんどう}を{続|つづ}ける', '{意志|いし}の{力|ちから}に{頼|たよ}らない', '{仕組み|しくみ}'],
      themeVi: 'Muốn duy trì tập thể dục lâu dài, hãy tạo ra hoàn cảnh buộc phải vận động thay vì trông chờ vào ý chí cá nhân',
      paragraphs: [
        {
          id: 's10-pr39-p1',
          sentences: [
            {
              id: 's10-pr39-p1-s1',
              jp: '{運動|うんどう}を{続|つづ}けて、{体調|たいちょう}がよくなるのを{実感|じっかん}できるのは{数週間後|すうしゅうかんご}からでしょう。',
              vi: 'Để duy trì tập thể dục và cảm nhận rõ cơ thể khỏe khoắn hơn, có lẽ phải mất từ vài tuần trở đi.',
              roleTag: 'Đoạn 1: Khó khăn khi duy trì',
            },
            {
              id: 's10-pr39-p1-s2',
              jp: 'しかし、その{間|あいだ}にさまざまな「いいわけ」トラブルが{出|で}てきます。',
              vi: 'Thế nhưng, trong khoảng thời gian đó lại phát sinh đủ thứ rắc rối tạo "cái cớ" để nghỉ tập.',
            },
            {
              id: 's10-pr39-p1-s3',
              jp: 'すると{例|たと}えば、{毎日|まいにち}{続|つづ}けられる{確率|かくりつ}が70％なら、10{日|にち}{連続|れんぞく}して{続|つづ}けられる{確率|かくりつ}は0.7の10{乗|じょう}＝0.028、つまり2.8％。',
              vi: 'Khi đó, ví dụ nếu xác suất duy trì mỗi ngày là 70%, thì xác suất duy trì liên tiếp 10 ngày là 0,7 mũ 10 = 0,028, tức chỉ 2,8%.',
            },
            {
              id: 's10-pr39-p1-s4',
              jp: 'ほとんどの{人|ひと}は{途中|とちゅう}でくじけてしまうのです。',
              vi: 'Hầu hết mọi người đều bỏ cuộc giữa chừng.',
            },
          ],
        },
        {
          id: 's10-pr39-p2',
          sentences: [
            {
              id: 's10-pr39-p2-s1',
              jp: 'これを{防|ふせ}ぐには「{意志|いし}の{力|ちから}に{頼|たよ}らなくても、{続|つづ}けられる{仕組み|しくみ}を{作|つく}ること」に{尽|つ}きます。',
              vi: 'Để ngăn điều này, tất cả nằm ở việc "tạo ra một cơ chế giúp ta có thể duy trì mà không cần dựa vào sức mạnh ý chí".',
              roleTag: 'Đoạn 2: Nguyên tắc cốt lõi (Dẫn chứng)',
            },
            {
              id: 's10-pr39-p2-s2',
              jp: '{運動|うんどう}を{続|つづ}けたいなら、{家|いえ}の{場所|ばしょ}を{最寄|もよ}りの{駅|えき}から{歩|ある}いて15{分|ふん}かかるところにすれば、{毎日|まいにち}、30{分|ふん}{歩|ある}くことになります。',
              vi: 'Nếu muốn duy trì vận động, chỉ cần chọn nhà ở nơi cách ga gần nhất 15 phút đi bộ thì mỗi ngày bạn nghiễm nhiên sẽ đi bộ 30 phút.',
              roleTag: 'Ví dụ mẫu (Dẫn chứng)',
            },
            {
              id: 's10-pr39-p2-s3',
              jp: 'あるいは、スポーツクラブに{入|はい}るときのコツは「{家|いえ}か{職場|しょくば}か、どちらかに{必|かなら}ず{近|ちか}いところにすること」と「{極力|きょくりょく}、{手|て}ぶらで{行|い}けること」、さらに「{固定|こてい}レッスンや{予約|よやく}などをとってスケジュールを{確保|かくほ}すること」。',
              vi: 'Hoặc bí quyết khi đăng ký câu lạc bộ thể thao là: "chọn nơi nhất định phải gần nhà hoặc gần chỗ làm", "hạn chế tối đa đồ đạc, có thể đi tay không", và "đăng ký lớp cố định hoặc đặt lịch trước để chốt khung giờ".',
            },
            {
              id: 's10-pr39-p2-s4',
              jp: 'どんなに{意志|いし}が{弱|よわ}い{人|ひと}でも、{続|つづ}けられるようにするのです。',
              vi: 'Tức là thiết kế sao cho dù người có ý chí yếu đến đâu cũng có thể duy trì được.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '「仕組み」の定義（第2段落）',
          contentJp: '{意志|いし}の{力|ちから}に{頼|たよ}らなくても、{続|つづ}けられる{仕組み|しくみ}（＝やらなければならない{状況|じょうきょう}を{作|つく}る）。',
          contentVi: 'Định nghĩa "cơ chế": Tạo ra hoàn cảnh bắt buộc phải vận động mà không cần dùng đến ý chí cá nhân.',
          accent: 'neutral',
        },
        {
          label: '本文中の例 ↔ 正解の例',
          contentJp: '{駅|えき}から{徒歩|とほ}15{分|ふん}の{家|いえ}に{住|す}む（{毎日|まいにち}30{分|ふん}{歩|ある}かざるを{得|え}ない） ↔ {犬|いぬ}を{飼|か}い、{犬|いぬ}の{運動|うんどう}のために{毎日|まいにち}30{分|ふん}{一緒|いっしょ}に{歩|ある}く。',
          contentVi: 'Ví dụ mẫu: Ở nhà cách ga 15 phút → buộc phải đi bộ 30 phút/ngày ↔ Đáp án 4: Nuôi chó nên buộc phải dắt chó đi bộ 30 phút/ngày!',
          accent: 'main',
        },
      ],
      summaryJp:
        '運動を続けられる仕組みとは、自分の意志の力に頼るのではなく、家の場所を駅から遠くしたり犬を飼って散歩せざるを得なくしたりするように、自然と運動しなければならない状況を作ることである。',
      summaryVi:
        'Cơ chế giúp duy trì tập thể dục là tạo ra hoàn cảnh buộc ta phải vận động một cách tự nhiên mà không phụ thuộc vào ý chí — chẳng hạn chọn nhà cách xa ga hoặc nuôi chó để mỗi ngày đều phải dắt đi dạo.',
      readingTipsVi: [
        'Loại trừ cực nhanh: đáp án 1 (tự hô "cố lên"), đáp án 2 (lập kế hoạch rồi tự làm theo), đáp án 3 (tự ghi sổ tay) đều PHỤ THUỘC VÀO Ý CHÍ bản thân — nếu lười là bỏ ngay! Chỉ có đáp án 4 (nuôi chó) tạo ra hoàn cảnh bắt buộc phải đi bộ mỗi ngày.',
      ],
      vocabNotes: [
        {
          term: 'くじける',
          type: 'vocab',
          meaningVi: 'nản lòng, bỏ cuộc (chú thích 1: がんばろうとする気持ちをなくす)',
        },
        {
          term: '仕組み',
          reading: 'しくみ',
          type: 'vocab',
          meaningVi: 'cơ chế, hệ thống (chú thích 2: 何かがうまく進むように工夫された計画)',
        },
        {
          term: '～に尽きる',
          reading: '～につきる',
          type: 'grammar',
          meaningVi: 'tất cả quy tụ lại ở ~, không gì ngoài ~',
        },
        {
          term: '極力',
          reading: 'きょくりょく',
          type: 'vocab',
          meaningVi: 'hết sức có thể, tối đa (chú thích 3: できるだけ)',
        },
        {
          term: '手ぶら',
          reading: 'てぶら',
          type: 'vocab',
          meaningVi: 'tay không, không mang theo đồ đạc (chú thích 4: 手に何も持たないこと)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s10-pr39-q1',
          number: 1,
          promptJp: '{運動|うんどう}を{続|つづ}けられる{仕組み|しくみ}の{例|れい}として、{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào là ví dụ phù hợp nhất cho "cơ chế giúp duy trì tập thể dục"?',
          correctKey: '4',
          evidenceSentenceIds: ['s10-pr39-p2-s1', 's10-pr39-p2-s2', 's10-pr39-p2-s4'],
          explanationVi:
            'Nguyên tắc của tác giả là không trông chờ vào ý chí cá nhân mà tạo ra hoàn cảnh bắt buộc phải vận động (giống như chọn nhà cách ga 15 phút). Nuôi chó và mỗi ngày dắt chó đi bộ 30 phút (đáp án 4) tạo ra hoàn cảnh buộc phải vận động hằng ngày dù ý chí yếu.',
          options: [
            {
              key: '1',
              text: '「がんばって{運動|うんどう}しよう！」と{毎朝|まいあさ}{声|こえ}に{出|だ}して{言|い}う。',
              meaningVi: 'Mỗi sáng đều hô to thành tiếng rằng "Hãy cố gắng tập thể dục nào!".',
              noteVi: 'Sai: Đây là dựa vào sức mạnh ý chí, điều mà tác giả cho là không hiệu quả.',
            },
            {
              key: '2',
              text: '{細|こま}かく{計画|けいかく}を{立|た}て、{毎日|まいにち}そのとおりに{運動|うんどう}する。',
              meaningVi: 'Lập kế hoạch chi tiết và mỗi ngày tập thể dục đúng theo kế hoạch đó.',
              noteVi: 'Sai: Tự thực hiện theo kế hoạch vẫn hoàn toàn phụ thuộc vào ý chí cá nhân.',
            },
            {
              key: '3',
              text: '{運動|うんどう}したら、{内容|ないよう}と{時間|じかん}を{手帳|てちょう}に{書|か}く。',
              meaningVi: 'Sau khi tập thể dục thì ghi nội dung và thời gian vào sổ tay.',
              noteVi: 'Sai: Việc có chịu tập để ghi vào sổ hay không vẫn phụ thuộc vào ý chí bản thân.',
            },
            {
              key: '4',
              text: '{犬|いぬ}を{飼|か}い、{犬|いぬ}の{運動|うんどう}のために{毎日|まいにち}30{分|ふん}{一緒|いっしょ}に{歩|ある}く。',
              meaningVi: 'Nuôi một chú chó và mỗi ngày đi bộ cùng nó 30 phút để chó vận động.',
              noteVi: 'Đúng: Tạo ra hoàn cảnh bắt buộc phải đi bộ mỗi ngày mà không cần dựa vào ý chí.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s10-pr40',
      badge: '練習 40',
      titleVi: 'Ý nghĩa thật sự và cách dùng đúng của từ 「ことほぐ」',
      sourceCitation: '阿刀田高『日本語えとせとら―ことばっておもしろい』時事通信出版局',
      strategyTipJp:
        '{本文|ほんぶん}の{定義|ていぎ}「“ことほぐ”は“{言葉|ことば}を{告|つ}げて{祝|いわ}う”こと」に{注目|ちゅうもく}！{選択肢|せんたくし}の{中|なか}で「{相手|あいて}に{言葉|ことば}を{言|い}って{祝|いわ}っている」ものは1つだけ！',
      strategyTipVi:
        'Bài định nghĩa rất rõ ở đoạn cuối: 「ことほぐ」 ＝ 「言葉を告げて祝う」 (chúc mừng bằng cách nói thành lời với đối phương). Chỉ cần kiểm tra xem đáp án nào có hành động nói lời chúc (ごあいさつを申し上げる) là chọn được ngay!',
      keywordsJp: ['ことほぐ', '{言葉|ことば}を{告|つ}げて{祝|いわ}う', '{黙|だま}って{祝|いわ}うのは×'],
      themeVi: 'Từ 「ことほぐ」 không chỉ là chúc mừng chung chung mà bắt buộc phải là chúc mừng bằng lời nói gửi đến đối phương',
      paragraphs: [
        {
          id: 's10-pr40-p1',
          sentences: [
            {
              id: 's10-pr40-p1-s1',
              jp: '「“ことほぐ”って{知|し}ってる？」',
              vi: '"Bạn có biết từ \'kotohogu\' không?"',
              roleTag: 'Đoạn 1: Mở đầu',
            },
          ],
        },
        {
          id: 's10-pr40-p2',
          sentences: [
            {
              id: 's10-pr40-p2-s1',
              jp: '{若|わか}い{人|ひと}{三人|さんにん}に{尋|たず}ねてみた。',
              vi: 'Tôi thử hỏi ba bạn trẻ.',
            },
          ],
        },
        {
          id: 's10-pr40-p3',
          sentences: [
            {
              id: 's10-pr40-p3-s1',
              jp: '{一人|ひとり}が「{知|し}らない」と{首|くび}を{振|ふ}る。',
              vi: 'Một người lắc đầu bảo "Không biết".',
            },
            {
              id: 's10-pr40-p3-s2',
              jp: '{二人|ふたり}が「お{祝|いわ}いすることでしょ」と{答|こた}えてくれた。',
              vi: 'Hai người còn lại đáp "Là chúc mừng phải không ạ?".',
            },
          ],
        },
        {
          id: 's10-pr40-p4',
          sentences: [
            {
              id: 's10-pr40-p4-s1',
              jp: '「じゃあ、{友人|ゆうじん}の{結婚|けっこん}を{聞|き}いてひとり{静|しず}かにことほぐ、これ、{正|ただ}しい？」',
              vi: '"Vậy thì câu \'nghe tin bạn kết hôn nên một mình lặng lẽ kotohogu (chúc mừng)\', dùng thế này có đúng không?"',
            },
          ],
        },
        {
          id: 's10-pr40-p5',
          sentences: [
            {
              id: 's10-pr40-p5-s1',
              jp: '{重|かさ}ねて{尋|たず}ねると、ジロリとにらむ。',
              vi: 'Khi tôi hỏi dồn thêm, họ liền liếc nhìn tôi chằm chằm.',
            },
            {
              id: 's10-pr40-p5-s2',
              jp: 'わざわざ{聞|き}かれるのは「{正|ただ}しくない」からだろうけれど、どこがどうちがうかわからない、そんな{心境|しんきょう}にちがいない。',
              vi: 'Chắc hẳn trong lòng họ đang nghĩ: "Hỏi kỹ thế này hẳn là không đúng rồi, nhưng không biết sai ở chỗ nào cả".',
            },
          ],
        },
        {
          id: 's10-pr40-p6',
          sentences: [
            {
              id: 's10-pr40-p6-s1',
              jp: 'その{通|とお}り、{正|ただ}しくない。',
              vi: 'Đúng như vậy, cách dùng đó không chính xác.',
              roleTag: 'Đoạn 6: Định nghĩa chính xác (Dẫn chứng)',
            },
            {
              id: 's10-pr40-p6-s2',
              jp: '“ことほぐ”は“{言葉|ことば}を{告|つ}げて{祝|いわ}う”こと。',
              vi: '"Kotohogu" có nghĩa là "chúc mừng bằng cách nói ra lời chúc".',
              roleTag: 'Quy tắc cốt lõi (Dẫn chứng)',
            },
            {
              id: 's10-pr40-p6-s3',
              jp: 'ひとり{静|しず}かに{黙|だま}って{祝|いわ}うのは、ことほぐではない。',
              vi: 'Một mình lặng lẽ im lặng chúc mừng thì không phải là "kotohogu".',
            },
            {
              id: 's10-pr40-p6-s4',
              jp: 'ただ、ほとんどの{場合|ばあい}、{祝|いわ}うと{言|い}えば「おめでとうございます」とか「よかったねえ」とか{言葉|ことば}を{発|はっ}して{祝|いわ}うから“ことほぐ”と“{祝|いわ}う”とが{同義語|どうぎご}に{思|おも}われてしまうのだろう。',
              vi: 'Chỉ có điều, trong hầu hết các trường hợp, hễ nói chúc mừng là người ta thường thốt ra lời như "Xin chúc mừng" hay "Tốt quá nhỉ", nên chắc vì thế mà "kotohogu" và "iwau" (chúc mừng) bị tưởng nhầm là hoàn toàn đồng nghĩa.',
            },
            {
              id: 's10-pr40-p6-s5',
              jp: '{屁理屈|へりくつ}をこねれば、お{祝|いわ}いのプレゼントだって、なにかしら{言葉|ことば}をそえて{贈|おく}る。',
              vi: 'Nếu bắt bẻ lý sự thêm chút nữa thì ngay cả quà chúc mừng, người ta cũng đính kèm vài lời chúc rồi mới tặng.',
            },
            {
              id: 's10-pr40-p6-s6',
              jp: '{言葉|ことば}なしでただ{贈|おく}るのは、{失礼|しつれい}、と、これが{良識|りょうしき}だろう。',
              vi: 'Chỉ tặng quà mà không nói lời nào là thất lễ — đó hẳn là phép lịch sự thông thường.',
            },
            {
              id: 's10-pr40-p6-s7',
              jp: 'やっぱりことほいでいるのだ。',
              vi: 'Suy cho cùng thì người ta vẫn luôn đang "kotohogu" (chúc mừng bằng lời) đấy thôi.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '誤用（本文の例）',
          contentJp: 'ひとり{静|しず}かに{黙|だま}って{祝|いわ}う → 「ことほぐ」ではない（{言葉|ことば}がないため）。',
          contentVi: 'Cách dùng sai: Im lặng chúc mừng một mình (không có lời nói gửi đến ai).',
          accent: 'neutral',
        },
        {
          label: '正しい意味・条件',
          contentJp: '“ことほぐ” ＝ “{言葉|ことば}を{告|つ}げて{祝|いわ}う”こと → {相手|あいて}に{祝|いわ}いの{言葉|ことば}（ごあいさつなど）を{伝|つた}える{行動|こうどう}が{必要|ひつよう}！',
          contentVi: 'Điều kiện đúng: Phải có hành động nói lời chúc mừng với đối phương (như 「ごあいさつを申し上げる」 ở đáp án 1).',
          accent: 'main',
        },
      ],
      summaryJp:
        '「ことほぐ」とは単に祝うことではなく、「言葉を告げて（相手に言葉を言って）祝う」という意味なので、新年のあいさつを述べる場面で使うのが正しい。',
      summaryVi:
        '「ことほぐ」 không chỉ là ăn mừng chung chung mà có nghĩa là "nói lời chúc mừng với người khác", nên cách dùng đúng là khi phát biểu lời chào chúc mừng năm mới.',
      readingTipsVi: [
        'Kiểm tra nhanh yếu tố 「言葉を告げる」 (nói ra lời): đáp án 1 có 「ごあいさつを申し上げたい」 (xin gửi lời chào chúc), còn đáp án 2 (uống rượu một mình), 3 (mặc áo mới), 4 (cắm hoa) đều KHÔNG có lời nói với ai cả!',
      ],
      vocabNotes: [
        {
          term: 'ことほぐ',
          type: 'vocab',
          meaningVi: 'chúc mừng, chúc tụng bằng lời nói (寿ぐ — chữ 言 trong こと vốn là "lời nói")',
        },
        {
          term: '告げる',
          reading: 'つげる',
          type: 'vocab',
          meaningVi: 'báo cho biết, nói ra cho đối phương nghe (chú thích 1: 言葉などで自分の考えを相手に知らせる)',
        },
        {
          term: '同義語',
          reading: 'どうぎご',
          type: 'vocab',
          meaningVi: 'từ đồng nghĩa',
        },
        {
          term: '屁理屈をこねる',
          reading: 'へりくつをこねる',
          type: 'expression',
          meaningVi: 'bắt bẻ lý sự cùn, nói lý lẽ vòng vo',
        },
        {
          term: '良識',
          reading: 'りょうしき',
          type: 'vocab',
          meaningVi: 'lương tri, nhận thức đúng đắn / phép lịch sự thông thường',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s10-pr40-q1',
          number: 1,
          promptJp: '{筆者|ひっしゃ}が{考|かんが}える「ことほぐ」という{言葉|ことば}の{正|ただ}しい{使|つか}い{方|かた}はどれか。',
          promptVi: 'Cách dùng đúng của từ 「ことほぐ」 theo quan điểm của tác giả là câu nào?',
          correctKey: '1',
          evidenceSentenceIds: ['s10-pr40-p6-s2', 's10-pr40-p6-s3'],
          explanationVi:
            'Tác giả định nghĩa rõ 「ことほぐ」 là 「言葉を告げて祝う」 (nói lời chúc mừng với đối phương). Chỉ có đáp án 1 (「ごあいさつを申し上げたい」 — gửi lời chào chúc mừng năm mới) có yếu tố nói lời chúc với người khác.',
          options: [
            {
              key: '1',
              text: '{新年|しんねん}をことほぎ、ごあいさつを{申|もう}し{上|あ}げたいと{思|おも}います。',
              meaningVi: 'Nhân dịp chúc mừng năm mới, tôi xin phép được gửi lời chào chúc đến quý vị.',
              noteVi: 'Đúng: Có hành động gửi lời chào chúc (言葉を告げる) tới đối phương.',
            },
            {
              key: '2',
              text: '{一人|ひとり}で{酒|さけ}を{飲|の}み、{新年|しんねん}をことほぎたいと{思|おも}っています。',
              meaningVi: 'Tôi định uống rượu một mình để chúc mừng năm mới.',
              noteVi: 'Sai: Uống rượu một mình không có đối phương để nói lời chúc.',
            },
            {
              key: '3',
              text: '{新年|しんねん}をことほぐため、{新|あたら}しい{服|ふく}を{着|き}ます。',
              meaningVi: 'Để chúc mừng năm mới, tôi mặc quần áo mới.',
              noteVi: 'Sai: Mặc quần áo mới không phải là hành động nói lời chúc mừng.',
            },
            {
              key: '4',
              text: '{家|いえ}にきれいな{花|はな}を{飾|かざ}って、{新年|しんねん}をことほぐつもりです。',
              meaningVi: 'Tôi định trang trí hoa đẹp trong nhà để mừng năm mới.',
              noteVi: 'Sai: Cắm hoa trang trí không phải là hành động nói lời chúc với đối phương.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s10-pr41',
      badge: '練習 41',
      titleVi: 'Giải phóng khỏi "Ảo tưởng bạn bè" ở trường học (友だち幻想)',
      sourceCitation: '菅野仁『友だち幻想　人と人の〈つながり〉を考える』筑摩書房',
      strategyTipJp:
        '「①そうした{発想|はっそう}」＝「みんな{仲良|なかよ}く・いつも{心|こころ}が{触|ふ}れ{合|あ}って、みんなで{一|ひと}つだ（{友|とも}だち{幻想|げんそう}）」から「{解放|かいほう}される」とは、{無理|むり}に{全員|ぜんいん}と{仲良|なかよ}くしなくてもよいという{考|かんが}え{方|かた}だ！',
      strategyTipVi:
        'Xác định 「そうした発想」 ＝ 「友だち幻想」 (ảo tưởng ai cũng phải thân thiết hòa hợp làm một). "Giải phóng khỏi lối nghĩ đó" nghĩa là không cần phải gượng ép kết thân hay trò chuyện với người không hợp tính mình!',
      keywordsJp: ['{友|とも}だち{百人|ひゃくにん}', '「みんな{仲良|なかよ}く」', '{友|とも}だち{幻想|げんそう}', '{解放|かいほう}される'],
      themeVi: 'Chúng ta cần thoát khỏi áp lực ảo tưởng rằng ở trường ai cũng phải thân thiết hòa đồng với tất cả mọi người',
      paragraphs: [
        {
          id: 's10-pr41-p1',
          sentences: [
            {
              id: 's10-pr41-p1-s1',
              jp: '{小学校|しょうがっこう}に{上|あ}がるころ、ほとんどの{人|ひと}が{聞|き}いたり{歌|うた}ったりした{記憶|きおく}があると{思|おも}いますが、「{一年生|いちねんせい}になったら」という{歌|うた}があります。',
              vi: 'Chắc hẳn hồi sắp vào tiểu học hầu hết mọi người đều có ký ức từng nghe hoặc hát bài hát mang tên "Khi lên lớp Một".',
              roleTag: 'Đoạn 1: Dẫn nhập',
            },
            {
              id: 's10-pr41-p1-s2',
              jp: '「{一年生|いちねんせい}になったら、{友|とも}だち{百人|ひゃくにん}できるかな」という{歌詞|かし}なのですが、あれってけっこう{強烈|きょうれつ}なメッセージですよね。',
              vi: 'Lời bài hát là "Khi lên lớp Một, liệu mình có kết được một trăm người bạn không nhỉ", nhưng câu đó thực ra là một thông điệp khá mạnh mẽ (gây áp lực) đấy chứ.',
            },
            {
              id: 's10-pr41-p1-s3',
              jp: '{小学校|しょうがっこう}の{一年生|いちねんせい}になったら、{友|とも}だちを{百人|ひゃくにん}{作|つく}りたい、あるいは{百人|ひゃくにん}{友|とも}だちを{作|つく}ることが{望|のぞ}ましいのだという、{暗|あん}にプレッシャーを{感|かん}じた{人|ひと}も{多|おお}いのではないでしょうか。',
              vi: 'Chẳng phải có nhiều người đã từng ngầm cảm thấy áp lực rằng khi vào lớp Một thì phải muốn có 100 người bạn, hay việc kết được 100 người bạn mới là điều đáng mong đợi hay sao?',
            },
          ],
        },
        {
          id: 's10-pr41-p2',
          sentences: [
            {
              id: 's10-pr41-p2-s1',
              jp: '{学校|がっこう}というのは、とにかく「みんな{仲良|なかよ}く」で、「いつも{心|こころ}が{触|ふ}れ{合|あ}って、みんなで{一|ひと}つだ」という、まさにここで{私|わたし}は「{幻想|げんそう}」という{言葉|ことば}を{使|つか}ってみたいのですが、「{一年生|いちねんせい}になったら」という{歌|うた}に{象徴|しょうちょう}されるような「{友|とも}だち{幻想|げんそう}」というものが{強調|きょうちょう}される{場所|ばしょ}のような{気|き}がします。',
              vi: 'Tôi có cảm giác trường học là nơi đề cao cái mà ngay lúc này tôi muốn dùng từ "ảo tưởng" để gọi — đó là "ảo tưởng bạn bè" được biểu trưng qua bài hát "Khi lên lớp Một", rằng dù thế nào cũng phải "mọi người đều hòa thuận", "lúc nào cũng đồng điệu tâm hồn, tất cả hòa làm một".',
              roleTag: 'Đoạn 2: Định nghĩa 「そうした発想」 (Dẫn chứng)',
            },
            {
              id: 's10-pr41-p2-s2',
              jp: 'けれど{私|わたし}たちはそろそろ、①[[そうした{発想|はっそう}から{解放|かいほう}されなければならない]]と{思|おも}っているのです。',
              vi: 'Thế nhưng, tôi nghĩ rằng đã đến lúc chúng ta "phải được giải phóng khỏi lối suy nghĩ như vậy".',
              roleTag: 'Câu chứa phần gạch chân (Dẫn chứng)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'そうした発想（友だち幻想）',
          contentJp: '{学校|がっこう}では「みんな{仲良|なかよ}く」「いつも{心|こころ}が{触|ふ}れ{合|あ}って、みんなで{一|ひと}つだ」という{考|かんが}え{方|かた}。',
          contentVi: 'Lối nghĩ cũ (Ảo tưởng bạn bè): Ai cũng phải thân thiết với tất cả mọi người, hòa làm một.',
          accent: 'neutral',
        },
        {
          label: '解放された行動の例（筆者の考え）',
          contentJp: '{無理|むり}に{全員|ぜんいん}と{仲良|なかよ}くしようとしない → {気|き}が{合|あ}わない{相手|あいて}と{無理|むり}に{話|はな}さなくてもいい。',
          contentVi: 'Hành động thoát khỏi ảo tưởng: Không ép buộc bản thân phải nói chuyện/thân thiết với người hoàn toàn không hợp tính.',
          accent: 'main',
        },
      ],
      summaryJp:
        '「みんな仲良く、みんなで一つだ」という学校の「友だち幻想」から解放されるべきだという筆者の考えに従えば、どうしても気が合わない相手とは無理に話をしなくてもよいことになる。',
      summaryVi:
        'Theo quan điểm của tác giả rằng cần thoát khỏi "ảo tưởng bạn bè" (ai cũng phải thân thiết hòa làm một), thì nếu có người hoàn toàn không hợp tính, ta cũng không cần gượng ép nói chuyện.',
      readingTipsVi: [
        'Phân biệt kỹ ranh giới giữa đáp án 3 và đáp án 4: tác giả chỉ phê phán 「友だち幻想」 (ép buộc phải thân thiết hòa hợp về mặt tình cảm với tất cả mọi người → chọn 3), CHỨ KHÔNG cổ súy việc phá vỡ nội quy hay trốn tránh nghĩa vụ trực nhật của lớp (loại 4)!',
      ],
      vocabNotes: [
        {
          term: '暗に',
          reading: 'あんに',
          type: 'vocab',
          meaningVi: 'ngầm, gián tiếp, không nói thẳng ra',
        },
        {
          term: 'プレッシャー',
          type: 'vocab',
          meaningVi: 'áp lực tinh thần (chú thích 1: 精神的な圧力)',
        },
        {
          term: '幻想',
          reading: 'げんそう',
          type: 'vocab',
          meaningVi: 'ảo tưởng (chú thích 2: 実際にはないことをあるかのように想像すること)',
        },
        {
          term: '象徴する',
          reading: 'しょうちょうする',
          type: 'vocab',
          meaningVi: 'biểu trưng, tượng trưng cho',
        },
        {
          term: '解放される',
          reading: 'かいほうされる',
          type: 'vocab',
          meaningVi: 'được giải phóng, thoát khỏi (sự ràng buộc, áp lực)',
        },
        {
          term: '気が合わない',
          reading: 'きがあわない',
          type: 'expression',
          meaningVi: 'không hợp tính, không hợp cạ',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s10-pr41-q1',
          number: 1,
          promptJp: '①[[そうした{発想|はっそう}から{解放|かいほう}されなければならない]]とあるが、{筆者|ひっしゃ}のこの{考|かんが}えに{従|したが}った{行動|こうどう}の{例|れい}として、{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Bài viết nói ① "phải được giải phóng khỏi lối suy nghĩ như vậy". Phương án nào là ví dụ hành động phù hợp nhất với quan điểm này của tác giả?',
          correctKey: '3',
          evidenceSentenceIds: ['s10-pr41-p2-s1', 's10-pr41-p2-s2'],
          explanationVi:
            '「そうした発想」 chỉ 「友だち幻想」 (ai cũng phải thân thiết, hòa làm một). Thoát khỏi lối nghĩ này tức là chấp nhận rằng không cần ép buộc mọi người đều phải thân thiết với nhau — nếu gặp người không hợp tính thì không cần gượng ép trò chuyện (đáp án 3).',
          options: [
            {
              key: '1',
              text: 'クラスの{仲間同士|なかまどうし}、お{互|たが}いのいい{点|てん}を{見|み}つけ、{対立|たいりつ}が{起|お}きないようにする。',
              meaningVi: 'Bạn bè trong lớp tìm điểm tốt của nhau để không xảy ra xung đột.',
              noteVi: 'Sai (ngược ý): Đây vẫn là hành động cố gắng để "mọi người hòa làm một" (bị trói buộc bởi 友だち幻想).',
            },
            {
              key: '2',
              text: '{一人|ひとり}で{行動|こうどう}している{子供|こども}がいたら、その{子|こ}が{仲間|なかま}に{入|はい}れるようみんなが{努力|どりょく}する。',
              meaningVi: 'Nếu có đứa trẻ nào hay ở một mình thì cả lớp nỗ lực kéo bạn đó nhập nhóm.',
              noteVi: 'Sai (ngược ý): Đây cũng là hành động ép buộc mọi người phải hòa làm một nhóm.',
            },
            {
              key: '3',
              text: 'どうしても{気|き}が{合|あ}わない{相手|あいて}がいたら、{無理|むり}に{話|はなし}をしなくてもいい。',
              meaningVi: 'Nếu có ai đó hoàn toàn không hợp tính thì không cần phải gượng ép nói chuyện.',
              noteVi: 'Đúng: Thể hiện đúng tinh thần thoát khỏi áp lực "mọi người đều phải thân thiết với nhau".',
            },
            {
              key: '4',
              text: 'やりたくないのなら、クラス{全員|ぜんいん}で{決|き}めた{掃除当番|そうじとうばん}などの{仕事|しごと}をしなくてもいい。',
              meaningVi: 'Nếu không muốn làm thì không cần làm các việc chung đã thống nhất như trực nhật dọn vệ sinh.',
              noteVi: 'Sai: Trực nhật là quy định/trách nhiệm chung của lớp (クラスのルール), không liên quan đến chuyện "ảo tưởng bạn bè".',
            },
          ],
        },
      ],
    },
  ],
};
