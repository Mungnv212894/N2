import type { ListeningUnit } from '../../types/content';

export const shinkanzenChoukaiUnit03Task: ListeningUnit = {
  id: 'shinkanzen-choukai-u03-task',
  bookId: 'shinkanzen-choukai',
  kind: 'listening',
  titleJp: 'III「{課題理解|かだいりかい}」のスキルを{学|まな}ぶ',
  titleVi: 'Phần III: Kỹ năng nghe hiểu nhiệm vụ (Mondai 1 — Kadai Rikai)',
  subtitle: '12 bài nghe chuẩn 4 lựa chọn (CD1 A32–A46): thứ tự hành động đầu tiên, lọc thông tin theo điều kiện & tổng hợp điều kiện',
  sourcePages: 'pp. 33–46 (Đáp án & Script: 別冊 pp. 10–14)',
  tracks: [
    // =========================================================================
    // 1. 例題2 (A32) — 最初にすることを考える
    // =========================================================================
    {
      id: 'skc-u03-t01-a32',
      badge: '例題 2 · 最初にすること',
      titleVi: 'Buổi sáng ở nhà: Việc cần làm đầu tiên',
      audioSrc: '/audio/choukai/cd1/Track32.mp3',
      trackLabel: 'CD1 · A32',
      skillTipVi:
        'Với câu hỏi 「この後まず、何をしますか」(làm gì trước tiên), chú ý các từ chỉ thứ tự như 「〜たら」「後で」「先に」 và đặc biệt là tín hiệu đảo chiều 「あ、でも〜先にお願い」.',
      spokenNotes: [
        {
          expression: '〜ちゃう（作っちゃう／来ちゃう）',
          fullForm: '〜てしまう（作ってしまう／来てしまう）',
          meaningVi: 'làm xong / sắp đến mất rồi (văn nói rút gọn)',
        },
        {
          expression: '〜てきてくれる？',
          fullForm: '〜てきてくれますか',
          meaningVi: 'đi làm ... giúp mình được không?',
        },
        {
          expression: '先に（さきに）お願い',
          fullForm: '先にお願いします',
          meaningVi: 'nhờ làm việc này trước nhé (chốt thứ tự ưu tiên số 1)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t01-s1',
          speaker: 'N',
          jp: '{朝|あさ}、{家|いえ}で{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}はこの{後|あと}まず、{何|なに}をしますか。',
          vi: 'Buổi sáng, người phụ nữ và người đàn ông đang nói chuyện ở nhà. Sau đây người đàn ông sẽ làm gì trước tiên?',
        },
        {
          id: 'skc-u03-t01-s2',
          speaker: 'F',
          jp: 'えーと、こっちが{朝|あさ}ご{飯|はん}で、こっちがお{弁当用|べんとうよう}で……。そろそろ{朝|あさ}ご{飯|はん}できるから、{食|た}べて。',
          vi: 'Ừm, bên này là bữa sáng, bên này cho cơm hộp... Bữa sáng sắp xong rồi, anh ăn đi nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t01-s3',
          speaker: 'M',
          jp: '{洗濯|せんたく}、{終|お}わったみたいだけど、おれ、{干|ほ}そうか。',
          vi: 'Hình như giặt xong rồi đấy, để anh phơi cho nhé?',
          isTrap: true,
        },
        {
          id: 'skc-u03-t01-s4',
          speaker: 'F',
          jp: 'お{願|ねが}いできる？ {後|あと}で{新聞|しんぶん}も{取|と}ってきてね。わたし、お{弁当|べんとう}{作|つく}っちゃうから。',
          vi: 'Anh làm giúp em được không? Lát nữa lấy báo vào luôn nhé. Em làm nốt cơm hộp đã.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t01-s5',
          speaker: 'M',
          jp: 'うん、いいよ。',
          vi: 'Ừ, được thôi.',
        },
        {
          id: 'skc-u03-t01-s6',
          speaker: 'F',
          jp: 'あ、いけない！ {資源|しげん}ごみの{日|ひ}、{今日|きょう}だった！ ちょっと{行|い}ってきてくれる？',
          vi: 'Á, chết rồi! Hôm nay là ngày đổ rác tái chế! Anh đi đổ giúp em một chút được không?',
        },
        {
          id: 'skc-u03-t01-s7',
          speaker: 'M',
          jp: 'うん。ここにあるびんと{缶|かん}だけでいい？ これ、{干|ほ}したら{行|い}ってくるよ。',
          vi: 'Ừ. Chỉ cần chai lọ và lon ở đây thôi đúng không? Anh phơi xong chỗ này rồi đi nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t01-s8',
          speaker: 'F',
          jp: 'あ、でも、{缶|かん}の{回収|かいしゅう}がそろそろ{来|き}ちゃうから、{先|さき}にお{願|ねが}い。あと、このびんも。',
          vi: 'À nhưng xe thu gom lon sắp đến mất rồi, nhờ anh đi đổ trước nhé. Thêm cả cái chai này nữa.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t01-s9',
          speaker: 'M',
          jp: 'わかった。',
          vi: 'Anh biết rồi.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u03-t01-q1',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}はこの{後|あと}まず、{何|なに}をしますか。',
          translationVi: 'Sau đây người đàn ông sẽ làm gì trước tiên?',
          options: [
            {
              key: '1',
              text: '{朝|あさ}ご{飯|はん}を{食|た}べる',
              meaningVi: 'Ăn sáng',
              noteVi: 'Bữa sáng mới chỉ 「そろそろできる」 (sắp xong), chưa làm ngay lập tức.',
            },
            {
              key: '2',
              text: '{洗濯物|せんたくもの}を{干|ほ}す',
              meaningVi: 'Phơi quần áo',
              noteVi: 'Bẫy quay xe: Ban đầu anh định 「干したら行ってくる」 (phơi xong mới đi đổ rác), nhưng bị vợ đổi sang đổ rác trước.',
            },
            {
              key: '3',
              text: '{新聞|しんぶん}を{取|と}ってくる',
              meaningVi: 'Đi lấy báo',
              noteVi: 'Người vợ dặn 「後で新聞も取ってきてね」 (lát nữa hãy lấy báo).',
            },
            {
              key: '4',
              text: 'ごみを{出|だ}す',
              meaningVi: 'Đi đổ rác',
              noteVi: 'Chính xác! Vì xe thu gom sắp tới nên vợ dặn 「先にお願い」 (nhờ đi đổ rác trước) và chồng đồng ý 「わかった」.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Người đàn ông sẽ làm cả 4 việc nhưng cần xác định việc ĐẦU TIÊN. Ban đầu anh định phơi đồ xong rồi mới đi đổ rác (「これ、干したら行ってくるよ」), nhưng vợ lập tức đảo thứ tự bằng 「あ、でも、缶の回収がそろそろ来ちゃうから、先にお願い」 → Đáp án 4 (ごみを出す).',
          grammarPoint: 'でも〜先にお願い (đảo thứ tự ưu tiên)',
        },
      ],
    },

    // =========================================================================
    // 2. 練習2 (1) (A33) — 最初にすることを考える
    // =========================================================================
    {
      id: 'skc-u03-t02-a33',
      badge: '練習 2 (1) · 最初にすること',
      titleVi: 'Làm vỡ kính bị đứt tay: Xử lý việc gì trước tiên?',
      audioSrc: '/audio/choukai/cd1/Track33.mp3',
      trackLabel: 'CD1 · A33',
      skillTipVi:
        'Cẩn thận bẫy 「まずはA。その前にB」! Dù nghe thấy từ khóa 「まずは」(trước tiên), nếu câu sau chen thêm 「その前に」(trước đó nữa) thì B mới là hành động đầu tiên thực sự.',
      spokenNotes: [
        {
          expression: '後回し（あとまわし）',
          meaningVi: 'để sau, gác lại sau',
        },
        {
          expression: 'それよりまずは〜、その前に〜',
          meaningVi: 'hơn nữa trước tiên là ..., (nhưng) trước cả việc đó thì phải ...',
        },
        {
          expression: '〜ないと（ふき取らないと）',
          fullForm: '〜ないといけない',
          meaningVi: 'phải ... mới được (rút gọn vế sau)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t02-s1',
          speaker: 'N',
          jp: '{家|いえ}で{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。{女|おんな}の{人|ひと}はこの{後|あと}まず、{何|なに}をすればいいですか。',
          vi: 'Người phụ nữ và người đàn ông đang nói chuyện ở nhà. Sau đây người phụ nữ nên làm gì trước tiên?',
        },
        {
          id: 'skc-u03-t02-s2',
          speaker: 'F',
          jp: 'わあ、こんなに{細|こま}かく{割|わ}れちゃって、どうしよう。あ、{痛|いた}い！ {血|ち}が{出|で}ちゃった。',
          vi: 'Ôi, vỡ vụn hết thế này, làm sao đây. Á, đau quá! Chảy máu mất rồi.',
        },
        {
          id: 'skc-u03-t02-s3',
          speaker: 'M',
          jp: '{落|お}ち{着|つ}いて、{落|お}ち{着|つ}いて。{割|わ}れたガラスをそのまま{手|て}で{触|さわ}るからけがをするんだよ。ガラスを{片|かた}づけるのは{後回|あとまわ}し。',
          vi: 'Bình tĩnh nào, bình tĩnh. Em cứ chạm tay không vào kính vỡ nên mới bị thương đấy. Việc dọn kính để sau đi.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t02-s4',
          speaker: 'M',
          jp: 'それよりまずは、{血|ち}が{出|で}ている{指|ゆび}にばんそうこうをはって。',
          vi: 'Hơn thế, trước tiên hãy dán băng cá nhân vào ngón tay đang chảy máu đã.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t02-s5',
          speaker: 'M',
          jp: 'その{前|まえ}にティッシュで{血|ち}をふき{取|と}らないと。はい、ティッシュとばんそうこう。',
          vi: 'Trước đó phải lau sạch máu bằng khăn giấy đã chứ. Đây, khăn giấy và băng cá nhân.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t02-s6',
          speaker: 'M',
          jp: '{片|かた}づけるときはゴムの{手袋|てぶくろ}しないとだめだよ。',
          vi: 'Lúc dọn dẹp thì phải đeo găng tay cao su vào đấy nhé.',
        },
      ],
      questions: [
        {
          id: 'skc-u03-t02-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はこの{後|あと}まず、{何|なに}をすればいいですか。',
          translationVi: 'Sau đây người phụ nữ nên làm gì trước tiên?',
          options: [
            {
              key: '1',
              text: '{割|わ}れたガラスを{片|かた}づける',
              meaningVi: 'Dọn mảnh kính vỡ',
              noteVi: 'Bị loại vì người đàn ông nói 「ガラスを片づけるのは後回し」(để sau).',
            },
            {
              key: '2',
              text: '{指|ゆび}にばんそうこうをはる',
              meaningVi: 'Dán băng cá nhân vào ngón tay',
              noteVi: 'Bẫy lớn: Tuy có từ 「まずは」 nhưng ngay câu sau nói 「その前にティッシュで血をふき取らないと」 (trước đó phải lau máu).',
            },
            {
              key: '3',
              text: 'ティッシュで{血|ち}をふき{取|と}る',
              meaningVi: 'Lau sạch máu bằng khăn giấy',
              noteVi: 'Chính xác! Là bước làm trước cả khi dán băng cá nhân (「その前に〜」).',
            },
            {
              key: '4',
              text: 'ゴムの{手袋|てぶくろ}をする',
              meaningVi: 'Đeo găng tay cao su',
              noteVi: 'Chỉ đeo khi nào dọn kính vỡ (「片づけるときは」), tức là bước sau cùng.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Thứ tự đúng: (1) Lau máu bằng khăn giấy (その前にティッシュで血をふき取る) → (2) Dán băng cá nhân (指にばんそうこうをはる) → (3) Đeo găng tay cao su rồi dọn kính (片づけるのは後回し). Vì vậy việc đầu tiên là đáp án 3.',
          grammarPoint: 'まずはA。その前にB (B đứng trước cả A)',
        },
      ],
    },

    // =========================================================================
    // 3. 例題3 (A36) — 条件に合う情報を聞き取る
    // =========================================================================
    {
      id: 'skc-u03-t03-a36',
      badge: '例題 3 · 条件に合う情報',
      titleVi: 'Hướng dẫn phòng phỏng vấn (Số báo danh A1028)',
      audioSrc: '/audio/choukai/cd1/Track36.mp3',
      trackLabel: 'CD1 · A36',
      skillTipVi:
        'Khi câu dẫn tình huống đã cho sẵn điều kiện cụ thể (「受験番号は A1028番」), hãy giữ chặt 2 thông số: chữ cái đầu 「A」 và 2 số cuối 「28」. Bỏ qua hoàn toàn thông tin của nhóm P hay 01–20 để khỏi loạn.',
      spokenNotes: [
        {
          expression: '下2桁（しもふたけた）',
          meaningVi: '2 chữ số cuối cùng',
        },
        {
          expression: '後ほどおいでください',
          fullForm: '後で来てください（敬語）',
          meaningVi: 'xin vui lòng quay lại sau (kính ngữ trang trọng)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t03-s1',
          speaker: 'N',
          jp: '{面接会場|めんせつかいじょう}で{説明|せつめい}を{聞|き}いています。あなたの{受験番号|じゅけんばんごう}は A1028{番|ばん}です。あなたは、これからどうしなければなりませんか。',
          vi: 'Bạn đang nghe hướng dẫn tại địa điểm phỏng vấn. Số báo danh của bạn là A1028. Sau đây bạn phải làm gì?',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t03-s2',
          speaker: 'M',
          jp: 'では、{面接|めんせつ}の{受|う}け{方|かた}を{説明|せつめい}します。{皆|みな}さん、4{桁|けた}の{受験番号|じゅけんばんごう}をお{持|も}ちだと{思|おも}いますが、{今|いま}お{集|あつ}まりの{方|かた}は{番号|ばんごう}の{前|まえ}のアルファベットが A だと{思|おも}います。',
          vi: 'Bây giờ tôi xin giải thích cách dự phỏng vấn. Chắc quý vị đều có số báo danh gồm 4 chữ số, và những người đang tập trung tại đây đều có chữ cái đứng trước số là A.',
        },
        {
          id: 'skc-u03-t03-s3',
          speaker: 'M',
          jp: 'これは{午前|ごぜん}10{時|じ}からの{面接|めんせつ}の{方|かた}です。もし P の{方|かた}がいらっしゃったら、{午後|ごご}2{時|じ}からの{面接|めんせつ}となりますので、{後|のち}ほどおいでください。',
          vi: 'Đây là nhóm phỏng vấn từ 10 giờ sáng. Nếu có ai mang chữ P thì sẽ phỏng vấn từ 2 giờ chiều, xin vui lòng quay lại sau.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t03-s4',
          speaker: 'M',
          jp: 'では、これから{教室|きょうしつ}をご{案内|あんない}します。{番号|ばんごう}の{下|しも}2{桁|けた}の{数字|すうじ}が、1{番|ばん}から10{番|ばん}までの{方|かた}は201{教室|きょうしつ}、11{番|ばん}から20{番|ばん}までは205{教室|きょうしつ}、21{番|ばん}から30{番|ばん}までは303{教室|きょうしつ}においでください。',
          vi: 'Tiếp theo tôi xin hướng dẫn phòng thi. Hai chữ số cuối từ 1 đến 10 vui lòng đến phòng 201, từ 11 đến 20 đến phòng 205, từ 21 đến 30 đến phòng 303.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u03-t03-q1',
          number: 1,
          prompt: 'あなたは、これからどうしなければなりませんか。',
          translationVi: 'Sau đây bạn phải làm gì?',
          options: [
            {
              key: '1',
              text: '10{時|じ}に205{教室|きょうしつ}へ{行|い}く',
              meaningVi: 'Đến phòng 205 lúc 10 giờ',
              noteVi: 'Sai phòng: phòng 205 dành cho số cuối 11–20, còn bạn là 28.',
            },
            {
              key: '2',
              text: '10{時|じ}に303{教室|きょうしつ}へ{行|い}く',
              meaningVi: 'Đến phòng 303 lúc 10 giờ',
              noteVi: 'Chính xác! Chữ A → 10 giờ sáng; hai số cuối 28 (thuộc 21–30) → phòng 303.',
            },
            {
              key: '3',
              text: '2{時|じ}に205{教室|きょうしつ}へ{行|い}く',
              meaningVi: 'Đến phòng 205 lúc 2 giờ',
              noteVi: 'Sai cả giờ (2 giờ dành cho nhóm P) lẫn phòng (205 dành cho 11–20).',
            },
            {
              key: '4',
              text: '2{時|じ}に303{教室|きょうしつ}へ{行|い}く',
              meaningVi: 'Đến phòng 303 lúc 2 giờ',
              noteVi: 'Sai giờ: 2 giờ chiều dành cho người mang chữ P.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Đối chiếu điều kiện A1028: chữ cái 「A」 = phỏng vấn 10 giờ sáng; 2 số cuối 「28」 nằm trong khoảng 21–30 = phòng 303 → Đáp án 2.',
          grammarPoint: 'Lọc thông tin theo điều kiện cho trước (A + 下2桁 28)',
        },
      ],
    },

    // =========================================================================
    // 4. 練習3 (1) (A37) — 条件に合う情報を聞き取る
    // =========================================================================
    {
      id: 'skc-u03-t04-a37',
      badge: '練習 3 (1) · 条件に合う情報',
      titleVi: 'Thông báo sự kiện tại bảo tàng mỹ thuật',
      audioSrc: '/audio/choukai/cd1/Track37.mp3',
      trackLabel: 'CD1 · A37',
      skillTipVi:
        'Câu hỏi nhắm riêng vào 「映画を見たい人」(người muốn xem phim). Hãy chỉ bắt cặp Giờ + Địa điểm của 「映画」, bỏ qua bẫy thời lượng 「上映時間は20分」 (dễ bị hiểu nhầm thành 4 giờ 20 phút) và bỏ qua thông tin bài giảng hay cửa hàng lưu niệm.',
      spokenNotes: [
        {
          expression: '上映（じょうえい）する',
          meaningVi: 'trình chiếu (phim)',
        },
        {
          expression: '〜となっております',
          fullForm: '〜です（丁寧な案内表現）',
          meaningVi: 'là / được bố trí tại ... (cách thông báo lịch sự)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t04-s1',
          speaker: 'N',
          jp: '{美術館|びじゅつかん}で{案内|あんない}の{放送|ほうそう}を{聞|き}いています。{映画|えいが}を{見|み}たい{人|ひと}はどうしますか。',
          vi: 'Bạn đang nghe thông báo hướng dẫn tại bảo tàng mỹ thuật. Người muốn xem phim sẽ làm gì?',
        },
        {
          id: 'skc-u03-t04-s2',
          speaker: 'F',
          jp: '{本日|ほんじつ}は{現代美術館|げんだいびじゅつかん}にお{越|こ}しいただき、ありがとうございます。{本日|ほんじつ}のイベントのご{案内|あんない}です。',
          vi: 'Xin cảm ơn quý khách đã đến Bảo tàng Mỹ thuật Hiện đại hôm nay. Sau đây là thông báo về các sự kiện trong ngày.',
        },
        {
          id: 'skc-u03-t04-s3',
          speaker: 'F',
          jp: '{午後|ごご}2{時|じ}から、ルネ{特別展|とくべつてん}を{記念|きねん}して、{横田忠夫氏|よこたただおし}を{迎|むか}えての{記念講演|きねんこうえん}を{行|おこな}います。',
          vi: 'Từ 2 giờ chiều, nhân kỷ niệm triển lãm đặc biệt Rune, sẽ diễn ra buổi diễn thuyết kỷ niệm với khách mời là ông Tadao Yokota.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t04-s4',
          speaker: 'F',
          jp: 'また、その{後|あと}4{時|じ}から、{映画|えいが}「ルネの{庭|にわ}」を{上映|じょうえい}します。{上映時間|じょうえいじかん}は20{分|ぷん}です。',
          vi: 'Ngoài ra, sau đó từ 4 giờ, bộ phim "Khu vườn của Rune" sẽ được trình chiếu. Thời lượng chiếu là 20 phút.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t04-s5',
          speaker: 'F',
          jp: '{会場|かいじょう}は、{記念講演|きねんこうえん}は2{階|かい}ホール、{映画上映|えいがじょうえい}は3{階|がい}メディアルームとなっております。',
          vi: 'Về địa điểm, buổi diễn thuyết kỷ niệm tại Hội trường tầng 2, còn chiếu phim tại Phòng Media tầng 3.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t04-s6',
          speaker: 'F',
          jp: 'また、1{階|かい}ロビーのミュージアムショップでは、ルネの{特別記念品|とくべつきねんひん}も{販売|はんばい}しておりますので、どうぞご{利用|りよう}ください。',
          vi: 'Ngoài ra, tại cửa hàng bảo tàng ở sảnh tầng 1 có bán quà lưu niệm đặc biệt của triển lãm Rune, kính mời quý khách ghé thăm.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u03-t04-q1',
          number: 1,
          prompt: '{映画|えいが}を{見|み}たい{人|ひと}は、どうしますか。',
          translationVi: 'Người muốn xem phim sẽ làm gì?',
          options: [
            {
              key: '1',
              text: '2{時|じ}に2{階|かい}ホールへ{行|い}く',
              meaningVi: 'Đến hội trường tầng 2 lúc 2 giờ',
              noteVi: 'Đây là lịch của buổi diễn thuyết kỷ niệm (記念講演), không phải xem phim.',
            },
            {
              key: '2',
              text: '4{時|じ}に3{階|がい}メディアルームへ{行|い}く',
              meaningVi: 'Đến phòng Media tầng 3 lúc 4 giờ',
              noteVi: 'Chính xác! Chiếu phim bắt đầu lúc 4 giờ tại Phòng Media tầng 3.',
            },
            {
              key: '3',
              text: '4{時|じ}20{分|ぷん}に1{階|かい}ロビーへ{行|い}く',
              meaningVi: 'Đến sảnh tầng 1 lúc 4 giờ 20 phút',
              noteVi: 'Sai cả giờ (20 phút là thời lượng phim) lẫn nơi (sảnh tầng 1 là cửa hàng lưu niệm).',
            },
            {
              key: '4',
              text: '4{時|じ}20{分|ぷん}に3{階|がい}メディアルームへ{行|い}く',
              meaningVi: 'Đến phòng Media tầng 3 lúc 4 giờ 20 phút',
              noteVi: 'Bẫy con số: 4 giờ bắt đầu và thời lượng 20 phút (tức 4:20 là hết phim).',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Lọc riêng thông tin của 「映画」: giờ bắt đầu là 「4時から」 (20 phút là thời lượng phim, không phải giờ bắt đầu), địa điểm là 「3階メディアルーム」 → Đáp án 2.',
          grammarPoint: 'Phân biệt giờ bắt đầu (4時から) với thời lượng (上映時間は20分)',
        },
      ],
    },

    // =========================================================================
    // 5. 練習3 (2) (A38) — 条件に合う情報を聞き取る
    // =========================================================================
    {
      id: 'skc-u03-t05-a38',
      badge: '練習 3 (2) · 条件に合う情報',
      titleVi: 'Tổng đài tự động đặt sân tennis (Kiểm tra lịch trống ngày 4/8)',
      audioSrc: '/audio/choukai/cd1/Track38.mp3',
      trackLabel: 'CD1 · A38',
      skillTipVi:
        'Nghe kỹ 2 điều kiện trong đề: (1) ngày mong muốn 「8月4日」 (cẩn thận phát âm よっか = mùng 4, đừng nhầm với ようか = mùng 8!) và (2) mục đích là 「空き状況を知りたい」 (biết tình trạng trống), không phải đặt sân ngay.',
      spokenNotes: [
        {
          expression: '空き状況（あきじょうきょう）',
          meaningVi: 'tình trạng còn trống (phòng, sân...)',
        },
        {
          expression: '8月4日（はちがつよっか） vs 8月8日（はちがつようか）',
          meaningVi: 'よっか (mùng 4, có âm ngắt) rất dễ bị bẫy với ようか (mùng 8, trường âm)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t05-s1',
          speaker: 'N',
          jp: 'テニスコートの{自動予約|じどうよやく}システムに{電話|でんわ}をしています。あなたは8{月|がつ}4{日|か}にテニスコートを{借|か}りたいと{思|おも}っています。その{日|ひ}の{空|あ}き{状況|じょうきょう}を{知|し}りたいとき、どの{番号|ばんごう}を{押|お}せばいいですか。',
          vi: 'Bạn đang gọi tới hệ thống đặt sân tennis tự động. Bạn muốn thuê sân tennis vào ngày 4 tháng 8. Khi muốn biết tình trạng còn trống của ngày đó, bạn cần bấm dãy số nào?',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t05-s2',
          speaker: 'F',
          jp: 'こちらは{広中|ひろなか}テニスクラブ、{自動予約|じどうよやく}センターです。{案内|あんない}に{従|したが}って、{番号|ばんごう}を{押|お}してください。',
          vi: 'Đây là trung tâm đặt sân tự động của Câu lạc bộ Tennis Hironaka. Xin vui lòng bấm số theo hướng dẫn.',
        },
        {
          id: 'skc-u03-t05-s3',
          speaker: 'F',
          jp: 'テニスコートの{予約|よやく}は1を、{空|あ}き{状況|じょうきょう}は2を、{予約|よやく}のキャンセルは3を{押|お}し、{続|つづ}けて{希望日|きぼうび}を4{桁|けた}の{数字|すうじ}で{押|お}してください。',
          vi: 'Đặt sân tennis bấm phím 1, kiểm tra tình trạng trống bấm phím 2, hủy đặt sân bấm phím 3, sau đó bấm tiếp ngày mong muốn bằng 4 chữ số.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t05-s4',
          speaker: 'F',
          jp: '{例|たと}えば5{月|がつ}11{日|にち}は、0511を{押|お}します。',
          vi: 'Ví dụ ngày 11 tháng 5 thì bấm 0511.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u03-t05-q1',
          number: 1,
          prompt: 'あなたの{希望日|きぼうび}の{空|あ}き{状況|じょうきょう}を{知|し}りたいとき、どの{番号|ばんごう}を{押|お}せばいいですか。',
          translationVi: 'Khi muốn biết tình trạng còn trống của ngày bạn mong muốn, cần bấm dãy số nào?',
          options: [
            {
              key: '1',
              text: '184',
              meaningVi: '1 + 8 + 4',
              noteVi: 'Sai cả phím chức năng (1 là đặt sân) lẫn định dạng ngày (phải đủ 4 chữ số: 0804).',
            },
            {
              key: '2',
              text: '10808',
              meaningVi: '1 + 0808',
              noteVi: 'Sai phím 1 (đặt sân) và sai ngày (0808 là ngày 8/8).',
            },
            {
              key: '3',
              text: '20804',
              meaningVi: '2 + 0804',
              noteVi: 'Chính xác! Phím 2 (kiểm tra lịch trống) + 0804 (ngày 4 tháng 8 dạng 4 chữ số).',
            },
            {
              key: '4',
              text: '20808',
              meaningVi: '2 + 0808',
              noteVi: 'Bẫy phát âm: 8月4日 (よっか) là 0804, không phải 8月8日 (ようか = 0808).',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Ghép 2 điều kiện: 「空き状況」 → phím 2; 「8月4日」 theo quy tắc 4 chữ số (ví dụ 5/11 → 0511) → 0804. Kết hợp lại là 20804 → Đáp án 3.',
          grammarPoint: 'Ghép mã chức năng + quy tắc 4 chữ số (4桁)',
        },
      ],
    },

    // =========================================================================
    // 6. 例題4 (A39) — 条件を聞き取って整理する
    // =========================================================================
    {
      id: 'skc-u03-t06-a39',
      badge: '例題 4 · 条件の整理',
      titleVi: 'Hỏi giờ xe buýt ra sân bay',
      audioSrc: '/audio/choukai/cd1/Track39.mp3',
      trackLabel: 'CD1 · A39',
      skillTipVi:
        'Dạng bài tính giờ kinh điển của N2! Đừng chọn vội con số người nói tự tính ban đầu (「10時の」); hãy tính trừ tiếp theo lời khuyên của nhân viên (「15分ほど早い方が安心」).',
      spokenNotes: [
        {
          expression: 'ちょっと伺いたいんですが',
          fullForm: 'ちょっと聞きたいんですが（謙譲語）',
          meaningVi: 'tôi muốn hỏi một chút ạ (khiêm nhường ngữ của 聞く)',
        },
        {
          expression: '30分弱（さんじゅっぷんじゃく）',
          meaningVi: 'gần 30 phút (ít hơn 30 phút một chút)',
        },
        {
          expression: '道が込む（みちがこむ）',
          meaningVi: 'đường đông, kẹt xe',
        },
      ],
      script: [
        {
          id: 'skc-u03-t06-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}がバス{会社|がいしゃ}の{人|ひと}にバスの{時間|じかん}について{聞|き}いています。{女|おんな}の{人|ひと}は{何時|なんじ}のバスに{乗|の}りますか。',
          vi: 'Người phụ nữ đang hỏi nhân viên công ty xe buýt về giờ xe chạy. Người phụ nữ sẽ đi chuyến xe buýt lúc mấy giờ?',
        },
        {
          id: 'skc-u03-t06-s2',
          speaker: 'M',
          jp: 'はい、チーターバスでございます。',
          vi: 'Vâng, Công ty xe buýt Cheetah xin nghe ạ.',
        },
        {
          id: 'skc-u03-t06-s3',
          speaker: 'F',
          jp: 'あのー、ちょっと{伺|うかが}いたいんですが。',
          vi: 'À, tôi muốn hỏi một chút ạ.',
        },
        {
          id: 'skc-u03-t06-s4',
          speaker: 'M',
          jp: 'はい。',
          vi: 'Vâng ạ.',
        },
        {
          id: 'skc-u03-t06-s5',
          speaker: 'F',
          jp: '{大橋駅|おおはしえき}から{出|で}ている、{空港行|くうこうい}きのバスなんですけど、{何分|なんぷん}ぐらいかかりますか。',
          vi: 'Xe buýt đi sân bay xuất phát từ ga Ohashi thì mất khoảng bao nhiêu phút ạ?',
        },
        {
          id: 'skc-u03-t06-s6',
          speaker: 'M',
          jp: 'そうですね。ふつうは30{分弱|ぷんじゃく}ですが。{何時|なんじ}ごろでしょうか。',
          vi: 'Để xem nào. Bình thường thì gần 30 phút ạ. Chị định đi tầm mấy giờ ạ?',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t06-s7',
          speaker: 'F',
          jp: 'えーと、{朝|あさ}10{時半|じはん}に{空港|くうこう}に{着|つ}きたいので、10{時|じ}のに{乗|の}ればいいでしょうか。',
          vi: 'Ừm, tôi muốn đến sân bay lúc 10 giờ rưỡi sáng, vậy tôi đi chuyến 10 giờ là được chứ ạ?',
          isTrap: true,
        },
        {
          id: 'skc-u03-t06-s8',
          speaker: 'M',
          jp: 'そうですねえ。{朝|あさ}は{道|みち}が{込|こ}んで{遅|おく}れる{場合|ばあい}もありますので、15{分|ふん}ほど{早|はや}い{方|ほう}が{安心|あんしん}だと{思|おも}います。',
          vi: 'Chà... Buổi sáng có trường hợp đường đông nên xe bị trễ, vì vậy tôi nghĩ đi sớm hơn khoảng 15 phút sẽ yên tâm hơn ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t06-s9',
          speaker: 'F',
          jp: 'そうですか。わかりました。ありがとうございました。',
          vi: 'Vậy à. Tôi hiểu rồi. Cảm ơn anh nhiều.',
        },
      ],
      questions: [
        {
          id: 'skc-u03-t06-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}は{何時|なんじ}のバスに{乗|の}りますか。',
          translationVi: 'Người phụ nữ sẽ đi chuyến xe buýt lúc mấy giờ?',
          options: [
            {
              key: '1',
              text: '9{時|じ}45{分|ふん}',
              meaningVi: '9 giờ 45 phút',
              noteVi: 'Chính xác! 10:00 trừ đi 15 phút sớm hơn = 9:45.',
            },
            {
              key: '2',
              text: '10{時|じ}',
              meaningVi: '10 giờ',
              noteVi: 'Bẫy tính nhẩm ban đầu: buổi sáng có thể tắc đường nên nhân viên khuyên đi sớm hơn 15 phút.',
            },
            {
              key: '3',
              text: '10{時|じ}15{分|ふん}',
              meaningVi: '10 giờ 15 phút',
              noteVi: 'Sai chiều tính (cộng thêm 15 phút thay vì trừ đi 15 phút).',
            },
            {
              key: '4',
              text: '10{時|じ}30{分|ぷん}',
              meaningVi: '10 giờ 30 phút',
              noteVi: 'Đây là giờ muốn có mặt tại sân bay, không phải giờ lên xe buýt.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Muốn tới sân bay lúc 10:30, bình thường đi mất gần 30 phút → chuyến dự định ban đầu là 10:00. Nhân viên khuyên đi sớm hơn khoảng 15 phút để phòng kẹt xe buổi sáng → 10:00 - 15 phút = 9:45 → Đáp án 1.',
          grammarPoint: 'Tính trừ thời gian theo điều kiện dự phòng (15分ほど早い方が安心)',
        },
      ],
    },

    // =========================================================================
    // 7. 練習4 (1) (A40) — 条件を聞き取って整理する
    // =========================================================================
    {
      id: 'skc-u03-t07-a40',
      badge: '練習 4 (1) · 条件の整理',
      titleVi: 'Hẹn lịch đi xem phim tuần sau',
      audioSrc: '/audio/choukai/cd1/Track40.mp3',
      trackLabel: 'CD1 · A40',
      skillTipVi:
        'Với bài hẹn lịch, hãy gạch bỏ trực tiếp lên 4 đáp án ngay khi nghe thấy khung giờ hoặc thứ bị bận! Loại trừ dần: tối (nữ làm thêm) → sáng (nam học) → thứ 2 (nữ bận) → thứ 3, 6 (nam bận) → chiều thứ 4 (nữ hẹn thầy).',
      spokenNotes: [
        {
          expression: '予定入ってるんだ',
          fullForm: '予定が入っているんだ',
          meaningVi: 'mình có lịch / có kế hoạch rồi',
        },
        {
          expression: '月曜日はちょっと……',
          meaningVi: 'thứ 2 thì hơi khó... (cách từ chối gián tiếp rất hay gặp ở N2)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t07-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{映画|えいが}を{見|み}る{約束|やくそく}をします。2{人|ふたり}は{来週|らいしゅう}のいつ{映画|えいが}を{見|み}ますか。',
          vi: 'Người phụ nữ và người đàn ông hẹn lịch đi xem phim. Hai người sẽ xem phim vào lúc nào tuần sau?',
        },
        {
          id: 'skc-u03-t07-s2',
          speaker: 'F',
          jp: 'ねえ、{前|まえ}に{見|み}たいって{言|い}ってた{映画|えいが}、{始|はじ}まったんだけど、{来週|らいしゅう}、{見|み}に{行|い}かない？ {時間|じかん}は、10{時|じ}からと2{時|じ}からと6{時|じ}からだって。{夜|よる}はわたし、{毎日|まいにち}バイトがあるんだ。',
          vi: 'Này, bộ phim hồi trước tụi mình bảo muốn xem đã chiếu rồi đấy, tuần sau đi xem không? Suất chiếu có lúc 10 giờ, 2 giờ và 6 giờ. Buổi tối thì ngày nào mình cũng đi làm thêm rồi.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t07-s3',
          speaker: 'M',
          jp: 'じゃ、{早|はや}い{時間|じかん}の{方|ほう}がいいね。{僕|ぼく}は{午前中|ごぜんちゅう}は{毎日|まいにち}{授業|じゅぎょう}。それと、{火曜日|かようび}と{金曜日|きんようび}は{予定|よてい}{入|はい}ってるんだ。{月曜日|げつようび}はどう？',
          vi: 'Vậy đi suất sớm hơn nhé. Buổi sáng ngày nào mình cũng có giờ học. Với lại thứ 3 và thứ 6 mình có lịch rồi. Thứ 2 thì sao?',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t07-s4',
          speaker: 'F',
          jp: 'あー、{月曜日|げつようび}はちょっと……。{水曜日|すいようび}だったら{授業|じゅぎょう}が{昼|ひる}までだから、{午後|ごご}なら{大丈夫|だいじょうぶ}かな。あ、ごめん、この{日|ひ}の{午後|ごご}は、{先生|せんせい}と{会|あ}う{約束|やくそく}をしてるんだった。じゃ……。',
          vi: 'À, thứ 2 thì hơi khó... Nếu thứ 4 thì mình học đến trưa thôi nên buổi chiều chắc ổn. Á, xin lỗi, chiều hôm đó mình có hẹn gặp thầy giáo mất rồi. Vậy thì...',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u03-t07-q1',
          number: 1,
          prompt: '2{人|ふたり}はいつ{映画|えいが}を{見|み}ますか。',
          translationVi: 'Hai người sẽ xem phim vào lúc nào?',
          options: [
            {
              key: '1',
              text: '{月曜日|げつようび}の{午後|ごご}2{時|じ}から',
              meaningVi: 'Từ 2 giờ chiều thứ 2',
              noteVi: 'Loại vì nữ từ chối 「月曜日はちょっと……」(thứ 2 bận).',
            },
            {
              key: '2',
              text: '{水曜日|すいようび}の{午後|ごご}2{時|じ}から',
              meaningVi: 'Từ 2 giờ chiều thứ 4',
              noteVi: 'Bẫy tự sửa: ban đầu nữ tưởng chiều thứ 4 rảnh nhưng nhớ ra hẹn gặp thầy (「先生と会う約束をしてるんだった」).',
            },
            {
              key: '3',
              text: '{木曜日|もくようび}の{午前|ごぜん}10{時|じ}から',
              meaningVi: 'Từ 10 giờ sáng thứ 5',
              noteVi: 'Loại vì nam ngày nào buổi sáng cũng có tiết học (「午前中は毎日授業」).',
            },
            {
              key: '4',
              text: '{木曜日|もくようび}の{午後|ごご}2{時|じ}から',
              meaningVi: 'Từ 2 giờ chiều thứ 5',
              noteVi: 'Chính xác! Trong 3 suất chiếu (10h, 14h, 18h) chỉ còn 14h (午後2時); các thứ 2, 3, 4, 6 đều vướng lịch nên chỉ còn chiều thứ 5.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Loại trừ theo khung giờ: tối (18h) nữ bận làm thêm, sáng (10h) nam bận học → chỉ còn suất 2 giờ chiều. Loại trừ theo ngày: thứ 2 nữ bận, thứ 3 & thứ 6 nam bận, chiều thứ 4 nữ hẹn thầy → chỉ còn lại chiều thứ 5 lúc 2 giờ → Đáp án 4.',
          grammarPoint: 'Loại trừ chéo lịch bận của 2 người (〜はちょっと / 〜んだった)',
        },
      ],
    },

    // =========================================================================
    // 8. 練習4 (2) (A41) — 条件を聞き取って整理する
    // =========================================================================
    {
      id: 'skc-u03-t08-a41',
      badge: '練習 4 (2) · 条件の整理',
      titleVi: 'Tìm thuê căn hộ tại công ty bất động sản',
      audioSrc: '/audio/choukai/cd1/Track41.mp3',
      trackLabel: 'CD1 · A41',
      skillTipVi:
        'Dạng chọn phòng/đồ vật theo điều kiện ưu tiên: luôn phân biệt điều kiện CỐ ĐỊNH (không nhượng bộ: gần ga, tầm 5 man) và điều kiện CÓ THỂ NHƯỢNG BỘ (「2階じゃなくてもいいかな」→ chấp nhận tầng 1).',
      spokenNotes: [
        {
          expression: 'できれば〜の方が',
          meaningVi: 'nếu được thì ... hơn (điều kiện ưu tiên mềm, có thể nhượng bộ)',
        },
        {
          expression: '遠いのはちょっとねえ',
          meaningVi: 'xa thì hơi bất tiện nhỉ (kiên quyết loại phòng xa ga)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t08-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}が{不動産屋|ふどうさんや}へ{行|い}ってアパートを{探|さが}しています。{女|おんな}の{人|ひと}はどの{部屋|へや}を{見|み}せてもらいますか。',
          vi: 'Người phụ nữ đến công ty bất động sản để tìm thuê căn hộ. Người phụ nữ sẽ được xem phòng nào?',
        },
        {
          id: 'skc-u03-t08-s2',
          speaker: 'F',
          jp: 'あのー、{部屋|へや}を{探|さが}しているんですけど。',
          vi: 'À, tôi đang tìm thuê phòng ạ.',
        },
        {
          id: 'skc-u03-t08-s3',
          speaker: 'M',
          jp: 'はい、どんな{所|ところ}をお{探|さが}しですか。',
          vi: 'Vâng, chị đang tìm nơi như thế nào ạ?',
        },
        {
          id: 'skc-u03-t08-s4',
          speaker: 'F',
          jp: 'えーと、{駅|えき}から{近|ちか}くて、おふろが{付|つ}いている{所|ところ}がいいんですけど。',
          vi: 'Ừm, tôi muốn nơi gần ga và có sẵn phòng tắm ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t08-s5',
          speaker: 'M',
          jp: 'じゃ、こちらかこちらはいかがですか。{歩|ある}いて7、8{分|ぷん}ですよ。',
          vi: 'Vậy căn này hoặc căn này thế nào ạ? Đi bộ mất 7, 8 phút thôi ạ.',
        },
        {
          id: 'skc-u03-t08-s6',
          speaker: 'F',
          jp: 'うーん、できれば2{階|かい}か3{階|がい}の{方|ほう}が。',
          vi: 'Ừm, nếu được thì tầng 2 hoặc tầng 3 hơn ạ.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t08-s7',
          speaker: 'M',
          jp: 'でしたら、えーと、こちらですね。',
          vi: 'Nếu vậy thì, ừm, là căn này ạ.',
        },
        {
          id: 'skc-u03-t08-s8',
          speaker: 'F',
          jp: 'ああ、{広|ひろ}くてよさそうですね。でも、ちょっと{高|たか}いかなあ。5{万円|まんえん}ぐらいで{同|おな}じ{条件|じょうけん}のものは……。',
          vi: 'À, rộng rãi trông ổn đấy ạ. Nhưng hơi đắt nhỉ. Có căn nào cùng điều kiện mà giá khoảng 5 man không ạ...',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t08-s9',
          speaker: 'M',
          jp: '5{万円|まんえん}ですか……。そうすると、これですね。{駅|えき}から15{分|ふん}ぐらいのところになりますが。',
          vi: '5 man ạ... Nếu thế thì có căn này. Nhưng cách ga khoảng 15 phút đi bộ ạ.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t08-s10',
          speaker: 'F',
          jp: '{遠|とお}いのはちょっとねえ。じゃ、2{階|かい}じゃなくてもいいかな。',
          vi: 'Xa thế thì hơi bất tiện nhỉ. Vậy thì không cần tầng 2 cũng được ạ.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u03-t08-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどの{部屋|へや}を{見|み}せてもらいますか。',
          translationVi: 'Người phụ nữ sẽ được xem phòng nào?',
          options: [
            {
              key: '1',
              text: 'さくらハイツ（1{階|かい}103{号室|ごうしつ}・{駅|えき}から{徒歩|とほ}8{分|ぷん}・50,000{円|えん}・1DK 35㎡・ふろ・トイレ・キッチンあり）',
              meaningVi: 'Sakura Heights: Tầng 1 · đi bộ 8 phút · 50.000 yên · có phòng tắm',
              noteVi: 'Chính xác! Đáp ứng đủ: gần ga (8 phút), có phòng tắm, giá 50.000 yên; chấp nhận tầng 1 (「2階じゃなくてもいい」).',
            },
            {
              key: '2',
              text: 'コーポオカムラ（1{階|かい}106{号室|ごうしつ}・{駅|えき}から{徒歩|とほ}7{分|ふん}・70,000{円|えん}・1DK 50㎡・ふろ・トイレ・キッチンあり）',
              meaningVi: 'Coopo Okamura: Tầng 1 · đi bộ 7 phút · 70.000 yên',
              noteVi: 'Loại vì giá 70.000 yên (vượt ngân sách 50.000 yên).',
            },
            {
              key: '3',
              text: 'メゾンCOCO（2{階|かい}202{号室|ごうしつ}・{駅|えき}から{徒歩|とほ}15{分|ふん}・50,000{円|えん}・1DK 35㎡・ふろ・トイレ・キッチンあり）',
              meaningVi: 'Maison COCO: Tầng 2 · đi bộ 15 phút · 50.000 yên',
              noteVi: 'Loại vì cách ga 15 phút (「遠いのはちょっとねえ」).',
            },
            {
              key: '4',
              text: 'サン・コーポ（2{階|かい}217{号室|ごうしつ}・{駅|えき}から{徒歩|とほ}8{分|ぷん}・70,000{円|えん}・1DK 50㎡・ふろ・トイレ・キッチンあり）',
              meaningVi: 'Sun Coopo: Tầng 2 · đi bộ 8 phút · 70.000 yên',
              noteVi: 'Loại vì quá đắt (70.000 yên — 「ちょっと高いかなあ」).',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Điều kiện giữ nguyên: gần ga (loại căn 3 đi bộ 15 phút), có phòng tắm, giá khoảng 5 man (loại căn 2 và 4 giá 7 man). Cuối cùng chị nhượng bộ bỏ điều kiện tầng 2 (「2階じゃなくてもいいかな」) → chỉ còn căn 1 (さくらハイツ).',
          grammarPoint: 'Nhượng bộ điều kiện (〜じゃなくてもいいかな)',
        },
      ],
    },

    // =========================================================================
    // 9. 練習4 (3) (A42) — 条件を聞き取って整理する
    // =========================================================================
    {
      id: 'skc-u03-t09-a42',
      badge: '練習 4 (3) · 条件の整理',
      titleVi: 'Đăng ký phòng họp tại trung tâm cộng đồng',
      audioSrc: '/audio/choukai/cd1/Track42.mp3',
      trackLabel: 'CD1 · A42',
      skillTipVi:
        'Chú ý tổng sức chứa khi ghép 2 phòng cùng loại (「洋室も和室も、仕切りを外してつなげる」): A+B là 2 phòng kiểu Tây (12×2 = 24 người), C+D là 2 phòng kiểu Nhật (15×2 = 30 người). Không thể ghép chéo B và C.',
      spokenNotes: [
        {
          expression: '仕切りを外す（しきりをはずす）',
          meaningVi: 'tháo vách ngăn (để thông 2 phòng thành 1 phòng lớn)',
        },
        {
          expression: 'わりと少人数（しょうにんずう）',
          meaningVi: 'khá ít người / sức chứa tương đối nhỏ',
        },
        {
          expression: 'それはありがたいです',
          meaningVi: 'thế thì quý hóa quá / thật may quá',
        },
      ],
      script: [
        {
          id: 'skc-u03-t09-s1',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{電話|でんわ}で{話|はな}しています。{女|おんな}の{人|ひと}はどの{部屋|へや}を{申|もう}し{込|こ}みますか。',
          vi: 'Người đàn ông và người phụ nữ đang nói chuyện điện thoại. Người phụ nữ sẽ đăng ký phòng nào?',
        },
        {
          id: 'skc-u03-t09-s2',
          speaker: 'M',
          jp: 'はい、コミュニティーセンターです。',
          vi: 'Vâng, Trung tâm Cộng đồng xin nghe ạ.',
        },
        {
          id: 'skc-u03-t09-s3',
          speaker: 'F',
          jp: 'あのー、{研修会|けんしゅうかい}をするんで{集会室|しゅうかいしつ}の{利用|りよう}の{申|もう}し{込|こ}みをしたいんですけど……。{今|いま}、{手元|てもと}に{案内書|あんないしょ}があるんですが、この4つの{部屋|へや}はみんな{同|おな}じ{広|ひろ}さですか。',
          vi: 'À, tôi muốn đăng ký sử dụng phòng họp để tổ chức buổi tập huấn... Hiện tôi đang cầm tờ hướng dẫn trên tay, 4 phòng này đều rộng bằng nhau phải không ạ?',
        },
        {
          id: 'skc-u03-t09-s4',
          speaker: 'M',
          jp: 'ええ、A{室|しつ}とB{室|しつ}はいすと{机|つくえ}が{置|お}いてある{部屋|へや}で、CとDは{和室|わしつ}ですが。',
          vi: 'Vâng, phòng A và phòng B là phòng có bàn ghế (kiểu Tây), còn C và D là phòng kiểu Nhật ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t09-s5',
          speaker: 'F',
          jp: '{何人|なんにん}ぐらい{入|はい}る{部屋|へや}なんですか。',
          vi: 'Mỗi phòng chứa được khoảng bao nhiêu người ạ?',
        },
        {
          id: 'skc-u03-t09-s6',
          speaker: 'M',
          jp: 'AとBは12{人分|にんぶん}のいすが{用意|ようい}してあります。{和室|わしつ}の{方|ほう}は、ま、{畳|たたみ}の{部屋|へや}ですからね。15{人|にん}ぐらいは{大丈夫|だいじょうぶ}だろうと{思|おも}いますが。',
          vi: 'Phòng A và B có sẵn ghế cho 12 người mỗi phòng. Còn phòng kiểu Nhật vì là phòng chiếu tatami nên chắc khoảng 15 người là ổn ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t09-s7',
          speaker: 'F',
          jp: 'あ、そうなんですか。どの{部屋|へや}もわりと{少人数|しょうにんずう}なんですね。{困|こま}ったな。',
          vi: 'À, ra vậy. Phòng nào cũng chứa khá ít người nhỉ. Khó rồi đây.',
        },
        {
          id: 'skc-u03-t09-s8',
          speaker: 'M',
          jp: '{洋室|ようしつ}も{和室|わしつ}も、{部屋|へや}と{部屋|へや}の{仕切|しき}りを{外|はず}して、2つの{部屋|へや}をつなげることもできますよ。',
          vi: 'Cả phòng kiểu Tây lẫn phòng kiểu Nhật đều có thể tháo vách ngăn để thông 2 phòng lại với nhau đấy ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t09-s9',
          speaker: 'F',
          jp: 'あ、そうですか。それはありがたいです。まだはっきりわからないんですが、30{人近|にんちか}く{来|く}ると{思|おも}うので……。',
          vi: 'Ồ, thế ạ? May quá. Tôi vẫn chưa chắc chắn lắm, nhưng chắc sẽ có gần 30 người tham gia nên...',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u03-t09-q1',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどの{部屋|へや}を{申|もう}し{込|こ}みますか。',
          translationVi: 'Người phụ nữ sẽ đăng ký phòng nào?',
          options: [
            {
              key: '1',
              text: 'AとB',
              meaningVi: 'Phòng A và B',
              noteVi: 'Thiếu chỗ: 12 × 2 = 24 người, không đủ cho gần 30 người.',
            },
            {
              key: '2',
              text: 'BとC',
              meaningVi: 'Phòng B và C',
              noteVi: 'Không ghép được vì B là phòng Tây còn C là phòng Nhật; tổng cũng chỉ 27 người.',
            },
            {
              key: '3',
              text: 'CとD',
              meaningVi: 'Phòng C và D',
              noteVi: 'Chính xác! Hai phòng kiểu Nhật C và D ghép lại được 15 × 2 = 30 người, vừa đủ cho gần 30 người.',
            },
            {
              key: '4',
              text: 'D',
              meaningVi: 'Chỉ phòng D',
              noteVi: 'Một mình phòng D chỉ chứa được khoảng 15 người.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Sức chứa từng phòng: A, B = 12 người/phòng (ghép A+B = 24 người); C, D = 15 người/phòng (ghép C+D = 30 người). Vì cần chứa gần 30 người nên phải chọn C và D → Đáp án 3.',
          grammarPoint: 'Tính toán tổng sức chứa từ hai dữ kiện phân tán',
        },
      ],
    },

    // =========================================================================
    // 10. 確認問題 (1) (A44) — 確認問題 (JLPT Thực chiến)
    // =========================================================================
    {
      id: 'skc-u03-t10-a44',
      badge: '確認問題 (1) · JLPT Thực chiến',
      titleVi: 'Phân loại rác ở khu chung cư: Cần mang rác nào về nhà?',
      audioSrc: '/audio/choukai/cd1/Track44.mp3',
      trackLabel: 'CD1 · A44',
      skillTipVi:
        'Bài kinh điển về theo dõi từng món đồ (A–E) và cú quay xe phút chót! Thùng carton (B) ban đầu phải mang về vì đổ vào thứ 4, nhưng sau đó bà hàng xóm xin lại (「うちでいただくわ」) nên KHÔNG cần mang về nữa!',
      spokenNotes: [
        {
          expression: 'どうせなら〜うちでいただくわ',
          meaningVi: 'đằng nào cũng thế thì để nhà tôi xin lại nhé (tín hiệu loại bỏ B!)',
        },
        {
          expression: '資源ごみ（しげんごみ）',
          meaningVi: 'rác tái chế (chai nhựa, hộp nhựa sạch...)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t10-s1',
          speaker: 'N',
          jp: 'ごみ{置|お}き{場|ば}で{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}は{何|なに}をアパートに{持|も}ち{帰|かえ}らなければなりませんか。',
          vi: 'Người đàn ông và người phụ nữ đang nói chuyện ở khu đổ rác. Người đàn ông phải mang những thứ gì về căn hộ?',
        },
        {
          id: 'skc-u03-t10-s2',
          speaker: 'M',
          jp: 'おはようございます。{昨日|きのう}そこのアパートに{引|ひ}っ{越|こ}してきたヤンと{申|もう}します。よろしくお{願|ねが}いします。',
          vi: 'Chào buổi sáng ạ. Tôi là Yang, mới chuyển đến căn hộ đằng kia hôm qua. Rất mong được giúp đỡ ạ.',
        },
        {
          id: 'skc-u03-t10-s3',
          speaker: 'F',
          jp: 'こちらこそ。あ、ヤンさん、その{段|だん}ボール、{昨日|きのう}の{引|ひ}っ{越|こ}しに{使|つか}ったのね。それは{今日|きょう}じゃなくて、あさっての{水曜日|すいようび}。そのペットボトルはあしたよ。',
          vi: 'Tôi cũng vậy. À anh Yang, thùng carton đó là dùng chuyển nhà hôm qua nhỉ. Thứ đó không phải hôm nay mà là thứ Tư ngày kia cơ. Còn chai nhựa PET kia là ngày mai đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t10-s4',
          speaker: 'M',
          jp: 'あ、そうでしたか。このカップラーメンの{容器|ようき}は{大丈夫|だいじょうぶ}ですか。',
          vi: 'À, ra vậy ạ. Hộp mì ly này thì đổ hôm nay được chứ ạ?',
        },
        {
          id: 'skc-u03-t10-s5',
          speaker: 'F',
          jp: '{容器|ようき}のプラスチックも{今|いま}は{資源|しげん}ごみなの。{今日|きょう}のごみと{一緒|いっしょ}に{出|だ}してはだめよ。{一度|いちど}{持|も}ち{帰|かえ}って{中|なか}を{洗|あら}って、{決|き}められた{曜日|ようび}に{出|だ}してね。',
          vi: 'Nhựa hộp đựng bây giờ cũng là rác tái chế rồi. Không được bỏ chung với rác hôm nay đâu nhé. Anh mang về rửa sạch bên trong rồi bỏ vào đúng thứ quy định nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t10-s6',
          speaker: 'F',
          jp: 'あ、どうせならその{段|だん}ボールうちでいただくわ。{息子|むすこ}の{本|ほん}を{整理|せいり}するのにちょうどいいから。',
          vi: 'À, đằng nào cũng thế thì thùng carton đó để nhà tôi xin nhé. Vừa khéo dùng để sắp xếp sách cho con trai tôi.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t10-s7',
          speaker: 'M',
          jp: 'はい、どうぞ。あのー、このビデオテープも{出|だ}したいんですが……。',
          vi: 'Vâng, chị cứ lấy ạ. À, tôi cũng muốn vứt cuộn băng video này nữa...',
        },
        {
          id: 'skc-u03-t10-s8',
          speaker: 'F',
          jp: 'あ、その{燃|も}やせるごみと{一緒|いっしょ}に{袋|ふくろ}に{入|い}れて{大丈夫|だいじょうぶ}よ。',
          vi: 'À, cái đó cho chung vào túi rác cháy được kia là ổn đấy.',
        },
        {
          id: 'skc-u03-t10-s9',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}は{何|なに}をアパートに{持|も}ち{帰|かえ}らなければなりませんか。',
          vi: 'Người đàn ông phải mang những thứ gì về căn hộ?',
        },
      ],
      questions: [
        {
          id: 'skc-u03-t10-q1',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}は{何|なに}をアパートに{持|も}ち{帰|かえ}らなければなりませんか。（A：{燃|も}やせるごみ／B：{段|だん}ボール／C：ペットボトル／D：カップラーメンの{容器|ようき}／E：ビデオテープ）',
          translationVi: 'Người đàn ông phải mang những thứ nào về căn hộ? (A: Rác cháy được / B: Thùng carton / C: Chai nhựa PET / D: Hộp mì ly / E: Băng video)',
          options: [
            {
              key: '1',
              text: 'C・D（ペットボトル・カップラーメンの{容器|ようき}）',
              meaningVi: 'C (chai nhựa PET) và D (hộp mì ly)',
              noteVi: 'Chính xác! C đổ vào ngày mai, D phải mang về rửa sạch rồi đổ đúng thứ. B đã tặng cho người phụ nữ.',
            },
            {
              key: '2',
              text: 'D・E（カップラーメンの{容器|ようき}・ビデオテープ）',
              meaningVi: 'D (hộp mì ly) và E (băng video)',
              noteVi: 'Sai: E (băng video) bỏ chung vào rác cháy được hôm nay là được.',
            },
            {
              key: '3',
              text: 'B・C・D（{段|だん}ボール・ペットボトル・カップラーメンの{容器|ようき}）',
              meaningVi: 'B (thùng carton), C (chai nhựa), D (hộp mì ly)',
              noteVi: 'Bẫy lớn: B ban đầu không đổ hôm nay, nhưng người phụ nữ xin lại (「うちでいただくわ」) và anh Yang đưa ngay (「はい、どうぞ」).',
            },
            {
              key: '4',
              text: 'A・B・C（{燃|も}やせるごみ・{段|だん}ボール・ペットボトル）',
              meaningVi: 'A (rác cháy được), B (thùng carton), C (chai nhựa)',
              noteVi: 'Sai: A là rác đổ hôm nay, B đã cho người phụ nữ.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Kiểm tra từng món: A (rác cháy được) & E (băng video) → đổ hôm nay; B (thùng carton) → người phụ nữ xin luôn; C (chai nhựa) → ngày mai mới đổ; D (hộp mì ly) → mang về rửa rồi đổ đúng thứ. Vậy chỉ cần mang C và D về → Đáp án 1.',
          grammarPoint: 'Bẫy thay đổi tình huống giữa chừng (うちでいただくわ)',
        },
      ],
    },

    // =========================================================================
    // 11. 確認問題 (2) (A45) — 確認問題 (JLPT Thực chiến)
    // =========================================================================
    {
      id: 'skc-u03-t11-a45',
      badge: '確認問題 (2) · JLPT Thực chiến',
      titleVi: 'Quyết định bữa tối: Cà ri hay pizza, ăn ở nhà hay ra quán?',
      audioSrc: '/audio/choukai/cd1/Track45.mp3',
      trackLabel: 'CD1 · A45',
      skillTipVi:
        'Hội thoại có tới 3 lần đề xuất qua lại (ra ngoài ăn cà ri → ở nhà ăn cà ri hộp → gọi pizza / ra quán pizza mới → cuối cùng nam nhận làm salad để ăn cà ri ở nhà). Bám sát câu chốt đồng ý cuối cùng 「ほんと？ お願いしていい？」!',
      spokenNotes: [
        {
          expression: '味は抜群（あじはばつぐん）',
          meaningVi: 'vị ngon tuyệt đỉnh, xuất sắc',
        },
        {
          expression: 'ピザでもとる？',
          meaningVi: 'hay là gọi giao pizza về nhé? (とる = đặt giao đồ ăn)',
        },
        {
          expression: '僕がやろうか',
          meaningVi: 'để anh làm cho nhé (đề nghị gánh vác giúp đổi ý đối phương)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t11-s1',
          speaker: 'N',
          jp: '{夕方|ゆうがた}、{外|そと}で{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。2{人|ふたり}は{晩|ばん}ご{飯|はん}をどうしますか。',
          vi: 'Buổi chiều tối, người phụ nữ và người đàn ông đang nói chuyện ngoài trời. Hai người sẽ ăn tối thế nào?',
        },
        {
          id: 'skc-u03-t11-s2',
          speaker: 'F',
          jp: 'あー、おなかすいた。{今日|きょう}はどこかで{食|た}べて{帰|かえ}ろうか。{疲|つか}れたし……。',
          vi: 'Ôi, đói bụng quá. Hôm nay ăn đâu đó rồi về nhé? Mệt quá rồi...',
          isTrap: true,
        },
        {
          id: 'skc-u03-t11-s3',
          speaker: 'M',
          jp: 'うーん、そうだなあ……。',
          vi: 'Ừm, sao nhỉ...',
        },
        {
          id: 'skc-u03-t11-s4',
          speaker: 'F',
          jp: '{週末|しゅうまつ}ぐらい{外食|がいしょく}でもいいんじゃない？ カレーなんかどうかしら。{何|なん}か{辛|から}いのが{食|た}べたいな。',
          vi: 'Cuối tuần đi ăn ngoài một bữa cũng được chứ? Cà ri thì sao nhỉ? Em muốn ăn gì đó cay cay.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t11-s5',
          speaker: 'M',
          jp: 'カレーなら{缶詰|かんづめ}のカレーがあっただろう？ あれとサラダがあれば、{店|みせ}で{食|た}べたのと同じだよ。',
          vi: 'Nếu cà ri thì ở nhà có cà ri đóng hộp rồi còn gì? Có nó với thêm đĩa salad nữa thì cũng ngon như ăn ngoài hàng thôi.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t11-s6',
          speaker: 'F',
          jp: 'たしかにあの{缶詰|かんづめ}は、{味|あじ}は{抜群|ばつぐん}だよね。でも、{今|いま}から{帰|かえ}って{準備|じゅんび}したくないなあ。じゃ、カレーやめて、ピザでもとる？ あ、そうだ。{新|あたら}しいピザのお{店|みせ}が{近所|きんじょ}にできてたよね。あそこ、{行|い}ってみる？',
          vi: 'Công nhận hộp cà ri đó vị ngon tuyệt thật. Nhưng giờ về nhà em lười chuẩn bị lắm. Thế thôi không ăn cà ri nữa, gọi giao pizza nhé? À đúng rồi, gần nhà mới mở quán pizza mới đấy. Tụi mình qua đó ăn thử không?',
          isTrap: true,
        },
        {
          id: 'skc-u03-t11-s7',
          speaker: 'M',
          jp: '{辛|から}い{物|もの}が{食|た}べたいんだろ？ サラダは{野菜|やさい}を{切|き}るだけだし、{僕|ぼく}がやろうか。7{時半|じはん}からいい{番組|ばんぐみ}があるんだ。',
          vi: 'Em muốn ăn đồ cay mà đúng không? Salad chỉ cần thái rau thôi, để anh làm cho nhé. 7 giờ rưỡi có chương trình TV hay nữa.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t11-s8',
          speaker: 'F',
          jp: 'ほんと？ お{願|ねが}いしていい？',
          vi: 'Thật không? Nhờ anh làm được chứ?',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t11-s9',
          speaker: 'Q',
          jp: '2{人|ふたり}は{晩|ばん}ご{飯|はん}をどうしますか。',
          vi: 'Hai người sẽ ăn tối thế nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u03-t11-q1',
          number: 1,
          prompt: '2{人|ふたり}は{晩|ばん}ご{飯|はん}をどうしますか。',
          translationVi: 'Hai người sẽ ăn tối thế nào?',
          options: [
            {
              key: '1',
              text: '{店|みせ}でカレーを{食|た}べる',
              meaningVi: 'Ăn cà ri ở quán',
              noteVi: 'Bị người chồng gạt đi vì ở nhà đã có cà ri đóng hộp ngon như quán và anh muốn về xem TV lúc 7:30.',
            },
            {
              key: '2',
              text: '{家|いえ}でカレーを{食|た}べる',
              meaningVi: 'Ăn cà ri ở nhà',
              noteVi: 'Chính xác! Chồng nhận làm salad để ăn cùng cà ri đóng hộp ở nhà, vợ đồng ý ngay 「ほんと？お願いしていい？」.',
            },
            {
              key: '3',
              text: '{店|みせ}でピザを{食|た}べる',
              meaningVi: 'Ăn pizza ở quán',
              noteVi: 'Chỉ là đề xuất phụ của vợ khi ngại nấu, sau đó đã quay lại phương án cà ri ở nhà.',
            },
            {
              key: '4',
              text: '{家|いえ}でピザを{食|た}べる',
              meaningVi: 'Ăn pizza ở nhà',
              noteVi: 'Chỉ là ý định thoáng qua của vợ (「ピザでもとる？」), không được chọn.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Người vợ thích ăn cay (cà ri) nhưng ngại về nhà chuẩn bị nên mới tính chuyển sang pizza. Khi chồng nói sẽ tự làm salad (ăn với cà ri hộp ở nhà để kịp xem TV lúc 7:30), vợ lập tức đồng ý (「ほんと？お願いしていい？」) → Đáp án 2.',
          grammarPoint: 'Chốt phương án cuối khi rào cản được giải quyết',
        },
      ],
    },

    // =========================================================================
    // 12. 確認問題 (3) (A46) — 確認問題 (JLPT Thực chiến)
    // =========================================================================
    {
      id: 'skc-u03-t12-a46',
      badge: '確認問題 (3) · JLPT Thực chiến',
      titleVi: 'Tư vấn chọn trường đại học nghệ thuật: Việc làm trước tiên',
      audioSrc: '/audio/choukai/cd1/Track46.mp3',
      trackLabel: 'CD1 · A46',
      skillTipVi:
        'Kết hợp kỹ năng thứ tự 「〜てから」(sau khi đọc tài liệu rồi mới đi Open Campus) + câu chốt 「資料って、インターネットで申し込めますか」 (tài liệu có đăng ký xin qua mạng được không → 資料を取り寄せる = đặt gửi tài liệu về).',
      spokenNotes: [
        {
          expression: '資料を取り寄せる（しりょうをとりよせる）',
          meaningVi: 'yêu cầu gửi tài liệu về (paraphrase của 資料をインターネットで申し込む)',
        },
        {
          expression: '比べようがない',
          meaningVi: 'không có cách nào để so sánh được',
        },
        {
          expression: '〜ているうちに',
          meaningVi: 'trong lúc đang ... (thì tự nhiên rõ ra)',
        },
      ],
      script: [
        {
          id: 'skc-u03-t12-s1',
          speaker: 'N',
          jp: '{男|おとこ}の{学生|がくせい}が{大学|だいがく}の{案内|あんない}を{見|み}ながら{先生|せんせい}と{話|はな}しています。{男|おとこ}の{学生|がくせい}はこの{後|あと}まず、どうしますか。',
          vi: 'Nam sinh viên đang vừa xem tài liệu giới thiệu đại học vừa nói chuyện với cô giáo. Sau đây nam sinh viên sẽ làm gì trước tiên?',
        },
        {
          id: 'skc-u03-t12-s2',
          speaker: 'M',
          jp: '{僕|ぼく}、{芸術関係|げいじゅつかんけい}の{学部|がくぶ}を{受|う}けようと{思|おも}ってるんですけど、{東西大学|とうざいだいがく}の{美術科|びじゅつか}と、さくら{大学|だいがく}のアニメーション{科|か}と、{情報|じょうほう}デザイン{科|か}の、どこを{受|う}けるかまだ{迷|まよ}ってて……。',
          vi: 'Em định thi vào khoa liên quan đến nghệ thuật, nhưng vẫn đang phân vân không biết nên thi khoa Mỹ thuật của ĐH Tozai, khoa Hoạt hình của ĐH Sakura hay khoa Thiết kế Thông tin...',
        },
        {
          id: 'skc-u03-t12-s3',
          speaker: 'F',
          jp: 'あら、3つとも{全然|ぜんぜん}{違|ちが}うわね。',
          vi: 'Ôi, cả 3 khoa khác hẳn nhau đấy nhé.',
        },
        {
          id: 'skc-u03-t12-s4',
          speaker: 'M',
          jp: 'はあ。{先輩|せんぱい}に{会|あ}って{話|はなし}を{聞|き}いたら、この3つが{面白|おもしろ}そうだなと{思|おも}ったんです。でも、やりたいことがいろいろあって、まだ1つに{決|き}められないんです。',
          vi: 'Vâng. Em đã gặp các anh chị khóa trên nghe kể thì thấy cả 3 khoa này đều có vẻ thú vị. Nhưng có nhiều thứ muốn làm quá nên em chưa chốt được 1 khoa nào.',
          isTrap: true,
        },
        {
          id: 'skc-u03-t12-s5',
          speaker: 'F',
          jp: 'そう。{先輩|せんぱい}の{話|はなし}も{役|やく}に{立|た}つけど、{自分|じぶん}の{目|め}で{見|み}てみると、{違|ちが}う{感想|かんそう}を{持|も}つかもしれないわよ。オープンキャンパスには{行|い}ってみた？',
          vi: 'Vậy à. Lời khuyên của khóa trên cũng hữu ích, nhưng tự mắt mình đi xem có khi lại có cảm nhận khác đấy. Em đã đi tham quan ngày hội Open Campus chưa?',
        },
        {
          id: 'skc-u03-t12-s6',
          speaker: 'M',
          jp: 'いえ。',
          vi: 'Chưa ạ.',
        },
        {
          id: 'skc-u03-t12-s7',
          speaker: 'F',
          jp: 'じゃ、オープンキャンパスに{行|い}って、{実際|じっさい}にどんなことをやってるか、{見|み}てみればいいんじゃない？ ちゃんと{資料|しりょう}を{読|よ}んでから{行|い}くのよ。そうしないと、{比|くら}べようがないからね。{調|しら}べているうちに、やりたいことがはっきりしてくるかもしれないし。',
          vi: 'Vậy em cứ đi Open Campus xem thực tế họ làm gì đi. Nhưng nhớ đọc kỹ tài liệu trước rồi mới đi nhé. Không thì chẳng có cơ sở để so sánh đâu. Trong lúc tìm hiểu có khi em sẽ thấy rõ mình muốn làm gì đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t12-s8',
          speaker: 'M',
          jp: 'はい、わかりました。あのー、{資料|しりょう}って、インターネットで{申|もう}し{込|こ}めますか。',
          vi: 'Vâng, em hiểu rồi ạ. À, tài liệu thì có đăng ký xin gửi về qua mạng được không ạ?',
          isEvidence: true,
        },
        {
          id: 'skc-u03-t12-s9',
          speaker: 'F',
          jp: 'ええ、{大丈夫|だいじょうぶ}よ。',
          vi: 'Ừ, được chứ.',
        },
        {
          id: 'skc-u03-t12-s10',
          speaker: 'M',
          jp: 'はい、じゃ、{調|しら}べてみます。ありがとうございました。',
          vi: 'Vâng, vậy để em tìm hiểu thử ạ. Em cảm ơn cô.',
        },
        {
          id: 'skc-u03-t12-s11',
          speaker: 'Q',
          jp: '{男|おとこ}の{学生|がくせい}はこの{後|あと}まず、どうしますか。',
          vi: 'Sau đây nam sinh viên sẽ làm gì trước tiên?',
        },
      ],
      questions: [
        {
          id: 'skc-u03-t12-q1',
          number: 1,
          prompt: '{男|おとこ}の{学生|がくせい}はこの{後|あと}まず、どうしますか。',
          translationVi: 'Sau đây nam sinh viên sẽ làm gì trước tiên?',
          options: [
            {
              key: '1',
              text: '{資料|しりょう}を{取|と}り{寄|よ}せる',
              meaningVi: 'Đặt xin gửi tài liệu về',
              noteVi: 'Chính xác! Cô dặn 「ちゃんと資料を読んでから行くのよ」 và cậu hỏi cách đăng ký xin tài liệu qua mạng.',
            },
            {
              key: '2',
              text: '{先輩|せんぱい}に{会|あ}う',
              meaningVi: 'Gặp anh chị khóa trên',
              noteVi: 'Việc này đã làm rồi (「先輩に会って話を聞いたら」).',
            },
            {
              key: '3',
              text: 'オープンキャンパスに{行|い}く',
              meaningVi: 'Đi dự Open Campus',
              noteVi: 'Bẫy thứ tự: đi Open Campus là việc làm SAU khi đọc kỹ tài liệu (「資料を読んでから行く」).',
            },
            {
              key: '4',
              text: '{自分|じぶん}のやりたいことを{考|かんが}える',
              meaningVi: 'Suy nghĩ xem mình muốn làm gì',
              noteVi: 'Đây là kết quả sẽ tự rõ ra trong quá trình tìm hiểu (「調べているうちに〜はっきりしてくる」), không phải việc làm đầu tiên.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Cô giáo khuyên đi Open Campus nhưng nhấn mạnh thứ tự 「ちゃんと資料を読んでから行くのよ」 (phải đọc kỹ tài liệu trước rồi mới đi), và nam sinh hỏi 「資料って、インターネットで申し込めますか」 (= 資料を取り寄せる) → Đáp án 1.',
          grammarPoint: 'Paraphrase (資料を申し込む = 資料を取り寄せる) + thứ tự 〜てから',
        },
      ],
    },
  ],
};
