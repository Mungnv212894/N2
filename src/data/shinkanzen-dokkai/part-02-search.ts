import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart02Search: ReadingUnit = {
  id: 'shinkanzen-dokkai-p2-search',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}2{部|ぶ} 2. {情報|じょうほう}を{探|さが}し{出|だ}す — {部分的|ぶぶんてき}な{内容|ないよう}を{尋|たず}ねる{問|と}い',
  titleVi: 'Phần 2 · Mục 2: Tìm kiếm thông tin (Quảng cáo, Thông báo, Hướng dẫn, Bảng biểu)',
  subtitle: 'Trọn bộ 16 bài đọc thực tế (例題20–27 & 練習45–52) phủ đủ 4 dạng bài: Quảng cáo, Thông báo, Hướng dẫn sử dụng và Bảng biểu',
  sourcePages: 'Sách tr. 75 & 86–119 (PDF tr. 82 & 93–126)',
  introNoteJp:
    '{広告|こうこく}、お{知|し}らせ、{説明|せつめい}{書|が}き、{表|ひょう}・リストから{必要|ひつよう}な{情報|じょうほう}を{探|さが}す。まず{問|と}いと{選択肢|せんたくし}を{読|よ}んでキーワードを{決|き}め、タイトル・{見出|みだ}し・{太|ふと}い{字|じ}・{小|ちい}さい{字|じ}（{注意書|ちゅういが}き）・{矢印|やじるし}や{番号|ばんごう}に{注目|ちゅうもく}して{正解|せいかい}を{探|さが}そう。',
  introNoteVi:
    'Với dạng bài tìm kiếm thông tin (情報検索), tuyệt đối KHÔNG đọc tuần tự từ đầu đến cuối. Hãy áp dụng 3 bước: (1) Đọc câu hỏi & 4 đáp án để xác định từ khóa cần tìm (khi nào? bao nhiêu tiền? cần mang gì?); (2) Quét nhanh các điểm nổi bật (tiêu đề, chữ to/đậm, chữ nhỏ dấu * ghi điều kiện ngoại lệ, bảng biểu); (3) Đối chiếu điều kiện thật kỹ để loại đáp án bẫy.',
  passages: [
    // =========================================================================
    // 1. 広告 (QUẢNG CÁO)
    // =========================================================================
    {
      id: 'dokkai-p2-s2-ex20',
      badge: '例題 20 · 広告',
      titleVi: 'Phiếu giảm giá mùa xuân (春の割引クーポン)',
      strategyTipJp:
        '{大|おお}きい{字|じ}・{太|ふと}い{字|じ}で{期間|きかん}・{価格|かかく}・{商品|しょうひん}を{見|み}て、{小|ちい}さい{字|じ}（＊）の{大事|だいじ}な{注意|ちゅうい}（{枚数制限|まいすうせいげん}・{時間帯|じかんたい}）を{必|かなら}ず{確認|かくにん}する。',
      strategyTipVi:
        'Xem chữ to/đậm để nắm thời hạn và giá khuyến mãi, sau đó kiểm tra thật kỹ phần chữ nhỏ có dấu ＊ (giới hạn số suất/phiếu và khung giờ không áp dụng).',
      keywordsJp: ['{有効期限|ゆうこうきげん}', '{割引|わりびき}クーポン', '1{枚|まい}で2セットまで', 'モーニングタイム{以外|いがい}'],
      themeVi: 'Điều kiện sử dụng phiếu giảm giá combo bánh mì kẹp thịt, khoai tây chiên và nước uống',
      paragraphs: [
        {
          id: 'p2s2-ex20-p1',
          sentences: [
            {
              id: 'p2s2-ex20-p1-s1',
              jp: '{有効期限|ゆうこうきげん}：3/5（{金|きん}）10:30〜4/1（{木|もく}） ／ {春|はる}の{割引|わりびき}クーポン',
              vi: 'Thời hạn sử dụng: Từ 10:30 thứ Sáu 5/3 đến thứ Năm 1/4 / Phiếu giảm giá mùa xuân.',
              roleTag: 'Thời hạn & Tiêu đề',
            },
            {
              id: 'p2s2-ex20-p1-s2',
              jp: 'クーポン{価格|かかく}：¥490（{通常価格|つうじょうかかく} ¥540） ／ ハンバーガー＋フライドポテトS＋ドリンクM',
              vi: 'Giá dùng coupon: 490 yên (Giá thường: 540 yên) / Hamburger + Khoai tây chiên cỡ S + Đồ uống cỡ M.',
              roleTag: 'Giá & Combo',
            },
          ],
        },
        {
          id: 'p2s2-ex20-p2',
          sentences: [
            {
              id: 'p2s2-ex20-p2-s1',
              jp: '＊1{回限|かいかぎ}り、1{枚|まい}で2セットまでご{利用|りよう}いただけます。',
              vi: '* Chỉ dùng 1 lần, 1 phiếu áp dụng tối đa cho 2 suất.',
              roleTag: 'Điều kiện số lượng',
            },
            {
              id: 'p2s2-ex20-p2-s2',
              jp: '＊ドリンクは、セットドリンクからお{選|えら}びいただけます。',
              vi: '* Đồ uống có thể chọn từ danh sách đồ uống đi kèm suất.',
            },
            {
              id: 'p2s2-ex20-p2-s3',
              jp: '＊モーニングタイム（10:30まで）{以外|いがい}でご{利用|りよう}ください。',
              vi: '* Vui lòng sử dụng ngoài khung giờ buổi sáng (trước 10:30).',
              roleTag: 'Điều kiện khung giờ',
            },
            {
              id: 'p2s2-ex20-p2-s4',
              jp: '＊{表記|ひょうき}しているサイズのみ{有効|ゆうこう}です。＊クーポンは{切|き}り{取|と}ってご{利用|りよう}ください。ご{注文|ちゅうもん}はこちらのクーポン{番号|ばんごう}で：35',
              vi: '* Chỉ có hiệu lực với kích cỡ được ghi. * Vui lòng cắt rời phiếu để sử dụng. Đặt hàng theo mã coupon: 35.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '有効期限',
          contentJp: '3/5（{金|きん}）10:30〜4/1（{木|もく}）',
          contentVi: 'Chỉ có hiệu lực từ 5/3 đến hết 1/4.',
          accent: 'neutral',
        },
        {
          label: '枚数・セット制限',
          contentJp: '1{枚|まい}で2セットまでご{利用|りよう}いただけます。',
          contentVi: '1 phiếu tối đa chỉ mua được 2 suất (không được 3 suất).',
          accent: 'contrast',
        },
        {
          label: '時間帯の制限',
          contentJp: 'モーニングタイム（10:30まで）{以外|いがい}でご{利用|りよう}ください。',
          contentVi: 'Không dùng được trước 10:30 sáng (ví dụ 9:00 sáng bị loại).',
          accent: 'main',
        },
      ],
      summaryJp:
        '3{月|がつ}5{日|にち}〜4{月|がつ}1{日|にち}の{間|あいだ}、10:30{以降|いこう}に1{枚|まい}で2セットまで490{円|えん}で{購入|こうにゅう}できる{割引|わりびき}クーポン。',
      summaryVi:
        'Phiếu giảm giá áp dụng từ 5/3 đến 1/4, ngoài khung giờ sáng (sau 10:30), mỗi phiếu mua tối đa 2 suất với giá 490 yên.',
      readingTipsVi: [
        'Luôn kiểm tra đủ 3 điều kiện khi gặp phiếu giảm giá: Ngày (有効期限) + Giờ (時間帯) + Số lượng (〜まで).',
        'Chữ nhỏ có dấu ＊ hoặc ※ luôn chứa điều kiện gài bẫy quan trọng nhất.',
      ],
      vocabNotes: [
        { term: '有効期限', reading: 'ゆうこうきげん', type: 'vocab', meaningVi: 'thời hạn hiệu lực' },
        { term: '割引', reading: 'わりびき', type: 'vocab', meaningVi: 'giảm giá, chiết khấu' },
        { term: '通常価格', reading: 'つうじょうかかく', type: 'vocab', meaningVi: 'giá thông thường' },
        { term: '〜限り', reading: '〜かぎり', type: 'grammar', meaningVi: 'giới hạn trong ~ (1回限り = chỉ 1 lần)' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex20-q1',
          number: 1,
          promptJp: 'このクーポンを1{枚|まい}{持|も}っている。{使|つか}い{方|かた}として{正|ただ}しいものはどれか。',
          promptVi: 'Bạn đang có 1 phiếu giảm giá này. Cách sử dụng nào sau đây là đúng?',
          correctKey: '3',
          evidenceSentenceIds: ['p2s2-ex20-p1-s1', 'p2s2-ex20-p2-s1', 'p2s2-ex20-p2-s3'],
          explanationVi:
            'Điều kiện hợp lệ là: trong thời hạn 5/3–1/4, sau 10:30 sáng, và tối đa 2 suất/phiếu. Ngày 27/3 lúc 3 giờ chiều đặt 2 suất (đáp án 3) thỏa mãn tất cả điều kiện.',
          options: [
            {
              key: '1',
              text: '3{月|がつ}31{日|にち}{午前|ごぜん}9{時|じ}にこのセットを2つ{注文|ちゅうもん}する。',
              meaningVi: 'Đặt 2 suất này vào 9 giờ sáng ngày 31/3.',
              noteVi: 'Sai: 9 giờ sáng nằm trong khung giờ buổi sáng (モーニングタイム 10:30まで) nên không dùng được.',
            },
            {
              key: '2',
              text: '4{月|がつ}10{日|にち}{午後|ごご}6{時|じ}にこのセットを2つ{注文|ちゅうもん}する。',
              meaningVi: 'Đặt 2 suất này vào 6 giờ tối ngày 10/4.',
              noteVi: 'Sai: Đã quá hạn sử dụng (chỉ dùng được đến 1/4).',
            },
            {
              key: '3',
              text: '3{月|がつ}27{日|にち}{午後|ごご}3{時|じ}にこのセットを2つ{注文|ちゅうもん}する。',
              meaningVi: 'Đặt 2 suất này vào 3 giờ chiều ngày 27/3.',
              noteVi: 'Đúng: Trong hạn (5/3–1/4), sau 10:30 sáng và không vượt quá 2 suất.',
            },
            {
              key: '4',
              text: '3{月|がつ}5{日|にち}{午前|ごぜん}10{時半|じはん}にこのセットを3つ{注文|ちゅうもん}する。',
              meaningVi: 'Đặt 3 suất này vào 10 giờ 30 sáng ngày 5/3.',
              noteVi: 'Sai: 1 phiếu chỉ dùng được tối đa cho 2 suất (1枚で2セットまで).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-ex21',
      badge: '例題 21 · 広告',
      titleVi: 'Tuyển học viên lớp bóng đá thiếu nhi (キッズスクール生徒募集)',
      strategyTipJp:
        '「{入会|にゅうかい}」と「{無料体験会|むりょうたいけんかい}」の2つの{情報|じょうほう}が{並|なら}んでいる。{問|と}いのキーワード「{入会|にゅうかい}」に{合|あ}わせて、{締|し}め{切|き}りや{申|もう}し{込|こ}み{方法|ほうほう}を{混同|こんどう}しないこと。',
      strategyTipVi:
        'Tờ rơi có 2 phần dễ gây nhầm lẫn: đăng ký nhập học chính thức (入会) và buổi học thử miễn phí (無料体験会). Câu hỏi hỏi về 「入会」 nên không được lấy hạn chót 12/5 của buổi học thử.',
      keywordsJp: ['{生徒募集|せいとぼしゅう}', '{入会希望|にゅうかいきぼう}', '{前日|ぜんじつ}までに', '{無料体験会|むりょうたいけんかい}'],
      themeVi: 'Tờ rơi tuyển sinh lớp bóng đá trẻ em 3–5 tuổi của Câu lạc bộ bóng đá Miyamori',
      paragraphs: [
        {
          id: 'p2s2-ex21-p1',
          sentences: [
            {
              id: 'p2s2-ex21-p1-s1',
              jp: 'キッズスクール {生徒募集|せいとぼしゅう}！ サッカーで、{楽|たの}しく{全身運動|ぜんしんうんどう}ができる！ {集団生活|しゅうだんせいかつ}に{慣|な}れる！ {友達|ともだち}をたくさんつくろう！',
              vi: 'Tuyển học viên Lớp thiếu nhi! Chơi bóng đá giúp vận động toàn thân vui vẻ! Làm quen với sinh hoạt tập thể! Hãy kết thật nhiều bạn mới!',
              roleTag: 'Tiêu đề quảng cáo',
            },
            {
              id: 'p2s2-ex21-p1-s2',
              jp: '{曜日|ようび}：{毎週水曜日|まいしゅうすいようび} ／ {時間|じかん}：15:00〜16:00 ／ {対象|たいしょう}：3{歳|さい}〜5{歳|さい}の{男女|だんじょ} ／ {場所|ばしょ}：{森山公園内|もりやまこうえんない}グラウンド ／ {定員|ていいん}：40{名|めい} ／ {月謝|げっしゃ}：4,000{円|えん} ／ {持参|じさん}するもの：{運動靴|うんどうぐつ}',
              vi: 'Ngày học: Thứ Tư hàng tuần / Giờ: 15:00–16:00 / Đối tượng: Bé trai & gái 3–5 tuổi / Địa điểm: Sân vận động trong công viên Moriyama / Sĩ số: 40 em / Học phí: 4.000 yên/tháng / Đồ mang theo: Giày thể thao.',
              roleTag: 'Thông tin lớp học',
            },
            {
              id: 'p2s2-ex21-p1-s3',
              jp: '・いつからでもご{入会|にゅうかい}いただけます。（{月途中|つきとちゅう}からのご{入会|にゅうかい}につきましては、{参加回数|さんかかいすう}に{応|おう}じて{月謝|げっしゃ}をお{支払|しはら}いいただきます。）',
              vi: '・Có thể nhập học bất cứ lúc nào. (Nếu nhập học giữa tháng, học phí sẽ đóng theo số buổi tham gia.)',
            },
            {
              id: 'p2s2-ex21-p1-s4',
              jp: '・{入会希望|にゅうかいきぼう}の{方|かた}は、{前日|ぜんじつ}までに{以下|いか}お{申|もう}し{込|こ}み{先|さき}にご{連絡|れんらく}ください。',
              vi: '・Người có nguyện vọng nhập học vui lòng liên hệ đến nơi đăng ký dưới đây chậm nhất vào ngày hôm trước.',
              roleTag: 'Cách thức nhập học',
            },
          ],
        },
        {
          id: 'p2s2-ex21-p2',
          sentences: [
            {
              id: 'p2s2-ex21-p2-s1',
              jp: '{尚|なお}、{無料体験会|むりょうたいけんかい}もございます。ご{興味|きょうみ}のある{方|かた}は、{是非|ぜひ}お{気軽|きがる}にご{参加|さんか}ください。',
              vi: 'Ngoài ra, chúng tôi cũng có buổi trải nghiệm miễn phí. Quý phụ huynh quan tâm xin đừng ngần ngại tham gia.',
              roleTag: 'Buổi học thử (Thông tin phụ)',
            },
            {
              id: 'p2s2-ex21-p2-s2',
              jp: '{開催日時|かいさいにちじ}：5{月|がつ}15{日|にち}（{土|ど}）・16{日|にち}（{日|にち}）10:00〜11:00（＊ご{都合|つごう}の{良|よ}い{日|ひ}をお{選|えら}びください） ／ {対象|たいしょう}：3{歳|さい}〜5{歳|さい}の{男女|だんじょ} ／ {場所|ばしょ}：{森山公園内|もりやまこうえんない}グラウンド ／ {定員|ていいん}：10{名|めい} ／ {申|もう}し{込|こ}み{締|し}め{切|き}り：5{月|がつ}12{日|にち}',
              vi: 'Thời gian tổ chức: Thứ Bảy 15/5 & Chủ Nhật 16/5, 10:00–11:00 (* chọn ngày thuận tiện) / Đối tượng: Bé 3–5 tuổi / Địa điểm: Sân công viên Moriyama / Số lượng: 10 em / Hạn đăng ký: 12/5.',
            },
            {
              id: 'p2s2-ex21-p2-s3',
              jp: '{申|もう}し{込|こ}み・お{問|と}い{合|あ}わせ：ミヤモリサッカークラブ Tel: 000-0000-0000',
              vi: 'Đăng ký & Liên hệ: Câu lạc bộ bóng đá Miyamori — ĐT: 000-0000-0000.',
              roleTag: 'Nơi đăng ký',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '入会手続き（本題）',
          contentJp: 'いつからでも{入会可|にゅうかいか}。{前日|ぜんじつ}までに「ミヤモリサッカークラブ（Tel）」へ{連絡|れんらく}。',
          contentVi: 'Nhập học bất kỳ lúc nào; gọi điện cho CLB Miyamori chậm nhất 1 ngày trước ngày muốn nhập học.',
          accent: 'main',
        },
        {
          label: '無料体験会（ひっかけ）',
          contentJp: '{開催|かいさい}：5/15・16、{締|し}め{切|き}り：5{月|がつ}12{日|にち}。',
          contentVi: 'Hạn 12/5 chỉ dành cho buổi học thử miễn phí, KHÔNG phải hạn nhập học.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        'ミヤモリサッカークラブのキッズスクールはいつからでも{入会|にゅうかい}でき、{希望日|きぼうび}の{前日|ぜんじつ}までにクラブへ{電話|でんわ}して{申|もう}し{込|こ}む。',
      summaryVi:
        'Lớp bóng đá trẻ em CLB Miyamori cho phép nhập học bất cứ lúc nào; phụ huynh chỉ cần gọi điện cho CLB chậm nhất vào ngày trước hôm muốn nhập học.',
      readingTipsVi: [
        'Bố cục quảng cáo tuyển sinh (募集広告) thường liệt kê theo mục: 対象 (đối tượng), 場所 (địa điểm), 定員 (sĩ số), 月謝 (học phí), 申し込み締め切り (hạn chót), 連絡先 (liên hệ).',
        'Khi văn bản có 2 sự kiện (chính thức vs học thử), hãy khoanh rõ phần nào tương ứng với câu hỏi để tránh bẫy trộn thông tin.',
      ],
      vocabNotes: [
        { term: '募集', reading: 'ぼしゅう', type: 'vocab', meaningVi: 'tuyển sinh, tuyển dụng, chiêu mộ' },
        { term: '月謝', reading: 'げっしゃ', type: 'vocab', meaningVi: 'học phí hàng tháng' },
        { term: '開催', reading: 'かいさい', type: 'vocab', meaningVi: 'tổ chức (sự kiện)' },
        { term: '〜に応じて', reading: '〜におうじて', type: 'grammar', meaningVi: 'tùy theo ~, tương ứng với ~' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex21-q1',
          number: 1,
          promptJp: 'サッカースクールに{子供|こども}を{入会|にゅうかい}させたい。どうすればいいか。',
          promptVi: 'Muốn cho con nhập học lớp bóng đá thì phải làm thế nào?',
          correctKey: '2',
          evidenceSentenceIds: ['p2s2-ex21-p1-s4', 'p2s2-ex21-p2-s3'],
          explanationVi:
            'Tờ rơi ghi rõ 「入会希望の方は、前日までに以下お申し込み先にご連絡ください」 và nơi đăng ký là 「ミヤモリサッカークラブ Tel: 000-0000-0000」. Do đó đáp án 2 là chính xác.',
          options: [
            {
              key: '1',
              text: '{水曜日|すいようび}、15{時|じ}に{森山公園|もりやまこうえん}のグラウンドに{行|い}って{申|もう}し{込|こ}む。',
              meaningVi: 'Đến sân công viên Moriyama lúc 15 giờ thứ Tư để đăng ký.',
              noteVi: 'Sai: Không phải đến sân vào thứ Tư để đăng ký, mà phải liên hệ trước ngày hôm đó.',
            },
            {
              key: '2',
              text: '{入会希望日|にゅうかいきぼうび}の{前日|ぜんじつ}までにミヤモリサッカークラブに{電話|でんわ}して{申|もう}し{込|こ}む。',
              meaningVi: 'Gọi điện cho CLB bóng đá Miyamori để đăng ký chậm nhất vào ngày trước ngày muốn nhập học.',
              noteVi: 'Đúng: Khớp chính xác hướng dẫn nhập học và số điện thoại liên hệ.',
            },
            {
              key: '3',
              text: '5{月|がつ}12{日|にち}までにミヤモリサッカークラブに{電話|でんわ}して{申|もう}し{込|こ}む。',
              meaningVi: 'Gọi điện cho CLB bóng đá Miyamori để đăng ký trước ngày 12/5.',
              noteVi: 'Sai (bẫy): Ngày 12/5 là hạn đăng ký buổi học thử miễn phí (無料体験会).',
            },
            {
              key: '4',
              text: '{入会希望日|にゅうかいきぼうび}の{前日|ぜんじつ}までに{森山公園|もりやまこうえん}のグラウンドに{行|い}って{申|もう}し{込|こ}む。',
              meaningVi: 'Đến sân công viên Moriyama để đăng ký chậm nhất vào ngày trước ngày muốn nhập học.',
              noteVi: 'Sai: Không đăng ký trực tiếp tại sân vận động.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr45',
      badge: '練習 45 · 広告',
      titleVi: 'Khuyến mãi tặng phiếu mua hàng nửa giá (半額金券セール)',
      strategyTipJp:
        '「{半額金券|はんがくきんけん}セール」という{見出|みだ}しだけで「パンが{半額|はんがく}になる」と{早合点|はやがてん}せず、＊の{説明|せつめい}と{下部|かぶ}の「{尚|なお}、{有効期限|ゆうこうきげん}は〜」を{必|かなら}ず{読|よ}む。',
      strategyTipVi:
        'Đừng nhìn tiêu đề 「半額金券セール」 mà vội hiểu là bánh mì giảm giá một nửa! Phải đọc dòng giải thích dấu ＊ (tặng voucher trị giá bằng nửa số tiền mua) và dòng chữ nhỏ 「尚、金券の有効期限は4月30日です」.',
      keywordsJp: ['3/15', '{半額金券|はんがくきんけん}セール', '{次回以降|じかいいこう}', '{有効期限|ゆうこうきげん}'],
      themeVi: 'Tờ rơi kỷ niệm 1 năm tiệm bánh Boulangerie Itou tặng voucher trị giá 50% hóa đơn mua hàng ngày 15/3',
      paragraphs: [
        {
          id: 'p2s2-pr45-p1',
          sentences: [
            {
              id: 'p2s2-pr45-p1-s1',
              jp: '1{周年|しゅうねん}{感謝|かんしゃ}セール ／ 3/15（{月|げつ}） {半額金券|はんがくきんけん}セール',
              vi: 'Khuyến mãi tri ân kỷ niệm 1 năm / Thứ Hai 15/3: Chương trình tặng phiếu tiền mặt nửa giá.',
              roleTag: 'Tiêu đề & Ngày',
            },
            {
              id: 'p2s2-pr45-p1-s2',
              jp: '＊お{買|か}い{上|あ}げいただいた{金額|きんがく}の{半分|はんぶん}の{額|がく}の{金券|きんけん}を{差|さ}し{上|あ}げます。{次回以降|じかいいこう}お{使|つか}いになれます。',
              vi: '* Chúng tôi sẽ tặng quý khách phiếu mua hàng có giá trị bằng một nửa số tiền quý khách đã thanh toán. Quý khách có thể sử dụng từ lần mua tiếp theo trở đi.',
              roleTag: 'Nội dung khuyến mãi',
            },
          ],
        },
        {
          id: 'p2s2-pr45-p2',
          sentences: [
            {
              id: 'p2s2-pr45-p2-s1',
              jp: 'いつもご{来店|らいてん}いただき{誠|まこと}にありがとうございます。{皆様|みなさま}のおかげで、{無事|ぶじ}1{周年|しゅうねん}を{迎|むか}えることができました。',
              vi: 'Xin chân thành cảm ơn quý khách đã luôn ghé thăm cửa hàng. Nhờ có quý vị mà chúng tôi đã thuận lợi đón kỷ niệm 1 năm thành lập.',
              roleTag: 'Lời cảm ơn',
            },
            {
              id: 'p2s2-pr45-p2-s2',
              jp: 'これからもおいしいパンを{食|た}べていただけるよう、スタッフ{一同|いちどう}{全力|ぜんりょく}をあげてがんばりますのでこれからもご{来店|らいてん}くださいませ。',
              vi: 'Toàn thể nhân viên sẽ tiếp tục cố gắng hết sức để quý khách luôn được thưởng thức những chiếc bánh mì ngon, rất mong quý khách tiếp tục ghé tiệm.',
            },
            {
              id: 'p2s2-pr45-p2-s3',
              jp: '{尚|なお}、{金券|きんけん}の{有効期限|ゆうこうきげん}は4{月|がつ}30{日|にち}です。ブーランジュリ イトウ Tel. 03-329-6521',
              vi: 'Ngoài ra, hạn sử dụng của phiếu mua hàng là ngày 30 tháng 4. Tiệm bánh Boulangerie Itou — ĐT: 03-329-6521.',
              roleTag: 'Hạn sử dụng phiếu',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '開催日・内容',
          contentJp: '3/15（{月|げつ}）に{買|か}うと、{購入金額|こうにゅうきんがく}の{半分|はんぶん}の{金券|きんけん}がもらえる（{値段|ねだん}が{半額|はんがく}になるわけではない）。',
          contentVi: 'Mua bánh ngày 15/3 được tặng voucher trị giá 50% hóa đơn (bánh KHÔNG giảm giá trực tiếp 50%).',
          accent: 'main',
        },
        {
          label: '有効期限（小さい字）',
          contentJp: '{尚|なお}、{金券|きんけん}の{有効期限|ゆうこうきげん}は4{月|がつ}30{日|にち}です。',
          contentVi: 'Voucher dùng được từ lần sau đến hết ngày 30/4.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '3{月|がつ}15{日|にち}にパンを{買|か}うと、{支払|しはら}った{金額|きんがく}の{半額分|はんがくぶん}の{金券|きんけん}がもらえ、その{金券|きんけん}は{次回以降|じかいいこう}4{月|がつ}30{日|にち}まで{使|つか}える。',
      summaryVi:
        'Mua bánh mì vào ngày 15/3 sẽ được tặng phiếu mua hàng trị giá nửa số tiền đã mua, và phiếu này dùng được từ lần sau đến hết ngày 30/4.',
      readingTipsVi: [
        'Cẩn thận nghĩa của từ 「金券 (きんけん)」: phiếu tiền mặt / voucher, khác với 「半額セール」 (giảm giá 50% trực tiếp).',
        'Dòng chữ nhỏ bắt đầu bằng 「尚、〜」 gần tên cửa hàng thường giấu thời hạn sử dụng để loại đáp án "dùng lúc nào cũng được".',
      ],
      vocabNotes: [
        { term: '半額', reading: 'はんがく', type: 'vocab', meaningVi: 'nửa giá, giảm 50%' },
        { term: '金券', reading: 'きんけん', type: 'vocab', meaningVi: 'phiếu tiền mặt, voucher mua hàng' },
        { term: '〜周年', reading: '〜しゅうねん', type: 'vocab', meaningVi: 'kỷ niệm ~ năm thành lập' },
        { term: '次回以降', reading: 'じかいいこう', type: 'vocab', meaningVi: 'từ lần tiếp theo trở đi' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr45-q1',
          number: 1,
          promptJp: '「{半額金券|はんがくきんけん}セール」の{広告|こうこく}を{見|み}た。「{半額金券|はんがくきんけん}セール」とはどのようなものか。',
          promptVi: 'Bạn đã xem quảng cáo "Khuyến mãi phiếu tiền mặt nửa giá". Chương trình này có nội dung như thế nào?',
          correctKey: '4',
          evidenceSentenceIds: ['p2s2-pr45-p1-s1', 'p2s2-pr45-p1-s2', 'p2s2-pr45-p2-s3'],
          explanationVi:
            'Vào ngày 15/3, khách mua hàng sẽ nhận được voucher trị giá bằng một nửa số tiền đã mua (お買い上げいただいた金額の半分の額の金券を差し上げます), và voucher có hạn dùng đến 30/4 (有効期限は4月30日です). Đáp án 4 là chính xác.',
          options: [
            {
              key: '1',
              text: '3{月|がつ}15{日|にち}に、パンの{値段|ねだん}が{半額|はんがく}になる。',
              meaningVi: 'Vào ngày 15/3, giá bánh mì sẽ được giảm một nửa.',
              noteVi: 'Sai: Giá bánh mì không giảm một nửa mà là tặng voucher nửa giá.',
            },
            {
              key: '2',
              text: '3{月|がつ}15{日|にち}から4{月|がつ}30{日|にち}まで、パンの{値段|ねだん}が{半額|はんがく}になる。',
              meaningVi: 'Từ 15/3 đến 30/4, giá bánh mì sẽ được giảm một nửa.',
              noteVi: 'Sai: Giá bánh không giảm một nửa và 30/4 là hạn sử dụng của voucher.',
            },
            {
              key: '3',
              text: '3{月|がつ}15{日|にち}にパンを{買|か}うと、{半額分|はんがくぶん}の{金券|きんけん}がもらえる。その{金券|きんけん}はいつでも{使|つか}える。',
              meaningVi: 'Mua bánh ngày 15/3 sẽ được tặng voucher nửa giá. Voucher đó dùng lúc nào cũng được.',
              noteVi: 'Sai: Voucher có hạn sử dụng đến 30/4 chứ không phải dùng lúc nào cũng được.',
            },
            {
              key: '4',
              text: '3{月|がつ}15{日|にち}にパンを{買|か}うと、{半額分|はんがくぶん}の{金券|きんけん}がもらえる。その{金券|きんけん}は4{月|がつ}30{日|にち}まで{使|つか}える。',
              meaningVi: 'Mua bánh ngày 15/3 sẽ được tặng voucher nửa giá. Voucher đó dùng được đến ngày 30/4.',
              noteVi: 'Đúng: Đầy đủ cả 3 thông tin (ngày 15/3, tặng voucher 50%, hạn dùng 30/4).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr46',
      badge: '練習 46 · 広告',
      titleVi: 'Gói tập thử 7 ngày tại Smart Fitness Club (トライアル7日間)',
      strategyTipJp:
        '{選択肢|せんたくし}のキーワード「{予約|よやく}」「いつから{始|はじ}める」に{注目|ちゅうもく}し、{予約期限|よやくきげん}（{前日|ぜんじつ}まで）と{実施期間|じっしきかん}（10{月|がつ}11{日|にち}〜20{日|にち}の{中|なか}で7{日間|かかん}）を{計算|けいさん}する。',
      strategyTipVi:
        'Kiểm tra 2 điều kiện cốt lõi: (1) Phải đặt trước chậm nhất 1 ngày (前日まで), và (2) Chọn đủ 7 ngày nằm trong khoảng 11/10 đến 20/10 (nếu bắt đầu ngày 15/10 thì đến 20/10 chỉ mới có 6 ngày!).',
      keywordsJp: ['{事前|じぜん}のご{予約|よやく}', '{前日|ぜんじつ}までに', '10{月|がつ}11{日|にち}〜20{日|にち}', '7{日間|かかん}'],
      themeVi: 'Quảng cáo gói tập thử 7 ngày trị giá 2.000 yên trong dịp mùa thu thể thao tại Smart Fitness Club',
      paragraphs: [
        {
          id: 'p2s2-pr46-p1',
          sentences: [
            {
              id: 'p2s2-pr46-p1-s1',
              jp: 'スマート・フィットネスクラブ ／ スポーツの{秋|あき} トライアル7{日間|かかん} {初|はじ}めての{方|かた}でも{安心|あんしん}！ {是非|ぜひ}お{試|ため}しください！（{施設見学|しせつけんがく} {随時|ずいじ}{受|う}け{付|つ}け{中|ちゅう}！）',
              vi: 'Smart Fitness Club / Mùa thu thể thao — Gói tập thử 7 ngày, người mới cũng hoàn toàn yên tâm! Hãy thử ngay! (Tiếp nhận tham quan cơ sở bất cứ lúc nào!)',
              roleTag: 'Tiêu đề',
            },
            {
              id: 'p2s2-pr46-p1-s2',
              jp: 'たっぷり7{日間|かかん} お{試|ため}し{体験|たいけん}：{事前|じぜん}のご{予約|よやく}が{必要|ひつよう}です。（＊ご{体験初日|たいけんしょにち}はクラブ{指定|してい}の{運動|うんどう}メニューでの{体験|たいけん}となります。）',
              vi: 'Trải nghiệm trọn vẹn 7 ngày: Cần đặt trước. (* Ngày đầu tiên trải nghiệm sẽ tập theo chương trình do câu lạc bộ chỉ định.)',
              roleTag: 'Điều kiện đặt chỗ',
            },
            {
              id: 'p2s2-pr46-p1-s3',
              jp: '{期間|きかん}：10{月|がつ}11{日|にち}〜20{日|にち}（＊{期間中|きかんちゅう}ご{都合|つごう}の{良|よ}い7{日間|かかん}をお{選|えら}びください。） ／ {参加料金|さんかりょうきん}：2000{円|えん}',
              vi: 'Thời gian áp dụng: Từ 11/10 đến 20/10 (* Vui lòng chọn 7 ngày thuận tiện trong khoảng thời gian này.) / Phí tham gia: 2.000 yên.',
              roleTag: 'Thời gian & Chi phí',
            },
            {
              id: 'p2s2-pr46-p1-s4',
              jp: 'お{持|も}ちいただくもの：{運動|うんどう}に{適|てき}した{服|ふく}・{靴|くつ}、タオル（バスタオルはお{貸|か}しします）、{身分証明書|みぶんしょうめいしょ}（お{申|もう}し{込|こ}み{時|じ}、または{初日|しょにち}にお{持|も}ちください）。＊お{一人様|ひとりさま}1{回限|かいかぎ}り。＊{施設休館日|しせつきゅうかんび}（{毎月第|まいつきだい}4{水曜日|すいようび}）はご{利用|りよう}いただけません。',
              vi: 'Đồ cần mang: Quần áo & giày phù hợp vận động, khăn lau (khăn tắm lớn sẽ cho mượn), giấy tờ tùy thân (mang khi đăng ký hoặc ngày đầu). * Mỗi người chỉ 1 lần. * Không sử dụng vào ngày nghỉ định kỳ (thứ Tư tuần 4 hàng tháng).',
            },
          ],
        },
        {
          id: 'p2s2-pr46-p2',
          sentences: [
            {
              id: 'p2s2-pr46-p2-s1',
              jp: 'ステップ1：まずはご{予約|よやく} — {前日|ぜんじつ}までにお{電話|でんわ}かご{来館|らいかん}で。',
              vi: 'Bước 1: Trước tiên hãy đặt chỗ — gọi điện hoặc đến trực tiếp chậm nhất vào ngày hôm trước.',
              roleTag: 'Bước 1: Đặt trước',
            },
            {
              id: 'p2s2-pr46-p2-s2',
              jp: 'ステップ2：ご{体験初日|たいけんしょにち} — {担当|たんとう}のスタッフがおすすめのレッスン、{運動|うんどう}メニューを{提案|ていあん}いたします。',
              vi: 'Bước 2: Ngày đầu trải nghiệm — nhân viên phụ trách sẽ gợi ý lớp học và thực đơn tập luyện phù hợp.',
            },
            {
              id: 'p2s2-pr46-p2-s3',
              jp: 'ステップ3（2{日目|にちめ}〜7{日目|にちめ}）：ご{自身|じしん}のお{好|す}きなメニューで{全施設|ぜんしせつ}をご{利用|りよう}いただけます。ステップ4：ご{体験最終日|たいけんさいしゅうび}に{担当|たんとう}のスタッフがご{満足度|まんぞくど}についてお{話|はなし}を{伺|うかが}わせていただきます。',
              vi: 'Bước 3 (Ngày 2–7): Tự do sử dụng toàn bộ cơ sở theo bài tập yêu thích. Bước 4: Ngày cuối cùng nhân viên phụ trách sẽ lắng nghe cảm nhận mức độ hài lòng của quý khách.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '予約のルール',
          contentJp: '{前日|ぜんじつ}までに{電話|でんわ}か{来館|らいかん}で{予約|よやく}（{当日予約|とうじつよやく}はNG）。',
          contentVi: 'Phải đặt trước qua điện thoại hoặc đến trực tiếp chậm nhất 1 ngày trước khi bắt đầu.',
          accent: 'contrast',
        },
        {
          label: '期間の計算',
          contentJp: '10{月|がつ}11{日|にち}〜20{日|にち}の{中|なか}で7{日間|かかん} → 11{日|にち}〜14{日|にち}{開始|かいし}のみ7{日間|かかん}{確保|かくほ}できる。',
          contentVi: 'Trong khoảng 11/10–20/10, chỉ có thể bắt đầu từ ngày 11 đến 14 mới đủ 7 ngày (bắt đầu ngày 15 chỉ còn 6 ngày: 15,16,17,18,19,20).',
          accent: 'main',
        },
      ],
      summaryJp:
        '10{月|がつ}11{日|にち}〜20{日|にち}の{間|あいだ}で7{日間|かかん}の{体験|たいけん}を{受|う}けるには、{開始日|かいしび}の{前日|ぜんじつ}までに{予約|よやく}し、14{日|にち}までに{始|はじ}める{必要|ひつよう}がある。',
      summaryVi:
        'Để tập thử đủ 7 ngày trong đợt 11/10–20/10, cần đặt trước chậm nhất vào ngày hôm trước và bắt đầu muộn nhất vào ngày 14/10.',
      readingTipsVi: [
        'Rất nhiều thí sinh bị bẫy phép trừ ngày: 20 - 15 = 5, nên từ ngày 15 đến ngày 20 chỉ có 6 ngày (15, 16, 17, 18, 19, 20), không đủ 7 ngày!',
        'Luôn đếm bao gồm cả ngày đầu và ngày cuối khi tính số ngày (12, 13, 14, 15, 16, 17, 18 = đủ 7 ngày).',
      ],
      vocabNotes: [
        { term: 'トライアル', type: 'vocab', meaningVi: 'tập thử, dùng thử (trial)' },
        { term: '随時', reading: 'ずいじ', type: 'vocab', meaningVi: 'bất cứ lúc nào, tùy lúc' },
        { term: '事前', reading: 'じぜん', type: 'vocab', meaningVi: 'trước (khi sự việc diễn ra)' },
        { term: '来館', reading: 'らいかん', type: 'vocab', meaningVi: 'đến trực tiếp tòa nhà / câu lạc bộ' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr46-q1',
          number: 1,
          promptJp: '{体験|たいけん}コースに7{日間|かかん}{参加|さんか}したい。{適切|てきせつ}な{方法|ほうほう}はどれか。',
          promptVi: 'Muốn tham gia khóa trải nghiệm đủ 7 ngày. Cách nào sau đây là phù hợp?',
          correctKey: '1',
          evidenceSentenceIds: ['p2s2-pr46-p1-s3', 'p2s2-pr46-p2-s1'],
          explanationVi:
            'Cần đặt trước chậm nhất 1 ngày (前日まで) và chọn 7 ngày trong khoảng 11/10–20/10. Gọi điện đặt ngày 7/10 và bắt đầu tập từ ngày 12/10 (12–18/10 đủ 7 ngày) là hoàn toàn hợp lệ. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '7{日|か}に{電話|でんわ}で{予約|よやく}し、12{日|にち}から{始|はじ}める。',
              meaningVi: 'Gọi điện đặt chỗ vào ngày 7 và bắt đầu từ ngày 12.',
              noteVi: 'Đúng: Đặt trước ngày bắt đầu và từ 12/10 đến 18/10 nằm gọn trong 11–20/10 đủ 7 ngày.',
            },
            {
              key: '2',
              text: '9{日|か}にフィットネスクラブに{行|い}って{予約|よやく}し、{翌日|よくじつ}から{始|はじ}める。',
              meaningVi: 'Đến câu lạc bộ đặt chỗ ngày 9 và bắt đầu từ ngày hôm sau (ngày 10).',
              noteVi: 'Sai: Thời gian tập thử bắt đầu từ ngày 11/10, không thể bắt đầu từ ngày 10.',
            },
            {
              key: '3',
              text: '11{日|にち}にフィットネスクラブに{行|い}って{予約|よやく}し、その{日|ひ}から{始|はじ}める。',
              meaningVi: 'Đến câu lạc bộ đặt chỗ ngày 11 và bắt đầu ngay từ hôm đó.',
              noteVi: 'Sai: Phải đặt chỗ chậm nhất vào ngày hôm trước (前日まで), không được đăng ký tập ngay trong ngày.',
            },
            {
              key: '4',
              text: '13{日|にち}に{電話|でんわ}で{予約|よやく}し、15{日|にち}から{始|はじ}める。',
              meaningVi: 'Gọi điện đặt chỗ ngày 13 và bắt đầu từ ngày 15.',
              noteVi: 'Sai: Nếu bắt đầu từ ngày 15 thì đến hết ngày 20 chỉ có 6 ngày, không đủ 7 ngày.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 2. お知らせ (THÔNG BÁO)
    // =========================================================================
    {
      id: 'dokkai-p2-s2-ex22',
      badge: '例題 22 · お知らせ',
      titleVi: 'Email nội bộ: Thông báo tiệc Giáng sinh công ty',
      strategyTipJp:
        '{問|と}いと{選択肢|せんたくし}のキーワード「{返信|へんしん}（お{寄|よ}せください）」「いつまで（12{月|がつ}20{日|にち}）」「プレゼント（{用意|ようい}しています）」を{本文|ほんぶん}から{素早|すばや}く{見|み}つける。',
      strategyTipVi:
        'Dò nhanh các từ khóa: trả lời trước ngày nào (12月20日までにお寄せください) và ai chuẩn bị quà cho trẻ em (công ty chuẩn bị sẵn: クリスマスプレゼントを用意しています).',
      keywordsJp: ['{出欠|しゅっけつ}', 'お{寄|よ}せください', '{小学生以下|しょうがくせいいか}', 'プレゼントを{用意|ようい}'],
      themeVi: 'Email phòng Tổng vụ thông báo tổ chức tiệc Giáng sinh, yêu cầu báo số lượng người tham gia trước 20/12',
      paragraphs: [
        {
          id: 'p2s2-ex22-p1',
          sentences: [
            {
              id: 'p2s2-ex22-p1-s1',
              jp: '{差出人|さしだしにん}：{総務部|そうむぶ} {山本優子|やまもとゆうこ} ／ {宛先|あてさき}：zenshainn ／ {件名|けんめい}：クリスマスパーティーのお{知|し}らせ ／ {社員各位|しゃいんかくい}',
              vi: 'Người gửi: Phòng Tổng vụ — Yamamoto Yuko / Người nhận: Toàn thể nhân viên / Tiêu đề: Thông báo tiệc Giáng sinh / Kính gửi toàn thể nhân viên.',
              roleTag: 'Header Email',
            },
            {
              id: 'p2s2-ex22-p1-s2',
              jp: '{年|とし}も{押|お}し{迫|せま}ってまいりました。さて、{恒例|こうれい}のクリスマスパーティーを{今年|ことし}も{下記|かき}のとおり{行|おこな}います。お{子様連|こさまづ}れでの{参加|さんか}も{歓迎|かんげい}いたしますので、{是非|ぜひ}ご{参加|さんか}ください。',
              vi: 'Năm cũ cũng sắp khép lại. Như thông lệ hàng năm, chúng tôi sẽ tổ chức tiệc Giáng sinh theo lịch bên dưới. Rất hoan nghênh mọi người đưa con nhỏ đi cùng, xin hãy tham gia đông đủ.',
              roleTag: 'Mời tham dự',
            },
            {
              id: 'p2s2-ex22-p1-s3',
              jp: 'つきましては、12{月|がつ}20{日|にち}までに{出欠|しゅっけつ}と{参加人数|さんかにんずう}（{大人|おとな}○{名|めい}、{子供|こども}○{名|めい}）を{総務部|そうむぶ}{山本|やまもと}までメールでお{寄|よ}せください。よろしくお{願|ねが}いいたします。',
              vi: 'Vì vậy, xin vui lòng gửi email cho Yamamoto phòng Tổng vụ trước ngày 20 tháng 12 để báo việc tham dự/vắng mặt cùng số lượng người (người lớn ○ người, trẻ em ○ người). Xin cảm ơn.',
              roleTag: 'Yêu cầu phản hồi',
            },
            {
              id: 'p2s2-ex22-p1-s4',
              jp: '{尚|なお}、{小学生以下|しょうがくせいいか}のお{子様|こさま}には、クリスマスプレゼントを{用意|ようい}しています。',
              vi: 'Ngoài ra, công ty đã chuẩn bị sẵn quà Giáng sinh dành cho các bé từ bậc tiểu học trở xuống.',
              roleTag: 'Quà tặng trẻ em',
            },
          ],
        },
        {
          id: 'p2s2-ex22-p2',
          sentences: [
            {
              id: 'p2s2-ex22-p2-s1',
              jp: '{日時|にちじ}：{平成|へいせい}23{年|ねん}12{月|がつ}24{日|にち}（{土|ど}）{午後|ごご}4{時|じ}〜{午後|ごご}8{時|じ} ／ {場所|ばしょ}：{山田|やまだ}ホテル2{階|かい}クリスタルルーム ／ {会費|かいひ}：3000{円|えん}（{小学生以下無料|しょうがくせいいかむりょう}）',
              vi: 'Thời gian: Thứ Bảy 24/12/2011, 16:00–20:00 / Địa điểm: Phòng Crystal tầng 2 khách sạn Yamada / Phí tham dự: 3.000 yên (học sinh tiểu học trở xuống miễn phí).',
              roleTag: 'Chi tiết tiệc',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '返信期限・内容',
          contentJp: '12{月|がつ}20{日|にち}までに{出欠|しゅっけつ}と{参加人数|さんかにんずう}をメールでお{寄|よ}せください（＝{送|おく}ってください）。',
          contentVi: 'Phải phản hồi email báo tham gia cùng số người (2 người) chậm nhất ngày 20/12.',
          accent: 'main',
        },
        {
          label: 'プレゼント',
          contentJp: '{小学生以下|しょうがくせいいか}のお{子様|こさま}には、クリスマスプレゼントを{用意|ようい}しています（{会社|かいしゃ}が{用意|ようい}）。',
          contentVi: 'Công ty đã chuẩn bị quà sẵn cho trẻ tiểu học trở xuống → không cần mang quà đi.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '12{月|がつ}20{日|にち}までに{子供|こども}と2{人|り}で{参加|さんか}することをメールで{返信|へんしん}し、プレゼントは{会社|かいしゃ}が{用意|ようい}するので{持|も}って{行|い}かなくてよい。',
      summaryVi:
        'Phản hồi email trước ngày 20/12 báo sẽ đi cùng con (2 người); quà Giáng sinh công ty đã chuẩn bị sẵn nên không cần mang theo.',
      readingTipsVi: [
        '「お寄せください」 là cách nói kính ngữ của 「送ってください」 (xin hãy gửi về).',
        'Chú ý chủ ngữ ẩn trong tiếng Nhật: 「プレゼントを用意しています」 → người viết (công ty) chuẩn bị sẵn, nên người tham dự không phải mang theo.',
      ],
      vocabNotes: [
        { term: '出欠', reading: 'しゅっけつ', type: 'vocab', meaningVi: 'sự có mặt hay vắng mặt (出席・欠席)' },
        { term: 'お寄せください', reading: 'およせください', type: 'expression', meaningVi: 'xin hãy gửi về (kính ngữ của 送ってください)' },
        { term: '歓迎する', reading: 'かんげいする', type: 'vocab', meaningVi: 'hoan nghênh, chào đón' },
        { term: '会費', reading: 'かいひ', type: 'vocab', meaningVi: 'phí tham dự tiệc/hội' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex22-q1',
          number: 1,
          promptJp: 'このメールをもらった。{小学生|しょうがくせい}の{子供|こども}と{一緒|いっしょ}にパーティーに{出席|しゅっせき}するつもりである。どうすればいいか。',
          promptVi: 'Bạn nhận được email này và dự định sẽ cùng con đang học tiểu học đi dự tiệc. Bạn cần làm gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p2s2-ex22-p1-s3', 'p2s2-ex22-p1-s4'],
          explanationVi:
            'Email yêu cầu gửi báo cáo số người tham dự trước ngày 20/12 (12月20日までに出欠と参加人数をメールでお寄せください), và công ty đã chuẩn bị sẵn quà cho trẻ từ tiểu học trở xuống (クリスマスプレゼントを用意しています) nên không cần mang quà đi. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{返信|へんしん}する{必要|ひつよう}はなく、{当日|とうじつ}{子供|こども}と{二人|ふたり}で{参加|さんか}する。プレゼントは{持|も}って{行|い}かない。',
              meaningVi: 'Không cần trả lời email, đến hôm đó đi cùng con. Không mang quà theo.',
              noteVi: 'Sai: Cần phải trả lời email trước ngày 20/12.',
            },
            {
              key: '2',
              text: '{当日|とうじつ}までに{子供|こども}と{二人|ふたり}で{参加|さんか}すると{返信|へんしん}する。プレゼントを{持|も}って{行|い}く。',
              meaningVi: 'Trả lời trước ngày diễn ra tiệc là đi 2 người. Mang quà theo.',
              noteVi: 'Sai: Hạn trả lời là 20/12 (không phải ngày tổ chức 24/12), và không cần mang quà.',
            },
            {
              key: '3',
              text: '12{月|がつ}20{日|にち}までに{子供|こども}と{二人|ふたり}で{参加|さんか}すると{返信|へんしん}する。{当日|とうじつ}プレゼントを{持|も}って{行|い}く。',
              meaningVi: 'Trả lời trước ngày 20/12 là đi 2 người. Hôm đó mang quà theo.',
              noteVi: 'Sai: Quà do công ty chuẩn bị, không cần tự mang đi.',
            },
            {
              key: '4',
              text: '12{月|がつ}20{日|にち}までに{子供|こども}と{二人|ふたり}で{参加|さんか}すると{返信|へんしん}する。{当日|とうじつ}プレゼントは{持|も}って{行|い}かない。',
              meaningVi: 'Trả lời trước ngày 20/12 là đi 2 người. Hôm đó không mang quà theo.',
              noteVi: 'Đúng: Khớp chính xác cả hạn phản hồi (20/12) và việc quà đã được công ty chuẩn bị.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-ex23',
      badge: '例題 23 · お知らせ',
      titleVi: 'Phiếu báo giao hàng khi vắng nhà (ご不在連絡票)',
      strategyTipJp:
        '{不在連絡票|ふざいれんらくひょう}の{見方|みかた}を{知|し}っておこう。{再配達|さいはいたつ}は「ドライバーへ{電話|でんわ}」、{直接引|ちょくせつひ}き{取|と}りは「{事前連絡|じぜんれんらく}＋{連絡票|れんらくひょう}＋{印鑑|いんかん}＋{身分証明書|みぶんしょうめいしょ}」の{全|すべ}てが{必要|ひつよう}。',
      strategyTipVi:
        'Nắm rõ 2 cách nhận hàng trên phiếu vắng nhà (不在連絡票): (1) Gọi điện cho tài xế hẹn giờ giao lại; hoặc (2) Tự đến bưu cục lấy nhưng PHẢI liên hệ trước VÀ mang đủ 3 thứ: phiếu này + con dấu + giấy tờ tùy thân có địa chỉ hiện tại.',
      keywordsJp: ['ご{不在連絡票|ふざいれんらくひょう}', '{宅配便|たくはいびん}', 'ドライバー{電話番号|でんわばんごう}', '{直接|ちょくせつ}お{引|ひ}き{取|と}り'],
      themeVi: 'Phiếu báo vắng nhà của hãng giao hàng Shirokuma gửi cho khách hàng Ou Saika',
      paragraphs: [
        {
          id: 'p2s2-ex23-p1',
          sentences: [
            {
              id: 'p2s2-ex23-p1-s1',
              jp: 'ご{不在連絡票|ふざいれんらくひょう} ／ オウ・サイカ{様|さま} ／ お{荷物|にもつ}の［✔お{届|とど}け □お{引|ひ}き{取|と}り］に{参|まい}りましたが、ご{不在|ふざい}でした。',
              vi: 'Phiếu thông báo vắng nhà / Kính gửi quý khách Ou Saika / Chúng tôi đã đến [✔ giao hàng / □ lấy hàng] nhưng quý khách không có nhà.',
              roleTag: 'Tiêu đề & Trạng thái',
            },
            {
              id: 'p2s2-ex23-p1-s2',
              jp: 'ご{依頼主様|いらいぬしさま}：{山田花子様|やまだはなこさま}から ／ ［✔{食品|しょくひん}］ ／ {着払|ちゃくばら}い・{代引|だいび}きの{金額|きんがく}：（{空欄|くうらん}）',
              vi: 'Người gửi: Từ cô Yamada Hanako / [✔ Thực phẩm] / Số tiền cước trả sau · thu hộ COD: (Để trống).',
              roleTag: 'Thông tin bưu kiện',
            },
          ],
        },
        {
          id: 'p2s2-ex23-p2',
          sentences: [
            {
              id: 'p2s2-ex23-p2-s1',
              jp: '{訪問日時|ほうもんにちじ}：6{月|がつ}5{日|にち} 9{時|じ}11{分|ふん} ／ ご{都合|つごう}の{良|よ}い{日時|にちじ}を{下記|かき}の{連絡先|れんらくさき}までお{電話|でんわ}ください。',
              vi: 'Thời gian ghé giao: 9:11 ngày 5 tháng 6 / Vui lòng gọi điện đến số liên hệ dưới đây để báo ngày giờ thuận tiện.',
              roleTag: 'Cách 1: Gọi hẹn giao lại',
            },
            {
              id: 'p2s2-ex23-p2-s2',
              jp: 'ドライバー{電話番号|でんわばんごう}：080-0000-0000 ／ ドライバー{氏名|しめい}：{中谷明|なかたにあきら} ／ お{問|と}い{合|あ}わせ{伝票番号|でんぴょうばんごう}：533-13-102-1111',
              vi: 'SĐT tài xế: 080-0000-0000 / Tên tài xế: Nakatani Akira / Mã vận đơn tra cứu: 533-13-102-1111.',
            },
            {
              id: 'p2s2-ex23-p2-s3',
              jp: '●{当店|とうてん}へ{直接|ちょくせつ}お{荷物|にもつ}をお{引|ひ}き{取|と}りに{来|こ}られる{場合|ばあい}には、{恐|おそ}れ{入|い}りますが{事前|じぜん}にご{連絡|れんらく}の{上|うえ}、ご{本人様|ほんにんさま}のお{名前|なまえ}、{現住所|げんじゅうしょ}を{確認|かくにん}できる{証明書等|しょうめいしょとう}をご{持参|じさん}ください。（この{連絡票|れんらくひょう}＋ご{印鑑|いんかん}＋{運転免許証|うんてんめんきょしょう}、{健康保険証等|けんこうほけんしょうとう}の{身分証明書|みぶんしょうめいしょ}）',
              vi: '● Trường hợp quý khách đến trực tiếp bưu cục lấy hàng, xin vui lòng liên hệ trước và mang theo giấy tờ xác nhận họ tên, địa chỉ hiện tại (Phiếu liên hệ này + Con dấu + Giấy tờ tùy thân như bằng lái xe, thẻ bảo hiểm y tế...).',
              roleTag: 'Cách 2: Đến trực tiếp lấy',
            },
            {
              id: 'p2s2-ex23-p2-s4',
              jp: 'しろくま{宅配便|たくはいびん} {川田営業所|かわだえいぎょうしょ}（{東京都新宿区川田町|とうきょうとしんじゅくくかわだちょう}1-2-3） 03-0000-0000（9:00〜17:30）',
              vi: 'Giao hàng nhanh Shirokuma — Chi nhánh Kawada (1-2-3 Kawadacho, Shinjuku-ku, Tokyo) 03-0000-0000 (9:00–17:30).',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '再配達してもらう場合',
          contentJp: 'ドライバー（080-0000-0000）に{電話|でんわ}して、{都合|つごう}の{良|よ}い{日時|にちじ}を{伝|つた}える。',
          contentVi: 'Gọi điện cho tài xế báo ngày giờ thuận tiện để giao lại.',
          accent: 'main',
        },
        {
          label: '直接取りに行く場合（注意点）',
          contentJp: '{事前連絡|じぜんれんらく}が{必須|ひっす} ＋ 「{連絡票|れんらくひょう}＋{印鑑|いんかん}＋{現住所|げんじゅうしょ}のわかる{身分証明書|みぶんしょうめいしょ}」が{必要|ひつよう}。',
          contentVi: 'Nếu tự đến lấy phải gọi báo trước + mang phiếu báo + con dấu + giấy tờ tùy thân (chỉ mang dấu & hộ chiếu là thiếu!).',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{荷物|にもつ}を{受|う}け{取|と}るには、ドライバーに{電話|でんわ}をして{配達希望日時|はいたつきぼうにちじ}を{伝|つた}えればよい。',
      summaryVi:
        'Để nhận bưu kiện, chỉ cần gọi điện cho tài xế thông báo ngày giờ muốn được giao lại.',
      readingTipsVi: [
        'Đáp án 2 là bẫy kinh điển: thiếu liên hệ trước (事前連絡) và thiếu phiếu báo vắng nhà (この連絡票).',
        'Từ vựng sống còn khi ở Nhật: 着払い (người nhận trả phí ship), 代引き (COD — trả tiền hàng khi nhận), 再配達 (giao lại).',
      ],
      vocabNotes: [
        { term: 'ご不在連絡票', reading: 'ごふざいれんらくひょう', type: 'vocab', meaningVi: 'phiếu thông báo vắng nhà' },
        { term: '着払い / 代引き', reading: 'ちゃくばらい / だいびき', type: 'vocab', meaningVi: 'người nhận trả cước ship / thanh toán COD khi nhận hàng' },
        { term: '引き取る', reading: 'ひきとる', type: 'vocab', meaningVi: 'nhận lại, đến lấy (hàng)' },
        { term: '印鑑 / 身分証明書', reading: 'いんかん / みぶんしょうめいしょ', type: 'vocab', meaningVi: 'con dấu cá nhân / giấy tờ tùy thân' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex23-q1',
          number: 1,
          promptJp: 'オウ・サイカさんの{郵便受|ゆうびんう}けにこの{紙|かみ}が{入|はい}っていた。{荷物|にもつ}を{受|う}け{取|と}るにはどうすればいいか。',
          promptVi: 'Tờ giấy này có trong hòm thư của anh/chị Ou Saika. Để nhận được bưu kiện thì phải làm thế nào?',
          correctKey: '1',
          evidenceSentenceIds: ['p2s2-ex23-p2-s1', 'p2s2-ex23-p2-s2'],
          explanationVi:
            'Phiếu ghi rõ 「ご都合の良い日時を下記の連絡先までお電話ください」 ngay trên số điện thoại của tài xế (ドライバー電話番号). Do đó gọi điện cho tài xế báo ngày giờ muốn nhận (đáp án 1) là chính xác.',
          options: [
            {
              key: '1',
              text: 'ドライバーに{電話|でんわ}をして、{配達|はいたつ}してもらいたい{日時|にちじ}を{伝|つた}える。',
              meaningVi: 'Gọi điện cho tài xế và báo ngày giờ muốn được giao hàng.',
              noteVi: 'Đúng: Khớp hoàn toàn với hướng dẫn trên phiếu báo vắng nhà.',
            },
            {
              key: '2',
              text: '{印鑑|いんかん}、パスポートを{持|も}って、{近|ちか}くのしろくま{宅配便|たくはいびん}に{直接|ちょくせつ}{取|と}りに{行|い}く。',
              meaningVi: 'Mang con dấu và hộ chiếu đến trực tiếp chi nhánh Shirokuma gần đó để lấy.',
              noteVi: 'Sai: Thiếu việc gọi báo trước (事前連絡), thiếu tờ phiếu báo này, và phải đến đúng 川田営業所 chứ không phải chi nhánh bất kỳ.',
            },
            {
              key: '3',
              text: '{送|おく}り{主|ぬし}に{電話|でんわ}して、もう{一度|いちど}{送|おく}ってもらう。',
              meaningVi: 'Gọi điện cho người gửi nhờ gửi lại một lần nữa.',
              noteVi: 'Sai: Liên hệ công ty giao hàng, không phải người gửi.',
            },
            {
              key: '4',
              text: 'ドライバーから{電話|でんわ}がかかってくるのを{待|ま}つ。',
              meaningVi: 'Chờ tài xế gọi điện lại cho mình.',
              noteVi: 'Sai: Phiếu không nói tài xế sẽ chủ động gọi lại.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-ex24',
      badge: '例題 24 · お知らせ',
      titleVi: 'Lưu ý về cách phân loại và đổ rác (ゴミの出し方について注意！)',
      strategyTipJp:
        '「{割|わ}れたコップ」を「ガラス{製品|せいひん}」→「{燃|も}えないゴミ」と{言|い}い{換|か}え、「{奇数週|きすうしゅう}（1・3・5{週目|しゅうめ}）の{火曜日|かようび}」をカレンダーで{確認|かくにん}する。',
      strategyTipVi:
        'Quy đổi "cốc bị vỡ" (割れたコップ) = đồ thủy tinh (ガラス製品) → rác không cháy được (燃えないゴミ) → đổ vào thứ Ba các tuần lẻ (tuần 1, 3, 5). Hôm nay là thứ Tư 10/8, vậy thứ Ba tuần lẻ tiếp theo là tuần 3 tức ngày 16/8.',
      keywordsJp: ['{資源|しげん}ゴミ', 'ガラス{製品|せいひん}', '{燃|も}えないゴミ', '{奇数週|きすうしゅう}の{火曜日|かようび}'],
      themeVi: 'Thông báo nhắc nhở phân loại rác của chung cư Shibuya House và lịch đổ rác tháng 8',
      paragraphs: [
        {
          id: 'p2s2-ex24-p1',
          sentences: [
            {
              id: 'p2s2-ex24-p1-s1',
              jp: '2011{年|ねん}8{月|がつ}10{日|にち} ／ {渋谷|しぶや}ハウス{居住者|きょじゅうしゃ}の{皆様|みなさま} ／ ゴミの{出|だ}し{方|かた}について{注意|ちゅうい}！',
              vi: 'Ngày 10/8/2011 / Kính gửi cư dân Shibuya House / Lưu ý về cách đổ rác!',
              roleTag: 'Tiêu đề',
            },
            {
              id: 'p2s2-ex24-p1-s2',
              jp: '{毎週金曜日|まいしゅうきんようび}に、{間違|まちが}ったゴミの{出|だ}し{方|かた}をしている{人|ひと}がいます。ゴミは{決|き}められた{曜日|ようび}に{出|だ}してください。',
              vi: 'Mỗi thứ Sáu đều có người đổ rác sai quy định. Xin vui lòng đổ rác đúng ngày quy định.',
            },
          ],
        },
        {
          id: 'p2s2-ex24-p2',
          sentences: [
            {
              id: 'p2s2-ex24-p2-s1',
              jp: '□{金曜日|きんようび}と{土曜日|どようび}は、{資源|しげん}ゴミの{日|ひ}です。{金曜日|きんようび}：ビン、{缶|かん}、ペットボトル ／ {土曜日|どようび}：{新聞|しんぶん}、{雑誌|ざっし}、{段|だん}ボール（＊ビン、{缶|かん}、ペットボトルは、1つの{袋|ふくろ}に{入|い}れずに、{別々|べつべつ}に、それぞれのカゴの{中|なか}に{捨|す}ててください。）',
              vi: '□ Thứ Sáu và thứ Bảy là ngày rác tài nguyên. Thứ Sáu: Chai thủy tinh, lon, chai nhựa PET / Thứ Bảy: Báo, tạp chí, bìa carton (* Chai, lon, chai PET không bỏ chung 1 túi mà bỏ riêng vào từng rổ).',
              roleTag: 'Rác tài nguyên',
            },
            {
              id: 'p2s2-ex24-p2-s2',
              jp: '□{金属製品|きんぞくせいひん}やガラス{製品|せいひん}は{資源|しげん}ゴミではありません。{燃|も}えないゴミです。',
              vi: '□ Đồ kim loại và đồ thủy tinh KHÔNG phải là rác tài nguyên. Đó là rác không cháy được.',
              roleTag: 'Phân loại đồ thủy tinh',
            },
            {
              id: 'p2s2-ex24-p2-s3',
              jp: '{燃|も}えないゴミは{奇数週|きすうしゅう}（1{週目|しゅうめ}、3{週目|しゅうめ}、5{週目|しゅうめ}）の{火曜日|かようび}に{出|だ}してください。{以上|いじょう}、よろしくお{願|ねが}いします。{渋谷|しぶや}ハウス{管理組合|かんりくみあい}',
              vi: 'Rác không cháy được xin vui lòng đổ vào thứ Ba các tuần lẻ (tuần 1, tuần 3, tuần 5). Xin trân trọng cảm ơn. Ban quản lý Shibuya House.',
              roleTag: 'Ngày đổ rác không cháy',
            },
            {
              id: 'p2s2-ex24-p2-s4',
              jp: '【8{月|がつ}のカレンダー】1{週目|しゅうめ}{火|か}＝2{日|か}、2{週目|しゅうめ}{火|か}＝9{日|か}（{本日|ほんじつ}8{月|がつ}10{日|か}は{水|すい}）、3{週目|しゅうめ}{火|か}＝16{日|にち}、4{週目|しゅうめ}{火|か}＝23{日|にち}、5{週目|しゅうめ}{火|か}＝30{日|にち}。',
              vi: '[Lịch tháng 8] Thứ Ba tuần 1 = 2/8, Thứ Ba tuần 2 = 9/8 (Hôm nay 10/8 là thứ Tư), Thứ Ba tuần 3 = 16/8, Thứ Ba tuần 4 = 23/8, Thứ Ba tuần 5 = 30/8.',
              roleTag: 'Lịch tháng 8',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '分類の変換',
          contentJp: '{割|わ}れたコップ ＝ ガラス{製品|せいひん} → {燃|も}えないゴミ（{資源|しげん}ゴミではない）。',
          contentVi: 'Cốc vỡ là đồ thủy tinh → thuộc nhóm rác không cháy được.',
          accent: 'contrast',
        },
        {
          label: '日付の特定',
          contentJp: '{今日|きょう}は8{月|がつ}10{日|か}（{水|すい}） → {次|つぎ}の{奇数週|きすうしゅう}（3{週目|しゅうめ}）の{火曜日|かようび} ＝ 8{月|がつ}16{日|にち}。',
          contentVi: 'Hôm nay là 10/8 (thứ Tư) → Thứ Ba tuần lẻ tiếp theo (tuần 3) là ngày 16/8.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{割|わ}れたコップはガラス{製品|せいひん}で「{燃|も}えないゴミ」なので、8{月|がつ}10{日|か}の{次|つぎ}に{来|く}る{奇数週|きすうしゅう}（3{週目|しゅうめ}）の{火曜日|かようび}＝16{日|にち}に{捨|す}てる。',
      summaryVi:
        'Cốc vỡ thuộc đồ thủy tinh là "rác không cháy được", nên sau ngày 10/8 sẽ đổ vào thứ Ba tuần lẻ tiếp theo (tuần 3) tức ngày 16/8.',
      readingTipsVi: [
        'Nhớ cặp từ toán học rất hay gặp trong lịch sinh hoạt Nhật: 奇数 (きすう = số lẻ: 1, 3, 5) ↔ 偶数 (ぐうすう = số chẵn: 2, 4).',
        'Đừng nhầm đồ thủy tinh (ガラス製品: cốc vỡ) với chai lọ đựng đồ uống (ビン: đổ thứ Sáu).',
      ],
      vocabNotes: [
        { term: '資源ゴミ', reading: 'しげんゴミ', type: 'vocab', meaningVi: 'rác tài nguyên (tái chế được)' },
        { term: '奇数 / 偶数', reading: 'きすう / ぐうすう', type: 'vocab', meaningVi: 'số lẻ / số chẵn' },
        { term: '金属製品', reading: 'きんぞくせいひん', type: 'vocab', meaningVi: 'đồ kim loại' },
        { term: '分別', reading: 'ぶんべつ', type: 'vocab', meaningVi: 'phân loại (rác)' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex24-q1',
          number: 1,
          promptJp: '{渋谷|しぶや}ハウスに{住|す}んでいるリンさんは、{割|わ}れたコップをゴミに{出|だ}そうと{思|おも}っている。いつ{捨|す}てればいいか。{今日|きょう}は8{月|がつ}10{日|か}である。',
          promptVi: 'Anh/chị Rin sống ở Shibuya House muốn vứt chiếc cốc bị vỡ. Nên vứt vào ngày nào? Hôm nay là ngày 10 tháng 8.',
          correctKey: '3',
          evidenceSentenceIds: ['p2s2-ex24-p2-s2', 'p2s2-ex24-p2-s3', 'p2s2-ex24-p2-s4'],
          explanationVi:
            'Cốc vỡ là đồ thủy tinh → rác không cháy được (燃えないゴミ) → đổ vào thứ Ba các tuần lẻ (tuần 1, 3, 5). Hôm nay 10/8 (thứ Tư), thứ Ba tuần 3 gần nhất là ngày 16/8. Đáp án 3 đúng.',
          options: [
            { key: '1', text: '12{日|にち}', meaningVi: 'Ngày 12 (Thứ Sáu)', noteVi: 'Sai: Thứ Sáu là ngày rác tài nguyên (chai, lon, chai nhựa), không phải rác không cháy.' },
            { key: '2', text: '13{日|にち}', meaningVi: 'Ngày 13 (Thứ Bảy)', noteVi: 'Sai: Thứ Bảy là ngày rác giấy báo, tạp chí, bìa carton.' },
            { key: '3', text: '16{日|にち}', meaningVi: 'Ngày 16 (Thứ Ba tuần 3)', noteVi: 'Đúng: Thứ Ba tuần thứ 3 (tuần lẻ) là ngày đổ rác không cháy được.' },
            { key: '4', text: '23{日|にち}', meaningVi: 'Ngày 23 (Thứ Ba tuần 4)', noteVi: 'Sai: Ngày 23 là thứ Ba tuần 4 (tuần chẵn), không phải ngày đổ rác không cháy.' },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr47',
      badge: '練習 47 · お知らせ',
      titleVi: 'Thư nhắc đóng cước & báo trước ngừng dịch vụ (料金お支払いのお願い)',
      strategyTipJp:
        '「{下記利用停止予定日|かきりようていしよていび}【{前日|ぜんじつ}】までに」の「{前日|ぜんじつ}」を{絶対|ぜったい}に{見落|みお}とさないこと！{予定日|よていび}が3{月|がつ}31{日|にち}なので、{支払期限|しはらいきげん}は3{月|がつ}30{日|にち}。',
      strategyTipVi:
        'Cực kỳ chú ý 2 chữ 「前日」 trong cụm 「下記利用停止予定日前日までに」 (chậm nhất là NGÀY TRƯỚC ngày dự kiến ngừng dịch vụ). Vì ngày ngừng là 31/3, nên hạn đóng tiền là 30/3, đóng tại cửa hàng tiện lợi (コンビニエンスストア)!',
      keywordsJp: ['{利用停止予定日|りようていしよていび}', '{前日|ぜんじつ}までに', '{最寄|もよ}りのコンビニ', '3{月|がつ}31{日|にち}'],
      themeVi: 'Thư thông báo chưa nhận được cước phí của AAA Communications và yêu cầu đóng tại cửa hàng tiện lợi trước ngày ngừng dịch vụ',
      paragraphs: [
        {
          id: 'p2s2-pr47-p1',
          sentences: [
            {
              id: 'p2s2-pr47-p1-s1',
              jp: '{平成|へいせい}24{年|ねん}3{月|がつ}15{日|にち} ／ ジョン・スミス{様|さま} ／ AAAコミュニケーションズ ／ {料金|りょうきん}お{支払|しはら}いのお{願|ねが}い（{利用停止|りようていし}の{予告|よこく}について）',
              vi: 'Ngày 15/3/2012 / Kính gửi anh John Smith / AAA Communications / Đề nghị thanh toán cước phí (Thông báo trước về việc ngừng cung cấp dịch vụ).',
              roleTag: 'Tiêu đề',
            },
            {
              id: 'p2s2-pr47-p1-s2',
              jp: '{拝啓|はいけい} {平素|へいそ}はAAAコミュニケーションズをご{利用|りよう}いただきまして、ありがとうございます。さて、お{客様|きゃくさま}ご{利用|りよう}の{弊社|へいしゃ}サービスに{係|かか}る{料金|りょうきん}につきまして、{平成|へいせい}24{年|ねん}03{月|がつ}15{日|にち}{現在|げんざい}お{支払|しはら}いの{確認|かくにん}が{取|と}れておりません。',
              vi: 'Kính thưa quý khách, cảm ơn quý khách đã luôn sử dụng dịch vụ của AAA Communications. Hiện tại tính đến ngày 15/3/2012, chúng tôi vẫn chưa xác nhận được khoản thanh toán cước phí dịch vụ của quý khách.',
              roleTag: 'Báo chưa thanh toán',
            },
            {
              id: 'p2s2-pr47-p1-s3',
              jp: '{恐|おそ}れ{入|い}りますが、{本状|ほんじょう}にて{下記利用停止予定日前日|かきりようていしよていびぜんじつ}までに{最寄|もよ}りのコンビニエンスストアでお{支払|しはら}いいただきますよう、お{願|ねが}いいたします。',
              vi: 'Xin thất lễ, nhưng kính mong quý khách mang giấy này đến thanh toán tại cửa hàng tiện lợi gần nhất chậm nhất là vào ngày trước ngày dự kiến ngừng dịch vụ dưới đây.',
              roleTag: 'Hạn & Nơi thanh toán',
            },
            {
              id: 'p2s2-pr47-p1-s4',
              jp: 'お{支払|しはら}いがない{場合|ばあい}、{下記予定日|かきよていび}にて{弊社|へいしゃ}サービスのご{利用|りよう}を{停止|ていし}させていただきますので、ご{注意|ちゅうい}ください。{尚|なお}、{行|ゆ}き{違|ちが}いによりお{支払|しはら}い{済|ず}みの{場合|ばあい}は{何卒|なにとぞ}ご{容赦|ようしゃ}ください。{敬具|けいぐ}',
              vi: 'Nếu không thanh toán, chúng tôi sẽ ngừng cung cấp dịch vụ vào ngày dự kiến dưới đây, xin lưu ý. Ngoài ra, nếu quý khách đã thanh toán rồi nhưng do trễ cập nhật thì xin thứ lỗi. Trân trọng.',
            },
            {
              id: 'p2s2-pr47-p1-s5',
              jp: '【{利用停止予定日|りようていしよていび}】{平成|へいせい}24{年|ねん}3{月|がつ}31{日|にち}',
              vi: '[Ngày dự kiến ngừng dịch vụ] Ngày 31 tháng 3 năm Bình Thành 24 (2012).',
              roleTag: 'Ngày ngừng dịch vụ',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '支払期限（ひっかけ注意！）',
          contentJp: '{利用停止予定日|りようていしよていび}（3{月|がつ}31{日|にち}）の【{前日|ぜんじつ}】まで ＝ 3{月|がつ}30{日|にち}まで。',
          contentVi: 'Hạn thanh toán là NGÀY TRƯỚC 31/3 → tức chậm nhất ngày 30/3.',
          accent: 'main',
        },
        {
          label: '支払場所',
          contentJp: '{最寄|もよ}りのコンビニエンスストアで（{電話会社|でんわがいしゃ}ではない）。',
          contentVi: 'Thanh toán tại cửa hàng tiện lợi gần nhất (không phải đến công ty điện thoại).',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{利用停止予定日|りようていしよていび}（3{月|がつ}31{日|にち}）の{前日|ぜんじつ}＝3{月|がつ}30{日|にち}までに、{最寄|もよ}りのコンビニエンスストアで{料金|りょうきん}を{支払|しはら}わなければならない。',
      summaryVi:
        'Anh Smith phải thanh toán tiền cước tại cửa hàng tiện lợi gần nhất chậm nhất vào ngày 30/3 (một ngày trước ngày dự kiến cắt dịch vụ 31/3).',
      readingTipsVi: [
        'Bẫy ngày kinh điển ở JLPT N2: 予定日 là 31/3 nhưng trong bài viết là 予定日【前日】までに → phải lùi lại 1 ngày thành 30/3.',
        'Cụm 「行き違いによりお支払い済みの場合は何卒ご容赦ください」 là câu mẫu lịch sự quen thuộc trong hóa đơn nhắc nợ ở Nhật ("nếu quý khách đã trả rồi thì xin bỏ qua").',
      ],
      vocabNotes: [
        { term: '利用停止', reading: 'りようていし', type: 'vocab', meaningVi: 'ngừng cung cấp / khóa dịch vụ' },
        { term: '最寄り', reading: 'もより', type: 'vocab', meaningVi: 'gần nhất (最寄りのコンビニ = cửa hàng tiện lợi gần nhất)' },
        { term: '弊社', reading: 'へいしゃ', type: 'vocab', meaningVi: 'công ty chúng tôi (khiêm nhường ngữ)' },
        { term: '行き違い', reading: 'いきちがい / ゆきちがい', type: 'vocab', meaningVi: 'sự lệch nhịp / trễ cập nhật thông tin giữa hai bên' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr47-q1',
          number: 1,
          promptJp: 'スミスさんはこの{手紙|てがみ}を{受|う}け{取|と}った。しなければならないことは{何|なに}か。',
          promptVi: 'Anh Smith nhận được bức thư này. Anh ấy phải làm gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p2s2-pr47-p1-s3', 'p2s2-pr47-p1-s5'],
          explanationVi:
            'Thư yêu cầu 「下記利用停止予定日前日までに最寄りのコンビニエンスストアでお支払いいただきますよう」 mà ngày ngừng dịch vụ là 31/3 → phải thanh toán tại cửa hàng tiện lợi chậm nhất ngày 30/3. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '3{月|がつ}30{日|にち}までに{電話会社|でんわがいしゃ}で{料金|りょうきん}を{払|はら}う。',
              meaningVi: 'Đóng tiền tại công ty điện thoại trước ngày 30/3.',
              noteVi: 'Sai: Không đóng tại công ty điện thoại mà đóng tại cửa hàng tiện lợi.',
            },
            {
              key: '2',
              text: '3{月|がつ}30{日|にち}までにコンビニエンスストアで{料金|りょうきん}を{払|はら}う。',
              meaningVi: 'Đóng tiền tại cửa hàng tiện lợi chậm nhất vào ngày 30/3.',
              noteVi: 'Đúng: Khớp chính xác cả hạn chót (trước ngày 31/3 = 30/3) và nơi thanh toán (コンビニ).',
            },
            {
              key: '3',
              text: '3{月|がつ}31{日|にち}に{電話会社|でんわがいしゃ}で{料金|りょうきん}を{払|はら}う。',
              meaningVi: 'Đóng tiền tại công ty điện thoại vào ngày 31/3.',
              noteVi: 'Sai: Sai cả ngày (31/3 đã bị ngừng dịch vụ) lẫn địa điểm.',
            },
            {
              key: '4',
              text: '3{月|がつ}31{日|にち}にコンビニエンスストアで{料金|りょうきん}を{払|はら}う。',
              meaningVi: 'Đóng tiền tại cửa hàng tiện lợi vào ngày 31/3.',
              noteVi: 'Sai: Phải đóng chậm nhất vào ngày trước 31/3 (tức 30/3).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr48',
      badge: '練習 48 · お知らせ',
      titleVi: 'Thay đổi hệ thống điện thoại tư vấn cúm chủng mới',
      strategyTipJp:
        '{問|と}いの条件「{日曜日|にちようび}」「{午後|ごご}3{時|じ}」「{子供|こども}が{高熱|こうねつ}（インフルエンザかも）」を{各窓口|かくまどぐち}の{受付時間|うけつけじかん}・{対象|たいしょう}と{照|て}らし{合|あ}わせる。',
      strategyTipVi:
        'Đối chiếu điều kiện: "Chủ Nhật 3 giờ chiều" + "trẻ sốt cao nghi cúm" với từng đầu mối: Trung tâm cúm đã đóng cửa (31/3終了), Trạm y tế nghỉ Chủ Nhật (月〜金), chỉ có 「ひまわり」(24 giờ) hoạt động!',
      keywordsJp: ['{終了|しゅうりょう}しました', '{保健所|ほけんじょ}', 'ひまわり（24{時間|じかん}）', '{医療機関|いりょうきかん}'],
      themeVi: 'Thông báo thay đổi các đường dây nóng tư vấn y tế về cúm chủng mới và hướng dẫn cơ sở khám chữa bệnh',
      paragraphs: [
        {
          id: 'p2s2-pr48-p1',
          sentences: [
            {
              id: 'p2s2-pr48-p1-s1',
              jp: '{新型|しんがた}インフルエンザの{電話相談体制|でんわそうだんたいせい}を{変更|へんこう}します',
              vi: 'Thay đổi hệ thống tư vấn qua điện thoại về cúm chủng mới.',
              roleTag: 'Tiêu đề',
            },
            {
              id: 'p2s2-pr48-p1-s2',
              jp: 'インフルエンザに{関|かん}する{相談|そうだん}や{医療機関|いりょうきかん}の{案内|あんない}などを{行|おこな}ってきた、{電話窓口|でんわまどぐち}「{新型|しんがた}インフルエンザ{相談|そうだん}センター」は3{月|がつ}31{日|にち}で{終了|しゅうりょう}しました。',
              vi: 'Đầu mối điện thoại "Trung tâm tư vấn cúm chủng mới" từng phụ trách tư vấn cúm và hướng dẫn cơ sở y tế đã kết thúc hoạt động vào ngày 31 tháng 3.',
              roleTag: 'Đầu mối đã đóng',
            },
            {
              id: 'p2s2-pr48-p1-s3',
              jp: '4{月|がつ}1{日|にち}から、{新型|しんがた}インフルエンザの{相談|そうだん}は、{最寄|もよ}りの{保健所|ほけんじょ}（{月|げつ}〜{金|きん}、9{時|じ}〜17{時|じ}、{祝除|しゅくのぞ}く）で{行|おこな}っています。',
              vi: 'Từ ngày 1 tháng 4, việc tư vấn cúm chủng mới được thực hiện tại Trạm y tế (Hokenjo) gần nhất (Thứ Hai–Thứ Sáu, 9:00–17:00, trừ ngày lễ).',
              roleTag: 'Trạm y tế (T2–T6)',
            },
            {
              id: 'p2s2-pr48-p1-s4',
              jp: '{尚|なお}、{医療機関|いりょうきかん}の{案内|あんない}は、{医療相談|いりょうそうだん}センター「ひまわり」☎03-329-6521（24{時間|じかん}）で、{育児相談|いくじそうだん}や{小児救急相談|しょうにきゅうきゅうそうだん}など{母子|ぼし}の{健康|けんこう}に{関|かん}する{相談|そうだん}は、「{母|はは}と{子|こ}の{健康相談室|けんこうそうだんしつ}（{小児救急相談|しょうにきゅうきゅうそうだん}）」☎03-329-5754（{月|げつ}〜{金|きん}、17{時|じ}〜22{時|じ}、{土|ど}・{日|にち}・{祝|しゅく}、9{時|じ}〜17{時|じ}）でお{受|う}けします。',
              vi: 'Ngoài ra, hướng dẫn cơ sở y tế được tiếp nhận tại Trung tâm tư vấn y tế "Himawari" ☎03-329-6521 (24 giờ); tư vấn sức khỏe mẹ và bé như nuôi dạy con hay cấp cứu nhi khoa tại "Phòng tư vấn sức khỏe mẹ và bé" ☎03-329-5754 (T2–T6: 17:00–22:00; T7, CN, lễ: 9:00–17:00).',
              roleTag: 'Trung tâm Himawari (24h)',
            },
            {
              id: 'p2s2-pr48-p1-s5',
              jp: 'お{問|と}い{合|あ}わせ：{福祉保健局感染症対策課|ふくしほけんきょくかんせんしょうたいさくか} ☎03-329-6196',
              vi: 'Mọi thắc mắc về thông báo này liên hệ: Phòng đối sách bệnh truyền nhiễm, Cục Phúc lợi và Y tế ☎03-329-6196.',
              roleTag: 'Liên hệ chung',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '除外される窓口',
          contentJp: '「{相談|そうだん}センター」＝3/31{終了|しゅうりょう} ／ 「{保健所|ほけんじょ}」＝{月|げつ}〜{金|きん}のみ（{日曜休|にちようやす}み） ／ 「{感染症対策課|かんせんしょうたいさくか}」＝このお{知|し}らせの{問|と}い{合|あ}わせ{先|さき}。',
          contentVi: 'Loại 1 (đã đóng cửa), loại 2 (Chủ Nhật nghỉ), loại 4 (chỉ là nơi hỏi về thông báo này).',
          accent: 'contrast',
        },
        {
          label: '日曜午後3時に相談可',
          contentJp: '{医療相談|いりょうそうだん}センター「ひまわり」（24{時間|じかん}）',
          contentVi: 'Trung tâm tư vấn y tế "Himawari" mở cửa 24/24 nên Chủ Nhật 3h chiều vẫn gọi được.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{日曜日|にちようび}の{午後|ごご}3{時|じ}に{電話|でんわ}で{相談|そうだん}できるのは、選択肢の中では24{時間|じかん}{対応|たいおう}の{医療相談|いりょうそうだん}センター「ひまわり」である。',
      summaryVi:
        'Trong 4 lựa chọn, nơi có thể gọi điện tư vấn lúc 3 giờ chiều Chủ Nhật là trung tâm tư vấn y tế "Himawari" hoạt động 24 giờ.',
      readingTipsVi: [
        'Luôn phân biệt 「お問い合わせ」 ở cuối thông báo (nơi giải đáp thắc mắc về chính tờ thông báo đó) với các đầu mối dịch vụ chuyên môn bên trên.',
      ],
      vocabNotes: [
        { term: '医療機関', reading: 'いりょうきかん', type: 'vocab', meaningVi: 'cơ sở y tế (bệnh viện, phòng khám)' },
        { term: '保健所', reading: 'ほけんじょ', type: 'vocab', meaningVi: 'trạm y tế / trung tâm y tế công cộng' },
        { term: '小児救急', reading: 'しょうにきゅうきゅう', type: 'vocab', meaningVi: 'cấp cứu nhi khoa' },
        { term: '祝除く', reading: 'しゅくのぞく', type: 'expression', meaningVi: 'trừ ngày lễ quốc gia' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr48-q1',
          number: 1,
          promptJp: '{子供|こども}が{高熱|こうねつ}を{出|だ}した。インフルエンザかもしれない。{今|いま}、{日曜日|にちようび}の{午後|ごご}3{時|じ}である。{電話|でんわ}で{相談|そうだん}できるのはどこか。',
          promptVi: 'Con bị sốt cao, có thể bị cúm. Bây giờ là 3 giờ chiều Chủ Nhật. Có thể gọi điện tư vấn ở đâu?',
          correctKey: '3',
          evidenceSentenceIds: ['p2s2-pr48-p1-s2', 'p2s2-pr48-p1-s3', 'p2s2-pr48-p1-s4'],
          explanationVi:
            'Trung tâm cúm chủng mới đã ngừng hoạt động (3/31終了), Trạm y tế chỉ làm thứ 2–thứ 6, Phòng đối sách bệnh truyền nhiễm chỉ là nơi liên hệ về bản thông báo. Chỉ có trung tâm y tế "Himawari" trực 24 giờ (đáp án 3) là gọi được vào Chủ Nhật 3 giờ chiều.',
          options: [
            { key: '1', text: '「{新型|しんがた}インフルエンザ{相談|そうだん}センター」', meaningVi: 'Trung tâm tư vấn cúm chủng mới', noteVi: 'Sai: Đã kết thúc hoạt động từ ngày 31/3.' },
            { key: '2', text: '{自分|じぶん}のうちの{近|ちか}くの{保健所|ほけんじょ}', meaningVi: 'Trạm y tế gần nhà mình', noteVi: 'Sai: Trạm y tế chỉ mở cửa thứ Hai–thứ Sáu, nghỉ Chủ Nhật.' },
            { key: '3', text: '「ひまわり」', meaningVi: 'Trung tâm tư vấn y tế "Himawari"', noteVi: 'Đúng: Tiếp nhận 24 giờ tất cả các ngày nên Chủ Nhật 3h chiều vẫn tư vấn được.' },
            { key: '4', text: '{福祉保健局感染症対策課|ふくしほけんきょくかんせんしょうたいさくか}', meaningVi: 'Phòng đối sách bệnh truyền nhiễm, Cục Phúc lợi và Y tế', noteVi: 'Sai: Đây là nơi liên hệ giải đáp thắc mắc về bản thông báo này.' },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr49',
      badge: '練習 49 · お知らせ',
      titleVi: 'Email công ty: Thông báo diễn tập phòng chống thiên tai (防災訓練)',
      strategyTipJp:
        '「{実施方法|じっしほうほう}」の{番号|ばんごう}（1・2・3）を{順番|じゅんばん}に{確認|かくにん}する。{主語|しゅご}（「{社員|しゃいん}」がすること vs 「{部長|ぶちょう}」がすること）の{違|ちが}いに{注意|ちゅうい}！',
      strategyTipVi:
        'Đọc đúng thứ tự mục 「実施方法」 (1 → 2 → 3) và phân biệt rõ ai làm việc gì: Nhân viên bình thường (như anh Rin) chỉ cần tập trung dưới trướng trưởng phòng, còn người đếm sĩ số và báo cáo là TRƯỞNG PHÒNG (部長).',
      keywordsJp: ['{非常|ひじょう}ベル', '{階段|かいだん}', 'エレベーターは{使用|しよう}しない', '{各所属部長|かくしょぞくぶちょう}'],
      themeVi: 'Email phòng Tổng vụ thông báo quy trình diễn tập sơ tán động đất cường độ 6 ngày 15/9',
      paragraphs: [
        {
          id: 'p2s2-pr49-p1',
          sentences: [
            {
              id: 'p2s2-pr49-p1-s1',
              jp: '{件名|けんめい}：{防災訓練|ぼうさいくんれん}のお{知|し}らせ ／ {関係者各位|かんけいしゃかくい} ／ {本年度|ほんねんど}の{防災訓練|ぼうさいくんれん}を{以下|いか}のとおり{実施|じっし}いたしますので、お{知|し}らせいたします。',
              vi: 'Tiêu đề: Thông báo diễn tập phòng chống thiên tai / Kính gửi toàn thể nhân sự liên quan / Chúng tôi xin thông báo kế hoạch diễn tập phòng chống thiên tai năm nay như sau.',
              roleTag: 'Mở đầu',
            },
            {
              id: 'p2s2-pr49-p1-s2',
              jp: '{日時|にちじ}：{平成|へいせい}23{年|ねん}9{月|がつ}15{日|にち}（{木曜日|もくようび}）{午前|ごぜん}10{時|じ}00{分|ふん}〜{午前|ごぜん}10{時|じ}40{分|ふん} ／ {訓練内容|くんれんないよう}：{震度|しんど}6の{地震発生|じしんはっせい}を{想定|そうてい}した{避難訓練|ひなんくんれん} ／ {退避場所|たいひばしょ}：{建物西側駐車場|たてものにしがわちゅうしゃじょう}',
              vi: 'Thời gian: Thứ Năm 15/9/2011, 10:00–10:40 / Nội dung: Diễn tập sơ tán giả định động đất cường độ 6 / Nơi sơ tán: Bãi đỗ xe phía Tây tòa nhà.',
              roleTag: 'Thời gian & Địa điểm',
            },
          ],
        },
        {
          id: 'p2s2-pr49-p2',
          sentences: [
            {
              id: 'p2s2-pr49-p2-s1',
              jp: '【{実施方法|じっしほうほう}】1. {非常|ひじょう}ベルが{鳴|な}ったら、{階段|かいだん}で{建物外|たてものがい}に{出|で}ること。エレベーターは{使用|しよう}しないこと。',
              vi: '[Cách thức thực hiện] 1. Khi chuông báo khẩn cấp reo, ra khỏi tòa nhà bằng cầu thang bộ. Không sử dụng thang máy.',
              roleTag: 'Bước 1: Sơ tán',
            },
            {
              id: 'p2s2-pr49-p2-s2',
              jp: '2. {退避場所|たいひばしょ}（{建物西側駐車場|たてものにしがわちゅうしゃじょう}）で{各所属部長|かくしょぞくぶちょう}のもとに{集|あつ}まること。{部長|ぶちょう}は{人数|にんずう}を{確認|かくにん}し、{防災訓練責任者|ぼうさいくんれんせきにんしゃ}に{報告|ほうこく}すること。',
              vi: '2. Tập trung tại nơi sơ tán (bãi đỗ xe phía Tây) dưới sự quản lý của trưởng phòng bộ phận mình. Trưởng phòng kiểm đếm sĩ số và báo cáo cho người phụ trách diễn tập.',
              roleTag: 'Bước 2: Tập hợp',
            },
            {
              id: 'p2s2-pr49-p2-s3',
              jp: '3. {人数確認後|にんずうかくにんご}、{防災訓練責任者|ぼうさいくんれんせきにんしゃ}の{指示|しじ}により{解散|かいさん}。・{訓練|くんれん}に{際|さい}しては、{防災訓練責任者|ぼうさいくんれんせきにんしゃ}の{指示|しじ}に{従|したが}うこと。・{事前|じぜん}に{防災訓練|ぼうさいくんれん}マニュアルに{目|め}を{通|とお}しておくこと。',
              vi: '3. Sau khi kiểm đếm xong, giải tán theo chỉ thị của người phụ trách diễn tập. ・Trong khi diễn tập, tuân theo chỉ thị của người phụ trách. ・Đọc trước sổ tay hướng dẫn diễn tập.',
              roleTag: 'Bước 3: Giải tán',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '社員の行動（1 → 2）',
          contentJp: '{非常|ひじょう}ベルが{鳴|な}ったら → {階段|かいだん}で{建物外|たてものがい}へ → {西側駐車場|にしがわちゅうしゃじょう}で{所属部長|しょぞくぶちょう}のもとに{集|あつ}まる。',
          contentVi: 'Chuông reo → đi cầu thang bộ ra ngoài → đến bãi xe phía Tây tập trung chỗ trưởng phòng mình.',
          accent: 'main',
        },
        {
          label: '部長の役割（ひっかけ）',
          contentJp: '{人数|にんずう}を{確認|かくにん}して{責任者|せきにんしゃ}に{報告|ほうこく}するのは「{部長|ぶちょう}」の{仕事|しごと}。',
          contentVi: 'Kiểm đếm sĩ số và báo cáo là việc của trưởng phòng, không phải của nhân viên Rin.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{非常|ひじょう}ベルが{鳴|な}ったら、エレベーターを{使|つか}わず{階段|かいだん}で{外|そと}へ{出|で}て、{西側駐車場|にしがわちゅうしゃじょう}で{自分|じぶん}の{部|ぶ}の{部長|ぶちょう}のもとに{集|あつ}まる。',
      summaryVi:
        'Khi chuông báo động reo, dùng cầu thang bộ ra khỏi tòa nhà và tập trung cạnh trưởng phòng bộ phận mình tại bãi đỗ xe phía Tây.',
      readingTipsVi: [
        'Trong câu mệnh lệnh quy định dùng đuôi 「〜こと」 (thường thấy trong văn bản hành chính/nội quy = "phải ~ / không được ~").',
      ],
      vocabNotes: [
        { term: '防災訓練', reading: 'ぼうさいくんれん', type: 'vocab', meaningVi: 'diễn tập phòng chống thiên tai' },
        { term: '震度', reading: 'しんど', type: 'vocab', meaningVi: 'cường độ rung chấn động đất' },
        { term: '退避場所', reading: 'たいひばしょ', type: 'vocab', meaningVi: 'địa điểm lánh nạn / sơ tán' },
        { term: '目を通す', reading: 'めをとおす', type: 'expression', meaningVi: 'đọc lướt qua, xem qua' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr49-q1',
          number: 1,
          promptJp: '{社員|しゃいん}であるリンさんは、{防災訓練|ぼうさいくんれん}のメールを{受|う}け{取|と}った。9{月|がつ}15{日|にち}にどのように{避難|ひなん}すればいいか。',
          promptVi: 'Anh Rin là nhân viên công ty đã nhận email diễn tập. Ngày 15/9 anh ấy cần sơ tán như thế nào?',
          correctKey: '3',
          evidenceSentenceIds: ['p2s2-pr49-p2-s1', 'p2s2-pr49-p2-s2'],
          explanationVi:
            'Theo mục 実施方法 1 và 2: khi chuông khẩn cấp reo, dùng cầu thang bộ ra khỏi tòa nhà (không dùng thang máy) và tập trung bên cạnh trưởng phòng mình tại bãi đỗ xe phía Tây. Đáp án 3 chính xác.',
          options: [
            {
              key: '1',
              text: '{非常|ひじょう}ベルが{鳴|な}ったら、エレベーターで{建物|たてもの}の{外|そと}に{出|で}る。そこで{自分|じぶん}の{部|ぶ}の{部長|ぶちょう}の{指示|しじ}を{待|ま}つ。',
              meaningVi: 'Khi chuông reo thì đi thang máy ra ngoài, rồi đợi chỉ thị của trưởng phòng.',
              noteVi: 'Sai: Cấm dùng thang máy (エレベーターは使用しないこと).',
            },
            {
              key: '2',
              text: '10{時|じ}になったら、{階段|かいだん}を{降|お}りて、{西側|にしがわ}の{駐車場|ちゅうしゃじょう}に{行|い}く。そこで{防災訓練責任者|ぼうさいくんれんせきにんしゃ}の{指示|しじ}に{従|したが}う。',
              meaningVi: 'Đúng 10 giờ thì tự xuống cầu thang ra bãi xe phía Tây rồi làm theo chỉ thị người phụ trách.',
              noteVi: 'Sai: Không phải cứ đúng 10 giờ là xuống mà phải đợi chuông báo khẩn cấp reo (非常ベルが鳴ったら).',
            },
            {
              key: '3',
              text: '{非常|ひじょう}ベルが{鳴|な}ったら、{階段|かいだん}を{使|つか}って{建物|たてもの}の{外|そと}に{出|で}る。{西側駐車場|にしがわちゅうしゃじょう}で{自分|じぶん}の{部|ぶ}の{部長|ぶちょう}を{探|さが}し、そばに{行|い}く。',
              meaningVi: 'Khi chuông reo thì đi cầu thang bộ ra ngoài, đến bãi xe phía Tây tìm trưởng phòng bộ phận mình và đứng cạnh đó.',
              noteVi: 'Đúng: Khớp chính xác cả bước 1 và bước 2 trong phần 実施方法.',
            },
            {
              key: '4',
              text: '10{時|じ}に{非常|ひじょう}ベルが{鳴|な}ったら、エレベーター{横|よこ}の{階段|かいだん}を{下|お}りる。{西側駐車場|にしがわちゅうしゃじょう}で{人数|にんずう}を{確認|かくにん}して{部長|ぶちょう}に{報告|ほうこく}する。',
              meaningVi: 'Khi chuông reo lúc 10h thì xuống cầu thang cạnh thang máy, rồi đếm sĩ số báo cho trưởng phòng.',
              noteVi: 'Sai: Người kiểm đếm sĩ số và báo cáo cho người phụ trách diễn tập là Trưởng phòng (部長), không phải nhân viên.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 3. 説明書き (HƯỚNG DẪN / QUY ĐỊNH)
    // =========================================================================
    {
      id: 'dokkai-p2-s2-ex25',
      badge: '例題 25 · 説明書き',
      titleVi: 'Hướng dẫn sử dụng thuốc cảm "Kazeru AAA"',
      strategyTipJp:
        '{薬|くすり}の{説明|せつめい}{書|が}きは「{効能|こうのう}・{効果|こうか}」「{用法|ようほう}・{用量|ようりょう}」「{注意|ちゅうい}」の3ブロック。{問|と}いのキーワード「5{歳|さい}」「{運転|うんてん}」「お{酒|さけ}」を{表|ひょう}と{注意|ちゅうい}から{探|さが}す。',
      strategyTipVi:
        'Tờ hướng dẫn thuốc luôn chia 3 mục rõ rệt: Công dụng (効能・効果), Liều dùng (用法・用量) và Lưu ý cấm kỵ (注意). Tra nhanh 3 điểm: Trẻ 5 tuổi uống mấy viên (1 viên), có được lái xe không (KHÔNG), có được uống rượu không (KHÔNG).',
      keywordsJp: ['{用法|ようほう}・{用量|ようりょう}', '5{歳|さい}〜10{歳|さい}', '{飲酒|いんしゅ}しない', '{運転操作|うんてんそうさ}をしない'],
      themeVi: 'Hướng dẫn liều dùng và các điều cấm kỵ khi uống thuốc trị cảm cúm Kazeru AAA',
      paragraphs: [
        {
          id: 'p2s2-ex25-p1',
          sentences: [
            {
              id: 'p2s2-ex25-p1-s1',
              jp: 'のどが{痛|いた}い{風邪|かぜ}、{熱|ねつ}のつらい{風邪|かぜ}によく{効|き}く カゼールAAA ／ 【{効能|こうのう}・{効果|こうか}】{風邪|かぜ}の{諸症状|しょしょうじょう}（のどの{痛|いた}み、{発熱|はつねつ}、{悪寒|おかん}、{頭痛|ずつう}、{鼻水|はなみず}、{鼻|はな}づまり、くしゃみ、せき、たん、{関節|かんせつ}の{痛|いた}み、{筋肉|きんにく}の{痛|いた}み）の{緩和|かんわ}',
              vi: 'Hiệu quả cao cho cảm đau họng, cảm sốt nặng — Kazeru AAA / [Công dụng] Làm dịu các triệu chứng cảm cúm (đau họng, sốt, ớn lạnh, đau đầu, sổ mũi, nghẹt mũi, hắt hơi, ho, đờm, đau khớp, đau cơ).',
              roleTag: 'Công dụng',
            },
            {
              id: 'p2s2-ex25-p1-s2',
              jp: '【{用法|ようほう}・{用量|ようりょう}】（1{日|にち}3{回|かい}、{食後|しょくご}30{分以内|ふんいない}）：15{歳以上|さいいじょう}＝1{回|かい}3{錠|じょう} ／ 11{歳|さい}〜14{歳|さい}＝1{回|かい}2{錠|じょう} ／ 5{歳|さい}〜10{歳|さい}＝1{回|かい}1{錠|じょう} ／ 5{歳未満|さいみまん}＝{服用|ふくよう}しないこと。',
              vi: '[Cách dùng & Liều lượng] (Ngày 3 lần, trong vòng 30 phút sau bữa ăn): Từ 15 tuổi trở lên = 3 viên/lần / 11–14 tuổi = 2 viên/lần / 5–10 tuổi = 1 viên/lần / Dưới 5 tuổi = Không được dùng.',
              roleTag: 'Liều dùng theo tuổi',
            },
          ],
        },
        {
          id: 'p2s2-ex25-p2',
          sentences: [
            {
              id: 'p2s2-ex25-p2-s1',
              jp: '【{注意|ちゅうい}】1. {次|つぎ}の{人|ひと}は{服用|ふくよう}しないでください：（1）{本剤|ほんざい}によるアレルギー{症状|しょうじょう}を{起|お}こしたことがある{人|ひと}、（2）{風邪薬|かぜぐすり}・{解熱鎮痛薬|げねつちんつうやく}でぜんそくを{起|お}こしたことがある{人|ひと}、（3）5{歳未満|さいみまん}の{小児|しょうに}。',
              vi: '[Lưu ý] 1. Những người sau không được uống: (1) Từng dị ứng với thuốc này, (2) Từng bị hen suyễn do thuốc cảm/giảm đau hạ sốt, (3) Trẻ nhỏ dưới 5 tuổi.',
            },
            {
              id: 'p2s2-ex25-p2-s2',
              jp: '2. {服用時|ふくようじ}は{飲酒|いんしゅ}しないでください。',
              vi: '2. Không được uống rượu bia khi đang dùng thuốc.',
              roleTag: 'Cấm uống rượu',
            },
            {
              id: 'p2s2-ex25-p2-s3',
              jp: '3. {服用後|ふくようご}、{乗|の}り{物|もの}または{機械類|きかいるい}の{運転操作|うんてんそうさ}をしないでください。（{眠気|ねむけ}が{表|あらわ}れることがあります。）',
              vi: '3. Sau khi uống thuốc, không được lái xe hay vận hành máy móc (có thể gây buồn ngủ).',
              roleTag: 'Cấm lái xe',
            },
            {
              id: 'p2s2-ex25-p2-s4',
              jp: '4. {直射日光|ちょくしゃにっこう}の{当|あ}たらない{湿気|しっけ}のない{涼|すず}しいところに{保管|ほかん}してください。5. {小児|しょうに}の{手|て}の{届|とど}かないところに{保管|ほかん}してください。',
              vi: '4. Bảo quản nơi thoáng mát, khô ráo, tránh ánh nắng trực tiếp. 5. Để xa tầm tay trẻ em.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '用量（自分と5歳の子供）',
          contentJp: '{大人|おとな}（15{歳以上|さいいじょう}）＝3{錠|じょう} ／ 5{歳|さい}の{子供|こども}（5〜10{歳|さい}）＝1{錠|じょう}。',
          contentVi: 'Người lớn uống 3 viên; trẻ 5 tuổi uống 1 viên.',
          accent: 'contrast',
        },
        {
          label: '禁止事項（注意2・3）',
          contentJp: '{飲酒|いんしゅ}NG ・ {車|くるま}の{運転|うんてん}NG → {電車|でんしゃ}で{行|い}ってお{酒|さけ}は{飲|の}まない。',
          contentVi: 'Cấm uống rượu và cấm lái xe → đi gặp khách bằng tàu điện và không uống rượu.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{大人|おとな}は3{錠|じょう}、5{歳|さい}の{子供|こども}は1{錠|じょう}{服用|ふくよう}し、{服用後|ふくようご}は{運転|うんてん}や{飲酒|いんしゅ}を{避|さ}けて{電車|でんしゃ}で{打|う}ち{合|あ}わせに{行|い}くのが{適切|てきせつ}。',
      summaryVi:
        'Người lớn uống 3 viên, con 5 tuổi uống 1 viên; sau khi uống thuốc không lái xe và không uống rượu, nên đi tàu điện tới buổi gặp khách hàng.',
      readingTipsVi: [
        'Phân biệt giới hạn tuổi: 「〜以上」 (từ ~ trở lên, CÓ tính số đó) ↔ 「〜未満」 (dưới ~, KHÔNG tính số đó). Nên trẻ 5 tuổi thuộc nhóm 「5歳〜10歳」 (1 viên).',
      ],
      vocabNotes: [
        { term: '服用する', reading: 'ふくようする', type: 'vocab', meaningVi: 'uống thuốc (văn viết y tế)' },
        { term: '〜錠 / 〜未満', reading: '〜じょう / 〜みまん', type: 'vocab', meaningVi: '~ viên thuốc / dưới ~ (không bao gồm mốc đó)' },
        { term: '飲酒', reading: 'いんしゅ', type: 'vocab', meaningVi: 'uống rượu bia' },
        { term: '悪寒 / 緩和', reading: 'おかん / かんわ', type: 'vocab', meaningVi: 'cơn ớn lạnh / sự làm dịu nhẹ triệu chứng' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex25-q1',
          number: 1,
          promptJp: 'リンさんと{子供|こども}は{風邪|かぜ}をひいたようである。{自分|じぶん}と5{歳|さい}の{子供用|こどもよう}にこの{薬|くすり}を{買|か}った。リンさんは{夕食後|ゆうしょくご}、お{客|きゃく}さんと{打|う}ち{合|あ}わせをしなければならない。{適切|てきせつ}な{行動|こうどう}はどれか。',
          promptVi: 'Anh Rin và con dường như bị cảm nên đã mua thuốc này cho mình và con 5 tuổi. Sau bữa tối anh Rin phải đi họp với khách hàng. Hành động nào là phù hợp?',
          correctKey: '2',
          evidenceSentenceIds: ['p2s2-ex25-p1-s2', 'p2s2-ex25-p2-s2', 'p2s2-ex25-p2-s3'],
          explanationVi:
            'Người lớn uống 3 viên, trẻ 5 tuổi uống 1 viên; sau khi uống thuốc không được lái xe và không được uống rượu. Vì vậy đáp án 2 (mình uống 3 viên, con 1 viên, sau đó đi tàu điện tới gặp khách) là duy nhất đúng.',
          options: [
            {
              key: '1',
              text: '{夕食後|ゆうしょくご}、{自分|じぶん}はこの{薬|くすり}を3{錠|じょう}{飲|の}むが、{子供|こども}には2{錠|じょう}{飲|の}ませる。その{後|ご}{車|くるま}を{運転|うんてん}して、お{客|きゃく}さんに{会|あ}いに{行|い}く。',
              meaningVi: 'Sau bữa tối, mình uống 3 viên, cho con uống 2 viên, rồi lái ô tô đi gặp khách.',
              noteVi: 'Sai cả hai: Trẻ 5 tuổi chỉ uống 1 viên, và cấm lái xe sau khi uống thuốc.',
            },
            {
              key: '2',
              text: '{夕食後|ゆうしょくご}、{自分|じぶん}はこの{薬|くすり}を3{錠|じょう}{飲|の}み、{子供|こども}には1{錠|じょう}{飲|の}ませる。その{後|ご}{電車|でんしゃ}でお{客|きゃく}さんのところへ{行|い}き、{打|う}ち{合|あ}わせをする。',
              meaningVi: 'Sau bữa tối, mình uống 3 viên, cho con uống 1 viên, rồi đi tàu điện đến chỗ khách để họp.',
              noteVi: 'Đúng: Tuân thủ chính xác cả liều dùng lẫn quy định không lái xe, không uống rượu.',
            },
            {
              key: '3',
              text: '{夕食後|ゆうしょくご}、{自分|じぶん}はこの{薬|くすり}を3{錠|じょう}{飲|の}み、{子供|こども}には1{錠|じょう}{飲|の}ませる。その{後|ご}{車|くるま}を{運転|うんてん}して、お{客|きゃく}さんに{会|あ}いに{行|い}く。',
              meaningVi: 'Sau bữa tối, mình uống 3 viên, cho con uống 1 viên, rồi lái ô tô đi gặp khách.',
              noteVi: 'Sai: Cấm lái xe sau khi uống thuốc (mục 注意 3).',
            },
            {
              key: '4',
              text: '{夕食後|ゆうしょくご}、{自分|じぶん}はこの{薬|くすり}を3{錠|じょう}{飲|の}むが、{子供|こども}には2{錠|じょう}{飲|の}ませる。その{後|ご}{電車|でんしゃ}でお{客|きゃく}さんのところへ{行|い}き、お{酒|さけ}を{飲|の}みながら{打|う}ち{合|あ}わせをする。',
              meaningVi: 'Sau bữa tối, mình uống 3 viên, cho con uống 2 viên, rồi đi tàu điện đến họp và uống rượu.',
              noteVi: 'Sai cả hai: Trẻ 5 tuổi chỉ uống 1 viên, và cấm uống rượu khi dùng thuốc (mục 注意 2).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-ex26',
      badge: '例題 26 · 説明書き',
      titleVi: 'Thủ tục cấp lại thẻ từ giao thông "norimo" khi bị lỗi',
      strategyTipJp:
        '{手続|てつづ}きの{流|なが}れ{図|ず}では「{番号|ばんごう}（1→2）」と「{矢印|やじるし}」、{右側|みぎがわ}の「{必要|ひつよう}なもの」ボックスをセットで{確認|かくにん}する。',
      strategyTipVi:
        'Với sơ đồ quy trình, hãy đi theo mũi tên từ [1] → [Thời gian nhận: từ hôm sau trong vòng 14 ngày] → [2] và nhìn hộp bên phải: khi nhận thẻ mới phải nộp CẢ 2 thứ (thẻ cũ bị hỏng + phiếu hẹn cấp lại).',
      keywordsJp: ['{再発行|さいはっこう}', '{再発行整理券|さいはっこうせいりけん}', '{翌日|よくじつ}から14{日以内|にちいない}', '{使|つか}えなくなったnorimo'],
      themeVi: 'Hướng dẫn quy trình 2 bước để đổi thẻ từ đi tàu/xe buýt norimo khi thẻ gặp sự cố',
      paragraphs: [
        {
          id: 'p2s2-ex26-p1',
          sentences: [
            {
              id: 'p2s2-ex26-p1-s1',
              jp: '「norimo」が{使|つか}えなくなったとき：{何|なん}らかの{障害|しょうがい}によってnorimoが{使|つか}えなくなったときは、{再発行|さいはっこう}することができます。{再発行|さいはっこう}には、{手数料|てすうりょう}はかかりません。また、デポジットも{必要|ひつよう}ありません。',
              vi: 'Khi thẻ "norimo" không dùng được nữa: Nếu thẻ norimo bị hỏng do sự cố nào đó, quý khách có thể làm thủ tục cấp lại. Cấp lại không mất phí thủ tục và cũng không cần tiền đặt cọc.',
              roleTag: 'Quy định chung',
            },
          ],
        },
        {
          id: 'p2s2-ex26-p2',
          sentences: [
            {
              id: 'p2s2-ex26-p2-s1',
              jp: '■お{手続|てつづ}きの{流|なが}れ ［1］norimoを{利用|りよう}できる{駅|えき}にて{再発行|さいはっこう}の{申|もう}し{込|こ}みを{行|おこな}ってください。{係員|かかりいん}が「{再発行整理券|さいはっこうせいりけん}」を{発行|はっこう}します。（{申|もう}し{込|こ}み{時|じ}に{必要|ひつよう}なもの：{使|つか}えなくなったnorimo）',
              vi: '■ Quy trình thủ tục [1] Đăng ký cấp lại tại nhà ga có hỗ trợ norimo. Nhân viên ga sẽ phát "Phiếu hẹn cấp lại". (Cần mang khi đăng ký: thẻ norimo bị hỏng).',
              roleTag: 'Bước 1: Đăng ký',
            },
            {
              id: 'p2s2-ex26-p2-s2',
              jp: '↓【お{受|う}け{取|と}り{期間|きかん}】{翌日|よくじつ}から14{日以内|にちいない}（それ{以降|いこう}は{再度|さいど}お{申|もう}し{込|こ}みが{必要|ひつよう}です。）',
              vi: '↓ [Thời gian nhận thẻ] Trong vòng 14 ngày kể từ ngày hôm sau (quá hạn đó phải đăng ký lại từ đầu).',
              roleTag: 'Thời gian nhận',
            },
            {
              id: 'p2s2-ex26-p2-s3',
              jp: '↓［2］{再発行|さいはっこう}norimoのお{受|う}け{取|と}り：{申|もう}し{込|こ}み{手続|てつづ}きを{行|おこな}った{駅|えき}でお{受|う}け{取|と}りください。（{受|う}け{取|と}り{時|じ}に{必要|ひつよう}なもの：{使|つか}えなくなったnorimo ＋ {再発行整理券|さいはっこうせいりけん}）',
              vi: '↓ [2] Nhận thẻ norimo cấp lại: Nhận tại chính nhà ga đã làm thủ tục đăng ký. (Cần mang khi nhận: Thẻ norimo bị hỏng + Phiếu hẹn cấp lại).',
              roleTag: 'Bước 2: Nhận thẻ',
            },
            {
              id: 'p2s2-ex26-p2-s4',
              jp: '■{注意事項|ちゅういじこう}：・{新|あたら}しいnorimoをお{渡|わた}しするのは、{翌日以降|よくじついこう}になります。・{使|つか}えなくなったnorimoは、{再発行|さいはっこう}norimoのお{受|う}け{取|と}りまでなくさないようにしてください。・お{渡|わた}しした{再発行整理券|さいはっこうせいりけん}は{再発行|さいはっこう}できません。',
              vi: '■ Lưu ý: ・Thẻ mới chỉ được giao từ ngày hôm sau trở đi. ・Giữ cẩn thận thẻ norimo hỏng cho đến lúc nhận thẻ mới. ・Phiếu hẹn cấp lại sẽ không được cấp lại nếu làm mất.',
              roleTag: 'Lưu ý quan trọng',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '受け取り可能日',
          contentJp: '{翌日|よくじつ}から14{日以内|にちいない}（{当日|とうじつ}NG、3{週間後|しゅうかんご}＝21{日後|にちご}もNG）。',
          contentVi: 'Từ ngày hôm sau trong vòng 14 ngày (trong cùng ngày không nhận được; 3 tuần sau đã quá hạn).',
          accent: 'contrast',
        },
        {
          label: '受け取り時に渡すもの',
          contentJp: '{再発行整理券|さいはっこうせいりけん} ＋ {使|つか}えなくなったnorimo の{両方|りょうほう}が{必須|ひつよう}！',
          contentVi: 'Bắt buộc mang CẢ 2 thứ: Phiếu hẹn cấp lại + Thẻ norimo hỏng.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{駅|えき}で{再発行整理券|さいはっこうせいりけん}をもらい、{翌日|よくじつ}から14{日以内|にちいない}にもう{一度|いちど}{駅|えき}へ{行|い}って、{再発行整理券|さいはっこうせいりけん}と{使|つか}えなくなったnorimoの{両方|りょうほう}を{渡|わた}す。',
      summaryVi:
        'Nhận phiếu hẹn cấp lại tại ga, sau đó quay lại ga trong vòng 14 ngày kể từ ngày hôm sau và nộp cả phiếu hẹn lẫn thẻ norimo cũ bị hỏng.',
      readingTipsVi: [
        'Khi đọc hướng dẫn có nhiều đồ cần mang (A ＋ B), kiểm tra kỹ đáp án nhiễu hay cố tình bỏ thiếu 1 món (như đáp án 4 thiếu thẻ hỏng).',
      ],
      vocabNotes: [
        { term: '再発行', reading: 'さいはっこう', type: 'vocab', meaningVi: 'cấp lại (thẻ, giấy tờ)' },
        { term: '手数料 / デポジット', reading: 'てすうりょう', type: 'vocab', meaningVi: 'phí thủ tục / tiền đặt cọc (deposit)' },
        { term: '翌日', reading: 'よくじつ', type: 'vocab', meaningVi: 'ngày hôm sau' },
        { term: '障害', reading: 'しょうがい', type: 'vocab', meaningVi: 'sự cố, trục trặc kỹ thuật' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex26-q1',
          number: 1,
          promptJp: 'norimoが{急|きゅう}に{使|つか}えなくなってしまった。{新|あたら}しいnorimoに{取|と}り{替|か}えてもらう{適切|てきせつ}な{方法|ほうほう}はどれか。',
          promptVi: 'Thẻ norimo đột nhiên không dùng được nữa. Cách phù hợp để đổi lấy thẻ norimo mới là cách nào?',
          correctKey: '1',
          evidenceSentenceIds: ['p2s2-ex26-p2-s1', 'p2s2-ex26-p2-s2', 'p2s2-ex26-p2-s3'],
          explanationVi:
            'Phải đến ga lấy phiếu hẹn cấp lại, quay lại trong vòng 14 ngày kể từ ngày hôm sau (翌日〜14日以内) và nộp CẢ phiếu hẹn cấp lại LẪN thẻ norimo hỏng. Đáp án 1 chính xác.',
          options: [
            {
              key: '1',
              text: 'norimoが{使|つか}える{駅|えき}で{再発行整理券|さいはっこうせいりけん}をもらう。→{次|つぎ}の{日|ひ}、もう{一度|いちど}{駅|えき}へ{行|い}く。→{再発行整理券|さいはっこうせいりけん}と{使|つか}えなくなったnorimoを{渡|わた}す。',
              meaningVi: 'Lấy phiếu hẹn tại ga → Hôm sau quay lại ga → Nộp phiếu hẹn và thẻ norimo hỏng.',
              noteVi: 'Đúng: Khớp cả thời gian (hôm sau) lẫn giấy tờ/thẻ cần nộp (cả 2 thứ).',
            },
            {
              key: '2',
              text: 'norimoが{使|つか}える{駅|えき}で{再発行整理券|さいはっこうせいりけん}をもらう。→3{週間後|しゅうかんご}、もう{一度|いちど}{駅|えき}へ{行|い}く。→{再発行整理券|さいはっこうせいりけん}を{渡|わた}す。',
              meaningVi: 'Lấy phiếu hẹn → 3 tuần sau quay lại ga → Nộp phiếu hẹn.',
              noteVi: 'Sai cả hai: 3 tuần sau đã quá hạn 14 ngày, và thiếu thẻ norimo hỏng.',
            },
            {
              key: '3',
              text: 'norimoが{使|つか}える{駅|えき}で{再発行整理券|さいはっこうせいりけん}をもらう。→{同|おな}じ{日|ひ}、もう{一度|いちど}{駅|えき}へ{行|い}く→{再発行整理券|さいはっこうせいりけん}と{使|つか}えなくなったnorimoを{渡|わた}す。',
              meaningVi: 'Lấy phiếu hẹn → Cùng ngày hôm đó quay lại ga → Nộp phiếu hẹn và thẻ hỏng.',
              noteVi: 'Sai: Thẻ mới chỉ nhận được từ ngày hôm sau trở đi (翌日以降).',
            },
            {
              key: '4',
              text: 'norimoが{使|つか}える{駅|えき}で{再発行整理券|さいはっこうせいりけん}をもらう。→{次|つぎ}の{日|ひ}、もう{一度|いちど}{駅|えき}へ{行|い}く→{再発行整理券|さいはっこうせいりけん}を{渡|わた}す。',
              meaningVi: 'Lấy phiếu hẹn → Hôm sau quay lại ga → Nộp phiếu hẹn.',
              noteVi: 'Sai: Thiếu thẻ norimo bị hỏng (受け取り時に必要なもの).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr50',
      badge: '練習 50 · 説明書き',
      titleVi: 'Hướng dẫn ăn uống trước khi nội soi dạ dày (胃カメラ検査)',
      strategyTipJp:
        '「●{前日夜|ぜんじつよる}」の{禁止食品|きんししょくひん}（{海藻|かいそう}・きのこ・{香辛料|こうしんりょう}・アルコール）と「●{当日朝|とうじつあさ}」（{何|なに}も{食|た}べない／{水|みず}・お{茶|ちゃ}はOK）を{整理|せいり}して{選択肢|せんたくし}を{消去|しょうきょ}する。',
      strategyTipVi:
        'Gạch ngay danh sách CẤM tối hôm trước (rong biển, nấm, gia vị cay, rượu bia) và sáng hôm khám (KHÔNG ăn gì, chỉ được uống nước/trà) rồi loại trừ từng đáp án.',
      keywordsJp: ['{胃|い}カメラ{検査|けんさ}', '{海藻|かいそう}', '{控|ひか}えてください', '{何|なに}も{食|た}べずに'],
      themeVi: 'Phiếu dặn dò chế độ ăn uống trước tối và sáng ngày đi nội soi dạ dày tại Bệnh viện Yamadamachi',
      paragraphs: [
        {
          id: 'p2s2-pr50-p1',
          sentences: [
            {
              id: 'p2s2-pr50-p1-s1',
              jp: '{胃|い}カメラ{検査|けんさ} ／ ヘンドラ・チャン{殿|どの} ／ {検査日時|けんさにちじ}：11{月|がつ}8{日|か}{午前|ごぜん}9{時半|じはん}（{検査|けんさ}の30{分前|ふんまえ}までに{受付|うけつけ}を{済|す}ませてください） ／ {担当|たんとう}：{山下|やました}',
              vi: 'Nội soi dạ dày / Kính gửi ông Hendra Chan / Thời gian khám: 9:30 sáng ngày 8/11 (Hoàn tất tiếp nhận trước giờ khám 30 phút) / Phụ trách: Yamashita.',
              roleTag: 'Thông tin lịch khám',
            },
          ],
        },
        {
          id: 'p2s2-pr50-p2',
          sentences: [
            {
              id: 'p2s2-pr50-p2-s1',
              jp: '【{注意事項|ちゅういじこう}】●{前日夜|ぜんじつよる}：{検査前日|けんさぜんじつ}の{夕食|ゆうしょく}は{軽目|かるめ}にしてください。のりなどの{海藻|かいそう}、きのこ{類|るい}など{消化|しょうか}の{悪|わる}いもの、{香辛料|こうしんりょう}は{控|ひか}えてください。アルコールは{飲|の}まないでください。{水|みず}、お{茶|ちゃ}などの{水分|すいぶん}は{取|と}っても{構|かま}いません。',
              vi: '[Lưu ý] ● Tối hôm trước: Bữa tối trước ngày khám nên ăn nhẹ. Tránh các thực phẩm khó tiêu như rong biển (tảo nori...), các loại nấm và gia vị cay nồng. Không uống rượu bia. Có thể uống nước lọc, trà và các loại nước.',
              roleTag: 'Tối hôm trước',
            },
            {
              id: 'p2s2-pr50-p2-s2',
              jp: '●{当日朝|とうじつあさ}：{朝|あさ}から{何|なに}も{食|た}べずに{病院|びょういん}へおいでください。{水|みず}、お{茶|ちゃ}などの{水分|すいぶん}は{取|と}っても{構|かま}いません。{何|なに}かわからないことがありましたら、お{気軽|きがる}にお{尋|たず}ねください。{山田町病院|やまだまちびょういん}',
              vi: '● Sáng ngày khám: Xin đến bệnh viện mà không ăn bất cứ thứ gì từ sáng. Có thể uống nước lọc, trà. Nếu có thắc mắc xin đừng ngại hỏi. Bệnh viện Yamadamachi.',
              roleTag: 'Sáng ngày khám',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '前日夜（NGリスト）',
          contentJp: '×{海藻|かいそう}（のり等）・きのこ・{香辛料|こうしんりょう} ／ ×アルコール（ワイン等）。',
          contentVi: 'Cấm tối hôm trước: Rong biển (loại đáp án 2), rượu vang (loại đáp án 1).',
          accent: 'contrast',
        },
        {
          label: '当日朝（NGリスト）',
          contentJp: '×{食|た}べ{物|もの}（トースト等） ／ ○{水|みず}・お{茶|ちゃ}・{何|なに}も{口|くち}にしない。',
          contentVi: 'Cấm sáng hôm khám: Ăn bất cứ thứ gì (loại đáp án 4 có bánh mì nướng).',
          accent: 'main',
        },
      ],
      summaryJp:
        '{前日|ぜんじつ}の{夜|よる}は{海藻|かいそう}・きのこ・{酒|さけ}を{避|さ}けた{軽|かる}い{食事|しょくじ}（{野菜|やさい}の{煮物|にもの}、{魚|さかな}の{塩焼|しおや}きとお{茶|ちゃ}）、{当日朝|とうじつあさ}は{何|なに}も{口|くち}にしないのが{適切|てきせつ}。',
      summaryVi:
        'Tối hôm trước ăn nhẹ tránh rong biển, nấm và rượu bia (rau hầm, cá nướng muối và trà); sáng hôm khám không ăn gì là hoàn toàn phù hợp.',
      readingTipsVi: [
        '「〜を控える (ひかえる)」 trong hướng dẫn y tế có nghĩa là "hạn chế / tránh dùng ~".',
      ],
      vocabNotes: [
        { term: '検査', reading: 'けんさ', type: 'vocab', meaningVi: 'kiểm tra y tế, xét nghiệm' },
        { term: '海藻', reading: 'かいそう', type: 'vocab', meaningVi: 'rong biển, tảo biển' },
        { term: '控える', reading: 'ひかえる', type: 'vocab', meaningVi: 'hạn chế, kiêng, tránh' },
        { term: '〜ても構いません', reading: '〜てもかまいません', type: 'grammar', meaningVi: 'làm ~ cũng không sao / được phép ~' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr50-q1',
          number: 1,
          promptJp: '{検査前日|けんさぜんじつ}の{夜|よる}と、{当日朝|とうじつあさ}の{食事内容|しょくじないよう}について、{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Về thực đơn tối hôm trước và sáng hôm khám nội soi, phương án nào phù hợp nhất?',
          correctKey: '3',
          evidenceSentenceIds: ['p2s2-pr50-p2-s1', 'p2s2-pr50-p2-s2'],
          explanationVi:
            'Đáp án 1 có rượu vang (cấm), đáp án 2 có salad rong biển (cấm), đáp án 4 có bánh mì nướng sáng hôm khám (cấm). Chỉ đáp án 3 (tối ăn rau hầm, cá nướng muối, trà; sáng không ăn uống gì) hoàn toàn hợp lệ.',
          options: [
            {
              key: '1',
              text: '{前日|ぜんじつ}の{夜|よる}は、サンドイッチ{少々|しょうしょう}とワイン1{杯|ぱい}。{当日|とうじつ}の{朝|あさ}は{何|なに}も{口|くち}にしない。',
              meaningVi: 'Tối hôm trước ăn ít bánh mì kẹp và 1 ly rượu vang. Sáng hôm khám không ăn uống gì.',
              noteVi: 'Sai: Tối hôm trước cấm uống rượu (アルコールは飲まないでください).',
            },
            {
              key: '2',
              text: '{前日|ぜんじつ}の{夜|よる}は、{海藻|かいそう}サラダとハンバーグ。{当日|とうじつ}の{朝|あさ}は、{紅茶|こうちゃ}1{杯|ぱい}。',
              meaningVi: 'Tối hôm trước ăn salad rong biển và thịt băm bít tết. Sáng hôm khám uống 1 tách trà đen.',
              noteVi: 'Sai: Tối hôm trước phải kiêng rong biển (海藻は控えてください).',
            },
            {
              key: '3',
              text: '{前日|ぜんじつ}の{夜|よる}は、{野菜|やさい}の{煮物|にもの}、{魚|さかな}の{塩焼|しおや}きとお{茶|ちゃ}。{当日|とうじつ}の{朝|あさ}は{何|なに}も{口|くち}にしない。',
              meaningVi: 'Tối hôm trước ăn rau hầm, cá nướng muối và uống trà. Sáng hôm khám không ăn uống gì.',
              noteVi: 'Đúng: Không vi phạm bất kỳ quy định cấm kỵ nào của cả tối hôm trước lẫn sáng hôm khám.',
            },
            {
              key: '4',
              text: '{前日|ぜんじつ}の{夜|よる}は、さしみとご{飯|はん}と{野菜|やさい}のみそ{汁|しる}。{当日|とうじつ}の{朝|あさ}は、トースト1{枚|まい}と{水|みず}1{杯|ぱい}。',
              meaningVi: 'Tối hôm trước ăn sashimi, cơm, canh miso rau. Sáng hôm khám ăn 1 lát bánh mì nướng và 1 ly nước.',
              noteVi: 'Sai: Sáng hôm khám tuyệt đối không được ăn gì (朝から何も食べずに).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr51',
      badge: '練習 51 · 説明書き',
      titleVi: 'Hướng dẫn đổi trả hàng mua qua mạng (ヘルシーL)',
      strategyTipJp:
        '「{返品|へんぴん}（{交換|こうかん}ではない）」「お{支払|しはら}い{済|ず}み」という2つの{条件|じょうけん}に{合|あ}わせて、{送|おく}り{方|かた}（{商品|しょうひん}とシートを{同封|どうふう}・{宅配便着払|たくはいびんちゃくばら}い）と{記入事項|きにゅうじこう}（{返品理由|へんぴんりゆう}・{返金先銀行口座|へんきんさきぎんこうこうざ}）を{確認|かくにん}する。',
      strategyTipVi:
        'Chị Maria muốn TRẢ HÀNG (返品) và ĐÃ THANH TOÁN (お支払い済み). Kiểm tra 3 yêu cầu bắt buộc: (1) Điền lý do trả hàng + tài khoản ngân hàng nhận tiền hoàn vào tờ 「返品・交換シート」; (2) Gửi kèm tờ này CÙNG với sản phẩm (商品とともにご返送); (3) Gửi chuyển phát nhanh người nhận trả cước (宅配便・着払い).',
      keywordsJp: ['{返品|へんぴん}・{交換|こうかん}シート', '{商品|しょうひん}とともにご{返送|へんそう}', '{着払|ちゃくばら}い', '{返金先|へんきんさき}'],
      themeVi: 'Hướng dẫn thủ tục hoàn trả hàng và hoàn tiền của shop bán hàng trực tuyến Healthy L',
      paragraphs: [
        {
          id: 'p2s2-pr51-p1',
          sentences: [
            {
              id: 'p2s2-pr51-p1-s1',
              jp: '{商品|しょうひん}の{返品|へんぴん}・{交換|こうかん}について：ヘルシーLでは、お{客様|きゃくさま}に{安心|あんしん}してご{使用|しよう}いただくため、{商品|しょうひん}にご{満足|まんぞく}いただけない{場合|ばあい}は{返品|へんぴん}・{交換|こうかん}を{承|うけたまわ}ります。',
              vi: 'Về việc trả hàng và đổi hàng: Tại Healthy L, để quý khách yên tâm sử dụng, chúng tôi nhận trả/đổi hàng nếu quý khách không hài lòng với sản phẩm.',
              roleTag: 'Chính sách chung',
            },
            {
              id: 'p2s2-pr51-p1-s2',
              jp: '○{返品|へんぴん}・{交換方法|こうかんほうほう}：{以下|いか}の「{返品|へんぴん}・{交換|こうかん}シート」にご{記入|きにゅう}の{上|うえ}、{商品|しょうひん}とともにご{返送|へんそう}ください。',
              vi: '○ Cách thức trả/đổi hàng: Vui lòng điền vào "Phiếu trả/đổi hàng" bên dưới và gửi trả lại CÙNG với sản phẩm.',
              roleTag: 'Gửi phiếu kèm hàng',
            },
            {
              id: 'p2s2-pr51-p1-s3',
              jp: '＊{商品|しょうひん}は{宅配便|たくはいびん}（{着払|ちゃくばら}い）でご{返送|へんそう}ください。その{際|さい}、{今後|こんご}のより{良|よ}い{商品|しょうひん}とサービスのために、ご{満足|まんぞく}いただけない{理由|りゆう}をお{知|し}らせください。',
              vi: '* Vui lòng gửi trả sản phẩm qua dịch vụ chuyển phát nhanh (người nhận trả cước - chakubarai). Khi đó, xin cho biết lý do quý khách chưa hài lòng để chúng tôi cải thiện sản phẩm và dịch vụ.',
              roleTag: 'Chuyển phát 着払い & Lý do',
            },
          ],
        },
        {
          id: 'p2s2-pr51-p2',
          sentences: [
            {
              id: 'p2s2-pr51-p2-s1',
              jp: '・お{支払|しはら}いがまだの{場合|ばあい}：{商品代金|しょうひんだいきん}のお{支払|しはら}いの{必要|ひつよう}はありません。そのままご{返送|へんそう}ください。',
              vi: '・Trường hợp chưa thanh toán: Không cần trả tiền hàng, cứ gửi trả lại như vậy.',
            },
            {
              id: 'p2s2-pr51-p2-s2',
              jp: '・お{支払|しはら}い{済|ず}みの{場合|ばあい}：{返品|へんぴん}をご{希望|きぼう}のお{客様|きゃくさま}は、{返金先|へんきんさき}をご{記入|きにゅう}ください。{商品|しょうひん}の{交換|こうかん}をご{希望|きぼう}されるお{客様|きゃくさま}は、{交換商品|こうかんしょうひん}の{番号|ばんごう}と{商品数|しょうひんすう}をご{記入|きにゅう}ください。{差額|さがく}を{後|のち}ほど{返金|へんきん}、または{請求|せいきゅう}いたします。',
              vi: '・Trường hợp đã thanh toán: Quý khách muốn trả hàng vui lòng điền thông tin nơi nhận hoàn tiền. Quý khách muốn đổi hàng điền mã và số lượng sản phẩm muốn đổi (chênh lệch sẽ được hoàn hoặc thu thêm sau).',
              roleTag: 'Trường hợp đã thanh toán',
            },
            {
              id: 'p2s2-pr51-p2-s3',
              jp: '≪{返品|へんぴん}・{交換|こうかん}シート≫ ［{商品名|しょうひんめい}：ウォーキング・シューズ（{赤|あか}） ／ {返品|へんぴん}・{交換理由|こうかんりゆう}］ お{支払|しはら}い{済|ず}みの{際|さい}は{必|かなら}ず{下記事項|かきじこう}をご{記入|きにゅう}ください：＿＿{銀行|ぎんこう} ＿＿{支店|してん} ／ {口座番号|こうざばんごう} ／ {名義人|めいぎにん}（カタカナ）',
              vi: '<<Phiếu trả/đổi hàng>> [Tên SP: Giày đi bộ (Đỏ) / Lý do trả/đổi] Khi đã thanh toán bắt buộc điền: Ngân hàng __ Chi nhánh __ / Số tài khoản / Tên chủ tài khoản (Katakana).',
              roleTag: 'Nội dung phiếu trả hàng',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: 'シートに書くこと',
          contentJp: '①{返品理由|へんぴんりゆう} ＋ ②{返金先|へんきんさき}の{銀行口座情報|ぎんこうこうざじょうほう}（{支払|しはら}い{済|ず}みのため）。',
          contentVi: 'Ghi vào phiếu: (1) Lý do trả hàng + (2) Thông tin tài khoản ngân hàng nhận tiền hoàn.',
          accent: 'contrast',
        },
        {
          label: '返送の方法',
          contentJp: 'シートを{商品|しょうひん}に{同封|どうふう}（＝{一緒|いっしょ}に{入|い}れる）し、{着払|ちゃくばら}いの{宅配便|たくはいびん}で{送|おく}る。',
          contentVi: 'Bỏ phiếu chung vào hộp hàng (同封) và gửi chuyển phát nhanh người nhận trả cước (着払い).',
          accent: 'main',
        },
      ],
      summaryJp:
        '「{返品|へんぴん}・{交換|こうかん}シート」に{返品理由|へんぴんりゆう}と{銀行口座|ぎんこうこうざ}を{記入|きにゅう}し、{商品|しょうひん}に{同封|どうふう}して{着払|ちゃくばら}いの{宅配便|たくはいびん}でヘルシーLに{返送|へんそう}する。',
      summaryVi:
        'Điền lý do trả hàng và số tài khoản ngân hàng vào "Phiếu trả/đổi hàng", đóng gói chung với đôi giày và gửi chuyển phát nhanh cước người nhận trả (着払い) về Healthy L.',
      readingTipsVi: [
        'Chú ý cách diễn đạt đồng nghĩa: 「商品とともにご返送ください」 (gửi trả cùng với sản phẩm) ＝ 「商品に同封して送る」 (bỏ kèm chung với sản phẩm để gửi).',
      ],
      vocabNotes: [
        { term: '返品 / 交換', reading: 'へんぴん / こうかん', type: 'vocab', meaningVi: 'trả lại hàng / đổi hàng' },
        { term: '同封する', reading: 'どうふうする', type: 'vocab', meaningVi: 'bỏ kèm chung trong cùng gói/phong bì' },
        { term: '着払い', reading: 'ちゃくばらい', type: 'vocab', meaningVi: 'người nhận trả cước vận chuyển' },
        { term: '差額 / 返金', reading: 'さがく / へんきん', type: 'vocab', meaningVi: 'số tiền chênh lệch / hoàn tiền' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr51-q1',
          number: 1,
          promptJp: 'マリアさんは{靴|くつ}の{色|いろ}が{写真|しゃしん}で{見|み}たのと{違|ちが}っていたので{返|かえ}すことにした。すでに{払|はら}ってしまったお{金|かね}を{返|かえ}してもらうにはどうすればいいか。',
          promptVi: 'Chị Maria quyết định trả lại đôi giày vì màu sắc khác với ảnh. Để được hoàn lại tiền đã thanh toán thì chị phải làm thế nào?',
          correctKey: '4',
          evidenceSentenceIds: ['p2s2-pr51-p1-s2', 'p2s2-pr51-p1-s3', 'p2s2-pr51-p2-s2', 'p2s2-pr51-p2-s3'],
          explanationVi:
            'Hướng dẫn ghi rõ: điền lý do trả hàng và tài khoản nhận tiền hoàn vào tờ 「返品・交換シート」, bỏ kèm chung với sản phẩm (商品とともにご返送) và gửi chuyển phát nhanh người nhận trả cước (着払い). Đáp án 4 khớp 100%.',
          options: [
            {
              key: '1',
              text: '{商品|しょうひん}を{宅配便|たくはいびん}でヘルシーLに{送|おく}る。「{返品|へんぴん}・{交換|こうかん}シート」に{返品理由|へんぴんりゆう}と{自分|じぶん}の{銀行口座|ぎんこうこうざ}の{情報|じょうほう}を{書|か}き{込|こ}み、{郵便|ゆうびん}で{送|おく}る。{送料|そうりょう}は{後|あと}で{返金|へんきん}される。',
              meaningVi: 'Gửi giày qua chuyển phát nhanh, còn phiếu trả hàng gửi riêng qua đường bưu điện. Phí ship hoàn lại sau.',
              noteVi: 'Sai: Phải gửi phiếu CÙNG với sản phẩm, và gửi bằng 着払い chứ không phải trả trước rồi hoàn sau.',
            },
            {
              key: '2',
              text: '{商品|しょうひん}を{着払|ちゃくばら}いの{宅配便|たくはいびん}でヘルシーLに{送|おく}る。「{返品|へんぴん}・{交換|こうかん}シート」に{自分|じぶん}の{銀行口座|ぎんこうこうざ}の{情報|じょうほう}を{書|か}き{込|こ}み、{郵便|ゆうびん}で{送|おく}る。',
              meaningVi: 'Gửi giày chuyển phát nhanh 着払い, còn phiếu trả hàng ghi số tài khoản rồi gửi riêng qua bưu điện.',
              noteVi: 'Sai: Phiếu phải gửi cùng sản phẩm (không gửi riêng qua bưu điện) và còn phải ghi lý do trả hàng.',
            },
            {
              key: '3',
              text: '「{返品|へんぴん}・{交換|こうかん}シート」に{返品理由|へんぴんりゆう}を{書|か}いて、{商品|しょうひん}と{一緒|いっしょ}にヘルシーLに{宅配便|たくはいびん}で{送|おく}る。{送料|そうりょう}は{自分|じぶん}で{払|はら}うが、{後|あと}で{返金|へんきん}される。',
              meaningVi: 'Ghi lý do vào phiếu gửi kèm giày qua chuyển phát nhanh. Tự trả phí ship rồi nhận hoàn lại sau.',
              noteVi: 'Sai: Thiếu thông tin tài khoản ngân hàng hoàn tiền và phí ship là 着払い (không tự trả trước).',
            },
            {
              key: '4',
              text: '「{返品|へんぴん}・{交換|こうかん}シート」に{返品理由|へんぴんりゆう}を{書|か}いて、{自分|じぶん}の{銀行口座|ぎんこうこうざ}の{情報|じょうほう}を{書|か}き{込|こ}み、{商品|しょうひん}に{同封|どうふう}して{宅配便|たくはいびん}でヘルシーLに{送|おく}る。{送料|そうりょう}は{着払|ちゃくばら}いにする。',
              meaningVi: 'Ghi lý do trả hàng và tài khoản ngân hàng vào phiếu, bỏ kèm chung với giày gửi chuyển phát nhanh 着払い về Healthy L.',
              noteVi: 'Đúng: Đầy đủ và chính xác tuyệt đối mọi yêu cầu trong hướng dẫn.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 4. 表・リスト (BẢNG BIỂU / DANH SÁCH)
    // =========================================================================
    {
      id: 'dokkai-p2-s2-ex27',
      badge: '例題 27 · 表・リスト',
      titleVi: 'Bảng so sánh giá mua TV trực tuyến (価格比較サイト)',
      strategyTipJp:
        '{表|ひょう}の{問題|もんだい}は{条件|じょうけん}ごとに{縦|たて}に{絞|しぼ}り{込|こ}む：①{在庫|ざいこ}あり（すぐ{届|とど}く）→ ②クレジットカード／コンビニ{払|ばら}い（ク・コ）→ ③「{価格|かかく}＋{送料|そうりょう}」の{合計|ごうけい}を{比較|ひかく}！',
      strategyTipVi:
        'Lọc bảng theo từng cột điều kiện: (1) Còn hàng giao ngay (在庫有) → (2) Chấp nhận thẻ tín dụng hoặc konbini ([ク][コ]) → (3) Cộng TỔNG giá sản phẩm + phí ship (価格＋送料) để chọn nơi rẻ nhất!',
      keywordsJp: ['{在庫|ざいこ}', '{当日発送可|とうじつはっそうか}', '{送料|そうりょう}', '{価格|かかく}＋{送料|そうりょう}'],
      themeVi: 'Bảng kết quả tìm kiếm so sánh giá TV SomyT32A trên trang web so sánh giá',
      paragraphs: [
        {
          id: 'p2s2-ex27-p1',
          sentences: [
            {
              id: 'p2s2-ex27-p1-s1',
              jp: '【1{位|い} e-Shop】{価格|かかく}：¥52,240 ／ {送料|そうりょう}：¥600 ／ {在庫|ざいこ}：{問|と}い{合|あ}わせ（{約|やく}2{週間|しゅうかん}でお{届|とど}けできます・{延長保証有|えんちょうほしょうあ}り） ／ {支払|しはら}い：［{代|だい}］［{振|ふり}］［ク］［コ］',
              vi: '[Hạng 1: e-Shop] Giá: ¥52.240 / Ship: ¥600 / Tồn kho: Cần liên hệ (giao trong khoảng 2 tuần · có bảo hành mở rộng) / Thanh toán: COD, Chuyển khoản, Thẻ tín dụng, Konbini.',
              roleTag: 'Shop 1 (Chờ 2 tuần)',
            },
            {
              id: 'p2s2-ex27-p1-s2',
              jp: '【2{位|い} アキバnet】{価格|かかく}：¥52,500 ／ {送料|そうりょう}：{無料|むりょう} ／ {在庫|ざいこ}：{問|と}い{合|あ}わせ（{納期約|のうきやく}2〜3{週間|しゅうかん}） ／ {支払|しはら}い：［{代|だい}］［{振|ふり}］',
              vi: '[Hạng 2: Akiba net] Giá: ¥52.500 / Ship: Miễn phí / Tồn kho: Liên hệ (giao 2–3 tuần) / Thanh toán: COD, Chuyển khoản.',
            },
            {
              id: 'p2s2-ex27-p1-s3',
              jp: '【2{位|い} Powerでんき】{価格|かかく}：¥52,500 ／ {送料|そうりょう}：¥1,800（{合計|ごうけい} ¥54,300） ／ {在庫|ざいこ}：{有|あ}・{当日発送可|とうじつはっそうか}（{即納|そくのう}です） ／ {支払|しはら}い：［{代|だい}］［{振|ふり}］［ク］［コ］',
              vi: '[Hạng 2: Power Denki] Giá: ¥52.500 / Ship: ¥1.800 (Tổng ¥54.300) / Tồn kho: Có sẵn · Giao trong ngày / Thanh toán: COD, Chuyển khoản, Thẻ tín dụng, Konbini.',
              roleTag: 'Ứng viên 1 (¥54.300)',
            },
            {
              id: 'p2s2-ex27-p1-s4',
              jp: '【4{位|い} {家電|かでん}のKY】{価格|かかく}：¥52,800 ／ {送料|そうりょう}：{無料|むりょう} ／ {在庫|ざいこ}：{有|あ}・すぐ{送|おく}れます ／ {支払|しはら}い：［{代|だい}］［{振|ふり}］のみ',
              vi: '[Hạng 4: Kaden no KY] Giá: ¥52.800 / Ship: Miễn phí / Tồn kho: Có sẵn · Gửi ngay / Thanh toán: Chỉ COD và Chuyển khoản.',
              roleTag: 'Loại (Không có Thẻ/Konbini)',
            },
            {
              id: 'p2s2-ex27-p1-s5',
              jp: '【4{位|い} denkiyasan】{価格|かかく}：¥52,800 ／ {送料|そうりょう}：¥600（{合計|ごうけい} ¥53,400） ／ {在庫|ざいこ}：{有|あ}・{当日発送可|とうじつはっそうか}（テレビ{等|とう}、{設置|せっち}いたします） ／ {支払|しはら}い：［{代|だい}］［{振|ふり}］［ク］［コ］',
              vi: '[Hạng 4: denkiyasan] Giá: ¥52.800 / Ship: ¥600 (Tổng ¥53.400) / Tồn kho: Có sẵn · Giao trong ngày (Có hỗ trợ lắp đặt TV) / Thanh toán: COD, Chuyển khoản, Thẻ tín dụng, Konbini.',
              roleTag: 'Ứng viên 2 (¥53.400 — Rẻ nhất!)',
            },
            {
              id: 'p2s2-ex27-p1-s6',
              jp: '【6{位|い} サカイ】{価格|かかく}：¥54,000 ／ {送料|そうりょう}：¥1,500 ／ {在庫|ざいこ}：{有|あ}・すぐ{発送|はっそう}します ／ {支払|しはら}い：［{代|だい}］［{振|ふり}］［ク］［コ］ ／ ※{凡例|はんれい}：［{代|だい}］{代引|だいび}き、［{振|ふり}］{銀行振込|ぎんこうふりこみ}、［ク］クレジットカード{支払|しはら}い、［コ］コンビニ{支払|しはら}い',
              vi: '[Hạng 6: Sakai] Giá: ¥54.000 / Ship: ¥1.500 / Tồn kho: Có sẵn · Gửi ngay / Thanh toán: Đủ 4 cách. * Chú thích ký hiệu: [代] COD, [振] Chuyển khoản ngân hàng, [ク] Thẻ tín dụng, [コ] Thanh toán tại Konbini.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '条件①②で絞り込み',
          contentJp: '{在庫有|ざいこあり} かつ ［ク］［コ］{対応|たいおう} ＝ Powerでんき ／ denkiyasan の2{店|てん}。',
          contentVi: 'Thỏa mãn giao ngay + thanh toán thẻ/konbini chỉ còn Power Denki và denkiyasan.',
          accent: 'contrast',
        },
        {
          label: '条件③ 総額比較（価格＋送料）',
          contentJp: 'Powerでんき：¥52,500＋¥1,800＝¥54,300 ／ denkiyasan：¥52,800＋¥600＝¥53,400 → denkiyasanが{最安|さいやす}！',
          contentVi: 'Cộng cả phí ship thì denkiyasan (¥53.400) rẻ hơn Power Denki (¥54.300) tận 900 yên!',
          accent: 'main',
        },
      ],
      summaryJp:
        '{在庫|ざいこ}があり、クレジットカードかコンビニ{支払|しはら}いができる2{店|てん}のうち、{送料込|そうりょうこ}みの{合計|ごうけい}が{最|もっと}も{安|やす}いのはdenkiyasan（¥53,400）である。',
      summaryVi:
        'Trong 2 cửa hàng có sẵn hàng và hỗ trợ thẻ tín dụng/konbini, denkiyasan có tổng chi phí (giá + ship = ¥53.400) rẻ nhất.',
      readingTipsVi: [
        'Bẫy kinh điển của bảng so sánh giá: Đừng chỉ nhìn cột 「価格」 (Power Denki rẻ hơn 300 yên) mà quên cộng cột 「送料」 (phí ship của Power Denki cao hơn tới 1.200 yên)!',
      ],
      vocabNotes: [
        { term: '在庫 / 即納', reading: 'ざいこ / そくのう', type: 'vocab', meaningVi: 'hàng tồn kho / giao hàng ngay lập tức' },
        { term: '当日発送可', reading: 'とうじつはっそうか', type: 'vocab', meaningVi: 'có thể xuất kho gửi ngay trong ngày' },
        { term: '納期 / 延長保証', reading: 'のうき / えんちょうほしょう', type: 'vocab', meaningVi: 'thời hạn giao hàng / bảo hành mở rộng' },
        { term: '銀行振込', reading: 'ぎんこうふりこみ', type: 'vocab', meaningVi: 'chuyển khoản ngân hàng' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-ex27-q1',
          number: 1,
          promptJp: 'キムさんは{買|か}ったテレビをすぐに{届|とど}けてほしいと{思|おも}っている。クレジットカード{支払|しはら}いかコンビニ{支払|しはら}いで、いちばん{安|やす}く{買|か}えるのはどこのショップか。',
          promptVi: 'Anh Kim muốn TV mua xong được giao ngay lập tức. Nếu thanh toán bằng thẻ tín dụng hoặc tại konbini thì mua ở shop nào rẻ nhất?',
          correctKey: '4',
          evidenceSentenceIds: ['p2s2-ex27-p1-s3', 'p2s2-ex27-p1-s5'],
          explanationVi:
            'Loại e-Shop (mất 2 tuần) và 家電のKY (không có thẻ/konbini). Còn lại Powerでんき (52.500 + 1.800 = 54.300 yên) và denkiyasan (52.800 + 600 = 53.400 yên). Rẻ nhất là denkiyasan (đáp án 4).',
          options: [
            { key: '1', text: 'e-Shop', meaningVi: 'e-Shop', noteVi: 'Sai: Hàng không có sẵn, phải mất khoảng 2 tuần mới giao.' },
            { key: '2', text: 'Powerでんき', meaningVi: 'Power Denki', noteVi: 'Sai: Tổng giá + phí ship là ¥54.300, đắt hơn denkiyasan (¥53.400).' },
            { key: '3', text: '{家電|かでん}のKY', meaningVi: 'Kaden no KY', noteVi: 'Sai: Không hỗ trợ thanh toán thẻ tín dụng [ク] hay konbini [コ].' },
            { key: '4', text: 'denkiyasan', meaningVi: 'denkiyasan', noteVi: 'Đúng: Có sẵn hàng gửi ngay, hỗ trợ [ク][コ] và tổng cộng rẻ nhất (¥53.400).' },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p2-s2-pr52',
      badge: '練習 52 · 表・リスト',
      titleVi: 'Danh sách triển lãm tại các bảo tàng mỹ thuật (美術館一覧表)',
      strategyTipJp:
        '{問|と}いの3つのキーワード「12{月|がつ}12{日|にち}」「{現代美術|げんだいびじゅつ}」「{若|わか}い{日本人画家|にほんじんがか}（{絵画|かいが}）」で{選択肢|せんたくし}の4{館|かん}だけを{素早|すばや}くチェックする。',
      strategyTipVi:
        'Chỉ cần kiểm tra đúng 4 bảo tàng xuất hiện trong đáp án theo 3 tiêu chí: (1) Còn mở cửa ngày 12/12; (2) Nghệ thuật đương đại (現代美術); (3) Họa sĩ trẻ người Nhật (若手・日本人画家).',
      keywordsJp: ['{若手|わかて}', '{現代美術|げんだいびじゅつ}', '{日本人画家|にほんじんがか}', '12{月|がつ}20{日|か}まで'],
      themeVi: 'Bảng tổng hợp thông tin triển lãm của 6 bảo tàng mỹ thuật / bảo tàng trên tạp chí thông tin',
      paragraphs: [
        {
          id: 'p2s2-pr52-p1',
          sentences: [
            {
              id: 'p2s2-pr52-p1-s1',
              jp: '【{青田|あおた}アート】『10{人|にん}の{冬|ふゆ}』：{今年|ことし}、{最|もっと}も{活躍|かつやく}した10{人|にん}の{若手|わかて}による{現代美術|げんだいびじゅつ}を{紹介|しょうかい}します。{海外|かいがい}でも{評価|ひょうか}されている{新進気鋭|しんしんきえい}の{日本人画家|にほんじんがか}たちです。（{展示期間|てんじきかん}：12{月|がつ}20{日|か}まで）',
              vi: '[Aota Art] "Mùa đông của 10 người": Giới thiệu nghệ thuật đương đại của 10 gương mặt trẻ hoạt động nổi bật nhất năm nay — các họa sĩ Nhật Bản đầy triển vọng được đánh giá cao cả ở nước ngoài. (Thời gian: đến 20/12).',
              roleTag: 'Đáp án đúng',
            },
            {
              id: 'p2s2-pr52-p1-s2',
              jp: '【{原田美術館|はらだびじゅつかん}】『アメリカ{現代美術展|げんだいびじゅつてん}』：アメリカ{現代美術|げんだいびじゅつ}の{一時代|いちじだい}を{創|つく}り{上|あ}げた、ポップアーティストたちの{作品|さくひん}を{取|と}り{上|あ}げました。（12{月|がつ}31{日|にち}まで）',
              vi: '[Bảo tàng Mỹ thuật Harada] "Triển lãm Mỹ thuật Đương đại Mỹ": Trưng bày tác phẩm các nghệ sĩ Pop Art tạo nên một thời đại của mỹ thuật đương đại Mỹ. (Đến 31/12).',
            },
            {
              id: 'p2s2-pr52-p1-s3',
              jp: '【{森山美術館|もりやまびじゅつかん}】『123{絵画展|かいがてん}』：{出品作家|しゅっぴんさっか}は{小田高|おだたか}、{中瀬道夫|なかせみちお}、{溝井聡子|みぞいさとこ}という、{注目|ちゅうもく}の{現代作家|げんだいさっか}です。それぞれの{代表的|だいひょうてき}な{絵画作品|かいがさくひん}を{並|なら}べました。（10{月|がつ}26{日|にち}〜12{月|がつ}10{日|か}）',
              vi: '[Bảo tàng Mỹ thuật Moriyama] "Triển lãm Hội họa 123": Giới thiệu tác phẩm hội họa tiêu biểu của 3 tác giả đương đại đáng chú ý Oda Takashi, Nakase Michio, Mizoi Satoko. (26/10–10/12).',
              roleTag: 'Loại (Hết hạn 10/12)',
            },
            {
              id: 'p2s2-pr52-p1-s4',
              jp: '【{三葉美術館|みつばびじゅつかん}】『{美人画展|びじんがてん}』：{江戸時代|えどじだい}、その{中|なか}でも{特|とく}に17{世紀後半|せいきこうはん}から18{世紀初|せいきはじ}めにかけての{美人画|びじんが}を{集|あつ}めました。（10{月|がつ}26{日|にち}〜12{月|がつ}31{日|にち}）',
              vi: '[Bảo tàng Mỹ thuật Mitsuba] "Triển lãm Tranh Mỹ nhân": Sưu tầm tranh mỹ nhân thời Edo, đặc biệt từ nửa cuối thế kỷ 17 đến đầu thế kỷ 18. (26/10–31/12).',
              roleTag: 'Loại (Tranh thời Edo)',
            },
            {
              id: 'p2s2-pr52-p1-s5',
              jp: '【{都立博物館|とりつはくぶつかん}】『{飛|と}べ もっと{高|たか}く』：{航空|こうくう}・{宇宙|うちゅう}の{技術開発|ぎじゅつかいはつ}の{歴史|れきし}をすべて{公開|こうかい}。（10{月|がつ}26{日|にち}〜12{月|がつ}31{日|にち}） ／ 【{山|やま}の{上|うえ}{美術館|びじゅつかん}】『{岸大助|きしだいすけ} {山|やま}で{考|かんが}えたこと』：{庭|にわ}に{置|お}かれた{彫刻|ちょうこく}の{数々|かずかず}。{特|とく}に{黒|くろ}い{石|いし}で{作|つく}られた{女性|じょせい}の{像|ぞう}は{必見|ひっけん}。（11{月|がつ}2{日|か}〜1{月|がつ}31{日|にち}）',
              vi: '[Bảo tàng Đô thị] "Bay cao hơn nữa": Lịch sử phát triển công nghệ hàng không vũ trụ (26/10–31/12). / [Bảo tàng Mỹ thuật Yamanoue] "Kishi Daisuke — Điều suy ngẫm trên núi": Các tác phẩm điêu khắc đặt ngoài vườn, đặc biệt là tượng phụ nữ bằng đá đen (2/11–31/1).',
              roleTag: 'Loại (Điêu khắc, không phải hội họa)',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '青田アート（全条件クリア）',
          contentJp: '「{若手|わかて}による{現代美術|げんだいびじゅつ}」＋「{日本人画家|にほんじんがか}」＋「12{月|がつ}20{日|か}まで（12/12OK）」。',
          contentVi: 'Aota Art thỏa mãn đủ cả 3 tiêu chí: họa sĩ trẻ Nhật Bản + mỹ thuật đương đại + mở đến 20/12.',
          accent: 'main',
        },
        {
          label: '他の選択肢の除外理由',
          contentJp: '{森山|もりやま}＝12/10{終了|しゅうりょう} ／ {三葉|みつば}＝{江戸時代|えどじだい} ／ {山|やま}の{上|うえ}＝{彫刻|ちょうこく}（{絵画|かいが}ではない）。',
          contentVi: 'Moriyama kết thúc 10/12; Mitsuba là tranh thời Edo; Yamanoue là điêu khắc chứ không phải họa sĩ/tranh.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '12{月|がつ}12{日|にち}に{若|わか}い{日本人画家|にほんじんがか}による{現代美術|げんだいびじゅつ}を{見|み}られるのは、12{月|がつ}20{日|か}まで{開催|かいさい}している「{青田|あおた}アート」である。',
      summaryVi:
        'Bảo tàng có thể xem nghệ thuật đương đại của các họa sĩ trẻ Nhật Bản vào ngày 12/12 là Aota Art (triển lãm đến hết 20/12).',
      readingTipsVi: [
        'Từ đồng nghĩa hay gặp: 「若い (trẻ)」 ↔ 「若手 (わかて = gương mặt trẻ / thế hệ trẻ)」; 「画家 (họa sĩ)」 ↔ 「絵画 (hội họa)」 ≠ 「彫刻 (điêu khắc)」.',
      ],
      vocabNotes: [
        { term: '若手', reading: 'わかて', type: 'vocab', meaningVi: 'người trẻ tuổi, gương mặt trẻ triển vọng' },
        { term: '展示 / 公開', reading: 'てんじ / こうかい', type: 'vocab', meaningVi: 'trưng bày triển lãm / công bố, mở cửa cho công chúng' },
        { term: '絵画 / 彫刻', reading: 'かいが / ちょうこく', type: 'vocab', meaningVi: 'hội họa / điêu khắc' },
        { term: '新進気鋭', reading: 'しんしんきえい', type: 'vocab', meaningVi: 'tài năng trẻ đầy nhiệt huyết và triển vọng' },
      ],
      questions: [
        {
          id: 'dokkai-p2-s2-pr52-q1',
          number: 1,
          promptJp: 'ミハイさんは{若|わか}い{日本人画家|にほんじんがか}による{現代美術|げんだいびじゅつ}を{見|み}たいと{思|おも}っている。12{月|がつ}12{日|にち}に{見|み}られる{美術館|びじゅつかん}はどこか。',
          promptVi: 'Anh Mihai muốn xem mỹ thuật đương đại của các họa sĩ trẻ người Nhật. Vào ngày 12/12 có thể xem ở bảo tàng nào?',
          correctKey: '1',
          evidenceSentenceIds: ['p2s2-pr52-p1-s1'],
          explanationVi:
            'Aota Art giới thiệu 「10人の若手による現代美術…日本人画家たち」 và mở cửa đến ngày 20/12 nên ngày 12/12 xem được. Đáp án 1 chính xác.',
          options: [
            { key: '1', text: '{青田|あおた}アート', meaningVi: 'Aota Art', noteVi: 'Đúng: Họa sĩ trẻ Nhật Bản, mỹ thuật đương đại, mở cửa đến 20/12.' },
            { key: '2', text: '{森山美術館|もりやまびじゅつかん}', meaningVi: 'Bảo tàng Mỹ thuật Moriyama', noteVi: 'Sai: Chỉ mở đến ngày 10/12 nên ngày 12/12 đã kết thúc.' },
            { key: '3', text: '{三葉美術館|みつばびじゅつかん}', meaningVi: 'Bảo tàng Mỹ thuật Mitsuba', noteVi: 'Sai: Là tranh mỹ nhân thời Edo, không phải mỹ thuật đương đại.' },
            { key: '4', text: '{山|やま}の{上|うえ}{美術館|びじゅつかん}', meaningVi: 'Bảo tàng Mỹ thuật Yamanoue', noteVi: 'Sai: Là triển lãm điêu khắc (彫刻), không phải hội họa/họa sĩ.' },
          ],
        },
      ],
    },
  ],
};
