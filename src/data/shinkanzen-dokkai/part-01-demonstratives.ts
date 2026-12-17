import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01Demonstratives: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-demonstratives',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 2-1) [{指示語|しじご}] {指示語|しじご}を{問|と}う',
  titleVi: 'Phần 1 · Kỹ năng 6: [Từ chỉ thị] Câu hỏi về từ chỉ thị (指示語)',
  subtitle:
    '2 bài đọc mẫu (例題9–10) & 4 bài luyện tập (練習21–24) kèm dịch song ngữ từng câu, sơ đồ truy tìm từ chỉ thị, từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 38–45 (PDF tr. 45–52)',
  introNoteJp:
    '「これ・それ・あれ」「このこと・そのこと・あのこと」などの「{指示語|しじご}」が{何|なに}を{指|さ}しているかを{問|と}う{問題|もんだい}である。「{指示語|しじご}」を{含|ふく}む{文|ぶん}をよく{見|み}て{内容|ないよう}をつかみ、その{文|ぶん}の{前後|ぜんご}（{特|とく}に{直前|ちょくぜん}の{文|ぶん}）から{指|さ}す{言葉|ことば}を{探|さが}そう。',
  introNoteVi:
    'Đây là dạng câu hỏi yêu cầu xác định các "từ chỉ thị" (指示語) như 「これ・それ・あれ」「そんなこと」「そういう＋danh từ」 chỉ đối tượng nào trong bài. Trình tự làm bài: (1) Đọc kỹ câu chứa từ chỉ thị để nắm ngữ cảnh; (2) Đọc kỹ câu trước và sau (đặc biệt là câu ngay trước đó) để tìm từ/ý được chỉ đến; (3) Với dạng 「指示語＋Danh từ」, hãy tìm từ/ý tương ứng với danh từ đó rồi thay thử vào chỗ gạch chân xem câu có thông nghĩa không.',
  passages: [
    {
      id: 'dokkai-p1-s6-ex9',
      badge: '例題 9',
      titleVi: 'Cách từ chối điện thoại mời chào & bẫy lừa đảo (だましの手口)',
      sourceCitation: '西田公昭『だましの手口　知らないと損する心の法則』PHP研究所',
      strategyTipJp:
        '「{指示語|しじご}」を{含|ふく}む{文|ぶん}をよく{見|み}て、{直前|ちょくぜん}の{文|ぶん}から{順|じゅん}に{指|さ}す{内容|ないよう}をたどろう。{下線部|かせんぶ}に「{答|こた}え」を{入|い}れ、{意味|いみ}が{通|とお}るかどうか{確|たし}めよう。',
      strategyTipVi:
        'Bài này có chuỗi từ chỉ thị móc nối liên tiếp: 「それ」 → 「これ」 → 「そんなこと」. Hãy lần ngược từng mắt xích về câu ngay trước đó rồi thay đáp án vào chỗ gạch chân để kiểm chứng.',
      keywordsJp: ['{断|ことわ}り{方|かた}', '{勧誘電話|かんゆうでんわ}', 'だまされる', '{書名|しょめい}『だましの{手口|てぐち}』'],
      themeVi: 'Tâm lý đối phó nghiêm túc có thể khiến ta vô tình bị lừa trong thời đại ngày nay',
      paragraphs: [
        {
          id: 's6-ex9-p1',
          sentences: [
            {
              id: 's6-ex9-p1-s1',
              jp: '{多|おお}くの{人|ひと}が{使|つか}う、「またにしてください」「{今|いま}はちょっと」という、その{場|ば}しのぎ{的|てき}な{遠回|とおまわ}しの{断|ことわ}り{方|かた}があります。',
              vi: 'Nhiều người thường dùng cách từ chối vòng vo mang tính đối phó tạm thời cho qua chuyện như "Để dịp khác nhé" hay "Bây giờ thì hơi bất tiện".',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 's6-ex9-p1-s2',
              jp: 'でもそんな{言|い}い{方|かた}が{通用|つうよう}しないことは、{一度|いちど}、{何|なに}かの{勧誘電話|かんゆうでんわ}でも{経験|けいけん}してみれば、わかると{思|おも}います。',
              vi: 'Thế nhưng, tôi nghĩ chỉ cần từng một lần trải qua cuộc điện thoại chào mời nào đó, bạn sẽ hiểu ngay rằng cách nói như vậy chẳng hề có tác dụng.',
            },
            {
              id: 's6-ex9-p1-s3',
              jp: 'すぐに、「では、いつ{連絡|れんらく}さしあげましょうか」「{明日|あした}の{今頃|いまごろ}ならばよろしいですか」と{時間|じかん}の{空|あ}いているところを{探|さが}してきます。',
              vi: 'Họ sẽ lập tức dò hỏi khung giờ rảnh của bạn như "Vậy tôi nên liên lạc lại lúc nào ạ?", "Tầm giờ này ngày mai thì có tiện không ạ?".',
            },
            {
              id: 's6-ex9-p1-s4',
              jp: '{真面目|まじめ}でウソをつけない{人|ひと}は、{暇|ひま}のある{時間|じかん}をつい{答|こた}えてしまうかもしれません。',
              vi: 'Những người nghiêm túc và không biết nói dối có thể sẽ lỡ miệng trả lời thời gian rảnh của mình mất.',
            },
          ],
        },
        {
          id: 's6-ex9-p2',
          sentences: [
            {
              id: 's6-ex9-p2-s1',
              jp: '{相手|あいて}が{正当|せいとう}な{要求|ようきゅう}をしてきているとしたら、それに{対|たい}して{真面目|まじめ}な{対応|たいおう}をするのが{筋|すじ}でしょう。',
              vi: 'Nếu đối phương đưa ra một yêu cầu chính đáng, thì việc ứng xử nghiêm túc trước yêu cầu đó là lẽ đương nhiên.',
              roleTag: 'Đoạn 2: Nguồn chỉ thị',
            },
            {
              id: 's6-ex9-p2-s2',
              jp: '{当|あ}たり{前|まえ}のように{思|おも}えます。',
              vi: 'Điều đó nghe có vẻ là chuyện hiển nhiên.',
            },
            {
              id: 's6-ex9-p2-s3',
              jp: '{一見|いっけん}、これは{正|ただ}しい{対処|たいしょ}だと{思|おも}われますが、それは{相手|あいて}がまともな{場合|ばあい}に{限|かぎ}ります。',
              vi: 'Thoạt nhìn, đây có vẻ là cách xử lý đúng đắn, nhưng điều đó chỉ đúng trong trường hợp đối phương là người đàng hoàng tử tế mà thôi.',
              roleTag: 'Mắt xích trung gian (これ)',
            },
            {
              id: 's6-ex9-p2-s4',
              jp: '{近頃|ちかごろ}では、①[[そんなこと]]をすると、うっかりだまされてしまうことがあるのです。',
              vi: 'Gần đây, nếu làm "điều như thế" thì đôi khi bạn sẽ sơ ý mà bị lừa mất đấy.',
              roleTag: 'Câu chứa từ chỉ thị',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第2段落・1文目（起点）',
          contentJp: '{相手|あいて}が「{正当|せいとう}な{要求|ようきゅう}」をしてきているとしたら、それ（＝{正当|せいとう}な{要求|ようきゅう}）に{対|たい}して「{真面目|まじめ}な{対応|たいおう}をする」のが{筋|すじ}でしょう。',
          contentVi: 'Gốc: Khi đối phương yêu cầu chính đáng → 「ứng xử/đối phó một cách nghiêm túc」 là lẽ đương nhiên.',
          accent: 'neutral',
        },
        {
          label: '第2段落・3文目（中継：これ）',
          contentJp: '{一見|いっけん}、「これ」（＝{真面目|まじめ}な{対応|たいおう}をすること）は{正|ただ}しい{対処|たいしょ}だと{思|おも}われますが、それは{相手|あいて}がまともな{場合|ばあい}に{限|かぎ}ります。',
          contentVi: 'Mắt xích 「これ」 ＝ việc ứng xử nghiêm túc (chỉ đúng khi đối phương đàng hoàng).',
          accent: 'contrast',
        },
        {
          label: '第2段落・4文目（①そんなこと）',
          contentJp: '①そんなこと ＝ これ ＝ {相手|あいて}の{要求|ようきゅう}に{対|たい}して、{真面目|まじめ}な{対応|たいおう}をすること',
          contentVi: 'Kết luận: ①「そんなこと」 chỉ thẳng lại 「これ」 ＝ việc ứng xử nghiêm túc trước yêu cầu của đối phương.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{相手|あいて}の{要求|ようきゅう}に{真面目|まじめ}に{対応|たいおう}することは、{相手|あいて}がまともな{場合|ばあい}は{正|ただ}しい{対処|たいしょ}だが、{近頃|ちかごろ}ではそうするとうっかりだまされてしまうことがある。',
      summaryVi:
        'Việc ứng xử nghiêm túc trước yêu cầu của đối phương vốn là cách xử lý đúng khi đối phương đàng hoàng, nhưng thời nay nếu làm vậy thì rất dễ sơ ý bị lừa.',
      readingTipsVi: [
        'Luôn chú ý chuỗi từ chỉ thị liên tiếp nhau: 「それ」 → 「これ」 → 「そんなこと」. Phải lần ngược từ câu ngay trước đó về tận gốc hành động được nhắc tới.',
        'Kiểm tra lại bằng cách ghép đáp án vào chỗ gạch chân: 「真面目に対応することをすると、うっかりだまされてしまう」 — câu hoàn toàn trôi chảy và logic!',
        'Tên sách (書名) ở phần trích dẫn đôi khi cũng là gợi ý hữu ích để nắm nhanh chủ đề bài đọc.',
      ],
      vocabNotes: [
        {
          term: 'その場しのぎ',
          reading: 'そのばしのぎ',
          type: 'vocab',
          meaningVi: 'ứng phó tạm thời cho qua lúc đó (chú thích 1 trong sách)',
          noteVi: '後のことは考えずに、そのときの状況だけで何とかしようとすること。',
        },
        {
          term: '遠回し（な）',
          reading: 'とおまわし',
          type: 'vocab',
          meaningVi: 'vòng vo, gián tiếp, không nói thẳng',
        },
        {
          term: '勧誘電話',
          reading: 'かんゆうでんわ',
          type: 'vocab',
          meaningVi: 'điện thoại chào mời, tiếp thị, lôi kéo',
        },
        {
          term: '筋',
          reading: 'すじ',
          type: 'vocab',
          meaningVi: 'lẽ phải, điều đương nhiên nên làm (chú thích 2 trong sách)',
          noteVi: '当然そうするべきこと。',
        },
        {
          term: '一見',
          reading: 'いっけん',
          type: 'vocab',
          meaningVi: 'thoạt nhìn, nhìn qua bề ngoài',
        },
        {
          term: 'まとも（な）',
          reading: 'まとも',
          type: 'vocab',
          meaningVi: 'đàng hoàng, tử tế, nghiêm chỉnh, bình thường',
        },
        {
          term: '～に限る',
          reading: '～にかぎる',
          type: 'grammar',
          meaningVi: 'chỉ giới hạn trong phạm vi / trường hợp ~',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s6-ex9-q1',
          number: 1,
          promptJp: '①[[そんなこと]]とは{何|なに}を{指|さ}しているか。',
          promptVi: '① "Điều như thế (そんなこと)" chỉ điều gì?',
          correctKey: '2',
          evidenceSentenceIds: ['s6-ex9-p2-s1', 's6-ex9-p2-s3', 's6-ex9-p2-s4'],
          explanationVi:
            'Lần ngược từ câu cuối: 「①そんなこと」 chỉ lại 「これ」 ở câu trước, và 「これ」 chỉ lại hành động 「(相手の正当な要求に対して) 真面目な対応をする」 ở đầu đoạn 2. Thay vào chỗ gạch chân sẽ được: "Ngày nay, nếu ứng xử nghiêm túc (với yêu cầu của đối phương) thì có khi sẽ sơ ý bị lừa". Do đó đáp án 2 là chính xác.',
          options: [
            {
              key: '1',
              text: '{正当|せいとう}な{要求|ようきゅう}をすること',
              meaningVi: 'Đưa ra yêu cầu chính đáng',
              noteVi: 'Sai: 「正当な要求をする」 là hành động của đối phương (相手), không phải việc mình làm để rồi bị lừa.',
            },
            {
              key: '2',
              text: '{真面目|まじめ}に{対応|たいおう}すること',
              meaningVi: 'Ứng xử / đối phó một cách nghiêm túc',
              noteVi: 'Đúng: Khớp chính xác chuỗi quy chiếu 「真面目な対応をする」 → 「これ」 → 「そんなこと」.',
            },
            {
              key: '3',
              text: '{相手|あいて}がまともな{場合|ばあい}に{対処|たいしょ}すること',
              meaningVi: 'Xử lý trong trường hợp đối phương đàng hoàng',
              noteVi: 'Sai: Nếu đối phương đàng hoàng thì đã không bị lừa.',
            },
            {
              key: '4',
              text: '{真面目|まじめ}でウソをつけない{人|ひと}に{答|こた}えてしまうこと',
              meaningVi: 'Lỡ trả lời cho người nghiêm túc không biết nói dối',
              noteVi: 'Sai: Đoạn 1 nói người nghiêm túc là người BỊ hỏi và lỡ trả lời, hơn nữa đây không phải nội dung mà 「これ／そんなこと」 ở đoạn 2 quy chiếu.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s6-ex10',
      badge: '例題 10',
      titleVi: 'Cảm nhận của công ty khi tiếp nhận nhân viên mới (新入社員と授業料)',
      sourceCitation: '丹羽宇一郎『負けてたまるか！　若者のための仕事論』朝日新聞出版',
      strategyTipJp:
        '{下線部|かせんぶ}の「{指示語|しじご}＋N（{名詞|めいし}）」が{何|なに}を{指|さ}すかを{問|と}う{問題|もんだい}。「N（{名詞|めいし}）」が{指|さ}す{言葉|ことば}を{探|さが}そう。',
      strategyTipVi:
        'Với dạng 「指示語＋Danh từ」 (ở đây là 「そういう感覚」), hãy đổi danh từ đó sang động từ tương ứng để tìm dấu vết: 「そういう感覚でいる」 ＝ 「そう感じている」 → tìm xem tác giả đang "nói/cảm thấy" điều gì (chú ý chữ 「こう言う」 ở câu 1!).',
      keywordsJp: ['{新入社員|しんにゅうしゃいん}', 'お{金|かね}', '{会社|かいしゃ}', '{仕事|しごと}', '{感覚|かんかく}'],
      themeVi: 'Quan điểm của công ty đối với việc đào tạo nhân viên mới',
      paragraphs: [
        {
          id: 's6-ex10-p1',
          sentences: [
            {
              id: 's6-ex10-p1-s1',
              jp: '{私|わたし}は{新入社員|しんにゅうしゃいん}によくこう{言|い}うんです。',
              vi: 'Tôi thường nói với các nhân viên mới như thế này.',
              roleTag: 'Đoạn 1: Dẫn lời (こう言う)',
            },
          ],
        },
        {
          id: 's6-ex10-p2',
          sentences: [
            {
              id: 's6-ex10-p2-s1',
              jp: '「{君|きみ}たちはお{金|かね}をもらって{会社|かいしゃ}で{仕事|しごと}を{教|おし}えてもらい、{鍛|きた}えられている。',
              vi: '"Các cậu vừa được nhận tiền, vừa được công ty chỉ dạy công việc và rèn luyện cho.',
              roleTag: 'Đoạn 2: Nội dung lời nói',
            },
            {
              id: 's6-ex10-p2-s2',
              jp: '{給料|きゅうりょう}をもらうなんて{話|はなし}が{逆|ぎゃく}だろう。',
              vi: 'Cái chuyện nhận lương ấy chẳng phải là ngược đời sao?',
            },
            {
              id: 's6-ex10-p2-s3',
              jp: '{会社|かいしゃ}がもらいたいくらいだ。',
              vi: 'Đến mức phía công ty mới là bên muốn được nhận tiền ấy chứ.',
            },
            {
              id: 's6-ex10-p2-s4',
              jp: '{授業料|じゅぎょうりょう}、{持|も}ってこい」',
              vi: 'Mang học phí đến đây nộp đi!"',
            },
          ],
        },
        {
          id: 's6-ex10-p3',
          sentences: [
            {
              id: 's6-ex10-p3-s1',
              jp: 'これで{本当|ほんとう}に{持|も}ってきたらすごいことですが、{今|いま}のところいません。',
              vi: 'Nếu nói thế mà có người mang tiền đến thật thì đúng là ghê gớm đấy, nhưng đến giờ vẫn chưa có ai.',
              roleTag: 'Đoạn 3: Phản ứng thực tế',
            },
            {
              id: 's6-ex10-p3-s2',
              jp: 'しかし{実際|じっさい}、{新入社員|しんにゅうしゃいん}を{受|う}け{入|い}れる{会社|かいしゃ}としては、①[[そういう{感覚|かんかく}]]でいるわけです。',
              vi: 'Thế nhưng trên thực tế, đứng trên lập trường công ty tiếp nhận nhân viên mới, chúng tôi luôn có "cảm giác như vậy" đấy.',
              roleTag: 'Câu chứa từ chỉ thị',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（導入：こう）',
          contentJp: '{私|わたし}は{新入社員|しんにゅうしゃいん}によく「こう」{言|い}うんです。',
          contentVi: 'Từ chỉ thị 「こう」 báo hiệu toàn bộ đoạn ngoặc kép phía sau là điều tác giả muốn nói.',
          accent: 'neutral',
        },
        {
          label: '第2段落（具体的な中身）',
          contentJp: '「{仕事|しごと}を{教|おし}えてもらい…{給料|きゅうりょう}をもらうなんて{話|はなし}が{逆|ぎゃく}だろう。{会社|かいしゃ}がもらいたいくらいだ。{授業料|じゅぎょうりょう}、{持|も}ってこい」',
          contentVi: 'Nội dung: Nhân viên mới được dạy việc mà lại nhận lương là ngược đời; đáng lẽ phải đóng học phí cho công ty mới phải.',
          accent: 'contrast',
        },
        {
          label: '第3段落（①そういう感覚）',
          contentJp: '①そういう{感覚|かんかく} ＝ {新入社員|しんにゅうしゃいん}は{給料|きゅうりょう}をもらうどころか、{会社|かいしゃ}に{授業料|じゅぎょうりょう}を{払|はら}ってもいいくらいだという{感覚|かんかく}。',
          contentVi: 'Kết luận: ①「そういう感覚」 chỉ thẳng cảm nhận trong đoạn ngoặc kép ở đoạn 2.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{会社|かいしゃ}としては、{仕事|しごと}を{教|おし}えてもらう{新入社員|しんにゅうしゃいん}に{給料|きゅうりょう}を{払|はら}うのは{逆|ぎゃく}で、むしろ{会社|かいしゃ}に{授業料|じゅぎょうりょう}を{払|はら}ってもいいくらいだという{感覚|かんかく}を{持|も}っている。',
      summaryVi:
        'Trên lập trường công ty, họ có cảm giác rằng nhân viên mới được chỉ dạy công việc thì không những không đáng nhận lương mà thậm chí đóng học phí cho công ty cũng đáng.',
      readingTipsVi: [
        'Khi gặp câu hỏi 「指示語＋Danh từ」 (như 「そういう感覚」), đừng chỉ tìm ở câu ngay trước đó một cách máy móc — hãy xem danh từ 「感覚」 (cảm giác/cảm nhận) tương ứng với suy nghĩ/lời nói nào ở phía trên.',
        'Trong câu 1 đoạn 3 (「これで本当に持ってきたら…」) chỉ là câu nói đùa chêm vào; sau từ nối 「しかし実際」, tác giả quay lại khẳng định nghiêm túc toàn bộ lời nói ở đoạn 2.',
      ],
      vocabNotes: [
        {
          term: '鍛える',
          reading: 'きたえる',
          type: 'vocab',
          meaningVi: 'rèn luyện, tôi luyện',
        },
        {
          term: '話が逆だ',
          reading: 'はなしがぎゃくだ',
          type: 'expression',
          meaningVi: 'chuyện ngược đời, đáng lẽ phải ngược lại mới đúng',
        },
        {
          term: '～くらいだ',
          type: 'grammar',
          meaningVi: 'đến mức ~ (nhấn mạnh mức độ)',
        },
        {
          term: '今のところ',
          reading: 'いまのところ',
          type: 'expression',
          meaningVi: 'tính đến thời điểm hiện tại',
        },
        {
          term: '～どころか',
          type: 'grammar',
          meaningVi: 'đừng nói đến ~ mà ngược lại còn... (xuất hiện trong đáp án đúng)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s6-ex10-q1',
          number: 1,
          promptJp: '①[[そういう{感覚|かんかく}]]とは{何|なに}を{指|さ}しているか。',
          promptVi: '① "Cảm giác như vậy (そういう感覚)" chỉ điều gì?',
          correctKey: '4',
          evidenceSentenceIds: ['s6-ex10-p2-s1', 's6-ex10-p2-s2', 's6-ex10-p2-s3', 's6-ex10-p2-s4', 's6-ex10-p3-s2'],
          explanationVi:
            '「そういう感覚」 chỉ lại toàn bộ quan điểm mà tác giả thường nói với nhân viên mới ở đoạn 2: được dạy việc và rèn luyện mà lại nhận lương là ngược đời, công ty mới là bên muốn thu tiền — tức là "nhân viên mới đừng nói chuyện nhận lương, thậm chí nộp học phí cho công ty cũng là chuyện đáng" (đáp án 4).',
          options: [
            {
              key: '1',
              text: '{新入社員|しんにゅうしゃいん}に{給料|きゅうりょう}を{払|はら}って、{仕事|しごと}を{学|まな}ばせるのは、{授業料|じゅぎょうりょう}だからしかたがない。',
              meaningVi: 'Trả lương cho nhân viên mới để họ học việc là tiền học phí nên đành chịu.',
              noteVi: 'Sai: Tác giả nói công ty muốn THU học phí từ nhân viên mới, không phải coi tiền lương là học phí.',
            },
            {
              key: '2',
              text: '{一人前|いちにんまえ}の{社員|しゃいん}に{育|そだ}てるために、{新入社員|しんにゅうしゃいん}からお{金|かね}をもらうのは{話|はなし}が{逆|ぎゃく}だ。',
              meaningVi: 'Để đào tạo thành nhân viên thực thụ mà thu tiền của nhân viên mới là chuyện ngược đời.',
              noteVi: 'Sai ngược nghĩa: Bài viết nói nhân viên mới NHẬN lương mới là ngược đời.',
            },
            {
              key: '3',
              text: '{仕事|しごと}を{教|おし}えてもらっている{新入社員|しんにゅうしゃいん}が{授業料|じゅぎょうりょう}を{払|はら}わないのはすごいことだ。',
              meaningVi: 'Nhân viên mới được dạy việc mà không đóng học phí là chuyện ghê gớm.',
              noteVi: 'Sai bẫy từ vựng: 「すごいことだ」 trong bài là nói về việc "nếu có người mang tiền đến thật", chứ không phải không đóng học phí.',
            },
            {
              key: '4',
              text: '{新入社員|しんにゅうしゃいん}は、{給料|きゅうりょう}をもらうどころか、{会社|かいしゃ}に{授業料|じゅぎょうりょう}を{払|はら}ってもいいくらいだ。',
              meaningVi: 'Nhân viên mới đừng nói là nhận lương, thậm chí trả học phí cho công ty cũng đáng.',
              noteVi: 'Đúng: Diễn đạt lại (言い換え) chính xác ý 「給料をもらうなんて話が逆だろう。会社がもらいたいくらいだ。授業料、持ってこい」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s6-p21',
      badge: '練習 21',
      titleVi: 'Hai mặt của sự tiện lợi và tự động hóa (便利さと自動化の二面性)',
      sourceCitation: '佐倉統、古田ゆかり『おはようからおやすみまでの科学』筑摩書房',
      strategyTipJp:
        '「しかし、①それはほんの{一面|いちめん}に{過|す}ぎません」の{直前|ちょくぜん}の{文|ぶん}と、{直後|ちょくご}の「{悪|わる}い{面|めん}」との{対比|たいひ}に{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Chú ý cấu trúc đối chiếu trước và sau câu gạch chân: phía trước nhắc đến 「よい面」 (mặt tốt), câu gạch chân phủ định nhẹ 「それはほんの一面に過ぎません」 (nó chỉ là một mặt), và câu sau nói cần dự đoán cả 「悪い面」 (mặt xấu).',
      keywordsJp: ['{便利|べんり}さ', '{自動化|じどうか}', '「よい{面|めん}」', '「{悪|わる}い{面|めん}」', '{実力|じつりょく}'],
      themeVi: 'Sự tiện lợi và tự động hóa có cả mặt tốt lẫn mặt xấu; con người cần năng lực để đón nhận sự tiện lợi',
      paragraphs: [
        {
          id: 's6-p21-p1',
          sentences: [
            {
              id: 's6-p21-p1-s1',
              jp: '{物理学者|ぶつりがくしゃ}でもあり、{科学者|かがくしゃ}の{社会的責任|しゃかいてきせきにん}などについて{活発|かっぱつ}に{発言|はつげん}している{池内了|いけうちさとる}さんは、「{便利|べんり}さとは、{自分自身|じぶんじしん}の{中|なか}にある{能力|のうりょく}を{失|うしな}うこと」と{述|の}べています。（{中略|ちゅうりゃく}）',
              vi: 'Ông Ikeuchi Satoru — một nhà vật lý học đồng thời là người tích cực phát biểu về trách nhiệm xã hội của nhà khoa học — đã nhận định rằng: "Sự tiện lợi chính là đánh mất năng lực vốn có bên trong bản thân mình". (Lược một đoạn)',
              roleTag: 'Đoạn 1: Dẫn lời chuyên gia',
            },
          ],
        },
        {
          id: 's6-p21-p2',
          sentences: [
            {
              id: 's6-p21-p2-s1',
              jp: '{道具|どうぐ}やエネルギーに{多|おお}くを{依存|いぞん}していると、これらが{使|つか}えない{状況|じょうきょう}になったときにとても{困|こま}ることは、{経験|けいけん}した{人|ひと}はもちろん、そうでない{人|ひと}も{容易|ようい}に{想像|そうぞう}できるでしょう。',
              vi: 'Nếu phụ thuộc quá nhiều vào công cụ và năng lượng thì khi rơi vào tình huống không thể sử dụng chúng ta sẽ vô cùng khốn đốn — điều đó thì người từng trải qua dĩ nhiên hiểu, mà ngay cả người chưa từng trải qua cũng có thể dễ dàng tưởng tượng được.',
              roleTag: 'Đoạn 2: Rủi ro khi phụ thuộc',
            },
          ],
        },
        {
          id: 's6-p21-p3',
          sentences: [
            {
              id: 's6-p21-p3-s1',
              jp: '{自動|じどう}はたしかに{便利|べんり}です。',
              vi: 'Tự động hóa quả thật rất tiện lợi.',
              roleTag: 'Đoạn 3: Nhượng bộ',
            },
            {
              id: 's6-p21-p3-s2',
              jp: 'ただし、どの{部分|ぶぶん}を「{自動化|じどうか}」し、どの{部分|ぶぶん}を、わたしたちの{内的能力|ないてきのうりょく}を{高|たか}めることで{処理|しょり}していくか、わたしたち{自身|じしん}が{考|かんが}えて{決|き}めていく{必要|ひつよう}があります。',
              vi: 'Tuy nhiên, phần nào sẽ "tự động hóa" và phần nào sẽ xử lý bằng cách nâng cao năng lực nội tại của bản thân, chính chúng ta cần phải tự suy nghĩ và quyết định.',
            },
            {
              id: 's6-p21-p3-s3',
              jp: '{便利|べんり}さをどんどん{取|と}り{入|い}れていくことは、{最初|さいしょ}は「よい{面|めん}」がよく{見|み}え、あたかも「よい{面|めん}」しかないように{思|おも}えます。',
              vi: 'Khi liên tục tiếp nhận sự tiện lợi, ban đầu ta chỉ thấy rõ "mặt tốt", đến mức cứ ngỡ như chỉ có duy nhất "mặt tốt" mà thôi.',
              roleTag: 'Câu ngay trước từ chỉ thị',
            },
            {
              id: 's6-p21-p3-s4',
              jp: 'しかし、①[[それ]]はほんの{一面|いちめん}に{過|す}ぎません。',
              vi: 'Thế nhưng, "điều đó" chẳng qua chỉ là một khía cạnh nhỏ mà thôi.',
              roleTag: 'Câu chứa từ chỉ thị',
            },
            {
              id: 's6-p21-p3-s5',
              jp: 'わたしたちは、「{便利|べんり}」や「{自動|じどう}」を{受|う}け{入|い}れるときには、それによって{現|あらわ}れるかもしれない「{悪|わる}い{面|めん}」も{予測|よそく}できなければならないと{思|おも}います。',
              vi: 'Tôi nghĩ rằng khi đón nhận sự "tiện lợi" hay "tự động", chúng ta cũng phải có khả năng dự đoán trước cả những "mặt xấu" có thể phát sinh từ đó.',
              roleTag: 'Đối chiếu câu sau',
            },
            {
              id: 's6-p21-p3-s6',
              jp: '{便利|べんり}を{受|う}け{入|い}れる「{実力|じつりょく}」を{身|み}につける{必要|ひつよう}があるのです。',
              vi: 'Chúng ta cần phải rèn luyện cho mình "thực lực" để đón nhận sự tiện lợi.',
              roleTag: 'Kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '直前の文（よい面）',
          contentJp: '{最初|さいしょ}は「よい{面|めん}」がよく{見|み}え、あたかも「よい{面|めん}」しかないように{思|おも}えます。',
          contentVi: 'Câu ngay trước: Ban đầu ta chỉ thấy 「mặt tốt」, ngỡ như chỉ có 「mặt tốt」.',
          accent: 'neutral',
        },
        {
          label: '下線部の文（①それ）',
          contentJp: 'しかし、①それ（＝よい{面|めん}）はほんの{一面|いちめん}に{過|す}ぎません。',
          contentVi: 'Câu gạch chân: Nhưng 「nó」 (＝ mặt tốt) chẳng qua chỉ là một mặt mà thôi.',
          accent: 'main',
        },
        {
          label: '直後の文（悪い面との対比）',
          contentJp: 'それによって{現|あらわ}れるかもしれない「{悪|わる}い{面|めん}」も{予測|よそく}できなければならない。',
          contentVi: 'Câu ngay sau: Phải dự đoán được cả 「mặt xấu」 có thể xuất hiện.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{便利|べんり}さや{自動化|じどうか}には「よい{面|めん}」だけでなく「{悪|わる}い{面|めん}」もある。{便利|べんり}さを{受|う}け{入|い}れるときは「{悪|わる}い{面|めん}」も{予測|よそく}できる{実力|じつりょく}を{身|み}につける{必要|ひつよう}がある。',
      summaryVi:
        'Sự tiện lợi và tự động hóa không chỉ có "mặt tốt" mà còn có cả "mặt xấu". Khi đón nhận sự tiện lợi, ta cần trang bị thực lực để lường trước cả những mặt xấu.',
      readingTipsVi: [
        'Quan sát từ lặp lại ngay sát từ chỉ thị: câu trước lặp 「よい面」 tới 2 lần, câu gạch chân dùng từ 「一面」 (một mặt), câu sau đối ứng bằng 「悪い面」 (mặt xấu) → suy ra ngay ①「それ」 ＝ 「よい面」.',
        'Thử ghép vào câu: 「よい面はほんの一面に過ぎません」 (Mặt tốt chỉ là một khía cạnh mà thôi) — hoàn toàn hợp nghĩa!',
      ],
      vocabNotes: [
        {
          term: '活発（な）',
          reading: 'かっぱつ',
          type: 'vocab',
          meaningVi: 'sôi nổi, tích cực, năng nổ',
        },
        {
          term: '依存する',
          reading: 'いぞんする',
          type: 'vocab',
          meaningVi: 'phụ thuộc, ỷ lại vào',
        },
        {
          term: '容易（な）',
          reading: 'ようい',
          type: 'vocab',
          meaningVi: 'dễ dàng',
        },
        {
          term: '内的能力',
          reading: 'ないてきのうりょく',
          type: 'vocab',
          meaningVi: 'năng lực nội tại (năng lực bên trong con người)',
        },
        {
          term: 'あたかも～ように',
          type: 'grammar',
          meaningVi: 'cứ như thể là ~ (N2)',
        },
        {
          term: '～に過ぎない',
          reading: '～にすぎない',
          type: 'grammar',
          meaningVi: 'chẳng qua chỉ là ~ mà thôi',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s6-p21-q1',
          number: 1,
          promptJp: '①[[それ]]は{何|なに}を{指|さ}しているか。',
          promptVi: '① "Điều đó (それ)" chỉ cái gì?',
          correctKey: '3',
          evidenceSentenceIds: ['s6-p21-p3-s3', 's6-p21-p3-s4', 's6-p21-p3-s5'],
          explanationVi:
            'Câu ngay trước nói: "Ban đầu 「mặt tốt」 hiện lên rất rõ, cứ như thể chỉ có 「mặt tốt」 vậy." Câu tiếp nối: "Nhưng ①nó chỉ là một mặt mà thôi" (cần dự đoán cả 「mặt xấu」). Vì thế ①「それ」 chính là 「よい面」 (đáp án 3).',
          options: [
            {
              key: '1',
              text: '{自動化|じどうか}すること',
              meaningVi: 'Việc tự động hóa',
              noteVi: 'Sai: Ghép vào thành "việc tự động hóa chỉ là một mặt" không ăn khớp với mạch 「よい面」 ↔ 「悪い面」.',
            },
            {
              key: '2',
              text: '{便利|べんり}さをどんどん{取|と}り{入|い}れること',
              meaningVi: 'Việc liên tục tiếp nhận sự tiện lợi',
              noteVi: 'Sai: Đây là chủ đề chung của câu trước, không phải thứ đối lập với 「悪い面」 để gọi là 「ほんの一面」.',
            },
            {
              key: '3',
              text: 'よい{面|めん}',
              meaningVi: 'Mặt tốt',
              noteVi: 'Đúng: Khớp tuyệt đối với 「あたかも『よい面』しかないように思えます。しかし、それはほんの一面に過ぎません」.',
            },
            {
              key: '4',
              text: '{悪|わる}い{面|めん}',
              meaningVi: 'Mặt xấu',
              noteVi: 'Sai: 「悪い面」 mới được nhắc đến ở câu sau chứ chưa xuất hiện trước ①「それ」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s6-p22',
      badge: '練習 22',
      titleVi: 'Thưởng thức nghệ thuật và cảm giác tự biểu đạt (鑑賞と自己表現)',
      sourceCitation: '林望『「芸術力」の磨きかた　鑑賞、そして自己表現へ』PHP研究所',
      strategyTipJp:
        '①「そういう{面|めん}」の{直前|ちょくぜん}の{文|ぶん}を{読|よ}み、{芸術|げいじゅつ}やスポーツを{見|み}ることで{得|え}られる{感覚|かんかく}・{側面|そくめん}を{特定|とくてい}しよう。',
      strategyTipVi:
        'Đọc kỹ câu ngay trước 「そういう面」: "Nhờ thưởng thức tác phẩm của họ (nghệ sĩ chuyên nghiệp), chúng ta có thể có cảm giác như thể chính mình vừa thể hiện một điều gì đó." Câu tiếp theo lấy thể thao làm ví dụ chứng minh sự tồn tại của 「そういう面」.',
      keywordsJp: ['{鑑賞|かんしょう}', '{表現|ひょうげん}', 'プロのアーティスト', '{代理人|だいりにん}', 'スポーツ'],
      themeVi: 'Vai trò của nghệ sĩ chuyên nghiệp: giúp người thưởng thức thỏa mãn khao khát tự biểu đạt',
      paragraphs: [
        {
          id: 's6-p22-p1',
          sentences: [
            {
              id: 's6-p22-p1-s1',
              jp: '{音楽|おんがく}にしろ、{美術|びじゅつ}にしろ、{演劇|えんげき}にしろ、それを{好|この}んで{鑑賞|かんしょう}する{人々|ひとびと}の{内面|ないめん}には、それぞれの{表現手法|ひょうげんしゅほう}に{憧|あこが}れる{気持|きも}ちがあるんだろうと{思|おも}います。',
              vi: 'Dù là âm nhạc, mỹ thuật hay kịch nghệ, tôi nghĩ sâu trong nội tâm của những người yêu thích thưởng thức chúng đều có niềm ngưỡng mộ đối với từng thủ pháp biểu đạt ấy.',
              roleTag: 'Đoạn 1: Tâm lý người thưởng thức',
            },
            {
              id: 's6-p22-p1-s2',
              jp: 'できることなら、{自分|じぶん}も{同|おな}じようにやってみたい。',
              vi: 'Nếu có thể, chính bản thân họ cũng muốn thử làm được như vậy.',
            },
            {
              id: 's6-p22-p1-s3',
              jp: 'けれどもふつうの{人|ひと}は、{自分|じぶん}で{表現|ひょうげん}できるほどの{技術|ぎじゅつ}はないし、そのための{訓練|くんれん}も{積|つ}んでいませんから、プロのように{歌|うた}ったり{描|か}いたりすることはできません。',
              vi: 'Thế nhưng người bình thường thì không có kỹ thuật đủ để tự mình thể hiện, cũng không tích lũy sự rèn luyện cho việc đó, nên không thể hát hay vẽ như dân chuyên nghiệp được.',
            },
            {
              id: 's6-p22-p1-s4',
              jp: '{試|ため}しにやってみても、{自分|じぶん}で{思|おも}い{描|えが}いていたような{歌|うた}や{絵|え}にはならないでしょう。',
              vi: 'Dù có thử làm đi nữa thì cũng chẳng thể thành bài hát hay bức tranh giống như mình hằng hình dung trong đầu.',
            },
          ],
        },
        {
          id: 's6-p22-p2',
          sentences: [
            {
              id: 's6-p22-p2-s1',
              jp: 'そこで、{人々|ひとびと}の{芸術欲|げいじゅつよく}を{満|み}たす{代理人|だいりにん}の{役割|やくわり}を{果|は}たしてくれるのが、プロのアーティストたちです。',
              vi: 'Vì thế, những người đảm nhận vai trò "người đại diện" giúp thỏa mãn khát khao nghệ thuật của mọi người chính là các nghệ sĩ chuyên nghiệp.',
              roleTag: 'Đoạn 2: Vai trò nghệ sĩ chuyên nghiệp',
            },
          ],
        },
        {
          id: 's6-p22-p3',
          sentences: [
            {
              id: 's6-p22-p3-s1',
              jp: '{彼|かれ}らの{作品|さくひん}を{鑑賞|かんしょう}することで、{私|わたし}たちは、あたかも{自分|じぶん}が{何|なに}かを{表現|ひょうげん}したような{気分|きぶん}になれる。',
              vi: 'Thông qua việc thưởng thức tác phẩm của họ, chúng ta có thể có được cảm giác như thể chính bản thân mình vừa biểu đạt một điều gì đó.',
              roleTag: 'Đoạn 3: Câu ngay trước từ chỉ thị',
            },
            {
              id: 's6-p22-p3-s2',
              jp: 'スポーツ（これも{広|ひろ}い{意味|いみ}の{芸術|アート}に{含|ふく}めていいでしょう）を{見|み}ているときの{気持|きも}ちを{思|おも}い{出|だ}してみれば、①[[そういう{面|めん}]]があるのは{明|あき}らかです。',
              vi: 'Nếu thử nhớ lại cảm xúc khi xem thể thao (thứ cũng có thể xếp vào nghệ thuật theo nghĩa rộng), ta sẽ thấy rõ ràng là có "khía cạnh như vậy".',
              roleTag: 'Câu chứa từ chỉ thị',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1・2段落（背景）',
          contentJp: 'ふつうの{人|ひと}は{自分|じぶん}で{表現|ひょうげん}できない → プロのアーティストが{芸術欲|げいじゅつよく}を{満|み}たす{代理人|だいりにん}になる。',
          contentVi: 'Người thường không tự thể hiện được → Nghệ sĩ chuyên nghiệp đóng vai trò "người đại diện" thỏa mãn khát khao nghệ thuật.',
          accent: 'neutral',
        },
        {
          label: '第3段落・1文目（直前の文）',
          contentJp: '{彼|かれ}らの{作品|さくひん}を{鑑賞|かんしょう}することで、あたかも{自分|じぶん}が{何|なに}かを{表現|ひょうげん}したような{気分|きぶん}になれる。',
          contentVi: 'Nhờ thưởng thức tác phẩm của nghệ sĩ, ta có cảm giác như chính mình vừa biểu đạt điều gì đó.',
          accent: 'contrast',
        },
        {
          label: '第3段落・2文目（①そういう面）',
          contentJp: 'スポーツを{見|み}ているときの{気持|きも}ちを{思|おも}い{出|だ}してみれば、①そういう{面|めん}があるのは{明|あき}らか。',
          contentVi: '①「そういう面」 ＝ khía cạnh có được cảm giác thỏa mãn như tự mình biểu đạt khi thưởng thức tác phẩm chuyên nghiệp.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{自分|じぶん}ではプロのように{表現|ひょうげん}できないが、プロのアーティストの{作品|さくひん}を{鑑賞|かんしょう}することで、あたかも{自分|じぶん}が{表現|ひょうげん}したような{満足感|まんぞくかん}を{得|え}られるという{面|めん}がある。',
      summaryVi:
        'Dù tự mình không thể biểu đạt như dân chuyên nghiệp, nhưng nhờ thưởng thức tác phẩm của các nghệ sĩ chuyên nghiệp, ta có thể nhận được cảm giác thỏa mãn như thể chính mình đã biểu đạt vậy.',
      readingTipsVi: [
        'Cẩn thận bẫy ở đáp án 4 (nhắc đến 「スポーツ」): thể thao chỉ là ví dụ tác giả đưa ra để người đọc kiểm chứng xem 「そういう面」 có tồn tại không, chứ bản thân 「そういう面」 phải chỉ về nội dung ở câu trước đó!',
        'Đáp án đúng diễn giải lại 「気分になれる」 thành 「満足感を得ること」 (kết hợp với ý 「芸術欲を満たす」 ở đoạn 2).',
      ],
      vocabNotes: [
        {
          term: '～にしろ、～にしろ',
          type: 'grammar',
          meaningVi: 'dù là ~ hay là ~ (N2)',
        },
        {
          term: '鑑賞する',
          reading: 'かんしょうする',
          type: 'vocab',
          meaningVi: 'thưởng thức (nghệ thuật, âm nhạc, hội họa...)',
        },
        {
          term: '憧れる',
          reading: 'あこがれる',
          type: 'vocab',
          meaningVi: 'ngưỡng mộ, khao khát, ao ước',
        },
        {
          term: '訓練を積む',
          reading: 'くんれんをつむ',
          type: 'expression',
          meaningVi: 'tích lũy sự rèn luyện, khổ luyện',
        },
        {
          term: '思い描く',
          reading: 'おもいえがく',
          type: 'vocab',
          meaningVi: 'hình dung, mường tượng trong đầu',
        },
        {
          term: '代理人',
          reading: 'だいりにん',
          type: 'vocab',
          meaningVi: 'người đại diện, người thay mặt',
        },
        {
          term: '役割を果たす',
          reading: 'やくわりをはたす',
          type: 'expression',
          meaningVi: 'hoàn thành vai trò, đảm nhận vai trò',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s6-p22-q1',
          number: 1,
          promptJp: '①[[そういう{面|めん}]]とは{何|なに}を{指|さ}しているか。',
          promptVi: '① "Khía cạnh như vậy (そういう面)" chỉ điều gì?',
          correctKey: '3',
          evidenceSentenceIds: ['s6-p22-p2-s1', 's6-p22-p3-s1', 's6-p22-p3-s2'],
          explanationVi:
            'Câu ngay trước ①「そういう面」 viết: "Bằng cách thưởng thức tác phẩm của họ (các nghệ sĩ chuyên nghiệp), chúng ta có thể có cảm giác như thể chính mình vừa biểu đạt điều gì đó." Kết hợp với đoạn 2 ("thỏa mãn khát khao nghệ thuật"), đáp án 3 diễn đạt chính xác nhất nội dung này.',
          options: [
            {
              key: '1',
              text: '{自分|じぶん}の{好|す}きな{音楽|おんがく}や{美術|びじゅつ}や{演劇|えんげき}など、それぞれの{表現手法|ひょうげんしゅほう}に{憧|あこが}れること',
              meaningVi: 'Ngưỡng mộ từng thủ pháp biểu đạt của âm nhạc, mỹ thuật, kịch nghệ mình thích.',
              noteVi: 'Sai: Đây là ý ở câu đầu đoạn 1, quá xa và không khớp mạch câu ngay trước 「そういう面」.',
            },
            {
              key: '2',
              text: 'プロと{同|おな}じようにやってみるが、{自分|じぶん}が{思|おも}い{描|えが}いていたようなものにならないこと',
              meaningVi: 'Thử làm giống dân chuyên nghiệp nhưng không thành được như mình hình dung.',
              noteVi: 'Sai: Ý ở cuối đoạn 1, không phải điều ta cảm nhận khi xem thể thao.',
            },
            {
              key: '3',
              text: 'プロの{作品|さくひん}を{鑑賞|かんしょう}することで{自分|じぶん}が{何|なに}かを{表現|ひょうげん}したような{満足感|まんぞくかん}を{得|え}ること',
              meaningVi: 'Nhờ thưởng thức tác phẩm chuyên nghiệp mà có được cảm giác thỏa mãn như chính mình vừa biểu đạt điều gì đó.',
              noteVi: 'Đúng: Tương ứng hoàn toàn với câu ngay trước 「彼らの作品を鑑賞することで、私たちは、あたかも自分が何かを表現したような気分になれる」.',
            },
            {
              key: '4',
              text: 'スポーツを{見|み}て、{自分|じぶん}もまるで{選手|せんしゅ}と{同|おな}じように{興奮|こうふん}した{気持|きも}ちになること',
              meaningVi: 'Xem thể thao và cảm thấy phấn khích y như cầu thủ.',
              noteVi: 'Sai bẫy: Thể thao chỉ là ví dụ để kiểm chứng 「そういう面」, và bài cũng không nói đến 「興奮した気持ち」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s6-p23',
      badge: '練習 23',
      titleVi: 'Vì sao người trẻ mất đi sức mạnh lên tiếng phàn nàn? (文句を言う力)',
      sourceCitation: '湯浅誠『どんとこい、貧困！』イースト・プレス',
      strategyTipJp:
        '「{損得勘定|そんとくかんじょう}（＝{損|そん}か{得|とく}かを{計算|けいさん}して{考|かんが}えること）」という{名詞|めいし}の{意味|いみ}と、{直前|ちょくぜん}の{段落|だんらく}の「{損|そん}をしてしまう」を{結|むす}びつけよう。',
      strategyTipVi:
        'Chú ý dạng 「指示語＋Danh từ」: 「損得勘定」 nghĩa là "tính toán được – mất / lời – lỗ". Hãy tìm ở đoạn ngay trước xem người trẻ đang tính toán thiệt hơn về hành động nào!',
      keywordsJp: ['{文句|もんく}を{言|い}う', '{損|そん}をする', '{藪蛇|やぶへび}', '{損得勘定|そんとくかんじょう}'],
      themeVi: 'Tâm lý tính toán thiệt hơn và bầu không khí cam chịu khiến người trẻ không dám lên tiếng phản đối',
      paragraphs: [
        {
          id: 's6-p23-p1',
          sentences: [
            {
              id: 's6-p23-p1-s1',
              jp: '{文句|もんく}を{言|い}うことはとても{大切|たいせつ}です。',
              vi: 'Việc lên tiếng phàn nàn (phản đối những điều bất hợp lý) là hết sức quan trọng.',
              roleTag: 'Đoạn 1: Chủ trương mở đầu',
            },
            {
              id: 's6-p23-p1-s2',
              jp: '{文句|もんく}を{言|い}う{力|ちから}をつけることも{必要|ひつよう}です。',
              vi: 'Việc rèn luyện sức mạnh để lên tiếng phàn nàn cũng rất cần thiết.',
            },
          ],
        },
        {
          id: 's6-p23-p2',
          sentences: [
            {
              id: 's6-p23-p2-s1',
              jp: 'ただ、いまは、{言|い}う「{力|ちから}」そのものが{若|わか}い{人|ひと}から{奪|うば}われている。',
              vi: 'Chỉ có điều, hiện nay ngay bản thân "sức mạnh" để lên tiếng đó đang bị tước đoạt khỏi tay người trẻ.',
              roleTag: 'Đoạn 2: Thực trạng',
            },
            {
              id: 's6-p23-p2-s2',
              jp: 'なぜか。',
              vi: 'Tại sao lại như vậy?',
            },
            {
              id: 's6-p23-p2-s3',
              jp: '{文句|もんく}を{言|い}うことで、{言|い}った{人自身|ひとじしん}が{損|そん}をしてしまうと{思|おも}わざるを{得|え}なくなっているからです。',
              vi: 'Bởi vì họ rơi vào tình thế buộc phải nghĩ rằng nếu lên tiếng phàn nàn thì chính bản thân người nói sẽ chịu thiệt.',
              roleTag: 'Lý do cốt lõi (損をする)',
            },
            {
              id: 's6-p23-p2-s4',
              jp: '{言|い}ったらもっと{状況|じょうきょう}が{悪|わる}くなる。',
              vi: 'Nói ra thì tình hình sẽ còn tệ hơn nữa.',
            },
            {
              id: 's6-p23-p2-s5',
              jp: '{職場|しょくば}で{疎|うと}んじられて、クビを{切|き}られるかもしれない。',
              vi: 'Có khi bị xa lánh ở nơi làm việc rồi bị sa thải mất.',
            },
            {
              id: 's6-p23-p2-s6',
              jp: '{藪蛇|やぶへび}だろう、ってことなんです。',
              vi: 'Nghĩa là sợ "chọc tổ ong vò vẽ" (làm chuyện thừa thãi rước họa vào thân) đấy.',
            },
          ],
        },
        {
          id: 's6-p23-p3',
          sentences: [
            {
              id: 's6-p23-p3-s1',
              jp: 'さらには①[[そんな{損得勘定|そんとくかんじょう}]]{以前|いぜん}に、「なにか{言|い}ったって、どうせどうにもならないよ」という{空気|くうき}が{社会全体|しゃかいぜんたい}を{覆|おお}っている。',
              vi: 'Hơn thế nữa, trước cả "sự tính toán thiệt hơn như thế", một bầu không khí kiểu "có nói gì đi nữa thì đằng nào cũng chẳng thay đổi được gì đâu" đang bao trùm toàn xã hội.',
              roleTag: 'Đoạn 3: Câu chứa từ chỉ thị',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第2段落（理由：損をする）',
          contentJp: '{文句|もんく}を{言|い}うことで、{言|い}った{人自身|ひとじしん}が「{損|そん}をしてしまう」→ {状況|じょうきょう}が{悪|わる}くなる、クビを{切|き}られる、{藪蛇|やぶへび}になる。',
          contentVi: 'Đoạn 2: Nghĩ rằng nói lời phàn nàn sẽ khiến bản thân chịu thiệt (tình hình tệ hơn, bị sa thải, rước họa vào thân).',
          accent: 'neutral',
        },
        {
          label: '第3段落（①そんな損得勘定）',
          contentJp: '①そんな{損得勘定|そんとくかんじょう} ＝ {文句|もんく}を{言|い}うことが、{自分|じぶん}にとって{得|とく}になるかどうか（{損|そん}か{得|とく}か）{考|かんが}えること。',
          contentVi: '①「そんな損得勘定」 ＝ việc tính toán xem lên tiếng phàn nàn có lợi hay có hại cho bản thân mình không.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{今|いま}の{若|わか}い{人|ひと}は、{文句|もんく}を{言|い}うと{自分|じぶん}が{損|そん}をする（{損得勘定|そんとくかんじょう}）と{思|おも}わされており、さらにその{以前|いぜん}に「{言|い}ってもどうにもならない」という{空気|くうき}が{社会|しゃかい}を{覆|おお}っている。',
      summaryVi:
        'Người trẻ ngày nay bị đặt vào tình thế nghĩ rằng lên tiếng phàn nàn sẽ chỉ chuốc thiệt vào thân (tính toán thiệt hơn), thậm chí trước cả điều đó là bầu không khí cam chịu "có nói cũng vô ích" đang bao trùm xã hội.',
      readingTipsVi: [
        'Hiểu rõ nghĩa danh từ đi sau từ chỉ thị: 「損得勘定」 ＝ 「損（thiệt）」＋「得（lợi）」＋「勘定（tính toán）」 → ghép với chủ thể hành động ở đoạn 2 là 「文句を言うこと」.',
        'Phân biệt bẫy rất tinh vi giữa đáp án 1 (「文句を言うこと」) và đáp án 2 (「文句を言う力をつけること」): đoạn 2 nói 「文句を言うことで…損をしてしまう」, không phải việc rèn luyện sức mạnh.',
      ],
      vocabNotes: [
        {
          term: '文句を言う',
          reading: 'もんくをいう',
          type: 'expression',
          meaningVi: 'phàn nàn, than phiền, lên tiếng bất bình',
        },
        {
          term: '～ざるを得ない',
          reading: '～ざるをえない',
          type: 'grammar',
          meaningVi: 'buộc phải ~, không thể không ~ (N2)',
        },
        {
          term: '疎んじる',
          reading: 'うとんじる',
          type: 'vocab',
          meaningVi: 'xa lánh, ghẻ lạnh, coi nhẹ',
        },
        {
          term: 'クビを切られる',
          reading: 'クビをきられる',
          type: 'expression',
          meaningVi: 'bị sa thải, bị đuổi việc',
        },
        {
          term: '藪蛇',
          reading: 'やぶへび',
          type: 'vocab',
          meaningVi: 'bới lông tìm vết, làm chuyện thừa rước họa vào thân (chú thích 1 trong sách)',
          noteVi: 'よけいなことをして、かえって自分にとって悪い結果になること。',
        },
        {
          term: '損得勘定',
          reading: 'そんとくかんじょう',
          type: 'vocab',
          meaningVi: 'sự tính toán thiệt hơn, tính lời tính lỗ',
        },
        {
          term: '覆う',
          reading: 'おおう',
          type: 'vocab',
          meaningVi: 'bao phủ, bao trùm',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s6-p23-q1',
          number: 1,
          promptJp: '①[[そんな{損得勘定|そんとくかんじょう}]]とは、{何|なに}を{指|さ}しているか。',
          promptVi: '① "Sự tính toán thiệt hơn như thế (そんな損得勘定)" chỉ điều gì?',
          correctKey: '1',
          evidenceSentenceIds: ['s6-p23-p2-s3', 's6-p23-p2-s4', 's6-p23-p2-s5', 's6-p23-p3-s1'],
          explanationVi:
            'Đoạn 2 giải thích rằng người trẻ buộc phải nghĩ nếu lên tiếng phàn nàn (文句を言う) thì chính mình sẽ bị thiệt (損をする), tình hình xấu đi, bị sa thải, rước họa vào thân. Đoạn 3 gói gọn toàn bộ suy nghĩ đó bằng cụm 「そんな損得勘定」 ＝ việc cân đo xem lên tiếng phàn nàn có lợi cho bản thân hay không (đáp án 1).',
          options: [
            {
              key: '1',
              text: '{文句|もんく}を{言|い}うことが、{自分|じぶん}にとって{得|とく}になるかどうか{考|かんが}えること',
              meaningVi: 'Suy nghĩ xem việc lên tiếng phàn nàn có mang lại lợi ích cho bản thân hay không.',
              noteVi: 'Đúng: Khớp chính xác ý 「文句を言うことで損をしてしまう」 và nghĩa của từ 「損得勘定」.',
            },
            {
              key: '2',
              text: '{文句|もんく}を{言|い}う{力|ちから}をつけることが、{自分|じぶん}にとって{得|とく}になるかどうか{考|かんが}えること',
              meaningVi: 'Suy nghĩ xem việc rèn luyện sức mạnh phàn nàn có lợi cho bản thân hay không.',
              noteVi: 'Sai bẫy: Đối tượng tính toán ở đoạn 2 là 「文句を言うこと」, không phải 「力をつけること」.',
            },
            {
              key: '3',
              text: 'クビを{切|き}られることが、{自分|じぶん}にとって{得|とく}になるように{変|か}えようとすること',
              meaningVi: 'Cố biến việc bị sa thải thành điều có lợi cho bản thân.',
              noteVi: 'Sai hoàn toàn: Bài chỉ nêu bị sa thải như một ví dụ của việc chịu thiệt (損).',
            },
            {
              key: '4',
              text: '{自分|じぶん}が{損|そん}をしていると{思|おも}われる{状況|じょうきょう}を、{得|とく}になるように{変|か}えようとすること',
              meaningVi: 'Cố thay đổi tình huống bị cho là thua thiệt thành có lợi.',
              noteVi: 'Sai: Đoạn 2 không nói đến việc biến tình huống thua thiệt thành có lợi.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s6-p24',
      badge: '練習 24',
      titleVi: 'Học kiến thức chuyên ngành hay học "cách xử lý đối tượng"? (学問の方法論)',
      sourceCitation: '養老孟司『まともな人』中央公論新社',
      strategyTipJp:
        '「{包丁|ほうちょう}」「{経済|けいざい}」「{女房|にょうぼう}」といった{具体例|ぐたいれい}の{奥|おく}にある{共通点|きょうつうてん}（＝{対象|たいしょう}の{取|と}り{扱|あつか}い{方|かた}）をつかもう。',
      strategyTipVi:
        'Đoạn 2 dùng hàng loạt ví dụ (con dao bếp, kinh tế, người vợ) để minh họa cho cùng một khái niệm cốt lõi: không phải học bản thân đối tượng/kiến thức, mà phải học 「cách xử lý đối tượng」 (phương pháp luận). Đừng bị mắc bẫy chọn riêng lẻ một ví dụ cụ thể!',
      keywordsJp: ['{学問|がくもん}', '{対象|たいしょう}', '{方法論|ほうほうろん}', '{取|と}り{扱|あつか}い{方|かた}', '{大学|だいがく}'],
      themeVi: 'Đại học nên dạy phương pháp luận — cách xử lý đối tượng — thay vì chỉ dạy kiến thức phân theo từng môn',
      paragraphs: [
        {
          id: 's6-p24-p1',
          sentences: [
            {
              id: 's6-p24-p1-s1',
              jp: '{日本|にほん}では、{経済|けいざい}のことを「{知|し}っている」{人|ひと}が{経済|けいざい}の{専門家|せんもんか}である。',
              vi: 'Ở Nhật Bản, người "biết" về kinh tế được gọi là chuyên gia kinh tế.',
              roleTag: 'Đoạn 1: Thực trạng phân loại học vấn',
            },
            {
              id: 's6-p24-p1-s2',
              jp: '{医学|いがく}の{知識|ちしき}のある{人|ひと}が{医師|いし}。',
              vi: 'Người có kiến thức về y học là bác sĩ.',
            },
            {
              id: 's6-p24-p1-s3',
              jp: '{法律|ほうりつ}の{知識|ちしき}のある{人|ひと}が{法律|ほうりつ}の{専門家|せんもんか}。',
              vi: 'Người có kiến thức về pháp luật là chuyên gia pháp luật.',
            },
            {
              id: 's6-p24-p1-s4',
              jp: 'つまり{学問|がくもん}をその{対象|たいしょう}によって{分類|ぶんるい}している。',
              vi: 'Tức là người ta đang phân loại học thuật dựa theo "đối tượng" của nó.',
            },
            {
              id: 's6-p24-p1-s5',
              jp: 'これが{変|へん}だということは、{少|すこ}し{考|かんが}えたら、わかるはずである。',
              vi: 'Chỉ cần suy nghĩ một chút, hẳn ai cũng thấy điều này thật kỳ lạ.',
            },
          ],
        },
        {
          id: 's6-p24-p2',
          sentences: [
            {
              id: 's6-p24-p2-s1',
              jp: '{料理|りょうり}には{包丁|ほうちょう}を{使|つか}う。',
              vi: 'Khi nấu ăn người ta dùng dao bếp.',
              roleTag: 'Đoạn 2: Ẩn dụ & Phương pháp luận',
            },
            {
              id: 's6-p24-p2-s2',
              jp: '{包丁|ほうちょう}の{使|つか}い{方|かた}、{研|と}ぎ{方|かた}、{選|えら}び{方|かた}には、{共通|きょうつう}の{原則|げんそく}があるはずである。',
              vi: 'Trong cách dùng, cách mài, cách chọn dao bếp hẳn phải có những nguyên tắc chung.',
            },
            {
              id: 's6-p24-p2-s3',
              jp: '{学問|がくもん}ではそれを{方法論|ほうほうろん}という。',
              vi: 'Trong học thuật, người ta gọi điều đó là "phương pháp luận".',
            },
            {
              id: 's6-p24-p2-s4',
              jp: '{包丁|ほうちょう}をどう{扱|あつか}うか。',
              vi: 'Xử lý con dao như thế nào?',
            },
            {
              id: 's6-p24-p2-s5',
              jp: '{学|まな}ばなくてはならないのは、それである。',
              vi: 'Thứ mà chúng ta buộc phải học chính là điều đó.',
            },
            {
              id: 's6-p24-p2-s6',
              jp: '{経済学|けいざいがく}を{学|まな}ぶのではない。',
              vi: 'Không phải là học kinh tế học.',
            },
            {
              id: 's6-p24-p2-s7',
              jp: '{経済|けいざい}の{取|と}り{扱|あつか}い{方|かた}を{学|まな}ぶ。',
              vi: 'Mà là học "cách xử lý kinh tế".',
              roleTag: 'Trọng tâm quy chiếu',
            },
            {
              id: 's6-p24-p2-s8',
              jp: 'それは{女房|にょうぼう}の{扱|あつか}い{方|かた}を{学|まな}ぶのと、{同|おな}じか{違|ちが}うか。',
              vi: 'Điều đó so với việc học cách cư xử với vợ thì giống hay khác nhau?',
            },
            {
              id: 's6-p24-p2-s9',
              jp: '{同|おな}じかもしれないし、{違|ちが}うかもしれない。',
              vi: 'Có thể là giống, cũng có thể là khác.',
            },
          ],
        },
        {
          id: 's6-p24-p3',
          sentences: [
            {
              id: 's6-p24-p3-s1',
              jp: '{大学|だいがく}では①[[そういうこと]]を{教|おし}えなくてはいけない。',
              vi: 'Ở trường đại học, người ta phải dạy "những điều như vậy".',
              roleTag: 'Đoạn 3: Câu chứa từ chỉ thị',
            },
            {
              id: 's6-p24-p3-s2',
              jp: '{私|わたし}はそう{思|おも}うが、そうではなくて、{医学|いがく}を{教|おし}えたり、{経済学|けいざいがく}を{教|おし}えたり、{法学|ほうがく}を{教|おし}えたりする。',
              vi: 'Tôi nghĩ vậy, thế nhưng thực tế không phải thế mà họ lại đi dạy y học, dạy kinh tế học, dạy luật học.',
            },
            {
              id: 's6-p24-p3-s3',
              jp: 'これでは{役|やく}に{立|た}たなくて{当然|とうぜん}である。',
              vi: 'Như vậy thì chẳng giúp ích được gì cũng là chuyện đương nhiên thôi.',
              roleTag: 'Kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（批判する現状）',
          contentJp: '{学問|がくもん}を「{対象|たいしょう}（{経済|けいざい}・{医学|いがく}・{法律|ほうりつ}）」の{知識|ちしき}で{分類|ぶんるい}している → 変だ。',
          contentVi: 'Hiện trạng bị phê phán: Chỉ phân loại học thuật theo kiến thức về từng đối tượng (kinh tế, y học, luật).',
          accent: 'neutral',
        },
        {
          label: '第2段落（学ぶべきもの＝方法論）',
          contentJp: '{包丁|ほうちょう}をどう{扱|あつか}うか／{経済|けいざい}の{取|と}り{扱|あつか}い{方|かた}／{女房|にょうぼう}の{扱|あつか}い{方|かた} ＝ 「{対象|たいしょう}の{取|と}り{扱|あつか}い{方|かた}（{方法論|ほうほうろん}）」。',
          contentVi: 'Thứ cần học: Phương pháp luận — cách xử lý/ứng xử với đối tượng (minh họa bằng dao bếp, kinh tế, vợ).',
          accent: 'contrast',
        },
        {
          label: '第3段落（①そういうこと）',
          contentJp: '{大学|だいがく}では①そういうこと（＝{対象|たいしょう}の{取|と}り{扱|あつか}い{方|かた}）を{教|おし}えなくてはいけない。',
          contentVi: 'Kết luận: Đại học phải dạy ①「そういうこと」 ＝ cách xử lý đối tượng (chứ không phải kiến thức môn học đơn thuần).',
          accent: 'main',
        },
      ],
      summaryJp:
        '{大学|だいがく}では{医学|いがく}・{経済学|けいざいがく}・{法学|ほうがく}といった{専門知識|せんもんちしき}ではなく、{学問|がくもん}の{方法論|ほうほうろん}、つまり「{対象|たいしょう}の{取|と}り{扱|あつか}い{方|かた}」を{教|おし}えなくてはいけない。',
      summaryVi:
        'Ở đại học không nên chỉ dạy kiến thức chuyên ngành như y học, kinh tế học, luật học mà phải dạy phương pháp luận — tức là "cách xử lý đối tượng".',
      readingTipsVi: [
        'Khi một từ chỉ thị như 「そういうこと」 đứng ở đầu đoạn mới, nó thường tóm gọn Ý KHÁI QUÁT của cả đoạn trước, chứ không chỉ một ví dụ đơn lẻ ở câu sát nó (cẩn thận bẫy đáp án 1 「包丁」 và đáp án 3 「女房」!).',
        'Chú ý đối chiếu ở câu sau 「そうではなくて、医学・経済学・法学を教えたりする」 → loại ngay đáp án 4 (「専門の知識」).',
      ],
      vocabNotes: [
        {
          term: '対象',
          reading: 'たいしょう',
          type: 'vocab',
          meaningVi: 'đối tượng',
        },
        {
          term: '包丁',
          reading: 'ほうちょう',
          type: 'vocab',
          meaningVi: 'dao làm bếp',
        },
        {
          term: '研ぐ',
          reading: 'とぐ',
          type: 'vocab',
          meaningVi: 'mài (dao), vo (gạo)',
        },
        {
          term: '方法論',
          reading: 'ほうほうろん',
          type: 'vocab',
          meaningVi: 'phương pháp luận',
        },
        {
          term: '取り扱い方',
          reading: 'とりあつかいかた',
          type: 'vocab',
          meaningVi: 'cách xử lý, cách sử dụng, cách đối xử',
        },
        {
          term: '女房',
          reading: 'にょうぼう',
          type: 'vocab',
          meaningVi: 'vợ (cách gọi thân mật/cổ điển của chồng)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s6-p24-q1',
          number: 1,
          promptJp: '①[[そういうこと]]は{何|なに}を{指|さ}しているか。',
          promptVi: '① "Điều như vậy (そういうこと)" chỉ điều gì?',
          correctKey: '2',
          evidenceSentenceIds: ['s6-p24-p1-s4', 's6-p24-p2-s3', 's6-p24-p2-s5', 's6-p24-p2-s7', 's6-p24-p3-s1'],
          explanationVi:
            'Đoạn 2 nhấn mạnh thứ phải học không phải là bản thân môn học mà là phương pháp luận: cách xử lý dao bếp (包丁をどう扱うか), cách xử lý kinh tế (経済の取り扱い方), cách cư xử với vợ (女房の扱い方). Khái quát hóa lại cùng với từ 「対象」 ở đoạn 1, điều đại học phải dạy (①そういうこと) chính là 「対象の取り扱い方」 (cách xử lý đối tượng — đáp án 2).',
          options: [
            {
              key: '1',
              text: '{包丁|ほうちょう}の{研|と}ぎ{方|かた}、{選|えら}び{方|かた}',
              meaningVi: 'Cách mài và cách chọn dao bếp',
              noteVi: 'Sai: Chỉ là một ví dụ ẩn dụ để giải thích về "phương pháp luận", không phải thứ đại học phải dạy.',
            },
            {
              key: '2',
              text: '{対象|たいしょう}の{取|と}り{扱|あつか}い{方|かた}',
              meaningVi: 'Cách xử lý đối tượng',
              noteVi: 'Đúng: Khái quát chính xác toàn bộ đoạn 2 (phương pháp luận / cách xử lý đối tượng học thuật).',
            },
            {
              key: '3',
              text: '{女房|にょうぼう}の{取|と}り{扱|あつか}い{方|かた}',
              meaningVi: 'Cách ứng xử với vợ',
              noteVi: 'Sai bẫy: Dù nằm ở câu gần nhất nhưng chỉ là phép so sánh ví von, không phải nội dung giảng dạy ở đại học.',
            },
            {
              key: '4',
              text: '{専門|せんもん}の{知識|ちしき}',
              meaningVi: 'Kiến thức chuyên môn',
              noteVi: 'Sai ngược nghĩa: Tác giả phê phán việc đại học chỉ dạy kiến thức chuyên môn (y học, kinh tế học, luật học).',
            },
          ],
        },
      ],
    },
  ],
};
