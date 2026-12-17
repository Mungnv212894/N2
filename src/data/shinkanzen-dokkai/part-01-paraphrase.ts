import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01Paraphrase: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-paraphrase',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 2) [{言|い}い{換|か}え] {違|ちが}う{表現|ひょうげん}で{説明|せつめい}する',
  titleVi: 'Phần 1 · Kỹ năng 2: [Nói cách khác / Diễn giải] Giải thích bằng cách diễn đạt khác',
  subtitle:
    '2 bài đọc mẫu (例題4–5) & 4 bài luyện tập (練習6–9) kèm dịch song ngữ từng câu, sơ đồ diễn giải (言い換え), từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 14–21 (PDF tr. 21–28)',
  introNoteJp:
    '「ある{言葉|ことば}や{文|ぶん}」を、「{同|おな}じ{意味|いみ}のほかの{言葉|ことば}や{文|ぶん}」に{変|か}えて{書|か}いたり、「{具体的|ぐたいてき}な{例|れい}」などで{説明|せつめい}したりすることがある。これを「{言|い}い{換|か}え」という。{言|い}い{換|か}えて{説明|せつめい}していることは、{大事|だいじ}なポイントであることが{多|おお}い。',
  introNoteVi:
    'Tác giả thường thay một từ hoặc câu bằng từ/câu khác đồng nghĩa, hoặc giải thích bằng ví dụ cụ thể — gọi là phép "Diễn giải / Nói cách khác" (言い換え). Những chỗ được tác giả diễn giải lặp lại thường chính là điểm trọng tâm! Ngoài ra, các lựa chọn trong câu hỏi (問い) cũng hay diễn đạt lại bằng từ ngữ khác với bài đọc nên cần chú ý.',
  passages: [
    {
      id: 'dokkai-p1-s2-ex4',
      badge: '例題 4',
      titleVi: 'Thiên tài và hai loại năng lực trái ngược nhau (アインシュタイン・モーツァルト)',
      strategyTipJp:
        '「{言|い}い{換|か}え」になっているところは＝でつなごう。「つまり」「すなわち」などの{接続表現|せつぞくひょうげん}や「（A）を（B）と{言|い}う／{呼|よ}ぶ」に{注目|ちゅうもく}！',
      strategyTipVi:
        'Hãy nối các cụm từ đồng nghĩa với nhau bằng dấu "＝". Đặc biệt chú ý từ nối diễn giải 「つまり」 (tức là) và cấu trúc định nghĩa 「～と言うこともできる」 (cũng có thể gọi là ~).',
      keywordsJp: ['{能力|のうりょく}', '「{天才|てんさい}」', '{職人的|しょくにんてき}', '{学者的|がくしゃてき}'],
      themeVi: 'Bản chất năng lực của "thiên tài": sở hữu đồng thời hai năng lực theo hai hướng đối lập',
      paragraphs: [
        {
          id: 's2-ex4-p1',
          sentences: [
            {
              id: 's2-ex4-p1-s1',
              jp: '{数学者|すうがくしゃ}アインシュタインや、{作曲家|さっきょくか}モーツァルトは、ただ{一|ひと}つの{能力|のうりょく}に{恵|めぐ}まれているから「{天才|てんさい}」なのではない。',
              vi: 'Nhà toán học Einstein hay nhà soạn nhạc Mozart không phải là "thiên tài" chỉ vì họ được trời phú cho duy nhất một năng lực.',
              roleTag: 'Phủ định mở đầu',
            },
            {
              id: 's2-ex4-p1-s2',
              jp: '{方向|ほうこう}が{全|まった}く{異|こと}なる{二|ふた}つの{能力|のうりょく}を{持|も}っているから「{天才|てんさい}」なのだ。',
              vi: 'Họ là "thiên tài" chính vì họ sở hữu hai năng lực có định hướng hoàn toàn khác nhau.',
              roleTag: 'Luận điểm chính',
            },
            {
              id: 's2-ex4-p1-s3',
              jp: 'つまり、{物事|ものごと}の{細|こま}かい{部分|ぶぶん}を{詳|くわ}しく{見|み}る{能力|のうりょく}と、{物事|ものごと}の{全体像|ぜんたいぞう}を{大|おお}きくつかむ{能力|のうりょく}を{持|も}ちあわせているのである。',
              vi: 'Tức là, họ sở hữu đồng thời cả năng lực quan sát tường tận những chi tiết nhỏ nhặt của sự vật, lẫn năng lực nắm bắt bao quát bức tranh toàn cảnh của sự vật.',
              roleTag: 'Diễn giải 1 (つまり)',
            },
            {
              id: 's2-ex4-p1-s4',
              jp: '{物事|ものごと}の{詳細|しょうさい}な{部分|ぶぶん}を{見|み}ていこうとするのは{職人的|しょくにんてき}、{全体像|ぜんたいぞう}をつかもうとするのは{学者的|がくしゃてき}な{見方|みかた}と{言|い}うこともできる。',
              vi: 'Cũng có thể gọi cách nhìn đi sâu vào các chi tiết cụ thể của sự vật là cách nhìn mang tính nghệ nhân, còn cách nhìn cố gắng nắm bắt toàn cục là cách nhìn mang tính học giả.',
              roleTag: 'Diễn giải 2 (と言うこともできる)',
            },
            {
              id: 's2-ex4-p1-s5',
              jp: 'この{二方向|にほうこう}の{能力|のうりょく}をどちらも{身|み}につけていることが{重要|じゅうよう}な{意味|いみ}を{持|も}つ。',
              vi: 'Việc trau dồi và sở hữu cả hai năng lực theo hai hướng đối lập này mang một ý nghĩa hết sức quan trọng.',
              roleTag: 'Tổng kết (言い換え)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '主張（キーワード）',
          contentJp: '{方向|ほうこう}が{全|まった}く{異|こと}なる「{二|ふた}つの{能力|のうりょく}」を{持|も}っているから「{天才|てんさい}」なのだ。',
          contentVi: 'Thiên tài là người sở hữu "hai năng lực" có định hướng hoàn toàn khác nhau.',
          accent: 'main',
        },
        {
          label: '言い換え①（つまり）',
          contentJp: '① {物事|ものごと}の{細|こま}かい{部分|ぶぶん}を{詳|くわ}しく{見|み}る{能力|のうりょく} ＝ {職人的|しょくにんてき}な{見方|みかた}',
          contentVi: 'Năng lực 1: Quan sát chi tiết nhỏ ＝ Cách nhìn nghệ nhân (職人的).',
          accent: 'neutral',
        },
        {
          label: '言い換え②（と言うこともできる）',
          contentJp: '② {物事|ものごと}の{全体像|ぜんたいぞう}を{大|おお}きくつかむ{能力|のうりょく} ＝ {学者的|がくしゃてき}な{見方|みかた}',
          contentVi: 'Năng lực 2: Nắm bắt bức tranh toàn cảnh ＝ Cách nhìn học giả (学者的).',
          accent: 'contrast',
        },
        {
          label: '言い換え③（まとめ）',
          contentJp: 'この「{二方向|にほうこう}の{能力|のうりょく}」をどちらも{身|み}につけていることが{重要|じゅうよう}。',
          contentVi: 'Gom lại thành "năng lực hai chiều" — sở hữu cả hai mới có ý nghĩa quan trọng.',
          accent: 'main',
        },
      ],
      summaryJp:
        '「{天才|てんさい}」は、{物事|ものごと}の{細|こま}かい{部分|ぶぶん}を{詳|くわ}しく{見|み}る（＝{職人的|しょくにんてき}）{能力|のうりょく}と、{物事|ものごと}の{全体像|ぜんたいぞう}をつかむ（＝{学者的|がくしゃてき}）{能力|のうりょく}という、{方向|ほうこう}が{異|こと}なる{二|ふた}つの{能力|のうりょく}をどちらも{持|も}っている。',
      summaryVi:
        '"Thiên tài" là người sở hữu đồng thời hai năng lực theo hai hướng khác nhau: năng lực quan sát kỹ chi tiết (= mang tính nghệ nhân) và năng lực nắm bắt toàn cảnh (= mang tính học giả).',
      readingTipsVi: [
        'Hãy nối những cụm diễn giải lại (言い換え) bằng dấu "＝" để thấy rõ cả bài thực chất chỉ xoay quanh một ý duy nhất.',
        'Chú ý các liên từ báo hiệu diễn giải như 「つまり」 (tức là), 「すなわち」 (hay nói cách khác).',
        'Các mẫu câu như 「（A）を（B）と言う／呼ぶ」 hoặc 「～と言うこともできる」 đều là tín hiệu của phép diễn giải (言い換え).',
      ],
      vocabNotes: [
        {
          term: '～に恵まれる',
          reading: '～にめぐまれる',
          type: 'expression',
          meaningVi: 'được trời phú cho ~, có nhiều điều kiện thuận lợi về ~',
        },
        {
          term: '持ちあわせる',
          reading: 'もちあわせる',
          type: 'vocab',
          meaningVi: 'có sẵn, đồng thời sở hữu (hai đặc tính/năng lực trở lên)',
        },
        {
          term: '詳細（な）',
          reading: 'しょうさい',
          type: 'vocab',
          meaningVi: 'chi tiết, tường tận (cách nói Hán tự của 細かい)',
        },
        {
          term: '全体像',
          reading: 'ぜんたいぞう',
          type: 'vocab',
          meaningVi: 'bức tranh toàn cảnh, hình ảnh tổng thể',
        },
        {
          term: '職人的',
          reading: 'しょくにんてき',
          type: 'vocab',
          meaningVi: 'mang tính nghệ nhân / thợ thủ công (tỉ mỉ, chú trọng chi tiết)',
        },
        {
          term: '学者的',
          reading: 'がくしゃてき',
          type: 'vocab',
          meaningVi: 'mang tính học giả (nhìn bao quát, hệ thống hóa toàn cục)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s2-ex4-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào phù hợp nhất với nội dung của đoạn văn này?',
          correctKey: '4',
          evidenceSentenceIds: ['s2-ex4-p1-s2', 's2-ex4-p1-s3', 's2-ex4-p1-s5'],
          explanationVi:
            'Xuyên suốt bài đọc, tác giả lặp đi lặp lại một ý cốt lõi bằng nhiều cách diễn đạt (言い換え): thiên tài sở hữu hai năng lực theo hai hướng hoàn toàn khác nhau (chi tiết/nghệ nhân + toàn cảnh/học giả). Đáp án 4 diễn đạt lại chính xác trọng tâm này.',
          options: [
            {
              key: '1',
              text: '{人|ひと}は、{職人的|しょくにんてき}な{見方|みかた}、{学者的|がくしゃてき}な{見方|みかた}という{二方向|にほうこう}の{能力|のうりょく}を{身|み}につけるべきだ。',
              meaningVi: 'Con người nên rèn luyện năng lực hai chiều là cách nhìn nghệ nhân và cách nhìn học giả.',
              noteVi: 'Sai: Bài đọc chỉ phân tích đặc điểm của "thiên tài", không hề khuyên con người "nên rèn luyện (身につけるべきだ)".',
            },
            {
              key: '2',
              text: '{優|すぐ}れた{能力|のうりょく}は「{天才|てんさい}」だけが{持|も}っているというわけではない。',
              meaningVi: 'Không phải chỉ có "thiên tài" mới sở hữu năng lực xuất sắc.',
              noteVi: 'Sai: Bài đọc không hề đề cập đến những người không phải là thiên tài.',
            },
            {
              key: '3',
              text: '「{天才|てんさい}」には{物事|ものごと}の{全体像|ぜんたいぞう}を{大|おお}きくつかむ{能力|のうりょく}がある。',
              meaningVi: '"Thiên tài" có năng lực nắm bắt bao quát toàn cảnh sự vật.',
              noteVi: 'Thiếu ý (bẫy): Chỉ có năng lực nắm bắt toàn cảnh là chưa đủ — phải có CẢ HAI năng lực theo hai hướng đối lập.',
            },
            {
              key: '4',
              text: '「{天才|てんさい}」は{異|こと}なる{二方向|にほうこう}の{能力|のうりょく}を{持|も}ちあわせている。',
              meaningVi: '"Thiên tài" sở hữu đồng thời hai năng lực theo hai hướng khác nhau.',
              noteVi: 'Đúng: Khớp hoàn toàn với câu chủ đề và toàn bộ chuỗi diễn giải (言い換え) trong bài.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s2-ex5',
      badge: '例題 5',
      titleVi: '「ハレ」(Phi thường) và 「ケ」(Thường nhật) — Xưa và Nay (柳田國男)',
      strategyTipJp:
        '「{対比|たいひ}」（{昔|むかし}↔{現代|げんだい}）と「{言|い}い{換|か}え」（ハレ＝{非日常|ひにちじょう}、ケ＝{日常|にちじょう}）を{組|く}み{合|あ}わせて{読|よ}もう。',
      strategyTipVi:
        'Kết hợp cả 2 kỹ năng: Đối chiếu (Thời Edo trước kia ↔ Hiện đại ngày nay) và Diễn giải để hiểu rõ hai thuật ngữ dân tộc học 「ハレ」 và 「ケ」 mà không cần tra từ điển!',
      keywordsJp: ['「{非日常|ひにちじょう}」', '「{日常|にちじょう}」', '「ハレ」', '「ケ」'],
      themeVi: 'Sự khác biệt giữa đời sống thường nhật (ケ) và ngày đặc biệt (ハレ) thời xưa so với hiện đại',
      paragraphs: [
        {
          id: 's2-ex5-p1',
          sentences: [
            {
              id: 's2-ex5-p1-s1',
              jp: '{江戸時代以前|えどじだいいぜん}、{人々|ひとびと}の{普段|ふだん}の{生活|せいかつ}はとても{単調|たんちょう}で、{毎日|まいにち}ほぼ{同|おな}じ{事|こと}の{繰|く}り{返|かえ}しだった。',
              vi: 'Từ thời Edo trở về trước, cuộc sống thường ngày của người dân rất đơn điệu, mỗi ngày gần như chỉ lặp đi lặp lại những việc giống hệt nhau.',
              roleTag: 'Đoạn 1: Thời xưa (ケ = Thường nhật)',
            },
            {
              id: 's2-ex5-p1-s2',
              jp: '{特|とく}に{農村|のうそん}は{娯楽|ごらく}もほとんどなく、{食生活|しょくせいかつ}も{貧|まず}しかった。',
              vi: 'Đặc biệt ở nông thôn hầu như chẳng có trò giải trí nào, mà chuyện ăn uống cũng rất nghèo nàn.',
            },
            {
              id: 's2-ex5-p1-s3',
              jp: '{白米|はくまい}や{酒|さけ}は{贅沢品|ぜいたくひん}で、めったに{口|くち}にすることができなかった。',
              vi: 'Cơm gạo trắng hay rượu là những thứ xa xỉ phẩm, hiếm khi nào được nếm thử.',
            },
            {
              id: 's2-ex5-p1-s4',
              jp: 'しかし、{正月|しょうがつ}や{祭|まつ}り、{結婚式|けっこんしき}などは{特別|とくべつ}な{日|ひ}だった。',
              vi: 'Thế nhưng, dịp Tết, lễ hội hay đám cưới lại là những ngày đặc biệt.',
              roleTag: 'Chuyển sang ハレ (Phi thường)',
            },
            {
              id: 's2-ex5-p1-s5',
              jp: 'この{日|ひ}だけは{白米|はくまい}や{餅|もち}を{食|た}べ、たっぷりの{酒|さけ}を{飲|の}む。',
              vi: 'Chỉ riêng ngày này, họ được ăn cơm gạo trắng, bánh mochi và uống thật nhiều rượu.',
            },
            {
              id: 's2-ex5-p1-s6',
              jp: 'いい{着物|きもの}を{着|き}て、{歌|うた}や{踊|おど}りに{興|きょう}じる。',
              vi: 'Họ mặc kimono đẹp và say sưa ca hát, nhảy múa.',
            },
            {
              id: 's2-ex5-p1-s7',
              jp: 'このような「{非日常|ひにちじょう}」を{思|おも}い{切|き}り{楽|たの}しむことで、{人々|ひとびと}は「{日常|にちじょう}」のつらさを{忘|わす}れることができた。',
              vi: 'Bằng cách tận hưởng trọn vẹn những khoảnh khắc "phi thường (khác ngày thường)" như vậy, người dân có thể quên đi nỗi vất vả của cuộc sống "thường nhật".',
              roleTag: 'Diễn giải 1 (非日常 ↔ 日常)',
            },
          ],
        },
        {
          id: 's2-ex5-p2',
          sentences: [
            {
              id: 's2-ex5-p2-s1',
              jp: '{民俗学者|みんぞくがくしゃ}の{柳田國男|やなぎたくにお}は、このような{特別|とくべつ}な{場面|ばめん}を「ハレ」、それ{以外|いがい}の{毎日|まいにち}の{生活|せいかつ}を「ケ」と{名付|なづ}けた。',
              vi: 'Nhà dân tộc học Yanagita Kunio đã đặt tên cho những dịp đặc biệt như thế này là "Hare", còn cuộc sống hằng ngày ngoài những dịp đó là "Ke".',
              roleTag: 'Đoạn 2: Diễn giải 2 (ハレ / ケ)',
            },
            {
              id: 's2-ex5-p2-s2',
              jp: '{昔|むかし}は「ハレ」と「ケ」がはっきりと{分|わ}かれていて、それが{人々|ひとびと}の{生活|せいかつ}にリズムを{与|あた}えていたと{考|かんが}えたのである。',
              vi: 'Ông cho rằng ngày xưa "Hare" và "Ke" được phân tách rạch ròi, và chính điều đó đã mang lại nhịp điệu cho đời sống của con người.',
              roleTag: 'Đặc điểm thời xưa',
            },
          ],
        },
        {
          id: 's2-ex5-p3',
          sentences: [
            {
              id: 's2-ex5-p3-s1',
              jp: 'では、{現在|げんざい}はどうか。',
              vi: 'Vậy còn hiện tại thì sao?',
              roleTag: 'Đoạn 3: Đối chiếu sang hiện tại',
            },
            {
              id: 's2-ex5-p3-s2',
              jp: 'もちろん{結婚式|けっこんしき}などは{今|いま}でも{人生|じんせい}で{特別|とくべつ}な{場面|ばめん}であろう。',
              vi: 'Tất nhiên những dịp như đám cưới thì đến tận bây giờ vẫn là khoảnh khắc đặc biệt trong đời người.',
              roleTag: 'Nhượng bộ (もちろん)',
            },
            {
              id: 's2-ex5-p3-s3',
              jp: 'しかし、{近代化|きんだいか}が{進|すす}んだ{結果|けっか}、{昔|むかし}は{特別|とくべつ}な{日|ひ}にしかできなかったこと――おいしい{物|もの}を{食|た}べたり、{綺麗|きれい}な{服|ふく}を{着|き}るなどということは、すっかり{普通|ふつう}のことになった。',
              vi: 'Thế nhưng, kết quả của quá trình hiện đại hóa là những việc xưa kia chỉ làm được vào ngày đặc biệt — như ăn món ngon, mặc quần áo đẹp — nay đã hoàn toàn trở thành chuyện bình thường.',
            },
            {
              id: 's2-ex5-p3-s4',
              jp: 'TVだ{映画|えいが}だカラオケだと、{娯楽|ごらく}も{日常化|にちじょうか}している。',
              vi: 'Nào là TV, phim ảnh, karaoke — các hoạt động giải trí cũng đã trở thành chuyện hằng ngày.',
            },
            {
              id: 's2-ex5-p3-s5',
              jp: '{現代|げんだい}は「ハレ」と「ケ」の{境界|きょうかい}があいまいになっているのである。',
              vi: 'Ngày nay, ranh giới giữa "Hare" và "Ke" đang trở nên mờ nhạt.',
              roleTag: 'Kết luận / Ý chính',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '言い換え（ハレ ＝ 非日常）',
          contentJp: '{正月|しょうがつ}・{祭|まつ}り・{結婚式|けっこんしき}（{特別|とくべつ}な{日|ひ}） ＝ 「{非日常|ひにちじょう}」 ＝ 「ハレ」',
          contentVi: 'Tết, lễ hội, đám cưới (ngày đặc biệt) ＝ "Phi thường" (非日常) ＝ "Hare" (ハレ).',
          accent: 'neutral',
        },
        {
          label: '言い換え（ケ ＝ 日常）',
          contentJp: '{普段|ふだん}の{生活|せいかつ}（{毎日|まいにち}の{生活|せいかつ}） ＝ 「{日常|にちじょう}」 ＝ 「ケ」',
          contentVi: 'Cuộc sống thường ngày ＝ "Thường nhật" (日常) ＝ "Ke" (ケ).',
          accent: 'neutral',
        },
        {
          label: '対比：昔（江戸時代以前）',
          contentJp: '{昔|むかし}は「ハレ」と「ケ」がはっきりと{分|わ}かれていた。',
          contentVi: 'Ngày xưa: "Hare" và "Ke" phân tách rạch ròi, tạo nhịp điệu cho cuộc sống.',
          accent: 'contrast',
        },
        {
          label: '対比：現代（結論）',
          contentJp: '{現代|げんだい}は「ハレ」と「ケ」の{境界|きょうかい}があいまいになっている。',
          contentVi: 'Ngày nay: Ranh giới giữa "Hare" và "Ke" trở nên mờ nhạt.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{江戸時代以前|えどじだいいぜん}は、「ハレ」（＝{非日常|ひにちじょう}）と「ケ」（＝{日常|にちじょう}）がはっきり{分|わ}かれていた。{現代|げんだい}は、その{境界|きょうかい}があいまいである。',
      summaryVi:
        'Từ thời Edo trở về trước, "Hare" (= phi thường) và "Ke" (= thường nhật) phân tách rất rõ ràng. Còn thời hiện đại, ranh giới ấy đã trở nên mờ nhạt.',
      readingTipsVi: [
        'Khi gặp thuật ngữ lạ như 「ハレ」「ケ」, đừng hoảng — tác giả luôn định nghĩa hoặc diễn giải chúng bằng từ dễ hiểu hơn ngay trước hoặc sau đó (「特別な場面を『ハレ』」「毎日の生活を『ケ』」).',
        'Trong đáp án đúng (câu 1), sách lại dùng phép diễn giải ngược lại: đổi 「ハレとケ」 thành 「日常と非日常」 và đổi 「境界があいまい」 thành 「差があまりわからなくなっている」.',
      ],
      vocabNotes: [
        {
          term: '単調（な）',
          reading: 'たんちょう',
          type: 'vocab',
          meaningVi: 'đơn điệu, tẻ nhạt',
        },
        {
          term: '娯楽',
          reading: 'ごらく',
          type: 'vocab',
          meaningVi: 'giải trí, thú vui tiêu khiển',
        },
        {
          term: '贅沢品',
          reading: 'ぜいたくひん',
          type: 'vocab',
          meaningVi: 'đồ xa xỉ, xa xỉ phẩm',
        },
        {
          term: '～に興じる',
          reading: '～にきょうじる',
          type: 'expression',
          meaningVi: 'say sưa, mải mê vui thích với ~',
        },
        {
          term: '名付ける',
          reading: 'なづける',
          type: 'vocab',
          meaningVi: 'đặt tên là ~ (tín hiệu của phép diễn giải / định nghĩa)',
        },
        {
          term: '境界があいまい',
          reading: 'きょうかいがあいまい',
          type: 'expression',
          meaningVi: 'ranh giới mơ hồ, mờ nhạt, không rõ ràng',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s2-ex5-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào phù hợp nhất với nội dung của đoạn văn này?',
          correctKey: '1',
          evidenceSentenceIds: ['s2-ex5-p2-s2', 's2-ex5-p3-s5'],
          explanationVi:
            'Bài viết đối chiếu xưa (「ハレ」＝非日常 và 「ケ」＝日常 phân tách rõ ràng) với nay (ranh giới mờ nhạt). Đáp án 1 diễn giải chính xác ý này bằng cách thay 「ハレ・ケ」 bằng 「非日常・日常」 và 「境界があいまい」 bằng 「差があまりわからなくなっている」.',
          options: [
            {
              key: '1',
              text: '{昔|むかし}は「{日常|にちじょう}」と「{非日常|ひにちじょう}」がはっきりと{分|わ}かれていたが、{今|いま}はその{差|さ}があまりわからなくなっている。',
              meaningVi: 'Ngày xưa "thường nhật" và "phi thường" phân tách rõ ràng, nhưng ngày nay sự khác biệt đó không còn thấy rõ nữa.',
              noteVi: 'Đúng: Khớp trọn vẹn cấu trúc đối chiếu Xưa ↔ Nay và phép diễn giải ハレ＝非日常, ケ＝日常.',
            },
            {
              key: '2',
              text: '{昔|むかし}の{生活|せいかつ}は{単調|たんちょう}でおもしろくなかったが、{今|いま}は{豊|ゆた}かになって{日常生活|にちじょうせいかつ}も{楽|たの}しいものとなっている。',
              meaningVi: 'Cuộc sống ngày xưa đơn điệu nhàm chán, nhưng nay giàu có nên đời sống thường ngày cũng vui vẻ hơn.',
              noteVi: 'Sai trọng tâm: Tác giả không nhấn mạnh chuyện xưa chán – nay vui, mà nhấn mạnh việc ranh giới giữa ハレ và ケ trở nên mờ nhạt.',
            },
            {
              key: '3',
              text: '{結婚式|けっこんしき}やお{正月|しょうがつ}は{昔|むかし}は「{非日常|ひにちじょう}」の{場面|ばめん}だったが、{現在|げんざい}では「{日常|にちじょう}」になってしまっている。',
              meaningVi: 'Đám cưới hay Tết xưa là dịp "phi thường", nhưng hiện tại đã trở thành "thường nhật".',
              noteVi: 'Sai chi tiết: Đoạn 3 viết rõ 「もちろん結婚式などは今でも人生で特別な場面であろう」 (đám cưới ngày nay vẫn là dịp đặc biệt).',
            },
            {
              key: '4',
              text: '{現代|げんだい}の{人々|ひとびと}も、{昔|むかし}のように「ハレ」と「ケ」をはっきりと{分|わ}けて{生活|せいかつ}しなければならない。',
              meaningVi: 'Người hiện đại cũng phải phân tách rõ ràng "Hare" và "Ke" để sống giống như ngày xưa.',
              noteVi: 'Sai (suy diễn): Bài đọc chỉ nêu thực trạng hiện đại, không hề nói rằng "phải phân tách để sống".',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s2-pr6',
      badge: '練習 6',
      titleVi: 'Tầm nhìn và "ăng-ten ý thức" (安野光雅 — Anno Mitsumasa)',
      sourceCitation: '安野光雅『絵のある人生』岩波書店',
      strategyTipJp:
        '「{視野|しや}に{入|はい}っていても{注意|ちゅうい}していなければ{見|み}えない」という{文|ぶん}が、{後半|こうはん}でどう{言|い}い{換|か}えられているかに{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Hãy đối chiếu câu đầu tiên với câu ví dụ về người trẻ trên tàu điện: cụm 「視野に入っていても注意していなければ見えない」 đã được diễn giải lại (言い換え) ra sao?',
      keywordsJp: ['{視野|しや}', '{注意|ちゅうい}', '{網膜|もうまく}', '{意識|いしき}のアンテナ'],
      themeVi: 'Dù sự vật lọt vào tầm mắt nhưng nếu không hướng ý thức vào thì thực chất ta cũng không nhìn thấy',
      paragraphs: [
        {
          id: 's2-pr6-p1',
          sentences: [
            {
              id: 's2-pr6-p1-s1',
              jp: 'わたしたちはふつう、{視野|しや}に{入|はい}っているものはみんな{見|み}ている、と{思|おも}いやすいのですが、{視野|しや}に{入|はい}っていても{注意|ちゅうい}していなければ{見|み}えないものです。',
              vi: 'Chúng ta thường dễ nghĩ rằng bất cứ thứ gì lọt vào tầm mắt mình đều nhìn thấy hết, nhưng thực ra dù đã lọt vào tầm mắt mà không chú ý thì cũng chẳng nhìn thấy đâu.',
              roleTag: 'Luận điểm chính',
            },
            {
              id: 's2-pr6-p1-s2',
              jp: '{普段|ふだん}でもそうです、{自分|じぶん}が{足|あし}を{怪我|けが}すると、{町|まち}の{中|なか}には{足|あし}を{怪我|けが}した{人|ひと}が{思|おも}いの{外|ほか}に{多|おお}いことに{気|き}がつきます。',
              vi: 'Trong đời thường cũng vậy: hễ bản thân bị thương ở chân, ta mới nhận ra trên phố có nhiều người bị thương ở chân hơn mình tưởng rất nhiều.',
              roleTag: 'Ví dụ cụ thể 1',
            },
            {
              id: 's2-pr6-p1-s3',
              jp: 'よく{若者|わかもの}が{電車|でんしゃ}に{乗|の}って{老人|ろうじん}に{席|せき}を{譲|ゆず}らないといいますが、あれは{老人|ろうじん}は{網膜|もうまく}の{上|うえ}には{映|うつ}っていても、{意識|いしき}のアンテナが{働|はたら}いていないのだと{思|おも}います。',
              vi: 'Người ta hay nói giới trẻ đi tàu điện không chịu nhường ghế cho người già, nhưng tôi nghĩ đó là vì dù hình ảnh người già có chiếu lên võng mạc mắt đi nữa, thì "ăng-ten ý thức" của họ vẫn không hoạt động.',
              roleTag: 'Ví dụ 2 & Diễn giải (言い換え)',
            },
            {
              id: 's2-pr6-p1-s4',
              jp: '{若者|わかもの}には{同世代|どうせだい}の{若者|わかもの}がよく{目|め}についたのは、{自分|じぶん}の{経験|けいけん}からも{分|わ}かります。',
              vi: 'Từ kinh nghiệm bản thân, tôi cũng hiểu được rằng đối với người trẻ thì những người trẻ cùng thế hệ thường dễ lọt vào mắt họ hơn.',
              roleTag: 'Bổ sung từ trải nghiệm',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '一般的な考え（通説）',
          contentJp: '{視野|しや}に{入|はい}っているものはみんな{見|み}ている。',
          contentVi: 'Cách nghĩ thông thường: Cứ lọt vào tầm mắt là mình đều thấy hết.',
          accent: 'neutral',
        },
        {
          label: '筆者の主張（しかし～）',
          contentJp: '{視野|しや}に{入|はい}っていても{注意|ちゅうい}していなければ{見|み}えない。',
          contentVi: 'Chủ trương: Dù lọt vào tầm mắt nhưng không chú ý thì không thấy.',
          accent: 'main',
        },
        {
          label: '言い換え（具体例）',
          contentJp: '{網膜|もうまく}の{上|うえ}には{映|うつ}っていても（＝{視野|しや}に{入|はい}っていても）、{意識|いしき}のアンテナが{働|はたら}いていない（＝{注意|ちゅうい}していない）。',
          contentVi: 'Diễn giải: Hình ảnh chiếu lên võng mạc (= lọt vào tầm mắt) nhưng ăng-ten ý thức không hoạt động (= không chú ý).',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{視野|しや}に{入|はい}っていても（＝{網膜|もうまく}の{上|うえ}には{映|うつ}っていても）、{注意|ちゅうい}していなければ（＝{意識|いしき}のアンテナが{働|はたら}いていなければ）、{実際|じっさい}には{見|み}えていないものである。',
      summaryVi:
        'Dù một vật đã lọt vào tầm mắt (= in lên võng mạc), nhưng nếu ta không chú ý (= ăng-ten ý thức không hoạt động) thì thực chất ta vẫn không nhìn thấy nó.',
      readingTipsVi: [
        'Cẩn thận bẫy "lấy ví dụ làm chủ đề": Chuyện giới trẻ đi tàu điện hay bị thương ở chân chỉ là ví dụ minh họa cho câu chủ đề đầu bài, KHÔNG phải chủ đề chính.',
        'Nhận diện cặp diễn giải: 「視野に入っている」＝「網膜の上には映っている」＝「目に入った」 và 「注意していない」＝「意識のアンテナが働いていない」.',
      ],
      vocabNotes: [
        {
          term: '視野',
          reading: 'しや',
          type: 'vocab',
          meaningVi: 'tầm nhìn, thị trường của mắt',
        },
        {
          term: '思いの外（に）',
          reading: 'おもいのほか',
          type: 'expression',
          meaningVi: 'ngoài sức tưởng tượng, hơn mình tưởng nhiều',
        },
        {
          term: '席を譲る',
          reading: 'せきをゆずる',
          type: 'expression',
          meaningVi: 'nhường ghế',
        },
        {
          term: '網膜',
          reading: 'もうまく',
          type: 'vocab',
          meaningVi: 'võng mạc',
        },
        {
          term: '目につく',
          reading: 'めにつく',
          type: 'expression',
          meaningVi: 'đập vào mắt, dễ chú ý thấy',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s2-pr6-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào phù hợp nhất với nội dung của đoạn văn này?',
          correctKey: '3',
          evidenceSentenceIds: ['s2-pr6-p1-s1', 's2-pr6-p1-s3'],
          explanationVi:
            'Câu 1 và câu 3 diễn giải cùng một ý cốt lõi: dù lọt vào tầm mắt/võng mạc (目に入ったものでも), nếu không chú ý/không bật ăng-ten ý thức (意識を働かせていないと) thì thực chất là không nhìn thấy. Đáp án 3 khớp hoàn toàn.',
          options: [
            {
              key: '1',
              text: '{若者|わかもの}が{老人|ろうじん}に{席|せき}を{譲|ゆず}らないのは、{老人|ろうじん}が{視野|しや}に{入|はい}っていないからである。',
              meaningVi: 'Người trẻ không nhường ghế cho người già là vì người già không lọt vào tầm mắt họ.',
              noteVi: 'Sai: Bài đọc nói người già CÓ chiếu lên võng mạc (có trong tầm mắt), chỉ là họ không để tâm (意識していない) mà thôi.',
            },
            {
              key: '2',
              text: '{若者|わかもの}は{同世代|どうせだい}の{若者|わかもの}に{対|たい}してだけ{意識|いしき}のアンテナを{働|はたら}かせているのである。',
              meaningVi: 'Người trẻ chỉ bật ăng-ten ý thức đối với những người trẻ cùng thế hệ.',
              noteVi: 'Sai (thu hẹp & sai chủ đề): Chuyện người trẻ chỉ là một ví dụ minh họa, không phải chủ đề bài đọc, và bài cũng không nói "chỉ (だけ)".',
            },
            {
              key: '3',
              text: '{目|め}に{入|はい}ったものでも、{意識|いしき}を{働|はたら}かせていないと、{実|じつ}は{見|み}えていないのである。',
              meaningVi: 'Dù là thứ đã lọt vào mắt, nhưng nếu không vận hành ý thức thì thực chất ta vẫn không nhìn thấy.',
              noteVi: 'Đúng: Diễn giải chính xác luận điểm trung tâm của tác giả.',
            },
            {
              key: '4',
              text: '{我々|われわれ}は、{何|なに}に{対|たい}してでも、{意識|いしき}のアンテナをよく{働|はたら}かせなければならない。',
              meaningVi: 'Chúng ta phải luôn bật ăng-ten ý thức thật tốt đối với mọi thứ.',
              noteVi: 'Sai (suy diễn mệnh lệnh): Tác giả chỉ mô tả cơ chế nhận thức của con người, không hề khuyên hay bắt buộc phải làm vậy.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s2-pr7',
      badge: '練習 7',
      titleVi: 'Tính chủ quan trong việc lựa chọn tin tức (森達也 — Mori Tatsuya)',
      sourceCitation: '森達也『世界を信じるためのメソッド ぼくらの時代のメディア・リテラシー』イースト・プレス',
      strategyTipJp:
        '「～と{言|い}い{換|か}えることもできる」「つまり」という{言葉|ことば}がそのまま{出|で}てくる！{言|い}い{換|か}えのつながりを追おう。',
      strategyTipVi:
        'Bài đọc xuất hiện trực tiếp hai dấu hiệu kinh điển: 「と言い換えることもできる」 (cũng có thể nói cách khác là) và 「つまり」 (tức là). Hãy bám sát chuỗi diễn giải này!',
      keywordsJp: ['ニュース', '{感情|かんじょう}や{好|す}き{嫌|きら}い', '「{主観|しゅかん}」', '{客観的|きゃっかんてき}'],
      themeVi: 'Tin tức trên báo đài ngay từ khâu chọn lọc đã mang tính chủ quan chứ không hoàn toàn khách quan',
      paragraphs: [
        {
          id: 's2-pr7-p1',
          sentences: [
            {
              id: 's2-pr7-p1-s1',
              jp: 'ニュースの{価値|かち}や{情報|じょうほう}を{決|き}めるのは、{客観的|きゃっかんてき}な{基準|きじゅん}やデータだけではなく、たまたまそのニュースを{担当|たんとう}した{人|ひと}の{感情|かんじょう}や{好|す}き{嫌|きら}いが{大|おお}きく{働|はたら}いている。',
              vi: 'Thứ quyết định giá trị và thông tin của một bản tin không chỉ là tiêu chuẩn hay dữ liệu khách quan, mà cảm xúc và sự yêu ghét của người tình cờ phụ trách bản tin đó cũng tác động rất lớn.',
              roleTag: 'Mở đầu (AだけではなくB)',
            },
            {
              id: 's2-pr7-p1-s2',
              jp: 'この「{感情|かんじょう}や{好|す}き{嫌|きら}い」は、「{主観|しゅかん}」と{言|い}い{換|か}えることもできる。',
              vi: 'Cái "cảm xúc và sự yêu ghét" này cũng có thể nói bằng một từ khác là "chủ quan".',
              roleTag: 'Diễn giải trực tiếp',
            },
            {
              id: 's2-pr7-p1-s3',
              jp: '{客観|きゃっかん}の{反対|はんたい}。',
              vi: 'Trái ngược với khách quan.',
              roleTag: 'Giải thích bổ sung',
            },
            {
              id: 's2-pr7-p1-s4',
              jp: 'つまりテレビのニュースや{新聞|しんぶん}の{記事|きじ}は、{何|なに}を{報道|ほうどう}するかしないか、{何|なに}をニュースにするかしないかを{決|き}めるその{段階|だんかい}で、もう{客観的|きゃっかんてき}などというレベルではない。',
              vi: 'Tức là, tin tức trên tivi hay bài báo trên mặt báo, ngay ở giai đoạn quyết định đưa tin cái gì hay không đưa cái gì, biến chuyện gì thành tin tức hay không, thì vốn dĩ đã không còn ở mức độ gọi là "khách quan" nữa rồi.',
              roleTag: 'Kết luận / Ý chính (つまり)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '事実提示（～だけではなく）',
          contentJp: 'ニュースの{価値|かち}を{決|き}めるのは、{客観的|きゃっかんてき}な{基準|きじゅん}だけでなく、{担当者|たんとうしゃ}の「{感情|かんじょう}や{好|す}き{嫌|きら}い」も{大|おお}きく{働|はたら}いている。',
          contentVi: 'Giá trị tin tức bị chi phối mạnh bởi "cảm xúc, yêu ghét" của người phụ trách.',
          accent: 'neutral',
        },
        {
          label: '言い換え（と言い換えることもできる）',
          contentJp: '「{感情|かんじょう}や{好|す}き{嫌|きら}い」 ＝ 「{主観|しゅかん}」（{客観|きゃっかん}の{反対|はんたい}）',
          contentVi: '"Cảm xúc và sự yêu ghét" ＝ "Chủ quan" (trái ngược với khách quan).',
          accent: 'contrast',
        },
        {
          label: '結論（つまり）',
          contentJp: '{何|なに}を{報道|ほうどう}するか{決|き}める{段階|だんかい}で、もう{客観的|きゃっかんてき}ではない（＝{主観|しゅかん}が{入|はい}っている）。',
          contentVi: 'Ngay từ khâu chọn nội dung đưa tin đã không còn khách quan (= đã có yếu tố chủ quan).',
          accent: 'main',
        },
      ],
      summaryJp:
        'ニュースは、{何|なに}を{報道|ほうどう}するかしないかを{決|き}める{段階|だんかい}で、すでに{報道|ほうどう}する{側|がわ}の「{感情|かんじょう}や{好|す}き{嫌|きら}い」（＝{主観|しゅかん}）が{入|はい}っており、{客観的|きゃっかんてき}ではない。',
      summaryVi:
        'Ngay từ giai đoạn chọn lọc xem đưa tin gì hay không đưa tin gì, tin tức đã chịu ảnh hưởng bởi "cảm xúc, yêu ghét" (= tính chủ quan) của phía báo đài, chứ không còn khách quan nữa.',
      readingTipsVi: [
        'Cụm phủ định 「もう客観的などというレベルではない」 (không còn ở mức khách quan nữa) kết hợp với câu trước 「主観＝客観の反対」 sẽ suy ra trực tiếp: 「主観が入っている」 (đã có tính chủ quan chen vào).',
        'Tránh bẫy đạo đức hóa/đề xuất (đáp án 3 dùng 「～べきだ」, đáp án 4 dùng 「～すればよい」) khi bài đọc chỉ phân tích thực tế.',
      ],
      vocabNotes: [
        {
          term: '客観的（な）',
          reading: 'きゃっかんてき',
          type: 'vocab',
          meaningVi: 'khách quan (trái nghĩa: 主観的 しゅかんてき)',
        },
        {
          term: '基準',
          reading: 'きじゅん',
          type: 'vocab',
          meaningVi: 'tiêu chuẩn, chuẩn mực',
        },
        {
          term: 'たまたま',
          type: 'vocab',
          meaningVi: 'tình cờ, ngẫu nhiên',
        },
        {
          term: '担当する',
          reading: 'たんとうする',
          type: 'vocab',
          meaningVi: 'phụ trách, đảm nhiệm',
        },
        {
          term: '報道する',
          reading: 'ほうどうする',
          type: 'vocab',
          meaningVi: 'đưa tin, tường thuật (báo chí, truyền hình)',
        },
        {
          term: '段階',
          reading: 'だんかい',
          type: 'vocab',
          meaningVi: 'giai đoạn, bước, khâu',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s2-pr7-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['s2-pr7-p1-s2', 's2-pr7-p1-s4'],
          explanationVi:
            'Sau 「つまり」, tác giả kết luận rằng ngay ở khâu chọn lọc xem nên đưa tin gì (内容を選択する時点), tin tức đã không còn khách quan — tức là đã chứa đựng tính chủ quan (主観) của bên đưa tin. Đáp án 1 là chính xác.',
          options: [
            {
              key: '1',
              text: 'ニュースは、その{内容|ないよう}を{選択|せんたく}する{時点|じてん}から{報道|ほうどう}する{側|がわ}の{主観|しゅかん}が{入|はい}っている。',
              meaningVi: 'Tin tức ngay từ thời điểm lựa chọn nội dung đã có sự chủ quan của phía đưa tin.',
              noteVi: 'Đúng: Khớp chính xác câu kết luận sau 「つまり」 kết hợp với phép diễn giải 「感情や好き嫌い＝主観」.',
            },
            {
              key: '2',
              text: 'ニュースの{価値|かち}は、それが{客観的|きゃっかんてき}であるかどうかによって{決|き}まる。',
              meaningVi: 'Giá trị của tin tức được quyết định bởi việc nó có khách quan hay không.',
              noteVi: 'Sai ngược nghĩa: Câu 1 nói rõ không chỉ dựa trên yếu tố khách quan (客観的な基準やデータだけではなく).',
            },
            {
              key: '3',
              text: 'ニュースの{担当者|たんとうしゃ}は、{自分|じぶん}の{感情|かんじょう}や{好|す}き{嫌|きら}いに{気|き}をつけるべきだ。',
              meaningVi: 'Người phụ trách tin tức nên cẩn trọng với cảm xúc và sự yêu ghét của bản thân.',
              noteVi: 'Sai (suy diễn): Bài đọc không hề viết lời khuyên 「気をつけるべきだ」.',
            },
            {
              key: '4',
              text: 'ニュースは、{客観的|きゃっかんてき}な{基準|きじゅん}を{気|き}にせず、{主観的|しゅかんてき}に{報道|ほうどう}すればよい。',
              meaningVi: 'Tin tức không cần để ý tiêu chuẩn khách quan mà cứ đưa tin một cách chủ quan là được.',
              noteVi: 'Sai: Tác giả chỉ nêu thực tế chứ không đề xuất hãy đưa tin chủ quan.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s2-pr8',
      badge: '練習 8',
      titleVi: 'Tự do và sự va chạm giữa cái "ích kỷ" của mỗi người (鷲田小彌太)',
      sourceCitation: '鷲田小彌太『考えることが苦手な人たちへ 10代からのプチ哲学のすすめ』こう書房',
      strategyTipJp:
        '「『{自由|じゆう}』とは『{自分勝手|じぶんかって}』」という{言|い}い{換|か}えと、{最後|さいご}の「やっかいだ」という{結論|けつろん}を{押|お}さえよう。',
      strategyTipVi:
        'Chú ý phép diễn giải ngay câu 2: 「自由」＝「自分勝手」 (tự do = làm theo ý mình/ích kỷ) và câu kết luận chốt lại ở cuối bài 「やっかいだ」 (rắc rối/phiền phức = 大変だ).',
      keywordsJp: ['「{自由|じゆう}」', '「{自分勝手|じぶんかって}」', '{衝突|しょうとつ}', 'やっかいだ'],
      themeVi: 'Ai cũng thích tự do, nhưng khi ai cũng hành động theo ý mình thì sẽ xung đột với người khác nên rất phiền phức',
      paragraphs: [
        {
          id: 's2-pr8-p1',
          sentences: [
            {
              id: 's2-pr8-p1-s1',
              jp: '{人間|にんげん}は{何|なん}であれ、{自由|じゆう}が{好|す}きです。',
              vi: 'Con người dù là chuyện gì đi nữa cũng đều thích sự tự do.',
              roleTag: 'Mở đầu',
            },
            {
              id: 's2-pr8-p1-s2',
              jp: '「{自由|じゆう}」とは「{自分勝手|じぶんかって}」と{考|かんが}えてもらってもいいでしょう。',
              vi: 'Bạn có thể hiểu "tự do" chính là "làm theo ý riêng của mình (ích kỷ)" cũng được.',
              roleTag: 'Diễn giải (自由＝自分勝手)',
            },
            {
              id: 's2-pr8-p1-s3',
              jp: '{人間|にんげん}は{自分勝手|じぶんかって}を{好|この}みます。',
              vi: 'Con người ưa thích việc được làm theo ý riêng của mình.',
            },
            {
              id: 's2-pr8-p1-s4',
              jp: 'だが、{他人|たにん}の{勝手|かって}になることを{嫌|きら}います。',
              vi: 'Thế nhưng, họ lại ghét bị phụ thuộc vào ý muốn tùy tiện của người khác.',
              roleTag: 'Nghịch tiếp (だが)',
            },
            {
              id: 's2-pr8-p1-s5',
              jp: '{憎|にく}みます。',
              vi: 'Thậm chí căm ghét điều đó.',
            },
            {
              id: 's2-pr8-p1-s6',
              jp: '{誰|だれ}もが{自分勝手|じぶんかって}に{振|ふ}る{舞|ま}おうとすると、{他人|たにん}の{勝手|かって}と{衝突|しょうとつ}します。',
              vi: 'Khi ai cũng muốn hành xử theo ý riêng của mình, thì sẽ va chạm với sự tùy ý của người khác.',
              roleTag: 'Hệ quả xung đột',
            },
            {
              id: 's2-pr8-p1-s7',
              jp: '{自分|じぶん}の{勝手|かって}を{通|とお}そうとすると、{他人|たにん}の{勝手|かって}を{押|お}しとどめなければなりません。',
              vi: 'Nếu muốn ép cho bằng được ý muốn của mình thì phải chặn đứng ý muốn của người khác lại.',
            },
            {
              id: 's2-pr8-p1-s8',
              jp: 'またどんなに{自分|じぶん}の{勝手|かって}を{押|お}し{通|とお}そうとしても、{相手|あいて}のほうが{強力|きょうりょく}ならば、{相手|あいて}の{勝手|かって}に{押|お}さえ{込|こ}まれてしまうことになります。',
              vi: 'Hơn nữa, dù có cố áp đặt ý muốn của bản thân đến đâu đi nữa, nếu đối phương mạnh hơn thì ta lại bị ý muốn của đối phương đè bẹp.',
            },
            {
              id: 's2-pr8-p1-s9',
              jp: '「{自由|じゆう}」になろうと{思|おも}うと、やっかいだということがわかるでしょう。',
              vi: 'Chắc bạn đã hiểu rằng muốn trở nên "tự do" thì thật là rắc rối, phiền phức biết bao.',
              roleTag: 'Kết luận / Ý chính',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '言い換え',
          contentJp: '「{自由|じゆう}」 ＝ 「{自分勝手|じぶんかって}」（{他人|たにん}のことは{考|かんが}えず、{自分|じぶん}の{思|おも}いどおりに{行動|こうどう}すること）',
          contentVi: '"Tự do" ＝ "Ích kỷ / làm theo ý mình".',
          accent: 'neutral',
        },
        {
          label: '衝突（だが）',
          contentJp: '{誰|だれ}もが{自分勝手|じぶんかって}に{振|ふ}る{舞|ま}おうとすると、{他人|たにん}の{勝手|かって}と{衝突|しょうとつ}する。',
          contentVi: 'Ai cũng thích tự do, nhưng nếu ai cũng làm theo ý mình thì sẽ xung đột với người khác.',
          accent: 'contrast',
        },
        {
          label: '結論',
          contentJp: '「{自由|じゆう}」になろうと{思|おも}うと、やっかいだ（＝{大変|たいへん}だ）。',
          contentVi: 'Kết luận: Muốn có tự do thì rất phiền phức / vất vả (やっかいだ＝大変だ).',
          accent: 'main',
        },
      ],
      summaryJp:
        '{人間|にんげん}は{皆|みな}「{自由|じゆう}」（＝{自分勝手|じぶんかって}）を{好|この}むが、{誰|だれ}もが{自分勝手|じぶんかって}に{振|ふ}る{舞|ま}えば{他人|たにん}と{衝突|しょうとつ}してしまうため、{自由|じゆう}になろうとするのはやっかい（＝{大変|たいへん}）だ。',
      summaryVi:
        'Ai cũng thích "tự do" (= làm theo ý riêng), nhưng nếu ai cũng hành động theo ý riêng thì sẽ va chạm với người khác, nên muốn trở nên tự do là chuyện rất rắc rối và vất vả.',
      readingTipsVi: [
        'Câu kết luận dùng tính từ 「やっかいだ」 (rắc rối, phiền toái) và ở đáp án đúng (câu 4) đã được diễn giải lại thành 「大変だ」 (vất vả, khó khăn).',
        'Đừng bị lừa bởi các câu mang tính đạo đức như đáp án 1 (「自分勝手な行動はやめなければならない」 — bài đọc không hề bảo phải từ bỏ hành động ích kỷ).',
      ],
      vocabNotes: [
        {
          term: '自分勝手',
          reading: 'じぶんかって',
          type: 'vocab',
          meaningVi: 'ích kỷ, chỉ làm theo ý mình mà không nghĩ đến người khác (chú thích 1 trong sách)',
        },
        {
          term: '振る舞う',
          reading: 'ふるまう',
          type: 'vocab',
          meaningVi: 'cư xử, hành xử',
        },
        {
          term: '衝突する',
          reading: 'しょうとつする',
          type: 'vocab',
          meaningVi: 'va chạm, xung đột',
        },
        {
          term: '押し通す',
          reading: 'おしとおす',
          type: 'vocab',
          meaningVi: 'khăng khăng làm cho bằng được, áp đặt ý kiến đến cùng',
        },
        {
          term: '押さえ込む',
          reading: 'おさえこむ',
          type: 'vocab',
          meaningVi: 'đè bẹp, kiềm chế, khống chế',
        },
        {
          term: 'やっかい（な）',
          type: 'vocab',
          meaningVi: 'phiền phức, rắc rối, nan giải',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s2-pr8-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['s2-pr8-p1-s1', 's2-pr8-p1-s6', 's2-pr8-p1-s9'],
          explanationVi:
            'Tác giả giải thích: con người ai cũng thích tự do (= 自分勝手), nhưng khi ai cũng làm theo ý mình sẽ xung đột với người khác (他人の勝手と衝突する), vì vậy muốn tự do là chuyện rất phiền phức (やっかいだ＝大変だ). Đáp án 4 tóm gọn chính xác ý này.',
          options: [
            {
              key: '1',
              text: '{人|ひと}は{皆|みな}{自由|じゆう}になりたいと{考|かんが}えるが、{自分勝手|じぶんかって}な{行動|こうどう}はやめなければならない。',
              meaningVi: 'Ai cũng muốn tự do, nhưng phải từ bỏ những hành động ích kỷ.',
              noteVi: 'Sai (suy diễn đạo đức): Tác giả không hề khuyên 「やめなければならない」.',
            },
            {
              key: '2',
              text: '{人|ひと}は{何|なに}かをさせられるのは{嫌|いや}だが、{完全|かんぜん}に{自由|じゆう}になることを{好|この}むわけでもない。',
              meaningVi: 'Con người ghét bị ép làm gì đó, nhưng cũng không hẳn thích được hoàn toàn tự do.',
              noteVi: 'Sai: Bài đọc khẳng định rõ con người thích tự do (自由が好きです), không hề nói họ không thích tự do hoàn toàn.',
            },
            {
              key: '3',
              text: '{人|ひと}が{各人|かくじん}の{自由|じゆう}を{勝|か}ち{取|と}るためには、ほかの{人|ひと}と{衝突|しょうとつ}することが{重要|じゅうよう}である。',
              meaningVi: 'Để mỗi người giành lấy tự do cho mình thì việc xung đột với người khác là quan trọng.',
              noteVi: 'Sai: Bài đọc không hề chủ trương tầm quan trọng của sự xung đột.',
            },
            {
              key: '4',
              text: '{人|ひと}は{皆|みな}{自由|じゆう}になりたいと{考|かんが}えるが、{他人|たにん}と{衝突|しょうとつ}するので{大変|たいへん}だ。',
              meaningVi: 'Ai cũng muốn được tự do, nhưng vì sẽ xung đột với người khác nên rất vất vả/rắc rối.',
              noteVi: 'Đúng: Diễn giải chính xác toàn bộ mạch lập luận và câu kết 「やっかいだ」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s2-pr9',
      badge: '練習 9',
      titleVi: 'Làm thế nào để trông như "người có năng lực"? (和田秀樹 — Wada Hideki)',
      sourceCitation: '和田秀樹『趣味・教養を「武器」に変える 和田秀樹の“最終最強”知的生産術』毎日新聞社',
      strategyTipJp:
        '「できる{人|ひと}と{思|おも}わせる」＝「できる{人|ひと}に{見|み}える」という{言|い}い{換|か}えと、{第|だい}3{段落|だんらく}の「だから、～」の{結論|けつろん}に{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Chú ý cấu trúc 「～というのは（lý do）…だから（kết luận）」 và phép diễn giải 「自分の長所を前面に出す」＝「長所を目立つようにする」＝「自分の長所を周りの人によくわかるようにする」.',
      keywordsJp: ['できる{人|ひと}', '{長所|ちょうしょ}', '{欠点|けってん}', '{前面|ぜんめん}に{出|だ}す'],
      themeVi: 'Muốn được đánh giá là người giỏi giang, hãy làm nổi bật điểm mạnh của mình thay vì cố giấu khuyết điểm',
      paragraphs: [
        {
          id: 's2-pr9-p1',
          sentences: [
            {
              id: 's2-pr9-p1-s1',
              jp: 'できる{人|ひと}と{思|おも}わせるためには{下準備|したじゅんび}が{必要|ひつよう}である。',
              vi: 'Để khiến người khác nghĩ mình là người có năng lực, cần phải có sự chuẩn bị trước.',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 's2-pr9-p1-s2',
              jp: 'しかし、{実|じつ}は{最大|さいだい}の{下準備|したじゅんび}は、{何|なん}といっても「{自分|じぶん}を{知|し}る」ことである。',
              vi: 'Thế nhưng, thực ra sự chuẩn bị lớn nhất, nói gì thì nói, chính là "hiểu rõ bản thân mình".',
              roleTag: 'Trọng tâm 1 (しかし)',
            },
          ],
        },
        {
          id: 's2-pr9-p2',
          sentences: [
            {
              id: 's2-pr9-p2-s1',
              jp: 'というのは、できないものをできるように{見|み}せるのはかなり{難|むずか}しいが、{自分|じぶん}の{長所|ちょうしょ}を{前面|ぜんめん}に{出|だ}せば、できるように{見|み}せるのはそう{難|むずか}しくないということがある。',
              vi: 'Bởi lẽ, làm cho thứ mình không làm được trông như làm được thì khá khó, nhưng nếu đưa điểm mạnh của bản thân ra phía trước thì khiến người khác thấy mình giỏi giang lại không khó đến thế.',
              roleTag: 'Đoạn 2: Lý do 1 (というのは)',
            },
            {
              id: 's2-pr9-p2-s2',
              jp: 'もう{一|ひと}つは、{人間|にんげん}というのは、よほど{嫌|きら}いな{相手|あいて}でない{限|かぎ}り、{相手|あいて}の{短所|たんしょ}より{長所|ちょうしょ}のほうに{目|め}が{行|い}くよう{出来|でき}ていることが、さまざまな{心理実験|しんりじっけん}で{明|あき}らかにされている。',
              vi: 'Một lý do nữa là qua nhiều thí nghiệm tâm lý, người ta đã chứng minh rằng trừ khi đối phương là người mình cực kỳ ghét, còn không thì con người vốn có xu hướng để mắt tới ưu điểm hơn là khuyết điểm của người khác.',
              roleTag: 'Lý do 2 (もう一つは)',
            },
            {
              id: 's2-pr9-p2-s3',
              jp: 'いわゆる「{隣|となり}の{芝生|しばふ}は{青|あお}い」{現象|げんしょう}である。',
              vi: 'Đó chính là hiện tượng mà người ta hay gọi là "đứng núi này trông núi nọ" (bãi cỏ nhà hàng xóm luôn xanh hơn).',
            },
          ],
        },
        {
          id: 's2-pr9-p3',
          sentences: [
            {
              id: 's2-pr9-p3-s1',
              jp: 'だから、{欠点|けってん}を{隠|かく}そうとするより、{長所|ちょうしょ}を{目立|めだ}つようにしたほうが、できる{人|ひと}に{見|み}えるのだ。',
              vi: 'Vì vậy, thay vì cố che giấu khuyết điểm, việc làm cho ưu điểm của mình trở nên nổi bật sẽ giúp ta trông giống một người tài giỏi hơn.',
              roleTag: 'Đoạn 3: Kết luận / Ý chính (だから)',
            },
            {
              id: 's2-pr9-p3-s2',
              jp: '{現実|げんじつ}に、{社会|しゃかい}のほうも、{欠点|けってん}のない{何|なん}でも{屋|や}のような{人間|にんげん}より、{多少|たしょう}{欠点|けってん}はあっても、{長所|ちょうしょ}の{抜|ぬ}きん{出|で}た{人間|にんげん}のほうを{重用|ちょうよう}するようになってきている。',
              vi: 'Trên thực tế, xã hội hiện nay cũng đang ngày càng trọng dụng những người tuy có chút khuyết điểm nhưng sở hữu ưu điểm vượt trội, hơn là kiểu người "cái gì cũng biết một chút" mà không có khuyết điểm.',
              roleTag: 'Củng cố thực tế',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '主張の導入（しかし）',
          contentJp: 'できる{人|ひと}と{思|おも}わせるための{最大|さいだい}の{下準備|したじゅんび}は「{自分|じぶん}を{知|し}る」こと。',
          contentVi: 'Bước chuẩn bị lớn nhất để trông giỏi giang là "hiểu rõ bản thân".',
          accent: 'neutral',
        },
        {
          label: '理由（というのは）',
          contentJp: '{長所|ちょうしょ}を{前面|ぜんめん}に{出|だ}すほうが{簡単|かんたん}＆{人|ひと}は{相手|あいて}の{長所|ちょうしょ}に{目|め}が{行|い}く。',
          contentVi: 'Vì đưa ưu điểm ra trước dễ hơn & tâm lý con người vốn hay chú ý đến ưu điểm của người khác.',
          accent: 'contrast',
        },
        {
          label: '結論・言い換え（だから）',
          contentJp: '{欠点|けってん}を{隠|かく}すより、{長所|ちょうしょ}を{目立|めだ}つようにした（＝{前面|ぜんめん}に{出|だ}した）ほうが、できる{人|ひと}に{見|み}える。',
          contentVi: 'Kết luận: Làm nổi bật ưu điểm (= đưa ưu điểm ra trước / cho người xung quanh thấy rõ) sẽ khiến mình được đánh giá là người có năng lực.',
          accent: 'main',
        },
      ],
      summaryJp:
        'できる{人|ひと}と{思|おも}わせる（＝できる{人|ひと}に{見|み}える）ためには、{欠点|けってん}を{隠|かく}すより、{自分|じぶん}の{長所|ちょうしょ}を{前面|ぜんめん}に{出|だ}して{目立|めだ}つようにするほうがよい。',
      summaryVi:
        'Để được người khác nghĩ là người có năng lực (= trông giỏi giang), thay vì cố che giấu khuyết điểm, hãy đưa ưu điểm của mình ra phía trước cho mọi người xung quanh thấy rõ.',
      readingTipsVi: [
        'Chuỗi diễn giải (言い換え) xuyên suốt bài: 「自分の長所を前面に出す」 ＝ 「長所を目立つようにする」 ＝ 「自分の長所を周りの人によくわかるようにする」(đáp án 4).',
        'Chú ý từ nối 「だから」 ở đầu đoạn 3 — câu ngay sau 「だから」 thường tóm lược trọn vẹn luận điểm tác giả muốn khẳng định.',
      ],
      vocabNotes: [
        {
          term: '下準備',
          reading: 'したじゅんび',
          type: 'vocab',
          meaningVi: 'sự chuẩn bị trước, khâu chuẩn bị nền tảng',
        },
        {
          term: '前面に出す',
          reading: 'ぜんめんにだす',
          type: 'expression',
          meaningVi: 'đưa ra phía trước, nhấn mạnh cho thấy rõ',
        },
        {
          term: '～ない限り',
          reading: '～ないかぎり',
          type: 'grammar',
          meaningVi: 'trừ khi ~, nếu không ~ thì (N2)',
        },
        {
          term: '隣の芝生は青い',
          reading: 'となりのしばふはあおい',
          type: 'expression',
          meaningVi: 'bãi cỏ nhà hàng xóm luôn xanh hơn (thành ngữ: hay thấy ưu điểm/cái tốt của người khác)',
        },
        {
          term: '抜きん出る',
          reading: 'ぬきんでる',
          type: 'vocab',
          meaningVi: 'vượt trội, nổi bật hẳn lên so với xung quanh',
        },
        {
          term: '重用する',
          reading: 'ちょうようする',
          type: 'vocab',
          meaningVi: 'trọng dụng, đề cao và tin dùng',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s2-pr9-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['s2-pr9-p2-s1', 's2-pr9-p3-s1'],
          explanationVi:
            'Câu kết luận ở đoạn 3 「だから、欠点を隠そうとするより、長所を目立つようにしたほうが、できる人に見えるのだ」 khớp chính xác với đáp án 4 (diễn giải 「長所を目立つようにする」 thành 「自分の長所を周りの人によくわかるようにする」).',
          options: [
            {
              key: '1',
              text: '{自分|じぶん}をよく{分析|ぶんせき}し、{欠点|けってん}が{目立|めだ}たないようにすれば、{他人|たにん}からできる{人|ひと}と{思|おも}われる。',
              meaningVi: 'Nếu phân tích kỹ bản thân và làm cho khuyết điểm không bị lộ ra thì sẽ được người khác nghĩ là người giỏi.',
              noteVi: 'Sai ngược ý: Bài đọc bảo đừng cố giấu khuyết điểm (欠点を隠そうとするより), mà hãy làm nổi bật ưu điểm.',
            },
            {
              key: '2',
              text: '{周囲|しゅうい}の{人|ひと}に{自分|じぶん}の{長所|ちょうしょ}も{短所|たんしょ}も{理解|りかい}してもらえば、できる{人|ひと}と{思|おも}ってもらえる。',
              meaningVi: 'Nếu để người xung quanh hiểu cả ưu điểm lẫn nhược điểm của mình thì sẽ được đánh giá là người giỏi.',
              noteVi: 'Sai: Bài đọc không hề nói cần người xung quanh hiểu cả nhược điểm (短所).',
            },
            {
              key: '3',
              text: 'できる{人|ひと}と{思|おも}われるには、{何|なに}かをするとき、{十分|じゅうぶん}に{準備|じゅんび}し、{欠点|けってん}を{補|おぎな}う{必要|ひつよう}がある。',
              meaningVi: 'Để được nghĩ là người giỏi, khi làm gì cũng cần chuẩn bị kỹ và bù đắp khuyết điểm.',
              noteVi: 'Sai: Tuy có nói cần chuẩn bị, nhưng hoàn toàn không nói phải "bù đắp khuyết điểm (欠点を補う)".',
            },
            {
              key: '4',
              text: 'できる{人|ひと}と{思|おも}われるには、{自分|じぶん}の{長所|ちょうしょ}を{周|まわ}りの{人|ひと}によくわかるようにするのがよい。',
              meaningVi: 'Để được nghĩ là người có năng lực, tốt nhất là hãy làm cho mọi người xung quanh thấy rõ ưu điểm của mình.',
              noteVi: 'Đúng: Diễn giải lại chính xác 「長所を前面に出す／目立つようにする」.',
            },
          ],
        },
      ],
    },
  ],
};
