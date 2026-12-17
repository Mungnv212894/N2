import type { QuizUnit } from '../../types/content';
import { mimiVocabU09 } from './vocab/vocab-u09';

export const mimiGoiUnit09: QuizUnit = {
  id: 'mimi-goi-unit-09',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 05/09 カタカナ A・B — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 09: Từ Katakana A・B (Từ 461 ~ 510 / 791 ~ 840) — Bài tập tổng hợp II',
  subtitle: '22 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Cấu tạo từ, Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 180–181 (PDF tr. 181–182) · Đáp án tr. 283 (解答 10)',
  vocabEntries: mimiVocabU09,
  sections: [
    {
      id: 'mimi-u09-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để điền vào chỗ trống (Cấu tạo từ ghép Katakana).',
      focusTag: 'Cấu tạo từ (語形成)',
      questions: [
        {
          id: 'mimi-u09-1-1',
          number: 1,
          prompt: '{彼|かれ}の{冗談|じょうだん}はいつもワン(___)でつまらない。',
          translationVi: 'Những câu đùa của anh ấy lúc nào cũng chỉ có một mô-típ (một kiểu nhàm chán) nên thật chán.',
          correctKey: 'd',
          grammarPoint: 'ワンパターン: một mô-típ lặp đi lặp lại, đơn điệu, nhàm chán',
          explanationVi:
            '「ワンパターン」 (từ tiếng Anh Nhật / Wasei-eigo: one pattern) nghĩa là chỉ lặp đi lặp lại đúng một kiểu/mô-típ duy nhất nên thiếu sáng tạo và gây nhàm chán.',
          options: [
            { key: 'a', text: 'ケース', meaningVi: 'trường hợp, hộp (case)', noteVi: 'Không ghép thành ワンケース với nghĩa này.' },
            { key: 'b', text: 'プラン', meaningVi: 'kế hoạch (plan)', noteVi: 'Không nói ワンプラン.' },
            { key: 'c', text: 'モデル', meaningVi: 'mô hình, người mẫu (model)', noteVi: 'Không nói ワンモデル.' },
            {
              key: 'd',
              text: 'パターン',
              meaningVi: 'mô-típ, khuôn mẫu (pattern)',
              noteVi: 'Đúng: ワンパターン = lúc nào cũng một mô-típ nhàm chán.',
            },
          ],
        },
        {
          id: 'mimi-u09-1-2',
          number: 2,
          prompt: '{放課後|ほうかご}に(___){活動|かつどう}をしたくて{演劇部|えんげきぶ}に{入|はい}った。',
          translationVi: 'Vì muốn tham gia hoạt động câu lạc bộ sau giờ học nên tôi đã gia nhập câu lạc bộ kịch.',
          correctKey: 'c',
          grammarPoint: 'サークル活動（サークルかつどう）: hoạt động câu lạc bộ (ở trường học/đại học)',
          explanationVi:
            '「サークル」 trong tiếng Nhật dùng để chỉ câu lạc bộ, hội nhóm cùng sở thích ở trường học hoặc cộng đồng → cụm cố định là 「サークル活動」 (hoạt động câu lạc bộ).',
          options: [
            { key: 'a', text: 'エコ', meaningVi: 'sinh thái, bảo vệ môi trường (eco)', noteVi: 'Không liên quan đến câu lạc bộ kịch (演劇部).' },
            { key: 'b', text: 'レジャー', meaningVi: 'giải trí, du lịch (leisure)', noteVi: 'Dùng cho nghỉ dưỡng/du lịch, không đi với 演劇部.' },
            {
              key: 'c',
              text: 'サークル',
              meaningVi: 'câu lạc bộ, hội nhóm (circle)',
              noteVi: 'Đúng: サークル活動 = hoạt động câu lạc bộ.',
            },
            { key: 'd', text: 'レクリエーション', meaningVi: 'trò chơi tập thể, giải trí (recreation)', noteVi: 'Không ghép với 演劇部 tự nhiên bằng サークル活動.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u09-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ Katakana phù hợp nhất về ngữ nghĩa và kết hợp từ (collocation) để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u09-2-1',
          number: 1,
          prompt: '(___)を{組|く}んでゲームをした。',
          translationVi: 'Chúng tôi ghép cặp đôi với nhau để chơi trò chơi.',
          correctKey: 'b',
          grammarPoint: 'ペアを組む: ghép đôi, bắt cặp (2 người)',
          explanationVi:
            'Cụm cố định trong tiếng Nhật: 「ペアを組む」 (bắt cặp 2 người với nhau để thi đấu, chơi game hoặc luyện tập).',
          options: [
            { key: 'a', text: 'コーナー', meaningVi: 'góc, gian hàng (corner)', noteVi: 'Không đi với 組む.' },
            {
              key: 'b',
              text: 'ペア',
              meaningVi: 'cặp đôi (pair)',
              noteVi: 'Đúng: ペアを組む = ghép cặp đôi.',
            },
            { key: 'c', text: 'リズム', meaningVi: 'nhịp điệu (rhythm)', noteVi: 'Không đi với 組む.' },
            { key: 'd', text: 'レギュラー', meaningVi: 'thành viên chính thức (regular)', noteVi: 'Đi với レギュラーになる / レギュラーに選ばれる.' },
          ],
        },
        {
          id: 'mimi-u09-2-2',
          number: 2,
          prompt: '(___)をつかむと{仕事|しごと}が{速|はや}くなる。',
          translationVi: 'Nếu nắm bắt được điểm mấu chốt (trọng tâm) thì công việc sẽ nhanh hơn.',
          correctKey: 'c',
          grammarPoint: 'ポイントをつかむ: nắm bắt được điểm mấu chốt / trọng tâm',
          explanationVi:
            '「ポイント」 nghĩa là điểm trọng tâm, bí quyết cốt lõi. Cụm 「ポイントをつかむ / ポイントを押さえる」 rất hay xuất hiện trong JLPT N2.',
          options: [
            { key: 'a', text: 'サービス', meaningVi: 'dịch vụ (service)', noteVi: 'Không đi với つかむ.' },
            { key: 'b', text: 'ビジネス', meaningVi: 'kinh doanh (business)', noteVi: 'Không đi với つかむ.' },
            {
              key: 'c',
              text: 'ポイント',
              meaningVi: 'điểm mấu chốt, trọng điểm (point)',
              noteVi: 'Đúng: ポイントをつかむ = nắm được điểm cốt lõi.',
            },
            { key: 'd', text: 'キー', meaningVi: 'chìa khóa, phím (key)', noteVi: 'Dùng キーを握る (nắm giữ chìa khóa), không nói キーをつかむ.' },
          ],
        },
        {
          id: 'mimi-u09-2-3',
          number: 3,
          prompt: '{彼|かれ}は{芸術|げいじゅつ}の(___)に{恵|めぐ}まれている。',
          translationVi: 'Anh ấy được trời phú cho khiếu thẩm mỹ (năng khiếu) về nghệ thuật.',
          correctKey: 'a',
          grammarPoint: 'センス（がある / に恵まれている）: gu thẩm mỹ, năng khiếu cảm thụ',
          explanationVi:
            '「センス」 (sense) trong tiếng Nhật chỉ gu thẩm mỹ, sự nhạy bén hoặc khiếu cảm thụ (về thời trang, nghệ thuật, âm nhạc, ngôn ngữ...). Cụm 「芸術のセンスに恵まれている」 nghĩa là có năng khiếu nghệ thuật thiên bẩm.',
          options: [
            {
              key: 'a',
              text: 'センス',
              meaningVi: 'gu thẩm mỹ, khiếu cảm thụ (sense)',
              noteVi: 'Đúng: 芸術のセンスに恵まれている = có khiếu nghệ thuật thiên bẩm.',
            },
            { key: 'b', text: 'キャリア', meaningVi: 'sự nghiệp, thâm niên (career)', noteVi: 'キャリア là kinh nghiệm tích lũy, không đi với 恵まれる.' },
            { key: 'c', text: 'ベテラン', meaningVi: 'người kỳ cựu, lão làng (veteran)', noteVi: 'Chỉ người, không dùng 芸術のベテランに恵まれる.' },
            { key: 'd', text: 'キャラクター', meaningVi: 'nhân vật, tính cách (character)', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u09-2-4',
          number: 4,
          prompt: 'A{社|しゃ}は{世界|せかい}を(___)する{一流企業|いちりゅうきぎょう}だ。',
          translationVi: 'Công ty A là một doanh nghiệp hàng đầu đang dẫn đầu thế giới.',
          correctKey: 'd',
          grammarPoint: '〜をリードする: dẫn đầu, dẫn dắt',
          explanationVi:
            '「リードする」 (lead) dùng như động từ nhóm 3 mang nghĩa dẫn đầu, đi tiên phong (世界をリードする = dẫn đầu thế giới; 試合をリードする = dẫn trước trong trận đấu).',
          options: [
            { key: 'a', text: 'ゴール', meaningVi: 'vạch đích, bàn thắng (goal)', noteVi: 'Là tự động từ (ゴールする), không đi với trợ từ を.' },
            { key: 'b', text: 'センター', meaningVi: 'trung tâm (center)', noteVi: 'Không dùng dạng 「世界をセンターする」.' },
            { key: 'c', text: 'トップ', meaningVi: 'hàng đầu, đứng đầu (top)', noteVi: 'Danh từ, không chia 「世界をトップする」.' },
            {
              key: 'd',
              text: 'リード',
              meaningVi: 'dẫn đầu, dẫn dắt (lead)',
              noteVi: 'Đúng: 世界をリードする一流企業 = doanh nghiệp hàng đầu dẫn dắt thế giới.',
            },
          ],
        },
        {
          id: 'mimi-u09-2-5',
          number: 5,
          prompt: '{同僚|どうりょう}が{私|わたし}のミスを(___)してくれた。',
          translationVi: 'Đồng nghiệp đã hỗ trợ khắc phục (bù đắp) sai sót giúp tôi.',
          correctKey: 'a',
          grammarPoint: 'ミスをカバーする: khắc phục, hỗ trợ bù đắp sai sót',
          explanationVi:
            '「カバーする」 (cover) trong công việc có nghĩa là hỗ trợ, sửa sai hoặc bù đắp thiếu sót thay cho ai đó (ミスをカバーする, 欠点をカバーする).',
          options: [
            {
              key: 'a',
              text: 'カバー',
              meaningVi: 'bù đắp, hỗ trợ khắc phục (cover)',
              noteVi: 'Đúng: ミスをカバーしてくれた = đã xử lý/bù đắp lỗi giúp tôi.',
            },
            { key: 'b', text: 'コントロール', meaningVi: 'kiểm soát, điều khiển (control)', noteVi: 'Không đi với ミスを〜.' },
            { key: 'c', text: 'モニター', meaningVi: 'màn hình, giám sát (monitor)', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'レッスン', meaningVi: 'bài học (lesson)', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u09-2-6',
          number: 6,
          prompt: '{社会人|しゃかいじん}になって{生活|せいかつ}の(___)が{変|か}わった。',
          translationVi: 'Sau khi đi làm, phong cách (lối) sống của tôi đã thay đổi.',
          correctKey: 'b',
          grammarPoint: '生活のスタイル（ライフスタイル）: phong cách sống, lối sống',
          explanationVi:
            '「スタイル」 (style) ngoài nghĩa vóc dáng cơ thể còn mang nghĩa phong cách, kiểu cách, lối sống (生活のスタイルが変わった = lối sống đã thay đổi).',
          options: [
            { key: 'a', text: 'カルチャー', meaningVi: 'văn hóa (culture)', noteVi: 'Không nói 生活のカルチャー.' },
            {
              key: 'b',
              text: 'スタイル',
              meaningVi: 'phong cách, lối (style)',
              noteVi: 'Đúng: 生活のスタイル = phong cách sống, nếp sống.',
            },
            { key: 'c', text: 'スペース', meaningVi: 'không gian (space)', noteVi: 'Không hợp nghĩa trong câu này.' },
            { key: 'd', text: 'レジャー', meaningVi: 'giải trí (leisure)', noteVi: 'Không nói 生活のレジャー.' },
          ],
        },
        {
          id: 'mimi-u09-2-7',
          number: 7,
          prompt: '(___)の{異常|いじょう}で、すべてのATM（{現金|げんきん}{自動|じどう}{支払機|しはらいき}）が{止|と}まってしまった。',
          translationVi: 'Do sự cố bất thường của hệ thống, toàn bộ các máy ATM (máy rút tiền tự động) đã ngừng hoạt động.',
          correctKey: 'c',
          grammarPoint: 'システムの異常: sự cố bất thường của hệ thống',
          explanationVi:
            '「システム」 (system) chỉ hệ thống máy tính, mạng lưới vận hành. Khi ngân hàng gặp lỗi khiến toàn bộ ATM ngừng chạy thì nguyên nhân là 「システムの異常」 (sự cố hệ thống).',
          options: [
            { key: 'a', text: 'サービス', meaningVi: 'dịch vụ (service)', noteVi: 'Không nói サービスの異常 cho lỗi kỹ thuật ATM.' },
            { key: 'b', text: 'カリキュラム', meaningVi: 'chương trình giảng dạy (curriculum)', noteVi: 'Dùng trong giáo dục.' },
            {
              key: 'c',
              text: 'システム',
              meaningVi: 'hệ thống (system)',
              noteVi: 'Đúng: システムの異常でATMが止まった = ATM ngừng chạy do lỗi hệ thống.',
            },
            { key: 'd', text: 'ダイヤ', meaningVi: 'biểu đồ giờ chạy tàu/xe (diagram)', noteVi: 'Dùng cho giao thông công cộng (電車のダイヤが乱れる).' },
          ],
        },
        {
          id: 'mimi-u09-2-8',
          number: 8,
          prompt: 'ゴミの{出|だ}し{方|かた}について{隣|となり}のうちと(___)になった。',
          translationVi: 'Đã xảy ra rắc rối (xích mích) với nhà hàng xóm về cách vứt rác.',
          correctKey: 'c',
          grammarPoint: 'トラブルになる: nảy sinh rắc rối, tranh chấp, xích mích',
          explanationVi:
            '「トラブル」 (trouble) chỉ rắc rối, trục trặc kỹ thuật hoặc mâu thuẫn, xích mích giữa người với người (隣のうちとトラブルになる = xảy ra tranh cãi/rắc rối với nhà bên cạnh).',
          options: [
            { key: 'a', text: 'アリバイ', meaningVi: 'chứng cứ ngoại phạm (alibi)', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'クレーム', meaningVi: 'lời phàn nàn, khiếu nại (claim)', noteVi: 'Đi với クレームをつける / クレームが来る, không nói クレームになる.' },
            {
              key: 'c',
              text: 'トラブル',
              meaningVi: 'rắc rối, xích mích (trouble)',
              noteVi: 'Đúng: 隣のうちとトラブルになった = xảy ra rắc rối/tranh chấp với hàng xóm.',
            },
            { key: 'd', text: 'プレッシャー', meaningVi: 'áp lực (pressure)', noteVi: 'Không đi với 隣のうちと〜になる.' },
          ],
        },
        {
          id: 'mimi-u09-2-9',
          number: 9,
          prompt: 'この{映画|えいが}は{本当|ほんとう}にあった{事件|じけん}を(___)にしている。',
          translationVi: 'Bộ phim này lấy hình mẫu (dựa trên nguyên mẫu) từ một vụ việc có thật.',
          correctKey: 'd',
          grammarPoint: '〜をモデルにする: lấy ~ làm hình mẫu / nguyên mẫu',
          explanationVi:
            '「〜をモデルにする」 là cụm cố định khi nói về tiểu thuyết, phim ảnh lấy một nhân vật hoặc sự kiện có thật ngoài đời làm nguyên mẫu sáng tác.',
          options: [
            { key: 'a', text: 'サンプル', meaningVi: 'mẫu thử (sample)', noteVi: 'Dùng cho hàng mẫu thử nghiệm, không dùng cho phim dựa trên sự kiện có thật.' },
            { key: 'b', text: 'マスター', meaningVi: 'chủ quán, thành thạo (master)', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'メディア', meaningVi: 'truyền thông (media)', noteVi: 'Sai nghĩa.' },
            {
              key: 'd',
              text: 'モデル',
              meaningVi: 'nguyên mẫu, hình mẫu (model)',
              noteVi: 'Đúng: 本当にあった事件をモデルにしている = lấy vụ việc có thật làm nguyên mẫu.',
            },
          ],
        },
        {
          id: 'mimi-u09-2-10',
          number: 10,
          prompt: 'それぞれの(___)によってやり{方|かた}を{変|か}える{必要|ひつよう}がある。',
          translationVi: 'Cần phải thay đổi cách làm tùy theo từng trường hợp cụ thể.',
          correctKey: 'b',
          grammarPoint: 'ケースによって: tùy theo từng trường hợp (case by case)',
          explanationVi:
            '「ケース」 (case) đồng nghĩa với 「場合（ばあい）」 (trường hợp, hoàn cảnh). Cụm 「ケースによって」 = tùy theo từng trường hợp.',
          options: [
            { key: 'a', text: 'ガイド', meaningVi: 'hướng dẫn viên (guide)', noteVi: 'Sai nghĩa.' },
            {
              key: 'b',
              text: 'ケース',
              meaningVi: 'trường hợp (case)',
              noteVi: 'Đúng: それぞれのケースによって = tùy theo từng trường hợp.',
            },
            { key: 'c', text: 'コース', meaningVi: 'khóa học, lộ trình, thực đơn (course)', noteVi: 'Không hợp ngữ cảnh chung này.' },
            { key: 'd', text: 'レース', meaningVi: 'cuộc đua (race)', noteVi: 'Sai nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u09-s3',
      code: 'III',
      instructionJp: '[[　　　]]に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u09-3-1',
          number: 1,
          prompt: 'あの{人|ひと}は{生活|せいかつ}が[[ルーズだ]]。',
          translationVi: 'Người đó sống rất cẩu thả, buông thả (bừa bãi).',
          correctKey: 'c',
          grammarPoint: 'ルーズだ ＝ だらしない: cẩu thả, luộm thuộm, thiếu kỷ luật',
          explanationVi:
            '「ルーズだ」 (loose) khi nói về giờ giấc, tiền bạc hay nếp sống mang nghĩa thiếu kỷ luật, cẩu thả, buông thả — đồng nghĩa hoàn toàn với 「だらしない」.',
          options: [
            { key: 'a', text: '{地味|じみ}だ', meaningVi: 'giản dị, trầm lắng', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{派手|はで}だ', meaningVi: 'sặc sỡ, phô trương', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: 'だらしない',
              meaningVi: 'cẩu thả, luộm thuộm, buông thả',
              noteVi: 'Đúng: 生活がルーズだ = 生活がだらしない.',
            },
            { key: 'd', text: 'ゆるい', meaningVi: 'lỏng lẻo (quần áo, quy định)', noteVi: 'Không dùng 「生活がゆるい」 để thay cho ルーズだ.' },
          ],
        },
        {
          id: 'mimi-u09-3-2',
          number: 2,
          prompt: '{彼女|かのじょ}は[[ユニークな]]{性格|せいかく}だ。',
          translationVi: 'Cô ấy có một tính cách rất độc đáo.',
          correctKey: 'a',
          grammarPoint: 'ユニークな ＝ 独特な（どくとくな）: độc đáo, đặc thù riêng biệt',
          explanationVi:
            '「ユニークな」 (unique) mang nghĩa độc đáo, thú vị, có nét riêng khác biệt với người khác — gần nghĩa nhất với 「独特な（どくとくな）」.',
          options: [
            {
              key: 'a',
              text: '{独特|どくとく}な',
              meaningVi: 'độc đáo, riêng biệt',
              noteVi: 'Đúng: ユニークな性格 = 独特な性格.',
            },
            { key: 'b', text: '{特別|とくべつ}な', meaningVi: 'đặc biệt', noteVi: 'Chỉ sự khác biệt so với thông thường (như ngày đặc biệt), không sát nghĩa "độc đáo" bằng 独特な.' },
            { key: 'c', text: '{特殊|とくしゅ}な', meaningVi: 'đặc thù, chuyên biệt', noteVi: 'Thường dùng cho kỹ thuật, thiết bị, môi trường chuyên biệt.' },
            { key: 'd', text: '{例外的|れいがいてき}な', meaningVi: 'mang tính ngoại lệ', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u09-3-3',
          number: 3,
          prompt: '{試合|しあい}で[[ベスト]]をつくした。',
          translationVi: 'Tôi đã nỗ lực hết sức mình trong trận đấu.',
          correctKey: 'b',
          grammarPoint: 'ベストをつくす ＝ 最善（さいぜん）をつくす: làm hết sức mình',
          explanationVi:
            'Cụm thành ngữ tương đương 1-1: 「ベストをつくす」 = 「最善（さいぜん）を尽くす」 (nỗ lực hết sức, làm điều tốt nhất có thể).',
          options: [
            { key: 'a', text: '{最高|さいこう}', meaningVi: 'cao nhất, tuyệt nhất', noteVi: 'Không dùng cụm 最高をつくす.' },
            {
              key: 'b',
              text: '{最善|さいぜん}',
              meaningVi: 'tốt nhất, tối ưu (trong cụm 最善を尽くす)',
              noteVi: 'Đúng: ベストをつくす = 最善をつくす.',
            },
            { key: 'c', text: '{最大|さいだい}', meaningVi: 'lớn nhất', noteVi: 'Không dùng cụm 最大をつくす.' },
            { key: 'd', text: '{最良|さいりょう}', meaningVi: 'tốt nhất (chất lượng)', noteVi: 'Không đi với động từ つくす.' },
          ],
        },
        {
          id: 'mimi-u09-3-4',
          number: 4,
          prompt: 'この{健康食|けんこうしょく}は{一時的|いちじてき}な[[ブーム]]で{終|お}わった。',
          translationVi: 'Món ăn tốt cho sức khỏe này chỉ kết thúc như một trào lưu (cơn sốt) nhất thời.',
          correctKey: 'd',
          grammarPoint: 'ブーム ＝ 流行（りゅうこう）: trào lưu, cơn sốt thịnh hành',
          explanationVi:
            '「ブーム」 (boom) chỉ cơn sốt, trào lưu thịnh hành rầm rộ trong một thời gian → đồng nghĩa trực tiếp với 「流行（りゅうこう）」.',
          options: [
            { key: 'a', text: '{時代|じだい}', meaningVi: 'thời đại', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{発展|はってん}', meaningVi: 'phát triển', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{普及|ふきゅう}', meaningVi: 'phổ cập, phổ biến rộng rãi', noteVi: 'Chỉ việc lan rộng lâu dài (như điện thoại, internet), khác với cơn sốt nhất thời.' },
            {
              key: 'd',
              text: '{流行|りゅうこう}',
              meaningVi: 'trào lưu, thịnh hành',
              noteVi: 'Đúng: 一時的なブーム = 一時的な流行.',
            },
          ],
        },
        {
          id: 'mimi-u09-3-5',
          number: 5,
          prompt: '{各国|かっこく}の[[トップ]]が{集|あつ}まって{会談|かいだん}を{行|おこな}った。',
          translationVi: 'Các nhà lãnh đạo cấp cao (nguyên thủ) của các nước đã tập trung lại và tiến hành hội đàm.',
          correctKey: 'c',
          grammarPoint: '各国のトップ ＝ 首脳（しゅのう）: nguyên thủ, lãnh đạo cấp cao nhất',
          explanationVi:
            '「トップ」 khi chỉ người đứng đầu một tổ chức hoặc quốc gia (như tổng thống, thủ tướng) đồng nghĩa với 「首脳（しゅのう）」 (nguyên thủ, lãnh đạo cấp cao — VD: 首脳会談 = hội nghị thượng đỉnh).',
          options: [
            { key: 'a', text: '{一番|いちばん}', meaningVi: 'số một', noteVi: 'Không dùng để chỉ người lãnh đạo quốc gia.' },
            { key: 'b', text: '{最初|さいしょ}', meaningVi: 'đầu tiên', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: '{首脳|しゅのう}',
              meaningVi: 'nguyên thủ, lãnh đạo cấp cao',
              noteVi: 'Đúng: 各国のトップ = 各国の首脳.',
            },
            { key: 'd', text: '{先頭|せんとう}', meaningVi: 'đầu hàng, dẫn đầu hàng ngũ', noteVi: 'Chỉ vị trí vật lý đứng đầu một đoàn/hàng.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u09-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{言|い}い{方|かた}として{最|もっと}もよいものを{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u09-4-1',
          number: 1,
          targetWord: 'スタイル',
          prompt: '「スタイル」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Anh ấy có vóc dáng (thân hình) đẹp như người mẫu vậy.',
          correctKey: 'c',
          grammarPoint: 'スタイルがいい: có vóc dáng / thân hình đẹp',
          explanationVi:
            'Trong tiếng Nhật, cụm 「スタイルがいい」 có nghĩa chuyên biệt là **vóc dáng, thân hình cân đối, đẹp** (chỉ hình thể con người, như người mẫu). Không dùng 「スタイルのいい生活」 (câu a), không dùng cho bài văn (câu b: 構成がいい), và không dùng 「スタイルのいい服」 (câu d: デザインがいい服).',
          options: [
            {
              key: 'a',
              text: '[[スタイル]]のいい{生活|せいかつ}を{送|おく}りたい。',
              noteVi: 'Sai: Không dùng 「スタイルのいい生活」 (có thể dùng 質のいい生活 / 豊かな生活).',
            },
            {
              key: 'b',
              text: 'この{作文|さくぶん}はとても[[スタイル]]がいい。',
              noteVi: 'Sai: Không dùng 「スタイルがいい」 để khen bài văn.',
            },
            {
              key: 'c',
              text: '{彼|かれ}はモデルのように[[スタイル]]がいい。',
              noteVi: 'Đúng: モデルのようにスタイルがいい = dáng người đẹp như người mẫu.',
            },
            {
              key: 'd',
              text: '{人気|にんき}の{店|みせ}で[[スタイル]]のいい{服|ふく}を{買|か}った。',
              noteVi: 'Sai: Quần áo kiểu dáng đẹp phải dùng 「デザインのいい服」.',
            },
          ],
        },
        {
          id: 'mimi-u09-4-2',
          number: 2,
          targetWord: 'パス',
          prompt: '「パス」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi đã đậu (vượt qua) kỳ thi phỏng vấn của công ty.',
          correctKey: 'a',
          grammarPoint: '試験にパスする: thi đỗ, vượt qua kỳ thi',
          explanationVi:
            '「パスする」 (pass) trong tiếng Nhật có các nghĩa chính: (1) thi đỗ, vượt qua kỳ thi/phỏng vấn (試験にパスする); (2) chuyền bóng (ボールをパスする); (3) bỏ qua lượt/không tham gia (今回はパスする). Không dùng cho tàu đi xuyên qua đường hầm (通過する ở câu b), đi lố quá đích (通り過ぎる ở câu c), hay đi nhiều chuyến tàu bằng vé trọn gói (利用する/乗る ở câu d).',
          options: [
            {
              key: 'a',
              text: '{会社|かいしゃ}の{面接試験|めんせつしけん}に[[パス]]した。',
              noteVi: 'Đúng: 面接試験にパスした = đã vượt qua vòng phỏng vấn.',
            },
            {
              key: 'b',
              text: '{電車|でんしゃ}は{長|なが}いトンネルを[[パス]]した。',
              noteVi: 'Sai: Tàu đi qua đường hầm phải dùng 「通過（つうか）した」 hoặc 「抜けた」.',
            },
            {
              key: 'c',
              text: '{目的地|もくてきち}を[[パス]]して{行|い}き{過|す}ぎてしまった。',
              noteVi: 'Sai: Đi lố qua điểm đến phải dùng 「通り過ぎてしまった」.',
            },
            {
              key: 'd',
              text: 'フリーチケットでいろいろな{電車|でんしゃ}を[[パス]]した。',
              noteVi: 'Sai: Đi nhiều tuyến tàu bằng vé trọn gói dùng 「利用した」 hoặc 「乗った」.',
            },
          ],
        },
        {
          id: 'mimi-u09-4-3',
          number: 3,
          targetWord: 'リハビリ',
          prompt: '「リハビリ」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Để tái hòa nhập xã hội (trở lại cuộc sống bình thường), cần phải phục hồi chức năng một thời gian.',
          correctKey: 'd',
          grammarPoint: 'リハビリ（リハビリテーション）: phục hồi chức năng (sau bệnh tật/chấn thương)',
          explanationVi:
            '「リハビリ」 là viết tắt của 「リハビリテーション」 (rehabilitation) — quá trình tập luyện phục hồi chức năng thể chất/tinh thần sau chấn thương, bệnh nặng để trở lại đời sống xã hội. Không dùng cho việc ôn thi đại học (câu a), không dùng dạng ngoại động từ 「老人をリハビリする」 (câu b: bệnh nhân tự tập リハビリをする, không nói 老人をリハビリする), và không dùng cho sửa xe đạp (修理した ở câu c).',
          options: [
            {
              key: 'a',
              text: '[[リハビリ]]に{熱中|ねっちゅう}して{大学|だいがく}に{合格|ごうかく}した。',
              noteVi: 'Sai: Ôn thi đại học là 「受験勉強」, không phải リハビリ.',
            },
            {
              key: 'b',
              text: '{老人|ろうじん}を[[リハビリ]]するのが{介護|かいご}の{仕事|しごと}だ。',
              noteVi: 'Sai: Không dùng dạng 「〜をリハビリする」 (vả lại 介護 là chăm sóc sinh hoạt, còn phục hồi chức năng là リハビリを手伝う/指導する).',
            },
            {
              key: 'c',
              text: '{自転車|じてんしゃ}が{壊|こわ}れたので、{自分|じぶん}で[[リハビリ]]した。',
              noteVi: 'Sai: Sửa chữa đồ vật hỏng dùng 「修理（しゅうり）した」.',
            },
            {
              key: 'd',
              text: '{社会復帰|しゃかいふっき}するには、しばらく[[リハビリ]]が{必要|ひつよう}だ。',
              noteVi: 'Đúng: 社会復帰するにはリハビリが必要だ = cần phục hồi chức năng để trở lại cuộc sống bình thường.',
            },
          ],
        },
        {
          id: 'mimi-u09-4-4',
          number: 4,
          targetWord: 'オーバー',
          prompt: '「オーバー」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Cô ấy lúc nào cũng có cách nói chuyện cường điệu (phóng đại).',
          correctKey: 'c',
          grammarPoint: 'オーバーな: cường điệu, nói quá, làm quá lên',
          explanationVi:
            '「オーバー」 có 2 cách dùng chính: (1) Tính từ đuôi な 「オーバーな」 = phóng đại, làm quá lên (オーバーな話し方, オーバーな表現); (2) Động từ 「〜をオーバーする」 = vượt quá định mức/giới hạn. Câu a và d sai cấu trúc ngữ pháp (phải là 制限速度をオーバーして運転した và 100ミリをオーバーした, không dùng オーバーに / オーバーになった). Câu b sai nghĩa (cuộc sống xa hoa là ぜいたくな生活).',
          options: [
            {
              key: 'a',
              text: '{制限速度|せいげんそくど}を[[オーバー]]に{運転|うんてん}した。',
              noteVi: 'Sai ngữ pháp: Phải dùng động từ 「制限速度をオーバーして運転した」.',
            },
            {
              key: 'b',
              text: '{彼|かれ}は[[オーバー]]な{生活|せいかつ}を{送|おく}っている。',
              noteVi: 'Sai nghĩa: Sống xa hoa/phung phí dùng 「ぜいたくな生活」 hoặc 「派手な生活」.',
            },
            {
              key: 'c',
              text: '{彼女|かのじょ}はいつも[[オーバー]]な{話|はな}し{方|かた}をする。',
              noteVi: 'Đúng: オーバーな話し方 = cách nói chuyện cường điệu, phóng đại.',
            },
            {
              key: 'd',
              text: '1{時間|じかん}に{降|ふ}った{雨|あめ}の{量|りょう}が100ミリを[[オーバー]]になった。',
              noteVi: 'Sai ngữ pháp: Có trợ từ を thì phải đi với 「オーバーした」, không nói 「をオーバーになった」.',
            },
          ],
        },
        {
          id: 'mimi-u09-4-5',
          number: 5,
          targetWord: 'プレッシャー',
          prompt: '「プレッシャー」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Đây là một công việc rất đáng làm (nhiều ý nghĩa), nhưng áp lực cũng rất lớn.',
          correctKey: 'c',
          grammarPoint: 'プレッシャー（が大きい / を感じる / をかける）: áp lực tâm lý',
          explanationVi:
            '「プレッシャー」 (pressure) trong tiếng Nhật chỉ **áp lực về mặt tâm lý, tinh thần** (プレッシャーが大きい, プレッシャーを感じる). KHÔNG dùng cho áp suất/lực ép vật lý như máy ép kim loại (プレスする ở câu a) hay sức nặng tuyết đè sập nhà (重み/圧力 ở câu b), và không dùng thay cho "ảnh hưởng tích cực" (影響 ở câu d).',
          options: [
            {
              key: 'a',
              text: '{機械|きかい}で{金属|きんぞく}を[[プレッシャー]]して{形|かたち}を{作|つく}る。',
              noteVi: 'Sai: Ép kim loại bằng máy dùng 「プレスして」 (press).',
            },
            {
              key: 'b',
              text: '{屋根|やね}に{積|つ}もった{雪|ゆき}の[[プレッシャー]]で{家|いえ}がつぶれた。',
              noteVi: 'Sai: Sức nặng vật lý của tuyết dùng 「重み（おもみ）」 hoặc 「重さ」.',
            },
            {
              key: 'c',
              text: 'やりがいのある{仕事|しごと}だが、[[プレッシャー]]も{大|おお}きい。',
              noteVi: 'Đúng: プレッシャーも大きい = áp lực tâm lý trong công việc cũng lớn.',
            },
            {
              key: 'd',
              text: '{教師|きょうし}をしている{親|おや}の[[プレッシャー]]で{私|わたし}も{教師|きょうし}になれた。',
              noteVi: 'Sai: Nhờ ảnh hưởng từ cha mẹ nên mới trở thành giáo viên phải dùng 「影響（えいきょう）で」.',
            },
          ],
        },
      ],
    },
  ],
};
