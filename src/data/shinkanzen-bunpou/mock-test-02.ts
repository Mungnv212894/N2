import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouMock02: QuizUnit = {
  id: 'shinkanzen-bunpou-mock-02',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{模擬試験|もぎしけん} {第|だい}2{回|かい}',
  titleVi: 'Đề thi thử số 2 (模擬試験 第2回)',
  subtitle: '22 câu chuẩn đề thi JLPT N2: 問題1 (12 câu chọn ngữ pháp), 問題2 (5 câu sắp xếp ★), 問題3 (5 câu ngữ pháp đoạn văn)',
  sourcePages: 'Sách tr. 204–207 (PDF tr. 213–216) · Đáp án tr. 228',
  sections: [
    {
      id: 'skb-m2-s1',
      code: '問題1',
      instructionJp: '{次|つぎ}の{文|ぶん}の(___)に{入|い}れるのに{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn đáp án thích hợp nhất (1, 2, 3 hoặc 4) điền vào chỗ trống (___).',
      focusTag: '文の文法1（12問）',
      questions: [
        {
          id: 'skb-m2-q01',
          number: 1,
          prompt: '{最近|さいきん}では、この{果物|くだもの}は{季節|きせつ}(___){食|た}べられます。',
          translationVi: 'Gần đây, loại trái cây này có thể ăn được bất kể mùa nào trong năm.',
          correctKey: '4',
          grammarPoint: 'N + を問わず (bất kể / không phân biệt N)',
          explanationVi:
            '「Nを問わず」 mang nghĩa "không phân biệt / bất kể N" (thường đi với danh từ có phạm vi rộng hoặc cặp đối lập như 季節, 年齢, 性別, 昼夜). 「もかまわず」 (mặc kệ ~ — dùng cho hành động bất chấp), 「はともかく」 (khoan nói đến ~), 「を抜きにして」 (bỏ qua ~).',
          options: [
            { key: '1', text: 'もかまわず', noteVi: 'Sai: Dùng cho thái độ mặc kệ hoàn cảnh/ánh nhìn người khác, không hợp với 「季節」.' },
            { key: '2', text: 'はともかく', noteVi: 'Sai: Nghĩa "chuyện ~ tạm gác lại, điều quan trọng hơn là...".' },
            { key: '3', text: 'を{抜|ぬ}きにして', noteVi: 'Sai: Nghĩa "bỏ qua / không tính đến", không đi với 「季節」 theo nghĩa quanh năm.' },
            { key: '4', text: 'を{問|と}わず', noteVi: 'Đúng: 「季節を問わず」 (bất kể mùa nào / quanh năm).' },
          ],
        },
        {
          id: 'skb-m2-q02',
          number: 2,
          prompt: '{何|なに}か{食|た}べない(___)、おなかがすいて{勉強|べんきょう}できない。',
          translationVi: 'Nếu không ăn gì đó thì đói bụng không học nổi.',
          correctKey: '3',
          grammarPoint: '～ないことには～ない (nếu không ~ thì không thể)',
          explanationVi:
            '「Vないことには～ない」 diễn tả điều kiện tiên quyết: nếu không thực hiện vế trước thì không thể thực hiện vế sau (勉強できない). 「ものなら」 đi với thể khả năng/ý chí, 「ものでは」 (không phải thứ để), 「ことから」 (vì lý do / từ sự thật là).',
          options: [
            { key: '1', text: 'ものなら', noteVi: 'Sai: Không nối với 「Vない」 để nêu điều kiện bắt buộc.' },
            { key: '2', text: 'ものでは', noteVi: 'Sai ngữ pháp và nghĩa.' },
            { key: '3', text: 'ことには', noteVi: 'Đúng: 「食べないことには～勉強できない」 (nếu không ăn thì không học được).' },
            { key: '4', text: 'ことから', noteVi: 'Sai: Dùng để nêu căn cứ phán đoán/đặt tên, không nối sau giả định 「食べない」.' },
          ],
        },
        {
          id: 'skb-m2-q03',
          number: 3,
          prompt: '{山田選手|やまだせんしゅ}は{県|けん}の{代表|だいひょう}(___){全国大会|ぜんこくたいかい}に{出場|しゅつじょう}することになった。',
          translationVi: 'Vận động viên Yamada đã được chọn tham dự đại hội toàn quốc với tư cách là đại diện của tỉnh.',
          correctKey: '2',
          grammarPoint: 'N + として (với tư cách là N)',
          explanationVi:
            '「Nとして」 biểu thị tư cách, vai trò, lập trường (với tư cách là đại diện của tỉnh: 県の代表として). 「にして」 (tuy mới là ~ mà đã), 「にとって」 (đối với lập trường đánh giá), 「とあって」 (chính vì là dịp/lý do đặc biệt nên).',
          options: [
            { key: '1', text: 'にして', noteVi: 'Sai: Diễn tả sự ngạc nhiên về độ tuổi/cấp bậc hoặc đồng thời.' },
            { key: '2', text: 'として', noteVi: 'Đúng: Nêu tư cách/vai trò 「県の代表として」.' },
            { key: '3', text: 'にとって', noteVi: 'Sai: Dùng trước nhận định/đánh giá (khó, quan trọng...), không dùng trước hành động 「出場する」.' },
            { key: '4', text: 'とあって', noteVi: 'Sai: Diễn tả nguyên nhân đặc biệt, không chỉ tư cách.' },
          ],
        },
        {
          id: 'skb-m2-q04',
          number: 4,
          prompt: '{彼自身|かれじしん}がいろいろな{経験|けいけん}をしてきた(___)、{適切|てきせつ}なアドバイスができるのだ。',
          translationVi: 'Chính vì bản thân anh ấy đã trải qua rất nhiều kinh nghiệm nên mới có thể đưa ra lời khuyên xác đáng.',
          correctKey: '3',
          grammarPoint: '～からこそ (chính vì ~ nên mới)',
          explanationVi:
            '「～からこそ」 nhấn mạnh nguyên nhân duy nhất/cốt lõi dẫn đến kết quả tích cực ở vế sau (và hay đi với 「～のだ」). 「わりに」 (tuy ~ nhưng trái với kỳ vọng), 「ばかりに」 (chỉ vì ~ mà dẫn đến kết quả xấu), 「ものだから」 (tại vì — dùng để biện minh cho việc ngoài ý muốn).',
          options: [
            { key: '1', text: 'わりに', noteVi: 'Sai nghĩa: Biểu thị sự tương phản trái kỳ vọng.' },
            { key: '2', text: 'ばかりに', noteVi: 'Sai sắc thái: Dùng cho nguyên nhân dẫn tới hậu quả đáng tiếc.' },
            { key: '3', text: 'からこそ', noteVi: 'Đúng: Nhấn mạnh chính vì bản thân có nhiều kinh nghiệm nên mới khuyên đúng được.' },
            { key: '4', text: 'ものだから', noteVi: 'Sai sắc thái: Thường dùng để giải thích/biện minh cho sự cố hoặc kết quả không mong muốn.' },
          ],
        },
        {
          id: 'skb-m2-q05',
          number: 5,
          prompt: '{今回|こんかい}の{問題|もんだい}については、{我々|われわれ}も{考|かんが}えられる(___)の{対策|たいさく}はすべて{行|おこな}っています。',
          translationVi: 'Về vấn đề lần này, chúng tôi cũng đang thực hiện toàn bộ mọi biện pháp đối phó có thể nghĩ ra được.',
          correctKey: '1',
          grammarPoint: 'Vられる + だけ（のN） (hết mức có thể)',
          explanationVi:
            '「Vられるだけ（のN）」 mang nghĩa "tất cả / hết mức có thể" (と考えられるだけの対策 = mọi biện pháp có thể nghĩ ra). 「のみ」 (chỉ có), 「まで」 (đến mức), 「ほど」 (khoảng/đến mức) đều không ghép thành 「考えられる～の対策」.',
          options: [
            { key: '1', text: 'だけ', noteVi: 'Đúng: 「考えられるだけの対策」 (mọi biện pháp có thể nghĩ ra hết mức).' },
            { key: '2', text: 'のみ', noteVi: 'Sai: Mang nghĩa giới hạn "duy nhất chỉ", không đi với 「すべて」 theo cách này.' },
            { key: '3', text: 'まで', noteVi: 'Sai: Không nối trực tiếp sau động từ khả năng để bổ nghĩa 「の対策」.' },
            { key: '4', text: 'ほど', noteVi: 'Sai: Diễn tả mức độ so sánh/ước lượng, không mang nghĩa "tất cả những gì có thể".' },
          ],
        },
        {
          id: 'skb-m2-q06',
          number: 6,
          prompt: 'わたしはあまりふるさとには{帰|かえ}らない。2、3{年|ねん}に1{度|ど}(___)。',
          translationVi: 'Tôi không mấy khi về quê. Chẳng qua chỉ là 2, 3 năm về một lần mà thôi.',
          correctKey: '4',
          grammarPoint: '～にすぎない (chẳng qua chỉ là ~)',
          explanationVi:
            'Câu trước nói "ít khi về quê", câu sau giải thích mức độ ít ỏi đó: "chỉ là 2, 3 năm về một lần mà thôi" → dùng 「Vるにすぎない」. 「に限る」 (là tốt nhất), 「しかない」 (chỉ còn cách), 「限りだ」 (vô cùng — đi với cảm xúc).',
          options: [
            { key: '1', text: '{帰|かえ}るに{限|かぎ}る', noteVi: 'Sai nghĩa: "về quê là tốt nhất".' },
            { key: '2', text: '{帰|かえ}るしかない', noteVi: 'Sai nghĩa: "chỉ còn cách về quê".' },
            { key: '3', text: '{帰|かえ}る{限|かぎ}りだ', noteVi: 'Sai: 「限りだ」 đi với tính từ cảm xúc (うれしい限りだ), không đi với động từ hành động.' },
            { key: '4', text: '{帰|かえ}るにすぎない', noteVi: 'Đúng: Nhấn mạnh mức độ rất ít ("chẳng qua chỉ về 1 lần trong 2–3 năm").' },
          ],
        },
        {
          id: 'skb-m2-q07',
          number: 7,
          prompt: 'A「あの{人|ひと}、ひどい。どうしてあんなことするのかしら。」\nB「そんなに(___)。わざとやったわけじゃないだろう。」',
          translationVi: 'A: "Người đó thật quá đáng. Không hiểu sao lại làm chuyện như thế chứ."\nB: "Cậu đâu cần phải giận dữ đến thế đâu. Người ta chắc không phải cố tình làm vậy đâu mà."',
          correctKey: '3',
          grammarPoint: 'Vることはない + じゃないか (đâu cần phải ~ chứ)',
          explanationVi:
            '「Vることはない」 mang nghĩa "không cần thiết phải V", gắn thêm 「じゃないか」 để khuyên nhủ/trấn an thân mật ("đâu cần phải giận đến thế đâu chứ"). Các phương án 1, 2 dùng 「あるまいか」 (sai cấu trúc/sắc thái), phương án 4 「怒らないことじゃないか」 sai nghĩa.',
          options: [
            { key: '1', text: '{怒|おこ}ることはあるまいか', noteVi: 'Sai: 「～ことはあるまいか」 không dùng làm lời khuyên trong hội thoại này.' },
            { key: '2', text: '{怒|おこ}ることじゃあるまいか', noteVi: 'Sai: 「～じゃあるまいし」 mới là mẫu so sánh, còn 「じゃあるまいか」 là phỏng đoán.' },
            { key: '3', text: '{怒|おこ}ることはないじゃないか', noteVi: 'Đúng: 「Vることはない」 (không cần phải V) + 「じゃないか」 (nhấn mạnh khuyên nhủ).' },
            { key: '4', text: '{怒|おこ}らないことじゃないか', noteVi: 'Sai ngữ pháp và nghĩa.' },
          ],
        },
        {
          id: 'skb-m2-q08',
          number: 8,
          prompt: 'その{本|ほん}は{最近読|さいきんよ}んだと{言|い}っていたけど、(___)、{内容|ないよう}を{忘|わす}れているね。',
          translationVi: 'Cậu bảo mới đọc cuốn sách đó gần đây, thế nhưng so với một người vừa mới đọc xong thì cậu quên nội dung nhanh quá đấy nhé.',
          correctKey: '4',
          grammarPoint: 'Vたばかり + にしては (so với việc vừa mới V thì lại trái kỳ vọng)',
          explanationVi:
            'Thứ nhất, "vừa mới đọc xong" là 「読んだばかり」 (không phải 「読んでばかり」 = suốt ngày chỉ đọc). Thứ hai, vế sau trái với kỳ vọng (mới đọc mà đã quên nội dung) nên dùng 「にしては」 (không dùng 「だけあって」 = xứng đáng với).',
          options: [
            { key: '1', text: '{読|よ}んでばかりだけあって', noteVi: 'Sai cả 「Vてばかり」 (chỉ toàn đọc) lẫn 「だけあって」 (kết quả thuận kỳ vọng).' },
            { key: '2', text: '{読|よ}んだばかりだけあって', noteVi: 'Sai: 「だけあって」 dùng khi kết quả đúng như kỳ vọng tích cực.' },
            { key: '3', text: '{読|よ}んでばかりにしては', noteVi: 'Sai: 「読んでばかり」 nghĩa là "chỉ toàn đọc suốt", không khớp với 「最近読んだ」.' },
            { key: '4', text: '{読|よ}んだばかりにしては', noteVi: 'Đúng: 「Vたばかり」 (vừa mới đọc) + 「にしては」 (so với việc đó thì lại quên mất).' },
          ],
        },
        {
          id: 'skb-m2-q09',
          number: 9,
          prompt: 'だれにも{言|い}うなと{言|い}われると、だれかに(___)。',
          translationVi: 'Hễ bị bảo là đừng nói với ai thì tự nhiên trong lòng lại không thể nào nhịn được mà muốn kể cho ai đó nghe.',
          correctKey: '3',
          grammarPoint: 'Vずにいられない + ものだ (bản tính tự nhiên không thể nhịn được mà phải V)',
          explanationVi:
            'Tâm lý con người: càng bị cấm nói thì càng thôi thúc muốn kể → 「話さずにいられない」 (không thể nhịn nói được), kết hợp 「ものだ」 để diễn tả bản chất/quy luật tâm lý chung. 「よりほかない」 nghĩa là "chỉ còn cách duy nhất" (không hợp tâm lý tự phát), 「ことだ」 dùng cho lời khuyên.',
          options: [
            { key: '1', text: '{話|はな}すよりほかないものだ', noteVi: 'Sai nghĩa: "chỉ còn cách duy nhất là kể", không phải tâm lý không nhịn được.' },
            { key: '2', text: '{話|はな}すよりほかないことだ', noteVi: 'Sai cả 「よりほかない」 lẫn 「ことだ」.' },
            { key: '3', text: '{話|はな}さずにいられないものだ', noteVi: 'Đúng: 「Vずにいられない」 (không kìm nén được) + 「ものだ」 (quy luật tâm lý chung).' },
            { key: '4', text: '{話|はな}さずにいられないことだ', noteVi: 'Sai: Cuối câu nêu quy luật tự nhiên phải dùng 「ものだ」, không dùng 「ことだ」.' },
          ],
        },
        {
          id: 'skb-m2-q10',
          number: 10,
          prompt: 'この{会社|かいしゃ}は{給料|きゅうりょう}が{特|とく}に{高|たか}い(___)、{働|はたら}く{環境|かんきょう}はとてもいいので{辞|や}める{人|ひと}がいない。',
          translationVi: 'Công ty này tuy không phải là lương đặc biệt cao, nhưng môi trường làm việc rất tốt nên chẳng có ai nghỉ việc cả.',
          correctKey: '4',
          grammarPoint: '～わけではない + ものの (tuy không phải là ~ nhưng)',
          explanationVi:
            'Phủ định một phần "không phải là lương đặc biệt cao" dùng 「わけではない」 (không dùng 「わけがない」 = không đời nào cao). Vế sau mang quan hệ tương phản tích cực (môi trường rất tốt) nên nối bằng 「ものの」 (tuy ~ nhưng), không dùng 「どころか」.',
          options: [
            { key: '1', text: 'わけがないどころか', noteVi: 'Sai cả 「わけがない」 lẫn 「どころか」.' },
            { key: '2', text: 'わけではないどころか', noteVi: 'Sai: 「どころか」 dùng để nhấn mạnh mức độ tăng tiến/đối lập cực đoan.' },
            { key: '3', text: 'わけがないものの', noteVi: 'Sai: 「高いわけがない」 nghĩa là "không đời nào lương cao", quá cực đoan và sai sắc thái.' },
            { key: '4', text: 'わけではないものの', noteVi: 'Đúng: 「わけではない」 (không hẳn là) + 「ものの」 (tuy nhiên).' },
          ],
        },
        {
          id: 'skb-m2-q11',
          number: 11,
          prompt: '{医者|いしゃ}が{言|い}うようにこの{病気|びょうき}がストレスの(___)、{少|すこ}し{仕事|しごと}を{休|やす}んだほうがいい。',
          translationVi: 'Giả sử căn bệnh này đúng là do căng thẳng gây ra như lời bác sĩ nói, thì cậu nên nghỉ làm một thời gian đi.',
          correctKey: '2',
          grammarPoint: 'Nのせい + だとしたら (giả sử đúng là tại N thì)',
          explanationVi:
            'Nguyên nhân xấu gây ra bệnh tật dùng 「ストレスのせい」 (không dùng 「あまり」 vì 「あまり」 không đứng làm vị ngữ kiểu 「～のあまりだ」). Phía sau là lời khuyên dựa trên giả thiết (もし～だとしたら) nên dùng 「だとしたら」 (「となると」 thường diễn tả nhận định/hệ quả mới khi đối mặt sự thật).',
          options: [
            { key: '1', text: 'せいだとなると', noteVi: 'Không tự nhiên bằng 「だとしたら」 khi đưa ra giả thiết lời khuyên trực tiếp.' },
            { key: '2', text: 'せいだとしたら', noteVi: 'Đúng: 「ストレスのせい」 (tại căng thẳng) + 「だとしたら」 (nếu giả sử đúng như vậy thì).' },
            { key: '3', text: 'あまりだとなると', noteVi: 'Sai ngữ pháp: 「あまり」 không dùng dạng vị ngữ 「ストレスのあまりだ」.' },
            { key: '4', text: 'あまりだとしたら', noteVi: 'Sai ngữ pháp: 「あまり」 chỉ dùng làm trạng ngữ nguyên nhân 「～のあまり、…」.' },
          ],
        },
        {
          id: 'skb-m2-q12',
          number: 12,
          prompt: '{二人|ふたり}はそのとき{初|はじ}めて{会|あ}ったにもかかわらず、(___)。',
          translationVi: 'Mặc dù hai người lúc đó mới gặp nhau lần đầu tiên, nhưng trông họ cứ như thể là bạn quen biết từ rất lâu rồi vậy.',
          correctKey: '1',
          grammarPoint: 'Nのようだった (ví von "như thể là ~")',
          explanationVi:
            'Hai người thực tế mới gặp lần đầu, nên vế sau là cách **ví von** ("trông cứ như là người quen cũ"). Để ví von ta dùng 「Nのようだった」 (còn 「Nだったようだ」 là suy đoán thực tế "có vẻ như trước đây họ từng quen nhau" — mâu thuẫn với vế trước; 「らしい」 cũng mang nghĩa suy đoán/nghe đồn hoặc điển hình, không dùng để ví von ngược thực tế ở đây).',
          options: [
            { key: '1', text: '{昔|むかし}からの{知|し}り{合|あ}いのようだった', noteVi: 'Đúng: 「Nのようだった」 mang nghĩa ví von ("trông cứ như thể quen nhau từ xưa").' },
            { key: '2', text: '{昔|むかし}からの{知|し}り{合|あ}いだったようだ', noteVi: 'Sai nghĩa: Suy đoán sự thật "có vẻ như họ đã quen nhau từ xưa", mâu thuẫn với 「初めて会った」.' },
            { key: '3', text: '{昔|むかし}からの{知|し}り{合|あ}いらしい', noteVi: 'Sai: 「らしい」 mang nghĩa nghe đồn/suy đoán sự thật, mâu thuẫn vế trước.' },
            { key: '4', text: '{昔|むかし}からの{知|し}り{合|あ}いらしかった', noteVi: 'Sai: Tương tự, không dùng để ví von giả định.' },
          ],
        },
      ],
    },
    {
      id: 'skb-m2-s2',
      code: '問題2',
      instructionJp: '{次|つぎ}の{文|ぶん}の ★ に{入|はい}る{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Sắp xếp 4 cụm từ thành câu hoàn chỉnh và chọn đáp án điền vào vị trí ★.',
      focusTag: '文の文法2・★並べ替え（5問）',
      questions: [
        {
          id: 'skb-m2-q13',
          number: 13,
          prompt: '{念|ねん}のために{確認|かくにん}してみましたが ＿＿＿　＿＿＿　★　＿＿＿ ことでした。',
          translationVi: 'Tôi đã thử xác nhận lại cho chắc ăn thì nghe nói rằng việc thay đổi thời gian chút ít không có vấn đề gì.',
          correctKey: '3',
          grammarPoint: '～とのことだ (nghe nói rằng / được báo lại rằng)',
          explanationVi:
            'Thứ tự đúng: 1 → 4 → ★3 → 2: 「念のために確認してみましたが【多少の】【時間の変更は】【★問題ない】【との】ことでした。」\nCấu trúc truyền đạt thông tin trang trọng 「～とのことでした」 đi sau mệnh đề 「多少の時間の変更は問題ない」.',
          options: [
            { key: '1', text: '{多少|たしょう}の', noteVi: 'Đứng vị trí 1, bổ nghĩa cho 「時間の変更」.' },
            { key: '2', text: 'との', noteVi: 'Đứng vị trí 4, ghép với 「ことでした」 thành 「とのことでした」.' },
            { key: '3', text: '{問題|もんだい}ない', noteVi: 'Đúng (vị trí ★): Vị ngữ của 「多少の時間の変更は」, đứng trước 「とのことでした」.' },
            { key: '4', text: '{時間|じかん}の{変更|へんこう}は', noteVi: 'Đứng vị trí 2, chủ ngữ của mệnh đề trích dẫn.' },
          ],
        },
        {
          id: 'skb-m2-q14',
          number: 14,
          prompt: 'わたしが{住|す}んでいる{所|ところ}では ＿＿＿　＿＿＿　★　＿＿＿ {被害|ひがい}は{出|で}ていない。',
          translationVi: 'Ở nơi tôi đang sống, thật may mắn là không xảy ra thiệt hại nào như trên bản tin đang đưa.',
          correctKey: '4',
          grammarPoint: '幸いなことに & ～ような + N',
          explanationVi:
            'Thứ tự đúng: 1 → 3 → ★4 → 2: 「わたしが住んでいる所では【幸いな】【ことに】【★ニュースになっている】【ような】被害は出ていない。」\n「幸いなことに」 (thật may mắn là) đứng đầu vế nhận xét; 「ニュースになっているような」 bổ nghĩa cho 「被害」.',
          options: [
            { key: '1', text: '{幸|さいわ}いな', noteVi: 'Đứng vị trí 1, ghép với 「ことに」 thành 「幸いなことに」.' },
            { key: '2', text: 'ような', noteVi: 'Đứng vị trí 4, nối 「ニュースになっている」 với danh từ 「被害」.' },
            { key: '3', text: 'ことに', noteVi: 'Đứng vị trí 2, hoàn thành cụm trạng ngữ cảm xúc 「幸いなことに」.' },
            { key: '4', text: 'ニュースになっている', noteVi: 'Đúng (vị trí ★): Đứng trước 「ような被害」.' },
          ],
        },
        {
          id: 'skb-m2-q15',
          number: 15,
          prompt: 'ワインの{工場|こうじょう}で ＿＿＿　＿＿＿　★　＿＿＿ わけではないのだ。',
          translationVi: 'Không phải cứ làm việc ở nhà máy rượu vang là tất cả nhân viên đều uống rượu giỏi đâu.',
          correctKey: '1',
          grammarPoint: '～からといって～わけではない',
          explanationVi:
            'Thứ tự đúng: 2 → 4 → ★1 → 3: 「ワインの工場で【働いている】【からといって】【★社員みんなが】【お酒に強い】わけではないのだ。」\nCặp hô ứng kinh điển 「～からといって～わけではない」 (không phải cứ vì ~ mà là ~).',
          options: [
            { key: '1', text: '{社員|しゃいん}みんなが', noteVi: 'Đúng (vị trí ★): Chủ ngữ của mệnh đề phủ định một phần phía sau 「からといって」.' },
            { key: '2', text: '{働|はたら}いている', noteVi: 'Đứng vị trí 1, nối sau 「ワインの工場で」.' },
            { key: '3', text: 'お{酒|さけ}に{強|つよ}い', noteVi: 'Đứng vị trí 4, nối trực tiếp vào 「わけではないのだ」.' },
            { key: '4', text: 'からといって', noteVi: 'Đứng vị trí 2, hô ứng với 「わけではない」 ở cuối câu.' },
          ],
        },
        {
          id: 'skb-m2-q16',
          number: 16,
          prompt: 'その{客|きゃく}は{店員|てんいん}の ＿＿＿　＿＿＿　★　＿＿＿ {何|なに}も{聞|き}いてこなかった。',
          translationVi: 'Vị khách đó có vẻ như đã hài lòng với lời giải thích của nhân viên nên không hỏi thêm gì nữa.',
          correctKey: '2',
          grammarPoint: '～と見えて (trông có vẻ như là ~ nên)',
          explanationVi:
            'Thứ tự đúng: 3 → 4 → ★2 → 1: 「その客は店員の【説明に】【満足したと】【★見えて】【それ以上】何も聞いてこなかった。」\nMẫu 「～と見えて」 (nhìn vẻ ngoài có vẻ là ~ nên dẫn đến hành động phía sau). 「それ以上」 đi với phủ định 「何も聞いてこなかった」.',
          options: [
            { key: '1', text: 'それ{以上|いじょう}', noteVi: 'Đứng vị trí 4, bổ nghĩa cho 「何も聞いてこなかった」.' },
            { key: '2', text: '{見|み}えて', noteVi: 'Đúng (vị trí ★): Ghép với 「満足したと」 tạo mẫu 「～と見えて」.' },
            { key: '3', text: '{説明|せつめい}に', noteVi: 'Đứng vị trí 1, nối sau 「店員の」 và đi với 「満足する」.' },
            { key: '4', text: '{満足|まんぞく}したと', noteVi: 'Đứng vị trí 2, tạo mệnh đề phán đoán trước 「見えて」.' },
          ],
        },
        {
          id: 'skb-m2-q17',
          number: 17,
          prompt: '{前|まえ}に{成功|せいこう}した{方法|ほうほう}が ＿＿＿　＿＿＿　★　＿＿＿ のではないだろうか。',
          translationVi: 'Phải chăng phương pháp từng thành công trước đây không nhất thiết lúc nào cũng có hiệu quả đâu?',
          correctKey: '3',
          grammarPoint: '～とは限らない (không nhất thiết lúc nào cũng ~)',
          explanationVi:
            'Thứ tự đúng: 4 → 1 → ★3 → 2: 「前に成功した方法が【いつでも】【有効】【★とは】【限らない】のではないだろうか。」\nCấu trúc 「N / Na + とは限らない」 (không nhất thiết lúc nào cũng ~), đi kèm phó từ 「いつでも」.',
          options: [
            { key: '1', text: '{有効|ゆうこう}', noteVi: 'Đứng vị trí 2, tính từ đuôi な (bỏ だ) đứng trước 「とは限らない」.' },
            { key: '2', text: '{限|かぎ}らない', noteVi: 'Đứng vị trí 4, nối trực tiếp vào 「のではないだろうか」.' },
            { key: '3', text: 'とは', noteVi: 'Đúng (vị trí ★): Nối giữa 「有効」 và 「限らない」 tạo mẫu 「～とは限らない」.' },
            { key: '4', text: 'いつでも', noteVi: 'Đứng vị trí 1, phó từ bổ nghĩa cho 「有効」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-m2-s3',
      code: '問題3',
      instructionJp:
        '{次|つぎ}の{文章|ぶんしょう}を{読|よ}んで、{文章全体|ぶんしょうぜんたい}の{内容|ないよう}を{考|かんが}えて、[18]から[22]の{中|なか}に{入|はい}る{最|もっと}もよいものを1・2・3・4から{一|ひと}つ{選|えら}びなさい。\n\n{概|がい}して{教|おし}えることが{好|す}きな{人|ひと}は、{話|はなし}が{長|なが}い。それだけ{情熱|じょうねつ}や{愛情|あいじょう}に [18] ということでもあるが、はっきりいってあまり{意味|いみ}はない。{教|おし}えられる{側|がわ}は、しばしば「ポイントだけにしてくれ」という{気持|きも}ちになるものだ。\nでは、[19] {何|なに}か。{人|ひと}に{何|なに}かを{教|おし}えるとき、まず「なぜできないのか」を{説明|せつめい}したり、「やればできる」{的|てき}な{精神論|せいしんろん}から{入|はい}る{人|ひと}は{多|おお}い。だがその{前|まえ}に、「 [20] やればいい」という{具体的|ぐたいてき}な“{定番|ていばん}”を{見|み}せることが{重要|じゅうよう}だ。\n[21]、あなたの{部下|ぶか}に{仕事|しごと}の{遅|おそ}い{人|ひと}がいたとする。{報告|ほうこく}・{連絡|れんらく}も、パソコンによる{資料|しりょう}づくりも{時間|じかん}がかかり、{周囲|しゅうい}が{迷惑|めいわく}していたとしよう。そういう{人|ひと}に、「お{前|まえ}のせいで{周|まわ}りが{迷惑|めいわく}している」とか「{心構|こころがま}えができていない」などと{責|せ}めることは、「{教|おし}える」になっていない。\n{必要|ひつよう}なのは、まず{簡単|かんたん}かつ{具体的|ぐたいてき}なアドバイスを{一|ひと}つ{与|あた}え、[22]。その{結果|けっか}を{踏|ふ}まえた{上|うえ}で、あらためて{次|つぎ}のアドバイスを{与|あた}える。こうして{少|すこ}しずつステップアップしていくのが{効率的|こうりつてき}だ。\n（{齋藤孝|さいとうたかし}『1{分|ぷん}で{大切|たいせつ}なことを{伝|つた}える{技術|ぎじゅつ}』PHP{新書|しんしょ}による）',
      instructionVi: 'Đọc đoạn văn về kỹ năng truyền đạt/hướng dẫn người khác và chọn đáp án đúng nhất điền vào các vị trí [18]–[22].',
      focusTag: '文章の文法（5問）',
      questions: [
        {
          id: 'skb-m2-q18',
          number: 18,
          prompt: '{概|がい}して{教|おし}えることが{好|す}きな{人|ひと}は、{話|はなし}が{長|なが}い。それだけ{情熱|じょうねつ}や{愛情|あいじょう}に (___) ということでもあるが、はっきりいってあまり{意味|いみ}はない。',
          translationVi: 'Nhìn chung những người thích dạy dỗ người khác thường nói dài dòng. Điều đó cũng có nghĩa là họ đang tràn đầy nhiệt huyết và tình yêu thương đến chừng ấy, nhưng nói thẳng ra thì chẳng có mấy ý nghĩa.',
          correctKey: '3',
          grammarPoint: 'Trạng thái hiện tại chung 「～に溢れている」',
          explanationVi:
            'Đoạn văn đang nêu một nhận định mang tính khái quát ở thì hiện tại (「話が長い」「あまり意味はない」). Để diễn tả trạng thái "đang tràn đầy nhiệt huyết và tình yêu thương" phải dùng thể tiếp diễn trạng thái 「溢れている」 (không dùng thì quá khứ 2, 4 hay thể nguyên dạng chỉ hành động sắp xảy ra 1).',
          options: [
            { key: '1', text: '{溢|あふ}れる', noteVi: 'Sai thể: Thể nguyên dạng không diễn tả trạng thái đang tràn đầy sẵn có.' },
            { key: '2', text: '{溢|あふ}れた', noteVi: 'Sai thì: Câu đang nêu nhận định chung ở thì hiện tại.' },
            { key: '3', text: '{溢|あふ}れている', noteVi: 'Đúng: Diễn tả trạng thái đang tràn đầy nhiệt huyết và tình yêu thương.' },
            { key: '4', text: '{溢|あふ}れていた', noteVi: 'Sai thì: Không phải hồi ức quá khứ.' },
          ],
        },
        {
          id: 'skb-m2-q19',
          number: 19,
          prompt: '{教|おし}えられる{側|がわ}は、しばしば「ポイントだけにしてくれ」という{気持|きも}ちになるものだ。\nでは、(___) {何|なに}か。',
          translationVi: 'Người được dạy thường hay có tâm trạng "làm ơn chỉ nói trọng tâm thôi". Vậy thì, "trọng tâm" là gì?',
          correctKey: '4',
          grammarPoint: 'Nとは何か (định nghĩa: N là gì?)',
          explanationVi:
            'Để đặt câu hỏi định nghĩa một khái niệm vừa được nhắc đến ở câu trước (「ポイント」), tiếng Nhật dùng cấu trúc chuẩn 「Nとは何か」 ("điểm trọng tâm" nghĩa là gì?).',
          options: [
            { key: '1', text: 'ポイントが', noteVi: 'Sai: Không dùng 「～が何か」 để đặt câu hỏi định nghĩa khái niệm.' },
            { key: '2', text: 'ポイントには', noteVi: 'Sai: Mang nghĩa "trong trọng tâm thì có gì", không hợp với 「何か」.' },
            { key: '3', text: 'ポイントでは', noteVi: 'Sai: Nghĩa "ở trọng tâm thì", không phải câu định nghĩa.' },
            { key: '4', text: 'ポイントとは', noteVi: 'Đúng: Mẫu câu định nghĩa chuẩn 「ポイントとは何か」 (trọng tâm là gì?).' },
          ],
        },
        {
          id: 'skb-m2-q20',
          number: 20,
          prompt: 'だがその{前|まえ}に、「(___) やればいい」という{具体的|ぐたいてき}な“{定番|ていばん}”を{見|み}せることが{重要|じゅうよう}だ。',
          translationVi: 'Thế nhưng trước đó, điều quan trọng là phải chỉ ra một "khuôn mẫu chuẩn" cụ thể kiểu như "làm theo cách này là được".',
          correctKey: '1',
          grammarPoint: 'Chỉ thị từ 「こう・そう・ああ」 khi trực tiếp làm mẫu',
          explanationVi:
            'Người dạy trực tiếp trình bày, chỉ ra cách làm mẫu cụ thể ngay trước mắt người học ("hãy làm như thế này này") nên dùng hệ 「こ」: 「こういうふうに」.',
          options: [
            { key: '1', text: 'こういうふうに', noteVi: 'Đúng: Người dạy trực tiếp chỉ ra khuôn mẫu cụ thể ("làm như thế này là được").' },
            { key: '2', text: 'そういうふうに', noteVi: 'Sai: Hệ 「そ」 chỉ điều phía người nghe hoặc điều vừa nhắc tới, không phải mẫu đang trình bày trực tiếp.' },
            { key: '3', text: 'ああいうふうに', noteVi: 'Sai: Hệ 「あ」 chỉ thứ ở xa cả hai phía hoặc ký ức chung.' },
            { key: '4', text: 'どんなふうに', noteVi: 'Sai: Từ nghi vấn "như thế nào", không hợp với câu khẳng định 「やればいい」.' },
          ],
        },
        {
          id: 'skb-m2-q21',
          number: 21,
          prompt: '(___)、あなたの{部下|ぶか}に{仕事|しごと}の{遅|おそ}い{人|ひと}がいたとする。',
          translationVi: 'Ví dụ, giả sử trong số cấp dưới của bạn có một người làm việc chậm chạp.',
          correctKey: '3',
          grammarPoint: 'Liên từ nêu ví dụ minh họa 「たとえば」',
          explanationVi:
            'Đoạn 2 nêu nguyên tắc chung (cần cho thấy mẫu cụ thể thay vì nói lý thuyết suông). Đoạn 3 đưa ra một tình huống giả định cụ thể ("giả sử có nhân viên cấp dưới làm việc chậm...") để minh họa → dùng 「たとえば」 (ví dụ như).',
          options: [
            { key: '1', text: 'つまり', noteVi: 'Sai: Dùng để tóm tắt/kết luận.' },
            { key: '2', text: 'ところで', noteVi: 'Sai: Dùng để chuyển sang chủ đề hoàn toàn khác.' },
            { key: '3', text: 'たとえば', noteVi: 'Đúng: Mở đầu ví dụ minh họa cụ thể (đi kèm 「～いたとする」).' },
            { key: '4', text: '{一方|いっぽう}', noteVi: 'Sai: Dùng để đối chiếu mặt khác.' },
          ],
        },
        {
          id: 'skb-m2-q22',
          number: 22,
          prompt: '{必要|ひつよう}なのは、まず{簡単|かんたん}かつ{具体的|ぐたいてき}なアドバイスを{一|ひと}つ{与|あた}え、(___)。',
          translationVi: 'Điều cần thiết là trước hết hãy đưa ra một lời khuyên đơn giản và cụ thể, rồi cho họ thử thực hành xem sao.',
          correctKey: '2',
          grammarPoint: 'Cấu trúc đối ứng chủ ngữ – vị ngữ 「必要なのは、～ことだ」',
          explanationVi:
            'Chủ ngữ đầu câu là 「必要なのは」 (điều cần thiết là...), do đó vị ngữ kết câu phải được danh từ hóa tương ứng bằng 「～ことだ」 → 「実践させてみることだ」. (Các phương án 1, 3, 4 không khớp về cấu trúc danh từ hóa với 「必要なのは」).',
          options: [
            { key: '1', text: '{実践|じっせん}させてみるのだ', noteVi: 'Sai cấu trúc: 「必要なのは」 phải khép bằng danh từ/「ことだ」, không dùng 「のだ」.' },
            { key: '2', text: '{実践|じっせん}させてみることだ', noteVi: 'Đúng: Khớp hoàn hảo với chủ ngữ 「必要なのは、～ことだ」.' },
            { key: '3', text: '{実践|じっせん}させてみるのがよい', noteVi: 'Sai cấu trúc: 「必要なのは～のがよい」 bị lặp chủ ngữ/đánh giá.' },
            { key: '4', text: '{実践|じっせん}させてみてはどうか', noteVi: 'Sai cấu trúc: Dạng câu hỏi gợi ý không khớp với 「必要なのは」.' },
          ],
        },
      ],
    },
  ],
};
