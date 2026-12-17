import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouPart03L0106: QuizUnit = {
  id: 'shinkanzen-bunpou-part-03-l01-06',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}3{部|ぶ} {文章|ぶんしょう}の{文法|ぶんぽう} {第|だい}1〜6{課|か} — {練習|れんしゅう}',
  titleVi: 'Phần 3: Ngữ pháp văn bản — Bài 1–6 (Bài tập thực hành)',
  subtitle:
    '163 câu luyện tập ngữ pháp văn bản (Bài 1–6): Hô ứng đầu–cuối câu, Thì (時制), Câu điều kiện, Tự/Tha động từ & Bị động/Cho nhận, ～てくる／～ていく, Bị động/Sai khiến/Sai khiến bị động',
  sourcePages:
    'Sách tr. 152, 156–157, 160, 163–164, 167–168, 171–172 · Đáp án tr. 226–227',
  sections: [
    // =========================================================================
    // 第1課 始めと終わりが正しく対応した文 (Bài 1: Câu có phần đầu và cuối tương ứng đúng)
    // =========================================================================
    {
      id: 'skb-p3-l01-s1',
      code: '1課 練習1',
      instructionJp:
        '【{第|だい}1{課|か} {練習|れんしゅう}1】どちらか{適当|てきとう}な{方|ほう}を{選|えら}びなさい。',
      instructionVi:
        'Bài 1 — Luyện tập 1: Chọn vế kết thúc phù hợp với phần mở đầu (chủ ngữ / phó từ / cấu trúc hô ứng).',
      focusTag: '1課: Hô ứng đầu–cuối câu',
      questions: [
        {
          id: 'skb-p3-l01-1-1',
          number: 1,
          prompt: '{今|いま}、{一番|いちばん}{楽|たの}しみなのは、(___)',
          translationVi:
            'Điều tôi mong chờ nhất hiện tại là việc giao lưu với những người đến từ khắp nơi trên thế giới tại bữa tiệc tuần tới.',
          correctKey: 'b',
          grammarPoint: '～のは ～ことだ / ～の(だ)',
          explanationVi:
            'Chủ ngữ là danh từ hóa 「楽しみなのは」 (điều mong chờ là...), nên vị ngữ phải là danh từ hoặc cụm danh từ hóa 「～ことだ」 để tương ứng 「A là B」. 「～たい」 (muốn làm...) không tương ứng với 「～のは」.',
          options: [
            {
              key: 'a',
              text: '{富士山|ふじさん}に{登|のぼ}って{頂上|ちょうじょう}から{日|ひ}の{出|で}を{見|み}たい。',
              noteVi: 'Sai: Kết thúc bằng 「～たい」 (mong muốn của người nói), không khớp với chủ ngữ danh từ hóa 「～のは」.',
            },
            {
              key: 'b',
              text: '{来週|らいしゅう}のパーティーで{世界|せかい}の{各地|かくち}から{来|き}た{人|ひと}たちと{交流|こうりゅう}することだ。',
              noteVi: 'Đúng: Kết thúc bằng 「～ことだ」, tương ứng chính xác với 「～のは」.',
            },
          ],
        },
        {
          id: 'skb-p3-l01-1-2',
          number: 2,
          prompt: 'アンケートに{答|こた}えた{人|ひと}の{中|なか}には、(___)',
          translationVi:
            'Trong số những người trả lời khảo sát, cũng có người nói rằng hoàn toàn không thể kỳ vọng vào chính trị.',
          correctKey: 'a',
          grammarPoint: '～の中には ～もいる / ～もある',
          explanationVi:
            'Cụm mở đầu 「～の中には」 (trong số ~ thì có...) đòi hỏi vế sau kết thúc bằng 「～という人もいる／～がある／～が多い」. Lựa chọn b dùng 「27%の人が～と答えた」 lặp lại chủ ngữ 「～人が」 khiến câu bị gãy cấu trúc.',
          options: [
            {
              key: 'a',
              text: '{政治|せいじ}には{全|まった}く{期待|きたい}できないという{人|ひと}もいた。',
              noteVi: 'Đúng: 「～という人もいた」 hô ứng chuẩn với 「～の中には」.',
            },
            {
              key: 'b',
              text: '27%{の|の}{人|ひと}が、{政治|せいじ}には{期待|きたい}できないと{答|こた}えた。',
              noteVi: 'Sai: Đưa chủ ngữ mới 「27%の人が」 vào sau 「～の中には」 làm mất tương ứng.',
            },
          ],
        },
        {
          id: 'skb-p3-l01-1-3',
          number: 3,
          prompt:
            '{都会|とかい}で{一人暮|ひとりぐ}らしをする{上|うえ}で{気|き}をつけるべきことは、(___)',
          translationVi:
            'Điều cần chú ý khi sống một mình ở thành phố là việc phòng chống tội phạm và ăn uống hằng ngày.',
          correctKey: 'a',
          grammarPoint: '～べきことは ～（こと）である',
          explanationVi:
            'Chủ ngữ là 「気をつけるべきことは」 (điều nên chú ý là...), nên vị ngữ phải nêu rõ đối tượng danh từ 「防犯と日常の食事である」. Lựa chọn b lặp lại ý nghĩa cần chú ý (～に特に注意する必要がある) thành thừa và lệch cấu trúc.',
          options: [
            {
              key: 'a',
              text: '{防犯|ぼうはん}と{日常|にちじょう}の{食事|しょくじ}である。',
              noteVi: 'Đúng: Danh từ + である, trả lời trực tiếp cho 「～ことは」.',
            },
            {
              key: 'b',
              text: '{防犯|ぼうはん}と{食事|しょくじ}には{特|とく}に{注意|ちゅうい}する{必要|ひつよう}がある。',
              noteVi: 'Sai: Lặp ý 「気をつけるべきこと」 với 「注意する必要がある」.',
            },
          ],
        },
        {
          id: 'skb-p3-l01-1-4',
          number: 4,
          prompt: '{最近|さいきん}の{新入社員|しんにゅうしゃいん}には、(___)',
          translationVi:
            'Ở các nhân viên mới dạo gần đây, có thể thấy xu hướng là nếu không nhận được chỉ thị thì không thể hành động.',
          correctKey: 'a',
          grammarPoint: '～には ～傾向が見られる / ～がある',
          explanationVi:
            'Mở đầu bằng 「～には」 (ở đối tượng ~ thì có...) tương ứng với 「～傾向が見られる」 (có thể thấy xu hướng ~). Lựa chọn b dùng 「どうも～らしい」 (hình như...) không hô ứng với 「～には」.',
          options: [
            {
              key: 'a',
              text: '{指示|しじ}を{受|う}けてからでないと{行動|こうどう}できない{傾向|けいこう}が{見|み}られる。',
              noteVi: 'Đúng: 「～傾向が見られる」 hô ứng tự nhiên với 「～には」.',
            },
            {
              key: 'b',
              text: 'どうも{指示|しじ}を{待|ま}ってからでないと{行動|こうどう}できないらしい。',
              noteVi: 'Sai: 「どうも～らしい」 là suy đoán, không khớp cấu trúc tồn tại/khuynh hướng của 「～には」.',
            },
          ],
        },
        {
          id: 'skb-p3-l01-1-5',
          number: 5,
          prompt: 'この{事故|じこ}の{原因|げんいん}は、(___)',
          translationVi:
            'Nguyên nhân của vụ tai nạn này nghe nói là do tài xế thiếu ngủ vì làm việc nhiều giờ.',
          correctKey: 'b',
          grammarPoint: '原因は ～（こと）である / ～からだ',
          explanationVi:
            'Chủ ngữ là 「この事故の原因は」 (nguyên nhân của vụ tai nạn là...), nên vị ngữ phải là danh từ chỉ nguyên nhân 「～睡眠不足である」 (+ という). Lựa chọn a là mệnh đề trần thuật 「運転手が～だったようだ」 không khớp với danh từ 「原因は」.',
          options: [
            {
              key: 'a',
              text: '{運転手|うんてんしゅ}が{長時間労働|ちょうじかんろうどう}のため、{睡眠不足|すいみんぶそく}だったようだ。',
              noteVi: 'Sai: Mệnh đề 「運転手が～だった」 không phải danh từ chỉ nguyên nhân tương ứng với 「原因は」.',
            },
            {
              key: 'b',
              text: '{運転手|うんてんしゅ}の{長時間労働|ちょうじかんろうどう}による{睡眠不足|すいみんぶそく}であるという。',
              noteVi: 'Đúng: Cụm danh từ 「～睡眠不足である」 khớp với chủ ngữ 「原因は」.',
            },
          ],
        },
        {
          id: 'skb-p3-l01-1-6',
          number: 6,
          prompt: 'この{複雑|ふくざつ}なデータを{処理|しょり}するには(___)',
          translationVi:
            'Để xử lý dữ liệu phức tạp này thì dù có dùng máy tính cũng mất nửa ngày.',
          correctKey: 'b',
          grammarPoint: '～には ～がかかる / ～が必要だ',
          explanationVi:
            'Mẫu 「～には」 (để làm mục tiêu ~) thường đi với vị ngữ đánh giá điều kiện/chi phí/thời gian như 「～がかかる」「～が必要だ」「～が便利だ」, KHÔNG đi với câu rủ rê/ý chí tức thì như 「～やってしまおう」.',
          options: [
            {
              key: 'a',
              text: 'パソコンを{使|つか}ってすぐやってしまおう。',
              noteVi: 'Sai: Thể ý chí 「～おう」 không đi sau 「～には」 (chỉ mục đích cần điều kiện/thời gian).',
            },
            {
              key: 'b',
              text: 'パソコンを{使|つか}っても{半日|はんにち}はかかる。',
              noteVi: 'Đúng: 「～はかかる」 (mất ~ thời gian) hô ứng chuẩn với 「～には」.',
            },
          ],
        },
      ],
    },
    {
      id: 'skb-p3-l01-s2',
      code: '1課 練習2',
      instructionJp:
        '【{第|だい}1{課|か} {練習|れんしゅう}2】どちらか{適当|てきとう}な{方|ほう}を{選|えら}びなさい。\n\nマクラメが{似合|にあ}う{季節|きせつ}になった。マクラメ{編|あ}みのテーブルセンターやベルトなどが①(___)ている。マクラメとは、ひもを{何度|なんど}も{結|むす}び{合|あ}わせて{作|つく}っていく②(___)。ひものような{細長|ほそなが}いものなら{何|なん}でも{使|つか}える。{麻糸|あさいと}、ビニールのひも、{毛糸|けいと}など。{材料費|ざいりょうひ}がそれほど③(___)、{道具|どうぐ}も{全|まった}く④(___)、だれでも{作|つく}れる。\nマクラメ（macrame）という⑤(___)、{今|いま}は{立派|りっぱ}な{英語|えいご}になっているが、もともとは⑥(___)、ミクラマ（miqrama）といい、{交差|こうさ}して{結|むす}ぶという{意味|いみ}である。{独特|どくとく}の{編|あ}み{方|かた}、{結|むす}び{方|かた}はイスラム{文化|ぶんか}の{中|なか}で{生|う}まれた{人類|じんるい}の{最|もっと}も{古|ふる}い{技術|ぎじゅつ}の⑦(___)。その後、{北|きた}イタリアで{盛|さか}んになり、{今日|こんにち}に{伝|つた}わる。19{世紀|せいき}、{地中海貿易|ちちゅうかいぼうえき}の{船乗|ふなの}りたちも、{恐|おそ}らく{長|なが}い{船上|せんじょう}での{生活|せいかつ}に{退屈|たいくつ}し、このマクラメを⑧(___)。マクラメの{材料|ざいりょう}に{麻糸|あさいと}が{使|つか}われることが{多|おお}いのも、もしかしたら、それが{彼|かれ}らにとって{唯一|ゆいいつ}{手|て}に{入|はい}る⑨(___)。',
      instructionVi:
        'Bài 1 — Luyện tập 2: Đọc đoạn văn về nghệ thuật thắt dây Macrame và chọn đáp án đúng cho mỗi chỗ trống ①–⑨.',
      focusTag: '1課: Hô ứng trong đoạn văn',
      questions: [
        {
          id: 'skb-p3-l01-2-1',
          number: 1,
          prompt: 'マクラメ{編|あ}みのテーブルセンターやベルトなどが①(___)。',
          translationVi:
            'Những tấm khăn trải bàn hay thắt lưng đan macrame đang được bày bán trước cửa tiệm.',
          correctKey: 'b',
          grammarPoint: 'Trợ từ が + tự động từ (並んでいる)',
          explanationVi:
            'Trước chỗ trống là trợ từ 「が」. 「よく見かける」 là tha động từ (cần tân ngữ 「～を」), còn 「店先に並んでいる」 dùng tự động từ 「並ぶ」 nên đi với chủ ngữ 「～などが」.',
          options: [
            { key: 'a', text: 'よく{見|み}かける', noteVi: 'Sai: Tha động từ 「見かける」 thường đi với 「～を」.' },
            { key: 'b', text: '{店先|みせさき}に{並|なら}んでいる', noteVi: 'Đúng: Tự động từ 「並んでいる」 khớp với trợ từ 「が」.' },
          ],
        },
        {
          id: 'skb-p3-l01-2-2',
          number: 2,
          prompt: 'マクラメとは、ひもを{何度|なんど}も{結|むす}び{合|あ}わせて{作|つく}っていく②(___)。',
          translationVi:
            'Macrame là loại hình thủ công mỹ nghệ tạo thành bằng cách thắt kết hợp nhiều lần các sợi dây.',
          correctKey: 'b',
          grammarPoint: '～とは ～ことである',
          explanationVi:
            'Câu định nghĩa 「～とは」 (～ là...) phải kết thúc bằng 「～ことである／～ものだ／～をいう」. 「工芸が美しい」 không phải định nghĩa.',
          options: [
            { key: 'a', text: '{工芸|こうげい}が{美|うつく}しい', noteVi: 'Sai: Không hô ứng với mẫu định nghĩa 「～とは」.' },
            { key: 'b', text: '{工芸|こうげい}のことである', noteVi: 'Đúng: 「～のことである」 hô ứng chuẩn với 「～とは」.' },
          ],
        },
        {
          id: 'skb-p3-l01-2-3',
          number: 3,
          prompt: '{材料費|ざいりょうひ}がそれほど③(___)、',
          translationVi: 'Chi phí nguyên liệu không đắt đến thế, và...',
          correctKey: 'a',
          grammarPoint: 'それほど ～ない',
          explanationVi:
            'Phó từ 「それほど」 (đến mức đó) đi với thể phủ định 「～ない」 (không đắt đến mức đó), không đi với dạng khẳng định 「安いし」.',
          options: [
            { key: 'a', text: '{高|たか}くないし', noteVi: 'Đúng: 「それほど～ない」 là cặp hô ứng cố định.' },
            { key: 'b', text: '{安|やす}いし', noteVi: 'Sai: 「それほど」 không đi với tính từ khẳng định trong ngữ cảnh này.' },
          ],
        },
        {
          id: 'skb-p3-l01-2-4',
          number: 4,
          prompt: '{道具|どうぐ}も{全|まった}く④(___)、だれでも{作|つく}れる。',
          translationVi: 'Dụng cụ cũng hoàn toàn đơn giản nên ai cũng có thể làm được.',
          correctKey: 'b',
          grammarPoint: '全く + tính từ (hoàn toàn ~) vs nghĩa phủ định',
          explanationVi:
            'Câu trước nói có thể dùng bất kỳ vật gì mảnh dài (dây thừng, dây gai, len...), nên vế sau giải thích lý do ai cũng làm được là vì dụng cụ hoàn toàn đơn giản (全く簡単だから), chứ không phải không dùng dụng cụ (câu sau vẫn có thể dùng kim/móc hoặc tay).',
          options: [
            { key: 'a', text: '{使|つか}わないから', noteVi: 'Sai: Không hợp ngữ cảnh đoạn văn.' },
            { key: 'b', text: '{簡単|かんたん}だから', noteVi: 'Đúng: 「全く簡単だから」 (hoàn toàn đơn giản nên) hợp nghĩa và dẫn tới 「だれでも作れる」.' },
          ],
        },
        {
          id: 'skb-p3-l01-2-5',
          number: 5,
          prompt:
            'マクラメ（macrame）という⑤(___)、{今|いま}は{立派|りっぱ}な{英語|えいご}になっているが、',
          translationVi:
            'Từ ngữ gọi là "macrame" hiện nay đã trở thành một từ tiếng Anh hoàn chỉnh, nhưng...',
          correctKey: 'a',
          grammarPoint: '～は ～になっている (chủ ngữ là 「～という言葉は」)',
          explanationVi:
            'Vị ngữ là 「～になっている」 với chủ thể là chính từ 「macrame」 nên dùng trợ từ chủ ngữ 「言葉は」, không dùng 「言葉には」.',
          options: [
            { key: 'a', text: '{言葉|ことば}は', noteVi: 'Đúng: Đánh dấu chủ đề của 「英語になっている」.' },
            { key: 'b', text: '{言葉|ことば}には', noteVi: 'Sai: Thừa 「に」, không hợp với 「～になっている」.' },
          ],
        },
        {
          id: 'skb-p3-l01-2-6',
          number: 6,
          prompt: 'もともとは⑥(___)、ミクラマ（miqrama）といい、',
          translationVi: 'Vốn dĩ nó là tiếng Ả Rập, được gọi là miqrama, và...',
          correctKey: 'b',
          grammarPoint: 'N + で (liệt kê / trạng thái gốc)',
          explanationVi:
            'Diễn tả nguồn gốc ngôn ngữ vốn dĩ là tiếng Ả Rập (アラビア語で = là tiếng Ả Rập, và được gọi là miqrama). 「アラビア語になって」 (trở thành tiếng Ả Rập) ngược nghĩa vì 「もともとは」 chỉ nguồn gốc ban đầu.',
          options: [
            { key: 'a', text: 'アラビア{語|ご}になって', noteVi: 'Sai: 「もともとは」 chỉ nguồn gốc, không dùng 「～になって」.' },
            { key: 'b', text: 'アラビア{語|ご}で', noteVi: 'Đúng: 「もともとはアラビア語で」 (vốn là tiếng Ả Rập).' },
          ],
        },
        {
          id: 'skb-p3-l01-2-7',
          number: 7,
          prompt:
            '{独特|どくとく}の{編|あ}み{方|かた}、{結|むす}び{方|かた}はイスラム{文化|ぶんか}の{中|なか}で{生|う}まれた{人類|じんるい}の{最|もっと}も{古|ふる}い{技術|ぎじゅつ}の⑦(___)。',
          translationVi:
            'Cách đan, cách thắt độc đáo đó là một trong những kỹ thuật lâu đời nhất của nhân loại được sinh ra trong văn hóa Hồi giáo.',
          correctKey: 'b',
          grammarPoint: '～は ～の一つである',
          explanationVi:
            'Chủ ngữ là 「独特の編み方、結び方は」 (cách đan, cách thắt là...) nên kết thúc bằng 「～の一つである」 (là một trong những...). 「一つを言う」 sai cấu trúc.',
          options: [
            { key: 'a', text: '{一|ひと}つを{言|い}う', noteVi: 'Sai: Không tương ứng với chủ ngữ 「～は」.' },
            { key: 'b', text: '{一|ひと}つである', noteVi: 'Đúng: 「～の一つである」 (là một trong những ~).' },
          ],
        },
        {
          id: 'skb-p3-l01-2-8',
          number: 8,
          prompt:
            '19{世紀|せいき}、{地中海貿易|ちちゅうかいぼうえき}の{船乗|ふなの}りたちも、{恐|おそ}らく{長|なが}い{船上|せんじょう}での{生活|せいかつ}に{退屈|たいくつ}し、このマクラメを⑧(___)。',
          translationVi:
            'Vào thế kỷ 19, các thủy thủ thương mại Địa Trung Hải có lẽ cũng vì buồn chán với cuộc sống dài ngày trên tàu mà đã học cách thắt macrame này.',
          correctKey: 'b',
          grammarPoint: '恐らく ～だろう',
          explanationVi:
            'Phó từ 「恐らく」 (có lẽ) luôn hô ứng với kết thúc suy đoán như 「～だろう／～のだろう」. 「覚えたのだ」 mang tính khẳng định chắc chắn, không khớp với 「恐らく」.',
          options: [
            { key: 'a', text: '{覚|おぼ}えたのだ', noteVi: 'Sai: Khẳng định chắc chắn, không khớp với 「恐らく」.' },
            { key: 'b', text: '{覚|おぼ}えたのだろう', noteVi: 'Đúng: 「恐らく～のだろう」 hô ứng suy đoán.' },
          ],
        },
        {
          id: 'skb-p3-l01-2-9',
          number: 9,
          prompt:
            'マクラメの{材料|ざいりょう}に{麻糸|あさいと}が{使|つか}われることが{多|おお}いのも、もしかしたら、それが{彼|かれ}らにとって{唯一|ゆいいつ}{手|て}に{入|はい}る⑨(___)。',
          translationVi:
            'Việc sợi gai thường được dùng làm nguyên liệu cho macrame có lẽ cũng là vì đó là nguyên liệu duy nhất họ có thể kiếm được.',
          correctKey: 'a',
          grammarPoint: 'もしかしたら ～かもしれない',
          explanationVi:
            'Phó từ 「もしかしたら」 (biết đâu chừng / có lẽ) hô ứng với 「～かもしれない」 (và giải thích lý do cho 「～のも」 bằng 「～からかもしれない」). 「～と思われる」 không đi với 「もしかしたら」.',
          options: [
            { key: 'a', text: '{材料|ざいりょう}だったからかもしれない', noteVi: 'Đúng: 「もしかしたら～かもしれない」 và 「～のも～から」.' },
            { key: 'b', text: '{材料|ざいりょう}だったと{思|おも}われる', noteVi: 'Sai: Không hô ứng với 「もしかしたら」.' },
          ],
        },
      ],
    },
    // =========================================================================
    // 第2課 時制 (Bài 2: Thì và thể thời gian)
    // =========================================================================
    {
      id: 'skb-p3-l02-s1',
      code: '2課 練習1',
      instructionJp:
        '【{第|だい}2{課|か} {練習|れんしゅう}1】（ ）の{中|なか}の{動詞|どうし}を{適当|てきとう}な{形|かたち}・{適当|てきとう}な{時制|じせい}に{変|か}えなさい。',
      instructionVi:
        'Bài 2 — Luyện tập 1: Chọn dạng động từ và thì đúng nhất (thì quá khứ, hiện tại, ～ている／～ていた, mệnh đề định ngữ).',
      focusTag: '2課: Thì của động từ trong câu đơn & câu phức',
      questions: [
        {
          id: 'skb-p3-l02-1-1',
          number: 1,
          prompt: '{来週|らいしゅう}ここで{留学説明会|りゅうがくせつめいかい}を①({行|おこな}う→___)。',
          translationVi: 'Tuần tới sẽ tổ chức buổi giới thiệu du học tại đây.',
          correctKey: 'a',
          grammarPoint: 'Hành động tương lai → Vる',
          explanationVi:
            'Có trạng từ chỉ tương lai 「来週」 (tuần tới), diễn tả sự kiện sẽ diễn ra nên dùng thể nguyên mẫu (hiện tại/tương lai) 「行う」.',
          options: [
            { key: 'a', text: '{行|おこな}う', noteVi: 'Đúng: Thì hiện tại/tương lai phù hợp với 「来週」.' },
            { key: 'b', text: '{行|おこな}った', noteVi: 'Sai: Thì quá khứ không hợp với 「来週」.' },
            { key: 'c', text: '{行|おこな}っている', noteVi: 'Sai: Đang diễn ra ở hiện tại, không hợp sự kiện tuần tới.' },
            { key: 'd', text: '{行|おこな}っていた', noteVi: 'Sai: Quá khứ tiếp diễn.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-2',
          number: 2,
          prompt:
            '{来週|らいしゅう}ここで{留学説明会|りゅうがくせつめいかい}を{行|おこな}う。②({来|く}る→___){人|ひと}に{資料|しりょう}を{渡|わた}すのがわたしの{役目|やくめ}である。',
          translationVi:
            'Nhiệm vụ của tôi là phát tài liệu cho những người đã đến tham dự.',
          correctKey: 'b',
          grammarPoint: 'Thì trong mệnh đề bổ nghĩa danh từ (hành động xảy ra trước)',
          explanationVi:
            'Người tham dự phải **đến trước** rồi mới có thể **phát tài liệu** cho họ. Do hành động trong mệnh đề phụ (来る) xảy ra trước hành động chính (渡す), ta dùng quá khứ 「来た」 dù sự kiện diễn ra vào tuần tới.',
          options: [
            { key: 'a', text: '{来|く}る', noteVi: 'Sai: Nếu dùng 「来る人」 sẽ hiểu là người sắp đến (chưa đến nơi).' },
            { key: 'b', text: '{来|き}た', noteVi: 'Đúng: Hành động 「đến」 hoàn thành trước hành động 「phát tài liệu」.' },
            { key: 'c', text: '{来|き}ている', noteVi: 'Sai: Không tự nhiên bằng 「来た人」 trong ngữ cảnh đón khách đến.' },
            { key: 'd', text: '{来|き}ていた', noteVi: 'Sai: Quá khứ tiếp diễn không hợp ngữ cảnh tương lai.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-3',
          number: 3,
          prompt: '{夜遅|よるおそ}くその{町|まち}に{着|つ}いた。すでに11{時|じ}を①({過|す}ぎる→___)。',
          translationVi:
            'Tôi đến thị trấn đó vào đêm muộn. Lúc ấy đã quá 11 giờ rồi.',
          correctKey: 'd',
          grammarPoint: 'Trạng thái đã hoàn thành tại thời điểm quá khứ → ～ていた',
          explanationVi:
            'Tại thời điểm quá khứ 「着いた」 (đã đến), việc đồng hồ quá 11 giờ là trạng thái đã xảy ra và tồn tại sẵn lúc đó (すでに), nên dùng 「過ぎていた」.',
          options: [
            { key: 'a', text: '{過|す}ぎる', noteVi: 'Sai: Không đúng thì quá khứ.' },
            { key: 'b', text: '{過|す}ぎた', noteVi: 'Sai: 「すでに」 ở mốc quá khứ cần 「～ていた」 để chỉ trạng thái lúc đó.' },
            { key: 'c', text: '{過|す}ぎている', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'd', text: '{過|す}ぎていた', noteVi: 'Đúng: Diễn tả trạng thái đã qua 11 giờ tại thời điểm đến.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-4',
          number: 4,
          prompt:
            '{夜遅|よるおそ}くその{町|まち}に{着|つ}いた。すでに11{時|じ}を{過|す}ぎていた。{泊|と}まることに②({する→___}){友人宅|ゆうじんたく}には{行|い}かず、{安|やす}い{宿|やど}に{泊|と}まった。',
          translationVi:
            'Tôi đã không đến nhà người bạn mà tôi vốn định ở lại, mà nghỉ tại một nhà trọ rẻ tiền.',
          correctKey: 'd',
          grammarPoint: 'Trạng thái quyết định từ trước trong quá khứ → ～ていた',
          explanationVi:
            'Việc 「quyết định ở nhờ nhà bạn」 đã được quyết định từ trước và giữ trạng thái đó cho đến khi tới nơi, nên mệnh đề bổ nghĩa cho 「友人宅」 dùng 「していた」.',
          options: [
            { key: 'a', text: 'する', noteVi: 'Sai: Không thể hiện dự định đã định sẵn trong quá khứ.' },
            { key: 'b', text: 'した', noteVi: 'Sai: 「した」 chỉ hành động nhất thời, không diễn tả trạng thái dự định từ trước.' },
            { key: 'c', text: 'している', noteVi: 'Sai: Chưa chuyển sang thì quá khứ.' },
            { key: 'd', text: 'していた', noteVi: 'Đúng: 「泊まることにしていた友人宅」 (nhà bạn đã định sẽ ở lại).' },
          ],
        },
        {
          id: 'skb-p3-l02-1-5',
          number: 5,
          prompt:
            '{泊|と}まることにしていた{友人宅|ゆうじんたく}には{行|い}かず、{安|やす}い{宿|やど}に③({泊|と}まる→___)。',
          translationVi:
            'Tôi đã không đến nhà người bạn định ở lại, mà nghỉ tại một nhà trọ rẻ tiền.',
          correctKey: 'b',
          grammarPoint: 'Hành động xảy ra trong quá khứ → Vた',
          explanationVi:
            'Diễn tả sự việc đã thực hiện và kết thúc trong câu chuyện quá khứ nên dùng thể quá khứ đơn 「泊まった」.',
          options: [
            { key: 'a', text: '{泊|と}まる', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'b', text: '{泊|と}まった', noteVi: 'Đúng: Hành động hoàn tất trong quá khứ.' },
            { key: 'c', text: '{泊|と}まっている', noteVi: 'Sai: Hiện tại tiếp diễn.' },
            { key: 'd', text: '{泊|と}まっていた', noteVi: 'Sai: Không diễn tả chuỗi sự kiện tiếp theo.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-6',
          number: 6,
          prompt: 'その{夜|よる}、わたしは12{時過|じす}ぎまで①({起|お}きる→___)。',
          translationVi: 'Đêm hôm đó, tôi đã thức đến quá 12 giờ.',
          correctKey: 'd',
          grammarPoint: 'Trạng thái duy trì trong quá khứ → 起きていた',
          explanationVi:
            '「起きる」 là động từ biến đổi tức thời (thức dậy). Để diễn tả trạng thái "vẫn còn thức" kéo dài đến quá 12 giờ trong quá khứ, phải dùng 「起きていた」.',
          options: [
            { key: 'a', text: '{起|お}きる', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{起|お}きた', noteVi: 'Sai: 「起きた」 nghĩa là "đã thức dậy (lúc đó)", không đi với 「12時過ぎまで」.' },
            { key: 'c', text: '{起|お}きている', noteVi: 'Sai: Thiếu quá khứ.' },
            { key: 'd', text: '{起|お}きていた', noteVi: 'Đúng: Trạng thái thức kéo dài trong quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-7',
          number: 7,
          prompt: '{雨|あめ}が②({降|ふ}る→___)。',
          translationVi: 'Trời lúc đó đang mưa.',
          correctKey: 'd',
          grammarPoint: 'Hiện tượng đang tiếp diễn tại thời điểm quá khứ → ～ていた',
          explanationVi:
            'Diễn tả bối cảnh thời tiết đang diễn ra lúc 12 giờ đêm đó nên dùng quá khứ tiếp diễn 「降っていた」.',
          options: [
            { key: 'a', text: '{降|ふ}る', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{降|ふ}った', noteVi: 'Sai: Chỉ sự kiện đã mưa xong, không tả bối cảnh đang diễn ra.' },
            { key: 'c', text: '{降|ふ}っている', noteVi: 'Sai: Thiếu quá khứ.' },
            { key: 'd', text: '{降|ふ}っていた', noteVi: 'Đúng: Hành động đang diễn ra ở quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-8',
          number: 8,
          prompt: '12{時半|じはん}ごろ、{建物|たてもの}が{強|つよ}く{揺|ゆ}れるのを③({感|かん}じる→___)。',
          translationVi: 'Khoảng 12 giờ rưỡi, tôi cảm thấy tòa nhà rung chuyển mạnh.',
          correctKey: 'b',
          grammarPoint: 'Sự việc xảy ra tại một mốc thời gian trong quá khứ → Vた',
          explanationVi:
            'Tại mốc thời gian cụ thể 「12時半ごろ」, hành động cảm nhận cơn rung chuyển xảy ra như một sự kiện đơn lẻ nên dùng 「感じた」.',
          options: [
            { key: 'a', text: '{感|かん}じる', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{感|かん}じた', noteVi: 'Đúng: Sự kiện xảy ra vào thời điểm 12時半ごろ.' },
            { key: 'c', text: '{感|かん}じている', noteVi: 'Sai: Hiện tại tiếp diễn.' },
            { key: 'd', text: '{感|かん}じていた', noteVi: 'Sai: Động từ cảm giác ở đây diễn tả biến cố tức thời, dùng 「感じた」.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-9',
          number: 9,
          prompt:
            '{今朝|けさ}、{踏|ふ}み{切|き}りで{事故|じこ}が①(ある→___)らしく、{電車|でんしゃ}が20{分|ぷん}{遅|おく}れた。',
          translationVi:
            'Sáng nay, hình như đã có tai nạn ở chỗ chắn tàu nên tàu điện bị trễ 20 phút.',
          correctKey: 'b',
          grammarPoint: 'Sự việc đã xảy ra trước đó → あった',
          explanationVi:
            'Tai nạn xảy ra vào sáng nay (trước khi tàu trễ) nên dùng dạng quá khứ 「あった」 trước 「～らしく」.',
          options: [
            { key: 'a', text: 'ある', noteVi: 'Sai: Tai nạn xảy ra trước khi tàu bị trễ.' },
            { key: 'b', text: 'あった', noteVi: 'Đúng: Sự việc đã xảy ra trong quá khứ.' },
            { key: 'c', text: 'あっている', noteVi: 'Sai: 「ある」 không chia 「あっている」.' },
            { key: 'd', text: 'あっていた', noteVi: 'Sai: Không tồn tại dạng chia này với nghĩa "có sự cố".' },
          ],
        },
        {
          id: 'skb-p3-l02-1-10',
          number: 10,
          prompt:
            '{新幹線|しんかんせん}のホームに{着|つ}いたとき、②({乗|の}る→___)はずだった{新幹線|しんかんせん}はもう{出|で}ていた。',
          translationVi:
            'Khi tôi đến sân ga Shinkansen, chuyến tàu mà đáng lẽ tôi phải lên thì đã khởi hành mất rồi.',
          correctKey: 'a',
          grammarPoint: 'Động từ trước 「はずだった」 (dự định tại thời điểm đó) → Vる',
          explanationVi:
            'Tại thời điểm đứng ở sân ga, việc "lên tàu" là hành động dự kiến sẽ làm (chưa xảy ra lúc đó), nên trước 「はずだった」 dùng thể nguyên mẫu 「乗る」.',
          options: [
            { key: 'a', text: '{乗|の}る', noteVi: 'Đúng: 「乗るはずだった」 (chuyến tàu lẽ ra sẽ đi).' },
            { key: 'b', text: '{乗|の}った', noteVi: 'Sai: 「乗ったはずだった」 mang nghĩa "lẽ ra đã lên rồi" (phán đoán quá khứ), sai nghĩa.' },
            { key: 'c', text: '{乗|の}っている', noteVi: 'Sai: Không hợp ngữ cảnh.' },
            { key: 'd', text: '{乗|の}っていた', noteVi: 'Sai: Không hợp ngữ cảnh.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-11',
          number: 11,
          prompt:
            '{新幹線|しんかんせん}のホームに{着|つ}いたとき、{乗|の}るはずだった{新幹線|しんかんせん}はもう③({出|で}る→___)。',
          translationVi: 'Chuyến Shinkansen lẽ ra tôi phải đi thì đã chạy mất rồi.',
          correctKey: 'd',
          grammarPoint: 'Trạng thái đã hoàn tất trước mốc quá khứ (もう～ていた)',
          explanationVi:
            'Khi tôi tới sân ga (quá khứ), tàu 「đã rời đi rồi」 (kết quả tồn tại tại mốc quá khứ đó), nên dùng 「出ていた」.',
          options: [
            { key: 'a', text: '{出|で}る', noteVi: 'Sai: Không hợp với 「もう」 và bối cảnh quá khứ.' },
            { key: 'b', text: '{出|で}た', noteVi: 'Sai: Với 「もう」 trong tường thuật quá khứ, dùng 「出ていた」 để nhấn mạnh trạng thái tàu không còn ở đó nữa.' },
            { key: 'c', text: '{出|で}ている', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'd', text: '{出|で}ていた', noteVi: 'Đúng: Trạng thái tàu đã rời bến trước lúc người nói đến.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-12',
          number: 12,
          prompt: '{家|いえ}に①({帰|かえ}る→___)のは12{時|じ}ごろだったと{思|おも}う。',
          translationVi: 'Tôi nghĩ lúc tôi về đến nhà là khoảng 12 giờ.',
          correctKey: 'b',
          grammarPoint: 'Hành động quá khứ → Vた',
          explanationVi:
            'Sự việc đã xảy ra đêm qua nên dùng thể quá khứ 「帰った」.',
          options: [
            { key: 'a', text: '{帰|かえ}る', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'b', text: '{帰|かえ}った', noteVi: 'Đúng: Khớp với 「12時ごろだった」.' },
            { key: 'c', text: '{帰|かえ}っている', noteVi: 'Sai: Hiện tại.' },
            { key: 'd', text: '{帰|かえ}っていた', noteVi: 'Sai: Không dùng cho mốc hành động về đến nhà.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-13',
          number: 13,
          prompt: '{子供|こども}たちはもう②({寝|ね}る→___)が、',
          translationVi: 'Lũ trẻ lúc đó đã ngủ rồi, nhưng...',
          correctKey: 'd',
          grammarPoint: 'もう + ～ていた (trạng thái kết quả trong quá khứ)',
          explanationVi:
            'Khi người nói về đến nhà lúc 12 giờ, bọn trẻ đã ở trong trạng thái ngủ sẵn rồi nên dùng 「寝ていた」.',
          options: [
            { key: 'a', text: '{寝|ね}る', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{寝|ね}た', noteVi: 'Sai: 「寝た」 chỉ khoảnh khắc đi ngủ, còn đây là trạng thái đang ngủ lúc 12 giờ.' },
            { key: 'c', text: '{寝|ね}ている', noteVi: 'Sai: Thiếu quá khứ.' },
            { key: 'd', text: '{寝|ね}ていた', noteVi: 'Đúng: Trạng thái đã ngủ lúc về nhà.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-14',
          number: 14,
          prompt: '{妻|つま}はまだ{本|ほん}を③({読|よ}む→___)。',
          translationVi: 'Vợ tôi thì vẫn đang đọc sách.',
          correctKey: 'd',
          grammarPoint: 'まだ + ～ていた (hành động đang tiếp diễn trong quá khứ)',
          explanationVi:
            'Diễn tả hành động đọc sách vẫn đang diễn ra tại thời điểm 12 giờ đêm đó nên dùng 「読んでいた」.',
          options: [
            { key: 'a', text: '{読|よ}む', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{読|よ}んだ', noteVi: 'Sai: Nghĩa là đã đọc xong.' },
            { key: 'c', text: '{読|よ}んでいる', noteVi: 'Sai: Thiếu quá khứ.' },
            { key: 'd', text: '{読|よ}んでいた', noteVi: 'Đúng: Hành động đang tiếp diễn lúc 12 giờ đêm.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-15',
          number: 15,
          prompt: 'テレビをつけると、{学生|がくせい}のころ④({見|み}る→___){映画|えいが}を…',
          translationVi: 'Khi bật tivi lên thì thấy bộ phim mà tôi đã xem hồi còn là sinh viên...',
          correctKey: 'b',
          grammarPoint: 'Trải nghiệm trong quá khứ (学生のころ) → Vた',
          explanationVi:
            'Kinh nghiệm đã xem từ thời sinh viên (trước thời điểm bật tivi rất lâu) dùng thì quá khứ 「見た」.',
          options: [
            { key: 'a', text: '{見|み}る', noteVi: 'Sai: Không hợp với 「学生のころ」.' },
            { key: 'b', text: '{見|み}た', noteVi: 'Đúng: Đã xem từ hồi sinh viên.' },
            { key: 'c', text: '{見|み}ている', noteVi: 'Sai: Hiện tại tiếp diễn.' },
            { key: 'd', text: '{見|み}ていた', noteVi: 'Sai: Không cần tiếp diễn cho kinh nghiệm từng xem một bộ phim.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-16',
          number: 16,
          prompt: '{学生|がくせい}のころ{見|み}た{映画|えいが}を⑤(やる→___)。',
          translationVi: '...tivi đang chiếu bộ phim mà tôi từng xem hồi sinh viên.',
          correctKey: 'd',
          grammarPoint: 'Hành động đang phát sóng tại thời điểm bật tivi → やっていた',
          explanationVi:
            'Khi bật tivi lên, chương trình phim đang được phát sóng trên tivi nên dùng quá khứ tiếp diễn 「やっていた」.',
          options: [
            { key: 'a', text: 'やる', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: 'やった', noteVi: 'Sai: Không diễn tả cảnh đang chiếu lúc bật tivi.' },
            { key: 'c', text: 'やっている', noteVi: 'Sai: Thiếu quá khứ.' },
            { key: 'd', text: 'やっていた', noteVi: 'Đúng: Đang chiếu trên tivi lúc đó.' },
          ],
        },
        {
          id: 'skb-p3-l02-1-17',
          number: 17,
          prompt:
            '{面白|おもしろ}くて、{途中|とちゅう}でやめられず、{結局|けっきょく}{明|あ}け{方|がた}まで⑥({寝|ね}ない→___)。',
          translationVi:
            'Vì hay quá nên không dừng lại giữa chừng được, rốt cuộc đã không ngủ cho tới tận sáng.',
          correctKey: 'b',
          grammarPoint: 'Hành động không làm suốt khoảng thời gian quá khứ → 寝なかった',
          explanationVi:
            'Kết thúc sự việc trong quá khứ (đến sáng đã không đi ngủ) dùng thể phủ định quá khứ 「寝なかった」.',
          options: [
            { key: 'a', text: '{寝|ね}ない', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'b', text: '{寝|ね}なかった', noteVi: 'Đúng: Phủ định quá khứ.' },
            { key: 'c', text: '{寝|ね}ていない', noteVi: 'Sai: Hiện tại.' },
            { key: 'd', text: '{寝|ね}ていなかった', noteVi: 'Sai: Không dùng để chốt lại chuỗi hành động 「～結局明け方まで」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-p3-l02-s2',
      code: '2課 練習2',
      instructionJp:
        '【{第|だい}2{課|か} {練習|れんしゅう}2】（ ）の{中|なか}の{動詞|どうし}を{適当|てきとう}な{形|かたち}・{適当|てきとう}な{時制|じせい}に{変|か}えなさい。\n\n1 わたしは{小|ちい}さいころから{動物|どうぶつ}が{好|す}きだった。{当時|とうじ}①({飼|か}う→___){犬|いぬ}や{鳥|とり}はもちろん、{公園|こうえん}のあひるや{捨|す}て{猫|ねこ}も②({見|み}る→___)だけで{飽|あ}きなかった。{興味|きょうみ}の{対象|たいしょう}は{小動物|しょうどうぶつ}だけではなかった。③({荒|あ}れる→___){我|わ}が{家|や}の{庭|にわ}には、{名前|なまえ}も{知|し}らない{草木|くさき}がたくさん④({生|は}える→___)、そこにいろいろな{虫|むし}が{集|あつ}まってきた。{虫|むし}の{観察|かんさつ}も{楽|たの}しく、{時間|じかん}を{忘|わす}れた。その{日|ひ}もわたしは{庭|にわ}に{出|で}て、ありの{観察|かんさつ}をしていた。{一生懸命|いっしょうけんめい}{食|た}べ{物|もの}を{運|はこ}ぶ{姿|すがた}が{面白|おもしろ}くて、かなり{長|なが}い{間|あいだ}⑤({見|み}る→___)ような{気|き}がする。ふとそばに{人|ひと}の{気配|けはい}を{感|かん}じて{顔|かお}を{上|あ}げると、そこに{母|はは}が⑥({立|た}つ→___)。{母|はは}は⑦({困|こま}る→___)ような{顔|かお}をしていた。\n\n2 {国土交通省|こくどこうつうしょう}は{地球温暖化対策|ちきゅうおんだんかたいさく}として、{自転車|じてんしゃ}に{期待|きたい}を①({寄|よ}せる→___)。{今|いま}まで{車|くるま}を②({使|つか}う→___){人|ひと}が{自転車|じてんしゃ}を{利用|りよう}するようになれば、{二酸化炭素|にさんかたんそ}が{出|で}るのを{大|おお}きく{減|へ}らすことが③(できる→___)。だが、{現在|げんざい}、{自転車利用者|じてんしゃりようしゃ}のための{対策|たいさく}が④({遅|おく}れる→___)。{自転車事故|じてんしゃじこ}なども⑤({増|ふ}える→___)ことから、{国土交通省|こくどこうつうしょう}はようやく{自転車道路|じてんしゃどうろ}の{整備|せいび}に⑥({乗|の}り{出|だ}す→___)。',
      instructionVi:
        'Bài 2 — Luyện tập 2: Chia động từ trong ngoặc theo đúng dạng và thì trong hai đoạn văn.',
      focusTag: '2課: Thì trong đoạn văn hồi tưởng & văn nghị luận',
      questions: [
        {
          id: 'skb-p3-l02-2-1',
          number: 1,
          prompt: '{当時|とうじ}①({飼|か}う→___){犬|いぬ}や{鳥|とり}はもちろん、',
          translationVi: 'Hồi đó, tất nhiên là những con chó hay chim mà nhà tôi nuôi, mà ngay cả...',
          correctKey: 'd',
          grammarPoint: 'Trạng thái kéo dài hồi nhỏ (当時) → 飼っていた',
          explanationVi:
            'Có từ 「当時」 (hồi đó), việc nuôi chó chim là trạng thái kéo dài trong quá khứ nên dùng 「飼っていた」.',
          options: [
            { key: 'a', text: '{飼|か}う', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{飼|か}った', noteVi: 'Sai: Không diễn tả quá trình nuôi kéo dài hồi đó.' },
            { key: 'c', text: '{飼|か}っている', noteVi: 'Sai: Hiện tại.' },
            { key: 'd', text: '{飼|か}っていた', noteVi: 'Đúng: Trạng thái đang nuôi vào thời điểm đó.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-2',
          number: 2,
          prompt: '{公園|こうえん}のあひるや{捨|す}て{猫|ねこ}も②({見|み}る→___)だけで{飽|あ}きなかった。',
          translationVi: 'Chỉ cần ngắm vịt hay mèo hoang ở công viên thôi cũng không thấy chán.',
          correctKey: 'c',
          grammarPoint: '～ているだけで (chỉ cần đang làm ~ thôi)',
          explanationVi:
            'Diễn tả hành động ngắm nhìn kéo dài (đang ngắm nhìn thôi cũng không chán), dùng 「見ている」 trước 「だけで」.',
          options: [
            { key: 'a', text: '{見|み}る', noteVi: 'Sai: Sách đáp án dùng 「見ている」 để nhấn mạnh quá trình ngắm nhìn.' },
            { key: 'b', text: '{見|み}た', noteVi: 'Sai: Không đi với cấu trúc thói quen lặp lại ở đây.' },
            { key: 'c', text: '{見|み}ている', noteVi: 'Đúng: 「見ているだけで」 (chỉ cần ngắm thôi cũng).' },
            { key: 'd', text: '{見|み}ていた', noteVi: 'Sai: Trước 「だけで」 dùng hiện tại tiếp diễn 「見ている」 vì chia thì ở vị ngữ cuối câu 「飽きなかった」.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-3',
          number: 3,
          prompt: '③({荒|あ}れる→___){我|わ}が{家|や}の{庭|にわ}には、',
          translationVi: 'Ở khu vườn hoang tàn nhà tôi thì...',
          correctKey: 'b',
          grammarPoint: 'Tính chất / trạng thái bổ nghĩa danh từ trong quá khứ',
          explanationVi:
            'Đáp án chính thức chấp nhận cả 「荒れた」 (đã trở nên hoang sơ) và 「荒れていた」 (đang ở trạng thái hoang sơ). Trong trắc nghiệm này chọn 「荒れた／荒れていた」.',
          options: [
            { key: 'a', text: '{荒|あ}れる', noteVi: 'Sai: Chưa thể hiện trạng thái đã hoang hóa.' },
            { key: 'b', text: '{荒|あ}れた／{荒|あ}れていた', noteVi: 'Đúng: Đáp án chính thức chấp nhận cả hai dạng bổ nghĩa trạng thái quá khứ.' },
            { key: 'c', text: '{荒|あ}れている', noteVi: 'Sai: Thiếu sắc thái quá khứ của hồi ức.' },
            { key: 'd', text: '{荒|あ}れそうだ', noteVi: 'Sai: Nghĩa phỏng đoán.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-4',
          number: 4,
          prompt: '{名前|なまえ}も{知|し}らない{草木|くさき}がたくさん④({生|は}える→___)、',
          translationVi: 'Có rất nhiều cây cỏ không biết tên mọc lên, và...',
          correctKey: 'c',
          grammarPoint: 'Trạng thái tồn tại nối tiếp (～ていて)',
          explanationVi:
            'Cây cỏ mọc sẵn thành trạng thái và nối tiếp sang vế sau (nên côn trùng tụ lại), dùng 「生えていて」.',
          options: [
            { key: 'a', text: '{生|は}えて', noteVi: 'Sai: Thiếu sắc thái trạng thái tồn tại kéo dài.' },
            { key: 'b', text: '{生|は}えた', noteVi: 'Sai: Không nối câu được bằng thể 「た」.' },
            { key: 'c', text: '{生|は}えていて', noteVi: 'Đúng: Trạng thái cây cỏ mọc đầy ở vườn.' },
            { key: 'd', text: '{生|は}える', noteVi: 'Sai: Không nối tiếp với vế sau.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-5',
          number: 5,
          prompt: 'かなり{長|なが}い{間|あいだ}⑤({見|み}る→___)ような{気|き}がする。',
          translationVi: 'Tôi có cảm giác mình đã ngắm nhìn suốt một khoảng thời gian khá dài.',
          correctKey: 'd',
          grammarPoint: 'Quá trình kéo dài trước 「ような気がする」 → 見ていた',
          explanationVi:
            'Nhớ lại hành động mình đã ngồi ngắm kiến suốt một lúc lâu (quá trình tiếp diễn trong quá khứ) nên dùng 「見ていた」.',
          options: [
            { key: 'a', text: '{見|み}る', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{見|み}た', noteVi: 'Sai: Không nhấn mạnh quá trình kéo dài suốt 「長い間」.' },
            { key: 'c', text: '{見|み}ている', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'd', text: '{見|み}ていた', noteVi: 'Đúng: Quá khứ tiếp diễn khớp với 「長い間」.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-6',
          number: 6,
          prompt: 'ふとそばに{人|ひと}の{気配|けはい}を{感|かん}じて{顔|かお}を{上|あ}げると、そこに{母|はは}が⑥({立|た}つ→___)。',
          translationVi: 'Bất chợt cảm thấy có bóng người bên cạnh nên ngẩng mặt lên, thì thấy mẹ đang đứng ở đó.',
          correctKey: 'd',
          grammarPoint: 'Trạng thái đứng sẵn tại thời điểm quá khứ → 立っていた',
          explanationVi:
            '「立つ」 là động từ chỉ tư thế, khi diễn tả mẹ đang đứng sẵn ở đó lúc tôi ngẩng lên (quá khứ), phải dùng 「立っていた」.',
          options: [
            { key: 'a', text: '{立|た}つ', noteVi: 'Sai: Hiện tại.' },
            { key: 'b', text: '{立|た}った', noteVi: 'Sai: Nghĩa là "đã đứng dậy".' },
            { key: 'c', text: '{立|た}っている', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'd', text: '{立|た}っていた', noteVi: 'Đúng: Trạng thái đang đứng ở đó.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-7',
          number: 7,
          prompt: '{母|はは}は⑦({困|こま}る→___)ような{顔|かお}をしていた。',
          translationVi: 'Mẹ lộ vẻ mặt như thể đang bối rối/khó xử.',
          correctKey: 'b',
          grammarPoint: '困ったような顔 (vẻ mặt bối rối - quán dụng)',
          explanationVi:
            '「困った顔／困ったような顔」 là cách diễn đạt tự nhiên chỉ trạng thái biểu cảm bối rối đã hình thành trên khuôn mặt.',
          options: [
            { key: 'a', text: '{困|こま}る', noteVi: 'Sai: Không dùng cho biểu cảm khuôn mặt.' },
            { key: 'b', text: '{困|こま}った', noteVi: 'Đúng: 「困ったような顔」 (vẻ mặt khó xử).' },
            { key: 'c', text: '{困|こま}っている', noteVi: 'Sai: Trong cụm danh từ này, tiếng Nhật dùng 「困った」.' },
            { key: 'd', text: '{困|こま}っていた', noteVi: 'Sai: Không tự nhiên trước 「ような顔」.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-8',
          number: 8,
          prompt:
            '{国土交通省|こくどこうつうしょう}は{地球温暖化対策|ちきゅうおんだんかたいさく}として、{自転車|じてんしゃ}に{期待|きたい}を①({寄|よ}せる→___)。',
          translationVi:
            'Bộ Đất đai, Hạ tầng, Giao thông và Du lịch đang đặt kỳ vọng vào xe đạp như một biện pháp đối phó với sự nóng lên toàn cầu.',
          correctKey: 'c',
          grammarPoint: 'Trạng thái hiện tại tiếp diễn → 寄せている',
          explanationVi:
            'Diễn tả xu hướng/chính sách hiện nay Bộ Giao thông đang đặt kỳ vọng vào xe đạp nên dùng 「寄せている」.',
          options: [
            { key: 'a', text: '{寄|よ}せる', noteVi: 'Sai: Không diễn tả trạng thái đang duy trì hiện nay.' },
            { key: 'b', text: '{寄|よ}せた', noteVi: 'Sai: Không phải chuyện đã qua.' },
            { key: 'c', text: '{寄|よ}せている', noteVi: 'Đúng: Diễn tả thái độ/chính sách hiện tại.' },
            { key: 'd', text: '{寄|よ}せていた', noteVi: 'Sai: Quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-9',
          number: 9,
          prompt:
            '{今|いま}まで{車|くるま}を②({使|つか}う→___){人|ひと}が{自転車|じてんしゃ}を{利用|りよう}するようになれば、',
          translationVi:
            'Nếu những người từ trước đến nay vẫn dùng ô tô chuyển sang sử dụng xe đạp thì...',
          correctKey: 'd',
          grammarPoint: 'Thói quen kéo dài từ trước đến nay (今まで～ていた人)',
          explanationVi:
            'Cụm 「今まで」 (từ trước đến nay) kết hợp với thói quen dùng ô tô trước khi chuyển sang xe đạp, nên dùng 「使っていた」.',
          options: [
            { key: 'a', text: '{使|つか}う', noteVi: 'Sai: Không thể hiện thói quen 「今まで」 trước khi thay đổi.' },
            { key: 'b', text: '{使|つか}った', noteVi: 'Sai: Không diễn tả thói quen kéo dài.' },
            { key: 'c', text: '{使|つか}っている', noteVi: 'Sai: Khi chuyển sang xe đạp, việc dùng ô tô trở thành quá khứ nên dùng 「使っていた」.' },
            { key: 'd', text: '{使|つか}っていた', noteVi: 'Đúng: Thói quen trước khi thay đổi sang xe đạp.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-10',
          number: 10,
          prompt: '{二酸化炭素|にさんかたんそ}が{出|で}るのを{大|おお}きく{減|へ}らすことが③(できる→___)。',
          translationVi: 'Có thể giảm đáng kể lượng khí CO2 thải ra.',
          correctKey: 'a',
          grammarPoint: 'Động từ năng lực/trạng thái ở hiện tại → できる',
          explanationVi:
            '「できる」 bản thân đã là động từ trạng thái/khả năng nên dùng nguyên mẫu 「できる」 (không chia 「できている」 ở đây).',
          options: [
            { key: 'a', text: 'できる', noteVi: 'Đúng: Kết quả giả định hiện tại/tương lai.' },
            { key: 'b', text: 'できた', noteVi: 'Sai: Quá khứ.' },
            { key: 'c', text: 'できている', noteVi: 'Sai: 「できる」 mang nghĩa khả năng không chia tiếp diễn.' },
            { key: 'd', text: 'できていた', noteVi: 'Sai: Quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-11',
          number: 11,
          prompt: 'だが、{現在|げんざい}、{自転車利用者|じてんしゃりようしゃ}のための{対策|たいさく}が④({遅|おく}れる→___)。',
          translationVi: 'Tuy nhiên, hiện nay các biện pháp dành cho người đi xe đạp đang bị chậm trễ.',
          correctKey: 'c',
          grammarPoint: 'Trạng thái hiện tại (現在) → 遅れている',
          explanationVi:
            '「現在」 (hiện nay) + động từ biến đổi 「遅れる」 chỉ trạng thái kết quả đang bị chậm trễ, phải dùng 「遅れている」.',
          options: [
            { key: 'a', text: '{遅|おく}れる', noteVi: 'Sai: 「遅れる」 nguyên mẫu là "sẽ trễ", không phải trạng thái hiện tại.' },
            { key: 'b', text: '{遅|おく}れた', noteVi: 'Sai: Không hợp với 「現在」.' },
            { key: 'c', text: '{遅|おく}れている', noteVi: 'Đúng: Trạng thái hiện tại đang bị chậm.' },
            { key: 'd', text: '{遅|おく}れていた', noteVi: 'Sai: Quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-12',
          number: 12,
          prompt: '{自転車事故|じてんしゃじこ}なども⑤({増|ふ}える→___)ことから、',
          translationVi: 'Vì các vụ tai nạn xe đạp cũng đang gia tăng nên...',
          correctKey: 'c',
          grammarPoint: 'Xu hướng đang gia tăng hiện nay → 増えている',
          explanationVi:
            'Diễn tả thực trạng số vụ tai nạn đang ngày càng tăng ở hiện tại, dùng 「増えている」.',
          options: [
            { key: 'a', text: '{増|ふ}える', noteVi: 'Sai: Không diễn tả xu hướng đang tiếp diễn.' },
            { key: 'b', text: '{増|ふ}えた', noteVi: 'Sai: Chỉ biến đổi đã xong, kém tự nhiên hơn 「増えている」.' },
            { key: 'c', text: '{増|ふ}えている', noteVi: 'Đúng: Thực trạng đang tăng lên.' },
            { key: 'd', text: '{増|ふ}えていた', noteVi: 'Sai: Quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l02-2-13',
          number: 13,
          prompt: '{国土交通省|こくどこうつうしょう}はようやく{自転車道路|じてんしゃどうろ}の{整備|せいび}に⑥({乗|の}り{出|だ}す→___)。',
          translationVi:
            'Bộ Giao thông cuối cùng cũng đã bắt tay vào việc chỉnh trang đường dành cho xe đạp.',
          correctKey: 'b',
          grammarPoint: 'Hành động vừa mới bắt đầu / đã quyết định thực hiện → 乗り出した',
          explanationVi:
            '「ようやく～乗り出した」 diễn tả việc cuối cùng cơ quan này đã chính thức bắt tay vào làm (sự kiện đã bắt đầu thực hiện).',
          options: [
            { key: 'a', text: '{乗|の}り{出|だ}す', noteVi: 'Sai: Không hợp sắc thái 「ようやく」 (cuối cùng cũng đã).' },
            { key: 'b', text: '{乗|の}り{出|だ}した', noteVi: 'Đúng: Cuối cùng cũng đã bắt tay vào thực hiện.' },
            { key: 'c', text: '{乗|の}り{出|だ}している', noteVi: 'Sai: 「乗り出す」 là động từ hành động khởi điểm, không dùng tiếp diễn với 「ようやく」.' },
            { key: 'd', text: '{乗|の}り{出|だ}していた', noteVi: 'Sai: Quá khứ.' },
          ],
        },
      ],
    },
    {
      id: 'skb-p3-l02-s3',
      code: '2課 まとめ',
      instructionJp:
        '【{第|だい}2{課|か} まとめ】{次|つぎ}の{文章|ぶんしょう}を{読|よ}んで、{文章全体|ぶんしょうぜんたい}の{内容|ないよう}を{考|かんが}えて、[1]から[5]の{中|なか}に{入|はい}る{最|もっと}もよいものを1・2・3・4から{一|ひと}つ{選|えら}びなさい。\n\nここにある{小説|しょうせつ}は、{作者|さくしゃ}である「わたし」の{手|て}を{離|はな}れて{久|ひさ}しいものばかりです。\n[1]{その瞬間|そのしゅんかん}に、すでに{小説|しょうせつ}は{作者|さくしゃ}にとって、「{自分|じぶん}から{離|はな}れていってしまったもの」になっています。\n{作者|さくしゃ}から[2]{小説|しょうせつ}は、{読者|どくしゃ}の{元|もと}へと、ゆっくり{運|はこ}ばれてゆきます。たとえば{大|おお}きな{客船|きゃくせん}に{乗|の}って、{堂々|どうどう}と{海|うみ}の{波|なみ}を{割|わ}りひらきながら{読者|どくしゃ}の{皆|みな}さんのところへと{運|はこ}ばれる{本|ほん}もあるでしょう。ひっそりと{夜|よる}の{道|みち}を[3]しなやかな{動物|どうぶつ}の{背|せ}に{乗|の}って、{選|えら}ばれた{読者|どくしゃ}にだけ{運|はこ}ばれる{本|ほん}もあるにちがいない。（{略|りゃく}）\nどんなふうに{運|はこ}ばれた{小説|しょうせつ}も、{読者|どくしゃ}にとっては{大切|たいせつ}なものです。もしかしたら、{作者|さくしゃ}にとってよりも、{読者|どくしゃ}にとっての{方|ほう}が、より{大切|たいせつ}なものかもしれない。\nわたし{自身|じしん}、{自分|じぶん}の{作|つく}ったものはさきほど[4]ようにどんどん{忘|わす}れていってしまうけれど、{大好|だいす}きで{読|よ}みつづけてきたよその{作者|さくしゃ}の{小説|しょうせつ}についてならば、どの{頁|ページ}にどんな{言葉|ことば}があって、{登場人物|とうじょうじんぶつ}の{誰|だれ}がどんな{服|ふく}をどんな{場面|ばめん}で{着|き}ていて、どんな{時|とき}に{悲|かな}しんでどんな{時|とき}に{喜|よろこ}んだかということを、つぶさに[5]のです。\n{小説|しょうせつ}というものは、{書|か}かれることも{大事|だいじ}だけれど、{読|よ}んでもらうことも、きっとものすごく{大事|だいじ}なのです。',
      instructionVi:
        'Bài 2 — Tổng hợp (まとめ): Đọc đoạn văn của nhà văn Kawakami Hiromi và chọn dạng thì phù hợp nhất cho các ô [1]–[5].',
      focusTag: '2課: Tổng hợp thì trong đoạn văn thực tế',
      questions: [
        {
          id: 'skb-p3-l02-m-1',
          number: 1,
          prompt:
            '[1]その{瞬間|しゅんかん}に、すでに{小説|しょうせつ}は{作者|さくしゃ}にとって、「{自分|じぶん}から{離|はな}れていってしまったもの」になっています。',
          translationVi:
            'Ngay khoảnh khắc tác phẩm được viết xong, đối với tác giả nó đã trở thành "thứ rời khỏi bản thân mình" rồi.',
          correctKey: '2',
          grammarPoint: 'Vた瞬間 (ngay khoảnh khắc vừa hoàn thành)',
          explanationVi:
            '「その瞬間に、すでに～なっている」 nhấn mạnh ngay khi hành động viết xong hoàn tất (書き上がった) thì trạng thái rời xa đã hình thành.',
          options: [
            { key: '1', text: '{書|か}き{上|あ}がる', noteVi: 'Sai: Chưa hoàn thành thì không thể 「すでに～離れていってしまった」.' },
            { key: '2', text: '{書|か}き{上|あ}がった', noteVi: 'Đúng: Khoảnh khắc vừa hoàn thành (Vた).' },
            { key: '3', text: '{書|か}き{上|あ}がっている', noteVi: 'Sai: Trạng thái kéo dài không đi với 「その瞬間に」.' },
            { key: '4', text: '{書|か}き{上|あ}がっていた', noteVi: 'Sai: Đoạn văn viết ở thì hiện tại chung.' },
          ],
        },
        {
          id: 'skb-p3-l02-m-2',
          number: 2,
          prompt: '{作者|さくしゃ}から[2]{小説|しょうせつ}は、{読者|どくしゃ}の{元|もと}へと、ゆっくり{運|はこ}ばれてゆきます。',
          translationVi:
            'Những cuốn tiểu thuyết đã rời khỏi tay tác giả sẽ từ từ được đưa đến tay độc giả.',
          correctKey: '2',
          grammarPoint: 'Hành động trước rồi mới đến hành động chính → 離れた',
          explanationVi:
            'Tiểu thuyết phải rời khỏi tác giả trước (離れた) rồi mới được đưa đến với độc giả (運ばれてゆく).',
          options: [
            { key: '1', text: '{離|はな}れる', noteVi: 'Sai: Chưa rời khỏi thì không thể 「運ばれてゆく」.' },
            { key: '2', text: '{離|はな}れた', noteVi: 'Đúng: Xảy ra trước hành động 「運ばれてゆく」.' },
            { key: '3', text: '{離|はな}れている', noteVi: 'Sai: 「離れた小説」 tự nhiên và chuẩn văn phong hơn.' },
            { key: '4', text: '{離|はな}れていた', noteVi: 'Sai: Không phải thì quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l02-m-3',
          number: 3,
          prompt:
            'ひっそりと{夜|よる}の{道|みち}を[3]しなやかな{動物|どうぶつ}の{背|せ}に{乗|の}って、{選|えら}ばれた{読者|どくしゃ}にだけ{運|はこ}ばれる{本|ほん}もあるにちがいない。',
          translationVi:
            'Chắc chắn cũng có những cuốn sách cưỡi trên lưng con vật uyển chuyển đang chạy lặng lẽ trên con đường đêm, chỉ được mang đến cho những độc giả được chọn.',
          correctKey: '1',
          grammarPoint: 'Mệnh đề mô tả đặc tính song hành hiện tại → 走る',
          explanationVi:
            'Mô tả hình ảnh tổng quát/hiện tại của con vật chạy trong đêm (走るしなやかな動物), song song với 「海の波を割りひらきながら」 ở câu trước.',
          options: [
            { key: '1', text: '{走|はし}る', noteVi: 'Đúng: Mô tả hành động chung song hành với 「運ばれる」.' },
            { key: '2', text: '{走|はし}った', noteVi: 'Sai: Không phải sự việc quá khứ.' },
            { key: '3', text: '{走|はし}りながら', noteVi: 'Sai: Phía sau là danh từ 「しなやかな動物の背」, không nối bằng 「ながら」.' },
            { key: '4', text: '{走|はし}るとき', noteVi: 'Sai: Sai ngữ nghĩa bổ nghĩa danh từ 「動物」.' },
          ],
        },
        {
          id: 'skb-p3-l02-m-4',
          number: 4,
          prompt:
            'わたし{自身|じしん}、{自分|じぶん}の{作|つく}ったものはさきほど[4]ようにどんどん{忘|わす}れていってしまうけれど、',
          translationVi:
            'Bản thân tôi, những gì mình sáng tác thì cứ dần dần quên đi như tôi vừa mới viết lúc nãy, thế nhưng...',
          correctKey: '2',
          grammarPoint: 'さきほど + Vた + ように (như đã nói/viết lúc nãy)',
          explanationVi:
            '「さきほど」 (vừa mới nãy) chỉ hành động tác giả vừa viết ở đoạn trên nên dùng quá khứ 「書いた」.',
          options: [
            { key: '1', text: '{書|か}く', noteVi: 'Sai: Không hợp với 「さきほど」.' },
            { key: '2', text: '{書|か}いた', noteVi: 'Đúng: 「さきほど書いたように」 (như đã viết lúc nãy).' },
            { key: '3', text: '{書|か}いてきた', noteVi: 'Sai: Không hợp với 「さきほど」.' },
            { key: '4', text: '{書|か}いていた', noteVi: 'Sai: Chỉ dùng 「書いた」.' },
          ],
        },
        {
          id: 'skb-p3-l02-m-5',
          number: 5,
          prompt:
            'どんな{時|とき}に{悲|かな}しんでどんな{時|とき}に{喜|よろこ}んだかということを、つぶさに[5]のです。',
          translationVi:
            '...thì tôi lại nhớ rõ từng chi tiết rằng nhân vật nào đã buồn khi nào, vui khi nào.',
          correctKey: '3',
          grammarPoint: 'Trạng thái ghi nhớ ở hiện tại → 覚えている',
          explanationVi:
            'Động từ 「覚える」 (ghi nhớ) khi diễn tả trạng thái "vẫn còn nhớ" ở hiện tại luôn phải dùng dạng 「覚えている」.',
          options: [
            { key: '1', text: '{覚|おぼ}える', noteVi: 'Sai: 「覚える」 nghĩa là "học thuộc/ghi nhớ lấy", không phải trạng thái đang nhớ.' },
            { key: '2', text: '{覚|おぼ}えた', noteVi: 'Sai: Không diễn tả trạng thái vẫn còn nhớ bây giờ.' },
            { key: '3', text: '{覚|おぼ}えている', noteVi: 'Đúng: Trạng thái ghi nhớ hiện tại.' },
            { key: '4', text: '{覚|おぼ}えていた', noteVi: 'Sai: Không phải thì quá khứ.' },
          ],
        },
      ],
    },
    // =========================================================================
    // 第3課 条件を表す文 (Bài 3: Câu điều kiện — Giả định vs Xác định)
    // =========================================================================
    {
      id: 'skb-p3-l03-s1',
      code: '3課 練習1',
      instructionJp:
        '【{第|だい}3{課|か} {練習|れんしゅう}1】（ ）に{入|はい}る{文|ぶん}として、{適当|てきとう}なものを{選|えら}びなさい。',
      instructionVi:
        'Bài 3 — Luyện tập 1: Chọn câu mở đầu phù hợp với câu điều kiện phía sau (phân biệt giả định chưa xảy ra và xác định đã/chắc chắn xảy ra).',
      focusTag: '3課: Điều kiện giả định vs xác định theo ngữ cảnh',
      questions: [
        {
          id: 'skb-p3-l03-1-1',
          number: 1,
          prompt:
            '①(___)。{承認|しょうにん}されないと、{次|つぎ}の{計画|けいかく}が{立|た}てられない。',
          translationVi:
            'Liệu phương án kế hoạch này có được phê duyệt không nhỉ? Nếu không được phê duyệt thì không thể lập kế hoạch tiếp theo.',
          correctKey: 'a',
          grammarPoint: 'Điều kiện giả định (chưa biết kết quả)',
          explanationVi:
            'Vế sau là 「承認されないと～立てられない」 (nếu không được duyệt thì không thể...), tức là hiện tại vẫn chưa biết có được duyệt hay không, nên câu trước phải là câu nghi vấn 「承認されるだろうか」.',
          options: [
            {
              key: 'a',
              text: 'この{計画案|けいかくあん}は{承認|しょうにん}されるだろうか',
              noteVi: 'Đúng: Thể hiện sự chưa chắc chắn, phù hợp với điều kiện giả định phía sau.',
            },
            {
              key: 'b',
              text: 'この{計画案|けいかくあん}は{承認|しょうにん}された',
              noteVi: 'Sai: Đã được duyệt rồi thì không thể giả định 「もし承認されないと」.',
            },
          ],
        },
        {
          id: 'skb-p3-l03-1-2',
          number: 2,
          prompt:
            '②(___)。{承認|しょうにん}されるとすぐに{問|と}い{合|あ}わせが{殺到|さっとう}した。',
          translationVi:
            'Phương án kế hoạch này đã được phê duyệt. Ngay sau khi được phê duyệt, các yêu cầu hỏi thông tin đã đổ về dồn dập.',
          correctKey: 'b',
          grammarPoint: '～と（すぐ）～た (sự việc đã xảy ra nối tiếp)',
          explanationVi:
            'Vế sau kết thúc bằng quá khứ 「殺到した」 (đã đổ xô đến ngay khi được duyệt), chứng tỏ việc phê duyệt đã hoàn tất, nên chọn 「承認された」.',
          options: [
            {
              key: 'a',
              text: 'この{計画案|けいかくあん}は{承認|しょうにん}されるだろうか',
              noteVi: 'Sai: Chưa biết có được duyệt không thì không thể kể chuyện 「殺到した」.',
            },
            {
              key: 'b',
              text: 'この{計画案|けいかくあん}は{承認|しょうにん}された',
              noteVi: 'Đúng: Sự việc đã xảy ra trong quá khứ.',
            },
          ],
        },
        {
          id: 'skb-p3-l03-1-3',
          number: 3,
          prompt:
            '①(___)。あれだけ{丁寧|ていねい}に{説明|せつめい}すればわかってくれるだろう。',
          translationVi:
            'Tôi đã giải thích chi tiết tình hình cho trưởng phòng rồi. Nếu đã giải thích kỹ lưỡng đến mức ấy thì chắc trưởng phòng sẽ hiểu cho thôi.',
          correctKey: 'b',
          grammarPoint: 'あれだけ～ば (điều kiện xác định dựa trên việc đã làm)',
          explanationVi:
            'Từ 「あれだけ丁寧に説明すれば」 (nếu đã giải thích kỹ đến mức ấy) cho thấy hành động giải thích đã được thực hiện xong rồi, nên chọn 「詳しく説明した」.',
          options: [
            {
              key: 'a',
              text: '{課長|かちょう}に{事情|じじょう}をよく{説明|せつめい}してみるつもりだ',
              noteVi: 'Sai: Dự định chưa làm không đi với 「あれだけ丁寧に説明すれば」.',
            },
            {
              key: 'b',
              text: '{課長|かちょう}に{事情|じじょう}を{詳|くわ}しく{説明|せつめい}した',
              noteVi: 'Đúng: Đã giải thích xong nên mới nói 「あれだけ～説明すれば」.',
            },
          ],
        },
        {
          id: 'skb-p3-l03-1-4',
          number: 4,
          prompt:
            '②(___)。{詳|くわ}しく{説明|せつめい}すればわかってくれるだろう。',
          translationVi:
            'Tôi định sẽ thử giải thích rõ tình hình cho trưởng phòng. Nếu giải thích chi tiết thì chắc trưởng phòng sẽ hiểu cho thôi.',
          correctKey: 'a',
          grammarPoint: 'Điều kiện giả định tương lai',
          explanationVi:
            'Ở đây chỉ nói 「詳しく説明すれば」 (nếu giải thích kỹ — giả định cho hành động sắp làm), tương ứng với dự định 「説明してみるつもりだ」.',
          options: [
            {
              key: 'a',
              text: '{課長|かちょう}に{事情|じじょう}をよく{説明|せつめい}してみるつもりだ',
              noteVi: 'Đúng: Dự định sắp thực hiện, hợp với câu giả định phía sau.',
            },
            {
              key: 'b',
              text: '{課長|かちょう}に{事情|じじょう}を{詳|くわ}しく{説明|せつめい}した',
              noteVi: 'Sai: Nếu đã giải thích rồi thì không nói giả định chung chung 「詳しく説明すれば」.',
            },
          ],
        },
        {
          id: 'skb-p3-l03-1-5',
          number: 5,
          prompt:
            '①(___)。{引|ひ}っ{越|こ}したら、{友達|ともだち}をうちに{呼|よ}んで{飲|の}み{会|かい}をしようと{思|おも}う。',
          translationVi:
            'Ngày mai tôi chuyển nhà. Sau khi chuyển nhà xong, tôi định sẽ mời bạn bè đến nhà tổ chức tiệc nhậu.',
          correctKey: 'b',
          grammarPoint: '～たら (sau khi làm xong việc chắc chắn sẽ xảy ra)',
          explanationVi:
            'Vế sau 「～しようと思う」 (tôi định sẽ mời bạn...) mang tính chắc chắn sẽ chuyển nhà, tương ứng với 「あした引っ越す」 (ngày mai chuyển nhà).',
          options: [
            {
              key: 'a',
              text: '{引|ひ}っ{越|こ}すかどうか{迷|まよ}っている',
              noteVi: 'Sai: Đang phân vân thì chưa lên kế hoạch chắc chắn sau khi chuyển nhà.',
            },
            {
              key: 'b',
              text: 'あした{引|ひ}っ{越|こ}す',
              noteVi: 'Đúng: Lịch trình đã chốt, 「引っ越したら」 = sau khi chuyển nhà vào ngày mai.',
            },
            {
              key: 'c',
              text: '{先週|せんしゅう}{引|ひ}っ{越|こ}した',
              noteVi: 'Sai: Đã chuyển từ tuần trước không khớp với 「引っ越したら」 hướng về tương lai.',
            },
          ],
        },
        {
          id: 'skb-p3-l03-1-6',
          number: 6,
          prompt: '②(___)。{引|ひ}っ{越|こ}したら、{通勤|つうきん}が{楽|らく}になった。',
          translationVi: 'Tuần trước tôi đã chuyển nhà. Từ khi chuyển nhà, việc đi làm trở nên nhẹ nhàng hơn.',
          correctKey: 'c',
          grammarPoint: '～たら ～た (kết quả thực tế sau khi làm trong quá khứ)',
          explanationVi:
            'Vế sau kết thúc bằng quá khứ 「楽になった」 (đã trở nên thoải mái hơn), chứng tỏ việc chuyển nhà đã xảy ra rồi nên chọn 「先週引っ越した」.',
          options: [
            { key: 'a', text: '{引|ひ}っ{越|こ}すかどうか{迷|まよ}っている', noteVi: 'Sai: Chưa chuyển nhà.' },
            { key: 'b', text: 'あした{引|ひ}っ{越|こ}す', noteVi: 'Sai: Chưa chuyển nhà.' },
            { key: 'c', text: '{先週|せんしゅう}{引|ひ}っ{越|こ}した', noteVi: 'Đúng: Đã chuyển nhà tuần trước nên mới có kết quả 「楽になった」.' },
          ],
        },
        {
          id: 'skb-p3-l03-1-7',
          number: 7,
          prompt:
            '③(___)。もし{会社|かいしゃ}の{近|ちか}くに{引|ひ}っ{越|こ}したら、{通勤|つうきん}が{楽|らく}になるだろう。',
          translationVi:
            'Tôi đang phân vân không biết có nên chuyển nhà hay không. Nếu chuyển đến gần công ty thì chắc việc đi làm sẽ nhẹ nhàng hơn.',
          correctKey: 'a',
          grammarPoint: 'もし～たら ～だろう (giả định thuần túy)',
          explanationVi:
            'Có 「もし～たら～だろう」 (nếu mà... thì chắc là...), diễn tả giả định khi chưa quyết định chuyển nhà, khớp với 「引っ越すかどうか迷っている」.',
          options: [
            { key: 'a', text: '{引|ひ}っ{越|こ}すかどうか{迷|まよ}っている', noteVi: 'Đúng: Đang phân vân nên đặt giả định 「もし～たら」.' },
            { key: 'b', text: 'あした{引|ひ}っ{越|こ}す', noteVi: 'Sai: Ngày mai chuyển rồi thì không nói 「もし会社の近くに引っ越したら」.' },
            { key: 'c', text: '{先週|せんしゅう}{引|ひ}っ{越|こ}した', noteVi: 'Sai: Đã chuyển rồi.' },
          ],
        },
        {
          id: 'skb-p3-l03-1-8',
          number: 8,
          prompt: '①(___)。こんなに{飲|の}んでは{体|からだ}に{悪|わる}いだろう。',
          translationVi:
            'Ở tiệc tân niên năm nay tôi đã uống quá nhiều rượu. Uống nhiều thế này thì chắc có hại cho sức khỏe lắm đây.',
          correctKey: 'b',
          grammarPoint: 'こんなに～ては (xác định — thực tế đang/đã uống nhiều thế này)',
          explanationVi:
            'Từ chỉ thị 「こんなに」 (nhiều đến thế này) chỉ thực tế đã uống quá nhiều rồi, tương ứng với 「お酒を飲み過ぎた」.',
          options: [
            {
              key: 'a',
              text: '{今年|ことし}の{新年会|しんねんかい}ではお{酒|さけ}を{飲|の}み{過|す}ぎないようにしよう',
              noteVi: 'Sai: Chưa uống thì không dùng 「こんなに飲んでは」.',
            },
            {
              key: 'b',
              text: '{今年|ことし}の{新年会|しんねんかい}ではお{酒|さけ}を{飲|の}み{過|す}ぎた',
              noteVi: 'Đúng: Thực tế đã uống quá nhiều.' },
          ],
        },
        {
          id: 'skb-p3-l03-1-9',
          number: 9,
          prompt: '②(___)。あまりたくさん{飲|の}んでは{体|からだ}に{悪|わる}いだろう。',
          translationVi:
            'Ở tiệc tân niên năm nay hãy cố đừng uống rượu quá chén nhé. Nếu uống nhiều quá thì chắc sẽ hại sức khỏe đấy.',
          correctKey: 'a',
          grammarPoint: 'あまり～ては (giả định cho tương lai)',
          explanationVi:
            '「あまりたくさん飲んでは」 là lời tự nhủ giả định trước khi đi tiệc (nếu uống quá nhiều thì sẽ hại), tương ứng với 「飲み過ぎないようにしよう」.',
          options: [
            {
              key: 'a',
              text: '{今年|ことし}の{新年会|しんねんかい}ではお{酒|さけ}を{飲|の}み{過|す}ぎないようにしよう',
              noteVi: 'Đúng: Đặt quyết tâm trước bữa tiệc, phù hợp giả định.' },
            {
              key: 'b',
              text: '{今年|ことし}の{新年会|しんねんかい}ではお{酒|さけ}を{飲|の}み{過|す}ぎた',
              noteVi: 'Sai: Đã uống rồi thì thường nói 「こんなに飲んでは」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-p3-l03-s2',
      code: '3課 練習2',
      instructionJp:
        '【{第|だい}3{課|か} {練習|れんしゅう}2】どちらか{適当|てきとう}な{方|ほう}を{選|えら}びなさい。\n\n1 {今|いま}のような{人間不信|にんげんふしん}の{社会|しゃかい}では、{正直|しょうじき}であることが{大切|たいせつ}だ。{人々|ひとびと}が{正直|しょうじき}で①(___)、ますます{人|ひと}を{信|しん}じることができなくなる。{人|ひと}を{信|しん}じることは②(___)、{信|しん}じようと③(___)、{何事|なにごと}も{始|はじ}まらない。そして、{人|ひと}を{信|しん}じることが④(___)、{人|ひと}と{協力|きょうりょく}し{合|あ}うことはできない。だからこそ{正直|しょうじき}でありたい。⑤(___){必|かなら}ず{信|しん}じてもらえるとは{限|かぎ}らないけれど……。\n\n2 {地球温暖化|ちきゅうおんだんか}の{問題|もんだい}が{深刻|しんこく}だ。このように{深刻|しんこく}な{状態|じょうたい}に①(___)、もう{解決方法|かいけつほうほう}はないのではないかと{思|おも}ってしまう。このまま{温暖化|おんだんか}が②(___)、それによる{被害|ひがい}はさらに{広|ひろ}がるだろう。{今|いま}の{日本|にほん}の{状態|じょうたい}では、{被害|ひがい}がさらに③(___){経済的|けいざいてき}な{損害|そんがい}は{多大|ただい}なものになってしまう。{何|なん}か{対策|たいさく}を④(___){国民|こくみん}の{不安|ふあん}は{消|き}えないだろう。',
      instructionVi:
        'Bài 3 — Luyện tập 2: Chọn mẫu câu điều kiện phù hợp trong 2 đoạn văn nghị luận.',
      focusTag: '3課: ～ないことには・～にしても・～ようものなら・～ては',
      questions: [
        {
          id: 'skb-p3-l03-2-1',
          number: 1,
          prompt: '{人々|ひとびと}が{正直|しょうじき}で①(___)、ますます{人|ひと}を{信|しん}じることができなくなる。',
          translationVi:
            'Nếu mọi người không trung thực thì càng lúc càng không thể tin tưởng lẫn nhau được.',
          correctKey: 'a',
          grammarPoint: '～なかったら (điều kiện thuận: nếu không ~ thì sẽ ~)',
          explanationVi:
            'Vế sau là hệ quả tiêu cực trực tiếp (càng không thể tin nhau), nên cần điều kiện thuận 「なかったら」 (nếu không trung thực thì). 「ないにせよ」 nghĩa là "cho dù không ~ thì vẫn..." (nghịch chuyển), sai logic.',
          options: [
            { key: 'a', text: 'なかったら', noteVi: 'Đúng: Điều kiện thuận "nếu không trung thực thì...".' },
            { key: 'b', text: 'ないにせよ', noteVi: 'Sai: 「～にせよ」 mang nghĩa nhượng bộ "cho dù không...".' },
          ],
        },
        {
          id: 'skb-p3-l03-2-2',
          number: 2,
          prompt: '{人|ひと}を{信|しん}じることは②(___)、{信|しん}じようと{努力|どりょく}しないことには、{何事|なにごと}も{始|はじ}まらない。',
          translationVi:
            'Cho dù việc tin tưởng người khác là khó khăn đi nữa, nhưng nếu không nỗ lực để tin thì chẳng việc gì bắt đầu được.',
          correctKey: 'b',
          grammarPoint: '～にしても (cho dù ~ đi nữa — nhượng bộ)',
          explanationVi:
            'Mối quan hệ giữa hai vế là nhượng bộ: "cho dù việc tin người khác có khó đi chăng nữa, vẫn phải cố gắng tin". 「～となれば」 (nếu trở thành tình huống ~ thì) không hợp.',
          options: [
            { key: 'a', text: '{難|むずか}しいとなれば', noteVi: 'Sai: Không phải điều kiện xác định thuận.' },
            { key: 'b', text: '{難|むずか}しいにしても', noteVi: 'Đúng: Nhượng bộ "cho dù khó đi nữa".' },
          ],
        },
        {
          id: 'skb-p3-l03-2-3',
          number: 3,
          prompt: '{信|しん}じようと③(___)、{何事|なにごと}も{始|はじ}まらない。',
          translationVi:
            'Nếu không nỗ lực thử tin tưởng người khác thì chẳng có việc gì bắt đầu được.',
          correctKey: 'a',
          grammarPoint: '～ないことには ～ない (nếu không ~ thì không thể ~)',
          explanationVi:
            '「～ないことには、何事も始まらない」 là cặp cấu trúc chuẩn: nếu không làm A thì không có B. 「～ようものなら」 dùng cho hành động lỡ làm sẽ gây hậu quả nghiêm trọng, không hợp nghĩa.',
          options: [
            { key: 'a', text: '{努力|どりょく}しないことには', noteVi: 'Đúng: Điều kiện tất yếu 「～ないことには～ない」.' },
            { key: 'b', text: '{努力|どりょく}しようものなら', noteVi: 'Sai: 「～ようものなら」 mang nghĩa "nếu mà lỡ làm A thì sẽ xảy ra hậu quả xấu B".' },
          ],
        },
        {
          id: 'skb-p3-l03-2-4',
          number: 4,
          prompt: 'そして、{人|ひと}を{信|しん}じることが④(___)、{人|ひと}と{協力|きょうりょく}し{合|あ}うことはできない。',
          translationVi:
            'Và nếu không thể tin tưởng người khác thì cũng không thể hợp tác với nhau được.',
          correctKey: 'a',
          grammarPoint: '～なければ (điều kiện thuận)',
          explanationVi:
            'Cần điều kiện thuận: "nếu không thể tin tưởng thì không thể hợp tác". 「できなくても」 (dù không thể) là nhượng bộ, sai nghĩa.',
          options: [
            { key: 'a', text: 'できなければ', noteVi: 'Đúng: Điều kiện thuận "nếu không thể thì...".' },
            { key: 'b', text: 'できなくても', noteVi: 'Sai: Nghĩa nhượng bộ "cho dù không thể".' },
          ],
        },
        {
          id: 'skb-p3-l03-2-5',
          number: 5,
          prompt: '⑤(___){必|かなら}ず{信|しん}じてもらえるとは{限|かぎ}らないけれど……。',
          translationVi:
            'Cho dù mình có trung thực đi chăng nữa thì cũng chưa chắc nhất định sẽ được người ta tin tưởng, thế nhưng...',
          correctKey: 'a',
          grammarPoint: '～であっても vs ～であるにしろ',
          explanationVi:
            'Câu nói xuất phát từ mong muốn cá nhân 「だからこそ正直でありたい」 (chính vì thế tôi muốn sống trung thực), nên 「正直であっても」 (dù có trung thực) tự nhiên hơn 「～であるにしろ」 (thường dùng liệt kê hoặc giả định khách quan cứng hơn).',
          options: [
            { key: 'a', text: '{正直|しょうじき}であっても', noteVi: 'Đúng: Tự nhiên với câu văn bày tỏ tâm sự cá nhân.' },
            { key: 'b', text: '{正直|しょうじき}であるにしろ', noteVi: 'Sai: 「～にしろ」 thường dùng trong văn phong khách quan hoặc cặp AにしろBにしろ.' },
          ],
        },
        {
          id: 'skb-p3-l03-2-6',
          number: 6,
          prompt: 'このように{深刻|しんこく}な{状態|じょうたい}に①(___)、もう{解決方法|かいけつほうほう}はないのではないかと{思|おも}ってしまう。',
          translationVi:
            'Một khi đã rơi vào tình trạng nghiêm trọng đến thế này thì tôi cứ nghĩ rằng chắc không còn cách giải quyết nào nữa.',
          correctKey: 'b',
          grammarPoint: '～ては (xác định thực trạng trước mắt)',
          explanationVi:
            'Câu đầu đã khẳng định 「地球温暖化の問題が深刻だ」 (vấn đề đang nghiêm trọng rồi) và 「このように」 (như thế này), nên dùng điều kiện xác định 「なっては」. 「なるとすると」 là giả định chưa xảy ra.',
          options: [
            { key: 'a', text: 'なるとすると', noteVi: 'Sai: Dùng cho giả định chưa xảy ra.' },
            { key: 'b', text: 'なっては', noteVi: 'Đúng: Thực tế đã trở nên nghiêm trọng như thế này rồi.' },
          ],
        },
        {
          id: 'skb-p3-l03-2-7',
          number: 7,
          prompt: 'このまま{温暖化|おんだんか}が②(___)、それによる{被害|ひがい}はさらに{広|ひろ}がるだろう。',
          translationVi:
            'Nếu sự nóng lên toàn cầu cứ tiếp tục thế này thì thiệt hại do nó gây ra chắc sẽ còn lan rộng hơn nữa.',
          correctKey: 'a',
          grammarPoint: '～とすれば (nếu giả sử ~ thì — điều kiện thuận)',
          explanationVi:
            'Vế sau là kết quả thuận (nếu tiếp tục nóng lên thì thiệt hại sẽ lan rộng), nên chọn 「進むとすれば」. 「進むとしても」 (dù có tiến triển đi nữa) là nghịch chuyển, sai logic.',
          options: [
            { key: 'a', text: '{進|すす}むとすれば', noteVi: 'Đúng: Giả định thuận "nếu cứ tiếp tục tiến triển như thế".' },
            { key: 'b', text: '{進|すす}むとしても', noteVi: 'Sai: Nhượng bộ nghịch chuyển.' },
          ],
        },
        {
          id: 'skb-p3-l03-2-8',
          number: 8,
          prompt:
            '{今|いま}の{日本|にほん}の{状態|じょうたい}では、{被害|ひがい}がさらに③(___){経済的|けいざいてき}な{損害|そんがい}は{多大|ただい}なものになってしまう。',
          translationVi:
            'Với tình trạng hiện nay của Nhật Bản, nếu thiệt hại mà mở rộng thêm nữa thì tổn thất kinh tế sẽ trở nên vô cùng to lớn.',
          correctKey: 'a',
          grammarPoint: 'Vようものなら (nếu lỡ xảy ra thì hậu quả khôn lường)',
          explanationVi:
            '「～ようものなら」 diễn tả giả định "nếu mà lỡ xảy ra chuyện không hay A thì chắc chắn dẫn tới hậu quả nghiêm trọng B". 「拡大したとなったら」 chỉ tình huống đã/chắc chắn xác định.',
          options: [
            { key: 'a', text: '{拡大|かくだい}しようものなら', noteVi: 'Đúng: Giả định cảnh báo hậu quả nghiêm trọng.' },
            { key: 'b', text: '{拡大|かくだい}したとなったら', noteVi: 'Sai: Dùng cho sự việc đã xác định xảy ra.' },
          ],
        },
        {
          id: 'skb-p3-l03-2-9',
          number: 9,
          prompt: '{何|なん}か{対策|たいさく}を④(___){国民|こくみん}の{不安|ふあん}は{消|き}えないだろう。',
          translationVi:
            'Nếu không nghĩ ra biện pháp đối phó nào đó thì nỗi bất an của người dân chắc sẽ không thể biến mất.',
          correctKey: 'a',
          grammarPoint: '～ないことには ～ない (nếu không ~ thì không thể ~)',
          explanationVi:
            '「考えないことには～消えないだろう」: nếu không làm A thì kết quả B không thể xảy ra. 「考えないとなれば」 (nếu xác định sẽ không nghĩ) sai nghĩa.',
          options: [
            { key: 'a', text: '{考|かんが}えないことには', noteVi: 'Đúng: Điều kiện tất yếu 「～ないことには～ない」.' },
            { key: 'b', text: '{考|かんが}えないとなれば', noteVi: 'Sai: Mang nghĩa "nếu quyết định không nghĩ ra thì...", không hợp ngữ cảnh.' },
          ],
        },
      ],
    },
    // =========================================================================
    // 第4課 視点を動かさない手段-1 自動詞・他動詞、受身・やりもらいの使い分け
    // =========================================================================
    {
      id: 'skb-p3-l04-s1',
      code: '4課 練習1',
      instructionJp:
        '【{第|だい}4{課|か} {練習|れんしゅう}1】どちらか{適当|てきとう}な{方|ほう}を{選|えら}びなさい。\n\n1 この{箱|はこ}は{小|ちい}さいから、これ{以上|いじょう}①(___)。{残|のこ}った{本|ほん}は{本棚|ほんだな}に②(___)。\n2 {帰|かえ}ろうとしたとき①(___)が、その{意味|いみ}がわたしにはわからなかったので、すぐに②(___)。\n3 わたしは{産地直送|さんちちょくそう}の{野菜|やさい}や{果物|くだもの}が{好|す}きだ。インターネットで①(___)ものが、{次|つぎ}の{日|ひ}にはうちに②(___)。うれしい{時間|じかん}だ。{毎回|まいかい}すぐに{産地|さんち}の{人|ひと}に③(___)、「{来週|らいしゅう}もよろしくね。」と{言|い}う。こういうつきあいが{楽|たの}しいのだ。\n4 {昨日|きのう}、{新|あたら}しくできた{図書館|としょかん}へ{行|い}った。{本|ほん}を5{冊|さつ}①(___)。「{本|ほん}を②(___){方|かた}はカウンターへお{申|もう}し{出|で}ください。」と{書|か}いてあった。「{雑誌|ざっし}もいいですか。」と③(___)、「すみません。{雑誌|ざっし}は④(___)んです。」と{言|い}われた。\n5 {昔|むかし}、①(___)この{料理法|りょうりほう}はとても{役|やく}に{立|た}つ。「おいしく{作|つく}るいい{方法|ほうほう}があるから②(___)。{覚|おぼ}えておくといいよ。」と{言|い}って、{作|つく}り{方|かた}を{書|か}いてくれた。この{方法|ほうほう}を、わたしはいつか{自分|じぶん}の{子供|こども}にも③(___)。\n6 {夫|おっと}はテレビのプロ{野球番組|やきゅうばんぐみ}が{好|す}きで、{巨人|きょじん}の{応援|おうえん}をしている。{特|とく}に{阪神|はんしん}には{絶対|ぜったい}に①(___)ようで、もし②(___){機嫌|きげん}が{悪|わる}くなる。{今日|きょう}は③(___)から{良|よ}かったが、「あした④(___)もうテレビは{見|み}ない。」などと{言|い}っている。\n7 {昔|むかし}、かくれんぼという{遊|あそ}びをよくしたものだ。{木|き}の{陰|かげ}や{家|いえ}の{後|うし}ろなどに①(___)いる{子|こ}を{鬼|おに}が②(___){遊|あそ}びである。わたしは{体|からだ}が{大|おお}きかったので、どんなに③(___)つもりでも、すぐに④(___)しまった。また、{宝探|たからさが}しという{遊|あそ}びもよくした。{母|はは}が⑤(___){宝物|たからもの}を{一番|いちばん}たくさん⑥(___){子|こ}が{勝|か}ち。わたしは{母|はは}の⑦(___)をよく{知|し}っていたので、いつも{一番|いちばん}だった。\n8 {先日|せんじつ}、{何度|なんど}か{川田|かわだ}さんのうちに{電話|でんわ}をかけたが、{話|はな}し{中|ちゅう}でなかなか①(___)。{川田|かわだ}さんのお{子|こ}さんが②(___)と{聞|き}いたので、{一言|ひとこと}お{祝|いわ}いを{言|い}おうと{思|おも}ったのだ。{後|あと}で{聞|き}いたら、その{日|ひ}は{朝|あさ}から{電話|でんわ}が{多|おお}く、ずっと③(___)のだそうだ。',
      instructionVi:
        'Bài 4 — Luyện tập 1: Chọn tự động từ / tha động từ, bị động hoặc động từ cho nhận phù hợp để giữ nguyên điểm nhìn (視点) xuyên suốt câu/đoạn văn.',
      focusTag: '4課: Giữ điểm nhìn bằng Tự/Tha động từ & Bị động',
      questions: [
        // Passage 1
        {
          id: 'skb-p3-l04-1-1',
          number: 1,
          prompt: 'この{箱|はこ}は{小|ちい}さいから、これ{以上|いじょう}①(___)。',
          translationVi: 'Cái hộp này nhỏ nên không thể chứa thêm sách được nữa.',
          correctKey: 'b',
          grammarPoint: 'Tự động từ mang nghĩa khả năng (入る = chứa vừa)',
          explanationVi:
            'Khi nói về sức chứa của cái hộp (tính chất tự nhiên, không nhấn mạnh hành động của người), tiếng Nhật dùng tự động từ 「本が入らない」 (sách không vào vừa).',
          options: [
            { key: 'a', text: '{本|ほん}を{入|い}れない', noteVi: 'Sai: Tha động từ 「入れる」 không diễn tả khả năng chứa của cái hộp.' },
            { key: 'b', text: '{本|ほん}が{入|はい}らない', noteVi: 'Đúng: Tự động từ 「入る」 mang nghĩa khả năng chứa vừa.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-2',
          number: 2,
          prompt: '{残|のこ}った{本|ほん}は{本棚|ほんだな}に②(___)。',
          translationVi: 'Những quyển sách còn lại thì nên xếp lên giá sách.',
          correctKey: 'a',
          grammarPoint: 'Hành động có chủ ý của người → Tha động từ (並べる)',
          explanationVi:
            'Đưa ra lời khuyên về hành động con người cần làm đối với số sách còn lại, nên dùng tha động từ 「並べたほうがいい」.',
          options: [
            { key: 'a', text: '{並|なら}べたほうがいい', noteVi: 'Đúng: Tha động từ chỉ hành động chủ động xếp sách.' },
            { key: 'b', text: '{並|なら}んだほうがいい', noteVi: 'Sai: 「並ぶ」 là tự động từ (tự xếp hàng), không dùng khi người xếp sách.' },
          ],
        },
        // Passage 2
        {
          id: 'skb-p3-l04-1-3',
          number: 3,
          prompt: '{帰|かえ}ろうとしたとき①(___)が、',
          translationVi: 'Khi tôi định về thì được anh Yamakawa đưa cho một chiếc hộp nhỏ, nhưng...',
          correctKey: 'b',
          grammarPoint: 'Giữ điểm nhìn ở 「わたし」 bằng thể bị động (～から～を渡された)',
          explanationVi:
            'Chủ ngữ xuyên suốt câu là 「わたし」 (帰ろうとした、わからなかった、返した). Để giữ điểm nhìn ở 「わたし」, ta dùng thể bị động 「山川さんから小さい箱を渡された」.',
          options: [
            { key: 'a', text: '{山川|やまかわ}さんが{小|ちい}さい{箱|はこ}を{渡|わた}した', noteVi: 'Sai: Đổi chủ ngữ sang 山川さん làm gãy điểm nhìn.' },
            { key: 'b', text: '{山川|やまかわ}さんから{小|ちい}さい{箱|はこ}を{渡|わた}された', noteVi: 'Đúng: Giữ nguyên chủ ngữ 「わたし」 với câu bị động.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-4',
          number: 4,
          prompt: 'その{意味|いみ}がわたしにはわからなかったので、すぐに②(___)。',
          translationVi: '...vì tôi không hiểu ý nghĩa của việc đó nên đã trả lại ngay.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ 「わたし」 thực hiện hành động → Tha động từ chủ động (返した)',
          explanationVi:
            '「わたし」 là người trả lại chiếc hộp nên dùng chủ động 「返した」.',
          options: [
            { key: 'a', text: '{返|かえ}した', noteVi: 'Đúng: Hành động chủ động của 「わたし」.' },
            { key: 'b', text: '{返|かえ}された', noteVi: 'Sai: Bị trả lại là ngược nghĩa.' },
          ],
        },
        // Passage 3
        {
          id: 'skb-p3-l04-1-5',
          number: 5,
          prompt: 'インターネットで①(___)ものが、',
          translationVi: 'Những thứ mà tôi đã đặt mua qua internet thì...',
          correctKey: 'a',
          grammarPoint: 'Giữ điểm nhìn ở 「わたし」 (注文した)',
          explanationVi:
            'Chủ thể thực hiện việc đặt hàng là 「わたし」 nên dùng 「注文した」.',
          options: [
            { key: 'a', text: '{注文|ちゅうもん}した', noteVi: 'Đúng: 「わたし」 đặt hàng.' },
            { key: 'b', text: '{注文|ちゅうもん}を{受|う}けた', noteVi: 'Sai: Đó là góc nhìn của người bán (nhận đơn).' },
          ],
        },
        {
          id: 'skb-p3-l04-1-6',
          number: 6,
          prompt: '{次|つぎ}の{日|ひ}にはうちに②(___)。',
          translationVi: '...ngày hôm sau đã được giao đến tận nhà tôi.',
          correctKey: 'b',
          grammarPoint: 'Tự động từ 届く (hàng đến nhà mình)',
          explanationVi:
            'Từ góc nhìn người mua ở nhà chờ hàng, hàng hóa 「うちに届く」 (tự động từ: đến nơi), không dùng tha động từ 「届ける」 (của người giao hàng).',
          options: [
            { key: 'a', text: '{届|とど}ける', noteVi: 'Sai: 「届ける」 là hành động của người giao hàng.' },
            { key: 'b', text: '{届|とど}く', noteVi: 'Đúng: Tự động từ phù hợp điểm nhìn người nhận ở nhà.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-7',
          number: 7,
          prompt: '{毎回|まいかい}すぐに{産地|さんち}の{人|ひと}に③(___)、「{来週|らいしゅう}もよろしくね。」と{言|い}う。',
          translationVi: 'Lần nào tôi cũng gọi điện ngay cho người ở vùng sản xuất và nói "Tuần sau lại nhờ anh nhé".',
          correctKey: 'a',
          grammarPoint: 'Điểm nhìn 「わたし」 gọi điện → 電話をかけて',
          explanationVi:
            'Chủ ngữ 「わたし」 là người gọi điện và nói lời cảm ơn, nên dùng tha động từ 「電話をかけて」.',
          options: [
            { key: 'a', text: '{電話|でんわ}をかけて', noteVi: 'Đúng: 「わたし」 gọi điện cho người bán.' },
            { key: 'b', text: '{電話|でんわ}がかかって', noteVi: 'Sai: Nghĩa là có điện thoại gọi đến.' },
          ],
        },
        // Passage 4
        {
          id: 'skb-p3-l04-1-8',
          number: 8,
          prompt: '{昨日|きのう}、{新|あたら}しくできた{図書館|としょかん}へ{行|い}った。{本|ほん}を5{冊|さつ}①(___)。',
          translationVi: 'Hôm qua tôi đã đến thư viện mới mở. Tôi đã mượn 5 cuốn sách.',
          correctKey: 'a',
          grammarPoint: 'Điểm nhìn người đi thư viện → 借りた (mượn)',
          explanationVi:
            '「わたし」 đi thư viện để mượn sách, nên dùng 「借りた」. 「貸した」 là cho người khác mượn.',
          options: [
            { key: 'a', text: '{借|か}りた', noteVi: 'Đúng: Tôi mượn sách từ thư viện.' },
            { key: 'b', text: '{貸|か}した', noteVi: 'Sai: Tôi cho mượn.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-9',
          number: 9,
          prompt: '「{本|ほん}を②(___){方|かた}はカウンターへお{申|もう}し{出|で}ください。」と{書|か}いてあった。',
          translationVi: 'Ở đó có ghi rằng: "Quý khách nào muốn mượn sách xin vui lòng liên hệ tại quầy."',
          correctKey: 'a',
          grammarPoint: 'Tôn kính ngữ hướng về người đọc/khách mượn sách → お借りになる',
          explanationVi:
            'Chủ ngữ của 「方」 là khách (người đến mượn sách), nên dùng tôn kính ngữ của 「借りる」 là 「お借りになる」. 「お貸しする」 là khiêm nhường ngữ của hành động "cho mượn" (của thư viện).',
          options: [
            { key: 'a', text: 'お{借|か}りになる', noteVi: 'Đúng: Tôn kính ngữ chỉ hành động mượn sách của khách.' },
            { key: 'b', text: 'お{貸|か}しする', noteVi: 'Sai: Không dùng để bổ nghĩa cho 「方」 (người đi mượn).' },
          ],
        },
        {
          id: 'skb-p3-l04-1-10',
          number: 10,
          prompt: '「{雑誌|ざっし}もいいですか。」と③(___)、',
          translationVi: 'Khi tôi hỏi "Tạp chí có được mượn không ạ?" thì...',
          correctKey: 'a',
          grammarPoint: 'Điểm nhìn 「わたし」 hỏi → 聞いたら',
          explanationVi:
            '「わたし」 là người đặt câu hỏi nên dùng 「聞いたら」 (khi tôi hỏi).',
          options: [
            { key: 'a', text: '{聞|き}いたら', noteVi: 'Đúng: Tôi hỏi nhân viên.' },
            { key: 'b', text: '{聞|き}かれたら', noteVi: 'Sai: Nghĩa là "nếu tôi bị hỏi".' },
          ],
        },
        {
          id: 'skb-p3-l04-1-11',
          number: 11,
          prompt: '「すみません。{雑誌|ざっし}は④(___)んです。」と{言|い}われた。',
          translationVi: '...tôi được nhân viên trả lời rằng: "Xin lỗi, tạp chí thì chúng tôi không cho mượn được ạ."',
          correctKey: 'b',
          grammarPoint: 'Lời nhân viên thư viện từ chối cho mượn → お貸しできない',
          explanationVi:
            'Đây là câu nói trực tiếp của nhân viên thư viện (chủ thể là phía thư viện). Phía thư viện "không thể cho mượn" nên dùng khiêm nhường ngữ 「お貸しできない」.',
          options: [
            { key: 'a', text: 'お{借|か}りできない', noteVi: 'Sai: Nhân viên không phải người đi mượn.' },
            { key: 'b', text: 'お{貸|か}しできない', noteVi: 'Đúng: Phía thư viện không thể cho khách mượn.' },
          ],
        },
        // Passage 5
        {
          id: 'skb-p3-l04-1-12',
          number: 12,
          prompt: '{昔|むかし}、①(___)この{料理法|りょうりほう}はとても{役|やく}に{立|た}つ。',
          translationVi: 'Cách nấu ăn mà ngày xưa tôi được mẹ dạy cho rất hữu ích.',
          correctKey: 'b',
          grammarPoint: 'Giữ điểm nhìn ở 「わたし」 → 母から教わった (được mẹ dạy)',
          explanationVi:
            'Mẹ truyền đạt cho mình, nhìn từ phía người nhận kiến thức (わたし) dùng 「母から教わった」.',
          options: [
            { key: 'a', text: '{母|はは}が{教|おし}えた', noteVi: 'Sai: Đổi góc nhìn sang mẹ.' },
            { key: 'b', text: '{母|はは}から{教|おそ}わった', noteVi: 'Đúng: Tôi được mẹ dạy (giữ điểm nhìn ở 「わたし」).' },
          ],
        },
        {
          id: 'skb-p3-l04-1-13',
          number: 13,
          prompt: '「おいしく{作|つく}るいい{方法|ほうほう}があるから②(___)。{覚|おぼ}えておくといいよ。」と{言|い}って、',
          translationVi: 'Mẹ nói "Có cách hay để nấu ngon đấy, mẹ dạy cho nhé. Con nhớ lấy nhé" rồi...',
          correctKey: 'a',
          grammarPoint: 'Lời nói trực tiếp của mẹ → 教えるね',
          explanationVi:
            'Trong ngoặc kép là lời của mẹ nói với con: "mẹ dạy cho con nhé" → 「教えるね」.',
          options: [
            { key: 'a', text: '{教|おし}えるね', noteVi: 'Đúng: Mẹ nói sẽ dạy cho con.' },
            { key: 'b', text: '{教|おそ}わるね', noteVi: 'Sai: Nghĩa là "mẹ sẽ học từ con nhé".' },
          ],
        },
        {
          id: 'skb-p3-l04-1-14',
          number: 14,
          prompt: 'この{方法|ほうほう}を、わたしはいつか{自分|じぶん}の{子供|こども}にも③(___)。',
          translationVi: 'Cách này, một ngày nào đó tôi cũng muốn dạy lại cho con của mình.',
          correctKey: 'a',
          grammarPoint: '「わたし」 truyền đạt cho con → 教えたい',
          explanationVi:
            'Chủ ngữ là 「わたし」 muốn truyền dạy cho con mình nên dùng 「教えたい」.',
          options: [
            { key: 'a', text: '{教|おし}えたい', noteVi: 'Đúng: Tôi muốn dạy cho con.' },
            { key: 'b', text: '{教|おそ}わりたい', noteVi: 'Sai: Nghĩa là "tôi muốn được con dạy".' },
          ],
        },
        // Passage 6
        {
          id: 'skb-p3-l04-1-15',
          number: 15,
          prompt: '{夫|おっと}はテレビのプロ{野球番組|やきゅうばんぐみ}が{好|す}きで、{巨人|きょじん}の{応援|おうえん}をしている。{特|とく}に{阪神|はんしん}には{絶対|ぜったい}に①(___)ようで、',
          translationVi: 'Chồng tôi thích xem bóng chày và cổ vũ đội Kyojin. Đặc biệt anh ấy có vẻ tuyệt đối không muốn đội mình thua đội Hanshin...',
          correctKey: 'a',
          grammarPoint: 'Cổ vũ đội Kyojin → mong không thua đối thủ (負けてほしくない)',
          explanationVi:
            'Người chồng cổ vũ đội Kyojin nên không muốn Kyojin thua đội đối thủ Hanshin → 「負けてほしくない」.',
          options: [
            { key: 'a', text: '{負|ま}けてほしくない', noteVi: 'Đúng: Không muốn đội mình ủng hộ bị thua.' },
            { key: 'b', text: '{負|ま}けてほしい', noteVi: 'Sai: Mong đội mình thua là ngược logic.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-16',
          number: 16,
          prompt: 'もし②(___){機嫌|きげん}が{悪|わる}くなる。',
          translationVi: 'Nếu mà thua thì tâm trạng anh ấy trở nên cáu kỉnh.',
          correctKey: 'b',
          grammarPoint: 'Nếu đội mình thua → 負けたら (tâm trạng xấu đi)',
          explanationVi:
            'Khi đội Kyojin thua (負けたら) thì chồng tôi mới bực bội (機嫌が悪くなる).',
          options: [
            { key: 'a', text: '{勝|か}ったら', noteVi: 'Sai: Thắng thì không cáu.' },
            { key: 'b', text: '{負|ま}けたら', noteVi: 'Đúng: Nếu thua thì tâm trạng tệ đi.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-17',
          number: 17,
          prompt: '{今日|きょう}は③(___)から{良|よ}かったが、',
          translationVi: 'Hôm nay thắng nên may quá, nhưng...',
          correctKey: 'a',
          grammarPoint: 'Hôm nay thắng → 勝ったから良かった',
          explanationVi:
            'Vế sau là 「良かったが」 (may mà tốt / đỡ quá, nhưng...), nên hôm nay đội Kyojin đã thắng 「勝った」.',
          options: [
            { key: 'a', text: '{勝|か}った', noteVi: 'Đúng: Thắng nên mới 「良かった」.' },
            { key: 'b', text: '{負|ま}けた', noteVi: 'Sai: Thua thì không thể 「良かった」.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-18',
          number: 18,
          prompt: '「あした④(___)もうテレビは{見|み}ない。」などと{言|い}っている。',
          translationVi: '...anh ấy nói những câu như "Ngày mai mà thua nữa là tôi không xem tivi nữa đâu."',
          correctKey: 'b',
          grammarPoint: 'Nếu ngày mai thua → 負けたら',
          explanationVi:
            'Hành động dỗi 「もうテレビは見ない」 xảy ra khi đội nhà bị thua 「負けたら」.',
          options: [
            { key: 'a', text: '{勝|か}ったら', noteVi: 'Sai: Thắng thì vẫn xem.' },
            { key: 'b', text: '{負|ま}けたら', noteVi: 'Đúng: Nếu thua thì dỗi không xem nữa.' },
          ],
        },
        // Passage 7
        {
          id: 'skb-p3-l04-1-19',
          number: 19,
          prompt: '{木|き}の{陰|かげ}や{家|いえ}の{後|うし}ろなどに①(___)いる{子|こ}を',
          translationVi: 'Những đứa trẻ đang trốn ở sau gốc cây hay sau nhà...',
          correctKey: 'a',
          grammarPoint: 'Tự động từ 隠れる (tự mình ẩn nấp/trốn)',
          explanationVi:
            'Đứa trẻ tự giấu mình (trốn) là tự động từ 「隠れている」. 「隠している」 là tha động từ (giấu vật gì đó).',
          options: [
            { key: 'a', text: '{隠|かく}れて', noteVi: 'Đúng: Tự động từ chỉ hành động tự đi trốn.' },
            { key: 'b', text: '{隠|かく}して', noteVi: 'Sai: Tha động từ "giấu cái gì đó".' },
          ],
        },
        {
          id: 'skb-p3-l04-1-20',
          number: 20,
          prompt: '{鬼|おに}が②(___){遊|あそ}びである。',
          translationVi: '...là trò chơi mà người đi tìm (quỷ) sẽ tìm thấy.',
          correctKey: 'b',
          grammarPoint: 'Tha động từ 見つける (người đi tìm phát hiện ra)',
          explanationVi:
            'Chủ ngữ là 「鬼が」 (người đóng vai đi tìm) và tân ngữ là 「～いる子を」 (những đứa trẻ đang trốn), nên phải dùng tha động từ 「見つける」.',
          options: [
            { key: 'a', text: '{見|み}つかる', noteVi: 'Sai: Tự động từ không đi với tân ngữ 「～子を」.' },
            { key: 'b', text: '{見|み}つける', noteVi: 'Đúng: Tha động từ 「鬼が子をみつける」.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-21',
          number: 21,
          prompt: 'わたしは{体|からだ}が{大|おお}きかったので、どんなに③(___)つもりでも、',
          translationVi: 'Vì thân hình tôi to lớn nên dù có định trốn kỹ đến thế nào đi nữa...',
          correctKey: 'a',
          grammarPoint: 'Tự động từ 隠れる (tự trốn)',
          explanationVi:
            '「わたし」 tự đi trốn nên dùng tự động từ 「隠れた」.',
          options: [
            { key: 'a', text: '{隠|かく}れた', noteVi: 'Đúng: Tự động từ (tôi trốn).' },
            { key: 'b', text: '{隠|かく}した', noteVi: 'Sai: Tha động từ (giấu vật gì).' },
          ],
        },
        {
          id: 'skb-p3-l04-1-22',
          number: 22,
          prompt: 'すぐに④(___)しまった。',
          translationVi: '...cũng bị tìm thấy ngay lập tức.',
          correctKey: 'a',
          grammarPoint: 'Điểm nhìn 「わたし」 → 自発・自動詞 見つかってしまった',
          explanationVi:
            'Giữ chủ ngữ 「わたし」: tôi bị tìm thấy ngay → tự động từ 「見つかってしまった」. 「見つけてしまった」 là tôi đi tìm thấy ai đó.',
          options: [
            { key: 'a', text: '{見|み}つかって', noteVi: 'Đúng: Chủ ngữ 「わたし」 bị tìm thấy.' },
            { key: 'b', text: '{見|み}つけて', noteVi: 'Sai: Tha động từ mang nghĩa tôi tìm thấy người khác.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-23',
          number: 23,
          prompt: '{母|はは}が⑤(___){宝物|たからもの}を',
          translationVi: 'Kho báu mà mẹ đã giấu...',
          correctKey: 'b',
          grammarPoint: 'Tha động từ 隠す (mẹ giấu đồ vật)',
          explanationVi:
            'Mẹ giấu đồ vật (宝物を) nên dùng tha động từ 「隠した」.',
          options: [
            { key: 'a', text: '{隠|かく}れた', noteVi: 'Sai: Tự động từ không dùng cho việc giấu vật.' },
            { key: 'b', text: '{隠|かく}した', noteVi: 'Đúng: Tha động từ 「母が宝物を隠した」.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-24',
          number: 24,
          prompt: '{一番|いちばん}たくさん⑥(___){子|こ}が{勝|か}ち。',
          translationVi: '...đứa trẻ nào tìm thấy được nhiều nhất sẽ thắng.',
          correctKey: 'b',
          grammarPoint: 'Tha động từ 見つける (đứa trẻ tìm thấy kho báu)',
          explanationVi:
            'Tân ngữ là 「宝物を」 (tìm thấy kho báu) và chủ thể là 「子」 nên dùng tha động từ 「見つけた」.',
          options: [
            { key: 'a', text: '{見|み}つかった', noteVi: 'Sai: Tự động từ không nhận 「宝物を」 làm tân ngữ.' },
            { key: 'b', text: '{見|み}つけた', noteVi: 'Đúng: Tha động từ 「宝物を見つけた子」.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-25',
          number: 25,
          prompt: 'わたしは{母|はは}の⑦(___)をよく{知|し}っていたので、いつも{一番|いちばん}だった。',
          translationVi: 'Vì tôi biết rất rõ cách giấu đồ của mẹ nên lúc nào cũng về nhất.',
          correctKey: 'b',
          grammarPoint: 'Danh từ hóa từ tha động từ 隠す → 隠し方 (cách giấu)',
          explanationVi:
            'Mẹ là người giấu kho báu (tha động từ 隠す) nên cách giấu của mẹ là 「隠し方」.',
          options: [
            { key: 'a', text: '{隠|かく}れ{方|かた}', noteVi: 'Sai: 「隠れ方」 là cách tự trốn của mẹ.' },
            { key: 'b', text: '{隠|かく}し{方|かた}', noteVi: 'Đúng: 「隠し方」 là cách mẹ giấu kho báu.' },
          ],
        },
        // Passage 8
        {
          id: 'skb-p3-l04-1-26',
          number: 26,
          prompt: '{先日|せんじつ}、{何度|なんど}か{川田|かわだ}さんのうちに{電話|でんわ}をかけたが、{話|はな}し{中|ちゅう}でなかなか①(___)。',
          translationVi: 'Hôm trước tôi đã gọi điện đến nhà anh Kawada mấy lần, nhưng vì máy bận nên mãi không kết nối được.',
          correctKey: 'b',
          grammarPoint: 'Tự động từ つながる (đường dây điện thoại kết nối)',
          explanationVi:
            'Khi nói máy điện thoại không thông/không kết nối được, tiếng Nhật dùng tự động từ 「電話がつながらなかった」.',
          options: [
            { key: 'a', text: 'つなげられなかった', noteVi: 'Sai: 「つなげる」 là tha động từ (nối dây/nối máy cho ai).' },
            { key: 'b', text: 'つながらなかった', noteVi: 'Đúng: Tự động từ dùng cho cuộc gọi không thông máy.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-27',
          number: 27,
          prompt: '{川田|かわだ}さんのお{子|こ}さんが②(___)と{聞|き}いたので、{一言|ひとこと}お{祝|いわ}いを{言|い}おうと{思|おも}ったのだ。',
          translationVi: 'Vì nghe tin con của anh Kawada đã thi đỗ nên tôi định nói một lời chúc mừng.',
          correctKey: 'b',
          grammarPoint: '試験に受かる (thi đỗ) vs 試験を受ける (đi thi)',
          explanationVi:
            'Vế sau là 「一言お祝いを言おう」 (định nói lời chúc mừng), nên sự việc phải là 「試験に受かった」 (đã thi đỗ).',
          options: [
            { key: 'a', text: '{試験|しけん}を{受|う}けた', noteVi: 'Sai: Mới đi thi chưa có kết quả thì không chúc mừng đỗ.' },
            { key: 'b', text: '{試験|しけん}に{受|う}かった', noteVi: 'Đúng: Đã thi đỗ nên gọi chúc mừng.' },
          ],
        },
        {
          id: 'skb-p3-l04-1-28',
          number: 28,
          prompt: '{後|あと}で{聞|き}いたら、その{日|ひ}は{朝|あさ}から{電話|でんわ}が{多|おお}く、ずっと③(___)のだそうだ。',
          translationVi: 'Sau này hỏi ra mới biết, hôm đó từ sáng đã có rất nhiều cuộc gọi đến, nghe nói điện thoại cứ reo suốt.',
          correctKey: 'b',
          grammarPoint: 'Tự động từ 鳴る (chuông điện thoại tự reo)',
          explanationVi:
            'Chủ thể ở nhà anh Kawada nghe chuông reo liên tục không nhấn mạnh ai bấm chuông, dùng tự động từ 「電話が鳴っていた」.',
          options: [
            { key: 'a', text: '{電話|でんわ}を{鳴|な}らしていた', noteVi: 'Sai: Tha động từ 「鳴らす」 nghĩa là ai đó cố tình làm cho nó kêu.' },
            { key: 'b', text: '{電話|でんわ}が{鳴|な}っていた', noteVi: 'Đúng: Tự động từ chỉ điện thoại reo liên tục.' },
          ],
        },
      ],
    },
    // =========================================================================
    // 第5課 視点を動かさない手段-2 「～てくる・～ていく」の使い分け
    // =========================================================================
    {
      id: 'skb-p3-l05-s1',
      code: '5課 練習1',
      instructionJp:
        '【{第|だい}5{課|か} {練習|れんしゅう}1】どちらか{適当|てきとう}な{方|ほう}を{選|えら}びなさい。',
      instructionVi:
        'Bài 5 — Luyện tập 1: Chọn ～てくる (hướng về phía người nói / từ quá khứ đến hiện tại) hoặc ～ていく (rời xa người nói / từ hiện tại về tương lai).',
      focusTag: '5課: Hướng không gian & thời gian của ～てくる／～ていく',
      questions: [
        {
          id: 'skb-p3-l05-1-1',
          number: 1,
          prompt: '{幸|しあわ}せは{歩|ある}いて(___)。{自分|じぶん}で{求|もと}めなければならないのだ。',
          translationVi: 'Hạnh phúc không tự đi bộ tìm đến đâu. Mình phải tự đi tìm lấy nó.',
          correctKey: 'a',
          grammarPoint: 'Tiến về phía người nói → ～てくる (こない)',
          explanationVi:
            'Hạnh phúc hướng về phía bản thân mình ("đến với mình") nên dùng 「歩いてこない」 (không tự đi đến).',
          options: [
            { key: 'a', text: 'こない', noteVi: 'Đúng: Hướng tiến lại gần người nói.' },
            { key: 'b', text: 'いかない', noteVi: 'Sai: Hướng rời xa người nói.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-2',
          number: 2,
          prompt: '{山田君|やまだくん}から「{子供|こども}を{連|つ}れて(___)いい？」という{電話|でんわ}があった。',
          translationVi: 'Anh Yamada gọi điện hỏi tôi: "Tôi dẫn theo con đi cùng có được không?"',
          correctKey: 'b',
          grammarPoint: 'Điểm nhìn của người nói trong câu nói trực tiếp (anh Yamada đi tới chỗ tôi)',
          explanationVi:
            'Trong lời thoại của Yamada khi gọi điện, anh ấy nói từ vị trí của anh ấy hướng tới chỗ người nghe (tức là đi từ chỗ anh ấy tới chỗ người nghe), nên Yamada nói 「連れていってもいい？」.',
          options: [
            { key: 'a', text: 'きても', noteVi: 'Sai: Yamada không thể nói "đến" nếu xét từ điểm nhìn di chuyển của chính Yamada tới nơi khác.' },
            { key: 'b', text: 'いっても', noteVi: 'Đúng: Yamada hỏi từ vị trí của anh ấy "đưa con đi (tới chỗ bạn) được không?".' },
          ],
        },
        {
          id: 'skb-p3-l05-1-3',
          number: 3,
          prompt: '{入院中|にゅういんちゅう}の{夫|おっと}は{会社|かいしゃ}の{同僚|どうりょう}が{見舞|みま}いにお{金|かね}を{持|も}って(___)のが{嫌|いや}でたまらないらしい。',
          translationVi:
            'Người chồng đang nằm viện có vẻ rất khó chịu khi đồng nghiệp công ty mang tiền đến thăm bệnh.',
          correctKey: 'a',
          grammarPoint: 'Điểm nhìn đặt ở người chồng (trong bệnh viện) → 持ってくる',
          explanationVi:
            'Người chồng đang ở bệnh viện, đồng nghiệp từ ngoài mang tiền tiến vào chỗ anh ấy (tiến về phía chủ thể/người thân), nên dùng 「持ってくる」.',
          options: [
            { key: 'a', text: 'くる', noteVi: 'Đúng: Hướng tiến về phía người chồng đang nằm viện.' },
            { key: 'b', text: 'いく', noteVi: 'Sai: Hướng đi xa khỏi.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-4',
          number: 4,
          prompt: '{玄関|げんかん}の{外|そと}に{出|で}て{待|ま}っていると、{子供|こども}たちは「お{祭|まつ}り、{楽|たの}しかったよ。」と{言|い}って、{帰|かえ}って(___)。',
          translationVi:
            'Khi tôi ra ngoài cửa đợi thì bọn trẻ nói "Lễ hội vui lắm ạ" rồi đi về.',
          correctKey: 'a',
          grammarPoint: 'Người nói ở nhà đợi, con cái trở về nhà → 帰ってきた',
          explanationVi:
            'Người nói đang đứng ở cửa nhà chờ, bọn trẻ di chuyển về phía người nói (về nhà) nên dùng 「帰ってきた」.',
          options: [
            { key: 'a', text: 'きた', noteVi: 'Đúng: Bọn trẻ về hướng người nói đang đứng đợi.' },
            { key: 'b', text: 'いった', noteVi: 'Sai: 「帰っていった」 là đi về nhà họ (rời xa người nói).' },
          ],
        },
        {
          id: 'skb-p3-l05-1-5',
          number: 5,
          prompt: 'お{客様|きゃくさま}は「おじゃましました。」と{言|い}って、{帰|かえ}って(___)。',
          translationVi: 'Vị khách nói "Xin phép làm phiền (tôi xin về)" rồi đi về.',
          correctKey: 'b',
          grammarPoint: 'Khách rời khỏi nhà người nói → 帰っていった',
          explanationVi:
            'Người nói ở nhà mình, vị khách rời khỏi chỗ người nói để về nhà khách nên dùng 「帰っていった」.',
          options: [
            { key: 'a', text: 'きた', noteVi: 'Sai: Khách không đi về phía người nói.' },
            { key: 'b', text: 'いった', noteVi: 'Đúng: Khách rời xa khỏi vị trí người nói.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-6',
          number: 6,
          prompt: '{父|ちち}は、「あ、たばこがない。ちょっと{買|か}って①(___)。」と{言|い}って、',
          translationVi: 'Bố nói: "À, hết thuốc lá rồi. Bố ra mua một chút rồi về." rồi...',
          correctKey: 'a',
          grammarPoint: '～てくる (đi làm gì rồi quay lại điểm xuất phát)',
          explanationVi:
            '「ちょっと買ってくる」 là mẫu cố định: đi mua rồi quay trở lại ngay điểm ban đầu (nhà).',
          options: [
            { key: 'a', text: 'くる', noteVi: 'Đúng: Đi mua rồi quay lại.' },
            { key: 'b', text: 'いく', noteVi: 'Sai: 「買っていく」 nghĩa là mua trên đường đi luôn không quay lại.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-7',
          number: 7,
          prompt: '…と{言|い}って、{出|で}て②(___)。',
          translationVi: '...nói vậy rồi bố đi ra ngoài.',
          correctKey: 'b',
          grammarPoint: 'Người nói ở trong nhà, bố đi ra ngoài → 出ていった',
          explanationVi:
            'Người nói đang ở trong nhà chứng kiến bố bước ra khỏi nhà (rời xa mình), nên dùng 「出ていった」.',
          options: [
            { key: 'a', text: 'きた', noteVi: 'Sai: 「出てきた」 dùng khi người nói ở bên ngoài thấy ai đó bước ra.' },
            { key: 'b', text: 'いった', noteVi: 'Đúng: Bố đi ra xa khỏi vị trí người nói trong nhà.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-8',
          number: 8,
          prompt: '{駅|えき}で{偶然|ぐうぜん}{会|あ}った{友人|ゆうじん}に{昼|ひる}ご{飯|はん}に{誘|さそ}われたが、{食|た}べて(___)から、と{言|い}って、{断|ことわ}った。',
          translationVi:
            'Tôi được người bạn tình cờ gặp ở ga rủ đi ăn trưa, nhưng tôi đã từ chối vì bảo "Tôi ăn trước khi đến đây rồi".',
          correctKey: 'a',
          grammarPoint: '食べてくる (làm gì trước khi đến địa điểm hiện tại)',
          explanationVi:
            'Đứng tại nhà ga (hiện tại), người nói đã ăn ở nhà/quán trước rồi mới đi đến ga, nên dùng 「食べてきた」.',
          options: [
            { key: 'a', text: 'きた', noteVi: 'Đúng: Ăn xong rồi mới đến nơi gặp bạn.' },
            { key: 'b', text: 'いった', noteVi: 'Sai: 「食べていった」 nghĩa là ăn trước khi rời khỏi đây đi nơi khác.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-9',
          number: 9,
          prompt: '{高校|こうこう}を{卒業|そつぎょう}してからずっと{父|ちち}の{店|みせ}を{手伝|てつだ}って(___)が、そろそろ{独立|どくりつ}しようと{思|おも}っている。',
          translationVi:
            'Từ sau khi tốt nghiệp cấp 3 tôi đã luôn phụ giúp cửa hàng của bố đến tận bây giờ, nhưng tôi nghĩ sắp tới mình sẽ ra làm riêng.',
          correctKey: 'a',
          grammarPoint: '～てきた (liên tục từ quá khứ đến hiện tại)',
          explanationVi:
            'Hành động phụ giúp bắt đầu từ quá khứ (tốt nghiệp cấp 3) kéo dài liên tục đến hiện tại, nên dùng 「手伝ってきた」.',
          options: [
            { key: 'a', text: 'きた', noteVi: 'Đúng: Tiếp diễn từ quá khứ đến thời điểm hiện tại.' },
            { key: 'b', text: 'いった', noteVi: 'Sai: 「～ていった」 không diễn tả quá trình kéo dài tới hiện tại của người nói.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-10',
          number: 10,
          prompt: '{次|つぎ}のオリンピックを{目指|めざ}して{頑張|がんば}って(___)と{思|おも}っています。',
          translationVi: 'Tôi dự định sẽ tiếp tục cố gắng hướng tới kỳ Olympic tiếp theo.',
          correctKey: 'b',
          grammarPoint: '～ていく (tiếp tục từ hiện tại hướng về tương lai)',
          explanationVi:
            'Ý chí cố gắng từ bây giờ trở về sau (hướng tới Olympic tương lai) dùng 「頑張っていこう」.',
          options: [
            { key: 'a', text: 'こよう', noteVi: 'Sai: 「～てくる」 không dùng cho ý chí tiếp tục về tương lai.' },
            { key: 'b', text: 'いこう', noteVi: 'Đúng: Hướng tới tương lai từ thời điểm hiện tại.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-11',
          number: 11,
          prompt: '{退院後|たいいんご}、だんだん{体力|たいりょく}がついて①(___)ので、{来週|らいしゅう}からは{出社|しゅっしゃ}しようと{思|おも}っています。',
          translationVi:
            'Sau khi xuất viện, thể lực dần dần đã hồi phục lại nên từ tuần sau tôi định sẽ đi làm lại.',
          correctKey: 'a',
          grammarPoint: '～てきました (biến đổi tiến triển từ quá khứ đến hiện tại)',
          explanationVi:
            'Quá trình thể lực tăng dần từ lúc xuất viện cho đến bây giờ dùng 「ついてきました」.',
          options: [
            { key: 'a', text: 'きました', noteVi: 'Đúng: Biến đổi tiến triển đến hiện tại.' },
            { key: 'b', text: 'いきました', noteVi: 'Sai: Không dùng cho biến đổi đã tiến triển tới hiện tại.' },
          ],
        },
        {
          id: 'skb-p3-l05-1-12',
          number: 12,
          prompt: 'これからは{無理|むり}しないでやって②(___)から、{大丈夫|だいじょうぶ}です。',
          translationVi: 'Từ nay trở đi tôi sẽ làm việc vừa sức không gắng quá nên không sao đâu.',
          correctKey: 'b',
          grammarPoint: 'これからは + ～ていきます (tiếp tục trong tương lai)',
          explanationVi:
            'Có từ 「これからは」 (từ nay về sau), hướng về tương lai nên dùng 「やっていきます」.',
          options: [
            { key: 'a', text: 'きます', noteVi: 'Sai: Không hợp với 「これからは」.' },
            { key: 'b', text: 'いきます', noteVi: 'Đúng: Tiếp tục thực hiện trong tương lai.' },
          ],
        },
      ],
    },
    {
      id: 'skb-p3-l05-s2',
      code: '5課 練習2',
      instructionJp:
        '【{第|だい}5{課|か} {練習|れんしゅう}2】{適当|てきとう}なものを{選|えら}びなさい。',
      instructionVi:
        'Bài 5 — Luyện tập 2: Chọn đáp án đúng nhất giữa Vる／Vた, ～てくる và ～ていく.',
      focusTag: '5課: Phân biệt ～てくる／～ていく và dạng đơn',
      questions: [
        {
          id: 'skb-p3-l05-2-1',
          number: 1,
          prompt:
            'わたしは{教室|きょうしつ}の{外|そと}の{廊下|ろうか}でリンさんと{立|た}ち{話|ばなし}をした。その後{彼女|かのじょ}は{教室|きょうしつ}に(___)。',
          translationVi:
            'Tôi đứng nói chuyện phiếm với chị Lin ở hành lang bên ngoài lớp học. Sau đó cô ấy đi vào lớp.',
          correctKey: 'c',
          grammarPoint: 'Người nói ở hành lang, Lin đi vào trong lớp (rời xa người nói) → 入っていった',
          explanationVi:
            'Vị trí của người nói 「わたし」 là ở hành lang ngoài lớp học. Lin từ hành lang đi vào trong phòng học (đi xa khỏi người nói), nên dùng 「入っていった」.',
          options: [
            { key: 'a', text: '{入|はい}っていた', noteVi: 'Sai: Nghĩa là "đã ở sẵn trong lớp", sai nghĩa.' },
            { key: 'b', text: '{入|はい}ってきた', noteVi: 'Sai: Chỉ dùng nếu người nói đang ở trong lớp.' },
            { key: 'c', text: '{入|はい}っていった', noteVi: 'Đúng: Cô ấy rời hành lang đi vào lớp.' },
          ],
        },
        {
          id: 'skb-p3-l05-2-2',
          number: 2,
          prompt:
            '{今度|こんど}(___){隣|となり}の{部屋|へや}の{人|ひと}はすごいボリュームで{音楽|おんがく}を{聞|き}く。うるさくて{困|こま}っている。',
          translationVi:
            'Người vừa mới chuyển đến phòng bên cạnh dạo này nghe nhạc âm lượng cực lớn. Ồn ào quá làm tôi rất khổ sở.',
          correctKey: 'b',
          grammarPoint: 'Chuyển đến gần nơi ở của người nói → 引っ越してきた',
          explanationVi:
            'Hàng xóm chuyển đến sống ngay cạnh phòng mình (tiến lại gần phạm vi của người nói), nên dùng 「引っ越してきた」.',
          options: [
            { key: 'a', text: '{引|ひ}っ{越|こ}した', noteVi: 'Sai: Không rõ hướng chuyển đến gần hay chuyển đi.' },
            { key: 'b', text: '{引|ひ}っ{越|こ}してきた', noteVi: 'Đúng: Chuyển đến sống cạnh mình.' },
            { key: 'c', text: '{引|ひ}っ{越|こ}していった', noteVi: 'Sai: Nghĩa là chuyển đi nơi khác rồi.' },
          ],
        },
        {
          id: 'skb-p3-l05-2-3',
          number: 3,
          prompt:
            'リンさんはときどき{真夜中|まよなか}に{電話|でんわ}を(___)。そんな{時|とき}は、{次|つぎ}の{日|ひ}{眠|ねむ}くてたまらない。',
          translationVi:
            'Chị Lin thỉnh thoảng lại gọi điện đến cho tôi vào lúc nửa đêm. Những lúc như thế, hôm sau tôi buồn ngủ không chịu nổi.',
          correctKey: 'b',
          grammarPoint: 'Hành động hướng về phía người nói → かけてくる',
          explanationVi:
            'Lin là người gọi điện TỚI cho người nói (hướng về phía mình), nên dùng 「かけてくる」.',
          options: [
            { key: 'a', text: 'かける', noteVi: 'Sai: Thiếu hướng tác động về phía người nói.' },
            { key: 'b', text: 'かけてくる', noteVi: 'Đúng: Gọi điện đến cho người nói.' },
            { key: 'c', text: 'かけていく', noteVi: 'Sai: Không dùng khi nói người khác gọi tới mình.' },
          ],
        },
        {
          id: 'skb-p3-l05-2-4',
          number: 4,
          prompt:
            '20{年|ねん}ぶりにふるさとの{海|うみ}へ{行|い}ってみた。{懐|なつ}かしかった。{子供|こども}のころよく(___)。',
          translationVi:
            'Sau 20 năm tôi thử về lại vùng biển quê hương. Thật hoài niệm. Hồi nhỏ tôi thường hay bơi ở đây.',
          correctKey: 'a',
          grammarPoint: 'Hành động lặp lại hồi nhỏ tại một nơi → 泳いだものだ (không dùng てくる/ていく)',
          explanationVi:
            'Động từ 「泳ぐ」 ở đây chỉ hoạt động vui chơi thường làm hồi nhỏ tại biển, không mang nghĩa di chuyển hướng tới hay rời xa người nói, nên dùng 「泳いだものだ」.',
          options: [
            { key: 'a', text: '{泳|およ}いだものだ', noteVi: 'Đúng: Hồi ức về thói quen thời thơ ấu.' },
            { key: 'b', text: '{泳|およ}いできたものだ', noteVi: 'Sai: Không hợp ngữ cảnh hồi ức.' },
            { key: 'c', text: '{泳|およ}いでいったものだ', noteVi: 'Sai: Không mang nghĩa di chuyển hướng đi xa.' },
          ],
        },
        {
          id: 'skb-p3-l05-2-5',
          number: 5,
          prompt: '{駅|えき}のホームで{男|おとこ}がわたしに(___)。すぐに{逃|に}げられなかった。',
          translationVi:
            'Trên sân ga, một người đàn ông đã lao vào túm lấy tôi. Tôi đã không thể chạy thoát ngay được.',
          correctKey: 'b',
          grammarPoint: 'Tác động bất ngờ hướng về phía 「わたし」 → つかみかかってきた',
          explanationVi:
            'Người đàn ông lao tới túm lấy 「わたし」 (hướng về phía người nói), nên dùng 「つかみかかってきた」.',
          options: [
            { key: 'a', text: 'つかみかかっていた', noteVi: 'Sai: Không diễn tả hành động đột ngột lao tới.' },
            { key: 'b', text: 'つかみかかってきた', noteVi: 'Đúng: Lao về phía người nói để túm lấy.' },
            { key: 'c', text: 'つかみかかっていった', noteVi: 'Sai: Hướng rời xa.' },
          ],
        },
      ],
    },
    {
      id: 'skb-p3-l05-s3',
      code: '5課 練習3',
      instructionJp:
        '【{第|だい}5{課|か} {練習|れんしゅう}3】「くる・いく」を{適当|てきとう}な{形|かたち}にして、___の{上|うえ}に{書|か}きなさい。また、この{話|はなし}をしたときの{話者|わしゃ}の{位置|いち}がどこか、a、bから{選|えら}びなさい。',
      instructionVi:
        'Bài 5 — Luyện tập 3: Chọn dạng đúng của 「くる／いく」 điền vào chỗ trống và xác định vị trí của người nói (a hoặc b).',
      focusTag: '5課: Xác định điểm nhìn vị trí người nói & chia ～てくる／～ていく',
      questions: [
        // Item 1
        {
          id: 'skb-p3-l05-3-1',
          number: 1,
          prompt:
            '【1-空欄】{入場券|にゅうじょうけん}を{買|か}った{後|あと}、このロッカーに{荷物|にもつ}を{入|い}れて(___){ほう|ほう}がいいですよ。その{大|おお}きな{荷物|にもつ}を{持|も}って{館内|かんない}を{見学|けんがく}するのは{大変|たいへん}ですよ。',
          translationVi:
            'Sau khi mua vé vào cửa, anh/chị nên cất hành lý vào tủ khóa này rồi hãy đi vào nhé. Mang hành lý lớn như thế đi tham quan trong tòa nhà vất vả lắm đấy.',
          correctKey: 'a',
          grammarPoint: 'Vたほうがいい + Vていったほうがいい',
          explanationVi:
            'Người nói đang đứng bên ngoài khu vực tham quan (cùng chỗ với tủ khóa 「このロッカー」), khuyên khách cất đồ rồi mới đi vào bên trong (rời khỏi vị trí tủ khóa), nên dùng 「いった」 (入れていったほうがいい).',
          options: [
            { key: 'a', text: 'いった', noteVi: 'Đúng: Cất đồ vào tủ rồi đi vào trong tham quan.' },
            { key: 'b', text: 'きた', noteVi: 'Sai: Dùng 「きた」 nếu người nói đang ở bên trong tòa nhà.' },
            { key: 'c', text: 'いく', noteVi: 'Sai: Trước 「ほうがいい」 phải dùng quá khứ 「た」.' },
            { key: 'd', text: 'くる', noteVi: 'Sai: Không hợp cấu trúc 「～たほうがいい」 và hướng di chuyển.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-2',
          number: 2,
          prompt:
            '【1-話者の位置】「{入場券|にゅうじょうけん}を{買|か}った{後|あと}、このロッカーに{荷物|にもつ}を{入|い}れていったほうがいいですよ…」の{話者|わしゃ}の{位置|いち}はどこですか。',
          translationVi: 'Vị trí của người nói trong câu trên là ở đâu?',
          correctKey: 'a',
          grammarPoint: 'Xác định vị trí người nói qua 「このロッカー」 và 「館内を見学する」',
          explanationVi:
            'Người nói chỉ vào 「このロッカー」 (tủ khóa ở ngoài cửa soát vé) và bảo 「入れていったほうがいい」 (cất đồ rồi đi vào trong), chứng tỏ người nói đang ở bên ngoài tòa nhà (館外).',
          options: [
            { key: 'a', text: '{館外|かんがい}', noteVi: 'Đúng: Đứng ở ngoài tòa nhà (chỗ bán vé/tủ khóa).' },
            { key: 'b', text: '{館内|かんない}', noteVi: 'Sai: Nếu ở trong tòa nhà thì không nói 「このロッカー」 và 「入れていく」.' },
          ],
        },
        // Item 2
        {
          id: 'skb-p3-l05-3-3',
          number: 3,
          prompt:
            '【2-空欄】あ、{太郎|たろう}、わたしのサンダルがそっちへ{流|なが}れて(___)しまったから、{拾|ひろ}って！',
          translationVi: 'À, Taro ơi, dép của tớ trôi về phía cậu mất rồi, nhặt giúp tớ với!',
          correctKey: 'a',
          grammarPoint: 'そっちへ + 流れていってしまった (trôi ra xa khỏi người nói)',
          explanationVi:
            'Từ 「そっちへ」 (về phía đằng kia / phía Taro) cho thấy chiếc dép trôi rời xa khỏi người nói nên dùng 「いって」.',
          options: [
            { key: 'a', text: 'いって', noteVi: 'Đúng: Trôi đi xa khỏi người nói về phía 「そっち」.' },
            { key: 'b', text: 'きて', noteVi: 'Sai: 「そっちへ～てくる」 không khớp hướng.' },
            { key: 'c', text: 'いく', noteVi: 'Sai: Trước 「しまった」 phải là thể 「て」.' },
            { key: 'd', text: 'くる', noteVi: 'Sai: Sai dạng kết nối và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-4',
          number: 4,
          prompt:
            '【2-話者の位置】「あ、{太郎|たろう}、わたしのサンダルがそっちへ{流|なが}れていってしまったから、{拾|ひろ}って！」の{話者|わしゃ}の{位置|いち}はどこですか。',
          translationVi: 'Vị trí của người nói trong câu trên là ở đâu?',
          correctKey: 'a',
          grammarPoint: 'Dòng sông chảy từ thượng lưu xuống hạ lưu',
          explanationVi:
            'Dép trôi từ chỗ người nói 「そっちへ流れていってしまった」 (trôi xuôi dòng về phía Taro), nên người nói ở phía thượng nguồn / phía trên con sông (川の上の方).',
          options: [
            { key: 'a', text: '{川|かわ}の{上|うえ}の{方|ほう}', noteVi: 'Đúng: Ở phía trên dòng sông (dép trôi xuống dưới).' },
            { key: 'b', text: '{川|かわ}の{下|した}の{方|ほう}', noteVi: 'Sai: Nếu ở hạ lưu thì dép phải trôi 「こっちへ流れてきた」.' },
          ],
        },
        // Item 3
        {
          id: 'skb-p3-l05-3-5',
          number: 5,
          prompt:
            '【3-①】ベンチに{座|すわ}ってぼんやり{辺|あた}りを{見|み}ていたら、{子供|こども}を{数人|すうにん}{連|つ}れた{女性|じょせい}が{近|ちか}づいて①(___)、',
          translationVi:
            'Khi tôi đang ngồi trên ghế đá lơ đãng nhìn xung quanh thì một người phụ nữ dẫn theo vài đứa trẻ tiến lại gần...',
          correctKey: 'a',
          grammarPoint: '近づいてくる (tiến lại gần về phía người nói)',
          explanationVi:
            '「近づいて」 là tiến lại gần phía người nói đang ngồi trên ghế đá, nối tiếp với vế sau nên dùng 「きて」.',
          options: [
            { key: 'a', text: 'きて', noteVi: 'Đúng: Tiến lại gần chỗ người nói.' },
            { key: 'b', text: 'いって', noteVi: 'Sai: 「近づいていく」 không hợp khi tiến về phía mình.' },
            { key: 'c', text: 'きた', noteVi: 'Sai: Cần nối tiếp mạch câu bằng thể 「て」.' },
            { key: 'd', text: 'いった', noteVi: 'Sai: Sai dạng và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-6',
          number: 6,
          prompt:
            '【3-②】ベンチのそばで{子供|こども}の{数|かず}を{確認|かくにん}し、{植物園|しょくぶつえん}に{入|はい}って②(___)。',
          translationVi: '...kiểm tra số lượng trẻ bên cạnh ghế đá rồi đi vào trong vườn bách thảo.',
          correctKey: 'a',
          grammarPoint: 'Rời khỏi chỗ người nói đi vào vườn → 入っていった',
          explanationVi:
            'Người phụ nữ đếm trẻ ở cạnh ghế đá (nơi người nói ngồi) rồi dẫn bọn trẻ đi vào trong vườn bách thảo (rời xa ghế đá), nên dùng 「いった」.',
          options: [
            { key: 'a', text: 'いった', noteVi: 'Đúng: Đi vào trong vườn, rời xa khỏi vị trí ghế đá của người nói.' },
            { key: 'b', text: 'きた', noteVi: 'Sai: Nếu nói 「入ってきた」 thì ghế đá phải ở trong vườn.' },
            { key: 'c', text: 'いく', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'd', text: 'くる', noteVi: 'Sai: Sai thì và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-7',
          number: 7,
          prompt:
            '【3-話者の位置】「…{近|ちか}づいてきて、ベンチのそばで{子供|こども}の{数|かず}を{確認|かくにん}し、{植物園|しょくぶつえん}に{入|はい}っていった。」の{話者|わしゃ}の{位置|いち}はどこですか。',
          translationVi: 'Vị trí của người nói trong câu trên là ở đâu?',
          correctKey: 'b',
          grammarPoint: 'Người phụ nữ lại gần ghế đá trước rồi mới 「入っていきました」 vào vườn',
          explanationVi:
            'Vì họ kiểm tra ở cạnh ghế đá rồi mới đi vào vườn bách thảo (入っていった), nên ghế đá nơi người nói ngồi nằm ở bên ngoài vườn bách thảo.',
          options: [
            { key: 'a', text: '{植物園|しょくぶつえん}の{中|なか}のベンチ', noteVi: 'Sai: Nếu ngồi trong vườn thì họ không thể 「植物園に入っていった」.' },
            { key: 'b', text: '{植物園|しょくぶつえん}の{外|そと}のベンチ', noteVi: 'Đúng: Ghế đá ở bên ngoài vườn bách thảo.' },
          ],
        },
        // Item 4
        {
          id: 'skb-p3-l05-3-8',
          number: 8,
          prompt:
            '【4-①】{通勤時|つうきんじ}のバスは{込|こ}んでいる。{四|よっ}つ{目|め}のバス{停|てい}で3{人|にん}{降|お}りて①(___)が、',
          translationVi: 'Xe buýt giờ đi làm rất đông. Ở trạm thứ tư có 3 người xuống xe, nhưng...',
          correctKey: 'a',
          grammarPoint: 'Người nói ở trên xe buýt, hành khách xuống xe → 降りていった',
          explanationVi:
            'Từ góc nhìn người ngồi trên xe buýt, 3 người bước xuống xe rời khỏi xe buýt nên dùng 「いった」 (降りていった).',
          options: [
            { key: 'a', text: 'いった', noteVi: 'Đúng: Hành khách xuống xe (rời khỏi vị trí người nói trên xe).' },
            { key: 'b', text: 'きた', noteVi: 'Sai: Dùng 「降りてきた」 nếu người nói đứng đợi ở trạm.' },
            { key: 'c', text: 'いく', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'd', text: 'くる', noteVi: 'Sai: Sai thì và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-9',
          number: 9,
          prompt:
            '【4-②】8{人|にん}{乗|の}って②(___)。{次|つぎ}のバス{停|てい}でも{同|おな}じだった。',
          translationVi: '...lại có 8 người bước lên xe. Ở trạm tiếp theo cũng y như vậy.',
          correctKey: 'a',
          grammarPoint: 'Hành khách bước lên xe (hướng vào chỗ người nói) → 乗ってきた',
          explanationVi:
            '8 người bước từ ngoài lên xe buýt (tiến vào không gian của người nói), nên dùng 「きた」 (乗ってきた).',
          options: [
            { key: 'a', text: 'きた', noteVi: 'Đúng: Hành khách bước lên xe về phía người nói.' },
            { key: 'b', text: 'いった', noteVi: 'Sai: Không dùng 「乗っていった」 khi mình đang ở trên xe.' },
            { key: 'c', text: 'くる', noteVi: 'Sai: Thiếu thì quá khứ.' },
            { key: 'd', text: 'いく', noteVi: 'Sai: Sai thì và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-10',
          number: 10,
          prompt:
            '【4-話者の位置】「{四|よっ}つ{目|め}のバス{停|てい}で3{人|にん}{降|お}りていったが、8{人|にん}{乗|の}ってきた。{次|つぎ}のバス{停|てい}でも{同|おな}じだった。」の{話者|わしゃ}の{位置|いち}はどこですか。',
          translationVi: 'Vị trí của người nói trong câu trên là ở đâu?',
          correctKey: 'b',
          grammarPoint: 'Theo dõi suốt nhiều trạm (次のバス停でも同じだった) → ở trên xe buýt',
          explanationVi:
            'Người nói đi qua trạm thứ 4 lẫn trạm tiếp theo và thấy khách xuống rồi lên (降りていった・乗ってきた), chứng tỏ người nói đang ở trong xe buýt.',
          options: [
            { key: 'a', text: 'バス{停|てい}', noteVi: 'Sai: Đứng ở 1 trạm thì không biết được cả trạm tiếp theo.' },
            { key: 'b', text: 'バスの{中|なか}', noteVi: 'Đúng: Ngồi trên xe buýt.' },
          ],
        },
        // Item 5
        {
          id: 'skb-p3-l05-3-11',
          number: 11,
          prompt:
            '【5-①】{夫|おっと}は{今|いま}、{上海|しゃんはい}で{仕事|しごと}をしています。{先日|せんじつ}、{上海|しゃんはい}で{知|し}り{合|あ}った{人|ひと}を{連|つ}れて①(___)が、その{人|ひと}の{日本語|にほんご}がとても{上手|じょうず}だったのでびっくりしました。',
          translationVi:
            'Chồng tôi hiện đang làm việc ở Thượng Hải. Hôm trước anh ấy có dẫn người quen ở Thượng Hải về đây, tiếng Nhật của người đó rất giỏi khiến tôi bất ngờ.',
          correctKey: 'a',
          grammarPoint: 'Người nói ở Nhật, chồng dẫn người từ Thượng Hải về Nhật → きました',
          explanationVi:
            'Vì sau đó chồng 「また上海に戻るとき」 (quay lại Thượng Hải), nên người vợ đang ở Nhật Bản. Chồng dẫn bạn về Nhật (hướng tới người nói) dùng 「きました」.',
          options: [
            { key: 'a', text: 'きました', noteVi: 'Đúng: Dẫn về Nhật (chỗ người nói).' },
            { key: 'b', text: 'いきました', noteVi: 'Sai: Hướng rời xa.' },
            { key: 'c', text: 'きます', noteVi: 'Sai: Sự việc đã xảy ra 「先日」.' },
            { key: 'd', text: 'いきます', noteVi: 'Sai: Sai thì và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-12',
          number: 12,
          prompt:
            '【5-②】{四日|よっか}{後|ご}、{夫|おっと}はまた{上海|しゃんはい}に{戻|もど}るとき、{日本語|にほんご}のテキストをたくさん{持|も}って②(___)。{上海|しゃんはい}で{使|つか}うのだそうです。',
          translationVi:
            '4 ngày sau, khi quay lại Thượng Hải, chồng tôi đã mang theo rất nhiều giáo trình tiếng Nhật đi.',
          correctKey: 'b',
          grammarPoint: 'Từ Nhật quay lại Thượng Hải (rời xa người nói) → いきました',
          explanationVi:
            'Chồng mang sách rời khỏi Nhật Bản quay lại Thượng Hải nên dùng 「いきました」.',
          options: [
            { key: 'a', text: 'きました', noteVi: 'Sai: Chồng rời khỏi chỗ người nói.' },
            { key: 'b', text: 'いきました', noteVi: 'Đúng: Mang theo rời khỏi Nhật sang Thượng Hải.' },
            { key: 'c', text: 'きます', noteVi: 'Sai: Sai thì và hướng.' },
            { key: 'd', text: 'いきます', noteVi: 'Sai: Thiếu thì quá khứ.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-13',
          number: 13,
          prompt: '【5-③】{昨日|きのう}{電話|でんわ}がかかって③(___)。',
          translationVi: 'Hôm qua anh ấy có gọi điện về cho tôi.',
          correctKey: 'a',
          grammarPoint: 'Điện thoại gọi tới chỗ người nói → かかってきました',
          explanationVi:
            'Cuộc gọi từ Thượng Hải gọi tới cho người nói ở Nhật nên dùng 「きました」.',
          options: [
            { key: 'a', text: 'きました', noteVi: 'Đúng: Gọi điện đến cho người nói.' },
            { key: 'b', text: 'いきました', noteVi: 'Sai: 「電話がかかっていく」 không tự nhiên.' },
            { key: 'c', text: 'きます', noteVi: 'Sai: Thiếu quá khứ.' },
            { key: 'd', text: 'いきます', noteVi: 'Sai: Sai thì và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-14',
          number: 14,
          prompt: '【5-④】{来週|らいしゅう}{日本|にほん}から{大勢|おおぜい}お{客|きゃく}さんが{訪|たず}ねて④(___)ので、{忙|いそが}しくなるようです。',
          translationVi: 'Tuần tới có đông khách từ Nhật Bản sang thăm (chồng tôi ở Thượng Hải), nên có vẻ anh ấy sẽ bận rộn.',
          correctKey: 'a',
          grammarPoint: 'Khách từ Nhật (chỗ người nói) đi sang Thượng Hải → いく',
          explanationVi:
            'Người nói đang ở Nhật Bản, khách cũng xuất phát từ Nhật Bản đi sang Thượng Hải (rời xa vị trí người nói ở Nhật), nên dùng 「いく」 (訪ねていく).',
          options: [
            { key: 'a', text: 'いく', noteVi: 'Đúng: Khách đi từ Nhật (chỗ người nói) sang Thượng Hải.' },
            { key: 'b', text: 'くる', noteVi: 'Sai: Nếu dùng 「くる」 thì người nói phải đang ở Thượng Hải.' },
            { key: 'c', text: 'いった', noteVi: 'Sai: Sự việc xảy ra vào 「来週」 (tuần tới).' },
            { key: 'd', text: 'きた', noteVi: 'Sai: Sai thì và hướng.' },
          ],
        },
        {
          id: 'skb-p3-l05-3-15',
          number: 15,
          prompt: '【5-話者の位置】この{話|はなし}をしたときの{話者|わしゃ}の{位置|いち}はどこですか。',
          translationVi: 'Vị trí của người nói khi kể câu chuyện trên là ở đâu?',
          correctKey: 'a',
          grammarPoint: 'Chồng ở Thượng Hải, từ Nhật mang sách đi, tuần tới khách từ Nhật đi sang → ở Nhật',
          explanationVi:
            'Người nói ở Nhật Bản nên chồng dẫn bạn về Nhật dùng 「きました」, mang sách sang Thượng Hải dùng 「いきました」, khách từ Nhật sang Thượng Hải dùng 「いく」.',
          options: [
            { key: 'a', text: '{日本|にほん}', noteVi: 'Đúng: Người nói đang ở Nhật Bản.' },
            { key: 'b', text: '{上海|しゃんはい}', noteVi: 'Sai: Nếu ở Thượng Hải thì các hướng 「くる／いく」 phải đảo ngược.' },
          ],
        },
      ],
    },
    // =========================================================================
    // 第6課 視点を動かさない手段-3 受身・使役・使役受身の使い分け
    // =========================================================================
    {
      id: 'skb-p3-l06-s1',
      code: '6課 練習1',
      instructionJp:
        '【{第|だい}6{課|か} {練習|れんしゅう}1】どちらか{適当|てきとう}な{方|ほう}を{選|えら}びなさい。',
      instructionVi:
        'Bài 6 — Luyện tập 1: Chọn dạng bị động, sai khiến hoặc sai khiến bị động phù hợp để giữ nguyên điểm nhìn.',
      focusTag: '6課: Phân biệt Bị động / Sai khiến / Sai khiến bị động',
      questions: [
        {
          id: 'skb-p3-l06-1-1',
          number: 1,
          prompt: 'このところうまくいかないことが{多|おお}くて{疲|つか}れていた。でも、(___)。',
          translationVi:
            'Dạo này nhiều chuyện không suôn sẻ nên tôi rất mệt mỏi. Thế nhưng, tôi đã được lời nói của bạn bè tiếp thêm sức mạnh.',
          correctKey: 'b',
          grammarPoint: 'Giữ điểm nhìn ở 「わたし」 → Bị động (元気づけられた)',
          explanationVi:
            'Câu trước chủ ngữ là 「わたし」 (疲れていた), nên câu sau cũng giữ điểm nhìn ở 「わたし」 bằng thể bị động 「友人の言葉に元気づけられた」.',
          options: [
            { key: 'a', text: '{友人|ゆうじん}の{言葉|ことば}が{元気づ|げんきづ}けた', noteVi: 'Sai: Đổi chủ ngữ sang 「友人の言葉が」 và thiếu tân ngữ 「わたしを」.' },
            { key: 'b', text: '{友人|ゆうじん}の{言葉|ことば}に{元気づ|げんきづ}けられた', noteVi: 'Đúng: Giữ nguyên chủ ngữ 「わたし」 với thể bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-1-2',
          number: 2,
          prompt: '{犬|いぬ}は{人間|にんげん}とは{違|ちが}う。{人間|にんげん}と{同|おな}じ{物|もの}を(___)ほうがいい。',
          translationVi: 'Chó khác với con người. Tốt hơn là không nên cho chúng ăn những thứ giống con người.',
          correctKey: 'b',
          grammarPoint: 'Sai khiến phủ định (食べさせない = không cho ăn)',
          explanationVi:
            'Chủ thể cho chó ăn là chủ nuôi (người): "không nên bắt/cho chó ăn đồ của người" → 「食べさせない」. 「食べられない」 là bị động/khả năng.',
          options: [
            { key: 'a', text: '{食|た}べられない', noteVi: 'Sai: Nghĩa là "không thể ăn" hoặc bị động.' },
            { key: 'b', text: '{食|た}べさせない', noteVi: 'Đúng: Sai khiến phủ định (không cho chó ăn).' },
          ],
        },
        {
          id: 'skb-p3-l06-1-3',
          number: 3,
          prompt: 'すみません。よくわからなかったんですけど、もう{一度|いちど}(___)。',
          translationVi: 'Xin lỗi, tôi chưa hiểu rõ lắm, anh/chị có thể giải thích lại một lần nữa giúp tôi được không ạ?',
          correctKey: 'a',
          grammarPoint: 'Nhờ đối phương làm gì cho mình → ～てくださいませんか',
          explanationVi:
            'Người nghe giải thích cho mình thì dùng 「説明してくださいませんか」. 「説明させてくださいませんか」 nghĩa là "xin hãy cho phép TÔI giải thích lại" (sai vai vế người hỏi).',
          options: [
            { key: 'a', text: '{説明|せつめい}してくださいませんか', noteVi: 'Đúng: Nhờ đối phương giải thích lại.' },
            { key: 'b', text: '{説明|せつめい}させてくださいませんか', noteVi: 'Sai: Xin phép để bản thân mình được giải thích.' },
          ],
        },
        {
          id: 'skb-p3-l06-1-4',
          number: 4,
          prompt: '{母|はは}は{病院|びょういん}で3{時間|じかん}も(___)らしい。{疲|つか}れて{帰|かえ}ってきた。',
          translationVi: 'Mẹ tôi hình như đã bị bắt đợi ở bệnh viện tới tận 3 tiếng đồng hồ. Bà về nhà trong trạng thái mệt mỏi.',
          correctKey: 'b',
          grammarPoint: 'Bị người khác bắt đợi (gây phiền toái) → 待たされた (sai khiến bị động)',
          explanationVi:
            '「待つ」 (đợi) khi bị bệnh viện bắt phải chờ lâu gây mệt mỏi phải dùng sai khiến bị động 「待たされた」. 「待たれた」 là bị động của "đợi" (bị ai đó chờ đợi mình).',
          options: [
            { key: 'a', text: '{待|ま}たれた', noteVi: 'Sai: 「待たれた」 nghĩa là bị người khác chờ mình.' },
            { key: 'b', text: '{待|ま}たされた', noteVi: 'Đúng: Sai khiến bị động "bị bắt phải đợi".' },
          ],
        },
        {
          id: 'skb-p3-l06-1-5',
          number: 5,
          prompt: '{君|きみ}には{期待|きたい}しているのだ。(___)ほしい。',
          translationVi: 'Tôi đang kỳ vọng vào cậu đấy. Tôi mong cậu đừng làm tôi thất vọng.',
          correctKey: 'b',
          grammarPoint: 'Sai khiến cảm xúc (失望させない = đừng làm ai thất vọng)',
          explanationVi:
            '「失望する」 là tự mình thất vọng. Để nói "đừng làm tôi/người khác thất vọng", phải dùng sai khiến 「失望させないでほしい」.',
          options: [
            { key: 'a', text: '{失望|しつぼう}されないで', noteVi: 'Sai: Bị động không hợp nghĩa "làm tôi thất vọng".' },
            { key: 'b', text: '{失望|しつぼう}させないで', noteVi: 'Đúng: Sai khiến phủ định (đừng khiến tôi thất vọng).' },
          ],
        },
        {
          id: 'skb-p3-l06-1-6',
          number: 6,
          prompt: '{子供|こども}にパンを{買|か}いに(___)、お{金|かね}を{落|お}としてしまった。{子供|こども}は{泣|な}きながら{帰|かえ}ってきた。',
          translationVi:
            'Khi tôi sai con đi mua bánh mì thì nó làm rơi mất tiền. Đứa trẻ vừa khóc vừa đi về.',
          correctKey: 'a',
          grammarPoint: 'Cha mẹ sai con đi mua → Sai khiến (行かせたら)',
          explanationVi:
            'Người nói (bố/mẹ) bảo đứa trẻ đi mua bánh mì (người trên sai người dưới) nên dùng sai khiến 「行かせたら」.',
          options: [
            { key: 'a', text: '{行|い}かせたら', noteVi: 'Đúng: Sai khiến (tôi bảo con đi mua).' },
            { key: 'b', text: '{行|い}かされたら', noteVi: 'Sai: Sai khiến bị động (bị bắt phải đi).' },
          ],
        },
        {
          id: 'skb-p3-l06-1-7',
          number: 7,
          prompt: '{最近|さいきん}の{子供|こども}の{事情|じじょう}について{説明|せつめい}を{受|う}けた。{改|あらた}めて(___)。',
          translationVi:
            'Tôi đã nghe giải thích về tình hình trẻ em gần đây. Một lần nữa tôi bị thúc đẩy phải suy nghĩ sâu sắc về tầm quan trọng của giáo dục.',
          correctKey: 'b',
          grammarPoint: 'Sai khiến bị động tự phát/cảm xúc → 考えさせられた',
          explanationVi:
            'Khi một sự việc khiến mình tự nhiên phải suy nghĩ/nhận thức sâu sắc, dùng sai khiến bị động 「～を考えさせられた」 (tân ngữ là 「～を」).',
          options: [
            { key: 'a', text: '{教育|きょういく}の{大切|たいせつ}さが{考|かんが}えられた', noteVi: 'Sai: Dùng 「考えられた」 chỉ khả năng hoặc bị động chung.' },
            { key: 'b', text: '{教育|きょういく}の{大切|たいせつ}さを{考|かんが}えさせられた', noteVi: 'Đúng: Sai khiến bị động mang nghĩa bị thôi thúc suy ngẫm.' },
          ],
        },
        {
          id: 'skb-p3-l06-1-8',
          number: 8,
          prompt: 'うちの{子|こ}は{朝|あさ}、①(___)自分で{起|お}きて、',
          translationVi: 'Con nhà tôi buổi sáng dù không bị gọi dậy cũng tự thức dậy...',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ là 「うちの子」 (đứa trẻ) → 起こされなくても (dù không bị đánh thức)',
          explanationVi:
            'Chủ ngữ là 「うちの子」 (con tôi). Đứa trẻ không bị bố mẹ đánh thức → bị động 「起こされなくても」.',
          options: [
            { key: 'a', text: '{起|お}こされなくても', noteVi: 'Đúng: Bị động (dù không bị ai gọi dậy).' },
            { key: 'b', text: '{起|お}こさせなくても', noteVi: 'Sai: Sai khiến (không bắt ai đánh thức).' },
          ],
        },
        {
          id: 'skb-p3-l06-1-9',
          number: 9,
          prompt: '{学校|がっこう}に{行|い}く{準備|じゅんび}を②(___)。',
          translationVi: '...và tự chuẩn bị đi học.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ 「うちの子」 tự làm → します',
          explanationVi:
            'Giữ chủ ngữ 「うちの子」: đứa trẻ tự mình làm việc chuẩn bị đi học → chủ động 「します」.',
          options: [
            { key: 'a', text: 'します', noteVi: 'Đúng: Đứa trẻ tự chuẩn bị.' },
            { key: 'b', text: 'させます', noteVi: 'Sai: 「させます」 nghĩa là bắt ai đó làm.' },
          ],
        },
        {
          id: 'skb-p3-l06-1-10',
          number: 10,
          prompt: '{親|おや}を③(___)ようなこともしません。',
          translationVi: '...và cũng không làm chuyện gì khiến bố mẹ phải lo lắng cả.',
          correctKey: 'b',
          grammarPoint: 'Đứa trẻ khiến bố mẹ lo lắng → 親を心配させる',
          explanationVi:
            'Tân ngữ là 「親を」 (bố mẹ). Đứa trẻ không làm điều gì khiến cho bố mẹ lo lắng → sai khiến 「心配させる」.',
          options: [
            { key: 'a', text: '{心配|しんぱい}する', noteVi: 'Sai: 「親を心配する」 nghĩa là đứa trẻ lo lắng cho bố mẹ.' },
            { key: 'b', text: '{心配|しんぱい}させる', noteVi: 'Đúng: Khiến bố mẹ phải lo lắng.' },
          ],
        },
      ],
    },
    {
      id: 'skb-p3-l06-s2',
      code: '6課 練習2',
      instructionJp:
        '【{第|だい}6{課|か} {練習|れんしゅう}2】（ ）の{中|なか}の{動詞|どうし}を{文章|ぶんしょう}の{流|なが}れに{合|あ}う{形|かたち}にして、{書|か}き{入|い}れなさい。\n\n1 わたしは{人|ひと}には{強|つよ}い{人間|にんげん}と①({思|おも}う→___)いるらしいが、{実|じつ}は{非常|ひじょう}に{気|き}が{弱|いわ}い。これは{自分|じぶん}が{一番|いちばん}よく②({知|し}る→___)いることだ。{仕事|しごと}の{関係|かんけい}で、{周|まわ}りの{人|ひと}に{頼|たよ}りない{男|おとこ}という{印象|いんしょう}を③({持|も}つ→___)まいとして、{表面的|ひょうめんてき}に{強|つよ}がっているだけのことだ。\n\n2 {子供|こども}には{小|ちい}さいころからいろいろな{経験|けいけん}を①(する→___)ほうがいいと{思|おも}って、できる{範囲|はんい}で{家事|かじ}も②({手伝|てつだ}う→___)います。{時|とき}には、{子供|こども}たちに{不平|ふへい}を③({言|い}う→___)こともありますが、{子供|こども}たちにしても{家|いえ}の{中|なか}のことをいろいろ④(する→___)のは{楽|たの}しいと{思|おも}っているようです。\n\n3 ごみの{出|だ}し{方|かた}が①({守|まも}る→___)いない。{燃|も}えるごみと{燃|も}えないごみを{別々|べつべつ}に②({出|だ}す→___)ことはもう{常識|じょうしき}である。{今|いま}は、ペットボトル、かん、びん、{容器包装|ようきほうそう}プラスチックが{資源|しげん}として③({集|あつ}める→___)いる。この{容器包装|ようきほうそう}プラスチックというのは、{商品|しょうひん}の{中身|なかみ}を④({使|つか}う→___){後|あと}で{不要|ふよう}になったプラスチックのことだが、{汚|よご}れたままのものが⑤({出|だ}す→___)ことがあるので、{清掃局|せいそうきょく}では{困|こま}っているようだ。\n\n4 {車|くるま}の{運転免許|うんてんめんきょ}を{取|と}るのは{大変|たいへん}だった。{怖|こわ}い{教官|きょうかん}に{何回|なんかい}もアクセルやブレーキの{練習|れんしゅう}を①(する→___)。わたしは{特別|とくべつ}に{下手|へた}だったので②(しかる→___)ばかりいた。{教官|きょうかん}の{教|おし}え{方|かた}も{悪|わる}いのだ。{腹|はら}が{立|た}ったので「③(しかる→___)ばかりいないで、わかりやすく{教|おし}えてくださいよ。」と{文句|もんく}を④({言|い}う→___)。この{言葉|ことば}が{教官|きょうかん}を⑤({怒|おこ}る→___)らしく、{以後|いご}、{彼|かれ}は、わたしの{指導|しどう}はしなくなった。\n\n5 {日本|にほん}は{四方|しほう}を{海|うみ}に①({囲|かこ}む→___)いる。{当然|とうぜん}、{漁業|ぎょぎょう}によって{暮|く}らしを②({立|た}てる→___)いる{人|ひと}が{多|おお}い。{漁業|ぎょぎょう}を③({営|いとな}む→___)いる{人|ひと}たちの{間|あいだ}で④({知|し}る→___)いるのが「{魚付林|うおつきりん}」という{言葉|ことば}だ。{海|うみ}と{林|はやし}とは{関係|かんけい}がなさそうに⑤({思|おも}う→___)が、{実|じつ}は{大|おお}いにあるのだ。{森林|しんりん}に⑥({降|ふ}る→___){雨|あめ}は、{大地|だいち}にしみ{込|こ}み、そして、{海|うみ}に{流|なが}れこむ。この{水|みず}にはミネラルが{多|おお}く⑦({含|ふく}む→___)ので、{海草|かいそう}や{魚|さかな}に{豊富|ほうふ}な{栄養|えいよう}を⑧({与|あた}える→___)のである。',
      instructionVi:
        'Bài 6 — Luyện tập 2: Chọn dạng động từ phù hợp (chủ động, bị động, sai khiến, sai khiến bị động) theo mạch văn trong 5 đoạn văn.',
      focusTag: '6課: Tổng hợp thể chủ động / bị động / sai khiến trong đoạn văn',
      questions: [
        // Passage 1
        {
          id: 'skb-p3-l06-2-1',
          number: 1,
          prompt: 'わたしは{人|ひと}には{強|つよ}い{人間|にんげん}と①({思|おも}う→___)いるらしいが、',
          translationVi: 'Tôi hình như bị mọi người nghĩ là một người mạnh mẽ, nhưng...',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ 「わたしは」 + 人に～と思われている (bị động)',
          explanationVi:
            '「わたし」 được/bị người khác (人には) nghĩ là mạnh mẽ, nên dùng bị động 「思われて」 (để nối với 「いる」).',
          options: [
            { key: 'a', text: '{思|おも}って', noteVi: 'Sai: Nghĩa là tôi tự nghĩ về người khác.' },
            { key: 'b', text: '{思|おも}われて', noteVi: 'Đúng: Bị động giữ chủ ngữ 「わたし」.' },
            { key: 'c', text: '{思|おも}わせて', noteVi: 'Sai: Sai khiến (làm cho người khác nghĩ).' },
            { key: 'd', text: '{思|おも}わされて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-2',
          number: 2,
          prompt: 'これは{自分|じぶん}が{一番|いちばん}よく②({知|し}る→___)いることだ。',
          translationVi: 'Đây là điều mà chính bản thân tôi hiểu rõ nhất.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ 「自分が」 tự biết → 知っている',
          explanationVi:
            'Chính bản thân biết rõ nên dùng chủ động 「知って」 (trạng thái 知っている).',
          options: [
            { key: 'a', text: '{知|し}って', noteVi: 'Đúng: Chủ động 「自分がよく知っている」.' },
            { key: 'b', text: '{知|し}られて', noteVi: 'Sai: Bị động (được biết đến).' },
            { key: 'c', text: '{知|し}らせて', noteVi: 'Sai: Sai khiến (báo cho biết).' },
            { key: 'd', text: '{知|し}らされて', noteVi: 'Sai: Sai khiến bị động (bị thông báo).' },
          ],
        },
        {
          id: 'skb-p3-l06-2-3',
          number: 3,
          prompt: '{周|まわ}りの{人|ひと}に{頼|たよ}りない{男|おとこ}という{印象|いんしょう}を③({持|も}つ→___)まいとして、',
          translationVi: 'Vì không muốn bị những người xung quanh có ấn tượng mình là kẻ yếu đuối không đáng tin cậy...',
          correctKey: 'b',
          grammarPoint: 'Giữ điểm nhìn ở 「わたし」 + ～に印象を持たれまいとして (bị động)',
          explanationVi:
            '「周りの人に～印象を持たれる」 (bị người xung quanh giữ ấn tượng xấu về mình) → kết hợp với 「まいとして」 (để không bị...) dùng bị động 「持たれ」.',
          options: [
            { key: 'a', text: '{持|も}つ', noteVi: 'Sai: Chủ ngữ là 「わたし」, không phải 「わたし」 giữ ấn tượng.' },
            { key: 'b', text: '{持|も}たれ', noteVi: 'Đúng: Bị động 「持たれまいとして」 (cố để không bị mang ấn tượng xấu).' },
            { key: 'c', text: '{持|も}たせ', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{持|も}たされ', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        // Passage 2
        {
          id: 'skb-p3-l06-2-4',
          number: 4,
          prompt: '{子供|こども}には{小|ちい}さいころからいろいろな{経験|けいけん}を①(する→___)ほうがいいと{思|おも}って、',
          translationVi: 'Tôi nghĩ nên cho trẻ con trải nghiệm nhiều thứ ngay từ nhỏ nên...',
          correctKey: 'c',
          grammarPoint: 'Cha mẹ cho con trải nghiệm → Sai khiến (させる／させた)',
          explanationVi:
            '「子供には～経験をさせる／させたほうがいい」: nên cho/tạo điều kiện để trẻ trải nghiệm (sai khiến cho phép/khuyến khích).',
          options: [
            { key: 'a', text: 'する／した', noteVi: 'Sai: Chủ ngữ là phụ huynh, không phải trẻ tự làm.' },
            { key: 'b', text: 'される／された', noteVi: 'Sai: Bị động.' },
            { key: 'c', text: 'させる／させた', noteVi: 'Đúng: Sai khiến (đáp án chính thức chấp nhận cả させる và させた).' },
            { key: 'd', text: 'させられる／させられた', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-5',
          number: 5,
          prompt: 'できる{範囲|はんい}で{家事|かじ}も②({手伝|てつだ}う→___)います。',
          translationVi: '...trong phạm vi có thể, tôi cũng cho các con phụ giúp việc nhà.',
          correctKey: 'c',
          grammarPoint: 'Cho con phụ giúp việc nhà → Sai khiến (手伝わせて)',
          explanationVi:
            'Người mẹ giữ điểm nhìn là bản thân mình: cho con phụ việc nhà → 「手伝わせて」 (～ています).',
          options: [
            { key: 'a', text: '{手伝|てつだ}って', noteVi: 'Sai: Nghĩa là "tôi tự phụ giúp việc nhà".' },
            { key: 'b', text: '{手伝|てつだ}われて', noteVi: 'Sai: Bị động (thường mang nghĩa bị làm phiền).' },
            { key: 'c', text: '{手伝|てつだ}わせて', noteVi: 'Đúng: Sai khiến "cho con phụ giúp".' },
            { key: 'd', text: '{手伝|てつだ}わされて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-6',
          number: 6,
          prompt: '{時|とき}には、{子供|こども}たちに{不平|ふへい}を③({言|い}う→___)こともありますが、',
          translationVi: 'Đôi khi tôi cũng bị lũ trẻ phàn nàn, nhưng...',
          correctKey: 'b',
          grammarPoint: 'Giữ điểm nhìn ở người mẹ → Bị con phàn nàn (言われる)',
          explanationVi:
            '「子供たちに不平を言われる」 (bị bọn trẻ kêu ca/phàn nàn), giữ chủ ngữ là người mẹ.',
          options: [
            { key: 'a', text: '{言|い}う', noteVi: 'Sai: Không phải mẹ phàn nàn trẻ.' },
            { key: 'b', text: '{言|い}われる', noteVi: 'Đúng: Bị động (bị lũ trẻ phàn nàn).' },
            { key: 'c', text: '{言|い}わせる', noteVi: 'Sai: Bắt trẻ phàn nàn là sai nghĩa.' },
            { key: 'd', text: '{言|い}わされる', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-7',
          number: 7,
          prompt: '{子供|こども}たちにしても{家|いえ}の{中|なか}のことをいろいろ④(する→___)のは{楽|たの}しいと{思|おも}っているようです。',
          translationVi: '...về phía lũ trẻ thì có vẻ chúng cũng thấy việc làm nhiều thứ trong nhà rất vui.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ mệnh đề là 「子供たちにしても」 → tự làm (する)',
          explanationVi:
            'Chủ ngữ chuyển sang góc nhìn của lũ trẻ (子供たちにしても), việc chúng làm việc nhà là hành động chủ động 「する」.',
          options: [
            { key: 'a', text: 'する', noteVi: 'Đúng: Lũ trẻ tự làm việc nhà.' },
            { key: 'b', text: 'される', noteVi: 'Sai: Bị động.' },
            { key: 'c', text: 'させる', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: 'させられる', noteVi: 'Sai: Nếu bị ép làm thì không thấy 「楽しい」.' },
          ],
        },
        // Passage 3
        {
          id: 'skb-p3-l06-2-8',
          number: 8,
          prompt: 'ごみの{出|だ}し{方|かた}が①({守|まも}る→___)いない。',
          translationVi: 'Quy định về cách đổ rác đang không được tuân thủ.',
          correctKey: 'b',
          grammarPoint: 'Chủ thể là 「ごみの出し方が」 (vật/quy tắc) → Bị động (守られて)',
          explanationVi:
            'Quy tắc đổ rác (chủ ngữ vật) không được người ta tuân thủ → bị động 「守られて」 (+ いない).',
          options: [
            { key: 'a', text: '{守|まも}って', noteVi: 'Sai: Quy tắc không thể tự tuân thủ.' },
            { key: 'b', text: '{守|まも}られて', noteVi: 'Đúng: Bị động (không được tuân thủ).' },
            { key: 'c', text: '{守|まも}らせて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{守|まも}らされて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-9',
          number: 9,
          prompt: '{燃|も}えるごみと{燃|も}えないごみを{別々|べつべつ}に②({出|だ}す→___)ことはもう{常識|じょうしき}である。',
          translationVi: 'Việc phân loại riêng rác cháy được và rác không cháy được khi vứt đã là kiến thức phổ thông rồi.',
          correctKey: 'a',
          grammarPoint: 'Hành động chung của con người (ごみを出すこと) → Chủ động (出す)',
          explanationVi:
            'Tân ngữ là 「ごみを」 nên dùng tha động từ chủ động 「出す」.',
          options: [
            { key: 'a', text: '{出|だ}す', noteVi: 'Đúng: Chủ động 「ごみを出すこと」.' },
            { key: 'b', text: '{出|だ}される', noteVi: 'Sai: Không đi với tân ngữ 「～を」.' },
            { key: 'c', text: '{出|だ}させる', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{出|だ}させられる', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-10',
          number: 10,
          prompt: '{今|いま}は、ペットボトル、かん、びん、{容器包装|ようきほうそう}プラスチックが{資源|しげん}として③({集|あつ}める→___)いる。',
          translationVi: 'Hiện nay, chai nhựa PET, lon, chai thủy tinh và bao bì nhựa đang được thu gom như tài nguyên.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ là đồ vật (～プラスチックが) → Bị động (集められて)',
          explanationVi:
            'Chủ ngữ là vật (chai lọ, nhựa) được thu gom bởi con người/cơ quan, không cần nêu rõ ai gom nên dùng bị động 「集められて」.',
          options: [
            { key: 'a', text: '{集|あつ}めて', noteVi: 'Sai: Đồ vật không tự đi thu gom.' },
            { key: 'b', text: '{集|あつ}められて', noteVi: 'Đúng: Bị động (được thu gom).' },
            { key: 'c', text: '{集|あつ}めさせて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{集|あつ}めさせられて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-11',
          number: 11,
          prompt: 'この{容器包装|ようきほうそう}プラスチックというのは、{商品|しょうひん}の{中身|なかみ}を④({使|つか}う→___){後|あと}で{不要|ふよう}になったプラスチックのことだが、',
          translationVi: 'Bao bì nhựa này là loại nhựa trở nên không cần thiết sau khi đã sử dụng phần bên trong sản phẩm, nhưng...',
          correctKey: 'a',
          grammarPoint: '～た後で (sau khi đã dùng hết) → Chủ động quá khứ (使った)',
          explanationVi:
            'Có tân ngữ 「中身を」 và đứng trước 「後で」 (sau khi hoàn thành hành động dùng) nên dùng 「使った」.',
          options: [
            { key: 'a', text: '{使|つか}った', noteVi: 'Đúng: 「使った後で」 (sau khi sử dụng).' },
            { key: 'b', text: '{使|つか}われた', noteVi: 'Sai: Không đi với tân ngữ 「中身を」.' },
            { key: 'c', text: '{使|つか}わせた', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{使|つか}う', noteVi: 'Sai: Trước 「後で」 dùng quá khứ 「た」.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-12',
          number: 12,
          prompt: '{汚|よご}れたままのものが⑤({出|だ}す→___)ことがあるので、{清掃局|せいそうきょく}では{困|こま}っているようだ。',
          translationVi: '...vì đôi khi những thứ vẫn còn bẩn bị bỏ ra ngoài (vứt đi) nên sở vệ sinh có vẻ đang rất đau đầu.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ là vật (汚れたままのものが) → Bị động (出される)',
          explanationVi:
            'Chủ ngữ là 「汚れたままのものが」 (những thứ vẫn còn bẩn) bị người dân vứt ra, nên dùng bị động 「出される」.',
          options: [
            { key: 'a', text: '{出|だ}す', noteVi: 'Sai: Đồ vật không tự vứt chính nó.' },
            { key: 'b', text: '{出|だ}される', noteVi: 'Đúng: Bị động (bị vứt ra).' },
            { key: 'c', text: '{出|だ}させる', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{出|だ}させられる', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        // Passage 4
        {
          id: 'skb-p3-l06-2-13',
          number: 13,
          prompt: '{怖|こわ}い{教官|きょうかん}に{何回|なんかい}もアクセルやブレーキの{練習|れんしゅう}を①(する→___)。',
          translationVi: 'Tôi đã bị ông thầy hướng dẫn đáng sợ bắt tập đạp ga và phanh bao nhiêu lần.',
          correctKey: 'd',
          grammarPoint: 'Bị người khác bắt làm gì (khổ sở) → Sai khiến bị động (させられた)',
          explanationVi:
            'Chủ ngữ 「わたし」 bị 「怖い教官に」 ép tập đi tập lại rất vất vả, nên dùng sai khiến bị động 「させられた」.',
          options: [
            { key: 'a', text: 'した', noteVi: 'Sai: Không thể hiện bị 「怖い教官に」 ép buộc.' },
            { key: 'b', text: 'された', noteVi: 'Sai: Bị động thường không đi với 「練習を」.' },
            { key: 'c', text: 'させた', noteVi: 'Sai: Tôi không phải người ép thầy.' },
            { key: 'd', text: 'させられた', noteVi: 'Đúng: Sai khiến bị động (bị bắt phải tập).' },
          ],
        },
        {
          id: 'skb-p3-l06-2-14',
          number: 14,
          prompt: 'わたしは{特別|とくべつ}に{下手|へた}だったので②(しかる→___)ばかりいた。',
          translationVi: 'Vì tôi đặc biệt kém nên cứ bị mắng suốt.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ 「わたしは」 bị mắng → Bị động (しかられて)',
          explanationVi:
            '「わたし」 bị thầy giáo mắng suốt → bị động 「しかられて」 (+ ばかりいた).',
          options: [
            { key: 'a', text: 'しかって', noteVi: 'Sai: Nghĩa là tôi đi mắng người khác.' },
            { key: 'b', text: 'しかられて', noteVi: 'Đúng: Bị động (bị mắng suốt).' },
            { key: 'c', text: 'しからせて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: 'しからせられて', noteVi: 'Sai: Không dùng sai khiến bị động với 「しかる」 ở đây.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-15',
          number: 15,
          prompt: '「③(しかる→___)ばかりいないで、わかりやすく{教|おし}えてくださいよ。」と…',
          translationVi: '"Đừng có chỉ biết mắng mãi thế, hãy dạy cho dễ hiểu đi chứ ạ!"...',
          correctKey: 'a',
          grammarPoint: 'Lời nói trực tiếp hướng về thầy giáo → Chủ động (しかって)',
          explanationVi:
            'Trong ngoặc kép, học viên nói thẳng với thầy: "Thầy đừng có mắng mãi thế" → hành động của thầy là chủ động 「しかって」.',
          options: [
            { key: 'a', text: 'しかって', noteVi: 'Đúng: Hành động mắng của thầy giáo.' },
            { key: 'b', text: 'しかられて', noteVi: 'Sai: Không hợp ngữ cảnh trách thầy.' },
            { key: 'c', text: 'しからせて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: 'しからせられて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-16',
          number: 16,
          prompt: '…と{文句|もんく}を④({言|い}う→___)。',
          translationVi: '...tôi đã phàn nàn như thế.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ 「わたし」 nói lời phàn nàn → Chủ động (言った)',
          explanationVi:
            '「わたし」 chủ động nói lời phàn nàn → 「言った」.',
          options: [
            { key: 'a', text: '{言|い}った', noteVi: 'Đúng: Tôi đã nói lời phàn nàn.' },
            { key: 'b', text: '{言|い}われた', noteVi: 'Sai: Nghĩa là bị nói.' },
            { key: 'c', text: '{言|い}わせた', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{言|い}わされた', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-17',
          number: 17,
          prompt: 'この{言葉|ことば}が{教官|きょうかん}を⑤({怒|おこ}る→___)らしく、{以後|いご}、{彼|かれ}は、わたしの{指導|しどう}はしなくなった。',
          translationVi: 'Câu nói này hình như đã làm thầy hướng dẫn nổi giận, từ đó về sau ông ấy không hướng dẫn tôi nữa.',
          correctKey: 'c',
          grammarPoint: 'Tân ngữ 「教官を」 + Sai khiến gây cảm xúc (怒らせた)',
          explanationVi:
            'Chủ ngữ là 「この言葉が」 (lời nói này) và tân ngữ là 「教官を」 (làm cho thầy giận), nên dùng sai khiến 「怒らせた」.',
          options: [
            { key: 'a', text: '{怒|おこ}った', noteVi: 'Sai: 「怒る」 không đi với tân ngữ 「教官を」.' },
            { key: 'b', text: '{怒|おこ}られた', noteVi: 'Sai: Bị động (được/bị giận bởi ai).' },
            { key: 'c', text: '{怒|おこ}らせた', noteVi: 'Đúng: Sai khiến "làm cho thầy nổi giận".' },
            { key: 'd', text: '{怒|おこ}らされた', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        // Passage 5
        {
          id: 'skb-p3-l06-2-18',
          number: 18,
          prompt: '{日本|にほん}は{四方|しほう}を{海|うみ}に①({囲|かこ}む→___)いる。',
          translationVi: 'Nhật Bản được bao bọc bốn bề bởi biển.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ 「日本は」 + 海に囲まれている (bị động trạng thái)',
          explanationVi:
            'Nhật Bản được bao quanh bởi biển (～に囲まれている) là cấu trúc bị động trạng thái cố định.',
          options: [
            { key: 'a', text: '{囲|かこ}んで', noteVi: 'Sai: Nhật Bản không tự đi bao bọc biển.' },
            { key: 'b', text: '{囲|かこ}まれて', noteVi: 'Đúng: Được bao bọc bởi biển.' },
            { key: 'c', text: '{囲|かこ}ませて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{囲|かこ}まされて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-19',
          number: 19,
          prompt: '{当然|とうぜん}、{漁業|ぎょぎょう}によって{暮|く}らしを②({立|た}てる→___)いる{人|ひと}が{多|おお}い。',
          translationVi: 'Đương nhiên, có nhiều người kiếm sống bằng nghề đánh bắt cá.',
          correctKey: 'a',
          grammarPoint: '暮らしを立てる (mưu sinh - quán dụng) → Chủ động (立てて)',
          explanationVi:
            'Cụm cố định 「暮らしを立てる」 (kiếm sống), chủ thể là con người nên dùng chủ động 「立てて」 (+ いる).',
          options: [
            { key: 'a', text: '{立|た}てて', noteVi: 'Đúng: 「暮らしを立てている」 (đang mưu sinh).' },
            { key: 'b', text: '{立|た}てられて', noteVi: 'Sai: Bị động không hợp nghĩa.' },
            { key: 'c', text: '{立|た}てさせて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{立|た}てさせられて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-20',
          number: 20,
          prompt: '{漁業|ぎょぎょう}を③({営|いとな}む→___)いる{人|ひと}たちの{間|あいだ}で…',
          translationVi: 'Trong giới những người làm nghề đánh cá...',
          correctKey: 'a',
          grammarPoint: '漁業を営む (làm nghề/kinh doanh nghề cá) → Chủ động (営んで)',
          explanationVi:
            'Có tân ngữ 「漁業を」 và chủ thể là 「人たち」 nên dùng chủ động 「営んで」 (+ いる).',
          options: [
            { key: 'a', text: '{営|いとな}んで', noteVi: 'Đúng: Chủ động 「漁業を営んでいる」.' },
            { key: 'b', text: '{営|いとな}まれて', noteVi: 'Sai: Bị động.' },
            { key: 'c', text: '{営|いとな}ませて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{営|いとな}まされて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-21',
          number: 21,
          prompt: '…{人|ひと}たちの{間|あいだ}で④({知|し}る→___)いるのが「{魚付林|うおつきりん}」という{言葉|ことば}だ。',
          translationVi: '...từ ngữ được biết đến rộng rãi trong giới những người làm nghề cá là từ "Rừng dẫn cá (Uotsukirin)".',
          correctKey: 'b',
          grammarPoint: 'Từ ngữ được biết đến → Bị động (知られて)',
          explanationVi:
            'Chủ thể của mệnh đề là 「『魚付林』という言葉」 (một từ ngữ được mọi người biết đến), nên dùng bị động 「知られて」 (+ いる).',
          options: [
            { key: 'a', text: '{知|し}って', noteVi: 'Sai: Từ ngữ không tự biết.' },
            { key: 'b', text: '{知|し}られて', noteVi: 'Đúng: Được biết đến.' },
            { key: 'c', text: '{知|し}らせて', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{知|し}らされて', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-22',
          number: 22,
          prompt: '{海|うみ}と{林|はやし}とは{関係|かんけい}がなさそうに⑤({思|おも}う→___)が、{実|じつ}は{大|おお}いにあるのだ。',
          translationVi: 'Thoạt nhìn có vẻ như biển và rừng không có liên quan gì đến nhau, nhưng thực ra lại có mối liên hệ rất lớn.',
          correctKey: 'b',
          grammarPoint: 'Bị động tự phát (～と思われる = có vẻ được nghĩ là / thoạt nhìn tưởng là)',
          explanationVi:
            'Diễn tả nhận định tự nhiên, khách quan (người ta thường cảm thấy như vậy) dùng dạng tự phát/bị động 「思われる」.',
          options: [
            { key: 'a', text: '{思|おも}う', noteVi: 'Sai: Thiếu tính khách quan tự phát.' },
            { key: 'b', text: '{思|おも}われる', noteVi: 'Đúng: Tự phát 「～と思われる」.' },
            { key: 'c', text: '{思|おも}わせる', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{思|おも}わされる', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-23',
          number: 23,
          prompt: '{森林|しんりん}に⑥({降|ふ}る→___){雨|あめ}は、{大地|だいち}にしみ{込|こ}み、そして、{海|うみ}に{流|なが}れこむ。',
          translationVi: 'Nước mưa rơi xuống rừng cây sẽ thấm vào lòng đất, rồi chảy ra biển.',
          correctKey: 'a',
          grammarPoint: 'Hiện tượng tự nhiên (雨が降る) → Chủ động (降る／降った)',
          explanationVi:
            'Mưa rơi xuống rừng là hiện tượng tự nhiên (tự động từ chủ động), đáp án chính thức chấp nhận cả 「降る」 (chung chung) và 「降った」 (rơi xuống trước khi thấm vào đất).',
          options: [
            { key: 'a', text: '{降|ふ}る／{降|ふ}った', noteVi: 'Đúng: Đáp án chính thức chấp nhận cả hai dạng chủ động.' },
            { key: 'b', text: '{降|ふ}られる／{降|ふ}られた', noteVi: 'Sai: Bị động gây phiền toái (bị mưa rơi trúng).' },
            { key: 'c', text: '{降|ふ}らせる／{降|ふ}らせた', noteVi: 'Sai: Sai khiến (làm mưa).' },
            { key: 'd', text: '{降|ふ}っている', noteVi: 'Sai: Không hợp ngữ cảnh mô tả quy trình tự nhiên.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-24',
          number: 24,
          prompt: 'この{水|みず}にはミネラルが{多|おお}く⑦({含|ふく}む→___)ので、',
          translationVi: 'Vì trong nguồn nước này có chứa nhiều khoáng chất nên...',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ là 「ミネラルが」 (khoáng chất được chứa trong nước) → Bị động (含まれる／含まれている)',
          explanationVi:
            'Với trợ từ 「～には～が含まれる／含まれている」 (trong A có chứa B), chủ ngữ 「ミネラルが」 ở dạng bị động 「含まれる／含まれている」.',
          options: [
            { key: 'a', text: '{含|ふく}む／{含|ふく}んでいる', noteVi: 'Sai: Chủ động 「含む」 cần chủ ngữ là 「この水はミネラルを含んでいる」.' },
            { key: 'b', text: '{含|ふく}まれる／{含|ふく}まれている', noteVi: 'Đúng: Đáp án chính thức chấp nhận cả hai dạng bị động.' },
            { key: 'c', text: '{含|ふく}ませる', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{含|ふく}まされる', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
        {
          id: 'skb-p3-l06-2-25',
          number: 25,
          prompt: '{海草|かいそう}や{魚|さかな}に{豊富|ほうふ}な{栄養|えいよう}を⑧({与|あた}える→___)のである。',
          translationVi: '...nó cung cấp nguồn dinh dưỡng dồi dào cho rong biển và cá.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ 「この水は」 + 栄養を与える → Chủ động (与える)',
          explanationVi:
            'Nguồn nước này (chủ thể) trực tiếp cung cấp dinh dưỡng (栄養を) cho sinh vật biển nên dùng chủ động 「与える」.',
          options: [
            { key: 'a', text: '{与|あた}える', noteVi: 'Đúng: Chủ động 「栄養を与える」.' },
            { key: 'b', text: '{与|あた}えられる', noteVi: 'Sai: Không đi với tân ngữ 「栄養を」.' },
            { key: 'c', text: '{与|あた}えさせる', noteVi: 'Sai: Sai khiến.' },
            { key: 'd', text: '{与|あた}えさせられる', noteVi: 'Sai: Sai khiến bị động.' },
          ],
        },
      ],
    },
  ],
};
