import type { QuizUnit } from '../../types/content';
import { mimiVocabU11 } from './vocab/vocab-u11';

export const mimiGoiUnit11: QuizUnit = {
  id: 'mimi-goi-unit-11',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 11 {名詞|めいし} D — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 11: Danh từ D (Từ 891 ~ 990) — Bài tập tổng hợp II',
  subtitle: '19 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 214–215 (PDF tr. 215–216) · Đáp án tr. 285',
  vocabEntries: mimiVocabU11,
  sections: [
    {
      id: 'mimi-u11-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Cấu tạo từ ghép).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u11-1-1',
          number: 1,
          prompt: 'せっかく{留学|りゅうがく}しているのだから、(___){意義|いぎ}な{1年|いちねん}にしたい。',
          translationVi: 'Đã cất công đi du học rồi nên tôi muốn biến đây thành một năm thật có ý nghĩa.',
          correctKey: 'd',
          grammarPoint: '有意義（ゆういぎ）: có ý nghĩa, bổ ích',
          explanationVi:
            'Tiền tố 「有（ゆう）」 kết hợp với 「意義」 tạo thành tính từ đuôi な 「有意義（ゆういぎ）な」 mang nghĩa "có ý nghĩa, giá trị, bổ ích" (VD: 有意義な時間 / 有意義な1年). Các chữ Hán khác không ghép với 「意義」.',
          options: [
            { key: 'a', text: '{高|こう}', meaningVi: 'cao', noteVi: 'Không ghép thành từ 高意義.' },
            { key: 'b', text: '{優|ゆう}', meaningVi: 'ưu tú', noteVi: 'Không ghép thành từ 優意義.' },
            { key: 'c', text: '{良|りょう}', meaningVi: 'tốt lành', noteVi: 'Không ghép thành từ 良意義.' },
            {
              key: 'd',
              text: '{有|ゆう}',
              meaningVi: 'có, hữu',
              noteVi: 'Đúng: 有意義（ゆういぎ）な = có ý nghĩa, bổ ích.',
            },
          ],
        },
        {
          id: 'mimi-u11-1-2',
          number: 2,
          prompt: 'この{新商品|しんしょうひん}は{今|いま}までのものより(___){品質|ひんしつ}だ。',
          translationVi: 'Sản phẩm mới này có chất lượng cao hơn các sản phẩm trước đây.',
          correctKey: 'a',
          grammarPoint: '高品質（こうひんしつ）: chất lượng cao',
          explanationVi:
            'Tiền tố 「高（こう）」 ghép với 「品質」 tạo thành 「高品質（こうひんしつ）」 (chất lượng cao), trái nghĩa với 「低品質（ていひんしつ）」 (chất lượng thấp). Chú ý: nếu dùng 「良」 thì phải là 「良質（りょうしつ）」 chứ không có 「良品質」.',
          options: [
            {
              key: 'a',
              text: '{高|こう}',
              meaningVi: 'cao',
              noteVi: 'Đúng: 高品質（こうひんしつ）= chất lượng cao.',
            },
            { key: 'b', text: '{優|ゆう}', meaningVi: 'ưu tú', noteVi: 'Không dùng 優品質 (dùng 優良 hoặc 優秀).' },
            { key: 'c', text: '{良|りょう}', meaningVi: 'tốt', noteVi: 'Chỉ có 良質, không ghép thành 良品質.' },
            { key: 'd', text: '{有|ゆう}', meaningVi: 'có', noteVi: 'Không ghép thành từ 有品質.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u11-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u11-2-1',
          number: 1,
          prompt: '「{花子|はなこ}、{外|そと}ではもっとお(___)よくしなさい」',
          translationVi: '“Hanako, khi ra ngoài con phải cư xử lễ phép / ngoan ngoãn hơn nữa nhé.”',
          correctKey: 'b',
          grammarPoint: 'お行儀よくする（おぎょうぎよくする）: cư xử đúng mực, ngoan ngoãn',
          explanationVi:
            '「行儀（ぎょうぎ）」 chỉ cách cư xử, phép lịch sự, tác phong (nhất là hay dùng để nhắc nhở trẻ nhỏ: 「お行儀よくする」 = ngồi/ăn uống/cư xử ngay ngắn, lễ phép). 「姿勢」 đi với 姿勢を正す (không gắn お), 「品」 đi với 品がいい (không gắn お).',
          options: [
            { key: 'a', text: '{姿勢|しせい}', meaningVi: 'tư thế', noteVi: 'Không gắn tiền tố 「お」 thành お姿勢.' },
            {
              key: 'b',
              text: '{行儀|ぎょうぎ}',
              meaningVi: 'phép tắc, cách cư xử',
              noteVi: 'Đúng: お行儀よくする = cư xử đúng mực, lễ phép.',
            },
            { key: 'c', text: '{品|ひん}', meaningVi: 'phẩm chất, nét thanh lịch', noteVi: 'Không gắn 「お」 (chỉ nói 品がいい).' },
            { key: 'd', text: '{見|み}かけ', meaningVi: 'vẻ bề ngoài', noteVi: 'Không gắn 「お」 và không hợp ngữ cảnh dạy dỗ trẻ.' },
          ],
        },
        {
          id: 'mimi-u11-2-2',
          number: 2,
          prompt: 'うちの{会社|かいしゃ}は{社長|しゃちょう}も{替|か}わり、(___){交代|こうたい}が{進|すす}んでいる。',
          translationVi: 'Công ty tôi giám đốc cũng đã thay đổi, quá trình chuyển giao thế hệ đang diễn ra.',
          correctKey: 'c',
          grammarPoint: '世代交代（せだいこうたい）: chuyển giao thế hệ',
          explanationVi:
            '「世代交代（せだいこうたい）」 là cụm danh từ cố định chỉ việc lớp người trẻ lên thay thế vị trí của lớp người đi trước (trong công ty, thể thao, chính trị...). Phân biệt với 「世帯（せたい）」 là hộ gia đình.',
          options: [
            { key: 'a', text: '{年|とし}', meaningVi: 'năm, tuổi', noteVi: 'Không ghép thành 年交代.' },
            { key: 'b', text: '{時代|じだい}', meaningVi: 'thời đại', noteVi: 'Không dùng cụm 時代交代.' },
            {
              key: 'c',
              text: '{世代|せだい}',
              meaningVi: 'thế hệ',
              noteVi: 'Đúng: 世代交代（せだいこうたい）= sự chuyển giao thế hệ.',
            },
            { key: 'd', text: '{世帯|せたい}', meaningVi: 'hộ gia đình', noteVi: 'Chỉ đơn vị gia đình sống chung, dễ nhầm chữ Hán với 世代.' },
          ],
        },
        {
          id: 'mimi-u11-2-3',
          number: 3,
          prompt: 'スポーツでも{語学|ごがく}でも、まず(___)を{身|み}につけることが{大切|たいせつ}だ。',
          translationVi: 'Dù là thể thao hay ngoại ngữ thì trước tiên việc nắm vững nền tảng cơ bản là rất quan trọng.',
          correctKey: 'a',
          grammarPoint: '基礎を身につける（きそをみにつける）: nắm vững kiến thức/kỹ năng nền tảng',
          explanationVi:
            '「基礎（きそ）」 nghĩa là nền tảng, cơ sở cơ bản, rất hay kết hợp với 「〜を身につける」 (lĩnh hội, trau dồi) hoặc 「〜を固める」 (củng cố nền tảng).',
          options: [
            {
              key: 'a',
              text: '{基礎|きそ}',
              meaningVi: 'nền tảng, cơ bản',
              noteVi: 'Đúng: 基礎を身につける = nắm vững nền tảng cơ bản.',
            },
            { key: 'b', text: '{標準|ひょうじゅん}', meaningVi: 'tiêu chuẩn', noteVi: 'Không đi với 身につける trong ngữ cảnh học tập.' },
            { key: 'c', text: '{動機|どうき}', meaningVi: 'động cơ, lý do', noteVi: 'Không đi với 身につける.' },
            { key: 'd', text: '{典型|てんけい}', meaningVi: 'điển hình, mẫu mực', noteVi: 'Không đi với 身につける.' },
          ],
        },
        {
          id: 'mimi-u11-2-4',
          number: 4,
          prompt: 'この{植物|しょくぶつ}は{東南|とうなん}アジアに{広|ひろ}く(___)している。',
          translationVi: 'Loài thực vật này phân bố rộng rãi ở khu vực Đông Nam Á.',
          correctKey: 'd',
          grammarPoint: '分布する（ぶんぷする）: phân bố (sinh vật, dân số, mưa...)',
          explanationVi:
            '「分布（ぶんぷ）する」 chỉ sự phân bố rộng khắp trong một khu vực địa lý (dùng cho động thực vật, tài nguyên, dân số...). Phân biệt với 「普及（ふきゅう）する」 dùng cho sự phổ cập sản phẩm, công nghệ, tư tưởng do con người tạo ra.',
          options: [
            { key: 'a', text: '{普及|ふきゅう}', meaningVi: 'phổ cập, lan rộng', noteVi: 'Dùng cho sản phẩm, công nghệ, văn hóa — không dùng cho thực vật tự nhiên.' },
            { key: 'b', text: '{発展|はってん}', meaningVi: 'phát triển', noteVi: 'Dùng cho kinh tế, thành phố, xã hội.' },
            { key: 'c', text: '{成長|せいちょう}', meaningVi: 'sinh trưởng, trưởng thành', noteVi: 'Chỉ sự lớn lên của cá thể, không đi với 「東南アジアに広く」.' },
            {
              key: 'd',
              text: '{分布|ぶんぷ}',
              meaningVi: 'phân bố',
              noteVi: 'Đúng: 東南アジアに広く分布している = phân bố rộng rãi ở Đông Nam Á.',
            },
          ],
        },
        {
          id: 'mimi-u11-2-5',
          number: 5,
          prompt: '{原子力発電所|げんしりょくはつでんしょ}の{事故|じこ}により、{広|ひろ}い{土地|とち}が{放射能|ほうしゃのう}に(___)された。',
          translationVi: 'Do sự cố nhà máy điện hạt nhân, một vùng đất rộng lớn đã bị ô nhiễm phóng xạ.',
          correctKey: 'c',
          grammarPoint: '汚染される（おせんされる）: bị ô nhiễm',
          explanationVi:
            '「汚染（おせん）する」 là làm ô nhiễm (đất, nước, không khí) bởi chất độc hại hoặc phóng xạ. Dạng bị động 「〜が放射能に汚染される」 (bị nhiễm phóng xạ) là cấu trúc chuẩn xác.',
          options: [
            { key: 'a', text: '{災害|さいがい}', meaningVi: 'thiên tai, thảm họa', noteVi: 'Danh từ, không chia động từ 「災害される」.' },
            { key: 'b', text: '{公害|こうがい}', meaningVi: 'ô nhiễm công cộng (vấn nạn xã hội)', noteVi: 'Danh từ, không chia 「公害される」.' },
            {
              key: 'c',
              text: '{汚染|おせん}',
              meaningVi: 'ô nhiễm',
              noteVi: 'Đúng: 放射能に汚染される = bị ô nhiễm phóng xạ.',
            },
            { key: 'd', text: '{伝染|でんせん}', meaningVi: 'lây nhiễm (bệnh tật)', noteVi: 'Chỉ sự lây lan bệnh truyền nhiễm giữa người/động vật.' },
          ],
        },
        {
          id: 'mimi-u11-2-6',
          number: 6,
          prompt: '{手続|てつづ}きの{締|し}め{切|き}りは{10日|とおか}ですが、やむを{得|え}ない{事情|じじょう}があるときは(___)します。',
          translationVi: 'Hạn chót làm thủ tục là ngày 10, nhưng nếu có hoàn cảnh bất khả kháng thì chúng tôi sẽ xem xét (cân nhắc).',
          correctKey: 'b',
          grammarPoint: '考慮する（こうりょする）: cân nhắc, xem xét (hoàn cảnh, yếu tố)',
          explanationVi:
            '「考慮（こうりょ）する」 nghĩa là cân nhắc, xem xét kỹ lưỡng các hoàn cảnh/điều kiện để đưa ra quyết định linh hoạt. Cụm 「事情を考慮する」 (xem xét hoàn cảnh) là collocation chuẩn N2.',
          options: [
            { key: 'a', text: '{議論|ぎろん}', meaningVi: 'thảo luận, tranh luận', noteVi: 'Chỉ việc trao đổi ý kiến qua lại, không hợp ngữ cảnh thông báo thủ tục.' },
            {
              key: 'b',
              text: '{考慮|こうりょ}',
              meaningVi: 'cân nhắc, xem xét',
              noteVi: 'Đúng: 事情を考慮します = sẽ xem xét hoàn cảnh bất khả kháng.',
            },
            { key: 'c', text: '{重視|じゅうし}', meaningVi: 'coi trọng', noteVi: 'Chỉ thái độ đặt nặng một tiêu chí nào đó.' },
            { key: 'd', text: '{訂正|ていせい}', meaningVi: 'đính chính, sửa lỗi', noteVi: 'Dùng khi sửa lại thông tin/chữ viết sai.' },
          ],
        },
        {
          id: 'mimi-u11-2-7',
          number: 7,
          prompt: '{雨|あめ}はもう{3日|みっか}も{降|ふ}り{続|つづ}いているが、いまだにやむ(___)が{見|み}えない。',
          translationVi: 'Mưa đã rơi liên tục suốt 3 ngày rồi mà đến giờ vẫn chưa thấy có dấu hiệu tạnh.',
          correctKey: 'c',
          grammarPoint: '気配（けはい）: dấu hiệu, cảm giác sắp xảy ra',
          explanationVi:
            '「気配（けはい）」 nghĩa là dấu hiệu, điềm báo mơ hồ cảm nhận được. Cụm 「やむ気配が見えない / ない」 (không thấy có dấu hiệu tạnh/dừng) là cách nói cố định cực kỳ phổ biến.',
          options: [
            { key: 'a', text: '{傾向|けいこう}', meaningVi: 'khuynh hướng, xu hướng', noteVi: 'Dùng cho xu hướng xã hội, số liệu, tính cách.' },
            { key: 'b', text: '{予測|よそく}', meaningVi: 'dự đoán', noteVi: 'Thường đi với 予測する / 予測がつく, không dùng やむ予測が見えない.' },
            {
              key: 'c',
              text: '{気配|けはい}',
              meaningVi: 'dấu hiệu, điềm báo',
              noteVi: 'Đúng: やむ気配が見えない = không thấy có dấu hiệu tạnh.',
            },
            { key: 'd', text: '{状況|じょうきょう}', meaningVi: 'tình hình, tình trạng', noteVi: 'Không kết hợp thành やむ状況が見えない.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u11-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u11-3-1',
          number: 1,
          prompt: '「{入場券|にゅうじょうけん}は[[{各自|かくじ}]]お{持|も}ちください」',
          translationVi: '“Xin vui lòng mỗi người tự cầm vé vào cửa của mình.”',
          correctKey: 'b',
          grammarPoint: '各自（かくじ）＝ それぞれ: từng người một, mỗi người',
          explanationVi:
            '「各自（かくじ）」 mang nghĩa "mỗi người, từng cá nhân", đồng nghĩa trực tiếp với 「それぞれ」 (mỗi người / từng cái riêng lẻ).',
          options: [
            { key: 'a', text: '{一|ひと}つ{一|ひと}つ', meaningVi: 'từng cái một', noteVi: 'Chỉ sự vật chứ không chỉ từng người.' },
            { key: 'b', text: 'それぞれ', meaningVi: 'mỗi người, từng người', noteVi: 'Đúng: 各自 = それぞれ.' },
            { key: 'c', text: 'そろえて', meaningVi: 'sắp xếp cho đủ/gọn', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{人々|ひとびと}', meaningVi: 'mọi người (nói chung)', noteVi: 'Không mang sắc thái "từng cá nhân tự làm".' },
          ],
        },
        {
          id: 'mimi-u11-3-2',
          number: 2,
          prompt: '{駅|えき}の[[{周辺|しゅうへん}]]にデパートやスーパーが{次々|つぎつぎ}にできた。',
          translationVi: 'Ở khu vực xung quanh nhà ga, các trung tâm thương mại và siêu thị mọc lên liên tiếp.',
          correctKey: 'd',
          grammarPoint: '周辺（しゅうへん）＝ まわり: xung quanh, vùng lân cận',
          explanationVi:
            '「周辺（しゅうへん）」 là từ Hán Nhật chỉ khu vực bao quanh một địa điểm, đồng nghĩa với từ thuần Nhật 「まわり（周り）」.',
          options: [
            { key: 'a', text: '{中|なか}', meaningVi: 'bên trong', noteVi: 'Sai vị trí.' },
            { key: 'b', text: '{裏|うら}', meaningVi: 'phía sau, mặt trái', noteVi: 'Sai vị trí.' },
            { key: 'c', text: '{正面|しょうめん}', meaningVi: 'chính diện, phía trước mặt', noteVi: 'Sai vị trí.' },
            { key: 'd', text: 'まわり', meaningVi: 'xung quanh', noteVi: 'Đúng: 駅の周辺 = 駅のまわり.' },
          ],
        },
        {
          id: 'mimi-u11-3-3',
          number: 3,
          prompt: 'この[[{分野|ぶんや}]]の{専門家|せんもんか}はまだ{少|すく}ない。',
          translationVi: 'Chuyên gia trong lĩnh vực này vẫn còn ít.',
          correctKey: 'a',
          grammarPoint: '分野（ぶんや）＝ 方面（ほうめん）: lĩnh vực, mảng chuyên môn',
          explanationVi:
            '「分野（ぶんや）」 chỉ một lĩnh vực hoạt động hay nghiên cứu. Trong 4 đáp án, 「方面（ほうめん）」 (ngoài nghĩa phương hướng còn có nghĩa là lĩnh vực, mảng: その方面の専門家) là từ gần nghĩa nhất.',
          options: [
            { key: 'a', text: '{方面|ほうめん}', meaningVi: 'lĩnh vực, mảng', noteVi: 'Đúng: この分野の専門家 = この方面の専門家.' },
            { key: 'b', text: '{学問|がくもん}', meaningVi: 'học vấn, môn khoa học', noteVi: 'Hẹp hơn, chỉ riêng học thuật chứ không bao gồm mọi lĩnh vực.' },
            { key: 'c', text: '{場面|ばめん}', meaningVi: 'cảnh tượng, tình huống', noteVi: 'Chỉ cảnh phim hoặc tình huống cụ thể.' },
            { key: 'd', text: '{方向|ほうこう}', meaningVi: 'phương hướng', noteVi: 'Chỉ hướng đi, chiều hướng.' },
          ],
        },
        {
          id: 'mimi-u11-3-4',
          number: 4,
          prompt: '{最近|さいきん}{忙|いそが}しすぎる。もう{少|すこ}し[[{余裕|よゆう}]]のある{生活|せいかつ}をしたい。',
          translationVi: 'Dạo này bận quá mức. Tôi muốn có một cuộc sống thong thả (dư dả thời gian/tinh thần) hơn một chút.',
          correctKey: 'a',
          grammarPoint: '余裕（よゆう）＝ ゆとり: sự dư dả, thong thả',
          explanationVi:
            '「余裕（よゆう）」 là sự dư dả về thời gian, tiền bạc hoặc tâm trí — đồng nghĩa trực tiếp với 「ゆとり」 (ゆとりのある生活 = cuộc sống thong thả, thoải mái).',
          options: [
            { key: 'a', text: 'ゆとり', meaningVi: 'sự thong thả, dư dả', noteVi: 'Đúng: 余裕のある生活 = ゆとりのある生活.' },
            { key: 'b', text: 'あまり', meaningVi: 'phần thừa lại', noteVi: 'Chỉ đồ dư thừa còn sót lại, không mang nghĩa thong thả.' },
            { key: 'c', text: '{生|い}きがい', meaningVi: 'lẽ sống, ý nghĩa cuộc sống', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{平和|へいわ}', meaningVi: 'hòa bình', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u11-3-5',
          number: 5,
          prompt: 'この{機械|きかい}には{幅広|はばひろ}い[[{用途|ようと}]]がある。',
          translationVi: 'Chiếc máy này có công dụng (mục đích sử dụng) rất đa dạng.',
          correctKey: 'c',
          grammarPoint: '用途（ようと）＝ 使い道（つかいみち）: công dụng, cách sử dụng',
          explanationVi:
            '「用途（ようと）」 nghĩa là mục đích sử dụng, công dụng của một vật — đồng nghĩa chính xác với từ thuần Nhật 「使い道（つかいみち）」.',
          options: [
            { key: 'a', text: '{需要|じゅよう}', meaningVi: 'nhu cầu (thị trường)', noteVi: 'Trái nghĩa với 供給 (cung cấp), khác với công dụng.' },
            { key: 'b', text: '{消費|しょうひ}', meaningVi: 'tiêu dùng, tiêu thụ', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{使|つか}い{道|みち}', meaningVi: 'công dụng, mục đích sử dụng', noteVi: 'Đúng: 用途 = 使い道.' },
            { key: 'd', text: '{直|なお}し{方|かた}', meaningVi: 'cách sửa chữa', noteVi: 'Sai nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u11-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u11-4-1',
          number: 1,
          targetWord: '{限界|げんかい}',
          prompt: '「{限界|げんかい}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Nghe nói vận động viên Ueno cảm nhận được giới hạn thể lực của mình nên đã quyết định giải nghệ.',
          correctKey: 'd',
          grammarPoint: '限界を感じる（げんかいをかんじる）: cảm nhận được giới hạn (khả năng/thể lực)',
          explanationVi:
            '「限界（げんかい）」 chỉ ranh giới cuối cùng về khả năng, sức chịu đựng (VD: 体力の限界を感じる, 我慢の限界). Nó KHÔNG phải động từ nhóm 3 (câu a phải dùng 制限されている), không chỉ phạm vi kiến thức (câu b dùng 範囲), và mức vay tối đa theo quy định ngân hàng là 「限度（げんど）」 (câu c).',
          options: [
            {
              key: 'a',
              text: 'このあたりは{自然保護|しぜんほご}のため、{車|くるま}の{通行|つうこう}が[[{限界|げんかい}]]されている。',
              noteVi: 'Sai: Hạn chế xe cộ lưu thông phải dùng 「制限（せいげん）されている」.',
            },
            {
              key: 'b',
              text: '「{私|わたし}にわかる[[{限界|げんかい}]]でお{答|こた}えします」',
              noteVi: 'Sai: Trong phạm vi tôi biết phải dùng 「範囲（はんい）」.',
            },
            {
              key: 'c',
              text: '{銀行|ぎんこう}から[[{限界|げんかい}]]いっぱい{借|か}りて、{家|いえ}を{建|た}てた。',
              noteVi: 'Sai: Hạn mức vay tối đa dùng 「限度（げんど）いっぱい」.',
            },
            {
              key: 'd',
              text: '{上野選手|うえのせんしゅ}は{体力|たいりょく}の[[{限界|げんかい}]]を{感|かん}じ、{引退|いんたい}を{決意|けつい}したそうだ。',
              noteVi: 'Đúng: 体力の限界を感じる = cảm nhận được giới hạn thể lực.',
            },
          ],
        },
        {
          id: 'mimi-u11-4-2',
          number: 2,
          targetWord: '{処理|しょり}',
          prompt: '「{処理|しょり}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Việc xử lý rắc rối này không hề đơn giản.',
          correctKey: 'a',
          grammarPoint: '処理する（しょりする）: xử lý (công việc, dữ liệu, rắc rối, rác thải)',
          explanationVi:
            '「処理（しょり）する」 dùng khi giải quyết, xử lý công việc hành chính, dữ liệu, sự cố/rắc rối (トラブルを処理する). Phân biệt: vứt bỏ/thanh lý đồ đạc khi chuyển nhà là 「処分（しょぶん）」 (câu b); biện pháp đối phó vấn đề xã hội là 「対策（たいさく）」 (câu c); kê đơn thuốc là 「処方（しょほう）」 (câu d).',
          options: [
            {
              key: 'a',
              text: 'このトラブルを[[{処理|しょり}]]するのは{簡単|かんたん}ではない。',
              noteVi: 'Đúng: トラブルを処理する = xử lý rắc rối/sự cố.',
            },
            {
              key: 'b',
              text: '{引|ひ}っ{越|こ}しのとき、かなりの{本|ほん}を[[{処理|しょり}]]した。',
              noteVi: 'Sai: Thanh lý/vứt bỏ sách khi chuyển nhà phải dùng 「処分（しょぶん）した」.',
            },
            {
              key: 'c',
              text: '{何|なん}らかの[[{処理|しょり}]]をしないと、{少子高齢化|しょうしこうれいか}はますます{進|すす}むだろう。',
              noteVi: 'Sai: Đưa ra biện pháp đối phó dùng 「対策（たいさく）をとる」 hoặc 「処置（しょち）」.',
            },
            {
              key: 'd',
              text: 'ひどい{頭痛|ずつう}で{病院|びょういん}に{行|い}ったら、{痛|いた}み{止|ど}めの{薬|くすり}を[[{処理|しょり}]]された。',
              noteVi: 'Sai: Kê đơn thuốc phải dùng 「処方（しょほう）された」.',
            },
          ],
        },
        {
          id: 'mimi-u11-4-3',
          number: 3,
          targetWord: '{気分|きぶん}',
          prompt: '「{気分|きぶん}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Sau khi thay đổi kiểu tóc, tâm trạng tôi cũng thay đổi theo.',
          correctKey: 'c',
          grammarPoint: '気分（きぶん）: tâm trạng, cảm giác trong người (nhất thời)',
          explanationVi:
            '「気分（きぶん）」 chỉ tâm trạng hoặc trạng thái sức khỏe/cảm giác nhất thời của bản thân (気分が変わる, 気分がいい/悪い). Không dùng để khen tính cách/ấn tượng của người khác (câu a dùng 感じのいい方), không dùng cho côn trùng ghê rợn (câu b dùng 気持ちの悪い / 気味の悪い), và không dùng cho dấu hiệu của mùa xuân (câu d dùng 気配 / 訪れ).',
          options: [
            {
              key: 'a',
              text: '「{鈴木|すずき}さんはとても[[{気分|きぶん}]]のいい{方|かた}ですね」',
              noteVi: 'Sai: Khen người dễ mến/tạo ấn tượng tốt dùng 「感じのいい方」.',
            },
            {
              key: 'b',
              text: '「わあ、[[{気分|きぶん}]]の{悪|わる}い{虫|むし}！」',
              noteVi: 'Sai: Con bọ ghê rợn/kinh tởm dùng 「気持ちの悪い虫」 hoặc 「気味の悪い虫」.',
            },
            {
              key: 'c',
              text: '{髪型|かみがた}を{変|か}えたら、[[{気分|きぶん}]]も{変|か}わった。',
              noteVi: 'Đúng: 気分が変わる = tâm trạng thay đổi (thấy tươi mới hơn).',
            },
            {
              key: 'd',
              text: '{今日|きょう}は{暖|あたた}かく、{春|はる}の[[{気分|きぶん}]]が{感|かん}じられる。',
              noteVi: 'Sai: Cảm nhận hơi thở/dấu hiệu mùa xuân dùng 「春の気配」 hoặc 「春の訪れ」.',
            },
          ],
        },
        {
          id: 'mimi-u11-4-4',
          number: 4,
          targetWord: '{負担|ふたん}',
          prompt: '「{負担|ふたん}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Nếu béo quá thì sẽ tạo áp lực (gánh nặng) lên đầu gối, không tốt cho sức khỏe.',
          correctKey: 'd',
          grammarPoint: '負担がかかる（ふたんがかかる）: gây gánh nặng / áp lực (lên cơ thể, tinh thần, tài chính)',
          explanationVi:
            '「負担（ふたん）」 nghĩa là gánh nặng, áp lực về thể chất, tinh thần hoặc chi phí. Cụm 「ひざに負担がかかる」 (gây áp lực lên đầu gối) cực kỳ chuẩn xác. Câu a đóng thuế là 「税金を納める」; câu b chia nhau công việc là 「分担（ぶんたん）する」; câu c đừng ngại khi nhận quà là 「遠慮しないで」.',
          options: [
            {
              key: 'a',
              text: '{税金|ぜいきん}を[[{負担|ふたん}]]することは{国民|こくみん}の{義務|ぎむ}だ。',
              noteVi: 'Sai: Nộp thuế là 「税金を納める（おさめる）」.',
            },
            {
              key: 'b',
              text: '「この{仕事|しごと}はみんなで[[{負担|ふたん}]]してやろう」',
              noteVi: 'Sai: Phân công/chia nhau công việc dùng 「分担（ぶんたん）する」.',
            },
            {
              key: 'c',
              text: '「これ、{旅行|りょこう}のおみやげ。[[{負担|ふたん}]]を{感|かん}じないで」',
              noteVi: 'Sai: Đừng khách sáo/ngại ngùng dùng 「遠慮しないで」 hoặc 「気を遣わないで」.',
            },
            {
              key: 'd',
              text: '{太|ふと}りすぎるとひざに[[{負担|ふたん}]]がかかって{良|よ}くない。',
              noteVi: 'Đúng: ひざに負担がかかる = gây gánh nặng/áp lực lên đầu gối.',
            },
          ],
        },
        {
          id: 'mimi-u11-4-5',
          number: 5,
          targetWord: '{場|ば}',
          prompt: '「{場|ば}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Khi đi phỏng vấn nếu bị hỏi điều chưa chuẩn bị trước thì chỉ còn cách suy nghĩ ngay tại chỗ đó thôi.',
          correctKey: 'b',
          grammarPoint: 'その場で（そのばで）: ngay tại chỗ / ngay lúc đó',
          explanationVi:
            '「場（ば）」 chỉ nơi diễn ra sự việc hoặc thời điểm/tình huống ngay tại chỗ đó — cụm cố định rất hay thi là 「その場で」 (ngay tại chỗ, ngay lập tức lúc đó). Câu a đoạn hay trong phim là 「いいところ / 場面」; câu c lúc bận rộn là 「お忙しいところ」; câu d rơi vào tình thế khó xử là 「苦しい立場（たちば）に立たされている」.',
          options: [
            {
              key: 'a',
              text: 'テレビドラマを{見|み}ていたら、いい[[{場|ば}]]で{電話|でんわ}がかかってきた。',
              noteVi: 'Sai: Đang đến đoạn hay của phim dùng 「いいところで」 hoặc 「いい場面で」.',
            },
            {
              key: 'b',
              text: '{面接|めんせつ}で{準備|じゅんび}していないことを{聞|き}かれたら、その[[{場|ば}]]で{考|かんが}えるしかない。',
              noteVi: 'Đúng: その場で考える = suy nghĩ ngay tại chỗ đó.',
            },
            {
              key: 'c',
              text: '「お{忙|いそが}しい[[{場|ば}]]をおじゃまして、{申|もう}し{訳|わけ}ありませんでした」',
              noteVi: 'Sai: Câu xin lỗi cố định là 「お忙しいところをおじゃまして…」.',
            },
            {
              key: 'd',
              text: '{部下|ぶか}のミスのせいで、{部長|ぶちょう}は{今|いま}、{苦|くる}しい[[{場|ば}]]に{立|た}たされている。',
              noteVi: 'Sai: Rơi vào thế khó phải dùng 「苦しい立場（たちば）に立たされている」.',
            },
          ],
        },
      ],
    },
  ],
};
