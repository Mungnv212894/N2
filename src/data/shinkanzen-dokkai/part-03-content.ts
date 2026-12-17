import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart03Content: ReadingUnit = {
  id: 'shinkanzen-dokkai-p3-content',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}3{部|ぶ} {実戦問題|じっせんもんだい} 1. {内容理解|ないようりかい}（{中文|ちゅうぶん}）',
  titleVi: 'Phần 3 · Đề thực chiến 1: Hiểu nội dung đoạn văn trung bình (内容理解・中文)',
  subtitle:
    '5 bài đọc hiểu trung bình chuẩn đề thi JLPT N2 (例題28 & 練習53–56, 15 câu hỏi) kèm dịch song ngữ từng câu, sơ đồ cấu trúc đoạn văn, từ vựng & giải thích đáp án đối chiếu chính thức',
  sourcePages: 'Sách tr. 123–131 (PDF tr. 127–135)',
  introNoteJp:
    '{評論|ひょうろん}、{解説|かいせつ}、エッセイなど500{字程度|じていど}の{文章|ぶんしょう}について、{第|だい}1{部|ぶ}で{解|と}いたような{問|と}いが{出題|しゅつだい}されます。{中文|ちゅうぶん}では{問|と}いが{三|みっ}つ{程度|ていど}あります。',
  introNoteVi:
    'Ở phần Thực chiến 1 — Hiểu nội dung (中文), bạn sẽ vận dụng toàn bộ kỹ năng đọc hiểu đã học ở Phần 1 để xử lý các bài bình luận, giải thích, tản văn dài khoảng 500 chữ với 3 câu hỏi mỗi bài (câu hỏi chỉ thị từ, ý nghĩa phần gạch chân, nguyên nhân và chủ trương của tác giả) đúng chuẩn đề thi JLPT N2.',
  passages: [
    {
      id: 'dokkai-p3-c-ex28',
      badge: '例題 28',
      titleVi: 'Nhân viên mới muốn nghỉ việc & giá trị của việc tích lũy kinh nghiệm',
      strategyTipJp:
        '{段落|だんらく}ごとに{内容|ないよう}をつかもう。{第|だい}1～2{段落|だんらく}は「{若者|わかもの}の{主張|しゅちょう}」、{第|だい}3～5{段落|だんらく}は「{筆者|ひっしゃ}の{意見|いけん}」という{構成|こうせい}に{注目|ちゅうもく}！',
      strategyTipVi:
        'Tách rõ 2 phần của bài đọc: Đoạn 1–2 nêu quan điểm của nhân viên trẻ mới đi làm muốn chuyển việc; Đoạn 3–5 nêu câu hỏi phản biện (疑問提示文) và chủ trương của tác giả rằng cái hay của công việc chỉ hiểu được khi tích lũy kinh nghiệm.',
      keywordsJp: ['{新入社員|しんにゅうしゃいん}', '{若者|わかもの}', '{会社|かいしゃ}を{辞|や}める', '{主張|しゅちょう}', '{経験|けいけん}'],
      themeVi: 'Liệu có nên vội nghỉ việc khi không được làm đúng chuyên ngành, hay cần tích lũy kinh nghiệm trước?',
      paragraphs: [
        {
          id: 'p3c-ex28-p1',
          sentences: [
            {
              id: 'p3c-ex28-p1-s1',
              jp: 'ある{新聞記事|しんぶんきじ}によると、この4{月|がつ}から{新入社員|しんにゅうしゃいん}として{働|はたら}きだした{若者|わかもの}のうち、かなりの{人数|にんずう}が「そろそろ{今|いま}の{会社|かいしゃ}を{辞|や}めよう」と{考|かんが}えているという。',
              vi: 'Theo một bài báo, trong số những người trẻ bắt đầu đi làm với tư cách nhân viên mới từ tháng 4 năm nay, có một lượng khá lớn đang nghĩ rằng "Sắp tới mình sẽ nghỉ công ty hiện tại thôi".',
              roleTag: 'Đoạn 1: Dẫn nhập thực trạng',
            },
            {
              id: 'p3c-ex28-p1-s2',
              jp: 'その{中|なか}の{一人|ひとり}の{主張|しゅちょう}は{次|つぎ}のようなものだ。',
              vi: 'Quan điểm của một người trong số họ như sau.',
            },
          ],
        },
        {
          id: 'p3c-ex28-p2',
          sentences: [
            {
              id: 'p3c-ex28-p2-s1',
              jp: '{大学時代|だいがくじだい}の{専門|せんもん}を{生|い}かした{仕事|しごと}につくつもりで{今|いま}の{会社|かいしゃ}を{選|えら}び、{新|あたら}しい{技術|ぎじゅつ}の{研究|けんきゅう}に{関|かん}する{仕事|しごと}を{希望|きぼう}していた。',
              vi: 'Anh ta chọn công ty hiện tại với dự định làm công việc phát huy chuyên ngành thời đại học, và từng mong muốn làm công việc liên quan đến nghiên cứu công nghệ mới.',
              roleTag: 'Đoạn 2: Lời than phiền của người trẻ',
            },
            {
              id: 'p3c-ex28-p2-s2',
              jp: 'ところが、{実際|じっさい}に{与|あた}えられたのは、{修理用|しゅうりよう}の{部品|ぶひん}を{管理|かんり}する{仕事|しごと}だった。',
              vi: 'Thế nhưng, công việc thực tế được giao lại là quản lý linh kiện dùng để sửa chữa.',
            },
            {
              id: 'p3c-ex28-p2-s3',
              jp: '{必要|ひつよう}な{部品|ぶひん}の{種類|しゅるい}や{量|りょう}を{確認|かくにん}し、パソコンで{資料|しりょう}を{作|つく}り、{工場|こうじょう}に{連絡|れんらく}するといったことをしている。',
              vi: 'Hàng ngày anh ta kiểm tra chủng loại, số lượng linh kiện cần thiết, lập tài liệu trên máy tính và liên hệ với nhà máy.',
            },
            {
              id: 'p3c-ex28-p2-s4',
              jp: '{同|おな}じことをくり{返|かえ}すだけでつまらない。',
              vi: 'Chỉ lặp đi lặp lại những việc giống nhau nên thật nhàm chán.',
            },
            {
              id: 'p3c-ex28-p2-s5',
              jp: 'もっと{自分|じぶん}が{生|い}かせる{他|ほか}の{会社|かいしゃ}に{移|うつ}りたい。',
              vi: 'Anh ta muốn chuyển sang công ty khác nơi có thể phát huy bản thân hơn.',
            },
          ],
        },
        {
          id: 'p3c-ex28-p3',
          sentences: [
            {
              id: 'p3c-ex28-p3-s1',
              jp: '①[[{彼|かれ}]]が「やりたいのにやらせてもらえない」という{仕事|しごと}は、{本当|ほんとう}に{彼|かれ}が{満足|まんぞく}できる{仕事|しごと}なのだろうか。',
              vi: 'Công việc mà anh ấy nói là "muốn làm nhưng không được cho làm" liệu có thực sự là công việc khiến anh ấy thỏa mãn hay không?',
              roleTag: 'Đoạn 3: Câu hỏi phản biện (疑問提示文)',
            },
            {
              id: 'p3c-ex28-p3-s2',
              jp: '{仕事|しごと}がおもしろいかどうかは、{実際|じっさい}にやってみなければわからない。',
              vi: 'Một công việc có thú vị hay không thì nếu không thực sự làm thử sẽ không thể biết được.',
            },
            {
              id: 'p3c-ex28-p3-s3',
              jp: '{実際|じっさい}にその{仕事|しごと}についたとしても、「②[[こんなはずじゃなかった]]」と{思|おも}う{可能性|かのうせい}もある。',
              vi: 'Ngay cả khi thực sự được nhận vào công việc đó đi nữa, vẫn có khả năng sẽ cảm thấy "lẽ ra không phải như thế này".',
              roleTag: 'Câu chứa phần gạch chân ②',
            },
          ],
        },
        {
          id: 'p3c-ex28-p4',
          sentences: [
            {
              id: 'p3c-ex28-p4-s1',
              jp: '{会社|かいしゃ}という{組織|そしき}では、{希望|きぼう}するかしないかに{関|かか}わらずさまざまな{仕事|しごと}が{経験|けいけん}でき、{多|おお}くの{仕事|しごと}と{出会|であ}える。',
              vi: 'Trong một tổ chức gọi là công ty, bất kể có mong muốn hay không, ta có thể trải nghiệm nhiều công việc khác nhau và bắt gặp nhiều loại hình công việc.',
              roleTag: 'Đoạn 4: Ý nghĩa của tổ chức công ty',
            },
            {
              id: 'p3c-ex28-p4-s2',
              jp: '{仕事|しごと}にどう{取|と}り{組|く}むか{次第|しだい}で、{働|はたら}く{前|まえ}に{想像|そうぞう}した「やりたいこと」{以上|いじょう}におもしろい{仕事|しごと}が{見|み}つけられるかもしれない。',
              vi: 'Tùy thuộc vào cách bạn dấn thân vào công việc như thế nào, biết đâu bạn có thể tìm thấy một công việc còn thú vị hơn cả "điều mình muốn làm" từng tưởng tượng trước khi đi làm.',
            },
          ],
        },
        {
          id: 'p3c-ex28-p5',
          sentences: [
            {
              id: 'p3c-ex28-p5-s1',
              jp: '{仕事|しごと}とは、{経験|けいけん}を{重|かさ}ねる{中|なか}で「こういう{仕事|しごと}ではこういう{工夫|くふう}ができる」と{自|みずか}らが{発見|はっけん}していくものだ。',
              vi: 'Công việc là thứ mà trong quá trình tích lũy kinh nghiệm, chính bản thân ta sẽ tự khám phá ra rằng "với công việc kiểu này thì có thể sáng tạo, cải tiến theo cách này".',
              roleTag: 'Đoạn 5: Chủ trương cốt lõi',
            },
            {
              id: 'p3c-ex28-p5-s2',
              jp: '{仕事|しごと}のおもしろさは、{積|つ}み{重|かさ}ねがあってこそわかるものだといえるだろう。',
              vi: 'Có thể nói rằng sự thú vị của công việc chính là thứ chỉ có thể thấu hiểu được khi có sự tích lũy bền bỉ.',
              roleTag: 'Kết luận / Ý chính',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1〜2段落（若者の主張）',
          contentJp: '{新入社員|しんにゅうしゃいん}が「{専門|せんもん}を{生|い}かせず、つまらないから{会社|かいしゃ}を{辞|や}めたい」と{主張|しゅちょう}している。',
          contentVi: 'Nhân viên mới than phiền không được làm đúng chuyên ngành, việc lặp đi lặp lại nhàm chán nên muốn chuyển công ty.',
          accent: 'neutral',
        },
        {
          label: '第3段落（疑問提示文）',
          contentJp: '「やりたい{仕事|しごと}」は{本当|ほんとう}に{満足|まんぞく}できるのか？ → {実際|じっさい}にやってみなければわからない。',
          contentVi: 'Phản biện: Công việc mơ ước liệu có thực sự làm hài lòng? Thực tế có làm thử mới biết, đôi khi cũng vỡ mộng.',
          accent: 'contrast',
        },
        {
          label: '第4〜5段落（筆者の主張）',
          contentJp: '{仕事|しごと}のおもしろさは、{経験|けいけん}の{積|つ}み{重|かさ}ねがあってこそわかるものだ。',
          contentVi: 'Kết luận: Cái hay của công việc chỉ có thể hiểu ra sau quá trình gắn bó và tích lũy kinh nghiệm.',
          accent: 'main',
        },
      ],
      summaryJp:
        'ある{若者|わかもの}は「{仕事|しごと}がおもしろくないから{会社|かいしゃ}を{辞|や}める」と{言|い}っているが、{仕事|しごと}のおもしろさは{経験|けいけん}を{積|つ}み{重|かさ}ねてこそわかることだ。',
      summaryVi:
        'Một người trẻ muốn nghỉ việc vì thấy công việc hiện tại nhàm chán, nhưng tác giả cho rằng sự thú vị hay mức độ phù hợp của công việc chỉ có thể nhận ra khi kiên trì tích lũy kinh nghiệm.',
      readingTipsVi: [
        'Khi gặp đại từ chỉ người như 「彼」, lần ngược lên đoạn trước tìm danh từ gốc tương ứng (「その中の一人」＝「4月から新入社員として働きだした若者」).',
        'Với cụm gạch chân 「こんなはずじゃなかった」, chú ý cấu trúc nghịch tiếp 「〜たとしても」 ngay phía trước để suy ra kỳ vọng ban đầu (tưởng thú vị) trái ngược với thực tế (không thú vị).',
        'Khi hỏi điều tác giả muốn nói nhất, tập trung vào câu hỏi gợi mở (疑問提示文) ở đoạn 3 và câu trả lời ở đoạn cuối với mẫu ngữ pháp nhấn mạnh 「〜てこそ」.',
      ],
      vocabNotes: [
        {
          term: '～を生かす',
          reading: '～をいかす',
          type: 'vocab',
          meaningVi: 'phát huy, tận dụng (chuyên ngành, năng lực)',
        },
        {
          term: 'こんなはずじゃなかった',
          type: 'expression',
          meaningVi: 'lẽ ra không phải như thế này (thất vọng vì khác hẳn dự đoán)',
        },
        {
          term: '～に関わらず',
          reading: '～にかかわらず',
          type: 'grammar',
          meaningVi: 'bất kể, không liên quan đến ~',
        },
        {
          term: '～次第で',
          reading: '～しだいで',
          type: 'grammar',
          meaningVi: 'tùy thuộc vào ~ mà kết quả thay đổi',
        },
        {
          term: '積み重ね',
          reading: 'つみかさね',
          type: 'vocab',
          meaningVi: 'sự tích lũy, bồi đắp từng chút một',
        },
        {
          term: '～てこそ',
          type: 'grammar',
          meaningVi: 'chính nhờ có ~ thì mới... (nhấn mạnh điều kiện tiên quyết)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-c-ex28-q1',
          number: 1,
          promptJp: '①[[{彼|かれ}]]とは、どのような{人|ひと}か。',
          promptVi: '① "Anh ấy" là người như thế nào?',
          correctKey: '3',
          evidenceSentenceIds: ['p3c-ex28-p1-s1', 'p3c-ex28-p1-s2', 'p3c-ex28-p2-s5'],
          explanationVi:
            '「彼」 chính là 「その中の一人」 ở đoạn 1 — tức một trong những người trẻ mới bắt đầu đi làm với tư cách nhân viên mới từ tháng 4 (kinh nghiệm làm việc còn ngắn) nhưng đang có ý định nghỉ công ty hiện tại. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{仕事|しごと}を{辞|や}めたばかりで、{新|あたら}しい{仕事|しごと}を{探|さが}している{若者|わかもの}',
              meaningVi: 'Người trẻ vừa mới nghỉ việc và đang tìm việc mới.',
              noteVi: 'Sai: Anh ta mới đang có ý định nghỉ (辞めようと考えている / 移りたい), chứ chưa nghỉ việc.',
            },
            {
              key: '2',
              text: '{大学時代|だいがくじだい}に、{修理用|しゅうりよう}の{部品|ぶひん}について{研究|けんきゅう}していた{若者|わかもの}',
              meaningVi: 'Người trẻ từng nghiên cứu về linh kiện sửa chữa thời đại học.',
              noteVi: 'Sai: Bài không viết anh ta nghiên cứu linh kiện sửa chữa; đó chỉ là công việc bị giao sau khi vào công ty.',
            },
            {
              key: '3',
              text: '{仕事|しごと}の{経験|けいけん}は{短|みじか}いが、{仕事|しごと}を{辞|や}めるつもりでいる{若者|わかもの}',
              meaningVi: 'Người trẻ tuy kinh nghiệm làm việc còn ngắn nhưng đang có ý định nghỉ việc.',
              noteVi: 'Đúng: Khớp hoàn toàn với 「この4月から新入社員として働きだした若者」 và 「今の会社を辞めようと考えている」.',
            },
            {
              key: '4',
              text: 'パソコンで{資料|しりょう}を{作|つく}ることが{苦手|にがて}で、{苦労|くろう}している{若者|わかもの}',
              meaningVi: 'Người trẻ kém việc làm tài liệu trên máy tính và đang vất vả.',
              noteVi: 'Sai: Không hề có thông tin anh ta kém làm tài liệu trên máy tính.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-ex28-q2',
          number: 2,
          promptJp: '②[[こんなはずじゃなかった]]とはどういう{意味|いみ}か。',
          promptVi: '② "Lẽ ra không phải như thế này" có nghĩa là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['p3c-ex28-p3-s1', 'p3c-ex28-p3-s2', 'p3c-ex28-p3-s3'],
          explanationVi:
            'Câu trước viết: "Công việc có thú vị hay không thì thực tế làm thử mới biết. Cho dù có thực sự làm được công việc (mơ ước) đó đi nữa, vẫn có khả năng sẽ nghĩ ‘lẽ ra không phải thế này’." Nghĩa là cứ tưởng công việc mình muốn làm sẽ thú vị, ai ngờ thực tế lại không thú vị. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: 'やりたかった{仕事|しごと}はおもしろいと{思|おも}っていたのに、おもしろくない。',
              meaningVi: 'Cứ tưởng công việc mình muốn làm sẽ thú vị, thế mà lại không thú vị.',
              noteVi: 'Đúng: Diễn đạt chính xác sự hụt hẫng trái kỳ vọng trong ngữ cảnh 「実際にその仕事についたとしても」.',
            },
            {
              key: '2',
              text: 'やりたい{仕事|しごと}をやらせてもらえると{思|おも}っていたのに、やらせてもらえない。',
              meaningVi: 'Cứ tưởng sẽ được cho làm việc mình thích, thế mà không được cho làm.',
              noteVi: 'Sai: Vế trước giả định là ĐÃ được làm công việc đó (実際にその仕事についたとしても), không phải không được cho làm.',
            },
            {
              key: '3',
              text: 'やっている{仕事|しごと}が{嫌|きら}いだと{思|おも}っていたのに、{好|す}きになった。',
              meaningVi: 'Cứ tưởng ghét công việc đang làm, thế mà lại trở nên thích.',
              noteVi: 'Sai: Không phù hợp ngữ cảnh và sắc thái tiêu cực của 「こんなはずじゃなかった」.',
            },
            {
              key: '4',
              text: 'やりたい{仕事|しごと}はできないと{思|おも}っていたのに、その{仕事|しごと}につけた。',
              meaningVi: 'Cứ tưởng không làm được việc mình thích, thế mà lại vào làm được.',
              noteVi: 'Sai: Không đúng ý nghịch tiếp trong câu.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-ex28-q3',
          number: 3,
          promptJp: '{筆者|ひっしゃ}がこの{文章|ぶんしょう}で{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3c-ex28-p3-s2', 'p3c-ex28-p5-s1', 'p3c-ex28-p5-s2'],
          explanationVi:
            'Xuyên suốt đoạn 3–5, tác giả nhấn mạnh: công việc có thú vị hay không phải làm thử mới biết, và cái hay của công việc chỉ hiểu ra khi có sự tích lũy kinh nghiệm (経験を重ねる中で / 積み重ねがあってこそわかるものだ). Đáp án 4 tóm lược chuẩn xác nhất.',
          options: [
            {
              key: '1',
              text: '{専門|せんもん}を{生|い}かした{仕事|しごと}につくには、{大学時代|だいがくじだい}に{専門性|せんもんせい}を{身|み}につけたほうがいい。',
              meaningVi: 'Để làm công việc phát huy chuyên môn thì thời đại học nên trau dồi tính chuyên môn.',
              noteVi: 'Sai: Bài không bàn về việc học chuyên môn thời đại học.',
            },
            {
              key: '2',
              text: '{会社組織|かいしゃそしき}に{入|はい}る{前|まえ}に、{自分|じぶん}を{生|い}かせるのはどんな{仕事|しごと}かを{知|し}るべきだ。',
              meaningVi: 'Trước khi vào công ty nên biết rõ công việc nào phát huy được bản thân.',
              noteVi: 'Sai: Bài không viết về việc tìm hiểu trước khi vào công ty; ngược lại nói rằng chưa làm thì không biết được.',
            },
            {
              key: '3',
              text: 'やりたい{仕事|しごと}より、やりたくない{仕事|しごと}のほうがおもしろいに{違|ちが}いない。',
              meaningVi: 'Công việc không muốn làm chắc chắn thú vị hơn công việc muốn làm.',
              noteVi: 'Sai: Tác giả không hề khẳng định việc không muốn làm thú vị hơn.',
            },
            {
              key: '4',
              text: '{自分|じぶん}に{合|あ}った{仕事|しごと}かどうかは、ある{程度|ていど}{続|つづ}けてやってみなければわからない。',
              meaningVi: 'Một công việc có hợp với bản thân hay không thì phải kiên trì làm thử ở một mức độ nhất định mới biết được.',
              noteVi: 'Đúng: Khớp trực tiếp với 「実際にやってみなければわからない」 và 「積み重ねがあってこそわかるものだ」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-c-pr53',
      badge: '練習 53',
      titleVi: 'Bài học từ mèo con & thái độ nghiêm khắc với người thân (雨宮処凛)',
      sourceCitation: '雨宮処凛「子猫が教えてくれたこと」『ビッグイシュー日本版156』ビッグイシュー',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}は{投稿者|とうこうしゃ}の{話|はなし}、{第|だい}2～3{段落|だんらく}はそれを{読|よ}んだ{筆者|ひっしゃ}の{考|かんが}え。{主語|しゅご}（だれが{言|い}っているか）と「しかし」の{後|あと}に{注目|ちゅうもく}しよう。',
      strategyTipVi:
        'Phân biệt rõ chủ thể hành động giữa "người phụ nữ gửi bài" (投稿者の女性) và "tác giả" (筆者). Chú ý câu sau 「しかし」 ở đoạn 2 — đó chính là trọng tâm thông điệp của bài.',
      keywordsJp: ['{猫|ねこ}', '{投稿者|とうこうしゃ}', '{厳|きび}しい{態度|たいど}', '{追|お}いつめる', '{自信|じしん}'],
      themeVi: 'Suy ngẫm về thái độ nghiêm khắc "vì tốt cho đối phương" trong quan hệ gia đình và người thân',
      paragraphs: [
        {
          id: 'p3c-pr53-p1',
          sentences: [
            {
              id: 'p3c-pr53-p1-s1',
              jp: '{以前|いぜん}、{猫|ねこ}の{雑誌|ざっし}で{読者|どくしゃ}の{人|ひと}の{投稿|とうこう}を{読|よ}んではっとさせられたことがある。',
              vi: 'Trước đây, tôi từng có lần giật mình bừng tỉnh khi đọc bài viết gửi về của một độc giả trên tạp chí về mèo.',
              roleTag: 'Đoạn 1: Câu chuyện của độc giả',
            },
            {
              id: 'p3c-pr53-p1-s2',
              jp: '{子育|こそだ}てが{一段落|いちだんらく}したという{投稿者|とうこうしゃ}の{女性|じょせい}は、{日々|ひび}{猫|ねこ}に{癒|いや}されているそうなのだが、{猫|ねこ}がごはんを{食|た}べたりしただけで「たくさん{食|た}べて{偉|えら}いね」などと{褒|ほ}めちぎっているのだという。',
              vi: 'Người phụ nữ gửi bài — vốn đã tạm xong giai đoạn nuôi dạy con — kể rằng hàng ngày cô được chú mèo chữa lành tinh thần, và chỉ cần thấy mèo ăn cơm thôi cô cũng khen lấy khen để rằng "ăn nhiều giỏi quá đi mất".',
            },
            {
              id: 'p3c-pr53-p1-s3',
              jp: 'そんな{自分|じぶん}の{行動|こうどう}から、「{自分|じぶん}の{子|こ}どもにも{口|くち}うるさいことばかり{言|い}わずに、もっと{優|やさ}しく{接|せっ}して{褒|ほ}めてやればよかった」と①[[{振|ふ}り{返|かえ}っていた]]のだが、{子|こ}どものいない{私|わたし}にもその{言葉|ことば}は{心|こころ}に{染|し}み{入|い}るものだった。',
              vi: 'Từ hành động đó của bản thân, cô đã hồi tưởng lại rằng "Giá như trước kia mình cũng đừng chỉ toàn cằn nhằn với con mình mà đối xử dịu dàng và khen ngợi con nhiều hơn thì tốt biết mấy"; lời chia sẻ ấy đã thấm sâu vào lòng cả một người không có con như tôi.',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
          ],
        },
        {
          id: 'p3c-pr53-p2',
          sentences: [
            {
              id: 'p3c-pr53-p2-s1',
              jp: '{子|こ}どもに{限|かぎ}らず、{家族|かぞく}や{友人|ゆうじん}や{恋人|こいびと}に{私|わたし}たちはさまざまな{期待|きたい}をし、{時|とき}に「{本人|ほんにん}のため」という{理由|りゆう}から{厳|きび}しい{態度|たいど}をとることがある。',
              vi: 'Không chỉ với con cái, chúng ta đặt đủ loại kỳ vọng lên gia đình, bạn bè hay người yêu, và đôi khi lấy lý do "vì tốt cho bản thân họ" để tỏ thái độ nghiêm khắc.',
              roleTag: 'Đoạn 2: Suy ngẫm của tác giả',
            },
            {
              id: 'p3c-pr53-p2-s2',
              jp: '{特|とく}に「{親|おや}」という{立場|たちば}であれば、{子|こ}どもを{自立|じりつ}した{大人|おとな}にしなければ、というプレッシャーからどうしても{厳|きび}しくなってしまうだろう。',
              vi: 'Đặc biệt nếu ở cương vị "cha mẹ", vì áp lực phải nuôi dạy con thành một người lớn tự lập, hẳn họ sẽ khó tránh khỏi trở nên nghiêm khắc.',
            },
            {
              id: 'p3c-pr53-p2-s3',
              jp: 'しかし、それは{時|とき}に{本人|ほんにん}を{必要以上|ひつよういじょう}に{追|お}いつめ、{最低限|さいていげん}の「{自信|じしん}」すら{奪|うば}ってしまうこともある。（{中略|ちゅうりゃく}）',
              vi: 'Thế nhưng, điều đó đôi khi lại dồn ép đối phương quá mức cần thiết, thậm chí tước đoạt đi cả chút "tự tin" tối thiểu của họ.',
              roleTag: 'Trọng tâm / Ý chính (しかし)',
            },
          ],
        },
        {
          id: 'p3c-pr53-p3',
          sentences: [
            {
              id: 'p3c-pr53-p3-s1',
              jp: 'だからといって②[[{毎日|まいにち}{本当|ほんとう}に{食|た}べて{寝|ね}て{遊|あそ}んでばかりいられても{困|こま}るといえば{困|こま}る]]が、{基本的|きほんてき}には{元気|げんき}でいてくれたらそれでOKな{気|き}がする。',
              vi: 'Nói vậy chứ nếu ngày nào con cũng chỉ ăn, ngủ rồi chơi suốt thì bảo là không đáng lo cũng có phần đáng lo thật, nhưng về cơ bản tôi cảm thấy chỉ cần con khỏe mạnh là ổn rồi.',
              roleTag: 'Đoạn 3: Kết luận mềm mại',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（読者の投稿）',
          contentJp: '{猫|ねこ}を{褒|ほ}める{自分|じぶん}を{見|み}て、{投稿者|とうこうしゃ}の{女性|じょせい}は「{子|こ}どもにももっと{優|やさ}しく{褒|ほ}めてやればよかった」と{振|ふ}り{返|かえ}った。',
          contentVi: 'Độc giả nữ tự nhìn lại bản thân qua việc khen mèo và hối tiếc vì từng quá khắt khe với con.',
          accent: 'neutral',
        },
        {
          label: '第2段落（筆者の考察・しかし）',
          contentJp: '「{本人|ほんにん}のため」の{厳|きび}しい{態度|たいど}が、{逆|ぎゃく}に{相手|あいて}を{追|お}いつめ「{自信|じしん}」すら{奪|うば}うことがある。',
          contentVi: 'Tác giả mở rộng: thái độ nghiêm khắc "vì tốt cho đối phương" đôi khi lại dồn ép và tước đi sự tự tin của họ.',
          accent: 'main',
        },
        {
          label: '第3段落（まとめ）',
          contentJp: '{遊|あそ}んでばかりでも{困|こま}るが、{基本的|きほんてき}には{元気|げんき}でいてくれればそれでOK。',
          contentVi: 'Dù suốt ngày ăn chơi cũng đáng lo thật, nhưng cơ bản chỉ cần khỏe mạnh là đủ.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{猫|ねこ}を{飼|か}った{女性|じょせい}の{投稿|とうこう}をきっかけに、{筆者|ひっしゃ}は「{本人|ほんにん}のため」と{思|おも}ってとる{厳|きび}しい{態度|たいど}が、{逆|ぎゃく}に{相手|あいて}を{追|お}いつめて{自信|じしん}を{奪|うば}うこともあると{述|の}べている。',
      summaryVi:
        'Từ bài viết của một độc giả nữ nuôi mèo, tác giả chỉ ra rằng thái độ nghiêm khắc với danh nghĩa "vì tốt cho đối phương" đôi khi lại phản tác dụng, dồn ép đối phương và lấy đi sự tự tin tối thiểu của họ.',
      readingTipsVi: [
        'Câu 1 hỏi chủ ngữ bị ẩn của động từ 「振り返っていた」: hãy nhìn ngay phía trước — 「そんな自分の行動から」 chính là hành động của 「投稿者の女性」.',
        'Câu 2 dùng thể bị động gây phiền toái 「いられても困る」: ai làm hành động ăn-ngủ-chơi (con cái) và ai thấy lo lắng/khó xử (cha mẹ vì lo con không tự lập được)?',
        'Câu 3 luôn chú ý ý ngay sau 「しかし」 ở đoạn 2 — đó là quan điểm cốt lõi mà tác giả muốn gửi gắm.',
      ],
      vocabNotes: [
        {
          term: 'はっとする',
          type: 'expression',
          meaningVi: 'giật mình nhận ra, bừng tỉnh',
        },
        {
          term: '一段落する',
          reading: 'いちだんらくする',
          type: 'vocab',
          meaningVi: 'tạm lắng xuống, hoàn tất một giai đoạn',
        },
        {
          term: '癒される',
          reading: 'いやされる',
          type: 'vocab',
          meaningVi: 'được chữa lành, xoa dịu tinh thần',
        },
        {
          term: '褒めちぎる',
          reading: 'ほめちぎる',
          type: 'vocab',
          meaningVi: 'khen ngợi hết lời, khen lấy khen để',
        },
        {
          term: '追いつめる',
          reading: 'おいつめる',
          type: 'vocab',
          meaningVi: 'dồn vào bước đường cùng, gây áp lực quá mức',
        },
        {
          term: '～すら',
          type: 'grammar',
          meaningVi: 'ngay cả ~ cũng (nhấn mạnh mức độ cực đoan)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-c-pr53-q1',
          number: 1,
          promptJp: '①[[{振|ふ}り{返|かえ}っていた]]のはだれか。',
          promptVi: 'Ai là người ① "đã hồi tưởng / nhìn lại"?',
          correctKey: '2',
          evidenceSentenceIds: ['p3c-pr53-p1-s2', 'p3c-pr53-p1-s3'],
          explanationVi:
            'Trong đoạn 1, 「そんな自分の行動」 chỉ việc người phụ nữ gửi bài khen mèo hết lời, từ đó chính cô ấy nhìn lại cách mình từng nuôi dạy con. Tác giả còn nói rõ ngay sau đó rằng 「子どものいない私にも…」. Do đó chủ thể là 「投稿者の女性」 (đáp án 2).',
          options: [
            {
              key: '1',
              text: '{筆者|ひっしゃ}',
              meaningVi: 'Tác giả',
              noteVi: 'Sai: Tác giả không có con (子どものいない私) và chỉ là người đọc bài đăng này.',
            },
            {
              key: '2',
              text: '{投稿者|とうこうしゃ}の{女性|じょせい}',
              meaningVi: 'Người phụ nữ gửi bài đăng',
              noteVi: 'Đúng: Chính cô là người tự nhìn lại cách nuôi dạy con của bản thân.',
            },
            {
              key: '3',
              text: '{猫|ねこ}',
              meaningVi: 'Con mèo',
              noteVi: 'Sai: Vô lý về mặt ngữ nghĩa.',
            },
            {
              key: '4',
              text: '{投稿者|とうこうしゃ}の{女性|じょせい}の{子|こ}ども',
              meaningVi: 'Con của người phụ nữ gửi bài',
              noteVi: 'Sai: Đứa con là đối tượng được nhắc tới chứ không phải người hồi tưởng.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr53-q2',
          number: 2,
          promptJp: '②[[{毎日|まいにち}{本当|ほんとう}に{食|た}べて{寝|ね}て{遊|あそ}んでばかりいられても{困|こま}るといえば{困|こま}る]]とはどういうことか。',
          promptVi: '② "Nếu ngày nào cũng chỉ ăn, ngủ rồi chơi suốt thì bảo là khó xử cũng có phần khó xử" có nghĩa là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['p3c-pr53-p2-s2', 'p3c-pr53-p3-s1'],
          explanationVi:
            'Đoạn 2 nói đến áp lực của cha mẹ phải giúp con trở thành người lớn tự lập (子どもを自立した大人にしなければ). Câu gạch chân dùng bị động 「いられても困る」 = cha mẹ sẽ thấy lo lắng/khó xử nếu con cái ngày nào cũng chỉ ăn ngủ chơi mà không trưởng thành. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{母親|ははおや}が{全然|ぜんぜん}{子|こ}どもを{叱|しか}らず{放|ほう}っておくと、{子|こ}どもが{困|こま}る。',
              meaningVi: 'Nếu mẹ hoàn toàn không mắng mà bỏ mặc thì đứa trẻ sẽ gặp rắc rối.',
              noteVi: 'Sai: Người 「困る」 là cha mẹ chứ không phải đứa trẻ, và bài không nói mẹ bỏ mặc.',
            },
            {
              key: '2',
              text: '{母親|ははおや}が{家事|かじ}もせず、{子|こ}どもの{世話|せわ}もしないと、ほかの{人|ひと}が{困|こま}る。',
              meaningVi: 'Nếu mẹ không làm việc nhà và không chăm con thì người khác sẽ khó xử.',
              noteVi: 'Sai: Bài hoàn toàn không nói về việc mẹ bỏ bê việc nhà.',
            },
            {
              key: '3',
              text: '{子|こ}どもが{遊|あそ}んでばかりでは、{大人|おとな}になったときのことが{心配|しんぱい}で{親|おや}は{困|こま}る。',
              meaningVi: 'Nếu con chỉ toàn chơi bời thì cha mẹ sẽ lo lắng khó xử cho tương lai khi con trưởng thành.',
              noteVi: 'Đúng: Khớp với mạch văn về việc cha mẹ lo con trở thành 「自立した大人」 ở đoạn 2.',
            },
            {
              key: '4',
              text: '{子|こ}どもが{食|た}べて{寝|ね}て{遊|あそ}んでばかりいては{体|からだ}に{悪|わる}いので、{親|おや}は{心配|しんぱい}で{困|こま}る。',
              meaningVi: 'Vì con ăn ngủ chơi suốt có hại cho sức khỏe nên cha mẹ lo lắng.',
              noteVi: 'Sai: Không phải lo hại sức khỏe mà là lo việc trưởng thành, tự lập.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr53-q3',
          number: 3,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3c-pr53-p2-s1', 'p3c-pr53-p2-s3'],
          explanationVi:
            'Đoạn 2 là suy nghĩ của chính tác giả, trong đó câu sau 「しかし」 nêu trực diện thông điệp: thái độ nghiêm khắc mà ta nghĩ là "vì tốt cho đối phương" đôi khi lại dồn ép đối phương quá mức và tước đi sự tự tin tối thiểu của họ. Đáp án 4 khớp chính xác.',
          options: [
            {
              key: '1',
              text: '{自分|じぶん}の{将来|しょうらい}のために{相手|あいて}に{期待|きたい}をすることは{恥|は}ずかしいから、やめたほうがいい。',
              meaningVi: 'Kỳ vọng vào đối phương vì tương lai của bản thân là điều đáng xấu hổ nên hãy bỏ đi.',
              noteVi: 'Sai: Không phải vì tương lai của bản thân, mà là với lý do 「本人のため」.',
            },
            {
              key: '2',
              text: '{投稿者|とうこうしゃ}の{女性|じょせい}が{子|こ}どもにも{猫|ねこ}にも{優|やさ}しく{接|せっ}するという{話|はなし}は、{心温|こころあたた}まることである。',
              meaningVi: 'Câu chuyện người phụ nữ đối xử dịu dàng với cả con lẫn mèo thật ấm lòng.',
              noteVi: 'Sai: Cô ấy hối hận vì đã KHÔNG dịu dàng với con như với mèo.',
            },
            {
              key: '3',
              text: '{子|こ}どもを{自立|じりつ}した{大人|おとな}にするために、{甘|あま}やかさず{厳|きび}しく{接|せっ}するのはりっぱなことである。',
              meaningVi: 'Nghiêm khắc không chiều chuộng để con thành người lớn tự lập là điều đáng khen.',
              noteVi: 'Sai ngược ý: Tác giả đang cảnh báo mặt trái của thái độ nghiêm khắc quá mức.',
            },
            {
              key: '4',
              text: '{相手|あいて}のためと{思|おも}ってとった{厳|きび}しい{態度|たいど}が、{逆|ぎゃく}に{相手|あいて}を{追|お}いつめてしまう{場合|ばあい}もある。',
              meaningVi: 'Thái độ nghiêm khắc mà ta nghĩ là vì đối phương đôi khi ngược lại còn dồn ép họ.',
              noteVi: 'Đúng: Khớp trực tiếp với câu chốt đoạn 2 sau 「しかし」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-c-pr54',
      badge: '練習 54',
      titleVi: 'Động cơ tham gia hoạt động chính trị của giới trẻ Nhật Bản',
      strategyTipJp:
        '{疑問提示文|ぎもんていじぶん}「{彼|かれ}らはどんな{動機|どうき}で{政治活動|せいじかつどう}を{始|はじ}めたのだろうか」の{答|こた}えを、{段落|だんらく}ごとの{分類|ぶんるい}（「{以上|いじょう}は〜」「{一方|いっぽう}、〜」）で{整理|せいり}しよう！',
      strategyTipVi:
        'Bài viết giải đáp câu hỏi "Giới trẻ tham gia hoạt động chính trị vì động cơ gì?" bằng 2 nhóm lý do rõ rệt ngăn cách bởi 「以上は〜」 (tổng kết nhóm 1: tìm lẽ sống/kết nối) và 「一方、〜」 (nhóm 2: tìm nơi làm việc ổn định).',
      keywordsJp: ['{若者|わかもの}', '{政治活動|せいじかつどう}', '{動機|どうき}', '{生|い}きがい', '{就職先|しゅうしょくさき}'],
      themeVi: 'Hai nhóm động cơ chính khiến giới trẻ tham gia vào các hoạt động liên quan đến chính trị',
      paragraphs: [
        {
          id: 'p3c-pr54-p1',
          sentences: [
            {
              id: 'p3c-pr54-p1-s1',
              jp: '{間接的|かんせつてき}にでも{政治的|せいじてき}な{活動|かつどう}をしている{若者|わかもの}が{増|ふ}えているという。',
              vi: 'Nghe nói số lượng người trẻ tham gia hoạt động chính trị, dù chỉ là gián tiếp, đang ngày càng tăng lên.',
              roleTag: 'Đoạn 1: Nêu vấn đề',
            },
            {
              id: 'p3c-pr54-p1-s2',
              jp: '{彼|かれ}らはどんな{動機|どうき}で{政治活動|せいじかつどう}を{始|はじ}めたのだろうか。',
              vi: 'Họ đã bắt đầu hoạt động chính trị với động cơ như thế nào?',
              roleTag: 'Câu hỏi trung tâm (疑問提示文)',
            },
            {
              id: 'p3c-pr54-p1-s3',
              jp: 'たずねてみると、「ほかの{人|ひと}と{関|かか}わりを{持|も}ちたいから」という{答|こた}えがよく{返|かえ}ってくる。',
              vi: 'Khi thử hỏi thăm, câu trả lời thường nhận được là "vì muốn có sự gắn kết với những người khác".',
            },
            {
              id: 'p3c-pr54-p1-s4',
              jp: '{人|ひと}との{関|かか}わりを{求|もと}めて{政治活動|せいじかつどう}をするのか、と{一瞬驚|いっしゅんおどろ}いたが、{考|かんが}えてみれば{驚|おどろ}くことではなさそうだ。',
              vi: 'Thoáng chốc tôi đã ngạc nhiên tự hỏi "làm hoạt động chính trị chỉ để tìm kiếm sự kết nối với mọi người ư?", nhưng nghĩ kỹ lại thì dường như chẳng có gì đáng ngạc nhiên cả.',
            },
            {
              id: 'p3c-pr54-p1-s5',
              jp: '{地域共同体|ちいききょうどうたい}の{力|ちから}が{強|つよ}かった{時代|じだい}は、{地域|ちいき}の{人|ひと}との{関|かか}わりを{強制|きょうせい}される{面|めん}があり、{自分|じぶん}から{人|ひと}と{関|かか}わりを{持|も}とうとすることはあまりなかった。',
              vi: 'Thời kỳ mà sức mạnh của cộng đồng địa phương còn lớn, có mặt bị ép buộc phải giao thiệp với người dân trong vùng nên hiếm khi người ta tự chủ động đi tìm kiếm kết nối.',
              roleTag: 'Đối chiếu: Ngày xưa',
            },
            {
              id: 'p3c-pr54-p1-s6',
              jp: 'しかし、①[[{今|いま}は{違|ちが}う]]。',
              vi: 'Thế nhưng, ngày nay thì khác.',
              roleTag: 'Đối chiếu: Hiện nay (Câu gạch chân ①)',
            },
          ],
        },
        {
          id: 'p3c-pr54-p2',
          sentences: [
            {
              id: 'p3c-pr54-p2-s1',
              jp: 'また、「{趣味|しゅみ}やボランティア{活動|かつどう}の{延長|えんちょう}で、{政治|せいじ}に{出会|であ}った」という{話|はなし}も{聞|き}く。',
              vi: 'Ngoài ra, tôi cũng nghe câu chuyện rằng "tình cờ bén duyên với chính trị như một sự nối tiếp của sở thích hay hoạt động tình nguyện".',
              roleTag: 'Đoạn 2: Động cơ tiếp nối (また)',
            },
            {
              id: 'p3c-pr54-p2-s2',
              jp: '{日常|にちじょう}の{仕事|しごと}から{離|はな}れてサークル{活動|かつどう}やボランティア{活動|かつどう}をする{中|なか}で{政治|せいじ}に{出会|であ}い、{自然|しぜん}な{流|なが}れで②[[その{活動|かつどう}に{入|はい}っていった]]というケースだ。',
              vi: 'Đó là trường hợp tách khỏi công việc thường nhật, trong lúc tham gia câu lạc bộ hay tình nguyện thì tiếp xúc với chính trị và theo dòng chảy tự nhiên mà bước chân vào hoạt động đó.',
              roleTag: 'Câu chứa phần gạch chân ②',
            },
          ],
        },
        {
          id: 'p3c-pr54-p3',
          sentences: [
            {
              id: 'p3c-pr54-p3-s1',
              jp: '{以上|いじょう}は、{仕事以外|しごといがい}の{生|い}きがいを{求|もと}めて{政治|せいじ}に{目|め}を{向|む}けた{例|れい}といえるだろう。',
              vi: 'Những trường hợp trên có thể nói là ví dụ về việc hướng sự chú ý đến chính trị để tìm kiếm lẽ sống ngoài công việc.',
              roleTag: 'Đoạn 3: Tóm kết Nhóm 1 (生きがい)',
            },
          ],
        },
        {
          id: 'p3c-pr54-p4',
          sentences: [
            {
              id: 'p3c-pr54-p4-s1',
              jp: '{一方|いっぽう}、「{就職先|しゅうしょくさき}として{政治|せいじ}の{場|ば}を{選|えら}んだ」というケースもある。',
              vi: 'Mặt khác, cũng có trường hợp "chọn lĩnh vực chính trị làm nơi xin việc làm".',
              roleTag: 'Đoạn 4: Nhóm 2 (一方・就職先)',
            },
            {
              id: 'p3c-pr54-p4-s2',
              jp: '{政治家|せいじか}の{公的|こうてき}な{秘書|ひしょ}、その{秘書|ひしょ}が{雇|やと}う{人|ひと}、{事務所|じむしょ}の{職員|しょくいん}など、その{周囲|しゅうい}にはかなりの{職|しょく}がある。',
              vi: 'Thư ký công của chính trị gia, người do thư ký đó thuê, nhân viên văn phòng... xung quanh giới chính trị có khá nhiều vị trí công việc.',
            },
            {
              id: 'p3c-pr54-p4-s3',
              jp: '{政治家|せいじか}の{任期|にんき}が{終|お}わり、{次|つぎ}の{選挙|せんきょ}に{落|お}ちれば{職|しょく}を{失|うしな}うことになるが、{任期中|にんきちゅう}は{安定|あんてい}している。',
              vi: 'Dù hết nhiệm kỳ của chính trị gia và nếu trượt cử kỳ sau sẽ mất việc, nhưng trong suốt nhiệm kỳ thì công việc rất ổn định.',
            },
            {
              id: 'p3c-pr54-p4-s4',
              jp: '{特|とく}に{参議院|さんぎいん}の{議員|ぎいん}の{任期|にんき}は6{年|ねん}だから、その{秘書|ひしょ}も6{年|ねん}は{仕事|しごと}があるわけで、{一般的|いっぱんてき}なアルバイトなどと{比|くら}べればはるかによい。',
              vi: 'Đặc biệt nhiệm kỳ của nghị sĩ Thượng viện là 6 năm, nên thư ký của họ cũng có việc làm suốt 6 năm, so với làm thêm thông thường thì tốt hơn nhiều.',
            },
            {
              id: 'p3c-pr54-p4-s5',
              jp: 'こうした{選択|せんたく}は、{長期的|ちょうきてき}な{就職先|しゅうしょくさき}を{見|み}つけることが{困難|こんなん}な{時代|じだい}を{反映|はんえい}しているといえるだろう。',
              vi: 'Có thể nói sự lựa chọn này phản ánh một thời đại khó khăn trong việc tìm kiếm nơi làm việc lâu dài.',
              roleTag: 'Kết luận Nhóm 2',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '疑問提示文（第1段落）',
          contentJp: '{若者|わかもの}はどんな{動機|どうき}で{政治活動|せいじかつどう}を{始|はじ}めたのだろうか？',
          contentVi: 'Câu hỏi trung tâm: Giới trẻ bắt đầu tham gia hoạt động chính trị vì động cơ nào?',
          accent: 'neutral',
        },
        {
          label: '動機①：生きがい（第1〜3段落）',
          contentJp: 'ほかの{人|ひと}との{関|かか}わりや、{趣味|しゅみ}・ボランティアの{延長|えんちょう} ＝ {仕事以外|しごといがい}の{生|い}きがいを{求|もと}めて。',
          contentVi: 'Nhóm động cơ 1: Tìm kiếm sự kết nối, mở rộng từ sở thích/tình nguyện → tìm lẽ sống ngoài công việc.',
          accent: 'contrast',
        },
        {
          label: '動機②：就職先（第4段落・一方）',
          contentJp: '{任期中|にんきちゅう}は{安定|あんてい}しているため、{就職先|しゅうしょくさき}として{政治|せいじ}の{場|ば}を{選|えら}ぶケースもある。',
          contentVi: 'Nhóm động cơ 2: Chọn làm nơi làm việc ổn định (thư ký, nhân viên văn phòng nghị sĩ).',
          accent: 'main',
        },
      ],
      summaryJp:
        '{若者|わかもの}が{政治的|せいじてき}な{活動|かつどう}を{始|はじ}める{動機|どうき}には、{人|ひと}との{関|かか}わりや{趣味|しゅみ}・ボランティアの{延長|えんちょう}といった「{生|い}きがい」を{求|もと}めるケースと、{安定|あんてい}した「{就職先|しゅうしょくさき}」を{求|もと}めるケースの{二|ふた}つがある。',
      summaryVi:
        'Giới trẻ tham gia hoạt động chính trị xuất phát từ hai nhóm động cơ chính: tìm kiếm lẽ sống ngoài công việc (kết nối với mọi người, mở rộng từ sở thích/tình nguyện) và tìm kiếm một nơi làm việc ổn định.',
      readingTipsVi: [
        'Gặp 「しかし、今は違う」 (Câu 1), hãy đảo ngược trực tiếp mệnh đề của 「昔（地域共同体の力が強かった時代）」 ngay câu trước: ngày xưa bị ép giao thiệp nên không tự tìm → ngày nay không bị ép nên tự đi tìm.',
        'Với chỉ thị từ 「その活動」 (Câu 2), nhìn ngay cụm động từ liền trước 「政治に出会い」 → 「その活動」 chính là hoạt động chính trị.',
        'Với bài giải thích khách quan dạng liệt kê 2 mặt (「以上は〜」「一方、〜」), đáp án đúng của câu hỏi tổng quát phải bao quát được cả hai mặt (生きがい và 就職先) và không gán thêm ý kiến chủ quan 「〜べきだ」.',
      ],
      vocabNotes: [
        {
          term: '動機',
          reading: 'どうき',
          type: 'vocab',
          meaningVi: 'động cơ, lý do thúc đẩy hành động',
        },
        {
          term: '地域共同体',
          reading: 'ちいききょうどうたい',
          type: 'vocab',
          meaningVi: 'cộng đồng địa phương',
        },
        {
          term: '強制される',
          reading: 'きょうせいされる',
          type: 'vocab',
          meaningVi: 'bị cưỡng chế, ép buộc',
        },
        {
          term: '生きがい',
          reading: 'いきがい',
          type: 'vocab',
          meaningVi: 'lẽ sống, ý nghĩa cuộc sống',
        },
        {
          term: '任期',
          reading: 'にんき',
          type: 'vocab',
          meaningVi: 'nhiệm kỳ',
        },
        {
          term: '反映する',
          reading: 'はんえいする',
          type: 'vocab',
          meaningVi: 'phản ánh',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-c-pr54-q1',
          number: 1,
          promptJp: '①[[{今|いま}は{違|ちが}う]]とはどういうことか。',
          promptVi: '① "Ngày nay thì khác" có nghĩa là gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p3c-pr54-p1-s5', 'p3c-pr54-p1-s6'],
          explanationVi:
            'Câu trước đối chiếu thời xưa (cộng đồng địa phương mạnh → bị ép giao thiệp → ít tự đi tìm kết nối) với hiện nay (「しかし、今は違う」 = ngày nay không bị ép buộc kết nối nữa, nên giới trẻ tự chủ động đi tìm kiếm sự kết nối). Đáp án 2 chính xác.',
          options: [
            {
              key: '1',
              text: '{以前|いぜん}は{若者|わかもの}の{答|こた}えを{聞|き}いて{驚|おどろ}いたが、{今|いま}ではその{理由|りゆう}がわかっているので{驚|おどろ}かない。',
              meaningVi: 'Trước kia nghe câu trả lời của giới trẻ thì ngạc nhiên, nay hiểu lý do nên không ngạc nhiên nữa.',
              noteVi: 'Sai: 「今は違う」 đối chiếu trực tiếp với câu về thời đại cộng đồng địa phương, không phải việc tác giả có ngạc nhiên hay không.',
            },
            {
              key: '2',
              text: '{今|いま}は{他人|たにん}との{関|かか}わりが{強制|きょうせい}されないので、{自分|じぶん}から{関|かか}わりを{求|もと}めるようになった。',
              meaningVi: 'Ngày nay không bị ép buộc giao thiệp với người khác nên người ta tự chủ động tìm kiếm sự kết nối.',
              noteVi: 'Đúng: Là mệnh đề đối lập chính xác với câu trước đó.',
            },
            {
              key: '3',
              text: '{以前|いぜん}は{地域|ちいき}の{人|ひと}と{関|かか}わらなくてもよかったが、{今|いま}は{関|かか}わる{必要|ひつよう}がある。',
              meaningVi: 'Trước kia không cần giao thiệp với người địa phương, nay cần phải giao thiệp.',
              noteVi: 'Sai ngược nghĩa: Trước kia mới là thời bị ép giao thiệp với người trong vùng.',
            },
            {
              key: '4',
              text: '{今|いま}はほかの{人|ひと}と{関|かか}わる{必要|ひつよう}がないので、{政治的|せいじてき}な{活動|かつどう}がしやすくなった。',
              meaningVi: 'Ngày nay không cần giao thiệp với người khác nên dễ hoạt động chính trị hơn.',
              noteVi: 'Sai: Bài không nói dễ hoạt động chính trị hơn vì không cần giao thiệp.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr54-q2',
          number: 2,
          promptJp: '②[[その{活動|かつどう}に{入|はい}っていった]]とはどういうことか。',
          promptVi: '② "Bước chân vào hoạt động đó" có nghĩa là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['p3c-pr54-p2-s1', 'p3c-pr54-p2-s2'],
          explanationVi:
            'Trong câu 「サークル活動やボランティア活動をする中で政治に出会い、自然な流れでその活動に入っていった」, 「その活動」 chỉ 「政治的な活動」 (hoạt động chính trị) mà họ tình cờ tiếp xúc. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{政治的|せいじてき}な{活動|かつどう}を{始|はじ}めた。',
              meaningVi: 'Đã bắt đầu hoạt động mang tính chính trị.',
              noteVi: 'Đúng: Khớp chính xác nghĩa của 「政治に出会い、自然な流れでその活動に入っていった」.',
            },
            {
              key: '2',
              text: '{政治家|せいじか}として{活動|かつどう}することに{決|き}めた。',
              meaningVi: 'Đã quyết định hoạt động với tư cách chính trị gia.',
              noteVi: 'Sai: Không phải trở thành chính trị gia, mà chỉ là tham gia hoạt động chính trị (kể cả gián tiếp).',
            },
            {
              key: '3',
              text: '{政治家|せいじか}としてボランティア{活動|かつどう}を{始|はじ}めた。',
              meaningVi: 'Đã bắt đầu hoạt động tình nguyện với tư cách chính trị gia.',
              noteVi: 'Sai: Họ làm tình nguyện trước rồi mới bén duyên với chính trị, và không phải chính trị gia.',
            },
            {
              key: '4',
              text: 'ボランティア{活動|かつどう}が{好|す}きになっていった。',
              meaningVi: 'Dần trở nên yêu thích hoạt động tình nguyện.',
              noteVi: 'Sai: 「その活動」 không chỉ hoạt động tình nguyện.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr54-q3',
          number: 3,
          promptJp: 'この{文章|ぶんしょう}の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào phù hợp nhất với nội dung bài văn này?',
          correctKey: '4',
          evidenceSentenceIds: ['p3c-pr54-p1-s2', 'p3c-pr54-p3-s1', 'p3c-pr54-p4-s1'],
          explanationVi:
            'Bài viết trả lời câu hỏi về động cơ tham gia hoạt động chính trị của giới trẻ và chỉ ra 2 nhóm lý do: 「仕事以外の生きがいを求めて」 (đoạn 1–3) và 「就職先として」 (đoạn 4). Đáp án 4 tổng hợp chính xác cả hai động cơ này.',
          options: [
            {
              key: '1',
              text: '{若者|わかもの}の{政治的|せいじてき}な{活動|かつどう}は、{単|たん}なる{趣味|しゅみ}の{延長|えんちょう}に{過|す}ぎないと{考|かんが}えることができる。',
              meaningVi: 'Có thể coi hoạt động chính trị của giới trẻ chẳng qua chỉ là sự nối dài đơn thuần của sở thích.',
              noteVi: 'Sai: Tác giả không hạ thấp bằng sắc thái 「単なる〜に過ぎない」, và còn thiếu mảng tìm việc làm.',
            },
            {
              key: '2',
              text: 'ボランティア{活動|かつどう}に{人|ひと}との{関|かか}わりを{求|もと}めるなら、{政治活動|せいじかつどう}で{自己実現|じこじつげん}したほうがいい。',
              meaningVi: 'Nếu tìm sự kết nối trong tình nguyện thì nên tự khẳng định bản thân qua hoạt động chính trị.',
              noteVi: 'Sai: Tác giả không hề khuyên nên tự khẳng định bản thân qua hoạt động chính trị.',
            },
            {
              key: '3',
              text: '{政治|せいじ}に{関|かか}わる{職|しょく}は{安定|あんてい}しているから、{若者|わかもの}はもっと{政治活動|せいじかつどう}に{目|め}を{向|む}けるべきだ。',
              meaningVi: 'Vì nghề liên quan đến chính trị ổn định nên giới trẻ nên chú ý hơn đến hoạt động chính trị.',
              noteVi: 'Sai: Tác giả chỉ phân tích khách quan thực trạng chứ không khuyên 「〜べきだ」.',
            },
            {
              key: '4',
              text: '{若者|わかもの}が{政治活動|せいじかつどう}に{入|はい}るのは、{生|い}きがいや{就職先|しゅうしょくさき}を{求|もと}めているからである。',
              meaningVi: 'Giới trẻ bước vào hoạt động chính trị là vì họ đang tìm kiếm lẽ sống hoặc nơi làm việc.',
              noteVi: 'Đúng: Bao quát trọn vẹn 2 động cơ chính ở đoạn 3 và đoạn 4.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-c-pr55',
      badge: '練習 55',
      titleVi: 'Độ dẫn nhiệt (熱伝導率) và cảm giác nóng lạnh của không khí vs nước (甲斐徹郎)',
      sourceCitation: '甲斐徹郎『自分のためのエコロジー』筑摩書房',
      strategyTipJp:
        '{対比|たいひ}（「{水|みず}」↔「{空気|くうき}」）と{因果関係|いんがかんけい}（「〜だから／ですから」）を{追|お}えば、{理科系|りかけい}の{解説文|かいせつぶん}もスッキリ{理解|りかい}できる！',
      strategyTipVi:
        'Bài giải thích khoa học thường thức rất mạch lạc: đối chiếu độ dẫn nhiệt cao của nước (20°C thấy lạnh buốt) với độ dẫn nhiệt thấp của không khí (20°C thấy vừa vặn), kèm các ví dụ mặc nhiều lớp áo và vật liệu cách nhiệt.',
      keywordsJp: ['{温度|おんど}', '{水風呂|みずぶろ}', '{熱伝導率|ねつでんどうりつ}', '{空気|くうき}', '{断熱材|だんねつざい}'],
      themeVi: 'Lý do cùng nhiệt độ 20°C nhưng nước gây cảm giác rất lạnh còn không khí lại dễ chịu',
      paragraphs: [
        {
          id: 'p3c-pr55-p1',
          sentences: [
            {
              id: 'p3c-pr55-p1-s1',
              jp: '{同|おな}じ{温度|おんど}なのに{暖|あたた}かく{感|かん}じたり、すごく{冷|つめ}たく{感|かん}じたりすることが、{日常|にちじょう}の{生活|せいかつ}の{中|なか}にもよくあります。',
              vi: 'Trong cuộc sống hàng ngày cũng thường xuyên có hiện tượng cùng một mức nhiệt độ nhưng ta lại cảm thấy ấm hoặc cảm thấy rất lạnh.',
              roleTag: 'Đoạn 1: Hiện tượng thường nhật',
            },
            {
              id: 'p3c-pr55-p1-s2',
              jp: 'ただ、①[[あまり{意識|いしき}していない]]だけなのです。',
              vi: 'Chỉ là chúng ta không mấy để ý đến điều đó mà thôi.',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
          ],
        },
        {
          id: 'p3c-pr55-p2',
          sentences: [
            {
              id: 'p3c-pr55-p2-s1',
              jp: 'たとえば、{部屋|へや}の{気温|きおん}が20℃だとします。',
              vi: 'Ví dụ, giả sử nhiệt độ phòng là 20°C.',
              roleTag: 'Đoạn 2: Ví dụ so sánh 20°C',
            },
            {
              id: 'p3c-pr55-p2-s2',
              jp: '{暑|あつ}くも{寒|さむ}くもなく、ちょうどいい{温度|おんど}です。',
              vi: 'Không nóng cũng không lạnh, là mức nhiệt độ vừa vặn dễ chịu.',
            },
            {
              id: 'p3c-pr55-p2-s3',
              jp: 'ところが、20℃の{水風呂|みずぶろ}に{入|はい}るとどうなるでしょう。',
              vi: 'Thế nhưng, nếu bước vào bồn nước lạnh 20°C thì sẽ thế nào nhỉ?',
            },
            {
              id: 'p3c-pr55-p2-s4',
              jp: '{相当|そうとう}{冷|つめ}たく{感|かん}じますね。（{中略|ちゅうりゃく}）',
              vi: 'Ta sẽ cảm thấy lạnh kinh khủng phải không nào.',
            },
          ],
        },
        {
          id: 'p3c-pr55-p3',
          sentences: [
            {
              id: 'p3c-pr55-p3-s1',
              jp: '{熱|ねつ}の{伝|つた}わりやすさを{表|あらわ}す{尺度|しゃくど}を「{熱伝導率|ねつでんどうりつ}」といいますが、その{伝導率|でんどうりつ}が{高|たか}いものに{触|さわ}るとパッと{速|はや}く{熱|ねつ}が{移動|いどう}します。',
              vi: 'Thước đo biểu thị mức độ dễ truyền nhiệt được gọi là "độ dẫn nhiệt"; khi chạm vào vật có độ dẫn nhiệt cao, nhiệt sẽ di chuyển đi rất nhanh.',
              roleTag: 'Đoạn 3: Nguyên lý độ dẫn nhiệt',
            },
            {
              id: 'p3c-pr55-p3-s2',
              jp: 'そのスピードが{速|はや}いとき、{体感的|たいかんてき}に{冷|つめ}たく{感|かん}じるのです。',
              vi: 'Khi tốc độ truyền nhiệt đó nhanh, về mặt cảm giác cơ thể ta sẽ thấy lạnh.',
            },
          ],
        },
        {
          id: 'p3c-pr55-p4',
          sentences: [
            {
              id: 'p3c-pr55-p4-s1',
              jp: '②[[これ]]に{比|くら}べて{空気|くうき}というのはなかなか{熱|ねつ}が{伝|つた}わりにくいのです。',
              vi: 'So với cái này (nước), không khí lại rất khó truyền nhiệt.',
              roleTag: 'Đoạn 4: Đặc tính của không khí (Gạch chân ②)',
            },
            {
              id: 'p3c-pr55-p4-s2',
              jp: 'われわれは{空気|くうき}のその{性質|せいしつ}を{利用|りよう}して、{熱|ねつ}を{逃|に}がさないようにしています。',
              vi: 'Chúng ta tận dụng đặc tính đó của không khí để không làm thất thoát nhiệt.',
            },
            {
              id: 'p3c-pr55-p4-s3',
              jp: 'たとえば{寒|さむ}いときは、{服|ふく}を{何枚|なんまい}も{重|かさ}ね{着|ぎ}しますね。',
              vi: 'Chẳng hạn khi trời lạnh, ta thường mặc chồng nhiều lớp áo phải không.',
            },
            {
              id: 'p3c-pr55-p4-s4',
              jp: 'これは、{重|かさ}ね{着|ぎ}をすることによって、{空気|くうき}の{層|そう}を{何層|なんそう}も{作|つく}って、{熱|ねつ}が{移動|いどう}しにくい{状況|じょうきょう}をつくっているのです。',
              vi: 'Làm vậy là để thông qua việc mặc nhiều lớp, tạo ra nhiều tầng không khí nhằm tạo trạng thái khó truyền nhiệt.',
            },
            {
              id: 'p3c-pr55-p4-s5',
              jp: '{住宅|じゅうたく}の{壁|かべ}の{中|なか}に{入|はい}っている{断熱材|だんねつざい}も、{基本的|きほんてき}には{空気|くうき}をうまく{閉|と}じ{込|こ}める{仕掛|しか}けになっているわけです。',
              vi: 'Vật liệu cách nhiệt nằm bên trong tường nhà ở cũng về cơ bản có cơ chế giữ chặt không khí một cách khéo léo.',
            },
            {
              id: 'p3c-pr55-p4-s6',
              jp: 'ですから{座布団|ざぶとん}など、ふわっとした、{空気|くうき}を{包|つつ}んだものを{触|さわ}ると、{温|あたた}かく{感|かん}じますし、③[[20℃の{空気|くうき}の{中|なか}にいればそれほど{寒|さむ}くも{暖|あたた}かくも{感|かん}じない]]、ちょうどいい{温度|おんど}なのです。',
              vi: 'Do đó, khi chạm vào những vật mềm xốp chứa không khí như đệm ngồi ta sẽ thấy ấm, và khi ở trong không khí 20°C ta cũng không cảm thấy quá lạnh hay quá nóng, mà là mức nhiệt độ vừa vặn dễ chịu.',
              roleTag: 'Kết luận (ですから・Gạch chân ③)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1〜2段落（現象の提示）',
          contentJp: '{同|おな}じ20℃でも、{空気|くうき}はちょうどいいのに{水風呂|みずぶろ}は{相当|そうとう}{冷|つめ}たく{感|かん}じる。',
          contentVi: 'Hiện tượng: Cùng 20°C nhưng không khí rất dễ chịu, còn bồn nước lại lạnh buốt.',
          accent: 'neutral',
        },
        {
          label: '第3段落（熱伝導率と水）',
          contentJp: '{熱伝導率|ねつでんどうりつ}が{高|たか}い（＝{水|みず}）→ {熱|ねつ}が{速|はや}く{移動|いどう} → {冷|つめ}たく{感|かん}じる。',
          contentVi: 'Nước có độ dẫn nhiệt cao → nhiệt truyền đi nhanh → cơ thể cảm thấy lạnh.',
          accent: 'contrast',
        },
        {
          label: '第4段落（空気の性質と結論）',
          contentJp: '{水|みず}に{比|くら}べて{空気|くうき}は{熱伝導率|ねつでんどうりつ}が{低|ひく}く{熱|ねつ}が{伝|つた}わりにくい → 20℃でも{寒|さむ}く{感|かん}じない。',
          contentVi: 'Không khí có độ dẫn nhiệt thấp, khó làm thất thoát nhiệt → ở trong không khí 20°C thấy vừa vặn.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{同|おな}じ20℃でも{水風呂|みずぶろ}が{冷|つめ}たく{感|かん}じるのは{水|みず}の{熱伝導率|ねつでんどうりつ}が{高|たか}いからであり、それに{比|くら}べて{空気|くうき}は{熱伝導率|ねつでんどうりつ}が{低|ひく}く{熱|ねつ}を{逃|に}がしにくいため、20℃の{空気|くうき}の{中|なか}ではちょうどよく{感|かん}じる。',
      summaryVi:
        'Cùng mức 20°C nhưng nước gây cảm giác lạnh vì độ dẫn nhiệt cao, còn không khí có độ dẫn nhiệt thấp và giữ nhiệt tốt nên ta cảm thấy vừa vặn, không nóng cũng không lạnh.',
      readingTipsVi: [
        'Khi gặp câu thiếu tân ngữ như 「あまり意識していないだけなのです」 (Câu 1), hãy ghép ngay chủ ngữ/nội dung ở câu 1 ngay trước nó vào vị trí tân ngữ 「[Aを]」.',
        'Với 「これに比べて空気というのは…」 (Câu 2), phải tìm đối tượng CÙNG LOẠI (vật chất có thể so sánh với 「空気」) ở các đoạn trước → chính là 「水」 (nước)!',
        'Với Câu 3, cẩn thận bẫy ví dụ: 「重ね着」 và 「断熱材」 chỉ là ví dụ minh họa; nguyên nhân thực sự nằm ở câu chủ đề đầu đoạn 4 nối tới 「ですから」.',
      ],
      vocabNotes: [
        {
          term: '水風呂',
          reading: 'みずぶろ',
          type: 'vocab',
          meaningVi: 'bồn tắm nước lạnh',
        },
        {
          term: '尺度',
          reading: 'しゃくど',
          type: 'vocab',
          meaningVi: 'thước đo, tiêu chuẩn đánh giá',
        },
        {
          term: '熱伝導率',
          reading: 'ねつでんどうりつ',
          type: 'vocab',
          meaningVi: 'độ dẫn nhiệt, hệ số dẫn nhiệt',
        },
        {
          term: '体感的（に）',
          reading: 'たいかんてき',
          type: 'vocab',
          meaningVi: 'về mặt cảm giác cơ thể',
        },
        {
          term: '重ね着',
          reading: 'かさねぎ',
          type: 'vocab',
          meaningVi: 'mặc nhiều lớp áo chồng lên nhau',
        },
        {
          term: '断熱材',
          reading: 'だんねつざい',
          type: 'vocab',
          meaningVi: 'vật liệu cách nhiệt',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-c-pr55-q1',
          number: 1,
          promptJp: '①[[あまり{意識|いしき}していない]]とあるが、{何|なに}を{意識|いしき}していないのか。',
          promptVi: 'Bài viết nói ① "không mấy để ý", vậy là không để ý đến điều gì?',
          correctKey: '3',
          evidenceSentenceIds: ['p3c-pr55-p1-s1', 'p3c-pr55-p1-s2'],
          explanationVi:
            'Tân ngữ bị lược bỏ trước 「あまり意識していない」 chính là nội dung câu 1 ngay trước nó: 「同じ温度なのに暖かく感じたり、すごく冷たく感じたりすること」 (cùng một mức nhiệt độ nhưng tùy trường hợp mà cảm nhận nóng lạnh khác nhau). Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{部屋|へや}の{温度|おんど}が{何度|なんど}なのかということ',
              meaningVi: 'Việc nhiệt độ phòng là bao nhiêu độ.',
              noteVi: 'Sai: Bài không nói về việc không để ý phòng bao nhiêu độ.',
            },
            {
              key: '2',
              text: '{日常生活|にちじょうせいかつ}の{中|なか}では{温度|おんど}がよく{変化|へんか}すること',
              meaningVi: 'Việc nhiệt độ thường xuyên thay đổi trong đời sống hàng ngày.',
              noteVi: 'Sai: Điều kiện của bài là 「同じ温度なのに」 (cùng một nhiệt độ), không phải nhiệt độ thay đổi.',
            },
            {
              key: '3',
              text: '{同|おな}じ{温度|おんど}でも{場合|ばあい}によって{感|かん}じ{方|かた}が{違|ちが}うこと',
              meaningVi: 'Việc cùng một nhiệt độ nhưng tùy trường hợp mà cách cảm nhận lại khác nhau.',
              noteVi: 'Đúng: Diễn đạt lại chính xác câu 1 ngay trước phần gạch chân.',
            },
            {
              key: '4',
              text: '{日常|にちじょう}の{生活|せいかつ}では{本当|ほんとう}の{温度|おんど}より{冷|つめ}たく{感|かん}じること',
              meaningVi: 'Việc trong đời sống hàng ngày cảm thấy lạnh hơn nhiệt độ thật.',
              noteVi: 'Sai: Câu 1 nói cả 「暖かく感じたり、すごく冷たく感じたり」 chứ không chỉ cảm thấy lạnh.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr55-q2',
          number: 2,
          promptJp: '②[[これ]]は{何|なに}を{指|さ}しているか。',
          promptVi: '② "Cái này" chỉ điều gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p3c-pr55-p2-s3', 'p3c-pr55-p4-s1'],
          explanationVi:
            'Câu gạch chân là 「これに比べて空気というのはなかなか熱が伝わりにくいのです」. Đối tượng được đặt lên bàn cân so sánh với 「空気」 (không khí) — vốn khó truyền nhiệt hơn — chính là 「水」 (nước trong bồn nước 20°C ở đoạn 2). Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{熱|ねつ}',
              meaningVi: 'Nhiệt',
              noteVi: 'Sai: Không thể so sánh "so với nhiệt thì không khí khó truyền nhiệt".',
            },
            {
              key: '2',
              text: '{水|みず}',
              meaningVi: 'Nước',
              noteVi: 'Đúng: So với nước (trong ví dụ 20°C 水風呂), không khí rất khó truyền nhiệt.',
            },
            {
              key: '3',
              text: '{熱伝導率|ねつでんどうりつ}',
              meaningVi: 'Độ dẫn nhiệt',
              noteVi: 'Sai: Độ dẫn nhiệt là thước đo, không thể so sánh trực tiếp với 「空気」.',
            },
            {
              key: '4',
              text: '{熱|ねつ}が{移動|いどう}する{速|はや}さ',
              meaningVi: 'Tốc độ di chuyển của nhiệt',
              noteVi: 'Sai: Không cùng phạm trù vật chất để so sánh với 「空気」.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr55-q3',
          number: 3,
          promptJp: '③[[20℃の{空気|くうき}の{中|なか}にいればそれほど{寒|さむ}くも{暖|あたた}かくも{感|かん}じない]]のは、なぜか。',
          promptVi: 'Tại sao ③ "ở trong không khí 20°C thì không cảm thấy quá lạnh hay quá ấm"?',
          correctKey: '4',
          evidenceSentenceIds: ['p3c-pr55-p4-s1', 'p3c-pr55-p4-s2', 'p3c-pr55-p4-s6'],
          explanationVi:
            'Liên từ chỉ kết quả 「ですから」 nối trực tiếp với đặc tính nêu ở đầu đoạn 4: không khí khó truyền nhiệt (độ dẫn nhiệt thấp) và khó làm thất thoát nhiệt (熱を逃がしにくい). Đáp án 4 chính xác.',
          options: [
            {
              key: '1',
              text: '{住宅|じゅうたく}の{壁|かべ}に{断熱材|だんねつざい}が{入|はい}っているから。',
              meaningVi: 'Vì bên trong tường nhà có vật liệu cách nhiệt.',
              noteVi: 'Sai: Vật liệu cách nhiệt chỉ là một ví dụ ứng dụng đặc tính của không khí.',
            },
            {
              key: '2',
              text: '{重|かさ}ね{着|ぎ}をして、{空気|くうき}の{層|そう}を{作|つく}っているから。',
              meaningVi: 'Vì mặc nhiều lớp áo để tạo ra tầng không khí.',
              noteVi: 'Sai: Mặc nhiều lớp áo cũng chỉ là ví dụ minh họa.',
            },
            {
              key: '3',
              text: '{空気|くうき}は{熱伝導率|ねつでんどうりつ}が{高|たか}く、{熱|ねつ}が{伝|つた}わりやすいから。',
              meaningVi: 'Vì không khí có độ dẫn nhiệt cao, dễ truyền nhiệt.',
              noteVi: 'Sai ngược nghĩa: Bài nêu rõ không khí khó truyền nhiệt (熱が伝わりにくい).',
            },
            {
              key: '4',
              text: '{空気|くうき}は{熱伝導率|ねつでんどうりつ}が{低|ひく}く、{熱|ねつ}を{逃|に}がしにくいから。',
              meaningVi: 'Vì không khí có độ dẫn nhiệt thấp, khó làm thất thoát nhiệt.',
              noteVi: 'Đúng: Giải thích đúng bản chất vật lý được nêu ở đầu đoạn 4.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-c-pr56',
      badge: '練習 56',
      titleVi: 'Đề xuất cải cách quy trình vào đại học: đi làm trước khi học đại học (柳川範之)',
      sourceCitation: '柳川範之『独学という道もある』筑摩書房',
      strategyTipJp:
        '{提案|ていあん}（{第|だい}2{段落|だんらく}）→ {現状|げんじょう}の{問題点|もんだいてん}（{第|だい}3～4{段落|だんらく}）→ {理由|りゆう}（{第|だい}5{段落|だんらく}）の{流|なが}れを{押|お}さえよう。{譲歩|じょうほ}の「たしかに〜。けれども〜」も{要|よう}チェック！',
      strategyTipVi:
        'Bố cục nghị luận chuẩn mực: Đưa ra đề xuất táo bạo (cấm lên thẳng đại học từ cấp 3, đi làm trước) → nêu thực trạng lãng phí (sinh viên thiếu ý thức học, ra trường mới hối hận) → nhượng bộ trách nhiệm giảng viên rồi chốt nguyên nhân cốt lõi (chưa trải nghiệm thực tế nên chưa thấy sự cần thiết của học thuật).',
      keywordsJp: ['{進学|しんがく}のプロセス', '{大学|だいがく}', '{後悔|こうかい}', 'やる{気|き}', '{実社会|じっしゃかい}'],
      themeVi: 'Đề xuất cho học sinh đi làm trải nghiệm thực tế xã hội trước khi vào đại học để có động lực học tập',
      paragraphs: [
        {
          id: 'p3c-pr56-p1',
          sentences: [
            {
              id: 'p3c-pr56-p1-s1',
              jp: '{今|いま}までは、どちらかというと、どんな{心持|こころも}ちで{勉強|べんきょう}や{仕事|しごと}をしていったほうが{幸|しあわ}せだろうかという{視点|してん}で{考|かんが}えてきましたけれど、そうではなくて、{社会|しゃかい}の{制度|せいど}のあり{方|かた}として、どんなものがよいだろうかという{点|てん}を{考|かんが}えてみます。',
              vi: 'Cho đến nay, tôi thiên về việc suy nghĩ dưới góc độ giữ tâm thế nào khi học tập và làm việc thì sẽ hạnh phúc hơn, nhưng bây giờ thay vào đó, tôi xin thử bàn về khía cạnh chế độ xã hội nên như thế nào thì tốt.',
              roleTag: 'Đoạn 1: Chuyển góc nhìn sang chế độ xã hội',
            },
          ],
        },
        {
          id: 'p3c-pr56-p2',
          sentences: [
            {
              id: 'p3c-pr56-p2-s1',
              jp: 'ひとつの{提案|ていあん}は、もう{少|すこ}し{進学|しんがく}のプロセスを{変|か}えてはどうか、{少|すこ}し{大胆|だいたん}にいうと{高校|こうこう}からダイレクトに{大学|だいがく}へ{進学|しんがく}するのを{原則禁止|げんそくきんし}して、いったん{社会|しゃかい}に{出|で}て{働|はたら}くことにしてはどうか、ということを{考|かんが}えています。',
              vi: 'Một đề xuất mà tôi đang nghĩ tới là: hay là thử thay đổi quy trình học lên đại học một chút xem sao — nói táo bạo hơn là về nguyên tắc cấm học thẳng từ cấp 3 lên đại học, mà hãy ra xã hội đi làm một thời gian trước thì sao?',
              roleTag: 'Đoạn 2: Đề xuất của tác giả',
            },
          ],
        },
        {
          id: 'p3c-pr56-p3',
          sentences: [
            {
              id: 'p3c-pr56-p3-s1',
              jp: 'よく{言|い}われていることですが、{日本|にほん}の{大学|だいがく}は、{大学入試|だいがくにゅうし}のゴール{地点|ちてん}になってしまっていて、そこで{何|なに}を{学|まな}ぶのか、そこでどんなことを{身|み}につけるのかという{意識|いしき}がかなり{希薄|きはく}です。',
              vi: 'Đây là điều vẫn thường được nói tới, rằng đại học ở Nhật đã vô tình trở thành vạch đích của kỳ thi tuyển sinh, nên ý thức về việc học gì và tích lũy được gì ở đó khá mờ nhạt.',
              roleTag: 'Đoạn 3: Thực trạng sinh viên',
            },
            {
              id: 'p3c-pr56-p3-s2',
              jp: 'いっぽうでは、{大学|だいがく}を{出|で}てから{働|はたら}き{始|はじ}めた{多|おお}くの{人|ひと}が、{大学時代|だいがくじだい}にもっと{勉強|べんきょう}をしておけばよかったと{後悔|こうかい}したり{残念|ざんねん}がったりしている{姿|すがた}をよく{見|み}かけます。',
              vi: 'Mặt khác, ta lại rất hay bắt gặp cảnh nhiều người sau khi tốt nghiệp đại học và bắt đầu đi làm thì hối hận, tiếc nuối rằng giá như thời đại học mình học hành chăm chỉ hơn.',
            },
            {
              id: 'p3c-pr56-p3-s3',
              jp: '①[[これはとてももったいないこと]]だと{思|おも}います。',
              vi: 'Tôi nghĩ đây là một điều vô cùng lãng phí.',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
          ],
        },
        {
          id: 'p3c-pr56-p4',
          sentences: [
            {
              id: 'p3c-pr56-p4-s1',
              jp: 'このようなことを{言|い}うと、ならば、{大学|だいがく}でもっと{勉強|べんきょう}をさせるようにすればいいじゃないか、それは{大学|だいがく}でちゃんと{教|おし}えていない{君|きみ}たち{教師|きょうし}の{責任|せきにん}じゃないか、というお{叱|しか}りを{受|う}けそうですし、たしかに②[[{反省|はんせい}すべき{点|てん}は{多々|たた}ある]]と{思|おも}います。',
              vi: 'Nói như vậy thì hẳn sẽ nhận lời khiển trách rằng "Thế thì cứ bắt sinh viên học nhiều hơn ở đại học là được chứ gì, chẳng phải đó là trách nhiệm của các vị giảng viên các anh dạy không đến nơi đến chốn hay sao?", và quả thật tôi cũng nghĩ có rất nhiều điểm đáng phải tự kiểm điểm.',
              roleTag: 'Đoạn 4: Nhượng bộ (たしかに・Gạch chân ②)',
            },
            {
              id: 'p3c-pr56-p4-s2',
              jp: 'けれども、{現状|げんじょう}では{大学生|だいがくせい}がなかなかやる{気|き}を{持|も}てないという{面|めん}もあるように{感|かん}じています。',
              vi: 'Tuy nhiên, tôi cảm thấy trong hiện trạng ngày nay cũng có khía cạnh là sinh viên đại học rất khó có được động lực học tập.',
              roleTag: 'Chốt vấn đề (けれども)',
            },
          ],
        },
        {
          id: 'p3c-pr56-p5',
          sentences: [
            {
              id: 'p3c-pr56-p5-s1',
              jp: 'それは、{実社会|じっしゃかい}で{実際|じっさい}の{仕事|しごと}などを{経験|けいけん}してみないと、その{学問|がくもん}の{重要性|じゅうようせい}や{必要性|ひつようせい}を{実感|じっかん}できないという{面|めん}があるからです。',
              vi: 'Đó là bởi vì nếu chưa trải nghiệm công việc thực tế ngoài xã hội thì có một thực tế là ta không thể cảm nhận sâu sắc được tầm quan trọng và sự cần thiết của ngành học đó.',
              roleTag: 'Đoạn 5: Nguyên nhân cốt lõi',
            },
            {
              id: 'p3c-pr56-p5-s2',
              jp: 'とくに{経済学|けいざいがく}のような{学問|がくもん}はそういう{傾向|けいこう}が{強|つよ}いように{思|おも}います。',
              vi: 'Đặc biệt những môn học như kinh tế học tôi thấy có khuynh hướng đó rất rõ rệt.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第2段落（提案）',
          contentJp: '{高校|こうこう}から{直接|ちょくせつ}{大学|だいがく}へ{進学|しんがく}するのを{原則禁止|げんそくきんし}し、いったん{社会|しゃかい}に{出|で}て{働|はたら}く。',
          contentVi: 'Đề xuất: Không học thẳng từ cấp 3 lên đại học mà ra xã hội đi làm trước.',
          accent: 'contrast',
        },
        {
          label: '第3〜4段落（現状の課題）',
          contentJp: '{在学中|ざいがくちゅう}は{学|まな}ぶ{意識|いしき}が{薄|うす}くやる{気|き}を{持|も}てないのに、{卒業後|そつぎょうご}に{後悔|こうかい}する{人|ひと}が{多|おお}い。',
          contentVi: 'Thực trạng: Lúc đang học thì thiếu động lực, ra trường rồi mới tiếc nuối.',
          accent: 'neutral',
        },
        {
          label: '第5段落（提案の理由）',
          contentJp: '{実社会|じっしゃかい}で{仕事|しごと}を{経験|けいけん}してこそ{学問|がくもん}の{必要性|ひつようせい}を{実感|じっかん}でき、やる{気|き}を{持|も}てるようになるから。',
          contentVi: 'Lý do: Có trải nghiệm công việc thực tế mới thấy học thuật cần thiết và có động lực học đại học.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{現在|げんざい}の{大学生|だいがくせい}は{学|まな}ぶ{意欲|いよく}が{低|ひく}く{卒業後|そつぎょうご}に{後悔|こうかい}する{人|ひと}が{多|おお}い。{実社会|じっしゃかい}での{経験|けいけん}を{通|とお}じて{学問|がくもん}の{必要性|ひつようせい}を{実感|じっかん}し、やる{気|き}を{持|も}って{大学|だいがく}で{学|まな}べるようにするため、{進学前|しんがくまえ}にいったん{働|はたら}くことを{提案|ていあん}している。',
      summaryVi:
        'Vì sinh viên hiện nay thiếu động lực học và ra trường mới hối hận, tác giả đề xuất học sinh nên đi làm trải nghiệm thực tế xã hội trước khi vào đại học để nhận ra sự cần thiết của việc học và có động lực học tập thật sự.',
      readingTipsVi: [
        'Câu 1 hỏi 「これ」 trong 「これはとてももったいないこと」: hãy tổng hợp CẢ HAI vế đối lập ở đoạn 3 (lúc học đại học thì ý thức học mờ nhạt ↔ sau khi tốt nghiệp mới hối hận).',
        'Câu 2 cần đọc kỹ chủ thể bị khiển trách ngay trước 「たしかに反省すべき点は多々ある」: 「君たち教師の責任じゃないか」 → người cần tự kiểm điểm là giảng viên đại học (大学の教師).',
        'Câu 3 cần liên kết mạch logic giữa Đoạn 2 (đề xuất), Đoạn 4 (「現状では大学生がなかなかやる気を持てない」) và Đoạn 5 (trải nghiệm thực tế giúp cảm nhận tầm quan trọng của học thuật).',
      ],
      vocabNotes: [
        {
          term: '心持ち',
          reading: 'こころもち',
          type: 'vocab',
          meaningVi: 'tâm trạng, tâm thế',
        },
        {
          term: '大胆（な）',
          reading: 'だいたん',
          type: 'vocab',
          meaningVi: 'táo bạo, mạnh dạn',
        },
        {
          term: '希薄（な）',
          reading: 'きはく',
          type: 'vocab',
          meaningVi: 'mờ nhạt, mỏng manh, yếu ớt',
        },
        {
          term: 'お叱り',
          reading: 'おしかり',
          type: 'vocab',
          meaningVi: 'lời khiển trách, quở trách (kính ngữ)',
        },
        {
          term: '多々ある',
          reading: 'たたある',
          type: 'expression',
          meaningVi: 'có rất nhiều',
        },
        {
          term: '実感する',
          reading: 'じっかんする',
          type: 'vocab',
          meaningVi: 'cảm nhận thực tế, thấm thía sâu sắc',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-c-pr56-q1',
          number: 1,
          promptJp: '①[[これはとてももったいないこと]]とあるが、{何|なに}がもったいないのか。',
          promptVi: 'Bài viết nói ① "đây là điều vô cùng lãng phí", vậy điều gì là lãng phí?',
          correctKey: '1',
          evidenceSentenceIds: ['p3c-pr56-p3-s1', 'p3c-pr56-p3-s2', 'p3c-pr56-p3-s3'],
          explanationVi:
            'Đoạn 3 nêu hai vế: ở đại học (môi trường để học) thì ý thức học tập rất mờ nhạt, còn sau khi tốt nghiệp đi làm rồi mới hối hận giá như ngày xưa học nhiều hơn. Chính sự lệch pha này là điều 「もったいない」. Đáp án 1 chuẩn xác.',
          options: [
            {
              key: '1',
              text: '{勉強|べんきょう}できる{環境|かんきょう}では{勉強|べんきょう}の{必要性|ひつようせい}に{気|き}づけず、{卒業後|そつぎょうご}に{気|き}づくこと',
              meaningVi: 'Khi ở trong môi trường có thể học thì không nhận ra sự cần thiết của việc học, đến sau khi tốt nghiệp mới nhận ra.',
              noteVi: 'Đúng: Tóm gọn chính xác cả hai vế của đoạn 3.',
            },
            {
              key: '2',
              text: '{苦労|くろう}して{大学|だいがく}に{入|はい}っても、{大学|だいがく}の{勉強|べんきょう}が{合|あ}わない{学生|がくせい}が{多|おお}いこと',
              meaningVi: 'Dù vất vả vào đại học nhưng nhiều sinh viên không hợp với việc học đại học.',
              noteVi: 'Sai: Bài không nói việc học đại học không hợp với sinh viên.',
            },
            {
              key: '3',
              text: '{本当|ほんとう}に{勉強|べんきょう}したがっている{卒業生|そつぎょうせい}が、{大学|だいがく}に{入|はい}り{直|なお}せないこと',
              meaningVi: 'Sinh viên tốt nghiệp thực sự muốn học lại không thể thi vào lại đại học.',
              noteVi: 'Sai: Không hề đề cập đến việc không thể học lại đại học.',
            },
            {
              key: '4',
              text: '{在学中|ざいがくちゅう}の{学生|がくせい}が、{後悔|こうかい}している{卒業生|そつぎょうせい}の{姿|すがた}を{見|み}ることができないこと',
              meaningVi: 'Sinh viên đang học không thể nhìn thấy cảnh người đã tốt nghiệp hối hận.',
              noteVi: 'Sai: Người hay bắt gặp cảnh đó là mọi người/tác giả nói chung, bài không nói lỗi là do sinh viên không nhìn thấy.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr56-q2',
          number: 2,
          promptJp: '②[[{反省|はんせい}すべき{点|てん}は{多々|たた}ある]]とあるが、{反省|はんせい}するのはだれか。',
          promptVi: 'Bài viết nói ② "có rất nhiều điểm cần tự kiểm điểm", vậy ai là người cần tự kiểm điểm?',
          correctKey: '2',
          evidenceSentenceIds: ['p3c-pr56-p4-s1'],
          explanationVi:
            'Ngay trước phần gạch chân có lời khiển trách giả định: 「それは大学でちゃんと教えていない君たち教師の責任じゃないか」 (chẳng phải đó là trách nhiệm của giảng viên đại học các anh sao?). Tác giả (cũng là giảng viên đại học) thừa nhận điểm cần tự kiểm điểm ấy là của 「大学の教師」. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{大学生|だいがくせい}',
              meaningVi: 'Sinh viên đại học',
              noteVi: 'Sai: Lời khiển trách ngay trước đó nhắm vào giảng viên đại học.',
            },
            {
              key: '2',
              text: '{大学|だいがく}の{教師|きょうし}',
              meaningVi: 'Giảng viên đại học',
              noteVi: 'Đúng: Khớp trực tiếp với 「大学でちゃんと教えていない君たち教師の責任」.',
            },
            {
              key: '3',
              text: '{叱|しか}っている{人|ひと}',
              meaningVi: 'Người đang khiển trách',
              noteVi: 'Sai: Người khiển trách đang phê bình giảng viên chứ không phải người phải kiểm điểm.',
            },
            {
              key: '4',
              text: '{大学|だいがく}を{出|で}てから{働|はたら}き{始|はじ}めた{人|ひと}',
              meaningVi: 'Người bắt đầu đi làm sau khi tốt nghiệp đại học',
              noteVi: 'Sai: Nhóm này chỉ được nhắc đến ở đoạn 3 là người hối hận, không phải đối tượng của đoạn 4.',
            },
          ],
        },
        {
          id: 'dokkai-p3-c-pr56-q3',
          number: 3,
          promptJp: '{筆者|ひっしゃ}が{大学進学|だいがくしんがく}について{提案|ていあん}をしているのはなぜか。',
          promptVi: 'Tại sao tác giả lại đưa ra đề xuất về việc học lên đại học?',
          correctKey: '3',
          evidenceSentenceIds: ['p3c-pr56-p2-s1', 'p3c-pr56-p4-s2', 'p3c-pr56-p5-s1'],
          explanationVi:
            'Hiện trạng là sinh viên khó có động lực học tập (大学生がなかなかやる気を持てない) vì chưa trải nghiệm công việc ngoài xã hội nên chưa cảm nhận được sự cần thiết của học thuật. Để thay đổi thực trạng đó và giúp sinh viên có động lực học tập, tác giả đề xuất đi làm trước khi vào đại học. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{大学進学者|だいがくしんがくしゃ}の{数|かず}を{少|すく}なくするため。',
              meaningVi: 'Để giảm số lượng người học lên đại học.',
              noteVi: 'Sai: Bài không hề đề cập đến việc giảm số lượng sinh viên.',
            },
            {
              key: '2',
              text: '{大学|だいがく}の{授業|じゅぎょう}をもっと{深|ふか}い{内容|ないよう}にするため。',
              meaningVi: 'Để làm cho nội dung bài giảng đại học sâu sắc hơn.',
              noteVi: 'Sai: Bài không bàn về việc nâng cấp nội dung bài giảng.',
            },
            {
              key: '3',
              text: '{大学生|だいがくせい}がやる{気|き}を{持|も}てるようにするため。',
              meaningVi: 'Để giúp sinh viên đại học có thể có động lực học tập.',
              noteVi: 'Đúng: Khớp trực tiếp với đoạn 4–5 (giải quyết tình trạng 「大学生がなかなかやる気を持てない」).',
            },
            {
              key: '4',
              text: '{大学|だいがく}に{入|はい}ってから{後悔|こうかい}しないようにするため。',
              meaningVi: 'Để không hối hận sau khi vào đại học.',
              noteVi: 'Sai bẫy chữ: Đoạn 3 nói họ hối hận sau khi RA TRƯỜNG (大学を出てから), không phải sau khi vào đại học.',
            },
          ],
        },
      ],
    },
  ],
};
