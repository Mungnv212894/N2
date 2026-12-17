import type { QuizUnit } from '../../types/content';
import { mimiVocabU07 } from './vocab/vocab-u07';

export const mimiGoiUnit07: QuizUnit = {
  id: 'mimi-goi-unit-07',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 07 まとめ2 {名詞|めいし} C＋{同|おな}じ{漢字|かんじ}を{含|ふく}む{名詞|めいし} — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 07: Danh từ C + Tổng hợp 2 (Từ 581 ~ 680) — Bài tập tổng hợp II',
  subtitle: '19 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 142–143 (PDF tr. 143–144) · Đáp án tr. 281 (解答 8)',
  vocabEntries: mimiVocabU07,
  sections: [
    {
      id: 'mimi-u07-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Cấu tạo từ ghép).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u07-1-1',
          number: 1,
          prompt: 'じゃがいもは{南|みなみ}アメリカ(___){産|さん}だそうだ。',
          translationVi: 'Nghe nói khoai tây có nguồn gốc xuất xứ từ Nam Mỹ.',
          correctKey: 'd',
          grammarPoint: '原産（げんさん）: nguồn gốc xuất xứ (thực vật, động vật)',
          explanationVi:
            '「原産（げんさん）」 chỉ nơi xuất xứ, quê hương ban đầu của một loài thực vật hay động vật (VD: 南アメリカ原産 = có nguồn gốc từ Nam Mỹ). Các chữ Hán khác không ghép với 「産」 thành từ có nghĩa này.',
          options: [
            { key: 'a', text: '{開|かい}', meaningVi: 'mở, khai phá', noteVi: 'Không ghép thành từ 開産.' },
            { key: 'b', text: '{元|もと}', meaningVi: 'gốc', noteVi: 'Không ghép thành từ 元産.' },
            { key: 'c', text: '{始|し}', meaningVi: 'bắt đầu', noteVi: 'Không ghép thành từ 始産.' },
            {
              key: 'd',
              text: '{原|げん}',
              meaningVi: 'nguyên bản, nguồn gốc',
              noteVi: 'Đúng: 原産（げんさん）= nguyên sản, nơi xuất xứ ban đầu.',
            },
          ],
        },
        {
          id: 'mimi-u07-1-2',
          number: 2,
          prompt: '{市|し}の{中心部|ちゅうしんぶ}の(___){開発|かいはつ}が{進|すす}んでいる。',
          translationVi: 'Việc tái phát triển khu vực trung tâm thành phố đang được đẩy mạnh.',
          correctKey: 'a',
          grammarPoint: '再開発（さいかいはつ）: tái phát triển (đô thị)',
          explanationVi:
            'Tiền tố 「再（さい）」 (tái, lại lần nữa) ghép với 「開発」 tạo thành 「再開発（さいかいはつ）」 — thuật ngữ chuyên dùng cho việc quy hoạch, cải tạo và xây dựng lại khu vực đô thị cũ.',
          options: [
            {
              key: 'a',
              text: '{再|さい}',
              meaningVi: 'tái, lại',
              noteVi: 'Đúng: 再開発（さいかいはつ）= tái phát triển đô thị.',
            },
            { key: 'b', text: '{新|しん}', meaningVi: 'mới', noteVi: 'Không dùng 新開発 cho quy hoạch lại trung tâm thành phố.' },
            { key: 'c', text: '{全|ぜん}', meaningVi: 'toàn bộ', noteVi: 'Không có từ 全開発.' },
            { key: 'd', text: '{真|しん}', meaningVi: 'thật', noteVi: 'Không có từ 真開発.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u07-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u07-2-1',
          number: 1,
          prompt: 'ご{飯|はん}は{一|ひと}(___)も{残|のこ}してはいけないと、よく{母|はは}に{言|い}われた。',
          translationVi: 'Tôi thường được mẹ dặn là không được để thừa dù chỉ một hạt cơm.',
          correctKey: 'd',
          grammarPoint: '一粒（ひとつぶ）: một hạt (gạo, cơm, nho, giọt nước mắt...)',
          explanationVi:
            'Đơn vị đếm các vật nhỏ, tròn như hạt gạo, hạt cơm là 「粒（つぶ）」 → 「一粒（ひとつぶ）」. Các lượng từ còn lại không dùng để đếm hạt cơm.',
          options: [
            { key: 'a', text: 'こ', meaningVi: 'cái, quả (個)', noteVi: 'Đếm vật nhỏ có hình khối, không đếm hạt cơm.' },
            { key: 'b', text: 'つ', meaningVi: 'cái (つ)', noteVi: 'Lượng từ chung, không dùng cho hạt cơm.' },
            { key: 'c', text: 'てき', meaningVi: 'giọt (滴)', noteVi: 'Dùng cho chất lỏng (一滴 = một giọt nước).' },
            {
              key: 'd',
              text: 'つぶ',
              meaningVi: 'hạt (粒)',
              noteVi: 'Đúng: ご飯は一粒も残してはいけない = không để thừa dù một hạt cơm.',
            },
          ],
        },
        {
          id: 'mimi-u07-2-2',
          number: 2,
          prompt: '{公園|こうえん}でパン(___)をまくと、{鳥|とり}が{寄|よ}ってきた。',
          translationVi: 'Khi rải vụn bánh mì ở công viên, chim liền bay lại gần.',
          correctKey: 'c',
          grammarPoint: 'パンくず（パン屑）: vụn bánh mì',
          explanationVi:
            '「くず（屑）」 chỉ những mảnh vụn nhỏ rơi vãi ra từ vật gì đó. 「パンくず」 (vụn bánh mì) là cụm từ cố định hay dùng khi rải cho chim ăn. Phân biệt với 「パン粉（パンこ）」 là bột chiên xù dùng trong nấu ăn.',
          options: [
            { key: 'a', text: 'かわ', meaningVi: 'vỏ (皮)', noteVi: 'Vỏ bánh mì là パンの耳, không nói パンかわ.' },
            { key: 'b', text: 'こ', meaningVi: 'bột (粉)', noteVi: 'パン粉 là bột chiên xù dùng để tẩm rán món ăn.' },
            {
              key: 'c',
              text: 'くず',
              meaningVi: 'mảnh vụn (屑)',
              noteVi: 'Đúng: パンくずをまく = rải vụn bánh mì cho chim.',
            },
            { key: 'd', text: 'ごみ', meaningVi: 'rác', noteVi: 'Không nói パンごみ.' },
          ],
        },
        {
          id: 'mimi-u07-2-3',
          number: 3,
          prompt: '{研修|けんしゅう}のため、{半年|はんとし}の{予定|よてい}で{日本|にほん}に(___)している。',
          translationVi: 'Tôi đang lưu trú tại Nhật Bản với dự định kéo dài nửa năm để tham gia khóa tu nghiệp.',
          correctKey: 'a',
          grammarPoint: '滞在する（たいざいする）: lưu trú, ở lại (một thời gian nhất định)',
          explanationVi:
            '「滞在（たいざい）」 mang nghĩa ở lại, lưu trú tạm thời ở một địa phương hoặc quốc gia trong một khoảng thời gian (như công tác, du lịch, tu nghiệp vài tuần đến vài tháng). 「宿泊」 chỉ việc ngủ trọ qua đêm tại khách sạn/nhà nghỉ.',
          options: [
            {
              key: 'a',
              text: '{滞在|たいざい}',
              meaningVi: 'lưu trú',
              noteVi: 'Đúng: 日本に滞在している = đang lưu trú tại Nhật Bản.',
            },
            { key: 'b', text: '{宿泊|しゅくはく}', meaningVi: 'ngủ trọ qua đêm', noteVi: 'Thường đi với ホテルに宿泊する, không dùng cho lưu trú dài nửa năm ở một nước.' },
            { key: 'c', text: '{在日|ざいにち}', meaningVi: 'tại Nhật (tiền tố)', noteVi: 'Không dùng như động từ 「日本に在日する」.' },
            { key: 'd', text: '{停留|ていりゅう}', meaningVi: 'dừng đỗ (xe buýt)', noteVi: 'Dùng trong 停留所 (trạm dừng xe buýt).' },
          ],
        },
        {
          id: 'mimi-u07-2-4',
          number: 4,
          prompt: '{父親|ちちおや}には{父親|ちちおや}の、{母親|ははおや}に{母親|ははおや}の(___)があると{思|おも}う。',
          translationVi: 'Tôi nghĩ người cha có vai trò của người cha, và người mẹ có vai trò của người mẹ.',
          correctKey: 'a',
          grammarPoint: '役割（やくわり）: vai trò, nhiệm vụ',
          explanationVi:
            '「役割（やくわり）」 chỉ vai trò, chức trách riêng của mỗi người trong gia đình, xã hội hay tập thể. Cụm 「〜の役割がある / 役割を果たす」 rất thường gặp trong JLPT N2.',
          options: [
            {
              key: 'a',
              text: '{役割|やくわり}',
              meaningVi: 'vai trò',
              noteVi: 'Đúng: 父親には父親の役割がある = cha có vai trò của cha.',
            },
            { key: 'b', text: '{分担|ぶんたん}', meaningVi: 'phân chia công việc', noteVi: 'Chỉ hành động chia nhau làm việc (家事を分担する), không tự nhiên với 「〜がある」 ở đây.' },
            { key: 'c', text: '{交代|こうたい}', meaningVi: 'luân phiên, thay ca', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{関係|かんけい}', meaningVi: 'mối quan hệ', noteVi: 'Không hợp ngữ cảnh phân định chức trách riêng của cha và mẹ.' },
          ],
        },
        {
          id: 'mimi-u07-2-5',
          number: 5,
          prompt: '{木村|きむら}{選手|せんしゅ}に{対|たい}する{監督|かんとく}の(___)は{高|たか}い。',
          translationVi: 'Đánh giá của huấn luyện viên dành cho tuyển thủ Kimura rất cao.',
          correctKey: 'c',
          grammarPoint: '評価が高い（ひょうかがたかい）: đánh giá cao',
          explanationVi:
            '「評価（ひょうか）」 là sự đánh giá về năng lực, giá trị của ai đó/cái gì đó (đi với 「評価が高い／低い」). Phân biệt với 「評判（ひょうばん）」 là tiếng tăm, lời đồn đại trong công chúng (đi với 評判がいい／悪い), không dùng cho đánh giá trực tiếp của một cá nhân cụ thể như huấn luyện viên.',
          options: [
            { key: 'a', text: '{判断|はんだん}', meaningVi: 'phán đoán, quyết định', noteVi: 'Không đi với 高い theo nghĩa đánh giá năng lực.' },
            { key: 'b', text: '{批評|ひひょう}', meaningVi: 'phê bình', noteVi: 'Chỉ việc nhận xét, phê bình tác phẩm nghệ thuật/văn học.' },
            {
              key: 'c',
              text: '{評価|ひょうか}',
              meaningVi: 'đánh giá',
              noteVi: 'Đúng: 監督の評価が高い = huấn luyện viên đánh giá cao.',
            },
            { key: 'd', text: '{評判|ひょうばん}', meaningVi: 'tiếng tăm, dư luận', noteVi: 'Dùng cho đánh giá chung của số đông (世間の評判), không đi với 監督の〜が高い.' },
          ],
        },
        {
          id: 'mimi-u07-2-6',
          number: 6,
          prompt: '{私|わたし}にとって、{多|おお}くの{国|くに}の{友人|ゆうじん}ができたことが{留学|りゅうがく}の{最大|さいだい}の(___)だった。',
          translationVi: 'Đối với tôi, việc kết bạn được với nhiều người từ các quốc gia khác nhau là thành quả (thu hoạch) lớn nhất của chuyến du học.',
          correctKey: 'b',
          grammarPoint: '収穫（しゅうかく）: thu hoạch, thành quả đạt được (nghĩa bóng)',
          explanationVi:
            'Ngoài nghĩa đen là thu hoạch nông sản, 「収穫（しゅうかく）」 còn được dùng rất phổ biến với nghĩa bóng là "thành quả, điều quý giá gặt hái được" từ một trải nghiệm, cuộc họp hay chuyến đi (VD: 最大の収穫 = thành quả lớn nhất).',
          options: [
            { key: 'a', text: '{収入|しゅうにゅう}', meaningVi: 'thu nhập (tiền bạc)', noteVi: 'Chỉ thu nhập bằng tiền, không hợp với việc kết bạn.' },
            {
              key: 'b',
              text: '{収穫|しゅうかく}',
              meaningVi: 'thu hoạch, thành quả',
              noteVi: 'Đúng: 留学の最大の収穫 = thành quả lớn nhất của việc du học.',
            },
            { key: 'c', text: '{得|とく}', meaningVi: 'lợi lộc, hời', noteVi: 'Chỉ sự có lợi về vật chất/tính toán, không dùng 「最大の得」 theo sắc thái trang trọng này.' },
            { key: 'd', text: '{成功|せいこう}', meaningVi: 'thành công', noteVi: 'Chỉ sự hoàn thành mục tiêu, không hợp bằng 「収穫」 khi nói về điều thu nhận được.' },
          ],
        },
        {
          id: 'mimi-u07-2-7',
          number: 7,
          prompt: '（{医者|いしゃ}に）「{先生|せんせい}を(___)してすべてをお{任|まか}せします」',
          translationVi: '(Nói với bác sĩ) "Tôi tin tưởng bác sĩ và xin giao phó tất cả cho bác sĩ ạ."',
          correctKey: 'd',
          grammarPoint: '信頼する（しんらいする）: tin tưởng, tín nhiệm',
          explanationVi:
            'Khi giao phó tính mạng/sức khỏe cho bác sĩ, động từ phù hợp nhất là 「信頼（しんらい）する」 (tin tưởng, tin cậy vào năng lực và nhân cách của ai đó).',
          options: [
            { key: 'a', text: '{尊重|そんちょう}', meaningVi: 'tôn trọng (ý kiến, quyền lợi)', noteVi: 'Thường đi với 意見を尊重する, không dùng cho người (先生を尊重する).' },
            { key: 'b', text: '{推薦|すいせん}', meaningVi: 'tiến cử, giới thiệu', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{肯定|こうてい}', meaningVi: 'khẳng định, tán thành', noteVi: 'Đi với ý kiến/sự thật, không đi với người.' },
            {
              key: 'd',
              text: '{信頼|しんらい}',
              meaningVi: 'tin tưởng, tín nhiệm',
              noteVi: 'Đúng: 先生を信頼してお任せします = tin tưởng và giao phó cho bác sĩ.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-u07-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u07-3-1',
          number: 1,
          prompt: '[[{社会|しゃかい}]]に{出|で}て{働|はたら}く。',
          translationVi: 'Bước ra ngoài xã hội (đời) làm việc.',
          correctKey: 'b',
          grammarPoint: '社会に出る ＝ 世の中に出る: bước ra ngoài xã hội / ra đời',
          explanationVi:
            'Cụm 「社会に出る」 (ra đời, bước vào xã hội sau khi tốt nghiệp) có 「社会」 đồng nghĩa trực tiếp với 「世の中（よのなか）」 (xã hội, thế gian).',
          options: [
            { key: 'a', text: '{会社|かいしゃ}', meaningVi: 'công ty', noteVi: 'Quá hẹp; ra xã hội làm việc không chỉ giới hạn ở công ty.' },
            {
              key: 'b',
              text: '{世|よ}の{中|なか}',
              meaningVi: 'xã hội, thế gian',
              noteVi: 'Đúng: 社会に出る = 世の中に出る.',
            },
            { key: 'c', text: '{都会|とかい}', meaningVi: 'đô thị, thành phố lớn', noteVi: 'Chỉ khu vực thành thị, sai nghĩa.' },
            { key: 'd', text: '{集団|しゅうだん}', meaningVi: 'tập thể, nhóm người', noteVi: 'Không thay thế cho 社会 trong cụm này.' },
          ],
        },
        {
          id: 'mimi-u07-3-2',
          number: 2,
          prompt: '[[{一定|いってい}の]]{成果|せいか}はあったと{思|おも}う。',
          translationVi: 'Tôi nghĩ là đã đạt được thành quả ở một mức độ nhất định.',
          correctKey: 'd',
          grammarPoint: '一定の〜 ＝ ある程度の〜: ở một mức độ nhất định',
          explanationVi:
            'Ngoài nghĩa "cố định, không đổi", 「一定の」 khi đi với 成果・効果・理解 còn mang nghĩa "ở một mức độ nhất định nào đó" — đồng nghĩa với 「ある程度の」.',
          options: [
            { key: 'a', text: '{一部分|いちぶぶん}の', meaningVi: 'một bộ phận', noteVi: 'Chỉ phần nhỏ tách ra, không mang nghĩa mức độ đạt được.' },
            { key: 'b', text: '{基準以下|きじゅんいか}の', meaningVi: 'dưới tiêu chuẩn', noteVi: 'Ngược nghĩa.' },
            { key: 'c', text: '{決|き}まった', meaningVi: 'cố định, đã định sẵn', noteVi: 'Đây là nghĩa khác của 一定 (như 一定の時間), không khớp với ngữ cảnh 成果.' },
            {
              key: 'd',
              text: 'ある{程度|ていど}の',
              meaningVi: 'ở mức độ nhất định',
              noteVi: 'Đúng: 一定の成果 = ある程度の成果 (thành quả ở một mức độ nhất định).',
            },
          ],
        },
        {
          id: 'mimi-u07-3-3',
          number: 3,
          prompt: '{与|あた}えられた{課題|かだい}はすべて[[{消化|しょうか}]]することができた。',
          translationVi: 'Tôi đã có thể xử lý (hoàn thành) toàn bộ các nhiệm vụ được giao.',
          correctKey: 'a',
          grammarPoint: '課題を消化する ＝ 処理する: xử lý, hoàn thành hết công việc/bài tập',
          explanationVi:
            '「消化する（しょうかする）」 ngoài nghĩa tiêu hóa thức ăn còn mang nghĩa "giải quyết, xử lý hoàn tất hết công việc/lịch trình/bài tập được giao" → đồng nghĩa với 「処理（しょり）する」.',
          options: [
            {
              key: 'a',
              text: '{処理|しょり}',
              meaningVi: 'xử lý, giải quyết',
              noteVi: 'Đúng: 課題を消化する = 課題を処理する.',
            },
            { key: 'b', text: '{採用|さいよう}', meaningVi: 'tuyển dụng, áp dụng', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{吸収|きゅうしゅう}', meaningVi: 'hấp thụ, tiếp thu', noteVi: 'Dùng cho kiến thức/dinh dưỡng, không khớp bằng 処理 với 課題.' },
            { key: 'd', text: '{理解|りかい}', meaningVi: 'hiểu', noteVi: 'Hiểu bài tập khác với hoàn thành/xử lý hết bài tập.' },
          ],
        },
        {
          id: 'mimi-u07-3-4',
          number: 4,
          prompt: '{皮膚|ひふ}を[[まさつする]]と{血行|けっこう}が{良|よ}くなる。',
          translationVi: 'Khi chà xát (ma sát) lên da thì tuần hoàn máu sẽ tốt hơn.',
          correctKey: 'b',
          grammarPoint: 'まさつ（摩擦）する ＝ こする: chà xát, cọ xát',
          explanationVi:
            '「摩擦（まさつ）する」 nghĩa là tạo ma sát, cọ xát hai bề mặt vào nhau — đồng nghĩa trực tiếp với động từ thuần Nhật 「こする（擦る）」.',
          options: [
            { key: 'a', text: 'かく', meaningVi: 'gãi (掻く)', noteVi: 'Gãi khi ngứa, khác với chà xát.' },
            {
              key: 'b',
              text: 'こする',
              meaningVi: 'chà xát, cọ (擦る)',
              noteVi: 'Đúng: 皮膚をまさつする = 皮膚をこする.',
            },
            { key: 'c', text: 'たたく', meaningVi: 'vỗ, đập (叩く)', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'あたためる', meaningVi: 'làm ấm (温める)', noteVi: 'Làm ấm là kết quả có thể có, không phải nghĩa của 摩擦.' },
          ],
        },
        {
          id: 'mimi-u07-3-5',
          number: 5,
          prompt: 'クラスメートに[[{刺激|しげき}されて]]、{私|わたし}も{英会話|えいかいわ}の{勉強|べんきょう}を{始|はじ}めることにした。',
          translationVi: 'Được bạn cùng lớp truyền cảm hứng (tác động tích cực), tôi cũng quyết định bắt đầu học giao tiếp tiếng Anh.',
          correctKey: 'c',
          grammarPoint: '刺激される ＝ 影響される: bị tác động, truyền động lực',
          explanationVi:
            '「刺激される（しげきされる）」 trong ngữ cảnh này mang nghĩa nhận được sự khích lệ, tác động tinh thần từ hành động của người khác khiến mình muốn làm theo → gần nghĩa nhất với 「影響されて」 (chịu ảnh hưởng).',
          options: [
            { key: 'a', text: '{注意|ちゅうい}されて', meaningVi: 'bị nhắc nhở', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{笑|わら}われて', meaningVi: 'bị cười nhạo', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: '{影響|えいきょう}されて',
              meaningVi: 'chịu ảnh hưởng, được tác động',
              noteVi: 'Đúng: クラスメートに刺激されて = chịu ảnh hưởng/khích lệ từ bạn học.',
            },
            { key: 'd', text: 'さそわれて', meaningVi: 'được rủ rê', noteVi: '刺激 là tự mình thấy rồi có động lực, không phải bị rủ.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u07-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u07-4-1',
          number: 1,
          targetWord: '{疑問|ぎもん}',
          prompt: '「{疑問|ぎもん}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Con số trong kết quả thí nghiệm này có điểm đáng nghi ngờ.',
          correctKey: 'a',
          grammarPoint: '疑問がある / 疑問を持つ: có điều nghi vấn, nghi ngờ tính đúng đắn',
          explanationVi:
            '「疑問（ぎもん）」 mang nghĩa sự nghi ngờ, băn khoăn về tính chính xác hoặc lý do của một sự việc (đi với 「〜に疑問がある／疑問を持つ／疑問を感じる」). Không dùng cho việc chỉ đơn thuần không biết thông tin (như câu b: 気になる/興味がある, câu c: わからない), và tuyệt đối không dùng 「疑問をする」 thay cho 「質問をする」 (câu d).',
          options: [
            {
              key: 'a',
              text: 'この{実験結果|じっけんけっか}の{数字|すうじ}には[[{疑問|ぎもん}]]がある。',
              noteVi: 'Đúng: 数字に疑問がある = có nghi ngờ về tính chính xác của con số.',
            },
            {
              key: 'b',
              text: '{来月|らいげつ}の{給料|きゅうりょう}がいくらになるか、[[{疑問|ぎもん}]]を{持|も}っている。',
              noteVi: 'Sai: Muốn biết lương tháng sau bao nhiêu nên dùng 「気になっている」 hoặc 「関心を持っている」.',
            },
            {
              key: 'c',
              text: 'この{漢字|かんじ}の{読|よ}み{方|かた}は、{私|わたし}には[[{疑問|ぎもん}]]だ。',
              noteVi: 'Sai: Không biết cách đọc chữ Hán dùng 「わからない」, không nói 「疑問だ」.',
            },
            {
              key: 'd',
              text: '「すみません、ちょっと[[{疑問|ぎもん}]]をしてもいいですか」',
              noteVi: 'Sai: Đặt câu hỏi với ai đó phải dùng 「質問（しつもん）をする」.',
            },
          ],
        },
        {
          id: 'mimi-u07-4-2',
          number: 2,
          targetWord: '{承知|しょうち}',
          prompt: '「{承知|しょうち}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi hiểu rõ tình hình đang rất khó khăn, nhưng tôi tin chắc chắn sẽ tìm ra cách giải quyết.',
          correctKey: 'c',
          grammarPoint: '承知している（しょうちしている）: biết rõ, nắm rõ tình hình',
          explanationVi:
            '「承知（しょうち）」 có 2 nghĩa chính: (1) Hiểu rõ, nắm rõ sự việc (〜を承知している / 百も承知だ); (2) Đồng ý, chấp thuận một yêu cầu (承知しました). Không dùng 「上司の承知を得る」 (phải dùng 許可を得る ở câu a), không dùng cho việc nhận việc gì cũng làm (hợp với 引き受ける ở câu b và d).',
          options: [
            {
              key: 'a',
              text: '{早退|そうたい}するときは{上司|じょうし}の[[{承知|しょうち}]]を{得|え}なければならない。',
              noteVi: 'Sai: Xin phép cấp trên để về sớm phải dùng 「許可（きょか）を得る」 hoặc 「承諾（しょうだく）を得る」.',
            },
            {
              key: 'b',
              text: '{若|わか}いうちは、{頼|たの}まれた{仕事|しごと}は{何|なん}でも[[{承知|しょうち}]]した{方|ほう}がいい。',
              noteVi: 'Sai: Nhận làm công việc được giao dùng 「引き受ける」.',
            },
            {
              key: 'c',
              text: '{状況|じょうきょう}が{厳|きび}しいことは[[{承知|しょうち}]]しているが、きっと{解決法|かいけつほう}が{見|み}つかると{思|おも}う。',
              noteVi: 'Đúng: 状況が厳しいことは承知している = nắm rõ/hiểu rõ tình hình khó khăn.',
            },
            {
              key: 'd',
              text: '「この{仕事|しごと}は{難|むずか}しいので、ぜひあなたに[[{承知|しょうち}]]してもらいたいのです」',
              noteVi: 'Sai: Nhờ ai đó đảm nhận việc khó phải dùng 「引き受けてもらいたい」 hoặc 「担当してもらいたい」.',
            },
          ],
        },
        {
          id: 'mimi-u07-4-3',
          number: 3,
          targetWord: '{増大|ぞうだい}',
          prompt: '「{増大|ぞうだい}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Sự bất mãn của người dân đối với chính phủ đang ngày càng gia tăng lớn mạnh.',
          correctKey: 'd',
          grammarPoint: '増大する（ぞうだいする）: gia tăng lớn mạnh (mức độ, quy mô, cảm xúc, gánh nặng...)',
          explanationVi:
            '「増大（ぞうだい）」 dùng cho những khái niệm trừu tượng hoặc quy mô, mức độ ngày càng phình to/mạnh lên (như 不満, 負担, 影響力, 需要, 人口...). Không dùng cho số lượng người cụ thể có thể đếm đơn thuần (失業者は増加している ở câu a), không dùng cho cân nặng cơ thể (体重が増えた ở câu b), và không dùng bị động cho việc tăng chuyến tàu (列車が増発される ở câu c).',
          options: [
            {
              key: 'a',
              text: '{失業者|しつぎょうしゃ}は{昨年|さくねん}より[[{増大|ぞうだい}]]している。',
              noteVi: 'Sai: Số người thất nghiệp tăng lên dùng 「増加（ぞうか）している」.',
            },
            {
              key: 'b',
              text: '{体重|たいじゅう}が[[{増大|ぞうだい}]]したので、ダイエットを{始|はじ}めようと{思|おも}う。',
              noteVi: 'Sai: Cân nặng tăng dùng 「増えた」 hoặc 「増加した」.',
            },
            {
              key: 'c',
              text: '{旅行|りょこう}シーズンには{列車|れっしゃ}が[[{増大|ぞうだい}]]される。',
              noteVi: 'Sai: Tăng chuyến tàu dùng 「増発（ぞうはつ）される」 hoặc 「増便される」.',
            },
            {
              key: 'd',
              text: '{政府|せいふ}に{対|たい}する{国民|こくみん}の{不満|ふまん}が[[{増大|ぞうだい}]]している。',
              noteVi: 'Đúng: 不満が増大している = sự bất mãn đang ngày càng lớn mạnh.',
            },
          ],
        },
        {
          id: 'mimi-u07-4-4',
          number: 4,
          targetWord: '{圧力|あつりょく}',
          prompt: '「{圧力|あつりょく}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi thấy việc gây áp lực lên người ở vị thế yếu hơn để bắt họ phục tùng là không ổn chút nào.',
          correctKey: 'd',
          grammarPoint: '圧力をかける: gây sức ép, dùng quyền lực/thế mạnh để ép buộc',
          explanationVi:
            'Khi dùng với nghĩa xã hội, 「圧力（あつりょく）」 chỉ **sức ép có chủ ý từ bên ngoài** (bằng quyền lực, địa vị, chính trị) nhằm ép đối phương làm theo ý mình (cụm chuẩn: 「圧力をかける」). Còn áp lực tâm lý cá nhân (từ kỳ vọng của bố mẹ, thi cử...) trong tiếng Nhật dùng 「プレッシャー」 (câu a, b, c).',
          options: [
            {
              key: 'a',
              text: '{私|わたし}にとっては{親|おや}の{期待|きたい}は[[{圧力|あつりょく}]]だ。',
              noteVi: 'Sai: Áp lực tâm lý từ kỳ vọng của cha mẹ dùng 「プレッシャー」.',
            },
            {
              key: 'b',
              text: '{受験|じゅけん}に[[{圧力|あつりょく}]]を{受|う}けて{病気|びょうき}になる{子|こ}どももいる。',
              noteVi: 'Sai: Áp lực/căng thẳng thi cử dùng 「プレッシャー」 hoặc 「ストレス」.',
            },
            {
              key: 'c',
              text: '{私|わたし}は[[{圧力|あつりょく}]]が{強|つよ}ければ{強|つよ}いほど、がんばろうと{思|おも}う。',
              noteVi: 'Sai: Áp lực tâm lý để cố gắng dùng 「プレッシャー」.',
            },
            {
              key: 'd',
              text: '{弱|よわ}い{立場|たちば}の{人|ひと}に[[{圧力|あつりょく}]]をかけて{従|したが}わせるのはどうかと{思|おも}う。',
              noteVi: 'Đúng: 圧力をかけて従わせる = dùng sức ép/quyền lực ép người yếu thế phải tuân theo.',
            },
          ],
        },
        {
          id: 'mimi-u07-4-5',
          number: 5,
          targetWord: '{立場|たちば}',
          prompt: '「{立場|たちば}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Người đó lợi dụng vị trí cấp trên của mình để làm khó cấp dưới.',
          correctKey: 'b',
          grammarPoint: '立場を利用する（たちばをりようする）: lợi dụng vị trí, lập trường, cương vị',
          explanationVi:
            '「立場（たちば）」 chỉ vị trí, cương vị, hoàn cảnh xã hội của một người trong mối quan hệ với người khác (VD: 上司の立場を利用する = lợi dụng vị thế cấp trên). Không đi với 「立場をこわす」 (nên dùng 顔をつぶす ở câu a), không dùng 「苦しい立場をとっている」 (nên dùng 苦しい立場に立たされている ở câu c), và không dùng 「立場を強くする」 (câu d).',
          options: [
            {
              key: 'a',
              text: '{親|おや}の[[{立場|たちば}]]をこわすようなことをしてはいけない。',
              noteVi: 'Sai: Không đi với động từ こわす (nếu làm mất mặt cha mẹ dùng 親の顔をつぶす hoặc 親の立場を悪くする).',
            },
            {
              key: 'b',
              text: 'あの{人|ひと}は{上司|じょうし}の[[{立場|たちば}]]を{利用|りよう}して、{部下|ぶか}を{困|こま}らせている。',
              noteVi: 'Đúng: 上司の立場を利用する = lợi dụng cương vị/vị thế cấp trên.',
            },
            {
              key: 'c',
              text: '{業績|ぎょうせき}が{悪化|あっか}する{一方|いっぽう}で、{社長|しゃちょう}は{苦|くる}しい[[{立場|たちば}]]をとっている。',
              noteVi: 'Sai: 「立場をとる」 là chủ động chọn lập trường (như 反対の立場をとる); rơi vào thế khó phải là 「苦しい立場に立たされている」.',
            },
            {
              key: 'd',
              text: '{教師|きょうし}はもっと{教育的|きょういくてき}な[[{立場|たちば}]]を{強|つよ}くした{方|ほう}がいい。',
              noteVi: 'Sai: Không nói 「立場を強くする」 (có thể dùng 意識を高める hoặc 指導力を強くする).',
            },
          ],
        },
      ],
    },
  ],
};
