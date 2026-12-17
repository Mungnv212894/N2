import type { QuizUnit } from '../../types/content';
import { mimiVocabU04 } from './vocab/vocab-u04';

export const mimiGoiUnit04: QuizUnit = {
  id: 'mimi-goi-unit-04',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 04 {名詞|めいし} B — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 04: Danh từ B (Từ 271 ~ 370) — Bài tập tổng hợp II',
  subtitle: '20 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 80–81 (PDF tr. 81–82) · Đáp án tr. 278',
  vocabEntries: mimiVocabU04,
  sections: [
    {
      id: 'mimi-u04-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Tiền tố cấu tạo từ).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u04-1-1',
          number: 1,
          prompt: 'こんなに{夜遅|よるおそ}く{教授|きょうじゅ}の{家|いえ}に{電話|でんわ}をかけるなんて、(___){常識|じょうしき}だ。',
          translationVi: 'Gọi điện đến nhà giáo sư khuya thế này thì thật là thiếu lẽ thường (bất lịch sự).',
          correctKey: 'c',
          grammarPoint: '非常識（ひじょうしき）: thiếu lẽ thường, vô ý thức',
          explanationVi:
            'Tiền tố 「非（ひ）」 (phi, trái với) kết hợp với 「常識（じょうしき）」 tạo thành tính từ đuôi な 「非常識だ」 (thiếu hiểu biết xã hội, trái với lẽ thường).',
          options: [
            { key: 'a', text: '{無|む}', meaningVi: 'không có', noteVi: 'Không ghép thành 無常識.' },
            { key: 'b', text: '{不|ふ}', meaningVi: 'bất, không', noteVi: 'Không ghép thành 不常識.' },
            {
              key: 'c',
              text: '{非|ひ}',
              meaningVi: 'phi, trái với',
              noteVi: 'Đúng: 非常識（ひじょうしき）= thiếu lẽ thường, vô phép.',
            },
            { key: 'd', text: '{未|み}', meaningVi: 'chưa', noteVi: 'Không ghép thành 未常識.' },
          ],
        },
        {
          id: 'mimi-u04-1-2',
          number: 2,
          prompt: '{薬物|やくぶつ}の{使用|しよう}を{疑|うたが}われた{山田|やまだ}{選手|せんしゅ}は、(___){期限|きげん}の{出場|しゅつじょう}{停止|ていし}{処分|しょぶん}を{受|う}けた。',
          translationVi: 'Vận động viên Yamada bị nghi ngờ sử dụng chất cấm đã nhận án phạt đình chỉ thi đấu vô thời hạn.',
          correctKey: 'a',
          grammarPoint: '無期限（むきげん）: vô thời hạn, không giới hạn thời gian',
          explanationVi:
            'Tiền tố 「無（む）」 (không có) kết hợp với 「期限（きげん）」 (thời hạn) tạo thành 「無期限（むきげん）」 (vô thời hạn).',
          options: [
            {
              key: 'a',
              text: '{無|む}',
              meaningVi: 'vô, không có',
              noteVi: 'Đúng: 無期限（むきげん）= vô thời hạn.',
            },
            { key: 'b', text: '{不|ふ}', meaningVi: 'bất, không', noteVi: 'Không có từ 不期限.' },
            { key: 'c', text: '{非|ひ}', meaningVi: 'phi', noteVi: 'Không có từ 非期限.' },
            { key: 'd', text: '{未|み}', meaningVi: 'chưa', noteVi: 'Không có từ 未期限.' },
          ],
        },
        {
          id: 'mimi-u04-1-3',
          number: 3,
          prompt: '{強|つよ}く{叱|しか}りすぎると、(___){効果|こうか}になることもある。',
          translationVi: 'Nếu mắng mỏ quá gay gắt thì đôi khi cũng dẫn đến phản tác dụng.',
          correctKey: 'd',
          grammarPoint: '逆効果（ぎゃくこうか）: phản tác dụng, tác dụng ngược',
          explanationVi:
            '「逆効果（ぎゃくこうか）」 là danh từ ghép cố định mang nghĩa "tác dụng ngược / phản tác dụng" (kết quả trái ngược hoàn toàn với mong đợi).',
          options: [
            { key: 'a', text: '{低|てい}', meaningVi: 'thấp', noteVi: 'Không ghép thành 低効果.' },
            { key: 'b', text: '{反|はん}', meaningVi: 'phản', noteVi: 'Không ghép thành 反効果 (dễ nhầm do dịch từ "phản tác dụng" trong tiếng Việt!).' },
            { key: 'c', text: '{弱|じゃく}', meaningVi: 'yếu', noteVi: 'Không ghép thành 弱効果.' },
            {
              key: 'd',
              text: '{逆|ぎゃく}',
              meaningVi: 'ngược lại',
              noteVi: 'Đúng: 逆効果（ぎゃくこうか）= phản tác dụng.',
            },
          ],
        },
        {
          id: 'mimi-u04-1-4',
          number: 4,
          prompt: '{鈴木|すずき}さんの{意見|いけん}は(___){案|あん}だと{思|おも}う。',
          translationVi: 'Tôi nghĩ ý kiến của anh Suzuki là một sáng kiến tuyệt vời.',
          correctKey: 'd',
          grammarPoint: '名案（めいあん）: sáng kiến, ý tưởng xuất sắc',
          explanationVi:
            'Tiền tố 「名（めい）」 (nổi tiếng, xuất sắc — như trong 名作, 名曲, 名医) kết hợp với 「案（あん）」 (phương án) tạo thành 「名案（めいあん）」 (ý kiến hay, sáng kiến xuất sắc).',
          options: [
            { key: 'a', text: '{高|こう}', meaningVi: 'cao', noteVi: 'Không ghép thành 高案.' },
            { key: 'b', text: '{上|じょう}', meaningVi: 'trên, tốt', noteVi: 'Không dùng 上案 trong tiếng Nhật hiện đại.' },
            { key: 'c', text: '{優|ゆう}', meaningVi: 'ưu tú', noteVi: 'Không ghép thành 優案.' },
            {
              key: 'd',
              text: '{名|めい}',
              meaningVi: 'xuất sắc, hay',
              noteVi: 'Đúng: 名案（めいあん）= sáng kiến, ý tưởng tuyệt vời.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-u04-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u04-2-1',
          number: 1,
          prompt: '{弟|おとうと}は{運動|うんどう}(___)がよく、スポーツは{何|なん}でも{得意|とくい}だ。',
          translationVi: 'Em trai tôi có năng khiếu vận động tốt nên môn thể thao nào cũng giỏi.',
          correctKey: 'a',
          grammarPoint: '運動神経がいい（うんどうしんけいがいい）: có năng khiếu thể thao / phản xạ vận động tốt',
          explanationVi:
            'Cụm từ cố định 「運動神経（うんどうしんけい）」 nghĩa là khả năng vận động, năng khiếu thể thao (運動神経がいい = giỏi vận động; 運動神経が鈍い = kém vận động).',
          options: [
            {
              key: 'a',
              text: '{神経|しんけい}',
              meaningVi: 'thần kinh',
              noteVi: 'Đúng: 運動神経がいい = có năng khiếu vận động tốt.',
            },
            { key: 'b', text: '{感覚|かんかく}', meaningVi: 'cảm giác', noteVi: 'Không ghép thành 運動感覚がいい.' },
            { key: 'c', text: '{技術|ぎじゅつ}', meaningVi: 'kỹ thuật', noteVi: 'Không ghép thành 運動技術がいい.' },
            { key: 'd', text: '{体力|たいりょく}', meaningVi: 'thể lực', noteVi: 'Không ghép thành 運動体力 (chỉ nói 体力がある).' },
          ],
        },
        {
          id: 'mimi-u04-2-2',
          number: 2,
          prompt: 'このあたりの{住民|じゅうみん}は、{伝統|でんとう}を{守|まも}ろうという(___)が{高|たか}い。',
          translationVi: 'Người dân quanh vùng này có ý thức giữ gìn truyền thống rất cao.',
          correctKey: 'd',
          grammarPoint: '意識が高い（いしきがたかい）: có ý thức cao',
          explanationVi:
            'Cụm collocation chuẩn: 「〜という意識が高い」 (có ý thức cao về việc gì đó). Các danh từ khác (要求, 意見, 主張) không kết hợp với 「が高い」.',
          options: [
            { key: 'a', text: '{要求|ようきゅう}', meaningVi: 'yêu cầu', noteVi: 'Không đi với 要求が高い.' },
            { key: 'b', text: '{意見|いけん}', meaningVi: 'ý kiến', noteVi: 'Không đi với 意見が高い.' },
            { key: 'c', text: '{主張|しゅちょう}', meaningVi: 'chủ trương, khẳng định', noteVi: 'Không đi với 主張が高い (dùng 主張が強い).' },
            {
              key: 'd',
              text: '{意識|いしき}',
              meaningVi: 'ý thức',
              noteVi: 'Đúng: 伝統を守ろうという意識が高い = có ý thức cao trong việc bảo vệ truyền thống.',
            },
          ],
        },
        {
          id: 'mimi-u04-2-3',
          number: 3,
          prompt: '{両|りょう}チームとも{全力|ぜんりょく}で{戦|たたか}い、なかなか(___)がつかなかった。',
          translationVi: 'Cả hai đội đều thi đấu hết sức mình nên mãi mà vẫn chưa phân định được thắng thua.',
          correctKey: 'c',
          grammarPoint: '勝負がつく（しょうぶがつく）: phân định thắng bại',
          explanationVi:
            'Cụm collocation cố định trong thi đấu: 「勝負がつく」 (phân thắng bại), phủ định là 「なかなか勝負がつかない」 (mãi chưa phân thắng thua).',
          options: [
            { key: 'a', text: '{決勝|けっしょう}', meaningVi: 'chung kết', noteVi: 'Không dùng 決勝がつく.' },
            { key: 'b', text: '{試合|しあい}', meaningVi: 'trận đấu', noteVi: 'Không dùng 試合がつく.' },
            {
              key: 'c',
              text: '{勝負|しょうぶ}',
              meaningVi: 'thắng thua, trận đấu',
              noteVi: 'Đúng: 勝負がつく = phân định thắng thua.',
            },
            { key: 'd', text: '{決定|けってい}', meaningVi: 'quyết định', noteVi: 'Không dùng 決定がつく (dùng 決定する).' },
          ],
        },
        {
          id: 'mimi-u04-2-4',
          number: 4,
          prompt: '{昨年|さくねん}よりさらに{赤字|あかじ}が(___)したため、ボーナスがカットされた。',
          translationVi: 'Vì mức thâm hụt (thua lỗ) càng mở rộng hơn so với năm ngoái nên tiền thưởng đã bị cắt giảm.',
          correctKey: 'd',
          grammarPoint: '赤字が拡大する（あかじがかくだいする）: mức thâm hụt/lỗ mở rộng, tăng lên',
          explanationVi:
            '「拡大する（かくだいする）」 dùng cho quy mô, phạm vi, thiệt hại, thâm hụt (赤字が拡大する, 被害が拡大する). 「向上」 chỉ dùng cho sự tiến bộ tích cực; 「増量」 dùng cho tăng trọng lượng/khối lượng sản phẩm; 「延長」 dùng cho kéo dài thời gian/độ dài.',
          options: [
            { key: 'a', text: '{向上|こうじょう}', meaningVi: 'nâng cao, cải thiện', noteVi: 'Chỉ dùng cho điều tích cực (技術が向上する), không dùng cho 赤字.' },
            { key: 'b', text: '{増量|ぞうりょう}', meaningVi: 'tăng khối lượng/dung tích', noteVi: 'Dùng cho lượng hàng hóa (20%増量).' },
            { key: 'c', text: '{延長|えんちょう}', meaningVi: 'gia hạn, kéo dài', noteVi: 'Dùng cho thời gian, tuyến đường.' },
            {
              key: 'd',
              text: '{拡大|かくだい}',
              meaningVi: 'mở rộng, gia tăng quy mô',
              noteVi: 'Đúng: 赤字が拡大する = mức thâm hụt tăng rộng hơn.',
            },
          ],
        },
        {
          id: 'mimi-u04-2-5',
          number: 5,
          prompt: '(___)にも{恵|めぐ}まれ、とても{楽|たの}しい{旅行|りょこう}だった。',
          translationVi: 'Cũng nhờ thời tiết thuận lợi nên đó là một chuyến du lịch rất vui vẻ.',
          correctKey: 'b',
          grammarPoint: '天候に恵まれる（てんこうにめぐまれる）: được thời tiết ủng hộ / thời tiết thuận lợi',
          explanationVi:
            'Cụm cố định rất hay gặp trong tiếng Nhật: 「天候に恵まれる」 (thời tiết thuận lợi trong một khoảng thời gian vài ngày như chuyến đi, sự kiện). Phân biệt với 「気候（きこう）」 (khí hậu của một vùng miền quanh năm).',
          options: [
            { key: 'a', text: '{気候|きこう}', meaningVi: 'khí hậu (vùng miền)', noteVi: 'Khí hậu mang tính lâu dài của vùng địa lý, không dùng cho thời tiết một chuyến đi.' },
            {
              key: 'b',
              text: '{天候|てんこう}',
              meaningVi: 'thời tiết (vài ngày)',
              noteVi: 'Đúng: 天候に恵まれる = được thời tiết ưu ái/thuận lợi.',
            },
            { key: 'c', text: '{温暖|おんだん}', meaningVi: 'ấm áp (tính từ な)', noteVi: 'Tính từ mô tả khí hậu (温暖な気候), không đi dạng 温暖に恵まれる.' },
            { key: 'd', text: '{晴|は}れ', meaningVi: 'trời nắng', noteVi: 'Không dùng cụm 晴れに恵まれる.' },
          ],
        },
        {
          id: 'mimi-u04-2-6',
          number: 6,
          prompt: 'ふるさとを{離|はな}れ、(___)の{土地|とち}で{自分|じぶん}の{力|ちから}を{試|ため}してみたい。',
          translationVi: 'Tôi muốn rời xa quê hương và thử sức mình ở một vùng đất xa lạ (nơi khác).',
          correctKey: 'b',
          grammarPoint: 'よその土地（よそのとち）: vùng đất khác, xứ người',
          explanationVi:
            '「よそ（余所）」 nghĩa là nơi khác, nhà khác, không thuộc phạm vi quen thuộc của mình. Cụm 「よその土地」 = vùng đất xa lạ, nơi đất khách.',
          options: [
            { key: 'a', text: 'わき', meaningVi: 'bên cạnh, lề', noteVi: 'Chỉ vị trí sát bên (道のわき), không nói わきの土地.' },
            {
              key: 'b',
              text: 'よそ',
              meaningVi: 'nơi khác, xứ khác',
              noteVi: 'Đúng: よその土地 = vùng đất khác, đất khách.',
            },
            { key: 'c', text: 'たにん', meaningVi: 'người ngoài (他人)', noteVi: 'Chỉ người xa lạ, không ghép 他人の土地 với nghĩa đi lập nghiệp phương xa.' },
            { key: 'd', text: 'さかい', meaningVi: 'ranh giới (境)', noteVi: 'Chỉ đường biên giới, ranh giới.' },
          ],
        },
        {
          id: 'mimi-u04-2-7',
          number: 7,
          prompt: '{父|ちち}は{疲|つか}れた(___)で{帰|かえ}ってきた。',
          translationVi: 'Bố tôi trở về nhà với vẻ mặt/bộ dạng mệt mỏi.',
          correctKey: 'a',
          grammarPoint: '疲れた様子（つかれたようす）: vẻ mệt mỏi, dáng vẻ mệt mỏi',
          explanationVi:
            '「様子（ようす）」 chỉ dáng vẻ, biểu hiện bên ngoài có thể quan sát được của người hoặc sự việc. Cụm 「疲れた様子で帰ってくる」 (trở về với bộ dạng mệt mỏi) là cách diễn đạt tự nhiên nhất.',
          options: [
            {
              key: 'a',
              text: '{様子|ようす}',
              meaningVi: 'dáng vẻ, bộ dạng',
              noteVi: 'Đúng: 疲れた様子で = với dáng vẻ mệt mỏi.',
            },
            { key: 'b', text: '{調子|ちょうし}', meaningVi: 'tình trạng (sức khỏe, máy móc), nhịp điệu', noteVi: 'Dùng 調子が悪い, không dùng 疲れた調子で.' },
            { key: 'c', text: '{外見|がいけん}', meaningVi: 'ngoại hình, vẻ bề ngoài', noteVi: 'Chỉ ngoại hình chung (trang phục, diện mạo), không dùng cho trạng thái mệt mỏi.' },
            { key: 'd', text: '{状態|じょうたい}', meaningVi: 'trạng thái', noteVi: 'Mang tính khách quan/kỹ thuật (危険な状態), không tự nhiên bằng 様子 ở đây.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u04-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u04-3-1',
          number: 1,
          prompt: '{私|わたし}は{上田|うえだ}さんの{提案|ていあん}には[[{同意|どうい}]]できません。',
          translationVi: 'Tôi không thể đồng ý (tán thành) với đề xuất của anh Ueda.',
          correctKey: 'c',
          grammarPoint: '同意（どうい）＝ 賛成（さんせい）: đồng ý, tán thành',
          explanationVi:
            '「同意する（どういする）」 nghĩa là đồng tình, đồng ý với ý kiến/đề xuất của người khác, đồng nghĩa trực tiếp với 「賛成する（さんせいする）」.',
          options: [
            { key: 'a', text: '{共感|きょうかん}', meaningVi: 'đồng cảm', noteVi: 'Chỉ sự đồng cảm về mặt cảm xúc/tâm trạng.' },
            { key: 'b', text: '{同情|どうじょう}', meaningVi: 'thương hại, đồng cảm nỗi khổ', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: '{賛成|さんせい}',
              meaningVi: 'tán thành, đồng ý',
              noteVi: 'Đúng: 提案に同意する = 提案に賛成する.',
            },
            { key: 'd', text: '{統一|とういつ}', meaningVi: 'thống nhất', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u04-3-2',
          number: 2,
          prompt: '{出席者|しゅっせきしゃ}の[[なかば]]は30{代|だい}の{女性|じょせい}だった。',
          translationVi: 'Một nửa số người tham dự là phụ nữ độ tuổi 30.',
          correctKey: 'b',
          grammarPoint: 'なかば（半ば）＝ 半分（はんぶん）: một nửa',
          explanationVi:
            '「半ば（なかば）」 khi chỉ tỷ lệ/số lượng mang nghĩa "một nửa, khoảng 50%", đồng nghĩa với 「半分（はんぶん）」. (Ngoài ra 「月の半ば」 còn có nghĩa là giữa tháng).',
          options: [
            { key: 'a', text: '{大半|たいはん}', meaningVi: 'phần lớn (quá nửa)', noteVi: 'Chỉ đa số (hơn nửa), không phải đúng một nửa.' },
            {
              key: 'b',
              text: '{半分|はんぶん}',
              meaningVi: 'một nửa',
              noteVi: 'Đúng: 出席者のなかば = 出席者の半分.',
            },
            { key: 'c', text: '{中間|ちゅうかん}', meaningVi: 'ở giữa, trung gian', noteVi: 'Chỉ vị trí/giai đoạn ở giữa hai đầu.' },
            { key: 'd', text: '{真中|まんなか}', meaningVi: 'chính giữa', noteVi: 'Chỉ vị trí trung tâm.' },
          ],
        },
        {
          id: 'mimi-u04-3-3',
          number: 3,
          prompt: '{電池|でんち}を{入|い}れるとき、プラスとマイナスを[[{逆|ぎゃく}]]に{入|い}れてしまった。',
          translationVi: 'Khi lắp pin, tôi đã lỡ lắp ngược đầu cực dương và cực âm.',
          correctKey: 'd',
          grammarPoint: '逆（ぎゃく）＝ さかさま（逆さま）: ngược, lộn ngược',
          explanationVi:
            'Khi lắp ngược chiều/đầu đuôi (cực âm và cực dương của pin), 「逆に入れる」 đồng nghĩa với 「さかさまに入れる」 (lắp ngược chiều).',
          options: [
            { key: 'a', text: 'さゆう', meaningVi: 'trái phải (左右)', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'ななめ', meaningVi: 'chéo, xiên', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'よこむき', meaningVi: 'nằm ngang (横向き)', noteVi: 'Sai nghĩa.' },
            {
              key: 'd',
              text: 'さかさま',
              meaningVi: 'ngược, lộn ngược',
              noteVi: 'Đúng: 逆に入れる = さかさまに入れる.',
            },
          ],
        },
        {
          id: 'mimi-u04-3-4',
          number: 4,
          prompt: '2{回目|かいめ}の{出場|しゅつじょう}で、{一次|いちじ}{予選|よせん}を[[{通過|つうか}する]]ことができた。',
          translationVi: 'Ở lần tham dự thứ 2, tôi đã có thể vượt qua vòng loại thứ nhất.',
          correctKey: 'a',
          grammarPoint: '予選を通過する ＝ 予選を通る（とおる）: vượt qua vòng loại / đỗ vòng sơ loại',
          explanationVi:
            '「通過する（つうかする）」 nghĩa là đi qua (tàu đi qua ga) hoặc vượt qua kỳ thi/vòng loại, đồng nghĩa với 「通る（とおる）」 (試験に通る, 予選を通る).',
          options: [
            {
              key: 'a',
              text: 'とおる',
              meaningVi: 'vượt qua, đỗ (通る)',
              noteVi: 'Đúng: 一次予選を通過する = 一次予選を通る.',
            },
            { key: 'b', text: 'すぎる', meaningVi: 'đi qua, quá mức (過ぎる)', noteVi: 'Dùng cho thời gian trôi qua hoặc quá độ.' },
            { key: 'c', text: 'こえる', meaningVi: 'vượt quá (超える)', noteVi: 'Dùng cho vượt qua con số, tiêu chuẩn, ngọn núi.' },
            { key: 'd', text: 'オーバーする', meaningVi: 'vượt quá giới hạn', noteVi: 'Mang nghĩa vượt quá mức cho phép (quá giờ, quá cân).' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u04-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u04-4-1',
          number: 1,
          targetWord: '{機嫌|きげん}',
          prompt: '「{機嫌|きげん}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Trưởng phòng có vẻ đang bực bội/tâm trạng không tốt, nên dễ nổi cáu hơn mọi khi.',
          correctKey: 'b',
          grammarPoint: '機嫌がいい／悪い（きげんがいい／わるい）: tâm trạng vui vẻ / bực bội, cáu kỉnh',
          explanationVi:
            '「機嫌（きげん）」 chỉ tâm trạng vui vẻ hay bực bội **thể hiện ra bên ngoài thái độ** (thường dùng để nói về người khác, ít khi tự nói về nỗi lo lắng của bản thân như câu a — câu a nên dùng 気分が晴れない / 気持ちが沈んでいる). Không dùng cho sức khỏe cơ thể (体調が悪い ở câu c) hay tình trạng máy tính (パソコンの調子が悪い ở câu d).',
          options: [
            {
              key: 'a',
              text: '{入院|にゅういん}している{母|はは}のことが{心配|しんぱい}で、{私|わたし}は{一日|いちにち}[[{機嫌|きげん}]]が{悪|わる}い。',
              noteVi: 'Sai: Lo lắng buồn phiền cho mẹ không gọi là 機嫌が悪い (機嫌が悪い là cáu kỉnh, khó ở).',
            },
            {
              key: 'b',
              text: '{課長|かちょう}は[[{機嫌|きげん}]]が{悪|わる}いらしく、いつもより{怒|おこ}りっぽい。',
              noteVi: 'Đúng: 機嫌が悪い = tâm trạng đang bực bội, dễ nổi cáu.',
            },
            {
              key: 'c',
              text: '{最近|さいきん}{体|からだ}の[[{機嫌|きげん}]]が{悪|わる}いので、{病院|びょういん}へ{行|い}こうと{思|おも}っている。',
              noteVi: 'Sai: Tình trạng sức khỏe cơ thể dùng 「体の調子（ちょうし）」 hoặc 「体調」.',
            },
            {
              key: 'd',
              text: '{今日|きょう}{仕事|しごと}が{進|すす}まなかったのは、パソコンの[[{機嫌|きげん}]]が{悪|わる}かったからだ。',
              noteVi: 'Sai: Tình trạng máy móc trục trặc dùng 「調子が悪かった」 (dùng 機嫌 cho máy chỉ là cách nói đùa nhân hóa không chuẩn mực).',
            },
          ],
        },
        {
          id: 'mimi-u04-4-2',
          number: 2,
          targetWord: '{回復|かいふく}',
          prompt: '「{回復|かいふく}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tình hình kinh tế đang xấu đi và số người thất nghiệp cũng tăng lên. Người ta đang mong chờ kinh tế phục hồi.',
          correctKey: 'd',
          grammarPoint: '景気の回復（けいきのかいふく）: sự phục hồi kinh tế',
          explanationVi:
            '「回復する」 là **tự động từ / tha động từ** chỉ việc một trạng thái từng tốt rồi xấu đi nay **hồi phục trở lại** (景気が回復する, 体調が回復する, 天気が回復する).\n- Câu a: Không nói 「病気を回復する」 (chữa khỏi bệnh dùng 病気を治す; còn 回復 đi với 体調を回復する / 病気から回復する).\n- Câu b: Đội thể thao đạt phong độ lại phải nói 調子が回復する, không nói チームが回復する.\n- Câu c: Đường sá thông xe trở lại sau sửa chữa dùng 「開通する」 hoặc 「復旧する（ふっきゅうする）」.',
          options: [
            {
              key: 'a',
              text: 'この{病気|びょうき}を[[{回復|かいふく}]]するためには、{長期|ちょうき}にわたる{治療|ちりょう}が{必要|ひつよう}だ。',
              noteVi: 'Sai: Chữa khỏi bệnh dùng 「病気を治す（なおす）」 (không nói 病気を回復する).',
            },
            {
              key: 'b',
              text: 'ここ{数年|すうねん}{成績|せいせき}が{悪|わる}かったAチームが[[{回復|かいふく}]]し、5{年|ねん}ぶりに{優勝|ゆうしょう}した。',
              noteVi: 'Sai: Phải dùng 「Aチームの調子が回復し」 hoặc 「Aチームが復活し」.',
            },
            {
              key: 'c',
              text: 'この{道路|どうろ}は{工事|こうじ}で{通行|つうこう}{禁止|きんし}になっている。いつ[[{回復|かいふく}]]するか、まだわかっていない。',
              noteVi: 'Sai: Đường sá/hạ tầng hoạt động lại dùng 「復旧する（ふっきゅうする）」 hoặc 「開通する」.',
            },
            {
              key: 'd',
              text: '{経済|けいざい}{状況|じょうきょう}が{悪化|あっか}し、{失業者|しつぎょうしゃ}も{増|ふ}えている。{景気|けいき}の[[{回復|かいふく}]]が{待|ま}たれる。',
              noteVi: 'Đúng: 景気の回復 = sự phục hồi kinh tế.',
            },
          ],
        },
        {
          id: 'mimi-u04-4-3',
          number: 3,
          targetWord: '{余暇|よか}',
          prompt: '「{余暇|よか}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Vì con cái đã lớn rồi nên tôi muốn suy nghĩ cách sử dụng thời gian nhàn rỗi của mình.',
          correctKey: 'c',
          grammarPoint: '余暇（よか）: thời gian nhàn rỗi, thời gian rảnh (ngoài công việc, việc nhà)',
          explanationVi:
            '「余暇（よか）」 là danh từ chỉ khoảng thời gian rảnh rỗi sau khi đã hoàn thành công việc/bổn phận (thường dùng trong cụm 余暇を過ごす, 余暇の利用). Chú ý:\n- KHÔNG phải động từ nhóm 3 (không có 余暇する như câu a — dùng 休む / 休息する).\n- KHÔNG đồng nghĩa với ngày nghỉ phép có lương của công ty (phải dùng 休暇を取る ở câu b).\n- Không dùng cho trẻ em rảnh rỗi chút ít (暇さえあれば ở câu d).',
          options: [
            {
              key: 'a',
              text: '{最近|さいきん}{働|はたら}き{過|す}ぎなので、もう{少|すこ}し[[{余暇|よか}]]したいと{思|おも}う。',
              noteVi: 'Sai: 「余暇」 không chia động từ する (phải dùng 休みたい / 休息したい).',
            },
            {
              key: 'b',
              text: '{我|わ}が{社|しゃ}では{社員|しゃいん}{全員|ぜんいん}が、1{年|ねん}に2{週間|しゅうかん}の[[{余暇|よか}]]を{取|と}っている。',
              noteVi: 'Sai: Kỳ nghỉ phép của nhân viên công ty là 「休暇（きゅうか）を取る」.',
            },
            {
              key: 'c',
              text: '{子|こ}どもが{大|おお}きくなったので、[[{余暇|よか}]]の{利用|りよう}{方法|ほうほう}を{考|かんが}えたい。',
              noteVi: 'Đúng: 余暇の利用方法 = cách tận dụng thời gian nhàn rỗi.',
            },
            {
              key: 'd',
              text: '{妹|いもうと}は[[{余暇|よか}]]さえあれば{本|ほん}を{読|よ}んでいるような{子|こ}どもだった。',
              noteVi: 'Sai: Cách nói cố định cho thời gian rảnh lặt vặt (nhất là trẻ em) là 「暇（ひま）さえあれば」.',
            },
          ],
        },
        {
          id: 'mimi-u04-4-4',
          number: 4,
          targetWord: '{実現|じつげん}',
          prompt: '「{実現|じつげん}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi rất vui vì đã có thể thực hiện được giấc mơ du học ấp ủ bấy lâu nay.',
          correctKey: 'd',
          grammarPoint: '夢を実現する（ゆめをじつげんする）: biến giấc mơ/kế hoạch thành hiện thực',
          explanationVi:
            '「実現する（じつげんする）」 nghĩa là biến điều mong ước, lý tưởng, kế hoạch thành hiện thực (夢を実現する, 計画が実現する).\n- Câu a: Lời hứa thành sự thật dùng 「約束を果たす」 hoặc 「約束が守られる」 (chứ không dùng 約束が実現する).\n- Câu b: Giải đấu được tổ chức đúng kế hoạch dùng 「開催された」 hoặc 「実施された」.\n- Câu c: Nhầm mặt chữ với 「現実（げんじつ）は厳しかった」 (thực tế thật khắc nghiệt).',
          options: [
            {
              key: 'a',
              text: '{結婚|けっこん}しようという{二人|ふたり}の{約束|やくそく}が[[{実現|じつげん}]]した。',
              noteVi: 'Sai: Lời hứa kết hôn thường không đi với 実現 (dùng 約束を果たした hoặc 夢が実現した).',
            },
            {
              key: 'b',
              text: '{雨天|うてん}にも{関|かか}わらず、マラソン{大会|たいかい}は{予定|よてい}{通|どお}り[[{実現|じつげん}]]された。',
              noteVi: 'Sai: Tổ chức sự kiện/giải đấu dùng 「開催（かいさい）された」 hoặc 「実施された」.',
            },
            {
              key: 'c',
              text: '{留学|りゅうがく}すれば{何|なん}とかなると{思|おも}っていたが、[[{実現|じつげん}]]は{厳|きび}しかった。',
              noteVi: 'Sai: Bẫy đảo chữ Hán! Thực tế khắc nghiệt là 「現実（げんじつ）は厳しかった」.',
            },
            {
              key: 'd',
              text: '{留学|りゅうがく}という{長年|ながねん}の{夢|ゆめ}を[[{実現|じつげん}]]できてとてもうれしい。',
              noteVi: 'Đúng: 長年の夢を実現する = thực hiện được giấc mơ nhiều năm.',
            },
          ],
        },
        {
          id: 'mimi-u04-4-5',
          number: 5,
          targetWord: '{関心|かんしん}',
          prompt: '「{関心|かんしん}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Gần đây tôi đã bắt đầu quan tâm đến vấn đề an toàn thực phẩm.',
          correctKey: 'a',
          grammarPoint: '関心を持つ（かんしんをもつ）: có sự quan tâm, chú ý đến (vấn đề xã hội, sự việc)',
          explanationVi:
            'Bẫy đồng âm kinh điển nhất của N2 giữa 「関心（かんしん）」 (sự quan tâm — danh từ, đi với 関心を持つ / 関心がある, KHÔNG có 関心する hay 関心だ) và 「感心（かんしん）」 (khâm phục, khen ngợi, ngoan ngoãn — có động từ 感心する và tính từ 感心な).\n- Câu b: Ngưỡng mộ/tán đồng nỗ lực giảm rác → 「感心した」 (hoặc 共感した).\n- Câu c: Không dùng 関心だ (phải là 関心がある hoặc 感心した).\n- Câu d: Đứa trẻ ngoan ngoãn đáng khen → 「感心な子どもだ」.',
          options: [
            {
              key: 'a',
              text: '{最近|さいきん}、{食|しょく}の{安全|あんぜん}ということに[[{関心|かんしん}]]を{持|も}つようになった。',
              noteVi: 'Đúng: 〜に関心を持つ = có sự quan tâm đến ~.',
            },
            {
              key: 'b',
              text: '{一人一人|ひとりひとり}がごみを{減|へ}らす{努力|どりょく}をしようということに、{私|わたし}も[[{関心|かんしん}]]した。',
              noteVi: 'Sai: 「関心」 không chia động từ する (ở đây phải là 「感心した」 hoặc 「共感した」).',
            },
            {
              key: 'c',
              text: '{有名|ゆうめい}な{学者|がくしゃ}の{話|はなし}を{聞|き}いて、{多|おお}くの{人|ひと}が{自分|じぶん}も[[{関心|かんしん}]]だと{言|い}っていた。',
              noteVi: 'Sai: 「関心」 không dùng dạng tính từ 関心だ (phải nói 関心がある hoặc 同感だ).',
            },
            {
              key: 'd',
              text: 'あの{子|こ}はよく{親|おや}のいうことを{聞|き}く、{本当|ほんとう}に[[{関心|かんしん}]]な{子|こ}どもだ。',
              noteVi: 'Sai: Đứa trẻ ngoan ngoãn đáng khen phải viết là 「感心（かんしん）な子ども」.',
            },
          ],
        },
      ],
    },
  ],
};
