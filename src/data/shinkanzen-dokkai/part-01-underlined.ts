import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01Underlined: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-underlined',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 2-3) [{下線部|かせんぶ}] {下線部|かせんぶ}の{意味|いみ}を{問|と}う',
  titleVi: 'Phần 1 · Kỹ năng 8: [Ý nghĩa phần gạch chân] Câu hỏi ý nghĩa phần gạch chân (下線部の意味を問う)',
  subtitle:
    '1 bài đọc mẫu (例題13) & 5 bài luyện tập (練習28–32) kèm dịch song ngữ từng câu, sơ đồ phân tích cách diễn đạt lại (言い換え), từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 52–57 (PDF tr. 59–64)',
  introNoteJp:
    '「＿＿＿とはどういう{意味|いみ}か。」「＿＿＿とは、どういうことか。」「＿＿＿とは、だれのことか／{何|なん}のことか。」という{形|かたち}の{問題|もんだい}。{下線部|かせんぶ}と{下線部|かせんぶ}の{文|ぶん}をよく{見|み}て{内容|ないよう}をつかみ、その{文|ぶん}の{前後|ぜんご}を{見|み}て{下線部|かせんぶ}の{言|い}い{換|か}えを{探|さが}そう。',
  introNoteVi:
    'Đây là dạng câu hỏi yêu cầu giải thích ý nghĩa phần gạch chân như 「～とはどういう意味か」「～とは、どういうことか」「～とは、だれのことか／何のことか」. Trình tự làm bài: (1) Đọc kỹ phần gạch chân và cả câu chứa phần gạch chân để nắm nội dung; (2) Đọc kỹ các câu trước và sau nó để tìm phần diễn đạt lại (言い換え) hoặc ví dụ cụ thể giải thích cho phần gạch chân; (3) So sánh với 4 lựa chọn để chọn phương án khớp nghĩa nhất.',
  passages: [
    {
      id: 'dokkai-p1-s8-ex13',
      badge: '例題 13',
      titleVi: 'Mặt trái của lối tư duy tích cực quá mức (ポジティブ・シンキング)',
      strategyTipJp:
        '{下線部|かせんぶ}と{下線部|かせんぶ}の{文|ぶん}をよく{見|み}て{内容|ないよう}をつかみ、その{前後|ぜんご}の{具体例|ぐたいれい}やまとめから{下線部|かせんぶ}の{言|い}い{換|か}えを{探|さが}そう。',
      strategyTipVi:
        'Câu chứa phần gạch chân là 「しかし、この姿勢が強すぎると、かえって①よくない結果になることがある」. Hãy xác định 「この姿勢」 = tư duy tích cực, rồi đọc ví dụ cụ thể ở đoạn 2 và kết luận ở đoạn 3 để biết 「よくない結果」 chỉ điều gì.',
      keywordsJp: ['ポジティブ・シンキング', '{姿勢|しせい}', '{心|こころ}'],
      themeVi: 'Tư duy tích cực (Positive Thinking) nếu quá mức có thể ép tâm lý quá sức và dẫn đến hậu quả xấu',
      paragraphs: [
        {
          id: 's8-ex13-p1',
          sentences: [
            {
              id: 's8-ex13-p1-s1',
              jp: '「ポジティブ・シンキング」という{言葉|ことば}が、{広|ひろ}く{知|し}られるようになった。',
              vi: 'Cụm từ "Tư duy tích cực (Positive Thinking)" đã trở nên được biết đến rộng rãi.',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 's8-ex13-p1-s2',
              jp: 'どんな{場合|ばあい}も、マイナスの{方向|ほうこう}ではなく、プラスの{方向|ほうこう}に{考|かんが}えるという{積極的|せっきょくてき}な{姿勢|しせい}を{指|さ}す{言葉|ことば}だ。',
              vi: 'Đó là từ dùng để chỉ thái độ tích cực, luôn suy nghĩ theo chiều hướng cộng (tích cực) chứ không theo chiều hướng trừ (tiêu cực) trong mọi trường hợp.',
            },
            {
              id: 's8-ex13-p1-s3',
              jp: 'しかし、この{姿勢|しせい}が{強|つよ}すぎると、かえって①[[よくない{結果|けっか}]]になることがある。',
              vi: 'Thế nhưng, nếu thái độ này quá mạnh mẽ thì đôi khi ngược lại sẽ dẫn đến "kết quả không tốt".',
              roleTag: 'Câu chứa phần gạch chân',
            },
          ],
        },
        {
          id: 's8-ex13-p2',
          sentences: [
            {
              id: 's8-ex13-p2-s1',
              jp: 'ある{人|ひと}が、{結婚|けっこん}を{前提|ぜんてい}につきあっていた{彼|かれ}に「{別|わか}れよう」と{言|い}われた。',
              vi: 'Có một người phụ nữ bị bạn trai đang hẹn hò với mục đích kết hôn nói lời "chia tay".',
              roleTag: 'Đoạn 2: Ví dụ cụ thể',
            },
            {
              id: 's8-ex13-p2-s2',
              jp: '{彼女|かのじょ}は「{落|お}ち{込|こ}んでいてはいけない。これは、{神様|かみさま}が{今|いま}は{仕事|しごと}に{集中|しゅうちゅう}するべき{時期|じき}と{言|い}っているからなのだ。ポジティブ・シンキングで{乗|の}り{切|き}ろう」と{考|かんが}え、{仕事|しごと}に{全力|ぜんりょく}で{取|と}り{組|く}もうと{決|き}めた。',
              vi: 'Cô ấy nghĩ: "Không được suy sụp. Đây là vì ông trời đang bảo lúc này là thời điểm mình nên tập trung vào công việc. Hãy vượt qua bằng tư duy tích cực thôi", rồi quyết định dốc toàn lực vào công việc.',
            },
            {
              id: 's8-ex13-p2-s3',
              jp: '{傷|きず}ついた{心|こころ}を{無視|むし}して、{毎日|まいにち}{仕事|しごと}に{打|う}ち{込|こ}んだのである。',
              vi: 'Cô ấy đã phớt lờ trái tim đang bị tổn thương của mình và lao đầu vào công việc mỗi ngày.',
            },
            {
              id: 's8-ex13-p2-s4',
              jp: 'しかし、{実際|じっさい}には{仕事|しごと}での{失敗|しっぱい}が{増|ふ}え、それを{指摘|してき}されるとひどく{落|お}ち{込|こ}むようになり、それをくり{返|かえ}すうちに、{会社|かいしゃ}に{来|こ}られないような{状況|じょうきょう}になった。',
              vi: 'Thế nhưng, trên thực tế những sai sót trong công việc lại tăng lên, mỗi khi bị góp ý cô lại suy sụp nặng nề, và cứ lặp đi lặp lại như vậy cho đến khi rơi vào tình trạng không thể đến công ty được nữa.',
              roleTag: 'Hậu quả cụ thể (Dẫn chứng)',
            },
          ],
        },
        {
          id: 's8-ex13-p3',
          sentences: [
            {
              id: 's8-ex13-p3-s1',
              jp: 'ポジティブ・シンキングには「{強|つよ}くて{積極的|せっきょくてき}」というイメージがある。',
              vi: 'Tư duy tích cực vốn mang hình ảnh "mạnh mẽ và tích cực".',
              roleTag: 'Đoạn 3: Kết luận',
            },
            {
              id: 's8-ex13-p3-s2',
              jp: 'しかし、あまりにつらい{状況|じょうきょう}で「{強|つよ}くて{積極的|せっきょくてき}」になろうとすると、{心|こころ}に{無理|むり}をさせる{可能性|かのうせい}があるのである。',
              vi: 'Thế nhưng, nếu cố gắng trở nên "mạnh mẽ và tích cực" trong hoàn cảnh quá đỗi đau khổ thì có khả năng sẽ khiến tâm hồn phải gồng ép quá sức.',
              roleTag: 'Ý chính / Diễn đạt lại',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '下線部の文（第1段落）',
          contentJp: 'しかし、「この{姿勢|しせい}」（＝ポジティブ・シンキング）が{強|つよ}すぎると、かえって①よくない{結果|けっか}になることがある。',
          contentVi: 'Tư duy tích cực quá mức → ngược lại có thể dẫn đến ①「kết quả không tốt」.',
          accent: 'neutral',
        },
        {
          label: '具体例（第2段落）',
          contentJp: '{傷|きず}ついた{心|こころ}を{無視|むし}して{仕事|しごと}に{打|う}ち{込|こ}む → {失敗|しっぱい}が{増|ふ}えひどく{落|お}ち{込|こ}み、{会社|かいしゃ}に{来|こ}られない{状況|じょうきょう}になった。',
          contentVi: 'Ví dụ: Phớt lờ vết thương lòng để lao vào công việc → mắc lỗi, suy sụp đến mức không thể đi làm được nữa (bị bệnh tâm lý).',
          accent: 'contrast',
        },
        {
          label: 'まとめ・言い換え（第3段落）',
          contentJp: 'あまりにつらい{状況|じょうきょう}で「{強|つよ}くて{積極的|せっきょくてき}」になろうとすると、{心|こころ}に{無理|むり}をさせる{可能性|かのうせい}がある。',
          contentVi: 'Kết luận: Cố tỏ ra mạnh mẽ khi quá đau khổ sẽ ép tâm lý quá sức → dẫn đến suy sụp/mắc bệnh.',
          accent: 'main',
        },
      ],
      summaryJp:
        'ポジティブ・シンキングが強すぎると、つらい状況で傷ついた心を無視して心に無理をさせ、かえってひどく落ち込んで会社に来られなくなる（病気になる）など、よくない結果になることがある。',
      summaryVi:
        'Nếu quá lạm dụng tư duy tích cực, phớt lờ nỗi đau để ép tâm lý quá sức trong hoàn cảnh đau khổ, ngược lại có thể dẫn đến hậu quả xấu như suy sụp nặng, mắc bệnh và không thể đi làm được nữa.',
      readingTipsVi: [
        'Khi câu gạch chân có từ chỉ thị (ở đây là 「この姿勢」), phải xác định ngay nó chỉ điều gì rồi mới tìm câu giải thích cho phần gạch chân.',
        'Đọc đoạn 2 (ví dụ cụ thể) kết hợp với câu chốt đoạn 3 (「心に無理をさせる可能性がある」) sẽ thấy ngay nội dung của ①「よくない結果」.',
      ],
      vocabNotes: [
        {
          term: 'かえって',
          type: 'vocab',
          meaningVi: 'ngược lại, trái lại (kết quả trái với kỳ vọng)',
        },
        {
          term: '～を前提に',
          reading: '～をぜんていに',
          type: 'expression',
          meaningVi: 'với tiền đề / mục đích là ~ (VD: 結婚を前提につきあう: hẹn hò nghiêm túc để kết hôn)',
        },
        {
          term: '乗り切る',
          reading: 'のりきる',
          type: 'vocab',
          meaningVi: 'vượt qua (giai đoạn khó khăn, thử thách)',
        },
        {
          term: '打ち込む',
          reading: 'うちこむ',
          type: 'vocab',
          meaningVi: 'dốc toàn tâm toàn ý, miệt mài vào việc gì',
        },
        {
          term: '指摘する',
          reading: 'してきする',
          type: 'vocab',
          meaningVi: 'chỉ ra, nhắc nhở (lỗi sai, vấn đề)',
        },
        {
          term: '心に無理をさせる',
          reading: 'こころにむりをさせる',
          type: 'expression',
          meaningVi: 'ép tâm lý/tinh thần phải gồng gánh quá sức',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s8-ex13-q1',
          number: 1,
          promptJp: '①[[よくない{結果|けっか}]]とはどういうことか。',
          promptVi: '① "Kết quả không tốt" có nghĩa là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['s8-ex13-p2-s4', 's8-ex13-p3-s2'],
          explanationVi:
            'Đoạn 2 đưa ra ví dụ cô gái phớt lờ trái tim tổn thương, cố gắng tích cực lao vào việc, kết quả là mắc nhiều lỗi, suy sụp đến mức không thể đến công ty được nữa; đoạn 3 chốt lại là 「心に無理をさせる可能性がある」 (ép tâm lý quá sức). Ghép 2 ý này tương ứng chính xác với đáp án 3.',
          options: [
            {
              key: '1',
              text: '{落|お}ち{込|こ}んで、{仕事|しごと}への{意欲|いよく}がなくなること',
              meaningVi: 'Suy sụp và mất đi động lực với công việc.',
              noteVi: 'Sai: Bài không viết là mất động lực làm việc (mà là thất bại tăng lên rồi suy sụp đến mức không đến công ty được).',
            },
            {
              key: '2',
              text: 'つきあっている{彼|かれ}と{別|わか}れることになること',
              meaningVi: 'Dẫn đến việc phải chia tay bạn trai đang hẹn hò.',
              noteVi: 'Sai: Việc chia tay bạn trai không phải là "kết quả" mà là NGUYÊN NHÂN khiến cô cố áp dụng tư duy tích cực.',
            },
            {
              key: '3',
              text: '{心|こころ}に{無理|むり}をさせてしまい、{病気|びょうき}になること',
              meaningVi: 'Ép tâm lý quá sức và dẫn đến bị bệnh (tâm lý).',
              noteVi: 'Đúng: Khớp với 「心に無理をさせる」 ở đoạn 3 và tình trạng 「会社に来られないような状況になった」 ở đoạn 2.',
            },
            {
              key: '4',
              text: 'あまりにつらくて{弱|よわ}い{自分|じぶん}に{気|き}づくこと',
              meaningVi: 'Nhận ra bản thân yếu đuối vì quá đau khổ.',
              noteVi: 'Sai: Bài không hề viết về việc nhận ra bản thân yếu đuối.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s8-pr28',
      badge: '練習 28',
      titleVi: 'Bài phỏng vấn và cách dựng phim (インタビュー術！)',
      sourceCitation: '永江朗『インタビュー術！』講談社',
      strategyTipJp:
        '{下線部|かせんぶ}の「それ」が{何|なに}を{指|さ}すかを{直前|ちょくぜん}の{文|ぶん}から{追|お}い、さらに{直後|ちょくご}の{映画|えいが}の{説明|せつめい}と{照|て}らし{合|あ}わせよう。',
      strategyTipVi:
        'Truy ngược từ chỉ thị 「それ」 về câu ngay trước đó (cắt, dán, sắp xếp lại, chỉnh sửa) và đối chiếu với câu giải thích về cách làm phim ngay phía sau.',
      keywordsJp: ['インタビュー', '{加工|かこう}', '{映画|えいが}の{作|つく}り{方|かた}'],
      themeVi: 'Bài phỏng vấn không phải nguyên văn lời nói mà là sản phẩm đã qua chỉnh sửa, biên tập như dựng phim',
      paragraphs: [
        {
          id: 's8-pr28-p1',
          sentences: [
            {
              id: 's8-pr28-p1-s1',
              jp: 'インタビューを{読|よ}むときは、{用心|ようじん}しなければならない。',
              vi: 'Khi đọc một bài phỏng vấn, chúng ta phải cẩn trọng.',
              roleTag: 'Mở bài / Cảnh báo',
            },
            {
              id: 's8-pr28-p1-s2',
              jp: '{私|わたし}たちは、{人|ひと}が{話|はな}したことを、そのまま{文章|ぶんしょう}にしたのがインタビューだと{思|おも}ってしまいがちだ。',
              vi: 'Chúng ta thường hay lầm tưởng rằng bài phỏng vấn là thứ ghi lại nguyên xi những gì người được phỏng vấn đã nói thành văn bản.',
            },
            {
              id: 's8-pr28-p1-s3',
              jp: 'しかし、{実際|じっさい}にはさまざまな「{加工|かこう}」が{行|おこな}われてはじめてインタビュー{文|ぶん}になる。',
              vi: 'Thế nhưng, trên thực tế, chỉ sau khi trải qua nhiều công đoạn "gia công (chỉnh sửa)" thì nó mới trở thành một bài phỏng vấn hoàn chỉnh.',
              roleTag: 'Chuyển ý (しかし)',
            },
            {
              id: 's8-pr28-p1-s4',
              jp: '{限|かぎ}られたスペースで、{伝|つた}えたいことを{伝|つた}わりやすく{表現|ひょうげん}するためには、{切|き}ったり、{貼|は}ったり、{並|なら}べ{替|か}えたり、ときには{修正|しゅうせい}したりという{作業|さぎょう}が{必要|ひつよう}になる。',
              vi: 'Để diễn đạt những điều muốn truyền tải sao cho dễ hiểu trong một khoảng không gian có hạn, người viết cần phải thực hiện các công việc như cắt bớt, dán ghép, sắp xếp lại thứ tự, và đôi khi là chỉnh sửa lại.',
              roleTag: 'Nội dung của 「それ」',
            },
            {
              id: 's8-pr28-p1-s5',
              jp: '①[[それは{映画|えいが}の{作|つく}り{方|かた}に{似|に}ている]]。',
              vi: '"Điều đó giống với cách làm phim."',
              roleTag: 'Câu chứa phần gạch chân',
            },
            {
              id: 's8-pr28-p1-s6',
              jp: '{映画|えいが}はたくさん{撮|と}ったフィルムのなかから、{必要|ひつよう}な{部分|ぶぶん}を{選|えら}び{出|だ}し、つなぎ{合|あ}わせていく。',
              vi: 'Làm phim là việc chọn lọc ra những phần cần thiết từ rất nhiều thước phim đã quay rồi ghép nối chúng lại với nhau.',
              roleTag: 'Giải thích ví von',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '一般的な思い込み',
          contentJp: '{人|ひと}が{話|はな}したことを、そのまま{文章|ぶんしょう}にしたのがインタビューだと{思|おも}いがちだ。',
          contentVi: 'Lầm tưởng: Nghĩ rằng phỏng vấn là ghi nguyên xi lời người nói.',
          accent: 'neutral',
        },
        {
          label: '実際（しかし）',
          contentJp: 'さまざまな「{加工|かこう}」（{切|き}ったり、{貼|は}ったり、{並|なら}べ{替|か}えたり、{修正|しゅうせい}したり）が{行|おこな}われる。',
          contentVi: 'Thực tế: Trải qua nhiều bước "gia công" (cắt, dán, sắp xếp lại, chỉnh sửa).',
          accent: 'contrast',
        },
        {
          label: '下線部の意味（それ＝加工作業）',
          contentJp: '①それは{映画|えいが}の{作|つく}り{方|かた}に{似|に}ている ＝ インタビュー{内容|ないよう}そのままではなく、{手|て}が{加|くわ}えられること。',
          contentVi: 'Kết luận: Giống như dựng phim (chọn lọc và ghép nối), nội dung phỏng vấn không để nguyên mà được chỉnh sửa, biên tập lại.',
          accent: 'main',
        },
      ],
      summaryJp:
        'インタビュー文は話した内容そのままではなく、映画の編集のように切ったり貼ったり並べ替えたり修正したりと、さまざまな加工（手を加える作業）が行われて作られる。',
      summaryVi:
        'Bài phỏng vấn không phải là nguyên văn lời nói mà được tạo ra bằng cách gia công, chỉnh sửa (cắt, dán, sắp xếp lại, sửa đổi) giống như quá trình biên tập dựng phim.',
      readingTipsVi: [
        'Chú ý chú thích trong sách: 「加工：元の物に手を加えて新しい物を作ること」 — cụm 「手を加える」 trong chú thích trùng khớp trực tiếp với đáp án 1!',
        'Khi phần gạch chân có chứa từ chỉ thị 「それ」, hãy thay nội dung của 「それ」 vào trước rồi mới giải mã ý nghĩa cả câu.',
      ],
      vocabNotes: [
        {
          term: '用心する',
          reading: 'ようじんする',
          type: 'vocab',
          meaningVi: 'cẩn thận, cảnh giác, đề phòng',
        },
        {
          term: '加工',
          reading: 'かこう',
          type: 'vocab',
          meaningVi: 'gia công, xử lý, chỉnh sửa (chú thích 1: 元の物に手を加えて新しい物を作ること)',
        },
        {
          term: '～てはじめて',
          type: 'grammar',
          meaningVi: 'chỉ sau khi ~ thì mới... (nhấn mạnh điều kiện tất yếu)',
        },
        {
          term: '並べ替える',
          reading: 'ならべかえる',
          type: 'vocab',
          meaningVi: 'sắp xếp lại thứ tự',
        },
        {
          term: '手を加える',
          reading: 'てをくわえる',
          type: 'expression',
          meaningVi: 'chỉnh sửa, tác động/biên tập thêm vào',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s8-pr28-q1',
          number: 1,
          promptJp: '①[[それは{映画|えいが}の{作|つく}り{方|かた}に{似|に}ている]]というのは、どういうことか。',
          promptVi: '① "Điều đó giống với cách làm phim" có nghĩa là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['s8-pr28-p1-s3', 's8-pr28-p1-s4', 's8-pr28-p1-s6'],
          explanationVi:
            '「それ」 chỉ các công đoạn cắt, dán, sắp xếp lại, đôi khi chỉnh sửa — tức là thực hiện 「加工」 (gia công, thêm bàn tay chỉnh sửa) chứ không giữ nguyên xi lời nói. Do đó đáp án 1 là chính xác.',
          options: [
            {
              key: '1',
              text: 'インタビュー{内容|ないよう}そのままではなく、{手|て}が{加|くわ}えられること',
              meaningVi: 'Không giữ nguyên nội dung phỏng vấn mà có sự chỉnh sửa/biên tập thêm vào.',
              noteVi: 'Đúng: Diễn đạt lại chính xác cho 「加工（切ったり、貼ったり、並べ替えたり、修正したり）」.',
            },
            {
              key: '2',
              text: '{限|かぎ}られた{範囲|はんい}のなかで、インタビューの{相手|あいて}の{話|はなし}を{忠実|ちゅうじつ}に{再現|さいげん}しようとすること',
              meaningVi: 'Cố gắng tái hiện trung thực lời nói của người được phỏng vấn trong phạm vi giới hạn.',
              noteVi: 'Sai: Bài nói rõ không phải tái hiện trung thực nguyên xi mà là có sự 「加工」 (chỉnh sửa).',
            },
            {
              key: '3',
              text: '{実際|じっさい}にはインタビューで{聞|き}かなかったことも{新|あら}たに{加|くわ}えられていること',
              meaningVi: 'Thêm mới cả những điều thực tế không hề hỏi trong buổi phỏng vấn.',
              noteVi: 'Sai: Bài không viết là bịa thêm nội dung chưa từng hỏi (chỉ là chọn lọc, cắt ghép, chỉnh sửa từ phần đã phỏng vấn).',
            },
            {
              key: '4',
              text: 'さまざまな{視点|してん}からインタビューの{相手|あいて}をとらえようとしていること',
              meaningVi: 'Cố gắng nhìn nhận người được phỏng vấn từ nhiều góc độ khác nhau.',
              noteVi: 'Sai: Không có thông tin nào về "nhiều góc nhìn (さまざまな視点)".',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s8-pr29',
      badge: '練習 29',
      titleVi: 'Ý nghĩa của "Đọc giữa các dòng chữ" (行間を読む)',
      sourceCitation: '佐藤綾子『思いやりの日本人』講談社',
      strategyTipJp:
        '{下線部|かせんぶ}の{文|ぶん}のあとの{具体例|ぐたいれい}と、{第|だい}3{段落|だんらく}の「けれど」の{後|あと}（{対比|たいひ}）に{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Đoạn 3 đối chiếu 2 kiểu người đọc thư bằng liên từ 「けれど」: người chỉ hiểu theo nghĩa đen câu chữ vs người suy ra ẩn ý thật sự đằng sau lời viết (= 行間を読む).',
      keywordsJp: ['{行間|ぎょうかん}を{読|よ}む', '{手紙|てがみ}', '{心|こころ}からの{応援|おうえん}', '{金銭的|きんせんてき}なサポート'],
      themeVi: 'Hiểu được ý định thực sự ẩn sau câu chữ của người viết thư ("đọc giữa các dòng chữ")',
      paragraphs: [
        {
          id: 's8-pr29-p1',
          sentences: [
            {
              id: 's8-pr29-p1-s1',
              jp: '①[[{行間|ぎょうかん}を{読|よ}む]]という{不思議|ふしぎ}な{言葉|ことば}があります。',
              vi: 'Có một cụm từ kỳ diệu gọi là "đọc khoảng trắng giữa các dòng chữ (đọc hiểu ẩn ý)".',
              roleTag: 'Đoạn 1: Câu chứa phần gạch chân',
            },
          ],
        },
        {
          id: 's8-pr29-p2',
          sentences: [
            {
              id: 's8-pr29-p2-s1',
              jp: 'たとえば{誰|だれ}かから{手紙|てがみ}が{来|き}て、{時候|じこう}のあいさつが{書|か}いてあり、いま{自分|じぶん}たちが{活動|かつどう}しているNPO{組織|そしき}の{活動状況|かつどうじょうきょう}が{書|か}かれていて、「それほど{豊|ゆた}かな{財政|ざいせい}ではありませんが、みなしてがんばってやっています。どうぞ{心|こころ}からの{応援|おうえん}をおくってください」と{結|むす}んである{場合|ばあい}、{読|よ}んだ{人|ひと}はどうするでしょうか。',
              vi: 'Ví dụ, khi nhận được thư từ ai đó, trong thư có lời chào hỏi theo mùa, trình bày tình hình hoạt động của tổ chức phi lợi nhuận (NPO) mà họ đang tham gia, rồi kết thúc bằng câu: "Tài chính của chúng tôi không dư dả gì lắm, nhưng mọi người đang cùng nhau cố gắng hết sức. Xin hãy gửi đến chúng tôi sự cổ vũ từ tận đáy lòng", thì người đọc sẽ làm gì?',
              roleTag: 'Đoạn 2: Tình huống ví dụ',
            },
          ],
        },
        {
          id: 's8-pr29-p3',
          sentences: [
            {
              id: 's8-pr29-p3-s1',
              jp: 'なるほど、そう{書|か}いてあるからがんばれと、{手紙|てがみ}の{前|まえ}で{声援|せいえん}を{送|おく}る{人|ひと}もいるかもしれません。',
              vi: 'Có lẽ cũng có người nghĩ "À, vì thư viết thế nên cố lên nhé!" rồi hô cổ vũ ngay trước bức thư.',
              roleTag: 'Hiểu theo nghĩa đen',
            },
            {
              id: 's8-pr29-p3-s2',
              jp: 'けれど、{心|こころ}からの{応援|おうえん}をおくってくれという{言葉|ことば}からいくらかの{金銭的|きんせんてき}なサポートをしてほしい、あるいは{手伝|てつだ}いに{来|き}てほしいと{言|い}っているのに{違|ちが}いないと{思|おも}って、{実際|じっさい}に{行動|こうどう}に{移|うつ}る{人|ひと}も{何人|なんにん}かいるのです。',
              vi: 'Thế nhưng, cũng có vài người từ câu "hãy gửi sự cổ vũ từ tận đáy lòng" mà nhận ra chắc hẳn đối phương đang muốn nói rằng "hãy hỗ trợ một chút về mặt tiền bạc, hoặc đến giúp một tay", rồi thực sự bắt tay vào hành động.',
              roleTag: 'Đọc hiểu ẩn ý (Dẫn chứng)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '手紙の表現（第2段落）',
          contentJp: '「それほど{豊|ゆた}かな{財政|ざいせい}ではありませんが…どうぞ{心|こころ}からの{応援|おうえん}をおくってください」',
          contentVi: 'Câu chữ trên thư: "Tài chính không dư dả... xin hãy gửi sự cổ vũ từ tận đáy lòng."',
          accent: 'neutral',
        },
        {
          label: '文字どおりの解釈（行間を読んでいない）',
          contentJp: '「がんばれ」と{手紙|てがみ}の{前|まえ}で{声援|せいえん}を{送|おく}る。',
          contentVi: 'Hiểu theo nghĩa đen: Chỉ nói "cố lên" cổ vũ suông trước bức thư.',
          accent: 'contrast',
        },
        {
          label: 'けれど → ①行間を読む',
          contentJp: 'いくらかの{金銭的|きんせんてき}なサポートをしてほしい、あるいは{手伝|てつだ}いに{来|き}てほしいと{言|い}っているのに{違|ちが}いないと{理解|りかい}する。',
          contentVi: 'Đọc ẩn ý (行間を読む): Hiểu rằng họ đang mong được gửi tiền hỗ trợ hoặc đến giúp sức.',
          accent: 'main',
        },
      ],
      summaryJp:
        '「行間を読む」とは、手紙に書いてある文字どおりの意味だけでなく、その言葉の裏にある「金銭的なサポートをしてほしい、あるいは手伝いに来てほしい」という相手の本当の意図を理解することである。',
      summaryVi:
        '"Đọc giữa các dòng chữ" (行間を読む) nghĩa là không chỉ dừng ở nghĩa đen câu chữ trên thư mà hiểu được ý định thật sự ẩn phía sau: đối phương đang mong mình gửi tiền hỗ trợ hoặc đến giúp sức.',
      readingTipsVi: [
        'Thành ngữ 「行間を読む」 (read between the lines) nghĩa là hiểu ý ngầm không được viết thẳng ra bằng chữ.',
        'Ở đoạn 3, từ nối nghịch tiếp 「けれど」 tách rõ hai nhóm: trước 「けれど」 là người KHÔNG đọc ẩn ý, sau 「けれど」 mới là định nghĩa của 「行間を読む」.',
      ],
      vocabNotes: [
        {
          term: '行間を読む',
          reading: 'ぎょうかんをよむ',
          type: 'expression',
          meaningVi: 'đọc hiểu ẩn ý đằng sau câu chữ (read between the lines)',
        },
        {
          term: '時候のあいさつ',
          reading: 'じこうのあいさつ',
          type: 'vocab',
          meaningVi: 'lời chào hỏi về thời tiết/mùa ở đầu thư (chú thích 1)',
        },
        {
          term: 'NPO組織',
          reading: 'エヌピーオーそしき',
          type: 'vocab',
          meaningVi: 'tổ chức phi lợi nhuận (chú thích 2: 利益を目的とせず、社会的な活動を行う組織)',
        },
        {
          term: 'みなして',
          type: 'vocab',
          meaningVi: 'mọi người cùng nhau (chú thích 3: みんなで)',
        },
        {
          term: '声援を送る',
          reading: 'せいえんをおくる',
          type: 'expression',
          meaningVi: 'cổ vũ, hò reo khích lệ',
        },
        {
          term: '行動に移る',
          reading: 'こうどうにうつる',
          type: 'expression',
          meaningVi: 'chuyển sang hành động thực tế',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s8-pr29-q1',
          number: 1,
          promptJp: 'この{手紙|てがみ}の{場合|ばあい}、①[[{行間|ぎょうかん}を{読|よ}む]]とはどういうことか。',
          promptVi: 'Trong trường hợp bức thư này, ① "đọc giữa các dòng chữ" có nghĩa là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['s8-pr29-p3-s2'],
          explanationVi:
            'Sau từ nối 「けれど」 ở đoạn 3, bài giải thích người hiểu được ẩn ý sẽ nhận ra từ câu 「心からの応援をおくってくれ」 rằng người viết đang muốn mình hỗ trợ tiền bạc (金銭的なサポート) hoặc đến giúp đỡ (手伝いに来てほしい). Đáp án 1 khớp hoàn toàn.',
          options: [
            {
              key: '1',
              text: '{手伝|てつだ}いに{来|き}たり、{金|かね}を{送|おく}ったりしてほしいのだろうと{理解|りかい}する。',
              meaningVi: 'Hiểu rằng có lẽ đối phương đang muốn mình đến giúp hoặc gửi tiền hỗ trợ.',
              noteVi: 'Đúng: Diễn đạt lại chính xác phần sau 「けれど」 ở đoạn 3.',
            },
            {
              key: '2',
              text: '{実際|じっさい}に{手紙|てがみ}の{前|まえ}で{声|こえ}を{出|だ}して「がんばれ」と{言|い}う。',
              meaningVi: 'Thực sự cất tiếng nói "cố lên" ngay trước bức thư.',
              noteVi: 'Sai: Đây là kiểu người hiểu theo nghĩa đen, KHÔNG đọc được ẩn ý.',
            },
            {
              key: '3',
              text: 'すぐに「がんばれ」という{内容|ないよう}の{応援|おうえん}の{返事|へんじ}を{書|か}く。',
              meaningVi: 'Lập tức viết thư hồi âm cổ vũ với nội dung "cố lên".',
              noteVi: 'Sai: Chỉ hồi âm cổ vũ suông cũng là hiểu theo nghĩa đen, chưa hiểu ẩn ý.',
            },
            {
              key: '4',
              text: '{手紙|てがみ}を{書|か}いた{人|ひと}に{向|む}かって「{手伝|てつだ}いに{来|き}てほしい」と{頼|たの}む。',
              meaningVi: 'Nhờ người viết thư rằng "hãy đến giúp tôi".',
              noteVi: 'Sai (ngược chủ thể): Người viết thư mới là người mong người đọc đến giúp, không phải ngược lại.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s8-pr30',
      badge: '練習 30',
      titleVi: 'Thế nào là một bức ảnh đẹp? (気づきの写真術)',
      sourceCitation: '石井正彦『気づきの写真術』文藝春秋',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}の「①『いいな』と{思|おも}う{写真|しゃしん}」が、{第|だい}3{段落|だんらく}で「{良|よ}い{写真|しゃしん}とは、〜」と{言|い}い{換|か}えられているところに{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Hãy tìm câu định nghĩa diễn đạt lại cụm 「『いいな』と思う写真」 ở đoạn 3: 「良い写真とは、そこに写っている世界に入ってみたいくなるような…」.',
      keywordsJp: ['「いいな」と{思|おも}う{写真|しゃしん}', '{良|よ}い{写真|しゃしん}', '{写|うつ}っている{世界|せかい}に{入|はい}ってみたくなる'],
      themeVi: 'Một bức ảnh đẹp là bức ảnh khiến người xem muốn bước vào thế giới bên trong tấm ảnh đó',
      paragraphs: [
        {
          id: 's8-pr30-p1',
          sentences: [
            {
              id: 's8-pr30-p1-s1',
              jp: '{筆者|ひっしゃ}は{写真展|しゃしんてん}や{新聞|しんぶん}、{雑誌|ざっし}の{中|なか}で①[[「いいな」と{思|おも}う{写真|しゃしん}]]に{出会|であ}ったときは、{自分|じぶん}はいま{写真|しゃしん}を{見|み}ているのではない、{写真|しゃしん}が{捉|とら}えたその{場|ば}に{立|た}ち{会|あ}っているのだ、と{思|おも}うようにしています。',
              vi: 'Khi bắt gặp một "bức ảnh mà mình thấy thích" tại triển lãm ảnh hay trên báo, tạp chí, tôi luôn cố nghĩ rằng mình không chỉ đang nhìn một tấm ảnh, mà đang trực tiếp có mặt tại chính khung cảnh mà bức ảnh đó ghi lại.',
              roleTag: 'Đoạn 1: Câu chứa phần gạch chân',
            },
            {
              id: 's8-pr30-p1-s2',
              jp: '{人|ひと}が{撮|と}ってきたモノとして、{一歩|いっぽ}{引|ひ}いたところで{鑑賞|かんしょう}するのではなく、{自分|じぶん}も{同|おな}じ{現場|げんば}でこのシーンを{見|み}ているのだと{考|かんが}えるのです。',
              vi: 'Thay vì lùi lại một bước thưởng thức nó như một vật do người khác chụp về, tôi nghĩ rằng chính mình cũng đang chứng kiến khung cảnh này tại cùng hiện trường đó.',
            },
            {
              id: 's8-pr30-p1-s3',
              jp: 'そうして、{画面|がめん}の{中|なか}の{人|ひと}の{声|こえ}や{周囲|しゅうい}の{音|おと}、{匂|にお}い、モノの{感触|かんしょく}まで{想像|そうぞう}するのです。（{中略|ちゅうりゃく}）',
              vi: 'Và cứ như thế, tôi tưởng tượng ra cả giọng nói của những người trong khung hình, âm thanh xung quanh, mùi hương và cả cảm giác chạm vào đồ vật. (Lược bớt)',
            },
          ],
        },
        {
          id: 's8-pr30-p2',
          sentences: [
            {
              id: 's8-pr30-p2-s1',
              jp: '{写真|しゃしん}は{実際|じっさい}にあった、ある{瞬間|しゅんかん}を{記録|きろく}したものです。',
              vi: 'Nhiếp ảnh là thứ ghi lại một khoảnh khắc đã thực sự tồn tại.',
              roleTag: 'Đoạn 2: Sức mạnh của ảnh',
            },
            {
              id: 's8-pr30-p2-s2',
              jp: 'まだ{見|み}たことのない、めずらしい{風景|ふうけい}や{人|ひと}びとの{生活|せいかつ}の{場|ば}に{直接|ちょくせつ}つれていってくれます。',
              vi: 'Nó đưa ta đến thẳng những phong cảnh kỳ thú chưa từng thấy hoặc không gian sinh hoạt của con người.',
            },
            {
              id: 's8-pr30-p2-s3',
              jp: '{古|ふる}いアルバムを{開|あ}け、{祖父母|そふぼ}といっしょに{写|うつ}っている{写真|しゃしん}にもぐり{込|こ}むと、{子供|こども}の{頃|ころ}に{戻|もど}って{祖父母|そふぼ}の{声|こえ}が{聞|き}こえてきます。',
              vi: 'Khi mở cuốn album cũ và đắm mình vào bức ảnh chụp chung với ông bà, ta như quay trở về thời thơ ấu và nghe thấy cả giọng nói của ông bà.',
            },
          ],
        },
        {
          id: 's8-pr30-p3',
          sentences: [
            {
              id: 's8-pr30-p3-s1',
              jp: '{良|よ}い{写真|しゃしん}とは、そこに{写|うつ}っている{世界|せかい}に{入|はい}ってみたくなるような、あるいは、{知|し}らないうちに、われを{忘|わす}れて{写真|しゃしん}と{話|はな}し{込|こ}んでいるような、{画面|がめん}の{中|なか}からいくつもの{言葉|ことば}が{聞|き}こえてくるような{写真|しゃしん}のことをいうのではないでしょうか。',
              vi: 'Chẳng phải một bức ảnh đẹp chính là bức ảnh khiến ta muốn bước vào thế giới đang hiện ra trong đó, hoặc bất giác quên cả bản thân mà say sưa trò chuyện cùng bức ảnh, nghe thấy biết bao lời nói vọng ra từ trong khung hình hay sao?',
              roleTag: 'Đoạn 3: Định nghĩa trực tiếp (Dẫn chứng)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（下線部）',
          contentJp: '①「いいな」と{思|おも}う{写真|しゃしん} → {写真|しゃしん}が{捉|とら}えたその{場|ば}に{立|た}ち{会|あ}っている・{同|おな}じ{現場|げんば}で{見|み}ていると{思|おも}う。',
          contentVi: 'Khi gặp ảnh hay → Tác giả cảm nhận như mình đang trực tiếp có mặt tại hiện trường đó.',
          accent: 'neutral',
        },
        {
          label: '第3段落（言い換え・定義）',
          contentJp: '{良|よ}い{写真|しゃしん}とは、そこに{写|うつ}っている{世界|せかい}に{入|はい}ってみたくなるような{写真|しゃしん}のこと。',
          contentVi: 'Định nghĩa 「良い写真」: Bức ảnh khiến người xem muốn bước vào thế giới bên trong tấm ảnh.',
          accent: 'main',
        },
      ],
      summaryJp:
        '筆者が「いいな」と思う写真（＝良い写真）とは、そこに写っている世界に入ってみたいという気持ちになり、われを忘れて写真と話し込んでしまうような写真のことである。',
      summaryVi:
        'Bức ảnh mà tác giả thấy hay ("bức ảnh đẹp") là bức ảnh khiến người xem có cảm giác muốn bước vào thế giới được chụp trong đó và bất giác đắm chìm trò chuyện cùng bức ảnh.',
      readingTipsVi: [
        'Nhận diện cặp diễn đạt đồng nghĩa (言い換え) xuyên đoạn: 「『いいな』と思う写真」 (đoạn 1) ＝ 「良い写真」 (đoạn 3).',
        'Cẩn thận bẫy ở đáp án 1: bài viết nói 「写真と話し込んでいる」 (trò chuyện với BỨC ẢNH), KHÔNG phải nói chuyện với 「写した人」 (người chụp ảnh)!',
      ],
      vocabNotes: [
        {
          term: '捉える',
          reading: 'とらえる',
          type: 'vocab',
          meaningVi: 'nắm bắt, ghi lại (khoảnh khắc, khung cảnh)',
        },
        {
          term: '立ち会う',
          reading: 'たちあう',
          type: 'vocab',
          meaningVi: 'có mặt trực tiếp, chứng kiến tại chỗ',
        },
        {
          term: '一歩引いたところで',
          reading: 'いっぽひいたところで',
          type: 'expression',
          meaningVi: 'ở khoảng cách lùi lại một bước (đứng ngoài quan sát khách quan)',
        },
        {
          term: 'もぐり込む',
          reading: 'もぐりこむ',
          type: 'vocab',
          meaningVi: 'chui vào, đắm mình sâu vào bên trong',
        },
        {
          term: 'われを忘れて',
          reading: 'われをわすれて',
          type: 'expression',
          meaningVi: 'quên cả bản thân, say mê mải miết',
        },
        {
          term: '話し込む',
          reading: 'はなしこむ',
          type: 'vocab',
          meaningVi: 'nói chuyện say sưa, mải mê trò chuyện',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s8-pr30-q1',
          number: 1,
          promptJp: '{筆者|ひっしゃ}が①[[「いいな」と{思|おも}う{写真|しゃしん}]]とはどのような{写真|しゃしん}か。',
          promptVi: '① "Bức ảnh mà tác giả thấy thích" là bức ảnh như thế nào?',
          correctKey: '4',
          evidenceSentenceIds: ['s8-pr30-p3-s1'],
          explanationVi:
            'Đoạn 3 định nghĩa trực tiếp 「良い写真とは、そこに写っている世界に入ってみたくなるような…」 (bức ảnh khiến người xem muốn bước vào thế giới được chụp trong đó). Đáp án 4 diễn đạt lại chính xác ý này.',
          options: [
            {
              key: '1',
              text: '{写|うつ}した{人|ひと}と{見|み}ている{人|ひと}がいっしょに{話|はなし}をしていると{感|かん}じられるような{写真|しゃしん}',
              meaningVi: 'Bức ảnh tạo cảm giác người chụp và người xem đang trò chuyện cùng nhau.',
              noteVi: 'Sai chi tiết: Bài nói là trò chuyện với BỨC ẢNH (写真と話し込んでいる), không phải với người chụp (写した人).',
            },
            {
              key: '2',
              text: '{写|うつ}した{人|ひと}と{見|み}ている{人|ひと}の{気持|きも}ちがぴったり{一|ひと}つに{重|かさ}なるような{写真|しゃしん}',
              meaningVi: 'Bức ảnh khiến cảm xúc của người chụp và người xem hòa quyện làm một.',
              noteVi: 'Sai: Không hề đề cập đến việc cảm xúc của người chụp và người xem trùng khớp nhau.',
            },
            {
              key: '3',
              text: '{見|み}る{人|ひと}の{気持|きも}ちが{知|し}らず{知|し}らずのうちに{楽|たの}しくなってくるような{写真|しゃしん}',
              meaningVi: 'Bức ảnh khiến tâm trạng người xem bất giác trở nên vui vẻ.',
              noteVi: 'Sai: Bài không viết là tâm trạng trở nên vui vẻ (楽しくなる).',
            },
            {
              key: '4',
              text: '{見|み}る{人|ひと}がその{世界|せかい}に{入|はい}り{込|こ}みたいという{気持|きも}ちになるような{写真|しゃしん}',
              meaningVi: 'Bức ảnh khiến người xem nảy sinh cảm giác muốn bước vào thế giới đó.',
              noteVi: 'Đúng: Khớp trực tiếp với 「そこに写っている世界に入ってみたくなるような」 ở đoạn 3.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s8-pr31',
      badge: '練習 31',
      titleVi: 'Thư viện địa phương & Mục đích trịnh trọng (肩肘張った目的)',
      sourceCitation: '紀田順一郎『図書館が面白い』筑摩書房',
      strategyTipJp:
        '「{肩肘張|かたひじは}った」の{意味|いみ}がわからなくても、{直後|ちょくご}の{文|ぶん}「{散歩|さんぽ}に{行|い}くのでなく、{勉強|べんきょう}や{調査|ちょうさ}に{出|で}かけていく」で{完全|かんぜん}に{言|い}い{換|か}えられている！',
      strategyTipVi:
        'Dù không biết thành ngữ 「肩肘張る」 (gồng vai chống khuỷu = trịnh trọng, căng thẳng, quá nghiêm túc), chỉ cần đọc ngay 2 câu tiếp theo sẽ thấy đối chiếu rõ ràng: không phải đi dạo thoải mái mà là đi học tập, nghiên cứu tìm tài liệu.',
      keywordsJp: ['{図書館|としょかん}', '{気軽|きがる}に{利用|りよう}', '{肩肘張|かたひじは}った{目的|もくてき}', '{勉強|べんきょう}や{調査|ちょうさ}'],
      themeVi: 'Vì thiếu thư viện gần nhà nên người dân thường chỉ đến thư viện với mục đích nghiêm túc như học tập, tra cứu tài liệu',
      paragraphs: [
        {
          id: 's8-pr31-p1',
          sentences: [
            {
              id: 's8-pr31-p1-s1',
              jp: '{図書館|としょかん}はぶらっと{出|で}かけて{新聞雑誌|しんぶんざっし}をひろい{読|よ}みしたり、{話題|わだい}の{新刊書|しんかんしょ}をパラパラと{開|ひら}いてみたりしたあと、ゆっくり{読|よ}みたい{本|ほん}の{一|いっ}、{二冊|にさつ}も{借|か}りて{帰|かえ}ってくるというように、ごく{気軽|きがる}に{利用|りよう}するのが{理想的|りそうてき}ではないだろうか。',
              vi: 'Chẳng phải lý tưởng nhất là sử dụng thư viện một cách thật thoải mái nhẹ nhàng — như tạt qua dạo chơi, đọc lướt báo chí tạp chí, lật giở vài trang sách mới đang hot rồi mượn về một hai cuốn muốn đọc thong thả hay sao?',
              roleTag: 'Đoạn 1: Cách dùng lý tưởng',
            },
            {
              id: 's8-pr31-p1-s2',
              jp: 'つまり、{読書生活|どくしょせいかつ}が{日常化|にちじょうか}しているという{状態|じょうたい}であり、{今日|こんにち}の{公共図書館|こうきょうとしょかん}の{運営方針|うんえいほうしん}は、そのような{親|した}しみを{持|も}たれるよう{努|つと}めている。',
              vi: 'Nói cách khác, đó là trạng thái việc đọc sách trở thành thói quen thường nhật, và phương châm vận hành của các thư viện công cộng ngày nay cũng đang nỗ lực để tạo ra sự gần gũi như vậy.',
            },
          ],
        },
        {
          id: 's8-pr31-p2',
          sentences: [
            {
              id: 's8-pr31-p2-s1',
              jp: 'ふだんから{気軽|きがる}に{利用|りよう}していると、だいたいの{勝手|かって}もわかるので、いざ{調|しら}べものや{研究|けんきゅう}でもしようというときにあわてずに{済|す}む。',
              vi: 'Nếu thường ngày sử dụng một cách thoải mái thì ta sẽ quen với cách bố trí cơ bản, nên khi thực sự cần tra cứu hay nghiên cứu cũng sẽ không phải luống cuống.',
              roleTag: 'Đoạn 2: Lợi ích',
            },
          ],
        },
        {
          id: 's8-pr31-p3',
          sentences: [
            {
              id: 's8-pr31-p3-s1',
              jp: 'しかし、{地域|ちいき}の{公共図書館|こうきょうとしょかん}{設置数|せっちすう}はまだまだ{十分|じゅうぶん}ではないので、{身近|みぢか}（{八百|はっぴゃく}メートル{以内|いない}）に{親|した}しみやすい{図書館|としょかん}があるような{恵|めぐ}まれた{人|ひと}は{少|すく}ないであろう。',
              vi: 'Thế nhưng, số lượng thư viện công cộng tại các địa phương vẫn còn chưa đủ, nên có lẽ rất ít người may mắn có được một thư viện gần gũi ngay sát nhà (trong bán kính 800 mét).',
              roleTag: 'Đoạn 3: Thực trạng (しかし)',
            },
            {
              id: 's8-pr31-p3-s2',
              jp: 'どうしても{図書館|としょかん}には①[[{肩肘張|かたひじは}った{目的|もくてき}]]を{持|も}って{出|で}かけていくことになる。',
              vi: 'Thành ra dù muốn hay không, người ta cũng đành phải mang theo một "mục đích trịnh trọng/nghiêm túc" mới đi đến thư viện.',
              roleTag: 'Câu chứa phần gạch chân',
            },
            {
              id: 's8-pr31-p3-s3',
              jp: '{散歩|さんぽ}に{行|い}くのでなく、{勉強|べんきょう}や{調査|ちょうさ}に{出|で}かけていくということになりがちである。',
              vi: 'Người ta thường có xu hướng đến đó để học tập hay điều tra nghiên cứu, chứ không phải như đi dạo.',
              roleTag: 'Diễn đạt lại (Dẫn chứng)',
            },
            {
              id: 's8-pr31-p3-s4',
              jp: 'そうなると、{目的|もくてき}の{資料|しりょう}を{閲覧|えつらん}できる{確率|かくりつ}の{高|たか}い、{大|おお}きな{図書館|としょかん}へということになる。',
              vi: 'Và khi đã như vậy, họ lại có xu hướng tìm đến những thư viện lớn nơi có xác suất cao xem được tài liệu mục tiêu.',
              roleTag: 'Bổ sung ý',
            },
          ],
        },
        {
          id: 's8-pr31-p4',
          sentences: [
            {
              id: 's8-pr31-p4-s1',
              jp: '{現実|げんじつ}の{問題|もんだい}としては、{日常|にちじょう}においては{近所|きんじょ}にある{地域図書館|ちいきとしょかん}を、{少|すこ}し{専門的|せんもんてき}な{問題|もんだい}については{都心|としん}や{県立|けんりつ}の{図書館|としょかん}を{利用|りよう}するという{二段構|にだんがま}えの{作戦|さくせん}をとるのが{能率的|のうりつてき}だろう。',
              vi: 'Xét trên thực tế, có lẽ hiệu quả nhất là áp dụng chiến lược hai tầng: hằng ngày thì dùng thư viện địa phương gần nhà, còn với các vấn đề hơi chuyên sâu thì dùng thư viện ở trung tâm thành phố hoặc thư viện cấp tỉnh.',
              roleTag: 'Đoạn 4: Đề xuất',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '理想（第1段落）',
          contentJp: 'ぶらっと{出|で}かけて{新聞雑誌|しんぶんざっし}をひろい{読|よ}みするなど、ごく{気軽|きがる}に{利用|りよう}する。',
          contentVi: 'Lý tưởng: Ghé qua thoải mái như đi dạo, đọc lướt báo và sách.',
          accent: 'neutral',
        },
        {
          label: '現実（しかし・第3段落）',
          contentJp: '{図書館|としょかん}には①{肩肘張|かたひじは}った{目的|もくてき}を{持|も}って{出|で}かけていくことになる。',
          contentVi: 'Thực tế: Đành phải mang ①「mục đích trịnh trọng/nghiêm túc」 khi đến thư viện.',
          accent: 'contrast',
        },
        {
          label: '直後の言い換え（第3段落）',
          contentJp: '{散歩|さんぽ}に{行|い}くのでなく、{勉強|べんきょう}や{調査|ちょうさ}に{出|で}かけていく → {目的|もくてき}の{資料|しりょう}を{閲覧|えつらん}しに{行|い}く。',
          contentVi: 'Diễn đạt lại ngay sau đó: Không phải đi dạo, mà là đi học tập, tra cứu, tìm đọc tài liệu nghiên cứu.',
          accent: 'main',
        },
      ],
      summaryJp:
        '身近に図書館が少ないため、気軽に立ち寄るのではなく、勉強や調査・研究のために資料を探しに行くという「肩肘張った（はっきりした・改まった）目的」を持って図書館へ出かけることになりがちだ。',
      summaryVi:
        'Vì ít thư viện gần nhà nên người ta thường không ghé qua thoải mái được, mà hay đến thư viện với "mục đích trịnh trọng" — tức là đi tìm tài liệu để học tập, điều tra hoặc nghiên cứu.',
      readingTipsVi: [
        'Khi gặp thành ngữ khó trong phần gạch chân (như 「肩肘張った」), ĐỪNG hoảng: tác giả hầu như luôn giải thích lại bằng từ ngữ dễ hiểu ngay ở câu sau (ở đây là 「勉強や調査に出かけていく」 và 「目的の資料を閲覧できる」).',
      ],
      vocabNotes: [
        {
          term: 'ひろい読み',
          reading: 'ひろいよみ',
          type: 'vocab',
          meaningVi: 'đọc lướt, chọn đọc vài chỗ thú vị',
        },
        {
          term: '勝手がわかる',
          reading: 'かってがわかる',
          type: 'expression',
          meaningVi: 'quen thuộc với cách thức, bố cục của một nơi',
        },
        {
          term: '肩肘張る',
          reading: 'かたひじはる',
          type: 'expression',
          meaningVi: 'gồng mình, tỏ ra quá nghiêm túc/trịnh trọng/căng thẳng',
        },
        {
          term: '閲覧する',
          reading: 'えつらんする',
          type: 'vocab',
          meaningVi: 'xem, tra cứu (tài liệu, sách báo)',
        },
        {
          term: '二段構え',
          reading: 'にだんがまえ',
          type: 'vocab',
          meaningVi: 'chiến lược/cấu trúc hai tầng, hai lớp',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s8-pr31-q1',
          number: 1,
          promptJp: '①[[{肩肘張|かたひじは}った{目的|もくてき}]]とはどのようなものか。',
          promptVi: '① "Mục đích trịnh trọng/nghiêm túc" là mục đích như thế nào?',
          correctKey: '4',
          evidenceSentenceIds: ['s8-pr31-p3-s3', 's8-pr31-p3-s4'],
          explanationVi:
            'Hai câu ngay sau phần gạch chân giải thích rõ: không phải đi dạo, mà là 「勉強や調査に出かけていく」 (đi học tập, điều tra) và tìm đến thư viện lớn để 「目的の資料を閲覧できる」 (xem tài liệu mục tiêu). Vì vậy đáp án 4 là chính xác.',
          options: [
            {
              key: '1',
              text: '{散歩|さんぽ}の{途中|とちゅう}に{立|た}ち{寄|よ}って{新聞|しんぶん}や{本|ほん}をパラパラと{読|よ}むこと',
              meaningVi: 'Tạt qua giữa lúc đi dạo để lật giở đọc báo và sách.',
              noteVi: 'Sai (ngược nghĩa): Đây là cách sử dụng thoải mái (気軽な利用), hoàn toàn trái ngược với 「肩肘張った目的」.',
            },
            {
              key: '2',
              text: '{図書館|としょかん}に{親|した}しみを{持|も}ち、{読書生活|どくしょせいかつ}が{日常化|にちじょうか}するよう{努|つと}めること',
              meaningVi: 'Nỗ lực tạo sự gần gũi với thư viện và biến việc đọc sách thành thói quen hằng ngày.',
              noteVi: 'Sai: Đây là phương châm vận hành của thư viện công cộng (đoạn 1), không phải phần gạch chân.',
            },
            {
              key: '3',
              text: '{便利|べんり}な{公共図書館|こうきょうとしょかん}を{地域|ちいき}に{増|ふ}やそうとすること',
              meaningVi: 'Cố gắng tăng thêm số lượng thư viện công cộng tiện lợi ở địa phương.',
              noteVi: 'Sai: Bài chỉ nêu thực tế số thư viện chưa đủ, không nói mục đích là đi xây thêm thư viện.',
            },
            {
              key: '4',
              text: '{調|しら}べものや{研究|けんきゅう}をするために{資料|しりょう}を{探|さが}しに{行|い}くこと',
              meaningVi: 'Đi tìm tài liệu để tra cứu hoặc nghiên cứu.',
              noteVi: 'Đúng: Khớp trực tiếp với 「勉強や調査に出かけていく」 và 「目的の資料を閲覧できる」 ở đoạn 3.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s8-pr32',
      badge: '練習 32',
      titleVi: 'Thú cưng và con người cùng cứu rỗi lẫn nhau (ペットと日本人)',
      sourceCitation: '宇都宮直子『ペットと日本人』文藝春秋',
      strategyTipJp:
        '{下線部|かせんぶ}の「{彼|かれ}ら」が{誰|だれ}を{指|さ}すか（＝{動物|どうぶつ}たち）を{確認|かくにん}し、「～だけではない」から{対比|たいひ}される{相手|あいて}（＝{人間|にんげん}）を{見抜|みぬ}こう。',
      strategyTipVi:
        'Xác định đại từ 「彼ら」 ＝ 「動物たち（犬や猫）」. Cấu trúc 「救われているのは決して彼らだけではない」 hàm ý: không chỉ thú cưng được con người chăm sóc cứu giúp, mà CON NGƯỜI cũng được thú cưng chữa lành và cứu rỗi!',
      keywordsJp: ['ペット', '{犬|いぬ}や{猫|ねこ}', '{癒|いや}しの{力|ちから}', '{救|すく}われている'],
      themeVi: 'Trong mối quan hệ giữa người và thú cưng, không chỉ động vật dựa vào người mà con người cũng được thú cưng chữa lành',
      paragraphs: [
        {
          id: 's8-pr32-p1',
          sentences: [
            {
              id: 's8-pr32-p1-s1',
              jp: 'ペットが{子供|こども}{同様|どうよう}に{扱|あつか}われ、{深|ふか}い{愛情|あいじょう}を{受|う}けること、それは{稀薄|きはく}になり{続|つづ}ける{人間関係|にんげんかんけい}やストレスにさらされることの{多|おお}い{現代|げんだい}の{一|ひと}つの{象徴|しょうちょう}と{言|い}えるのではないだろうか。',
              vi: 'Việc thú cưng được đối xử như con cái và nhận được tình yêu thương sâu sắc — chẳng phải điều đó có thể gọi là một biểu tượng của xã hội hiện đại, nơi các mối quan hệ giữa người với người ngày càng trở nên nhạt nhẽo và con người thường xuyên phải đối mặt với căng thẳng hay sao?',
              roleTag: 'Đoạn 1: Bối cảnh hiện đại',
            },
          ],
        },
        {
          id: 's8-pr32-p2',
          sentences: [
            {
              id: 's8-pr32-p2-s1',
              jp: '{他人|たにん}の{干渉|かんしょう}から{離|はな}れ、{煩|わずら}わしさから{解|と}かれた{分|ぶん}、{一人|ひとり}では{消化|しょうか}しにくい{思|おも}いを{抱|かか}えることが{増|ふ}え、{犬|いぬ}や{猫|ねこ}は{大|おお}きな{癒|いや}しの{力|ちから}を{持|も}ちはじめた。',
              vi: 'Bù lại cho việc thoát khỏi sự can thiệp của người khác và được giải phóng khỏi những phiền toái, con người lại ngày càng phải ôm giữ nhiều nỗi niềm khó tự mình giải tỏa một mình, và chó mèo bắt đầu mang lại sức mạnh chữa lành to lớn.',
              roleTag: 'Đoạn 2: Sức mạnh chữa lành (Dẫn chứng)',
            },
            {
              id: 's8-pr32-p2-s2',
              jp: '{私|わたし}はそれを、{昔|むかし}から{身近|みぢか}にいた{彼|かれ}らが{変|か}わったのではなく、{人|ひと}の{求|もと}めるものが{変化|へんか}したためだと{考|かんが}えている。',
              vi: 'Tôi cho rằng điều đó không phải vì bản thân chúng — những sinh vật vốn gần gũi từ xưa — đã thay đổi, mà là vì những gì con người tìm kiếm đã thay đổi.',
            },
          ],
        },
        {
          id: 's8-pr32-p3',
          sentences: [
            {
              id: 's8-pr32-p3-s1',
              jp: '{動物|どうぶつ}たちは{生|い}きるために、いくつかのことを{人|ひと}に{頼|たよ}っているが、①[[{救|すく}われているのは{決|けっ}して{彼|かれ}らだけではない]]。',
              vi: 'Các loài động vật tuy phải dựa vào con người trong một số việc để sinh tồn, nhưng "những kẻ được cứu rỗi tuyệt đối không chỉ có mình chúng".',
              roleTag: 'Đoạn 3: Câu chứa phần gạch chân',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第2段落（現代人の心）',
          contentJp: '{一人|ひとり}では{消化|しょうか}しにくい{思|おも}いを{抱|かか}えることが{増|ふ}え、{犬|いぬ}や{猫|ねこ}は{大|おお}きな{癒|いや}しの{力|ちから}を{持|も}ちはじめた。',
          contentVi: 'Con người hiện đại mang nhiều nỗi niềm cô độc → chó mèo có sức mạnh chữa lành cho con người.',
          accent: 'neutral',
        },
        {
          label: '第3段落（下線部）',
          contentJp: '{動物|どうぶつ}たちは{人|ひと}に{頼|たよ}っているが、①{救|すく}われているのは{決|けっ}して{彼|かれ}ら（＝{動物|どうぶつ}たち）だけではない。',
          contentVi: 'Không chỉ động vật được người chăm sóc (救われている) → mà CON NGƯỜI cũng được động vật chữa lành, cứu rỗi.',
          accent: 'main',
        },
      ],
      summaryJp:
        '犬や猫は生きるために人間の世話を頼っているが、現代のストレスや孤独を抱える人間もまた、犬や猫によって癒され、救われているのである。',
      summaryVi:
        'Chó mèo tuy sống nhờ vào sự chăm sóc của con người, nhưng chính con người hiện đại đầy căng thẳng và cô đơn cũng đang được chó mèo chữa lành và cứu rỗi.',
      readingTipsVi: [
        'Cấu trúc phủ định bộ phận 「決してAだけではない」 (tuyệt đối không chỉ có A) luôn hàm ý 「Aだけでなく、Bもそうだ」 (không chỉ A mà B cũng thế). Hãy xác định rõ A = 動物たち (彼ら), suy ra B = 人間!',
      ],
      vocabNotes: [
        {
          term: '稀薄（な）',
          reading: 'きはく',
          type: 'vocab',
          meaningVi: 'mỏng manh, nhạt nhẽo, thiếu gắn kết',
        },
        {
          term: '干渉',
          reading: 'かんしょう',
          type: 'vocab',
          meaningVi: 'sự can thiệp (chú thích 1: 関係のない人からうるさく指示されること)',
        },
        {
          term: '煩わしさ',
          reading: 'わずらわしさ',
          type: 'vocab',
          meaningVi: 'sự phiền toái, rắc rối nặng nề (chú thích 2: 気が重く、めんどうなこと)',
        },
        {
          term: '癒し',
          reading: 'いやし',
          type: 'vocab',
          meaningVi: 'sự chữa lành, xoa dịu tâm hồn (chú thích 3: 病気を治したり、苦しみなどを軽くすること)',
        },
        {
          term: '頼る',
          reading: 'たよる',
          type: 'vocab',
          meaningVi: 'dựa dẫm, nhờ cậy vào',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s8-pr32-q1',
          number: 1,
          promptJp: '①[[{救|すく}われているのは{決|けっ}して{彼|かれ}らだけではない]]とはどういうことか。',
          promptVi: '① "Những kẻ được cứu rỗi tuyệt đối không chỉ có mình chúng" có nghĩa là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['s8-pr32-p2-s1', 's8-pr32-p3-s1'],
          explanationVi:
            '「彼ら」 chỉ 「動物たち（犬や猫）」. Động vật dựa vào con người để sống, nhưng không chỉ có chúng được cứu giúp mà con người cũng đang được chó mèo chữa lành (癒し) và cứu rỗi. Đáp án 1 diễn đạt chính xác hoàn toàn.',
          options: [
            {
              key: '1',
              text: '{犬|いぬ}や{猫|ねこ}は{人間|にんげん}の{世話|せわ}を{受|う}けて{生|い}きているが、{人間|にんげん}は{彼|かれ}らによって{癒|いや}され、{救|すく}われている。',
              meaningVi: 'Chó mèo sống nhờ sự chăm sóc của con người, nhưng con người cũng được chúng chữa lành và cứu rỗi.',
              noteVi: 'Đúng: Khớp chính xác cả hai vế của câu gạch chân và ý 「癒し」 ở đoạn 2.',
            },
            {
              key: '2',
              text: '{最近|さいきん}は{犬|いぬ}や{猫|ねこ}が{癒|いや}しの{力|ちから}を{持|も}ちはじめ、{人間|にんげん}だけでなくほかの{動物|どうぶつ}も{救|すく}われるようになった。',
              meaningVi: 'Gần đây chó mèo bắt đầu có sức mạnh chữa lành, không chỉ con người mà các động vật khác cũng được cứu rỗi.',
              noteVi: 'Sai: Bài không nói chó mèo cứu các động vật khác; hơn nữa đoạn 2 nói rõ bản thân chúng không đổi mà nhu cầu con người thay đổi.',
            },
            {
              key: '3',
              text: 'ペットを{飼|か}っている{人|ひと}ばかりではなく、{周|まわ}りにいる{人々|ひとびと}もストレスから{解放|かいほう}される。',
              meaningVi: 'Không chỉ người nuôi thú cưng mà những người xung quanh cũng được giải tỏa căng thẳng.',
              noteVi: 'Sai: Bài không hề nhắc tới 「周りにいる人々」 (những người xung quanh chủ nuôi).',
            },
            {
              key: '4',
              text: '{人間|にんげん}だけでなく、{犬|いぬ}や{猫|ねこ}も{煩|わずら}わしさから{解放|かいほう}されて、{自由|じゆう}になりたいと{思|おも}っている。',
              meaningVi: 'Không chỉ con người mà chó mèo cũng muốn được giải phóng khỏi sự phiền toái để tự do.',
              noteVi: 'Sai: Không hề có nội dung chó mèo muốn tự do.',
            },
          ],
        },
      ],
    },
  ],
};
