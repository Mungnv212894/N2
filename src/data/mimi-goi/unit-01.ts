import type { QuizUnit } from '../../types/content';
import { mimiVocabU01 } from './vocab/vocab-u01';

export const mimiGoiUnit01: QuizUnit = {
  id: 'mimi-goi-unit-01',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 01 {名詞|めいし} A — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 01: Danh từ A (Từ 1 ~ 100) — Bài tập tổng hợp II',
  subtitle: '20 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 24–25 (PDF tr. 25–26) · Đáp án tr. 275',
  vocabEntries: mimiVocabU01,
  sections: [
    {
      id: 'mimi-u01-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Cấu tạo từ ghép).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u01-1-1',
          number: 1,
          prompt: 'ガスの(___){栓|せん}を{閉|し}める。',
          translationVi: 'Khóa van tổng của bình gas.',
          correctKey: 'd',
          grammarPoint: '元栓（もとせん）: van tổng',
          explanationVi:
            'Trong tiếng Nhật, van tổng (van chính của gas, nước) là 「元栓（もとせん）」. Các chữ Hán khác không kết hợp với 「栓」 để tạo thành từ có nghĩa này.',
          options: [
            { key: 'a', text: '{始|し}', meaningVi: 'bắt đầu', noteVi: 'Không ghép thành từ 始栓.' },
            { key: 'b', text: '{起|き}', meaningVi: 'khởi phát', noteVi: 'Không ghép thành từ 起栓.' },
            { key: 'c', text: '{源|げん}', meaningVi: 'nguồn gốc', noteVi: 'Không ghép thành từ 源栓.' },
            {
              key: 'd',
              text: '{元|もと}',
              meaningVi: 'gốc, tổng',
              noteVi: 'Đúng: 元栓（もとせん）= van tổng (gas, nước).',
            },
          ],
        },
        {
          id: 'mimi-u01-1-2',
          number: 2,
          prompt: '(___){景気|けいき}が{続|つづ}き、{会社|かいしゃ}の{利益|りえき}も{上|あ}がっている。',
          translationVi: 'Kinh tế thuận lợi kéo dài, lợi nhuận của công ty cũng đang tăng lên.',
          correctKey: 'c',
          grammarPoint: '好景気（こうけいき）: kinh tế khởi sắc / thuận lợi',
          explanationVi:
            'Tiền tố 「好（こう）」 (tốt, thuận lợi) kết hợp với 「景気」 tạo thành 「好景気（こうけいき）」 (tình hình kinh tế tốt, khởi sắc), trái nghĩa với 「不景気（ふけいき）」 (suy thoái kinh tế).',
          options: [
            { key: 'a', text: '{優|ゆう}', meaningVi: 'ưu tú', noteVi: 'Không dùng 優景気.' },
            { key: 'b', text: '{良|りょう}', meaningVi: 'tốt lành', noteVi: 'Không ghép thành 良景気 (dùng 景気が良い thì được).' },
            {
              key: 'c',
              text: '{好|こう}',
              meaningVi: 'tốt, thuận lợi',
              noteVi: 'Đúng: 好景気（こうけいき）= kinh tế khởi sắc, đối lập với 不景気.',
            },
            { key: 'd', text: '{高|こう}', meaningVi: 'cao', noteVi: 'Không dùng 高景気.' },
          ],
        },
        {
          id: 'mimi-u01-1-3',
          number: 3,
          prompt: 'うちの(___){向|む}かいは{鈴木|すずき}さんの{家|いえ}だ。',
          translationVi: 'Nhà chéo đối diện nhà tôi là nhà anh Suzuki.',
          correctKey: 'a',
          grammarPoint: 'ななめ向かい（ななめむかい）: chéo đối diện',
          explanationVi:
            '「ななめ向かい（斜め向かい）」 là cụm danh từ cố định chỉ vị trí ở phía đối diện nhưng hơi chếch/chéo qua bên trái hoặc bên phải (không thẳng tắp).',
          options: [
            {
              key: 'a',
              text: 'ななめ',
              meaningVi: 'chéo, xiên',
              noteVi: 'Đúng: ななめ向かい = phía chéo đối diện.',
            },
            { key: 'b', text: '{横|よこ}', meaningVi: 'bên cạnh', noteVi: 'Không nói 横向かい.' },
            { key: 'c', text: '{後|うし}ろ', meaningVi: 'phía sau', noteVi: 'Không kết hợp 後ろ向かい.' },
            { key: 'd', text: '{前|まえ}', meaningVi: 'phía trước', noteVi: 'Không nói 前向かい (đối diện thẳng dùng 真向かい).' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u01-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u01-2-1',
          number: 1,
          prompt: '{大学|だいがく}では{経営学|けいえいがく}を(___)した。',
          translationVi: 'Ở đại học tôi đã học chuyên ngành Quản trị kinh doanh.',
          correctKey: 'b',
          grammarPoint: '～を専攻する（せんこうする）: theo học chuyên ngành ~',
          explanationVi:
            'Chỉ có 「専攻（せんこう）」 dùng như động từ nhóm 3 「〜を専攻する」 với nghĩa "chọn học chuyên ngành nào đó ở đại học". 「専門」 là danh từ (専門は経営学です), không đi dạng 「を専門した」.',
          options: [
            { key: 'a', text: '{専門|せんもん}', meaningVi: 'chuyên môn', noteVi: 'Danh từ, không chia 「〜を専門する」.' },
            {
              key: 'b',
              text: '{専攻|せんこう}',
              meaningVi: 'chuyên ngành (học tập)',
              noteVi: 'Đúng: 「経営学を専攻する」 = học chuyên ngành Quản trị kinh doanh.',
            },
            { key: 'c', text: '{学問|がくもん}', meaningVi: 'học vấn, ngành khoa học', noteVi: 'Không đi với する theo cấu trúc 「〜を学問する」.' },
            { key: 'd', text: '{学科|がっか}', meaningVi: 'khoa, bộ môn', noteVi: 'Danh từ chỉ đơn vị đào tạo, không làm động từ.' },
          ],
        },
        {
          id: 'mimi-u01-2-2',
          number: 2,
          prompt: '{大|おお}きな{事件|じけん}があると、(___)ニュースが{流|なが}れることが{多|おお}い。',
          translationVi: 'Khi có sự việc lớn xảy ra, thường sẽ có bản tin khẩn cấp (đột xuất) được phát sóng.',
          correctKey: 'd',
          grammarPoint: '臨時ニュース（りんじニュース）: bản tin đột xuất / bản tin khẩn',
          explanationVi:
            '「臨時（りんじ）」 mang nghĩa "tạm thời, đột xuất ngoài lịch trình thông thường". Cụm từ cố định rất hay gặp trong tiếng Nhật là 「臨時ニュース」 (bản tin đột xuất), 「臨時休業」 (nghỉ đột xuất), 「臨時列車」 (chuyến tàu tăng cường).',
          options: [
            { key: 'a', text: '{急行|きゅうこう}', meaningVi: 'tốc hành (tàu)', noteVi: 'Dùng cho tàu điện (急行電車), không dùng cho bản tin.' },
            { key: 'b', text: '{特別|とくべつ}', meaningVi: 'đặc biệt', noteVi: 'Thường đi với 番組 (chương trình đặc biệt), không chuẩn bằng 臨時ニュース.' },
            { key: 'c', text: '{非常|ひじょう}', meaningVi: 'khẩn cấp (thoát hiểm)', noteVi: 'Dùng trong 非常口 (lối thoát hiểm), 非常ベル (chuông báo động).' },
            {
              key: 'd',
              text: '{臨時|りんじ}',
              meaningVi: 'đột xuất, lâm thời',
              noteVi: 'Đúng: 臨時ニュース = bản tin đột xuất phát chen ngang chương trình.',
            },
          ],
        },
        {
          id: 'mimi-u01-2-3',
          number: 3,
          prompt: 'アルバイトに{応募|おうぼ}するため、(___){書|しょ}を{書|か}いた。',
          translationVi: 'Để ứng tuyển việc làm thêm, tôi đã viết sơ yếu lý lịch (CV).',
          correctKey: 'a',
          grammarPoint: '履歴書（りれきしょ）: sơ yếu lý lịch / CV',
          explanationVi:
            'Khi xin việc (ứng tuyển việc làm / アルバイトに応募する), giấy tờ cần viết là 「履歴書（りれきしょ）」 (CV / sơ yếu lý lịch).',
          options: [
            {
              key: 'a',
              text: '{履歴|りれき}',
              meaningVi: 'lý lịch',
              noteVi: 'Đúng: 履歴書（りれきしょ）= sơ yếu lý lịch xin việc.',
            },
            { key: 'b', text: '{報告|ほうこく}', meaningVi: 'báo cáo', noteVi: '報告書 = bản báo cáo (không hợp ngữ cảnh xin việc).' },
            { key: 'c', text: '{説明|せつめい}', meaningVi: 'giải thích', noteVi: '説明書 = sách hướng dẫn sử dụng.' },
            { key: 'd', text: '{経験|けいけん}', meaningVi: 'kinh nghiệm', noteVi: 'Không có từ 経験書.' },
          ],
        },
        {
          id: 'mimi-u01-2-4',
          number: 4,
          prompt: 'ハンガーにかけておかなかったので、{服|ふく}に(___)がよってしまった。',
          translationVi: 'Vì không treo sẵn lên móc nên quần áo bị nhăn mất rồi.',
          correctKey: 'a',
          grammarPoint: 'しわがよる: bị nhăn / xuất hiện nếp nhăn',
          explanationVi:
            'Cụm collocation kinh điển ở N2: 「しわがよる」 (bị nhăn — dùng cho cả quần áo lẫn da mặt). Các từ còn lại không đi với động từ 「よる」 trong ngữ cảnh quần áo.',
          options: [
            {
              key: 'a',
              text: 'しわ',
              meaningVi: 'nếp nhăn',
              noteVi: 'Đúng: 服にしわがよる = quần áo bị nhăn.',
            },
            { key: 'b', text: '{波|なみ}', meaningVi: 'sóng', noteVi: 'Không dùng 波がよる cho quần áo.' },
            { key: 'c', text: '{線|せん}', meaningVi: 'đường kẻ', noteVi: 'Không kết hợp 線がよる.' },
            { key: 'd', text: '{折|お}り', meaningVi: 'nếp gấp', noteVi: 'Dùng 折り目がつく, không dùng 折りがよる.' },
          ],
        },
        {
          id: 'mimi-u01-2-5',
          number: 5,
          prompt: 'この{子|こ}には{音楽|おんがく}の(___)があると{思|おも}う。',
          translationVi: 'Tôi nghĩ đứa trẻ này có năng khiếu (tài năng) về âm nhạc.',
          correctKey: 'c',
          grammarPoint: '才能がある（さいのうがある）: có tài năng / năng khiếu',
          explanationVi:
            '「才能（さいのう）」 là năng lực/tài năng thiên bẩm trong một lĩnh vực (đi với 「〜の才能がある」). Chú ý phân biệt: 「天才（てんさい）」 chỉ **người** thiên tài (không nói 天才がある), 「可能（かのう）」 là tính từ đuôi な (nếu dùng danh từ phải là 可能性).',
          options: [
            { key: 'a', text: '{天才|てんさい}', meaningVi: 'thiên tài (chỉ người)', noteVi: 'Chỉ người, không dùng 「天才がある」.' },
            { key: 'b', text: '{可能|かのう}', meaningVi: 'khả thi', noteVi: 'Cần dùng 「可能性」 mới đi với 「がある」.' },
            {
              key: 'c',
              text: '{才能|さいのう}',
              meaningVi: 'tài năng, năng khiếu',
              noteVi: 'Đúng: 音楽の才能がある = có tài năng âm nhạc.',
            },
            { key: 'd', text: '{学力|がくりょく}', meaningVi: 'học lực', noteVi: 'Chỉ năng lực học tập các môn văn hóa nói chung, không hợp với âm nhạc.' },
          ],
        },
        {
          id: 'mimi-u01-2-6',
          number: 6,
          prompt: '{店員|てんいん}は{客|きゃく}にていねいに(___)をした。',
          translationVi: 'Nhân viên cửa hàng đã cúi chào khách hàng một cách lịch sự.',
          correctKey: 'b',
          grammarPoint: 'おじぎをする: cúi chào',
          explanationVi:
            '「おじぎ（お辞儀）」 nghĩa là động tác cúi đầu chào, đi với 「〜をする」. Tránh nhầm mặt chữ với 「おせじ（お世辞）」 (lời nịnh nọt, khen xã giao — đi với おせじを言う).',
          options: [
            { key: 'a', text: 'おせじ', meaningVi: 'lời khen xã giao, nịnh bợ', noteVi: 'Đi với 言う (おせじを言う), không phải する.' },
            {
              key: 'b',
              text: 'おじぎ',
              meaningVi: 'cúi đầu chào',
              noteVi: 'Đúng: ていねいにおじぎをする = cúi chào lịch sự.',
            },
            { key: 'c', text: '{礼儀|れいぎ}', meaningVi: 'lễ nghi', noteVi: 'Thường dùng 礼儀正しい (lịch sự, đúng lễ nghi), không dùng 礼儀をする.' },
            { key: 'd', text: 'お{礼|れい}', meaningVi: 'lời cảm ơn / quà cảm ơn', noteVi: 'Ngữ cảnh chung giữa nhân viên và khách hàng không rõ là cảm ơn việc gì; おじぎ tự nhiên và chính xác hơn.' },
          ],
        },
        {
          id: 'mimi-u01-2-7',
          number: 7,
          prompt: '{自分|じぶん}の{会社|かいしゃ}を{作|つく}りたいと{思|おも}っているが、{今|いま}はまだ、その(___)ではない。',
          translationVi: 'Tôi muốn tự lập công ty riêng, nhưng hiện tại vẫn chưa phải là thời điểm thích hợp.',
          correctKey: 'd',
          grammarPoint: '時期（じき）: thời kỳ, thời điểm thích hợp',
          explanationVi:
            '「時期（じき）」 chỉ khoảng thời gian hoặc thời điểm chín muồi để làm một việc gì đó. Cụm 「まだその時期ではない」 (vẫn chưa đến lúc/chưa phải thời điểm đó) là cách diễn đạt rất tự nhiên.',
          options: [
            { key: 'a', text: '{順序|じゅんじょ}', meaningVi: 'trình tự, thứ tự', noteVi: 'Chỉ thứ tự trước sau của các bước.' },
            { key: 'b', text: '{季節|きせつ}', meaningVi: 'mùa (xuân hạ thu đông)', noteVi: 'Chỉ 4 mùa trong năm.' },
            { key: 'c', text: '{日程|にってい}', meaningVi: 'lịch trình', noteVi: 'Chỉ kế hoạch ngày giờ cụ thể của chuyến đi/sự kiện.' },
            {
              key: 'd',
              text: '{時期|じき}',
              meaningVi: 'thời kỳ, thời điểm',
              noteVi: 'Đúng: その時期ではない = chưa phải thời điểm thích hợp.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-u01-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u01-3-1',
          number: 1,
          prompt: '{旅行|りょこう}の[[したく]]はもうできましたか。',
          translationVi: 'Bạn đã chuẩn bị cho chuyến du lịch xong chưa?',
          correctKey: 'b',
          grammarPoint: 'したく（支度）＝ 準備（じゅんび）: sự chuẩn bị',
          explanationVi:
            '「したく（支度）」 là từ thuần Nhật mang nghĩa chuẩn bị đồ đạc, trang phục, bữa ăn... hoàn toàn đồng nghĩa với từ Hán Nhật 「準備（じゅんび）」.',
          options: [
            { key: 'a', text: '{計画|けいかく}', meaningVi: 'kế hoạch', noteVi: 'Chỉ việc lập kế hoạch, khác với chuẩn bị đồ đạc.' },
            { key: 'b', text: '{準備|じゅんび}', meaningVi: 'chuẩn bị', noteVi: 'Đúng: したく = 準備.' },
            { key: 'c', text: 'プラン', meaningVi: 'plan (kế hoạch)', noteVi: 'Đồng nghĩa với 計画.' },
            { key: 'd', text: 'スケジュール', meaningVi: 'schedule (lịch trình)', noteVi: 'Chỉ thời gian biểu.' },
          ],
        },
        {
          id: 'mimi-u01-3-2',
          number: 2,
          prompt: '{遅刻|ちこく}の{理由|りゆう}を{説明|せつめい}しようとしたら、[[いいわけ]]をするなと{怒|おこ}られた。',
          translationVi: 'Khi tôi định giải thích lý do đi muộn thì bị mắng là đừng có biện minh/chống chế.',
          correctKey: 'c',
          grammarPoint: 'いいわけ（言い訳）＝ 弁解（べんかい）: biện minh, bào chữa',
          explanationVi:
            '「いいわけ（言い訳）」 là lời biện minh, viện cớ để che đậy lỗi lầm. Từ Hán Nhật tương đương chính xác nhất là 「弁解（べんかい）」.',
          options: [
            { key: 'a', text: '{理由|りゆう}', meaningVi: 'lý do', noteVi: 'Trung tính, không mang sắc thái bào chữa/chống chế.' },
            { key: 'b', text: '{返事|へんじ}', meaningVi: 'hồi âm, trả lời', noteVi: 'Không liên quan.' },
            { key: 'c', text: '{弁解|べんかい}', meaningVi: 'biện bạch, bào chữa', noteVi: 'Đúng: いいわけ = 弁解.' },
            { key: 'd', text: '{解答|かいとう}', meaningVi: 'lời giải (bài tập)', noteVi: 'Dùng cho đáp án bài thi/bài tập.' },
          ],
        },
        {
          id: 'mimi-u01-3-3',
          number: 3,
          prompt: '{旅行会社|りょこうがいしゃ}に{行|い}ったら、パンフレットを[[ただで]]くれた。',
          translationVi: 'Khi tôi đến công ty du lịch, họ đã tặng miễn phí cho tôi tờ rơi giới thiệu.',
          correctKey: 'a',
          grammarPoint: 'ただ ＝ 無料（むりょう）: miễn phí',
          explanationVi:
            '「ただ（只）」 khi chỉ giá cả có nghĩa là miễn phí, không mất tiền — đồng nghĩa trực tiếp với 「無料（むりょう）」.',
          options: [
            { key: 'a', text: '{無料|むりょう}で', meaningVi: 'miễn phí', noteVi: 'Đúng: ただで = 無料で.' },
            { key: 'b', text: 'おまけして', meaningVi: 'tặng kèm / bớt chút ít', noteVi: 'Chỉ việc bớt giá hoặc tặng thêm khi mua hàng.' },
            { key: 'c', text: '{割引|わりびき}して', meaningVi: 'giảm giá', noteVi: 'Vẫn phải trả tiền, chỉ giảm bớt %.' },
            { key: 'd', text: '{大量|たいりょう}に', meaningVi: 'với số lượng lớn', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u01-3-4',
          number: 4,
          prompt: '{卵|たまご}を{食|た}べると[[{体|からだ}じゅう]]がかゆくなった。',
          translationVi: 'Hễ ăn trứng vào là khắp cả người tôi bị ngứa.',
          correctKey: 'd',
          grammarPoint: '体じゅう ＝ 全身（ぜんしん）: toàn thân',
          explanationVi:
            '「体じゅう（体中）」 = khắp cả cơ thể, đồng nghĩa hoàn toàn với 「全身（ぜんしん）」 (toàn thân).',
          options: [
            { key: 'a', text: '{心身|しんしん}', meaningVi: 'tâm trí và thể xác', noteVi: 'Bao gồm cả tinh thần (心), không hợp với "ngứa".' },
            { key: 'b', text: '{身体|しんたい}', meaningVi: 'cơ thể (nói chung)', noteVi: 'Thiếu sắc thái "khắp cả / toàn bộ" của ～じゅう.' },
            { key: 'c', text: '{全体|ぜんたい}', meaningVi: 'toàn thể (nói chung)', noteVi: 'Dùng cho vật/tập thể nói chung, không chuyên cho cơ thể.' },
            { key: 'd', text: '{全身|ぜんしん}', meaningVi: 'toàn thân', noteVi: 'Đúng: 体じゅう = 全身.' },
          ],
        },
        {
          id: 'mimi-u01-3-5',
          number: 5,
          prompt: '{寝|ね}たきりの{高齢者|こうれいしゃ}が{増|ふ}え、その[[{世話|せわ}]]をする{人|ひと}が{不足|ふそく}している。',
          translationVi: 'Số người cao tuổi nằm liệt giường ngày càng tăng, và người chăm sóc họ đang bị thiếu hụt.',
          correctKey: 'b',
          grammarPoint: '高齢者の世話 ＝ 介護（かいご）: hộ lý, chăm sóc người già/bệnh',
          explanationVi:
            'Trong ngữ cảnh chăm sóc sinh hoạt hằng ngày cho người cao tuổi nằm liệt giường (寝たきりの高齢者), từ chuyên môn đồng nghĩa chính xác là 「介護（かいご）」 (chăm sóc điều dưỡng/hộ lý).',
          options: [
            { key: 'a', text: '{応援|おうえん}', meaningVi: 'cổ vũ, ủng hộ', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{介護|かいご}', meaningVi: 'chăm sóc hộ lý (người già/ốm)', noteVi: 'Đúng: Chăm sóc người cao tuổi mất khả năng tự sinh hoạt.' },
            { key: 'c', text: '{救助|きゅうじょ}', meaningVi: 'cứu hộ (tai nạn, thiên tai)', noteVi: 'Dùng khi cứu người gặp nạn.' },
            { key: 'd', text: 'めんどう', meaningVi: 'phiền phức / chăm nom (めんどうを見る)', noteVi: 'Không dùng 「めんどうをする」, phải là 「めんどうを見る」.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u01-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u01-4-1',
          number: 1,
          targetWord: '{人間|にんげん}',
          prompt: '「{人間|にんげん}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi nghĩ mình là kiểu người suy nghĩ kỹ rồi mới hành động.',
          correctKey: 'b',
          grammarPoint: '人間（にんげん）: con người (về mặt nhân cách, tính cách, kiểu người)',
          explanationVi:
            'Trong JLPT N2, 「人間」 dùng để chỉ **kiểu người / nhân cách / phẩm chất của một người** (VD: よく考えてから行動する人間). Không dùng 「あの人間」 hay 「太田さんという人間」 để thay cho 「人／方」 khi nói về một cá nhân cụ thể (nghe rất thô lỗ hoặc thiếu tự nhiên). Còn câu d nói về tương lai của cả loài người thì thường dùng 「人類（じんるい）」.',
          options: [
            {
              key: 'a',
              text: 'あの[[{人間|にんげん}]]はとてもやさしい{人|ひと}だ。',
              noteVi: 'Sai: Dùng 「あの人間」 để chỉ một người cụ thể vừa lặp nghĩa với 「人」 vừa thiếu lịch sự (nên dùng あの人).',
            },
            {
              key: 'b',
              text: '{私|わたし}はよく{考|かんが}えてから{行動|こうどう}する[[{人間|にんげん}]]だと{思|おも}う。',
              noteVi: 'Đúng: Dùng 「〜する人間」 để mô tả kiểu người, tính cách bản thân rất tự nhiên.',
            },
            {
              key: 'c',
              text: '{先|さき}ほど、{太田|おおた}さんという[[{人間|にんげん}]]からお{電話|でんわ}がありました。',
              noteVi: 'Sai: Trong kính ngữ tiếp khách phải dùng 「方（かた）」, tuyệt đối không dùng 「人間」.',
            },
            {
              key: 'd',
              text: '[[{人間|にんげん}]]の{未来|みらい}について{考|かんが}えてみよう。',
              noteVi: 'Chưa chuẩn: Tương lai của loài người dùng 「人類（じんるい）の未来」.',
            },
          ],
        },
        {
          id: 'mimi-u01-4-2',
          number: 2,
          targetWord: '{外食|がいしょく}',
          prompt: '「{外食|がいしょく}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Hôm qua vì về muộn nên tôi đã đi ăn ngoài rồi mới về nhà.',
          correctKey: 'c',
          grammarPoint: '外食（がいしょく）: đi ăn ở ngoài hàng/quán',
          explanationVi:
            '「外食する」 nghĩa là đi ăn tại nhà hàng, quán ăn thay vì nấu ăn ở nhà. Nó KHÔNG có nghĩa là ăn ngoài trời/công viên (picnic), KHÔNG phải mua đồ mang đi (takeout), và KHÔNG phải gọi đồ giao tận nhà (出前・デリバリー).',
          options: [
            {
              key: 'a',
              text: '{今度|こんど}の{日曜日|にちようび}、{公園|こうえん}で[[{外食|がいしょく}]]しませんか。',
              noteVi: 'Sai: Ăn ở công viên là đi dã ngoại (ピクニック), không gọi là 外食.',
            },
            {
              key: 'b',
              text: '{忙|いそが}しいときは、サンドイッチなどを{買|か}って[[{外食|がいしょく}]]する。',
              noteVi: 'Sai: Mua bánh mì về ăn không phải 外食 (外食 là ăn tại quán).',
            },
            {
              key: 'c',
              text: '{昨日|きのう}は{帰|かえ}りが{遅|おそ}かったので、[[{外食|がいしょく}]]して{帰|かえ}った。',
              noteVi: 'Đúng: Về muộn nên ghé quán ăn ngoài rồi mới về.',
            },
            {
              key: 'd',
              text: '{最近|さいきん}{自分|じぶん}で{料理|りょうり}をせず、[[{外食|がいしょく}]]をたのむことが{多|おお}い。',
              noteVi: 'Sai: Gọi đồ ship về nhà phải dùng 「出前（でまえ）」 hoặc 「デリバリー」.',
            },
          ],
        },
        {
          id: 'mimi-u01-4-3',
          number: 3,
          targetWord: 'ひも',
          prompt: '「ひも」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Cái đèn này được thiết kế để khi kéo sợi dây này thì đèn sẽ bật sáng.',
          correctKey: 'a',
          grammarPoint: 'ひも（紐）: dây nhỏ/mảnh (dây giày, dây công tắc đèn, dây buộc hộp)',
          explanationVi:
            '「ひも」 là sợi dây mềm, nhỏ dùng để buộc hoặc kéo (như dây giày 靴ひも, dây kéo đèn trần). Không dùng cho dây thừng to leo núi (ロープ), chỉ khâu vá (糸 - いと), hay khóa xích xe đạp (かぎ / チェーン).',
          options: [
            {
              key: 'a',
              text: 'この[[ひも]]を{引|ひ}くと、{電気|でんき}がつくようになっている。',
              noteVi: 'Đúng: Kéo dây công tắc đèn trần dùng 「ひもを引く」.',
            },
            {
              key: 'b',
              text: '{山登|やまのぼ}りの{途中|とちゅう}で{疲|つか}れてしまい、[[ひも]]で{引|ひ}っ{張|ぱ}ってもらった。',
              noteVi: 'Sai: Dây kéo người khi leo núi phải là dây thừng chắc chắn 「ロープ」.',
            },
            {
              key: 'c',
              text: 'ボタンが{取|と}れてしまったので、{針|はり}と[[ひも]]があったら、{貸|か}してください。',
              noteVi: 'Sai: Kim và chỉ khâu phải là 「針と糸（いと）」.',
            },
            {
              key: 'd',
              text: '{自転車|じてんしゃ}をとられないように、[[ひも]]をかけておいた。',
              noteVi: 'Sai: Khóa xe đạp chống trộm phải dùng 「かぎをかける」.',
            },
          ],
        },
        {
          id: 'mimi-u01-4-4',
          number: 4,
          targetWord: '{感情|かんじょう}',
          prompt: '「{感情|かんじょう}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Hãy chơi bản nhạc này với nhiều cảm xúc hơn nữa.',
          correctKey: 'c',
          grammarPoint: '感情を込める（かんじょうをこめる）: đặt tình cảm, cảm xúc vào',
          explanationVi:
            '「感情（かんじょう）」 là cảm xúc (vui, buồn, giận...). Cụm cố định rất hay thi là 「感情を込める」 (dồn cảm xúc vào giọng hát/tiếng đàn). Không dùng 「感情をしている」 (phải là 表情をしている), không dùng 「感情を持つ」 cho tiểu thuyết (nên dùng 感動した hoặc 興味を持った), và 「感情」 KHÔNG phải động từ nhóm 3 (không có 感情する).',
          options: [
            {
              key: 'a',
              text: '{父|ちち}がそのとき、どういう[[{感情|かんじょう}]]をしていたかはわからない。',
              noteVi: 'Sai: Nét mặt/biểu cảm trên khuôn mặt phải dùng 「表情（ひょうじょう）をしていた」.',
            },
            {
              key: 'b',
              text: 'この{小説|しょうせつ}を{読|よ}んで、{深|ふか}い[[{感情|かんじょう}]]を{持|も}った。',
              noteVi: 'Sai: Đọc tiểu thuyết thấy ấn tượng/cảm động dùng 「感動した」 hoặc 「印象を受けた」.',
            },
            {
              key: 'c',
              text: 'この{曲|きょく}はもっと[[{感情|かんじょう}]]を{込|こ}めてひいてください。',
              noteVi: 'Đúng: 感情を込めて弾く = chơi nhạc đầy cảm xúc.',
            },
            {
              key: 'd',
              text: '{子|こ}どもがいたずらすると、{母|はは}はすぐに[[{感情|かんじょう}]]して{怒|おこ}った。',
              noteVi: 'Sai: 「感情」 không kết hợp với する (phải là 感情的になって怒った).',
            },
          ],
        },
        {
          id: 'mimi-u01-4-5',
          number: 5,
          targetWord: '{材料|ざいりょう}',
          prompt: '「{材料|ざいりょう}」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Sở thích của tôi là làm túi xách, và nguyên liệu thì tôi thường mua ở trung tâm thương mại A.',
          correctKey: 'd',
          grammarPoint: '材料（ざいりょう）: nguyên liệu, vật liệu (còn giữ nguyên hoặc dùng để chế tạo thủ công/nấu ăn)',
          explanationVi:
            'Phân biệt cực kỳ quan trọng ở N2: 「材料」 là nguyên vật liệu làm món ăn, đồ thủ công (khi làm xong vẫn nhận ra thành phần như vải, cúc, rau củ); còn 「原料（げんりょう）」 là nguyên liệu thô trải qua biến đổi hóa học/công nghiệp hoàn toàn (như dầu mỏ → nhựa ở câu c). Câu a là tài liệu cuộc họp → 「資料（しりょう）」; câu b là chủ đề/câu chuyện phong phú → 「話題（わだい）」.',
          options: [
            {
              key: 'a',
              text: '{明日|あした}の{会議|かいぎ}の[[{材料|ざいりょう}]]はもうできましたか。',
              noteVi: 'Sai: Tài liệu cuộc họp là 「資料（しりょう）」.',
            },
            {
              key: 'b',
              text: 'あの{人|ひと}の{話|はなし}は[[{材料|ざいりょう}]]が{豊富|ほうふ}でおもしろい。',
              noteVi: 'Sai: Chủ đề nói chuyện phong phú dùng 「話題（わだい）」.',
            },
            {
              key: 'c',
              text: 'プラスチックは{石油|せきゆ}を[[{材料|ざいりょう}]]として{作|つく}られる。',
              noteVi: 'Sai (bẫy kinh điển N2!): Dầu mỏ chế biến hóa học thành nhựa phải dùng 「原料（げんりょう）」.',
            },
            {
              key: 'd',
              text: '{私|わたし}の{趣味|しゅみ}はバッグを{作|つく}ることで、[[{材料|ざいりょう}]]はたいていAデパートで{買|か}う。',
              noteVi: 'Đúng: Vật liệu làm túi thủ công (vải, khóa, dây...) dùng 「材料」.',
            },
          ],
        },
      ],
    },
  ],
};
