import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01QuestionPose: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-question-pose',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 4) [{疑問提示文|ぎもんていじぶん}] {疑問提示文|ぎもんていじぶん}の{答|こた}えを{探|さが}す',
  titleVi: 'Phần 1 · Kỹ năng 4: [Câu nêu nghi vấn] Tìm câu trả lời cho câu hỏi đặt vấn đề',
  subtitle: '1 bài đọc mẫu (例題7) và 4 bài luyện tập (練習13–16) kèm dịch song ngữ từng câu, sơ đồ câu hỏi–đáp án, từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 26–31 (PDF tr. 33–38)',
  introNoteJp:
    '{疑問提示文|ぎもんていじぶん}とは、これから{何|なに}について{述|の}べるかを、{疑問文|ぎもんぶん}を{使|つか}って{示|しめ}している{文|ぶん}である。{疑問|ぎもん}の{答|こた}えを{探|さが}そう。{種類|しゅるい}：{疑問詞疑問文|ぎもんしぎもんぶん}（「なぜ・どうして・いつ・どこで・どのようにして…」がつく）／Yes-No{疑問文|ぎもんぶん}（{疑問詞|ぎもんし}はない。{文末|ぶんまつ}が「～だろうか。」「～（の）か。」）',
  introNoteVi:
    'Câu nêu nghi vấn (疑問提示文) là câu sử dụng dạng nghi vấn để chỉ ra chủ đề tác giả sắp bàn luận. Khi gặp câu này, hãy chủ động đi tìm "câu trả lời" cho nó ở các đoạn tiếp theo! Có 2 loại chính: (1) Câu hỏi có từ để hỏi (なぜ, どうして, 何を, どのようにして...) và (2) Câu hỏi Yes-No (không có từ để hỏi, kết thúc bằng 「～だろうか」「～（の）か」).',
  passages: [
    {
      id: 'dokkai-p1-s4-ex7',
      badge: '例題 7',
      titleVi: 'Người lãnh đạo nên tức giận vì điều gì ở thành viên? (藤巻幸夫)',
      sourceCitation: '藤巻幸夫『フジマキ流 アツイチームをつくる チームリーダーの教科書』インデックス・コミュニケーションズ',
      strategyTipJp:
        '「{疑問提示文|ぎもんていじぶん}」とその{答|こた}えを{探|さが}す。{第|だい}2{段落|だんらく}の「リーダーは、メンバーの{何|なに}を{怒|おこ}ればいいのか。」に{対|たい}する{答|こた}えが、{第|だい}3〜5{段落|だんらく}で{整理|せいり}されている。',
      strategyTipVi:
        'Tìm ngay câu nêu nghi vấn ở đoạn 2 ("Lãnh đạo nên mắng thành viên về điều gì?"), sau đó đối chiếu câu trả lời qua từng đoạn: Đoạn 3 (phủ định nhân cách → tệ nhất), Đoạn 4 (bản thân lỗi sai → không nên), Đoạn 5 (sự hời hợt trong ý thức/thái độ → ĐÁP ÁN CHÍNH!).',
      keywordsJp: ['リーダー', 'メンバー', '{怒|おこ}る', '「{意識|いしき}」', '「{姿勢|しせい}」'],
      themeVi: 'Việc người lãnh đạo la mắng thành viên: điều gì nên mắng và điều gì không nên',
      paragraphs: [
        {
          id: 's4-ex7-p1',
          sentences: [
            {
              id: 's4-ex7-p1-s1',
              jp: 'リーダーたるもの、{必要|ひつよう}であればメンバーを{怒|おこ}ることからも{逃|に}げてはならない。',
              vi: 'Đã là người lãnh đạo thì khi cần thiết cũng không được trốn tránh việc la mắng thành viên.',
              roleTag: 'Đoạn 1: Mở đầu',
            },
            {
              id: 's4-ex7-p1-s2',
              jp: '{締|し}めるところを{締|し}めてこそチームの{結束|けっそく}も{強|つよ}まるものだ。',
              vi: 'Chính nhờ siết chặt kỷ luật ở những chỗ cần siết thì sự đoàn kết của cả nhóm mới trở nên bền chặt hơn.',
            },
          ],
        },
        {
          id: 's4-ex7-p2',
          sentences: [
            {
              id: 's4-ex7-p2-s1',
              jp: 'ではリーダーは、メンバーの{何|なに}を{怒|おこ}ればいいのか。',
              vi: 'Vậy thì người lãnh đạo nên la mắng điều gì ở các thành viên?',
              roleTag: 'Câu nêu nghi vấn (疑問提示文)',
            },
          ],
        },
        {
          id: 's4-ex7-p3',
          sentences: [
            {
              id: 's4-ex7-p3-s1',
              jp: 'いちばん{最悪|さいあく}なのは、{相手|あいて}の{人格|じんかく}を{否定|ひてい}する{怒|おこ}り{方|かた}だ。',
              vi: 'Điều tệ hại nhất là cách mắng phủ định nhân cách của đối phương.',
              roleTag: 'Đoạn 3: Nhân cách → Tệ nhất',
            },
            {
              id: 's4-ex7-p3-s2',
              jp: '「だからお{前|まえ}はダメなんだ！」などと{怒鳴|どな}っても、ことは{何|なに}ひとつ{進展|しんてん}しない。',
              vi: 'Dù có quát tháo kiểu "Bởi vậy cậu mới vô dụng đấy!" thì sự việc cũng chẳng tiến triển thêm được chút nào.',
            },
            {
              id: 's4-ex7-p3-s3',
              jp: '{怒|おこ}るのはあくまでも、{仕事|しごと}への{取|と}り{組|く}みについてであるべきだ。',
              vi: 'Việc la mắng suy cho cùng phải nhằm vào thái độ tiếp cận công việc.',
            },
          ],
        },
        {
          id: 's4-ex7-p4',
          sentences: [
            {
              id: 's4-ex7-p4-s1',
              jp: 'とはいえ{仕事|しごと}のミス{自体|じたい}を「{何|なに}をしているんだ！」とただ{叱咤|しった}するのもいただけない。',
              vi: 'Tuy nói vậy, chỉ quát mắng bản thân lỗi sai trong công việc kiểu "Cậu đang làm cái gì thế!" cũng không hay chút nào.',
              roleTag: 'Đoạn 4: Lỗi sai → Không nên',
            },
            {
              id: 's4-ex7-p4-s2',
              jp: 'リーダーならばメンバーのミスについては、なぜミスが{起|お}きたのかをまず{分析|ぶんせき}したい（この{点|てん}は{後述|こうじゅつ}する）。',
              vi: 'Nếu là người lãnh đạo thì đối với lỗi sai của thành viên, trước hết cần phân tích xem tại sao lỗi sai đó lại xảy ra (điểm này sẽ bàn ở phần sau).',
            },
          ],
        },
        {
          id: 's4-ex7-p5',
          sentences: [
            {
              id: 's4-ex7-p5-s1',
              jp: 'リーダーが{本気|ほんき}で{怒|おこ}るべきは、メンバーの{仕事|しごと}に{対|たい}する「{意識|いしき}」や「{姿勢|しせい}」に{甘|あま}さが{見|み}えたときだ。',
              vi: 'Điều mà người lãnh đạo cần nghiêm túc la mắng chính là khi thấy sự hời hợt (thiếu nghiêm túc) trong "ý thức" hay "thái độ" của thành viên đối với công việc.',
              roleTag: 'Đoạn 5: Đáp án chính',
            },
            {
              id: 's4-ex7-p5-s2',
              jp: 'たとえば、ある{人|ひと}が{同|おな}じミスを{何度|なんど}も{繰|く}り{返|かえ}したときや、{周|まわ}りに{協力|きょうりょく}を{仰|あお}がねばならないのに{本人|ほんにん}が{消極的|しょうきょくてき}なとき。',
              vi: 'Chẳng hạn như khi một người lặp đi lặp lại cùng một lỗi sai nhiều lần, hay khi đáng lẽ phải nhờ sự hợp tác từ xung quanh mà bản thân lại tỏ ra thụ động.',
            },
            {
              id: 's4-ex7-p5-s3',
              jp: '{口|くち}だけで{行動|こうどう}がともなっていないときや{下|した}を{育|そだ}てる{立場|たちば}にいながら、{後輩|こうはい}の{力不足|ちからぶそく}を{嘆|なげ}いているだけのとき（そこを{伸|の}ばすのが{自分|じぶん}の{使命|しめい}だとわかっていない）。（{中略|ちゅうりゃく}）',
              vi: 'Hay khi chỉ nói suông mà không đi đôi với hành động, hoặc dù ở cương vị đào tạo cấp dưới nhưng chỉ biết than vãn rằng đàn em thiếu năng lực (mà không hiểu rằng bồi dưỡng điểm đó mới chính là sứ mệnh của mình). (Lược bớt)',
            },
          ],
        },
        {
          id: 's4-ex7-p6',
          sentences: [
            {
              id: 's4-ex7-p6-s1',
              jp: 'もちろん{怒|おこ}れば{自分自身|じぶんじしん}も{気分|きぶん}はよくないし、{相手|あいて}もいったんは{完全|かんぜん}にしょげてしまう。',
              vi: 'Tất nhiên khi nổi giận thì bản thân mình cũng chẳng vui vẻ gì, mà đối phương ban đầu cũng sẽ hoàn toàn ỉu xìu, chán nản.',
              roleTag: 'Đoạn 6: Nhượng bộ & Kết luận',
            },
            {
              id: 's4-ex7-p6-s2',
              jp: 'だが、あなたが{手|て}を{抜|ぬ}かずに{本気|ほんき}で{怒|おこ}れば、{相手|あいて}もあなたの{想|おも}いを{汲|く}み{取|と}って{必|かなら}ず{奮起|ふんき}してくれる。',
              vi: 'Thế nhưng, nếu bạn không qua loa mà nghiêm túc mắng bằng cả tấm lòng, đối phương cũng sẽ thấu hiểu tâm ý của bạn và chắc chắn sẽ phấn chấn đứng lên cố gắng.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '疑問提示文（第2段落）',
          contentJp: 'リーダーは、メンバーの{何|なに}を{怒|おこ}ればいいのか。',
          contentVi: 'Câu hỏi đặt vấn đề: Lãnh đạo nên mắng thành viên về điều gì?',
          accent: 'contrast',
        },
        {
          label: '否定される例（第3・第4段落）',
          contentJp: '{第|だい}3{段落|だんらく}：{相手|あいて}の{人格|じんかく} → {最悪|さいあく} ／ {第|だい}4{段落|だんらく}：{仕事|しごと}のミス{自体|じたい} → いただけない（＝よくない）',
          contentVi: 'Đoạn 3: Nhân cách đối phương → Tệ nhất / Đoạn 4: Bản thân lỗi sai → Không hay (cần phân tích nguyên nhân trước)',
          accent: 'neutral',
        },
        {
          label: '答え・主張（第5段落）',
          contentJp: '{仕事|しごと}に{対|たい}する「{意識|いしき}」や「{姿勢|しせい}」に{甘|あま}さが{見|み}えたとき → {本気|ほんき}で{怒|おこ}るべきだ。',
          contentVi: 'Đáp án chính: Khi thấy sự hời hợt (thiếu nghiêm túc) trong ý thức và thái độ với công việc → Phải nghiêm túc la mắng.',
          accent: 'main',
        },
      ],
      summaryJp:
        'リーダーは、メンバーの{仕事|しごと}に{対|たい}する{意識|いしき}・{姿勢|しせい}に{甘|あま}さが{見|み}えたとき、{本気|ほんき}で{怒|おこ}るべきだ。',
      summaryVi:
        'Người lãnh đạo không nên phủ định nhân cách hay chỉ quát mắng lỗi sai đơn thuần, mà nên nghiêm túc la mắng khi thấy thành viên tỏ ra hời hợt, thiếu nghiêm túc trong ý thức và thái độ đối với công việc.',
      readingTipsVi: [
        'Câu nêu nghi vấn (疑問提示文) có từ để hỏi như 「何を〜ばいいのか」 báo hiệu toàn bộ phần sau sẽ đi trả lời câu hỏi đó.',
        'Khi tác giả liệt kê nhiều đối tượng (人格 → ミス自体 → 意識・姿勢の甘さ), hãy phân loại thái độ đánh giá của tác giả (最悪 / いただけない vs 本気で怒るべき) để không bị bẫy.',
        'Cách diễn đạt đồng nghĩa (言い換え) trong đáp án: 「意識や姿勢が甘い」 = 「取り組みに真剣さが足りない」 (thiếu sự nghiêm túc trong cách tiếp cận công việc).',
      ],
      vocabNotes: [
        {
          term: '～たるもの',
          type: 'grammar',
          meaningVi: 'đã là ~ thì (cương vị, tư cách)',
          noteVi: 'Mẫu ngữ pháp trang trọng N1/N2, đi kèm nghĩa vụ hoặc chuẩn mực.',
        },
        {
          term: '締める',
          reading: 'しめる',
          type: 'vocab',
          meaningVi: 'siết chặt (kỷ luật, tinh thần)',
        },
        {
          term: '叱咤（する）',
          reading: 'しった',
          type: 'vocab',
          meaningVi: 'quát mắng lớn tiếng (chú thích trong sách: 大声で叱る)',
        },
        {
          term: 'いただけない',
          type: 'expression',
          meaningVi: 'không chấp nhận được, không hay lắm (= よくない)',
        },
        {
          term: '甘さ',
          reading: 'あまさ',
          type: 'vocab',
          meaningVi: 'sự dễ dãi, hời hợt, thiếu nghiêm túc',
        },
        {
          term: '協力を仰ぐ',
          reading: 'きょうりょくをあおぐ',
          type: 'expression',
          meaningVi: 'nhờ cậy, cầu xin sự hợp tác',
        },
        {
          term: '汲み取る',
          reading: 'くみとる',
          type: 'vocab',
          meaningVi: 'thấu hiểu, cảm nhận được (tâm ý, suy nghĩ của người khác)',
        },
        {
          term: '奮起する',
          reading: 'ふんきする',
          type: 'vocab',
          meaningVi: 'phấn chấn lên, lấy lại khí thế/động lực (chú thích trong sách: やる気を出す)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s4-ex7-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '2',
          evidenceSentenceIds: ['s4-ex7-p2-s1', 's4-ex7-p5-s1'],
          explanationVi:
            'Câu hỏi đặt vấn đề ở đoạn 2 là 「リーダーは、メンバーの何を怒ればいいのか」. Đáp án trực tiếp nằm ở đoạn 5: 「仕事に対する『意識』や『姿勢』に甘さが見えたときだ」. Trong đáp án 2, cụm 「仕事に対する取り組みに真剣さが足りない」 chính là cách diễn đạt lại của 「意識や姿勢が甘い」.',
          options: [
            {
              key: '1',
              text: 'リーダーはメンバーの{取|と}り{組|く}んでいる{仕事|しごと}におけるミスだけを{取|と}り{上|あ}げて{怒|おこ}るべきだ。',
              meaningVi: 'Lãnh đạo chỉ nên nhắm vào lỗi sai trong công việc thành viên đang làm để mắng.',
              noteVi: 'Sai: Đoạn 4 nói rõ chỉ mắng lỗi sai là 「いただけない」, mà lãnh đạo phải 「なぜミスが起きたのかをまず分析したい」.',
            },
            {
              key: '2',
              text: 'リーダーはメンバーの{仕事|しごと}に{対|たい}する{取|と}り{組|く}みに{真剣|しんけん}さが{足|た}りないことを{怒|おこ}るべきだ。',
              meaningVi: 'Lãnh đạo nên mắng việc thành viên thiếu sự nghiêm túc trong thái độ tiếp cận công việc.',
              noteVi: 'Đúng: 「仕事に対する取り組みに真剣さが足りない」 tương đương với 「意識や姿勢が甘い」 ở đoạn 5.',
            },
            {
              key: '3',
              text: 'リーダーはメンバーの、{消極的|しょうきょくてき}とか、そそっかしい{等|とう}の{性格|せいかく}について{怒|おこ}るべきだ。',
              meaningVi: 'Lãnh đạo nên mắng về tính cách của thành viên như thụ động hay hấp tấp.',
              noteVi: 'Sai: Đoạn 3 khẳng định phủ định nhân cách/tính cách (「人格を否定する怒り方」) là tệ nhất (「最悪」).',
            },
            {
              key: '4',
              text: 'リーダーは、メンバーが{怒|おこ}られた{後|あと}がっかりして{立|た}ち{直|なお}れなくなることを{怒|おこ}るべきだ。',
              meaningVi: 'Lãnh đạo nên mắng việc thành viên sau khi bị mắng thì thất vọng không gượng dậy nổi.',
              noteVi: 'Sai: Bài không hề nói vậy; đoạn 6 nói nếu mắng nghiêm túc thì đối phương chắc chắn sẽ phấn chấn trở lại (「必ず奮起してくれる」).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s4-p13',
      badge: '練習 13',
      titleVi: 'Lối sống vừa sức và hạnh phúc thật sự (山田洋次)',
      sourceCitation: '山田洋次「わたしの幸福論」『PHP No.679』PHP研究所',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}{末|まつ}のYes-No{疑問提示文|ぎもんていじぶん}「{果|は}たしてそこに{本当|ほんとう}の{幸福|こうふく}があるのでしょうか。」に{対|たい}する{筆者|ひっしゃ}の{答|こた}えを、{第|だい}2・{第|だい}3{段落|だんらく}から{探|さが}そう。',
      strategyTipVi:
        'Chú ý câu nghi vấn Yes-No ở cuối đoạn 1: 「果たしてそこに本当の幸福があるのでしょうか。」 (Liệu ở đó có hạnh phúc thật sự không?). Chữ 「果たして」 thường hàm ý nghi ngờ/phủ định — và đoạn cuối xác nhận rõ: sống quá sức mình chắc chắn sẽ có cái bẫy lớn.',
      keywordsJp: ['{欲望|よくぼう}', '{身|み}の{丈|たけ}', '{慎|つつ}ましい', '{幸福|こうふく}', '{落|お}とし{穴|あな}'],
      themeVi: 'Suy ngẫm về lòng tham vô độ của người Nhật hiện đại và hạnh phúc đích thực',
      paragraphs: [
        {
          id: 's4-p13-p1',
          sentences: [
            {
              id: 's4-p13-p1-s1',
              jp: '{今|いま}の{日本人|にほんじん}の{欲望|よくぼう}は{留|とど}まるところを{知|し}りません。',
              vi: 'Lòng tham của người Nhật ngày nay không biết đâu là điểm dừng.',
              roleTag: 'Đoạn 1: Hiện trạng hiện đại',
            },
            {
              id: 's4-p13-p1-s2',
              jp: '{常|つね}に{新|あたら}しい{物|もの}を{欲|ほ}しがる。',
              vi: 'Họ luôn khao khát những thứ mới mẻ.',
            },
            {
              id: 's4-p13-p1-s3',
              jp: '{美味|おい}しい{物|もの}ばかりに{目移|めうつ}りする。',
              vi: 'Họ cứ bị thu hút hết món ngon này đến món ngon khác.',
            },
            {
              id: 's4-p13-p1-s4',
              jp: '{身|み}の{丈|たけ}{以上|いじょう}の{生活|せいかつ}を{求|もと}め{続|つづ}けている。',
              vi: 'Họ cứ mãi theo đuổi một cuộc sống vượt quá tầm vóc (khả năng) của bản thân.',
            },
            {
              id: 's4-p13-p1-s5',
              jp: 'そして{子供|こども}には{過度|かど}の{期待|きたい}をかけ、{能力|のうりょく}{以上|いじょう}の{成果|せいか}を{望|のぞ}む。',
              vi: 'Rồi họ lại đặt kỳ vọng quá mức lên con cái, mong muốn những thành quả vượt quá năng lực của chúng.',
            },
            {
              id: 's4-p13-p1-s6',
              jp: '{果|は}たしてそこに{本当|ほんとう}の{幸福|こうふく}があるのでしょうか。',
              vi: 'Liệu ở đó có thực sự tồn tại hạnh phúc đích thực hay không?',
              roleTag: 'Câu nêu nghi vấn (疑問提示文)',
            },
          ],
        },
        {
          id: 's4-p13-p2',
          sentences: [
            {
              id: 's4-p13-p2-s1',
              jp: 'ほんのつい{最近|さいきん}まで、{日本人|にほんじん}は{身|み}の{丈|たけ}に{合|あ}った{慎|つつ}ましい{生活|せいかつ}を{送|おく}っていました。',
              vi: 'Cho đến tận mới đây thôi, người Nhật vẫn sống một cuộc sống giản dị, vừa với sức mình.',
              roleTag: 'Đoạn 2: Đối chiếu quá khứ',
            },
            {
              id: 's4-p13-p2-s2',
              jp: '{少|すく}なくとも{私|わたし}が{幼少|ようしょう}の{頃|ころ}はそうでした。',
              vi: 'Ít nhất thì vào thời thơ ấu của tôi là như vậy.',
            },
            {
              id: 's4-p13-p2-s3',
              jp: '{背伸|せの}びをすることなく、{不満|ふまん}を{口|くち}にすることなく、{慎|つつ}ましい{暮|く}らしの{幸|しあわ}せを{感|かん}じていました。',
              vi: 'Không cố vươn quá sức, không thốt ra lời bất mãn, chúng tôi đã cảm nhận được hạnh phúc của nếp sống thanh đạm.',
            },
          ],
        },
        {
          id: 's4-p13-p3',
          sentences: [
            {
              id: 's4-p13-p3-s1',
              jp: 'かつてのような{貧|まず}しい{暮|く}らしが{良|よ}いというのではありません。',
              vi: 'Tôi không có ý nói rằng cuộc sống nghèo khó như ngày xưa là tốt.',
              roleTag: 'Đoạn 3: Rào trước (Phủ định hiểu lầm)',
            },
            {
              id: 's4-p13-p3-s2',
              jp: 'ただ、{身|み}の{丈|たけ}に{合|あ}わない{生活|せいかつ}には、きっと{大|おお}きな{落|お}とし{穴|あな}がある。',
              vi: 'Chỉ là, trong cuộc sống không phù hợp với tầm vóc của bản thân, chắc chắn tồn tại một cái bẫy lớn.',
              roleTag: 'Đáp án & Ý chính',
            },
            {
              id: 's4-p13-p3-s3',
              jp: 'そんな{気|き}がするのです。',
              vi: 'Tôi có cảm giác như vậy.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '現代の現状＋疑問提示文（第1段落）',
          contentJp: '{身|み}の{丈|たけ}{以上|いじょう}の{生活|せいかつ}を{求|もと}め{続|つづ}けている → {果|は}たしてそこに{本当|ほんとう}の{幸福|こうふく}があるのでしょうか。',
          contentVi: 'Người Nhật nay cứ đòi sống quá tầm mình → Liệu ở đó có hạnh phúc thật sự không?',
          accent: 'contrast',
        },
        {
          label: '過去との対比（第2段落）',
          contentJp: '{少|すく}し{前|まえ}まで：{背伸|せの}びをすることなく、{慎|つつ}ましい{暮|く}らしの{幸|しあわ}せを{感|かん}じていた。',
          contentVi: 'Trước đây không lâu: Không gồng mình quá sức, cảm nhận hạnh phúc trong cuộc sống giản dị.',
          accent: 'neutral',
        },
        {
          label: '疑問への答え・主張（第3段落）',
          contentJp: 'ただ、{身|み}の{丈|たけ}に{合|あ}わない{生活|せいかつ}には、きっと{大|おお}きな{落|お}とし{穴|あな}がある。',
          contentVi: 'Câu trả lời (No): Cuộc sống không vừa sức mình chắc chắn có cạm bẫy lớn (khó có được hạnh phúc thật sự).',
          accent: 'main',
        },
      ],
      summaryJp:
        '{今|いま}の{日本人|にほんじん}は{身|み}の{丈|たけ}{以上|いじょう}の{生活|せいかつ}を{求|もと}め{続|つづ}けているが、そのような{背伸|せの}びした{生活|せいかつ}には{大|おお}きな{落|お}とし{穴|あな}があり、{本当|ほんとう}の{幸福|こうふく}は{得|え}られないだろう。',
      summaryVi:
        'Người Nhật hiện nay cứ cố vươn quá sức để đòi hỏi cuộc sống dư dả vượt tầm mình, nhưng lối sống đó ẩn chứa cạm bẫy lớn và khó có thể mang lại hạnh phúc thực sự.',
      readingTipsVi: [
        'Phó từ 「果たして〜だろうか／でしょうか」 trong câu hỏi Yes-No gần như luôn mang sắc thái nghi ngờ và dẫn đến câu trả lời phủ định (No).',
        'Chú ý cấu trúc rào trước ở đoạn 3: 「〜というのではありません。ただ、〜」 (Không phải tôi nói A đâu, chỉ là B...) — trọng tâm luôn nằm ngay sau 「ただ」.',
      ],
      vocabNotes: [
        {
          term: '留まるところを知らない',
          reading: 'とどまるところをしらない',
          type: 'expression',
          meaningVi: 'không biết đâu là điểm dừng (tăng mãi không ngừng)',
        },
        {
          term: '目移りする',
          reading: 'めうつりする',
          type: 'vocab',
          meaningVi: 'hoa mắt, thấy cái này cũng thích cái kia cũng muốn',
        },
        {
          term: '身の丈',
          reading: 'みのたけ',
          type: 'vocab',
          meaningVi: 'chiều cao cơ thể; nghĩa bóng: tầm vóc, năng lực/điều kiện thực tế của bản thân',
        },
        {
          term: '慎ましい',
          reading: 'つつましい',
          type: 'vocab',
          meaningVi: 'giản dị, khiêm tốn, không xa hoa (chú thích trong sách: ぜいたくでない)',
        },
        {
          term: '背伸びをする',
          reading: 'せのびをする',
          type: 'expression',
          meaningVi: 'kiễng chân; nghĩa bóng: cố gồng mình làm điều vượt quá sức mình',
        },
        {
          term: '落とし穴',
          reading: 'おとしあな',
          type: 'vocab',
          meaningVi: 'cạm bẫy, hố bẫy (rủi ro bất ngờ tiềm ẩn)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s4-p13-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['s4-p13-p1-s4', 's4-p13-p1-s6', 's4-p13-p3-s2'],
          explanationVi:
            'Câu nêu nghi vấn cuối đoạn 1 đặt câu hỏi 「果たしてそこに本当の幸福があるのでしょうか」 về việc người Nhật nay cứ chạy theo 「身の丈以上の生活」. Đoạn 3 kết luận lối sống không vừa sức mình chắc chắn có cạm bẫy lớn (大きな落とし穴がある) → tức là sẽ không thể hạnh phúc được. Đáp án 3 tóm gọn chính xác nhất.',
          options: [
            {
              key: '1',
              text: '{昔|むかし}は{貧|まず}しかったが、{今|いま}は{欲|ほ}しい{物|もの}が{何|なん}でも{手|て}に{入|はい}り、{現代|げんだい}の{日本人|にほんじん}は{幸福|こうふく}である。',
              meaningVi: 'Ngày xưa nghèo khổ, nhưng nay muốn gì có nấy nên người Nhật hiện đại đang hạnh phúc.',
              noteVi: 'Sai ngược hoàn toàn: Tác giả đang nghi ngờ và cảnh báo rằng lối sống hiện nay không mang lại hạnh phúc thật sự.',
            },
            {
              key: '2',
              text: '{少|すく}し{前|まえ}まで{日本人|にほんじん}は{貧|まず}しい{暮|く}らしをしていて、あまり{幸福|こうふく}とは{言|い}えなかった。',
              meaningVi: 'Cho đến cách đây không lâu người Nhật sống nghèo khổ nên khó nói là hạnh phúc.',
              noteVi: 'Sai ngược nghĩa: Đoạn 2 nói rõ trước đây mọi người đã 「慎ましい暮らしの幸せを感じていました」.',
            },
            {
              key: '3',
              text: '{今|いま}の{日本人|にほんじん}は{背伸|せの}びして{良|よ}い{生活|せいかつ}を{求|もと}めているが、それでは{幸福|こうふく}になれないだろう。',
              meaningVi: 'Người Nhật hiện nay đang cố gồng mình đòi hỏi cuộc sống sung túc hơn sức mình, nhưng như vậy chắc sẽ không thể hạnh phúc được.',
              noteVi: 'Đúng: Khớp với 「身の丈以上の生活を求め続けている」 (＝背伸びして良い生活を求めている) và kết luận phủ định hạnh phúc ở đoạn 1 & 3.',
            },
            {
              key: '4',
              text: '{筆者|ひっしゃ}が{子供|こども}の{頃|ころ}は、{自分|じぶん}の{生活|せいかつ}に{満足|まんぞく}しながら{生活|せいかつ}していて、{幸福|こうふく}だった。',
              meaningVi: 'Hồi tác giả còn nhỏ, mọi người sống hài lòng với cuộc sống của mình nên rất hạnh phúc.',
              noteVi: 'Không phải ý chính: Đây chỉ là chi tiết dẫn chứng ở đoạn 2 để làm nền đối chiếu với hiện tại.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s4-p14',
      badge: '練習 14',
      titleVi: 'Rốt cuộc chúng ta viết văn để làm gì? (原和久)',
      sourceCitation: '原和久『創作力トレーニング』岩波書店',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}の{疑問提示文|ぎもんていじぶん}「そもそも{何|なん}のために{文章|ぶんしょう}を{書|か}くのでしょうか。」に{対|たい}する{筆者|ひっしゃ}の{答|こた}えを、{第|だい}2・{第|だい}3{段落|だんらく}から{押|お}さえよう。',
      strategyTipVi:
        'Bài mở đầu ngay bằng câu nêu nghi vấn: "Rốt cuộc các bạn viết văn để làm gì?". Đoạn 2 đưa ra câu trả lời trực tiếp ("để thể hiện bản thân và sống gắn kết với người khác"), và đoạn 3 mở rộng thành lời khuyên + câu kết luận tổng hợp ý chính.',
      keywordsJp: ['{文章|ぶんしょう}を{書|か}く', '{他者|たしゃ}と{関|かか}わる', '{伝|つた}える', '{社会|しゃかい}に{向|む}けて{行動|こうどう}する'],
      themeVi: 'Ý nghĩa thực sự của hành động viết văn: truyền đạt cho người khác và hướng ra xã hội',
      paragraphs: [
        {
          id: 's4-p14-p1',
          sentences: [
            {
              id: 's4-p14-p1-s1',
              jp: 'みなさんは、そもそも{何|なん}のために{文章|ぶんしょう}を{書|か}くのでしょうか。',
              vi: 'Các bạn à, rốt cuộc chúng ta viết văn là vì mục đích gì?',
              roleTag: 'Đoạn 1: Câu nêu nghi vấn (疑問提示文)',
            },
          ],
        },
        {
          id: 's4-p14-p2',
          sentences: [
            {
              id: 's4-p14-p2-s1',
              jp: 'もし、{私自身|わたしじしん}が{同|おな}じ{質問|しつもん}を{受|う}けたら、「{自分|じぶん}を{表現|ひょうげん}し、{他者|たしゃ}と{関|かか}わりながら{生|い}きていくため」と{答|こた}えます。',
              vi: 'Nếu chính bản thân tôi nhận được câu hỏi tương tự, tôi sẽ trả lời rằng: "Để thể hiện bản thân và sống trong sự gắn kết với người khác."',
              roleTag: 'Đoạn 2: Câu trả lời trực tiếp',
            },
            {
              id: 's4-p14-p2-s2',
              jp: '{学校|がっこう}の{教科書|きょうかしょ}や{参考書|さんこうしょ}をいくら{読|よ}んでも、それだけでは{他者|たしゃ}との{関|かか}わりは{生|う}まれてきません。',
              vi: 'Dù có đọc bao nhiêu sách giáo khoa hay sách tham khảo ở trường đi chăng nữa, chỉ chừng đó thôi sẽ không thể nảy sinh mối liên hệ với người khác.',
            },
            {
              id: 's4-p14-p2-s3',
              jp: '{知識|ちしき}として{知|し}ることと{他者|たしゃ}と{関|かか}わるということは、{質的|しつてき}に{全|まった}く{別次元|べつじげん}のことだからです。',
              vi: 'Bởi vì việc biết dưới dạng kiến thức và việc tương tác với người khác là hai chuyện hoàn toàn khác biệt về chất, ở hai chiều kích khác nhau.',
            },
            {
              id: 's4-p14-p2-s4',
              jp: '{知識|ちしき}をいくら{積|つ}み{重|かさ}ねても、{他者|たしゃ}と{関|かか}わることは{永遠|えいえん}にできないでしょう。',
              vi: 'Dù có tích lũy bao nhiêu kiến thức đi nữa thì có lẽ cũng mãi mãi không thể gắn kết với người khác được.',
            },
          ],
        },
        {
          id: 's4-p14-p3',
          sentences: [
            {
              id: 's4-p14-p3-s1',
              jp: '{理解|りかい}し{感動|かんどう}したことや{一生懸命|いっしょうけんめい}に{考|かんが}えたことを、{拙|つたな}くてもいいから、{試行錯誤|しこうさくご}しながらでもいいから、{誰|だれ}かにきちんと「{伝|つた}える」{練習|れんしゅう}をしてみましょう。',
              vi: 'Những điều bạn hiểu và thấy xúc động, hay những điều bạn đã dốc lòng suy nghĩ — dù còn vụng về cũng được, dù vừa thử vừa sai cũng được — hãy thử luyện tập cách "truyền đạt" chúng một cách đàng hoàng cho ai đó xem sao.',
              roleTag: 'Đoạn 3: Đề xuất & Kết luận',
            },
            {
              id: 's4-p14-p3-s2',
              jp: 'それは、きっと{社会|しゃかい}に{働|はたら}きかけ、{他|ほか}の{人々|ひとびと}と{共|とも}に{生|い}きていく{練習|れんしゅう}にもなるでしょう。',
              vi: 'Việc đó chắc chắn cũng sẽ trở thành sự rèn luyện để tác động đến xã hội và cùng chung sống với những người khác.',
            },
            {
              id: 's4-p14-p3-s3',
              jp: '「{書|か}く」という{行為|こうい}は、{静|しず}かに{自分|じぶん}の{内面|ないめん}を{見|み}つめることでありながら、{同時|どうじ}に{社会|しゃかい}に{向|む}けて{行動|こうどう}する{第一歩|だいいっぽ}にもなり{得|う}るのです。',
              vi: 'Hành vi "viết" tuy là việc lặng lẽ nhìn sâu vào nội tâm của chính mình, nhưng đồng thời cũng có thể trở thành bước đi đầu tiên để hành động hướng tới xã hội.',
              roleTag: 'Câu chốt ý chính',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '疑問提示文（第1段落）',
          contentJp: 'そもそも{何|なん}のために{文章|ぶんしょう}を{書|か}くのでしょうか。',
          contentVi: 'Câu hỏi đặt vấn đề: Rốt cuộc viết văn để làm gì?',
          accent: 'contrast',
        },
        {
          label: '筆者の答え（第2段落）',
          contentJp: '「{自分|じぶん}を{表現|ひょうげん}し、{他者|たしゃ}と{関|かか}わりながら{生|い}きていくため」',
          contentVi: 'Trả lời: Để thể hiện bản thân và sống gắn kết với người khác (đọc sách lấy kiến thức đơn thuần không tạo ra điều này).',
          accent: 'neutral',
        },
        {
          label: 'まとめ・主張（第3段落）',
          contentJp: '{誰|だれ}かにきちんと「{伝|つた}える」 → {同時|どうじ}に{社会|しゃかい}に{向|む}けて{行動|こうどう}する{第一歩|だいいっぽ}にもなり{得|う}る。',
          contentVi: 'Ý chính: Viết để truyền đạt đàng hoàng cho ai đó sẽ dẫn đến hành động hướng ra xã hội.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{文章|ぶんしょう}を{書|か}くことは、{誰|だれ}かにきちんと「{伝|つた}える」ことで{他者|たしゃ}と{関|かか}わり、{社会|しゃかい}に{向|む}けて{行動|こうどう}する{第一歩|だいいっぽ}につながる。',
      summaryVi:
        'Viết văn là để thể hiện bản thân và gắn kết với người khác; thông qua việc truyền đạt đàng hoàng cho ai đó, viết văn trở thành bước đầu tiên để hành động hướng ra xã hội.',
      readingTipsVi: [
        'Đừng chọn đáp án lặp lại chính câu hỏi đặt vấn đề (như đáp án 1: "cần suy nghĩ xem viết để làm gì") — ý chính luôn nằm ở CÂU TRẢ LỜI cho câu hỏi đó.',
        'Chú ý cấu trúc 「Aでありながら、同時にBにもなり得る」: tác giả công nhận A (nhìn vào nội tâm) nhưng điểm muốn nhấn mạnh thực sự là B (hướng ra hành động với xã hội).',
      ],
      vocabNotes: [
        {
          term: 'そもそも',
          type: 'vocab',
          meaningVi: 'vốn dĩ, ngay từ đầu, rốt cuộc thì',
        },
        {
          term: '別次元',
          reading: 'べつじげん',
          type: 'vocab',
          meaningVi: 'chiều kích khác, đẳng cấp/bản chất hoàn toàn khác',
        },
        {
          term: '拙い',
          reading: 'つたない',
          type: 'vocab',
          meaningVi: 'vụng về, kém cỏi (chú thích trong sách: 下手だ)',
        },
        {
          term: '試行錯誤',
          reading: 'しこうさくご',
          type: 'vocab',
          meaningVi: 'thử và sai (làm thử nhiều lần, rút kinh nghiệm từ thất bại để tiến gần mục tiêu)',
        },
        {
          term: '働きかける',
          reading: 'はたらきかける',
          type: 'vocab',
          meaningVi: 'tác động lên, chủ động kêu gọi/ảnh hưởng đến',
        },
        {
          term: '～ながら（も）',
          type: 'grammar',
          meaningVi: 'tuy là ~ nhưng đồng thời cũng... (nghịch tiếp/bổ sung)',
        },
        {
          term: '～得る',
          reading: 'うる／える',
          type: 'grammar',
          meaningVi: 'có thể ~, có khả năng ~ (N2)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s4-p14-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '2',
          evidenceSentenceIds: ['s4-p14-p2-s1', 's4-p14-p3-s1', 's4-p14-p3-s3'],
          explanationVi:
            'Trả lời cho câu hỏi "viết văn để làm gì?", tác giả nhấn mạnh việc gắn kết với người khác qua việc "truyền đạt đàng hoàng cho ai đó" (誰かにきちんと「伝える」), từ đó dẫn đến hành động hướng ra xã hội (社会に向けて行動する第一歩). Đáp án 2 diễn đạt chính xác trọng tâm này.',
          options: [
            {
              key: '1',
              text: '{書|か}くときには「{何|なん}のために{文章|ぶんしょう}を{書|か}くのか」をよく{考|かんが}えることが{大切|たいせつ}だ。',
              meaningVi: 'Khi viết, điều quan trọng là phải suy nghĩ kỹ xem mình viết văn để làm gì.',
              noteVi: 'Sai (bẫy câu hỏi đặt vấn đề): Câu ở đoạn 1 chỉ là 疑問提示文 để dẫn vào bài, không phải điều tác giả khuyên làm.',
            },
            {
              key: '2',
              text: '{書|か}くことは、{誰|だれ}かにきちんと「{伝|つた}え」、{社会|しゃかい}に{向|む}けて{行動|こうどう}することにつながる。',
              meaningVi: 'Việc viết lách sẽ dẫn đến việc "truyền đạt" đàng hoàng cho ai đó và hành động hướng ra xã hội.',
              noteVi: 'Đúng: Khớp hoàn toàn với đoạn 2 và hai câu kết ở đoạn 3.',
            },
            {
              key: '3',
              text: '{教科書|きょうかしょ}や{参考書|さんこうしょ}で{勉強|べんきょう}しても、{知識|ちしき}が{増|ふ}えるだけで、{書|か}くことは{上手|じょうず}にならない。',
              meaningVi: 'Dù học bằng sách giáo khoa hay sách tham khảo cũng chỉ tăng kiến thức chứ không viết giỏi hơn được.',
              noteVi: 'Sai: Bài nói chỉ đọc sách thì không sinh ra 「他者との関わり」 (mối liên hệ với người khác), chứ không nói về việc viết giỏi hay dở.',
            },
            {
              key: '4',
              text: '{書|か}くことによって{人|ひと}は{成長|せいちょう}し、{自分|じぶん}の{内面|ないめん}を{見|み}つめられるようになる。',
              meaningVi: 'Nhờ viết mà con người trưởng thành và có thể nhìn sâu vào nội tâm của bản thân.',
              noteVi: 'Sai trọng tâm: Câu cuối dùng cấu trúc 「内面を見つめることでありながら、同時に社会に向けて行動する…」 → trọng tâm là vế sau (hướng ra xã hội), không chỉ dừng ở nội tâm.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s4-p15',
      badge: '練習 15',
      titleVi: 'Quan hệ gia đình và cộng đồng của người Nhật có thực sự nhạt dần? (全国調査)',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}{末|まつ}の「{本当|ほんとう}にそうなのだろうか。」に{対|たい}して、{第|だい}2{段落|だんらく}（{家族|かぞく}）と{第|だい}3{段落|だんらく}（{一方|いっぽう}：{職場|しょくば}・{地域|ちいき}・{親|しん}せき）の{対比|たいひ}データで{答|こた}えている。',
      strategyTipVi:
        'Kết hợp kỹ năng "Câu nêu nghi vấn" (「本当にそうなのだろうか。」 ở cuối đoạn 1) với kỹ năng "Đối chiếu" (「一方」 mở đầu đoạn 3): Gia đình (tăng gấp đôi trong 30 năm) ↔ Đồng nghiệp, hàng xóm, họ hàng (giảm dần).',
      keywordsJp: ['{家族|かぞく}の{関係|かんけい}', '{本当|ほんとう}にそうなのか', '{全国調査|ぜんこくちょうさ}', '{一方|いっぽう}', '{減少傾向|げんしょうけいこう}'],
      themeVi: 'Sự thay đổi trong cách người Nhật coi trọng gia đình so với các mối quan hệ xã hội khác',
      paragraphs: [
        {
          id: 's4-p15-p1',
          sentences: [
            {
              id: 's4-p15-p1-s1',
              jp: '{日本|にほん}で{生活|せいかつ}している{留学生|りゅうがくせい}の{多|おお}くが、「{日本人|にほんじん}は{家族|かぞく}の{関係|かんけい}が{薄|うす}い」という{感想|かんそう}を{抱|いだ}くようだ。',
              vi: 'Nhiều du học sinh đang sinh sống tại Nhật dường như đều có cảm nhận rằng "người Nhật có mối quan hệ gia đình khá lỏng lẻo (nhạt nhẽo)".',
              roleTag: 'Đoạn 1: Định kiến phổ biến',
            },
            {
              id: 's4-p15-p1-s2',
              jp: '{一人暮|ひとりぐ}らしをしている{大学生|だいがくせい}があまり{家族|かぞく}と{連絡|れんらく}をとらないことや、{老人|ろうじん}ホームなどの{施設|しせつ}で{暮|く}らすお{年寄|としよ}りが{多|おお}いことなどから、そう{感|かん}じるらしい。',
              vi: 'Có vẻ họ cảm thấy như vậy từ những việc như sinh viên đại học sống một mình ít liên lạc với gia đình, hay có nhiều người lớn tuổi sống trong các cơ sở như viện dưỡng lão.',
            },
            {
              id: 's4-p15-p1-s3',
              jp: '「{経済|けいざい}が{発展|はってん}した{結果|けっか}、{昔|むかし}は{強|つよ}かった{家族|かぞく}の{人間関係|にんげんかんけい}が、だんだん{薄|うす}く、{冷|つめ}たくなったのだ」という{意見|いけん}もよく{聞|き}く。',
              vi: 'Ta cũng thường nghe ý kiến cho rằng "do kinh tế phát triển nên mối quan hệ gia đình vốn gắn bó ngày xưa đang dần trở nên lỏng lẻo và lạnh nhạt".',
            },
            {
              id: 's4-p15-p1-s4',
              jp: '{本当|ほんとう}にそうなのだろうか。',
              vi: 'Liệu có thực sự là như vậy không?',
              roleTag: 'Câu nêu nghi vấn (疑問提示文)',
            },
          ],
        },
        {
          id: 's4-p15-p2',
          sentences: [
            {
              id: 's4-p15-p2-s1',
              jp: 'ある{全国調査|ぜんこくちょうさ}によると、「あなたにとって{何|なに}がいちばん{大切|たいせつ}ですか」という{質問|しつもん}に{対|たい}して「{家族|かぞく}」と{答|こた}えた{人|ひと}の{割合|わりあい}は、1978{年|ねん}が23％、1988{年|ねん}が33％、1998{年|ねん}が40％、2008{年|ねん}が46％だった。',
              vi: 'Theo một cuộc khảo sát toàn quốc, trước câu hỏi "Đối với bạn điều gì là quan trọng nhất?", tỷ lệ người trả lời là "gia đình" đạt 23% năm 1978, 33% năm 1988, 40% năm 1998 và 46% năm 2008.',
              roleTag: 'Đoạn 2: Dữ liệu về gia đình (Tăng gấp đôi)',
            },
            {
              id: 's4-p15-p2-s2',
              jp: '{家族|かぞく}がいちばん{大切|たいせつ}だと{言|い}う{考|かんが}えの{人|ひと}が30{年|ねん}で{倍|ばい}になったことがわかる。',
              vi: 'Có thể thấy số người cho rằng gia đình là quan trọng nhất đã tăng gấp đôi trong vòng 30 năm.',
            },
          ],
        },
        {
          id: 's4-p15-p3',
          sentences: [
            {
              id: 's4-p15-p3-s1',
              jp: '{一方|いっぽう}、「{職場|しょくば}の{同僚|どうりょう}とのつきあい」「{隣近所|となりきんじょ}の{人|ひと}とのつきあい」「{親|しん}せき」について、「{相談|そうだん}したり{助|たす}けあったりできる{関係|かんけい}」にあることが{望|のぞ}ましいかどうかを{聞|き}いたところ、すべての{項目|こうもく}において、「{望|のぞ}ましい」と{答|こた}える{人|ひと}の{割合|わりあい}は{減少傾向|げんしょうけいこう}にあった。',
              vi: 'Mặt khác, khi hỏi về "mối quan hệ với đồng nghiệp nơi làm việc", "mối quan hệ với hàng xóm láng giềng" và "họ hàng" xem việc duy trì "mối quan hệ có thể tâm sự, giúp đỡ lẫn nhau" có đáng mong muốn hay không, thì ở tất cả các hạng mục, tỷ lệ người trả lời "đáng mong muốn" đều có xu hướng giảm dần.',
              roleTag: 'Đoạn 3: Đối chiếu (一方) — Quan hệ ngoài gia đình giảm',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '一般的な見方＋疑問（第1段落）',
          contentJp: '「{日本人|にほんじん}は{家族|かぞく}の{関係|かんけい}が{薄|うす}い」 → {本当|ほんとう}にそうなのだろうか。',
          contentVi: 'Quan niệm phổ biến: "Quan hệ gia đình ở Nhật đang nhạt dần" → Có thật vậy không?',
          accent: 'contrast',
        },
        {
          label: '調査結果①：家族（第2段落）',
          contentJp: '「{家族|かぞく}がいちばん{大切|たいせつ}」が30{年|ねん}で23%→46%（{倍|ばい}に{増加|ぞうか}）。',
          contentVi: 'Kết quả 1 (Gia đình): Tỷ lệ coi gia đình quan trọng nhất tăng gấp đôi trong 30 năm.',
          accent: 'main',
        },
        {
          label: '調査結果②：一方（第3段落）',
          contentJp: '{職場|しょくば}の{同僚|どうりょう}・{隣近所|となりきんじょ}・{親|しん}せきとのつきあい → 「{望|のぞ}ましい」は{減少傾向|げんしょうけいこう}。',
          contentVi: 'Kết quả 2 (Mặt khác): Sự gắn kết với đồng nghiệp, hàng xóm, họ hàng đều có xu hướng giảm.',
          accent: 'neutral',
        },
      ],
      summaryJp:
        '{職場|しょくば}の{同僚|どうりょう}や{隣近所|となりきんじょ}、{親|しん}せきとのつきあいは{薄|うす}れているが、{家族|かぞく}がいちばん{大切|たいせつ}だと{考|かんが}える{人|ひと}の{割合|わりあい}は30{年|ねん}で{倍増|ばいぞう}している。',
      summaryVi:
        'Trái với cảm nhận thông thường, số người Nhật coi trọng gia đình nhất đã tăng gấp đôi trong 30 năm; trong khi đó, sự gắn kết với đồng nghiệp, hàng xóm và họ hàng lại đang giảm dần.',
      readingTipsVi: [
        'Câu hỏi 「本当にそうなのだろうか。」 gần như chắc chắn báo hiệu đoạn sau sẽ đưa ra số liệu hoặc bằng chứng bác bỏ định kiến ở đoạn trước.',
        'Với bài dạng 「内容として最も適切なもの」 (chọn nội dung đúng với bài), cần kiểm tra đủ cả 2 vế đối chiếu (Gia đình ↑ vs Đồng nghiệp/Hàng xóm/Họ hàng ↓).',
      ],
      vocabNotes: [
        {
          term: '感想を抱く',
          reading: 'かんそうをいだく',
          type: 'expression',
          meaningVi: 'có cảm nhận, mang ấn tượng (trong lòng)',
        },
        {
          term: '薄い',
          reading: 'うすい',
          type: 'vocab',
          meaningVi: 'nhạt, mỏng, lỏng lẻo (mối quan hệ)',
        },
        {
          term: '隣近所',
          reading: 'となりきんじょ',
          type: 'vocab',
          meaningVi: 'hàng xóm láng giềng (tương đương 地域 trong đáp án)',
        },
        {
          term: '望ましい',
          reading: 'のぞましい',
          type: 'vocab',
          meaningVi: 'đáng mong muốn, lý tưởng, tốt đẹp',
        },
        {
          term: '減少傾向',
          reading: 'げんしょうけいこう',
          type: 'vocab',
          meaningVi: 'xu hướng giảm dần',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s4-p15-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào phù hợp nhất với nội dung của đoạn văn này?',
          correctKey: '1',
          evidenceSentenceIds: ['s4-p15-p2-s2', 's4-p15-p3-s1'],
          explanationVi:
            'Đoạn 2 chỉ ra tỷ lệ người coi gia đình quan trọng nhất tăng gấp đôi (23% → 46%), còn đoạn 3 (一方) chỉ ra tỷ lệ mong muốn gắn bó với đồng nghiệp, hàng xóm (地域) và họ hàng đều giảm dần (減少傾向). Đáp án 1 khớp hoàn toàn cả 2 vế.',
          options: [
            {
              key: '1',
              text: '{職場|しょくば}や{地域|ちいき}、{親|しん}せきとのつきあいは{薄|うす}れているが、{家族関係|かぞくかんけい}を{重視|じゅうし}する{人|ひと}の{割合|わりあい}が{高|たか}まっている。',
              meaningVi: 'Sự gắn kết với nơi làm việc, khu vực sống và họ hàng đang nhạt dần, nhưng tỷ lệ người coi trọng quan hệ gia đình lại đang tăng lên.',
              noteVi: 'Đúng: Khớp hoàn toàn dữ liệu ở đoạn 2 (gia đình tăng gấp đôi) và đoạn 3 (đồng nghiệp, hàng xóm, họ hàng giảm).',
            },
            {
              key: '2',
              text: '{経済発展|けいざいはってん}をしても、{家族関係|かぞくかんけい}や、{職場|しょくば}や{地域|ちいき}、{親|しん}せきとの{関係|かんけい}の{強|つよ}さはあまり{変|か}わっていない。',
              meaningVi: 'Dù kinh tế phát triển, độ gắn kết trong gia đình hay với công sở, hàng xóm, họ hàng cũng không thay đổi mấy.',
              noteVi: 'Sai: Cả hai nhóm đều thay đổi rõ rệt (một bên tăng gấp đôi, một bên có xu hướng giảm).',
            },
            {
              key: '3',
              text: '{年|とし}とともに、{職場|しょくば}や{地域|ちいき}、{親|しん}せきとの{関係|かんけい}は{強|つよ}まりつつあるが、{家族|かぞく}を{大切|たいせつ}に{思|おも}う{人|ひと}の{割合|わりあい}は{増|ふ}えていない。',
              meaningVi: 'Theo thời gian, quan hệ công sở/hàng xóm/họ hàng đang mạnh lên, còn tỷ lệ coi trọng gia đình thì không tăng.',
              noteVi: 'Sai (đảo ngược hoàn toàn cả 2 vế).',
            },
            {
              key: '4',
              text: '{家族関係|かぞくかんけい}だけでなく、{職場|しょくば}や{地域|ちいき}、{親|しん}せき{関係|かんけい}を{重視|じゅうし}する{人|ひと}の{割合|わりあい}もすべて{低下|ていか}してきている。',
              meaningVi: 'Không chỉ quan hệ gia đình mà tỷ lệ coi trọng công sở, hàng xóm, họ hàng cũng đều giảm xuống.',
              noteVi: 'Sai: Tỷ lệ coi trọng gia đình tăng gấp đôi chứ không giảm.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s4-p16',
      badge: '練習 16',
      titleVi: 'Thể hiện cảm xúc ra ngoài và mối quan hệ giữa người với người (本明寛)',
      sourceCitation: '本明寛『なぜ電車の席は両端が人気なのか――行動の心理学』双葉社',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}（{感情|かんじょう}がわかる{人|ひと}→{好感情|こうかんじょう}）と、{第|だい}2{段落|だんらく}の「だが、〜さっぱりわからない{人|ひと}の{場合|ばあい}はどうだろうか。」の{対比|たいひ}と{疑問提示文|ぎもんていじぶん}に{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Bài kết hợp phép đối chiếu (Đoạn 1: người thể hiện rõ cảm xúc → dễ nhận được sự đồng cảm và hảo cảm ↔ Đoạn 2–3: người không thể hiện cảm xúc → bị tránh né, quan hệ xấu đi) cùng câu hỏi dẫn dắt 「〜の場合はどうだろうか」 ở đoạn 2.',
      keywordsJp: ['{感情|かんじょう}', '{共感|きょうかん}', '{敬遠|けいえん}', '{表|おもて}にあらわす', '{対人関係|たいじんかんけい}'],
      themeVi: 'Tầm quan trọng của việc bộc lộ cảm xúc để xây dựng mối quan hệ tốt đẹp',
      paragraphs: [
        {
          id: 's4-p16-p1',
          sentences: [
            {
              id: 's4-p16-p1-s1',
              jp: '{目|め}の{前|まえ}の{相手|あいて}が{悲|かな}しんでいるとき、その{自分|じぶん}の{感情|かんじょう}を{思|おも}い{出|だ}していただきたい。',
              vi: 'Khi người trước mặt đang buồn bã, tôi muốn bạn thử nhớ lại cảm xúc lúc đó của chính mình.',
              roleTag: 'Đoạn 1: Người thể hiện cảm xúc',
            },
            {
              id: 's4-p16-p1-s2',
              jp: '{同情|どうじょう}とか、{共感|きょうかん}とか、{力|ちから}になってやりたいといった{気持|きも}ちが{起|お}こるだろう。',
              vi: 'Chắc hẳn trong bạn sẽ nảy sinh những cảm xúc như đồng tình, đồng cảm hay muốn giúp đỡ họ.',
            },
            {
              id: 's4-p16-p1-s3',
              jp: 'また、{人|ひと}に{親切|しんせつ}にしたときや{贈|おく}り{物|もの}をしたときなど、{相手|あいて}がうれしそうな{表情|ひょうじょう}やしぐさをして、{喜|よろこ}んでいるとわかれば、{自分|じぶん}もうれしくなるだろう。',
              vi: 'Ngoài ra, những lúc mình đối xử tốt hay tặng quà cho ai đó, nếu thấy đối phương có vẻ mặt hay cử chỉ vui sướng và biết họ đang vui thì bản thân mình cũng sẽ thấy vui lây.',
            },
            {
              id: 's4-p16-p1-s4',
              jp: 'このようにして{相手|あいて}の{感情|かんじょう}がわかり、それに{対|たい}して{共感|きょうかん}する{気持|きも}ちが{生|う}まれれば、それは{相手|あいて}に{対|たい}する{好感情|こうかんじょう}につながる。',
              vi: 'Nhờ vậy, khi hiểu được cảm xúc của đối phương và nảy sinh sự đồng cảm với cảm xúc đó, điều này sẽ dẫn tới thiện cảm dành cho đối phương.',
              roleTag: 'Kết quả tích cực',
            },
          ],
        },
        {
          id: 's4-p16-p2',
          sentences: [
            {
              id: 's4-p16-p2-s1',
              jp: 'だが、{喜|よろこ}んでいるのか{悲|かな}しんでいるのか、さっぱりわからない{人|ひと}の{場合|ばあい}はどうだろうか。',
              vi: 'Thế nhưng, trong trường hợp một người mà ta hoàn toàn không biết họ đang vui hay đang buồn thì sao?',
              roleTag: 'Đoạn 2: Đối chiếu + Câu nêu nghi vấn',
            },
            {
              id: 's4-p16-p2-s2',
              jp: 'その{人|ひと}にどう{接|せっ}していいかわからず、{共感|きょうかん}する{気持|きも}ちもわかない。',
              vi: 'Ta không biết phải cư xử với người đó thế nào, và cũng chẳng nảy sinh được cảm giác đồng cảm.',
            },
            {
              id: 's4-p16-p2-s3',
              jp: 'なんとなく{敬遠|けいえん}したくなるのではないだろうか。（{中略|ちゅうりゃく}）',
              vi: 'Chẳng phải ta sẽ có cảm giác muốn né tránh họ một cách mơ hồ hay sao? (Lược bớt)',
            },
          ],
        },
        {
          id: 's4-p16-p3',
          sentences: [
            {
              id: 's4-p16-p3-s1',
              jp: 'とくに{若|わか}い{世代|せだい}は、{感情|かんじょう}を{表|おもて}にあらわさない{人|ひと}に{対|たい}して、「わからない{人|ひと}」という{評価|ひょうか}を{下|くだ}し{敬遠|けいえん}しがちだ。',
              vi: 'Đặc biệt là thế hệ trẻ, đối với những người không bộc lộ cảm xúc ra bên ngoài, họ thường đánh giá đó là "người khó hiểu" và có xu hướng né tránh.',
              roleTag: 'Đoạn 3: Hệ quả & Kết luận',
            },
            {
              id: 's4-p16-p3-s2',
              jp: 'そのため、{人|ひと}と{話|はな}すときに{自分|じぶん}の{感情|かんじょう}をうまくあらわせない{少年少女|しょうねんしょうじょ}は、クラスメートたちから{仲間|なかま}はずれにされやすく、ときにはいじめられっ{子|こ}になったりもする。',
              vi: 'Vì thế, những cô cậu thiếu niên không biết cách thể hiện cảm xúc của mình khi trò chuyện với người khác rất dễ bị bạn cùng lớp cô lập, thậm chí đôi khi còn trở thành nạn nhân bị bắt nạt.',
            },
            {
              id: 's4-p16-p3-s3',
              jp: '{感情|かんじょう}をうまく{表|おもて}にあらわせない{人|ひと}は、{対人関係|たいじんかんけい}が{悪|わる}くなりやすいのである。',
              vi: 'Những người không biết cách bộc lộ cảm xúc ra bên ngoài thường rất dễ gặp trục trặc trong các mối quan hệ giữa người với người.',
              roleTag: 'Câu chốt ý chính',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '感情がわかる人（第1段落）',
          contentJp: '{相手|あいて}の{感情|かんじょう}がわかる → {共感|きょうかん}が{生|う}まれる → {好感情|こうかんじょう}につながる。',
          contentVi: 'Người thể hiện rõ cảm xúc → Gây được sự đồng cảm → Dẫn đến thiện cảm, quan hệ tốt đẹp.',
          accent: 'neutral',
        },
        {
          label: '疑問提示文＋対比（第2段落）',
          contentJp: 'だが、さっぱりわからない{人|ひと}の{場合|ばあい}はどうだろうか → {共感|きょうかん}もわかず、{敬遠|けいえん}したくなる。',
          contentVi: 'Ngược lại, người khó đoán cảm xúc thì sao? → Không có đồng cảm, khiến người khác muốn né tránh.',
          accent: 'contrast',
        },
        {
          label: '結論（第3段落）',
          contentJp: '{感情|かんじょう}をうまく{表|おもて}にあらわせない{人|ひと}は、{対人関係|たいじんかんけい}が{悪|わる}くなりやすい（⇔ {上手|じょうず}に{出|だ}せば{良|よ}い{人間関係|にんげんかんけい}を{作|つく}りやすい）。',
          contentVi: 'Kết luận: Không bộc lộ tốt cảm xúc thì quan hệ dễ xấu đi (ngược lại, bộc lộ tốt sẽ dễ xây dựng quan hệ tốt đẹp).',
          accent: 'main',
        },
      ],
      summaryJp:
        '{感情|かんじょう}を{表|おもて}に{出|だ}さないと{相手|あいて}に{共感|きょうかん}してもらえず{対人関係|たいじんかんけい}が{悪|わる}くなりやすい。{自分|じぶん}の{感情|かんじょう}を{相手|あいて}に{上手|じょうず}に{表|あらわ}すことで、{良|よ}い{人間関係|にんげんかんけい}を{作|つく}りやすくなる。',
      summaryVi:
        'Nếu không bộc lộ cảm xúc ra bên ngoài, người khác sẽ không thể đồng cảm và dễ xa lánh, khiến quan hệ xã hội xấu đi. Ngược lại, biết thể hiện cảm xúc khéo léo sẽ dễ xây dựng các mối quan hệ tốt đẹp hơn.',
      readingTipsVi: [
        'Cẩn thận bẫy đảo chủ thể ở đáp án 1: Bài nói 「自分の感情をうまくあらわせない人」 (người không thể hiện được cảm xúc CỦA MÌNH), chứ không phải 「相手の感情がわからない人」 (người không hiểu cảm xúc của đối phương)!',
        'Trong JLPT N2, đáp án đúng thường diễn đạt lại mặt tích cực của câu kết luận phủ định (「うまくあらわせない人は悪くなりやすい」 ⇔ 「上手に出していけば良い関係を作りやすい」).',
      ],
      vocabNotes: [
        {
          term: '同情',
          reading: 'どうじょう',
          type: 'vocab',
          meaningVi: 'sự đồng tình, thương cảm',
        },
        {
          term: '共感',
          reading: 'きょうかん',
          type: 'vocab',
          meaningVi: 'sự đồng cảm, cộng hưởng cảm xúc',
        },
        {
          term: 'しぐさ',
          type: 'vocab',
          meaningVi: 'cử chỉ, điệu bộ',
        },
        {
          term: '好感情',
          reading: 'こうかんじょう',
          type: 'vocab',
          meaningVi: 'thiện cảm, cảm tình tốt',
        },
        {
          term: '敬遠する',
          reading: 'けいえんする',
          type: 'vocab',
          meaningVi: 'tránh né, giữ khoảng cách vì ngại/không thích (chú thích trong sách: 嫌がって避けること)',
        },
        {
          term: '評価を下す',
          reading: 'ひょうかをくだす',
          type: 'expression',
          meaningVi: 'đưa ra đánh giá, phán xét',
        },
        {
          term: '仲間はずれ',
          reading: 'なかまはずれ',
          type: 'vocab',
          meaningVi: 'sự cô lập, bị tách ra khỏi nhóm bạn',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s4-p16-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong đoạn văn này là gì?',
          correctKey: '2',
          evidenceSentenceIds: ['s4-p16-p1-s4', 's4-p16-p3-s3'],
          explanationVi:
            'Đoạn 1 nêu rõ khi đối phương hiểu cảm xúc của ta sẽ sinh đồng cảm và thiện cảm; đoạn 3 kết luận người không bộc lộ tốt cảm xúc thì quan hệ dễ xấu đi. Suy ra thông điệp chính là nếu khéo léo bộc lộ cảm xúc với đối phương thì sẽ dễ xây dựng mối quan hệ tốt đẹp (đáp án 2).',
          options: [
            {
              key: '1',
              text: '{相手|あいて}の{感情|かんじょう}がわからない{人|ひと}は、{仲間|なかま}はずれにされたりいじめられたりする。',
              meaningVi: 'Người không hiểu cảm xúc của đối phương sẽ bị cô lập hoặc bị bắt nạt.',
              noteVi: 'Sai (bẫy đảo chủ thể): Người bị cô lập là người không thể hiện được cảm xúc CỦA BẢN THÂN (「自分の感情をうまくあらわせない」), không phải người không hiểu cảm xúc đối phương.',
            },
            {
              key: '2',
              text: '{自分|じぶん}の{感情|かんじょう}を{相手|あいて}に{対|たい}して{上手|じょうず}に{出|だ}していけば、{良|よ}い{人間関係|にんげんかんけい}を{作|つく}りやすい。',
              meaningVi: 'Nếu biết cách thể hiện cảm xúc của bản thân với đối phương một cách khéo léo thì sẽ dễ xây dựng mối quan hệ tốt đẹp.',
              noteVi: 'Đúng: Tổng hợp chính xác phép đối chiếu giữa đoạn 1 (bộc lộ rõ → thiện cảm) và đoạn 3 (không bộc lộ tốt → quan hệ xấu đi).',
            },
            {
              key: '3',
              text: '{目|め}の{前|まえ}にいる{人|ひと}が{自分|じぶん}の{気持|きも}ちに{共感|きょうかん}してくれないと、その{人|ひと}との{関係|かんけい}が{悪|わる}くなる。',
              meaningVi: 'Nếu người trước mặt không đồng cảm với tâm trạng của mình thì quan hệ với người đó sẽ xấu đi.',
              noteVi: 'Sai trọng tâm: Tác giả nhấn mạnh vai trò của việc CHÍNH MÌNH bộc lộ cảm xúc ra ngoài để người khác có thể đồng cảm.',
            },
            {
              key: '4',
              text: '{感情|かんじょう}を{表|おもて}に{出|だ}さない{人|ひと}より、{表|おもて}に{出|だ}す{人|ひと}のほうが{人間関係|にんげんかんけい}で{問題|もんだい}が{起|お}きやすい。',
              meaningVi: 'So với người không bộc lộ cảm xúc, người bộc lộ cảm xúc ra ngoài dễ gặp vấn đề trong quan hệ hơn.',
              noteVi: 'Sai (đảo ngược hoàn toàn kết luận ở đoạn 3).',
            },
          ],
        },
      ],
    },
  ],
};
