import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01Contrast: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-contrast',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 1) [{対比|たいひ}] ほかのものと{比|くら}べる',
  titleVi: 'Phần 1 · Kỹ năng 1: [Đối chiếu] So sánh với đối tượng khác',
  subtitle: '3 bài đọc mẫu chuyên sâu (例題1, 例題2, 例題3) kèm dịch song ngữ từng câu, sơ đồ đối chiếu, từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 4–9 (PDF tr. 11–16)',
  introNoteJp:
    '{重要|じゅうよう}なことやもの（A）を{説明|せつめい}するとき、ほかのことやもの（B）と「{比|くら}べて」{述|の}べることが{多|おお}い。（これを「{対比|たいひ}」という）',
  introNoteVi:
    'Khi muốn giải thích điều/vật quan trọng (A), tác giả thường so sánh nó với điều/vật khác (B) — gọi là phép "Đối chiếu" (対比). So sánh với (B) sẽ làm nổi bật đặc điểm của (A). Nắm được phép đối chiếu và "điểm khác biệt" sẽ thấy ngay trọng tâm bài đọc!',
  passages: [
    {
      id: 'dokkai-p1-ex1',
      badge: '例題 1',
      titleVi: 'Họp trực tuyến (電子会議) vs Họp thông thường (普通の会議)',
      strategyTipJp:
        '（B）と{比|くら}べると、（A）の{特徴|とくちょう}が「はっきり」する。「{対比|たいひ}」をつかむと、{文章|ぶんしょう}のポイントが{見|み}えてくる！',
      strategyTipVi:
        'Khoanh tròn 2 đối tượng đang được đối chiếu và chú ý các từ nối đối chiếu như 「それに対し」「一方」「反対に」 cùng các từ nối ngược nghĩa như 「しかし」「だが」.',
      keywordsJp: ['{電子会議|でんしかいぎ}', '{普通|ふつう}の{会議|かいぎ}', '「{周囲|しゅうい}」', '{思考|しこう}'],
      themeVi: 'Ưu điểm của họp trực tuyến (電子会議) so với họp trực tiếp thông thường',
      paragraphs: [
        {
          id: 'ex1-p1',
          sentences: [
            {
              id: 'ex1-p1-s1',
              jp: '{近年|きんねん}、インターネットやLANを{利用|りよう}して{行|おこな}う{会議|かいぎ}、いわゆる{電子会議|でんしかいぎ}が{広|ひろ}まっている。',
              vi: 'Những năm gần đây, hình thức họp sử dụng Internet hoặc mạng LAN — cái gọi là "họp điện tử (họp trực tuyến)" — đang ngày càng phổ biến.',
              roleTag: 'Giới thiệu chủ đề',
            },
            {
              id: 'ex1-p1-s2',
              jp: '{電子会議|でんしかいぎ}の{長所|ちょうしょ}は{会場|かいじょう}に{参加者|さんかしゃ}が{集|あつ}まらなくてもいいことだが、それだけではない。',
              vi: 'Ưu điểm của họp trực tuyến là người tham gia không cần phải tập trung đến hội trường, nhưng không chỉ có thế.',
              roleTag: 'Mở ý (Chưa phải ý chính)',
            },
            {
              id: 'ex1-p1-s3',
              jp: '{一般|いっぱん}に、{普通|ふつう}の{会議|かいぎ}では、「{周囲|しゅうい}の{目|め}」が{気|き}になって、だれか（{特|とく}に{目上|めうえ}の{人|ひと}）が{発言|はつげん}している{間|あいだ}「うんうん」とうなずいたりして「{聞|き}いていますよ」という{態度|たいど}を「{周囲|しゅうい}」に{示|しめ}し{続|つづ}けることに{意識|いしき}が{向|む}かってしまう。',
              vi: 'Thông thường, trong các cuộc họp bình thường, vì để ý đến "ánh mắt xung quanh", nên trong lúc ai đó (đặc biệt là cấp trên) đang phát biểu, tâm trí người nghe lại bị hướng vào việc liên tục gật gù "vâng, vâng" để thể hiện thái độ "tôi đang lắng nghe đây" với mọi người xung quanh.',
              roleTag: 'Đối tượng B (Họp thường)',
            },
            {
              id: 'ex1-p1-s4',
              jp: 'しかし、{実|じつ}はその{間|あいだ}、{思考|しこう}のほうはストップしてしまいやすい。',
              vi: 'Thế nhưng, thực ra trong khoảng thời gian đó, luồng suy nghĩ (tư duy) của họ lại rất dễ bị ngừng trệ.',
              roleTag: 'Nhược điểm của B',
            },
            {
              id: 'ex1-p1-s5',
              jp: 'それに{対|たい}し、{電子会議|でんしかいぎ}の{場合|ばあい}は、「{周囲|しゅうい}」を{気|き}にする{必要|ひつよう}がなく、{自分|じぶん}の{思考|しこう}を{止|と}めずにほかの{人|ひと}の{発言|はつげん}が{聞|き}ける。',
              vi: 'Trái lại, trong trường hợp họp trực tuyến, không cần phải bận tâm đến "những người xung quanh", nên có thể nghe người khác phát biểu mà không làm gián đoạn suy nghĩ của bản thân.',
              roleTag: 'Đối tượng A (Họp trực tuyến)',
            },
            {
              id: 'ex1-p1-s6',
              jp: 'その{結果|けっか}、{新|あたら}しいアイデアが{浮|う}かぶことが{多|おお}いのである。',
              vi: 'Kết quả là, họ thường nảy ra nhiều ý tưởng mới hơn.',
              roleTag: 'Kết luận / Ý chính',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '普通の会議（B）',
          contentJp: '「{周囲|しゅうい}」が{気|き}になる → {しかし}、{実|じつ}はその{間|あいだ}、{思考|しこう}のほうはストップしてしまいやすい。',
          contentVi: 'Bận tâm đến ánh mắt xung quanh → Nhưng thực tế trong lúc đó, tư duy lại dễ bị dừng lại.',
          accent: 'neutral',
        },
        {
          label: '対比（それに対し）',
          contentJp: '{電子会議|でんしかいぎ}の{場合|ばあい}は、「{周囲|しゅうい}」を{気|き}にする{必要|ひつよう}がなく、{自分|じぶん}の{思考|しこう}を{止|と}めずに{聞|き}ける。',
          contentVi: 'Trái lại, với họp trực tuyến, không cần để ý xung quanh, có thể nghe mà không dừng luồng suy nghĩ.',
          accent: 'contrast',
        },
        {
          label: '結論（その結果）',
          contentJp: '{新|あたら}しいアイデアが{浮|う}かぶことが{多|おお}いのである。',
          contentVi: 'Kết quả là rất dễ nảy ra các ý tưởng mới.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{普通|ふつう}の{会議|かいぎ}では「{周囲|しゅうい}」が{気|き}になって、{思考|しこう}がストップしてしまいやすいが、{電子会議|でんしかいぎ}では{自分|じぶん}の{思考|しこう}を{止|と}めなくてもいいので、{新|あたら}しいアイデアが{出|で}やすくなる。',
      summaryVi:
        'Trong cuộc họp thông thường, người ta hay để ý đến xung quanh nên dễ bị ngừng suy nghĩ; còn trong họp trực tuyến, vì không phải ngắt quãng tư duy nên dễ nảy sinh ý tưởng mới hơn.',
      readingTipsVi: [
        'Hãy khoanh tròn 2 khái niệm đối lập nhau: 「普通の会議」 ↔ 「電子会議」.',
        'Chú ý các từ nối báo hiệu phép đối chiếu như 「それに対し」 (trái lại), 「一方」 (mặt khác), 「反対に」 (ngược lại).',
        'Chú ý các từ nối nghịch tiếp như 「しかし」「だが」「でも」「～が」 — điều tác giả muốn nhấn mạnh thường nằm ngay phía sau.',
      ],
      vocabNotes: [
        {
          term: 'いわゆる',
          type: 'expression',
          meaningVi: 'cái gọi là, thường được gọi là',
          noteVi: 'Dùng để dẫn vào thuật ngữ phổ biến trong xã hội.',
        },
        {
          term: '～だけではない',
          type: 'grammar',
          meaningVi: 'không chỉ có thế / không chỉ dừng lại ở ~',
          noteVi: 'Báo hiệu ý chính thật sự sẽ được trình bày ở các câu tiếp theo (rất hay gặp làm bẫy nhiễu ở đáp án 3!).',
        },
        {
          term: 'うなずく',
          reading: 'うなずく',
          type: 'vocab',
          meaningVi: 'gật đầu (tỏ ý đồng tình / đang nghe)',
        },
        {
          term: '意識が向かう',
          reading: 'いしきがむかう',
          type: 'expression',
          meaningVi: 'sự chú ý / tâm trí bị hướng về phía ~',
        },
        {
          term: '思考',
          reading: 'しこう',
          type: 'vocab',
          meaningVi: 'tư duy, sự suy nghĩ',
        },
        {
          term: 'アイデアが浮かぶ',
          reading: 'アイデアがうかぶ',
          type: 'expression',
          meaningVi: 'nảy ra ý tưởng (chú ý động từ 浮かぶ)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-ex1-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào phù hợp nhất với nội dung của đoạn văn này?',
          correctKey: '1',
          evidenceSentenceIds: ['ex1-p1-s5', 'ex1-p1-s6'],
          explanationVi:
            'Trọng tâm bài đọc đối chiếu giữa họp thông thường (dễ bị phân tâm bởi ánh mắt xung quanh khiến tư duy dừng lại) và họp trực tuyến (không cần để ý xung quanh, giữ được mạch tư duy → kết quả là dễ nảy ra ý tưởng mới). Do đó đáp án 1 là chính xác nhất.',
          options: [
            {
              key: '1',
              text: '{普通|ふつう}の{会議|かいぎ}より{電子会議|でんしかいぎ}のほうが、アイデアが{出|で}やすい。',
              meaningVi: 'So với họp thông thường thì họp trực tuyến dễ nảy ra ý tưởng hơn.',
              noteVi: 'Đúng: Khớp hoàn toàn với câu kết luận 「その結果、新しいアイデアが浮かぶことが多いのである」.',
            },
            {
              key: '2',
              text: '{普通|ふつう}の{会議|かいぎ}より{電子会議|でんしかいぎ}のほうが、{周囲|しゅうい}が{気|き}になる。',
              meaningVi: 'So với họp thông thường thì họp trực tuyến khiến người ta để ý xung quanh hơn.',
              noteVi: 'Sai (đảo ngược đối tượng): Người để ý xung quanh là ở 「普通の会議」.',
            },
            {
              key: '3',
              text: '{電子会議|でんしかいぎ}は{普通|ふつう}の{会議|かいぎ}と{違|ちが}って、わざわざ{会場|かいじょう}に{行|い}かなくてもよい。',
              meaningVi: 'Khác với họp thường, họp trực tuyến không cần mất công đến hội trường.',
              noteVi: 'Chưa phải ý chính (bẫy): Bài viết nói rõ 「それだけではない」 (không chỉ có thế), nên đây chỉ là phần mào đầu chứ không phải nội dung trọng tâm toàn bài.',
            },
            {
              key: '4',
              text: '{電子会議|でんしかいぎ}は{普通|ふつう}の{会議|かいぎ}より、{考|かんが}える{時間|じかん}が{短|みじか}い。',
              meaningVi: 'Họp trực tuyến có thời gian suy nghĩ ngắn hơn họp thông thường.',
              noteVi: 'Sai: Bài đọc không hề nói thời gian suy nghĩ ngắn hơn.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-ex2',
      badge: '例題 2',
      titleVi: 'Tình yêu và việc đọc sách (吉本隆明 — Yoshimoto Takaaki)',
      sourceCitation: '吉本隆明『読書の方法 なにを、どう読むか』光文社',
      strategyTipJp:
        '{段落|だんらく}がたくさんある{長|なが}い{文章|ぶんしょう}でも、「{対比|たいひ}」に{注目|ちゅうもく}すると、{段落同士|だんらくどうし}の{関係|かんけい}がわかりやすくなる。',
      strategyTipVi:
        'Với bài nhiều đoạn, hãy gom các đoạn thành từng nhóm đối lập nhau bằng các liên từ mở đầu đoạn: 「また」 (tiếp nối cùng chiều) vs 「だが」 (đảo chiều đối chiếu) và 「～からだ」 (giải thích lý do).',
      keywordsJp: ['{大恋愛|だいれんあい}', '{本|ほん}', '{読|よ}む'],
      themeVi: 'Mối quan hệ giữa các giai đoạn tình yêu và việc đọc sách',
      paragraphs: [
        {
          id: 'ex2-p1',
          sentences: [
            {
              id: 'ex2-p1-s1',
              jp: 'もしただいま{大恋愛|だいれんあい}の{最中|さいちゅう}だったら、{本|ほん}など{読|よ}むことをおすすめしない。',
              vi: 'Nếu hiện tại bạn đang ở giữa một cuộc tình say đắm, tôi không khuyên bạn đọc sách hay những thứ tương tự đâu.',
              roleTag: 'Đoạn 1: Khi đang yêu (Nhóm A)',
            },
            {
              id: 'ex2-p1-s2',
              jp: 'とくに{恋愛小説|れんあいしょうせつ}など、{間違|まちが}っても{読|よ}んじゃいけない。',
              vi: 'Đặc biệt là tiểu thuyết tình yêu thì dù có nhầm lẫn cũng tuyệt đối đừng đọc.',
            },
            {
              id: 'ex2-p1-s3',
              jp: 'たとえバルザックの『{谷間|たにま}のゆり』のような{純愛小説|じゅんあいしょうせつ}の{傑作|けっさく}をもってきても、トルストイの『アンナ・カレーニナ』のような{不倫小説|ふりんしょうせつ}の{傑作|けっさく}をもってきても、あなたが{現|げん}に{夢中|むちゅう}でうちこんでいる{恋愛|れんあい}の{生|なま}なましい{体験|たいけん}に{比|くら}べたら、{色|いろ}あせてしまうにちがいないからだ。',
              vi: 'Bởi vì dẫu có mang kiệt tác tiểu thuyết tình yêu thuần khiết như "Bông huệ trong thung lũng" của Balzac hay kiệt tác tiểu thuyết ngoại tình như "Anna Karenina" của Tolstoy ra đi chăng nữa, thì so với trải nghiệm tình yêu sống động mà bạn đang say mê đắm chìm ở thực tại, chúng chắc chắn cũng sẽ trở nên nhạt nhòa mà thôi.',
            },
          ],
        },
        {
          id: 'ex2-p2',
          sentences: [
            {
              id: 'ex2-p2-s1',
              jp: 'また{恋愛中|れんあいちゅう}の{相手|あいて}の{恋人|こいびと}に、{本|ほん}の{話|はなし}など{仕掛|しか}けてはいけない。',
              vi: 'Hơn nữa, với người yêu mà mình đang hẹn hò, cũng đừng khơi gợi mấy chuyện sách vở làm gì.',
              roleTag: 'Đoạn 2: Tiếp nối Nhóm A (また)',
            },
            {
              id: 'ex2-p2-s2',
              jp: 'たとえば{遊園地|ゆうえんち}に{行|い}って{黙|だま}って{恋人|こいびと}とジェット・コースターに{乗|の}って{遊|あそ}ぶことに{比|くら}べたら、ずっと{不毛|ふもう}なお{喋|しゃべ}りにすぎないからだ。',
              vi: 'Bởi vì so với việc đi công viên giải trí rồi chẳng cần nói lời nào cùng người yêu chơi tàu lượn siêu tốc, thì mấy câu chuyện sách vở đó chẳng qua chỉ là cuộc tán gẫu vô bổ mà thôi.',
            },
          ],
        },
        {
          id: 'ex2-p3',
          sentences: [
            {
              id: 'ex2-p3-s1',
              jp: 'だがおなじ{本|ほん}を{読|よ}むことでも、おなじ{本|ほん}の{話|はなし}でもいいからやってみたほうがいい。',
              vi: 'Thế nhưng, dù là đọc sách hay kể chuyện sách vở cũng được, bạn lại nên thử làm điều đó.',
              roleTag: 'Đoạn 3: Đảo chiều (だが)',
            },
            {
              id: 'ex2-p3-s2',
              jp: 'もしも{恋愛|れんあい}が{峠|とうげ}をこえたと{思|おも}えたり、これは{失敗|しっぱい}だったと{思|おも}えたりしたときには。',
              vi: 'Vào những lúc bạn cảm thấy tình yêu đã qua thời đỉnh cao (sắp tàn), hoặc cảm thấy cuộc tình này là một thất bại.',
              roleTag: 'Điều kiện của Nhóm B',
            },
          ],
        },
        {
          id: 'ex2-p4',
          sentences: [
            {
              id: 'ex2-p4-s1',
              jp: '{本|ほん}には{恋愛|れんあい}の{終|お}りや{失恋|しつれん}の{辛|つら}さを、もとに{返|かえ}す{力|ちから}はないが、あなたの{恋愛|れんあい}の{終|お}りや{失恋|しつれん}をもう{一度|いちど}、あなたが{体験|たいけん}したよりもっと{巨|おお}きく、もっと{深|ふか}く{体験|たいけん}させてくれる{力|ちから}があるからだ。',
              vi: 'Bởi vì sách tuy không có sức mạnh đảo ngược sự tan vỡ của tình yêu hay nỗi đau thất tình trở lại như cũ, nhưng sách lại có sức mạnh giúp bạn trải nghiệm lại một lần nữa sự kết thúc và nỗi thất tình ấy một cách lớn lao hơn và sâu sắc hơn cả những gì chính bạn từng trải qua.',
              roleTag: 'Đoạn 4: Lý do & Ý chính (からだ)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1・第2段落（また）',
          contentJp: '{大恋愛|だいれんあい}の{最中|さいちゅう}だったら → {本|ほん}など{読|よ}むことをおすすめしない・{本|ほん}の{話|はなし}など{仕掛|しか}けてはいけない。',
          contentVi: 'Khi đang yêu say đắm → Không nên đọc sách, cũng đừng mang chuyện sách vở ra nói với người yêu.',
          accent: 'neutral',
        },
        {
          label: '対比・逆接（だが）第3段落',
          contentJp: '{恋愛|れんあい}が{峠|とうげ}をこえた・{失敗|しっぱい}だったと{思|おも}えたとき → {本|ほん}を{読|よ}んだり{話|はなし}をしたりやってみたほうがいい。',
          contentVi: 'Ngược lại (だが), khi cảm thấy tình yêu sắp tàn / thất bại → Lại nên đọc sách hoặc bàn chuyện sách.',
          accent: 'contrast',
        },
        {
          label: '理由（～からだ）第4段落',
          contentJp: '{本|ほん}には…もっと{巨|おお}きく、もっと{深|ふか}く{体験|たいけん}させてくれる{力|ちから}があるからだ。',
          contentVi: 'Lý do: Sách có sức mạnh giúp ta trải nghiệm lại sự chia tay/thất tình ấy một cách sâu sắc hơn.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{恋愛|れんあい}をしているときは、{本|ほん}を{読|よ}んだり、{恋人|こいびと}に{本|ほん}の{話|はなし}をしたりしないほうがいい。だが、{恋愛|れんあい}が{終|お}わりそうなときや{終|お}わったときは、それをより{深|ふか}く{体験|たいけん}できるので、{本|ほん}を{読|よ}むといい。',
      summaryVi:
        'Khi đang yêu thì không nên đọc sách hay nói chuyện sách với người yêu. Nhưng khi tình yêu sắp kết thúc hoặc đã tan vỡ, nên đọc sách vì sách giúp ta trải nghiệm điều đó một cách sâu sắc hơn.',
      readingTipsVi: [
        'Các từ nối 「また」 (tiếp nối), 「だが／しかし」 (nghịch tiếp), 「だから」 (kết quả) và cấu trúc 「～からだ」 (giải thích lý do) là chìa khóa để nhìn ra quan hệ giữa các đoạn văn.',
        'Đoạn 3 dùng phép đảo ngữ (đưa điều kiện 「もしも…ときには」 ra câu sau) — khi đọc cần ghép ý liền mạch với câu trước.',
      ],
      vocabNotes: [
        {
          term: '～の最中（さいちゅう）',
          reading: 'さいちゅう',
          type: 'grammar',
          meaningVi: 'đang đúng giữa lúc ~',
        },
        {
          term: '間違っても～ない',
          reading: 'まちがっても～ない',
          type: 'expression',
          meaningVi: 'dù có nhầm cũng tuyệt đối không ~ (nhấn mạnh mức độ cấm đoán)',
        },
        {
          term: '生々しい',
          reading: 'なまなましい',
          type: 'vocab',
          meaningVi: 'sống động, chân thực đến rợn người / tươi mới như vừa xảy ra',
        },
        {
          term: '色あせる',
          reading: 'いろあせる',
          type: 'vocab',
          meaningVi: 'phai màu, trở nên nhạt nhòa, kém hấp dẫn',
        },
        {
          term: '不毛（な）',
          reading: 'ふもう',
          type: 'vocab',
          meaningVi: 'vô ích, cằn cỗi, không mang lại kết quả gì',
        },
        {
          term: '～にすぎない',
          type: 'grammar',
          meaningVi: 'chẳng qua chỉ là ~ mà thôi',
        },
        {
          term: '峠を越える',
          reading: 'とうげをこえる',
          type: 'expression',
          meaningVi: 'vượt qua đỉnh điểm (ở đây chỉ tình yêu đã qua giai đoạn nồng nhiệt nhất, bắt đầu đi xuống)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-ex2-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['ex2-p1-s1', 'ex2-p3-s1', 'ex2-p3-s2', 'ex2-p4-s1'],
          explanationVi:
            'Tác giả đối chiếu 2 thời điểm: (1) Đang yêu → không nên đọc sách; (2) Tình yêu sắp kết thúc / thất bại → nên đọc sách để trải nghiệm điều đó sâu sắc hơn (もっと深く体験させてくれる). Đáp án 3 tóm gọn chính xác cả 2 vế và đúng lý do.',
          options: [
            {
              key: '1',
              text: '{恋愛|れんあい}しているときには、くだらないお{喋|しゃべ}りをするより、{二人|ふたり}で{本|ほん}を{読|よ}み、その{話|はなし}をするといい。',
              meaningVi: 'Khi đang yêu, thay vì tán gẫu vô bổ thì hai người nên cùng đọc sách và bàn về sách.',
              noteVi: 'Sai hoàn toàn ngược nghĩa: Tác giả nói khi đang yêu KHÔNG nên nói chuyện sách (vì chuyện sách mới là 不毛なお喋り).',
            },
            {
              key: '2',
              text: '{恋愛小説|れんあいしょうせつ}の{傑作|けっさく}を{読|よ}むと、いろいろ{学|まな}ぶことができるから、{恋愛中|れんあいちゅう}の{人|ひと}は、{本|ほん}を{読|よ}んだほうがいい。',
              meaningVi: 'Vì đọc kiệt tác tiểu thuyết tình yêu học được nhiều thứ nên người đang yêu nên đọc sách.',
              noteVi: 'Sai ngược nghĩa: Tác giả bảo tuyệt đối không nên đọc tiểu thuyết tình yêu khi đang yêu.',
            },
            {
              key: '3',
              text: '{恋愛|れんあい}をしている{人|ひと}は{本|ほん}を{読|よ}まないほうがいいが、{恋愛|れんあい}が{終|お}わりそうだと思ったら、より{体験|たいけん}を{深|ふか}めるために、{本|ほん}を{読|よ}むといい。',
              meaningVi: 'Người đang yêu không nên đọc sách, nhưng khi thấy tình yêu sắp kết thúc thì nên đọc sách để làm sâu sắc hơn trải nghiệm của mình.',
              noteVi: 'Đúng: Khớp trọn vẹn cấu trúc đối chiếu và lý do ở đoạn 4.',
            },
            {
              key: '4',
              text: '{恋愛中|れんあいちゅう}の{人|ひと}は{本|ほん}を{読|よ}む{必要|ひつよう}はないが、{恋愛|れんあい}が{終|お}わりそうだと思ったら、{失恋|しつれん}の{苦|くる}しさを{和|やわ}らげるために、{本|ほん}を{読|よ}むといい。',
              meaningVi: 'Khi tình yêu sắp kết thúc thì nên đọc sách để xoa dịu nỗi đau thất tình.',
              noteVi: 'Sai chi tiết bẫy: Đoạn 4 nói rõ sách giúp 「trải nghiệm lại sâu sắc hơn」, chứ KHÔNG phải để 「xoa dịu nỗi đau (苦しさを和らげる)」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-ex3',
      badge: '例題 3',
      titleVi: 'Phân chia vai trò của Bố và Mẹ trong việc nuôi dạy con (子育ての役割分担)',
      strategyTipJp:
        '{大|おお}きな{対比|たいひ}の{中|なか}に、{小|ちい}さな{対比|たいひ}がある{文章|ぶんしょう}もある。{整理|せいり}して{考|かんが}えよう。',
      strategyTipVi:
        'Bài này có "Đối chiếu lớn" (Hình ảnh phổ biến hiện nay ↔ Ý kiến của chuyên gia) lồng bên trong "Đối chiếu nhỏ" (Vai trò của Mẹ ↔ Vai trò của Bố). Ngoài ra, chú ý cặp từ nhượng bộ cực kinh điển 「たしかに…。しかし～」!',
      keywordsJp: ['{子供|こども}', 'お{父|とう}さん（{父親|ちちおや}）', 'お{母|かあ}さん（{母親|ははおや}）', '{叱|しか}る', '{役割|やくわり}'],
      themeVi: 'Vai trò của bố và mẹ trong việc dạy dỗ (la mắng vs dỗ dành) con cái',
      paragraphs: [
        {
          id: 'ex3-p1',
          sentences: [
            {
              id: 'ex3-p1-s1',
              jp: '{子供|こども}たちはよく「お{父|とう}さんよりお{母|かあ}さんのほうがこわい」と{言|い}いますね。',
              vi: 'Trẻ con thường hay nói "Mẹ đáng sợ hơn bố", phải không nào?',
              roleTag: 'Đoạn 1: Hình ảnh phổ biến',
            },
            {
              id: 'ex3-p1-s2',
              jp: '「お{母|かあ}さんは{叱|しか}る{人|ひと}」というイメージが{一般的|いっぱんてき}になっているんじゃないでしょうか。',
              vi: 'Chẳng phải hình ảnh "Mẹ là người hay la mắng" đã trở nên phổ biến hay sao?',
            },
            {
              id: 'ex3-p1-s3',
              jp: '{父親|ちちおや}が{外|そと}に{出|で}て{働|はたら}いている{場合|ばあい}、どうしても{母親|ははおや}のほうが{子供|こども}と{接|せっ}する{時間|じかん}が{長|なが}くなります。',
              vi: 'Trong trường hợp người bố đi làm bên ngoài, dù thế nào thì thời gian người mẹ tiếp xúc với con cũng dài hơn.',
            },
            {
              id: 'ex3-p1-s4',
              jp: 'だから、{母親|ははおや}に{叱|しか}る{役割|やくわり}がまわってきやすいのです。',
              vi: 'Vì thế, vai trò mắng mỏ con cái rất dễ rơi vào tay người mẹ.',
            },
            {
              id: 'ex3-p1-s5',
              jp: 'それに、{父親|ちちおや}はあまり{子供|こども}と{一緒|いっしょ}にいられないので、「{子供|こども}に{嫌|きら}われたくない」という{気持|きも}ちが{強|つよ}くなります。',
              vi: 'Hơn nữa, vì người bố không thể ở bên con nhiều nên tâm lý "không muốn bị con ghét" càng trở nên mạnh mẽ.',
            },
            {
              id: 'ex3-p1-s6',
              jp: 'それで、あまり{叱|しか}ろうとしないのです。',
              vi: 'Do đó, họ thường ít khi chịu la mắng con.',
            },
            {
              id: 'ex3-p1-s7',
              jp: 'いつも{叱|しか}ってばかりでは、{母親|ははおや}は{子育|こそだ}てが{嫌|いや}になってしまいます。',
              vi: 'Nếu lúc nào cũng chỉ toàn mắng mỏ, người mẹ sẽ đâm ra chán nản việc nuôi dạy con.',
              roleTag: 'Hệ quả hiện trạng',
            },
          ],
        },
        {
          id: 'ex3-p2',
          sentences: [
            {
              id: 'ex3-p2-s1',
              jp: 'ある{専門家|せんもんか}は、{母親|ははおや}は「{包|つつ}む」{役割|やくわり}、つまり{優|やさ}しく{子供|こども}を{受|う}け{入|い}れる{役目|やくめ}を{持|も}つのに{対|たい}して、{父親|ちちおや}は「{切|き}る」{役割|やくわり}、つまり{厳|きび}しくルールを{教|おし}える{役割|やくわり}を{持|も}つべきだと{言|い}っています。',
              vi: 'Một chuyên gia cho rằng: đối lập với người mẹ giữ vai trò "bao bọc" — tức là dịu dàng đón nhận con — thì người bố nên giữ vai trò "nghiêm khắc/dứt khoát", tức là nghiêm túc dạy con các quy tắc.',
              roleTag: 'Đoạn 2: Ý kiến chuyên gia',
            },
            {
              id: 'ex3-p2-s2',
              jp: '{父親|ちちおや}が{厳|きび}しく{叱|しか}った{後|あと}に、{母親|ははおや}が{子供|こども}をフォローしてあげるようにすると、{親子|おやこ}の{関係|かんけい}はよくなるそうです。',
              vi: 'Nghe nói nếu sau khi bố nghiêm khắc la mắng mà mẹ ở bên vỗ về, xoa dịu con thì mối quan hệ cha mẹ và con cái sẽ trở nên tốt đẹp hơn.',
              roleTag: 'Dẫn chứng trực tiếp',
            },
            {
              id: 'ex3-p2-s3',
              jp: '{子供|こども}を{叱|しか}る{必要|ひつよう}があるときには、{父親|ちちおや}がその{役割|やくわり}を{引|ひ}き{受|う}けてこそ{子育|こそだ}てはうまくいくのです。',
              vi: 'Khi cần thiết phải mắng con, chính nhờ người bố đứng ra đảm nhận vai trò đó thì việc nuôi dạy con mới suôn sẻ được.',
            },
          ],
        },
        {
          id: 'ex3-p3',
          sentences: [
            {
              id: 'ex3-p3-s1',
              jp: 'たしかに{今|いま}は{昔|むかし}と{違|ちが}って、{父親|ちちおや}と{母親|ははおや}の{役割|やくわり}は{固定的|こていてき}ではなくなってきました。',
              vi: 'Quả thật ngày nay khác với ngày xưa, vai trò của bố và mẹ đã không còn bị đóng khung cố định nữa.',
              roleTag: 'Nhượng bộ (たしかに)',
            },
            {
              id: 'ex3-p3-s2',
              jp: '{現在|げんざい}、{家庭|かてい}における{男女|だんじょ}の{役割分担|やくわりぶんたん}は{境界|きょうかい}がなくなりつつあります。',
              vi: 'Hiện nay, ranh giới trong việc phân công vai trò nam nữ trong gia đình đang dần bị xóa nhòa.',
            },
            {
              id: 'ex3-p3-s3',
              jp: 'しかし、{子育|こそだ}てに{関|かん}してはこうした{意見|いけん}に{耳|みみ}を{傾|かたむ}けたほうがいいのではないでしょうか。',
              vi: 'Thế nhưng, riêng đối với việc nuôi dạy con cái, chẳng phải chúng ta nên lắng nghe ý kiến này (ý kiến của chuyên gia) hay sao?',
              roleTag: 'Ý chính tác giả (しかし)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '一般的イメージ（現状）',
          contentJp: '{母親|ははおや}：{叱|しか}ることが{多|おお}い ↔ {父親|ちちおや}：あまり{叱|しか}らない → {母親|ははおや}は{子育|こそだ}てが{嫌|いや}になる。',
          contentVi: 'Hiện trạng: Mẹ hay mắng ↔ Bố ít mắng → Mẹ đâm ra chán việc nuôi con.',
          accent: 'neutral',
        },
        {
          label: '専門家の意見（大きな対比）',
          contentJp: '{母親|ははおや}：「{包|つつ}む」＝{優|やさ}しくフォロー ↔ {父親|ちちおや}：「{切|き}る」＝{厳|きび}しく{叱|しか}る → {子育|こそだ}てはうまくいく。',
          contentVi: 'Chuyên gia: Mẹ "bao bọc" (vỗ về) ↔ Bố "dứt khoát" (nghiêm khắc mắng) → Nuôi con suôn sẻ.',
          accent: 'contrast',
        },
        {
          label: '筆者の主張（たしかに…しかし～）',
          contentJp: 'たしかに{役割|やくわり}は{固定的|こていてき}ではない。しかし、{子育|こそだ}てでは{専門家|せんもんか}の{意見|いけん}に{耳|みみ}を{傾|かたむ}けたほうがいい。',
          contentVi: 'Quả thật vai trò không còn cố định, NHƯNG trong việc dạy con thì nên lắng nghe ý kiến chuyên gia này.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{現状|げんじょう}では{母親|ははおや}が{子供|こども}を{叱|しか}り、{父親|ちちおや}はあまり{叱|しか}らないことが{多|おお}い。しかし、{専門家|せんもんか}の{意見|いけん}では、{父親|ちちおや}が{叱|しか}る{役割|やくわり}をしたほうが、{子育|こそだ}てはうまくいくという。{専門家|せんもんか}の{意見|いけん}を{聞|き}いたほうがいい。',
      summaryVi:
        'Hiện nay thường mẹ hay mắng con còn bố ít mắng. Tuy nhiên theo chuyên gia, bố nên đóng vai trò nghiêm khắc mắng con còn mẹ vỗ về thì việc nuôi dạy con mới suôn sẻ. Tác giả cho rằng nên lắng nghe ý kiến này.',
      readingTipsVi: [
        'Cần nhận diện cả "Đối chiếu lớn" (Hình ảnh phổ biến ↔ Ý kiến chuyên gia) lẫn "Đối chiếu nhỏ" bên trong (Mẹ ↔ Bố).',
        'Cực kỳ chú ý cặp cấu trúc nhượng bộ 「たしかに…。しかし～」 / 「もちろん…。しかし～」: tác giả thừa nhận một phần quan điểm chung trước, rồi mới đưa ra CHỦ TRƯƠNG THẬT SỰ ngay sau 「しかし」!',
      ],
      vocabNotes: [
        {
          term: '～てばかり',
          type: 'grammar',
          meaningVi: 'chỉ toàn làm ~ (mang sắc thái chê trách, mệt mỏi)',
        },
        {
          term: 'フォローする',
          type: 'vocab',
          meaningVi: 'hỗ trợ, xoa dịu, vỗ về, đỡ lời (khác với nghĩa "follow" mạng xã hội)',
        },
        {
          term: '～てこそ',
          type: 'grammar',
          meaningVi: 'chính vì ~ thì mới... (nhấn mạnh điều kiện thiết yếu)',
        },
        {
          term: '固定的（な）',
          reading: 'こていてき',
          type: 'vocab',
          meaningVi: 'mang tính cố định, rập khuôn',
        },
        {
          term: '～つつある',
          type: 'grammar',
          meaningVi: 'đang dần dần biến đổi sang trạng thái ~ (N2)',
        },
        {
          term: '耳を傾ける',
          reading: 'みみをかたむける',
          type: 'expression',
          meaningVi: 'chú tâm lắng nghe (ý kiến, lời khuyên)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-ex3-q1',
          number: 1,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['ex3-p2-s2', 'ex3-p2-s3', 'ex3-p3-s3'],
          explanationVi:
            'Ở đoạn cuối, sau từ nối 「しかし」, tác giả ủng hộ ý kiến của chuyên gia (こうした意見に耳を傾けたほうがいい). Ý kiến chuyên gia ở đoạn 2 nêu rõ: bố đóng vai trò nghiêm khắc la mắng, còn mẹ dịu dàng vỗ về (フォローする). Vì vậy đáp án 3 là chính xác.',
          options: [
            {
              key: '1',
              text: '{母親|ははおや}が{子供|こども}を{叱|しか}ったら、{父親|ちちおや}は、{優|やさ}しく{接|せっ}したほうがいい。',
              meaningVi: 'Nếu mẹ mắng con thì bố nên đối xử dịu dàng.',
              noteVi: 'Sai (đảo ngược vai trò): Chuyên gia khuyên BỐ mắng và MẸ vỗ về.',
            },
            {
              key: '2',
              text: '{子育|こそだ}てでは、{父親|ちちおや}も{母親|ははおや}も{同|おな}じように{子供|こども}を{叱|しか}る{役割|やくわり}を{持|も}つべきだ。',
              meaningVi: 'Trong việc dạy con, cả bố và mẹ nên cùng chia nhau vai trò mắng con như nhau.',
              noteVi: 'Sai: Không phải cùng mắng như nhau mà cần phân vai rõ ràng (bố mắng, mẹ bao bọc).',
            },
            {
              key: '3',
              text: '{子育|こそだ}てでは{父親|ちちおや}は{子供|こども}を{叱|しか}り、{母親|ははおや}はフォローするという{役割分担|やくわりぶんたん}をしたほうがいい。',
              meaningVi: 'Trong việc nuôi dạy con, nên phân chia vai trò bố là người mắng con còn mẹ là người vỗ về/xoa dịu.',
              noteVi: 'Đúng: Khớp chính xác ý kiến chuyên gia mà tác giả tán thành ở câu cuối.',
            },
            {
              key: '4',
              text: '{父親|ちちおや}は、{叱|しか}るときに、{子供|こども}の{気持|きも}ちをよく{聞|き}くようにするべきだ。',
              meaningVi: 'Khi mắng con, bố nên lắng nghe kỹ cảm xúc của con.',
              noteVi: 'Sai: Bài đọc không hề đề cập đến việc bố lắng nghe cảm xúc khi mắng.',
            },
          ],
        },
      ],
    },
  ],
};
