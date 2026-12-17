import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart01Reason: ReadingUnit = {
  id: 'shinkanzen-dokkai-p1-reason',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}1{部|ぶ} 2-4) [{理由|りゆう}] {理由|りゆう}を{問|と}う',
  titleVi: 'Phần 1 · Kỹ năng 9: [Lý do] Câu hỏi về lý do (理由を問う)',
  subtitle:
    '2 bài đọc mẫu (例題14–15) & 6 bài luyện tập (練習33–38) kèm dịch song ngữ từng câu, sơ đồ truy tìm lý do (có hoặc không có từ nối lý do), từ vựng & giải thích đáp án chi tiết',
  sourcePages: 'Sách tr. 58–67 (PDF tr. 65–74)',
  introNoteJp:
    '「〜と{言|い}えるのはなぜか」「どうして〜か」など、{理由|りゆう}を{問|と}う{問題|もんだい}。まず{下線部|かせんぶ}の{文|ぶん}や{問|と}いの{文|ぶん}の{前後|ぜんご}から「だから」「〜から」「〜のだ」などの「{理由|りゆう}の{表現|ひょうげん}」を{探|さが}そう。{直接|ちょくせつ}つながる{理由|りゆう}の{表現|ひょうげん}がない{場合|ばあい}は、「{言|い}い{換|か}え」「{指示語|しじご}」「{対比|たいひ}」を{手|て}がかりに{理由|りゆう}を{示|しめ}す{部分|ぶぶん}を{探|さが}す。',
  introNoteVi:
    'Đây là dạng câu hỏi tìm nguyên nhân/lý do như 「～と言えるのはなぜか」「どうして～か」. Có 2 trường hợp: (1) Có biểu hiện lý do trực tiếp (「～から」「～ので」「～ため」「だから」「～からだ」「～のだ」...): đọc ngay trước/sau phần gạch chân để xác định lý do; (2) KHÔNG có biểu hiện lý do trực tiếp: dựa vào 「言い換え」 (diễn đạt lại), 「指示語」 (từ chỉ thị) và 「対比」 (đối chiếu) ở các câu xung quanh để suy ra lý do.',
  passages: [
    {
      id: 'dokkai-p1-s9-ex14',
      badge: '例題 14',
      titleVi: '"Độ đậm nhạt" trong thế giới của người sống có ý nghĩa (生きる意味)',
      sourceCitation: '上田紀行『生きる意味』岩波書店',
      strategyTipJp:
        '{下線部|かせんぶ}の{文|ぶん}の{頭|あたま}に「だから」がある！{直前|ちょくぜん}の{文|ぶん}がそのまま{理由|りゆう}になっており、「{濃|こ}い{部分|ぶぶん}」↔「{淡|あわ}い{部分|ぶぶん}」の{対比|たいひ}と{言|い}い{換|か}えを{見|み}よう。',
      strategyTipVi:
        'Câu chứa phần gạch chân mở đầu bằng 「だから」 (vì vậy)! Do đó câu ngay trước nó chính là lý do trực tiếp. Chú ý phép đối chiếu 「濃い部分 (không thể nhượng bộ)」 ↔ 「淡い部分 (không thành vấn đề = 軽視できる)」.',
      keywordsJp: ['「{生|い}きる{意味|いみ}」', '「{濃淡|のうたん}」', '「{濃|こ}い」', '「{淡|あわ}い」'],
      themeVi: 'Người sống có ý nghĩa phân định rõ điều quan trọng và điều không quan trọng trong thế giới của mình',
      paragraphs: [
        {
          id: 's9-ex14-p1',
          sentences: [
            {
              id: 's9-ex14-p1-s1',
              jp: '{自分|じぶん}の「{生|い}きる{意味|いみ}」を{生|い}きている{人|ひと}の{世界|せかい}には「{濃淡|のうたん}」がある。',
              vi: 'Trong thế giới của những người đang sống đúng với "ý nghĩa cuộc sống" của bản thân, luôn tồn tại sự "đậm nhạt".',
              roleTag: 'Mở bài / Chủ đề',
            },
            {
              id: 's9-ex14-p1-s2',
              jp: '{世界|せかい}のどこが{自分|じぶん}としては{譲|ゆず}れない「{濃|こ}い」{部分|ぶぶん}で、どこがあまり{自分|じぶん}には{問題|もんだい}にならない「{淡|あわ}い」{部分|ぶぶん}なのかの{地図|ちず}ができている。',
              vi: 'Họ đã hình thành sẵn một tấm bản đồ phân định đâu là phần "đậm" mà bản thân không thể nhượng bộ, và đâu là phần "nhạt" không mấy quan trọng đối với mình.',
              roleTag: 'Lý do trực tiếp (Dẫn chứng)',
            },
            {
              id: 's9-ex14-p1-s3',
              jp: 'だから「{淡|あわ}い」{部分|ぶぶん}で{何|なに}かが{起|お}こっても①[[そんなに{気|き}にしなくてもいい]]。',
              vi: 'Vì vậy, dù có chuyện gì xảy ra ở phần "nhạt" đi nữa thì "cũng không cần phải bận tâm lắm".',
              roleTag: 'Câu chứa phần gạch chân (だから)',
            },
            {
              id: 's9-ex14-p1-s4',
              jp: '「{同|おな}い{年|どし}なのに{君|きみ}の{年収|ねんしゅう}はぼくより{低|ひく}いね」と{言|い}われても、「うん、まあぼくは{家族|かぞく}と{一緒|いっしょ}にいられる{時間|じかん}を{一番|いちばん}{大事|だいじ}にしているからね」と{涼|すず}しい{顔|かお}で{言|い}い{返|かえ}すことができるのだ。',
              vi: 'Dù bị ai đó nói rằng "Bằng tuổi nhau mà thu nhập năm của cậu lại thấp hơn tôi nhỉ", họ vẫn có thể điềm nhiên đáp lại với vẻ mặt bình thản: "Ừ, tại tôi coi trọng nhất là thời gian được ở bên gia đình mà".',
              roleTag: 'Ví dụ minh họa',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '自分の中の対比（第2文＝理由）',
          contentJp: '「{濃|こ}い」{部分|ぶぶん}（{譲|ゆず}れない＝{大事|だいじ}） ↔ 「{淡|あわ}い」{部分|ぶぶん}（あまり{問題|もんだい}にならない＝{軽視|けいし}できる）の{地図|ちず}ができている。',
          contentVi: 'Trong bản thân họ có ranh giới rõ: phần "đậm" (không thể nhượng bộ) ↔ phần "nhạt" (có thể xem nhẹ).',
          accent: 'contrast',
        },
        {
          label: '結果（だから・第3文）',
          contentJp: 'だから「{淡|あわ}い」{部分|ぶぶん}で{何|なに}かが{起|お}こっても①そんなに{気|き}にしなくてもいい。',
          contentVi: 'Vì vậy, chuyện xảy ra ở phần "nhạt" (phần có thể xem nhẹ đối với bản thân) thì không cần bận tâm.',
          accent: 'main',
        },
      ],
      summaryJp:
        '自分の「生きる意味」を生きている人は、自分の中で譲れない「濃い」部分と問題にならない（軽視できる）「淡い」部分の区別（地図）ができているから、「淡い」部分で何かが起こっても気にしなくてよい。',
      summaryVi:
        'Người sống có ý nghĩa đã có sẵn ranh giới trong lòng giữa phần "đậm" (không thể nhượng bộ) và phần "nhạt" (có thể xem nhẹ), nên chuyện xảy ra ở phần "nhạt" không khiến họ bận tâm.',
      readingTipsVi: [
        'Ghi nhớ 4 nhóm biểu hiện lý do (理由の表現) trong hộp mẹo sách tr. 59: (1) Từ nối nguyên nhân 「～から／～ので／～ため／～おかげで／～せいで」; (2) Từ nối kết quả 「だから／それで／したがって／ゆえに」; (3) Kết câu 「～からだ／～ためだ／～わけだ／～のだ」; (4) Hô ứng 「なぜなら～からだ」「～ことから～ことになる」.',
        'Chú ý chủ thể: bài nói về bản đồ trong 「自分」 (bản thân người đó), KHÔNG phải 「地球上」 (trên Trái Đất) hay 「社会」 (xã hội)!',
      ],
      vocabNotes: [
        {
          term: '濃淡',
          reading: 'のうたん',
          type: 'vocab',
          meaningVi: 'độ đậm nhạt (chú thích 1: 色などの濃さの程度)',
        },
        {
          term: '譲れない',
          reading: 'ゆずれない',
          type: 'vocab',
          meaningVi: 'không thể nhượng bộ, không thể từ bỏ',
        },
        {
          term: '涼しい顔',
          reading: 'すずしいかお',
          type: 'expression',
          meaningVi: 'vẻ mặt bình thản, thản nhiên như không (chú thích 2: 何も気にしていないような平気な顔)',
        },
        {
          term: '軽視する',
          reading: 'けいしする',
          type: 'vocab',
          meaningVi: 'xem nhẹ, không coi trọng (từ đồng nghĩa trong đáp án với あまり問題にならない)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-ex14-q1',
          number: 1,
          promptJp: '①[[そんなに{気|き}にしなくてもいい]]のはなぜか。',
          promptVi: 'Tại sao ① "không cần phải bận tâm lắm"?',
          correctKey: '2',
          evidenceSentenceIds: ['s9-ex14-p1-s2', 's9-ex14-p1-s3'],
          explanationVi:
            'Câu gạch chân bắt đầu bằng 「だから」 nối trực tiếp với câu trước: trong lòng người đó đã phân định rõ phần 「譲れない（濃い）」 (không thể xem nhẹ) và phần 「あまり問題にならない（淡い）」 (có thể xem nhẹ), và chuyện xảy ra thuộc phần có thể xem nhẹ đó. Đáp án 2 là chính xác.',
          options: [
            {
              key: '1',
              text: '{地球上|ちきゅうじょう}には{大|おお}きな{問題|もんだい}になることとならないことがあり、{問題|もんだい}にならないことだから。',
              meaningVi: 'Vì trên Trái Đất có việc thành vấn đề lớn và việc không, và đó là việc không thành vấn đề.',
              noteVi: 'Sai chủ thể: Bài không nói về các vấn đề trên Trái Đất (地球上), mà nói về bản đồ giá trị trong chính bản thân mỗi người.',
            },
            {
              key: '2',
              text: '{自分|じぶん}の{中|なか}には{軽視|けいし}できる{部分|ぶぶん}とできない{部分|ぶぶん}があり、{軽視|けいし}できる{部分|ぶぶん}のことだから。',
              meaningVi: 'Vì trong bản thân có phần có thể xem nhẹ và phần không thể xem nhẹ, và đó là chuyện thuộc phần có thể xem nhẹ.',
              noteVi: 'Đúng: Diễn đạt lại chính xác 「譲れない濃い部分」 và 「あまり問題にならない淡い部分」 trong lòng bản thân.',
            },
            {
              key: '3',
              text: 'その{人|ひと}の{中|なか}ではどの{部分|ぶぶん}もあまり{区別|くべつ}をしておらず、{起|お}きたことは{重要|じゅうよう}ではないから。',
              meaningVi: 'Vì trong người đó chẳng phân biệt rõ phần nào cả, và chuyện xảy ra không quan trọng.',
              noteVi: 'Sai ngược nghĩa: Bài nói rõ là có 「地図ができている」 (phân biệt rất rõ ràng đậm - nhạt).',
            },
            {
              key: '4',
              text: '{社会|しゃかい}には{重要|じゅうよう}な{部分|ぶぶん}と{重要|じゅうよう}ではない{部分|ぶぶん}があり、{起|お}きたことはどうでもいい{部分|ぶぶん}のことだから。',
              meaningVi: 'Vì trong xã hội có phần quan trọng và không quan trọng, và chuyện xảy ra thuộc phần chẳng sao cả.',
              noteVi: 'Sai chủ thể: Không phải tiêu chuẩn của 「社会」 (xã hội) mà là của 「自分」 (bản thân).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s9-ex15',
      badge: '例題 15',
      titleVi: 'Hai loại "Chiến thắng" trong thể thao: Thắng đối thủ & Thắng bản thân (己に勝つ)',
      sourceCitation: '高峰修『スポーツ教養入門』岩波書店',
      strategyTipJp:
        '{下線部|かせんぶ}の{前後|ぜんご}に{直接|ちょくせつ}つながる「{理由|りゆう}の{表現|ひょうげん}」がない！{言|い}い{換|か}え「{己|おのれ}に{勝|か}つ＝{弱|よわ}い{自分|じぶん}に{勝|か}つ＝ルールを{守|まも}りたくない{誘惑|ゆうわく}に{負|ま}けない」をたどろう。',
      strategyTipVi:
        'Bài mẫu điển hình cho trường hợp KHÔNG có từ nối lý do trực tiếp. Hãy truy chuỗi diễn đạt lại: 「己に勝つ」 ＝ 「弱い自分に勝つ」 ＝ không thua trước 「誘惑（ルールを守りたくない）」 ＝ không 「反則」. Nếu phạm luật thì không thể gọi là người chiến thắng thực sự!',
      keywordsJp: ['スポーツ', '「{勝利|しょうり}」', '{相手|あいて}', '{自分|じぶん}', 'ルール', '{誘惑|ゆうわく}'],
      themeVi: 'Trong thể thao, ngoài thắng đối thủ còn phải thắng bản thân (không chịu thua cám dỗ phạm luật) thì mới là người chiến thắng thực thụ',
      paragraphs: [
        {
          id: 's9-ex15-p1',
          sentences: [
            {
              id: 's9-ex15-p1-s1',
              jp: 'スポーツには{二種類|にしゅるい}の「{勝利|しょうり}」があることを{知|し}っていますか？',
              vi: 'Bạn có biết trong thể thao có hai loại "chiến thắng" không?',
              roleTag: 'Đoạn 1: Đặt vấn đề',
            },
          ],
        },
        {
          id: 's9-ex15-p2',
          sentences: [
            {
              id: 's9-ex15-p2-s1',
              jp: '{一|ひと}つは{言|い}うまでもなく、{競|きそ}う{相手|あいて}に{対|たい}するものです。',
              vi: 'Loại thứ nhất, khỏi phải nói, là chiến thắng trước đối thủ thi đấu với mình.',
              roleTag: 'Đoạn 2: Loại 1 (Thắng đối thủ)',
            },
            {
              id: 's9-ex15-p2-s2',
              jp: '{相手|あいて}の{攻撃|こうげき}に{耐|た}え、{相手|あいて}の{守備|しゅび}に{頑張|がんば}って{攻撃|こうげき}をしかけます。',
              vi: 'Chống đỡ đòn tấn công của đối thủ, và nỗ lực tấn công vào hàng phòng ngự của đối thủ.',
            },
            {
              id: 's9-ex15-p2-s3',
              jp: 'これをせずには、{勝利|しょうり}することは{望|のぞ}めません。',
              vi: 'Nếu không làm điều này thì không thể mong giành chiến thắng.',
            },
          ],
        },
        {
          id: 's9-ex15-p3',
          sentences: [
            {
              id: 's9-ex15-p3-s1',
              jp: 'もう{一|ひと}つの{勝利|しょうり}とは、{弱|よわ}い{自分|じぶん}に{勝|か}つ、つまり{克己|こっき}です。',
              vi: 'Loại chiến thắng thứ hai là chiến thắng bản thân yếu đuối của mình, hay còn gọi là "khắc kỷ" (tự thắng bản thân).',
              roleTag: 'Đoạn 3: Loại 2 (Thắng bản thân)',
            },
            {
              id: 's9-ex15-p3-s2',
              jp: 'プレーヤーは、「{勝利|しょうり}を{得|え}るためには、ルールを{守|まも}りたくない」という{誘惑|ゆうわく}に{絶|た}えず{直面|ちょくめん}しています。',
              vi: 'Người chơi luôn phải đối mặt không ngừng với sự cám dỗ rằng "để giành chiến thắng thì không muốn tuân thủ luật lệ".',
            },
            {
              id: 's9-ex15-p3-s3',
              jp: '{何|なに}しろルールには「{勝|か}つためには{面倒|めんどう}なこと」がいっぱい{書|か}いてあるからです。',
              vi: 'Dù sao thì trong luật lệ cũng viết đầy rẫy "những điều phiền phức nếu muốn chiến thắng".',
            },
            {
              id: 's9-ex15-p3-s4',
              jp: 'しかし、その{誘惑|ゆうわく}に{負|ま}けるのは{自分|じぶん}が{弱|よわ}いからです。',
              vi: 'Thế nhưng, việc chịu thua sự cám dỗ đó là do bản thân mình yếu đuối.',
              roleTag: 'Diễn đạt lại 「弱い自分」',
            },
            {
              id: 's9-ex15-p3-s5',
              jp: 'たとえゲームで{勝利|しょうり}を{得|え}たとしても、それが{反則|はんそく}によるものであれば、スポーツにおける{勝者|しょうしゃ}とはなりません。',
              vi: 'Dẫu có giành được phần thắng trong trận đấu đi chăng nữa, nếu chiến thắng đó đến từ việc phạm luật thì cũng không trở thành người chiến thắng trong thể thao.',
              roleTag: 'Lý do cốt lõi (Dẫn chứng)',
            },
            {
              id: 's9-ex15-p3-s6',
              jp: '①[[{己|おのれ}に{勝|か}つ（{克|か}つ）こと]]は、スポーツマンの{必要条件|ひつようじょうけん}なのです。',
              vi: 'Việc "chiến thắng bản thân mình" chính là điều kiện cần thiết của một người chơi thể thao.',
              roleTag: 'Câu chứa phần gạch chân',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '対比：二種類の勝利',
          contentJp: '①{競|きそ}う{相手|あいて}に{勝|か}つこと ↔ ②{弱|よわ}い{自分|じぶん}に{勝|か}つ（＝{克己|こっき}・{己|おのれ}に{勝|か}つ）こと',
          contentVi: 'Đối chiếu 2 loại chiến thắng: (1) Thắng đối thủ ↔ (2) Thắng bản thân yếu đuối (= 己に勝つ).',
          accent: 'neutral',
        },
        {
          label: '言い換えの連鎖',
          contentJp: '{己|おのれ}に{勝|か}つ ＝ {弱|よわ}い{自分|じぶん}に{勝|か}つ ＝ 「ルールを{守|まも}りたくないという{誘惑|ゆうわく}」に{負|ま}けない（{反則|はんそく}しない）。',
          contentVi: 'Chuỗi diễn đạt lại: Thắng bản thân = không thua trước cám dỗ muốn phá luật = không phạm luật.',
          accent: 'contrast',
        },
        {
          label: '理由の核心（第3段落・5文目）',
          contentJp: '{反則|はんそく}によるものであれば、スポーツにおける{勝者|しょうしゃ}とはならない（＝{本当|ほんとう}に{勝|か}ったと{言|い}えない）。',
          contentVi: 'Lý do: Nếu chịu thua cám dỗ phá luật (phạm luật) thì dù thắng trận cũng không thể gọi là người chiến thắng thực sự.',
          accent: 'main',
        },
      ],
      summaryJp:
        'スポーツでは、ルールを守りたくないという誘惑に負けて反則をすれば、たとえゲームに勝っても本当の勝者とは言えない。だから弱い自分に勝つ（己に勝つ）ことが必要条件なのである。',
      summaryVi:
        'Trong thể thao, nếu chịu thua cám dỗ không muốn giữ luật mà phạm quy thì dẫu thắng trận đấu cũng không phải là người chiến thắng thật sự. Vì vậy, chiến thắng bản thân là điều kiện bắt buộc.',
      readingTipsVi: [
        'Khi không thấy 「だから」「～からだ」 nối trực tiếp với câu gạch chân, hãy giải mã từng lớp diễn đạt lại (言い換え): 「己に勝つ」 → 「弱い自分に勝つ」 → 「誘惑に負けない」 → 「反則しない」.',
      ],
      vocabNotes: [
        {
          term: '克己 / 己に克つ',
          reading: 'こっき / おのれにかつ',
          type: 'vocab',
          meaningVi: 'khắc kỷ, tự chiến thắng bản thân mình',
        },
        {
          term: '誘惑',
          reading: 'ゆうわく',
          type: 'vocab',
          meaningVi: 'sự cám dỗ (chú thích 2: その人にとって良くない状態に誘うこと)',
        },
        {
          term: '直面する',
          reading: 'ちょくめんする',
          type: 'vocab',
          meaningVi: 'đối mặt trực diện với (khó khăn, cám dỗ)',
        },
        {
          term: '何しろ',
          reading: 'なにしろ',
          type: 'vocab',
          meaningVi: 'dù sao thì, bởi vì (dùng để nhấn mạnh lý do hiển nhiên)',
        },
        {
          term: '反則',
          reading: 'はんそく',
          type: 'vocab',
          meaningVi: 'phạm luật, phạm quy trong thi đấu',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-ex15-q1',
          number: 1,
          promptJp: 'スポーツで①[[{己|おのれ}に{勝|か}つ（{克|か}つ）こと]]が{必要|ひつよう}なのはなぜか。',
          promptVi: 'Tại sao trong thể thao việc ① "chiến thắng bản thân" lại cần thiết?',
          correctKey: '3',
          evidenceSentenceIds: ['s9-ex15-p3-s2', 's9-ex15-p3-s4', 's9-ex15-p3-s5'],
          explanationVi:
            'Thua bản thân yếu đuối chính là thua trước cám dỗ 「ルールを守りたくない」 (không muốn giữ luật) và dẫn đến phạm luật (反則). Mà nếu phạm luật thì dù thắng trận cũng không trở thành 「スポーツにおける勝者」 (người chiến thắng thực sự). Đáp án 3 khớp hoàn toàn.',
          options: [
            {
              key: '1',
              text: '{相手|あいて}を{攻撃|こうげき}し、{相手|あいて}の{攻撃|こうげき}から{守|まも}る{努力|どりょく}を{絶|た}えずしないと、ゲームに{負|ま}けるから。',
              meaningVi: 'Vì nếu không ngừng nỗ lực tấn công và phòng thủ trước đối thủ thì sẽ thua trận.',
              noteVi: 'Sai: Đây là nói về loại chiến thắng thứ nhất (thắng đối thủ), không phải 「己に勝つ」.',
            },
            {
              key: '2',
              text: '{数多|かずおお}くある、{勝|か}つためには{面倒|めんどう}なルールをすべて{覚|おぼ}えなければならないから。',
              meaningVi: 'Vì phải ghi nhớ tất cả những luật lệ rắc rối vốn có rất nhiều.',
              noteVi: 'Sai: Không phải chuyện "ghi nhớ luật" mà là thắng được sự cám dỗ muốn phá luật.',
            },
            {
              key: '3',
              text: 'ルールを{守|まも}りたくないという{気持|きも}ちに{負|ま}けたら、{本当|ほんとう}に{勝|か}ったと{言|い}えないから。',
              meaningVi: 'Vì nếu chịu thua tâm lý không muốn giữ luật thì không thể nói là đã thực sự chiến thắng.',
              noteVi: 'Đúng: Tóm gọn chính xác chuỗi diễn đạt lại ở đoạn 3.',
            },
            {
              key: '4',
              text: '{自分|じぶん}は{相手|あいて}より{弱|よわ}いという{気持|きも}ちになったら、ゲームに{勝|か}つことはできないから。',
              meaningVi: 'Vì nếu nảy sinh suy nghĩ mình yếu hơn đối thủ thì không thể thắng trận đấu.',
              noteVi: 'Sai: 「弱い自分」 trong bài là bản thân yếu đuối trước cám dỗ, không phải yếu hơn đối thủ.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s9-pr33',
      badge: '練習 33',
      titleVi: 'Xã hội thông tin và ước mơ của trẻ em ngày nay (希望のつくり方)',
      sourceCitation: '玄田有史『希望のつくり方』岩波書店',
      strategyTipJp:
        '{対比|たいひ}「{情報|じょうほう}が{少|すく}ない{時代|じだい}（{昔|むかし}）」↔「{高度情報化社会|こうどじょうほうかしゃかい}（{今|いま}）」に{注目|ちゅうもく}して、{夢|ゆめ}や{希望|きぼう}を{持|も}ちにくくなった{原因|げんいん}をつかもう。',
      strategyTipVi:
        'So sánh quá khứ (ít thông tin → dễ có hy vọng hồn nhiên) với hiện tại (xã hội thông tin phát triển cao, quá nhiều thông tin về tính khả thi → dễ nhận ra khó thực hiện và nản lòng).',
      keywordsJp: ['{希望|きぼう}', '{高度情報化社会|こうどじょうほうかしゃかい}', '{情報|じょうほう}', '{昔|むかし}の{子|こ}ども ↔ {今|いま}の{子|こ}ども'],
      themeVi: 'Trong xã hội thông tin phát triển, có quá nhiều thông tin khiến trẻ em dễ nhận ra hiện thực khắc nghiệt và khó nuôi dưỡng ước mơ',
      paragraphs: [
        {
          id: 's9-pr33-p1',
          sentences: [
            {
              id: 's9-pr33-p1-s1',
              jp: '{子|こ}どもや{若者|わかもの}は{本来|ほんらい}、{素直|すなお}に{希望|きぼう}を{語|かた}りやすいものです。',
              vi: 'Trẻ em và người trẻ vốn dĩ rất dễ hồn nhiên bày tỏ niềm hy vọng của mình.',
              roleTag: 'Đoạn 1: Bối cảnh',
            },
            {
              id: 's9-pr33-p1-s2',
              jp: 'それが{大人|おとな}になるにつれて、{実現可能性|じつげんかのうせい}についての{情報|じょうほう}を{持|も}つようになります。',
              vi: 'Thế nhưng càng trưởng thành, họ càng tiếp nhận nhiều thông tin về tính khả thi của việc hiện thực hóa chúng.',
            },
            {
              id: 's9-pr33-p1-s3',
              jp: 'すると、「{希望|きぼう}なんてどうせかなわない」というあきらめも{生|しょう}じやすくなります。',
              vi: 'Khi đó, tâm lý bỏ cuộc kiểu "hy vọng thì đằng nào cũng chẳng thành hiện thực đâu" cũng dễ nảy sinh.',
            },
            {
              id: 's9-pr33-p1-s4',
              jp: 'また{情報|じょうほう}が{少|すく}ない{時代|じだい}には{持|も}つことができた{無邪気|むじゃき}な{希望|きぼう}も、{高度情報化社会|こうどじょうほうかしゃかい}になると、そうもいきません。',
              vi: 'Hơn nữa, những hy vọng hồn nhiên mà người ta từng có thể ấp ủ trong thời đại ít thông tin, thì khi bước vào xã hội thông tin hóa cao độ lại không còn dễ dàng như vậy nữa.',
              roleTag: 'Đối chiếu Xưa ↔ Nay (Dẫn chứng)',
            },
            {
              id: 's9-pr33-p1-s5',
              jp: '{情報|じょうほう}が{多|おお}いと{選択肢|せんたくし}が{増|ふ}えて{有利|ゆうり}になる{人|ひと}もいます。',
              vi: 'Khi có nhiều thông tin, cũng có những người có thêm nhiều lựa chọn và trở nên có lợi thế.',
            },
            {
              id: 's9-pr33-p1-s6',
              jp: 'しかし、{自分|じぶん}に{特別|とくべつ}な{才能|さいのう}がないと{思|おも}う{人|ひと}には、{希望|きぼう}なんてどうせかなわないと、{思|おも}い{知|し}らされることのほうが、むしろ{増|ふ}えるのです。',
              vi: 'Thế nhưng, với những người tự thấy mình không có tài năng đặc biệt, những lúc bị thực tế vả vào mặt rằng "hy vọng đằng nào cũng chẳng thành đâu" lại tăng lên nhiều hơn.',
            },
          ],
        },
        {
          id: 's9-pr33-p2',
          sentences: [
            {
              id: 's9-pr33-p2-s1',
              jp: '{情報化|じょうほうか}が{進|すす}んだ{社会|しゃかい}の{若者|わかもの}は、かつての{若者|わかもの}{以上|いじょう}に、{希望|きぼう}の{実現|じつげん}が{困難|こんなん}であることを{直観的|ちょっかんてき}に{知|し}っているように{思|おも}います。',
              vi: 'Tôi cảm thấy giới trẻ trong xã hội thông tin phát triển hiểu một cách trực giác rằng việc hiện thực hóa hy vọng khó khăn đến nhường nào, hơn hẳn giới trẻ ngày xưa.',
              roleTag: 'Đoạn 2: Lý do trực tiếp (Dẫn chứng)',
            },
            {
              id: 's9-pr33-p2-s2',
              jp: 'その{意味|いみ}では、{昔|むかし}の{子|こ}どもよりも、①[[{今|いま}の{子|こ}どものほうが、{夢|ゆめ}や{希望|きぼう}を{持|も}ちにくくなっているといえるかもしれません]]。',
              vi: 'Theo nghĩa đó, có lẽ có thể nói rằng so với trẻ em ngày xưa, "trẻ em ngày nay khó nuôi dưỡng ước mơ và hy vọng hơn".',
              roleTag: 'Câu chứa phần gạch chân',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '対比：昔（情報が少ない時代）',
          contentJp: '{無邪気|むじゃき}な{希望|きぼう}を{持|も}つことができた。',
          contentVi: 'Thời xưa ít thông tin → dễ nuôi dưỡng hy vọng hồn nhiên.',
          accent: 'neutral',
        },
        {
          label: '対比：今（高度情報化社会）',
          contentJp: '{情報化|じょうほうか}が{進|すす}み（＝{情報|じょうほう}が{多|おお}い）、{希望|きぼう}の{実現|じつげん}が{困難|こんなん}であることを{直観的|ちょっかんてき}に{知|し}っている。',
          contentVi: 'Thời nay xã hội thông tin phát triển (quá nhiều thông tin) → sớm biết rõ hy vọng khó thành hiện thực.',
          accent: 'contrast',
        },
        {
          label: '結論（その意味では）',
          contentJp: '①{今|いま}の{子|こ}どものほうが、{夢|ゆめ}や{希望|きぼう}を{持|も}ちにくくなっている。',
          contentVi: 'Kết luận: Chính vì xã hội thông tin hóa cao độ, có nhiều thông tin hơn xưa nên trẻ em ngày nay khó giữ ước mơ hơn.',
          accent: 'main',
        },
      ],
      summaryJp:
        '高度情報化社会になって昔より情報が増えたことで、希望の実現が困難であることを思い知らされる機会が増え、今の子どもは昔の子どもより夢や希望を持ちにくくなっている。',
      summaryVi:
        'Vì xã hội thông tin hóa phát triển cao với lượng thông tin nhiều hơn xưa, trẻ em dễ nhận ra việc biến hy vọng thành hiện thực rất khó khăn, nên khó nuôi dưỡng ước mơ hơn trước.',
      readingTipsVi: [
        'Cẩn thận bẫy ở đáp án 4: bài nói 「情報が多いと選択肢が増えて有利になる人もいます」 (nhiều lựa chọn là điều CÓ LỢI cho một số người), KHÔNG phải nguyên nhân khiến khó có ước mơ!',
      ],
      vocabNotes: [
        {
          term: 'かなう',
          type: 'vocab',
          meaningVi: 'thành hiện thực (ước mơ, hy vọng) (chú thích 1: 実現する)',
        },
        {
          term: '無邪気（な）',
          reading: 'むじゃき',
          type: 'vocab',
          meaningVi: 'ngây thơ, hồn nhiên, vô tư',
        },
        {
          term: '思い知らされる',
          reading: 'おもいしらされる',
          type: 'vocab',
          meaningVi: 'bị thực tế làm cho thấm thía, ngộ ra một cách đau đớn',
        },
        {
          term: '直観的（に）',
          reading: 'ちょっかんてき',
          type: 'vocab',
          meaningVi: 'một cách trực giác, cảm nhận ngay lập tức',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-pr33-q1',
          number: 1,
          promptJp: '①[[{今|いま}の{子|こ}どものほうが、{夢|ゆめ}や{希望|きぼう}を{持|も}ちにくくなっているといえるかもしれません]]とあるが、なぜか。',
          promptVi: 'Tại sao bài viết nói ① "có lẽ có thể nói trẻ em ngày nay khó nuôi dưỡng ước mơ và hy vọng hơn"?',
          correctKey: '1',
          evidenceSentenceIds: ['s9-pr33-p1-s4', 's9-pr33-p2-s1'],
          explanationVi:
            'Tác giả đối chiếu 「情報が少ない時代」 (thời xưa ít thông tin) với 「高度情報化社会／情報化が進んだ社会」 (xã hội thông tin hóa cao độ ngày nay có nhiều thông tin khiến giới trẻ sớm nhận ra hy vọng khó thành hiện thực). Đáp án 1 nêu chính xác nguyên nhân cốt lõi này.',
          options: [
            {
              key: '1',
              text: '{高度情報化社会|こうどじょうほうかしゃかい}になり、{昔|むかし}と{比|くら}べて{情報|じょうほう}が{多|おお}いため',
              meaningVi: 'Vì trở thành xã hội thông tin hóa cao độ, có nhiều thông tin hơn so với ngày xưa.',
              noteVi: 'Đúng: Khớp trực tiếp với nguyên nhân đối chiếu ở đoạn 1 và đoạn 2.',
            },
            {
              key: '2',
              text: '{今|いま}の{子|こ}どもは、{素直|すなお}に{希望|きぼう}を{語|かた}らないため',
              meaningVi: 'Vì trẻ em ngày nay không hồn nhiên bày tỏ hy vọng.',
              noteVi: 'Sai: Bài không hề nói trẻ em ngày nay không chịu nói ra hy vọng.',
            },
            {
              key: '3',
              text: '{今|いま}は{特別|とくべつ}な{才能|さいのう}を{持|も}つ{子|こ}どもが{減|へ}ったため',
              meaningVi: 'Vì ngày nay số trẻ em có tài năng đặc biệt đã giảm đi.',
              noteVi: 'Sai: Bài không hề nói số trẻ có tài năng đặc biệt bị giảm.',
            },
            {
              key: '4',
              text: '{今|いま}はさまざまな{選択|せんたく}の{可能性|かのうせい}が{増|ふ}えすぎたため',
              meaningVi: 'Vì ngày nay khả năng lựa chọn đa dạng đã tăng lên quá mức.',
              noteVi: 'Sai bẫy: Trong bài, 「選択肢が増えて」 được nêu là mặt có lợi cho một số người, không phải lý do khiến khó có hy vọng.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s9-pr34',
      badge: '練習 34',
      titleVi: 'Cách kiểm tra xem mình có hợp chuyển việc hay không (天職力と転職力)',
      sourceCitation: '小島貴子『天職力と転職力』角川SSコミュニケーションズ',
      strategyTipJp:
        '{下線部|かせんぶ}の「{新|あたら}しい{空間|くうかん}に{身|み}を{投|とう}じてみる」が、{最後|さいご}の{文|ぶん}の「{事前|じぜん}に{習|なら}い{事|ごと}などを{一人|ひとり}で{始|はじ}めてみる」に{言|い}い{換|か}えられているところに{注目|ちゅうもく}！',
      strategyTipVi:
        'Truy diễn đạt lại từ đoạn 1 xuống câu cuối đoạn 4: 「居心地の悪い、新しい空間に身を投じてみる」 ＝ 「事前に習い事などを一人で始めてみる」 → kết quả là biết được 「自分が新しい環境のもとでうまく対応できるかどうか」!',
      keywordsJp: ['{転職|てんしょく}', '{居心地|いごこち}の{悪|わる}い{新|あたら}しい{空間|くうかん}', '{一人|ひとり}で{始|はじ}める', '{新|あたら}しい{環境|かんきょう}に{対応|たいおう}'],
      themeVi: 'Thử một mình tham gia môi trường mới trước khi chuyển việc giúp kiểm tra khả năng thích nghi với nơi làm việc mới',
      paragraphs: [
        {
          id: 's9-pr34-p1',
          sentences: [
            {
              id: 's9-pr34-p1-s1',
              jp: '{自分|じぶん}が{転職|てんしょく}に{向|む}いているかどうかをチェックする{簡単|かんたん}な{方法|ほうほう}があります。',
              vi: 'Có một cách đơn giản để kiểm tra xem bản thân có phù hợp với việc chuyển việc hay không.',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 's9-pr34-p1-s2',
              jp: 'それは、{自分|じぶん}にとって①[[{居心地|いごこち}の{悪|わる}い、{新|あたら}しい{空間|くうかん}に{身|み}を{投|とう}じてみる]]ことです。',
              vi: 'Đó là "thử dấn thân vào một không gian mới mẻ, không thoải mái đối với bản thân".',
              roleTag: 'Câu chứa phần gạch chân',
            },
          ],
        },
        {
          id: 's9-pr34-p2',
          sentences: [
            {
              id: 's9-pr34-p2-s1',
              jp: 'どんなことでもいいのです。',
              vi: 'Làm gì cũng được cả.',
              roleTag: 'Đoạn 2: Ví dụ cụ thể',
            },
            {
              id: 's9-pr34-p2-s2',
              jp: 'たとえばスポーツジムに{行|い}ったり、{興味|きょうみ}のあった{習|なら}い{事|ごと}を{始|はじ}めてみたり……。',
              vi: 'Ví dụ như đi tập gym, hay thử bắt đầu một lớp học kỹ năng/năng khiếu mà mình từng hứng thú...',
            },
            {
              id: 's9-pr34-p2-s3',
              jp: '{習|なら}い{事|ごと}など{新|あたら}しいことを{始|はじ}めるときは、{誰|だれ}でもゼロからのスタートになります。',
              vi: 'Khi bắt đầu điều gì đó mới như đi học lớp năng khiếu, ai cũng đều khởi đầu từ con số không.',
            },
            {
              id: 's9-pr34-p2-s4',
              jp: 'ですから、{友達|ともだち}と{一緒|いっしょ}にではなく、{自分一人|じぶんひとり}で{始|はじ}めてみましょう。',
              vi: 'Vì thế, đừng đi cùng bạn bè mà hãy thử tự mình bắt đầu một mình xem sao.',
            },
          ],
        },
        {
          id: 's9-pr34-p3',
          sentences: [
            {
              id: 's9-pr34-p3-s1',
              jp: '{一人|ひとり}でゼロから{始|はじ}めるとなると、いろいろな{意味|いみ}で{居心地|いごこち}の{悪|わる}い{思|おも}いをするでしょう。',
              vi: 'Khi bắt đầu một mình từ con số không, hẳn bạn sẽ có cảm giác lạc lõng, không thoải mái theo nhiều nghĩa.',
              roleTag: 'Đoạn 3: Trải nghiệm ban đầu',
            },
            {
              id: 's9-pr34-p3-s2',
              jp: 'まず、{不明|ふめい}な{点|てん}は{誰|だれ}かに{聞|き}かなければなりません。（{中略|ちゅうりゃく}）',
              vi: 'Trước hết, những điểm chưa rõ bạn buộc phải mở lời hỏi ai đó. (Lược bớt)',
            },
            {
              id: 's9-pr34-p3-s3',
              jp: 'これをストレスに{感|かん}じる{人|ひと}もいるはずです。',
              vi: 'Chắc chắn cũng có người cảm thấy căng thẳng vì chuyện này.',
            },
          ],
        },
        {
          id: 's9-pr34-p4',
          sentences: [
            {
              id: 's9-pr34-p4-s1',
              jp: '{転職|てんしょく}した{場合|ばあい}も、{一人|ひとり}で{新|あたら}しい{環境|かんきょう}に{対応|たいおう}していかなければなりません。',
              vi: 'Khi chuyển việc cũng vậy, bạn buộc phải một mình thích nghi với môi trường mới.',
              roleTag: 'Đoạn 4: Liên hệ với chuyển việc',
            },
            {
              id: 's9-pr34-p4-s2',
              jp: '{今|いま}までいた{会社|かいしゃ}とは{全|まった}く{違|ちが}う{環境|かんきょう}のもとで、たとえば「{普段|ふだん}、ランチはどこに{食|た}べに{行|い}くんですか？」といった{小|ちい}さな{日常的|にちじょうてき}なことさえも、{同僚|どうりょう}とはいえよく{知|し}らない{人|ひと}に{一|ひと}つ{一|ひと}つ{聞|き}いていかなければなりません。',
              vi: 'Trong một môi trường hoàn toàn khác với công ty cũ, ngay cả chuyện nhỏ nhặt thường ngày như "Bình thường mọi người hay đi ăn trưa ở đâu ạ?", bạn cũng phải hỏi từng chút một những người tuy là đồng nghiệp nhưng mình chưa quen biết rõ.',
            },
            {
              id: 's9-pr34-p4-s3',
              jp: '{事前|じぜん}に{習|なら}い{事|ごと}などを{一人|ひとり}で{始|はじ}めてみると、{自分|じぶん}が{新|あたら}しい{環境|かんきょう}のもとでうまく{対応|たいおう}できるかどうかがわかるのです。',
              vi: 'Nếu trước đó bạn thử tự mình bắt đầu một lớp học năng khiếu hay thứ gì đó một mình, bạn sẽ biết được liệu bản thân có thể thích nghi tốt trong môi trường mới hay không.',
              roleTag: 'Lý do kết luận (Dẫn chứng)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '下線部の言い換え',
          contentJp: '①{居心地|いごこち}の{悪|わる}い、{新|あたら}しい{空間|くうかん}に{身|み}を{投|とう}じてみる ＝ {事前|じぜん}に{習|なら}い{事|ごと}などを{一人|ひとり}で{始|はじ}めてみる。',
          contentVi: 'Diễn đạt lại: Dấn thân vào không gian mới = thử một mình bắt đầu đi tập gym, học năng khiếu từ con số 0.',
          accent: 'neutral',
        },
        {
          label: '転職との共通点（第4段落）',
          contentJp: '{転職|てんしょく}した{場合|ばあい}も、{一人|ひとり}で{新|あたら}しい{環境|かんきょう}（＝{新|あたら}しい{職場|しょくば}）に{対応|たいおう}していかなければならない。',
          contentVi: 'Điểm chung: Chuyển việc cũng là một mình bước vào môi trường mới (nơi làm việc mới).',
          accent: 'contrast',
        },
        {
          label: '理由（最終文）',
          contentJp: '{自分|じぶん}が{新|あたら}しい{環境|かんきょう}のもとでうまく{対応|たいおう}できるかどうかがわかるのです。',
          contentVi: 'Lý do: Để biết bản thân có thể thích nghi/xoay xở tốt ở nơi làm việc mới hay không.',
          accent: 'main',
        },
      ],
      summaryJp:
        '転職も一人で新しい環境に対応することなので、事前に一人で習い事などの新しい空間に身を投じてみることで、新しい職場でうまくやっていけるかどうかがわかる。',
      summaryVi:
        'Vì chuyển việc cũng là tự mình thích nghi với môi trường mới, nên việc thử dấn thân một mình vào không gian mới trước giúp ta biết liệu mình có xoay xở tốt ở chỗ làm mới hay không.',
      readingTipsVi: [
        'Phân biệt kỹ 「新しい環境（職場）」 (môi trường/nơi làm việc mới) vs 「新しい仕事の内容」 (nội dung công việc mới) ở đáp án 2 và 「今の仕事／職場」 (chỗ làm hiện tại) ở đáp án 3–4.',
      ],
      vocabNotes: [
        {
          term: '居心地が悪い',
          reading: 'いごこちがわるい',
          type: 'expression',
          meaningVi: 'cảm thấy không thoải mái, lạc lõng, gượng gạo khi ở một nơi',
        },
        {
          term: '身を投じる',
          reading: 'みをとうじる',
          type: 'expression',
          meaningVi: 'dấn thân vào, bước vào (một môi trường/lĩnh vực mới)',
        },
        {
          term: '習い事',
          reading: 'ならいごと',
          type: 'vocab',
          meaningVi: 'lớp học năng khiếu, học thêm kỹ năng (nhạc, ngoại ngữ, võ...)',
        },
        {
          term: '～とはいえ',
          type: 'grammar',
          meaningVi: 'tuy nói là ~ nhưng... (N2)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-pr34-q1',
          number: 1,
          promptJp: '{転職|てんしょく}をする{前|まえ}に①[[{居心地|いごこち}の{悪|わる}い、{新|あたら}しい{空間|くうかん}に{身|み}を{投|とう}じてみる]]のがいいのはなぜか。',
          promptVi: 'Tại sao trước khi chuyển việc lại nên ① "thử dấn thân vào một không gian mới mẻ, không thoải mái"?',
          correctKey: '1',
          evidenceSentenceIds: ['s9-pr34-p4-s1', 's9-pr34-p4-s3'],
          explanationVi:
            'Câu cuối bài nêu rõ: 「事前に習い事などを一人で始めてみると、自分が新しい環境のもとでうまく対応できるかどうかがわかるのです」 (sẽ biết được liệu bản thân có thích nghi tốt trong môi trường mới — tức nơi làm việc mới — hay không). Đáp án 1 là chính xác.',
          options: [
            {
              key: '1',
              text: '{新|あたら}しい{職場|しょくば}でうまくやっていけるかどうか、わかるから。',
              meaningVi: 'Vì sẽ biết được liệu mình có thể xoay xở tốt ở nơi làm việc mới hay không.',
              noteVi: 'Đúng: Khớp hoàn toàn với 「新しい環境のもとでうまく対応できるかどうかがわかる」.',
            },
            {
              key: '2',
              text: '{新|あたら}しい{仕事|しごと}の{内容|ないよう}に{向|む}いているかどうか、わかるから。',
              meaningVi: 'Vì sẽ biết được liệu mình có hợp với nội dung công việc mới hay không.',
              noteVi: 'Sai chi tiết: 「新しい空間」 kiểm tra khả năng thích nghi với MÔI TRƯỜNG (職場環境), không phải nội dung công việc (仕事の内容).',
            },
            {
              key: '3',
              text: '{今|いま}の{仕事|しごと}にストレスを{感|かん}じているかどうか、わかるから。',
              meaningVi: 'Vì sẽ biết được liệu mình có đang cảm thấy căng thẳng với công việc hiện tại hay không.',
              noteVi: 'Sai: Không phải kiểm tra stress của công việc hiện tại, mà thử xem có bị stress ở môi trường mới không.',
            },
            {
              key: '4',
              text: '{今|いま}の{職場|しょくば}が{本当|ほんとう}に{居心地|いごこち}が{悪|わる}いかどうか、わかるから。',
              meaningVi: 'Vì sẽ biết được liệu chỗ làm hiện tại có thật sự không thoải mái hay không.',
              noteVi: 'Sai: Đối tượng kiểm tra là khả năng thích nghi ở chỗ làm MỚI, không phải đánh giá chỗ làm cũ.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s9-pr35',
      badge: '練習 35',
      titleVi: 'Thái độ thể hiện qua giọng nói và cơn giận của người cha (声のトレーニング)',
      sourceCitation: '福島英『声のトレーニング』岩波書店',
      strategyTipJp:
        '{第|だい}2{段落|だんらく}の{文末表現|ぶんまつひょうげん}「〜のでしょう」「〜のです」が、{第|だい}1{段落|だんらく}の「{父|ちち}からひどく{怒|おこ}られました」の{理由|りゆう}を{表|あらわ}している！',
      strategyTipVi:
        'Chú ý cấu trúc 「～よりも、～に…のでしょう」「～が、父を不快にさせたのです」 ở đoạn 2 — các đuôi câu 「～のでしょう」「～のです」 giải thích trực tiếp nguyên nhân khiến người cha nổi giận.',
      keywordsJp: ['{声|こえ}', '{態度|たいど}', '{正面|しょうめん}から{向|む}き{合|あ}って{答|こた}えなかった', '{父|ちち}を{不快|ふかい}にさせた'],
      themeVi: 'Người cha nổi giận không phải vì bộ phim hay hay dở, mà vì thái độ thiếu chân thành thể hiện qua giọng nói của người con',
      paragraphs: [
        {
          id: 's9-pr35-p1',
          sentences: [
            {
              id: 's9-pr35-p1-s1',
              jp: '{私|わたし}が{子|こ}どもの{頃|ころ}、{父|ちち}に{映画|えいが}を{見|み}に{連|つ}れていってもらったときのことです。',
              vi: 'Chuyện xảy ra hồi tôi còn nhỏ, khi được bố đưa đi xem phim.',
              roleTag: 'Đoạn 1: Sự việc',
            },
            {
              id: 's9-pr35-p1-s2',
              jp: '{見終|みお}わって{父|ちち}に「どうだった？」と{聞|き}かれたのですが、ことばが{思|おも}い{浮|う}かびません。',
              vi: 'Xem xong, bố hỏi tôi "Phim thế nào con?", nhưng tôi chẳng nghĩ ra lời nào để nói.',
            },
            {
              id: 's9-pr35-p1-s3',
              jp: 'ためらった{末|すえ}、「べつに」と{答|こた}え、{父|ちち}からひどく{怒|おこ}られました。',
              vi: 'Sau một hồi ngập ngừng, tôi đáp "Bình thường thôi (chẳng có gì đặc biệt)", và bị bố mắng một trận thậm tệ.',
              roleTag: 'Sự việc được hỏi',
            },
          ],
        },
        {
          id: 's9-pr35-p2',
          sentences: [
            {
              id: 's9-pr35-p2-s1',
              jp: 'そのときは、「こんなことでなぜ？」と{思|おも}ったのですが、せっかくの{休日|きゅうじつ}にわざわざ{映画|えいが}に{連|つ}れて{行|い}って、{子|こ}どもの{喜|よろこ}んでいる{声|こえ}を{聞|き}きたかった{父|ちち}には、やるせなかったのでしょう。',
              vi: 'Lúc đó tôi đã nghĩ "Sao chỉ vì chuyện thế này mà bố lại giận?", nhưng với người bố vốn đã cất công đưa con đi xem phim vào ngày nghỉ quý giá để muốn nghe giọng nói vui mừng của con, hẳn ông đã cảm thấy hụt hẫng biết bao.',
              roleTag: 'Đoạn 2: Phân tích lý do',
            },
            {
              id: 's9-pr35-p2-s2',
              jp: '{映画|えいが}のよしあしよりも、{発|はっ}せられた{問|と}いに{正面|しょうめん}から{向|む}き{合|あ}って{答|こた}えなかった{私|わたし}の{声|こえ}にあらわれた{態度|たいど}に、{許|ゆる}しがたいものを{感|かん}じたのでしょう。',
              vi: 'Hơn cả chuyện bộ phim hay hay dở, có lẽ bố đã cảm thấy điều khó có thể chấp nhận được ở thái độ toát ra từ giọng nói của tôi — một thái độ không chịu đối diện thẳng thắn để trả lời câu hỏi được đặt ra.',
              roleTag: 'Lý do chính (Dẫn chứng)',
            },
            {
              id: 's9-pr35-p2-s3',
              jp: '{私|わたし}の{声|こえ}の{出|だ}し{方|かた}と、その{声|こえ}から{伝|つた}わったものが、{父|ちち}を{不快|ふかい}にさせたのです。',
              vi: 'Chính cách cất giọng của tôi và những gì truyền đi từ giọng nói ấy đã khiến bố khó chịu.',
              roleTag: 'Chốt lý do (〜のです)',
            },
          ],
        },
        {
          id: 's9-pr35-p3',
          sentences: [
            {
              id: 's9-pr35-p3-s1',
              jp: 'でも、もし{怒|おこ}られなかったら、{私|わたし}はそのことに{気|き}づかなかったでしょう。',
              vi: 'Nhưng nếu lúc đó không bị mắng, có lẽ tôi đã chẳng bao giờ nhận ra điều ấy.',
              roleTag: 'Đoạn 3: Bài học rút ra',
            },
            {
              id: 's9-pr35-p3-s2',
              jp: 'このとき、ほかの{人|ひと}なら、きっと{何|なに}も{言|い}わずに、ごうまんで、ぶしつけで、{無気力|むきりょく}で、いいかげんな{人間|にんげん}だと{私|わたし}を{判断|はんだん}したかもしれません。',
              vi: 'Lúc ấy, nếu là người khác, chắc hẳn họ sẽ chẳng nói gì mà ngầm đánh giá tôi là một kẻ kiêu ngạo, vô lễ, thiếu sức sống và qua loa đại khái.',
            },
            {
              id: 's9-pr35-p3-s3',
              jp: 'そして、{黙|だま}って{遠|とお}ざかっていったでしょう。',
              vi: 'Và rồi họ sẽ lặng lẽ rời xa tôi mà thôi.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '出来事（第1段落）',
          contentJp: '「べつに」と{答|こた}え、{父|ちち}からひどく{怒|おこ}られました。',
          contentVi: 'Sự việc: Trả lời "chẳng có gì đặc biệt" và bị bố mắng thậm tệ.',
          accent: 'neutral',
        },
        {
          label: '理由（第2段落：〜のでしょう・〜のです）',
          contentJp: '{映画|えいが}のよしあしよりも、{問|と}いに{正面|しょうめん}から{向|む}き{合|あ}って{答|こた}えなかった{私|わたし}の{声|こえ}にあらわれた{態度|たいど}（＝{誠実|せいじつ}さがない）が{父|ちち}を{不快|ふかい}にさせた。',
          contentVi: 'Lý do: Không phải vì phim hay hay dở, mà vì thái độ thiếu chân thành (không nghiêm túc đối diện trả lời câu hỏi) thể hiện qua giọng nói của tác giả.',
          accent: 'main',
        },
      ],
      summaryJp:
        '筆者が父に怒られた理由は、映画の感想の内容ではなく、問いに正面から向き合って答えなかった声の出し方と、その声にあらわれた不誠実な態度が父を不快にさせたからである。',
      summaryVi:
        'Lý do tác giả bị bố mắng không phải vì nội dung nhận xét về phim, mà vì cách phát ra giọng nói và thái độ thiếu chân thành, không nghiêm túc đối diện trả lời câu hỏi của bố.',
      readingTipsVi: [
        'Cấu trúc so sánh 「Aよりも、B」 (hơn cả A thì là B) giúp loại ngay đáp án 1 (「映画のよしあし」 = A không phải nguyên nhân chính).',
        'Để ý đuôi câu giải thích lý do 「～のでしょう」「～のです」 xuyên suốt đoạn 2.',
      ],
      vocabNotes: [
        {
          term: 'ためらう',
          type: 'vocab',
          meaningVi: 'do dự, ngập ngừng, chần chừ',
        },
        {
          term: 'やるせない',
          type: 'vocab',
          meaningVi: 'buồn bã, hụt hẫng, chán nản không biết giãi bày cùng ai',
        },
        {
          term: 'よしあし',
          type: 'vocab',
          meaningVi: 'tốt hay xấu, hay hay dở (善し悪し)',
        },
        {
          term: '正面から向き合う',
          reading: 'しょうめんからむきあう',
          type: 'expression',
          meaningVi: 'đối diện thẳng thắn, nghiêm túc',
        },
        {
          term: 'ごうまん（な）',
          type: 'vocab',
          meaningVi: 'kiêu ngạo, ngạo mạn (傲慢)',
        },
        {
          term: 'ぶしつけ（な）',
          type: 'vocab',
          meaningVi: 'vô lễ, thiếu phép lịch sự',
        },
        {
          term: '誠実さ',
          reading: 'せいじつさ',
          type: 'vocab',
          meaningVi: 'sự chân thành, thành thật',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-pr35-q1',
          number: 1,
          promptJp: '{筆者|ひっしゃ}が{父|ちち}に{怒|おこ}られたのはなぜか。',
          promptVi: 'Tại sao tác giả bị bố mắng?',
          correctKey: '4',
          evidenceSentenceIds: ['s9-pr35-p2-s2', 's9-pr35-p2-s3'],
          explanationVi:
            'Đoạn 2 chỉ rõ nguyên nhân bằng đuôi câu 「～のでしょう」「～のです」: không phải do phim hay hay dở, mà do thái độ không nghiêm túc đối diện trả lời câu hỏi thể hiện qua giọng nói (声にあらわれた態度). Điều này được diễn đạt lại ở đáp án 4 là 「質問に答えようとする誠実さがなかったから」.',
          options: [
            {
              key: '1',
              text: '{筆者|ひっしゃ}が、{映画|えいが}の{内容|ないよう}が{良|よ}かったと{言|い}わなかったから。',
              meaningVi: 'Vì tác giả đã không nói rằng nội dung bộ phim hay.',
              noteVi: 'Sai: Bài viết rõ 「映画のよしあしよりも」 (không phải chuyện phim hay hay dở).',
            },
            {
              key: '2',
              text: '{筆者|ひっしゃ}の{声|こえ}が{小|ちい}さくて、{父|ちち}にははっきり{聞|き}こえなかったから。',
              meaningVi: 'Vì giọng tác giả nhỏ nên bố không nghe rõ.',
              noteVi: 'Sai: Bài không hề nói giọng nhỏ không nghe rõ.',
            },
            {
              key: '3',
              text: '{筆者|ひっしゃ}がすぐに{父|ちち}の{質問|しつもん}に{答|こた}えなかったから。',
              meaningVi: 'Vì tác giả đã không trả lời câu hỏi của bố ngay lập tức.',
              noteVi: 'Sai: Nguyên nhân không phải do ngập ngừng chậm trả lời, mà do thái độ thiếu chân thành trong giọng nói.',
            },
            {
              key: '4',
              text: '{筆者|ひっしゃ}の{声|こえ}に、{質問|しつもん}に{答|こた}えようとする{誠実|せいじつ}さがなかったから。',
              meaningVi: 'Vì trong giọng nói của tác giả không có sự chân thành muốn trả lời câu hỏi.',
              noteVi: 'Đúng: Diễn đạt lại chính xác 「発せられた問いに正面から向き合って答えなかった私の声にあらわれた態度」.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s9-pr36',
      badge: '練習 36',
      titleVi: 'Điểm chung giữa học ở trường và làm việc ngoài xã hội (働くって何だ)',
      sourceCitation: '森清『働くって何だ　30のアドバイス』岩波書店',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}（{仕事|しごと}の{流|なが}れ）と{第|だい}2{段落|だんらく}（{学校|がっこう}の{勉強|べんきょう}の{流|なが}れ）の{対比|たいひ}・{共通点|きょうつうてん}を{並|なら}べて{見|み}よう！',
      strategyTipVi:
        'Bài không có từ nối lý do trực tiếp. Hãy đối chiếu song song 4 bước ở đoạn 1 (làm việc) và đoạn 2 (học ở trường): Đối tác → Quy trình → Đánh giá giữa chừng → Kết quả/Thù lao. Chính vì quy trình giống hệt nhau nên học ở trường chính là đang học cách làm việc!',
      keywordsJp: ['{仕事|しごと}', '{勉強|べんきょう}', '{共通|きょうつう}', '{手順|てじゅん}', '{評価|ひょうか}'],
      themeVi: 'Quy trình học tập ở trường và quy trình làm việc ngoài xã hội có cấu trúc giống nhau',
      paragraphs: [
        {
          id: 's9-pr36-p1',
          sentences: [
            {
              id: 's9-pr36-p1-s1',
              jp: 'どのような{仕事|しごと}でも{働|はたら}く{時|とき}に{共通|きょうつう}するのは、{相手|あいて}（{人|ひと}、{機械|きかい}など）があり、{仕事|しごと}を{進|すす}める{手段|しゅだん}に{手順|てじゅん}があり、{途中|とちゅう}でその{働|はたら}きを{評価|ひょうか}し、{最後|さいご}にその{働|はたら}きで{報酬|ほうしゅう}や{感謝|かんしゃ}の{言葉|ことば}、{態度|たいど}を{受|う}け{取|と}るということだ。',
              vi: 'Điểm chung khi làm bất kỳ công việc nào là: đều có đối tác (con người, máy móc...), có trình tự các bước trong phương pháp tiến hành công việc, có sự đánh giá quá trình làm việc giữa chừng, và cuối cùng là nhận được thù lao, lời cảm ơn hoặc thái độ ghi nhận cho công sức đó.',
              roleTag: 'Đoạn 1: Quy trình làm việc (Dẫn chứng)',
            },
            {
              id: 's9-pr36-p1-s2',
              jp: '{確|たし}かに{仕事|しごと}はさまざまだし、その{働|はたら}きも{仕事|しごと}によって{違|ちが}いがあるように{思|おも}われるけれども、その{基|もとい}となることを{探|さぐ}ってみると、{共通|きょうつう}していることが{多|おお}い。',
              vi: 'Quả thật công việc có muôn hình vạn trạng và cách làm việc cũng có vẻ khác nhau tùy nghề, nhưng nếu truy tìm nền tảng cốt lõi thì lại có rất nhiều điểm chung.',
            },
          ],
        },
        {
          id: 's9-pr36-p2',
          sentences: [
            {
              id: 's9-pr36-p2-s1',
              jp: '{君|きみ}たちの{勉強|べんきょう}にしても、ほとんど{同|おな}じではないか。',
              vi: 'Ngay cả chuyện học hành của các bạn cũng gần như giống hệt như vậy, phải không nào?',
              roleTag: 'Đoạn 2: So sánh với việc học (Dẫn chứng)',
            },
            {
              id: 's9-pr36-p2-s2',
              jp: '{先生|せんせい}などの{相手|あいて}がいて{勉強|べんきょう}が{始|はじ}まり、{勉強|べんきょう}には{手順|てじゅん}があってうまくその{手順|てじゅん}を{覚|おぼ}えて{従|したが}うと{効率|こうりつ}のいい{勉強|べんきょう}ができる。',
              vi: 'Việc học bắt đầu khi có đối tác như thầy cô, việc học cũng có trình tự và nếu ghi nhớ, tuân theo trình tự đó tốt thì sẽ học hiệu quả.',
            },
            {
              id: 's9-pr36-p2-s3',
              jp: '{勉強|べんきょう}の{途中|とちゅう}で{自分|じぶん}で、あるいは{先生|せんせい}に、その{途中経過|とちゅうけいか}をチェックしてもらう。',
              vi: 'Trong quá trình học, bản thân tự kiểm tra hoặc nhờ thầy cô kiểm tra tiến độ giữa chừng.',
            },
            {
              id: 's9-pr36-p2-s4',
              jp: 'すると、それからの{勉強|べんきょう}がうまくできていい{成績|せいせき}がとれる。',
              vi: 'Khi đó, việc học sau này sẽ suôn sẻ và đạt được thành tích tốt.',
            },
            {
              id: 's9-pr36-p2-s5',
              jp: 'こう{考|かんが}えると、つまりは①[[{学校|がっこう}で{勉強|べんきょう}していることが{会社|かいしゃ}や{社会|しゃかい}で{働|はたら}くことを{勉強|べんきょう}していることになる]]のだと{分|わ}かるだろう。（{中略|ちゅうりゃく}）',
              vi: 'Nghĩ như vậy, hẳn các bạn sẽ hiểu rằng tóm lại "việc học ở trường chính là đang học cách làm việc ở công ty và ngoài xã hội". (Lược bớt)',
              roleTag: 'Câu chứa phần gạch chân',
            },
            {
              id: 's9-pr36-p2-s6',
              jp: '{会社|かいしゃ}で{君|きみ}たちが{必要|ひつよう}とする{力|ちから}は、どれだけものを{知|し}っているかだけでなく、どのようにして{問題|もんだい}を{発見|はっけん}し、その{発見|はっけん}から{得|え}た{課題|かだい}をどう{解|と}きほぐす{手段|しゅだん}を{持|も}ち、{努力|どりょく}を{重|かさ}ねて{新|あたら}しいものを{作|つく}ったり、{驚|おどろ}くような{感動|かんどう}を{与|あた}えたりできるかなのだ。',
              vi: 'Năng lực mà các bạn cần ở công ty không chỉ là biết được bao nhiêu kiến thức, mà là cách phát hiện vấn đề, sở hữu phương pháp tháo gỡ những bài toán rút ra từ phát hiện đó, và nỗ lực không ngừng để tạo ra cái mới hay mang lại sự cảm động bất ngờ.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '仕事の流れ（第1段落）',
          contentJp: '{相手|あいて} → {手順|てじゅん} → {途中|とちゅう}の{評価|ひょうか} → {最後|さいご}に{報酬|ほうしゅう}・{感謝|かんしゃ}',
          contentVi: 'Làm việc: Có đối tác → Quy trình → Đánh giá giữa chừng → Nhận thù lao, lời cảm ơn.',
          accent: 'neutral',
        },
        {
          label: '勉強の流れ（第2段落）',
          contentJp: '{先生|せんせい}（{相手|あいて}） → {勉強|べんきょう}の{手順|てじゅん} → {途中経過|とちゅうけいか}のチェック（{評価|ひょうか}） → いい{成績|せいせき}',
          contentVi: 'Học tập: Có thầy cô → Quy trình học → Kiểm tra tiến độ → Đạt thành tích tốt.',
          accent: 'contrast',
        },
        {
          label: '結論（こう考えると、つまりは）',
          contentJp: '{仕事|しごと}と{勉強|べんきょう}は{流|なが}れ・やりかたが{共通|きょうつう}している → ①{学校|がっこう}での{勉強|べんきょう}＝{働|はたら}くことの{勉強|べんきょう}。',
          contentVi: 'Kết luận: Vì dòng chảy/cách thức của việc học ở trường và làm việc ngoài xã hội hoàn toàn tương đồng nhau.',
          accent: 'main',
        },
      ],
      summaryJp:
        '仕事も学校の勉強も「相手があり、手順があり、途中で評価があり、最後に結果を受け取る」という流れが共通しているため、学校で勉強することは社会で働くことを勉強することになる。',
      summaryVi:
        'Cả công việc lẫn việc học ở trường đều có chung một quy trình (có đối tác, có trình tự, có đánh giá giữa chừng và nhận kết quả cuối cùng), nên học ở trường cũng chính là học cách làm việc.',
      readingTipsVi: [
        'Cụm 「こう考えると、つまりは」 (nghĩ như vậy, tóm lại là) báo hiệu phần gạch chân là kết luận tổng hợp từ toàn bộ phần so sánh quy trình ở trước đó!',
      ],
      vocabNotes: [
        {
          term: '手順',
          reading: 'てじゅん',
          type: 'vocab',
          meaningVi: 'trình tự, quy trình các bước thực hiện',
        },
        {
          term: '報酬',
          reading: 'ほうしゅう',
          type: 'vocab',
          meaningVi: 'thù lao, tiền công, phần thưởng',
        },
        {
          term: '基（もとい）',
          reading: 'もとい',
          type: 'vocab',
          meaningVi: 'nền tảng, cơ sở, gốc rễ',
        },
        {
          term: '途中経過',
          reading: 'とちゅうけいか',
          type: 'vocab',
          meaningVi: 'tiến độ / diễn biến giữa chừng',
        },
        {
          term: '解きほぐす',
          reading: 'ときほぐす',
          type: 'vocab',
          meaningVi: 'tháo gỡ, giải quyết từng nút thắt (vấn đề)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-pr36-q1',
          number: 1,
          promptJp: '①[[{学校|がっこう}で{勉強|べんきょう}していることが{会社|かいしゃ}や{社会|しゃかい}で{働|はたら}くことを{勉強|べんきょう}していることになる]]のはなぜか。',
          promptVi: 'Tại sao ① "việc học ở trường lại trở thành học cách làm việc ở công ty và ngoài xã hội"?',
          correctKey: '2',
          evidenceSentenceIds: ['s9-pr36-p1-s1', 's9-pr36-p2-s1', 's9-pr36-p2-s2', 's9-pr36-p2-s3'],
          explanationVi:
            'Đoạn 1 và đoạn 2 đặt song song quy trình làm việc và quy trình học tập (đối tác → trình tự → đánh giá giữa chừng → kết quả) và nhấn mạnh 「ほとんど同じではないか」 (gần như giống hệt nhau). Do đó đáp án 2 là chính xác.',
          options: [
            {
              key: '1',
              text: '{学校|がっこう}で{勉強|べんきょう}した{知識|ちしき}が、{社会人|しゃかいじん}になった{時|とき}に{役|やく}に{立|た}つから。',
              meaningVi: 'Vì kiến thức học ở trường sẽ có ích khi trở thành người đi làm.',
              noteVi: 'Sai: Câu cuối nói rõ không chỉ là chuyện kiến thức (どれだけものを知っているかだけでなく), và trọng tâm phần trước là sự giống nhau về QUY TRÌNH.',
            },
            {
              key: '2',
              text: '{学校|がっこう}で{行|おこな}う{勉強|べんきょう}の{流|なが}れは、{働|はたら}く{時|とき}のやりかたと{共通|きょうつう}するから。',
              meaningVi: 'Vì quy trình học tập ở trường có điểm chung với cách thức khi làm việc.',
              noteVi: 'Đúng: Tóm gọn chính xác sự tương đồng về 4 bước giữa đoạn 1 và đoạn 2.',
            },
            {
              key: '3',
              text: '{学校|がっこう}の{勉強|べんきょう}でしてきた{努力|どりょく}は、{働|はたら}く{時|とき}にも{必要|ひつよう}であるから。',
              meaningVi: 'Vì sự nỗ lực trong việc học ở trường cũng cần thiết khi đi làm.',
              noteVi: 'Sai: Trọng tâm của câu 「こう考えると」 là sự giống nhau về trình tự/quy trình, không phải chữ "nỗ lực".',
            },
            {
              key: '4',
              text: '{学校|がっこう}でとった{成績|せいせき}が、{就職|しゅうしょく}をする{時|とき}にチェックされるから。',
              meaningVi: 'Vì thành tích ở trường sẽ bị kiểm tra khi xin việc.',
              noteVi: 'Sai: Bài không hề đề cập đến việc thành tích bị kiểm tra khi xin việc.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s9-pr37',
      badge: '練習 37',
      titleVi: 'Tâm lý đằng sau hành vi phân biệt đối xử (差別と劣等感)',
      sourceCitation: '松田道雄『私は女性にしか期待しない』岩波書店',
      strategyTipJp:
        '{第|だい}2{段落|だんらく}「{強|つよ}いものの{仲間|なかま}に{入|はい}って、『{劣|おと}った{人間|にんげん}』をばかにするとき…{劣等感|れっとうかん}から{解放|かいほう}されます」と{第|だい}3{段落|だんらく}の{対比|たいひ}をつなげて{読|よ}もう！',
      strategyTipVi:
        'Ghép ý đoạn 2 (gia nhập nhóm kẻ mạnh để chế giễu "kẻ kém cỏi" → được giải thoát khỏi mặc cảm tự ti) với đoạn 3 (không phải người bị phân biệt kém cỏi mà chính người đi phân biệt có mặc cảm kém cỏi muốn quên đi).',
      keywordsJp: ['{劣等感|れっとうかん}', '{強|つよ}いものの{仲間|なかま}', '{差別|さべつ}', '{解放|かいほう}される'],
      themeVi: 'Con người phân biệt đối xử người khác để quên đi mặc cảm tự ti của chính bản thân mình',
      paragraphs: [
        {
          id: 's9-pr37-p1',
          sentences: [
            {
              id: 's9-pr37-p1-s1',
              jp: '{非|ひ}の{打|う}ちどころのない{人間|にんげん}は、いません。',
              vi: 'Không có ai là con người hoàn hảo không tì vết cả.',
              roleTag: 'Đoạn 1: Tiền đề',
            },
            {
              id: 's9-pr37-p1-s2',
              jp: '{誰|だれ}でも、どこか{欠|か}けています。',
              vi: 'Ai cũng có chỗ khiếm khuyết nào đó.',
            },
            {
              id: 's9-pr37-p1-s3',
              jp: '{欠|か}けているところだけみつめると、{自分|じぶん}はダメ{人間|にんげん}だと{思|おも}えてきます。',
              vi: 'Nếu chỉ nhìn chằm chằm vào chỗ khiếm khuyết, ta sẽ thấy mình là kẻ vô dụng.',
            },
            {
              id: 's9-pr37-p1-s4',
              jp: '{劣等感|れっとうかん}ともいいます。',
              vi: 'Người ta còn gọi đó là mặc cảm tự ti.',
            },
          ],
        },
        {
          id: 's9-pr37-p2',
          sentences: [
            {
              id: 's9-pr37-p2-s1',
              jp: '{劣等感|れっとうかん}を{忘|わす}れるときがあります。',
              vi: 'Có những lúc người ta quên đi được mặc cảm tự ti.',
              roleTag: 'Đoạn 2: Cơ chế tâm lý (Dẫn chứng)',
            },
            {
              id: 's9-pr37-p2-s2',
              jp: 'それは{強|つよ}いものの{仲間|なかま}に{入|はい}って、「{劣|おと}った{人間|にんげん}」をばかにするときです。',
              vi: 'Đó là khi gia nhập vào nhóm của những kẻ mạnh rồi chế giễu những "kẻ kém cỏi".',
            },
            {
              id: 's9-pr37-p2-s3',
              jp: 'ほんとうは{強|つよ}くないのに、{生|う}まれつき{強|つよ}いものの{仲間|なかま}であるような{気|き}になって、{劣等感|れっとうかん}から{解放|かいほう}されます。',
              vi: 'Dù thực ra chẳng hề mạnh mẽ, nhưng họ lại có cảm giác như mình bẩm sinh thuộc về phe kẻ mạnh, và nhờ thế được giải thoát khỏi mặc cảm tự ti.',
              roleTag: 'Giải thoát khỏi tự ti (Dẫn chứng)',
            },
          ],
        },
        {
          id: 's9-pr37-p3',
          sentences: [
            {
              id: 's9-pr37-p3-s1',
              jp: '{差別|さべつ}されるものに、{劣|おと}ったところがあるのでなく、{差別|さべつ}するほうに、どこか{劣|おと}ったところがあるのです。',
              vi: 'Không phải phía bị phân biệt đối xử có điểm kém cỏi, mà chính phía đi phân biệt đối xử mới có chỗ nào đó kém cỏi.',
              roleTag: 'Đoạn 3: Bản chất sự phân biệt (Dẫn chứng)',
            },
            {
              id: 's9-pr37-p3-s2',
              jp: '{劣|おと}ったところを{忘|わす}れるために、{自分|じぶん}たちは{強|つよ}い{仲間|なかま}だという、つくり{話|ばなし}をかんがえだします。',
              vi: 'Để quên đi chỗ kém cỏi của mình, họ bịa ra câu chuyện hoang đường rằng bản thân mình thuộc nhóm kẻ mạnh.',
            },
            {
              id: 's9-pr37-p3-s3',
              jp: '{自分|じぶん}たちは{正常|せいじょう}の{人間|にんげん}だが、{相手|あいて}はきずものだときめつけることもあります。',
              vi: 'Họ cũng có khi mặc định rằng mình là người bình thường còn đối phương là kẻ có khiếm khuyết.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（劣等感）',
          contentJp: '{誰|だれ}でもどこか{欠|か}けており、そこをみつめると{劣等感|れっとうかん}を{抱|いだ}く。',
          contentVi: 'Ai cũng có khiếm khuyết và dễ mang mặc cảm tự ti.',
          accent: 'neutral',
        },
        {
          label: '第2・3段落（差別の理由）',
          contentJp: '{差別|さべつ}するほうに{劣等感|れっとうかん}がある → {強|つよ}いものの{仲間|なかま}に{入|はい}って{差別|さべつ}することで、{自分|じぶん}の{劣等感|れっとうかん}から{解放|かいほう}される。',
          contentVi: 'Lý do phân biệt đối xử: Gia nhập phe kẻ mạnh để hạ thấp/phân biệt người khác giúp họ quên đi và được giải thoát khỏi mặc cảm tự ti của chính mình.',
          accent: 'main',
        },
      ],
      summaryJp:
        '人が差別をするのは、差別される側が劣っているからではなく、差別する側が自分の劣等感を忘れ、強いものの仲間に入って差別をすることで劣等感から解放されるためである。',
      summaryVi:
        'Lý do con người phân biệt đối xử không phải vì đối phương kém cỏi, mà vì bản thân họ mang mặc cảm tự ti và việc gia nhập phe kẻ mạnh để phân biệt người khác giúp họ được giải thoát khỏi mặc cảm ấy.',
      readingTipsVi: [
        'Cẩn thận bẫy cực tinh vi ở đáp án 2: đáp án 2 nói 「相手の劣ったところを見ることで」 (nhìn vào điểm kém cỏi của đối phương), nhưng đoạn 3 khẳng định 「差別されるものに、劣ったところがあるのでなく」 (KHÔNG phải đối phương có điểm kém cỏi)!',
      ],
      vocabNotes: [
        {
          term: '非の打ちどころのない',
          reading: 'ひのうちどころのない',
          type: 'expression',
          meaningVi: 'hoàn hảo không chê vào đâu được (chú thích 1: 全く欠点のない)',
        },
        {
          term: '劣等感',
          reading: 'れっとうかん',
          type: 'vocab',
          meaningVi: 'mặc cảm tự ti',
        },
        {
          term: '劣る',
          reading: 'おとる',
          type: 'vocab',
          meaningVi: 'kém hơn, thua kém',
        },
        {
          term: 'つくり話',
          reading: 'つくりばなし',
          type: 'vocab',
          meaningVi: 'chuyện bịa đặt, chuyện hoang đường',
        },
        {
          term: 'きめつける',
          type: 'vocab',
          meaningVi: 'quy chụp, áp đặt suy nghĩ chủ quan (決めつける)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-pr37-q1',
          number: 1,
          promptJp: '{筆者|ひっしゃ}は{人|ひと}が{差別|さべつ}をするのはなぜだと{考|かんが}えているか。',
          promptVi: 'Tác giả cho rằng tại sao con người lại phân biệt đối xử?',
          correctKey: '4',
          evidenceSentenceIds: ['s9-pr37-p2-s2', 's9-pr37-p2-s3', 's9-pr37-p3-s1', 's9-pr37-p3-s2'],
          explanationVi:
            'Đoạn 2 và đoạn 3 giải thích: người đi phân biệt thực ra có mặc cảm tự ti, họ gia nhập vào phe kẻ mạnh (強いものの仲間に入って) rồi phân biệt/chế giễu người khác để quên đi và được giải thoát khỏi mặc cảm tự ti (劣等感から解放されます). Đáp án 4 là chính xác.',
          options: [
            {
              key: '1',
              text: '{相手|あいて}がつくり{話|ばなし}をして、{自分|じぶん}たちの{仲間|なかま}が{劣|おと}っているとばかにするから。',
              meaningVi: 'Vì đối phương bịa chuyện và chế giễu nhóm của mình kém cỏi.',
              noteVi: 'Sai ngược chủ thể: Chính phía đi phân biệt mới là bên bịa chuyện.',
            },
            {
              key: '2',
              text: '{相手|あいて}の{劣|おと}ったところを{見|み}ることで、{自分|じぶん}の{劣|おと}ったところを{忘|わす}れられるから。',
              meaningVi: 'Vì nhìn vào chỗ kém cỏi của đối phương giúp quên đi chỗ kém cỏi của bản thân.',
              noteVi: 'Sai bẫy: Đoạn 3 phủ định rõ 「差別されるものに、劣ったところがあるのでなく」 (đối phương KHÔNG hề kém cỏi).',
            },
            {
              key: '3',
              text: '{差別|さべつ}される{人|ひと}たちは{劣|おと}っていて、{正常|せいじょう}ではないとみんながかんがえているから。',
              meaningVi: 'Vì tất cả mọi người đều nghĩ những người bị phân biệt là kém cỏi và không bình thường.',
              noteVi: 'Sai: Không phải "tất cả mọi người (みんな)" mà chỉ phía đi phân biệt tự quy chụp.',
            },
            {
              key: '4',
              text: '{強|つよ}いものの{仲間|なかま}に{入|はい}って{差別|さべつ}をすると、{自分|じぶん}の{劣等感|れっとうかん}から{解放|かいほう}されるから。',
              meaningVi: 'Vì khi gia nhập phe kẻ mạnh và phân biệt đối xử, họ được giải thoát khỏi mặc cảm tự ti của bản thân.',
              noteVi: 'Đúng: Khớp chính xác với đoạn 2 và đoạn 3.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p1-s9-pr38',
      badge: '練習 38',
      titleVi: 'Răng giả, hôn nhân và tư duy thích nghi (街場のメディア論)',
      sourceCitation: '内田樹『街場のメディア論』光文社',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}の「〜からではないんです。マインドセットの{問題|もんだい}なんです」と、{第|だい}2{段落|だんらく}の{対比|たいひ}（「{合|あ}わない{人|ひと}」↔「{合|あ}う{人|ひと}」）に{注目|ちゅうもく}しよう！',
      strategyTipVi:
        'Đoạn 1 chỉ ra nguyên nhân nằm ở 「マインドセット」 (tư duy/tâm thế). Dù không biết từ này, đoạn 2 sẽ đối chiếu rất rõ 2 kiểu người bằng 「それに対して」: người không hợp vs người hợp răng giả ngay lần đầu.',
      keywordsJp: ['{入|い}れ{歯|ば}', 'マインドセット', '{合|あ}わない{人|ひと} ↔ {合|あ}う{人|ひと}', '{工夫|くふう}する'],
      themeVi: 'Người hợp răng giả (cũng như hợp hôn nhân, công việc) là người chấp nhận điều kiện hiện có và tự nỗ lực thích nghi',
      paragraphs: [
        {
          id: 's9-pr38-p1',
          sentences: [
            {
              id: 's9-pr38-p1-s1',
              jp: '{結婚|けっこん}は{入|い}れ{歯|ば}と{同|おな}じである、という{話|はなし}があります。',
              vi: 'Có câu chuyện ví von rằng hôn nhân cũng giống như răng giả vậy.',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 's9-pr38-p1-s2',
              jp: 'これは{歯科医|しかい}の{人|ひと}に{聞|き}いた{話|はなし}ですけれど、{世|よ}の{中|なか}には「{入|い}れ{歯|ば}が{合|あ}う{人|ひと}」と「{合|あ}わない{人|ひと}」がいる。',
              vi: 'Đây là chuyện tôi nghe được từ một nha sĩ: trên đời này có "người hợp răng giả" và "người không hợp răng giả".',
            },
            {
              id: 's9-pr38-p1-s3',
              jp: '{合|あ}う{人|ひと}は{作|つく}った{入|い}れ{歯|ば}が{一発|いっぱつ}で{合|あ}う。',
              vi: 'Người hợp thì răng giả vừa làm xong đã khớp ngay trong một phát.',
            },
            {
              id: 's9-pr38-p1-s4',
              jp: '{合|あ}わない{人|ひと}はいくら{作|つく}り{直|なお}しても{合|あ}わない。',
              vi: 'Còn người không hợp thì dù có làm đi làm lại bao nhiêu lần cũng không khớp.',
            },
            {
              id: 's9-pr38-p1-s5',
              jp: '{別|べつ}に{口蓋|こうがい}の{形状|けいじょう}に{違|ちが}いがあるからではないんです。',
              vi: 'Chẳng phải vì hình dáng vòm miệng của họ có sự khác biệt gì đâu.',
              roleTag: 'Phủ định nguyên nhân sai',
            },
            {
              id: 's9-pr38-p1-s6',
              jp: 'マインドセットの{問題|もんだい}なんです。',
              vi: 'Mà đó là vấn đề về tư duy (mindset).',
              roleTag: 'Nêu nguyên nhân (〜んです)',
            },
          ],
        },
        {
          id: 's9-pr38-p2',
          sentences: [
            {
              id: 's9-pr38-p2-s1',
              jp: '{自分|じぶん}のもともとの{歯|は}があったときの{感覚|かんかく}が「{自然|しぜん}」で、それと{違|ちが}うのは{全部|ぜんぶ}「{不自然|ふしぜん}」だから{厭|いや}だと{思|おも}っている{人|ひと}と、{歯|は}が{抜|ぬ}けちゃった{以上|いじょう}、{歯|は}があったときのことは{忘|わす}れて、とりあえずご{飯|はん}を{食|た}べられれば、{多少|たしょう}の{違和感|いわかん}は{許容範囲内|きょようはんいない}、という{人|ひと}の{違|ちが}いです。',
              vi: 'Đó là sự khác biệt giữa người nghĩ rằng cảm giác khi còn răng thật mới là "tự nhiên" còn mọi thứ khác đi đều "thiếu tự nhiên" nên ghét bỏ, với người nghĩ rằng một khi răng đã rụng rồi thì hãy quên chuyện hồi còn răng đi, trước mắt cứ ăn cơm được là ổn, chút cảm giác cộm vướng vẫn nằm trong phạm vi chấp nhận được.',
              roleTag: 'Đoạn 2: Đối chiếu 2 tư duy (Dẫn chứng)',
            },
            {
              id: 's9-pr38-p2-s2',
              jp: '{自分|じぶん}の{口|くち}に{合|あ}うように{入|い}れ{歯|ば}を{作|つく}り{替|か}えようとする{人間|にんげん}はたぶん{永遠|えいえん}に「ジャストフィットする{入|い}れ{歯|ば}」に{会|あ}うことができないで、{歯科医|しかい}を{転々|てんてん}とする。',
              vi: 'Kiểu người cứ cố đòi làm lại răng giả cho vừa in miệng mình có lẽ sẽ vĩnh viễn không bao giờ tìm được "chiếc răng giả vừa khít hoàn hảo", mà cứ đi hết nha sĩ này đến nha sĩ khác.',
            },
            {
              id: 's9-pr38-p2-s3',
              jp: 'それに{対|たい}して、「{与|あた}えられた{入|い}れ{歯|ば}」をとりあえずの{与件|よけん}として{受|う}け{容|い}れ、{与|あた}えられた{条件|じょうけん}のもとで{最高|さいこう}のパフォーマンスを{発揮|はっき}するように{自分|じぶん}の{口腔中|こうくうちゅう}の{筋肉|きんにく}や{関節|かんせつ}の{使|つか}い{方|かた}を{工夫|くふう}する{人|ひと}は、そこそこの{入|い}れ{歯|ば}を{入|い}れてもらったら、「ああ、これでいいです。あとは{自分|じぶん}でなんとかしますから」ということになる。',
              vi: 'Trái lại, người chấp nhận "chiếc răng giả được trao cho" như một điều kiện sẵn có, rồi tự tìm cách điều chỉnh cách dùng cơ và khớp trong khoang miệng mình sao cho phát huy hiệu quả tối đa dưới điều kiện đó, thì chỉ cần được lắp một bộ răng giả tương đối ổn là họ sẽ nói: "À, thế này được rồi. Phần còn lại tôi sẽ tự xoay xở".',
              roleTag: 'Người hợp răng giả (Dẫn chứng)',
            },
            {
              id: 's9-pr38-p2-s4',
              jp: 'そして、ほんとうにそれでなんとかなっちゃうんです。',
              vi: 'Và thế là thực sự họ xoay xở ổn thỏa được thật.',
            },
          ],
        },
        {
          id: 's9-pr38-p3',
          sentences: [
            {
              id: 's9-pr38-p3-s1',
              jp: 'このマインドセットは{結婚|けっこん}でも、{就職|しゅうしょく}でも、どんな{場合|ばあい}でも{同|おな}じだと{僕|ぼく}は{思|おも}います。',
              vi: 'Tôi nghĩ tư duy này dù là trong hôn nhân, xin việc hay bất cứ hoàn cảnh nào cũng đều giống nhau cả.',
              roleTag: 'Đoạn 3: Mở rộng kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '理由の提示（第1段落）',
          contentJp: '{口蓋|こうがい}の{形状|けいじょう}の{違|ちが}いではない → マインドセットの{問題|もんだい}なんです。',
          contentVi: 'Không phải do cấu tạo miệng khác nhau, mà do tư duy (mindset).',
          accent: 'neutral',
        },
        {
          label: '対比：合わない人',
          contentJp: 'もともとの{歯|は}の{感覚|かんかく}にこだわり、{入|い}れ{歯|ば}を{作|つく}り{替|か}えようとして{歯科医|しかい}を{転々|てんてん}とする。',
          contentVi: 'Người không hợp: Khăng khăng giữ cảm giác răng cũ, đòi sửa lại răng giả mãi không vừa.',
          accent: 'contrast',
        },
        {
          label: '対比：合う人（それに対して）',
          contentJp: '{歯|は}があったときのことは{忘|わす}れ、{与|あた}えられた{入|い}れ{歯|ば}を{受|う}け{容|い}れて{自分|じぶん}の{口|くち}の{使|つか}い{方|かた}を{工夫|くふう}する。',
          contentVi: 'Người hợp ngay lần đầu: Quên cảm giác khi còn răng thật, chấp nhận răng giả và tự tìm cách điều chỉnh cơ miệng để ăn được.',
          accent: 'main',
        },
      ],
      summaryJp:
        '入れ歯が一発で合う人は、もともとの歯があったときの感覚を忘れ、与えられた入れ歯を受け入れて食べられるように自分で口の使い方などを工夫するマインドセットを持っているからである。',
      summaryVi:
        'Người vừa lắp răng giả đã hợp ngay là vì họ quên đi cảm giác lúc còn răng thật, chấp nhận bộ răng giả hiện có và tự tìm cách điều chỉnh cách dùng miệng để ăn uống được.',
      readingTipsVi: [
        'Cẩn thận bẫy ở đáp án 2: không phải tự sửa lại cái RĂNG GIẢ (入れ歯を直す), mà là tự điều chỉnh CÁCH DÙNG CƠ VÀ KHỚP MIỆNG của bản thân (口腔中の筋肉や関節の使い方を工夫する)!',
      ],
      vocabNotes: [
        {
          term: '入れ歯',
          reading: 'いれば',
          type: 'vocab',
          meaningVi: 'răng giả (chú thích 1: 抜けた歯の代わりに入れる人工の歯)',
        },
        {
          term: '一発で',
          reading: 'いっぱつで',
          type: 'expression',
          meaningVi: 'ngay trong một lần duy nhất, trúng phóc ngay lần đầu',
        },
        {
          term: '違和感',
          reading: 'いわかん',
          type: 'vocab',
          meaningVi: 'cảm giác cộm vướng, không tự nhiên, khác lạ',
        },
        {
          term: '許容範囲内',
          reading: 'きょようはんいない',
          type: 'vocab',
          meaningVi: 'nằm trong phạm vi có thể chấp nhận được',
        },
        {
          term: '転々とする',
          reading: 'てんてんとする',
          type: 'vocab',
          meaningVi: 'chuyển hết nơi này sang nơi khác liên tục',
        },
        {
          term: '与件',
          reading: 'よけん',
          type: 'vocab',
          meaningVi: 'điều kiện cho sẵn, dữ kiện đầu vào',
        },
      ],
      questions: [
        {
          id: 'dokkai-p1-s9-pr38-q1',
          number: 1,
          promptJp: '「{入|い}れ{歯|ば}が{合|あ}う{人|ひと}」は、なぜ{一発|いっぱつ}で{合|あ}うのか。',
          promptVi: 'Tại sao "người hợp răng giả" lại hợp ngay từ lần đầu?',
          correctKey: '3',
          evidenceSentenceIds: ['s9-pr38-p2-s1', 's9-pr38-p2-s3'],
          explanationVi:
            'Đoạn 2 giải thích rõ tư duy của người hợp răng giả: 「歯があったときのことは忘れて、とりあえずご飯を食べられれば」 (quên chuyện hồi còn răng đi) và 「自分の口腔中の筋肉や関節の使い方を工夫する」 (tự xoay xở, điều chỉnh để ăn được bằng bộ răng giả đó). Đáp án 3 khớp hoàn toàn.',
          options: [
            {
              key: '1',
              text: '{入|い}れ{歯|ば}が{合|あ}う{人|ひと}の{口|くち}の{中|なか}の{形|かたち}が{特別|とくべつ}な{形|かたち}ではなかったから。',
              meaningVi: 'Vì hình dáng trong miệng của người hợp răng giả không phải hình dáng đặc biệt.',
              noteVi: 'Sai: Đoạn 1 bác bỏ thẳng 「別に口蓋の形状に違いがあるからではないんです」.',
            },
            {
              key: '2',
              text: '{自分|じぶん}で{工夫|くふう}して、{自分|じぶん}の{口|くち}に{合|あ}う{形|かたち}になるように{入|い}れ{歯|ば}を{直|なお}すから。',
              meaningVi: 'Vì họ tự tìm cách chỉnh sửa lại chiếc răng giả cho vừa hình dáng miệng mình.',
              noteVi: 'Sai chi tiết: Họ điều chỉnh cơ và khớp miệng của mình, KHÔNG phải tự sửa cái răng giả.',
            },
            {
              key: '3',
              text: '{歯|は}があったときの{感覚|かんかく}は{忘|わす}れ、その{入|い}れ{歯|ば}で{食|た}べられるよう{工夫|くふう}するから。',
              meaningVi: 'Vì họ quên đi cảm giác lúc còn răng thật và tự xoay xở để ăn được bằng bộ răng giả đó.',
              noteVi: 'Đúng: Khớp chính xác cả 2 ý ở đoạn 2.',
            },
            {
              key: '4',
              text: '{自分|じぶん}にぴったり{合|あ}う{入|い}れ{歯|ば}を{作|つく}れる{歯科医|しかい}に{出会|であ}うことができたから。',
              meaningVi: 'Vì họ gặp được nha sĩ có thể làm bộ răng giả vừa khít với mình.',
              noteVi: 'Sai: Bài không hề nói là do gặp được nha sĩ giỏi.',
            },
          ],
        },
      ],
    },
  ],
};
