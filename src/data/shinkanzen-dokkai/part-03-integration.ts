import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart03Integration: ReadingUnit = {
  id: 'shinkanzen-dokkai-p3-integration',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}3{部|ぶ} {実戦問題|じっせんもんだい} 3. {統合理解|とうごうりかい}',
  titleVi: 'Phần 3 · Đề thực chiến 3: Đọc hiểu tích hợp nhiều văn bản (統合理解)',
  subtitle:
    '6 bài đọc so sánh & tích hợp 2–3 văn bản A/B/C (例題30–31 & 練習62–65, 12 câu hỏi) kèm dịch song ngữ từng câu, sơ đồ đối chiếu A vs B, từ vựng & giải thích đáp án đối chiếu chính thức',
  sourcePages: 'Sách tr. 147–160 (PDF tr. 152–165)',
  introNoteJp:
    '{統合理解|とうごうりかい}は、あるテーマについて{書|か}かれた{二|ふた}つ{以上|いじょう}の{文章|ぶんしょう}を{読|よ}んで、それらを{比較|ひかく}・{統合|とうごう}しながら{理解|りかい}できるかを{問|と}う{問題|もんだい}である。{問題文|もんだいぶん}から{複数|ふくすう}の{本文|ほんぶん}（A・B・C）がどのような{文章|ぶんしょう}かを{知|し}り、「{共通点|きょうつうてん}」と「{違|ちが}い」に{注目|ちゅうもく}して{読|よ}もう。',
  introNoteVi:
    'Ở dạng bài Tích hợp thông tin (統合理解), bạn cần đọc 2–3 văn bản (A, B, hoặc A, B, C) cùng chủ đề (bài bình luận, bài báo, hoặc chuỗi email công việc/cá nhân), sau đó đối chiếu để tìm điểm giống nhau, điểm khác nhau hoặc tổng hợp thông tin cuối cùng. Hãy luôn đọc kỹ đề dẫn (問題文) để biết A, B là ai viết và viết với mục đích gì!',
  passages: [
    // =========================================================================
    // 例題 30
    // =========================================================================
    {
      id: 'dokkai-p3-int-ex30',
      badge: '例題 30',
      titleVi: 'Hai góc nhìn về buổi hòa nhạc cho phép mang theo trẻ nhỏ (A vs B)',
      strategyTipJp:
        'AとBは{同|おな}じコンサートについての{感想|かんそう}・{意見|いけん}である。{問|と}い1は「{情報|じょうほう}の{統合|とうごう}」（AとBからコンサートの{特徴|とくちょう}を{合|あ}わせる）、{問|と}い2は「{意見|いけん}の{比較|ひかく}」（プラス{評価|ひょうか}か{批判|ひはん}・{提案|ていあん}か）に{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Bài A và B viết về cùng một buổi hòa nhạc. Với câu 1 (tích hợp thông tin), hãy gộp các dữ kiện từ cả A và B. Với câu 2 (so sánh quan điểm), hãy xem A đánh giá tích cực và muốn tiếp tục như hiện tại, còn B phê bình và đề xuất thay đổi cách tổ chức.',
      keywordsJp: ['{小|ちい}さい{子供|こども}', '{無料|むりょう}', '{平日昼間|へいじつひるま}', '{子供連|こどもづ}れ{可|か}', '{対策|たいさく}'],
      themeVi: 'Tranh luận về việc tổ chức buổi hòa nhạc miễn phí có cho phép phụ huynh dẫn trẻ nhỏ vào xem',
      paragraphs: [
        {
          id: 'p3int-ex30-p1',
          sentences: [
            {
              id: 'p3int-ex30-p1-s1',
              jp: 'このコンサートはとてもありがたいです。',
              vi: 'Buổi hòa nhạc này thật sự rất đáng quý.',
              roleTag: '【文章 A】Cảm nhận tích cực',
            },
            {
              id: 'p3int-ex30-p1-s2',
              jp: '{小|ちい}さい{子供|こども}と{一緒|いっしょ}に{行|い}ってもいいコンサートは、なかなかありません。',
              vi: 'Những buổi hòa nhạc cho phép đi cùng trẻ nhỏ thực sự rất hiếm.',
            },
            {
              id: 'p3int-ex30-p1-s3',
              jp: '{子供|こども}が{小|ちい}さいうちはコンサートに{行|い}くのは{無理|むり}だと、{今|いま}まであきらめていました。',
              vi: 'Trước nay tôi vẫn luôn từ bỏ vì nghĩ rằng khi con còn nhỏ thì không thể nào đi xem hòa nhạc được.',
            },
            {
              id: 'p3int-ex30-p1-s4',
              jp: '{今回|こんかい}、{久|ひさ}しぶりに{生|なま}の{音楽|おんがく}が{聞|き}けて、とても{幸|しあわ}せな{時間|じかん}が{過|す}ごせました。',
              vi: 'Lần này, lâu lắm rồi tôi mới được nghe nhạc sống, và đã có khoảng thời gian vô cùng hạnh phúc.',
            },
            {
              id: 'p3int-ex30-p1-s5',
              jp: '{親|おや}だけでなく{子供|こども}にとってもとても{貴重|きちょう}な{機会|きかい}でした。',
              vi: 'Đây là cơ hội rất quý giá không chỉ đối với cha mẹ mà còn đối với cả trẻ nhỏ nữa.',
            },
            {
              id: 'p3int-ex30-p1-s6',
              jp: '{無料|むりょう}なのもありがたいです。',
              vi: 'Việc miễn phí cũng thật đáng trân trọng.',
            },
            {
              id: 'p3int-ex30-p1-s7',
              jp: '{是非|ぜひ}これからも{続|つづ}けてくださいますように。',
              vi: 'Rất mong ban tổ chức sẽ tiếp tục duy trì chương trình này trong thời gian tới.',
              roleTag: 'A: Mong muốn tiếp tục',
            },
            {
              id: 'p3int-ex30-p1-s8',
              jp: '{演奏|えんそう}の{途中|とちゅう}で{子供|こども}が{泣|な}いて、{隣|となり}の{席|せき}の{人|ひと}ににらまれてしまいましたが、{赤|あか}ちゃんが{泣|な}くのはしかたがありません。',
              vi: 'Giữa chừng buổi biểu diễn, con tôi khóc và bị người ngồi ghế bên cạnh lườm, nhưng em bé khóc thì đành chịu thôi.',
            },
            {
              id: 'p3int-ex30-p1-s9',
              jp: '{泣|な}き{声|ごえ}が{気|き}になる{方|かた}は、{有料|ゆうりょう}のコンサートへ{行|い}けばいいのではないでしょうか。',
              vi: 'Những ai thấy bận tâm vì tiếng khóc thì chẳng phải cứ đi các buổi hòa nhạc có thu phí là được hay sao?',
            },
            {
              id: 'p3int-ex30-p1-s10',
              jp: '{周囲|しゅうい}の{人々|ひとびと}が{子供|こども}のことをもっと{理解|りかい}してくださればと{思|おも}います。',
              vi: 'Tôi mong rằng mọi người xung quanh sẽ thấu hiểu cho trẻ nhỏ nhiều hơn.',
            },
          ],
        },
        {
          id: 'p3int-ex30-p2',
          sentences: [
            {
              id: 'p3int-ex30-p2-s1',
              jp: 'このような{平日昼間|へいじつひるま}のコンサートは{非常|ひじょう}にうれしい。',
              vi: 'Buổi hòa nhạc vào ban ngày ngày thường như thế này thật sự rất đáng mừng.',
              roleTag: '【文章 B】Ghi nhận & Phản biện',
            },
            {
              id: 'p3int-ex30-p2-s2',
              jp: 'ただ、そのやりかたを{考|かんが}え{直|なお}してはどうだろう。',
              vi: 'Chỉ có điều, nên chăng hãy xem xét lại cách thức tổ chức?',
              roleTag: 'B: Đề xuất xem xét lại',
            },
            {
              id: 'p3int-ex30-p2-s3',
              jp: 'せっかく{一流|いちりゅう}の{演奏者|えんそうしゃ}が{演奏|えんそう}しているのに、{会場|かいじょう}が{子供|こども}の{声|こえ}でうるさくては、{音楽|おんがく}に{集中|しゅうりゅう}できない。'.replace('しゅうりゅう', 'しゅうちゅう'),
              vi: 'Cất công có những nghệ sĩ hàng đầu biểu diễn mà hội trường lại ồn ào tiếng trẻ con thì không thể tập trung vào âm nhạc được.',
            },
            {
              id: 'p3int-ex30-p2-s4',
              jp: 'たとえ{無料|むりょう}のコンサートであっても、{会場|かいじょう}の{客|きゃく}はもちろん、{演奏者|えんそうしゃ}に{対|たい}しても{失礼|しつれい}だ。',
              vi: 'Dù là buổi hòa nhạc miễn phí đi nữa, điều đó cũng thất lễ không chỉ với khán giả trong hội trường mà còn với cả nghệ sĩ biểu diễn.',
            },
            {
              id: 'p3int-ex30-p2-s5',
              jp: '「{子供連|こどもづ}れ{可|か}」というのは、{子供|こども}が{泣|な}いても{騒|さわ}いでもいいということなのか。',
              vi: '"Được phép dẫn theo trẻ em" có nghĩa là trẻ khóc hay làm ồn thế nào cũng được hay sao?',
            },
            {
              id: 'p3int-ex30-p2-s6',
              jp: 'それなら「{子供|こども}とその{親|おや}に{限|かぎ}る」コンサートにするべきだ。',
              vi: 'Nếu vậy thì nên biến nó thành buổi hòa nhạc "chỉ dành riêng cho trẻ em và cha mẹ".',
            },
            {
              id: 'p3int-ex30-p2-s7',
              jp: 'そうではなく{今|いま}の{形|かたち}を{続|つづ}けるなら、{騒|さわ}がしくならない{対策|たいさく}が{必要|ひつよう}である。',
              vi: 'Còn nếu không làm thế mà vẫn giữ hình thức hiện tại thì cần phải có biện pháp để không gây ồn ào.',
              roleTag: 'B: Đề xuất biện pháp',
            },
            {
              id: 'p3int-ex30-p2-s8',
              jp: '{例|たと}えば、{子供連|こどもづ}れの{人々|ひとびと}の{席|せき}を{出入口|でいりぐち}の{近|ちか}くに{作|つく}り、{子供|こども}が{騒|さわ}いだときなどに{会場|かいじょう}を{出|で}やすくしてはどうだろう。',
              vi: 'Ví dụ, bố trí chỗ ngồi cho người dẫn theo trẻ ở gần cửa ra vào để dễ rời hội trường khi trẻ quấy khóc thì sao nhỉ?',
            },
            {
              id: 'p3int-ex30-p2-s9',
              jp: '{演奏|えんそう}する{人|ひと}も{聞|き}いている{人|ひと}も{音楽|おんがく}に{集中|しゅうりゅう}できる{環境|かんきょう}を{作|つく}っていただきたい。'.replace('しゅうりゅう', 'しゅうちゅう'),
              vi: 'Tôi mong ban tổ chức hãy tạo ra môi trường mà cả người biểu diễn lẫn người nghe đều có thể tập trung vào âm nhạc.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '文章 A (Phụ huynh)',
          contentJp: '「{小|ちい}さい{子供|こども}と{一緒|いっしょ}に{行|い}ってもいい」「{無料|むりょう}」→ 「{是非|ぜひ}これからも{続|つづ}けてくださいますように」',
          contentVi: 'Đánh giá tích cực (rất đáng quý, miễn phí, được dẫn trẻ nhỏ) → Mong muốn tiếp tục giữ nguyên cách tổ chức.',
          accent: 'neutral',
        },
        {
          label: '文章 B (Khán giả khác)',
          contentJp: '「{平日昼間|へいじつひるま}」「{一流|いちりゅう}の{演奏者|えんそうしゃ}」「{子供連|こどもづ}れ{可|か}」→ 「やりかたを{考|かんが}え{直|なお}してはどうだろう」「{対策|たいさく}が{必要|ひつよう}」',
          contentVi: 'Phê bình tiếng ồn làm mất tập trung & đề xuất thay đổi (giới hạn đối tượng hoặc xếp chỗ gần cửa ra vào).',
          accent: 'contrast',
        },
      ],
      summaryJp:
        'Aは{子供連|こどもづ}れ{可|か}の{無料|むりょう}コンサートを{高|たか}く{評価|ひょうか}し、このまま{続|つづ}けてほしいと{望|のぞ}んでいるが、Bは{演奏|えんそう}に{集中|しゅうちゅう}できるよう{運営方法|うんえいほうほう}を{見直|みなお}すべきだと{主張|しゅちょう}している。',
      summaryVi:
        'A đánh giá cao buổi hòa nhạc miễn phí cho phép mang theo trẻ nhỏ và mong muốn tiếp tục duy trì; ngược lại, B phê bình tiếng ồn ảnh hưởng đến khán giả/nghệ sĩ và đề xuất thay đổi cách thức tổ chức.',
      readingTipsVi: [
        'Câu 1 hỏi thông tin thực tế về buổi hòa nhạc: hãy kết hợp các chi tiết ở cả A (cho phép dẫn trẻ nhỏ, miễn phí) và B (ban ngày ngày thường, nghệ sĩ hàng đầu, 子供連れ可).',
        'Câu 2 hỏi quan điểm của A và B: tìm các câu thể hiện thái độ đánh giá ở A (ありがたい, 是非これからも続けて) và đề xuất ở B (考え直してはどうだろう, 対策が必要).',
      ],
      vocabNotes: [
        {
          term: 'にらむ',
          reading: 'にらむ',
          type: 'vocab',
          meaningVi: 'lườm, nhìn chằm chằm với vẻ khó chịu',
        },
        {
          term: '一流',
          reading: 'いちりゅう',
          type: 'vocab',
          meaningVi: 'hạng nhất, hàng đầu',
        },
        {
          term: '～に限る',
          reading: '～にかぎる',
          type: 'grammar',
          meaningVi: 'chỉ giới hạn ở ~',
        },
        {
          term: '対策',
          reading: 'たいさく',
          type: 'vocab',
          meaningVi: 'biện pháp đối phó, giải pháp',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-int-ex30-q1',
          number: 1,
          promptJp: 'このコンサートは、どのようなコンサートだったか。',
          promptVi: 'Buổi hòa nhạc này là buổi hòa nhạc như thế nào?',
          correctKey: '3',
          evidenceSentenceIds: ['p3int-ex30-p1-s2', 'p3int-ex30-p2-s5'],
          explanationVi:
            'Kết hợp A ("小さい子供と一緒に行ってもいい") và B ("「子供連れ可」") cho thấy đây là buổi hòa nhạc cho phép dẫn theo trẻ nhỏ vào xem. Đáp án 3 chính xác.',
          options: [
            {
              key: '1',
              text: '{小|ちい}さい{子供|こども}に{音楽教育|おんがくきょういく}をするコンサート',
              meaningVi: 'Buổi hòa nhạc giáo dục âm nhạc cho trẻ nhỏ.',
              noteVi: 'Sai: Không có chỗ nào nói là giáo dục âm nhạc cho trẻ.',
            },
            {
              key: '2',
              text: '{小|ちい}さい{子供|こども}が{生|なま}の{音楽|おんがく}を{演奏|えんそう}するコンサート',
              meaningVi: 'Buổi hòa nhạc do trẻ nhỏ biểu diễn nhạc sống.',
              noteVi: 'Sai: B nêu rõ người biểu diễn là "一流の演奏者" (nghệ sĩ hàng đầu).',
            },
            {
              key: '3',
              text: '{小|ちい}さい{子供|こども}を{連|つ}れて{入場|にゅうじょう}できるコンサート',
              meaningVi: 'Buổi hòa nhạc có thể dẫn theo trẻ nhỏ vào xem.',
              noteVi: 'Đúng: Khớp với 「小さい子供と一緒に行ってもいい」 ở A và 「子供連れ可」 ở B.',
            },
            {
              key: '4',
              text: '{小|ちい}さい{子供|こども}とその{親|おや}しか{入場|にゅうじょう}できないコンサート',
              meaningVi: 'Buổi hòa nhạc chỉ trẻ nhỏ và cha mẹ mới được vào.',
              noteVi: 'Sai: Đây chỉ là đề xuất của B ("～にするべきだ"), không phải thực tế của buổi hòa nhạc này.',
            },
          ],
        },
        {
          id: 'dokkai-p3-int-ex30-q2',
          number: 2,
          promptJp: 'コンサートに{対|たい}するAとBの{意見|いけん}について、{正|ただ}しいものはどれか。',
          promptVi: 'Điều nào đúng về ý kiến của A và B đối với buổi hòa nhạc?',
          correctKey: '3',
          evidenceSentenceIds: ['p3int-ex30-p1-s7', 'p3int-ex30-p2-s2', 'p3int-ex30-p2-s7'],
          explanationVi:
            'A đánh giá rất cao và mong "是非これからも続けてくださいますように" (tiếp tục như hiện tại). B lại nói "そのやりかたを考え直してはどうだろう" và "対策が必要" (muốn thay đổi cách làm). Do đó đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: 'AもBも、コンサートを{今|いま}の{方法|ほうほう}で{続|つづ}けてほしいと{言|い}っている。',
              meaningVi: 'Cả A và B đều nói muốn tiếp tục buổi hòa nhạc theo cách hiện tại.',
              noteVi: 'Sai: B phê bình cách tổ chức hiện tại.',
            },
            {
              key: '2',
              text: 'AもBも、コンサートの{方法|ほうほう}を{変|か}えればもっと{良|よ}くなると{言|い}っている。',
              meaningVi: 'Cả A và B đều nói nếu thay đổi cách thức thì buổi hòa nhạc sẽ tốt hơn.',
              noteVi: 'Sai: A hài lòng với hình thức hiện tại và chỉ mong mọi người thông cảm thêm.',
            },
            {
              key: '3',
              text: 'Aは{今|いま}の{方法|ほうほう}で{続|つづ}けてほしいと{言|い}い、Bは{方法|ほうほう}を{変|か}えてほしいと{言|い}っている。',
              meaningVi: 'A nói muốn tiếp tục theo cách hiện tại, còn B nói muốn thay đổi cách thức.',
              noteVi: 'Đúng: Khớp chính xác lập trường đối lập giữa A và B.',
            },
            {
              key: '4',
              text: 'Bは{今|いま}の{方法|ほうほう}で{続|つづ}けてほしいと{言|い}い、Aは{方法|ほうほう}を{変|か}えてほしいと{言|い}っている。',
              meaningVi: 'B nói muốn tiếp tục theo cách hiện tại, còn A nói muốn thay đổi cách thức.',
              noteVi: 'Sai: Đảo ngược lập trường của A và B.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 例題 31
    // =========================================================================
    {
      id: 'dokkai-p3-int-ex31',
      badge: '例題 31',
      titleVi: 'Email thông báo & thay đổi lịch họp nội bộ công ty (A vs B)',
      strategyTipJp:
        'AとBは{会議|かいぎ}についての{社内|しゃない}メールである。{件名|けんめい}（「【{変更|へんこう}】」）に{注目|ちゅうもく}し、Aの{内容|ないよう}のうちBで「{何|なに}が{変更|へんこう}され、{何|なに}が{変更|へんこう}されなかったか」を{対照|たいしょう}しながら{読|よ}み{取|と}ろう。',
      strategyTipVi:
        'A là email thông báo ban đầu, B là email thông báo 【変更】 (Thay đổi). Hãy lập bảng đối chiếu nhanh từng hạng mục: tên cuộc họp, thời gian, địa điểm, số bản in mang theo, và các hạn chót không đổi (nộp bản thảo tài liệu, báo vắng mặt).',
      keywordsJp: ['{定例会議|ていれいかいぎ}', '【{変更|へんこう}】', '{合同会議|ごうどうかいぎ}', '{期限|きげん}', '{変更|へんこう}ありません'],
      themeVi: 'Đối chiếu thông tin thay đổi và giữ nguyên giữa 2 email thông báo họp phòng Kinh doanh',
      paragraphs: [
        {
          id: 'p3int-ex31-p1',
          sentences: [
            {
              id: 'p3int-ex31-p1-s1',
              jp: '【A】{件名|けんめい}：{第一営業部定例会議|だいいちえいぎょうぶていれいかいぎ}について',
              vi: '【Email A】Tiêu đề: Về cuộc họp định kỳ Phòng Kinh doanh 1',
              roleTag: '【Email A】Tiêu đề',
            },
            {
              id: 'p3int-ex31-p1-s2',
              jp: '{第一営業部各位|だいいちえいぎょうぶかくい}／{以下|いか}のように{第一営業部定例会議|だいいちえいぎょうぶていれいかいぎ}を{行|おこな}いますので、ご{出席|しゅっせき}くださいますようお{願|ねが}いいたします。',
              vi: 'Kính gửi toàn thể Phòng Kinh doanh 1 / Chúng tôi sẽ tổ chức cuộc họp định kỳ Phòng Kinh doanh 1 như dưới đây, kính mong mọi người tham dự.',
            },
            {
              id: 'p3int-ex31-p1-s3',
              jp: '{資料配布|しりょうはいふ}の{必要|ひつよう}がある{方|かた}は、6{月|がつ}1{日|にち}までに、{坂田|さかた}まで{原稿|げんこう}をお{送|おく}りください。',
              vi: 'Những ai cần phát tài liệu xin vui lòng gửi bản thảo cho Sakata trước ngày 1 tháng 6.',
              roleTag: 'A: Hạn nộp bản thảo',
            },
            {
              id: 'p3int-ex31-p1-s4',
              jp: '{当日|とうじつ}お{持|も}ちになる{場合|ばあい}は30{部|ぶ}コピーしてお{持|も}ちください。',
              vi: 'Trường hợp mang theo vào ngày họp thì xin vui lòng photo 30 bản mang đến.',
            },
            {
              id: 'p3int-ex31-p1-s5',
              jp: 'やむを{得|え}ず{欠席|けっせき}される{方|かた}は、{部長|ぶちょう}に{許可|きょか}を{得|え}た{後|あと}、6{月|がつ}6{日|にち}までにご{連絡|れんらく}ください。',
              vi: 'Những ai bất đắc dĩ phải vắng mặt, sau khi xin phép Trưởng phòng, xin vui lòng liên hệ trước ngày 6 tháng 6.',
            },
            {
              id: 'p3int-ex31-p1-s6',
              jp: '{尚|なお}、{開催場所|かいさいばしょ}は9{階|かい}、{第|だい}3{会議室|かいぎしつ}となっておりますので、お{間違|まちが}いのないようによろしくお{願|ねが}いいたします。',
              vi: 'Ngoài ra, địa điểm tổ chức là Phòng họp số 3 tầng 9 nên xin lưu ý để tránh nhầm lẫn.',
            },
            {
              id: 'p3int-ex31-p1-s7',
              jp: '{日時|にちじ}：{平成|へいせい}24{年|ねん}6{月|がつ}8{日|にち}（{金|きん}）10:00〜11:30 ／ {場所|ばしょ}：9{階|かい} {第|だい}3{会議室|かいぎしつ} ／ {第一営業部|だいいちえいぎょうぶ} {坂田歩|さかたあゆみ}',
              vi: 'Thời gian: Thứ Sáu 8/6/Heisei 24, 10:00–11:30 / Địa điểm: Phòng họp số 3, tầng 9 / Phòng Kinh doanh 1 — Ayumi Sakata.',
              roleTag: 'A: Lịch ban đầu',
            },
          ],
        },
        {
          id: 'p3int-ex31-p2',
          sentences: [
            {
              id: 'p3int-ex31-p2-s1',
              jp: '【B】{件名|けんめい}：{第一営業部定例会議|だいいちえいぎょうぶていれいかいぎ}について【{変更|へんこう}】',
              vi: '【Email B】Tiêu đề: Về cuộc họp định kỳ Phòng Kinh doanh 1 【Thay đổi】',
              roleTag: '【Email B】Thông báo đổi',
            },
            {
              id: 'p3int-ex31-p2-s2',
              jp: '{昨日|きのう}、{第一営業部定例会議|だいいちえいぎょうぶていれいかいぎ}についてお{知|し}らせしましたが、ICプロジェクトについての{報告会|ほうこくかい}も{兼|か}ねて、{第二営業部|だいにえいぎょうぶ}と{合同|ごうどう}で{行|おこな}うことになりました。',
              vi: 'Hôm qua tôi đã thông báo về cuộc họp định kỳ Phòng Kinh doanh 1, nhưng kiêm luôn buổi báo cáo về dự án IC, cuộc họp sẽ được tổ chức chung với Phòng Kinh doanh 2.',
              roleTag: 'B: Đổi thành họp chung',
            },
            {
              id: 'p3int-ex31-p2-s3',
              jp: 'つきましては、{時間|じかん}と{場所|ばしょ}が{変更|へんこう}になりましたので、ご{連絡|れんらく}いたします。',
              vi: 'Theo đó, thời gian và địa điểm đã thay đổi nên tôi xin thông báo lại.',
            },
            {
              id: 'p3int-ex31-p2-s4',
              jp: '{配布資料|はいふしりょう}の{原稿送付|げんこうそうふ}、{及|およ}び{欠席連絡|けっせきれんらく}の{期限|きげん}については{変更|へんこう}ありません。',
              vi: 'Về thời hạn gửi bản thảo tài liệu phát và thời hạn báo vắng mặt thì không có thay đổi.',
              roleTag: 'B: Hạn chót giữ nguyên',
            },
            {
              id: 'p3int-ex31-p2-s5',
              jp: '{当日配布資料|とうじつはいふしりょう}をお{持|も}ちになる{方|かた}は50{部|ぶ} {準備|じゅんび}してください。',
              vi: 'Những ai mang tài liệu phát vào ngày họp xin vui lòng chuẩn bị 50 bản.',
            },
            {
              id: 'p3int-ex31-p2-s6',
              jp: '{第一営業部|だいいちえいぎょうぶ}・{第二営業部合同会議|だいにえいぎょうぶごうどうかいぎ} ／ {日時|にちじ}：{平成|へいせい}24{年|ねん}6{月|がつ}8{日|にち}（{金|きん}）15:00〜16:30 ／ {場所|ばしょ}：10{階|かい} {第|だい}1{会議室|かいぎしつ}',
              vi: 'Cuộc họp chung Phòng Kinh doanh 1 & Phòng Kinh doanh 2 / Thời gian: Thứ Sáu 8/6/Heisei 24, 15:00–16:30 / Địa điểm: Phòng họp số 1, tầng 10.',
              roleTag: 'B: Lịch mới chính thức',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'Email A (Ban đầu)',
          contentJp: '{第一営業部定例会議|だいいちえいぎょうぶていれいかいぎ} / 10:00〜11:30 / 9{階|かい} {第|だい}3{会議室|かいぎしつ} / {原稿期限|げんこうきげん}：6{月|がつ}1{日|にち}',
          contentVi: 'Họp định kỳ PKD 1 / 10:00–11:30 / Tầng 9 Phòng 3 / Hạn gửi bản thảo: 1/6.',
          accent: 'neutral',
        },
        {
          label: 'Email B (【変更】)',
          contentJp: '{第一|だいいち}・{第二営業部合同会議|だいにえいぎょうぶごうどうかいぎ} / 15:00〜16:30 / 10{階|かい} {第|だい}1{会議室|かいぎしつ} / {期限変更|きげんへんこう}なし',
          contentVi: 'Đổi thành Họp chung PKD 1 & 2 / 15:00–16:30 / Tầng 10 Phòng 1 / Các hạn chót giữ nguyên (1/6 & 6/6).',
          accent: 'main',
        },
      ],
      summaryJp:
        'Bのメールにより、6{月|がつ}8{日|にち}の{会議|かいぎ}は{第一|だいいち}・{第二営業部|だいにえいぎょうぶ}の{合同会議|ごうどうかいぎ}（15:00〜、10{階第|かいだい}1{会議室|かいぎしつ}）に{変更|へんこう}されたが、{配布資料|はいふしりょう}の{原稿提出期限|げんこうていしゅつきげん}（6{月|がつ}1{日|にち}）と{欠席連絡期限|けっせきれんらくきげん}（6{月|がつ}6{日|にち}）は{変更|へんこう}されていない。',
      summaryVi:
        'Theo email B, cuộc họp ngày 8/6 được đổi thành cuộc họp chung Phòng Kinh doanh 1 & 2 (15:00, Phòng họp 1 tầng 10), nhưng hạn nộp bản thảo (1/6) và hạn báo vắng (6/6) không thay đổi.',
      readingTipsVi: [
        'Khi đọc 2 email có tiêu đề 【変更】, luôn gạch chân những mục bị thay đổi (tên cuộc họp, giờ, phòng, số bản photo) và những mục ghi 「変更ありません」.',
        'Cẩn thận bẫy 「〜も兼ねて」 (kiêm luôn): cuộc họp vẫn là họp định kỳ kết hợp báo cáo dự án IC, không phải chỉ là buổi báo cáo dự án IC.',
      ],
      vocabNotes: [
        {
          term: '各位',
          reading: 'かくい',
          type: 'vocab',
          meaningVi: 'quý vị, toàn thể (dùng trong văn bản công sở gửi nhiều người)',
        },
        {
          term: 'やむを得ず',
          reading: 'やむをえず',
          type: 'expression',
          meaningVi: 'bất đắc dĩ, không còn cách nào khác',
        },
        {
          term: '～を兼ねて',
          reading: '～をかねて',
          type: 'grammar',
          meaningVi: 'kiêm luôn, kết hợp với ~',
        },
        {
          term: 'つきましては',
          type: 'expression',
          meaningVi: 'theo đó, vì vậy (từ nối trang trọng trong email thương mại)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-int-ex31-q1',
          number: 1,
          promptJp: '6{月|がつ}8{日|にち}に{行|おこな}われる{会議|かいぎ}は{次|つぎ}のうちどれか。',
          promptVi: 'Cuộc họp diễn ra vào ngày 8 tháng 6 là cuộc họp nào sau đây?',
          correctKey: '4',
          evidenceSentenceIds: ['p3int-ex31-p2-s2', 'p3int-ex31-p2-s6'],
          explanationVi:
            'Theo thông tin cập nhật ở Email B, cuộc họp ngày 8/6 là 「第一営業部・第二営業部合同会議」, diễn ra lúc 15:00〜16:30 tại 10階 第1会議室. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '10{時|じ}から{第|だい}3{会議室|かいぎしつ}で{行|おこな}われる{第一営業部|だいいちえいぎょうぶ}の{定例会議|ていれいかいぎ}',
              meaningVi: 'Cuộc họp định kỳ Phòng KD 1 lúc 10 giờ tại Phòng họp số 3.',
              noteVi: 'Sai: Đây là lịch cũ ở A, đã bị B thay đổi.',
            },
            {
              key: '2',
              text: '15{時|じ}から{第|だい}1{会議室|かいぎしつ}で{行|おこな}われるICプロジェクトの{報告会|ほうこくかい}',
              meaningVi: 'Buổi báo cáo dự án IC lúc 15 giờ tại Phòng họp số 1.',
              noteVi: 'Sai: Không phải chỉ là buổi báo cáo dự án IC mà là họp chung giữa 2 phòng kiêm báo cáo.',
            },
            {
              key: '3',
              text: '10{時|じ}から{第|だい}3{会議室|かいぎしつ}で{行|おこな}われる{第一営業部|だいいちえいぎょうぶ}・{第二営業部合同会議|だいにえいぎょうぶごうどうかいぎ}',
              meaningVi: 'Cuộc họp chung PKD 1 & 2 lúc 10 giờ tại Phòng họp số 3.',
              noteVi: 'Sai: Giờ và phòng họp vẫn là giờ/phòng cũ.',
            },
            {
              key: '4',
              text: '15{時|じ}から{第|だい}1{会議室|かいぎしつ}で{行|おこな}われる{第一営業部|だいいちえいぎょうぶ}・{第二営業部合同会議|だいにえいぎょうぶごうどうかいぎ}',
              meaningVi: 'Cuộc họp chung PKD 1 & 2 lúc 15 giờ tại Phòng họp số 1.',
              noteVi: 'Đúng: Khớp hoàn toàn với thông tin cuối Email B.',
            },
          ],
        },
        {
          id: 'dokkai-p3-int-ex31-q2',
          number: 2,
          promptJp: '{配布資料|はいふしりょう}の{原稿|げんこう}を{坂田|さかた}さんに{送|おく}る{期限|きげん}はいつか。',
          promptVi: 'Hạn chót gửi bản thảo tài liệu phát cho chị Sakata là khi nào?',
          correctKey: '1',
          evidenceSentenceIds: ['p3int-ex31-p1-s3', 'p3int-ex31-p2-s4'],
          explanationVi:
            'Email A ghi rõ 「6月1日までに、坂田まで原稿をお送りください」 và Email B xác nhận 「配布資料の原稿送付…の期限については変更ありません」. Đáp án 1 (6月1日) chính xác.',
          options: [
            {
              key: '1',
              text: '6{月|がつ}1{日|にち}',
              meaningVi: 'Ngày 1 tháng 6',
              noteVi: 'Đúng: Hạn gửi bản thảo ở A là 6/1 và B xác nhận không đổi.',
            },
            {
              key: '2',
              text: '6{月|がつ}6{日|にち}',
              meaningVi: 'Ngày 6 tháng 6',
              noteVi: 'Sai: 6/6 là hạn chót báo vắng mặt (欠席連絡).',
            },
            {
              key: '3',
              text: '6{月|がつ}7{日|にち}',
              meaningVi: 'Ngày 7 tháng 6',
              noteVi: 'Sai: Không được nhắc đến.',
            },
            {
              key: '4',
              text: '6{月|がつ}8{日|にち}',
              meaningVi: 'Ngày 8 tháng 6',
              noteVi: 'Sai: 6/8 là ngày diễn ra cuộc họp.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 62
    // =========================================================================
    {
      id: 'dokkai-p3-int-p62',
      badge: '練習 62',
      titleVi: 'Hoạt động đọc sách buổi sáng "Asadoku" (A: Báo chí vs B: Báo cáo nhà trường)',
      sourceCitation: 'A: 朝日新聞 2010年10月28日',
      strategyTipJp:
        'Aは{新聞記事|しんぶんきじ}（{全国調査|ぜんこくちょうさ}の{結果|けっか}と{朝読|あさどく}の{歴史|れきし}）、Bは{朝読|あさどく}を{実施|じっし}している{学校|がっこう}からの{報告|ほうこく}である。{問|と}い1は「{朝読|あさどく}とは{何|なに}か」をA・Bから{統合|とうごう}し、{問|と}い2はAとBの{文章|ぶんしょう}の{性格|せいかく}（{調査報告|ちょうさほうこく}か{効果|こうか}・{感想|かんそう}か）を{比較|ひかく}しよう。',
      strategyTipVi:
        'A là bài báo đưa số liệu khảo sát toàn quốc về "Asadoku" (đọc sách buổi sáng); B là báo cáo từ một trường học đang áp dụng từ năm 2002. Hãy phân biệt rõ thông tin chung về "Asadoku" với thông tin riêng của trường B (năm 2002, mục tiêu "đọc lực").',
      keywordsJp: ['{朝読|あさどく}', '4{原則|げんそく}', '{調査|ちょうさ}', '{実施率|じっしりつ}', '{雰囲気|ふんいき}'],
      themeVi: 'Khảo sát toàn quốc và trải nghiệm thực tế tại trường học về phong trào đọc sách buổi sáng (朝読)',
      paragraphs: [
        {
          id: 'p3int-p62-p1',
          sentences: [
            {
              id: 'p3int-p62-p1-s1',
              jp: '27{日|にち}から{秋|あき}の{読書週間|どくしょしゅうかん}が{始|はじ}まったが、{朝|あさ}の{読書|どくしょ}（{朝読|あさどく}）を{学校|がっこう}の{活動|かつどう}に{取|と}り{入|い}れている{小|しょう}・{中|ちゅう}・{高校|こうこう}が{全国|ぜんこく}で2{万|まん}6732{校|こう}にのぼり、{全体|ぜんたい}の72％を{占|し}めていることが、{朝|あさ}の{読書推進協議会|どくしょすいしんきょうぎかい}（{大塚笑子理事長|おおつかえみこりじちょう}）の{調査|ちょうさ}で{分|わ}かった。',
              vi: 'Tuần lễ đọc sách mùa thu đã bắt đầu từ ngày 27, và theo khảo sát của Hội đồng thúc đẩy đọc sách buổi sáng (Chủ tịch Emiko Otsuka), số trường tiểu học, THCS và THPT trên toàn quốc đưa hoạt động đọc sách buổi sáng (Asadoku) vào trường học đã lên tới 26.732 trường, chiếm 72% tổng số trường.',
              roleTag: '【文章 A】Kết quả khảo sát',
            },
            {
              id: 'p3int-p62-p1-s2',
              jp: '{朝|あさ}に{本|ほん}を{読|よ}むと{落|お}ち{着|つ}いた{気持|きも}ちで{一日|いちにち}のスタートが{切|き}れるなど、{効果|こうか}を{実感|じっかん}する{声|こえ}も{広|ひろ}がっているという。',
              vi: 'Người ta cũng cho biết tiếng nói cảm nhận hiệu quả của hoạt động này đang lan rộng, chẳng hạn như đọc sách vào buổi sáng giúp bắt đầu một ngày với tâm trạng bình tĩnh.',
            },
            {
              id: 'p3int-p62-p1-s3',
              jp: '{朝読|あさどく}は「{毎日|まいにち}やる」「みんなでやる」「{好|す}きな{本|ほん}でよい」「ただ{読|よ}むだけ」が4{原則|げんそく}。',
              vi: 'Asadoku có 4 nguyên tắc: "làm mỗi ngày", "mọi người cùng làm", "sách nào yêu thích cũng được", "chỉ đơn thuần là đọc".',
              roleTag: 'A: 4 nguyên tắc',
            },
            {
              id: 'p3int-p62-p1-s4',
              jp: '1988{年|ねん}に{千葉県|ちばけん}の2{人|にん}の{教師|きょうし}が{始|はじ}めたのがきっかけだった。',
              vi: 'Khởi nguồn là do 2 giáo viên ở tỉnh Chiba bắt đầu vào năm 1988.',
              roleTag: 'A: Nguồn gốc (2 giáo viên)',
            },
            {
              id: 'p3int-p62-p1-s5',
              jp: '{同協議会|どうきょうぎかい}は{本|ほん}の{取次会社|とりつぎがいしゃ}トーハンの{協力|きょうりょく}で97{年|ねん}から{実施率|じっしりつ}などを{調|しら}べており、10{月|がつ}25{日現在|にちげんざい}で{小学校|しょうがっこう}と{中学校|ちゅうがっこう}はそれぞれ76％、{高校|こうこう}は42％で{朝読|あさどく}をしていた。',
              vi: 'Hội đồng này với sự hợp tác của công ty phát hành sách Tohan đã khảo sát tỷ lệ thực hiện từ năm 97; tính đến ngày 25/10, tỷ lệ thực hiện Asadoku ở tiểu học và THCS lần lượt là 76%, còn THPT là 42%.',
            },
          ],
        },
        {
          id: 'p3int-p62-p2',
          sentences: [
            {
              id: 'p3int-p62-p2-s1',
              jp: '{本校|ほんこう}では、2002{年|ねん}から{朝読|あさどく}を{始|はじ}めました。',
              vi: 'Tại trường chúng tôi, hoạt động đọc sách buổi sáng đã bắt đầu từ năm 2002.',
              roleTag: '【文章 B】Báo cáo của trường',
            },
            {
              id: 'p3int-p62-p2-s2',
              jp: '{毎朝授業|まいあさじゅぎょう}の{前|まえ}に、{生徒|せいと}は、{床|ゆか}に{座|すわ}るなどいろいろな{姿勢|しせい}で{読書|どくしょ}をしていますが、どんな{姿勢|しせい}でも{静|しず}かに{好|す}きな{本|ほん}が{読|よ}めれば、それでいいと{考|かんが}えています。',
              vi: 'Mỗi sáng trước giờ học, học sinh đọc sách với nhiều tư thế khác nhau như ngồi trên sàn, nhưng chúng tôi nghĩ miễn là các em có thể yên tĩnh đọc cuốn sách mình thích ở bất kỳ tư thế nào thì thế là ổn.',
              roleTag: 'B: Trước giờ học',
            },
            {
              id: 'p3int-p62-p2-s3',
              jp: '「{基礎学力|きそがくりょく}となる“{読|よ}む{力|ちから}”をつけよう」という{目標|もくひょう}で{始|はじ}めた{活動|かつどう}ですが、{始|はじ}めてみると、{教室|きょうしつ}が{落|お}ち{着|つ}いたことに{驚|おどろ}きました。',
              vi: 'Đây là hoạt động được bắt đầu với mục tiêu "rèn luyện “năng lực đọc” làm nền tảng học lực", nhưng khi bắt tay vào làm, chúng tôi đã ngạc nhiên khi thấy lớp học trở nên điềm tĩnh hẳn.',
              roleTag: 'B: Hiệu quả bất ngờ',
            },
            {
              id: 'p3int-p62-p2-s4',
              jp: '{遅刻|ちこく}も{少|すく}なくなり、{毎朝|まいあさ}いい{雰囲気|ふんいき}で{一日|いちにち}を{始|はじ}められるようになりました。',
              vi: 'Việc đi học muộn cũng giảm đi, và mỗi sáng mọi người đều có thể bắt đầu ngày mới trong bầu không khí tốt đẹp.',
            },
            {
              id: 'p3int-p62-p2-s5',
              jp: '{今|いま}では{生徒|せいと}の{中|なか}から「{図書室|としょしつ}の{本|ほん}をもっと{増|ふ}やそう」という{声|こえ}も{上|あ}がっています。',
              vi: 'Giờ đây trong học sinh còn xuất hiện cả ý kiến "hãy tăng thêm sách cho thư viện".',
            },
            {
              id: 'p3int-p62-p2-s6',
              jp: '{一番|いちばん}の{効果|こうか}は、{学校全体|がっこうぜんたい}の{雰囲気|ふんいき}が{良|よ}くなったことだと{言|い}えるかもしれません。',
              vi: 'Có lẽ có thể nói hiệu quả lớn nhất là bầu không khí của toàn trường đã trở nên tốt hơn.',
              roleTag: 'B: Cảm nhận tổng kết',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '文章 A (Báo chí)',
          contentJp: '{全国|ぜんこく}72%が{実施|じっし}（{調査結果|ちょうさけっか}）／ 4{原則|げんそく} ／ 1988{年|ねん}{千葉県|ちばけん}の2{人|にん}の{教師|きょうし}が{始|はじ}めた',
          contentVi: 'Báo cáo kết quả khảo sát (72% toàn quốc, tỷ lệ tiểu học/THCS/THPT) & nguồn gốc năm 1988 do 2 giáo viên bắt đầu.',
          accent: 'neutral',
        },
        {
          label: '文章 B (Nhà trường)',
          contentJp: '2002{年|ねん}開始 ／ {毎朝授業|まいあさじゅぎょう}の{前|まえ} ／ {効果|こうか}（{教室|きょうしつ}が{落|お}ち{着|つ}いた、{遅刻|ちこく}減）と{感想|かんそう}',
          contentVi: 'Kể từ góc độ trường học (bắt đầu năm 2002, đọc trước giờ học), nêu hiệu quả thực tế & cảm nhận.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        'Aは{朝読|あさどく}の{全国的|ぜんこくてき}な{実施状況|じっしじょうきょう}や{歴史|れきし}・4{原則|げんそく}を{報告|ほうこく}する{新聞記事|しんぶんきじ}であり、Bは{実際|じっさい}に{朝読|あさどく}を{行|おこな}っている{学校|がっこう}がその{様子|ようす}や{効果|こうか}・{感想|かんそう}を{述|の}べた{報告文|ほうこくぶん}である。',
      summaryVi:
        'A là bài báo báo cáo số liệu khảo sát toàn quốc, 4 nguyên tắc và nguồn gốc của Asadoku; B là bài viết của một trường học chia sẻ hiệu quả thực tế và cảm nhận khi áp dụng Asadoku.',
      readingTipsVi: [
        'Phân biệt rõ: 「朝読」 nói chung bắt đầu năm 1988 bởi 2 giáo viên tỉnh Chiba (A), còn năm 2002 chỉ là năm trường B bắt đầu áp dụng.',
        'Ở B, câu 「どんな姿勢でも…それでいいと考えています」 là chấp nhận tư thế đọc tự do chứ KHÔNG phải "khuyên (すすめている) đọc bằng nhiều tư thế".',
      ],
      vocabNotes: [
        {
          term: '～にのぼる',
          type: 'grammar',
          meaningVi: 'lên tới con số ~ (chỉ số lượng lớn)',
        },
        {
          term: 'きっかけ',
          type: 'vocab',
          meaningVi: 'cơ duyên, khởi nguồn, động lực',
        },
        {
          term: '取り入れる',
          reading: 'とりいれる',
          type: 'vocab',
          meaningVi: 'đưa vào, tiếp thu, áp dụng',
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
          id: 'dokkai-p3-int-p62-q1',
          number: 1,
          promptJp: '「{朝読|あさどく}」についての{説明|せつめい}で、{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Giải thích nào phù hợp nhất về "Asadoku" (Đọc sách buổi sáng)?',
          correctKey: '1',
          evidenceSentenceIds: ['p3int-p62-p1-s4', 'p3int-p62-p2-s2'],
          explanationVi:
            'Kết hợp B ("毎朝授業の前に…読書をしています") và A ("1988年に千葉県の2人の教師が始めた") ta có đáp án 1 chính xác hoàn toàn.',
          options: [
            {
              key: '1',
              text: '{授業|じゅぎょう}が{始|はじ}まる{前|まえ}の{時間|じかん}に{本|ほん}を{読|よ}むという{活動|かつどう}で、{二人|ふたり}の{教師|きょうし}が{始|はじ}めた。',
              meaningVi: 'Là hoạt động đọc sách vào thời gian trước khi giờ học bắt đầu, do 2 giáo viên khởi xướng.',
              noteVi: 'Đúng: Khớp với B ("授業の前に") và A ("2人の教師が始めた").',
            },
            {
              key: '2',
              text: '「{基礎学力|きそがくりょく}となる“{読|よ}む{力|ちから}”をつけよう」という{活動|かつどう}で、2002{年|ねん}に{始|はじ}まった。',
              meaningVi: 'Là hoạt động nhằm rèn "năng lực đọc" làm nền tảng học lực, bắt đầu năm 2002.',
              noteVi: 'Sai: Năm 2002 chỉ là năm trường B bắt đầu, không phải năm ra đời của Asadoku.',
            },
            {
              key: '3',
              text: '{秋|あき}の{読書週間|どくしょしゅうかん}に{毎年行|まいとしおこな}われる{活動|かつどう}で、{年々取|ねんねんと}り{入|い}れる{学校|がっこう}が{増|ふ}えている。',
              meaningVi: 'Là hoạt động tổ chức hằng năm vào Tuần lễ đọc sách mùa thu...',
              noteVi: 'Sai: 4 nguyên tắc ở A ghi rõ là 「毎日やる」 (làm mỗi ngày), không phải chỉ vào tuần lễ đọc sách.',
            },
            {
              key: '4',
              text: '{毎朝本|まいあさほん}を{読|よ}むという{活動|かつどう}で、いろいろな{姿勢|しせい}で{読|よ}むことをすすめている。',
              meaningVi: 'Là hoạt động đọc sách mỗi sáng, khuyến khích đọc bằng nhiều tư thế khác nhau.',
              noteVi: 'Sai: Trường B chỉ nói "tư thế nào cũng được" chứ không "khuyên (すすめている)".',
            },
          ],
        },
        {
          id: 'dokkai-p3-int-p62-q2',
          number: 2,
          promptJp: '「{朝読|あさどく}」について、AとBにはどのような{内容|ないよう}が{書|か}かれているか。',
          promptVi: 'Về "Asadoku", nội dung gì được viết trong A và B?',
          correctKey: '3',
          evidenceSentenceIds: ['p3int-p62-p1-s1', 'p3int-p62-p1-s5', 'p3int-p62-p2-s3', 'p3int-p62-p2-s6'],
          explanationVi:
            'A đưa ra các con số, tỷ lệ phần trăm từ khảo sát ("調査で分かった", "実施率などを調べており"). B nêu hiệu quả tại trường ("遅刻も少なくなり…") và cảm nhận ("考えています", "言えるかもしれません"). Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: 'AもBも、{朝読|あさどく}に{関|かん}する{調査結果|ちょうさけっか}を{報告|ほうこく}している。',
              meaningVi: 'Cả A và B đều báo cáo kết quả khảo sát về Asadoku.',
              noteVi: 'Sai: B không báo cáo kết quả khảo sát.',
            },
            {
              key: '2',
              text: 'AもBも、{朝読|あさどく}の{効果|こうか}を{紹介|しょうかい}して{感想|かんそう}を{述|の}べている。',
              meaningVi: 'Cả A và B đều giới thiệu hiệu quả và nêu cảm nhận về Asadoku.',
              noteVi: 'Sai: A là bài báo đưa kết quả điều tra khách quan.',
            },
            {
              key: '3',
              text: 'Aは{朝読|あさどく}に{関|かん}する{調査結果|ちょうさけっか}を{報告|ほうこく}し、Bは{朝読|あさどく}の{効果|こうか}と{感想|かんそう}を{述|の}べている。',
              meaningVi: 'A báo cáo kết quả khảo sát về Asadoku, còn B nêu hiệu quả và cảm nhận về Asadoku.',
              noteVi: 'Đúng: Phản ánh chính xác tính chất văn bản của A và B.',
            },
            {
              key: '4',
              text: 'Aは{朝読|あさどく}の{効果|こうか}と{感想|かんそう}を{述|の}べ、Bは{朝読|あさどく}に{関|かん}する{調査結果|ちょうさけっか}を{報告|ほうこく}している。',
              meaningVi: 'A nêu hiệu quả và cảm nhận, còn B báo cáo kết quả khảo sát.',
              noteVi: 'Sai: Đảo ngược nội dung của A và B.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 63
    // =========================================================================
    {
      id: 'dokkai-p3-int-p63',
      badge: '練習 63',
      titleVi: 'Ý nghĩa của việc khen ngợi (A: Tác động lên người được khen vs B: Người khen)',
      sourceCitation: 'A: 内藤誼人『すごい！ホメ方』 / B: 伊東明『ほめる技術、しかる作法』',
      strategyTipJp:
        'AとBはどちらも「ほめること」をテーマにしている。{問|と}い1では「ほめることをすすめているか」「{相手|あいて}を{変|か}えなければならないと{述|の}べているか」を{確認|かくにん}し、{問|と}い2では「ほめる{人|ひと}への{効果|こうか}」か「ほめられる{人|ひと}への{効果|こうか}」かを{見分|みわ}けよう。',
      strategyTipVi:
        'Cả A và B đều khuyên nên khen ngợi, nhưng trọng tâm phân tích hiệu quả khác nhau hoàn toàn: A nói về sức mạnh làm thay đổi "người được khen" (ほめられる人), còn B nói về việc giúp "người đi khen" (ほめる人) mở rộng tầm nhìn và làm phong phú cuộc sống của chính mình.',
      keywordsJp: ['ホメ{言葉|ことば}', '{相手|あいて}の{行動|こうどう}を{変|か}える', '{視野|しや}が{広|ひろ}がる', 'ほめる{体質|たいしつ}', '{豊|ゆた}か'],
      themeVi: 'So sánh 2 góc độ về tác dụng của lời khen: thay đổi người được khen vs làm giàu đời sống người khen',
      paragraphs: [
        {
          id: 'p3int-p63-p1',
          sentences: [
            {
              id: 'p3int-p63-p1-s1',
              jp: '「ホメ{言葉|ことば}って、{本当|ほんとう}に{効果的|こうかてき}なのかな？」と{懐疑的|かいぎてき}な{読者|どくしゃ}がいらっしゃるかもしれません。（{中略|ちゅうりゃく}）',
              vi: 'Có lẽ có những độc giả hoài nghi rằng: "Lời khen liệu có thực sự hiệu quả không nhỉ?". (Lược bớt)',
              roleTag: '【文章 A】Dẫn nhập',
            },
            {
              id: 'p3int-p63-p1-s2',
              jp: 'たしかに{人|ひと}によっては、せっかくホメてあげても、「いやぁ、ホメすぎですよ」「そんなことないですよ」「うぬぼれちゃいますから、もう{勘弁|かんべん}してくださいよ」と{軽|かる}く{流|なが}してしまう{人|ひと}がいないわけではありません。',
              vi: 'Quả thực tùy người, dù có cất công khen thì cũng không phải không có những người gạt nhẹ đi kiểu "Ôi, khen quá lời rồi", "Không có đâu ạ", "Tôi tự cao mất, tha cho tôi đi mà".',
            },
            {
              id: 'p3int-p63-p1-s3',
              jp: 'このように{流|なが}されてしまうと、{私|わたし}たちは、「あれっ、ホメないほうがよかったのかな？」と{心配|しんぱい}になってしまいますが、そんなことはないのです。',
              vi: 'Khi bị gạt đi như thế, chúng ta dễ lo lắng "Ủa, hay là không nên khen thì hơn nhỉ?", nhưng hoàn toàn không phải vậy đâu.',
            },
            {
              id: 'p3int-p63-p1-s4',
              jp: '{相手|あいて}は、もう{間違|まちが}いなく{喜|よろこ}んでおりますから、やめることなく、これからもどんどんホメてあげてください。',
              vi: 'Đối phương chắc chắn là đang rất vui rồi, nên đừng dừng lại mà từ nay về sau hãy cứ khen họ thật nhiều vào.',
              roleTag: 'A: Khuyên nên khen',
            },
            {
              id: 'p3int-p63-p1-s5',
              jp: 'ホメ{言葉|ことば}というのは、ジワジワと{効|き}いてくる{麻酔|ますい}のような{性質|せいしつ}を{持|も}っていて、「{私|わたし}は、ほかの{人|ひと}のお{世辞|せじ}などに{影響|えいきょう}されないぞ」という{人|ひと}でも、{自分|じぶん}でも{気|き}づかないうちに{影響|えいきょう}を{受|う}けてしまうもの。',
              vi: 'Lời khen mang tính chất giống như thuốc tê ngấm dần dần; ngay cả người tự nhủ "Tôi sẽ không bị ảnh hưởng bởi lời tâng bốc của người khác đâu" thì cũng sẽ bị tác động lúc nào không hay.',
            },
            {
              id: 'p3int-p63-p1-s6',
              jp: 'ホメ{言葉|ことば}は、まさに{無意識的|むいしきてき}に{働|はたら}いて、{相手|あいて}の{行動|こうどう}を{変|か}えさせてしまうほどの{力|ちから}を{持|も}っているのです。',
              vi: 'Lời khen thực sự tác động một cách vô thức và mang sức mạnh lớn đến mức làm thay đổi hành động của đối phương.',
              roleTag: 'A: Hiệu quả lên người được khen',
            },
          ],
        },
        {
          id: 'p3int-p63-p2',
          sentences: [
            {
              id: 'p3int-p63-p2-s1',
              jp: '{古代|こだい}ローマの{英雄|えいゆう}カエサルは「{人|ひと}は{見|み}たいと{欲|ほっ}するものしか{見|み}ようとしない」と{言|い}ったというが、{通常|つうじょう}、{人|ひと}は{自分|じぶん}が{興味関心|きょうみかんしん}のあることについてしか{目|め}を{向|む}けようとしない。',
              vi: 'Nghe nói anh hùng La Mã cổ đại Caesar từng nói "Con người chỉ muốn nhìn những thứ mình khao khát được thấy"; thông thường, con người cũng chỉ hướng mắt về những điều bản thân có hứng thú và quan tâm.',
              roleTag: '【文章 B】Dẫn nhập',
            },
            {
              id: 'p3int-p63-p2-s2',
              jp: 'けれども「ほめる」という{意識|いしき}を{持|も}って{人|ひと}を{観察|かんさつ}しているうちに{視野|しや}が{広|ひろ}がっていき、これまで{気|き}がついていなかったその{人|ひと}の{魅力|みりょく}や{長所|ちょうしょ}が{見|み}えるようになってくる。',
              vi: 'Thế nhưng, trong lúc quan sát người khác với ý thức "tìm điểm để khen", tầm nhìn của ta sẽ mở rộng ra, và ta bắt đầu nhìn thấy những nét quyến rũ cùng ưu điểm của người đó mà trước giờ chưa từng nhận ra.',
            },
            {
              id: 'p3int-p63-p2-s3',
              jp: 'ほかの{人|ひと}は{見|み}えていないその{人|ひと}の{魅力|みりょく}に、{自分|じぶん}だけが{気|き}づくといったことも{可能|かのう}になるのだ。',
              vi: 'Thậm chí ta còn có thể một mình nhận ra sức hút ở người đó mà những người khác không hề thấy.',
            },
            {
              id: 'p3int-p63-p2-s4',
              jp: 'ほめることが{上手|じょうず}な{人|ひと}は、それだけ{人|ひと}や{世界|せかい}の{美|うつく}しいところ、{素敵|すてき}なところを{見|み}つけ{出|だ}すのがうまいということだ。',
              vi: 'Người giỏi khen ngợi chính là người giỏi tìm ra những điểm đẹp đẽ, tuyệt vời của con người và thế giới xung quanh.',
            },
            {
              id: 'p3int-p63-p2-s5',
              jp: 'つまり{自分|じぶん}を「ほめる{体質|たいしつ}」に{変|か}えることは、{人|ひと}を{幸|しあわ}せにするだけでなく、{自分自身|じぶんじしん}の{人生|じんせい}を{豊|ゆた}かで{彩|いろど}りあるものにすることにもつながるのである。',
              vi: 'Nói cách khác, việc biến bản thân thành "người có thói quen khen ngợi" không chỉ làm người khác hạnh phúc mà còn giúp cuộc đời của chính bản thân mình trở nên phong phú và rực rỡ sắc màu hơn.',
              roleTag: 'B: Hiệu quả lên người đi khen',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '文章 A (Nội dung)',
          contentJp: 'どんどんホメてあげてください → {相手|あいて}の{行動|こうどう}を{変|か}えさせてしまうほどの{力|ちから}（{ほめられる人|ひと}への{効果|こうか}）',
          contentVi: 'Khuyên cứ khen thật nhiều → Nhấn mạnh tác động lên "người được khen" (thay đổi hành động của đối phương).',
          accent: 'neutral',
        },
        {
          label: '文章 B (Nội dung)',
          contentJp: '「ほめる{体質|たいしつ}」に{変|か}える → {自分自身|じぶんじしん}の{人生|じんせい}を{豊|ゆた}かにする（{ほめる人|ひと}への{効果|こうか}）',
          contentVi: 'Khuyên rèn "tố chất hay khen" → Nhấn mạnh tác động lên "người khen" (tầm nhìn rộng, đời sống phong phú).',
          accent: 'contrast',
        },
      ],
      summaryJp:
        'AもBも「ほめること」をすすめているが、Aはほめ{言葉|ことば}が「ほめられる{人|ひと}」の{行動|こうどう}を{変|か}える{効果|こうか}を、Bはほめることが「ほめる{人|ひと}」{自身|じしん}の{視野|しや}や{人生|じんせい}を{豊|ゆた}かにする{効果|こうか}を{主張|しゅちょう}している。',
      summaryVi:
        'Cả A và B đều ủng hộ việc khen ngợi, nhưng A tập trung vào tác dụng đối với "người được khen" (làm thay đổi hành động), còn B tập trung vào tác dụng đối với "người khen" (mở rộng tầm nhìn và làm phong phú cuộc sống bản thân).',
      readingTipsVi: [
        'Cẩn thận bẫy 「〜なければならない」 (phải làm gì): A chỉ nói lời khen có sức mạnh làm thay đổi hành động đối phương ("変えさせてしまうほどの力を持っている"), chứ KHÔNG nói "phải khen để thay đổi đối phương".',
        'Khi so sánh 2 bài cùng chủ đề tích cực, hãy luôn tự hỏi: tác giả đang nói lợi ích cho AI?',
      ],
      vocabNotes: [
        {
          term: '懐疑的',
          reading: 'かいぎてき',
          type: 'vocab',
          meaningVi: 'hoài nghi, nghi ngờ',
        },
        {
          term: 'うぬぼれる',
          type: 'vocab',
          meaningVi: 'tự phụ, tự mãn, kiêu ngạo',
        },
        {
          term: '勘弁する',
          reading: 'かんべんする',
          type: 'vocab',
          meaningVi: 'tha thứ, bỏ qua (thường dùng kiểu: もう勘弁して = tha cho tôi đi)',
        },
        {
          term: '体質',
          reading: 'たいしつ',
          type: 'vocab',
          meaningVi: 'tố chất, thể chất, thói quen cố hữu',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-int-p63-q1',
          number: 1,
          promptJp: 'AとBは「ほめること」についてどのように{考|かんが}えているか。',
          promptVi: 'A và B suy nghĩ như thế nào về "việc khen ngợi"?',
          correctKey: '1',
          evidenceSentenceIds: ['p3int-p63-p1-s4', 'p3int-p63-p2-s5'],
          explanationVi:
            'Cả A ("これからもどんどんホメてあげてください") và B ("自分を「ほめる体質」に変えることは…人生を豊かで彩りあるものにすることにもつながる") đều xem khen ngợi là điều tốt và khuyến khích làm. Các đáp án 2, 3, 4 đều chứa bẫy "ほめることで相手を変えなければならない" (phải thay đổi đối phương) — không hề có trong cả A lẫn B.',
          options: [
            {
              key: '1',
              text: 'AもBも、ほめることは{良|よ}いことだと{考|かんが}え、ほめることをすすめている。',
              meaningVi: 'Cả A và B đều cho rằng khen ngợi là điều tốt và khuyên nên khen.',
              noteVi: 'Đúng: Khớp hoàn toàn với thái độ của cả 2 bài.',
            },
            {
              key: '2',
              text: 'Aは、ほめることを{無条件|むじょうけん}にすすめているのに{対|たい}し、Bは、ほめることで{相手|あいて}を{変|か}えなければならないと{述|の}べている。',
              meaningVi: 'A khuyên khen vô điều kiện, còn B nói phải thay đổi đối phương bằng lời khen.',
              noteVi: 'Sai: B không nói phải thay đổi đối phương.',
            },
            {
              key: '3',
              text: 'Aは、ほめることで{相手|あいて}を{変|か}えなければならないと{述|の}べているのに{対|たい}し、Bはほめることを{無条件|むじょうけん}にすすめている。',
              meaningVi: 'A nói phải thay đổi đối phương bằng lời khen, còn B khuyên khen vô điều kiện.',
              noteVi: 'Sai: A nói lời khen có sức mạnh làm thay đổi đối phương, không nói "phải".',
            },
            {
              key: '4',
              text: 'AもBも、ほめることは{良|よ}いことだが、ほめることで{相手|あいて}を{変|か}えなければならないと{述|の}べている。',
              meaningVi: 'Cả A và B đều nói khen ngợi là tốt nhưng phải thay đổi đối phương.',
              noteVi: 'Sai: Cả hai bài đều không nói phải thay đổi đối phương.',
            },
          ],
        },
        {
          id: 'dokkai-p3-int-p63-q2',
          number: 2,
          promptJp: 'AとBは「ほめること」について、どのようなことを{主張|しゅちょう}しているか。',
          promptVi: 'Về "việc khen ngợi", A và B chủ trương điều gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p3int-p63-p1-s6', 'p3int-p63-p2-s5'],
          explanationVi:
            'A nêu tác dụng làm thay đổi hành động của đối phương ("ほめられる人"). B nêu tác dụng giúp người khen ("ほめる人") mở rộng tầm nhìn và làm giàu cuộc sống bản thân. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: 'Aは「ほめる{人|ひと}」に{及|およ}ぼす{効果|こうか}について、Bは「ほめられる{人|ひと}」に{及|およ}ぼす{効果|こうか}について{述|の}べている。',
              meaningVi: 'A nói về hiệu quả lên "người khen", B nói về hiệu quả lên "người được khen".',
              noteVi: 'Sai: Bị đảo ngược hoàn toàn.',
            },
            {
              key: '2',
              text: 'Aは「ほめられる{人|ひと}」に{及|およ}ぼす{効果|こうか}について、Bは「ほめる{人|ひと}」に{及|およ}ぼす{効果|こうか}について{述|の}べている。',
              meaningVi: 'A nói về hiệu quả lên "người được khen", B nói về hiệu quả lên "người khen".',
              noteVi: 'Đúng: Phản ánh chính xác đối tượng hưởng lợi mà mỗi tác giả nhấn mạnh.',
            },
            {
              key: '3',
              text: 'AもBも「ほめる{人|ひと}」に{及|およ}ぼす{効果|こうか}について{述|の}べている。',
              meaningVi: 'Cả A và B đều nói về hiệu quả lên "người khen".',
              noteVi: 'Sai: A nói về hiệu quả lên đối phương (người được khen).',
            },
            {
              key: '4',
              text: 'AもBも「ほめられる{人|ひと}」に{及|およ}ぼす{効果|こうか}について{述|の}べている。',
              meaningVi: 'Cả A và B đều nói về hiệu quả lên "người được khen".',
              noteVi: 'Sai: B trọng tâm là hiệu quả lên chính bản thân người khen.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 64
    // =========================================================================
    {
      id: 'dokkai-p3-int-p64',
      badge: '練習 64',
      titleVi: 'Chuỗi 3 email hẹn đi ăn tối của Yamada và Maria (A, B, C)',
      strategyTipJp:
        'A・B・Cの3{通|つう}はすべて{山田|やまだ}さんからマリアさんへのメールである。{問|と}い1はAの{前半|ぜんはん}（{山田|やまだ}さんの{近況|きんきょう}）、{問|と}い2はA→B→Cと{話|はなし}がどう{変|か}わって「{最終的|さいしゅうてき}に{曜日|ようび}・{場所|ばしょ}・{予約者|よやくしゃ}」がどう決まったかを追おう。',
      strategyTipVi:
        'Cả 3 email đều do Yamada gửi Maria (tiếp nối qua các Re:). Với câu 2, hãy lần theo dòng thời gian A (đề xuất thứ 5 hoặc 6) → B (chốt thứ 5, định đặt quán Aroro) → C (Aroro hết chỗ, nhờ Maria tìm quán khác đặt giúp).',
      keywordsJp: ['{新|あたら}しい{部署|ぶしょ}', '{配属|はいぞく}', '{木曜日|もくようび}', 'アローロ', '{予約|よやく}'],
      themeVi: 'Theo dõi diễn biến tình hình công việc và lịch hẹn ăn tối qua 3 email liên tiếp',
      paragraphs: [
        {
          id: 'p3int-p64-p1',
          sentences: [
            {
              id: 'p3int-p64-p1-s1',
              jp: '【A】{件名|けんめい}：{山田|やまだ}です ／ マリアさん お{久|ひさ}しぶりです。お{元気|げんき}ですか。',
              vi: '【Email A】Tiêu đề: Yamada đây / Chào Maria, lâu rồi không gặp. Bạn khỏe không?',
              roleTag: '【Email A】Hỏi thăm',
            },
            {
              id: 'p3int-p64-p1-s2',
              jp: '{新|あたら}しい{会社|かいしゃ}に{入|はい}って3か{月|げつ}ですね。{仕事|しごと}にはもう{慣|な}れましたか。',
              vi: 'Bạn vào công ty mới được 3 tháng rồi nhỉ. Đã quen với công việc chưa?',
            },
            {
              id: 'p3int-p64-p1-s3',
              jp: '{僕|ぼく}もこの4{月|がつ}から、{新|あたら}しい{部署|ぶしょ}に{配属|はいぞく}されました。',
              vi: 'Tôi cũng từ tháng 4 này được điều chuyển sang bộ phận mới.',
              roleTag: 'A: Tình hình Yamada',
            },
            {
              id: 'p3int-p64-p1-s4',
              jp: '{前|まえ}の{仕事|しごと}はデスクワークばかりで、{一時|いちじ}は{辞|や}めようかと{思|おも}ったほどでしたが、{今|いま}はお{客|きゃく}さんと{話|はな}す{機会|きかい}も{多|おお}く、とてもやりがいがあります。',
              vi: 'Công việc trước đây toàn làm bàn giấy nên có lúc tôi từng nghĩ hay là nghỉ việc, nhưng bây giờ có nhiều cơ hội trò chuyện với khách hàng nên thấy rất có ý nghĩa.',
            },
            {
              id: 'p3int-p64-p1-s5',
              jp: 'お{客|きゃく}さんとのやり{取|と}りは{緊張|きんちょう}しますが、こちらの{仕事|しごと}のほうが{僕|ぼく}には{合|あ}っているような{気|き}がします。',
              vi: 'Giao tiếp với khách hàng tuy căng thẳng nhưng tôi cảm thấy công việc này hợp với mình hơn.',
            },
            {
              id: 'p3int-p64-p1-s6',
              jp: 'さて、{来週|らいしゅう}なのですが、そちらに1{週間出張|しゅうかんしゅっちょう}することになりました。',
              vi: 'Nhân tiện, tuần tới tôi có lịch đi công tác sang chỗ bạn 1 tuần.',
            },
            {
              id: 'p3int-p64-p1-s7',
              jp: '{木曜日|もくようび}か{金曜日|きんようび}の{夜|よる}、{時間|じかん}が{取|と}れませんか。どちらでも{構|かま}いません。',
              vi: 'Tối thứ Năm hoặc thứ Sáu bạn có thu xếp được thời gian không? Ngày nào cũng được.',
            },
            {
              id: 'p3int-p64-p1-s8',
              jp: 'もしよければ、{食事|しょくじ}でもどうですか。{久|ひさ}しぶりにいろいろ{話|はな}しましょう。では、{都合|つごう}を{知|し}らせてください。{山田|やまだ}',
              vi: 'Nếu được thì đi ăn một bữa nhé. Lâu rồi không gặp, chúng ta cùng trò chuyện nhé. Vậy báo cho mình biết lịch của bạn nha. Yamada',
            },
          ],
        },
        {
          id: 'p3int-p64-p2',
          sentences: [
            {
              id: 'p3int-p64-p2-s1',
              jp: '【B】{件名|けんめい}：Re: Re: {山田|やまだ}です ／ マリアさん {早速|さっそく}のお{返事|へんじ}ありがとうございます。',
              vi: '【Email B】Tiêu đề: Re: Re: Yamada đây / Maria, cảm ơn bạn đã trả lời nhanh chóng.',
              roleTag: '【Email B】Chốt thứ Năm',
            },
            {
              id: 'p3int-p64-p2-s2',
              jp: 'では、{木曜日|もくようび}にしましょう。',
              vi: 'Vậy mình chốt thứ Năm nhé.',
            },
            {
              id: 'p3int-p64-p2-s3',
              jp: '{以前|いぜん}マリアさんと{一緒|いっしょ}に{行|い}ったレストラン「アローロ」でいいですか。おいしかったので、また{是非|ぜひ}{行|い}きたいと{思|おも}っていました。',
              vi: 'Nhà hàng "Aroro" mà trước đây mình từng đi cùng Maria được không? Vì đồ ăn ngon nên mình rất muốn đi lại lần nữa.',
            },
            {
              id: 'p3int-p64-p2-s4',
              jp: '17{時|じ}45{分|ふん}ごろ、レストランで{会|あ}いましょう。{予約|よやく}しておきます。{山田|やまだ}',
              vi: 'Khoảng 17:45 mình gặp nhau ở nhà hàng nhé. Để mình đặt bàn trước. Yamada',
            },
          ],
        },
        {
          id: 'p3int-p64-p3',
          sentences: [
            {
              id: 'p3int-p64-p3-s1',
              jp: '【C】{件名|けんめい}：Re: Re: Re: Re: {山田|やまだ}です ／ マリアさん レストランに{電話|でんわ}をしましたが、{予約|よやく}がいっぱいで{取|と}れませんでした。',
              vi: '【Email C】Tiêu đề: Re: Re: Re: Re: Yamada đây / Maria ơi, mình đã gọi điện đến nhà hàng nhưng kín chỗ rồi nên không đặt được.',
              roleTag: '【Email C】Thay đổi kế hoạch',
            },
            {
              id: 'p3int-p64-p3-s2',
              jp: '{最近|さいきん}の{東京|とうきょう}のことはよく{知|し}らないので、どこかいいレストランを{予約|よやく}してもらってもいいですか。よろしくお願いします。{山田|やまだ}',
              vi: 'Dạo này mình không rành tình hình ở Tokyo lắm nên nhờ bạn đặt giúp một nhà hàng nào đó ngon ngon được không? Nhờ bạn nhé. Yamada',
              roleTag: 'C: Nhờ Maria đặt bàn',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'Email A (Khởi đầu)',
          contentJp: '{山田|やまだ}：{新|あたら}しい{部署|ぶしょ}に{配属|はいぞく} ／ {木|もく}・{金|きん}の{夜|よる}で{食事|しょくじ}の{打診|だしん}',
          contentVi: 'Yamada chuyển sang bộ phận mới (cùng công ty) / Hẹn ăn tối thứ 5 hoặc thứ 6.',
          accent: 'neutral',
        },
        {
          label: 'Email B (Chốt ngày)',
          contentJp: '{木曜日|もくようび}に{決定|けってい} ／ レストラン「アローロ」を{予約|よやく}する{予定|よてい}',
          contentVi: 'Chốt ngày thứ Năm / Dự định đặt nhà hàng Aroro.',
          accent: 'neutral',
        },
        {
          label: 'Email C (Chốt hành động)',
          contentJp: 'アローロは{予約|よやく}いっぱい → マリアに「{木曜日|もくようび}の{別|べつ}のいいレストランの{予約|よやく}」を{依頼|いらい}',
          contentVi: 'Aroro hết chỗ → Maria cần tìm nhà hàng khác, đặt cho thứ Năm và báo lại cho Yamada.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{山田|やまだ}さんは{同|おな}じ{会社|かいしゃ}の{新|あたら}しい{部署|ぶしょ}に{移|うつ}り、{充実|じゅうじつ}した{仕事|しごと}をしている。{木曜日|もくようび}の{食事|しょくじ}は「アローロ」の{予約|よやく}が{取|と}れなかったため、マリアさんが{別|べつ}のいいレストランを{探|さが}して{木曜日|もくようび}に{予約|よやく}し、{山田|やまだ}さんに{知|し}らせる{必要|ひつよう}がある。',
      summaryVi:
        'Yamada đã chuyển sang bộ phận mới trong cùng công ty. Vì nhà hàng Aroro kín chỗ vào thứ Năm nên Maria cần tìm một nhà hàng khác ngon để đặt bàn cho thứ Năm và báo lại cho Yamada.',
      readingTipsVi: [
        'Cẩn thận câu A: 「新しい会社に入って3か月ですね」 là Yamada hỏi Maria, không phải nói về bản thân Yamada!',
        'Chuỗi email Re: Re: yêu cầu ghép thông tin cuối cùng: ngày đã chốt ở B (木曜日) không bị hủy ở C, chỉ có địa điểm và người đặt bàn thay đổi.',
      ],
      vocabNotes: [
        {
          term: '配属される',
          reading: 'はいぞくされる',
          type: 'vocab',
          meaningVi: 'được phân công, điều chuyển về (bộ phận nào đó)',
        },
        {
          term: 'やりがいがある',
          type: 'expression',
          meaningVi: 'đáng làm, có ý nghĩa, tạo động lực',
        },
        {
          term: '都合',
          reading: 'つごう',
          type: 'vocab',
          meaningVi: 'sự thuận tiện, lịch trình cá nhân',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-int-p64-q1',
          number: 1,
          promptJp: '{山田|やまだ}さんの{最近|さいきん}の{様子|ようす}は{次|つぎ}のうちどれか。',
          promptVi: 'Tình hình gần đây của anh Yamada là phương án nào sau đây?',
          correctKey: '3',
          evidenceSentenceIds: ['p3int-p64-p1-s3', 'p3int-p64-p1-s4', 'p3int-p64-p1-s5'],
          explanationVi:
            'Yamada viết 「僕もこの4月から、新しい部署に配属されました」 (tôi cũng được điều chuyển sang bộ phận mới) và thấy công việc mới 「とてもやりがいがあります」「僕には合っている」. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{新|あたら}しい{会社|かいしゃ}に{移|うつ}った。',
              meaningVi: 'Đã chuyển sang công ty mới.',
              noteVi: 'Sai: Người vào công ty mới là Maria, không phải Yamada.',
            },
            {
              key: '2',
              text: '{今|いま}までと{同|おな}じ{仕事|しごと}をしている。',
              meaningVi: 'Vẫn làm công việc giống trước đây.',
              noteVi: 'Sai: Trước đây làm bàn giấy, nay giao tiếp nhiều với khách hàng.',
            },
            {
              key: '3',
              text: '{同|おな}じ{会社|かいしゃ}の{新|あたら}しい{部署|ぶしょ}に{移|うつ}った。',
              meaningVi: 'Đã chuyển sang bộ phận mới trong cùng công ty.',
              noteVi: 'Đúng: Khớp với 「新しい部署に配属されました」.',
            },
            {
              key: '4',
              text: '{新|あたら}しい{部署|ぶしょ}に{移|うつ}ったが、{辞|や}めようと{思|おも}っている。',
              meaningVi: 'Đã chuyển sang bộ phận mới nhưng đang định nghỉ việc.',
              noteVi: 'Sai: Định nghỉ việc là chuyện ở công việc trước đây ("一時は辞めようかと思ったほどでしたが").',
            },
          ],
        },
        {
          id: 'dokkai-p3-int-p64-q2',
          number: 2,
          promptJp: 'マリアさんがすることは{何|なに}か。',
          promptVi: 'Việc chị Maria cần làm là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3int-p64-p2-s2', 'p3int-p64-p3-s1', 'p3int-p64-p3-s2'],
          explanationVi:
            'B chốt gặp vào thứ Năm (木曜日). C báo Aroro kín chỗ và nhờ Maria 「どこかいいレストランを予約してもらってもいいですか」. Vậy Maria cần tìm nhà hàng ngon, đặt cho thứ Năm và báo lại cho Yamada. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{木曜日|もくようび}の17{時|じ}45{分頃|ふんごろ}アローロに{行|い}く。',
              meaningVi: 'Đến nhà hàng Aroro lúc khoảng 17:45 thứ Năm.',
              noteVi: 'Sai: Aroro không đặt được chỗ nên không đi Aroro.',
            },
            {
              key: '2',
              text: '{金曜日|きんようび}に{空|あ}いているレストランを{探|さが}して{予約|よやく}し、{山田|やまだ}さんに{知|し}らせる。',
              meaningVi: 'Tìm và đặt nhà hàng còn trống vào thứ Sáu rồi báo cho Yamada.',
              noteVi: 'Sai: Ngày hẹn đã chốt là thứ Năm (木曜日), không phải thứ Sáu.',
            },
            {
              key: '3',
              text: '{山田|やまだ}さんが{金曜日|きんようび}のレストランの{予約|よやく}をしてくれるので、{連絡|れんらく}を{待|ま}つ。',
              meaningVi: 'Đợi liên lạc vì Yamada sẽ đặt nhà hàng vào thứ Sáu.',
              noteVi: 'Sai: Sai cả thứ (thứ Sáu) lẫn người đặt (Maria mới là người đặt).',
            },
            {
              key: '4',
              text: 'いいレストランを{探|さが}して、{木曜日|もくようび}の{予約|よやく}をし、{山田|やまだ}さんに{知|し}らせる。',
              meaningVi: 'Tìm một nhà hàng ngon, đặt bàn cho thứ Năm và báo cho anh Yamada.',
              noteVi: 'Đúng: Tổng hợp chính xác từ Email B và Email C.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 65
    // =========================================================================
    {
      id: 'dokkai-p3-int-p65',
      badge: '練習 65',
      titleVi: 'Email xử lý sự cố chậm giao hàng giữa 2 công ty (A vs B)',
      strategyTipJp:
        'Aはイダ{機械工業|きかいこうぎょう}のクォンさんからトーホー{部品工業|ぶひんこうぎょう}の{田村|たむら}さんへのメール、Bは{田村|たむら}さんの{上司|じょうし}（{山田部長|やまだぶちょう}）からクォンさんへのメールである。{誰|だれ}が{誰|だれ}に{何|なに}を{伝|つた}えているか、そして{納期遅|のうきおく}れの{原因|げんいん}が{誰|だれ}の{責任|せきにん}かに{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Email A là khách hàng (anh Kwon, Ida Machine) gửi nhắc nhở vì chưa nhận được hàng EW2000-B và yêu cầu kiểm tra, liên hệ gấp. Email B là sếp của Tamura (Trưởng phòng Yamada, Toho Parts) xin lỗi, giải thích nguyên nhân (liên lạc kỳ hạn với bên vận chuyển không đầy đủ — lỗi sơ suất của phía Toho Parts) và hẹn đến xin lỗi trực tiếp.',
      keywordsJp: ['{納期|のうき}', 'EW2000-B', '{至急|しきゅう}ご{確認|かくにん}', '{運送会社|うんそうがいしゃ}', '{不手際|ふてぎわ}'],
      themeVi: 'Trao đổi email thương mại xử lý sự cố chậm tiến độ giao linh kiện EW2000-B',
      paragraphs: [
        {
          id: 'p3int-p65-p1',
          sentences: [
            {
              id: 'p3int-p65-p1-s1',
              jp: '【A】{日時|にちじ}：2012{年|ねん}11{月|がつ}10{日|にち} 19:20:54 ／ トーホー{部品工業株式会社|ぶひんこうぎょうかぶしきがいしゃ} {田村明様|たむらあきらさま}',
              vi: '【Email A】Thời gian: 10/11/2012 19:20:54 / Kính gửi anh Akira Tamura — Công ty Cổ phần Công nghiệp Linh kiện Toho',
              roleTag: '【Email A】Từ khách hàng',
            },
            {
              id: 'p3int-p65-p1-s2',
              jp: 'いつもお{世話|せわ}になっております。',
              vi: 'Chúng tôi luôn cảm ơn sự hỗ trợ của quý công ty.',
            },
            {
              id: 'p3int-p65-p1-s3',
              jp: '{早速|さっそく}ですが、{本日|ほんじつ}（10{日|にち}）17{時|じ}までに{納|おさ}めていただく{予定|よてい}のEW2000-B、3000{個|こ}ですが、{現在|げんざい}19{時|じ}を{過|す}ぎた{時点|じてん}でまだ{届|とど}いておりません。',
              vi: 'Tôi xin vào thẳng vấn đề: 3.000 sản phẩm EW2000-B dự kiến được giao trước 17:00 hôm nay (ngày 10), nhưng hiện tại đã quá 19:00 mà vẫn chưa tới nơi.',
            },
            {
              id: 'p3int-p65-p1-s4',
              jp: '{至急|しきゅう}ご{確認|かくにん}いただけますでしょうか。',
              vi: 'Anh có thể kiểm tra gấp giúp tôi được không ạ?',
              roleTag: 'A: Yêu cầu kiểm tra',
            },
            {
              id: 'p3int-p65-p1-s5',
              jp: '{当方|とうほう}では、{取|と}り{付|つ}け{作業|さぎょう}の{日程|にってい}が{厳|きび}しいため、{遅|おそ}くとも{明日|あす}（11{日|にち}）17{時|じ}までには{納品|のうひん}していただきたく{思|おも}っています。',
              vi: 'Vì lịch trình công việc lắp đặt bên chúng tôi rất gấp, nên muộn nhất là trước 17:00 ngày mai (ngày 11) kính mong bên anh giao hàng giúp.',
            },
            {
              id: 'p3int-p65-p1-s6',
              jp: '{先|さき}ほど{第|だい}3{営業部|えいぎょうぶ}と{田村様|たむらさま}の{携帯|けいたい}に{何度|なんど}かお{電話|でんわ}さし{上|あ}げましたが、どちらも{留守番電話|るすばんでんわ}になっておりました。',
              vi: 'Lúc nãy tôi đã gọi điện mấy lần vào Phòng Kinh doanh 3 và điện thoại di động của anh Tamura nhưng cả hai đều chuyển sang hộp thư thoại.',
            },
            {
              id: 'p3int-p65-p1-s7',
              jp: 'お{忙|いそが}しいところ{申|もう}し{訳|わけ}ありませんが、{至急|しきゅう}ご{確認|かくにん}の{上|うえ}、ご{連絡|れんらく}いただきますようお{願|ねが}い{申|もう}し{上|あ}げます。 ／ {株式会社|かぶしきがいしゃ}イダ{機械工業|きかいこうぎょう} {生産管理課|せいさんかんりか} クォン・ヒョンス',
              vi: 'Xin lỗi vì làm phiền lúc anh đang bận, nhưng kính mong anh kiểm tra gấp và liên hệ lại cho tôi. / Kwon Hyun-soo — Phòng Quản lý Sản xuất, Công ty Cổ phần Công nghiệp Máy móc Ida.',
              roleTag: 'A: Yêu cầu liên hệ lại',
            },
          ],
        },
        {
          id: 'p3int-p65-p2',
          sentences: [
            {
              id: 'p3int-p65-p2-s1',
              jp: '【B】{日時|にちじ}：2012{年|ねん}11{月|がつ}11{日|にち} 10:56:53 ／ {株式会社|かぶしきがいしゃ}イダ{機械工業|きかいこうぎょう} {生産管理課|せいさんかんりか} クォン・ヒョンス{様|さま}',
              vi: '【Email B】Thời gian: 11/11/2012 10:56:53 / Kính gửi anh Kwon Hyun-soo — Phòng Quản lý Sản xuất, Công ty Cổ phần Công nghiệp Máy móc Ida',
              roleTag: '【Email B】Từ nhà cung cấp',
            },
            {
              id: 'p3int-p65-p2-s2',
              jp: 'いつもお{世話|せわ}になっております。この{度|たび}は、{納期|のうき}の{件|けん}で{大変|たいへん}ご{迷惑|めいわく}をおかけしております。',
              vi: 'Chúng tôi luôn cảm ơn sự hợp tác của quý công ty. Lần này chúng tôi thành thật xin lỗi vì đã gây phiền hà lớn trong vấn đề thời hạn giao hàng.',
            },
            {
              id: 'p3int-p65-p2-s3',
              jp: '{先|さき}ほど{田村|たむら}がお{電話|でんわ}でお{伝|つた}えしましたが、EW2000-B、3000{個|こ}は{本日|ほんじつ}（11{日|にち}）15{時|じ}までに{必|かなら}ずお{届|とど}けいたします。',
              vi: 'Như lúc nãy Tamura đã trao đổi qua điện thoại, 3.000 sản phẩm EW2000-B nhất định sẽ được giao tới trước 15:00 hôm nay (ngày 11).',
            },
            {
              id: 'p3int-p65-p2-s4',
              jp: 'すでに{田村|たむら}が{現物|げんぶつ}を{持|も}って{御社|おんしゃ}に{向|む}かいましたので、お{受|う}け{取|と}りくださいますようお{願|ねが}いいたします。',
              vi: 'Tamura đã mang hàng thật lên đường sang quý công ty rồi, nên kính mong anh nhận hàng giúp.',
            },
            {
              id: 'p3int-p65-p2-s5',
              jp: 'その{後|ご}、{原因|げんいん}を{確認|かくにん}いたしましたところ、{運送会社|うんそうがいしゃ}への{納期|のうき}の{連絡|れんらく}が{不十分|ふじゅうぶん}だったということがわかりました。',
              vi: 'Sau đó, khi kiểm tra nguyên nhân, chúng tôi phát hiện việc thông báo thời hạn giao hàng cho công ty vận chuyển đã không được đầy đủ.',
              roleTag: 'B: Nguyên nhân sự cố',
            },
            {
              id: 'p3int-p65-p2-s6',
              jp: '{私|わたくし}どもの{不手際|ふてぎわ}で、このような{事態|じたい}となりましたことを{心|こころ}からお{詫|わ}び{申|もう}し{上|あ}げます。',
              vi: 'Chúng tôi xin chân thành tạ lỗi vì sự sơ suất của mình đã dẫn đến tình huống như thế này.',
              roleTag: 'B: Xin lỗi',
            },
            {
              id: 'p3int-p65-p2-s7',
              jp: '{今後|こんご}このようなことが{起|お}こらないよう{万全|ばんぜん}を{期|き}す{所存|しょぞん}でございます。',
              vi: 'Chúng tôi xin cam kết sẽ chuẩn bị chu toàn để không xảy ra sự việc như thế này trong tương lai.',
            },
            {
              id: 'p3int-p65-p2-s8',
              jp: '{後日改|ごじつあらた}まして、お{詫|わ}びに{伺|うかが}わせていただきます。{何|なに}とぞよろしくお{願|ねが}い{申|もう}し{上|あ}げます。 ／ トーホー{部品工業株式会社|ぶひんこうぎょうかぶしきがいしゃ} {第|だい}3{営業部|えいぎょうぶ} {山田弘|やまだひろし}',
              vi: 'Một ngày khác sau đây, tôi xin phép trực tiếp đến quý công ty để tạ lỗi. Rất mong nhận được sự thông cảm. / Hiroshi Yamada — Phòng Kinh doanh 3, Công ty Cổ phần Công nghiệp Linh kiện Toho.',
              roleTag: 'B: Hẹn đến xin lỗi',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'Email A (クォン → 田村)',
          contentJp: 'EW2000-Bが{納期|のうき}を{過|す}ぎても{届|とど}いていない → {至急確認|しきゅうかくにん}し、{連絡|れんらく}してほしい',
          contentVi: 'Hàng chưa giao dù quá hạn → Yêu cầu kiểm tra gấp và liên hệ lại.',
          accent: 'neutral',
        },
        {
          label: 'Email B (山田部長 → クォン)',
          contentJp: '{運送会社|うんそうがいしゃ}への{納期連絡|のうきれんらく}が{不十分|ふじゅうぶん}（{私|わたくし}どもの{不手際|ふてぎわ}）→ {原因|げんいん}を{知|し}らせ、お{詫|わ}びし、{後日伺|ごじつうかが}う',
          contentVi: 'Báo nguyên nhân (liên lạc với công ty vận chuyển không đầy đủ) → Xin lỗi và hẹn đến tạ lỗi trực tiếp.',
          accent: 'main',
        },
      ],
      summaryJp:
        'Aは{納期|のうき}を{過|す}ぎても{商品|しょうひん}が{届|とど}かないため{至急確認|しきゅうかくにん}と{連絡|れんらく}を{求|もと}めるメールであり、Bはその{原因|げんいん}（{運送会社|うんそうがいしゃ}への{納期連絡不十分|のうきれんらくふじゅうぶん}）を{説明|せつめい}し、{謝罪|しゃざい}と{今後|こんご}の{対応|たいおう}を{伝|つた}えるメールである。',
      summaryVi:
        'Email A báo hàng chưa giao dù quá hạn và yêu cầu kiểm tra liên hệ gấp; Email B thông báo nguyên nhân (trao đổi kỳ hạn với bên vận chuyển không đầy đủ), xin lỗi và cho biết Tamura đang mang hàng tới.',
      readingTipsVi: [
        'Phân biệt các cụm từ kính ngữ thương mại: 「伺う」 (đến thăm / hỏi — khiêm nhường ngữ) vs 「手紙」 (thư tay — KHÔNG có trong bài B).',
        'Trong câu 2, 「運送会社への納期の連絡が不十分だった」 (thông báo kỳ hạn cho bên vận chuyển chưa đầy đủ) được diễn giải tương đương với 「トーホー部品工業と運送会社との間で納期について誤解があった」.',
      ],
      vocabNotes: [
        {
          term: '不手際',
          reading: 'ふてぎわ',
          type: 'vocab',
          meaningVi: 'sự sơ suất, vụng về trong xử lý công việc',
        },
        {
          term: '万全を期す',
          reading: 'ばんぜんをきす',
          type: 'expression',
          meaningVi: 'chuẩn bị chu toàn, không để xảy ra sai sót',
        },
        {
          term: '伺わせていただきます',
          reading: 'うかがわせていただきます',
          type: 'expression',
          meaningVi: 'xin phép được đến thăm / đến gặp (khiêm nhường ngữ cực kỳ trang trọng)',
        },
        {
          term: '現物',
          reading: 'げんぶつ',
          type: 'vocab',
          meaningVi: 'hàng thật, hiện vật',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-int-p65-q1',
          number: 1,
          promptJp: 'AとBのメールの{内容|ないよう}として{正|ただ}しいのはどれか。',
          promptVi: 'Phương án nào đúng về nội dung của email A và B?',
          correctKey: '3',
          evidenceSentenceIds: ['p3int-p65-p1-s3', 'p3int-p65-p1-s7', 'p3int-p65-p2-s5', 'p3int-p65-p2-s6'],
          explanationVi:
            'A báo hàng EW2000-B chưa tới và yêu cầu kiểm tra gấp rồi liên hệ lại ("至急ご確認の上、ご連絡いただきますよう"). B báo nguyên nhân chậm ("運送会社への納期の連絡が不十分だった") và xin lỗi ("心からお詫び申し上げます"). Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: 'AはEW2000-Bの{納期|のうき}が{遅|おく}れているので、{電話|でんわ}するように{伝|つた}えている。\nBは{納期|のうき}が{遅|おく}れたことを{改|あらた}めて{手紙|てがみ}でお{詫|わ}びすると{言|い}っている。',
              meaningVi: 'A bảo gọi điện vì trễ hạn. B nói sẽ viết thư xin lỗi lại.',
              noteVi: 'Sai: B nói sẽ đến trực tiếp ("お詫びに伺わせていただきます"), không phải viết thư.',
            },
            {
              key: '2',
              text: 'AはEW2000-Bが{届|とど}かないが、その{理由|りゆう}を{聞|き}いている。\nBはその{理由|りゆう}がわからないことを{謝|あやま}っている。',
              meaningVi: 'A hỏi lý do hàng chưa tới. B xin lỗi vì không biết lý do.',
              noteVi: 'Sai: A không hỏi lý do, và B đã biết rõ lý do.',
            },
            {
              key: '3',
              text: 'AはEW2000-Bが{届|とど}かないが、{確認|かくにん}して{連絡|れんらく}してほしいと{言|い}っている。\nBは{届|とど}かなかった{理由|りゆう}を{知|し}らせ、{謝|あやま}っている。',
              meaningVi: 'A nói EW2000-B chưa tới, yêu cầu kiểm tra và liên hệ. B báo lý do chưa tới và xin lỗi.',
              noteVi: 'Đúng: Khớp chính xác cả A và B.',
            },
            {
              key: '4',
              text: 'AはEW2000-Bの{納期|のうき}について{連絡|れんらく}がないと{怒|おこ}っている。\nBは{納期|のうき}が{遅|おく}れた{原因|げんいん}を{説明|せつめい}し、お{詫|わ}びに{伺|うかが}うと{言|い}っている。',
              meaningVi: 'A tức giận vì không có liên lạc về hạn giao hàng. B giải thích nguyên nhân và hẹn đến xin lỗi.',
              noteVi: 'Sai: A không tức giận vì thiếu liên lạc, mà vì quá hạn giao hàng vẫn chưa nhận được hàng.',
            },
          ],
        },
        {
          id: 'dokkai-p3-int-p65-q2',
          number: 2,
          promptJp: 'EW2000-Bの{納期|のうき}が{遅|おく}れた{理由|りゆう}は{何|なに}か。',
          promptVi: 'Lý do khiến thời hạn giao hàng EW2000-B bị trễ là gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p3int-p65-p2-s5', 'p3int-p65-p2-s6'],
          explanationVi:
            'Email B nêu rõ: 「運送会社への納期の連絡が不十分だった…私どもの不手際で」 — tức là giữa Toho Parts và công ty vận chuyển đã có sự hiểu nhầm/trục trặc trong việc thông báo thời hạn giao hàng. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: 'イダ{機械工業|きかいこうぎょう}が{運送会社|うんそうがいしゃ}にEW2000-Bの{納期|のうき}を{間違|まちが}って{伝|つた}えていた。',
              meaningVi: 'Ida Machine đã báo nhầm hạn giao hàng cho công ty vận chuyển.',
              noteVi: 'Sai: Bên báo cho công ty vận chuyển là Toho Parts ("私どもの不手際").',
            },
            {
              key: '2',
              text: 'トーホー{部品工業|ぶひんこうぎょう}と{運送会社|うんそうがいしゃ}との{間|あいだ}で{納期|のうき}について{誤解|ごかい}があった。',
              meaningVi: 'Giữa Toho Parts và công ty vận chuyển đã có sự hiểu nhầm về thời hạn giao hàng.',
              noteVi: 'Đúng: Diễn giải chính xác ý 「運送会社への納期の連絡が不十分だった」.',
            },
            {
              key: '3',
              text: '{運送会社|うんそうがいしゃ}がトーホー{部品工業|ぶひんこうぎょう}が{指定|してい}した{日|ひ}にEW2000-Bを{届|とど}け{忘|わす}れた。',
              meaningVi: 'Công ty vận chuyển quên giao hàng vào ngày Toho Parts chỉ định.',
              noteVi: 'Sai: Lỗi là do phía Toho Parts liên lạc không đầy đủ.',
            },
            {
              key: '4',
              text: 'トーホー{部品工業|ぶひんこうぎょう}からイダ{機械工業|きかいこうぎょう}への{連絡|れんらく}が{間違|まちが}っていた。',
              meaningVi: 'Thông tin liên lạc từ Toho Parts tới Ida Machine bị sai.',
              noteVi: 'Sai: Vấn đề nằm ở khâu liên lạc với công ty vận chuyển (運送会社).',
            },
          ],
        },
      ],
    },
  ],
};
