import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart03Mock: ReadingUnit = {
  id: 'shinkanzen-dokkai-p3-mock',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}3{部|ぶ} {模擬試験|もぎしけん}（{問題|もんだい}1～11）',
  titleVi: 'Phần 3 · Đề thi thử hoàn chỉnh (問題 1–11 · 21 câu hỏi)',
  subtitle:
    'Trọn bộ 11 bài đọc hiểu mô phỏng đề thi JLPT N2 (Đoản văn 1–5 · Trung văn 6–8 · Tổng hợp A/B 9 · Trường văn 10 · Tìm kiếm thông tin 11) kèm furigana đầy đủ, dịch từng câu, sơ đồ cấu trúc & giải thích theo đáp án chuẩn',
  sourcePages: 'Sách tr. 181–197 (PDF tr. 183–199) · Đáp án tr. 32–39 (PDF tr. 231–238)',
  introNoteJp:
    '{第|だい}1{部|ぶ}・{第|だい}2{部|ぶ}で{学|まな}んだ{読解|どっかい}スキルを{使|つか}って、JLPT N2{形式|けいしき}の{模擬試験|もぎしけん}（{全|ぜん}11{問|もん}・21{設問|せつもん}）に{挑戦|ちょうせん}しよう。',
  introNoteVi:
    'Vận dụng toàn bộ kỹ năng đọc hiểu đã học ở Phần 1 & Phần 2 để chinh phục Đề thi thử chuẩn JLPT N2 gồm 11 bài (21 câu hỏi): 5 đoản văn (問題1–5), 3 trung văn (問題6–8), 1 bài tổng hợp đối chiếu A/B (問題9), 1 trường văn (問題10) và 1 bài tìm kiếm thông tin (問題11).',
  passages: [
    // =========================================================================
    // 問題 1 (Đoản văn 1 - Câu 1)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m1',
      badge: '問題 1 · Đoản văn',
      titleVi: 'Người hết lòng vì công việc (仕事人間)',
      sourceCitation: '三宮麻由子『目を閉じて心開いて』岩波書店',
      strategyTipJp:
        '{筆者が|ひっしゃが}{最|もっと}も{言|い}いたいことを{探|さが}すときは、「けれど」「しかし」の{後|あと}にある{主張表現|しゅちょうひょうげん}（～ではないだろうか、～かもしれないではないか）に{注目|ちゅうもく}する。',
      strategyTipVi:
        'Khi tìm ý chính tác giả muốn nói, hãy chú ý phần sau từ nối nghịch tiếp 「けれど」 và các mẫu câu khẳng định quan điểm như 「～ではないだろうか」「～かもしれないではないか」.',
      keywordsJp: ['{仕事人間|しごとにんげん}', '{船長|せんちょう}', '{会社|かいしゃ}', '{素直|すなお}で{幸|しあわ}せ'],
      themeVi: 'Cách nhìn tích cực về người sống hết mình vì công việc ở công ty',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m1-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m1-p1-s1',
              jp: '{仕事人間|しごとにんげん}という{言葉|ことば}は、{人生|じんせい}を{会社|かいしゃ}にささげてしまい、{定年後|ていねんご}に{何|なに}もできないようでは{困|こま}るという{意味|いみ}で{使|つか}われることが{多|おお}い。',
              vi: 'Từ "người cuồng công việc (shigoto ningen)" thường được dùng với hàm ý tiêu cực rằng: nếu dâng hiến cả cuộc đời cho công ty rồi sau khi nghỉ hưu chẳng làm được gì thì thật đáng lo.',
              roleTag: 'Cách hiểu thông thường',
            },
            {
              id: 'dokkai-p3-mock-m1-p1-s2',
              jp: '{確|たし}かに{人間|にんげん}として、{会社|かいしゃ}での{仕事|しごと}だけしかできないというのはある{意味|いみ}でさみしいことかもしれない。',
              vi: 'Quả thật, xét trên một góc độ nào đó, với tư cách một con người mà chỉ biết mỗi công việc ở công ty thì có lẽ cũng hơi cô đơn, buồn tẻ.',
              roleTag: 'Nhượng bộ (確かに～かもしれない)',
            },
            {
              id: 'dokkai-p3-mock-m1-p1-s3',
              jp: 'けれど、{私|わたし}はそうとばかりも{言|い}えない{気|き}がする。',
              vi: 'Thế nhưng, tôi cảm thấy cũng không hẳn chỉ có thể nói như vậy.',
              roleTag: 'Đảo chiều quan điểm (けれど)',
            },
            {
              id: 'dokkai-p3-mock-m1-p1-s4',
              jp: 'もしその{人|ひと}が、たとえば{船長|せんちょう}が{船|ふね}とともに{沈没|ちんぼつ}したいと{思|おも}うように{会社|かいしゃ}とともに{生|い}きたいと{思|おも}うなら、それはそれで{素晴|すば}らしいことではないだろうか。',
              vi: 'Nếu người đó muốn sống chết cùng công ty, ví dụ như vị thuyền trưởng muốn chìm cùng con tàu của mình, thì điều đó chẳng phải cũng rất tuyệt vời hay sao?',
              roleTag: 'Chủ trương 1 (～ではないだろうか)',
            },
            {
              id: 'dokkai-p3-mock-m1-p1-s5',
              jp: '{一生|いっしょう}{目標|もくひょう}がみつからず、「{合|あ}わない」「{向|む}かない」と{繰|く}り{返|かえ}すよりも、ずっと{素直|すなお}で{幸|しあわ}せと{言|い}えるかもしれないではないか。',
              vi: 'So với việc cả đời không tìm thấy mục tiêu, cứ lặp đi lặp lại điệp khúc "không hợp", "không có năng khiếu", thì chẳng phải như thế có thể gọi là thuần khiết và hạnh phúc hơn nhiều hay sao?',
              roleTag: 'Chủ trương 2 / Kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '一般の見方（通念）',
          contentJp: '{仕事人間|しごとにんげん}＝{定年後|ていねんご}に{何|なに}もできなくて{困|こま}る、さみしいことかもしれない。',
          contentVi: 'Quan niệm chung: chỉ biết công việc thì về hưu sẽ khó khăn, hơi đáng buồn.',
          accent: 'neutral',
        },
        {
          label: '筆者の転換（けれど）',
          contentJp: 'そうとばかりも{言|い}えない。{会社|かいしゃ}とともに{生|い}きたいと{思|おも}うなら{素晴|すば}らしい。',
          contentVi: 'Chuyển hướng: Không hẳn vậy. Nếu thực tâm muốn sống cùng công ty thì rất tuyệt vời.',
          accent: 'contrast',
        },
        {
          label: '結論（主張）',
          contentJp: '{目標|もくひょう}がなく「{合|あ}わない」と{言|い}うより、ずっと{素直|すなお}で{幸|しあわ}せと{言|い}える。',
          contentVi: 'Kết luận: Cống hiến hết mình cho công ty cũng là một cuộc đời thuần khiết và hạnh phúc.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{人生|じんせい}を{会社|かいしゃ}にささげる{仕事人間|しごとにんげん}を{否定|ひてい}する{意見|いけん}も{多|おお}いが、{本心|ほんしん}から{会社|かいしゃ}とともに{生|い}きたいと{思|おも}うなら、それは{素晴|すば}らしく{幸|しあわ}せな{人生|じんせい}だと{筆者|ひっしゃ}は{述|の}べている。',
      summaryVi:
        'Dù nhiều người cho rằng chỉ biết công việc ở công ty là đáng lo hay buồn tẻ, tác giả khẳng định nếu người đó thật lòng muốn sống cùng công ty thì đó cũng là một cuộc đời tuyệt vời và hạnh phúc.',
      readingTipsVi: [
        'Mẫu 「確かに～かもしれない。けれど、…」 là cấu trúc nhượng bộ rồi bác bỏ rất quen thuộc trong JLPT N2.',
        'Chú ý phép ẩn dụ: 船長 (thuyền trưởng) = người đó; 船 (con tàu) = công ty. Tác giả không so sánh hai thứ hơn kém nhau mà dùng làm ví dụ tương đồng.',
      ],
      vocabNotes: [
        {
          term: 'ささげる（捧げる）',
          reading: 'ささげる',
          type: 'vocab',
          meaningVi: 'dâng hiến, cống hiến (cuộc đời, thời gian cho cái gì)',
        },
        {
          term: '定年後',
          reading: 'ていねんご',
          type: 'vocab',
          meaningVi: 'sau khi nghỉ hưu (đến tuổi về hưu)',
        },
        {
          term: '沈没する',
          reading: 'ちんぼつする',
          type: 'vocab',
          meaningVi: 'chìm đắm (tàu thuyền bị đắm)',
        },
        {
          term: '～とばかりも言えない',
          reading: '～とばかりもいえない',
          type: 'grammar',
          meaningVi: 'cũng không thể chỉ nói là ~ (không hẳn hoàn toàn như vậy)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m1-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['dokkai-p3-mock-m1-p1-s4', 'dokkai-p3-mock-m1-p1-s5'],
          explanationVi:
            'Tác giả dùng câu hỏi tu từ ở hai câu cuối: nếu người đó muốn sống cùng công ty như thuyền trưởng gắn bó với con tàu thì đó là điều tuyệt vời và có thể nói là hạnh phúc hơn người cả đời không tìm ra mục tiêu. Do đó đáp án 4 là chính xác.',
          options: [
            {
              key: '1',
              text: '{仕事|しごと}しかできない{人生|じんせい}というのは{困|こま}るし、さみしいが、しかたないことである。',
              meaningVi: 'Cuộc đời chỉ biết mỗi công việc thì đáng lo và buồn tẻ, nhưng đành chịu thôi.',
              noteVi: 'Sai: Việc chỉ biết làm việc đáng lo là quan niệm chung ở câu 1, không phải ý kiến tác giả.',
            },
            {
              key: '2',
              text: '{目標|もくひょう}を{見|み}つけ、{自分|じぶん}の{時間|じかん}を{会社|かいしゃ}のために{使|つか}うのが、{最|もっと}も{幸|しあわ}せな{人生|じんせい}だ。',
              meaningVi: 'Tìm ra mục tiêu và dùng thời gian của bản thân cho công ty là cuộc đời hạnh phúc nhất.',
              noteVi: 'Sai: Bài không nói dùng thời gian cho công ty là "hạnh phúc nhất" (bẫy cực đoan 最も).',
            },
            {
              key: '3',
              text: '{船|ふね}の{船長|せんちょう}が{船|ふね}とともに{生|い}きるのは、{会社|かいしゃ}での{仕事|しごと}だけの{人生|じんせい}より{素晴|すば}らしい。',
              meaningVi: 'Việc thuyền trưởng sống cùng con tàu tuyệt vời hơn cuộc đời chỉ có công việc ở công ty.',
              noteVi: 'Sai: Thuyền trưởng và con tàu chỉ là phép ví dụ ẩn dụ, không phải để so sánh hơn kém với nhân viên công ty.',
            },
            {
              key: '4',
              text: 'すべてのものの{中|なか}で{会社|かいしゃ}の{仕事|しごと}を{一番|いちばん}に{考|かんが}えて{生|い}きるのも{幸福|こうふく}な{人生|じんせい}と{言|い}える。',
              meaningVi: 'Sống mà coi trọng công việc ở công ty nhất trong mọi thứ cũng có thể nói là một cuộc đời hạnh phúc.',
              noteVi: 'Đúng: Khớp với ý "sống cùng công ty là tuyệt vời và có thể gọi là hạnh phúc" của tác giả.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 2 (Đoản văn 2 - Câu 2)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m2',
      badge: '問題 2 · Đoản văn',
      titleVi: 'Niềm vui khi ở trong trạng thái mang vấn đề (問題を抱えた状態)',
      sourceCitation: '山本貴光、吉川浩満『問題がモンダイなのだ』筑摩書房',
      strategyTipJp:
        '「{問題|もんだい}を{抱|かか}えた{状態|じょうたい}」とはどんなことか、「なにかものを{作|つく}っているとき」の{例|れい}を{通|とお}して{述|の}べている。{最後|さいご}の{文|ぶん}に{筆者の|ひっしゃの}{主張|しゅちょう}がまとまっている。',
      strategyTipVi:
        'Bài giải thích "trạng thái mang vấn đề" thông qua ví dụ "khi đang sáng tạo/làm một thứ gì đó". Ý chính nằm gọn ở câu mở đầu và câu kết.',
      keywordsJp: ['{問題|もんだい}を{抱|かか}えた{状態|じょうたい}', '{夢中|むちゅう}', '{解決|かいけつ}されずに', '{楽|たの}しんでいる'],
      themeVi: 'Con người thực ra tận hưởng trạng thái đang say mê suy nghĩ về vấn đề chưa giải quyết xong',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m2-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m2-p1-s1',
              jp: '{問題|もんだい}を{抱|かか}えた{状態|じょうたい}は、なにも{苦|くる}しいことばかりではない。',
              vi: 'Trạng thái mang theo một vấn đề không phải lúc nào cũng chỉ toàn là điều khổ sở.',
              roleTag: 'Mở bài / Luận điểm chính',
            },
            {
              id: 'dokkai-p3-mock-m2-p1-s2',
              jp: 'たとえば、なにかものを{作|つく}っているときのことを{考|かんが}えてみよう。',
              vi: 'Ví dụ, hãy thử nghĩ về lúc chúng ta đang làm ra một thứ gì đó.',
              roleTag: 'Dẫn ví dụ',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m2-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m2-p2-s1',
              jp: '{小説|しょうせつ}でもマンガでも{音楽|おんがく}でもゲームでも{椅子|いす}でも、なにかを{作|つく}っている{最中|さいちゅう}には、なにをしていても{作|つく}っているもののことを{考|かんが}えたりすることがある。',
              vi: 'Dù là tiểu thuyết, truyện tranh, âm nhạc, game hay một chiếc ghế, trong lúc đang làm ra thứ gì đó, dù có đang làm việc gì khác thì đôi khi ta vẫn nghĩ về thứ mình đang làm.',
              roleTag: 'Minh họa cụ thể',
            },
            {
              id: 'dokkai-p3-mock-m2-p2-s2',
              jp: '「あそこはどういうふうにしよう」とか「ここはもっと{改良|かいりょう}の{余地|よち}がある」だなんて、そのものに{夢中|むちゅう}になっているとき、{人|ひと}は{問題|もんだい}が{解決|かいけつ}されずに{問題|もんだい}としてとどまっている{状態|じょうたい}を{楽|たの}しんでいる。',
              vi: '"Chỗ kia nên làm thế nào nhỉ" hay "Chỗ này vẫn còn chỗ để cải tiến thêm đấy", khi đang say mê vào thứ đó như vậy, con người đang tận hưởng chính cái trạng thái mà vấn đề vẫn chưa được giải quyết, vẫn còn nguyên là một vấn đề.',
              roleTag: 'Kết luận / Ý chính',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '主張（第1段落）',
          contentJp: '{問題|もんだい}を{抱|かか}えた{状態|じょうたい}は、{苦|くる}しいことばかりではない。',
          contentVi: 'Trạng thái có vấn đề không chỉ toàn khổ sở.',
          accent: 'neutral',
        },
        {
          label: '具体例（第2段落）',
          contentJp: 'ものを{作|つく}っている{最中|さいちゅう}、「どうしよう」「{改良|かいりょう}の{余地|よち}がある」と{夢中|むちゅう}になる。',
          contentVi: 'Khi đang sáng tác/làm đồ, ta say mê nghĩ cách làm, cách cải tiến.',
          accent: 'contrast',
        },
        {
          label: '結論',
          contentJp: '{人|ひと}は{問題|もんだい}が{解決|かいけつ}されずに{問題|もんだい}としてとどまっている{状態|じょうたい}を{楽|たの}しんでいる。',
          contentVi: 'Con người đang tận hưởng trạng thái vấn đề chưa giải quyết xong mà vẫn còn ở đó.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{人|ひと}は{問題|もんだい}を{抱|かか}えた{状態|じょうたい}を{苦|くる}しいと{思|おも}うだけではなく、ものづくりの{最中|さいちゅう}のように{夢中|むちゅう}になって{考|かんが}えている{状態|じょうたい}そのものを{楽|たの}しんでいる。',
      summaryVi:
        'Con người không chỉ thấy khổ sở khi gặp vấn đề, mà giống như khi đang làm ra một sản phẩm, họ tận hưởng chính trạng thái say mê suy nghĩ về vấn đề chưa được giải quyết đó.',
      readingTipsVi: [
        'Chú ý cụm 「解決されずに問題としてとどまっている状態を楽しんでいる」 — không phải tận hưởng lúc "đã giải quyết xong" hay lúc "hoàn thành".',
      ],
      vocabNotes: [
        {
          term: '～ばかりではない',
          type: 'grammar',
          meaningVi: 'không chỉ toàn là ~',
        },
        {
          term: '最中（に）',
          reading: 'さいちゅう（に）',
          type: 'vocab',
          meaningVi: 'đúng vào lúc đang ~ (giữa chừng)',
        },
        {
          term: '改良の余地',
          reading: 'かいりょうのよち',
          type: 'expression',
          meaningVi: 'chỗ còn có thể cải tiến thêm, dư địa cải thiện',
        },
        {
          term: 'とどまる（留まる）',
          reading: 'とどまる',
          type: 'vocab',
          meaningVi: 'dừng lại, lưu lại, giữ nguyên trạng thái',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m2-q2',
          number: 2,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['dokkai-p3-mock-m2-p1-s1', 'dokkai-p3-mock-m2-p2-s2'],
          explanationVi:
            'Câu cuối nêu rõ: khi say mê nghĩ cách làm hay cải tiến, con người đang tận hưởng trạng thái vấn đề vẫn chưa được giải quyết (tức tận hưởng việc say mê suy nghĩ về vấn đề). Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{問題|もんだい}を{考|かんが}えることに{夢中|むちゅう}になっているとき、{人|ひと}はその{状態|じょうたい}を{楽|たの}しんでいる。',
              meaningVi: 'Khi đang say mê suy nghĩ về vấn đề, con người đang tận hưởng trạng thái đó.',
              noteVi: 'Đúng: Tóm tắt chính xác câu mở đầu và câu kết luận của bài.',
            },
            {
              key: '2',
              text: '{人|ひと}は、{問題|もんだい}を{自分|じぶん}の{力|ちから}で{変|か}えたり、{改良|かいりょう}したりできたときに、{喜|よろこ}びを{感|かん}じる。',
              meaningVi: 'Con người cảm thấy vui sướng khi tự sức mình thay đổi hoặc cải tiến được vấn đề.',
              noteVi: 'Sai: Bài nói tận hưởng trạng thái đang say mê nghĩ cách cải tiến (khi vấn đề chưa giải quyết), không phải lúc "đã giải quyết/cải tiến được".',
            },
            {
              key: '3',
              text: '{人|ひと}は、なにかを{作|つく}っているとき、その{完成|かんせい}を{楽|たの}しみにして{取|と}り{組|く}んでいる。',
              meaningVi: 'Khi đang làm thứ gì đó, con người làm việc với niềm mong chờ sản phẩm hoàn thành.',
              noteVi: 'Sai: Không phải mong chờ sự hoàn thành, mà là tận hưởng trạng thái vấn đề chưa giải quyết.',
            },
            {
              key: '4',
              text: '{問題|もんだい}があっても、なにかほかに{夢中|むちゅう}になれることがあれば、{苦|くる}しいことが{減|へ}る。',
              meaningVi: 'Dù có vấn đề, nếu có việc khác để say mê thì nỗi khổ sẽ giảm bớt.',
              noteVi: 'Sai: Bài không hề nhắc đến việc "có việc khác để say mê".',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 3 (Đoản văn 3 - Câu 3)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m3',
      badge: '問題 3 · Đoản văn',
      titleVi: 'Cách sử dụng não bộ hiệu quả (脳と筋肉の疲労)',
      sourceCitation: '築山節『脳と気持ちの整理術 意欲・実行・解決力を高める』日本放送出版協会',
      strategyTipJp:
        '{対比|たいひ}（{体|からだ}の{疲|つか}れと{脳|のう}の{疲|つか}れ）に{注目|ちゅうもく}する。「{同|おな}じ{状態|じょうたい}で{同|おな}じようなことを{考|かんが}え{続|つづ}けると{疲|つか}れやすい」のだから、その{逆|ぎゃく}をすればよい。',
      strategyTipVi:
        'Chú ý phép so sánh tương đồng giữa mệt mỏi cơ thể và mệt mỏi não bộ. Vì "giữ nguyên trạng thái, nghĩ mãi một kiểu việc" dễ mệt, nên để dùng não hiệu quả cần làm ngược lại: thay đổi cách tiếp cận.',
      keywordsJp: ['{脳|のう}', '{筋肉|きんにく}', '{同|おな}じ{状態|じょうたい}', 'いろいろなことに{脳|のう}を{使|つか}う'],
      themeVi: 'Não bộ cũng giống cơ bắp, sẽ chóng mệt nếu cứ giữ nguyên một trạng thái và nghĩ mãi một việc',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m3-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m3-p1-s1',
              jp: '{脳|のう}も{筋肉|きんにく}と{同|おな}じように、{使|つか}えば{疲労|ひろう}します。',
              vi: 'Não bộ cũng giống như cơ bắp vậy, nếu sử dụng thì sẽ bị mệt mỏi.',
              roleTag: 'Luận điểm mở đầu',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m3-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m3-p2-s1',
              jp: '{体|からだ}でも、{同|おな}じ{姿勢|しせい}を{長|なが}く{続|つづ}けていると（{同|おな}じ{筋肉|きんにく}に{同|おな}じ{負荷|ふか}をかけ{続|つづ}けることになるので）{動|うご}いているときよりも{早|はや}く{疲|つか}れる、ということがありますが、これは{脳|のう}でも{同|おな}じです。',
              vi: 'Ngay cả cơ thể cũng vậy, nếu giữ nguyên một tư thế quá lâu (vì liên tục tạo áp lực lên cùng một nhóm cơ) thì sẽ mệt nhanh hơn so với khi đang vận động; điều này ở não bộ cũng giống hệt như vậy.',
              roleTag: 'So sánh tương đồng (Cơ thể → Não)',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m3-p3',
          sentences: [
            {
              id: 'dokkai-p3-mock-m3-p3-s1',
              jp: '{同|おな}じ{状態|じょうたい}で、{同|おな}じようなことを{考|かんが}え{続|つづ}けていると、いろいろなことに{脳|のう}を{使|つか}っているときより、{早|はや}く{疲|つか}れる。',
              vi: 'Nếu ở trong cùng một trạng thái và cứ tiếp tục suy nghĩ về những chuyện giống nhau, não sẽ mệt nhanh hơn so với khi dùng não vào nhiều việc khác nhau.',
              roleTag: 'Nguyên lý cốt lõi',
            },
            {
              id: 'dokkai-p3-mock-m3-p3-s2',
              jp: '{興味|きょうみ}が{起|お}こらなくなると{言|い}った{方|ほう}が{正|ただ}しいかも{知|し}れません。',
              vi: 'Nói là không còn nảy sinh hứng thú nữa thì có lẽ đúng hơn.',
              roleTag: 'Bổ sung làm rõ',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '体の疲れ',
          contentJp: '{同|おな}じ{姿勢|しせい}を{長|なが}く{続|つづ}ける（{同|おな}じ{筋肉|きんにく}に{負荷|ふか}）→ {早|はや}く{疲|つか}れる。',
          contentVi: 'Cơ thể giữ mãi một tư thế → nhanh mỏi hơn khi vận động.',
          accent: 'neutral',
        },
        {
          label: '脳の疲れ（同じ原理）',
          contentJp: '{同|おな}じ{状態|じょうたい}で{同|おな}じようなことを{考|かんが}え{続|つづ}ける → {早|はや}く{疲|つか}れる。',
          contentVi: 'Não ở mãi một trạng thái, nghĩ mãi một kiểu việc → nhanh mệt.',
          accent: 'contrast',
        },
        {
          label: '効果的な使い方（逆算）',
          contentJp: 'いろいろなことに{脳|のう}を{使|つか}う／{取|と}り{組|く}み{方|かた}に{変化|へんか}をつける。',
          contentVi: 'Cách dùng hiệu quả: tạo sự thay đổi trong cách tiếp cận, dùng não vào nhiều việc khác nhau.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{体|からだ}と{同|おな}じように、{脳|のう}も{同|おな}じ{状態|じょうたい}で{同|おな}じことばかり{考|かんが}え{続|つづ}けると{疲|つか}れやすいため、{取|と}り{組|く}み{方|かた}に{変化|へんか}をつけてさまざまなことに{脳|のう}を{使|つか}うほうが{効果的|こうかてき}である。',
      summaryVi:
        'Cũng giống như cơ thể, nếu não bộ cứ ở mãi một trạng thái và suy nghĩ mãi một việc thì rất nhanh mệt, do đó tạo sự thay đổi trong cách thực hiện và dùng não cho nhiều việc khác nhau sẽ hiệu quả hơn.',
      readingTipsVi: [
        'Bài hỏi "nên làm thế nào để dùng não hiệu quả" (không nói trực tiếp trong bài) → phải suy luận ngược từ điều bài viết cảnh báo là dễ gây mệt mỏi.',
      ],
      vocabNotes: [
        {
          term: '負荷（注1：負担）',
          reading: 'ふか（ふたん）',
          type: 'vocab',
          meaningVi: 'gánh nặng, áp lực, tải trọng',
        },
        {
          term: '疲労する',
          reading: 'ひろうする',
          type: 'vocab',
          meaningVi: 'mệt mỏi, suy nhược',
        },
        {
          term: '姿勢',
          reading: 'しせい',
          type: 'vocab',
          meaningVi: 'tư thế',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m3-q3',
          number: 3,
          promptJp: '{筆者|ひっしゃ}は、{脳|のう}を{効果的|こうかてき}に{使|つか}うにはどうすればよいと{考|かんが}えているか。',
          promptVi: 'Tác giả cho rằng để sử dụng não bộ một cách hiệu quả thì nên làm thế nào?',
          correctKey: '2',
          evidenceSentenceIds: ['dokkai-p3-mock-m3-p2-s1', 'dokkai-p3-mock-m3-p3-s1'],
          explanationVi:
            'Bài viết chỉ ra rằng ở cùng một trạng thái và nghĩ mãi những điều giống nhau sẽ nhanh mệt hơn so với dùng não vào nhiều việc khác nhau. Vì vậy để hiệu quả, cần tạo sự thay đổi (ví dụ ra ngoài thay vì ngồi lì trong phòng nghĩ mãi một việc). Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{頭|あたま}を{使|つか}うときは{部屋|へや}から{出|で}ないようにして、{一人|ひとり}でずっと{問題|もんだい}に{取|と}り{組|く}む。',
              meaningVi: 'Khi dùng đầu óc thì không ra khỏi phòng, một mình giải quyết vấn đề liên tục.',
              noteVi: 'Sai: Làm vậy là giữ nguyên một trạng thái suốt, rất nhanh mệt.',
            },
            {
              key: '2',
              text: '{部屋|へや}で{同|おな}じことを{考|かんが}え{続|つづ}けるのではなく、{外|そと}に{出|で}るなど{取|と}り{組|く}み{方|かた}に{変化|へんか}をつける。',
              meaningVi: 'Không phải cứ nghĩ mãi một việc trong phòng mà hãy tạo sự thay đổi trong cách làm như đi ra ngoài.',
              noteVi: 'Đúng: Tránh "cùng một trạng thái, nghĩ mãi cùng một việc", giúp não đỡ mệt và hiệu quả hơn.',
            },
            {
              key: '3',
              text: 'さまざまなことを{考|かんが}えずに、できるだけ{集中|しゅうちゅう}して{同|おな}じ{問題|もんだい}に{取|と}り{組|く}む。',
              meaningVi: 'Không nghĩ nhiều thứ khác nhau mà tập trung hết sức vào cùng một vấn đề.',
              noteVi: 'Sai: Trái ngược hoàn toàn với ý "dùng não vào nhiều việc khác nhau" trong bài.',
            },
            {
              key: '4',
              text: 'ときどき{体|からだ}の{姿勢|しせい}を{変|か}えながら、{一つ|ひとつ}のことを{考|かんが}え{続|つづ}ける。',
              meaningVi: 'Thỉnh thoảng đổi tư thế cơ thể nhưng vẫn tiếp tục nghĩ mãi về một việc.',
              noteVi: 'Sai: Đổi tư thế giúp cơ thể đỡ mỏi nhưng vẫn "nghĩ mãi một việc" thì não vẫn nhanh mệt.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 4 (Đoản văn 4 - Câu 4)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m4',
      badge: '問題 4 · Đoản văn',
      titleVi: 'Hoạt động tuần tra phòng chống tội phạm (防犯パトロール)',
      strategyTipJp:
        '{原因|げんいん}・{理由|りゆう}を{表|あらわ}す{接続詞|せつぞくし}（「これにより」「その{結果|けっか}」「こうして」）の{流|なが}れを{追|お}って、{因果関係|いんがかんけい}を{整理|せいり}する。',
      strategyTipVi:
        'Theo dõi chuỗi nguyên nhân – kết quả qua các từ nối 「これにより」 → 「その結果」 → 「こうして」 để không bị nhầm lẫn giữa các mắt xích.',
      keywordsJp: ['{防犯|ぼうはん}パトロール', '{仲間意識|なかまいしき}', '{居心地|いごこち}の{悪|わる}いもの', '{犯罪率|はんざいりつ}'],
      themeVi: 'Lý do tỷ lệ tội phạm ở một khu phố giảm nhờ hoạt động tuần tra cộng đồng',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m4-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m4-p1-s1',
              jp: '{近年|きんねん}、{住宅街|じゅうたくがい}での{犯罪率|はんざいりつ}が{上昇|じょうしょう}する{中|なか}、ある{町|まち}の{活動|かつどう}が{注目|ちゅうもく}されている。',
              vi: 'Những năm gần đây, giữa lúc tỷ lệ tội phạm ở các khu dân cư đang gia tăng, hoạt động của một khu phố nọ đang được chú ý.',
              roleTag: 'Bối cảnh',
            },
            {
              id: 'dokkai-p3-mock-m4-p1-s2',
              jp: 'これは「{自分|じぶん}たちの{町|まち}を{自分|じぶん}たちで{守|まも}り、{危険|きけん}を{早|はや}い{段階|だんかい}で{発見|はっけん}しよう」と、{数人|すうにん}のグループで{昼夜|ちゅうや}、{町|まち}のパトロールを{始|はじ}めたもので、{防犯|ぼうはん}パトロールと{呼|よ}ばれる。',
              vi: 'Đây là hoạt động bắt đầu bằng việc các nhóm vài người đi tuần tra khu phố cả ngày lẫn đêm với tinh thần "tự bảo vệ khu phố của mình, phát hiện nguy hiểm từ giai đoạn sớm", và được gọi là "tuần tra phòng chống tội phạm".',
              roleTag: 'Giải thích hoạt động',
            },
            {
              id: 'dokkai-p3-mock-m4-p1-s3',
              jp: 'これにより、{昼間|ひるま}は{仕事|しごと}などで{留守|るす}にする{人々|ひとびと}もパトロール{中|ちゅう}の{人々|ひとびと}とあいさつを{交|か}わすようになり、{仲間意識|なかまいしき}を{持|も}つようになった。',
              vi: 'Nhờ vậy, ngay cả những người ban ngày đi làm vắng nhà cũng bắt đầu chào hỏi những người đang đi tuần tra và hình thành ý thức cộng đồng (tinh thần đồng đội/hàng xóm gắn kết).',
              roleTag: 'Hệ quả 1 (これにより)',
            },
            {
              id: 'dokkai-p3-mock-m4-p1-s4',
              jp: 'その{結果|けっか}、{町|まち}{全体|ぜんたい}の{防犯意識|ぼうはんいしき}も{高|たか}まり{地域|ちいき}の{雰囲気|ふんいき}が{犯罪者|はんざいしゃ}にとって{居心地|いごこち}の{悪|わる}いものになった。',
              vi: 'Kết quả là, ý thức phòng chống tội phạm của toàn khu phố cũng nâng cao, khiến bầu không khí của khu vực trở nên khó chịu (khó hoạt động) đối với kẻ phạm tội.',
              roleTag: 'Hệ quả 2 (その結果)',
            },
            {
              id: 'dokkai-p3-mock-m4-p1-s5',
              jp: 'こうして、{犯罪|はんざい}の{発生|はっせい}が{抑制|よくせい}され{犯罪率|はんざいりつ}が{低|ひく}くなったのである。',
              vi: 'Như thế, sự phát sinh tội phạm đã bị kiềm chế và tỷ lệ tội phạm trở nên thấp đi.',
              roleTag: 'Kết luận (こうして)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'きっかけ',
          contentJp: '{数人|すうにん}のグループで{昼夜|ちゅうや}、{町|まち}のパトロールを{始|はじ}めた。',
          contentVi: 'Bắt đầu tuần tra khu phố ngày đêm theo nhóm vài người.',
          accent: 'neutral',
        },
        {
          label: 'これにより → その結果',
          contentJp: 'あいさつを{交|か}わし{仲間意識|なかまいしき}を{持|も}つ → {防犯意識|ぼうはんいしき}が{高|たか}まり、{犯罪者|はんざいしゃ}にとって{居心地|いごこち}の{悪|わる}い{雰囲気|ふんいき}に。',
          contentVi: 'Chào hỏi nhau, có tinh thần gắn kết → ý thức phòng tội phạm tăng, bầu không khí khiến tội phạm thấy bất an.',
          accent: 'contrast',
        },
        {
          label: 'こうして（結果）',
          contentJp: '{犯罪|はんざい}の{発生|はっせい}が{抑制|よくせい}され{犯罪率|はんざいりつ}が{低|ひく}くなった。',
          contentVi: 'Tội phạm bị kìm hãm và tỷ lệ tội phạm giảm xuống.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{住民|じゅうみん}の{防犯|ぼうはん}パトロールにより、{住民|じゅうみん}{同士|どうし}の{仲間意識|なかまいしき}と{防犯意識|ぼうはんいしき}が{高|たか}まり、{犯罪者|はんざいしゃ}にとって{居心地|いごこち}の{悪|わる}い{地域|ちいき}になったことで{犯罪率|はんざいりつ}が{下|さ}がった。',
      summaryVi:
        'Nhờ hoạt động tuần tra của người dân, tinh thần gắn kết và ý thức phòng chống tội phạm tăng lên, khiến khu phố trở thành nơi không thoải mái cho kẻ xấu, từ đó tỷ lệ tội phạm giảm xuống.',
      readingTipsVi: [
        'Cẩn thận các chi tiết bị bóp méo trong đáp án nhiễu: không phải bắt tội phạm, không phải cư dân trở thành tội phạm, không phải người hay vắng nhà làm nòng cốt.',
      ],
      vocabNotes: [
        {
          term: 'パトロール（注1：地域をまわって安全を確認する活動）',
          type: 'vocab',
          meaningVi: 'tuần tra (đi quanh khu vực kiểm tra an toàn)',
        },
        {
          term: '留守にする',
          reading: 'るすにする',
          type: 'expression',
          meaningVi: 'vắng nhà',
        },
        {
          term: '仲間意識',
          reading: 'なかまいしき',
          type: 'vocab',
          meaningVi: 'ý thức đồng đội, sự gắn kết cộng đồng',
        },
        {
          term: '居心地が悪い',
          reading: 'いごこちがわるい',
          type: 'expression',
          meaningVi: 'cảm thấy không thoải mái, bất an khi ở đâu đó',
        },
        {
          term: '抑制される',
          reading: 'よくせいされる',
          type: 'vocab',
          meaningVi: 'bị kiềm chế, bị ngăn chặn',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m4-q4',
          number: 4,
          promptJp: 'この{町|まち}で{犯罪率|はんざいりつ}が{低|ひく}くなったのはなぜか。',
          promptVi: 'Tại sao tỷ lệ tội phạm ở khu phố này lại giảm xuống?',
          correctKey: '2',
          evidenceSentenceIds: ['dokkai-p3-mock-m4-p1-s3', 'dokkai-p3-mock-m4-p1-s4', 'dokkai-p3-mock-m4-p1-s5'],
          explanationVi:
            'Nhờ có tinh thần gắn kết giữa cư dân (仲間意識を持つ), ý thức phòng chống tội phạm tăng cao và bầu không khí khu vực trở nên khó chịu đối với tội phạm, nên tội phạm giảm. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{町|まち}の{住民|じゅうみん}がグループになり、{犯罪者|はんざいしゃ}を{捕|つか}まえる{活動|かつどう}を{始|はじ}めたから。',
              meaningVi: 'Vì cư dân khu phố lập nhóm và bắt đầu hoạt động bắt giữ tội phạm.',
              noteVi: 'Sai: Họ tuần tra để phát hiện nguy hiểm sớm và kiểm tra an toàn, không phải đi bắt tội phạm.',
            },
            {
              key: '2',
              text: '{町|まち}の{住民|じゅうみん}の{仲間意識|なかまいしき}が{高|たか}まり、{犯罪者|はんざいしゃ}には{居心地|いごこち}が{悪|わる}くなったから。',
              meaningVi: 'Vì tinh thần gắn kết của cư dân khu phố tăng lên, khiến nơi đây trở nên bất tiện/khó ở đối với kẻ phạm tội.',
              noteVi: 'Đúng: Nêu đúng nguyên nhân trực tiếp dẫn đến việc kiềm chế tội phạm.',
            },
            {
              key: '3',
              text: '{町|まち}の{住民|じゅうみん}が{仲良|なかよ}くなることによって、{犯罪者|はんざいしゃ}になる{者|もの}が{減少|げんしょう}したから。',
              meaningVi: 'Vì nhờ cư dân thân thiết với nhau hơn nên số người trở thành tội phạm giảm đi.',
              noteVi: 'Sai: Bài không nói cư dân khu phố là người trở thành tội phạm.',
            },
            {
              key: '4',
              text: '{昼間|ひるま}{留守|るす}がちな{住民|じゅうみん}が{中心|ちゅうしん}となって、{地域|ちいき}の{安全|あんぜん}を{守|まも}ろうとしたから。',
              meaningVi: 'Vì những cư dân hay vắng nhà ban ngày đã làm nòng cốt để bảo vệ an toàn khu vực.',
              noteVi: 'Sai: Những người vắng nhà ban ngày chỉ chào hỏi người đi tuần tra, không phải lực lượng nòng cốt.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 5 (Đoản văn 5 - Thông báo nhà ga - Câu 5)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m5',
      badge: '問題 5 · Thông báo',
      titleVi: 'Thông báo tại ga Minami-Okawa (南大川駅のお知らせ)',
      strategyTipJp:
        'お知らせのタイトルを{選|えら}ぶ{問題|もんだい}なので、このお知らせの{目的|もくてき}を{探|さが}す。「～に{伴|ともな}いまして」の{後|あと}（{一番|いちばん}{伝|つた}えたい{連絡事項|れんらくじこう}）を{見|み}る。',
      strategyTipVi:
        'Đây là dạng chọn tiêu đề cho thông báo ở nhà ga. Hãy tìm mục đích chính của thông báo — thường nằm ngay sau cụm 「この工事に伴いまして」 ("Liên quan đến công trình này...").',
      keywordsJp: ['{南大川駅|みなみおおかわえき}', 'この{工事|こうじ}に{伴|ともな}いまして', '{駅南側|えきみなみがわ}の{階段|かいだん}', '{使|つか}えなくなります'],
      themeVi: 'Thông báo tạm ngưng sử dụng cầu thang phía nam ga Minami-Okawa do thi công cải tạo',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m5-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m5-p1-s1',
              jp: '{平成|へいせい}23{年|ねん}7{月|がつ}31{日|にち} ／ {南大川駅|みなみおおかわえき}をご{利用|りよう}の{皆様|みなさま}',
              vi: 'Ngày 31 tháng 7 năm Bình Thành thứ 23 (2011) / Kính gửi quý khách sử dụng ga Minami-Okawa',
              roleTag: 'Ngày & Đối tượng',
            },
            {
              id: 'dokkai-p3-mock-m5-p1-s2',
              jp: '[[ ①＿＿＿＿＿＿＿＿＿ ]]',
              vi: '[[ ①＿＿＿＿＿＿＿＿＿ ]]',
              roleTag: 'Tiêu đề cần điền',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m5-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m5-p2-s1',
              jp: '{南大川駅|みなみおおかわえき}をご{利用|りよう}いただきましてありがとうございます。',
              vi: 'Xin chân thành cảm ơn quý khách đã sử dụng ga Minami-Okawa.',
              roleTag: 'Lời chào mở đầu',
            },
            {
              id: 'dokkai-p3-mock-m5-p2-s2',
              jp: '{現在|げんざい}、{南大川駅|みなみおおかわえき}では、{駅|えき}の{改良工事|かいりょうこうじ}を{行|おこな}っています。',
              vi: 'Hiện nay, tại ga Minami-Okawa đang tiến hành công trình cải tạo nhà ga.',
              roleTag: 'Bối cảnh / Lý do',
            },
            {
              id: 'dokkai-p3-mock-m5-p2-s3',
              jp: 'この{工事|こうじ}に{伴|ともな}いまして、8{月|がつ}27{日|にち}（{土|ど}）より、{駅南側|えきみなみがわ}の{階段|かいだん}が{使|つか}えなくなります。',
              vi: 'Đi kèm với công trình này, kể từ thứ Bảy ngày 27 tháng 8, cầu thang phía nam nhà ga sẽ không thể sử dụng được nữa.',
              roleTag: 'Thông báo trọng tâm',
            },
            {
              id: 'dokkai-p3-mock-m5-p2-s4',
              jp: 'ご{利用|りよう}のお{客様|きゃくさま}には{大変|たいへん}ご{不便|ふべん}をおかけいたしますが、{東口階段|ひがしぐちかいだん}、または{東側|ひがしがわ}エレベーターをご{利用|りよう}いただきますようお{願|ねが}いいたします。',
              vi: 'Dù gây nhiều bất tiện cho quý khách sử dụng ga, kính mong quý khách vui lòng sử dụng cầu thang cửa Đông hoặc thang máy phía Đông.',
              roleTag: 'Hướng dẫn thay thế',
            },
            {
              id: 'dokkai-p3-mock-m5-p2-s5',
              jp: '{皆様|みなさま}のご{理解|りかい}とご{協力|きょうりょく}をお{願|ねが}いいたします。',
              vi: 'Rất mong nhận được sự thông cảm và hợp tác của quý vị.',
              roleTag: 'Lời kết',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m5-p3',
          sentences: [
            {
              id: 'dokkai-p3-mock-m5-p3-s1',
              jp: '{工事内容|こうじないよう}：{南側階段架|みなみがわかいだんか}け{替|か}え{工事|こうじ}／{南側|みなみがわ}エスカレーター{設置工事|せっちこうじ}',
              vi: 'Nội dung thi công: Công trình thay mới cầu thang phía Nam / Công trình lắp đặt thang cuốn phía Nam',
              roleTag: 'Chi tiết công trình',
            },
            {
              id: 'dokkai-p3-mock-m5-p3-s2',
              jp: '{工事期間|こうじきかん}：{平成|へいせい}23{年|ねん}8{月|がつ}27{日|にち} ～ {平成|へいせい}23{年|ねん}12{月|がつ}25{日|にち}（{南大川駅長|みなみおおかわえきちょう}）',
              vi: 'Thời gian thi công: 27/08/2011 ~ 25/12/2011 (Trưởng ga Minami-Okawa)',
              roleTag: 'Thời gian & Người ký',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '前置き（背景）',
          contentJp: '{現在|げんざい}、{駅|えき}の{改良工事|かいりょうこうじ}を{行|おこな}っています。',
          contentVi: 'Hiện tại ga đang làm công trình cải tạo (đây chỉ là lý do nền).',
          accent: 'neutral',
        },
        {
          label: '核心（～に伴いまして）',
          contentJp: '8{月|がつ}27{日}（{土|ど}）より、{駅南側|えきみなみがわ}の{階段|かいだん}が{使|つか}えなくなります。',
          contentVi: 'Từ 27/8, cầu thang phía Nam không sử dụng được → đề nghị đi lối phía Đông.',
          accent: 'main',
        },
        {
          label: '工事詳細',
          contentJp: '{南側階段架|みなみがわかいだんか}け{替|か}え＋{南側|みなみがわ}エスカレーター{設置|せっち}（8/27～12/25）。',
          contentVi: 'Thay cầu thang & lắp thang cuốn (chú ý: thang cuốn エスカレーター chứ không phải thang máy エレベーター).',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{駅|えき}の{改良工事|かいりょうこうじ}に{伴|ともな}い、8{月|がつ}27{日|にち}から12{月|がつ}25{日|にち}まで{南側|みなみがわ}の{階段|かいだん}が{使用中止|しようちゅうし}となるため、{東口|ひがしぐち}を{利用|りよう}するよう{呼|よ}びかけるお知らせ。',
      summaryVi:
        'Thông báo kêu gọi hành khách sử dụng lối cửa Đông do cầu thang phía Nam tạm ngưng hoạt động từ 27/8 đến 25/12 để phục vụ công trình cải tạo nhà ga.',
      readingTipsVi: [
        'Trong văn bản thông báo hành chính Nhật Bản, câu mở đầu cảm ơn chỉ là xã giao (前置き), thông tin cần thiết nhất nằm ở câu báo hiệu ảnh hưởng trực tiếp tới người đọc.',
        'Cẩn thận bẫy từ gần giống: bài lắp đặt エスカレーター (thang cuốn), không phải エレベーター (thang máy)!',
      ],
      vocabNotes: [
        {
          term: '～に伴いまして',
          reading: '～にともないまして',
          type: 'grammar',
          meaningVi: 'kèm theo ~, nhân việc ~ (trang trọng)',
        },
        {
          term: '改良工事',
          reading: 'かいりょうこうじ',
          type: 'vocab',
          meaningVi: 'công trình cải tạo, nâng cấp',
        },
        {
          term: '架け替え',
          reading: 'かけかえ',
          type: 'vocab',
          meaningVi: 'xây lại, thay mới (cầu, cầu thang)',
        },
        {
          term: '設置',
          reading: 'せっち',
          type: 'vocab',
          meaningVi: 'lắp đặt, thiết lập',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m5-q5',
          number: 5,
          promptJp: '①＿＿＿に{入|はい}るものとして{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Tiêu đề nào phù hợp nhất để điền vào chỗ trống ①?',
          correctKey: '3',
          evidenceSentenceIds: ['dokkai-p3-mock-m5-p2-s3', 'dokkai-p3-mock-m5-p2-s4'],
          explanationVi:
            'Công trình cải tạo nhà ga đã được tiến hành từ trước ("現在、…行っています"). Mục đích của tờ thông báo dán ngày 31/7 này là báo việc sắp tới từ 27/8 cầu thang phía Nam sẽ không dùng được và hướng dẫn đi lối khác. Do đó đáp án 3 là đúng nhất.',
          options: [
            {
              key: '1',
              text: '{南大川駅|みなみおおかわえき}ご{利用|りよう}のお{礼|れい}',
              meaningVi: 'Lời cảm ơn vì đã sử dụng ga Minami-Okawa',
              noteVi: 'Sai: Câu cảm ơn đầu thư chỉ là lời chào mở đầu (前置き), không phải mục đích thông báo.',
            },
            {
              key: '2',
              text: '{南大川駅|みなみおおかわえき}{改良工事|かいりょうこうじ}のお知らせ',
              meaningVi: 'Thông báo về công trình cải tạo ga Minami-Okawa',
              noteVi: 'Sai: Công trình cải tạo là lý do dẫn đến việc đóng cầu thang, hơn nữa công trình đang làm sẵn rồi.',
            },
            {
              key: '3',
              text: '{南側階段|みなみがわかいだん}{一時使用中止|いちじしようちゅうし}のお知らせ',
              meaningVi: 'Thông báo tạm ngưng sử dụng cầu thang phía Nam',
              noteVi: 'Đúng: Nêu trực tiếp nội dung trọng tâm mà hành khách cần biết từ ngày 27/8.',
            },
            {
              key: '4',
              text: '{南側階段横|みなみがわかいだんよこ}エレベーター{設置|せっち}のお知らせ',
              meaningVi: 'Thông báo lắp đặt thang máy bên cạnh cầu thang phía Nam',
              noteVi: 'Sai: Thứ được lắp ở phía Nam là エスカレーター (thang cuốn), không phải エレベーター (thang máy).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 6 (Trung văn 1 - Câu 6–8)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m6',
      badge: '問題 6 · Trung văn',
      titleVi: 'Ngắt nhịp dòng thời gian — Lễ nghi kiểu Nhật (時間の流れを区切る)',
      sourceCitation: 'フランス・ドルヌ＋小林康夫『日本語の森を歩いて――フランス語から見た日本語学』講談社',
      strategyTipJp:
        '{下線部|かせんぶ}の{前後|ぜんご}を{丁寧|ていねい}に{読|よ}み、{体験談|たいけんだん}（{第|だい}1{段落|だんらく}）から{日本人論|にほんじんろん}（{第|だい}2{段落|だんらく}）への{飛躍|ひやく}と、{最後|さいご}の{文|ぶん}にある{筆者|ひっしゃ}の{結論|けつろん}をつかむ。',
      strategyTipVi:
        'Đọc kỹ trước/sau phần gạch chân. Đoạn 1 là trải nghiệm thuyết trình ở Nhật; đoạn 2 khái quát thành nét văn hóa Nhật Bản và câu cuối là kết luận của tác giả.',
      keywordsJp: ['{終|お}わりの{言葉|ことば}', '{時間|じかん}の{流|なが}れを{区切|くぎ}る', '{日本的作法|にほんてきさほう}', '{句点|くてん}'],
      themeVi: 'Thói quen dùng lời nói và nghi thức để ngắt nhịp dòng thời gian của người Nhật',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m6-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m6-p1-s1',
              jp: 'はじめて{日本|にほん}で、{日本語|にほんご}で{研究発表|けんきゅうはっぴょう}をしたときのことです。',
              vi: 'Chuyện xảy ra vào lần đầu tiên tôi thuyết trình nghiên cứu bằng tiếng Nhật tại Nhật Bản.',
              roleTag: 'Mở đầu câu chuyện',
            },
            {
              id: 'dokkai-p3-mock-m6-p1-s2',
              jp: 'どういう{問題|もんだい}を{扱|あつか}うかを{説明|せつめい}して、{文例資料|ぶんれいしりょう}を{検討|けんとう}しつつ、まだ{知|し}られていない{言語|げんご}の{規則|きそく}を{明瞭|めいりょう}に{定式化|ていしきか}し{結論|けつろん}を{述|の}べました。',
              vi: 'Tôi giải thích vấn đề sẽ đề cập, vừa xem xét tài liệu ví dụ vừa khái quát hóa một cách rõ ràng quy tắc ngôn ngữ chưa từng được biết đến rồi trình bày kết luận.',
              roleTag: 'Diễn biến',
            },
            {
              id: 'dokkai-p3-mock-m6-p1-s3',
              jp: 'わたしとしては{発表|はっぴょう}を{終|お}えたつもりでしたが、そこにいた[[①{出席者|しゅっせきしゃ}からはなんの{反応|はんのう}もありません]]。',
              vi: 'Về phía mình, tôi cứ ngỡ là đã kết thúc bài thuyết trình rồi, nhưng từ những người tham dự ở đó lại chẳng có bất kỳ phản ứng nào.',
              roleTag: 'Gạch chân ①',
            },
            {
              id: 'dokkai-p3-mock-m6-p1-s4',
              jp: '{皆|みな}、おとなしく{待|ま}っているだけでした。',
              vi: 'Mọi người chỉ ngồi im lặng chờ đợi mà thôi.',
              roleTag: 'Chi tiết minh họa',
            },
            {
              id: 'dokkai-p3-mock-m6-p1-s5',
              jp: '{結論|けつろん}が{言|い}われたということがわからないのは、わたしが{述|の}べた{論証|ろんしょう}が{全然|ぜんぜん}{理解|りかい}できなかったからだろうと{思|おも}って、もう{一回|いっかい}それまでの{説明|せつめい}の{大筋|おおすじ}を{要約|ようやく}しました。',
              vi: 'Nghĩ rằng sở dĩ họ không nhận ra đã nói kết luận là do hoàn toàn không hiểu phần lập luận tôi trình bày, nên tôi đã tóm tắt lại đại ý phần giải thích từ đầu thêm một lần nữa.',
              roleTag: 'Suy đoán sai ban đầu',
            },
            {
              id: 'dokkai-p3-mock-m6-p1-s6',
              jp: 'しかし{後|あと}で{考|かんが}えて、{必要|ひつよう}だったのは、{終|お}わりの{言葉|ことば}だったとわかりました。',
              vi: 'Thế nhưng sau khi nghĩ lại, tôi mới hiểu ra rằng thứ cần thiết lúc đó chính là lời kết thúc.',
              roleTag: 'Nguyên nhân thật sự (しかし)',
            },
            {
              id: 'dokkai-p3-mock-m6-p1-s7',
              jp: 'もし{最後|さいご}に「{以上|いじょう}です」と{言|い}っていれば、{皆|みな}にも{発表|はっぴょう}が{終|お}わったことが{明|あき}らかになっていたでしょう。（{中略|ちゅうりゃく}）',
              vi: 'Giá như ở cuối bài tôi nói câu "Xin hết ạ (Ijou desu)", thì mọi người hẳn đã hiểu rõ là bài thuyết trình đã kết thúc rồi. (Lược bớt)',
              roleTag: 'Giải thích cụ thể',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m6-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m6-p2-s1',
              jp: '{実際|じっさい}、{儀式|ぎしき}では{言|い}うまでもなく、{格式張|かくしきば}らないパーティーのときでも、スピーチと{拍手|はくしゅ}、さらに{最後|さいご}には{一本締|いっぽんじ}めだか、{三本締|さんぼんじ}めだかで、つねに{時間|じかん}の{流|なが}れを{区切|くぎ}ってリズムをつくるのが{日本的作法|にほんてきさほう}のように{思|おも}えます。',
              vi: 'Thực tế, không cần nói đến các buổi nghi lễ, ngay cả trong những bữa tiệc không cầu kỳ hình thức, người ta cũng luôn tạo nhịp điệu bằng cách ngắt dòng thời gian qua bài phát biểu rồi vỗ tay, thậm chí cuối buổi còn vỗ tay kiểu Ippon-jime hay Sanbon-jime — đó dường như là lễ nghi đặc trưng kiểu Nhật.',
              roleTag: 'Khái quát văn hóa Nhật',
            },
            {
              id: 'dokkai-p3-mock-m6-p2-s2',
              jp: 'そういう{習慣|しゅうかん}を{見|み}ると、{日本人|にほんじん}は[[②はっきりした{句点|くてん}がない]]と、すぐ{不安|ふあん}になる{人|ひと}たちに{見|み}えます。',
              vi: 'Nhìn vào thói quen đó, người Nhật trông giống như những người sẽ lập tức cảm thấy bất an nếu không có một "dấu chấm câu" rõ ràng.',
              roleTag: 'Gạch chân ② & Kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（体験）',
          contentJp: '{研究発表|けんきゅうはっぴょう}で{終|お}わりの{言葉|ことば}（「{以上|いじょう}です」）を{言|い}わなかったため、{反応|はんのう}がなかった。',
          contentVi: 'Đoạn 1: Thuyết trình không nói câu kết thúc ("Ijou desu") nên khán giả không có phản ứng.',
          accent: 'neutral',
        },
        {
          label: '第2段落（一般化）',
          contentJp: '{儀式|ぎしき}やパーティーでも、{拍手|はくしゅ}や{一本締|いっぽんじ}めなどで{時間|じかん}の{流|なが}れを{区切|くぎ}ってリズムをつくる。',
          contentVi: 'Đoạn 2: Trong lễ nghi hay tiệc cũng dùng vỗ tay, nghi thức kết để ngắt dòng thời gian.',
          accent: 'contrast',
        },
        {
          label: '筆者の結論',
          contentJp: '{日本人|にほんじん}ははっきりした{句点|くてん}（＝{区切|くぎ}りの{言葉|ことば}や{行動|こうどう}）がないと、すぐ{不安|ふあん}になる{人|ひと}たちに{見|み}える。',
          contentVi: 'Kết luận: Người Nhật cần dấu mốc rõ ràng (lời nói/hành động ngắt nhịp), nếu không sẽ bất an.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{筆者|ひっしゃ}は{研究発表|けんきゅうはっぴょう}で「{以上|いじょう}です」という{終|お}わりの{言葉|ことば}を{言|い}わなかったために{反応|はんのう}がなかった{経験|けいけん}から、{決|き}まった{言葉|ことば}や{行動|こうどう}で{時間|じかん}の{流|なが}れを{区切|くぎ}ることを{大切|たいせつ}にする{日本的作法|にほんてきさほう}について{述|の}べている。',
      summaryVi:
        'Từ trải nghiệm thuyết trình không có phản ứng do quên nói câu kết thúc, tác giả chỉ ra nét văn hóa đặc trưng của người Nhật là luôn coi trọng việc dùng lời nói hoặc hành động quy ước để ngắt nhịp dòng thời gian.',
      readingTipsVi: [
        'Câu 6: Chú ý bẫy tâm lý ở câu giữa đoạn 1 — tác giả từng "tưởng là do khán giả không hiểu lập luận", nhưng sau đó "しかし後で考えて" mới nhận ra nguyên nhân thật là thiếu lời kết thúc.',
        'Câu 7: 「句点」 (dấu chấm câu) là phép ẩn dụ chỉ điểm ngắt dòng thời gian như lời kết thúc, vỗ tay, v.v.',
      ],
      vocabNotes: [
        {
          term: '論証（注1：何かが正しいかどうかを論理的に明らかにすること）',
          reading: 'ろんしょう',
          type: 'vocab',
          meaningVi: 'sự luận chứng, lập luận chứng minh',
        },
        {
          term: '格式張らない（注2：礼儀や形式を気にしない、カジュアルな）',
          reading: 'かくしきばらない',
          type: 'expression',
          meaningVi: 'không câu nệ hình thức, thân mật, thoải mái',
        },
        {
          term: '一本（三本）締め（注3：儀式などで、最後に皆で一緒に1回・3回手拍子を打つこと）',
          reading: 'いっぽんじめ',
          type: 'vocab',
          meaningVi: 'nghi thức vỗ tay 1 nhịp (hoặc 3 nhịp) kết thúc buổi lễ/tiệc ở Nhật',
        },
        {
          term: '句点',
          reading: 'くてん',
          type: 'vocab',
          meaningVi: 'dấu chấm câu (。)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m6-q6',
          number: 6,
          promptJp: '①[[{出席者|しゅっせきしゃ}からはなんの{反応|はんのう}もありません]]とあるが、それはなぜか。',
          promptVi: 'Tại sao lại nói "① chẳng có phản ứng gì từ những người tham dự"?',
          correctKey: '2',
          evidenceSentenceIds: ['dokkai-p3-mock-m6-p1-s6', 'dokkai-p3-mock-m6-p1-s7'],
          explanationVi:
            'Sau câu gạch chân, tác giả ban đầu tưởng do họ không hiểu lập luận, nhưng sau 「しかし後で考えて」 đã nhận ra: thứ cần thiết là lời kết thúc (như "以上です") để mọi người biết bài thuyết trình đã xong. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{発表|はっぴょう}の{論証|ろんしょう}が{理解|りかい}できなかったから。',
              meaningVi: 'Vì không hiểu được phần lập luận của bài thuyết trình.',
              noteVi: 'Sai: Đây chỉ là suy đoán nhầm ban đầu của tác giả trước khi có từ nối 「しかし」.',
            },
            {
              key: '2',
              text: '{発表|はっぴょう}が{終|お}わったことを{示|しめ}す{言葉|ことば}がなかったから。',
              meaningVi: 'Vì không có lời nói báo hiệu bài thuyết trình đã kết thúc.',
              noteVi: 'Đúng: Khớp với 「必要だったのは、終わりの言葉だった」.',
            },
            {
              key: '3',
              text: '{一本締|いっぽんじ}めや{三本締|さんぼんじ}めがなかったから。',
              meaningVi: 'Vì không có nghi thức vỗ tay Ippon-jime hay Sanbon-jime.',
              noteVi: 'Sai: Ippon-jime/Sanbon-jime là ví dụ ở buổi tiệc (đoạn 2), không phải ở buổi thuyết trình nghiên cứu.',
            },
            {
              key: '4',
              text: '{周|まわ}りの{人|ひと}が{皆|みな}おとなしく{待|ま}っているから。',
              meaningVi: 'Vì mọi người xung quanh đều đang im lặng chờ đợi.',
              noteVi: 'Sai: "Im lặng chờ đợi" chỉ là cách diễn đạt khác của việc không có phản ứng, không phải nguyên nhân.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m6-q7',
          number: 7,
          promptJp: '②[[はっきりした{句点|くてん}がない]]とはどういう{意味|いみ}か。',
          promptVi: 'Cụm "② không có dấu chấm câu rõ ràng" có nghĩa là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['dokkai-p3-mock-m6-p2-s1', 'dokkai-p3-mock-m6-p2-s2'],
          explanationVi:
            'Trước câu gạch chân, 「そういう習慣」 chỉ việc "luôn ngắt dòng thời gian bằng lời kết thúc, vỗ tay, Ippon-jime để tạo nhịp điệu". Do đó "dấu chấm câu rõ ràng" là dấu hiệu để phân tách/ngắt dòng thời gian. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: 'リズムが{正確|せいかく}ではない。',
              meaningVi: 'Nhịp điệu không chính xác.',
              noteVi: 'Sai: Bài không nói về sự chính xác của nhịp điệu.',
            },
            {
              key: '2',
              text: '{時間|じかん}どおりに{物事|ものごと}を{始|はじ}めたり{終|お}えたりしない。',
              meaningVi: 'Không bắt đầu hay kết thúc mọi việc đúng giờ.',
              noteVi: 'Sai: Không phải vấn đề đúng giờ giấc (時間どおり), mà là việc ngắt nhịp dòng thời gian.',
            },
            {
              key: '3',
              text: '{時間|じかん}の{流|なが}れを{区切|くぎ}る{目印|めじるし}になるものがない。',
              meaningVi: 'Không có thứ gì làm dấu mốc để ngắt dòng thời gian.',
              noteVi: 'Đúng: Diễn giải chính xác ý ẩn dụ của 「はっきりした句点」.',
            },
            {
              key: '4',
              text: '{作法|さほう}が{日本的|にほんてき}ではない。',
              meaningVi: 'Lễ nghi không mang tính Nhật Bản.',
              noteVi: 'Sai: Không phải nói về phép tắc, mà nói về dấu mốc ngắt thời gian.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m6-q8',
          number: 8,
          promptJp: 'この{文章|ぶんしょう}の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào phù hợp nhất với nội dung của đoạn văn này?',
          correctKey: '4',
          evidenceSentenceIds: ['dokkai-p3-mock-m6-p2-s1', 'dokkai-p3-mock-m6-p2-s2'],
          explanationVi:
            'Câu cuối là nhận định khái quát của tác giả: đối với người Nhật, việc có dấu mốc ngắt dòng thời gian bằng lời nói hay hành động quy ước rất quan trọng (nếu thiếu sẽ dễ bất an). Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{日本人|にほんじん}は{時間|じかん}の{区切|くぎ}りに{敏感|びんかん}で{時間|じかん}に{正確|せいかく}である{点|てん}を、ほかの{国|くに}の{人|ひと}も{見習|みなら}うべきである。',
              meaningVi: 'Người nước khác cũng nên học tập điểm nhạy cảm với mốc thời gian và đúng giờ của người Nhật.',
              noteVi: 'Sai: Bài không đề cập đến việc "đúng giờ" hay khuyên nước khác noi theo.',
            },
            {
              key: '2',
              text: '{日本|にほん}で{発表|はっぴょう}する{人|ひと}は、{日本的作法|にほんてきさほう}に{従|したが}って、{最後|さいご}に「{以上|いじょう}です」と{言|い}うべきである。',
              meaningVi: 'Người thuyết trình ở Nhật nên theo phép tắc Nhật mà nói "Ijou desu" ở cuối.',
              noteVi: 'Sai: "Ijou desu" chỉ là một ví dụ minh họa ở đoạn 1, không phải trọng tâm toàn bài.',
            },
            {
              key: '3',
              text: '{日本|にほん}の{研究会|けんきゅうかい}で、{発表者|はっぴょうしゃ}が{結論|けつろん}を{述|の}べても{反応|はんのう}を{示|しめ}さないのは、{困|こま}ったものである。',
              meaningVi: 'Ở hội thảo Nhật Bản, việc khán giả không phản ứng dù người thuyết trình đã nêu kết luận thật là phiền phức.',
              noteVi: 'Sai: Tác giả không hề than phiền hay chỉ trích khán giả.',
            },
            {
              key: '4',
              text: '{決|き}まった{言葉|ことば}や{行動|こうどう}によって{時間|じかん}の{流|なが}れを{区切|くぎ}ることが、{日本人|にほんじん}にとっては{大切|たいせつ}らしい。',
              meaningVi: 'Có vẻ như đối với người Nhật, việc ngắt dòng thời gian bằng những lời nói hay hành động nhất định rất quan trọng.',
              noteVi: 'Đúng: Khớp hoàn toàn với ý đoạn 2 và câu kết.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 7 (Trung văn 2 - Câu 9–11)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m7',
      badge: '問題 7 · Trung văn',
      titleVi: 'Màn đối đáp của hai mẹ con và sức mạnh của ngôn từ phi văn bản (親子のやりとり)',
      sourceCitation: '藤原智美『検索バカ』朝日新聞出版',
      strategyTipJp:
        '{母親|ははおや}と{息子|むすこ}のやり{取|と}りの{変化|へんか}と、それに{対|たい}する{筆者|ひっしゃ}の{感心|かんしん}したポイント（①{言葉|ことば}を{受|う}け{止|と}めた、②{身振|みぶ}りをつけて{歌|うた}いながら{返事|へんじ}をした）を{押|お}さえる。',
      strategyTipVi:
        'Nắm bắt phản ứng của cậu con trai trước màn đối đáp bất ngờ của người mẹ, và 2 điểm tác giả thán phục (1: tiếp nhận lời nói của con chứ không gạt đi; 2: hát kết hợp điệu bộ).',
      keywordsJp: ['タコ', '{切|き}り{返|かえ}す', '{受|う}け{答|こた}え', '{身振|みぶ}りよろしく', 'ケータイメール'],
      themeVi: 'Sức mạnh của giọng điệu và cử chỉ trong giao tiếp trực tiếp mà tin nhắn chữ không thể thay thế',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m7-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p1-s1',
              jp: 'ある{夜|よる}、ジャズのライブで{女性|じょせい}シンガーが{面白|おもしろ}いことをいいました。',
              vi: 'Một buổi tối nọ, tại một buổi biểu diễn nhạc jazz trực tiếp, một nữ ca sĩ đã kể một câu chuyện thú vị.',
              roleTag: 'Mở đầu',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p2-s1',
              jp: '{彼女|かのじょ}には{中学生|ちゅうがくせい}の{息子|むすこ}がいます。',
              vi: 'Cô ấy có một cậu con trai đang học cấp hai.',
            },
            {
              id: 'dokkai-p3-mock-m7-p2-s2',
              jp: '{親子関係|おやこかんけい}は{悪|わる}くはない。',
              vi: 'Quan hệ mẹ con không tệ.',
            },
            {
              id: 'dokkai-p3-mock-m7-p2-s3',
              jp: '「ふつう」ということです。',
              vi: 'Tức là ở mức "bình thường".',
            },
            {
              id: 'dokkai-p3-mock-m7-p2-s4',
              jp: 'しかしその「ふつう」の{親子関係|おやこかんけい}でも、{最近|さいきん}では{息子|むすこ}が{母親|ははおや}に{平気|へいき}で、「このタコ」などというそうです。',
              vi: 'Thế nhưng ngay cả trong mối quan hệ mẹ con "bình thường" đó, gần đây cậu con trai cũng thản nhiên nói với mẹ những câu như "Đồ con bạch tuộc (đồ ngốc) này".',
              roleTag: 'Tình huống',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-p3',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p3-s1',
              jp: '「{早|はや}く{食|た}べて{学校|がっこう}へ{行|い}きなさい」などというと、きげんが{悪|わる}いときは、「うるさいな、タコ」と{答|こた}える。',
              vi: 'Khi mẹ bảo "Mau ăn rồi đi học đi" chẳng hạn, lúc tâm trạng không tốt cậu liền đáp lại: "Ồn ào quá, đồ bạch tuộc".',
            },
            {
              id: 'dokkai-p3-mock-m7-p3-s2',
              jp: '[[①それでその{母親|ははおや}はこう{切|き}り{返|かえ}す]]そうです。',
              vi: 'Thế rồi người mẹ đó đã đáp trả lại như thế này.',
              roleTag: 'Gạch chân ①',
            },
            {
              id: 'dokkai-p3-mock-m7-p3-s3',
              jp: '「ハーイ、タコでーすー♪」',
              vi: '"Vâ~ng, bạch tuộc đây ạ~♪"',
              roleTag: 'Lời đáp của mẹ',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-p4',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p4-s1',
              jp: 'シンガーですから、これをメロディにのせて{歌|うた}うように{答|こた}える。',
              vi: 'Vì là ca sĩ nên cô ấy đáp lại như đang hát theo giai điệu.',
            },
            {
              id: 'dokkai-p3-mock-m7-p4-s2',
              jp: 'タコのように{手足|てあし}をくにゃくにゃさせながら。',
              vi: 'Vừa hát vừa uốn éo tay chân mềm nhũn giống như con bạch tuộc.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-p5',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p5-s1',
              jp: 'これに{対|たい}して{息子|むすこ}は、ハーッとため{息|いき}をつくも{素直|すなお}に{食卓|しょくたく}につくそうです。',
              vi: 'Đáp lại điều đó, cậu con trai dù thở dài một tiếng "hà..." nhưng vẫn ngoan ngoãn ngồi vào bàn ăn.',
              roleTag: 'Phản ứng của con',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-p6',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p6-s1',
              jp: '{平凡|へいぼん}な{親子|おやこ}の{一風景|いちふうけい}のようですが、[[②{私|わたし}は{彼女|かのじょ}のこの{受|う}け{答|こた}えに{感心|かんしん}しました]]。',
              vi: 'Trông có vẻ như một khung cảnh bình dị của gia đình mẹ con, nhưng tôi đã rất thán phục trước cách đối đáp này của cô ấy.',
              roleTag: 'Gạch chân ②',
            },
            {
              id: 'dokkai-p3-mock-m7-p6-s2',
              jp: 'これ{以上|いじょう}の{回答|かいとう}はないような{気|き}がするのです。',
              vi: 'Tôi cảm thấy dường như không có câu trả lời nào tuyệt vời hơn thế nữa.',
            },
            {
              id: 'dokkai-p3-mock-m7-p6-s3',
              jp: 'まず、「タコ」といわれた{母親|ははおや}が「タコとはなんだ！」とはねつけず、「タコです」と{相手|あいて}の{言葉|ことば}を{受|う}け{止|と}めたという{点|てん}。',
              vi: 'Trước hết là điểm người mẹ khi bị gọi là "bạch tuộc" đã không gạt phăng đi bằng câu "Bạch tuộc là cái gì hả!", mà lại đón nhận lời nói của đối phương bằng câu "Vâng, bạch tuộc đây".',
              roleTag: 'Điểm thán phục 1',
            },
            {
              id: 'dokkai-p3-mock-m7-p6-s4',
              jp: 'そして、{字面|じづら}にするとうまく{伝|つた}わらないかもしれませんが、{身振|みぶ}りよろしく{歌|うた}にのせて{返|かえ}したということ。',
              vi: 'Và thứ hai là, dù viết thành mặt chữ có thể không truyền tải hết được, cô ấy đã đáp lại bằng cách hát theo điệu nhạc kèm cử chỉ khéo léo.',
              roleTag: 'Điểm thán phục 2',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-p7',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p7-s1',
              jp: 'それによって{母親|ははおや}{自身|じしん}が「タコ」という{侮蔑|ぶべつ}の{言葉|ことば}を、{心理的|しんりてき}に{体内|たいない}で{溶解|ようかい}させて{受|う}け{止|と}めることができる。（{中略|ちゅうりゃく}）',
              vi: 'Nhờ vậy mà bản thân người mẹ có thể làm tan biến lời lẽ miệt thị "bạch tuộc" về mặt tâm lý bên trong mình rồi đón nhận nó. (Lược bớt)',
              roleTag: 'Tác dụng tâm lý',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-p8',
          sentences: [
            {
              id: 'dokkai-p3-mock-m7-p8-s1',
              jp: 'そんな{感想|かんそう}を{私|わたし}はもちました。',
              vi: 'Tôi đã có cảm nhận như vậy.',
            },
            {
              id: 'dokkai-p3-mock-m7-p8-s2',
              jp: 'これは{勝手|かって}な{心理分析|しんりぶんせき}ですが、このやりとりがケータイメールでなされたら、[[③こうはいかない]]でしょう。',
              vi: 'Đây là phân tích tâm lý chủ quan của tôi thôi, nhưng nếu màn đối đáp này được thực hiện qua tin nhắn điện thoại thì có lẽ sẽ không được suôn sẻ như thế này đâu.',
              roleTag: 'Gạch chân ③ / Kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'やりとり',
          contentJp: '{息子|むすこ}「うるさいな、タコ」→ {母|はは}「ハーイ、タコでーすー♪」（{歌|うた}＋{身振|みぶ}り）→ {息子|むすこ}は{素直|すなお}に{食卓|しょくたく}へ。',
          contentVi: 'Con cáu gắt → Mẹ vừa hát vừa múa đáp lại → Con ngạc nhiên/hết phản kháng, ngồi vào bàn.',
          accent: 'neutral',
        },
        {
          label: '筆者が感心した点',
          contentJp: '①「タコです」と{相手|あいて}の{言葉|ことば}を{受|う}け{止|と}めた、②{身振|みぶ}りよろしく{歌|うた}にのせて{返|かえ}した。',
          contentVi: 'Tiếp nhận lời của con rồi biến thành thứ khác (hát + điệu bộ) để hóa giải lời xúc phạm.',
          accent: 'contrast',
        },
        {
          label: 'メールとの違い',
          contentJp: 'ケータイメール（{文字|もじ}だけ）では、{声|こえ}の{調子|ちょうし}や{身振|みぶ}りが{伝|つた}わらず、こうはいかない。',
          contentVi: 'Tin nhắn chỉ có mặt chữ, không truyền tải được giọng điệu và cử chỉ nên không thể có hiệu quả đó.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{息子|むすこ}の{反抗的|はんこうてき}な{言葉|ことば}を{否定|ひてい}せず、{歌|うた}と{身振|みぶ}りで{別|べつ}のものに変えて{返|かえ}した{母親|ははおや}の{対応|たいおう}に{筆者|ひっしゃ}は{感心|かんしん}し、{文字|もじ}だけのメールでは{伝|つた}わらない{非言語情報|ひげんごじょうほう}の{力|ちから}を{指摘|してき}している。',
      summaryVi:
        'Tác giả thán phục cách người mẹ đón nhận lời nói hỗn của con rồi biến tấu bằng điệu hát và cử chỉ để hóa giải căng thẳng, đồng thời chỉ ra rằng giao tiếp bằng tin nhắn chữ không thể truyền tải được những yếu tố phi ngôn ngữ đó.',
      readingTipsVi: [
        'Câu 9: Chú ý chi tiết "ハーッとため息をつくも素直に食卓につく" — cậu bé không còn nói lời hỗn nữa mà ngoan ngoãn ngồi vào bàn.',
        'Câu 11: Nối từ ý 「字面にするとうまく伝わらない」「身振りよろしく歌にのせて返した」 sang câu cuối về 「ケータイメール」.',
      ],
      vocabNotes: [
        {
          term: 'シンガー（注1：歌手）',
          type: 'vocab',
          meaningVi: 'ca sĩ',
        },
        {
          term: 'タコ（注2：悪口として使われている）',
          type: 'vocab',
          meaningVi: 'con bạch tuộc (ở đây dùng làm lời mắng/chửi đổng: đồ ngốc)',
        },
        {
          term: '侮蔑（注3：相手をばかにして下に見ること）',
          reading: 'ぶべつ',
          type: 'vocab',
          meaningVi: 'sự miệt thị, khinh thường',
        },
        {
          term: '溶解（注4：物を溶かすこと）',
          reading: 'ようかい',
          type: 'vocab',
          meaningVi: 'sự hòa tan, làm tan chảy',
        },
        {
          term: '切り返す',
          reading: 'きりかえす',
          type: 'vocab',
          meaningVi: 'đáp trả lại (một cách nhanh trí)',
        },
        {
          term: '字面',
          reading: 'じづら',
          type: 'vocab',
          meaningVi: 'mặt chữ, câu chữ viết ra',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m7-q9',
          number: 9,
          promptJp: '①[[それでその{母親|ははおや}はこう{切|き}り{返|かえ}す]]とあるが、{息子|むすこ}はどのように{反応|はんのう}したか。',
          promptVi: 'Sau khi người mẹ đáp trả như vậy (①), cậu con trai đã phản ứng thế nào?',
          correctKey: '3',
          evidenceSentenceIds: ['dokkai-p3-mock-m7-p5-s1'],
          explanationVi:
            'Trước phản ứng bất ngờ của mẹ, cậu con trai thở dài "hà..." nhưng vẫn ngoan ngoãn ngồi vào bàn ăn — cho thấy tâm trạng phản kháng đã dịu xuống và không nói lời miệt thị nữa. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{歌手|かしゅ}である{母親|ははおや}の{歌|うた}と{踊|おど}りに{感動|かんどう}し、{不機嫌|ふきげん}であったことを{忘|わす}れて{席|せき}についた。',
              meaningVi: 'Cảm động trước tiếng hát và điệu nhảy của người mẹ ca sĩ nên quên hết bực bội và ngồi vào bàn.',
              noteVi: 'Sai: Cậu bé thở dài 「ハーッとため息をつく」, không phải vì cảm động.',
            },
            {
              key: '2',
              text: '{母親|ははおや}にもっと{文句|もんく}をいいたいが、{母親|ははおや}に{怒|おこ}られるのが{怖|こわ}くて{席|せき}についた。',
              meaningVi: 'Muốn cằn nhằn thêm với mẹ nhưng sợ bị mẹ mắng nên đành ngồi vào bàn.',
              noteVi: 'Sai: Không hề có chi tiết nào nói cậu bé sợ mẹ.',
            },
            {
              key: '3',
              text: '{思|おも}いがけない{母親|ははおや}の{態度|たいど}に{驚|おどろ}き、それ{以上|いじょう}{侮蔑|ぶべつ}の{言葉|ことば}はいわずに{席|せき}についた。',
              meaningVi: 'Ngạc nhiên trước thái độ không ngờ của mẹ, không nói thêm lời miệt thị nào nữa mà ngồi vào bàn.',
              noteVi: 'Đúng: Phản ánh đúng chi tiết thở dài nhưng ngoan ngoãn ngồi vào bàn ăn.',
            },
            {
              key: '4',
              text: '{母親|ははおや}に{侮蔑|ぶべつ}の{言葉|ことば}をいったことを{後悔|こうかい}しながら{席|せき}についた。',
              meaningVi: 'Vừa hối hận vì đã nói lời miệt thị mẹ vừa ngồi vào bàn.',
              noteVi: 'Sai: Dù ngồi vào bàn ngoan ngoãn nhưng bài không viết là cậu bé hối hận.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-q10',
          number: 10,
          promptJp: '②[[{私|わたし}は{彼女|かのじょ}のこの{受|う}け{答|こた}えに{感心|かんしん}しました]]とあるが、{筆者|ひっしゃ}が{感心|かんしん}したのはどのような{点|てん}か。',
          promptVi: 'Tác giả đã thán phục (②) ở điểm nào trong cách đối đáp của người mẹ?',
          correctKey: '1',
          evidenceSentenceIds: ['dokkai-p3-mock-m7-p6-s3', 'dokkai-p3-mock-m7-p6-s4'],
          explanationVi:
            'Đoạn sau câu gạch chân nêu rõ 2 điểm: (1) đón nhận lời "tako" của con chứ không gạt phăng; (2) vừa hát vừa làm điệu bộ để đáp lại. Tức là tiếp nhận lời nói của con rồi biến nó thành một thứ khác (màn ca múa hài hước) để trả lại. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{息子|むすこ}の{言葉|ことば}を{受|う}け{入|い}れ、{別|べつ}のものにして{返|かえ}した{点|てん}',
              meaningVi: 'Điểm đón nhận lời nói của con trai rồi biến thành một thứ khác để đáp lại.',
              noteVi: 'Đúng: Khớp hoàn toàn với 「相手の言葉を受け止めた」 và 「身振りよろしく歌にのせて返した」.',
            },
            {
              key: '2',
              text: '{甘|あま}やかさずに{息子|むすこ}をきちんとした{人間|にんげん}に{育|そだ}てようとしている{点|てん}',
              meaningVi: 'Điểm không nuông chiều mà cố gắng nuôi dạy con thành người đàng hoàng.',
              noteVi: 'Sai: Bài không bàn về việc nghiêm khắc hay nuôi dạy con thành người.',
            },
            {
              key: '3',
              text: 'どんなときでも{怒|おこ}ったりせずに、{息子|むすこ}のやりたいようにやらせている{点|てん}',
              meaningVi: 'Điểm lúc nào cũng không nổi giận mà để con muốn làm gì thì làm.',
              noteVi: 'Sai: Mẹ vẫn yêu cầu con ăn cơm đi học, không phải để con muốn làm gì thì làm.',
            },
            {
              key: '4',
              text: '{息子|むすこ}の{侮蔑|ぶべつ}の{言葉|ことば}は{無視|むし}して、{怒|おこ}らずに{会話|かいわ}を{続|つづ}けようとした{点|てん}',
              meaningVi: 'Điểm phớt lờ lời miệt thị của con và không nổi giận để tiếp tục trò chuyện.',
              noteVi: 'Sai: Người mẹ không hề phớt lờ (無視) mà ngược lại đã đón nhận (受け止めた) lời nói đó.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m7-q11',
          number: 11,
          promptJp: 'ケータイメールでは③[[こうはいかない]]と{筆者|ひっしゃ}が{考|かんが}えるのはなぜか。',
          promptVi: 'Tại sao tác giả cho rằng qua tin nhắn điện thoại thì ③ sẽ không được như thế?',
          correctKey: '4',
          evidenceSentenceIds: ['dokkai-p3-mock-m7-p6-s4', 'dokkai-p3-mock-m7-p8-s2'],
          explanationVi:
            'Vì người mẹ đã "身振りよろしく歌にのせて返した" (vừa hát vừa làm điệu bộ), đó là thông tin phi ngôn ngữ mà qua mặt chữ của tin nhắn điện thoại ("字面にするとうまく伝わらない") không thể truyền tải được. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{微妙|びみょう}な{気持|きも}ちまで{文字|もじ}ではっきり{表現|ひょうげん}されてしまうから。',
              meaningVi: 'Vì ngay cả những cảm xúc tinh tế cũng bị thể hiện quá rõ ràng bằng chữ viết.',
              noteVi: 'Sai: Ngược lại, cảm xúc tinh tế không được biểu đạt trọn vẹn qua chữ viết.',
            },
            {
              key: '2',
              text: '{受|う}け{答|こた}えに{時間|じかん}がかかりすぎるから。',
              meaningVi: 'Vì việc nhắn tin qua lại mất quá nhiều thời gian.',
              noteVi: 'Sai: Bài không hề nhắc đến vấn đề thời gian.',
            },
            {
              key: '3',
              text: '{文字|もじ}だと、{息子|むすこ}の{反抗的|はんこうてき}な{態度|たいど}が{伝|つた}わらないから。',
              meaningVi: 'Vì nếu dùng chữ thì thái độ phản kháng của con trai không truyền đạt được.',
              noteVi: 'Sai: Điểm đáng chú ý không phải thái độ của con mà là cách người mẹ đáp trả.',
            },
            {
              key: '4',
              text: '{歌|うた}うような{声|こえ}の{調子|ちょうし}や{身振|みぶ}りが{伝|つた}わらないから。',
              meaningVi: 'Vì giọng điệu như đang hát và cử chỉ điệu bộ không truyền tải được.',
              noteVi: 'Đúng: Khớp với ý 「字面にするとうまく伝わらない」 về giọng hát và cử chỉ.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 8 (Trung văn 3 - Câu 12–14)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m8',
      badge: '問題 8 · Trung văn',
      titleVi: 'Nhìn xã hội Nhật Bản qua "tấm gương xa" ở nước ngoài (遠い鏡)',
      sourceCitation: '見田宗介『社会学入門』岩波書店',
      strategyTipJp:
        '{指示語|しじご}（「その{中|なか}」）と{比喩|ひゆ}（「{遠|とお}い{鏡|かがみ}」）が{何|なに}を{指|さ}しているかを{正確|せいかく}に{読|よ}み{取|と}る。{筆者|ひっしゃ}は「{異国|いこく}（{外国|がいこく}）」にいて、その{国|くに}の{新聞|しんぶん}を{通|とお}して{日本|にほん}を{見|み}ている。',
      strategyTipVi:
        'Xác định chính xác đại từ chỉ định 「その中」 và phép ẩn dụ 「遠い鏡」. Lưu ý vị trí của tác giả: đang ở nước ngoài, đọc báo của nước đó viết về Nhật Bản.',
      keywordsJp: ['{異国|いこく}', '{日本|にほん}のニュース', '{忙|いそが}しさの{無限連鎖|むげんれんさ}', '{遠|とお}い{鏡|かがみ}'],
      themeVi: 'Nhờ ở nước ngoài đọc tin tức về Nhật Bản mà có góc nhìn khách quan, khác lạ về chính đất nước mình',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m8-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m8-p1-s1',
              jp: '{遠|とお}くから{自分|じぶん}の{社会|しゃかい}を{見|み}る、という{経験|けいけん}のいちばん{直接的|ちょくせつてき}な{形|かたち}は、{異国|いこく}で{日本|にほん}のニュースを{見|み}る、という{機会|きかい}です。',
              vi: 'Hình thức trực tiếp nhất của trải nghiệm nhìn xã hội của chính mình từ phương xa là dịp xem tin tức về Nhật Bản khi đang ở nước ngoài.',
              roleTag: 'Mở bài / Ý chính',
            },
            {
              id: 'dokkai-p3-mock-m8-p1-s2',
              jp: 'ある{朝|あさ}、{小|ちい}さい{雑貨店|ざっかてん}の{前|まえ}の{石段|いしだん}に{腰|こし}を{下|お}ろして「{午前|ごぜん}」のバスを{待|ま}っていると、{新聞売|しんぶんう}りの{男|おとこ}の{子|こ}がきて「{日本|にほん}のことが{出|で}ているよ！」という。',
              vi: 'Một buổi sáng nọ, khi tôi đang ngồi trên bậc đá trước một cửa hàng tạp hóa nhỏ đợi chuyến xe buýt "buổi sáng", cậu bé bán báo chạy tới bảo: "Có tin về Nhật Bản đấy ạ!".',
              roleTag: 'Tình huống cụ thể',
            },
            {
              id: 'dokkai-p3-mock-m8-p1-s3',
              jp: '{日本|にほん}のアゲオという{埼玉|さいたま}{県|けん}の{駅|えき}で、{電車|でんしゃ}が{一時間|いちじかん}くらい{遅|おく}れたために{乗客|じょうきゃく}が{暴動|ぼうどう}を{起|お}こして、{駅長室|えきちょうしつ}の{窓|まど}がたたき{割|わ}られた、という{報道|ほうどう}だった。',
              vi: 'Đó là bản tin kể rằng tại một nhà ga tên Ageo ở tỉnh Saitama, Nhật Bản, vì tàu điện bị trễ khoảng một tiếng nên hành khách đã nổi loạn và đập vỡ cửa kính phòng trưởng ga.',
              roleTag: 'Nội dung bản tin',
            },
            {
              id: 'dokkai-p3-mock-m8-p1-s4',
              jp: '{世界|せかい}の{中|なか}にはずいぶん{気狂|きちが}いじみた{国々|くにぐに}がある、という{感|かん}じの{扱|あつか}いだった。',
              vi: 'Cách đưa tin mang hàm ý kiểu như: trên thế giới này có những đất nước thật điên rồ làm sao.',
              roleTag: 'Góc nhìn của báo nước ngoài',
            },
            {
              id: 'dokkai-p3-mock-m8-p1-s5',
              jp: 'ぼくは[[①その{中|なか}]]にいた{人間|にんげん}だから、{朝|あさ}の{通勤時間|つうきんじかん}の{五分|ごふん}―一〇{分|ふん}の{電車|でんしゃ}のおくれが、ビジネスマンにとってどんなに{大変|たいへん}なことか、よくわかる。',
              vi: 'Bởi tôi từng là người sống ở trong đó (Nhật Bản), nên tôi hiểu rất rõ việc tàu trễ 5–10 phút vào giờ đi làm buổi sáng là chuyện nghiêm trọng đến mức nào đối với giới nhân viên công sở.',
              roleTag: 'Gạch chân ①',
            },
            {
              id: 'dokkai-p3-mock-m8-p1-s6',
              jp: '{分刻|ふんきざ}みに{追|お}われる{時間|じかん}に{生活|せいかつ}がかけられているという、ぼくにとってはあたりまえであった{世界|せかい}が、〈{遠|とお}くの{狂気|きょうき}〉のようにふしぎな{奇怪|きかい}なものとして、{今|いま}ここでは{語|かた}られている。',
              vi: 'Thế giới mà cuộc sống bị đặt cược vào từng phút trôi qua — vốn là điều hiển nhiên đối với tôi — nay ở nơi đây lại được kể lại như một thứ kỳ quái đầy bí ẩn, tựa hồ "sự điên rồ ở phương xa".',
              roleTag: 'So sánh hai góc nhìn',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m8-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m8-p2-s1',
              jp: '{近代社会|きんだいしゃかい}の{基本|きほん}の{構造|こうぞう}は、ビジネスです。',
              vi: 'Cấu trúc cơ bản của xã hội hiện đại chính là business (công việc/kinh doanh).',
              roleTag: 'Khái quát xã hội hiện đại',
            },
            {
              id: 'dokkai-p3-mock-m8-p2-s2',
              jp: 'businessとはbusyness、「{忙|いそが}しさ」ということです。',
              vi: 'Business chính là busyness, nghĩa là "sự bận rộn".',
            },
            {
              id: 'dokkai-p3-mock-m8-p2-s3',
              jp: '「{忙|いそが}しさ」の{無限連鎖|むげんれんさ}のシステムとしての「{近代|きんだい}」のうわさ。',
              vi: 'Lời đồn về "thời hiện đại" như một hệ thống của chuỗi mắt xích bận rộn vô tận.',
            },
            {
              id: 'dokkai-p3-mock-m8-p2-s4',
              jp: '[[②{遠|とお}い{鏡|かがみ}]]に{映|うつ}された{狂気|きょうき}。',
              vi: 'Sự điên rồ được phản chiếu trong tấm gương xa.',
              roleTag: 'Gạch chân ②',
            },
            {
              id: 'dokkai-p3-mock-m8-p2-s5',
              jp: 'ぼくはその{中|なか}に{帰|かえ}って{行|い}くのだ。',
              vi: 'Và rồi tôi sẽ quay trở về trong cái thế giới đó.',
              roleTag: 'Kết bài',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（異国での体験）',
          contentJp: '{異国|いこく}の{新聞|しんぶん}で{日本|にほん}の{電車|でんしゃ}{遅|おく}れによる{暴動|ぼうどう}が「{気狂|きちが}いじみた{国|くに}」と{報道|ほうどう}される。{自分|じぶん}にはあたりまえだった{世界|せかい}が{奇怪|きかい}に{見|み}える。',
          contentVi: 'Đoạn 1: Ở nước ngoài đọc báo thấy Nhật bị coi là "kỳ quái/điên rồ" chỉ vì tàu trễ → thế giới quen thuộc hiện lên dưới góc nhìn mới.',
          accent: 'neutral',
        },
        {
          label: '第2段落（近代の考察）',
          contentJp: '{近代社会|きんだいしゃかい}＝「{忙|いそが}しさ」の{無限連鎖|むげんれんさ}。{遠|とお}い{鏡|かがみ}（{異国|いこく}の{新聞|しんぶん}）に{映|うつ}された{日本|にほん}の{姿|すがた}。',
          contentVi: 'Đoạn 2: Xã hội hiện đại là chuỗi bận rộn vô tận; báo chí nước ngoài là "tấm gương xa" phản chiếu Nhật Bản.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{異国|いこく}の{新聞|しんぶん}（＝{遠|とお}い{鏡|かがみ}）で{日本|にほん}のニュースを{読|よ}むことで、それまであたりまえだった{日本社会|にほんしゃかい}の「{忙|いそが}しさ」を{異|こと}なる{視点|してん}から{見|み}ることができたと{筆者|ひっしゃ}は{述|の}べている。',
      summaryVi:
        'Bằng việc đọc tin tức về Nhật Bản trên báo chí nước ngoài ("tấm gương xa"), tác giả đã có thể nhìn nhận lại "sự bận rộn" vốn từng là điều hiển nhiên của xã hội Nhật từ một góc nhìn khác biệt.',
      readingTipsVi: [
        'Câu 12: 「その中」 có thể dễ bị nhầm với cửa hàng tạp hóa hay nhà ga — hãy hỏi "nhờ ở trong đâu mà hiểu được 5–10 phút tàu trễ rất nghiêm trọng?" → chính là sống ở xã hội Nhật Bản.',
        'Câu 13: "Gương" là vật phản chiếu hình ảnh. Tờ báo ở đất nước xa xôi nơi tác giả đang ở phản chiếu hình ảnh nước Nhật → 「遠い鏡」 = tờ báo mà người dân ở đất nước tác giả đang ở đọc.',
      ],
      vocabNotes: [
        {
          term: '異国（注1：外国）',
          reading: 'いこく',
          type: 'vocab',
          meaningVi: 'nước ngoài, xứ người',
        },
        {
          term: '狂気（注2：精神状態が正常でないこと）',
          reading: 'きょうき',
          type: 'vocab',
          meaningVi: 'sự điên cuồng, điên rồ',
        },
        {
          term: '奇怪（注3：常識では考えられないほど変わっていて不気味なこと）',
          reading: 'きかい',
          type: 'vocab',
          meaningVi: 'kỳ quái, quái dị',
        },
        {
          term: '連鎖（注4：つながっていること）',
          reading: 'れんさ',
          type: 'vocab',
          meaningVi: 'chuỗi liên kết, mắt xích',
        },
        {
          term: '分刻み',
          reading: 'ふんきざみ',
          type: 'vocab',
          meaningVi: 'chia nhỏ từng phút một (lịch trình dày đặc từng phút)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m8-q12',
          number: 12,
          promptJp: '①[[その{中|なか}]]とはどこか。',
          promptVi: '① "Trong đó" chỉ nơi nào?',
          correctKey: '4',
          evidenceSentenceIds: ['dokkai-p3-mock-m8-p1-s5', 'dokkai-p3-mock-m8-p1-s6'],
          explanationVi:
            'Nhờ từng sống "trong đó", tác giả mới hiểu tại sao việc tàu trễ 5–10 phút buổi sáng lại nghiêm trọng với giới công sở, và gọi đó là "thế giới vốn hiển nhiên đối với tôi". Đó chính là xã hội Nhật Bản. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{雑貨店|ざっかてん}',
              meaningVi: 'Cửa hàng tạp hóa',
              noteVi: 'Sai: Đây chỉ là nơi tác giả ngồi đợi xe buýt ở nước ngoài.',
            },
            {
              key: '2',
              text: '{駅長室|えきちょうしつ}',
              meaningVi: 'Phòng trưởng ga',
              noteVi: 'Sai: Đây là nơi bị đập vỡ cửa kính trong vụ bạo loạn.',
            },
            {
              key: '3',
              text: '{暴動|ぼうどう}が{起|お}きた{電車|でんしゃ}',
              meaningVi: 'Chuyến tàu nơi xảy ra bạo loạn',
              noteVi: 'Sai: Tác giả đang ở nước ngoài đọc báo, không ở hiện trường vụ bạo loạn.',
            },
            {
              key: '4',
              text: '{日本|にほん}',
              meaningVi: 'Nhật Bản',
              noteVi: 'Đúng: Chỉ xã hội Nhật Bản nơi tác giả từng sinh sống.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m8-q13',
          number: 13,
          promptJp: '②[[{遠|とお}い{鏡|かがみ}]]とは{何|なに}を{指|さ}しているか。',
          promptVi: '② "Tấm gương xa" ám chỉ điều gì?',
          correctKey: '2',
          evidenceSentenceIds: ['dokkai-p3-mock-m8-p1-s1', 'dokkai-p3-mock-m8-p1-s2', 'dokkai-p3-mock-m8-p2-s4'],
          explanationVi:
            '"Tấm gương" phản chiếu hình ảnh nước Nhật ở đây chính là tờ báo/bản tin ở đất nước xa xôi nơi tác giả đang ở. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{筆者|ひっしゃ}が{今|いま}いる{国|くに}から{遠|とお}く{離|はな}れた{日本|にほん}の{人々|ひとびと}の{考|かんが}え',
              meaningVi: 'Suy nghĩ của người Nhật ở rất xa đất nước tác giả đang sống',
              noteVi: 'Sai: "Gương" là thứ phản chiếu (báo chí), không phải suy nghĩ của người Nhật.',
            },
            {
              key: '2',
              text: '{筆者|ひっしゃ}が{今|いま}いる{国|くに}の{人々|ひとびと}が{読|よ}む{新聞|しんぶん}',
              meaningVi: 'Tờ báo mà người dân ở đất nước tác giả đang sống đọc',
              noteVi: 'Đúng: Tờ báo nước ngoài đó phản chiếu hình ảnh nước Nhật từ phương xa.',
            },
            {
              key: '3',
              text: '{筆者|ひっしゃ}が{今|いま}いる{国|くに}でも{日本|にほん}でもないところの{報道|ほうどう}',
              meaningVi: 'Bản tin ở một nơi không phải Nhật Bản cũng chẳng phải nước tác giả đang ở',
              noteVi: 'Sai: Tác giả đọc tờ báo ngay tại đất nước mình đang ở (cậu bé bán báo mang đến).',
            },
            {
              key: '4',
              text: '{暴動|ぼうどう}を{起|お}こした{人々|ひとびと}のものの{見方|みかた}',
              meaningVi: 'Cách nhìn nhận sự việc của những người gây ra bạo loạn',
              noteVi: 'Sai: Những người gây bạo loạn là hình ảnh bị phản chiếu trong gương, không phải tấm gương.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m8-q14',
          number: 14,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['dokkai-p3-mock-m8-p1-s1', 'dokkai-p3-mock-m8-p1-s6'],
          explanationVi:
            'Câu mở đầu và đoạn so sánh đều khẳng định trải nghiệm nhìn xã hội mình từ xa: nhờ ở nước ngoài đọc báo nước đó mà thấy được thế giới vốn hiển nhiên của Nhật Bản dưới một góc nhìn khác biệt. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{今|いま}いる{国|くに}の{様子|ようす}が{少|すこ}しずつわかってきて、この{国|くに}でずっと{過|す}ごしたい{気持|きも}ちになった。',
              meaningVi: 'Dần hiểu được tình hình đất nước đang ở và nảy sinh mong muốn sống mãi ở đây.',
              noteVi: 'Sai: Không hề nói muốn sống mãi ở nước ngoài (câu cuối nói "tôi sẽ quay trở về").',
            },
            {
              key: '2',
              text: '{外国|がいこく}で{日本|にほん}のニュースを{知|し}り、{日本|にほん}がなつかしく{感|かん}じられ、{帰|かえ}りたい{気持|きも}ちになった。',
              meaningVi: 'Biết tin về Nhật ở nước ngoài nên thấy nhớ Nhật và muốn quay về.',
              noteVi: 'Sai: Bài không viết tác giả thấy nhớ nhà hay muốn về.',
            },
            {
              key: '3',
              text: '{外国|がいこく}にきて、その{国|くに}の{新聞|しんぶん}を{読|よ}むことによって、{日本|にほん}を{異|こと}なる{視点|してん}から{見|み}ることができた。',
              meaningVi: 'Nhờ sang nước ngoài và đọc báo của nước đó, tác giả đã có thể nhìn Nhật Bản từ một góc nhìn khác.',
              noteVi: 'Đúng: Khớp hoàn toàn với câu mở đầu và nội dung toàn bài.',
            },
            {
              key: '4',
              text: '{外国|がいこく}にきて、その{国|くに}と{日本|にほん}との{違|ちが}いがわかり、その{国|くに}の{不思議|ふしぎ}さと{狂気|きょうき}に{気|き}づいた。',
              meaningVi: 'Sang nước ngoài, hiểu sự khác biệt với Nhật và nhận ra sự kỳ lạ, điên rồ của nước đó.',
              noteVi: 'Sai: Sự kỳ lạ và điên rồ là cách báo nước đó nói về Nhật Bản, không phải tác giả nhận xét về nước đó.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 9 (Tổng hợp A & B - Câu 15–16)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m9',
      badge: '問題 9 · Tổng hợp A & B',
      titleVi: 'Trẻ em đọc truyện bộ dài kỳ (子供とシリーズ本)',
      sourceCitation: 'B：脇明子『読む力は生きる力』岩波書店',
      strategyTipJp:
        'AとBの{共通点|きょうつうてん}と{立場|たちば}の{違|ちが}い（{肯定的|こうてきてき}か{否定的|ひていてき}か）を{対比|たいひ}しながら{読|よ}む。',
      strategyTipVi:
        'Đọc đối chiếu bài A và bài B theo 2 trục: (1) điểm chung cả hai đều nhắc tới, và (2) lập trường tán thành hay phản đối việc trẻ em đọc truyện bộ.',
      keywordsJp: ['シリーズ{本|ほん}', 'A：{貴重|きちょう}・{第一歩|だいいっぽ}', 'B：{誘惑的|ゆうわくてき}・{明|あき}らかに{問題|もんだい}'],
      themeVi: 'Hai quan điểm trái ngược nhau về việc trẻ em đọc các bộ sách dài kỳ (series)',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m9-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m9-p1-s1',
              jp: '【A】{読書好|どくしょず}きの{子供|こども}たちに、おすすめの{本|ほん}を{聞|き}いてみると、「〇〇という{登場人物|とうじょうじんぶつ}が{活躍|かつやく}するシリーズ{本|ほん}！」という{答|こた}えがよく{返|かえ}ってくる。',
              vi: '【Bài A】Khi thử hỏi những đứa trẻ thích đọc sách về cuốn sách đáng đọc, câu trả lời thường nhận được là: "Bộ truyện có nhân vật ○○ hoạt động sôi nổi!".',
              roleTag: 'A · Độ phổ biến',
            },
            {
              id: 'dokkai-p3-mock-m9-p1-s2',
              jp: '{親世代|おやせだい}にも「{名探偵|めいたんてい}シャーロック・ホームズ」などに{夢中|むちゅう}になった{人|ひと}がいることだろう。',
              vi: 'Ngay cả ở thế hệ cha mẹ cũng có không ít người từng say mê những bộ như "Thám tử lừng danh Sherlock Holmes".',
            },
            {
              id: 'dokkai-p3-mock-m9-p1-s3',
              jp: '{今|いま}は、{子供向|こどもむ}けのシリーズものが{数多|かずおお}く{出版|しゅっぱん}されている。',
              vi: 'Hiện nay, sách bộ dành cho trẻ em được xuất bản rất nhiều.',
            },
            {
              id: 'dokkai-p3-mock-m9-p1-s4',
              jp: '3{人組|にんぐみ}の{少年|しょうねん}が{町|まち}に{起|お}きた{事件|じけん}を{解決|かいけつ}するシリーズ、{小学生|しょうがくせい}の{女|おんな}の{子|こ}が{温泉|おんせん}の{女主人候補|おんなしゅじんこうほ}として{活躍|かつやく}するシリーズ、などが{代表的|だいひょうてき}だ。',
              vi: 'Tiêu biểu có thể kể đến bộ truyện về nhóm 3 thiếu niên phá giải các vụ án xảy ra trong thị trấn, hay bộ truyện về cô bé học sinh tiểu học phấn đấu làm bà chủ nhà trọ suối nước nóng.',
              roleTag: 'A · Ví dụ nội dung',
            },
            {
              id: 'dokkai-p3-mock-m9-p1-s5',
              jp: 'こうした{本|ほん}に{親|した}しんでいる{子供|こども}は「{次|つぎ}はどんな{展開|てんかい}になるんだろう」とわくわくして{次|つぎ}の{巻|かん}へと{読|よ}み{進|すす}み、{楽|たの}しい{読書体験|どくしょたいけん}を{重|かさ}ねていく。',
              vi: 'Những đứa trẻ yêu thích loại sách này sẽ hồi hộp tự hỏi "Không biết tiếp theo sẽ diễn biến ra sao?" rồi đọc sang tập tiếp theo, tích lũy dần những trải nghiệm đọc sách vui vẻ.',
            },
            {
              id: 'dokkai-p3-mock-m9-p1-s6',
              jp: '{子供時代|こどもじだい}のこうした{経験|けいけん}は{貴重|きちょう}である。',
              vi: 'Những trải nghiệm như vậy thời thơ ấu thật đáng quý.',
              roleTag: 'A · Lập trường khẳng định',
            },
            {
              id: 'dokkai-p3-mock-m9-p1-s7',
              jp: '{将来|しょうらい}の{読書習慣|どくしょしゅうかん}への{第一歩|だいいっぽ}と{言|い}えるからだ。',
              vi: 'Bởi vì có thể nói đó là bước đầu tiên hướng tới thói quen đọc sách trong tương lai.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m9-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m9-p2-s1',
              jp: '【B】シリーズものというのは、だれにとっても{誘惑的|ゆうわくてき}な{存在|そんざい}です。',
              vi: '【Bài B】Sách bộ dài kỳ là một thứ đầy cám dỗ đối với bất kỳ ai.',
              roleTag: 'B · Độ hấp dẫn',
            },
            {
              id: 'dokkai-p3-mock-m9-p2-s2',
              jp: '{読書好|どくしょず}きな{大人|おとな}でも、{気楽|きらく}に{本|ほん}を{楽|たの}しみたいときには、{好|す}きな{作家|さっか}のおなじみのシリーズを{選|えら}びがちですが、それは、{基本設定|きほんせってい}や{主|おも}な{登場人物|とうじょうじんぶつ}がわかっていて、その{世界|せかい}に{入|はい}りこみやすく、{入|はい}ってみたら{苦手|にがて}な{世界|せかい}だったという{心配|しんぱい}もいらないからです。',
              vi: 'Ngay cả người lớn thích đọc sách, khi muốn thưởng thức sách một cách thoải mái cũng hay chọn bộ truyện quen thuộc của tác giả yêu thích; đó là vì đã nắm rõ bối cảnh cơ bản và các nhân vật chính nên dễ nhập tâm vào thế giới đó, lại không phải lo lắng chuyện đọc vào mới thấy không hợp gu.',
            },
            {
              id: 'dokkai-p3-mock-m9-p2-s3',
              jp: '{読書力|どくしょりょく}のない{子|こ}どもならなおさらで、{数|かず}をかせぎたいときには、{探|さが}すのも{楽|らく}、{読|よ}むのも{楽|らく}というのは、とても{大|おお}きな{誘惑|ゆうわく}です。（{中略|ちゅうりゃく}）',
              vi: 'Với trẻ em chưa có nhiều năng lực đọc thì điều đó lại càng đúng; khi muốn chạy theo số lượng sách đã đọc, việc vừa dễ tìm vừa dễ đọc là một sự cám dỗ rất lớn. (Lược bớt)',
            },
            {
              id: 'dokkai-p3-mock-m9-p2-s4',
              jp: 'しかし、{成長期|せいちょうき}の{子|こ}どもの{時間|じかん}は、{九歳|きゅうさい}の{一年|いちねん}と{十歳|じゅっさい}の{一年|いちねん}とではまるでちがう、かけがえのないものであって、その{貴重|きちょう}な{時間|じかん}が、{一人|ひとり}の{作家|さっか}の{一つ|ひとつ}の{世界|せかい}に{長期|ちょうき}にわたって{占領|せんりょう}されてしまうというのは、たとえそのシリーズの{内容|ないよう}がそう{悪|わる}くなくても、{明|あき}らかに{問題|もんだい}です。',
              vi: 'Thế nhưng, thời gian của trẻ em đang tuổi phát triển là thứ vô giá, một năm ở tuổi lên 9 và một năm ở tuổi lên 10 khác hẳn nhau; việc khoảng thời gian quý báu đó bị chiếm giữ suốt thời gian dài bởi một thế giới của một tác giả duy nhất — dù nội dung bộ truyện không quá tệ — rõ ràng là một vấn đề.',
              roleTag: 'B · Lập trường phủ định',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '共通点',
          contentJp: 'A「おすすめの{本|ほん}でよく{返|かえ}ってくる／{夢中|むちゅう}」・B「だれにとっても{誘惑的|ゆうわくてき}」→ シリーズものは{人気|にんき}がある。',
          contentVi: 'Điểm chung: Cả A và B đều cho thấy truyện bộ (series) rất được yêu thích, phổ biến.',
          accent: 'neutral',
        },
        {
          label: '文章Aの立場',
          contentJp: '{楽|たの}しい{読書体験|どくしょたいけん}・{貴重|きちょう}・{将来|しょうらい}の{読書習慣|どくしょしゅうかん}への{第一歩|だいいっぽ} → 【{肯定的|こうてきてき}な{立場|たちば}】',
          contentVi: 'Bài A: Trải nghiệm quý giá, bước đầu cho thói quen đọc sách → Tán thành / Tích cực.',
          accent: 'contrast',
        },
        {
          label: '文章Bの立場',
          contentJp: '{貴重|きちょう}な{時間|じかん}が{一つ|ひとつ}の{世界|せかい}に{占領|せんりょう}されるのは{明|あき}らかに{問題|もんだい} → 【{否定的|ひていてき}な{立場|たちば}】',
          contentVi: 'Bài B: Chiếm mất thời gian quý giá tuổi lớn của trẻ, rõ ràng có vấn đề → Phê phán / Tiêu cực.',
          accent: 'main',
        },
      ],
      summaryJp:
        'AとBはともにシリーズ{本|ほん}の{人気|にんき}に{触|ふ}れているが、Aは{子供|こども}の{読書習慣|どくしょしゅうかん}につながるとして{肯定的|こうてきてき}であるのに{対|たい}し、Bは{成長期|せいちょうき}の{貴重|きちょう}な{時間|じかん}が{占領|せんりょう}されるとして{否定的|ひていてき}な{立場|たちば}をとっている。',
      summaryVi:
        'Cả bài A và B đều đề cập đến sức hút của truyện bộ dài kỳ, nhưng trong khi A ủng hộ vì giúp hình thành thói quen đọc sách cho trẻ, thì B lại phản đối vì cho rằng nó chiếm mất khoảng thời gian phát triển quý giá của trẻ.',
      readingTipsVi: [
        'Khi làm bài A/B, hãy kẻ nhanh bảng 2 cột: "A có gì / B có gì" để loại ngay những chi tiết chỉ xuất hiện ở 1 bài.',
      ],
      vocabNotes: [
        {
          term: 'シャーロック・ホームズ（注1：イギリスの小説の主人公）',
          type: 'vocab',
          meaningVi: 'Sherlock Holmes (nhân vật chính tiểu thuyết trinh thám Anh)',
        },
        {
          term: '数をかせぐ（注2：ここでは、読んだ本の冊数を増やして学校での評価を高くすること）',
          reading: 'かずをかせぐ',
          type: 'expression',
          meaningVi: 'chạy theo số lượng (đọc nhiều cuốn để lấy thành tích/đánh giá cao ở trường)',
        },
        {
          term: '誘惑的',
          reading: 'ゆうわくてき',
          type: 'vocab',
          meaningVi: 'có tính cám dỗ, lôi cuốn mạnh',
        },
        {
          term: 'かけがえのない',
          type: 'vocab',
          meaningVi: 'vô giá, không gì thay thế được',
        },
        {
          term: '占領する',
          reading: 'せんりょうする',
          type: 'vocab',
          meaningVi: 'chiếm giữ, chiếm lĩnh',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m9-q15',
          number: 15,
          promptJp: 'AとBのどちらの{文章|ぶんしょう}にも{書|か}かれている{内容|ないよう}はどれか。',
          promptVi: 'Nội dung nào được viết trong cả hai đoạn văn A và B?',
          correctKey: '2',
          evidenceSentenceIds: ['dokkai-p3-mock-m9-p1-s1', 'dokkai-p3-mock-m9-p1-s2', 'dokkai-p3-mock-m9-p2-s1'],
          explanationVi:
            'Bài A viết trẻ thích đọc sách hay nhắc đến sách bộ và thế hệ cha mẹ cũng từng say mê; bài B viết sách bộ là thứ đầy lôi cuốn với bất kỳ ai (cả người lớn lẫn trẻ em). Tức cả hai đều nhắc đến sự thật là sách bộ rất được ưa chuộng. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: 'シリーズものの{内容|ないよう}の{具体例|ぐたいれい}',
              meaningVi: 'Ví dụ cụ thể về nội dung của sách bộ',
              noteVi: 'Sai: Chỉ có ở bài A (nhóm 3 thiếu niên phá án, cô bé ở khu suối nước nóng...).',
            },
            {
              key: '2',
              text: 'シリーズものは{人気|にんき}があるという{事実|じじつ}',
              meaningVi: 'Sự thật là sách bộ dài kỳ rất được ưa chuộng / có sức hút',
              noteVi: 'Đúng: Có trong cả bài A lẫn bài B.',
            },
            {
              key: '3',
              text: 'シリーズものが{好|す}きな{子供|こども}の{年齢|ねんれい}の{例|れい}',
              meaningVi: 'Ví dụ về độ tuổi của trẻ thích sách bộ',
              noteVi: 'Sai: Tuổi cụ thể (9 tuổi, 10 tuổi) chỉ có ở bài B.',
            },
            {
              key: '4',
              text: '{大人|おとな}が{子供|こども}にシリーズものを{読|よ}ませたがる{理由|りゆう}',
              meaningVi: 'Lý do người lớn muốn cho trẻ em đọc sách bộ',
              noteVi: 'Sai: Không được viết ở cả hai bài.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m9-q16',
          number: 16,
          promptJp: '{子供|こども}がシリーズものを{読|よ}むことについて、Aの{筆者|ひっしゃ}とBの{筆者|ひっしゃ}はどのような{立場|たちば}をとっているか。',
          promptVi: 'Về việc trẻ em đọc sách bộ, tác giả A và tác giả B giữ lập trường như thế nào?',
          correctKey: '1',
          evidenceSentenceIds: ['dokkai-p3-mock-m9-p1-s6', 'dokkai-p3-mock-m9-p1-s7', 'dokkai-p3-mock-m9-p2-s4'],
          explanationVi:
            'Bài A đánh giá đây là "trải nghiệm đọc sách vui vẻ", "đáng quý", "bước đầu cho thói quen đọc sách" → lập trường tán thành (肯定的). Bài B khẳng định việc thời gian quý giá bị chiếm giữ bởi một thế giới "rõ ràng là vấn đề" → lập trường phản đối (否定的). Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: 'Aは{肯定的|こうてきてき}な{立場|たちば}だが、Bは{否定的|ひていてき}な{立場|たちば}である。',
              meaningVi: 'A có lập trường tán thành (tích cực), còn B có lập trường phản đối (tiêu cực).',
              noteVi: 'Đúng: Phản ánh chính xác lập trường đối lập của hai tác giả.',
            },
            {
              key: '2',
              text: 'Aは{肯定的|こうてきてき}な{立場|たちば}だが、Bは{立場|たちば}を{明|あき}らかにしていない。',
              meaningVi: 'A tán thành, còn B không nêu rõ lập trường.',
              noteVi: 'Sai: B nêu rất rõ rằng đó là 「明らかに問題です」.',
            },
            {
              key: '3',
              text: 'Aは{立場|たちば}を{明|あき}らかにしていないが、Bは{否定的|ひていてき}な{立場|たちば}である。',
              meaningVi: 'A không nêu rõ lập trường, còn B phản đối.',
              noteVi: 'Sai: A nêu rất rõ quan điểm tán thành.',
            },
            {
              key: '4',
              text: 'AもBも{立場|たちば}を{明|あき}らかにしていない。',
              meaningVi: 'Cả A và B đều không nêu rõ lập trường.',
              noteVi: 'Sai.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 10 (Trường văn - Câu 17–19)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m10',
      badge: '問題 10 · Trường văn',
      titleVi: 'Giới trẻ ngày nay và vai trò của "Thầy cô" (若者と先生)',
      sourceCitation: '香山リカ『若者の法則』岩波書店',
      strategyTipJp:
        '{長文|ちょうぶん}は{段落|だんらく}ごとに{役割|やくわり}をまとめる。{第|だい}1～2{段落|だんらく}（{現象|げんしょう}：{先生|せんせい}への{関心|かんしん}）→ {第|だい}3～4{段落|だんらく}（{理由|りゆう}1：{関係性|かんけいせい}がはっきりした{大人|おとな}）→ {第|だい}5～6{段落|だんらく}（{理由|りゆう}2：{自分|じぶん}の{位置|いち}づけと{安心感|あんしんかん}）。',
      strategyTipVi:
        'Với trường văn, hãy tóm tắt từng cụm đoạn: Đoạn 1–2 (Hiện tượng: giới trẻ hay nói về thầy cô) → Đoạn 3–4 (Nguyên nhân: người lớn có vai trò rõ ràng ngày càng hiếm, khác cha mẹ kiểu "bạn bè") → Đoạn 5–6 (Bản chất: giúp người trẻ định vị bản thân và thấy an tâm).',
      keywordsJp: ['{先生|せんせい}', '{関係性|かんけいせい}のはっきりした{大人|おとな}', '“{友|とも}だち{親子|おやこ}”', '{位置|いち}づける', '{安心|あんしん}できる{存在|そんざい}'],
      themeVi: 'Lý do giới trẻ ngày nay đặc biệt quan tâm và trân trọng mối quan hệ với thầy cô giáo',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m10-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m10-p1-s1',
              jp: '{今|いま}の{若者|わかもの}は{学校|がっこう}の{先生|せんせい}などに{関心|かんしん}がないのかと{言|い}うと、そんなことはない。',
              vi: 'Nếu hỏi rằng giới trẻ ngày nay liệu có thờ ơ với thầy cô giáo ở trường hay không, thì không hề như vậy.',
              roleTag: 'Đoạn 1 · Đặt vấn đề',
            },
            {
              id: 'dokkai-p3-mock-m10-p1-s2',
              jp: '{逆|ぎゃく}に{大学生|だいがくせい}の{集|あつ}まりに{顔|かお}を{出|だ}すと、{教員|きょういん}の{話題|わだい}があまりに{多|おお}く{出|で}てくるので{驚|おどろ}くことがある。',
              vi: 'Ngược lại, khi ghé vào các buổi tụ tập của sinh viên đại học, có lúc ta phải ngạc nhiên vì câu chuyện về giảng viên xuất hiện quá đỗi nhiều.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m10-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m10-p2-s1',
              jp: 'では、{彼|かれ}らはいったい{先生|せんせい}や{教員|きょういん}の{何|なに}について{話|はな}しているのか。',
              vi: 'Vậy rốt cuộc họ đang nói về điều gì ở thầy cô và giảng viên?',
              roleTag: 'Đoạn 2 · Nội dung chuyện',
            },
            {
              id: 'dokkai-p3-mock-m10-p2-s2',
              jp: 'それは、{一言|ひとこと}で{言|い}えばウワサ{話|ばなし}である。',
              vi: 'Nói gọn trong một từ thì đó là chuyện tầm phào, bàn tán.',
            },
            {
              id: 'dokkai-p3-mock-m10-p2-s3',
              jp: '「〇〇{先生|せんせい}、このあいだ{若|わか}い{女性|じょせい}と{歩|ある}いているのを{見|み}ちゃった」「××{先生|せんせい}って、おしゃれだよね」といった{何気|なにげ}ないウワサを{延々|えんえん}と{語|かた}り{合|あ}っては、{笑|わら}ったりびっくりしたりしている。',
              vi: 'Họ cứ kể cho nhau nghe triền miên những chuyện phiếm vu vơ kiểu "Hôm trước tớ thấy thầy ○○ đi cùng một cô gái trẻ đấy", "Thầy ×× ăn mặc sành điệu nhỉ", rồi cùng cười đùa hay ngạc nhiên.',
            },
            {
              id: 'dokkai-p3-mock-m10-p2-s4',
              jp: 'もちろん、{時|とき}には{授業|じゅぎょう}やテストの{話題|わだい}になることもあるが、それにしても「あの{先生|せんせい}、{授業|じゅぎょう}のときってけっこう{笑顔|えがお}がかわいいよね」などと、{内容|ないよう}ではなくてそのときの{様子|ようす}などについての{話|はなし}になることが{多|おお}い。',
              vi: 'Tất nhiên đôi khi cũng nói về giờ học hay bài kiểm tra, nhưng ngay cả thế thì cũng thường bàn về dáng vẻ lúc đó như "Thầy ấy lúc giảng bài cười trông dễ thương phết nhỉ" chứ không phải nội dung bài học.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m10-p3',
          sentences: [
            {
              id: 'dokkai-p3-mock-m10-p3-s1',
              jp: '{彼|かれ}らが、{共通|きょうつう}の{知|し}り{合|あ}いであるほかの{大人|おとな}――だれかの{親|おや}やどこかの{店員|てんいん}など――についてそうやって{語|かた}り{合|あ}っているのを{見|み}ることは{少|すく}ない。',
              vi: 'Hiếm khi thấy họ bàn tán với nhau như vậy về những người lớn quen biết chung khác — như cha mẹ của ai đó hay nhân viên cửa hàng nào đó.',
              roleTag: 'Đoạn 3 · Đối chiếu',
            },
            {
              id: 'dokkai-p3-mock-m10-p3-s2',
              jp: '「{先生|せんせい}」というのは、{若者|わかもの}にとってある{特別|とくべつ}な{意味|いみ}を{持|も}つ{大人|おとな}であるようだ。',
              vi: '"Thầy cô" dường như là kiểu người lớn mang một ý nghĩa đặc biệt nào đó đối với giới trẻ.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m10-p4',
          sentences: [
            {
              id: 'dokkai-p3-mock-m10-p4-s1',
              jp: 'その{意味|いみ}でいちばん{大|おお}きいのは、やはり{自分|じぶん}と{密接|みっせつ}にして{特殊|とくしゅ}な{関係|かんけい}にある、ということだと{思|おも}う。',
              vi: 'Xét về ý nghĩa đó, điều lớn nhất tôi nghĩ chính là việc thầy cô có mối quan hệ mật thiết nhưng đặc thù với bản thân người trẻ.',
              roleTag: 'Đoạn 4 · Phân tích nguyên nhân',
            },
            {
              id: 'dokkai-p3-mock-m10-p4-s2',
              jp: '{先生|せんせい}は{自分|じぶん}に{何|なに}かを{定期的|ていきてき}に{教|おし}えてくれる{大人|おとな}であり、さらには{成績|せいせき}や{進級|しんきゅう}、{卒業|そつぎょう}などを{決定|けってい}する{権利|けんり}を{持|も}つ{大人|おとな}である。',
              vi: 'Thầy cô là người lớn định kỳ dạy cho mình điều gì đó, hơn nữa còn là người lớn nắm quyền quyết định thành tích, việc lên lớp, tốt nghiệp, v.v.',
            },
            {
              id: 'dokkai-p3-mock-m10-p4-s3',
              jp: '{今|いま}の{若者|わかもの}たちにとって、そういう{関係性|かんけいせい}のはっきりした{大人|おとな}というのは、よく{考|かんが}えてみるとそう{多|おお}くない。',
              vi: 'Đối với giới trẻ ngày nay, nếu ngẫm kỹ thì những người lớn có mối quan hệ rạch ròi như thế không hề nhiều.',
            },
            {
              id: 'dokkai-p3-mock-m10-p4-s4',
              jp: '{親戚|しんせき}づき{合|あ}いも{減|へ}り、{町内会長|ちょうないかいちょう}や{近所|きんじょ}のご{意見番|いけんばん}といった、{役割|やくわり}の{明確|めいかく}な{大人|おとな}も{身|み}のまわりから{姿|すがた}を{消|け}しつつある。',
              vi: 'Quan hệ họ hàng cũng thưa dần, những người lớn có vai trò rõ ràng như trưởng khu phố hay người lớn tuổi hay nhắc nhở trong xóm cũng đang dần biến mất khỏi xung quanh họ.',
            },
            {
              id: 'dokkai-p3-mock-m10-p4-s5',
              jp: '{親|おや}でさえ、“{友|とも}だち{親子|おやこ}”と{言|い}われるように、[[①{自分|じぶん}とほとんど{地続|じつづ}きの{人間|にんげん}]]になってしまった。',
              vi: 'Ngay cả cha mẹ cũng đã trở thành "những con người gần như đứng ngang hàng liền kề với mình", đúng như cách gọi "cha mẹ bạn bè".',
              roleTag: 'Gạch chân ①',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m10-p5',
          sentences: [
            {
              id: 'dokkai-p3-mock-m10-p5-s1',
              jp: '{精神医学者|せいしんいがくしゃ}の{中|なか}でも、これを「{世代間境界|せだいかんきょうかい}の{喪失|そうしつ}」と{呼|よ}んで{問題視|もんだいし}する{動|うご}きがある。',
              vi: 'Trong giới bác sĩ tâm thần học cũng có luồng ý kiến gọi hiện tượng này là "sự đánh mất ranh giới giữa các thế hệ" và coi đó là vấn đề.',
              roleTag: 'Đoạn 5 · Hệ quả của "tất cả là bạn"',
            },
            {
              id: 'dokkai-p3-mock-m10-p5-s2',
              jp: '「だれでも{友|とも}だち」という{人間関係|にんげんかんけい}は、{一見|いっけん}、{風通|かぜとお}しがよいものに{見|み}える。',
              vi: 'Mối quan hệ "ai cũng là bạn" thoạt nhìn trông có vẻ rất cởi mở, thông thoáng.',
            },
            {
              id: 'dokkai-p3-mock-m10-p5-s3',
              jp: 'しかし、{実|じつ}は{若者|わかもの}たちはその{中|なか}で、{自分|じぶん}をうまく{位置|いち}づけることができず、いつまでも{自分|じぶん}が{何者|なにもの}かを{定|さだ}められずにいるのではないか、というのだ。',
              vi: 'Thế nhưng, họ cho rằng thực chất giới trẻ ở trong đó lại không thể tự định vị bản thân một cách ổn thỏa, cứ mãi không xác định được mình là ai.',
            },
            {
              id: 'dokkai-p3-mock-m10-p5-s4',
              jp: 'もちろん、「{親|おや}だから」「{町内会長|ちょうないかいちょう}だから」と{意味|いみ}もなく{権威|けんい}を{振|ふ}りかざされるのは、{絶対|ぜったい}にイヤだ。',
              vi: 'Tất nhiên, việc bị lên mặt ra oai vô cớ kiểu "vì ta là cha mẹ", "vì ta là trưởng khu phố" thì tuyệt đối đáng ghét.',
            },
            {
              id: 'dokkai-p3-mock-m10-p5-s5',
              jp: 'ただ、だからといって{自分|じぶん}を{指導|しどう}しお{手本|てほん}を{見|み}せてくれるべき{人|ひと}が、いつも{自分|じぶん}と{同|おな}じ{目線|めせん}の{高|たか}さにしかいてくれない、というのも{若者|わかもの}にとってはまた{困|こま}ることなのだ。',
              vi: 'Chỉ có điều, nói thế không có nghĩa là việc những người lẽ ra phải chỉ bảo và làm gương cho mình lại lúc nào cũng chỉ đứng ngang tầm mắt mình cũng là một điều gây khó khăn cho giới trẻ.',
              roleTag: 'Ý chính đoạn 5',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m10-p6',
          sentences: [
            {
              id: 'dokkai-p3-mock-m10-p6-s1',
              jp: 'そういう{意味|いみ}で、{関係|かんけい}がはっきりしている{先生|せんせい}というのは、{若者|わかもの}にとってはとてもわかりやすく{安心|あんしん}できる{存在|そんざい}なのだろう。',
              vi: 'Theo nghĩa đó, thầy cô — người có mối quan hệ rõ ràng — hẳn là một sự tồn tại rất dễ hiểu và mang lại cảm giác an tâm cho giới trẻ.',
              roleTag: 'Đoạn 6 · Kết luận / Ý chính',
            },
            {
              id: 'dokkai-p3-mock-m10-p6-s2',
              jp: '{私|わたし}の{知人|ちじん}の{大学教員|だいがくきょういん}が、{学生|がくせい}に「キミたちも{大人|おとな}なんだから、{私|わたし}のことを{先生|せんせい}と{呼|よ}ばずに〇〇さんと{呼|よ}びなさい」と{言|い}ったが、{一向|いっこう}に[[②「{先生|せんせい}」をやめてくれない]]、と{話|はな}してくれたことがあった。',
              vi: 'Một giảng viên đại học quen biết với tôi từng kể rằng dù ông đã bảo sinh viên "Các em cũng là người lớn rồi, đừng gọi tôi là thầy nữa mà hãy gọi là anh/chú ○○", nhưng sinh viên nhất quyết không chịu bỏ cách gọi "thầy".',
              roleTag: 'Gạch chân ②',
            },
            {
              id: 'dokkai-p3-mock-m10-p6-s3',
              jp: '{彼|かれ}らとしては、せっかく{手|て}に{入|い}れた「{先生|せんせい}」という{特殊|とくしゅ}な{関係|かんけい}をそう{簡単|かんたん}には{手放|てばな}したくないのかもしれない。',
              vi: 'Về phía các bạn trẻ, có lẽ họ không muốn dễ dàng buông bỏ mối quan hệ đặc thù mang tên "thầy – trò" mà mình khó khăn lắm mới có được.',
              roleTag: 'Kết bài',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1～2段落（現象）',
          contentJp: '{今|いま}の{若者|わかもの}は{先生|せんせい}のウワサ{話|ばなし}をするなど、{先生|せんせい}に{関心|かんしん}を{持|も}っている。',
          contentVi: 'Đoạn 1–2: Giới trẻ rất quan tâm và hay bàn tán chuyện về thầy cô.',
          accent: 'neutral',
        },
        {
          label: '第3～4段落（特殊性）',
          contentJp: '{先生|せんせい}は{関係性|かんけいせい}がはっきりした{特別|とくべつ}な{大人|おとな}。{親|おや}でさえ“{友|とも}だち{親子|おやこ}”になり、そういう{大人|おとな}は{少|すく}ない。',
          contentVi: 'Đoạn 3–4: Thầy cô là người lớn có vai trò rõ ràng; người lớn như vậy ngày càng hiếm khi ngay cả cha mẹ cũng hóa "bạn bè".',
          accent: 'contrast',
        },
        {
          label: '第5～6段落（結論）',
          contentJp: '「だれでも{友|とも}だち」では{自分|じぶん}を{位置|いち}づけられない。{役割|やくわり}がはっきりした{先生|せんせい}は{安心|あんしん}できる{存在|そんざい}。',
          contentVi: 'Đoạn 5–6: Trong quan hệ cào bằng người trẻ khó định vị bản thân; thầy cô với vai trò rõ ràng mang lại sự an tâm.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{親|おや}や{地域|ちいき}の{大人|おとな}との{関係|かんけい}が「{友|とも}だち」のようになる{中|なか}、{指導|しどう}し{評価|ひょうか}する{役割|やくわり}がはっきりしている{先生|せんせい}は、{若者|わかもの}が{自分|じぶん}を{位置|いち}づけて{安心|あんしん}できる{貴重|きちょう}な{存在|そんざい}であるため、{関心|かんしん}が{高|たか}い。',
      summaryVi:
        'Giữa lúc cha mẹ và người lớn xung quanh trở nên giống "bạn bè", thầy cô với vai trò chỉ dẫn và đánh giá rõ ràng lại là chỗ dựa quý giá giúp người trẻ định vị bản thân và an tâm, nên họ rất quan tâm đến thầy cô.',
      readingTipsVi: [
        'Câu 18: Chú ý chủ ngữ ẩn trong câu trích dẫn! Ai là người nói 「一向に『先生』をやめてくれない」? Là giảng viên đại học, nói về việc sinh viên của mình không chịu ngừng gọi "thầy".',
        'Câu 19: Chú ý bẫy đảo ý ở lựa chọn 1, 2, 4 — tác giả nhấn mạnh thầy cô KHÔNG đứng ngang tầm mắt như bạn bè, và quan hệ với cha mẹ không phải "nhạt" mà là "giống bạn bè".',
      ],
      vocabNotes: [
        {
          term: 'ご意見番（注1：注意をする役割の人）',
          reading: 'ごいけんばん',
          type: 'vocab',
          meaningVi: 'người lớn tuổi có tiếng nói khuyên răn, nhắc nhở trong khu phố/tổ chức',
        },
        {
          term: '喪失（注2：何かをなくすこと）',
          reading: 'そうしつ',
          type: 'vocab',
          meaningVi: 'sự đánh mất, mất mát',
        },
        {
          term: '風通しがよい（注3：ある集団の中で意志や情報がよく伝わる）',
          reading: 'かぜとおしがよい',
          type: 'expression',
          meaningVi: 'thông thoáng, cởi mở (dễ trao đổi ý kiến trong tập thể)',
        },
        {
          term: '地続き',
          reading: 'じつづき',
          type: 'vocab',
          meaningVi: 'liền kề, nối liền cùng một mặt bằng (ở đây ẩn dụ: ngang hàng, không có ranh giới vai vế)',
        },
        {
          term: '権威を振りかざす',
          reading: 'けんいをふりかざす',
          type: 'expression',
          meaningVi: 'lạm dụng quyền uy, ra oai',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m10-q17',
          number: 17,
          promptJp: '①[[{自分|じぶん}とほとんど{地続|じつづ}きの{人間|にんげん}]]とは、どのような{人間|にんげん}か。',
          promptVi: '① "Con người gần như đứng liền kề (ngang hàng) với mình" là kiểu người như thế nào?',
          correctKey: '2',
          evidenceSentenceIds: ['dokkai-p3-mock-m10-p4-s3', 'dokkai-p3-mock-m10-p4-s5'],
          explanationVi:
            'Trước phần gạch chân có cụm "“友だち親子”と言われるように", đối lập với những người lớn có vai trò rõ ràng ở câu trước đó. Nghĩa là cha mẹ không đứng ở vị thế vai trò rõ ràng nữa mà đứng ngang hàng như bạn bè. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{自分|じぶん}のすぐそばにいる{人間|にんげん}',
              meaningVi: 'Người luôn ở ngay bên cạnh mình',
              noteVi: 'Sai: "地続き" ở đây mang nghĩa ẩn dụ về vị thế/vai vế ngang hàng, không phải khoảng cách vật lý.',
            },
            {
              key: '2',
              text: '{自分|じぶん}と{同|おな}じような{位置|いち}にいる{人間|にんげん}',
              meaningVi: 'Người đứng ở vị trí tương tự/ngang hàng với mình (như bạn bè)',
              noteVi: 'Đúng: Khớp với ẩn dụ "友だち親子" và "同じ目線の高さ".',
            },
            {
              key: '3',
              text: '{自分|じぶん}のことを{大切|たいせつ}にしてくれる{人間|にんげん}',
              meaningVi: 'Người coi trọng, yêu thương mình',
              noteVi: 'Sai: Không được viết trong bài.',
            },
            {
              key: '4',
              text: '{自分|じぶん}からは{遠|とお}い{存在|そんざい}だが、つながりのある{人間|にんげん}',
              meaningVi: 'Người ở xa mình nhưng có sự gắn kết',
              noteVi: 'Sai: Không được viết trong bài.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m10-q18',
          number: 18,
          promptJp: '②[[「{先生|せんせい}」をやめてくれない]]のは、だれか。',
          promptVi: 'Ai là người ② "nhất quyết không chịu bỏ cách gọi ‘Thầy’"?',
          correctKey: '4',
          evidenceSentenceIds: ['dokkai-p3-mock-m10-p6-s2'],
          explanationVi:
            'Trong câu: người giảng viên đại học quen biết với tác giả bảo sinh viên đừng gọi mình là "sensei" nữa mà hãy gọi là "○○-san", nhưng [sinh viên] nhất quyết không chịu ngừng gọi [giảng viên đó] là "sensei". Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{筆者|ひっしゃ}',
              meaningVi: 'Tác giả',
              noteVi: 'Sai.',
            },
            {
              key: '2',
              text: '{親|おや}',
              meaningVi: 'Cha mẹ',
              noteVi: 'Sai.',
            },
            {
              key: '3',
              text: '{知人|ちじん}の{大学教員|だいがくきょういん}',
              meaningVi: 'Giảng viên đại học là người quen của tác giả',
              noteVi: 'Sai: Đây là người được gọi và là người đề nghị ngừng gọi "sensei".',
            },
            {
              key: '4',
              text: '{知人|ちじん}が{教|おし}えている{学生|がくせい}',
              meaningVi: 'Sinh viên mà người quen của tác giả đang giảng dạy',
              noteVi: 'Đúng: Sinh viên không chịu bỏ cách gọi "sensei".',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m10-q19',
          number: 19,
          promptJp: '{筆者|ひっしゃ}がこの{文章|ぶんしょう}で{最|もっと}も{言|い}いたいことはどんなことか。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['dokkai-p3-mock-m10-p5-s3', 'dokkai-p3-mock-m10-p6-s1'],
          explanationVi:
            'Để định vị được bản thân, người trẻ cần có người lớn chỉ bảo và làm gương. Trong xã hội hiện nay chỉ còn thầy cô giữ vai trò rõ ràng đó, nên người trẻ quan tâm đến thầy cô vì ở đó họ định vị được bản thân và cảm thấy an tâm. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{今|いま}の{若者|わかもの}にとって、{先生|せんせい}はウワサ{話|ばなし}の{対象|たいしょう}になるような{身近|みぢか}な{人間|にんげん}であり、{友|とも}だちのような{感覚|かんかく}で{接|せっ}することができる{存在|そんざい}である。',
              meaningVi: 'Với giới trẻ, thầy cô là người gần gũi để bàn tán và có thể tiếp xúc với cảm giác như bạn bè.',
              noteVi: 'Sai: Bài không viết có thể tiếp xúc với thầy cô như bạn bè; ngược lại chính vì không phải bạn bè nên mới đặc biệt.',
            },
            {
              key: '2',
              text: '{今|いま}の{若者|わかもの}のまわりには{大人|おとな}が{少|すく}なく、{親|おや}との{関係|かんけい}も{薄|うす}いので、{密接|みっせつ}に{接|せっ}することができる{先生|せんせい}に{関心|かんしん}を{持|も}ち、{親|した}しみを{感|かん}じている。',
              meaningVi: 'Xung quanh ít người lớn và quan hệ với cha mẹ nhạt nhòa nên giới trẻ quan tâm thầy cô.',
              noteVi: 'Sai: Quan hệ với cha mẹ không phải "nhạt nhòa" (薄い) mà là "như bạn bè".',
            },
            {
              key: '3',
              text: '{今|いま}の{若者|わかもの}は{先生|せんせい}に{関心|かんしん}を{持|も}っているが、それは{互|たが}いの{役割|やくわり}がはっきりしており、その{中|なか}で{自分|じぶん}を{位置|いち}づけられ、{安心|あんしん}できるからである。',
              meaningVi: 'Giới trẻ quan tâm đến thầy cô là vì vai trò đôi bên rõ ràng, qua đó họ định vị được bản thân và cảm thấy an tâm.',
              noteVi: 'Đúng: Tóm tắt chính xác luận điểm toàn bài.',
            },
            {
              key: '4',
              text: '{今|いま}の{若者|わかもの}は{先生|せんせい}を{特別|とくべつ}な{存在|そんざい}と{考|かんが}えているが、それは{自分|じぶん}と{同|おな}じ{高|たか}さの{目線|めせん}で、{何|なに}かを{教|おし}えてくれる{人間|にんげん}だからである。',
              meaningVi: 'Giới trẻ coi thầy cô đặc biệt vì đó là người dạy dỗ ở cùng tầm mắt với mình.',
              noteVi: 'Sai: Thầy cô là người lớn có vai trò rõ ràng, không phải người đứng ngang tầm mắt.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 問題 11 (Tìm kiếm thông tin - Câu 20–21)
    // =========================================================================
    {
      id: 'dokkai-p3-mock-m11',
      badge: '問題 11 · Tìm kiếm thông tin',
      titleVi: 'Thủ tục nhập học tiểu học cho trẻ đăng ký người nước ngoài tại quận Aobagaoka',
      sourceCitation: '青葉丘区役所ホームページ（2011年4月1日）',
      strategyTipJp:
        '{情報検索|じょうほうけんさく}では{全文|ぜんぶん}を{精読|せいどく}せず、{問|と}いのキーワード（{時期|じき}：「5{月|がつ}」「9{月|がつ}」、{用語|ようご}：「{指定校|していこう}」「{同|おな}じ{小学校|しょうがっこう}」）から{該当箇所|がいとうかしょ}（{太字|ふとじ}・■）をピンポイントで{探|さが}す。',
      strategyTipVi:
        'Với bài tìm kiếm thông tin, hãy quét từ khóa trong câu hỏi ("đăng ký tháng 5, tháng 10 chưa nhận được giấy", "chọn trường giống bạn", "chỉ định trường") để đối chiếu thẳng vào các mục in đậm và dấu ■.',
      keywordsJp: ['{外国人登録|がいこくじんとうろく}', '8{月末|がつまつ}まで', '9{月以降|がついこう}', '{指定校|していこう}', '{教育委員会学事課|きょういくいいんかいがくじか}'],
      themeVi: 'Hướng dẫn thủ tục nhập học lớp 1 năm học 2012 cho phụ huynh có con đăng ký người nước ngoài',
      paragraphs: [
        {
          id: 'dokkai-p3-mock-m11-p1',
          sentences: [
            {
              id: 'dokkai-p3-mock-m11-p1-s1',
              jp: '（2011{年|ねん}4{月|がつ}1{日|にち}）{青葉丘区|あおばがおかく}に{外国人登録|がいこくじんとうろく}があるお{子様|こさま}を{区立小学校|くりつしょうがっこう}に{入学|にゅうがく}させたい{保護者|ほごしゃ}の{方|かた} ― 2012{年度|ねんど}・{新|しん}1{年生|ねんせい}の{場合|ばあい}',
              vi: '(Ngày 01/04/2011) Dành cho phụ huynh muốn cho con đã đăng ký người nước ngoài tại quận Aobagaoka nhập học trường tiểu học công lập của quận — Trường hợp năm học 2012 · Học sinh lớp 1 mới.',
              roleTag: 'Tiêu đề thông báo',
            },
            {
              id: 'dokkai-p3-mock-m11-p1-s2',
              jp: 'このページは、{青葉丘区|あおばがおかく}に{外国人登録|がいこくじんとうろく}があり、2012{年|ねん}の4{月|がつ}に{新|しん}1{年生|ねんせい}として{小学校|しょうがっこう}に{入学|にゅうがく}する{年齢|ねんれい}のお{子様|こさま}がいる{保護者|ほごしゃ}の{方|かた}へのご{案内|あんない}です。',
              vi: 'Trang này là hướng dẫn dành cho phụ huynh có con có đăng ký người nước ngoài tại quận Aobagaoka và đủ tuổi nhập học lớp 1 tiểu học vào tháng 4 năm 2012.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m11-p2',
          sentences: [
            {
              id: 'dokkai-p3-mock-m11-p2-s1',
              jp: '■{新|しん}1{年生|ねんせい}として{入学式|にゅうがくしき}から{学校|がっこう}へ{入学|にゅうがく}させたい{場合|ばあい}、{教育委員会|きょういくいいんかい}への{届|とど}け{出|で}が{必要|ひつよう}です。',
              vi: '■ Trường hợp muốn cho con nhập học từ lễ khai giảng với tư cách học sinh lớp 1 mới, cần phải nộp đơn đăng ký lên Ủy ban Giáo dục.',
              roleTag: 'Quy định 1',
            },
            {
              id: 'dokkai-p3-mock-m11-p2-s2',
              jp: '{教育委員会|きょういくいいんかい}からお{送|おく}りする「{入学手続|にゅうがくてつづ}きのご{案内|あんない}」に{従|したが}って{手続|てつづ}きを{行|おこな}ってください。',
              vi: 'Vui lòng làm thủ tục theo "Hướng dẫn thủ tục nhập học" được gửi từ Ủy ban Giáo dục.',
            },
            {
              id: 'dokkai-p3-mock-m11-p2-s3',
              jp: '■{入学|にゅうがく}する{学校|がっこう}は、お{住|す}まいの{住所地|じゅうしょち}に{基|もと}づいて{教育委員会|きょういくいいんかい}が{定|さだ}めています（「{指定校|していこう}」といいます）。',
              vi: '■ Trường nhập học sẽ do Ủy ban Giáo dục quy định dựa trên địa chỉ nơi cư trú (gọi là "Trường chỉ định / Shiteikou").',
              roleTag: 'Quy định 2 (Trường chỉ định)',
            },
            {
              id: 'dokkai-p3-mock-m11-p2-s4',
              jp: '{入学|にゅうがく}する{小学校|しょうがっこう}を{自由|じゆう}に{選択|せんたく}することはできません。',
              vi: 'Không thể tự do lựa chọn trường tiểu học để nhập học.',
              roleTag: 'Không được chọn trường',
            },
            {
              id: 'dokkai-p3-mock-m11-p2-s5',
              jp: '＊{通学区域|つうがくくいき}について{詳|くわ}しくはこちらをご{覧|らん}ください。',
              vi: '* Xem chi tiết về khu vực tuyến trường tại đây.',
            },
            {
              id: 'dokkai-p3-mock-m11-p2-s6',
              jp: '＊{引|ひ}っ{越|こ}し{等|とう}により、{入学予定|にゅうがくよてい}のお{子様|こさま}の{兄|あに}、{姉|あね}と{異|こと}なる{小学校|しょうがっこう}が{指定校|していこう}になっていて、{兄|あに}、{姉|あね}と{同|おな}じ{小学校|しょうがっこう}に{通|かよ}わせることを{希望|きぼう}する{方|かた}は、{双方|そうほう}の{小学校|しょうがっこう}に{直接|ちょくせつ}ご{相談|そうだん}ください。',
              vi: '* Trường hợp do chuyển nhà v.v. mà trường chỉ định của bé sắp nhập học khác với trường của anh/chị ruột, nếu có nguyện vọng cho học cùng trường với anh/chị thì vui lòng trao đổi trực tiếp với cả hai trường tiểu học.',
              roleTag: 'Ngoại lệ (chỉ áp dụng anh/chị ruột)',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m11-p3',
          sentences: [
            {
              id: 'dokkai-p3-mock-m11-p3-s1',
              jp: '【8{月末|がつまつ}までに{青葉丘区|あおばがおかく}でお{子様|こさま}の{外国人登録|がいこくじんとうろく}を{行|おこな}った{方|かた}】',
              vi: '【Người đã làm đăng ký người nước ngoài cho con tại quận Aobagaoka trước cuối tháng 8】',
              roleTag: 'Mục 1: Trước cuối tháng 8',
            },
            {
              id: 'dokkai-p3-mock-m11-p3-s2',
              jp: '2012{年|ねん}4{月|がつ}に{小学校|しょうがっこう}に{入学|にゅうがく}する{年齢|ねんれい}のお{子様|こさま}の{外国人登録手続|がいこくじんとうろくてつづ}きを、2011{年|ねん}の8{月末|がつまつ}までに{青葉丘区|あおばがおかく}で{行|おこな}った{方|かた}には、「{入学手続|にゅうがくてつづ}きのご{案内|あんない}」をお{送|おく}りしています。',
              vi: 'Đối với quý vị đã làm thủ tục đăng ký người nước ngoài cho con đủ tuổi nhập học tháng 4/2012 tại quận Aobagaoka trước cuối tháng 8/2011, chúng tôi có gửi "Hướng dẫn thủ tục nhập học".',
            },
            {
              id: 'dokkai-p3-mock-m11-p3-s3',
              jp: '9{月中|がつちゅう}に、{外国人登録|がいこくじんとうろく}のある{住所宛|じゅうしょあ}てに{送付|そうふ}しますので、ご{案内|あんない}に{従|したが}って{入学手続|にゅうがくてつづ}きを{行|おこな}ってください。',
              vi: 'Trong tháng 9, giấy sẽ được gửi đến địa chỉ đã đăng ký người nước ngoài, vui lòng làm thủ tục theo hướng dẫn.',
            },
            {
              id: 'dokkai-p3-mock-m11-p3-s4',
              jp: '10{月|がつ}に{入|はい}っても、「{入学手続|にゅうがくてつづ}きのご{案内|あんない}」が{届|とど}いていない{場合|ばあい}は、{教育委員会学事課|きょういくいいんかいがくじか}までご{連絡|れんらく}ください。',
              vi: 'Nếu đã sang tháng 10 mà vẫn chưa nhận được "Hướng dẫn thủ tục nhập học", vui lòng liên hệ tới Phòng Học vụ thuộc Ủy ban Giáo dục.',
              roleTag: 'Xử lý khi chưa nhận được giấy',
            },
            {
              id: 'dokkai-p3-mock-m11-p3-s5',
              jp: 'すぐにお{送|おく}りします。',
              vi: 'Chúng tôi sẽ gửi ngay cho quý vị.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m11-p4',
          sentences: [
            {
              id: 'dokkai-p3-mock-m11-p4-s1',
              jp: '【9{月以降|がついこう}にお{子様|こさま}の{外国人登録|がいこくじんとうろく}を{行|おこな}った{方|かた}】',
              vi: '【Người làm đăng ký người nước ngoài cho con từ tháng 9 trở đi】',
              roleTag: 'Mục 2: Từ tháng 9 trở đi',
            },
            {
              id: 'dokkai-p3-mock-m11-p4-s2',
              jp: '2011{年|ねん}の9{月以降|がついこう}に、{青葉丘区|あおばがおかく}で{外国人登録|がいこくじんとうろく}をしたお{子様|こさま}については、{教育委員会|きょういくいいんかい}から「{入学手続|にゅうがくてつづ}きのご{案内|あんない}」はお{送|おく}りいたしません。',
              vi: 'Với các bé đăng ký người nước ngoài tại quận Aobagaoka từ tháng 9/2011 trở đi, Ủy ban Giáo dục sẽ không gửi "Hướng dẫn thủ tục nhập học".',
            },
            {
              id: 'dokkai-p3-mock-m11-p4-s3',
              jp: '{小学校|しょうがっこう}に{入学|にゅうがく}をご{希望|きぼう}の{方|かた}は、{以下|いか}の{窓口|まどぐち}で{手続|てつづ}きを{行|おこな}ってください。',
              vi: 'Quý vị có nguyện vọng cho con nhập học tiểu học vui lòng làm thủ tục tại quầy tiếp nhận dưới đây.',
            },
            {
              id: 'dokkai-p3-mock-m11-p4-s4',
              jp: '{手続|てつづ}きをする{窓口|まどぐち}：{青葉丘区教育委員会学事課|あおばがおかくきょういくいいんかいがくじか}（{区役所本庁舎|くやくしょほんちょうしゃ}12{階|かい}）の{窓口|まどぐち} ／ {必要|ひつよう}な{書類|しょるい}：お{子様|こさま}の「{外国人登録証明書|がいこくじんとうろくしょうめいしょ}」とお{子様|こさま}の「パスポート」',
              vi: 'Quầy làm thủ tục: Phòng Học vụ Ủy ban Giáo dục quận Aobagaoka (Tầng 12 Trụ sở chính Tòa hành chính quận) / Giấy tờ cần thiết: "Thẻ đăng ký người nước ngoài" và "Hộ chiếu" của bé.',
            },
            {
              id: 'dokkai-p3-mock-m11-p4-s5',
              jp: '{青葉丘区教育委員会学事課|あおばがおかくきょういくいいんかいがくじか} TEL: 012-55-6677',
              vi: 'Phòng Học vụ Ủy ban Giáo dục quận Aobagaoka · SĐT: 012-55-6677',
              roleTag: 'Thông tin liên hệ',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問20（リンさん：5月登録・10月未着）',
          contentJp: '「8{月末|がつまつ}までに～」を{見|み}る → 10{月|がつ}に{入|はい}っても{届|とど}かない{場合|ばあい}は「{教育委員会学事課|きょういくいいんかいがくじか}」へ{連絡|れんらく}。',
          contentVi: 'Câu 20 (đăng ký tháng 5 = trước cuối tháng 8): Sang tháng 10 chưa nhận được → liên hệ 教育委員会学事課 (không phải 区役所).',
          accent: 'contrast',
        },
        {
          label: '問21（アンさん：友達と同じ学校）',
          contentJp: '2つ{目|め}の■を{見|み}る → {指定校|していこう}があり、{自由|じゆう}に{選択|せんたく}できない（{相談|そうだん}できるのは{兄|あに}・{姉|あね}の{場合|ばあい}のみ）。',
          contentVi: 'Câu 21 (xin học cùng trường con của bạn): Không được tự do chọn trường; ngoại lệ chỉ dành cho anh/chị ruột.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{青葉丘区|あおばがおかく}の{小学校|しょうがっこう}{入学|にゅうがく}{手続|てつづ}きでは、{住|す}まいによる{指定校制|していこうせい}で{自由|じゆう}な{学校選択|がっこうせんたく}はできず、{外国人登録|がいこくじんとうろく}の{時期|じき}（8{月末|がつまつ}までか9{月以降|がついこう}か）によって{案内|あんない}{送付|そうふ}・{窓口|まどぐち}{申請|しんせい}の{方法|ほうほう}が{異|こと}なる。',
      summaryVi:
        'Trong thủ tục nhập học tiểu học tại quận Aobagaoka, trường học được chỉ định theo nơi ở (không được tự chọn), và tùy vào thời điểm đăng ký người nước ngoài (trước cuối tháng 8 hay từ tháng 9 trở đi) mà cách thức nhận giấy hướng dẫn hoặc đến quầy làm thủ tục sẽ khác nhau.',
      readingTipsVi: [
        'Bẫy kinh điển của JLPT trong bài Thông tin: phân biệt nơi liên hệ (青葉丘区役所 vs 教育委員会学事課) và điều kiện thời gian (8月末まで vs 9月以降).',
        'Chú ý phần dấu hoa thị (*) ngoại lệ chỉ áp dụng cho anh/chị ruột (兄、姉), không áp dụng cho bạn bè (友達の子供).',
      ],
      vocabNotes: [
        {
          term: '指定校',
          reading: 'していこう',
          type: 'vocab',
          meaningVi: 'trường chỉ định (theo khu vực cư trú)',
        },
        {
          term: '外国人登録',
          reading: 'がいこくじんとうろく',
          type: 'vocab',
          meaningVi: 'đăng ký người nước ngoài',
        },
        {
          term: '教育委員会学事課',
          reading: 'きょういくいいんかいがくじか',
          type: 'vocab',
          meaningVi: 'Phòng Học vụ thuộc Ủy ban Giáo dục',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-mock-m11-q20',
          number: 20,
          promptJp:
            'リンさんは2012{年|ねん}の4{月|がつ}から{新|しん}1{年生|ねんせい}として{子供|こども}を{小学校|しょうがっこう}に{入学|にゅうがく}させたいと{考|かんが}えている。{子供|こども}の{外国人登録|がいこくじんとうろく}は2011{年|ねん}の5{月|がつ}に{済|す}ませたが、10{月|がつ}になっても「{入学手続|にゅうがくてつづ}きのご{案内|あんない}」が{届|とど}かない。リンさんはどうしたらいいか。',
          promptVi:
            'Chị Lin muốn cho con nhập học lớp 1 từ tháng 4/2012. Chị đã hoàn tất đăng ký người nước ngoài cho con vào tháng 5/2011, nhưng đến tháng 10 vẫn chưa nhận được "Hướng dẫn thủ tục nhập học". Chị Lin nên làm thế nào?',
          correctKey: '4',
          evidenceSentenceIds: ['dokkai-p3-mock-m11-p3-s1', 'dokkai-p3-mock-m11-p3-s4', 'dokkai-p3-mock-m11-p3-s5'],
          explanationVi:
            'Chị Lin đăng ký vào tháng 5/2011, tức thuộc nhóm 「8月末までに青葉丘区でお子様の外国人登録を行った方」. Theo mục này: nếu sang tháng 10 vẫn chưa nhận được giấy hướng dẫn thì liên hệ tới 「教育委員会学事課」 để được gửi ngay. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{子供|こども}の{外国人登録証明書|がいこくじんとうろくしょうめいしょ}とパスポートを{教育委員会|きょういくいいんかい}に{持|も}って{行|い}って、{手続|てつづ}きをする。',
              meaningVi: 'Mang thẻ đăng ký người nước ngoài và hộ chiếu của con đến Ủy ban Giáo dục làm thủ tục.',
              noteVi: 'Sai: Cách này dành cho người đăng ký từ tháng 9 trở đi (9月以降).',
            },
            {
              key: '2',
              text: '{教育委員会|きょういくいいんかい}で{子供|こども}の{外国人登録|がいこくじんとうろく}を{再度|さいど}{行|おこな}ってから、{入学手続|にゅうがくてつづ}きをする。',
              meaningVi: 'Làm lại đăng ký người nước ngoài cho con ở Ủy ban Giáo dục rồi làm thủ tục nhập học.',
              noteVi: 'Sai: Không hề có quy định đăng ký lại người nước ngoài ở Ủy ban Giáo dục.',
            },
            {
              key: '3',
              text: '{青葉丘区役所|あおばがおかくやくしょ}に{連絡|れんらく}をして、「{入学手続|にゅうがくてつづ}きのご{案内|あんない}」を{送|おく}ってもらう。',
              meaningVi: 'Liên hệ Tòa hành chính quận Aobagaoka để nhờ gửi "Hướng dẫn thủ tục nhập học".',
              noteVi: 'Sai (bẫy cơ quan): Nơi liên hệ là 教育委員会学事課, không phải 青葉丘区役所 nói chung.',
            },
            {
              key: '4',
              text: '{教育委員会学事課|きょういくいいんかいがくじか}に{連絡|れんらく}をして、「{入学手続|にゅうがくてつづ}きのご{案内|あんない}」を{送|おく}ってもらう。',
              meaningVi: 'Liên hệ Phòng Học vụ Ủy ban Giáo dục để nhờ gửi "Hướng dẫn thủ tục nhập học".',
              noteVi: 'Đúng: Khớp chính xác với hướng dẫn in đậm trong mục 「8月末までに…行った方」.',
            },
          ],
        },
        {
          id: 'dokkai-p3-mock-m11-q21',
          number: 21,
          promptJp:
            '2011{年|ねん}の9{月|がつ}に{青葉丘区|あおばがおかく}に{引|ひ}っ{越|こ}して{来|き}たアンさんは、{子供|こども}を{翌年|よくねん}4{月|がつ}から{小学校|しょうがっこう}に{新|しん}1{年生|ねんせい}として{入学|にゅうがく}させたい。{指定校|していこう}ではなく、{青葉丘区内|あおばがおかくない}の{別|べつ}の{通学区域|つうがくくいき}に{住|す}む{友達|ともだち}の{子供|こども}と{同|おな}じ{小学校|しょうがっこう}に{通|かよ}わせることができるか。',
          promptVi:
            'Chị An chuyển đến quận Aobagaoka vào tháng 9/2011 và muốn cho con vào lớp 1 từ tháng 4 năm sau. Thay vì trường chỉ định, chị có thể cho con học cùng trường tiểu học với con của bạn mình (sống ở khu vực tuyến trường khác trong quận) không?',
          correctKey: '1',
          evidenceSentenceIds: ['dokkai-p3-mock-m11-p2-s3', 'dokkai-p3-mock-m11-p2-s4', 'dokkai-p3-mock-m11-p2-s6'],
          explanationVi:
            'Mục ■ thứ 2 quy định rõ: trường nhập học do Ủy ban Giáo dục quy định theo địa chỉ cư trú (trường chỉ định) và không thể tự do lựa chọn. Ngoại lệ trao đổi với hai trường chỉ áp dụng khi anh/chị ruột (兄、姉) đang học ở trường khác, không áp dụng cho con của bạn. Do đó không thể cho học cùng trường con bạn. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{友達|ともだち}の{子供|こども}と{同|おな}じ{小学校|しょうがっこう}に{通|かよ}わせることはできない。',
              meaningVi: 'Không thể cho học cùng trường tiểu học với con của bạn.',
              noteVi: 'Đúng: Không được tự do chọn trường và không thuộc diện ngoại lệ anh/chị ruột.',
            },
            {
              key: '2',
              text: '{教育委員会|きょういくいいんかい}で{入学手続|にゅうがくてつづ}きをするときにその{小学校|しょうがっこう}を{選択|せんたく}すれば、{通|かよ}わせることができる。',
              meaningVi: 'Nếu chọn trường tiểu học đó khi làm thủ tục ở Ủy ban Giáo dục thì có thể cho học.',
              noteVi: 'Sai: Thông báo ghi rõ 「入学する小学校を自由に選択することはできません」.',
            },
            {
              key: '3',
              text: '{友達|ともだち}の{子供|こども}が{通|かよ}っている{小学校|しょうがっこう}から{許可|きょか}が{得|え}られれば、{通|かよ}わせることができる。',
              meaningVi: 'Nếu xin được phép từ trường tiểu học mà con của bạn đang học thì có thể cho học.',
              noteVi: 'Sai: Không có quy định xin phép từ trường của con bạn.',
            },
            {
              key: '4',
              text: 'アンさんの{子供|こども}の{指定校|していこう}と{友達|ともだち}の{子供|こども}が{通|かよ}っている{小学校|しょうがっこう}から{許可|きょか}が{得|え}られれば、{通|かよ}わせることができる。',
              meaningVi: 'Nếu xin được phép từ cả trường chỉ định của con chị An và trường của con bạn thì có thể cho học.',
              noteVi: 'Sai: Việc trao đổi với cả hai trường chỉ áp dụng trường hợp có anh/chị ruột (兄、姉) học khác trường.',
            },
          ],
        },
      ],
    },
  ],
};
