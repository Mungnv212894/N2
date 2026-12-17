import type { ListeningUnit } from '../../types/content';

export const shinkanzenChoukaiUnit07Mock: ListeningUnit = {
  id: 'shinkanzen-choukai-u07-mock',
  bookId: 'shinkanzen-choukai',
  kind: 'listening',
  titleJp: '{模擬試験|もぎしけん}（JLPT N2 {聴解|ちょうかい}）',
  titleVi: 'Đề thi thử hoàn chỉnh JLPT N2 (Mogi Shiken)',
  subtitle:
    '31 bài nghe / 33 câu hỏi đầy đủ 5 phần chuẩn đề thi thật (CD2 B46–B80): 問題1 (5 câu), 問題2 (6 câu), 問題3 (5 câu), 問題4 (12 câu), 問題5 (3 bài / 5 câu)',
  sourcePages: 'pp. 96–103 (Đáp án & Script: 別冊 pp. 35–46)',
  tracks: [
    // =========================================================================
    // 問題1 — 課題理解 (5 câu: B46–B50)
    // =========================================================================
    {
      id: 'skc-u07-m1-01',
      badge: '問題1 · 1番',
      titleVi: 'Chuẩn bị đồ cho buổi giới thiệu tuyển dụng',
      audioSrc: '/audio/choukai/cd2/Track46.mp3',
      trackLabel: 'CD2 · B46',
      skillTipVi:
        'Bài dạng lọc danh sách đồ vật: chú ý loại trừ ngay những món 「もう入ってる」(đã cho vào rồi), 「去年は〜」(của năm ngoái) và 「〜と一緒にしてある」(đã để chung sẵn rồi).',
      spokenNotes: [
        {
          expression: 'そんとき',
          fullForm: 'そのとき',
          meaningVi: 'lúc đó (rút gọn âm mũi trong văn nói)',
        },
        {
          expression: '〜にしてある',
          fullForm: '〜にしてあります',
          meaningVi: 'đã làm sẵn ở trạng thái ~ rồi (trạng thái hoàn thành có chủ đích)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m1-01-s1',
          speaker: 'N',
          jp: '{会社|かいしゃ}で{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は{箱|はこ}に{何|なに}を{入|い}れますか。',
          vi: 'Ở công ty, người nữ và người nam đang nói chuyện. Người nữ sẽ cho những gì vào thùng?',
        },
        {
          id: 'skc-u07-m1-01-s2',
          speaker: 'F',
          jp: 'あ、{就職説明会|しゅうしょくせつめいかい}の{準備|じゅんび}？ {手伝|てつだ}おうか。{要|い}るものダンボールに{入|い}れればいいのね。',
          vi: 'À, đang chuẩn bị cho buổi giới thiệu tuyển dụng à? Để mình giúp nhé. Cứ cho những thứ cần thiết vào thùng các-tông là được nhỉ.',
        },
        {
          id: 'skc-u07-m1-01-s3',
          speaker: 'M',
          jp: 'あ、{助|たす}かるな。{配付資料|はいふしりょう}はもう{入|はい}ってるから。',
          vi: 'Ồ, đỡ quá. Tài liệu phát tay thì đã cho vào sẵn rồi nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-01-s4',
          speaker: 'F',
          jp: 'わかった。あと、アンケート{用紙|ようし}は？',
          vi: 'Mình hiểu rồi. Còn phiếu khảo sát thì sao?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-01-s5',
          speaker: 'M',
          jp: 'あ、そうだった。それと、そんときに{使|つか}うペンね。{受付|うけつけ}で{使|つか}う{名札|なふだ}もよろしく。',
          vi: 'À, đúng rồi. Cả bút dùng lúc đó nữa nhé. Nhờ bạn cho luôn cả thẻ tên dùng ở quầy tiếp tân nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-01-s6',
          speaker: 'F',
          jp: '{今年|ことし}は{記念品|きねんひん}、{配|くば}らないの？ {去年|きょねん}はシールだったよね。',
          vi: 'Năm nay không phát quà kỷ niệm à? Năm ngoái là nhãn dán (sticker) nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-01-s7',
          speaker: 'M',
          jp: 'うん。あれはあんまり{使|つか}ってもらえないから、{今年|ことし}はファイルにするって。それは{配付資料|はいふしりょう}と{一緒|いっしょ}にしてあるから。',
          vi: 'Ừ. Cái đó ít được dùng nên nghe nói năm nay đổi sang tập hồ sơ (file). Cái đó thì đã để chung sẵn với tài liệu phát tay rồi.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-01-s8',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}は{箱|はこ}に{何|なに}を{入|い}れますか。',
          vi: 'Người nữ sẽ cho những gì vào thùng?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m1-01-q1',
          number: 1,
          prompt:
            '{女|おんな}の{人|ひと}は{箱|はこ}に{何|なに}を{入|い}れますか。（ア:{配付資料|はいふしりょう} / イ:アンケート{用紙|ようし} / ウ:ペン / エ:{名札|なふだ} / オ:シール / カ:ファイル）',
          translationVi:
            'Người nữ sẽ cho những gì vào thùng? (ア: Tài liệu phát tay / イ: Phiếu khảo sát / ウ: Bút / エ: Thẻ tên / オ: Nhãn dán / カ: Tập hồ sơ)',
          options: [
            {
              key: '1',
              text: 'ア　イ　ウ　エ',
              meaningVi: 'Tài liệu phát tay, Phiếu khảo sát, Bút, Thẻ tên',
              noteVi: 'Sai vì tài liệu phát tay (ア) đã cho vào thùng sẵn rồi (もう入ってる).',
            },
            {
              key: '2',
              text: 'ア　ウ　エ　カ',
              meaningVi: 'Tài liệu phát tay, Bút, Thẻ tên, Tập hồ sơ',
              noteVi: 'Sai vì cả tài liệu phát tay (ア) lẫn tập hồ sơ (カ) đều đã cho vào sẵn cùng nhau rồi.',
            },
            {
              key: '3',
              text: 'イ　ウ　エ',
              meaningVi: 'Phiếu khảo sát, Bút, Thẻ tên',
              noteVi: 'Đúng! Ba món người nữ cần cho vào thùng là アンケート用紙 (イ), ペン (ウ) và 名札 (エ).',
            },
            {
              key: '4',
              text: 'イ　ウ　オ',
              meaningVi: 'Phiếu khảo sát, Bút, Nhãn dán',
              noteVi: 'Sai vì nhãn dán (オ) là quà kỷ niệm của năm ngoái, năm nay không dùng nữa.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Người nam nói: (1) Tài liệu phát tay (ア) đã cho vào rồi (もう入ってる); (2) Tập hồ sơ (カ) là quà năm nay thay cho nhãn dán (オ) nhưng đã để chung sẵn với tài liệu rồi (配付資料と一緒にしてある). Do đó những thứ người nữ cần cho thêm vào thùng chỉ là: phiếu khảo sát (イ), bút (ウ) và thẻ tên (エ) → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m1-02',
      badge: '問題1 · 2番',
      titleVi: 'Nội dung email thông báo của câu lạc bộ bóng đá',
      audioSrc: '/audio/choukai/cd2/Track47.mp3',
      trackLabel: 'CD2 · B47',
      skillTipVi:
        'Chú ý phân biệt việc ĐÃ gửi mail hôm thứ Hai (月曜日にメールしました / それはもう月曜日のメールで) với việc BỊ QUÊN nên hôm nay mới gửi bổ sung.',
      spokenNotes: [
        {
          expression: '〜てありますか',
          fullForm: '〜てありますか',
          meaningVi: 'đã làm sẵn ~ chưa?',
        },
        {
          expression: '〜ついでに',
          fullForm: '〜するついでに',
          meaningVi: 'nhân tiện làm ~ thì làm luôn việc khác',
        },
      ],
      script: [
        {
          id: 'skc-u07-m1-02-s1',
          speaker: 'N',
          jp: '{市民|しみん}サッカークラブの{担当者|たんとうしゃ}が{話|はな}し{合|あ}っています。{男|おとこ}の{人|ひと}は{今日|きょう}{送|おく}るメールに{何|なに}を{書|か}きますか。',
          vi: 'Các nhân viên phụ trách câu lạc bộ bóng đá công dân đang trao đổi. Người nam sẽ viết gì trong email gửi hôm nay?',
        },
        {
          id: 'skc-u07-m1-02-s2',
          speaker: 'F',
          jp: '{中川|なかがわ}さん、あさっての{練習試合|れんしゅうじあい}のこと、もうメールしてありますか。{場所|ばしょ}が{変|か}わるってこと。{間違|まちが}って{総合|そうごう}グラウンドの{方|ほう}に{行|い}かれる{方|かた}がいたら{気|き}の{毒|どく}なので。',
          vi: 'Anh Nakagawa ơi, chuyện trận đấu tập ngày kia anh đã gửi mail chưa? Chuyện đổi địa điểm ấy. Nếu có ai đi nhầm sang sân vận động tổng hợp thì tội nghiệp họ lắm.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-02-s3',
          speaker: 'M',
          jp: 'はい、{月曜日|げつようび}にメールしました。あ、でも{今度|こんど}の{場所|ばしょ}は{駐車場|ちゅうしゃじょう}がないんですよね。{忘|わす}れてました。じゃ、{今日|きょう}、それをお{知|し}らせするついでに、{時間|じかん}ももう{一度|いちど}{確認|かくにん}したほうがいいでしょうか。',
          vi: 'Vâng, tôi đã gửi mail vào thứ Hai rồi. À, nhưng địa điểm lần này không có bãi đỗ xe nhỉ. Tôi quên mất. Vậy hôm nay nhân tiện thông báo chuyện đó, tôi có nên xác nhận lại thời gian một lần nữa không?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-02-s4',
          speaker: 'F',
          jp: 'うーん、{開始時間|かいしじかん}はそのままだから、{大丈夫|だいじょうぶ}ですよ。でも、{試合|しあい}が{終|お}わったら{練習場|れんしゅうじょう}で{新|あたら}しいコーチの{紹介|しょうかい}とお{疲|つか}れ{様会|さまかい}をするから、{終|お}わる{時間|じかん}が5{時|じ}ごろになるってことも{先|さき}にお{知|し}らせしておいたほうがいいでしょうね。',
          vi: 'Ừm, giờ bắt đầu giữ nguyên nên không sao đâu. Nhưng sau khi trận đấu kết thúc sẽ giới thiệu huấn luyện viên mới và liên hoan nhẹ tại sân tập, nên chắc cũng nên báo trước rằng giờ kết thúc sẽ vào khoảng 5 giờ nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-02-s5',
          speaker: 'M',
          jp: 'ああ、それはもう{月曜日|げつようび}のメールで。',
          vi: 'À, chuyện đó tôi cũng đã viết trong email hôm thứ Hai rồi ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-02-s6',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}は{今日|きょう}{送|おく}るメールに{何|なに}を{書|か}きますか。',
          vi: 'Người nam sẽ viết gì trong email gửi hôm nay?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m1-02-q1',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}は{今日|きょう}{送|おく}るメールに{何|なに}を{書|か}きますか。',
          translationVi: 'Người nam sẽ viết gì trong email gửi hôm nay?',
          options: [
            {
              key: '1',
              text: '{場所|ばしょ}が{変|か}わること',
              meaningVi: 'Việc thay đổi địa điểm',
              noteVi: 'Sai vì chuyện đổi địa điểm đã gửi mail vào hôm thứ Hai rồi.',
            },
            {
              key: '2',
              text: '{駐車場|ちゅうしゃじょう}がないこと',
              meaningVi: 'Việc không có bãi đỗ xe',
              noteVi: 'Đúng! Người nam quên chưa báo chuyện địa điểm mới không có bãi đỗ xe nên hôm nay sẽ gửi mail bổ sung.',
            },
            {
              key: '3',
              text: '{始|はじ}まる{時間|じかん}と{駐車場|ちゅうしゃじょう}がないこと',
              meaningVi: 'Giờ bắt đầu và việc không có bãi đỗ xe',
              noteVi: 'Sai vì giờ bắt đầu giữ nguyên nên người nữ bảo không cần nhắc lại (大丈夫ですよ).',
            },
            {
              key: '4',
              text: '{終|お}わる{時間|じかん}と{場所|ばしょ}が{変|か}わること',
              meaningVi: 'Giờ kết thúc và việc thay đổi địa điểm',
              noteVi: 'Sai vì cả hai nội dung này đều đã được gửi trong email hôm thứ Hai.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Chuyện đổi địa điểm và giờ kết thúc (khoảng 5 giờ) đều đã viết trong email thứ Hai. Giờ bắt đầu giữ nguyên nên không cần nhắc lại. Chỉ có duy nhất thông tin "không có bãi đỗ xe" bị quên nên hôm nay cần gửi mail bổ sung → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m1-03',
      badge: '問題1 · 3番',
      titleVi: 'Chuẩn bị đồ đi bán hàng ở chợ trời (Flea Market)',
      audioSrc: '/audio/choukai/cd2/Track48.mp3',
      trackLabel: 'CD2 · B48',
      skillTipVi:
        'Nghe kỹ đánh giá của senpai về từng món đồ: món nào 「要るね」「もっと〜ないと」「〜の方が喜ばれる」 thì cần chuẩn bị thêm; món nào người nam đã có sẵn mà senpai chê không hợp thì loại.',
      spokenNotes: [
        {
          expression: '〜ないと……',
          fullForm: '〜ないといけない（だめだ）',
          meaningVi: 'phải có ~ mới được (lược vế sau trong văn nói)',
        },
        {
          expression: 'どっと来る',
          meaningVi: 'ùa đến cùng một lúc (khách hàng kéo đến đông)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m1-03-s1',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}が{先輩|せんぱい}にフリーマーケットに{必要|ひつよう}な{物|もの}について{聞|き}いています。{男|おとこ}の{人|ひと}はこれから{何|なに}を{準備|じゅんび}しますか。',
          vi: 'Người nam đang hỏi tiền bối về những vật dụng cần thiết cho chợ trời. Từ giờ người nam sẽ chuẩn bị những gì?',
        },
        {
          id: 'skc-u07-m1-03-s2',
          speaker: 'M',
          jp: 'フリーマーケットで{物|もの}を{売|う}るの{初|はじ}めてなんですが、ほかに{必要|ひつよう}な{物|もの}があったら、{教|おし}えていただけますか。{売|う}る{物|もの}は{一応|いちおう}ここにまとめてあるんですけど……。',
          vi: 'Đây là lần đầu em bán đồ ở chợ trời, nếu còn cần thứ gì khác thì chị chỉ giúp em được không ạ? Đồ để bán thì em đã gom sẵn ở đây rồi...',
        },
        {
          id: 'skc-u07-m1-03-s3',
          speaker: 'F',
          jp: 'えーと。まずは、これみんな{並|なら}べるんだから、{下|した}に{敷|し}く{大|おお}きいシートが{要|い}るね。{毛布|もうふ}ぐらいの{大|おお}きさの。',
          vi: 'Ừm. Trước hết, vì sẽ bày hết chỗ này ra nên cần một tấm bạt lớn để trải bên dưới nhé. Cỡ bằng cái chăn ấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-03-s4',
          speaker: 'M',
          jp: 'わかりました。',
          vi: 'Em hiểu rồi ạ.',
        },
        {
          id: 'skc-u07-m1-03-s5',
          speaker: 'F',
          jp: '{値札|ねふだ}はもう{付|つ}けてあるね。あと、これ、お{金|かね}を{入|い}れる{袋|ふくろ}だよね。あ、お{釣|つ}り、{用意|ようい}してある？',
          vi: 'Nhãn giá thì đã gắn sẵn rồi nhỉ. Còn cái này là túi đựng tiền đúng không. À, em đã chuẩn bị tiền thối chưa?',
        },
        {
          id: 'skc-u07-m1-03-s6',
          speaker: 'M',
          jp: 'これぐらいで、{足|た}りるでしょうか。',
          vi: 'Chừng này liệu có đủ không ạ?',
        },
        {
          id: 'skc-u07-m1-03-s7',
          speaker: 'F',
          jp: 'もっと{細|こま}かいお{金|かね}がないと……。あと、この{紙|かみ}は、{何|なに}？',
          vi: 'Phải có thêm nhiều tiền lẻ hơn nữa mới được... Với lại giấy này là để làm gì thế?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-03-s8',
          speaker: 'M',
          jp: 'ああ、これは{包|つつ}む{紙|かみ}です。',
          vi: 'À, đây là giấy để gói đồ ạ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-03-s9',
          speaker: 'F',
          jp: 'うーん、どっとお{客|きゃく}さんが{来|く}ると、{包|つつ}んでる{時間|じかん}、ないかもしれないよ。ぽんと{袋|ふくろ}に{入|い}れてすぐ{渡|わた}せるようにしたほうがいいんじゃないかな。{袋|ふくろ}は{大小|だいしょう}できるだけたくさんあったほうがいいね。',
          vi: 'Ừm, nếu khách kéo đến ùa một lúc thì chắc không có thời gian gói đâu. Nên chuẩn bị để bỏ tọt vào túi rồi đưa ngay thì hơn đấy. Túi lớn nhỏ có càng nhiều càng tốt nhé.',
        },
        {
          id: 'skc-u07-m1-03-s10',
          speaker: 'M',
          jp: 'じゃ、こんなレジ{袋|ぶくろ}でいいでしょうか。',
          vi: 'Vậy túi ni-lông siêu thị kiểu này có được không ạ?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-03-s11',
          speaker: 'F',
          jp: 'うーん、{紙袋|かみぶくろ}の{方|ほう}が{喜|よろこ}ばれると{思|おも}うけど。',
          vi: 'Ừm, chị nghĩ túi giấy sẽ được khách thích hơn đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-03-s12',
          speaker: 'M',
          jp: 'わかりました。',
          vi: 'Em hiểu rồi ạ.',
        },
        {
          id: 'skc-u07-m1-03-s13',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}はこれから{何|なに}を{準備|じゅんび}しますか。',
          vi: 'Từ giờ người nam sẽ chuẩn bị những gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m1-03-q1',
          number: 1,
          prompt:
            '{男|おとこ}の{人|ひと}はこれから{何|なに}を{準備|じゅんび}しますか。（ア:シート / イ:{細|こま}かいお{金|かね} / ウ:{紙|かみ} / エ:レジ{袋|ぶくろ} / オ:{紙袋|かみぶくろ}）',
          translationVi:
            'Từ giờ người nam sẽ chuẩn bị những gì? (ア: Tấm bạt / イ: Tiền lẻ / ウ: Giấy gói / エ: Túi ni-lông / オ: Túi giấy)',
          options: [
            {
              key: '1',
              text: 'ア　イ',
              meaningVi: 'Tấm bạt, Tiền lẻ',
              noteVi: 'Thiếu túi giấy (オ) được tiền bối khuyên chuẩn bị ở cuối đoạn.',
            },
            {
              key: '2',
              text: 'ア　イ　オ',
              meaningVi: 'Tấm bạt, Tiền lẻ, Túi giấy',
              noteVi: 'Đúng! Cần chuẩn bị thêm tấm bạt lớn (ア), tiền lẻ (イ) và túi giấy (オ).',
            },
            {
              key: '3',
              text: 'ア　ウ',
              meaningVi: 'Tấm bạt, Giấy gói',
              noteVi: 'Sai vì giấy gói (ウ) người nam đã có sẵn và tiền bối khuyên không nên gói mất thời gian.',
            },
            {
              key: '4',
              text: 'イ　オ',
              meaningVi: 'Tiền lẻ, Túi giấy',
              noteVi: 'Thiếu tấm bạt trải (ア) được nhắc ngay đầu hội thoại.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Tiền bối lần lượt yêu cầu chuẩn bị: (1) Tấm bạt lớn để trải hàng (シート — ア), (2) Thêm nhiều tiền lẻ để thối (細かいお金 — イ), (3) Túi giấy thay vì giấy gói hay túi ni-lông (紙袋 — オ) → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m1-04',
      badge: '問題1 · 4番',
      titleVi: 'Kế hoạch ngày cuối chuyến du lịch trước khi về',
      audioSrc: '/audio/choukai/cd2/Track49.mp3',
      trackLabel: 'CD2 · B49',
      skillTipVi:
        'Bài có 2 yếu tố cần ghép: (1) gửi hành lý ở đâu (khách sạn vs nhà ga) và (2) đi đâu trước (đi xe buýt ra biển vs đi xem cửa hàng). Chú ý câu chốt cuối của người nữ làm người nam đổi ý gửi hành lý ở nhà ga.',
      spokenNotes: [
        {
          expression: '〜てくれば？',
          fullForm: '〜てきたらどうですか',
          meaningVi: 'hay là bạn đi ~ về đi? (gợi ý nhẹ nhàng)',
        },
        {
          expression: '足を伸ばす（あしをのばす）',
          meaningVi: 'tiện đường đi xa thêm một chút',
        },
      ],
      script: [
        {
          id: 'skc-u07-m1-04-s1',
          speaker: 'N',
          jp: '{旅行先|りょこうさき}のホテルで{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は{今|いま}から{何|なに}をしますか。',
          vi: 'Ở khách sạn tại nơi du lịch, người nam và người nữ đang nói chuyện. Từ bây giờ người nam sẽ làm gì?',
        },
        {
          id: 'skc-u07-m1-04-s2',
          speaker: 'F',
          jp: 'あー、{今日|きょう}もう{帰|かえ}るんだー。{旅行|りょこう}{楽|たの}しかったね。',
          vi: 'Á, hôm nay đã phải về rồi à. Chuyến đi vui quá nhỉ.',
        },
        {
          id: 'skc-u07-m1-04-s3',
          speaker: 'M',
          jp: 'うん。{帰|かえ}りの{電車|でんしゃ}まではまだ{時間|じかん}あるからさ、それまで{何|なに}しようか。',
          vi: 'Ừ. Đến giờ tàu về vẫn còn thời gian mà, từ giờ đến lúc đó làm gì đây?',
        },
        {
          id: 'skc-u07-m1-04-s4',
          speaker: 'F',
          jp: 'まず……{公園|こうえん}、どうかな。',
          vi: 'Trước hết... công viên thì sao nhỉ?',
        },
        {
          id: 'skc-u07-m1-04-s5',
          speaker: 'M',
          jp: 'でも{天気|てんき}、あんまりよくないからね。',
          vi: 'Nhưng thời tiết không được đẹp lắm mà.',
        },
        {
          id: 'skc-u07-m1-04-s6',
          speaker: 'F',
          jp: 'たしかに。あ、でも{公園|こうえん}の{中|なか}に{美術館|びじゅつかん}があるよ。ここ、いいんじゃない？',
          vi: 'Đúng thật. À, nhưng trong công viên có bảo tàng mỹ thuật đấy. Chỗ này hay không?',
        },
        {
          id: 'skc-u07-m1-04-s7',
          speaker: 'M',
          jp: 'それより{僕|ぼく}はやっぱりあの{海|うみ}、{最後|さいご}にもう{一度|いちど}{見|み}たいなあ。それと、{昨日|きのう}{閉|し}まってた{店|みせ}。',
          vi: 'Thay vì thế anh vẫn muốn ngắm lại biển đó một lần cuối. Với lại cửa hàng hôm qua đóng cửa nữa.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-04-s8',
          speaker: 'F',
          jp: '{海|うみ}は{公園|こうえん}の3つ{先|さき}のバス{停|てい}でしょ？ わたしだけ{公園前|こうえんまえ}で{降|お}りるから、ちょっと{足|あし}を{伸|の}ばして{見|み}てくれば？ {昨日|きのう}の{店|みせ}は{駅前|えきまえ}だったから、{後|あと}で{電車|でんしゃ}に{乗|の}る{前|まえ}に{一緒|いっしょ}に{見|み}ようよ。',
          vi: 'Biển cách công viên 3 bến xe buýt đúng không? Để mình em xuống ở bến trước công viên, còn anh cứ đi thêm một đoạn nữa ra ngắm biển nhé? Cửa hàng hôm qua ở ngay trước ga nên lát nữa trước khi lên tàu mình cùng xem sau.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-04-s9',
          speaker: 'M',
          jp: 'うん、じゃ、チェックアウトして、フロントに{荷物|にもつ}{預|あず}けて、{出|で}かけよう。',
          vi: 'Ừ, vậy trả phòng rồi gửi hành lý ở quầy lễ tân rồi đi thôi.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-04-s10',
          speaker: 'F',
          jp: 'ん？ {駅|えき}で{預|あず}けたら？ {公園方面|こうえんほうめん}へのバス、{駅|えき}からだし。',
          vi: 'Hử? Hay gửi ở nhà ga đi? Xe buýt đi hướng công viên cũng xuất phát từ ga mà.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-04-s11',
          speaker: 'M',
          jp: 'そうか。じゃ、そうしよう。',
          vi: 'À đúng rồi. Vậy làm thế đi.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-04-s12',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}は{今|いま}から{何|なに}をしますか。',
          vi: 'Từ bây giờ người nam sẽ làm gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m1-04-q1',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}は{今|いま}から{何|なに}をしますか。',
          translationVi: 'Từ bây giờ người nam sẽ làm gì?',
          options: [
            {
              key: '1',
              text: '{駅|えき}で{荷物|にもつ}を{預|あず}けて、バスに{乗|の}る',
              meaningVi: 'Gửi hành lý ở nhà ga rồi lên xe buýt',
              noteVi: 'Đúng! Hai người quyết định gửi hành lý ở nhà ga rồi bắt xe buýt đi hướng công viên/biển.',
            },
            {
              key: '2',
              text: 'ホテルに{荷物|にもつ}を{預|あず}けて、バスに{乗|の}る',
              meaningVi: 'Gửi hành lý ở khách sạn rồi lên xe buýt',
              noteVi: 'Sai (bẫy): Ban đầu người nam định gửi ở quầy lễ tân khách sạn nhưng sau đó đổi sang gửi ở nhà ga.',
            },
            {
              key: '3',
              text: '{駅|えき}で{荷物|にもつ}を{預|あず}けて、{一人|ひとり}で{店|みせ}を{見|み}る',
              meaningVi: 'Gửi hành lý ở nhà ga rồi đi xem cửa hàng một mình',
              noteVi: 'Sai vì cửa hàng trước ga sẽ để lát nữa trước khi lên tàu về hai người cùng xem.',
            },
            {
              key: '4',
              text: 'ホテルに{荷物|にもつ}を{預|あず}けて、{一人|ひとり}で{店|みせ}を{見|み}る',
              meaningVi: 'Gửi hành lý ở khách sạn rồi đi xem cửa hàng một mình',
              noteVi: 'Sai cả địa điểm gửi hành lý lẫn hành động tiếp theo.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Cửa hàng trước ga sẽ để lát nữa trước khi lên tàu hai người cùng xem, còn bây giờ hai người cùng bắt xe buýt từ ga (nữ xuống công viên, nam đi tiếp ra biển). Về hành lý, người nữ đề xuất gửi luôn ở ga cho tiện bắt xe buýt và người nam đồng ý → Đáp án 1.',
        },
      ],
    },
    {
      id: 'skc-u07-m1-05',
      badge: '問題1 · 5番',
      titleVi: 'Hỏi tiền bối cách tìm việc làm',
      audioSrc: '/audio/choukai/cd2/Track50.mp3',
      trackLabel: 'CD2 · B50',
      skillTipVi:
        'Chú ý thứ tự ưu tiên và việc người hỏi đã làm rồi: lời khuyên cuối cùng của tiền bối bị nữ đáp 「それは一応やってるんですけど」(cái đó em cũng đang làm rồi) nên bị loại!',
      spokenNotes: [
        {
          expression: '一応（いちおう）やってるんですけど',
          meaningVi: 'cái đó thì tạm thời/đại khái em cũng đang làm rồi (tín hiệu loại phương án)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m1-05-s1',
          speaker: 'N',
          jp: '{女|おんな}の{学生|がくせい}が{男|おとこ}の{先輩|せんぱい}に{仕事|しごと}の{見|み}つけ{方|かた}について{聞|き}いています。{女|おんな}の{学生|がくせい}はこの{後|あと}まず、{何|なに}をしますか。',
          vi: 'Nữ sinh viên đang hỏi tiền bối nam về cách tìm việc làm. Sau đây nữ sinh viên sẽ làm gì trước tiên?',
        },
        {
          id: 'skc-u07-m1-05-s2',
          speaker: 'F',
          jp: 'わたしも{卒業|そつぎょう}までもう1{年|ねん}ちょっとなんで、{就職活動|しゅうしょくかつどう}{始|はじ}めてるんですけど、どうやったら{先輩|せんぱい}みたいにいい{仕事|しごと}が{見|み}つかるのか{教|おし}えていただけませんか。',
          vi: 'Em cũng chỉ còn hơn 1 năm nữa là tốt nghiệp nên đang bắt đầu tìm việc, anh có thể chỉ cho em làm sao để tìm được công việc tốt như anh không ạ?',
        },
        {
          id: 'skc-u07-m1-05-s3',
          speaker: 'M',
          jp: 'うーん。{僕|ぼく}の{場合|ばあい}、ちょっとでも{興味|きょうみ}があったら、その{会社|かいしゃ}に{行|い}ってみたりしたよ。そこで{働|はたら}いている{人|ひと}が{楽|たの}しんで{仕事|しごと}をしているかどうかわかるし、{先輩|せんぱい}がいれば、{実際|じっさい}に{話|はなし}を{聞|き}いたりするのがいいよ。{僕|ぼく}もそれで{先輩|せんぱい}に{会|あ}って、{会社|かいしゃ}を{案内|あんない}してもらったんだ。',
          vi: 'Ừm. Trường hợp của anh thì hễ có chút hứng thú là anh thử đến thăm công ty đó. Làm vậy sẽ biết nhân viên ở đó có vui vẻ làm việc không, và nếu có tiền bối thì nên hỏi chuyện trực tiếp. Anh cũng nhờ gặp tiền bối mà được dẫn đi tham quan công ty đấy.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-05-s4',
          speaker: 'F',
          jp: 'へえ。{先輩|せんぱい}がいない{場合|ばあい}は？ {先輩|せんぱい}がいなくても、{会社|かいしゃ}に{行|い}ってみてもいいんですか。',
          vi: 'Thế ạ. Nếu không có tiền bối thì sao ạ? Không có tiền bối thì em có thể đến thăm công ty được không ạ?',
        },
        {
          id: 'skc-u07-m1-05-s5',
          speaker: 'M',
          jp: '{興味|きょうみ}があるなら、{問|と}い{合|あ}わせてみればいいんじゃない？',
          vi: 'Nếu có hứng thú thì em cứ thử liên hệ hỏi xem sao?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-05-s6',
          speaker: 'F',
          jp: 'そうですね。そうしてみます。',
          vi: 'Đúng ạ. Em sẽ thử làm vậy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m1-05-s7',
          speaker: 'M',
          jp: 'あと、やっぱりどんな{仕事|しごと}があるか{調|しら}べたり、{自分|じぶん}がやりたいことをちゃんと{整理|せいり}したりしたほうがいいよ。',
          vi: 'Với lại, em cũng nên tìm hiểu xem có những công việc nào và sắp xếp rõ ràng xem bản thân muốn làm gì nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-05-s8',
          speaker: 'F',
          jp: 'はい、それは{一応|いちおう}やってるんですけど。',
          vi: 'Vâng, cái đó thì đại khái em cũng đang làm rồi ạ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m1-05-s9',
          speaker: 'Q',
          jp: '{女|おんな}の{学生|がくせい}はこの{後|あと}まず、{何|なに}をしますか。',
          vi: 'Sau đây nữ sinh viên sẽ làm gì trước tiên?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m1-05-q1',
          number: 1,
          prompt: '{女|おんな}の{学生|がくせい}はこの{後|あと}まず、{何|なに}をしますか。',
          translationVi: 'Sau đây nữ sinh viên sẽ làm gì trước tiên?',
          options: [
            {
              key: '1',
              text: '{興味|きょうみ}のある{会社|かいしゃ}を{訪問|ほうもん}する',
              meaningVi: 'Đến thăm công ty mình hứng thú',
              noteVi: 'Sai vì trước khi đến thăm cần phải liên hệ hỏi xem có được thăm không đã.',
            },
            {
              key: '2',
              text: '{先輩|せんぱい}に{会|あ}って{話|はなし}を{聞|き}く',
              meaningVi: 'Gặp tiền bối để nghe chia sẻ',
              noteVi: 'Sai vì đó là kinh nghiệm của anh tiền bối, còn nữ sinh viên đang hỏi trường hợp không có tiền bối.',
            },
            {
              key: '3',
              text: '{会社訪問|かいしゃほうもん}できるかを{問|と}い{合|あ}わせる',
              meaningVi: 'Liên hệ hỏi xem có thể đến thăm công ty được không',
              noteVi: 'Đúng! Nữ sinh viên đồng ý 「そうですね。そうしてみます」 ngay sau lời khuyên liên hệ hỏi công ty.',
            },
            {
              key: '4',
              text: 'したいことを{整理|せいり}する',
              meaningVi: 'Sắp xếp lại những điều mình muốn làm',
              noteVi: 'Sai (bẫy cuối bài): Nữ sinh viên nói 「それは一応やってるんですけど」(việc đó đã đang làm rồi).',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Nữ sinh viên hỏi nếu không có tiền bối thì có đến thăm công ty được không, tiền bối khuyên hãy liên hệ hỏi thử xem (問い合わせてみればいいんじゃない？) và nữ đáp sẽ thử làm vậy. Còn việc sắp xếp điều mình muốn làm thì nữ đã đang làm rồi → Đáp án 3.',
        },
      ],
    },

    // =========================================================================
    // 問題2 — ポイント理解 (6 câu: B52–B57)
    // =========================================================================
    {
      id: 'skc-u07-m2-01',
      badge: '問題2 · 1番',
      titleVi: 'Lý do thất vọng khi đi mua tiểu thuyết mới',
      audioSrc: '/audio/choukai/cd2/Track52.mp3',
      trackLabel: 'CD2 · B52',
      skillTipVi:
        'Trong 問題2, luôn đọc trước 4 đáp án để khoanh vùng từ khóa (本が面白くない / 小説家がひどい / サインがもらえない / 内容がわかった) và nghe xem nhân vật phủ định cái nào, xác nhận cái nào.',
      spokenNotes: [
        {
          expression: 'つまんない',
          fullForm: 'つまらない',
          meaningVi: 'nhàm chán (rút gọn r → n trong văn nói)',
        },
        {
          expression: '〜ちゃって / 〜ちゃったの',
          fullForm: '〜てしまって / 〜てしまったの',
          meaningVi: 'lỡ ~ mất rồi (biểu lộ sự tiếc nuối)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m2-01-s1',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}はどうして{残念|ざんねん}がっていますか。',
          vi: 'Người nam và người nữ đang nói chuyện. Tại sao người nữ lại cảm thấy tiếc nuối?',
        },
        {
          id: 'skc-u07-m2-01-s2',
          speaker: 'M',
          jp: 'あ、それ、{川端隆平|かわばたりゅうへい}の{新|あたら}しい{小説|しょうせつ}？',
          vi: 'À, đó là tiểu thuyết mới của Kawabata Ryuhei à?',
        },
        {
          id: 'skc-u07-m2-01-s3',
          speaker: 'F',
          jp: 'そう。でもがっかりなの。',
          vi: 'Ừ. Nhưng mình thất vọng quá.',
        },
        {
          id: 'skc-u07-m2-01-s4',
          speaker: 'M',
          jp: 'え？ つまんないの？',
          vi: 'Hả? Dở lắm à?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-01-s5',
          speaker: 'F',
          jp: 'それがね、{昨日|きのう}、これを{買|か}うと{川端隆平|かわばたりゅうへい}がサインしてくれるっていうのを{聞|き}いて、その{本屋|ほんや}に{買|か}いに{行|い}ったの。',
          vi: 'Chuyện là hôm qua nghe nói mua cuốn này sẽ được Kawabata Ryuhei ký tặng nên mình đã đến hiệu sách đó mua.',
        },
        {
          id: 'skc-u07-m2-01-s6',
          speaker: 'M',
          jp: 'へえ、じゃ、サイン、もらってきたんだ。なんでがっかりなの？ {川端|かわばた}さん、あんまりかっこよくなかった？',
          vi: 'Ồ, vậy là xin được chữ ký rồi chứ gì. Sao lại thất vọng thế? Ông Kawabata không đẹp trai lắm à?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-01-s7',
          speaker: 'F',
          jp: '{彼|かれ}じゃなくてファンの{人|ひと}がね。ひどいっていうか{何|なん}ていうか。サインを{待|ま}ってる{間|あいだ}に、もう{読|よ}んできた2{人連|ふたりづ}れがね、{小説|しょうせつ}の{内容|ないよう}についてあれこれ{話|はな}してるの。それが{聞|き}こえてきちゃって。',
          vi: 'Không phải ông ấy mà là mấy người fan ấy. Phải nói là quá đáng hay sao đây. Trong lúc xếp hàng chờ ký tặng, có hai người đi cùng nhau đã đọc xong rồi cứ bàn tán đủ thứ về nội dung cuốn tiểu thuyết. Thế là mình lỡ nghe thấy hết.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-01-s8',
          speaker: 'M',
          jp: 'え？ じゃ、{最後|さいご}の{結末|けつまつ}までわかっちゃったの？',
          vi: 'Hả? Vậy là biết luôn cả đoạn kết rồi à?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-01-s9',
          speaker: 'F',
          jp: 'うん。{先|さき}がどうなるかわからないから、{面白|おもしろ}いのに。あーあ。',
          vi: 'Ừ. Phải không biết diễn biến tiếp theo thế nào thì đọc mới hay chứ. Chán thật.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-01-s10',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}はどうして{残念|ざんねん}がっていますか。',
          vi: 'Tại sao người nữ lại cảm thấy tiếc nuối?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m2-01-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどうして{残念|ざんねん}がっていますか。',
          translationVi: 'Tại sao người nữ lại cảm thấy tiếc nuối?',
          options: [
            {
              key: '1',
              text: '{買|か}った{本|ほん}が{面白|おもしろ}くなかったから',
              meaningVi: 'Vì cuốn sách đã mua không hay',
              noteVi: 'Sai vì cô ấy chưa đọc, không phải chê sách dở.',
            },
            {
              key: '2',
              text: '{本|ほん}を{書|か}いた{小説家|しょうせつか}がひどい{人|ひと}だったから',
              meaningVi: 'Vì nhà văn viết sách là người tệ hại',
              noteVi: 'Sai (bẫy từ 「ひどい」): Cô ấy nói rõ 「彼じゃなくてファンの人がね」 (không phải tác giả mà là fan).',
            },
            {
              key: '3',
              text: '{待|ま}っていたのにサインがもらえなかったから',
              meaningVi: 'Vì chờ đợi nhưng không xin được chữ ký',
              noteVi: 'Sai vì cô ấy vẫn xin được chữ ký.',
            },
            {
              key: '4',
              text: '{本|ほん}の{内容|ないよう}がわかってしまったから',
              meaningVi: 'Vì đã lỡ biết mất nội dung của cuốn sách',
              noteVi: 'Đúng! Bị hai người fan kể hết nội dung đến tận kết cục trong lúc chờ ký tặng.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Trong lúc xếp hàng chờ xin chữ ký, hai người fan đã đọc xong kể hết nội dung lẫn kết cục cuốn tiểu thuyết khiến người nữ lỡ nghe thấy và mất hết hứng thú khi đọc → Đáp án 4.',
        },
      ],
    },
    {
      id: 'skc-u07-m2-02',
      badge: '問題2 · 2番',
      titleVi: 'Mục đích lớn nhất của lớp thảo luận tiếng Nhật',
      audioSrc: '/audio/choukai/cd2/Track53.mp3',
      trackLabel: 'CD2 · B53',
      skillTipVi:
        'Với bài độc thoại hỏi 「一番の目的」(mục đích quan trọng nhất), hãy đợi từ khóa nhấn mạnh như 「ですが、なんといっても意識してほしいのは〜」(nhưng điều cô muốn các em lưu ý hơn hết thảy là...).',
      spokenNotes: [
        {
          expression: 'なんといっても',
          meaningVi: 'dù nói gì đi nữa / hơn hết thảy (tín hiệu nhấn mạnh ý chính số 1)',
        },
        {
          expression: '感情的（かんじょうてき）にならないで',
          meaningVi: 'không để cảm xúc chi phối (= 冷静に bình tĩnh)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m2-02-s1',
          speaker: 'N',
          jp: '{先生|せんせい}が{日本語|にほんご}のクラスの{活動|かつどう}について{話|はな}しています。{先生|せんせい}はこの{活動|かつどう}の{一番|いちばん}の{目的|もくてき}は{何|なん}だと{言|い}っていますか。',
          vi: 'Cô giáo đang nói về hoạt động của lớp học tiếng Nhật. Cô giáo nói mục đích lớn nhất của hoạt động này là gì?',
        },
        {
          id: 'skc-u07-m2-02-s2',
          speaker: 'F',
          jp: 'このクラスでは、あるテーマについて{賛成|さんせい}か{反対|はんたい}かに{分|わ}かれて{日本語|にほんご}でディスカッションをする{練習|れんしゅう}をします。{学校|がっこう}の{外|そと}であまり{日本語|にほんご}を{使|つか}わないという{人|ひと}にも、{日本語|にほんご}を{話|はな}すいい{練習|れんしゅう}になりますよ。ディスカッションを{始|はじ}める{前|まえ}に、{意見|いけん}を{言|い}うときのいろいろな{表現|ひょうげん}も{勉強|べんきょう}しますから、しっかり{練習|れんしゅう}してくださいね。',
          vi: 'Trong lớp học này, chúng ta sẽ luyện tập thảo luận bằng tiếng Nhật bằng cách chia thành hai phe đồng tình và phản đối về một chủ đề. Với những bạn ít dùng tiếng Nhật bên ngoài trường, đây cũng là cơ hội tốt để luyện nói tiếng Nhật. Trước khi bắt đầu thảo luận, chúng ta cũng sẽ học nhiều cách diễn đạt khi nêu ý kiến nên các em hãy luyện tập thật kỹ nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-02-s3',
          speaker: 'F',
          jp: 'ですが、なんといっても{意識|いしき}してほしいのは、ディスカッションを{通|つう}じて、{感情的|かんじょうてき}にならないで{相手|あいて}の{話|はなし}を{聞|き}き、{自分|じぶん}の{意見|いけん}を{言|い}うことです。そうすることで、{意見|いけん}が{対立|たいりつ}したときのやりとりの{方法|ほうほう}とか、{本当|ほんとう}の{意味|いみ}でのコミュニケーションの{仕方|しかた}などがわかってくると{思|おも}います。',
          vi: 'Tuy nhiên, điều hơn hết thảy cô muốn các em ý thức được là thông qua thảo luận, hãy lắng nghe đối phương mà không bị cảm xúc chi phối và trình bày ý kiến của mình. Làm vậy, cô nghĩ các em sẽ hiểu cách trao đổi khi bất đồng quan điểm và cách giao tiếp đúng nghĩa.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-02-s4',
          speaker: 'F',
          jp: 'さらに{後|あと}で{反対|はんたい}か{賛成|さんせい}かの{意見|いけん}を{述|の}べるレポートの{書|か}き{方|かた}なども{指導|しどう}していきますので、{頑張|がんば}ってください。',
          vi: 'Hơn nữa sau đó cô cũng sẽ hướng dẫn cách viết bài báo cáo nêu ý kiến đồng tình hay phản đối, nên các em hãy cố gắng nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-02-s5',
          speaker: 'Q',
          jp: '{先生|せんせい}はこの{活動|かつどう}の{一番|いちばん}の{目的|もくてき}は{何|なん}だと{言|い}っていますか。',
          vi: 'Cô giáo nói mục đích lớn nhất của hoạt động này là gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m2-02-q1',
          number: 1,
          prompt: '{先生|せんせい}はこの{活動|かつどう}の{一番|いちばん}の{目的|もくてき}は{何|なん}だと{言|い}っていますか。',
          translationVi: 'Cô giáo nói mục đích lớn nhất của hoạt động này là gì?',
          options: [
            {
              key: '1',
              text: '{日本語|にほんご}でたくさん{話|はな}すこと',
              meaningVi: 'Nói thật nhiều bằng tiếng Nhật',
              noteVi: 'Chỉ là lợi ích phụ cho những bạn ít dùng tiếng Nhật ngoài trường, không phải mục đích lớn nhất.',
            },
            {
              key: '2',
              text: '{意見|いけん}を{言|い}うときの{表現|ひょうげん}を{練習|れんしゅう}すること',
              meaningVi: 'Luyện tập các cách diễn đạt khi nêu ý kiến',
              noteVi: 'Chỉ là bước chuẩn bị trước khi thảo luận, không phải mục đích lớn nhất.',
            },
            {
              key: '3',
              text: '{冷静|れいせい}に{意見|いけん}を{言|い}う{方法|ほうほう}を{学|まな}ぶこと',
              meaningVi: 'Học cách bình tĩnh trình bày ý kiến',
              noteVi: 'Đúng! 「感情的にならないで相手の話を聞き、自分の意見を言うこと」 được diễn đạt lại thành 「冷静に意見を言う方法」.',
            },
            {
              key: '4',
              text: '{意見文|いけんぶん}の{書|か}き{方|かた}を{練習|れんしゅう}すること',
              meaningVi: 'Luyện tập cách viết bài nghị luận nêu ý kiến',
              noteVi: 'Chỉ là nội dung hướng dẫn thêm sau đó (さらに後で).',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Cả 4 ý đều có nhắc đến trong bài, nhưng cô giáo dùng từ khóa chuyển ý nhấn mạnh 「ですが、なんといっても意識してほしいのは〜」 để chốt mục đích lớn nhất là không nổi nóng/cảm tính (感情的にならないで = 冷静に) khi nghe và nêu ý kiến → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m2-03',
      badge: '問題2 · 3番',
      titleVi: 'Thời điểm quyết định tổ chức hay hủy sự kiện khi bão tới',
      audioSrc: '/audio/choukai/cd2/Track54.mp3',
      trackLabel: 'CD2 · B54',
      skillTipVi:
        'Phân biệt đề xuất của cấp dưới và quyết định cuối cùng của trưởng phòng. Chú ý mốc thời gian: còn 3 ngày nữa mới tới thứ Bảy nên "ngày hôm trước sự kiện" (前の日) chính là ngày kia (あさって), bị trưởng phòng bác bỏ!',
      spokenNotes: [
        {
          expression: '〜てしまわないとね',
          fullForm: '〜てしまわないといけないね',
          meaningVi: 'phải làm dứt điểm ~ mới được',
        },
        {
          expression: '直前（ちょくぜん）',
          meaningVi: 'ngay sát giờ / ngay trước khi diễn ra',
        },
      ],
      script: [
        {
          id: 'skc-u07-m2-03-s1',
          speaker: 'N',
          jp: '{会社|かいしゃ}で{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。イベントを{行|おこな}うかどうか、どうやって{決|き}めますか。',
          vi: 'Ở công ty, người nữ và người nam đang nói chuyện. Họ sẽ quyết định có tổ chức sự kiện hay không bằng cách nào?',
        },
        {
          id: 'skc-u07-m2-03-s2',
          speaker: 'F',
          jp: '{部長|ぶちょう}、{確認|かくにん}なんですが、{土曜日|どようび}のイベント、やるということでいいでしょうか。',
          vi: 'Trưởng phòng ơi, em xin xác nhận một chút, sự kiện thứ Bảy vẫn tiến hành như kế hoạch chứ ạ?',
        },
        {
          id: 'skc-u07-m2-03-s3',
          speaker: 'M',
          jp: 'うーん、{台風|たいふう}が{近|ちか}づいているんだよね。ちょうど{土曜日|どようび}ごろ{来|く}るらしいよ。えーと、あと3{日|みっか}だな……。{今|いま}は{荒|あ}れそうもないけど、{予報|よほう}を{見|み}てみないとわからないな。{当日|とうじつ}、{台風|たいふう}が{来|き}てたらもちろん{中止|ちゅうし}だけど、やるかどうか、あしたの{朝|あさ}には{決|き}めてしまわないとね。',
          vi: 'Ừm, bão đang tiến gần đến đấy. Nghe nói nó đổ bộ đúng khoảng thứ Bảy. À, còn 3 ngày nữa nhỉ... Bây giờ thì chưa thấy có vẻ mưa gió gì, nhưng phải xem dự báo thời tiết mới biết được. Nếu đúng hôm đó bão tới thì dĩ nhiên phải hủy, nhưng có làm hay không thì sáng mai phải chốt dứt điểm thôi.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-03-s4',
          speaker: 'F',
          jp: 'あしたですか。{一応|いちおう}、{雨|あめ}でもできるように{準備|じゅんび}してあるので、{強|つよ}い{雨|あめ}じゃなければ{大丈夫|だいじょうぶ}だと{思|おも}いますが。それに、{予報通|よほうどお}り{強|つよ}い{台風|たいふう}が{来|く}るかどうかもわかりませんし、せめて、{中止|ちゅうし}を{決|き}めるの、{前|まえ}の{日|ひ}ではいけませんか。{警報|けいほう}が{出|で}ていれば{中止|ちゅうし}ということで。',
          vi: 'Ngay ngày mai ạ? Em cũng đã chuẩn bị để trời mưa vẫn tổ chức được, nên em nghĩ nếu không mưa to thì vẫn ổn. Hơn nữa cũng chưa chắc bão mạnh có đến đúng dự báo không, ít nhất mình đợi đến ngày hôm trước rồi mới quyết định hủy có được không ạ? Nếu có cảnh báo bão thì hủy ạ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-03-s5',
          speaker: 'M',
          jp: 'うーん、{警報|けいほう}って{直前|ちょくぜん}にならないと{出|で}ないんじゃないの？ やりたい{気持|きも}ちはわかるけど、{直前|ちょくぜん}になってからじゃ{連絡|れんらく}なんかも{困|こま}るだろうしねえ。',
          vi: 'Ừm, cảnh báo thì phải sát giờ mới ban hành chứ nhỉ? Tôi hiểu tâm trạng muốn làm của cô, nhưng để đến sát giờ mới quyết thì khâu liên lạc các thứ sẽ rất rắc rối đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-03-s6',
          speaker: 'F',
          jp: 'わかりました。',
          vi: 'Em hiểu rồi ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-03-s7',
          speaker: 'Q',
          jp: 'イベントを{行|おこな}うかどうか、どうやって{決|き}めますか。',
          vi: 'Họ sẽ quyết định có tổ chức sự kiện hay không bằng cách nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m2-03-q1',
          number: 1,
          prompt: 'イベントを{行|おこな}うかどうか、どうやって{決|き}めますか。',
          translationVi: 'Họ sẽ quyết định có tổ chức sự kiện hay không bằng cách nào?',
          options: [
            {
              key: '1',
              text: '{今日|きょう}、{台風|たいふう}の{情報|じょうほう}を{見|み}て{決|き}める',
              meaningVi: 'Hôm nay xem thông tin bão rồi quyết định',
              noteVi: 'Sai vì trưởng phòng nói sáng mai mới chốt.',
            },
            {
              key: '2',
              text: 'あした、{台風|たいふう}の{情報|じょうほう}を{見|み}て{決|き}める',
              meaningVi: 'Ngày mai xem thông tin bão rồi quyết định',
              noteVi: 'Đúng! Trưởng phòng chốt phải xem dự báo và quyết định vào sáng mai, và người nữ đã đồng ý.',
            },
            {
              key: '3',
              text: 'あさって、{警報|けいほう}が{出|で}ているかどうかで{決|き}める',
              meaningVi: 'Ngày kia xem có ban hành cảnh báo hay không để quyết định',
              noteVi: 'Sai (bẫy): Đây là đề xuất của người nữ nhưng đã bị trưởng phòng bác bỏ vì sát giờ quá khó liên lạc.',
            },
            {
              key: '4',
              text: '{当日|とうじつ}、{雨|あめ}の{降|ふ}り{方|かた}を{見|み}て{決|き}める',
              meaningVi: 'Đúng ngày diễn ra xem lượng mưa thế nào rồi quyết định',
              noteVi: 'Sai vì trưởng phòng không đồng ý đợi đến sát ngày.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Trưởng phòng bảo phải xem dự báo và quyết định vào sáng mai (あしたの朝には決めてしまわないとね). Người nữ xin lùi đến ngày hôm trước (tức ngày kia - あさって) dựa theo cảnh báo bão nhưng trưởng phòng từ chối vì sát giờ khó liên lạc, cuối cùng người nữ chấp nhận → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m2-04',
      badge: '問題2 · 4番',
      titleVi: 'Lý do nhân viên kinh doanh gọi điện báo trễ họp',
      audioSrc: '/audio/choukai/cd2/Track55.mp3',
      trackLabel: 'CD2 · B55',
      skillTipVi:
        'Cẩn thận bẫy nhầm chủ thể hành động! Tàu dừng là KHÁCH HÀNG (và anh Sato) bị kẹt không về được, còn lý do người nam không thể về kịp cuộc họp là vì phải chờ để trao đổi công việc (打ち合わせ) với khách.',
      spokenNotes: [
        {
          expression: '〜わけにもいかない',
          meaningVi: 'cũng không thể làm ~ được (vì lý do xã giao/trách nhiệm)',
        },
        {
          expression: 'お戻りになっていない',
          fullForm: '戻っていない（尊敬語）',
          meaningVi: 'vẫn chưa quay về (kính ngữ dùng cho khách hàng)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m2-04-s1',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}が{外|そと}から{自分|じぶん}の{会社|かいしゃ}に{電話|でんわ}をかけて{話|はな}しています。{男|おとこ}の{人|ひと}はどうして{会議|かいぎ}に{遅|おく}れますか。',
          vi: 'Người nam đang gọi điện từ bên ngoài về công ty mình. Tại sao người nam lại đến muộn cuộc họp?',
        },
        {
          id: 'skc-u07-m2-04-s2',
          speaker: 'M',
          jp: 'もしもし、{営業部|えいぎょうぶ}の{鈴木|すずき}です。お{疲|つか}れ{様|さま}です。',
          vi: 'Alo, tôi là Suzuki ở phòng Kinh doanh. Vất vả cho chị rồi.',
        },
        {
          id: 'skc-u07-m2-04-s3',
          speaker: 'F',
          jp: 'あ、{鈴木|すずき}さん。{上田|うえだ}です。お{疲|つか}れ{様|さま}です。',
          vi: 'À, anh Suzuki. Tôi là Ueda. Vất vả cho anh rồi.',
        },
        {
          id: 'skc-u07-m2-04-s4',
          speaker: 'M',
          jp: 'あのー、3{時|じ}からの{会議|かいぎ}のことなんですが。',
          vi: 'À, về cuộc họp lúc 3 giờ ấy ạ.',
        },
        {
          id: 'skc-u07-m2-04-s5',
          speaker: 'F',
          jp: 'はい。',
          vi: 'Vâng.',
        },
        {
          id: 'skc-u07-m2-04-s6',
          speaker: 'M',
          jp: '{実|じつ}は{今|いま}、お{約束|やくそく}があったお{客|きゃく}さまのところに{商品|しょうひん}を{持|も}って{伺|うかが}っているんですけど、{担当|たんとう}の{方|かた}がご{不在|ふざい}なんですよ。',
          vi: 'Thực ra hiện tại tôi đang mang hàng đến chỗ khách hàng đã hẹn trước, nhưng người phụ trách bên đó lại đang đi vắng.',
        },
        {
          id: 'skc-u07-m2-04-s7',
          speaker: 'F',
          jp: 'あ、そうなんですか。{約束|やくそく}をお{忘|わす}れだったとか？',
          vi: 'À, vậy sao ạ. Có phải họ quên lịch hẹn không?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-04-s8',
          speaker: 'M',
          jp: 'それが{電車|でんしゃ}が{止|と}まってるらしくて、{外出先|がいしゅつさき}からお{戻|もど}りになっていないんです。ちょっと{打|う}ち{合|あ}わせが{必要|ひつよう}なんで、{商品|しょうひん}だけ{置|お}いて{帰|かえ}るわけにもいかないんですよ。',
          vi: 'Nghe nói tàu điện đang bị dừng nên họ vẫn chưa từ bên ngoài quay về được. Vì cần trao đổi bàn bạc một chút nên tôi cũng không thể chỉ để hàng lại rồi về được.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-04-s9',
          speaker: 'F',
          jp: 'わかりました。そういえば、{佐藤|さとう}さんからも{電車|でんしゃ}が{止|と}まって{戻|もど}ってこられないって{連絡|れんらく}がありました。あと20{分|ぷん}ぐらいで{動|うご}きそうだってことでしたけど。',
          vi: 'Tôi hiểu rồi. Nhắc mới nhớ, anh Sato cũng vừa liên lạc bảo tàu dừng không về công ty được. Nghe nói khoảng 20 phút nữa tàu mới có vẻ chạy lại.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-04-s10',
          speaker: 'M',
          jp: 'あ、そうですか。じゃ、できるだけ{早|はや}く{社|しゃ}の{方|ほう}に{戻|もど}りますので、よろしくお{願|ねが}いします。',
          vi: 'À, vậy ạ. Thế tôi sẽ quay về công ty sớm nhất có thể, nhờ chị chuyển lời giúp nhé.',
        },
        {
          id: 'skc-u07-m2-04-s11',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}はどうして{会議|かいぎ}に{遅|おく}れますか。',
          vi: 'Tại sao người nam lại đến muộn cuộc họp?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m2-04-q1',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}はどうして{会議|かいぎ}に{遅|おく}れますか。',
          translationVi: 'Tại sao người nam lại đến muộn cuộc họp?',
          options: [
            {
              key: '1',
              text: '{会議|かいぎ}があることを{忘|わす}れていたから',
              meaningVi: 'Vì đã quên mất là có cuộc họp',
              noteVi: 'Sai vì người nam chủ động gọi về báo về cuộc họp lúc 3 giờ.',
            },
            {
              key: '2',
              text: 'お{客|きゃく}さんとの{打|う}ち{合|あ}わせがあるから',
              meaningVi: 'Vì có cuộc trao đổi bàn bạc với khách hàng',
              noteVi: 'Đúng! Khách chưa về mà cần trao đổi (打ち合わせが必要) nên không thể để hàng lại rồi về ngay được.',
            },
            {
              key: '3',
              text: '{電車|でんしゃ}が{止|と}まって{会社|かいしゃ}に{戻|もど}れないから',
              meaningVi: 'Vì tàu điện dừng nên không thể quay về công ty',
              noteVi: 'Sai (bẫy nhầm chủ thể): Người bị kẹt tàu là khách hàng và anh Sato, không phải người nam.',
            },
            {
              key: '4',
              text: '{商品|しょうひん}をもらっていないから',
              meaningVi: 'Vì chưa nhận được hàng hóa',
              noteVi: 'Sai vì người nam là bên mang hàng đi giao (商品を持って伺っている).',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Người nam đang ở chỗ khách hàng, người phụ trách bên khách bị kẹt tàu chưa về, và vì cần trao đổi công việc (打ち合わせ) nên anh ấy phải chờ chứ không thể để hàng lại rồi về ngay → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m2-05',
      badge: '問題2 · 5番',
      titleVi: 'Đề xuất tận dụng những bộ kimono không mặc đến',
      audioSrc: '/audio/choukai/cd2/Track56.mp3',
      trackLabel: 'CD2 · B56',
      skillTipVi:
        'Khi bài độc thoại đưa ra nhiều cách xử lý, chú ý cấu trúc bác bỏ nhẹ 「〜もありますが、〜」「〜もいいかもしれませんが、〜」 để loại các phương án bẫy và bắt đúng đề xuất chính sau 「そこで〜」「〜すればいいんです」.',
      spokenNotes: [
        {
          expression: '思いきって（おもいきって）',
          meaningVi: 'mạnh dạn / dứt khoát làm gì đó',
        },
        {
          expression: '〜を生かす（いかす）',
          meaningVi: 'tận dụng / phát huy đặc điểm vốn có của ~',
        },
      ],
      script: [
        {
          id: 'skc-u07-m2-05-s1',
          speaker: 'N',
          jp: 'テレビで{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}は、{着|き}ない{着物|きもの}についてどんな{提案|ていあん}をしていますか。',
          vi: 'Trên tivi, người phụ nữ đang nói chuyện. Người phụ nữ đưa ra đề xuất gì về những bộ kimono không mặc đến?',
        },
        {
          id: 'skc-u07-m2-05-s2',
          speaker: 'F',
          jp: '{皆|みな}さん、{長|なが}い{間|あいだ}たんすにしまったままの{着物|きもの}をお{持|も}ちじゃないでしょうか。もったいないですよね。そこで{思|おも}いきって{別|べつ}のものに{作|つく}り{直|なお}してみるのはいかがでしょうか。{意外|いがい}に{簡単|かんたん}ですよ。',
          vi: 'Quý vị có đang có những bộ kimono cất mãi trong tủ suốt thời gian dài không? Thật lãng phí phải không ạ. Vì vậy, sao chúng ta không mạnh dạn sửa lại thành món đồ khác xem sao? Đơn giản đến bất ngờ đấy ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-05-s3',
          speaker: 'F',
          jp: '{眠|ねむ}っている{着物|きもの}の{使|つか}い{道|みち}といえば、{将来|しょうらい}お{嬢|じょう}さんに{着|き}てもらおうって{考|かんが}えている{方|かた}もいらっしゃるでしょうね。{本当|ほんとう}にいいものはそうしたほうがいいかもしれませんが、だれも{着|き}ないままで{長|なが}い{年月|ねんげつ}しまっておくのも{難|むずか}しいものです。{欲|ほ}しい{人|ひと}に{譲|ゆず}るという{方法|ほうほう}もありますが、やはり{思|おも}い{出|で}がある{着物|きもの}だと{手放|てばな}すのは{惜|お}しいですよね。',
          vi: 'Nói về cách dùng kimono cất tủ, chắc có nhiều người nghĩ sẽ để dành sau này cho con gái mặc. Những bộ thật sự tốt thì có lẽ nên thế, nhưng cất giữ nhiều năm mà chẳng ai mặc cũng khó. Cũng có cách nhượng lại cho người cần, nhưng với bộ kimono gắn với kỷ niệm thì bỏ đi thật tiếc đúng không ạ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-05-s4',
          speaker: 'F',
          jp: '{縫|ぬ}うのは{苦手|にがて}という{方|かた}もいらっしゃるでしょうが、{着物|きもの}は{元|もと}は{四角|しかく}い{布|ぬの}ですから、スカートや{袋|ふくろ}など{四角|しかく}のままを{生|い}かしたものにすればいいんです。これならだれにでもできますよ。{作|つく}り{直|なお}してくれる{専門|せんもん}の{店|みせ}もありますけど、{安|やす}くはないですしね。',
          vi: 'Chắc cũng có người ngại may vá, nhưng kimono vốn là mảnh vải hình chữ nhật nên chỉ cần làm thành váy hoặc túi tận dụng nguyên hình vuông vắn đó là được. Cách này thì ai cũng tự làm được cả. Cũng có tiệm chuyên sửa lại giúp, nhưng giá không hề rẻ chút nào.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-05-s5',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}は、{着|き}ない{着物|きもの}についてどんな{提案|ていあん}をしていますか。',
          vi: 'Người phụ nữ đưa ra đề xuất gì về những bộ kimono không mặc đến?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m2-05-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}は、{着|き}ない{着物|きもの}についてどんな{提案|ていあん}をしていますか。',
          translationVi: 'Người phụ nữ đưa ra đề xuất gì về những bộ kimono không mặc đến?',
          options: [
            {
              key: '1',
              text: '{娘|むすめ}のためにとっておく',
              meaningVi: 'Để dành cho con gái',
              noteVi: 'Sai vì người nói cho rằng cất giữ lâu năm không mặc cũng khó bảo quản.',
            },
            {
              key: '2',
              text: 'ほかの{人|ひと}に{使|つか}ってもらう',
              meaningVi: 'Nhượng lại cho người khác dùng',
              noteVi: 'Sai vì kimono có kỷ niệm thì bỏ đi rất tiếc.',
            },
            {
              key: '3',
              text: '{自分|じぶん}でほかのものに{作|つく}り{変|か}える',
              meaningVi: 'Tự mình sửa lại thành món đồ khác',
              noteVi: 'Đúng! Người nói đề xuất tự biến tấu thành váy hoặc túi vì rất đơn giản, ai cũng làm được (これならだれにでもできますよ).',
            },
            {
              key: '4',
              text: '{専門|せんもん}の{店|みせ}で{作|つく}り{直|なお}してもらう',
              meaningVi: 'Nhờ cửa hàng chuyên dụng sửa lại',
              noteVi: 'Sai (bẫy cuối bài): Người nói nhận xét tiệm chuyên làm giá không rẻ (安くはないですしね).',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Người nữ lần lượt nêu nhược điểm của việc để dành cho con gái (khó cất giữ lâu), tặng người khác (tiếc kỷ niệm), nhờ tiệm chuyên sửa (tốn tiền), và nhấn mạnh đề xuất tự sửa kimono thành váy/túi vì tận dụng vải vuông rất dễ, ai cũng làm được → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m2-06',
      badge: '問題2 · 6番',
      titleVi: 'Lý do người vợ đến giờ vẫn chưa đi khám sức khỏe',
      audioSrc: '/audio/choukai/cd2/Track57.mp3',
      trackLabel: 'CD2 · B57',
      skillTipVi:
        'Chú ý cách người vợ phủ định nhẹ từng lý do người chồng đoán: có biết (あることはあるみたいよ), không phải vì tiền (お金よりもねえ), thủ tục cũng dễ (返事書いて出せばいいだけ) → lý do thật là tự tin mình khỏe mạnh!',
      spokenNotes: [
        {
          expression: '〜そのもの',
          meaningVi: 'chính là ~ / hoàn toàn là ~ (健康そのもの: khỏe mạnh tuyệt đối)',
        },
        {
          expression: '〜なくちゃ',
          fullForm: '〜なくてはいけない',
          meaningVi: 'phải ~ (rút gọn trong văn nói)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m2-06-s1',
          speaker: 'N',
          jp: '{家|いえ}で{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}が{今|いま}まで{健康診断|けんこうしんだん}を{受|う}けなかった{理由|りゆう}は{何|なん}ですか。',
          vi: 'Ở nhà, người chồng và người vợ đang nói chuyện. Lý do đến giờ người vợ vẫn chưa đi khám sức khỏe là gì?',
        },
        {
          id: 'skc-u07-m2-06-s2',
          speaker: 'M',
          jp: 'あしたは{会社|かいしゃ}の{健康診断|けんこうしんだん}か……。そういえば、あれ？ {家庭|かてい}の{主婦|しゅふ}は{健康診断|けんこうしんだん}ってないよな。',
          vi: 'Ngày mai là khám sức khỏe ở công ty à... Nhắc mới nhớ, ủa? Nội trợ ở nhà thì đâu có khám sức khỏe nhỉ.',
        },
        {
          id: 'skc-u07-m2-06-s3',
          speaker: 'F',
          jp: 'あることはあるみたいよ。{保健所|ほけんじょ}とかで{成人健康診断|せいじんけんこうしんだん}っていうの、やってるようよ。',
          vi: 'Hình như có thì vẫn có đấy. Nghe nói ở trạm y tế các thứ có tổ chức khám sức khỏe người trưởng thành đấy.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-06-s4',
          speaker: 'M',
          jp: 'え？ どうして{受|う}けないの？ {受|う}けたほうがいいよ。そんなに{高|たか}いわけじゃないだろ？',
          vi: 'Hả? Sao em không đi khám? Nên đi khám chứ. Đâu có đắt lắm đâu đúng không?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-06-s5',
          speaker: 'F',
          jp: 'うーん、お{金|かね}よりもねえ。わたし、{健康|けんこう}そのもので、{悪|わる}いところないし……。',
          vi: 'Ừm, không phải vì tiền đâu. Em khỏe re, có chỗ nào không ổn đâu mà...',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m2-06-s6',
          speaker: 'M',
          jp: '{何|なに}{言|い}ってるんだ。ちゃんと{診|み}てもらわなければ{健康|けんこう}かどうかわからないじゃないか。{申|もう}し{込|こ}み、{僕|ぼく}がやっておこうか。',
          vi: 'Em nói gì thế. Không đi khám đàng hoàng thì sao biết được có khỏe hay không. Để anh đăng ký sẵn cho nhé?',
        },
        {
          id: 'skc-u07-m2-06-s7',
          speaker: 'F',
          jp: 'それはね、{通知|つうち}が{来|き}てたから{返事|へんじ}{書|か}いて{出|だ}せばいいだけなんだけど……。',
          vi: 'Chuyện đó thì có giấy thông báo gửi tới rồi, chỉ cần viết trả lời rồi gửi đi là xong thôi mà...',
          isTrap: true,
        },
        {
          id: 'skc-u07-m2-06-s8',
          speaker: 'M',
          jp: 'じゃ、{今年|ことし}からはちゃんと{受|う}けなくちゃ。どんな{病気|びょうき}も{早|はや}く{見|み}つかれば{治|なお}ることが{多|おお}いんだから。{安心|あんしん}していたらだめだよ。',
          vi: 'Vậy từ năm nay phải đi khám đàng hoàng đấy. Bệnh gì phát hiện sớm cũng thường chữa khỏi mà. Đừng có chủ quan yên tâm thế.',
        },
        {
          id: 'skc-u07-m2-06-s9',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}が{今|いま}まで{健康診断|けんこうしんだん}を{受|う}けなかった{理由|りゆう}は{何|なん}ですか。',
          vi: 'Lý do đến giờ người vợ vẫn chưa đi khám sức khỏe là gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m2-06-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}が{今|いま}まで{健康診断|けんこうしんだん}を{受|う}けなかった{理由|りゆう}は{何|なん}ですか。',
          translationVi: 'Lý do đến giờ người vợ vẫn chưa đi khám sức khỏe là gì?',
          options: [
            {
              key: '1',
              text: '{知|し}らなかったから',
              meaningVi: 'Vì không biết',
              noteVi: 'Sai vì cô ấy biết trạm y tế có tổ chức và đã nhận được giấy thông báo.',
            },
            {
              key: '2',
              text: 'お{金|かね}がかかるから',
              meaningVi: 'Vì tốn tiền',
              noteVi: 'Sai vì cô ấy phủ định 「お金よりもねえ」(không phải vì chuyện tiền bạc).',
            },
            {
              key: '3',
              text: '{手続|てつづ}きが{面倒|めんどう}だから',
              meaningVi: 'Vì thủ tục phiền phức',
              noteVi: 'Sai vì cô ấy nói chỉ cần điền trả lời vào giấy thông báo rồi gửi đi là xong.',
            },
            {
              key: '4',
              text: '{健康|けんこう}に{不安|ふあん}がないから',
              meaningVi: 'Vì không có lo lắng gì về sức khỏe',
              noteVi: 'Đúng! 「わたし、健康そのもので、悪いところないし」 = không thấy lo ngại gì về sức khỏe.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Người vợ biết có chương trình khám sức khỏe, nhận được thông báo thủ tục đơn giản và cũng không ngại chuyện tiền bạc. Lý do thật sự là cô ấy thấy mình hoàn toàn khỏe mạnh, không có chỗ nào bất ổn (健康そのもので、悪いところないし) → Đáp án 4.',
        },
      ],
    },

    // =========================================================================
    // 問題3 — 概要理解 (5 câu: B59–B63)
    // =========================================================================
    {
      id: 'skc-u07-m3-01',
      badge: '問題3 · 1番',
      titleVi: 'Xu hướng giới trẻ dùng phương ngữ như ngôn ngữ nhóm bạn',
      audioSrc: '/audio/choukai/cd2/Track59.mp3',
      trackLabel: 'CD2 · B59',
      skillTipVi:
        'Trong 問題3, không có đề bài hay đáp án in sẵn. Hãy nắm câu chủ đề ở đầu bài (最近の若い人は方言を好んで使う傾向がある / 仲間言葉として使う) và phân biệt ví dụ minh họa (「なんでやねん」) với chủ đề toàn bài.',
      spokenNotes: [
        {
          expression: '仲間言葉（なかまことば）',
          meaningVi: 'ngôn ngữ trong nhóm bạn bè / ngôn ngữ đồng trang lứa',
        },
        {
          expression: '雰囲気を崩す（ふんいきをくずす）',
          meaningVi: 'phá vỡ bầu không khí (quá nghiêm túc/căng thẳng)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m3-01-s1',
          speaker: 'N',
          jp: 'テレビで{女|おんな}の{人|ひと}が{話|はな}しています。',
          vi: 'Trên tivi, một người phụ nữ đang nói chuyện.',
        },
        {
          id: 'skc-u07-m3-01-s2',
          speaker: 'F',
          jp: '{最近|さいきん}の{若|わか}い{人|ひと}は{方言|ほうげん}を{好|この}んで{使|つか}う{傾向|けいこう}があるようです。{特|とく}に{面白|おもしろ}いのが、{自分|じぶん}がその{地方|ちほう}の{出身|しゅっしん}でなくても、その{方言|ほうげん}が{面白|おもしろ}ければ{取|と}り{入|い}れていって、{友達同士|ともだちどうし}のコミュニケーションをスムーズにするための{仲間言葉|なかまことば}として{使|つか}うという{考|かんが}え{方|かた}です。',
          vi: 'Giới trẻ gần đây có xu hướng thích sử dụng phương ngữ. Điều đặc biệt thú vị là dù bản thân không xuất thân từ địa phương đó, nhưng hễ thấy phương ngữ nào hay ho là họ tiếp thu và dùng như ngôn ngữ nhóm bạn để giao tiếp giữa bạn bè với nhau thêm suôn sẻ.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m3-01-s3',
          speaker: 'F',
          jp: 'ですから、{東京出身|とうきょうしゅっしん}の{若者|わかもの}が、{関西|かんさい}の{言葉|ことば}を{混|ま}ぜながら{話|はな}すということが{起|お}こるのです。{例|たと}えば「なんでやねん」というのは、「どうしてだよ」という{意味|いみ}の{関西|かんさい}の{方言|ほうげん}ですが、{全国|ぜんこく}の{若者|わかもの}に{使|つか}われています。これは、{友達|ともだち}との{間|あいだ}の{真面目|まじめ}すぎる{雰囲気|ふんいき}を{崩|くず}し、{親|した}しみやすさを{表|あらわ}すためだと{考|かんが}えられます。',
          vi: 'Vì thế mới xảy ra chuyện thanh niên gốc Tokyo nói chuyện pha lẫn tiếng Kansai. Ví dụ "Nande yanen" là phương ngữ Kansai nghĩa là "Sao lại thế", nhưng được giới trẻ toàn quốc sử dụng. Điều này được cho là nhằm phá vỡ bầu không khí quá nghiêm túc giữa bạn bè và tạo cảm giác gần gũi.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m3-01-s4',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          vi: 'Người phụ nữ đang nói về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m3-01-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          translationVi: 'Người phụ nữ đang nói về điều gì?',
          options: [
            {
              key: '1',
              text: '{若|わか}い{人|ひと}の{友達|ともだち}との{接|せっ}し{方|かた}',
              meaningVi: 'Cách ứng xử với bạn bè của người trẻ',
              noteVi: 'Quá rộng, không nhắc đến trọng tâm là "phương ngữ".',
            },
            {
              key: '2',
              text: '{関西|かんさい}の{方言|ほうげん}の「なんでやねん」の{意味|いみ}',
              meaningVi: 'Ý nghĩa của phương ngữ Kansai "Nande yanen"',
              noteVi: 'Sai (bẫy chi tiết): Đây chỉ là một ví dụ minh họa nhỏ trong bài.',
            },
            {
              key: '3',
              text: '{地方出身者|ちほうしゅっしんしゃ}の{方言|ほうげん}の{使|つか}い{方|かた}',
              meaningVi: 'Cách dùng phương ngữ của người xuất thân từ địa phương',
              noteVi: 'Sai ngược nội dung: Bài nói về việc người KHÔNG xuất thân từ địa phương đó vẫn dùng phương ngữ.',
            },
            {
              key: '4',
              text: '{仲間同士|なかまどうし}の{言葉|ことば}としての{方言|ほうげん}',
              meaningVi: 'Phương ngữ với vai trò là ngôn ngữ giữa bạn bè với nhau',
              noteVi: 'Đúng! Khái quát chính xác trọng tâm 「仲間言葉として使う」 của toàn bài.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Toàn bài xoay quanh hiện tượng giới trẻ dùng phương ngữ (kể cả không phải quê mình) như ngôn ngữ nhóm bạn (仲間言葉) để tạo sự gần gũi. Đáp án 2 quá hẹp, đáp án 1 quá rộng, đáp án 3 sai đối tượng → Đáp án 4.',
        },
      ],
    },
    {
      id: 'skc-u07-m3-02',
      badge: '問題3 · 2番',
      titleVi: 'Thầy giáo nhờ học sinh mang tài liệu cho bạn nghỉ học',
      audioSrc: '/audio/choukai/cd2/Track60.mp3',
      trackLabel: 'CD2 · B60',
      skillTipVi:
        'Với hội thoại hỏi mục đích bắt chuyện (どうして声をかけましたか), phân biệt giữa câu hỏi mở đường (hỏi nhà có gần không) và lời nhờ vả cốt lõi (頼みたいことがある → このプリント…頼むよ).',
      spokenNotes: [
        {
          expression: 'ちょっと寄れる？',
          fullForm: 'ちょっと寄ることができますか',
          meaningVi: 'em có ghé qua một chút được không?',
        },
        {
          expression: 'お大事に（おだいじに）',
          meaningVi: 'chúc mau khỏe / giữ gìn sức khỏe (lời hỏi thăm người ốm)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m3-02-s1',
          speaker: 'N',
          jp: '{学校|がっこう}で{先生|せんせい}が{女|おんな}の{生徒|せいと}に{話|はな}しています。',
          vi: 'Ở trường học, thầy giáo đang nói chuyện với một nữ sinh.',
        },
        {
          id: 'skc-u07-m3-02-s2',
          speaker: 'M',
          jp: 'あ、{山下|やました}さん、ちょっと{頼|たの}みたいことがあるんだけど。',
          vi: 'À, em Yamashita, thầy có chút việc muốn nhờ.',
        },
        {
          id: 'skc-u07-m3-02-s3',
          speaker: 'F',
          jp: 'はい、{何|なん}ですか。',
          vi: 'Vâng, chuyện gì thế ạ?',
        },
        {
          id: 'skc-u07-m3-02-s4',
          speaker: 'M',
          jp: '{山下|やました}さん、{木村|きむら}さんと、{家|いえ}、{近|ちか}かったよね。',
          vi: 'Yamashita này, nhà em gần nhà bạn Kimura đúng không nhỉ?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m3-02-s5',
          speaker: 'F',
          jp: 'ええ、{歩|ある}いて1{分|ぷん}ぐらいです。',
          vi: 'Vâng, đi bộ khoảng 1 phút ạ.',
        },
        {
          id: 'skc-u07-m3-02-s6',
          speaker: 'M',
          jp: 'そう。{今日|きょう}、ちょっと{寄|よ}れる？ このプリント、できれば{今日中|きょうじゅう}におうちの{人|ひと}に{見|み}てもらいたいんだけど、{木村|きむら}さん、{昨日|きのう}からお{休|やす}みだったから。{悪|わる}いけど、{頼|たの}むよ。これ。',
          vi: 'Thế à. Hôm nay em có ghé qua một chút được không? Tờ thông báo này thầy muốn phụ huynh xem trong hôm nay, nhưng Kimura nghỉ từ hôm qua rồi. Phiền em một chút, nhờ em nhé. Đây.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m3-02-s7',
          speaker: 'F',
          jp: 'ああ、このプリントですね。わかりました。{木村|きむら}さん、{風邪|かぜ}ですか。',
          vi: 'À, tờ thông báo này ạ. Em hiểu rồi. Bạn Kimura bị cảm ạ?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m3-02-s8',
          speaker: 'M',
          jp: 'うん、{木村|きむら}さんにお{大事|だいじ}にって{伝|つた}えて。それじゃ、よろしくな。',
          vi: 'Ừ, em nhắn với Kimura là chúc em ấy mau khỏe nhé. Vậy nhờ em đấy.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m3-02-s9',
          speaker: 'F',
          jp: 'はい、わかりました。',
          vi: 'Vâng, em rõ rồi ạ.',
        },
        {
          id: 'skc-u07-m3-02-s10',
          speaker: 'Q',
          jp: '{先生|せんせい}はどうして{生徒|せいと}に{声|こえ}をかけましたか。',
          vi: 'Tại sao thầy giáo lại gọi nữ sinh lại nói chuyện?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m3-02-q1',
          number: 1,
          prompt: '{先生|せんせい}はどうして{生徒|せいと}に{声|こえ}をかけましたか。',
          translationVi: 'Tại sao thầy giáo lại gọi nữ sinh lại nói chuyện?',
          options: [
            {
              key: '1',
              text: '{生徒|せいと}の{住所|じゅうしょ}を{確|たし}かめるため',
              meaningVi: 'Để xác nhận địa chỉ của học sinh',
              noteVi: 'Sai vì thầy chỉ hỏi nhà có gần nhà Kimura không để mở đường nhờ vả.',
            },
            {
              key: '2',
              text: '{生徒|せいと}の{欠席|けっせき}の{理由|りゆう}を{聞|き}くため',
              meaningVi: 'Để hỏi lý do nghỉ học của học sinh',
              noteVi: 'Sai vì thầy đã biết Kimura bị cảm rồi (nữ sinh mới là người hỏi).',
            },
            {
              key: '3',
              text: 'お{見舞|みま}いの{言葉|ことば}を{伝|つた}えるため',
              meaningVi: 'Để nhắn gửi lời hỏi thăm sức khỏe',
              noteVi: 'Sai (bẫy cuối bài): Lời nhắn 「お大事に」 chỉ là nói thêm sau khi nữ sinh hỏi về bệnh tình của Kimura.',
            },
            {
              key: '4',
              text: 'プリントを{渡|わた}してもらうため',
              meaningVi: 'Để nhờ đưa giúp tờ tài liệu/thông báo',
              noteVi: 'Đúng! Mục đích chính thầy gọi Yamashita là nhờ mang tờ thông báo (プリント) sang nhà Kimura.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Ngay đầu câu thầy bảo có việc muốn nhờ (頼みたいことがある), và nội dung chính là nhờ Yamashita ghé qua nhà Kimura đưa tờ thông báo cho phụ huynh xem trong hôm nay → Đáp án 4.',
        },
      ],
    },
    {
      id: 'skc-u07-m3-03',
      badge: '問題3 · 3番',
      titleVi: 'Vận động viên chia sẻ về sức hấp dẫn của trượt băng nghệ thuật',
      audioSrc: '/audio/choukai/cd2/Track61.mp3',
      trackLabel: 'CD2 · B61',
      skillTipVi:
        'Cấu trúc đối chiếu 「A (スピードスケート) → でも B (フィギュアスケート)」: phần A chỉ làm nền dẫn nhập, phần B sau 「でも」 mới là chủ đề chính. Chú ý các từ tích cực (満足感、きれい、楽しみのひとつ) để chọn 「魅力」.',
      spokenNotes: [
        {
          expression: '〜で勝負する（しょうぶする）',
          meaningVi: 'tranh tài / quyết định thắng thua bằng ~',
        },
        {
          expression: '限界を感じる（げんかいをかんじる）',
          meaningVi: 'cảm thấy giới hạn / chạm ngưỡng',
        },
      ],
      script: [
        {
          id: 'skc-u07-m3-03-s1',
          speaker: 'N',
          jp: 'スケート{選手|せんしゅ}が{話|はな}しています。',
          vi: 'Một vận động viên trượt băng đang nói chuyện.',
        },
        {
          id: 'skc-u07-m3-03-s2',
          speaker: 'F',
          jp: 'わたしは{子供|こども}のころはスピードスケートをやっていました。でも、スピードスケートはだれが{速|はや}かったか{数字|すうじ}で{決|き}めるので、{速|はや}さだけに{頼|たよ}るというのに{限界|げんかい}を{感|かん}じるようになりました。',
          vi: 'Hồi nhỏ tôi từng chơi trượt băng tốc độ. Nhưng trượt băng tốc độ quyết định bằng con số xem ai nhanh hơn, nên tôi dần cảm thấy giới hạn khi chỉ dựa vào mỗi tốc độ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m3-03-s3',
          speaker: 'F',
          jp: 'でも、フィギュアスケートは{技術力|ぎじゅつりょく}と{美|うつく}しさで{勝負|しょうぶ}するものですから、その{人|ひと}のスケートがきれいかどうかということは、{人|ひと}によって{評価|ひょうか}が{変|か}わりますし、わたし{自身|じしん}の{気持|きも}ちが{入|はい}っているときは、{高|たか}い{点|てん}がもらえるんです。ですから{自分|じぶん}を{表現|ひょうげん}するという{意味|いみ}で、{満足感|まんぞくかん}もあります。それに、{着|き}る{服|ふく}や{音楽|おんがく}もとてもきれいで、そこからその{選手|せんしゅ}の{性格|せいかく}や{国|くに}の{文化|ぶんか}がわかるのも、{楽|たの}しみのひとつですね。',
          vi: 'Nhưng trượt băng nghệ thuật là môn tranh tài bằng kỹ thuật và vẻ đẹp, nên việc bài trượt của một người có đẹp hay không sẽ có đánh giá khác nhau tùy người xem, và khi tôi đặt cảm xúc của mình vào thì sẽ nhận được điểm cao. Vì vậy xét về mặt thể hiện bản thân, tôi cũng thấy rất thỏa mãn. Hơn nữa, trang phục và âm nhạc cũng rất đẹp, việc qua đó thấy được tính cách vận động viên hay văn hóa đất nước họ cũng là một niềm vui.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m3-03-s4',
          speaker: 'Q',
          jp: 'スケート{選手|せんしゅ}は{何|なに}について{話|はな}していますか。',
          vi: 'Vận động viên trượt băng đang nói về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m3-03-q1',
          number: 1,
          prompt: 'スケート{選手|せんしゅ}は{何|なに}について{話|はな}していますか。',
          translationVi: 'Vận động viên trượt băng đang nói về điều gì?',
          options: [
            {
              key: '1',
              text: 'スピードスケートを{始|はじ}めた{理由|りゆう}',
              meaningVi: 'Lý do bắt đầu trượt băng tốc độ',
              noteVi: 'Sai vì không hề nhắc đến lý do bắt đầu trượt băng tốc độ.',
            },
            {
              key: '2',
              text: 'スピードスケートに{必要|ひつよう}な{要素|ようそ}',
              meaningVi: 'Yếu tố cần thiết cho trượt băng tốc độ',
              noteVi: 'Sai vì trượt băng tốc độ chỉ được nhắc thoáng qua để so sánh.',
            },
            {
              key: '3',
              text: 'フィギュアスケートの{評価方法|ひょうかほうほう}',
              meaningVi: 'Phương pháp chấm điểm của trượt băng nghệ thuật',
              noteVi: 'Sai (bẫy chi tiết): Việc đánh giá thay đổi tùy người chỉ là một phần nhỏ, không bao quát cả trang phục/âm nhạc/sự thỏa mãn.',
            },
            {
              key: '4',
              text: 'フィギュアスケートの{魅力|みりょく}',
              meaningVi: 'Sức hấp dẫn của trượt băng nghệ thuật',
              noteVi: 'Đúng! Bao quát toàn bộ các điểm hay của trượt băng nghệ thuật: kỹ thuật, vẻ đẹp, thể hiện bản thân, trang phục và âm nhạc.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Sau khi so sánh ngắn với trượt băng tốc độ, vận động viên dành phần lớn thời lượng ca ngợi các điểm thú vị, sự thỏa mãn và niềm vui của trượt băng nghệ thuật → đó chính là sức hấp dẫn (魅力) → Đáp án 4.',
        },
      ],
    },
    {
      id: 'skc-u07-m3-04',
      badge: '問題3 · 4番',
      titleVi: 'Lý do giới trẻ dùng email cho những chuyện quan trọng',
      audioSrc: '/audio/choukai/cd2/Track62.mp3',
      trackLabel: 'CD2 · B62',
      skillTipVi:
        'Chú ý câu hỏi tu từ dẫn dắt ở giữa bài 「なぜ顔のえないメールのほうがいいのでしょうか」(Tại sao họ lại thích email không thấy mặt hơn?) — đây chính là tín hiệu trực tiếp báo chủ đề bài là LÝ DO!',
      spokenNotes: [
        {
          expression: '結婚の申し込み（けっこんのもうしこみ）',
          meaningVi: 'lời cầu hôn',
        },
        {
          expression: '責任のある言葉（せきにんのあることば）',
          meaningVi: 'lời nói có trách nhiệm / có trọng lượng',
        },
      ],
      script: [
        {
          id: 'skc-u07-m3-04-s1',
          speaker: 'N',
          jp: 'テレビで{男|おとこ}の{人|ひと}が{話|はな}しています。',
          vi: 'Trên tivi, một người đàn ông đang nói chuyện.',
        },
        {
          id: 'skc-u07-m3-04-s2',
          speaker: 'M',
          jp: '{最近|さいきん}は、{結婚|けっこん}の{申|もう}し{込|こ}みや{大|おお}きな{頼|たの}み{事|ごと}などの{大切|たいせつ}な{話|はなし}を、{直接|ちょくせつ}{言|い}うよりもメールで{伝|つた}えるほうがいいという{若|わか}い{人|ひと}もいるようです。なぜ{顔|かお}の{見|み}えないメールのほうがいいのでしょうか。',
          vi: 'Gần đây dường như có những người trẻ cho rằng những chuyện quan trọng như cầu hôn hay nhờ vả việc lớn thì truyền đạt qua email tốt hơn nói trực tiếp. Tại sao email không nhìn thấy mặt lại được ưa chuộng hơn?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m3-04-s3',
          speaker: 'M',
          jp: 'ゆっくり{会|あ}う{時間|じかん}がない、{話|はな}すのが{苦手|にがて}で{書|か}いたほうがうまく{伝|つた}えられるという{人|ひと}もいるでしょう。しかし、もっと{積極的|せっきょくてき}な{理由|りゆう}もあるようです。{言葉|ことば}は{言|い}ったらすぐに{消|き}えてしまいますが、メールは{後|あと}から{何度|なんど}も{読|よ}み{返|かえ}すことができて、しっかりと{残|のこ}ります。それで、メールの{文章|ぶんしょう}は{責任|せきにん}のある{言葉|ことば}だと{感|かん}じられるようです。',
          vi: 'Chắc cũng có người vì không có thời gian gặp gỡ thong thả, hay kém ăn nói nên viết ra sẽ truyền đạt tốt hơn. Tuy nhiên, dường như còn có lý do tích cực hơn nữa. Lời nói thốt ra sẽ tan biến ngay, còn email thì sau này có thể đọc đi đọc lại nhiều lần và lưu giữ chắc chắn. Vì thế, câu chữ trong email được cảm nhận là những lời nói có trách nhiệm.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m3-04-s4',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          vi: 'Người đàn ông đang nói về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m3-04-q1',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          translationVi: 'Người đàn ông đang nói về điều gì?',
          options: [
            {
              key: '1',
              text: '{結婚|けっこん}を{申|もう}し{込|こ}むときの{手段|しゅだん}',
              meaningVi: 'Phương tiện khi cầu hôn',
              noteVi: 'Sai (quá hẹp): Cầu hôn chỉ là một ví dụ cho 「大切な話」.',
            },
            {
              key: '2',
              text: '{大切|たいせつ}な{話|はなし}にメールを{使|つか}う{理由|りゆう}',
              meaningVi: 'Lý do dùng email cho những chuyện quan trọng',
              noteVi: 'Đúng! Toàn bài đặt câu hỏi 「なぜメールのほうがいいのでしょうか」 rồi phân tích các lý do.',
            },
            {
              key: '3',
              text: 'メールの{長所|ちょうしょ}と{短所|たんしょ}',
              meaningVi: 'Ưu điểm và nhược điểm của email',
              noteVi: 'Sai vì bài không bàn đến nhược điểm của email.',
            },
            {
              key: '4',
              text: 'メールの{文章|ぶんしょう}の{書|か}き{方|かた}',
              meaningVi: 'Cách viết văn bản email',
              noteVi: 'Sai vì bài không hướng dẫn cách viết email.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Người nói nêu hiện tượng giới trẻ dùng email cho chuyện quan trọng (大切な話), đặt câu hỏi tại sao (なぜ〜) rồi đưa ra các lý do (không có thời gian, kém ăn nói, và đặc biệt là lưu giữ được nên thấy có trách nhiệm) → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m3-05',
      badge: '問題3 · 5番',
      titleVi: 'Chủ đề buổi diễn thuyết về sự thay đổi văn hóa ăn uống Nhật Bản',
      audioSrc: '/audio/choukai/cd2/Track63.mp3',
      trackLabel: 'CD2 · B63',
      skillTipVi:
        'Trong bài diễn thuyết mở đầu, câu tóm tắt ngay trước 「この講演会ではこのようなことをお話ししたいと思います」 chính là chìa khóa chốt chủ đề toàn bài: 「食事の中身だけでなく、食事のとり方も昔とは大きく異なっています」.',
      spokenNotes: [
        {
          expression: 'ぐんと減る（ぐんとへる）',
          meaningVi: 'giảm mạnh / giảm rõ rệt',
        },
        {
          expression: '食卓を囲む（しょくたくをかこむ）',
          meaningVi: 'quây quần bên mâm cơm',
        },
      ],
      script: [
        {
          id: 'skc-u07-m3-05-s1',
          speaker: 'N',
          jp: '{講演会|こうえんかい}で{先生|せんせい}が{話|はな}しています。',
          vi: 'Tại một buổi diễn thuyết, diễn giả đang phát biểu.',
        },
        {
          id: 'skc-u07-m3-05-s2',
          speaker: 'F',
          jp: '{日本|にほん}では、「ご{飯|はん}」という{言葉|ことば}が{白|しろ}い{米|こめ}だけでなく、{食事|しょくじ}そのものを{指|さ}すことからもわかるように、{昔|むかし}からたくさんの{米|こめ}を{食|た}べていました。それが、1950{年|ねん}ごろから、アメリカなど{外国|がいこく}からさまざまな{食|た}べ{物|もの}が{入|はい}ってきて、{米|こめ}の{消費量|しょうひりょう}はぐんと{減|へ}り、{肉|にく}や{乳製品|にゅうせいひん}を{多|おお}くとるようになりました。それに{伴|ともな}って{料理法|りょうりほう}も{変化|へんか}したため、{多|おお}くの{油|あぶら}を{使|つか}うようになっています。',
          vi: 'Ở Nhật Bản, như có thể thấy từ việc từ "gohan" không chỉ chỉ gạo trắng mà còn chỉ bản thân bữa ăn, từ xưa người Nhật đã ăn rất nhiều cơm. Thế nhưng từ khoảng năm 1950, nhiều loại thực phẩm từ nước ngoài như Mỹ du nhập vào khiến lượng tiêu thụ gạo giảm mạnh, còn thịt và chế phẩm từ sữa được tiêu thụ nhiều hơn. Kéo theo đó phương pháp nấu nướng cũng thay đổi nên người ta dùng nhiều dầu mỡ hơn.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m3-05-s3',
          speaker: 'F',
          jp: 'また、{生活|せいかつ}スタイルの{変化|へんか}により、{食事|しょくじ}の{時間|じかん}が{平日|へいじつ}と{週末|しゅうまつ}で{違|ちが}う、{家族|かぞく}そろって{食卓|しょくたく}を{囲|かこ}む{機会|きかい}が{減|へ}るなど、{食事|しょくじ}の{中身|なかみ}だけでなく、{食事|しょくじ}のとり{方|かた}も{昔|むかし}とは{大|おお}きく{異|こと}なっています。この{講演会|こうえんかい}ではこのようなことをお{話|はな}ししたいと{思|おも}います。',
          vi: 'Ngoài ra, do sự thay đổi lối sống, giờ ăn ngày thường và cuối tuần khác nhau, cơ hội cả gia đình quây quần bên mâm cơm giảm đi... không chỉ nội dung bữa ăn mà cách ăn uống cũng khác xa ngày xưa. Trong buổi diễn thuyết này, tôi xin chia sẻ về những điều như vậy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m3-05-s4',
          speaker: 'Q',
          jp: 'この{講演会|こうえんかい}のテーマは{何|なん}ですか。',
          vi: 'Chủ đề của buổi diễn thuyết này là gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m3-05-q1',
          number: 1,
          prompt: 'この{講演会|こうえんかい}のテーマは{何|なん}ですか。',
          translationVi: 'Chủ đề của buổi diễn thuyết này là gì?',
          options: [
            {
              key: '1',
              text: '{日本人|にほんじん}の{食生活|しょくせいかつ}の{変化|へんか}',
              meaningVi: 'Sự thay đổi trong đời sống ẩm thực của người Nhật',
              noteVi: 'Đúng! Bao quát cả nội dung bữa ăn (食事の中身) lẫn cách ăn uống (食事のとり方) so với ngày xưa.',
            },
            {
              key: '2',
              text: '1950{年以降|ねんいこう}の{食事|しょくじ}の{内容|ないよう}',
              meaningVi: 'Nội dung bữa ăn từ năm 1950 trở đi',
              noteVi: 'Sai (quá hẹp): Chỉ bao gồm nội dung món ăn, bỏ sót phần cách ăn uống (食事のとり方).',
            },
            {
              key: '3',
              text: '{日本人|にほんじん}がとっている{栄養|えいよう}',
              meaningVi: 'Dinh dưỡng mà người Nhật đang hấp thụ',
              noteVi: 'Sai vì bài không bàn về giá trị dinh dưỡng.',
            },
            {
              key: '4',
              text: '{外国|がいこく}から{入|はい}ってきた{料理|りょうり}の{特徴|とくちょう}',
              meaningVi: 'Đặc trưng của các món ăn du nhập từ nước ngoài',
              noteVi: 'Sai vì thực phẩm nước ngoài chỉ là một nguyên nhân dẫn đến sự thay đổi.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Câu kết tóm tắt rất rõ: không chỉ nội dung bữa ăn (食事の中身) mà cả cách ăn uống (食事のとり方) cũng khác xa ngày xưa → bao hàm cả hai chính là 「食生活の変化」(sự thay đổi đời sống ăn uống) → Đáp án 1.',
        },
      ],
    },

    // =========================================================================
    // 問題4 — 即時応答 (12 câu: B65–B76)
    // =========================================================================
    {
      id: 'skc-u07-m4-01',
      badge: '問題4 · 1番',
      titleVi: 'Xin phép trao đổi một chút khi đối phương đang bận',
      audioSrc: '/audio/choukai/cd2/Track65.mp3',
      trackLabel: 'CD2 · B65',
      skillTipVi:
        'Phân biệt cặp dễ nhầm: 「おかまいなく」(xin đừng bận tâm tiếp đãi tôi — dùng khi khách từ chối trà/bánh) vs 「かまいませんよ」(không sao đâu / cứ tự nhiên — dùng để đồng ý lời xin phép).',
      spokenNotes: [
        {
          expression: 'かまいませんよ',
          meaningVi: 'không sao đâu / được chứ ạ (đồng ý lời đề nghị hoặc xin phép)',
        },
        {
          expression: 'おかまいなく',
          meaningVi: 'xin đừng bận tâm tiếp đãi (lời khách nói với chủ nhà)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-01-s1',
          speaker: 'M',
          jp: 'お{忙|いそが}しいところ、すみません。ご{相談|そうだん}したいことがあるんですが、{今|いま}ちょっとよろしいでしょうか。',
          vi: 'Xin lỗi làm phiền lúc anh/chị đang bận. Tôi có chuyện muốn trao đổi, bây giờ có tiện một chút không ạ?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-01-s2',
          speaker: 'F',
          jp: '1：ええ、おかまいなく。{何|なん}でしょう？',
          vi: '1: Vâng, xin đừng bận tâm tiếp đãi. Chuyện gì thế ạ?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-01-s3',
          speaker: 'F',
          jp: '2：ええ、どういたしまして。{何|なん}でしょう？',
          vi: '2: Vâng, không có gì. Chuyện gì thế ạ?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-01-s4',
          speaker: 'F',
          jp: '3：ええ、かまいませんよ。{何|なん}でしょう？',
          vi: '3: Vâng, không sao đâu ạ. Chuyện gì thế?',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-01-q1',
          number: 1,
          prompt: 'お{忙|いそが}しいところ、すみません。ご{相談|そうだん}したいことがあるんですが、{今|いま}ちょっとよろしいでしょうか。',
          translationVi: 'Xin lỗi làm phiền lúc anh/chị đang bận. Tôi có chuyện muốn trao đổi, bây giờ có tiện một chút không ạ?',
          options: [
            {
              key: '1',
              text: 'ええ、おかまいなく。{何|なん}でしょう？',
              meaningVi: 'Vâng, xin đừng bận tâm tiếp đãi. Chuyện gì thế?',
              noteVi: 'Sai ngữ cảnh: 「おかまいなく」 chỉ dùng khi làm khách và bảo chủ nhà đừng khách sáo tiếp đón.',
            },
            {
              key: '2',
              text: 'ええ、どういたしまして。{何|なん}でしょう？',
              meaningVi: 'Vâng, không có gì. Chuyện gì thế?',
              noteVi: 'Sai vì 「どういたしまして」 dùng để đáp lại lời cảm ơn, không dùng đáp lại lời xin lỗi/xin phép.',
            },
            {
              key: '3',
              text: 'ええ、かまいませんよ。{何|なん}でしょう？',
              meaningVi: 'Vâng, không sao đâu ạ. Chuyện gì thế?',
              noteVi: 'Đúng! 「かまいませんよ」 = được chứ, không phiền đâu.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Để đồng ý với lời hỏi thăm lịch sự 「今ちょっとよろしいでしょうか」, cách đáp tự nhiên là 「ええ、かまいませんよ。何でしょう？」 → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-02',
      badge: '問題4 · 2番',
      titleVi: 'Đoán hàm ý ẩn sau câu kết bằng 「〜んだけど」',
      audioSrc: '/audio/choukai/cd2/Track66.mp3',
      trackLabel: 'CD2 · B66',
      skillTipVi:
        'Câu nói 「最初は〜なきゃよかったかなと思ったんだけど」(Lúc đầu mình đã nghĩ giá mà đừng nhận thì hơn, nhưng...) mang hàm ý đảo chiều ở vế sau bị lược bỏ: "nhưng hóa ra nhận việc đó lại là quyết định đúng!"',
      spokenNotes: [
        {
          expression: '〜なきゃよかった',
          fullForm: '〜なければよかった',
          meaningVi: 'giá mà đã không ~ thì tốt hơn',
        },
        {
          expression: '最初は〜と思ったんだけど',
          meaningVi: 'lúc đầu cứ nghĩ thế, nhưng (thực tế sau đó lại ngược lại)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-02-s1',
          speaker: 'M',
          jp: '{最初|さいしょ}は{引|ひ}き{受|う}けなきゃよかったかなと{思|おも}ったんだけど。',
          vi: 'Lúc đầu mình đã nghĩ giá mà đừng nhận việc đó thì hơn, nhưng...',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-02-s2',
          speaker: 'F',
          jp: '1：やっぱり{引|ひ}き{受|う}けないほうがいいでしょ？',
          vi: '1: Quả nhiên không nên nhận thì hơn đúng không?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-02-s3',
          speaker: 'F',
          jp: '2：やっぱり{引|ひ}き{受|う}けたらよかったでしょ？',
          vi: '2: Quả nhiên giá mà nhận thì tốt đúng không?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-02-s4',
          speaker: 'F',
          jp: '3：やっぱり{引|ひ}き{受|う}けてよかったでしょ？',
          vi: '3: Quả nhiên nhận việc đó là đúng đắn phải không?',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-02-q1',
          number: 1,
          prompt: '{最初|さいしょ}は{引|ひ}き{受|う}けなきゃよかったかなと{思|おも}ったんだけど。',
          translationVi: 'Lúc đầu mình đã nghĩ giá mà đừng nhận việc đó thì hơn, nhưng...',
          options: [
            {
              key: '1',
              text: 'やっぱり{引|ひ}き{受|う}けないほうがいいでしょ？',
              meaningVi: 'Quả nhiên không nên nhận thì hơn đúng không?',
              noteVi: 'Sai vì người nam đã nhận rồi và đang hàm ý trái ngược với suy nghĩ "lúc đầu".',
            },
            {
              key: '2',
              text: 'やっぱり{引|ひ}き{受|う}けたらよかったでしょ？',
              meaningVi: 'Quả nhiên giá mà nhận thì tốt đúng không?',
              noteVi: 'Sai ngữ pháp/ngữ nghĩa: 「〜たらよかった」 dùng cho việc thực tế đã KHÔNG làm.',
            },
            {
              key: '3',
              text: 'やっぱり{引|ひ}き{受|う}けてよかったでしょ？',
              meaningVi: 'Quả nhiên nhận việc đó là đúng đắn phải không?',
              noteVi: 'Đúng! 「〜てよかった」 dùng cho việc thực tế ĐÃ làm và thấy kết quả tốt.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Cụm 「最初は〜と思ったんだけど」 hàm ý rằng bây giờ suy nghĩ đã đảo ngược: người nam đã nhận lời và thấy may mắn vì đã nhận → 「やっぱり引き受けてよかったでしょ？」 → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-03',
      badge: '問題4 · 3番',
      titleVi: 'Đáp lại lời hỏi thăm khi lâu ngày không liên lạc',
      audioSrc: '/audio/choukai/cd2/Track67.mp3',
      trackLabel: 'CD2 · B67',
      skillTipVi:
        'Cụm cố định trong giao tiếp xã giao Nhật Bản: 「お変わりありませんか」(Anh/chị vẫn khỏe/không có gì thay đổi chứ?) ↔ 「ええ、相変わらずです」(Vâng, tôi vẫn như trước thôi).',
      spokenNotes: [
        {
          expression: 'ご無沙汰（ぶさた）する',
          meaningVi: 'lâu ngày không liên lạc / thăm hỏi',
        },
        {
          expression: '相変わらず（あいかわらず）',
          meaningVi: 'vẫn như trước / không có gì thay đổi',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-03-s1',
          speaker: 'F',
          jp: 'どうもすっかりご{無沙汰|ぶさた}してしまって……。お{変|か}わりありませんか。',
          vi: 'Thật xin lỗi vì lâu quá rồi không liên lạc... Anh vẫn khỏe chứ ạ?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-03-s2',
          speaker: 'M',
          jp: '1：ええ、ご{苦労様|くろうさま}です。',
          vi: '1: Vâng, vất vả cho cô rồi.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-03-s3',
          speaker: 'M',
          jp: '2：ええ、ごめんください。',
          vi: '2: Vâng, xin phép (khi vào nhà/cửa hàng).',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-03-s4',
          speaker: 'M',
          jp: '3：ええ、{相変|あいか}わらずです。',
          vi: '3: Vâng, tôi vẫn như trước thôi ạ.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-03-q1',
          number: 1,
          prompt: 'どうもすっかりご{無沙汰|ぶさた}してしまって……。お{変|か}わりありませんか。',
          translationVi: 'Thật xin lỗi vì lâu quá rồi không liên lạc... Anh vẫn khỏe chứ ạ?',
          options: [
            {
              key: '1',
              text: 'ええ、ご{苦労様|くろうさま}です。',
              meaningVi: 'Vâng, vất vả rồi.',
              noteVi: 'Sai vì dùng để cấp trên khen/chào cấp dưới làm xong việc.',
            },
            {
              key: '2',
              text: 'ええ、ごめんください。',
              meaningVi: 'Vâng, có ai ở nhà không / xin phép vào.',
              noteVi: 'Sai vì dùng khi đến thăm nhà người khác.',
            },
            {
              key: '3',
              text: 'ええ、{相変|あいか}わらずです。',
              meaningVi: 'Vâng, tôi vẫn như trước thôi.',
              noteVi: 'Đúng! Cách đáp chuẩn mực khi được hỏi 「お変わりありませんか」.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Khi được hỏi thăm 「お変わりありませんか」(Có gì thay đổi không / Vẫn khỏe chứ), câu trả lời tự nhiên và chuẩn mực nhất là 「ええ、相変わらずです」(Vâng, vẫn như mọi khi) → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-04',
      badge: '問題4 · 4番',
      titleVi: 'Nhờ giữ hộ hành lý đến chiều tối',
      audioSrc: '/audio/choukai/cd2/Track68.mp3',
      trackLabel: 'CD2 · B68',
      skillTipVi:
        'Xác định đúng AI làm hành động: 「預かっといてほしい」(muốn bạn giữ hộ giúp tôi = người nghe giữ, người nói lát quay lại lấy). Chú ý tránh bẫy đồng âm 「できたら」(nếu được vs khi làm xong).',
      spokenNotes: [
        {
          expression: '預かっといてほしい',
          fullForm: '預かっておいてほしい',
          meaningVi: 'muốn bạn giữ hộ sẵn giúp tôi',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-04-s1',
          speaker: 'M',
          jp: 'あのー、できたらこの{荷物|にもつ}、ここで{夕方|ゆうがた}まで{預|あず}かっといてほしいんですけど。',
          vi: 'À, nếu được thì tôi muốn nhờ anh/chị giữ hộ hành lý này ở đây đến chiều tối được không ạ?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-04-s2',
          speaker: 'F',
          jp: '1：そうですか。じゃ、よろしくお{願|ねが}いします。',
          vi: '1: Thế ạ. Vậy nhờ anh nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-04-s3',
          speaker: 'F',
          jp: '2：わかりました。{何時|なんじ}に{取|と}りに{来|き}ますか。',
          vi: '2: Tôi hiểu rồi. Mấy giờ anh sẽ quay lại lấy ạ?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-04-s4',
          speaker: 'F',
          jp: '3：じゃ、できたらご{連絡|れんらく}します。',
          vi: '3: Vậy làm xong tôi sẽ liên lạc ạ.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-04-q1',
          number: 1,
          prompt: 'あのー、できたらこの{荷物|にもつ}、ここで{夕方|ゆうがた}まで{預|あず}かっといてほしいんですけど。',
          translationVi: 'À, nếu được thì tôi muốn nhờ giữ hộ hành lý này ở đây đến chiều tối được không ạ?',
          options: [
            {
              key: '1',
              text: 'そうですか。じゃ、よろしくお{願|ねが}いします。',
              meaningVi: 'Thế ạ. Vậy nhờ anh nhé.',
              noteVi: 'Sai vì ngược vai: người nam đang nhờ người nữ giữ hộ, không phải người nam làm giúp.',
            },
            {
              key: '2',
              text: 'わかりました。{何時|なんじ}に{取|と}りに{来|き}ますか。',
              meaningVi: 'Tôi hiểu rồi. Mấy giờ anh sẽ quay lại lấy ạ?',
              noteVi: 'Đúng! Chấp nhận giữ hộ hành lý và hỏi giờ quay lại lấy.',
            },
            {
              key: '3',
              text: 'じゃ、できたらご{連絡|れんらく}します。',
              meaningVi: 'Vậy khi nào làm xong tôi sẽ liên lạc.',
              noteVi: 'Sai (bẫy đồng âm 「できたら」): 「できたら」 trong đề nghĩa là "nếu có thể", không phải "làm xong".',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Người nam nhờ giữ hộ hành lý đến chiều tối (預かっといてほしい), nên người nữ nhận lời và hỏi giờ quay lại lấy (何時に取りに来ますか) là hợp lý nhất → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-05',
      badge: '問題4 · 5番',
      titleVi: 'Phân biệt Khiêm nhường ngữ và Tôn kính ngữ của 「見る」',
      audioSrc: '/audio/choukai/cd2/Track69.mp3',
      trackLabel: 'CD2 · B69',
      skillTipVi:
        'Người nam nói về hành động XEM của chính bản thân mình đối với món đồ của đối phương → bắt buộc phải dùng Khiêm nhường ngữ 「拝見しました」(tôi đã xem rồi ạ), tuyệt đối không dùng Tôn kính ngữ 「ご覧くださいました」 hay 「お見えになりました」(đến).',
      spokenNotes: [
        {
          expression: '拝見（はいけん）する',
          fullForm: '見る（謙譲語）',
          meaningVi: 'xem (khiêm nhường ngữ — dùng cho hành động của bản thân)',
        },
        {
          expression: 'お見えになる',
          fullForm: '来る（尊敬語）',
          meaningVi: 'đến (tôn kính ngữ — dễ nhầm nghĩa với 見る)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-05-s1',
          speaker: 'F',
          jp: 'この{間|あいだ}お{話|はな}しした{物|もの}、{実物|じつぶつ}をお{持|も}ちしたんですが……。',
          vi: 'Cái món đồ hôm trước tôi có nhắc đến, tôi đã mang hàng thật tới đây ạ...',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-05-s2',
          speaker: 'M',
          jp: '1：あ、もう、{拝見|はいけん}しましたよ。',
          vi: '1: À, tôi đã xem rồi ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-05-s3',
          speaker: 'M',
          jp: '2：え？ もう、ご{覧|らん}くださいましたよ。',
          vi: '2: Hả? Ngài đã xem rồi ạ. (sai kính ngữ/chủ ngữ)',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-05-s4',
          speaker: 'M',
          jp: '3：ええ、もう、お{見|み}えになりましたよ。',
          vi: '3: Vâng, ngài đã đến rồi ạ. (sai nghĩa)',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-05-q1',
          number: 1,
          prompt: 'この{間|あいだ}お{話|はな}しした{物|もの}、{実物|じつぶつ}をお{持|も}ちしたんですが……。',
          translationVi: 'Cái món đồ hôm trước tôi có nhắc đến, tôi đã mang hàng thật tới đây ạ...',
          options: [
            {
              key: '1',
              text: 'あ、もう、{拝見|はいけん}しましたよ。',
              meaningVi: 'À, tôi đã xem rồi ạ.',
              noteVi: 'Đúng! 「拝見する」 là khiêm nhường ngữ của 「見る」, dùng chính xác cho hành động xem của người nam.',
            },
            {
              key: '2',
              text: 'え？ もう、ご{覧|らん}くださいましたよ。',
              meaningVi: 'Hả? Ngài đã xem giúp rồi ạ.',
              noteVi: 'Sai kính ngữ vì 「ご覧くださる」 là tôn kính ngữ cho hành động của người khác.',
            },
            {
              key: '3',
              text: 'ええ、もう、お{見|み}えになりましたよ。',
              meaningVi: 'Vâng, ngài đã đến rồi ạ.',
              noteVi: 'Sai nghĩa vì 「お見えになる」 là tôn kính ngữ của 「来る」(đến), không phải 「見る」.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Người nữ mang hàng thật đến cho người nam xem, người nam báo mình đã xem rồi nên phải dùng khiêm nhường ngữ của 「見る」 là 「拝見しました」 → Đáp án 1.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-06',
      badge: '問題4 · 6番',
      titleVi: 'Nghe hiểu rút gọn văn nói 「持ってっちゃって」「持ってってって」',
      audioSrc: '/audio/choukai/cd2/Track70.mp3',
      trackLabel: 'CD2 · B70',
      skillTipVi:
        'Câu cực hay luyện rút gọn văn nói! 「持ってっちゃっていいんですか」 = 「持っていってしまっていいんですか」(Cái đó mang đi luôn có được không?). 「持ってってって」 = 「持っていって」 + 「って(と)言われた」(Được bảo là "cứ mang đi đi").',
      spokenNotes: [
        {
          expression: '持ってっちゃっていい？',
          fullForm: '持っていってしまっていい？',
          meaningVi: 'mang đi luôn có được không?',
        },
        {
          expression: '持ってってって言われた',
          fullForm: '「持っていって」と言われた',
          meaningVi: 'được bảo là "cứ mang đi đi"',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-06-s1',
          speaker: 'M',
          jp: 'あれ？ それ、{持|も}ってっちゃっていいんですか。',
          vi: 'Ủa? Cái đó mang đi luôn có được không đấy?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-06-s2',
          speaker: 'F',
          jp: '1：うん、すごくいいんじゃないかな。',
          vi: '1: Ừ, chắc là tốt lắm đấy nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-06-s3',
          speaker: 'F',
          jp: '2：うん、{持|も}ってっちゃったよ。',
          vi: '2: Ừ, mình lỡ mang đi mất rồi.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-06-s4',
          speaker: 'F',
          jp: '3：うん、{持|も}ってってって{言|い}われたんだ。',
          vi: '3: Ừ, mình được bảo là "cứ mang đi đi" mà.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-06-q1',
          number: 1,
          prompt: 'あれ？ それ、{持|も}ってっちゃっていいんですか。',
          translationVi: 'Ủa? Cái đó mang đi luôn có được không đấy?',
          options: [
            {
              key: '1',
              text: 'うん、すごくいいんじゃないかな。',
              meaningVi: 'Ừ, chắc là rất tốt đấy.',
              noteVi: 'Sai vì 「いいんですか」 ở đây hỏi sự cho phép ("có được không"), không phải hỏi chất lượng tốt hay xấu.',
            },
            {
              key: '2',
              text: 'うん、{持|も}ってっちゃったよ。',
              meaningVi: 'Ừ, mình đã mang đi rồi.',
              noteVi: 'Sai thì/tình huống vì hiện tại người nữ đang cầm nó trên tay chuẩn bị mang đi.',
            },
            {
              key: '3',
              text: 'うん、{持|も}ってってって{言|い}われたんだ。',
              meaningVi: 'Ừ, mình được bảo là cứ mang đi đi mà.',
              noteVi: 'Đúng! Giải thích rõ rằng đã được phép mang đi.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Người nam thấy người nữ cầm đồ nên hỏi ngạc nhiên "Cái đó mang đi luôn có được không?", người nữ giải thích "Ừ, mình được bảo là cứ mang đi đi (持ってってって言われたんだ)" → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-07',
      badge: '問題4 · 7番',
      titleVi: 'Ngữ pháp 「〜るところだった」 (Suýt nữa thì...)',
      audioSrc: '/audio/choukai/cd2/Track71.mp3',
      trackLabel: 'CD2 · B71',
      skillTipVi:
        '「V-るところだった」 nghĩa là "suýt nữa thì làm V (nhưng thực tế đã KHÔNG làm, kịp tránh được)". Do đó loại ngay các đáp án giả định người nam đã lên nhầm tàu rồi!',
      spokenNotes: [
        {
          expression: '〜るところだった',
          meaningVi: 'suýt nữa thì ~ (may mà không xảy ra thật)',
        },
        {
          expression: '間違えてたら',
          fullForm: '間違えていたら',
          meaningVi: 'nếu mà nhầm thật thì...',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-07-s1',
          speaker: 'M',
          jp: '{今日|きょう}はうっかりいつもの{電車|でんしゃ}に{乗|の}るところだったよ。',
          vi: 'Hôm nay mình lơ đễnh suýt nữa thì lên nhầm chuyến tàu quen thuộc mọi ngày đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-07-s2',
          speaker: 'F',
          jp: '1：ああ、あそこから{乗|の}ったんだね。',
          vi: '1: À, cậu đã lên tàu từ chỗ đó à.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-07-s3',
          speaker: 'F',
          jp: '2：{間違|まちが}えてたら、{大変|たいへん}だったね。',
          vi: '2: Nếu mà lên nhầm thật thì gay go to rồi nhỉ.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-07-s4',
          speaker: 'F',
          jp: '3：えー！ いつものに{乗|の}っちゃったの？',
          vi: '3: Hả! Cậu lỡ lên chuyến mọi ngày rồi à?',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-07-q1',
          number: 1,
          prompt: '{今日|きょう}はうっかりいつもの{電車|でんしゃ}に{乗|の}るところだったよ。',
          translationVi: 'Hôm nay mình lơ đễnh suýt nữa thì lên nhầm chuyến tàu quen thuộc mọi ngày đấy.',
          options: [
            {
              key: '1',
              text: 'ああ、あそこから{乗|の}ったんだね。',
              meaningVi: 'À, cậu đã lên từ chỗ đó à.',
              noteVi: 'Sai vì hiểu nhầm 「ところ」 thành địa điểm và nghĩ là đã lên tàu đó.',
            },
            {
              key: '2',
              text: '{間違|まちが}えてたら、{大変|たいへん}だったね。',
              meaningVi: 'Nếu mà nhầm thật thì gay go rồi nhỉ.',
              noteVi: 'Đúng! Hiểu đúng là suýt nhầm nhưng chưa nhầm thật.',
            },
            {
              key: '3',
              text: 'えー！ いつものに{乗|の}っちゃったの？',
              meaningVi: 'Hả! Lỡ lên chuyến mọi ngày rồi à?',
              noteVi: 'Sai vì 「乗るところだった」 nghĩa là suýt lên chứ thực tế không lên.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Mẫu 「V-るところだった」 diễn tả việc suýt xảy ra nhưng cuối cùng không xảy ra. Câu đáp giả định 「間違えてたら、大変だったね」(Nếu nhầm thật thì gay to nhỉ) khớp hoàn toàn → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-08',
      badge: '問題4 · 8番',
      titleVi: 'Xin phép đảm nhận công việc 「〜やらせていただけないでしょうか」',
      audioSrc: '/audio/choukai/cd2/Track72.mp3',
      trackLabel: 'CD2 · B72',
      skillTipVi:
        'Cấu trúc 「わたしにやらせていただけないでしょうか」 = "Xin hãy cho phép tôi được làm công việc này" (chủ động xung phong nhận việc). Khi đồng ý giao việc, cấp trên nói 「わかりました。じゃ、お願いします」.',
      spokenNotes: [
        {
          expression: 'やらせていただけないでしょうか',
          meaningVi: 'xin hãy cho phép tôi được làm ~ có được không ạ?',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-08-s1',
          speaker: 'F',
          jp: 'この{仕事|しごと}、わたしにやらせていただけないでしょうか。',
          vi: 'Công việc này, anh có thể cho phép em đảm nhận được không ạ?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-08-s2',
          speaker: 'M',
          jp: '1：あ、そうですか。じゃ、{差|さ}し{上|あ}げます。',
          vi: '1: À, thế à. Vậy tôi xin biếu tặng cô.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-08-s3',
          speaker: 'M',
          jp: '2：はい、そうですね。じゃ、お{疲|つか}れ{様|さま}でした。',
          vi: '2: Vâng, đúng thế. Vậy vất vả cho cô rồi.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-08-s4',
          speaker: 'M',
          jp: '3：わかりました。じゃ、お{願|ねが}いします。',
          vi: '3: Tôi hiểu rồi. Vậy nhờ cô nhé.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-08-q1',
          number: 1,
          prompt: 'この{仕事|しごと}、わたしにやらせていただけないでしょうか。',
          translationVi: 'Công việc này, anh có thể cho phép em đảm nhận được không ạ?',
          options: [
            {
              key: '1',
              text: 'あ、そうですか。じゃ、{差|さ}し{上|あ}げます。',
              meaningVi: 'À thế à. Vậy tôi xin tặng cô.',
              noteVi: 'Sai vì 「差し上げます」 dùng khi biếu tặng đồ vật cho người trên, không dùng để giao việc.',
            },
            {
              key: '2',
              text: 'はい、そうですね。じゃ、お{疲|つか}れ{様|さま}でした。',
              meaningVi: 'Vâng, đúng thế. Vậy vất vả cho cô rồi.',
              noteVi: 'Sai ngữ cảnh vì công việc còn chưa bắt đầu làm.',
            },
            {
              key: '3',
              text: 'わかりました。じゃ、お{願|ねが}いします。',
              meaningVi: 'Tôi hiểu rồi. Vậy nhờ cô nhé.',
              noteVi: 'Đúng! Đồng ý giao công việc cho người nữ đảm nhận.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Người nữ xin được đảm nhận công việc (わたしにやらせていただけないでしょうか), người nam đồng ý giao phó bằng 「わかりました。じゃ、お願いします」 → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-09',
      badge: '問題4 · 9番',
      titleVi: 'Ngữ pháp 「〜はともかくとして」 (Tạm gác A sang một bên, ít nhất là B)',
      audioSrc: '/audio/choukai/cd2/Track73.mp3',
      trackLabel: 'CD2 · B73',
      skillTipVi:
        '「AはともかくとしてB」 nghĩa là "tạm gác chuyện A sang một bên, quan trọng là B". Ở đây người nữ ưu tiên HỌC HỘI THOẠI (会話), không phải viết (書く).',
      spokenNotes: [
        {
          expression: '〜はともかくとして',
          meaningVi: 'tạm gác ~ sang một bên / khoan bàn đến ~',
        },
        {
          expression: '〜もんね',
          fullForm: '〜ものね',
          meaningVi: 'tại vì ~ mà nhỉ (văn nói thân mật)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-09-s1',
          speaker: 'F',
          jp: '{英語|えいご}の{勉強|べんきょう}、し{直|なお}そうと{思|おも}ってるの。{書|か}くのはともかくとして{会話|かいわ}ぐらいはね。',
          vi: 'Mình đang định học lại tiếng Anh đấy. Chuyện viết thì khoan bàn, nhưng ít nhất cũng phải giao tiếp được chứ nhỉ.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-09-s2',
          speaker: 'M',
          jp: '1：そうだね。{書|か}く{練習|れんしゅう}は{必要|ひつよう}だよね。',
          vi: '1: Đúng đấy. Luyện viết là cần thiết nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-09-s3',
          speaker: 'M',
          jp: '2：そうだね。{話|はな}せると{楽|たの}しいもんね。',
          vi: '2: Đúng đấy. Nói được thì vui lắm mà.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-09-s4',
          speaker: 'M',
          jp: '3：そうだね。{会話|かいわ}なんて{勉強|べんきょう}しなくてもね。',
          vi: '3: Đúng đấy. Hội thoại thì cần gì phải học đâu nhỉ.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-09-q1',
          number: 1,
          prompt: '{英語|えいご}の{勉強|べんきょう}、し{直|なお}そうと{思|おも}ってるの。{書|か}くのはともかくとして{会話|かいわ}ぐらいはね。',
          translationVi: 'Mình đang định học lại tiếng Anh đấy. Chuyện viết thì khoan bàn, nhưng ít nhất cũng phải giao tiếp được chứ nhỉ.',
          options: [
            {
              key: '1',
              text: 'そうだね。{書|か}く{練習|れんしゅう}は{必要|ひつよう}だよね。',
              meaningVi: 'Đúng đấy. Luyện viết cần thiết nhỉ.',
              noteVi: 'Sai vì người nữ đang tạm gác kỹ năng viết sang một bên.',
            },
            {
              key: '2',
              text: 'そうだね。{話|はな}せると{楽|たの}しいもんね。',
              meaningVi: 'Đúng đấy. Nói được thì vui lắm mà.',
              noteVi: 'Đúng! Hưởng ứng đúng trọng tâm muốn học giao tiếp (会話 → 話せる).',
            },
            {
              key: '3',
              text: 'そうだね。{会話|かいわ}なんて{勉強|べんきょう}しなくてもね。',
              meaningVi: 'Đúng đấy. Hội thoại thì chẳng cần học đâu.',
              noteVi: 'Sai ngược ý với mục tiêu học hội thoại của người nữ.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Mẫu 「AはともかくとしてB」 nhấn mạnh B (hội thoại — 会話). Do đó câu đáp đồng tình phải xoay quanh việc nói được tiếng Anh (話せると楽しいもんね) → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-10',
      badge: '問題4 · 10番',
      titleVi: 'Thành ngữ 「笑わせないでくれよ」 (Đừng làm tôi buồn cười nữa)',
      audioSrc: '/audio/choukai/cd2/Track74.mp3',
      trackLabel: 'CD2 · B74',
      skillTipVi:
        '「笑わせないでくれよ」(Đừng đùa nữa / Nghe nực cười quá) là cách nói phủ nhận, coi lời đối phương là nói đùa. Để khẳng định mình hoàn toàn nghiêm túc, đáp 「いえ、大真面目よ」(Không, mình nghiêm túc thật đấy).',
      spokenNotes: [
        {
          expression: '笑わせないでくれよ',
          meaningVi: 'đừng làm tôi buồn cười nữa / đừng đùa chứ!',
        },
        {
          expression: '大真面目（おおまじめ）',
          meaningVi: 'cực kỳ nghiêm túc / thật lòng 100%',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-10-s1',
          speaker: 'M',
          jp: 'え？ タレントになりたい？ {笑|わら}わせないでくれよ。',
          vi: 'Hả? Cậu muốn trở thành nghệ sĩ truyền hình á? Đừng đùa nữa chứ!',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-10-s2',
          speaker: 'F',
          jp: '1：いえ、{大真面目|おおまじめ}よ。',
          vi: '1: Không, mình cực kỳ nghiêm túc đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-10-s3',
          speaker: 'F',
          jp: '2：いえ、{笑|わら}ってなんかいないわよ。',
          vi: '2: Không, mình có cười đâu.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-10-s4',
          speaker: 'F',
          jp: '3：いえ、すごく{面白|おもしろ}いのよ。',
          vi: '3: Không, thú vị lắm đấy.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-10-q1',
          number: 1,
          prompt: 'え？ タレントになりたい？ {笑|わら}わせないでくれよ。',
          translationVi: 'Hả? Cậu muốn trở thành nghệ sĩ truyền hình á? Đừng đùa nữa chứ!',
          options: [
            {
              key: '1',
              text: 'いえ、{大真面目|おおまじめ}よ。',
              meaningVi: 'Không, mình cực kỳ nghiêm túc đấy.',
              noteVi: 'Đúng! Phản bác lại việc đối phương tưởng mình nói đùa.',
            },
            {
              key: '2',
              text: 'いえ、{笑|わら}ってなんかいないわよ。',
              meaningVi: 'Không, mình đâu có cười.',
              noteVi: 'Sai vì hiểu theo nghĩa đen của 「笑う」; người cười là người nam (笑わせる = làm tôi buồn cười).',
            },
            {
              key: '3',
              text: 'いえ、すごく{面白|おもしろ}いのよ。',
              meaningVi: 'Không, thú vị lắm đấy.',
              noteVi: 'Sai ngữ cảnh, không ăn nhập với câu châm chọc của người nam.',
            },
          ],
          correctKey: '1',
          explanationVi:
            '「笑わせないでくれよ」 là lời châm chọc cho rằng đối phương đang nói đùa chuyện viển vông. Câu đáp khẳng định mình nghiêm túc 「いえ、大真面目よ」 là tự nhiên nhất → Đáp án 1.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-11',
      badge: '問題4 · 11番',
      titleVi: 'Đề nghị tặng/nhường đồ 「使ってもらえるとありがたいんだけど」',
      audioSrc: '/audio/choukai/cd2/Track75.mp3',
      trackLabel: 'CD2 · B75',
      skillTipVi:
        'Xác định hướng cho–nhận: 「使ってもらえるとありがたい」(Nếu bạn chịu dùng giúp cái này thì mình mừng quá = người nam tặng/nhường đồ cho người nữ dùng). Người nhận đáp lịch sự 「ほんとにいいんですか。じゃ、遠慮なく」.',
      spokenNotes: [
        {
          expression: '使ってもらえるとありがたい',
          meaningVi: 'nếu bạn dùng giúp thì mình mừng quá (cách nói khiêm nhường khi tặng/nhường đồ)',
        },
        {
          expression: '遠慮なく（えんりょなく）',
          meaningVi: 'không khách sáo nữa / xin phép nhận luôn ạ',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-11-s1',
          speaker: 'M',
          jp: 'これ、{使|つか}ってもらえるとありがたいんだけど。',
          vi: 'Cái này, nếu cô dùng giúp cho thì tôi mừng quá.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-11-s2',
          speaker: 'F',
          jp: '1：え？ ほんとにいいんですか。じゃ、{遠慮|えんりょ}なく。',
          vi: '1: Ơ? Thật sự được chứ ạ? Vậy tôi xin nhận không khách sáo nữa.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-11-s3',
          speaker: 'F',
          jp: '2：ええ、どうぞ。よかったらこれもいかがですか。',
          vi: '2: Vâng, xin mời. Nếu được anh dùng thêm cái này nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-11-s4',
          speaker: 'F',
          jp: '3：どういたしまして。もう{使|つか}わないものなんで。',
          vi: '3: Không có gì đâu. Vì là đồ tôi không dùng nữa mà.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-11-q1',
          number: 1,
          prompt: 'これ、{使|つか}ってもらえるとありがたいんだけど。',
          translationVi: 'Cái này, nếu cô dùng giúp cho thì tôi mừng quá.',
          options: [
            {
              key: '1',
              text: 'え？ ほんとにいいんですか。じゃ、{遠慮|えんりょ}なく。',
              meaningVi: 'Ơ? Thật sự được chứ ạ? Vậy tôi xin nhận không khách sáo nữa.',
              noteVi: 'Đúng! Người nữ là bên được tặng/nhường đồ nên vui vẻ đón nhận.',
            },
            {
              key: '2',
              text: 'ええ、どうぞ。よかったらこれもいかがですか。',
              meaningVi: 'Vâng, xin mời. Nếu được anh dùng thêm cái này nhé.',
              noteVi: 'Sai ngược vai: nhầm người nam đang xin phép dùng đồ của người nữ.',
            },
            {
              key: '3',
              text: 'どういたしまして。もう{使|つか}わないものなんで。',
              meaningVi: 'Không có gì. Vì là đồ tôi không dùng nữa mà.',
              noteVi: 'Sai ngược vai: lời này là của người tặng đồ, không phải người nhận.',
            },
          ],
          correctKey: '1',
          explanationVi:
            '「使ってもらえる」 có chủ thể dùng là NGƯỜI NGHE (người nữ), tức người nam đang muốn tặng/nhường món đồ đó cho người nữ. Do đó người nữ đáp 「え？ ほんとにいいんですか。じゃ、遠慮なく」 → Đáp án 1.',
        },
      ],
    },
    {
      id: 'skc-u07-m4-12',
      badge: '問題4 · 12番',
      titleVi: 'Quên ví khi đi ăn trưa cùng thầy giáo',
      audioSrc: '/audio/choukai/cd2/Track76.mp3',
      trackLabel: 'CD2 · B76',
      skillTipVi:
        'Chú ý tình huống thực tế và thể cho–nhận: quên ví lúc đi ăn trưa cùng thầy mà lại nói 「ご迷惑かけちゃった」(lỡ làm phiền thầy rồi) → suy ra thầy đã phải trả tiền/đãi bữa trưa cho mình (ごちそうしてもらった).',
      spokenNotes: [
        {
          expression: '〜に限って（にかぎって）',
          meaningVi: 'đúng lúc ~ thì lại (chuyện xui xẻo xảy ra đúng dịp)',
        },
        {
          expression: 'ごちそうしてもらう',
          meaningVi: 'được đãi ăn / được trả tiền bữa ăn cho',
        },
      ],
      script: [
        {
          id: 'skc-u07-m4-12-s1',
          speaker: 'M',
          jp: '{山田先生|やまだせんせい}とお{昼|ひる}をご{一緒|いっしょ}したんだけど、{今日|きょう}に{限|かぎ}って{財布|さいふ}{忘|わす}れちゃってさ、ご{迷惑|めいわく}かけちゃったよ。',
          vi: 'Hôm nay mình đi ăn trưa cùng thầy Yamada, thế mà đúng hôm nay lại quên ví, làm phiền thầy quá đi mất.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m4-12-s2',
          speaker: 'F',
          jp: '1：{昼食代|ちゅうしょくだい}を{払|はら}わされたんですか。',
          vi: '1: Anh bị bắt trả tiền ăn trưa à?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-12-s3',
          speaker: 'F',
          jp: '2：{一緒|いっしょ}に{探|さが}してくださったんですか。',
          vi: '2: Thầy đã tìm ví cùng anh à?',
          isTrap: true,
        },
        {
          id: 'skc-u07-m4-12-s4',
          speaker: 'F',
          jp: '3：ごちそうしてもらったんですか。',
          vi: '3: Anh đã được thầy đãi bữa đó à?',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u07-m4-12-q1',
          number: 1,
          prompt: '{山田先生|やまだせんせい}とお{昼|ひる}をご{一緒|いっしょ}したんだけど、{今日|きょう}に{限|かぎ}って{財布|さいふ}{忘|わす}れちゃってさ、ご{迷惑|めいわく}かけちゃったよ。',
          translationVi: 'Hôm nay mình đi ăn trưa cùng thầy Yamada, thế mà đúng hôm nay lại quên ví, làm phiền thầy quá đi mất.',
          options: [
            {
              key: '1',
              text: '{昼食代|ちゅうしょくだい}を{払|はら}わされたんですか。',
              meaningVi: 'Anh bị bắt trả tiền ăn trưa à?',
              noteVi: 'Sai logic: quên ví thì làm sao trả tiền được.',
            },
            {
              key: '2',
              text: '{一緒|いっしょ}に{探|さが}してくださったんですか。',
              meaningVi: 'Thầy đã tìm cùng anh à?',
              noteVi: 'Sai ngữ cảnh: 「財布忘れた」 là để quên ví ở nhà/văn phòng chứ không phải đánh rơi ở quán để tìm.',
            },
            {
              key: '3',
              text: 'ごちそうしてもらったんですか。',
              meaningVi: 'Anh đã được thầy đãi bữa đó à?',
              noteVi: 'Đúng! Quên ví lúc đi ăn và nói làm phiền thầy → hợp lý nhất là được thầy trả tiền/đãi bữa trưa.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Đi ăn trưa với thầy mà đúng hôm đó quên mang ví (財布忘れちゃって) nên làm phiền thầy → suy luận hợp tình hợp lý nhất là đã được thầy trả tiền/đãi bữa ăn (ごちそうしてもらったんですか) → Đáp án 3.',
        },
      ],
    },

    // =========================================================================
    // 問題5 — 統合理解 (3 bài / 5 câu: B78–B80)
    // =========================================================================
    {
      id: 'skc-u07-m5-01',
      badge: '問題5 · 1番',
      titleVi: 'Thảo luận về lý do thầy giáo xếp bàn ghế theo hình tròn',
      audioSrc: '/audio/choukai/cd2/Track78.mp3',
      trackLabel: 'CD2 · B78',
      skillTipVi:
        'Trong 問題5 câu 1 (3 người đối thoại, không có đáp án in sẵn), hãy tách rõ quan điểm của từng nhân vật (M1: nam sinh phản đối, F: nữ sinh ủng hộ, M2: thầy giáo). Đề hỏi lý do lớn nhất của THẦY GIÁO (M2) — đừng nhầm với ý của nữ sinh (F)!',
      spokenNotes: [
        {
          expression: '理解を深める（りかいをふかめる）',
          meaningVi: 'đào sâu sự hiểu biết',
        },
        {
          expression: '問題点を探していく（もんだいてんをさがしていく）',
          meaningVi: 'tự tìm tòi ra các điểm tồn tại/vấn đề',
        },
      ],
      script: [
        {
          id: 'skc-u07-m5-01-s1',
          speaker: 'N',
          jp: 'クラスで{生徒|せいと}2{人|ふたり}と{先生|せんせい}が{話|はな}しています。',
          vi: 'Trong lớp học, 2 học sinh và thầy giáo đang nói chuyện.',
        },
        {
          id: 'skc-u07-m5-01-s2',
          speaker: 'M1',
          jp: '{先生|せんせい}、ちょっといいですか。',
          vi: 'Thầy ơi, em hỏi một chút được không ạ?',
        },
        {
          id: 'skc-u07-m5-01-s3',
          speaker: 'M2',
          jp: '{何|なん}ですか、{上田君|うえだくん}。',
          vi: 'Chuyện gì thế, Ueda?',
        },
        {
          id: 'skc-u07-m5-01-s4',
          speaker: 'M1',
          jp: 'あのー、こんなふうに{机|つくえ}といすを{円|まる}く{並|なら}べるの、よくないと{思|おも}うんですよ。{黒板|こくばん}{見|み}るとき、{首|くび}をねじらなきゃいけないんで、{首|くび}が{痛|いた}くなってしまうんです。',
          vi: 'Thưa thầy, em nghĩ xếp bàn ghế thành hình tròn thế này không ổn đâu ạ. Lúc nhìn bảng phải ngoẹo cổ nên bị đau cổ lắm ạ.',
        },
        {
          id: 'skc-u07-m5-01-s5',
          speaker: 'M2',
          jp: 'うーん、この{授業|じゅぎょう}は{話|はな}し{合|あ}いが{多|おお}いからね。こうすれば{先生|せんせい}も{円|えん}の{中|なか}に{座|すわ}って{参加|さんか}できるし……。',
          vi: 'Ừm, giờ học này có nhiều phần thảo luận mà. Xếp thế này thì thầy cũng có thể ngồi vào trong vòng tròn để tham gia nữa...',
          isTrap: true,
        },
        {
          id: 'skc-u07-m5-01-s6',
          speaker: 'F',
          jp: 'みんなの{顔|かお}が{見|み}られていいと{思|おも}いますけど。こうすると、{授業中|じゅぎょうちゅう}{寝|ね}る{人|ひと}もいなくなりますし。',
          vi: 'Em thấy nhìn được mặt mọi người cũng hay mà. Xếp thế này thì cũng không còn ai ngủ gật trong giờ nữa.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m5-01-s7',
          speaker: 'M1',
          jp: 'ですけど、おしゃべりが{多|おお}すぎますよ。{勉強|べんきょう}のときはちゃんと{前|まえ}を{向|む}いてやったほうが……。',
          vi: 'Nhưng mà nói chuyện riêng nhiều quá. Lúc học thì cứ hướng mặt lên phía trước mà học vẫn hơn...',
        },
        {
          id: 'skc-u07-m5-01-s8',
          speaker: 'F',
          jp: 'おしゃべりしている{人|ひと}も、みんなで{注意|ちゅうい}したらいいと{思|おも}います。',
          vi: 'Ai nói chuyện riêng thì cả lớp cùng nhắc nhở là được mà.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m5-01-s9',
          speaker: 'M2',
          jp: '{勉強|べんきょう}の{仕方|しかた}にはいろいろなスタイルがあるんだよね。お{互|たが}いに{話|はな}し{合|あ}うことで{理解|りかい}を{深|ふか}めていく{勉強|べんきょう}スタイルもあると{思|おも}うよ。みんなが{前|まえ}を{向|む}いていたら、{意見|いけん}が{言|い}いにくくなるんじゃないかな。',
          vi: 'Cách học có nhiều phong cách khác nhau lắm. Thầy nghĩ cũng có phong cách học là cùng nhau thảo luận để đào sâu hiểu biết. Nếu mọi người đều hướng mặt về phía trước thì chẳng phải sẽ khó phát biểu ý kiến hơn sao?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-01-s10',
          speaker: 'F',
          jp: 'そう{思|おも}います。わたしもこの{方|ほう}が{話|はな}しやすいです。',
          vi: 'Em cũng nghĩ vậy. Em thấy ngồi kiểu này dễ nói chuyện hơn.',
        },
        {
          id: 'skc-u07-m5-01-s11',
          speaker: 'M2',
          jp: '{先生|せんせい}の{話|はなし}を{聞|き}くだけじゃなくて、{自分|じぶん}たちで{問題点|もんだいてん}を{探|さが}していくことも{必要|ひつよう}だよ。',
          vi: 'Không chỉ nghe thầy giảng không thôi, mà tự các em cùng nhau tìm tòi ra vấn đề cũng rất cần thiết đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-01-s12',
          speaker: 'Q',
          jp: '{先生|せんせい}が{机|つくえ}といすを{円|まる}く{並|なら}べる{一番|いちばん}の{理由|りゆう}は{何|なん}ですか。',
          vi: 'Lý do lớn nhất thầy giáo xếp bàn ghế theo hình tròn là gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m5-01-q1',
          number: 1,
          prompt: '{先生|せんせい}が{机|つくえ}といすを{円|まる}く{並|なら}べる{一番|いちばん}の{理由|りゆう}は{何|なん}ですか。',
          translationVi: 'Lý do lớn nhất thầy giáo xếp bàn ghế theo hình tròn là gì?',
          options: [
            {
              key: '1',
              text: '{授業中|じゅぎょうちゅう}{寝|ね}ている{人|ひと}を{見|み}つけやすいから',
              meaningVi: 'Vì dễ phát hiện người ngủ gật trong giờ',
              noteVi: 'Sai (bẫy nhầm nhân vật): Đây là ý kiến do nữ sinh nêu ra, không phải lý do chính của thầy.',
            },
            {
              key: '2',
              text: 'しゃべっている{人|ひと}を{注意|ちゅうい}しやすいから',
              meaningVi: 'Vì dễ nhắc nhở người nói chuyện riêng',
              noteVi: 'Sai (bẫy nhầm nhân vật): Đây cũng là ý kiến của nữ sinh.',
            },
            {
              key: '3',
              text: '{生徒同士|せいとどうし}でいろいろ{話|はな}し{合|あ}ってほしいから',
              meaningVi: 'Vì muốn học sinh cùng nhau thảo luận nhiều điều',
              noteVi: 'Đúng! Thầy nhấn mạnh phong cách học 「お互いに話し合うことで理解を深めていく」 và dễ nêu ý kiến với nhau.',
            },
            {
              key: '4',
              text: '{先生|せんせい}も{話|はな}し{合|あ}いに{参加|さんか}したいから',
              meaningVi: 'Vì thầy cũng muốn tham gia vào buổi thảo luận',
              noteVi: 'Chỉ là lý do phụ thầy nhắc thoáng qua (〜し……), không phải lý do quan trọng nhất.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Thầy giáo (M2) giải thích cốt lõi ở nửa sau: muốn học sinh cùng nhau thảo luận để hiểu sâu hơn (お互いに話し合うことで理解を深めていく), dễ phát biểu ý kiến và tự tìm ra vấn đề → Đáp án 3.',
        },
      ],
    },
    {
      id: 'skc-u07-m5-02',
      badge: '問題5 · 2番',
      titleVi: 'Chọn toa tàu tốc hành (Ghế tự do & Hút thuốc / Không hút thuốc)',
      audioSrc: '/audio/choukai/cd2/Track79.mp3',
      trackLabel: 'CD2 · B79',
      skillTipVi:
        'Bài 2 câu hỏi (質問1・質問2) điển hình của 問題5: hãy tốc ký ngay bảng sơ đồ toa tàu khi nghe phát thanh! Ghế tự do (自由席) = toa 1–3; Hút thuốc (喫煙) = toa 1, 4, 10 → Ghế tự do + Hút thuốc = toa 1; toa bên cạnh (隣の車両) = toa 2!',
      spokenNotes: [
        {
          expression: '〜両編成（りょうへんせい）',
          meaningVi: 'đoàn tàu gồm ~ toa',
        },
        {
          expression: '前寄り（まえより）',
          meaningVi: 'phía đầu tàu',
        },
        {
          expression: 'どうせ',
          meaningVi: 'đằng nào thì cũng ~',
        },
      ],
      script: [
        {
          id: 'skc-u07-m5-02-s1',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}がこれから{特急電車|とっきゅうでんしゃ}に{乗|の}ります。',
          vi: 'Người nam và người nữ chuẩn bị lên tàu điện tốc hành đặc biệt.',
        },
        {
          id: 'skc-u07-m5-02-s2',
          speaker: 'F1',
          jp: 'お{客様|きゃくさま}にお{知|し}らせいたします。まもなく1{番線|ばんせん}に11{時|じ}ちょうど{発特急雪国|はつとっきゅうゆきぐに}12{号|ごう}が{参|まい}ります。この{電車|でんしゃ}は10{両編成|りょうへんせい}で、グリーン{車|しゃ}は4{号車|ごうしゃ}から6{号車|ごうしゃ}、{指定席|していせき}は7{号車|ごうしゃ}から10{号車|ごうしゃ}、{自由席|じゆうせき}は{前寄|まえよ}りの3{両|りょう}、1{号車|ごうしゃ}から3{号車|ごうしゃ}までとなっております。おたばこが{吸|す}える{車両|しゃりょう}は、1{号車|ごうしゃ}、4{号車|ごうしゃ}、10{号車|ごうしゃ}です。そのほかは{全席禁煙|ぜんせききんえん}となっております。',
          vi: 'Xin thông báo tới quý khách. Sắp có chuyến tàu tốc hành Yukiguni số 12 khởi hành đúng 11 giờ tiến vào sân ga số 1. Tàu gồm 10 toa: toa hạng nhất (Green) từ toa 4 đến toa 6, toa ghế đặt trước từ toa 7 đến toa 10, toa ghế tự do là 3 toa phía đầu từ toa 1 đến toa 3. Các toa được phép hút thuốc là toa 1, toa 4 và toa 10. Các toa còn lại hoàn toàn cấm hút thuốc.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-02-s3',
          speaker: 'M',
          jp: 'えーと、{雪国|ゆきぐに}12{号|ごう}、{自由席|じゆうせき}はあっちだね。たばこ{吸|す}える{車両|しゃりょう}は……と。',
          vi: 'À, tàu Yukiguni số 12, ghế tự do ở đằng kia nhỉ. Toa hút thuốc là...',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-02-s4',
          speaker: 'F2',
          jp: 'え？ {喫煙席|きつえんせき}に{乗|の}るの？ {嫌|いや}よ、わたし。{気持|きも}ち{悪|わる}くなっちゃうもん。ね、{着|つ}くまで{我慢|がまん}できない？',
          vi: 'Hả? Anh định ngồi toa hút thuốc à? Em không chịu đâu. Em bị buồn nôn mất. Này, đến lúc tới nơi anh không nhịn được à?',
        },
        {
          id: 'skc-u07-m5-02-s5',
          speaker: 'M',
          jp: 'うーん、1{時間|じかん}ぐらいならいいけど、3{時間|じかん}もなあ。{喫煙席|きつえんせき}があるから、{喫煙|きつえん}ルームもないみたいだし。{今日|きょう}は{別々|べつべつ}の{車両|しゃりょう}でいい？ どうせずっと、{本|ほん}{読|よ}んでるんでしょ？',
          vi: 'Ừm, khoảng 1 tiếng thì được chứ những 3 tiếng cơ mà. Vì có toa hút thuốc nên hình như trên tàu cũng không có phòng hút thuốc riêng. Hôm nay mình ngồi riêng toa được không? Đằng nào em chẳng ngồi đọc sách suốt?',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-02-s6',
          speaker: 'F2',
          jp: 'まあね。じゃ、{自由席|じゆうせき}の{喫煙車両|きつえんしゃりょう}はあっちだね。わたし、{隣|となり}の{車両|しゃりょう}のドアの{近|ちか}くに{座|すわ}ってるから、{降|お}りる{前|まえ}には{来|き}てよ。',
          vi: 'Cũng đúng. Vậy toa hút thuốc ghế tự do ở đằng kia nhỉ. Em sẽ ngồi gần cửa ở toa bên cạnh, trước khi xuống tàu anh nhớ sang nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-02-s7',
          speaker: 'M',
          jp: 'わかった。',
          vi: 'Anh biết rồi.',
        },
        {
          id: 'skc-u07-m5-02-s8',
          speaker: 'Q',
          jp: '{質問|しつもん}1：{男|おとこ}の{人|ひと}は{何号車|なんごうしゃ}に{乗|の}りますか。 / {質問|しつもん}2：{女|おんな}の{人|ひと}は{何号車|なんごうしゃ}に{乗|の}りますか。',
          vi: 'Câu hỏi 1: Người nam sẽ lên toa số mấy? / Câu hỏi 2: Người nữ sẽ lên toa số mấy?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m5-02-q1',
          number: 1,
          prompt: '{質問|しつもん}1：{男|おとこ}の{人|ひと}は{何号車|なんごうしゃ}に{乗|の}りますか。',
          translationVi: 'Câu hỏi 1: Người nam sẽ lên toa số mấy?',
          options: [
            {
              key: '1',
              text: '1{号車|ごうしゃ}',
              meaningVi: 'Toa số 1',
              noteVi: 'Đúng! Toa 1 là toa duy nhất vừa là ghế tự do (1–3) vừa được hút thuốc (1, 4, 10).',
            },
            {
              key: '2',
              text: '2{号車|ごうしゃ}',
              meaningVi: 'Toa số 2',
              noteVi: 'Sai vì toa 2 cấm hút thuốc (đây là toa người nữ ngồi).',
            },
            {
              key: '3',
              text: '3{号車|ごうしゃ}',
              meaningVi: 'Toa số 3',
              noteVi: 'Sai vì toa 3 là ghế tự do nhưng cấm hút thuốc.',
            },
            {
              key: '4',
              text: '4{号車|ごうしゃ}',
              meaningVi: 'Toa số 4',
              noteVi: 'Sai (bẫy): Toa 4 hút thuốc được nhưng là toa hạng nhất (グリーン車), không phải ghế tự do.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Hai người đi ghế tự do (自由席: toa 1–3). Các toa hút thuốc là 1, 4, 10. Giao hai điều kiện lại, người nam sẽ ngồi toa 1 → Đáp án 1.',
        },
        {
          id: 'skc-u07-m5-02-q2',
          number: 2,
          prompt: '{質問|しつもん}2：{女|おんな}の{人|ひと}は{何号車|なんごうしゃ}に{乗|の}りますか。',
          translationVi: 'Câu hỏi 2: Người nữ sẽ lên toa số mấy?',
          options: [
            {
              key: '1',
              text: '1{号車|ごうしゃ}',
              meaningVi: 'Toa số 1',
              noteVi: 'Sai vì người nữ không chịu được khói thuốc ở toa 1.',
            },
            {
              key: '2',
              text: '2{号車|ごうしゃ}',
              meaningVi: 'Toa số 2',
              noteVi: 'Đúng! Người nữ nói sẽ ngồi ở toa bên cạnh (隣の車両) toa hút thuốc ghế tự do (toa 1) → chính là toa 2.',
            },
            {
              key: '3',
              text: '3{号車|ごうしゃ}',
              meaningVi: 'Toa số 3',
              noteVi: 'Sai vì toa 3 không nằm sát cạnh toa 1.',
            },
            {
              key: '4',
              text: '4{号車|ごうしゃ}',
              meaningVi: 'Toa số 4',
              noteVi: 'Sai vì toa 4 vừa là toa hạng nhất vừa là toa hút thuốc.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Người nữ chọn ngồi ở toa không hút thuốc nằm ngay bên cạnh toa hút thuốc ghế tự do (toa 1) → cạnh toa 1 chỉ có toa 2 (隣の車両) → Đáp án 2.',
        },
      ],
    },
    {
      id: 'skc-u07-m5-03',
      badge: '問題5 · 3番',
      titleVi: 'Chọn nhóm khảo sát lời chào ngoài thực tế (4 nhóm A–D)',
      audioSrc: '/audio/choukai/cd2/Track80.mp3',
      trackLabel: 'CD2 · B80',
      skillTipVi:
        'Tốc ký nhanh 4 nhóm ngay khi thầy (M1) giới thiệu: A = Phố mua sắm (chủ tiệm); B = Công viên (các bà mẹ); C = Nhà văn hóa (người cao tuổi); D = Trường senmon (sinh viên cùng thế hệ). Sau đó theo dõi kỹ cả hai học sinh có đổi ý ở cuối không!',
      spokenNotes: [
        {
          expression: '同世代（どうせだい）',
          meaningVi: 'người cùng thế hệ / cùng trang lứa',
        },
        {
          expression: '女同士（おんなどうし）',
          meaningVi: 'phụ nữ với nhau (nên dễ nói chuyện)',
        },
      ],
      script: [
        {
          id: 'skc-u07-m5-03-s1',
          speaker: 'N',
          jp: '{日本語学校|にほんごがっこう}で{先生|せんせい}が{話|はな}しています。',
          vi: 'Ở trường tiếng Nhật, thầy giáo đang nói chuyện.',
        },
        {
          id: 'skc-u07-m5-03-s2',
          speaker: 'M1',
          jp: 'あしたは{教室|きょうしつ}での{勉強|べんきょう}ではなく、{実際|じっさい}に{町|まち}に{出|で}て、{日本人|にほんじん}と{話|はなし}をします。4つのグループに{分|わ}かれて、それぞれ{違|ちが}う{立場|たちば}の{人|ひと}に{会|あ}って{話|はなし}をしてきてください。テーマはあいさつについてです。Aグループは、{商店街|しょうてんがい}に{行|い}ってお{店|みせ}の{人|ひと}と{話|はなし}をしてきてください。{友達|ともだち}とお{客|きゃく}さんとでは、あいさつが{違|ちが}うかもしれませんね。Bグループは{公園|こうえん}に{行|い}って、{子供|こども}を{遊|あそ}ばせているお{母|かあ}さんたちに{話|はなし}を{聞|き}いてください。お{母|かあ}さんたちは{毎日|まいにち}{子供|こども}と{話|はな}す{時間|じかん}が{多|おお}いですよね。そんな{中|なか}で{自分|じぶん}も{子供|こども}みたいな{話|はな}し{方|かた}になることはないかというのは、{面白|おもしろ}いテーマですよ。Cグループは{市民会館|しみんかいかん}へ{行|い}って、お{年寄|としよ}りと{話|はな}してみてください。{昔|むかし}と{今|いま}とではあいさつに{違|ちが}いがあるかどうか{聞|き}いてみても{面白|おもしろ}いですね。Dグループは{近|ちか}くに{専門学校|せんもんがっこう}がありますから、そこの{学生|がくせい}さんに{聞|き}いてきてください。{友達同士|ともだちどうし}のあいさつとか、{今|いま}の{流行|りゅうこう}のあいさつは{何|なに}か、{皆|みな}さんも{興味|きょうみ}があるでしょう。{今日|きょう}は、{好|す}きなグループに{入|はい}って、あしたどんな{質問|しつもん}をするかグループの{人|ひと}と{相談|そうだん}してください。',
          vi: 'Ngày mai chúng ta sẽ không học trong lớp mà ra phố thực tế để nói chuyện với người Nhật. Các em chia làm 4 nhóm, gặp gỡ và trò chuyện với những người ở cương vị khác nhau. Chủ đề là về lời chào. Nhóm A sẽ ra phố mua sắm nói chuyện với người bán hàng; lời chào giữa bạn bè và với khách hàng có thể khác nhau đấy. Nhóm B ra công viên hỏi chuyện các bà mẹ đang cho con chơi; các bà mẹ mỗi ngày nói chuyện với con rất nhiều, xem thử bản thân họ có bị nói kiểu trẻ con theo không cũng là đề tài thú vị. Nhóm C đến hội trường công dân nói chuyện với người cao tuổi; hỏi xem lời chào xưa và nay có khác nhau không cũng rất hay. Nhóm D có trường trung cấp chuyên nghiệp ở gần đây, hãy đến hỏi các bạn sinh viên ở đó; chắc các em cũng hứng thú với lời chào giữa bạn bè hay lời chào thịnh hành hiện nay. Hôm nay hãy vào nhóm mình thích và bàn bạc với các thành viên xem ngày mai sẽ hỏi những gì nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-03-s3',
          speaker: 'F',
          jp: 'どうしようかなあ。やっぱりいつか{自分|じぶん}も{同|おな}じ{立場|たちば}になるから「ママさん{言葉|ことば}」かな。あ、でも、おじいさんやおばあさんたちとも{話|はな}してみたいから、{迷|まよ}うなあ。',
          vi: 'Chọn nhóm nào đây nhỉ. Quả nhiên sau này mình cũng sẽ ở cương vị tương tự nên chọn "ngôn ngữ các bà mẹ" chăng. À, nhưng mình cũng muốn thử nói chuyện với các ông bà lớn tuổi nữa, phân vân quá.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m5-03-s4',
          speaker: 'M2',
          jp: '{僕|ぼく}はなんといっても{同世代|どうせだい}の{人|ひと}がどう{話|はな}すか{興味|きょうみ}があるね。',
          vi: 'Mình thì hơn hết vẫn thấy hứng thú xem người cùng thế hệ nói chuyện thế nào.',
          isTrap: true,
        },
        {
          id: 'skc-u07-m5-03-s5',
          speaker: 'F',
          jp: 'でも、{学生言葉|がくせいことば}なら、これから{先|さき}、たくさん{聞|き}くんじゃないの？',
          vi: 'Nhưng ngôn ngữ sinh viên thì sau này cậu chẳng nghe đầy ra đấy sao?',
        },
        {
          id: 'skc-u07-m5-03-s6',
          speaker: 'M2',
          jp: 'それもそうだね。じゃ、{将来|しょうらい}{日本|にほん}で{働|はたら}くことを{考|かんが}えて、{店|みせ}のおじさんたちと{話|はなし}をしてみるかな。',
          vi: 'Cũng đúng nhỉ. Thế thì nghĩ đến chuyện tương lai làm việc ở Nhật, chắc mình sẽ thử nói chuyện với các bác chủ tiệm xem sao.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-03-s7',
          speaker: 'F',
          jp: 'わたしはやっぱりこっちかな。{女同士|おんなどうし}なら{話|はな}しやすいし、{子供|こども}のことなんかも{聞|き}きたいし。',
          vi: 'Mình thì quả nhiên vẫn chọn bên này. Phụ nữ với nhau dễ nói chuyện hơn, với lại mình cũng muốn hỏi chuyện nuôi dạy con cái nữa.',
          isEvidence: true,
        },
        {
          id: 'skc-u07-m5-03-s8',
          speaker: 'Q',
          jp: '{質問|しつもん}1：{女|おんな}の{学生|がくせい}はどのグループに{入|はい}りますか。 / {質問|しつもん}2：{男|おとこ}の{学生|がくせい}はどのグループに{入|はい}りますか。',
          vi: 'Câu hỏi 1: Nữ sinh viên sẽ vào nhóm nào? / Câu hỏi 2: Nam sinh viên sẽ vào nhóm nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u07-m5-03-q1',
          number: 1,
          prompt: '{質問|しつもん}1：{女|おんな}の{学生|がくせい}はどのグループに{入|はい}りますか。',
          translationVi: 'Câu hỏi 1: Nữ sinh viên sẽ vào nhóm nào?',
          options: [
            {
              key: '1',
              text: 'Aグループ',
              meaningVi: 'Nhóm A (Phố mua sắm — người bán hàng)',
              noteVi: 'Sai vì nhóm A là nhóm nam sinh viên chọn.',
            },
            {
              key: '2',
              text: 'Bグループ',
              meaningVi: 'Nhóm B (Công viên — các bà mẹ)',
              noteVi: 'Đúng! Nữ sinh viên chốt chọn nhóm nói chuyện với các bà mẹ (女同士なら話しやすいし、子供のことなんかも聞きたい).',
            },
            {
              key: '3',
              text: 'Cグループ',
              meaningVi: 'Nhóm C (Hội trường công dân — người cao tuổi)',
              noteVi: 'Sai (bẫy phân vân): Nữ sinh có cân nhắc nhưng cuối cùng chọn nhóm các bà mẹ.',
            },
            {
              key: '4',
              text: 'Dグループ',
              meaningVi: 'Nhóm D (Trường chuyên môn — sinh viên)',
              noteVi: 'Sai vì nữ sinh không chọn nhóm sinh viên.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Dù có phân vân giữa các bà mẹ (B) và người cao tuổi (C), cuối cùng nữ sinh chốt chọn B vì "phụ nữ với nhau dễ nói chuyện và muốn hỏi thêm chuyện con cái" → Đáp án 2.',
        },
        {
          id: 'skc-u07-m5-03-q2',
          number: 2,
          prompt: '{質問|しつもん}2：{男|おとこ}の{学生|がくせい}はどのグループに{入|はい}りますか。',
          translationVi: 'Câu hỏi 2: Nam sinh viên sẽ vào nhóm nào?',
          options: [
            {
              key: '1',
              text: 'Aグループ',
              meaningVi: 'Nhóm A (Phố mua sắm — người bán hàng)',
              noteVi: 'Đúng! Nam sinh viên đổi ý sang nói chuyện với các bác chủ tiệm (店のおじさんたち) vì nghĩ đến chuyện sau này làm việc ở Nhật.',
            },
            {
              key: '2',
              text: 'Bグループ',
              meaningVi: 'Nhóm B (Công viên — các bà mẹ)',
              noteVi: 'Sai vì đây là nhóm nữ sinh viên chọn.',
            },
            {
              key: '3',
              text: 'Cグループ',
              meaningVi: 'Nhóm C (Hội trường công dân — người cao tuổi)',
              noteVi: 'Sai vì nam sinh không chọn nhóm người cao tuổi.',
            },
            {
              key: '4',
              text: 'Dグループ',
              meaningVi: 'Nhóm D (Trường chuyên môn — sinh viên)',
              noteVi: 'Sai (bẫy ban đầu): Nam sinh ban đầu thích nhóm cùng thế hệ (D), nhưng nghe nữ sinh góp ý liền đổi sang A.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Ban đầu nam sinh muốn vào nhóm D (sinh viên cùng thế hệ), nhưng nghe bạn nữ bảo ngôn ngữ sinh viên sau này còn nghe nhiều nên đổi sang nhóm A (nói chuyện với người bán hàng ở phố mua sắm để chuẩn bị cho tương lai làm việc ở Nhật) → Đáp án 1.',
        },
      ],
    },
  ],
};
