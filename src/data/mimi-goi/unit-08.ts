import type { QuizUnit } from '../../types/content';
import { mimiVocabU08 } from './vocab/vocab-u08';

export const mimiGoiUnit08: QuizUnit = {
  id: 'mimi-goi-unit-08',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 08 {動詞|どうし} B — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 08: Động từ B (Từ 681 ~ 790) — Bài tập tổng hợp II',
  subtitle: '22 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 168–169 (PDF tr. 169–170) · Đáp án tr. 283 (解答 10)',
  vocabEntries: mimiVocabU08,
  sections: [
    {
      id: 'mimi-u08-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Động từ ghép).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u08-1-1',
          number: 1,
          prompt: 'この{事件|じけん}はテレビや{新聞|しんぶん}にも{大|おお}きく(___){上|あ}げられた。',
          translationVi: 'Vụ việc này đã được tivi và báo chí đưa tin (đề cập) rầm rộ.',
          correctKey: 'c',
          grammarPoint: '取り上げる（とりあげる）: đưa tin, đề cập đến một chủ đề/vụ việc',
          explanationVi:
            'Động từ ghép 「取り上げる（とりあげる）」 có nghĩa là chọn một chủ đề/sự kiện để đưa tin, thảo luận trên truyền thông (テレビや新聞に大きく取り上げられる).',
          options: [
            { key: 'a', text: '{立|た}ち', meaningVi: 'đứng lên', noteVi: '立ち上げる = khởi động (máy tính, dự án, công ty), không hợp với báo chí đưa tin.' },
            { key: 'b', text: '{引|ひ}き', meaningVi: 'kéo lên', noteVi: '引き上げる = nâng lên (giá cả, mức lương), không hợp ngữ cảnh.' },
            {
              key: 'c',
              text: '{取|と}り',
              meaningVi: 'lấy, chọn',
              noteVi: 'Đúng: 取り上げられる = được đưa tin, đề cập rầm rộ.',
            },
            { key: 'd', text: '{振|ふ}り', meaningVi: 'vung lên', noteVi: '振り上げる = vung tay/gậy lên, sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u08-1-2',
          number: 2,
          prompt: '{私|わたし}がどんなにがんばっても、{彼女|かのじょ}に{追|お}い(___)ことは{難|むずか}しいだろう。',
          translationVi: 'Dù tôi có cố gắng thế nào đi nữa, có lẽ cũng khó mà đuổi kịp cô ấy.',
          correctKey: 'd',
          grammarPoint: '〜に追いつく（おいつく）: đuổi kịp ai đó (đi với trợ từ に)',
          explanationVi:
            'Chú ý trợ từ 「彼女に」! Động từ đi với trợ từ 「に」 là 「〜に追いつく」 (đuổi kịp). Nếu dùng 「追い越す（おいこす）」 (vượt qua) hoặc 「追いかける」 (đuổi theo) thì phải đi với trợ từ 「を」 (彼女を追い越す).',
          options: [
            { key: 'a', text: 'かける', meaningVi: 'đuổi theo (追いかける)', noteVi: 'Đi với trợ từ を (彼女を追いかける), không đi với に.' },
            { key: 'b', text: 'きる', meaningVi: 'hết (〜きる)', noteVi: 'Không có từ 追いきる.' },
            { key: 'c', text: 'こす', meaningVi: 'vượt qua (追い越す)', noteVi: 'Đi với trợ từ を (彼女を追い越す), không đi với に.' },
            {
              key: 'd',
              text: 'つく',
              meaningVi: 'đuổi kịp (追いつく)',
              noteVi: 'Đúng: 彼女に追いつく = đuổi kịp cô ấy (trợ từ に).',
            },
          ],
        },
        {
          id: 'mimi-u08-1-3',
          number: 3,
          prompt: '{通|とお}り(___){人|ひと}に、{駅|えき}への{道|みち}をたずねた。',
          translationVi: 'Tôi đã hỏi đường ra nhà ga một người tình cờ đi ngang qua.',
          correctKey: 'b',
          grammarPoint: '通りかかる（とおりかかる）: tình cờ đi ngang qua',
          explanationVi:
            '「通りかかる（とおりかかる）」 là động từ ghép cố định mang nghĩa "tình cờ đi ngang qua đúng lúc đó" (通りかかった人 = người qua đường).',
          options: [
            { key: 'a', text: 'かけた', meaningVi: 'sắp/đang dở', noteVi: 'Không nói 通りかけた人.' },
            {
              key: 'b',
              text: 'かかった',
              meaningVi: 'đi ngang qua (通りかかる)',
              noteVi: 'Đúng: 通りかかった人 = người tình cờ đi ngang qua.',
            },
            { key: 'c', text: 'きった', meaningVi: 'đi qua hết', noteVi: 'Không tự nhiên trong ngữ cảnh hỏi đường.' },
            { key: 'd', text: 'こした', meaningVi: 'đi vượt quá (通り越す)', noteVi: '通り越す là đi lố qua đích, không dùng cho người qua đường.' },
          ],
        },
        {
          id: 'mimi-u08-1-4',
          number: 4,
          prompt: '{兄|あに}は{営業|えいぎょう}マンとして{全国|ぜんこく}を{飛|と}び(___)いる。',
          translationVi: 'Anh trai tôi với tư cách là nhân viên kinh doanh đang đi lại khắp toàn quốc.',
          correctKey: 'd',
          grammarPoint: '飛び回る（とびまわる）: bay lượn khắp nơi / chạy đôn chạy đáo khắp nơi',
          explanationVi:
            '「飛び回る（とびまわる）」 ngoài nghĩa chim/côn trùng bay lượn khắp nơi còn dùng với nghĩa bóng chỉ người bận rộn di chuyển, công tác liên tục khắp các vùng miền (全国を飛び回っている).',
          options: [
            { key: 'a', text: '{上|あ}がって', meaningVi: 'nhảy cẫng lên (飛び上がる)', noteVi: 'Chỉ hành động nhảy bật lên vì vui/giật mình.' },
            { key: 'b', text: '{走|はし}って', meaningVi: 'chạy', noteVi: 'Không ghép thành 飛び走る.' },
            { key: 'c', text: 'はねて', meaningVi: 'nhảy nhót (飛び跳ねる)', noteVi: 'Chỉ hành động nhảy tưng tưng tại chỗ.' },
            {
              key: 'd',
              text: '{回|まわ}って',
              meaningVi: 'đi khắp nơi (飛び回る)',
              noteVi: 'Đúng: 全国を飛び回っている = đi công tác khắp toàn quốc.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-u08-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u08-2-1',
          number: 1,
          prompt: 'トラックに(___){大|おお}けがをした。',
          translationVi: 'Tôi bị xe tải tông trúng và bị thương nặng.',
          correctKey: 'a',
          grammarPoint: '車・トラックにはねられる: bị xe ô tô/xe tải đâm (tông) trúng',
          explanationVi:
            'Trong tai nạn giao thông, động từ chuyên dùng khi xe cộ tông văng người đi đường là 「はねる（跳ねる）」 → thể bị động 「トラックにはねられる」 (bị xe tải đâm).',
          options: [
            {
              key: 'a',
              text: 'はねられて',
              meaningVi: 'bị xe tông (跳ねられる)',
              noteVi: 'Đúng: トラックにはねられて大けがをした = bị xe tải tông và trọng thương.',
            },
            { key: 'b', text: '{当|あ}てられて', meaningVi: 'bị trúng/đập vào (当てられる)', noteVi: 'Thường dùng cho bóng bay trúng người hoặc bị say nắng, không chuyên cho tai nạn xe đâm.' },
            { key: 'c', text: 'ひっくり{返|かえ}されて', meaningVi: 'bị lật úp', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{荒|あ}らされて', meaningVi: 'bị lục tung, tàn phá', noteVi: 'Dùng cho nhà bị trộm lục tung hoặc ruộng bị thú phá.' },
          ],
        },
        {
          id: 'mimi-u08-2-2',
          number: 2,
          prompt: '「この{本|ほん}はみんなで(___){読|よ}んでください」',
          translationVi: '"Cuốn sách này mọi người hãy chuyền tay nhau đọc nhé."',
          correctKey: 'c',
          grammarPoint: '回して読む（まわしてよむ）: chuyền tay nhau đọc',
          explanationVi:
            '「回す（まわす）」 ngoài nghĩa xoay tròn còn có nghĩa là "chuyền lần lượt từ người này sang người khác" (VD: みんなで回して読む = chuyền tay nhau đọc, プリントを後ろに回す = chuyển tờ giấy xuống phía sau).',
          options: [
            { key: 'a', text: 'まねいて', meaningVi: 'mời, vẫy gọi (招く)', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'めぐって', meaningVi: 'xoay quanh, đi vòng quanh (巡る)', noteVi: 'Không dùng cho việc chuyền sách cho nhau.' },
            {
              key: 'c',
              text: 'まわして',
              meaningVi: 'chuyền tay nhau (回す)',
              noteVi: 'Đúng: みんなで回して読む = mọi người chuyền tay nhau đọc.',
            },
            { key: 'd', text: 'しあげて', meaningVi: 'hoàn thiện (仕上げる)', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u08-2-3',
          number: 3,
          prompt: '{犯人|はんにん}は{被害者|ひがいしゃ}の{手足|てあし}をしばり、{現金|げんきん}を(___){逃|に}げた。',
          translationVi: 'Thủ phạm trói tay chân nạn nhân, cướp tiền mặt rồi bỏ trốn.',
          correctKey: 'b',
          grammarPoint: '奪う（うばう）: cướp đoạt (bằng vũ lực)',
          explanationVi:
            '「奪う（うばう）」 mang nghĩa dùng vũ lực hoặc cưỡng ép để cướp đoạt tiền bạc, tài sản, tính mạng của người khác (現金を奪って逃げた).',
          options: [
            { key: 'a', text: '{取|と}り{入|い}れて', meaningVi: 'áp dụng, đưa vào', noteVi: 'Dùng cho ý tưởng, công nghệ mới, không dùng cho cướp tiền.' },
            {
              key: 'b',
              text: 'うばって',
              meaningVi: 'cướp đoạt (奪う)',
              noteVi: 'Đúng: 現金を奪って逃げた = cướp tiền mặt rồi bỏ trốn.',
            },
            { key: 'c', text: 'おおって', meaningVi: 'che phủ (覆う)', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'せめて', meaningVi: 'tấn công (攻める) / đổ lỗi (責める)', noteVi: 'Không đi với 現金を〜.' },
          ],
        },
        {
          id: 'mimi-u08-2-4',
          number: 4,
          prompt: 'その{問題|もんだい}について、A{氏|し}はB{氏|し}と{反対|はんたい}の{立場|たちば}を(___)。',
          translationVi: 'Về vấn đề đó, ông A giữ lập trường đối lập với ông B.',
          correctKey: 'c',
          grammarPoint: '立場をとる（たちばをとる）: đứng về lập trường / giữ quan điểm',
          explanationVi:
            'Cụm collocation cố định: 「〜の立場をとる」 (chọn/giữ một lập trường nào đó, VD: 反対の立場をとる = giữ lập trường phản đối, 中立の立場をとる = giữ lập trường trung lập).',
          options: [
            { key: 'a', text: 'あった', meaningVi: 'có', noteVi: 'Không đi với trợ từ を (立場をあった là sai ngữ pháp).' },
            { key: 'b', text: 'せおった', meaningVi: 'gánh vác (背負う)', noteVi: 'Thường đi với 責任を背負う, không đi với 反対の立場.' },
            {
              key: 'c',
              text: 'とった',
              meaningVi: 'chọn, giữ (とる)',
              noteVi: 'Đúng: 反対の立場をとった = giữ lập trường đối lập.',
            },
            { key: 'd', text: 'みとめた', meaningVi: 'công nhận (認める)', noteVi: 'Không hợp nghĩa trong câu này.' },
          ],
        },
        {
          id: 'mimi-u08-2-5',
          number: 5,
          prompt: '{状況|じょうきょう}が{変|か}わったのだから、1{年前|ねんまえ}に{立|た}てた{計画|けいかく}は(___){必要|ひつよう}がある。',
          translationVi: 'Vì tình hình đã thay đổi nên cần phải xem xét lại bản kế hoạch đã lập từ 1 năm trước.',
          correctKey: 'd',
          grammarPoint: '見直す（みなおす）: xem xét lại, điều chỉnh lại',
          explanationVi:
            '「見直す（みなおす）」 có nghĩa là rà soát, đánh giá và điều chỉnh lại một kế hoạch, chế độ, quy định cho phù hợp với tình hình mới (計画を見直す).',
          options: [
            { key: 'a', text: '{当|あ}てはめる', meaningVi: 'áp dụng vào khuôn mẫu', noteVi: 'Không hợp với ngữ cảnh sửa lại kế hoạch cũ.' },
            { key: 'b', text: '{受|う}け{持|も}つ', meaningVi: 'đảm nhiệm, phụ trách', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{引|ひ}っかける', meaningVi: 'mắc vào, lừa gạt', noteVi: 'Sai nghĩa.' },
            {
              key: 'd',
              text: '{見直|みなお}す',
              meaningVi: 'xem xét lại',
              noteVi: 'Đúng: 計画を見直す = xem xét, điều chỉnh lại kế hoạch.',
            },
          ],
        },
        {
          id: 'mimi-u08-2-6',
          number: 6,
          prompt: '{最近|さいきん}では{多|おお}くのホテルにパソコンが(___)られている。',
          translationVi: 'Gần đây, rất nhiều khách sạn đều được trang bị sẵn máy tính.',
          correctKey: 'd',
          grammarPoint: '備える（そなえる）: trang bị, lắp đặt sẵn',
          explanationVi:
            '「備える（そなえる）」 có nghĩa là trang bị sẵn thiết bị, đồ dùng cần thiết tại một địa điểm (ホテルにパソコンが備えられている = khách sạn được trang bị sẵn máy tính).',
          options: [
            { key: 'a', text: 'たくわえ', meaningVi: 'tích trữ (蓄える)', noteVi: 'Dùng cho tiền bạc, lương thực, kiến thức, không dùng cho trang bị máy tính.' },
            { key: 'b', text: 'ととのえ', meaningVi: 'sắp xếp, chỉnh đốn (整える)', noteVi: 'Dùng cho trang phục, môi trường (環境を整える), không dùng cho đặt máy tính.' },
            { key: 'c', text: '{組|く}み{立|た}て', meaningVi: 'lắp ráp', noteVi: 'Chỉ việc ghép các linh kiện lại với nhau.' },
            {
              key: 'd',
              text: 'そなえ',
              meaningVi: 'trang bị sẵn (備える)',
              noteVi: 'Đúng: ホテルにパソコンが備えられている = máy tính được trang bị sẵn ở khách sạn.',
            },
          ],
        },
        {
          id: 'mimi-u08-2-7',
          number: 7,
          prompt: '{彼女|かのじょ}は(___){態度|たいど}で{話|はな}し{始|はじ}めた。',
          translationVi: 'Cô ấy bắt đầu nói chuyện với thái độ điềm tĩnh.',
          correctKey: 'a',
          grammarPoint: '落ち着いた態度（おちついたたいど）: thái độ điềm tĩnh, bình tĩnh',
          explanationVi:
            'Động từ 「落ち着く（おちつく）」 chia dạng bổ ngữ 「落ち着いた」 mang tính từ hóa nghĩa là "điềm tĩnh, chững chạc, bình tĩnh" — kết hợp cực chuẩn với 「態度」 (thái độ).',
          options: [
            {
              key: 'a',
              text: '{落|お}ち{着|つ}いた',
              meaningVi: 'điềm tĩnh, bình tĩnh',
              noteVi: 'Đúng: 落ち着いた態度で話す = nói chuyện với thái độ điềm tĩnh.',
            },
            { key: 'b', text: 'すぐれた', meaningVi: 'ưu tú, xuất sắc (優れた)', noteVi: 'Đi với 能力・才能・技術, không đi với 態度.' },
            { key: 'c', text: '{片寄|かたよ}った', meaningVi: 'thiên vị, lệch lạc', noteVi: 'Đi với 意見・考え方・食事, không tự nhiên với 態度.' },
            { key: 'd', text: '{透|す}き{通|とお}った', meaningVi: 'trong suốt, trong trẻo', noteVi: 'Dùng cho nước, không khí, giọng hát (透き通った声).' },
          ],
        },
        {
          id: 'mimi-u08-2-8',
          number: 8,
          prompt: '{田中|たなか}さんは{昔|むかし}は{貧|まず}しかったが、{今|いま}では{人|ひと}が(___)ような{豊|ゆた}かな{生活|せいかつ}を{送|おく}っている。',
          translationVi: 'Anh Tanaka ngày xưa từng nghèo khó, nhưng giờ đây đang sống một cuộc sống sung túc khiến ai cũng phải ghen tị (ngưỡng mộ).',
          correctKey: 'b',
          grammarPoint: 'うらやむ（羨む）: ghen tị, ao ước',
          explanationVi:
            '「うらやむ（羨む）」 là động từ của tính từ 「うらやましい」 (ghen tị, ao ước có được điều tốt đẹp như người khác). Tránh nhầm mặt chữ với 「うらむ（恨む）」 (oán hận, thù hận).',
          options: [
            { key: 'a', text: 'うらむ', meaningVi: 'oán hận (恨む)', noteVi: 'Rất dễ nhầm với うらやむ! 恨む là oán giận ai đó làm hại mình.' },
            {
              key: 'b',
              text: 'うらやむ',
              meaningVi: 'ghen tị, ao ước (羨む)',
              noteVi: 'Đúng: 人がうらやむような豊かな生活 = cuộc sống sung túc khiến người ta ao ước.',
            },
            { key: 'c', text: 'なぐさめる', meaningVi: 'an ủi (慰める)', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'おそれる', meaningVi: 'lo sợ (恐れる)', noteVi: 'Sai nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u08-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u08-3-1',
          number: 1,
          prompt: '{上野|うえの}さんが{仲間|なかま}に[[{加|くわ}わって]]くれればいいのだが。',
          translationVi: 'Giá như anh Ueno gia nhập vào nhóm chúng ta thì tốt biết mấy.',
          correctKey: 'c',
          grammarPoint: '仲間に加わる ＝ 仲間に入る: tham gia, gia nhập nhóm',
          explanationVi:
            '「加わる（くわわる）」 là tự động từ nghĩa là tham gia vào, nhập hội vào một nhóm/tổ chức — đồng nghĩa với 「入る（はいる）」.',
          options: [
            { key: 'a', text: '{認|みと}めて', meaningVi: 'công nhận', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{救|すく}って', meaningVi: 'cứu giúp', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: '{入|はい}って',
              meaningVi: 'gia nhập, vào',
              noteVi: 'Đúng: 仲間に加わる = 仲間に入る.',
            },
            { key: 'd', text: '{救|すく}って', meaningVi: 'cứu giúp (in lặp trong sách gốc)', noteVi: 'Sai nghĩa (lỗi in trùng với phương án b trong sách gốc).' },
          ],
        },
        {
          id: 'mimi-u08-3-2',
          number: 2,
          prompt: '{今年度|こんねんど}のアメリカ{進出|しんしゅつ}は[[{断念|だんねん}する]]と、{社長|しゃちょう}は{言|い}った。',
          translationVi: 'Giám đốc nói rằng sẽ từ bỏ kế hoạch tiến vào thị trường Mỹ trong năm tài khóa này.',
          correctKey: 'b',
          grammarPoint: '断念する（だんねんする）＝ あきらめる: từ bỏ, bỏ cuộc',
          explanationVi:
            '「断念する（だんねんする）」 là từ Hán Nhật trang trọng mang nghĩa cắt đứt ý định, từ bỏ một kế hoạch/mục tiêu — đồng nghĩa trực tiếp với 「あきらめる」.',
          options: [
            { key: 'a', text: 'あきれる', meaningVi: 'ngán ngẩm, bó tay', noteVi: 'Sai nghĩa.' },
            {
              key: 'b',
              text: 'あきらめる',
              meaningVi: 'từ bỏ, bỏ cuộc',
              noteVi: 'Đúng: 断念する = あきらめる.',
            },
            { key: 'c', text: 'したがう', meaningVi: 'tuân theo (従う)', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{反|はん}する', meaningVi: 'trái ngược, đi ngược lại', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u08-3-3',
          number: 3,
          prompt: 'ここは{親|おや}を[[{失|うしな}った]]{子|こ}どもたちのための{施設|しせつ}です。',
          translationVi: 'Đây là cơ sở dành cho những trẻ em đã mất cha mẹ.',
          correctKey: 'd',
          grammarPoint: '親を失う ＝ 親をなくす（亡くす）: mất cha mẹ (người thân qua đời)',
          explanationVi:
            '「失う（うしなう）」 khi đi với người thân mang nghĩa mất đi do qua đời — đồng nghĩa với 「なくす（亡くす）」.',
          options: [
            { key: 'a', text: 'のがした', meaningVi: 'bỏ lỡ (逃す)', noteVi: 'Dùng cho cơ hội (チャンスを逃す), không dùng cho người thân.' },
            { key: 'b', text: 'のぞいた', meaningVi: 'loại trừ (除く) / nhìn trộm (覗く)', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'はぶいた', meaningVi: 'lược bỏ (省く)', noteVi: 'Dùng cho công đoạn, chi phí (手間を省く).' },
            {
              key: 'd',
              text: 'なくした',
              meaningVi: 'mất người thân (亡くす)',
              noteVi: 'Đúng: 親を失った = 親を亡くした.',
            },
          ],
        },
        {
          id: 'mimi-u08-3-4',
          number: 4,
          prompt: 'ちょっとしたことが{大|おお}きな{事故|じこ}を[[{招|まね}く]]{場合|ばあい}がある。',
          translationVi: 'Có những trường hợp một chuyện nhỏ nhặt lại dẫn đến (gây ra) tai nạn lớn.',
          correctKey: 'a',
          grammarPoint: '事故を招く ＝ 引き起こす: dẫn đến, gây ra (hậu quả xấu)',
          explanationVi:
            '「招く（まねく）」 ngoài nghĩa mời khách còn mang nghĩa bóng là "dẫn đến, chuốc lấy, gây ra" một kết quả xấu như tai nạn, hiểu lầm, thất bại → đồng nghĩa với 「引き起こす（ひきおこす）」.',
          options: [
            {
              key: 'a',
              text: '{引|ひ}き{起|お}こす',
              meaningVi: 'gây ra, dẫn đến',
              noteVi: 'Đúng: 大きな事故を招く = 大きな事故を引き起こす.',
            },
            { key: 'b', text: '{防|ふせ}ぐ', meaningVi: 'ngăn chặn, phòng ngừa', noteVi: 'Ngược nghĩa.' },
            { key: 'c', text: 'つなげる', meaningVi: 'kết nối', noteVi: 'Không mang sắc thái trực tiếp gây ra tai nạn như 引き起こす.' },
            { key: 'd', text: 'ひっかける', meaningVi: 'mắc vào, gài bẫy', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u08-3-5',
          number: 5,
          prompt: '「あの、[[とがった]]{屋根|やね}の{建物|たてもの}はなんですか」',
          translationVi: '"Tòa nhà có mái nhọn kia là gì vậy?"',
          correctKey: 'b',
          grammarPoint: 'とがる（尖る）＝ 先が細くなっている: nhọn đầu',
          explanationVi:
            '「とがる（尖る）」 mô tả hình dáng có phần đầu thuôn nhỏ và nhọn hoắt (như đầu bút chì, mái nhà nhọn) → đồng nghĩa với 「先が細くなっている」 (phần đầu nhỏ/nhọn lại).',
          options: [
            { key: 'a', text: '{先|さき}が{丸|まる}くなっている', meaningVi: 'phần đầu tròn lại', noteVi: 'Ngược nghĩa.' },
            {
              key: 'b',
              text: '{先|さき}が{細|ほそ}くなっている',
              meaningVi: 'phần đầu thuôn nhọn lại',
              noteVi: 'Đúng: とがった屋根 = mái nhà có chóp nhọn.',
            },
            { key: 'c', text: '{全体|ぜんたい}が{丸|まる}くなっている', meaningVi: 'toàn bộ tròn lại', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{全体|ぜんたい}が{細|ほそ}くなっている', meaningVi: 'toàn bộ gầy/mảnh lại', noteVi: 'とがる chỉ phần đầu (先) nhọn, không phải toàn bộ.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u08-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u08-4-1',
          number: 1,
          targetWord: 'つかる',
          prompt: '「つかる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi ngâm mình trong bồn tắm để làm ấm cơ thể đang lạnh cóng.',
          correctKey: 'd',
          grammarPoint: 'つかる（浸かる）: ngâm mình trong nước/chất lỏng',
          explanationVi:
            '「つかる（浸かる）」 nghĩa là chìm vào hoặc ngâm mình trong chất lỏng (nước tắm, nước lũ, nước muối dưa...). Cụm kinh điển là 「おふろにつかる / 温泉につかる」. Không dùng cho chăn đệm (ふとんにもぐる ở câu a), không dùng cho cảm động trước tình bạn (友情に感動して ở câu b), và không dùng cho bóng in trên mặt hồ (姿が映っている ở câu c).',
          options: [
            {
              key: 'a',
              text: '{寒|さむ}い{日|ひ}は、ふとんに[[つかって]]いるのが{気持|きも}ちいい。',
              noteVi: 'Sai: Chui trong chăn dùng 「ふとんに入っている」 hoặc 「ふとんにもぐっている」.',
            },
            {
              key: 'b',
              text: 'クラスメートの{友情|ゆうじょう}に[[つかって]]、{泣|な}いてしまった。',
              noteVi: 'Sai: Cảm động trước tình bạn dùng 「感動して」 hoặc 「胸を打たれて」.',
            },
            {
              key: 'c',
              text: '{湖|みずうみ}に{富士山|ふじさん}の{姿|すがた}が[[つかって]]いる。',
              noteVi: 'Sai: Bóng núi Phú Sĩ in trên mặt hồ dùng 「映っている（うつっている）」.',
            },
            {
              key: 'd',
              text: 'おふろに[[つかって]]、{冷|ひ}えた{体|からだ}を{温|あたた}めた。',
              noteVi: 'Đúng: おふろにつかる = ngâm mình trong bồn tắm.',
            },
          ],
        },
        {
          id: 'mimi-u08-4-2',
          number: 2,
          targetWord: 'くずす',
          prompt: '「くずす」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vì không có tờ 1000 yên nên tôi đã ra ngân hàng đổi tiền lẻ.',
          correctKey: 'a',
          grammarPoint: 'お金をくずす（崩す）: đổi tiền chẵn ra tiền lẻ',
          explanationVi:
            '「くずす（崩す）」 có nhiều nghĩa quan trọng ở N2: (1) phá vỡ hình dạng/trật tự (体調を崩す, 姿勢を崩す); (2) đổi tờ tiền mệnh giá lớn thành tiền lẻ (千円札を崩す / 銀行で崩す). Không dùng cho bóp dẹp lon rỗng (つぶす ở câu b), làm hỏng đồ chơi (こわす ở câu c), hay dời lịch họp (ずらす ở câu d).',
          options: [
            {
              key: 'a',
              text: '{千円札|せんえんさつ}がなかったので、{銀行|ぎんこう}で[[くずして]]きた。',
              noteVi: 'Đúng: 銀行でくずす = đổi tiền chẵn ra tiền lẻ ở ngân hàng.',
            },
            {
              key: 'b',
              text: '{空|あ}き{缶|かん}は[[くずして]]から{捨|す}てた{方|ほう}が、{量|りょう}が{減|へ}っていい。',
              noteVi: 'Sai: Bóp dẹp lon rỗng phải dùng 「つぶして」.',
            },
            {
              key: 'c',
              text: 'この{子|こ}は{乱暴|らんぼう}で、すぐにおもちゃを[[くずして]]しまう。',
              noteVi: 'Sai: Làm hỏng đồ chơi phải dùng 「こわしてしまう」.',
            },
            {
              key: 'd',
              text: '{会議|かいぎ}は{予定|よてい}を1{週間|しゅうかん}[[くずして]]{行|おこな}うことになった。',
              noteVi: 'Sai: Dời lịch họp 1 tuần phải dùng 「ずらして」 hoặc 「延期して」.',
            },
          ],
        },
        {
          id: 'mimi-u08-4-3',
          number: 3,
          targetWord: '{浮|う}く',
          prompt: '「{浮|う}く」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Khi thả lỏng cơ thể thì người nổi lên trên mặt nước.',
          correctKey: 'b',
          grammarPoint: '浮く（うく）: nổi lên (trên mặt nước, trong không trung)',
          explanationVi:
            'Phân biệt cực kỳ quan trọng ở N2 giữa 「浮く（うく）」 và 「浮かぶ（うかぶ）」: Cả hai đều có thể dùng cho vật nổi trên nước (体が水に浮く), nhưng cho **ý tưởng nảy ra trong đầu** (câu a: アイデアが浮かぶ), **hình ảnh hiện lên trong tâm trí** (câu c: 母の顔が目に浮かぶ), và **mặt trời/mây/trăng trên bầu trời** (câu d: 太陽が昇る / 雲が浮かぶ) thì chỉ dùng 「浮かぶ」 (hoặc 昇る), KHÔNG dùng 「浮く」.',
          options: [
            {
              key: 'a',
              text: '{散歩|さんぽ}しているときに、いいアイデアが[[{浮|う}いた]]。',
              noteVi: 'Sai: Ý tưởng nảy ra trong đầu phải dùng 「浮かんだ（うかんだ）」.',
            },
            {
              key: 'b',
              text: '{力|ちから}を{抜|ぬ}くと、{体|からだ}は{水|みず}に[[{浮|う}いた]]。',
              noteVi: 'Đúng: 体が水に浮いた = cơ thể nổi trên mặt nước.',
            },
            {
              key: 'c',
              text: '{目|め}を{閉|と}じると、{母|はは}の{顔|かお}が{目|め}に[[{浮|う}いた]]。',
              noteVi: 'Sai: Hình ảnh hiện lên trước mắt phải dùng 「目に浮かんだ」.',
            },
            {
              key: 'd',
              text: '{午前|ごぜん}5{時|じ}、{太陽|たいよう}が{空|そら}に[[{浮|う}いた]]。',
              noteVi: 'Sai: Mặt trời mọc lên dùng 「太陽が昇った（のぼった）」.',
            },
          ],
        },
        {
          id: 'mimi-u08-4-4',
          number: 4,
          targetWord: 'けずる',
          prompt: '「けずる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Dù thu nhập có giảm đi chăng nữa, cũng không thể cắt giảm tiền ăn được.',
          correctKey: 'a',
          grammarPoint: 'けずる（削る）: cắt giảm (chi phí, ngân sách, thời gian ngủ...)',
          explanationVi:
            '「けずる（削る）」 ngoài nghĩa gọt/bào (鉛筆を削る) còn mang nghĩa bóng rất hay thi: **cắt giảm bớt** một phần ngân sách, chi phí, thời gian ngủ (予算を削る, 食費を削る, 睡眠時間を削る). Không dùng cho tiết kiệm công sức (手間を省く ở câu b), làm mất lòng tin (信頼を失う/裏切る ở câu c), hay hại dạ dày (胃を荒らす ở câu d).',
          options: [
            {
              key: 'a',
              text: '{収入|しゅうにゅう}が{減|へ}ったからといって、{食費|しょくひ}を[[けずる]]わけにはいかない。',
              noteVi: 'Đúng: 食費をけずる = cắt giảm chi phí ăn uống.',
            },
            {
              key: 'b',
              text: 'インターネットを{利用|りよう}すれば、{調|しら}べる{手間|てま}を[[けずる]]ことができる。',
              noteVi: 'Sai: Giảm bớt công sức phải dùng 「手間を省く（はぶく）」.',
            },
            {
              key: 'c',
              text: 'カンニングをするなんて、{教師|きょうし}の{信頼|しんらい}を[[けずる]]{行為|こうい}だ。',
              noteVi: 'Sai: Làm mất lòng tin phải dùng 「信頼を裏切る」 hoặc 「信頼を失う」.',
            },
            {
              key: 'd',
              text: 'この{薬|くすり}は{強|つよ}いので、{飲|の}みすぎると{胃|い}を[[けずる]]ことがある。',
              noteVi: 'Sai: Làm tổn thương niêm mạc dạ dày dùng 「胃を荒らす（あらす）」.',
            },
          ],
        },
        {
          id: 'mimi-u08-4-5',
          number: 5,
          targetWord: '{述|の}べる',
          prompt: '「{述|の}べる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Anh ấy luôn trình bày ý kiến của bản thân một cách đường hoàng, tự tin.',
          correctKey: 'c',
          grammarPoint: '意見を述べる（いけんをのべる）: trình bày, phát biểu ý kiến/cảm tưởng',
          explanationVi:
            '「述べる（のべる）」 là động từ trang trọng mang nghĩa trình bày rõ ràng quan điểm, ý kiến, cảm tưởng, lời cảm ơn hoặc lời chúc (意見を述べる, 感想を述べる, お礼を述べる). Không dùng cho việc lẩm bẩm nói nhỏ (つぶやく ở câu a), nói xấu sau lưng (悪口を言う ở câu b), hay chào hỏi thường ngày của trẻ con (挨拶をする ở câu d).',
          options: [
            {
              key: 'a',
              text: '{祖母|そぼ}は{何|なに}か[[{述|の}べて]]いたが、{声|こえ}が{小|ちい}さくて{聞|き}こえなかった。',
              noteVi: 'Sai: Lẩm bẩm nói nhỏ phải dùng 「つぶやいていた」 hoặc 「言っていた」.',
            },
            {
              key: 'b',
              text: '{課長|かちょう}の{悪口|わるぐち}を[[{述|の}べて]]いたら、そこへ{課長|かちょう}が{現|あらわ}れた。',
              noteVi: 'Sai: Nói xấu ai đó phải dùng 「悪口を言う」.',
            },
            {
              key: 'c',
              text: '{彼|かれ}はいつも{堂々|どうどう}と{自分|じぶん}の{意見|いけん}を[[{述|の}べる]]。',
              noteVi: 'Đúng: 自分の意見を述べる = trình bày ý kiến của bản thân.',
            },
            {
              key: 'd',
              text: '{近所|きんじょ}の{子|こ}は、{会|あ}えば{必|かなら}ずにっこりと{挨拶|あいさつ}を[[{述|の}べる]]。',
              noteVi: 'Sai: Chào hỏi thông thường hằng ngày dùng 「挨拶をする」 (chỉ dùng 挨拶を述べる khi phát biểu lời chào trong lễ khai mạc/hội nghị trang trọng).',
            },
          ],
        },
      ],
    },
  ],
};
