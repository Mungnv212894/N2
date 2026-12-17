import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01WhoWhat: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-who-what',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 2-2) [「だれが」「{何|なに}が」「{何|なに}を」] {主語|しゅご}・{対象語|たいしょうご}などを{問|と}う',
  titleVi: 'Phần 1 · Kỹ năng 7: [Ai / Cái gì / Làm gì] Câu hỏi tìm chủ ngữ, tân ngữ bị lược bỏ',
  subtitle:
    '2 bài đọc mẫu (例題11–12) & 2 bài luyện tập (練習25–26) kèm dịch song ngữ từng câu, sơ đồ phân tích chủ ngữ & đối chiếu, từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 46–50 (PDF tr. 53–57)',
  introNoteJp:
    '「{何|なに}が＿＿＿（～する）のか。」「＿＿＿（～する）のは、だれか。」「{何|なに}を＿＿＿（～する）のか。」「{何|なん}と＿＿＿（～する）のか。」という{形|かたち}の{問題|もんだい}。{下線部|かせんぶ}に{書|か}かれていない{主語|しゅご}や{対象語|たいしょうご}などを{探|さが}す。',
  introNoteVi:
    'Đây là dạng câu hỏi tìm chủ ngữ (ai/cái gì làm), tân ngữ (làm cái gì) hoặc đối tượng so sánh (khác với cái gì) bị ẩn đi trong đoạn gạch chân. Trình tự làm bài: (1) Đọc kỹ phần gạch chân để nắm nội dung hành động/trạng thái; (2) Đọc câu trước và sau — đặc biệt chú ý trợ từ chỉ chủ đề 「は」 (một chủ đề 「Aは」 thường làm chủ ngữ cho nhiều câu liên tiếp phía sau) — rồi lắp thử vào chỗ gạch chân để kiểm chứng.',
  passages: [
    {
      id: 'dokkai-p1-s7-ex11',
      badge: '例題 11',
      titleVi: 'Công việc của người quản lý sân khấu (ステージマネジャーの仕事)',
      strategyTipJp:
        '「だれが」「{何|なに}が」を{問|と}う{問題|もんだい}の{場合|ばあい}、トピックを{表|あらわ}す{助詞|じょし}「は」に{注目|ちゅうもく}しよう。「Aは～。～。～。Bは～」のような{文章|ぶんしょう}の{場合|ばあい}、「A」が2{文目|ぶんめ}や3{文目|ぶんめ}の{主語|しゅご}になることが{多|おお}い。',
      strategyTipVi:
        'Câu 1 có chủ đề 「オーケストラは」, nhưng từ câu 2 trở đi chủ đề đã chuyển sang 「ステージマネジャーは」 và được giữ nguyên (lược bỏ lặp lại) suốt 5 câu liên tiếp cho đến hết bài!',
      keywordsJp: ['オーケストラ', '{演奏会|えんそうかい}', '{会場|かいじょう}', 'ステージマネジャー'],
      themeVi: 'Toàn bộ quy trình công việc hậu trường của người quản lý sân khấu trong một buổi hòa nhạc',
      paragraphs: [
        {
          id: 's7-ex11-p1',
          sentences: [
            {
              id: 's7-ex11-p1-s1',
              jp: 'オーケストラは{演奏会|えんそうかい}の{前|まえ}に、その{会場|かいじょう}で{本番|ほんばん}と{同|おな}じように{練習|れんしゅう}する。',
              vi: 'Trước buổi hòa nhạc, dàn nhạc giao hưởng sẽ tập luyện ngay tại hội trường đó y như lúc biểu diễn chính thức.',
              roleTag: 'Chủ đề 1 (オーケストラは)',
            },
            {
              id: 's7-ex11-p1-s2',
              jp: 'このとき、ステージマネジャーは、まずトラックで{練習場|れんしゅうじょう}から{会場|かいじょう}まで{楽器|がっき}を{運|はこ}び、{会場|かいじょう}を{本番|ほんばん}どおりに{設定|せってい}し、{舞台|ぶたい}や{客席|きゃくせき}の{照明|しょうめい}を{決|き}める。',
              vi: 'Vào lúc này, người quản lý sân khấu trước tiên sẽ chở nhạc cụ bằng xe tải từ phòng tập tới hội trường, bố trí hội trường đúng như lúc diễn thật, rồi quyết định ánh sáng cho sân khấu và hàng ghế khán giả.',
              roleTag: 'Chuyển chủ đề (ステージマネジャーは)',
            },
            {
              id: 's7-ex11-p1-s3',
              jp: '{練習|れんしゅう}が{始|はじ}まれば{曲|きょく}の{演奏時間|えんそうじかん}を{計|はか}り、{遅|おく}れて{来|き}たお{客|きゃく}さんを{席|せき}に{案内|あんない}するタイミングも{決|き}める。',
              vi: 'Khi buổi tập bắt đầu, (họ) bấm giờ thời lượng biểu diễn của từng bản nhạc và quyết định cả thời điểm dẫn khán giả đến muộn vào chỗ ngồi.',
              roleTag: 'Lược chủ ngữ (vẫn là ステージマネジャー)',
            },
            {
              id: 's7-ex11-p1-s4',
              jp: '{本番|ほんばん}になると、ステージに{続|つづ}くドアを{開|あ}け{閉|し}めして、{指揮者|しきしゃ}や{演奏者|えんそうしゃ}を{送|おく}りだしたり{迎|むか}えたりする。',
              vi: 'Đến lúc diễn chính thức, (họ) đóng mở cánh cửa dẫn ra sân khấu để tiễn và đón nhạc trưởng cùng các nghệ sĩ biểu diễn.',
              roleTag: 'Lược chủ ngữ (tiếp)',
            },
            {
              id: 's7-ex11-p1-s5',
              jp: '{照明|しょうめい}やアナウンスの{指示|しじ}もする。',
              vi: '(Họ) cũng đưa ra chỉ thị về ánh sáng và thông báo loa phát thanh.',
              roleTag: 'Lược chủ ngữ (tiếp)',
            },
            {
              id: 's7-ex11-p1-s6',
              jp: 'そして{演奏会後|えんそうかいご}は{舞台|ぶたい}を{片付|かたづ}け、{楽器|がっき}を{練習場|れんしゅうじょう}まで{戻|もど}して、①[[{次|つぎ}の{準備|じゅんび}をする]]のである。',
              vi: 'Và sau buổi hòa nhạc, (họ) dọn dẹp sân khấu, đưa nhạc cụ trở về phòng tập, rồi "chuẩn bị cho buổi tiếp theo".',
              roleTag: 'Câu gạch chân (cùng chủ ngữ)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '1文目（トピックA）',
          contentJp: '「オーケストラは」、…{練習|れんしゅう}する。',
          contentVi: 'Câu 1: Chủ ngữ là 「オーケストラ」 (dàn nhạc giao hưởng).',
          accent: 'neutral',
        },
        {
          label: '2〜6文目（トピックB：主語が共通）',
          contentJp: '「ステージマネジャーは」、①{運|はこ}び・{設定|せってい}し・{決|き}める → ②{計|はか}り・{決|き}める → ③{開|あ}け{閉|し}めして・{送|おく}りだしたり{迎|むか}えたりする → ④{指示|しじ}もする → ⑤{片付|かたづ}け・{戻|もど}して・①{次|つぎ}の{準備|じゅんび}をする。',
          contentVi: 'Câu 2 đến câu 6: Cả 5 câu đều có chung một chủ ngữ là 「ステージマネジャー」 (người quản lý sân khấu).',
          accent: 'main',
        },
      ],
      summaryJp:
        '{演奏会|えんそうかい}の{練習前|れんしゅうまえ}から{本番|ほんばん}、そして{終了後|しゅうりょうご}の{片付|かたづ}けや{次|つぎ}の{準備|じゅんび}まで、すべての{裏方|うらかた}の{仕事|しごと}を{行|おこな}うのはステージマネジャーである。',
      summaryVi:
        'Từ trước buổi tập, trong lúc diễn chính thức cho đến việc dọn dẹp và chuẩn bị cho buổi tiếp theo sau khi kết thúc hòa nhạc, người thực hiện tất cả các công việc đó là người quản lý sân khấu (stage manager).',
      readingTipsVi: [
        'Trong tiếng Nhật, một khi chủ đề 「Aは」 đã được thiết lập thì các câu tiếp theo rất hay LƯỢC BỎ chủ ngữ cho đến khi xuất hiện chủ đề 「Bは」 mới.',
        'Đừng bị nhiễu bởi các danh từ xuất hiện gần chỗ gạch chân hơn (như 「指揮者」「演奏者」 ở câu 4) — hãy nhìn trợ từ 「を」: họ là tân ngữ ("tiễn và đón nhạc trưởng, nghệ sĩ"), không phải chủ ngữ!',
      ],
      vocabNotes: [
        {
          term: '本番',
          reading: 'ほんばん',
          type: 'vocab',
          meaningVi: 'buổi diễn chính thức, thi đấu thật (trái nghĩa với 練習)',
        },
        {
          term: '設定する',
          reading: 'せっていする',
          type: 'vocab',
          meaningVi: 'thiết lập, bố trí, sắp đặt',
        },
        {
          term: '照明',
          reading: 'しょうめい',
          type: 'vocab',
          meaningVi: 'ánh sáng, hệ thống đèn chiếu sáng',
        },
        {
          term: '送り出す',
          reading: 'おくりだす',
          type: 'vocab',
          meaningVi: 'tiễn ra, đưa ra (sân khấu)',
        },
        {
          term: '指揮者',
          reading: 'しきしゃ',
          type: 'vocab',
          meaningVi: 'nhạc trưởng, người chỉ huy dàn nhạc',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s7-ex11-q1',
          number: 1,
          promptJp: '①[[{次|つぎ}の{準備|じゅんび}をする]]のはだれか。',
          promptVi: 'Ai là người ① "chuẩn bị cho buổi tiếp theo (次の準備をする)"?',
          correctKey: '2',
          evidenceSentenceIds: ['s7-ex11-p1-s2', 's7-ex11-p1-s6'],
          explanationVi:
            'Câu 2 giới thiệu chủ đề mới bằng trợ từ 「は」: 「ステージマネジャーは、…」. Bốn câu tiếp theo (câu 3, 4, 5, 6) không hề đổi chủ ngữ mà liệt kê liên tiếp các công việc theo trình tự thời gian (tập luyện → diễn thật → sau buổi diễn). Vì vậy chủ ngữ của ①「次の準備をする」 chính là 「ステージマネジャー」 (đáp án 2).',
          options: [
            {
              key: '1',
              text: 'オーケストラ',
              meaningVi: 'Dàn nhạc giao hưởng',
              noteVi: 'Sai: 「オーケストラ」 chỉ là chủ ngữ của câu 1.',
            },
            {
              key: '2',
              text: 'ステージマネジャー',
              meaningVi: 'Người quản lý sân khấu (stage manager)',
              noteVi: 'Đúng: Là chủ ngữ chung cho cả 5 câu từ câu 2 đến câu 6.',
            },
            {
              key: '3',
              text: '{指揮者|しきしゃ}',
              meaningVi: 'Nhạc trưởng',
              noteVi: 'Sai: Chỉ là đối tượng được quản lý sân khấu tiễn và đón ở câu 4.',
            },
            {
              key: '4',
              text: '{演奏者|えんそうしゃ}',
              meaningVi: 'Nghệ sĩ biểu diễn',
              noteVi: 'Sai: Cũng là đối tượng được quản lý sân khấu tiễn và đón ở câu 4.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s7-ex12',
      badge: '例題 12',
      titleVi: 'Sự khác biệt về huấn luyện thể thao giữa ngày xưa và ngày nay (トレーニングの昔と今)',
      sourceCitation: '石黒修『テニス』講談社',
      strategyTipJp:
        '「①いまは{違|ちが}う」→「{何|なん}と」{違|ちが}うのか（「むかし」と「いま」の{対比|たいひ}）に{注目|ちゅうもく}し、それぞれの{特徴|とくちょう}を{整理|せいり}しよう。',
      strategyTipVi:
        'Câu gạch chân 「いまは違う」 lược bỏ đối tượng so sánh (khác với cái gì? → khác với 「むかし」 ở đoạn 1). Hãy đặt 2 đoạn song song để so sánh điểm khác biệt giữa cách tập luyện "ngày xưa" và "ngày nay".',
      keywordsJp: ['トレーニング', '{軽視|けいし}', '「{科学的|かがくてき}」', '{重要視|じゅうようし}'],
      themeVi: 'Sự thay đổi trong quan niệm và phương pháp tập luyện thể thao từ xưa đến nay',
      paragraphs: [
        {
          id: 's7-ex12-p1',
          sentences: [
            {
              id: 's7-ex12-p1-s1',
              jp: 'むかしは、トレーニングを{軽視|けいし}しがちだった。',
              vi: 'Ngày xưa, người ta có xu hướng xem nhẹ việc tập luyện (training).',
              roleTag: 'Đoạn 1: Ngày xưa (むかしは)',
            },
            {
              id: 's7-ex12-p1-s2',
              jp: 'いや{軽視|けいし}したわけではないが、テニスの{選手|せんしゅ}が、{野球|やきゅう}をしたり、スキーをやったり、あるいは{陸上競技|りくじょうきょうぎ}に{出|で}たりしたこともあるそうだ。',
              vi: 'Không, nói đúng hơn không phải là họ xem nhẹ, mà nghe nói từng có chuyện vận động viên quần vợt đi chơi bóng chày, trượt tuyết, hay thậm chí tham gia cả thi đấu điền kinh.',
            },
            {
              id: 's7-ex12-p1-s3',
              jp: 'それが、{知|し}らず{知|し}らずのうちにいいトレーニングになっていたのだろう。',
              vi: 'Chính điều đó một cách vô thức đã trở thành bài tập luyện tốt cho họ.',
              roleTag: 'Đặc điểm ngày xưa',
            },
            {
              id: 's7-ex12-p1-s4',
              jp: 'だがスポーツをする{人|ひと}が{多|おお}くなってから、{各競技|かくきょうぎ}かけ{持|も}ちという{万能選手|ばんのうせんしゅ}がいなくなって、{次第|しだい}に、トレーニングをあまりやらなくなった{時代|じだい}があるという。',
              vi: 'Thế nhưng từ khi số người chơi thể thao tăng lên, những vận động viên toàn năng kiêm nhiệm nhiều bộ môn không còn nữa, và nghe nói đã có một thời kỳ người ta dần ít tập luyện hơn.',
            },
            {
              id: 's7-ex12-p1-s5',
              jp: 'もちろん{軽|かる}い{体操|たいそう}やランニングは、どんな{時代|じだい}でもあったが……。',
              vi: 'Dĩ nhiên các bài thể dục nhẹ nhàng hay chạy bộ thì thời đại nào cũng có, thế nhưng...',
            },
          ],
        },
        {
          id: 's7-ex12-p2',
          sentences: [
            {
              id: 's7-ex12-p2-s1',
              jp: '①[[いまは{違|ちが}う]]。',
              vi: '"Ngày nay thì khác".',
              roleTag: 'Đoạn 2: Đối chiếu (いまは)',
            },
            {
              id: 's7-ex12-p2-s2',
              jp: '「{科学的|かがくてき}」ということばが{流行|りゅうこう}しているように、トレーニングも{重要視|じゅうようし}されるようになった。',
              vi: 'Giống như việc từ "khoa học" đang thịnh hành, hoạt động tập luyện thể lực cũng đã bắt đầu được coi trọng.',
              roleTag: 'Đặc điểm ngày nay 1',
            },
            {
              id: 's7-ex12-p2-s3',
              jp: 'それも、サッカーなら、サッカーにあうように、テニスならテニスにいいように{研究|けんきゅう}されてきている。',
              vi: 'Hơn nữa, người ta còn nghiên cứu sao cho nếu là bóng đá thì phù hợp với bóng đá, nếu là quần vợt thì tốt cho quần vợt.',
              roleTag: 'Đặc điểm ngày nay 2',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'むかしは（第1段落）',
          contentJp: 'ほかのスポーツ（{野球|やきゅう}・スキー・{陸上競技|りくじょうきょうぎ}）をすることが、{知|し}らず{知|し}らずのうちにいいトレーニングになっていた。',
          contentVi: 'Ngày xưa: Việc chơi các môn thể thao khác nhau một cách vô thức đã trở thành bài tập luyện tốt.',
          accent: 'neutral',
        },
        {
          label: '対比：いまは違う（第2段落）',
          contentJp: '「{科学的|かがくてき}」トレーニングが{重要視|じゅうようし}され、サッカーならサッカー、テニスならテニスというように、それぞれのスポーツにあうものが{研究|けんきゅう}されている。',
          contentVi: 'Ngày nay: Tập luyện khoa học được coi trọng và được nghiên cứu chuyên biệt cho phù hợp với từng môn thể thao.',
          accent: 'main',
        },
      ],
      summaryJp:
        'むかしは、ほかのスポーツをすることが{知|し}らず{知|し}らずのうちにいいトレーニングになっていたが、いまは「{科学的|かがくてき}」トレーニングが{重要視|じゅうようし}され、それぞれのスポーツにあうトレーニングをするようになった。',
      summaryVi:
        'Ngày xưa việc chơi các môn thể thao khác vô tình trở thành bài tập luyện tốt, còn ngày nay tập luyện khoa học được coi trọng và mỗi môn thể thao đều có phương pháp tập luyện riêng phù hợp với mình.',
      readingTipsVi: [
        'Khi gặp câu ngắn mang tính đối chiếu như 「いまは違う」 (Ngày nay thì khác), hãy tìm ngay hai vế đối lập (「むかしは」 ↔ 「いまは」) và kiểm tra từng vế của mỗi đáp án để loại trừ những phương án nói sai sự thật.',
        'Luôn đối chiếu từng chi tiết nhỏ trong đáp án với nguyên văn (ví dụ: đáp án 1 nói "không cần tập luyện nữa" — sai ngược; đáp án 4 nói "ngày xưa không có vận động viên kiêm nhiệm" — sai ngược).',
      ],
      vocabNotes: [
        {
          term: '軽視する',
          reading: 'けいしする',
          type: 'vocab',
          meaningVi: 'xem nhẹ, coi thường (trái nghĩa với 重要視する)',
        },
        {
          term: '～がちだ',
          type: 'grammar',
          meaningVi: 'có xu hướng ~, hay ~ (thường dùng cho điều không tốt, N2)',
        },
        {
          term: '知らず知らずのうちに',
          reading: 'しらずしらずのうちに',
          type: 'expression',
          meaningVi: 'một cách vô thức, lúc nào không hay',
        },
        {
          term: 'かけ持ち',
          reading: 'かけもち',
          type: 'vocab',
          meaningVi: 'kiêm nhiệm, làm cùng lúc nhiều việc/môn',
        },
        {
          term: '万能選手',
          reading: 'ばんのうせんしゅ',
          type: 'vocab',
          meaningVi: 'vận động viên toàn năng (chơi giỏi nhiều môn)',
        },
        {
          term: '重要視する',
          reading: 'じゅうようしする',
          type: 'vocab',
          meaningVi: 'coi trọng, đặt nặng tầm quan trọng',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s7-ex12-q1',
          number: 1,
          promptJp: '①[[いまは{違|ちが}う]]とは、むかしとどのように{違|ちが}うのか。',
          promptVi: '① "Ngày nay thì khác (いまは違う)" tức là khác với ngày xưa như thế nào?',
          correctKey: '3',
          evidenceSentenceIds: ['s7-ex12-p1-s2', 's7-ex12-p1-s3', 's7-ex12-p2-s2', 's7-ex12-p2-s3'],
          explanationVi:
            'Đoạn 1 cho biết ngày xưa vận động viên chơi nhiều môn khác nhau (bóng chày, trượt tuyết, điền kinh) và điều đó vô tình trở thành bài tập luyện tốt. Đoạn 2 cho biết ngày nay việc tập luyện được coi trọng và nghiên cứu chuyên biệt cho từng môn (bóng đá có bài cho bóng đá, quần vợt có bài cho quần vợt). Đáp án 3 tổng hợp chính xác cả hai vế.',
          options: [
            {
              key: '1',
              text: 'むかしは、トレーニングを{軽視|けいし}していたが、いまは「{科学的|かがくてき}」{研究|けんきゅう}が{盛|さか}んになり、トレーニングを{全|まった}くしなくてもよくなった。',
              meaningVi: 'Ngày xưa xem nhẹ tập luyện, còn ngày nay nghiên cứu khoa học phát triển nên hoàn toàn không cần tập luyện nữa.',
              noteVi: 'Sai ngược nghĩa: Bài không hề nói ngày nay không cần tập luyện, mà ngược lại 「トレーニングも重要視されるようになった」.',
            },
            {
              key: '2',
              text: 'むかしはトレーニングをしなくてもどんなスポーツもうまくなったが、いまはスポーツによって{異|こと}なるトレーニングが{必要|ひつよう}である。',
              meaningVi: 'Ngày xưa không cần tập luyện cũng giỏi mọi môn thể thao, còn ngày nay cần bài tập khác nhau tùy môn.',
              noteVi: 'Sai: Bài không hề viết "ngày xưa không cần tập luyện cũng chơi giỏi mọi môn thể thao".',
            },
            {
              key: '3',
              text: 'むかしは、ほかのスポーツをすることがトレーニングになっていたが、いまはそれぞれのスポーツにあうトレーニングをするようになった。',
              meaningVi: 'Ngày xưa việc chơi các môn thể thao khác trở thành bài tập luyện, còn ngày nay người ta tập luyện theo bài phù hợp với từng môn thể thao.',
              noteVi: 'Đúng: Khớp chính xác cả 2 vế đối chiếu giữa đoạn 1 và đoạn 2.',
            },
            {
              key: '4',
              text: 'むかしは、いろいろなスポーツをかけ{持|も}ちでやる{選手|せんしゅ}がいなかったが、いまはトレーニングが{重視|じゅうし}され、{万能選手|ばんのうせんしゅ}が{増|ふ}えてきた。',
              meaningVi: 'Ngày xưa không có vận động viên kiêm nhiệm nhiều môn, còn ngày nay tập luyện được coi trọng nên vận động viên toàn năng tăng lên.',
              noteVi: 'Sai hoàn toàn ngược nghĩa: Ngày xưa mới CÓ vận động viên toàn năng kiêm nhiệm nhiều môn, còn sau này thì không còn nữa (いなくなって).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s7-p25',
      badge: '練習 25',
      titleVi: 'Sắc thái của câu "Thế cũng được" trong giao tiếp (「それでいいよ」の気配り)',
      sourceCitation: '香山リカ『言葉のチカラ　コミュニケーションレッスン』集英社',
      strategyTipJp:
        '「①なかなか{気|き}づかない」の{主語|しゅご}は、{同|おな}じ{文|ぶん}の{中|なか}にある「『それでいいよ』と{言|い}われたほう」である。{第|だい}2{段落|だんらく}の{夫|おっと}と{妻|つま}の{関係|かんけい}に{当|あ}てはめて{確認|かくにん}しよう。',
      strategyTipVi:
        'Chủ ngữ của 「なかなか気づかない」 được viết ngay trong câu đó là 「『それでいいよ』と言われたほう」 (phía người NGHE câu "Thế cũng được"). Hãy kiểm tra xem trong ví dụ vợ chồng ở đoạn 2, ai là người NÓI 「それでいいよ」 và ai là người ĐƯỢC NGHE câu đó!',
      keywordsJp: ['「それでいいよ」', '{夫|おっと}', '{妻|つま}', '{気配|きくば}り', 'やさしさ'],
      themeVi: 'Sự tinh tế ẩn sau câu nói 「それでいいよ」 thường khó được phía người nghe nhận ra',
      paragraphs: [
        {
          id: 's7-p25-p1',
          sentences: [
            {
              id: 's7-p25-p1-s1',
              jp: '{人|ひと}に{何|なに}かを{聞|き}かれたとき、つい{使|つか}ってしまうのが「あ、それでいいですよ」という{言葉|ことば}。',
              vi: 'Khi được ai đó hỏi điều gì, câu nói mà ta rất hay vô thức dùng chính là "À, thế cũng được ạ".',
              roleTag: 'Đoạn 1: Giới thiệu biểu hiện',
            },
            {
              id: 's7-p25-p1-s2',
              jp: 'ベストではないが{断|ことわ}るほどでもない、といったニュアンスだろう。',
              vi: 'Hẳn nó mang sắc thái kiểu như không phải lựa chọn tốt nhất nhưng cũng chẳng đến mức phải từ chối.',
            },
          ],
        },
        {
          id: 's7-p25-p2',
          sentences: [
            {
              id: 's7-p25-p2-s1',
              jp: 'たとえば、{帰宅|きたく}して{妻|つま}に「{夕飯|ゆうはん}、カレーなんだけど」と{言|い}われた{夫|おっと}が、「ランチもカレーだったのにな」と{思|おも}いながらも「ああ、それでいいよ」と{答|こた}えてしまう、という{感|かん}じだ。',
              vi: 'Chẳng hạn như kiểu người chồng đi làm về, nghe vợ bảo "Bữa tối ăn cà ri đấy", dù trong bụng nghĩ "Trưa nay mình cũng vừa ăn cà ri rồi mà" nhưng vẫn trả lời "Ừ, thế cũng được".',
              roleTag: 'Đoạn 2: Ví dụ Vợ ↔ Chồng',
            },
            {
              id: 's7-p25-p2-s2',
              jp: '{本音|ほんね}では「カレーが{二回|にかい}{続|つづ}くのはイヤだな」と{思|おも}いながらもそれを{口|くち}にしないやさしさも、そこには{込|こ}められている。',
              vi: 'Trong câu nói ấy còn ẩn chứa cả sự dịu dàng khi dù lòng thật sự nghĩ "Ăn cà ri hai bữa liên tiếp thì ngán quá" nhưng vẫn không nói thẳng ra miệng.',
            },
          ],
        },
        {
          id: 's7-p25-p3',
          sentences: [
            {
              id: 's7-p25-p3-s1',
              jp: 'しかし、「それでいいよ」と{言|い}われたほうは、そこに{混|ま}じっている{気配|きくば}りややさしさには①[[なかなか{気|き}づかない]]。',
              vi: 'Thế nhưng, phía người được nghe câu "Thế cũng được" lại "rất khó nhận ra" sự chu đáo và dịu dàng hòa lẫn trong đó.',
              roleTag: 'Đoạn 3: Câu gạch chân',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '夫（聞かれた人・答える人）',
          contentJp: '{妻|つま}に「{夕飯|ゆうはん}、カレーなんだけど」と{言|い}われた → 「ああ、それでいいよ」と{答|こた}える（{気配|きくば}り・やさしさを{込|こ}めている）。',
          contentVi: 'Chồng (người BỊ hỏi / người trả lời 「それでいいよ」): Ẩn giấu sự chu đáo, không nói thẳng là ngán cà ri.',
          accent: 'neutral',
        },
        {
          label: '妻（聞いた人＝「それでいいよ」と言われたほう）',
          contentJp: '「それでいいよ」と{言|い}われたほう（＝カレーでいいかどうか{聞|き}いた{人|ひと}）は、{気配|きくば}りややさしさに①なかなか{気|き}づかない。',
          contentVi: 'Vợ (người ĐÃ hỏi tối ăn cà ri được không ＝ người ĐƯỢC NGHE 「それでいいよ」): Rất khó nhận ra sự tinh tế đó.',
          accent: 'main',
        },
      ],
      summaryJp:
        '「それでいいよ」と{答|こた}える{側|がわ}（{夫|おっと}）には{相手|あいて}への{気配|きくば}りややさしさが{込|こ}められているが、それを{言|い}われた{側|がわ}（カレーでいいかどうか{聞|き}いた{妻|つま}）はなかなか{気|き}づかない。',
      summaryVi:
        'Phía người trả lời "Thế cũng được" (người chồng) gửi gắm sự chu đáo và dịu dàng, nhưng phía người nghe câu đó (người vợ — người đã hỏi ăn cà ri có được không) lại rất khó nhận ra.',
      readingTipsVi: [
        'Cực kỳ chú ý thể bị động 「言われたほう」 (người BỊ/ĐƯỢC nói cho nghe) để không nhầm lẫn giữa hai nhân vật Vợ và Chồng!',
        'Ở đây cả 3 đáp án sai (1, 3, 4) đều chỉ cùng một người là người Chồng; chỉ duy nhất đáp án 2 (「聞いた人」 — người đã hỏi) chỉ người Vợ.',
      ],
      vocabNotes: [
        {
          term: 'ニュアンス',
          type: 'vocab',
          meaningVi: 'sắc thái (ngôn từ, cảm xúc)',
        },
        {
          term: '本音',
          reading: 'ほんね',
          type: 'vocab',
          meaningVi: 'lòng thật, suy nghĩ thật (trái nghĩa với 建前)',
        },
        {
          term: '口にする',
          reading: 'くちにする',
          type: 'expression',
          meaningVi: 'nói ra miệng, thốt ra',
        },
        {
          term: '込める',
          reading: 'こめる',
          type: 'vocab',
          meaningVi: 'gửi gắm, chất chứa (tình cảm, tâm ý)',
        },
        {
          term: '気配り',
          reading: 'きくばり',
          type: 'vocab',
          meaningVi: 'sự chu đáo, sự để tâm chăm lo cho người khác',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s7-p25-q1',
          number: 1,
          promptJp: '①[[なかなか{気|き}づかない]]のはだれか。',
          promptVi: 'Ai là người ① "rất khó nhận ra (なかなか気づかない)"?',
          correctKey: '2',
          evidenceSentenceIds: ['s7-p25-p2-s1', 's7-p25-p3-s1'],
          explanationVi:
            'Chủ ngữ của ①「なかなか気づかない」 là 「『それでいいよ』と言われたほう」 (người nghe câu "Thế cũng được"). Trong ví dụ ở đoạn 2, chồng là người nói 「ああ、それでいいよ」, còn vợ — người hỏi ý kiến 「夕飯、カレーなんだけど」 (カレーでいいかどうか聞いた人) — là người nghe câu đó. Vậy đáp án 2 là chính xác.',
          options: [
            {
              key: '1',
              text: 'カレーでいいかどうか{聞|き}かれた{人|ひと}',
              meaningVi: 'Người được hỏi xem ăn cà ri có được không (người chồng)',
              noteVi: 'Sai: Đây là người chồng — người nói câu 「それでいいよ」, không phải người nghe.',
            },
            {
              key: '2',
              text: 'カレーでいいかどうか{聞|き}いた{人|ひと}',
              meaningVi: 'Người đã hỏi xem ăn cà ri có được không (người vợ)',
              noteVi: 'Đúng: Người vợ là phía 「『それでいいよ』と言われたほう」 nên khó nhận ra sự chu đáo ẩn trong câu nói của chồng.',
            },
            {
              key: '3',
              text: 'カレーでいいと{答|こた}える{人|ひと}',
              meaningVi: 'Người trả lời rằng ăn cà ri cũng được (người chồng)',
              noteVi: 'Sai: Đây là người chồng, không phải phía 「言われたほう」.',
            },
            {
              key: '4',
              text: 'カレーはイヤだと{思|おも}う{人|ひと}',
              meaningVi: 'Người nghĩ rằng ăn cà ri thì ngán/không thích (người chồng)',
              noteVi: 'Sai: Đây cũng là người chồng.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s7-p26',
      badge: '練習 26',
      titleVi: 'Cách đếm "sinh mệnh" và sự thâm sâu của lượng từ tiếng Nhật (助数詞と命)',
      sourceCitation: '朝日新聞2009年1月30日',
      strategyTipJp:
        '「{草花|くさばな}にも①ある」の{直前|ちょくぜん}の{文|ぶん}で{提示|ていじ}されたトピック「{命|いのち}は」に{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Nhìn ngay câu trước đó: 「では、それらを生き物たらしめている『命は』どう数えるのだろう。」 (Vậy thì "sinh mệnh" — thứ làm nên sinh vật — nên đếm như thế nào?). Chủ đề 「命は」 được kế thừa làm chủ ngữ cho câu tiếp theo 「草花にも（命が）あるから…」!',
      keywordsJp: ['{助数詞|じょすうし}', '{生|い}き{物|もの}', '{命|いのち}', '{草花|くさばな}', '{八|やっ}つ子'],
      themeVi: 'Sự phong phú của lượng từ (trợ số từ) tiếng Nhật và cách đếm "sinh mệnh" (命)',
      paragraphs: [
        {
          id: 's7-p26-p1',
          sentences: [
            {
              id: 's7-p26-p1-s1',
              jp: 'まとめて{助数詞|じょすうし}と{呼|よ}ぶそうだが、ものを{勘定|かんじょう}する{言葉|ことば}は{奥深|おくぶか}い。',
              vi: 'Nghe nói gọi chung là "trợ số từ (lượng từ)", nhưng những từ dùng để đếm sự vật thật sự rất sâu sắc.',
              roleTag: 'Đoạn 1: Giới thiệu lượng từ',
            },
            {
              id: 's7-p26-p1-s2',
              jp: '{生|い}き{物|もの}は{匹|ひき}で{足|た}りると{思|おも}いきや、ウサギは{羽|わ}、イカは{杯|はい}、チョウは{頭|とう}とも{数|かぞ}える。',
              vi: 'Tưởng rằng sinh vật thì chỉ cần đếm bằng "hiki (con)" là đủ, nào ngờ thỏ lại đếm bằng "wa", mực bằng "hai", bướm lại còn đếm bằng "tou".',
            },
            {
              id: 's7-p26-p1-s3',
              jp: 'では、それらを{生|い}き{物|もの}たらしめている{命|いのち}はどう{数|かぞ}えるのだろう。',
              vi: 'Vậy thì, "sinh mệnh" — thứ khiến chúng trở thành sinh vật — nên đếm như thế nào đây?',
              roleTag: 'Thiết lập chủ đề (命は)',
            },
            {
              id: 's7-p26-p1-s4',
              jp: '{草花|くさばな}にも①[[ある]]から{人|にん}や{体|たい}ではなく、{個|こ}も{違|ちが}う。',
              vi: 'Vì ở cỏ cây hoa lá cũng "có" (sinh mệnh) nên không thể đếm bằng "nin (người)" hay "tai (cơ thể)", mà "ko (cái)" cũng không đúng.',
              roleTag: 'Câu gạch chân (chủ ngữ ẩn: 命)',
            },
          ],
        },
        {
          id: 's7-p26-p2',
          sentences: [
            {
              id: 's7-p26-p2-s1',
              jp: 'とりあえず、{八|やっ}つの{命|いのち}が{送|おく}り{出|だ}されたと{書|か}く。',
              vi: 'Tạm thời, tôi xin viết là "tám sinh mệnh (yattsu no inochi)" đã chào đời.',
              roleTag: 'Đoạn 2: Cách chọn từ của tác giả',
            },
            {
              id: 's7-p26-p2-s2',
              jp: '{米国|べいこく}で{生|う}まれた{男|おとこ}6{人|にん}、{女|おんな}2{人|にん}の{八|やっ}つ{子|ご}である。',
              vi: 'Đó là ca sinh tám gồm 6 bé trai và 2 bé gái chào đời tại Mỹ.',
            },
            {
              id: 's7-p26-p2-s3',
              jp: '680〜1470グラムの{未熟児|みじゅくじ}ながら、{帝王切開|ていおうせっかい}による5{分|ふん}の「{安産|あんざん}」だった。',
              vi: 'Tuy là trẻ sinh non nhẹ cân chỉ từ 680 đến 1470 gram, nhưng đó là một ca "mẹ tròn con vuông" kéo dài 5 phút bằng phương pháp sinh mổ.',
            },
            {
              id: 's7-p26-p2-s4',
              jp: '{八|やっ}つ{子|ご}は{米国|べいこく}で2{例目|れいめ}、{全員|ぜんいん}が{元気|げんき}に{育|そだ}てば{世界初|せかいはつ}のケースになるらしい。',
              vi: 'Ca sinh tám này là trường hợp thứ 2 tại Mỹ, và nghe nói nếu cả tám bé đều lớn lên khỏe mạnh thì sẽ trở thành trường hợp đầu tiên trên thế giới.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '3文目（トピック設定：命は）',
          contentJp: 'では、それらを{生|い}き{物|もの}たらしめている「{命|いのち}は」どう{数|かぞ}えるのだろう。',
          contentVi: 'Câu 3 đặt chủ đề mới bằng 「は」: 「命は」 (còn sinh mệnh thì đếm thế nào?).',
          accent: 'neutral',
        },
        {
          label: '4文目（主語省略：草花にも①ある）',
          contentJp: '{草花|くさばな}にも（{命|いのち}が）①あるから、{人|にん}や{体|たい}ではなく、{個|こ}も{違|ちが}う。',
          contentVi: 'Câu 4 nối tiếp chủ đề 「命」: Vì cỏ cây hoa lá cũng có 「sinh mệnh」 nên không dùng 人/体/個 để đếm.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{生|い}き{物|もの}にはさまざまな{助数詞|じょすうし}があるが、{草花|くさばな}にもある「{命|いのち}」は{人|にん}・{体|たい}・{個|こ}では{数|かぞ}えられないため、{筆者|ひっしゃ}は{米国|べいこく}の{八|やっ}つ{子|ご}を「{八|やっ}つの{命|いのち}」と{表現|ひょうげん}した。',
      summaryVi:
        'Sinh vật có rất nhiều lượng từ đa dạng, nhưng riêng "sinh mệnh" — thứ mà ngay cả cỏ cây hoa lá cũng có — thì không đếm bằng 人, 体 hay 個 được, nên tác giả viết về ca sinh tám ở Mỹ là "tám sinh mệnh" (八つの命).',
      readingTipsVi: [
        'Áp dụng quy tắc vàng của Phần 7: tìm trợ từ chỉ chủ đề 「は」 ngay câu trước (「命は」), rồi ghép thử vào chỗ gạch chân: 「草花にも命があるから」 ("vì cỏ cây hoa lá cũng có sinh mệnh nên...") — khớp hoàn toàn!',
        'Đừng bị đánh lạc hướng bởi chủ đề đầu đoạn (「助数詞」「生き物」); khi câu 3 chuyển chủ đề bằng 「では、…命は」, mọi câu ngay sau đó sẽ xoay quanh 「命」.',
      ],
      vocabNotes: [
        {
          term: '助数詞',
          reading: 'じょすうし',
          type: 'vocab',
          meaningVi: 'trợ số từ, lượng từ (như 匹, 羽, 杯, 頭, 人, 個...)',
        },
        {
          term: '勘定する',
          reading: 'かんじょうする',
          type: 'vocab',
          meaningVi: 'đếm, tính toán',
        },
        {
          term: '奥深い',
          reading: 'おくぶかい',
          type: 'vocab',
          meaningVi: 'sâu sắc, thâm sâu',
        },
        {
          term: '～と思いきや',
          reading: '～とおもいきや',
          type: 'grammar',
          meaningVi: 'tưởng rằng ~ nào ngờ... (N1/N2)',
        },
        {
          term: '～たらしめる',
          type: 'grammar',
          meaningVi: 'khiến cho ~ trở thành đúng nghĩa là ~ (văn viết)',
        },
        {
          term: '未熟児',
          reading: 'みじゅくじ',
          type: 'vocab',
          meaningVi: 'trẻ sinh non nhẹ cân (chú thích 1 trong sách)',
          noteVi: '普通より軽い体重で産まれた赤ん坊。',
        },
        {
          term: '帝王切開',
          reading: 'ていおうせっかい',
          type: 'vocab',
          meaningVi: 'phẫu thuật sinh mổ (chú thích 2 trong sách)',
          noteVi: '出産のために行う手術。',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s7-p26-q1',
          number: 1,
          promptJp: '{何|なに}が①[[ある]]のか。',
          promptVi: 'Cái gì là thứ ① "có (ある)" (ở cả cỏ cây hoa lá)?',
          correctKey: '3',
          evidenceSentenceIds: ['s7-p26-p1-s3', 's7-p26-p1-s4'],
          explanationVi:
            'Câu ngay trước đặt câu hỏi về chủ đề 「命は」 ("sinh mệnh thì đếm như thế nào?"). Câu tiếp theo giải thích lý do không thể dùng lượng từ 人 (người), 体 (cơ thể) hay 個 (cái): vì "cỏ cây hoa lá cũng có [sinh mệnh]" (草花にも命があるから). Vì vậy chủ ngữ bị lược bỏ của ①「ある」 chính là 「命」 (đáp án 3).',
          options: [
            {
              key: '1',
              text: '{生|い}き{物|もの}',
              meaningVi: 'Sinh vật',
              noteVi: 'Sai: Cỏ cây hoa lá bản thân nó là sinh vật, không thể nói "trong cỏ cây hoa lá cũng có sinh vật".',
            },
            {
              key: '2',
              text: '{数|かず}',
              meaningVi: 'Con số / số lượng',
              noteVi: 'Sai: Không ăn khớp với ngữ cảnh giải thích lý do không dùng 人・体 để đếm.',
            },
            {
              key: '3',
              text: '{命|いのち}',
              meaningVi: 'Sinh mệnh',
              noteVi: 'Đúng: Tiếp nối trực tiếp chủ đề 「命は」 ở câu 3 — vì cỏ cây hoa lá cũng có sinh mệnh nên không đếm bằng 人 hay 体.',
            },
            {
              key: '4',
              text: '{助数詞|じょすうし}',
              meaningVi: 'Trợ số từ (lượng từ)',
              noteVi: 'Sai: Chủ đề ở câu 3 đã chuyển từ trợ số từ nói chung sang cách đếm 「命」.',
            },
          ],
        },
      ],
    },
  ],
};
