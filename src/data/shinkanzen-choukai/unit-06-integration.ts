import type { ListeningUnit } from '../../types/content';

export const shinkanzenChoukaiUnit06Integration: ListeningUnit = {
  id: 'shinkanzen-choukai-u06-integration',
  bookId: 'shinkanzen-choukai',
  kind: 'listening',
  titleJp: 'VI 「統合理解」のスキルを学ぶ',
  titleVi: 'Phần VI: Kỹ năng Nghe hiểu tổng hợp (統合理解)',
  subtitle:
    'Tổng hợp ý kiến từ 2–3 người, ghi chú đối chiếu 4 phương án và xử lý dạng 2 câu hỏi liên tiếp — 11 bài nghe (CD2 B31–B44)',
  sourcePages: 'pp. 85–94 (Đáp án & Script: 別冊 pp. 30–35)',
  tracks: [
    // =========================================================================
    // TRACK 1: 例題 1 (B31 + B32)
    // =========================================================================
    {
      id: 'skc-u06-t01',
      badge: '1 · 例題 1',
      titleVi: 'Có nên mua tivi mới không? (Tổng hợp ý kiến 3 người)',
      audioSrc: '/audio/choukai/cd2/Track31.mp3',
      trackLabel: 'CD2 · B31 (+ B32)',
      skillTipVi:
        'Dạng 1 (2人以上の話を整理する): Câu hỏi chỉ xuất hiện SAU khi nghe xong và không in sẵn đáp án. Trước hết hãy nắm chủ đề ("Có nên đổi tivi mới hay không"), rồi theo dõi luồng tán thành (賛成) / phản đối (反対) của từng người. Con trai (男1) và mẹ (女) ủng hộ mua mới, nhưng bố (男2) liên tục phản bác ("vẫn xem được", "không cần ghi hình", "tiền điện chẳng đáng kể", "vứt đi cũng tốn tiền"). Cuối cùng mẹ chốt: 「全然映らなくなったら考えようか」 → tiếp tục dùng tivi hiện tại. (Câu hỏi gốc nằm ở Track B32.)',
      spokenNotes: [
        {
          expression: '買い換える（かいかえる）',
          meaningVi: 'Mua cái mới thay cho cái cũ (đổi đồ mới)',
        },
        {
          expression: 'たいしたことはない',
          meaningVi: 'Không đáng kể, chẳng là gì to tát',
        },
        {
          expression: 'そのうち',
          meaningVi: 'Rồi một lúc nào đó, chẳng mấy chốc',
        },
      ],
      script: [
        {
          id: 'skc-u06-t01-s1',
          speaker: 'N',
          jp: '{家族|かぞく}3{人|にん}がテレビについて{話|はな}しています。',
          vi: 'Ba người trong một gia đình đang nói chuyện về chiếc tivi.',
        },
        {
          id: 'skc-u06-t01-s2',
          speaker: 'M1',
          jp: 'あー、まただ。ね、テレビ、またおかしいよ。そろそろ{買|か}い{換|か}えようよ。',
          vi: 'Á, lại bị nữa rồi. Này, tivi lại có vấn đề rồi. Sắp đến lúc mua cái mới đi thôi.',
        },
        {
          id: 'skc-u06-t01-s3',
          speaker: 'F',
          jp: 'ああ、{最近|さいきん}、ときどき{線|せん}が{入|はい}るのよね。もう{古|ふる}いからねえ。',
          vi: 'Ừ, dạo gần đây thỉnh thoảng cứ xuất hiện vệt sọc ấy. Tại nó cũng cũ rồi mà.',
        },
        {
          id: 'skc-u06-t01-s4',
          speaker: 'M2',
          jp: '{古|ふる}くても、まだ{見|み}られるよ。',
          vi: 'Cũ thì cũ nhưng vẫn còn xem được mà.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t01-s5',
          speaker: 'M1',
          jp: '{最近|さいきん}はいいのが{出|で}てるんだよね。1{台|だい}で{録画|ろくが}もできるものとか。',
          vi: 'Dạo này ra nhiều loại tốt lắm đó. Chẳng hạn như loại tích hợp sẵn chức năng ghi hình trong 1 máy.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t01-s6',
          speaker: 'M2',
          jp: 'おれは{録画|ろくが}は{要|い}らないよ。',
          vi: 'Bố thì không cần chức năng ghi hình đâu.',
        },
        {
          id: 'skc-u06-t01-s7',
          speaker: 'F',
          jp: 'そうね、お{父|とう}さんは{使|つか}わないわね。でも、{修理|しゅうり}するのもお{金|かね}がかかるでしょう？ {買|か}い{換|か}えてもいいんじゃない？ {新|あたら}しいのは{電気代|でんきだい}も{安|やす}くて、{環境|かんきょう}に{優|やさ}しいわよ。',
          vi: 'Đúng nhỉ, bố thì chẳng dùng đến. Nhưng sửa chữa cũng tốn tiền phải không? Mua mới cũng được mà? Tivi mới tiền điện rẻ hơn, lại thân thiện với môi trường nữa.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t01-s8',
          speaker: 'M2',
          jp: 'テレビの{電気代|でんきだい}なんてたいしたことはないじゃないか。{捨|す}てるにもお{金|かね}が{要|い}るし。',
          vi: 'Tiền điện của tivi có đáng là bao đâu chứ. Với lại vứt tivi cũ đi cũng tốn tiền mà.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t01-s9',
          speaker: 'M1',
          jp: 'まあね。',
          vi: 'Cũng phải nhỉ.',
        },
        {
          id: 'skc-u06-t01-s10',
          speaker: 'F',
          jp: 'じゃ、そのうち{全然|ぜんぜん}{映|うつ}らなくなったら{考|かんが}えようか。',
          vi: 'Vậy để bao giờ nó hoàn toàn không lên hình nữa thì hãy tính nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t01-s11',
          speaker: 'Q',
          jp: 'テレビについてどうすることにしましたか。',
          vi: 'Họ quyết định sẽ làm gì với chiếc tivi?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q01',
          number: 1,
          prompt: 'テレビについてどうすることにしましたか。',
          translationVi: 'Họ quyết định sẽ làm gì với chiếc tivi?',
          correctKey: '4',
          grammarPoint: 'Chốt kết luận sau chuỗi ý kiến trái chiều: 映らなくなったら考えようか',
          explanationVi:
            'Trước các lý lẽ phản đối cuối cùng của bố (tiền điện không đáng kể, vứt đi cũng tốn tiền), con trai đồng tình 「まあね」 và mẹ chốt 「そのうち全然映らなくなったら考えようか」 (để khi nào hoàn toàn không lên hình nữa hãy tính). Suy ra cả nhà quyết định tiếp tục dùng chiếc tivi hiện tại (đáp án 4).',
          options: [
            {
              key: '1',
              text: '{録画|ろくが}もできるテレビに{買|か}い{換|か}える',
              meaningVi: 'Đổi sang tivi có thể ghi hình được',
              noteVi: 'Sai — Đây là gợi ý của con trai nhưng bố đã từ chối (録画は要らない).',
            },
            {
              key: '2',
              text: '{電気代|でんきだい}の{安|やす}いテレビに{買|か}い{換|か}える',
              meaningVi: 'Đổi sang tivi tiết kiệm điện',
              noteVi: 'Sai — Đây là lý do mẹ đưa ra nhưng bị bố bác bỏ.',
            },
            {
              key: '3',
              text: '{今|いま}のテレビを{修理|しゅうり}する',
              meaningVi: 'Sửa chiếc tivi hiện tại',
              noteVi: 'Sai — Mẹ nói sửa cũng tốn tiền và không ai quyết định đem đi sửa.',
            },
            {
              key: '4',
              text: '{今|いま}のテレビをこのまま{使|つか}う',
              meaningVi: 'Tiếp tục dùng chiếc tivi hiện tại như vậy',
              noteVi: 'Đúng — Chốt lại sẽ dùng tiếp cho đến khi nào không lên hình nữa mới tính.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 2: 練習 1 (1) (B33 + B34)
    // =========================================================================
    {
      id: 'skc-u06-t02',
      badge: '1 · 練習 1 (1)',
      titleVi: 'Bữa trưa ở trường: mì ly hay cơm nắm? (Tổng hợp 3 người)',
      audioSrc: '/audio/choukai/cd2/Track33.mp3',
      trackLabel: 'CD2 · B33 (+ B34)',
      skillTipVi:
        'Chủ đề là "Bạn nam có nên bỏ thói quen ăn mì ly bữa trưa không và nên ăn gì thay thế". Hãy theo dõi phản ứng của bạn nam trước từng đề xuất: làm bento (大変), ăn ngoài (金がかかる), mua cơm hộp konbini (買いに行くのが面倒・込んでる) — tất cả đều bị từ chối. Chỉ đến đề xuất cuối của 女2 về cơm nắm (おにぎり), bạn nam mới đồng ý: 「それぐらいならできるかも。やってみようかな」. (Câu hỏi gốc nằm ở Track B34.)',
      spokenNotes: [
        {
          expression: '栄養が偏る（えいようがかたよる）',
          meaningVi: 'Dinh dưỡng bị mất cân đối / thiên lệch',
        },
        {
          expression: '〜じゃ',
          fullForm: '〜では',
          meaningVi: 'Nếu là ~ thì (khẩu ngữ: 毎日外食じゃ)',
        },
        {
          expression: '結構込んでる（けっこうこんでる）',
          meaningVi: 'Khá là đông đúc',
        },
      ],
      script: [
        {
          id: 'skc-u06-t02-s1',
          speaker: 'N',
          jp: '{学校|がっこう}で{友達|ともだち}3{人|にん}が{話|はな}しています。',
          vi: 'Ba người bạn đang nói chuyện với nhau ở trường.',
        },
        {
          id: 'skc-u06-t02-s2',
          speaker: 'F1',
          jp: 'あれ、また{昼|ひる}ご{飯|はん}、カップラーメン？ {毎日|まいにち}だねえ。そろそろやめたら？',
          vi: 'Ủa, bữa trưa lại ăn mì ly nữa à? Ngày nào cũng ăn thế. Sắp bỏ đi được rồi đấy?',
        },
        {
          id: 'skc-u06-t02-s3',
          speaker: 'M',
          jp: 'いや、{毎日|まいにち}{違|ちが}う{種類|しゅるい}のを{食|た}べてるんだよ。ほら、{今日|きょう}はキムチラーメン。',
          vi: 'Không, ngày nào tớ cũng ăn vị khác nhau mà. Nhìn nè, hôm nay là mì kim chi.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t02-s4',
          speaker: 'F2',
          jp: '{違|ちが}う{種類|しゅるい}っていっても、カップラーメンはやっぱりカップラーメンよ。{味|あじ}が{濃|こ}いし、{栄養|えいよう}が{偏|かたよ}るし。',
          vi: 'Nói là vị khác nhau nhưng mì ly thì vẫn là mì ly thôi. Vị thì mặn đậm, lại mất cân bằng dinh dưỡng nữa.',
        },
        {
          id: 'skc-u06-t02-s5',
          speaker: 'M',
          jp: 'それはわかってるんだけど、{弁当|べんとう}{作|つく}るの{大変|たいへん}だろ？ {毎日|まいにち}{外食|がいしょく}じゃ{金|かね}がかかるし。',
          vi: 'Cái đó tớ cũng biết, nhưng tự làm cơm hộp thì vất vả lắm đúng không? Còn ngày nào cũng ăn ngoài thì tốn tiền.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t02-s6',
          speaker: 'F1',
          jp: '{作|つく}るのが{面倒|めんどう}なら、コンビニで{買|か}ったら？ {最近|さいきん}のコンビニ{弁当|べんとう}、{栄養|えいよう}バランスもいいし、それに{安|やす}いよ。',
          vi: 'Nếu ngại nấu thì mua ở cửa hàng tiện lợi đi? Cơm hộp konbini dạo này cân bằng dinh dưỡng tốt, mà lại rẻ nữa.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t02-s7',
          speaker: 'M',
          jp: 'うーん、{買|か}いに{行|い}くのが{面倒|めんどう}なんだ。{昼|ひる}の{時間|じかん}は{結構|けっこう}{込|こ}んでるし。',
          vi: 'Ừm, đi mua cũng lười lắm. Giờ trưa lại khá đông đúc nữa.',
        },
        {
          id: 'skc-u06-t02-s8',
          speaker: 'F2',
          jp: 'じゃ、おにぎりでも{作|つく}ったら？ ほら、これ、{朝|あさ}、{作|つく}ったの。{簡単|かんたん}よ。{前|まえ}の{日|ひ}のご{飯|はん}をレンジで{温|あたた}めて{握|にぎ}るだけ。{中|なか}に{好|す}きな{物|もの}{入|い}れられるよ。',
          vi: 'Thế thì tự làm cơm nắm đi? Nè, cái này tớ làm hồi sáng đó. Đơn giản lắm. Chỉ cần hâm nóng cơm hôm trước bằng lò vi sóng rồi nắm lại thôi. Bên trong muốn cho nhân gì thích cũng được.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t02-s9',
          speaker: 'F1',
          jp: 'へえ、{手作|てづく}りっておいしそうだね。',
          vi: 'Ồ, đồ tự làm trông ngon ghê ha.',
        },
        {
          id: 'skc-u06-t02-s10',
          speaker: 'M',
          jp: 'ふーん、そっか。それぐらいならできるかも。やってみようかな。',
          vi: 'Ừm, ra vậy. Tầm cỡ đó thì chắc tớ làm được. Thử làm xem sao nhỉ.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t02-s11',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}はこれから{昼|ひる}ご{飯|はん}をどうしようと{思|おも}っていますか。',
          vi: 'Người con trai định từ nay sẽ giải quyết bữa trưa như thế nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q02',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}はこれから{昼|ひる}ご{飯|はん}をどうしようと{思|おも}っていますか。',
          translationVi: 'Người con trai định từ nay sẽ giải quyết bữa trưa như thế nào?',
          correctKey: '4',
          grammarPoint: 'Chấp nhận đề xuất cuối cùng: それぐらいならできるかも。やってみようかな',
          explanationVi:
            'Bạn nam từ chối làm bento (vất vả), ăn ngoài (tốn tiền) và mua cơm konbini (lười đi mua, giờ trưa đông). Khi 女2 gợi ý làm cơm nắm (おにぎり) chỉ cần hâm cơm hôm trước rồi nắm, bạn nam nói 「それぐらいならできるかも。やってみようかな」 → chọn 4.',
          options: [
            {
              key: '1',
              text: 'カップラーメンを{買|か}う',
              meaningVi: 'Mua mì ly',
              noteVi: 'Sai — Đây là thói quen cũ mà 2 bạn nữ đang khuyên bỏ.',
            },
            {
              key: '2',
              text: '{弁当|べんとう}を{作|つく}る',
              meaningVi: 'Làm cơm hộp (bento)',
              noteVi: 'Sai — Bạn nam đã bác bỏ vì làm cơm hộp rất vất vả (大変だろ).',
            },
            {
              key: '3',
              text: 'コンビニ{弁当|べんとう}を{買|か}う',
              meaningVi: 'Mua cơm hộp ở cửa hàng tiện lợi',
              noteVi: 'Sai — Bạn nam ngại đi mua vì giờ trưa rất đông.',
            },
            {
              key: '4',
              text: 'おにぎりを{作|つく}る',
              meaningVi: 'Tự làm cơm nắm',
              noteVi: 'Đúng — Bạn nam thấy đơn giản và quyết định thử làm (やってみようかな).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 3: 練習 1 (2) (B35 + B36)
    // =========================================================================
    {
      id: 'skc-u06-t03',
      badge: '1 · 練習 1 (2)',
      titleVi: 'Chọn điểm du lịch kỳ nghỉ hè của gia đình (Tổng hợp 3 người)',
      audioSrc: '/audio/choukai/cd2/Track35.mp3',
      trackLabel: 'CD2 · B35 (+ B36)',
      skillTipVi:
        'Cẩn thận loại trừ từng địa điểm theo điều kiện của người bố (男1): (1) Chỉ nghỉ được tối đa 4 ngày → loại New Zealand; (2) Nước ngoài không biết tiếng, đi tour thì ghét bị người khác xếp lịch → loại Hàn Quốc; (3) Còn lại trong nước (Okinawa và Hokkaido), nhưng bố nhấn mạnh ngay từ đầu và chốt lại ở cuối là 「涼しい所」 (nơi mát mẻ) → chọn Hokkaido! (Câu hỏi gốc nằm ở Track B36.)',
      spokenNotes: [
        {
          expression: 'せいぜい',
          meaningVi: 'Nhiều lắm thì, tối đa là (せいぜい4日 = cùng lắm là 4 ngày)',
        },
        {
          expression: 'のんびりする',
          meaningVi: 'Thong thả, thư giãn, nghỉ ngơi thoải mái',
        },
        {
          expression: '他人の決めたスケジュール',
          meaningVi: 'Lịch trình do người khác quyết định sẵn (ý nói đi theo tour)',
        },
      ],
      script: [
        {
          id: 'skc-u06-t03-s1',
          speaker: 'N',
          jp: '{家族|かぞく}3{人|にん}が{夏休|なつやす}みについて{話|はな}しています。',
          vi: 'Ba người trong một gia đình đang nói chuyện về kỳ nghỉ hè.',
        },
        {
          id: 'skc-u06-t03-s2',
          speaker: 'M1',
          jp: '{夏休|なつやす}みの{予定|よてい}、そろそろ{考|かんが}えないとな。どこか{涼|すず}しいところでのんびりしたいね。',
          vi: 'Kế hoạch nghỉ hè cũng sắp phải tính dần rồi nhỉ. Bố muốn đi đâu đó mát mẻ để nghỉ ngơi thong thả.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t03-s3',
          speaker: 'F',
          jp: 'そうね。わたし、ニュージーランドに{行|い}きたいわ。その{時期|じき}、{涼|すず}しいでしょ？',
          vi: 'Đúng đấy. Mẹ muốn đi New Zealand. Tầm thời gian đó bên ấy mát mẻ nhỉ?',
          isTrap: true,
        },
        {
          id: 'skc-u06-t03-s4',
          speaker: 'M2',
          jp: 'いいね。{海外|かいがい}には1{度|ど}{行|い}ってみたかったんだ。1{週間|しゅうかん}ぐらい{休|やす}めるの？',
          vi: 'Hay đấy. Con cũng muốn đi nước ngoài thử một lần. Bố có nghỉ được khoảng 1 tuần không?',
        },
        {
          id: 'skc-u06-t03-s5',
          speaker: 'M1',
          jp: 'いや、せいぜい4{日|よっか}だし、{海外|かいがい}はね……。',
          vi: 'Không, nhiều lắm chỉ được 4 ngày thôi, đi nước ngoài thì...',
        },
        {
          id: 'skc-u06-t03-s6',
          speaker: 'F',
          jp: 'まあ、そんなに{短|みじか}いの？ じゃ、{沖縄|おきなわ}とか{北海道|ほっかいどう}なら{行|い}けるかしら。',
          vi: 'Ôi, ngắn thế cơ à? Vậy Okinawa hay Hokkaido chắc là đi được nhỉ.',
        },
        {
          id: 'skc-u06-t03-s7',
          speaker: 'M1',
          jp: '{北海道|ほっかいどう}か。{涼|すず}しくてのんびりできそうだねえ。',
          vi: 'Hokkaido à. Có vẻ mát mẻ và thư giãn được đấy nhỉ.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t03-s8',
          speaker: 'M2',
          jp: 'ねえ、{韓国|かんこく}なら{近|ちか}いよ。',
          vi: 'Này, Hàn Quốc thì gần đó bố.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t03-s9',
          speaker: 'F',
          jp: '{韓国|かんこく}もいいわね。お{買|か}い{物|もの}して、それから……。',
          vi: 'Hàn Quốc cũng hay đấy. Đi mua sắm rồi sau đó...',
        },
        {
          id: 'skc-u06-t03-s10',
          speaker: 'M1',
          jp: 'でも、{海外|かいがい}は{言葉|ことば}がわからないからなあ。',
          vi: 'Nhưng đi nước ngoài thì không hiểu ngôn ngữ mà.',
        },
        {
          id: 'skc-u06-t03-s11',
          speaker: 'F',
          jp: 'ツアーで{行|い}けばいいじゃない。',
          vi: 'Đi theo tour là được chứ sao.',
        },
        {
          id: 'skc-u06-t03-s12',
          speaker: 'M1',
          jp: 'いやー、{休|やす}みの{日|ひ}まで{他人|たにん}の{決|き}めたスケジュールで{過|す}ごしたくないよ。',
          vi: 'Thôi, đến cả ngày nghỉ mà cũng phải sinh hoạt theo lịch trình người khác sắp sẵn thì bố không thích đâu.',
        },
        {
          id: 'skc-u06-t03-s13',
          speaker: 'M2',
          jp: 'うーん。じゃ、{国内|こくない}か。',
          vi: 'Ừm. Vậy thì đi trong nước vậy.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t03-s14',
          speaker: 'M1',
          jp: '{涼|すず}しい{所|ところ}で、おいしいもの{食|た}べよう。',
          vi: 'Đi nơi mát mẻ, ăn đồ ngon thôi nào.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t03-s15',
          speaker: 'F',
          jp: 'そうね。じゃ、{調|しら}べてみるわ。',
          vi: 'Đúng đấy. Vậy để mẹ tìm hiểu thử nhé.',
        },
        {
          id: 'skc-u06-t03-s16',
          speaker: 'Q',
          jp: '{家族|かぞく}はどこに{行|い}くことにしましたか。',
          vi: 'Gia đình quyết định sẽ đi đâu?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q03',
          number: 1,
          prompt: '{家族|かぞく}はどこに{行|い}くことにしましたか。',
          translationVi: 'Gia đình quyết định sẽ đi đâu?',
          correctKey: '3',
          grammarPoint: 'Loại trừ nước ngoài (国内) + tiêu chí "nơi mát mẻ" (涼しい所) → 北海道',
          explanationVi:
            'New Zealand bị loại vì chỉ nghỉ được 4 ngày. Hàn Quốc bị loại vì bố ngại rào cản ngôn ngữ và không thích đi tour. Khi quay về phương án trong nước (Okinawa và Hokkaido), bố chốt 「涼しい所で、おいしいもの食べよう」 (đến nơi mát mẻ ăn đồ ngon), khớp với nhận xét trước đó về Hokkaido (「北海道か。涼しくてのんびりできそうだねえ」) → chọn 3.',
          options: [
            {
              key: '1',
              text: 'ニュージーランド',
              meaningVi: 'New Zealand',
              noteVi: 'Sai — Chỉ có tối đa 4 ngày nghỉ nên không đi xa như New Zealand được.',
            },
            {
              key: '2',
              text: '{韓国|かんこく}',
              meaningVi: 'Hàn Quốc',
              noteVi: 'Sai — Bố không biết tiếng và không muốn đi tour theo lịch trình sẵn.',
            },
            {
              key: '3',
              text: '{北海道|ほっかいどう}',
              meaningVi: 'Hokkaido',
              noteVi: 'Đúng — Trong nước, mát mẻ (涼しい所), thong thả và có đồ ăn ngon.',
            },
            {
              key: '4',
              text: '{沖縄|おきなわ}',
              meaningVi: 'Okinawa',
              noteVi: 'Sai — Tuy ở trong nước nhưng mùa hè ở Okinawa nóng, không phải nơi mát mẻ (涼しい所).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 4: 例題 2 · ① 説明 (B37)
    // =========================================================================
    {
      id: 'skc-u06-t04',
      badge: '2 · 例題 2 ①',
      titleVi: 'Thực đơn bữa trưa nhà hàng — Phần 1: Ghi chú 4 set (A〜D)',
      audioSrc: '/audio/choukai/cd2/Track37.mp3',
      trackLabel: 'CD2 · B37',
      skillTipVi:
        'Dạng 2 (2種類の話を整理する): Bài nghe gồm 2 phần tách biệt — Phần ① giải thích thông tin 4 lựa chọn in sẵn trên đề, Phần ② là hội thoại + 2 câu hỏi. Khi nghe Phần ①, hãy vừa nhìn tên 4 phương án vừa ghi chú thật nhanh bằng ký hiệu viết tắt:\n• Aセット: パスタ + 飲\n• Bセット: ピザ + 飲\n• Cセット: パスタかピザ + 飲 + サラダ + デザート\n• Dセット: 肉か魚 + パンかライス + サラダ + デザート + 飲',
      spokenNotes: [
        {
          expression: '〜になっております',
          meaningVi: 'Kính ngữ lịch sự của 「〜です」 (nhân viên nhà hàng giới thiệu thực đơn)',
        },
        {
          expression: '食前 / 食後（しょくぜん / しょくご）',
          meaningVi: 'Trước bữa ăn (khai vị) / Sau bữa ăn (tráng miệng)',
        },
      ],
      script: [
        {
          id: 'skc-u06-t04-s1',
          speaker: 'N',
          jp: 'レストランで{店員|てんいん}がメニューを{説明|せつめい}しています。',
          vi: 'Nhân viên đang giải thích thực đơn tại một nhà hàng.',
        },
        {
          id: 'skc-u06-t04-s2',
          speaker: 'M1',
          jp: '{本日|ほんじつ}のランチは{次|つぎ}の4{種類|しゅるい}になっております。',
          vi: 'Thực đơn bữa trưa hôm nay của nhà hàng gồm 4 loại sau đây ạ.',
        },
        {
          id: 'skc-u06-t04-s3',
          speaker: 'M1',
          jp: 'Aセットはパスタ、Bセットはピザで、それぞれお{飲|の}み{物|もの}が{付|つ}いております。',
          vi: 'Set A là mì Ý (pasta), Set B là pizza, mỗi set đều có kèm đồ uống ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t04-s4',
          speaker: 'M1',
          jp: 'Cセットは、AセットかBセットのどちらかに、{食前|しょくぜん}のサラダと{食後|しょくご}のデザートが{付|つ}いたものです。パスタかピザをお{選|えら}びください。',
          vi: 'Set C là một trong hai set A hoặc B, có thêm salad khai vị trước bữa ăn và món tráng miệng sau bữa ăn. Quý khách vui lòng chọn mì Ý hoặc pizza.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t04-s5',
          speaker: 'M1',
          jp: 'Dセットは、{肉|にく}か{魚|さかな}のお{料理|りょうり}と、それからパンかライスを{選|えら}んでいただいて、こちらもサラダとデザート、お{飲|の}み{物|もの}が{付|つ}いております。',
          vi: 'Set D gồm món thịt hoặc cá, kèm theo bánh mì hoặc cơm để quý khách lựa chọn, và set này cũng đi kèm salad, tráng miệng và đồ uống ạ.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u06-q04',
          number: 1,
          prompt: '【メモ{確認|かくにん}】Cセットの{内容|ないよう}として{正|ただ}しいものはどれですか。',
          translationVi: '[Kiểm tra ghi chú ①] Nội dung nào sau đây đúng với Set C?',
          correctKey: '3',
          grammarPoint: 'Ghi chú nhanh 4 phương án trước khi nghe hội thoại ở Track B38',
          explanationVi:
            'Nhân viên giải thích: Cセット là Aセット (pasta + đồ uống) hoặc Bセット (pizza + đồ uống) cộng thêm salad trước bữa ăn và tráng miệng sau bữa ăn. Ghi chú đầy đủ 4 set: A = pasta + đồ uống; B = pizza + đồ uống; C = pasta/pizza + đồ uống + salad + tráng miệng; D = thịt/cá + bánh mì/cơm + salad + tráng miệng + đồ uống.',
          options: [
            {
              key: '1',
              text: 'パスタ、{飲|の}み{物|もの}',
              meaningVi: 'Mì Ý, đồ uống',
              noteVi: 'Sai — Đây là nội dung của Aセット.',
            },
            {
              key: '2',
              text: 'ピザ、{飲|の}み{物|もの}',
              meaningVi: 'Pizza, đồ uống',
              noteVi: 'Sai — Đây là nội dung của Bセット.',
            },
            {
              key: '3',
              text: 'パスタかピザ、{飲|の}み{物|もの}、サラダ、デザート',
              meaningVi: 'Mì Ý hoặc pizza, đồ uống, salad, tráng miệng',
              noteVi: 'Đúng — Chính xác là nội dung của Cセット.',
            },
            {
              key: '4',
              text: '{肉|にく}か{魚|さかな}の{料理|りょうり}、パンかライス、サラダ、デザート、{飲|の}み{物|もの}',
              meaningVi: 'Món thịt hoặc cá, bánh mì hoặc cơm, salad, tráng miệng, đồ uống',
              noteVi: 'Sai — Đây là nội dung của Dセット.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 5: 例題 2 · ② 会話・質問 (B38)
    // =========================================================================
    {
      id: 'skc-u06-t05',
      badge: '2 · 例題 2 ②',
      titleVi: 'Thực đơn bữa trưa nhà hàng — Phần 2: Hội thoại & 2 câu hỏi',
      audioSrc: '/audio/choukai/cd2/Track38.mp3',
      trackLabel: 'CD2 · B38',
      skillTipVi:
        'Đối chiếu ghi chú từ Track B37 với lời thoại của 2 người:\n• Aセット: パスタ + 飲 | Bセット: ピザ + 飲\n• Cセット: パスタ/ピザ + 飲 + サラダ + デザート | Dセット: 肉/魚 + パン/ライス + サラダ + デザート + 飲\nNgười nam nhắc 「ライス」「肉」 → chỉ có Dセット. Người nữ ban đầu nhìn Aセット (パスタ), nhưng sau khi nghe nói bánh ngọt ngon và xác nhận 「サラダも付いてるんだっけ」 thì đổi sang 「じゃ、これにしてみよう」 → Cセット.',
      spokenNotes: [
        {
          expression: '〜だっけ',
          meaningVi: 'Hình như là ~ phải không nhỉ? (xác nhận lại điều vừa nghe/nhớ)',
        },
        {
          expression: 'デザート付き（でざーとつき）',
          meaningVi: 'Có kèm món tráng miệng',
        },
      ],
      script: [
        {
          id: 'skc-u06-t05-s1',
          speaker: 'F',
          jp: 'どれにしようかな。{決|き}まった？',
          vi: 'Chọn món nào đây nhỉ. Anh quyết định xong chưa?',
        },
        {
          id: 'skc-u06-t05-s2',
          speaker: 'M2',
          jp: '{今日|きょう}はたくさん{食|た}べたい{気分|きぶん}なんだよね。ちょっと{高|たか}いけど、{今日|きょう}はこれ。ライスにしよう。',
          vi: 'Hôm nay anh đang có hứng ăn thật nhiều. Hơi đắt chút nhưng hôm nay chọn set này. Anh sẽ gọi cơm.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t05-s3',
          speaker: 'F',
          jp: 'お{肉|にく}とお{魚|さかな}が{選|えら}べるけど、どっちにする？',
          vi: 'Chọn được thịt hoặc cá đấy, anh chọn cái nào?',
        },
        {
          id: 'skc-u06-t05-s4',
          speaker: 'M2',
          jp: 'やっぱり{肉|にく}だな。',
          vi: 'Vẫn là thịt thôi.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t05-s5',
          speaker: 'F',
          jp: 'わたしはパスタがいいな。Aセットは850{円|えん}なのね。',
          vi: 'Em thì thích mì Ý. Set A là 850 yên cơ đấy.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t05-s6',
          speaker: 'M2',
          jp: 'あれ？ デザートはいいの？',
          vi: 'Ủa? Em không cần món tráng miệng à?',
        },
        {
          id: 'skc-u06-t05-s7',
          speaker: 'F',
          jp: 'うーん。デザートが{付|つ}くと、1,200{円|えん}か。アイスクリームかケーキが{選|えら}べるんだ。',
          vi: 'Ừm. Có thêm tráng miệng thì là 1.200 yên ha. Chọn được kem hoặc bánh ngọt nữa.',
        },
        {
          id: 'skc-u06-t05-s8',
          speaker: 'M2',
          jp: 'ここのケーキ、おいしいよ。それで{僕|ぼく}はいつもデザート{付|つ}きにしてるんだ。',
          vi: 'Bánh ngọt ở quán này ngon lắm đấy. Vì thế nên anh lúc nào cũng gọi set có tráng miệng.',
        },
        {
          id: 'skc-u06-t05-s9',
          speaker: 'F',
          jp: 'ふーん。サラダも{付|つ}いてるんだっけ。じゃ、これにしてみよう。',
          vi: 'Ồ. Hình như có kèm cả salad nữa nhỉ. Vậy em thử chọn set này xem sao.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t05-s10',
          speaker: 'Q',
          jp: '{質問|しつもん}1 {男|おとこ}の{人|ひと}はどのセットにしますか。',
          vi: 'Câu hỏi 1: Người con trai chọn set nào?',
        },
        {
          id: 'skc-u06-t05-s11',
          speaker: 'Q',
          jp: '{質問|しつもん}2 {女|おんな}の{人|ひと}はどのセットにしますか。',
          vi: 'Câu hỏi 2: Người con gái chọn set nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q05',
          number: 1,
          prompt: '【{質問|しつもん}1】{男|おとこ}の{人|ひと}はどのセットにしますか。',
          translationVi: '[Câu hỏi 1] Người con trai chọn set nào?',
          correctKey: '4',
          grammarPoint: 'Từ khóa định danh: ライス + 肉 → Dセット',
          explanationVi:
            'Người nam nói muốn ăn nhiều, chọn 「ライス」 (cơm) và 「肉」 (thịt). Trong 4 set ở Track B37, chỉ có Dセット mới gồm thịt/cá và bánh mì/cơm → chọn 4.',
          options: [
            {
              key: '1',
              text: 'Aセット',
              meaningVi: 'Set A (mì Ý + đồ uống)',
              noteVi: 'Sai — Không có cơm và thịt.',
            },
            {
              key: '2',
              text: 'Bセット',
              meaningVi: 'Set B (pizza + đồ uống)',
              noteVi: 'Sai — Không có cơm và thịt.',
            },
            {
              key: '3',
              text: 'Cセット',
              meaningVi: 'Set C (mì Ý/pizza + đồ uống + salad + tráng miệng)',
              noteVi: 'Sai — Set C là set người nữ chọn.',
            },
            {
              key: '4',
              text: 'Dセット',
              meaningVi: 'Set D (thịt/cá + bánh mì/cơm + salad + tráng miệng + đồ uống)',
              noteVi: 'Đúng — Khớp với lựa chọn cơm (ライス) và thịt (肉) của người nam.',
            },
          ],
        },
        {
          id: 'skc-u06-q06',
          number: 2,
          prompt: '【{質問|しつもん}2】{女|おんな}の{人|ひと}はどのセットにしますか。',
          translationVi: '[Câu hỏi 2] Người con gái chọn set nào?',
          correctKey: '3',
          grammarPoint: 'Bẫy đổi ý: パスタ (Aセット?) → デザート + サラダも付いてる → Cセット',
          explanationVi:
            'Người nữ thích 「パスタ」 (chỉ có ở A hoặc C). Ban đầu cô nhắc đến Aセット (850 yên), nhưng sau khi nghe người nam khen bánh ngọt và xác nhận có kèm cả salad (「サラダも付いてるんだっけ」), cô quyết định chọn set có tráng miệng và salad → Cセット (đáp án 3).',
          options: [
            {
              key: '1',
              text: 'Aセット',
              meaningVi: 'Set A (mì Ý + đồ uống)',
              noteVi: 'Sai — Bẫy ban đầu; sau đó cô đã đổi sang set có tráng miệng và salad.',
            },
            {
              key: '2',
              text: 'Bセット',
              meaningVi: 'Set B (pizza + đồ uống)',
              noteVi: 'Sai — Cô muốn ăn mì Ý (パスタ), không phải pizza.',
            },
            {
              key: '3',
              text: 'Cセット',
              meaningVi: 'Set C (mì Ý/pizza + đồ uống + salad + tráng miệng)',
              noteVi: 'Đúng — Có mì Ý, món tráng miệng (ケーキ) và salad.',
            },
            {
              key: '4',
              text: 'Dセット',
              meaningVi: 'Set D (thịt/cá + bánh mì/cơm + salad + tráng miệng + đồ uống)',
              noteVi: 'Sai — Đây là set của người nam.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 6: 練習 2 (1) · ① 説明 (B39)
    // =========================================================================
    {
      id: 'skc-u06-t06',
      badge: '2 · 練習 2 (1) ①',
      titleVi: 'Tập huấn tình nguyện viên — Phần 1: Ghi chú 4 nhóm (A〜D)',
      audioSrc: '/audio/choukai/cd2/Track39.mp3',
      trackLabel: 'CD2 · B39',
      skillTipVi:
        'Khi nghe giải thích 4 nhóm, hãy ghi chú cặp [Nguyên liệu + Đồ vật làm ra] cạnh mỗi phương án:\n• Aグループ: 新聞紙 → 買い物用のバッグ (túi đi chợ bền chắc)\n• Bグループ: 広告の紙 → かご (giỏ đựng điều khiển TV, hoa quả)\n• Cグループ: 古い布 → 布ぞうり (dép vải đi trong nhà êm chân)\n• Dグループ: 葉書 (40枚) → なべ敷き (miếng lót nồi, dễ làm)',
      spokenNotes: [
        {
          expression: '布ぞうり（ぬのぞうり）',
          meaningVi: 'Dép cói/dép xỏ ngón bện bằng vải cũ (đi trong nhà)',
        },
        {
          expression: '裂いてひもにして編む（さいてひもにしてあむ）',
          meaningVi: 'Xé thành sợi dây rồi đan/bện lại',
        },
        {
          expression: 'なべ敷き（なべしき）',
          meaningVi: 'Miếng lót nồi nóng',
        },
      ],
      script: [
        {
          id: 'skc-u06-t06-s1',
          speaker: 'N',
          jp: 'ボランティア{講習会|こうしゅうかい}で{女|おんな}の{人|ひと}が{説明|せつめい}しています。',
          vi: 'Một người phụ nữ đang hướng dẫn tại buổi tập huấn tình nguyện viên.',
        },
        {
          id: 'skc-u06-t06-s2',
          speaker: 'F1',
          jp: 'さて、{皆|みな}さんには{来週|らいしゅう}お{年寄|としよ}りの{施設|しせつ}に{行|い}って、{小物|こもの}の{作|つく}り{方|かた}を{指導|しどう}していただきます。{今日|きょう}はその{実習|じっしゅう}なんですが、4つのグループに{分|わ}かれて{作業|さぎょう}を{行|おこな}います。',
          vi: 'Nào, tuần sau mọi người sẽ đến viện dưỡng lão để hướng dẫn các cụ cách làm đồ thủ công nhỏ. Hôm nay là buổi thực hành, chúng ta sẽ chia làm 4 nhóm để làm việc.',
        },
        {
          id: 'skc-u06-t06-s3',
          speaker: 'F1',
          jp: 'まず、Aグループは{新聞紙|しんぶんし}で{買|か}い{物|もの}{用|よう}のバッグを{作|つく}ります。{丈夫|じょうぶ}でしっかりしているでしょう？',
          vi: 'Trước hết, nhóm A sẽ làm túi đi chợ từ giấy báo. Rất bền và chắc chắn phải không nào?',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t06-s4',
          speaker: 'F1',
          jp: 'Bグループはかごなんですが、これ、{広告|こうこく}の{紙|かみ}から{作|つく}るんですよ。このかごにはテレビのリモコンや{果物|くだもの}が{入|い}れられて{便利|べんり}です。',
          vi: 'Nhóm B thì làm giỏ, và cái này được làm từ giấy tờ rơi quảng cáo đấy ạ. Chiếc giỏ này đựng điều khiển tivi hay hoa quả đều rất tiện lợi.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t06-s5',
          speaker: 'F1',
          jp: 'Cグループは、この{布|ぬの}ぞうりです。{古|ふる}い{布|ぬの}を{裂|さ}いてひもにして{編|あ}んでいきます。このぞうり、{履|は}いたとき{気持|きも}ちいいですよ。',
          vi: 'Nhóm C là đôi dép vải này. Chúng ta xé vải cũ thành sợi dây rồi đan lại. Đôi dép này đi vào êm chân dễ chịu lắm đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t06-s6',
          speaker: 'F1',
          jp: '{最後|さいご}にDグループは、{葉書|はがき}でなべ{敷|し}きを{作|つく}ります。{葉書|はがき}を40{枚|まい}{使|つか}って{作|つく}るんですが、{作|つく}り{方|かた}は{簡単|かんたん}です。{熱|あつ}いおなべを{置|お}いても{大丈夫|だいじょうぶ}ですよ。',
          vi: 'Cuối cùng, nhóm D làm miếng lót nồi bằng bưu thiếp. Dùng 40 tấm bưu thiếp để làm nhưng cách làm rất đơn giản. Đặt nồi nóng lên cũng không sao đâu ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t06-s7',
          speaker: 'F1',
          jp: '{皆|みな}さんは{好|す}きなグループに{入|はい}って、{講師|こうし}の{先生|せんせい}から{作|つく}り{方|かた}を{教|おそ}わってください。{来週|らいしゅう}はお{年寄|としよ}りに{指導|しどう}していただきますから、{頑張|がんば}って{作|つく}ってくださいね。',
          vi: 'Mọi người hãy vào nhóm mình thích để học cách làm từ giảng viên nhé. Tuần sau mọi người sẽ hướng dẫn lại cho các cụ nên hãy cố gắng làm thật tốt nha.',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q07',
          number: 1,
          prompt: '【メモ{確認|かくにん}】Bグループが{作|つく}るものと{材料|ざいりょう}の{組|く}み{合|あ}わせはどれですか。',
          translationVi: '[Kiểm tra ghi chú ①] Đồ vật và nguyên liệu của nhóm B là cặp nào?',
          correctKey: '2',
          grammarPoint: 'Ghi chú cặp [Nguyên liệu + Sản phẩm] cho cả 4 nhóm A〜D',
          explanationVi:
            'Theo bài hướng dẫn ở Track B39: Aグループ = 新聞紙・バッグ; Bグループ = 広告の紙・かご; Cグループ = 古い布・布ぞうり; Dグループ = 葉書・なべ敷き. Vậy nhóm B là phương án 2.',
          options: [
            {
              key: '1',
              text: '{新聞紙|しんぶんし}・バッグ',
              meaningVi: 'Giấy báo · Túi đi chợ',
              noteVi: 'Sai — Đây là của Aグループ.',
            },
            {
              key: '2',
              text: '{広告|こうこく}・かご',
              meaningVi: 'Giấy quảng cáo · Giỏ đựng đồ',
              noteVi: 'Đúng — Bグループ làm giỏ đựng điều khiển/hoa quả từ giấy quảng cáo.',
            },
            {
              key: '3',
              text: '{古|ふる}い{布|ぬの}・{布|ぬの}ぞうり',
              meaningVi: 'Vải cũ · Dép vải',
              noteVi: 'Sai — Đây là của Cグループ.',
            },
            {
              key: '4',
              text: '{葉書|はがき}・なべ{敷|し}き',
              meaningVi: 'Bưu thiếp · Miếng lót nồi',
              noteVi: 'Sai — Đây là của Dグループ.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 7: 練習 2 (1) · ② 会話・質問 (B40)
    // =========================================================================
    {
      id: 'skc-u06-t07',
      badge: '2 · 練習 2 (1) ②',
      titleVi: 'Tập huấn tình nguyện viên — Phần 2: Hội thoại & 2 câu hỏi',
      audioSrc: '/audio/choukai/cd2/Track40.mp3',
      trackLabel: 'CD2 · B40',
      skillTipVi:
        'Đối chiếu ghi chú từ Track B39:\n• A: 新聞紙・バッグ | B: 広告・かご | C: 古い布・布ぞうり | D: 葉書・なべ敷き\nNgười nam nhắc 「スーパー・レジ袋断ってる」 và chốt 「新聞紙ならいくらでもある」 → Aグループ (chú ý bẫy nhắc đến 「葉書」 nhưng là để chê khó gom!). Người nữ ban đầu chọn C (部屋で履ける・古い服), nhưng nghe nói khó làm & tốn sức nên đổi sang 「お菓子やみかんを入れておく」 → giỏ đựng đồ (Bグループ).',
      spokenNotes: [
        {
          expression: 'レジ袋を断る（れじぶくろをことわる）',
          meaningVi: 'Từ chối nhận túi nilon ở quầy thu ngân (dùng túi đi chợ riêng)',
        },
        {
          expression: 'いくらでもある',
          meaningVi: 'Có bao nhiêu cũng có, có rất nhiều (giấy báo ở nhà sẵn đầy)',
        },
      ],
      script: [
        {
          id: 'skc-u06-t07-s1',
          speaker: 'M',
          jp: '{僕|ぼく}、これにしよう。うちのおばあちゃんにも{作|つく}ってあげようかな。スーパーに{行|い}っても、レジ{袋|ぶくろ}{断|ことわ}ってるみたいだから。',
          vi: 'Tớ chọn cái này. Chắc làm tặng cả bà tớ nữa. Tại bà đi siêu thị cũng hay từ chối lấy túi nilon mà.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t07-s2',
          speaker: 'F2',
          jp: 'わたしはこれ。{部屋|へや}で{履|は}けるし、お{年寄|としよ}りは{古|ふる}い{服|ふく}、{捨|す}てられない{人|ひと}{多|おお}いでしょ？ きっと{喜|よろこ}ばれると{思|おも}う。',
          vi: 'Tớ chọn cái này. Đi trong phòng được, mà các cụ nhiều người không nỡ vứt quần áo cũ đúng không? Chắc chắn các cụ sẽ thích.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t07-s3',
          speaker: 'M',
          jp: 'でも、{作|つく}り{方|かた}が{難|むずか}しそうだよ。{履|は}くには、2つ{作|つく}らないといけないし。',
          vi: 'Nhưng trông cách làm có vẻ khó đấy. Muốn mang thì phải làm tới 2 chiếc nữa.',
        },
        {
          id: 'skc-u06-t07-s4',
          speaker: 'F2',
          jp: 'あ、そうか。{結構|けっこう}{力|ちから}が{要|い}りそうだしね。じゃ、お{菓子|かし}やみかんを{入|い}れておくのに{喜|よろこ}ばれそうだから、これにしようかな。',
          vi: 'À, đúng nhỉ. Trông cũng có vẻ tốn khá nhiều sức nữa. Vậy cái này chắc các cụ sẽ thích để đựng bánh kẹo hay quýt, tớ chọn cái này vậy.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t07-s5',
          speaker: 'M',
          jp: '{僕|ぼく}はやっぱりこれ。{葉書|はがき}は{集|あつ}めるのが{大変|たいへん}そうだけど、{新聞紙|しんぶんし}ならいくらでもあるからね。',
          vi: 'Tớ thì vẫn là cái này thôi. Bưu thiếp thì có vẻ khó gom, chứ giấy báo thì có bao nhiêu cũng có mà.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t07-s6',
          speaker: 'Q',
          jp: '{質問|しつもん}1 {男|おとこ}の{人|ひと}はどのグループに{入|はい}りますか。',
          vi: 'Câu hỏi 1: Người con trai sẽ vào nhóm nào?',
        },
        {
          id: 'skc-u06-t07-s7',
          speaker: 'Q',
          jp: '{質問|しつもん}2 {女|おんな}の{人|ひと}はどのグループに{入|はい}りますか。',
          vi: 'Câu hỏi 2: Người con gái sẽ vào nhóm nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q08',
          number: 1,
          prompt: '【{質問|しつもん}1】{男|おとこ}の{人|ひと}はどのグループに{入|はい}りますか。',
          translationVi: '[Câu hỏi 1] Người con trai sẽ vào nhóm nào?',
          correctKey: '1',
          grammarPoint: 'Từ khóa: レジ袋を断る (túi đi chợ) + 新聞紙 → Aグループ',
          explanationVi:
            'Người nam muốn làm túi đi chợ cho bà (vì bà không lấy túi nilon siêu thị) và khẳng định lại ở cuối 「新聞紙ならいくらでもあるからね」 → nhóm làm túi đi chợ từ giấy báo là Aグループ (đáp án 1).',
          options: [
            {
              key: '1',
              text: 'Aグループ',
              meaningVi: 'Nhóm A (giấy báo · túi đi chợ)',
              noteVi: 'Đúng — Khớp với túi đi siêu thị và nguyên liệu giấy báo (新聞紙).',
            },
            {
              key: '2',
              text: 'Bグループ',
              meaningVi: 'Nhóm B (giấy quảng cáo · giỏ)',
              noteVi: 'Sai — Đây là nhóm người nữ chọn.',
            },
            {
              key: '3',
              text: 'Cグループ',
              meaningVi: 'Nhóm C (vải cũ · dép vải)',
              noteVi: 'Sai — Người nam còn chê dép vải khó làm và phải làm 2 chiếc.',
            },
            {
              key: '4',
              text: 'Dグループ',
              meaningVi: 'Nhóm D (bưu thiếp · miếng lót nồi)',
              noteVi: 'Sai — Người nam nói bưu thiếp khó gom (集めるのが大変そう).',
            },
          ],
        },
        {
          id: 'skc-u06-q09',
          number: 2,
          prompt: '【{質問|しつもん}2】{女|おんな}の{人|ひと}はどのグループに{入|はい}りますか。',
          translationVi: '[Câu hỏi 2] Người con gái sẽ vào nhóm nào?',
          correctKey: '2',
          grammarPoint: 'Đổi ý: 布ぞうり (C) bị chê khó → お菓子やみかんを入れておく (かご = B)',
          explanationVi:
            'Ban đầu người nữ định chọn dép vải (Cグループ), nhưng thấy tốn sức nên đổi sang đồ đựng bánh kẹo và quýt (「お菓子やみかんを入れておく」) — tương ứng với chiếc giỏ đựng đồ/hoa quả ở Bグループ (đáp án 2).',
          options: [
            {
              key: '1',
              text: 'Aグループ',
              meaningVi: 'Nhóm A (giấy báo · túi đi chợ)',
              noteVi: 'Sai — Đây là nhóm của người nam.',
            },
            {
              key: '2',
              text: 'Bグループ',
              meaningVi: 'Nhóm B (giấy quảng cáo · giỏ)',
              noteVi: 'Đúng — Giỏ dùng để đựng hoa quả/bánh kẹo (お菓子やみかんを入れておく).',
            },
            {
              key: '3',
              text: 'Cグループ',
              meaningVi: 'Nhóm C (vải cũ · dép vải)',
              noteVi: 'Sai — Bẫy ban đầu; cô đã bỏ ý định vì tốn sức và phải làm 2 chiếc.',
            },
            {
              key: '4',
              text: 'Dグループ',
              meaningVi: 'Nhóm D (bưu thiếp · miếng lót nồi)',
              noteVi: 'Sai — Không được người nữ lựa chọn.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 8: 練習 2 (2) · ① 説明 (B41)
    // =========================================================================
    {
      id: 'skc-u06-t08',
      badge: '2 · 練習 2 (2) ①',
      titleVi: 'Lễ hội quê hương — Phần 1: Ghi chú 4 khu vực (A〜D会場)',
      audioSrc: '/audio/choukai/cd2/Track41.mp3',
      trackLabel: 'CD2 · B41',
      skillTipVi:
        'Bài này không có khung từ gợi ý, bạn phải tự nghe và ghi chú từ khóa cho 4 khu vực:\n• A会場: 野菜・果物・花の販売 (bán rau, hoa quả, hoa tươi)\n• B会場: もちつき (giã bánh giầy mochi và ăn tại chỗ)\n• C会場: 伝統的な遊びの体験・ゲーム大会・親子参加 (trò chơi truyền thống, thi game cho bố mẹ & con)\n• D会場: 人形作りの見学と指導 (xem và học làm búp bê)',
      spokenNotes: [
        {
          expression: 'ようこそおいでくださいました',
          meaningVi: 'Nhiệt liệt chào mừng quý khách đã đến tham dự (kính ngữ trang trọng)',
        },
        {
          expression: '今朝取れたばかり（けさとれたばかり）',
          meaningVi: 'Vừa mới thu hoạch sáng nay (rất tươi)',
        },
        {
          expression: 'もちつき',
          meaningVi: 'Giã bánh giầy Nhật (mochi)',
        },
      ],
      script: [
        {
          id: 'skc-u06-t08-s1',
          speaker: 'N',
          jp: 'ふるさと{祭|まつ}りの{会場|かいじょう}でアナウンスをしています。',
          vi: 'Có thông báo qua loa tại địa điểm tổ chức Lễ hội Quê hương.',
        },
        {
          id: 'skc-u06-t08-s2',
          speaker: 'M1',
          jp: '{本日|ほんじつ}はふるさと{祭|まつ}りにようこそおいでくださいました。えー、{広場|ひろば}の{周|まわ}りの4つの{会場|かいじょう}で、それぞれ{楽|たの}しいイベントを{行|おこな}っております。',
          vi: 'Chào mừng quý vị đã đến với Lễ hội Quê hương ngày hôm nay. Tại 4 khu vực xung quanh quảng trường, chúng tôi đang tổ chức các sự kiện thú vị riêng biệt.',
        },
        {
          id: 'skc-u06-t08-s3',
          speaker: 'M1',
          jp: 'A{会場|かいじょう}では{今朝|けさ}{取|と}れたばかりの{野菜|やさい}や{果物|くだもの}、そして{花|はな}などを{販売|はんばい}しております。',
          vi: 'Tại khu vực A, chúng tôi bán các loại rau củ, hoa quả vừa thu hoạch sáng nay cùng với hoa tươi.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t08-s4',
          speaker: 'M1',
          jp: 'B{会場|かいじょう}ではもちつきを{行|おこな}います。できあがったおもちはその{場|ば}で{召|め}し{上|あ}がっていただけます。',
          vi: 'Tại khu vực B sẽ diễn ra hoạt động giã bánh mochi. Quý vị có thể thưởng thức bánh mochi vừa làm xong ngay tại chỗ.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t08-s5',
          speaker: 'M1',
          jp: 'C{会場|かいじょう}はこの{地方|ちほう}の{伝統的|でんとうてき}な{遊|あそ}びの{体験|たいけん}と、ゲーム{大会|たいかい}を{行|おこな}います。{親子|おやこ}でご{一緒|いっしょ}にご{参加|さんか}ください。',
          vi: 'Khu vực C tổ chức trải nghiệm trò chơi dân gian của địa phương và cuộc thi trò chơi. Kính mời bố mẹ và các bé cùng tham gia.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t08-s6',
          speaker: 'M1',
          jp: 'そして、D{会場|かいじょう}では{人形作|にんぎょうづく}りを{見|み}ていただけます。また、{作|つく}り{方|かた}の{指導|しどう}もいたしますので、{皆様|みなさま}どうぞおいでください。',
          vi: 'Và tại khu vực D, quý vị có thể xem quy trình làm búp bê. Chúng tôi cũng có hướng dẫn cách làm nên kính mời mọi người ghé qua.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u06-q10',
          number: 1,
          prompt: '【メモ{確認|かくにん}】C{会場|かいじょう}で{行|おこな}われるイベントはどれですか。',
          translationVi: '[Kiểm tra ghi chú ①] Sự kiện nào được tổ chức tại khu vực C?',
          correctKey: '3',
          grammarPoint: 'Tự ghi chú nội dung 4 khu vực A〜D trước khi nghe Track B42',
          explanationVi:
            'Theo thông báo ở Track B41: A会場 = bán rau, hoa quả, hoa; B会場 = giã bánh mochi; C会場 = trải nghiệm trò chơi truyền thống & thi game cho phụ huynh và trẻ em; D会場 = xem & học làm búp bê. Đáp án đúng là 3.',
          options: [
            {
              key: '1',
              text: '{野菜|やさい}や{果物|くだもの}、{花|はな}の{販売|はんばい}',
              meaningVi: 'Bán rau củ, hoa quả và hoa tươi',
              noteVi: 'Sai — Đây là hoạt động ở A会場.',
            },
            {
              key: '2',
              text: 'もちつき',
              meaningVi: 'Giã bánh mochi',
              noteVi: 'Sai — Đây là hoạt động ở B会場.',
            },
            {
              key: '3',
              text: '{遊|あそ}びの{体験|たいけん}、ゲーム{大会|たいかい}（{親子|おやこ}で{参加|さんか}）',
              meaningVi: 'Trải nghiệm trò chơi truyền thống, thi game (bố mẹ & con cùng tham gia)',
              noteVi: 'Đúng — Chính xác là sự kiện tại C会場.',
            },
            {
              key: '4',
              text: '{人形作|にんぎょうづく}りの{見学|けんがく}と{作|つく}り{方|かた}の{指導|しどう}',
              meaningVi: 'Xem làm búp bê và hướng dẫn cách làm',
              noteVi: 'Sai — Đây là hoạt động ở D会場.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 9: 練習 2 (2) · ② 会話・質問 (B42)
    // =========================================================================
    {
      id: 'skc-u06-t09',
      badge: '2 · 練習 2 (2) ②',
      titleVi: 'Lễ hội quê hương — Phần 2: Hội thoại & 2 câu hỏi',
      audioSrc: '/audio/choukai/cd2/Track42.mp3',
      trackLabel: 'CD2 · B42',
      skillTipVi:
        'Đối chiếu ghi chú từ Track B41:\n• A: 野菜・果物・花 | B: もちつき | C: 遊び・ゲーム(親子) | D: 人形作り\nChú ý câu hỏi hỏi 「最初に」 (ĐẦU TIÊN đi khu vực nào)! Người vợ nói 「先に人形を作るところを見てから、花とか野菜を見てきたい」 → xem làm búp bê TRƯỚC (D会場), rồi mới sang A会場! Còn người chồng từ chối もちつき (B) và chọn 「子供と一緒に参加できるもの・昔の遊び」 → C会場.',
      spokenNotes: [
        {
          expression: 'せっかくの機会だから',
          meaningVi: 'Vì hiếm khi mới có dịp / đã mất công có cơ hội này rồi',
        },
        {
          expression: 'いったん別れて（いったんわかれて）',
          meaningVi: 'Tạm tách nhau ra một lát (rồi lát gặp lại)',
        },
      ],
      script: [
        {
          id: 'skc-u06-t09-s1',
          speaker: 'F',
          jp: 'どの{会場|かいじょう}もみんな{面白|おもしろ}そうね。でも、この{子|こ}が{楽|たの}しめるところというとやっぱり{食|た}べるところかしらね。おもちつきなんかどう？',
          vi: 'Khu nào trông cũng thú vị cả nhỉ. Nhưng chỗ mà con mình thích được thì chắc là chỗ có đồ ăn rồi. Giã bánh mochi thì sao anh?',
          isTrap: true,
        },
        {
          id: 'skc-u06-t09-s2',
          speaker: 'M2',
          jp: 'もちつきは{学校|がっこう}でもする{機会|きかい}があるんじゃない？ せっかくの{機会|きかい}だから、{子供|こども}と{一緒|いっしょ}に{参加|さんか}できるものにしたいな。{昔|むかし}の{遊|あそ}びなんか、{懐|なつ}かしいし。',
          vi: 'Giã bánh mochi ở trường con cũng có dịp làm rồi mà? Đã hiếm khi có dịp, anh muốn chọn cái gì bố con cùng tham gia được cơ. Mấy trò chơi ngày xưa nghe cũng hoài niệm nữa.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t09-s3',
          speaker: 'F',
          jp: 'そう。わたしは{先|さき}に{人形|にんぎょう}を{作|つく}るところを{見|み}てから、{花|はな}とか{野菜|やさい}を{見|み}てきたいんだけど、いい？ {今晩|こんばん}のおかずも{探|さが}せそうだし。',
          vi: 'Thế à. Em muốn đi xem chỗ làm búp bê trước, rồi sau đó ghé xem hoa với rau củ, được không anh? Có vẻ tìm được đồ nấu món ăn tối nay luôn ấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t09-s4',
          speaker: 'M2',
          jp: 'わかった。じゃ、ここでいったん{別|わか}れて{後|あと}で{広場|ひろば}で{会|あ}おう。',
          vi: 'Anh hiểu rồi. Vậy ở đây tạm chia nhau ra, lát nữa gặp lại ở quảng trường nhé.',
        },
        {
          id: 'skc-u06-t09-s5',
          speaker: 'Q',
          jp: '{質問|しつもん}1 {女|おんな}の{人|ひと}は{最初|さいしょ}にどの{会場|かいじょう}へ{行|い}きますか。',
          vi: 'Câu hỏi 1: Người vợ đầu tiên sẽ đi đến khu vực nào?',
        },
        {
          id: 'skc-u06-t09-s6',
          speaker: 'Q',
          jp: '{質問|しつもん}2 {男|おとこ}の{人|ひと}は{最初|さいしょ}にどの{会場|かいじょう}へ{行|い}きますか。',
          vi: 'Câu hỏi 2: Người chồng đầu tiên sẽ đi đến khu vực nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q11',
          number: 1,
          prompt: '【{質問|しつもん}1】{女|おんな}の{人|ひと}は{最初|さいしょ}にどの{会場|かいじょう}へ{行|い}きますか。',
          translationVi: '[Câu hỏi 1] Người vợ đầu tiên sẽ đi đến khu vực nào?',
          correctKey: '4',
          grammarPoint: 'Trình tự hành động: 先に人形を作るところを見てから (D) → 花とか野菜 (A)',
          explanationVi:
            'Người vợ nói rõ 「先に人形を作るところを見てから、花とか野菜を見てきたい」 (xem chỗ làm búp bê trước rồi mới đi xem hoa và rau). Do đó khu vực cô đến ĐẦU TIÊN là D会場 (đáp án 4).',
          options: [
            {
              key: '1',
              text: 'A{会場|かいじょう}',
              meaningVi: 'Khu vực A (bán rau, hoa quả, hoa)',
              noteVi: 'Sai — Đây là nơi người vợ đi SAU khi xem làm búp bê.',
            },
            {
              key: '2',
              text: 'B{会場|かいじょう}',
              meaningVi: 'Khu vực B (giã bánh mochi)',
              noteVi: 'Sai — Chỉ gợi ý ban đầu cho con nhưng chồng không đồng ý.',
            },
            {
              key: '3',
              text: 'C{会場|かいじょう}',
              meaningVi: 'Khu vực C (trò chơi truyền thống & thi game)',
              noteVi: 'Sai — Đây là khu vực người chồng đưa con đi.',
            },
            {
              key: '4',
              text: 'D{会場|かいじょう}',
              meaningVi: 'Khu vực D (xem & học làm búp bê)',
              noteVi: 'Đúng — Cô đi xem làm búp bê trước (先に人形を作るところを見てから).',
            },
          ],
        },
        {
          id: 'skc-u06-q12',
          number: 2,
          prompt: '【{質問|しつもん}2】{男|おとこ}の{人|ひと}は{最初|さいしょ}にどの{会場|かいじょう}へ{行|い}きますか。',
          translationVi: '[Câu hỏi 2] Người chồng đầu tiên sẽ đi đến khu vực nào?',
          correctKey: '3',
          grammarPoint: 'Từ khóa: 子供と一緒に参加できるもの・昔の遊び → C会場',
          explanationVi:
            'Người chồng từ chối giã bánh mochi (B) và nói muốn tham gia hoạt động cùng con, đặc biệt là trò chơi ngày xưa (「子供と一緒に参加できるものにしたいな。昔の遊びなんか、懐かしいし」) → C会場 (đáp án 3).',
          options: [
            {
              key: '1',
              text: 'A{会場|かいじょう}',
              meaningVi: 'Khu vực A (bán rau, hoa quả, hoa)',
              noteVi: 'Sai — Người vợ mới định ghé khu vực A.',
            },
            {
              key: '2',
              text: 'B{会場|かいじょう}',
              meaningVi: 'Khu vực B (giã bánh mochi)',
              noteVi: 'Sai — Người chồng bảo giã bánh mochi ở trường cũng có dịp làm rồi.',
            },
            {
              key: '3',
              text: 'C{会場|かいじょう}',
              meaningVi: 'Khu vực C (trò chơi truyền thống & thi game)',
              noteVi: 'Đúng — Trải nghiệm trò chơi dân gian cùng con (親子で参加・昔の遊び).',
            },
            {
              key: '4',
              text: 'D{会場|かいじょう}',
              meaningVi: 'Khu vực D (xem & học làm búp bê)',
              noteVi: 'Sai — Đây là khu vực người vợ đến đầu tiên.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 10: 確認問題 (1) (B43)
    // =========================================================================
    {
      id: 'skc-u06-t10',
      badge: '確認問題 (1)',
      titleVi: 'Bàn kế hoạch đi leo núi cùng 3 người bạn (Chuẩn JLPT 5-1)',
      audioSrc: '/audio/choukai/cd2/Track43.mp3',
      trackLabel: 'CD2 · B43',
      skillTipVi:
        'Bài chuẩn đề thi thật JLPT Mondai 5 dạng 1 (nghe trọn 1 track không chia nhỏ). Cẩn thận bẫy đổi chủ thể phát ngôn! Người nói 「乗り換えもないし楽」「ベッドみたいに倒せる」 là 男1 (không phải người nữ!). Người nữ ban đầu còn phân vân không ngủ được trên xe buýt, chỉ đến khi 男2 đề xuất ngủ lều (テント) thì cô mới hoảng hốt 「それだけは勘弁してよ」 rồi mới đồng ý đi xe buýt đêm!',
      spokenNotes: [
        {
          expression: '乗り継ぐ（のりつぐ）',
          meaningVi: 'Chuyển chuyến / nối chuyến (tàu sang xe buýt)',
        },
        {
          expression: '夜行バス（やこうばす）',
          meaningVi: 'Xe buýt chạy đêm',
        },
        {
          expression: 'それだけは勘弁してよ（かんべんしてよ）',
          meaningVi: 'Riêng chuyện đó thì xin tha cho tớ đi / tuyệt đối không chịu đâu',
        },
      ],
      script: [
        {
          id: 'skc-u06-t10-s1',
          speaker: 'N',
          jp: '{友達|ともだち}3{人|にん}が{山|やま}へ{行|い}く{相談|そうだん}をしています。',
          vi: 'Ba người bạn đang bàn bạc về chuyến đi leo núi.',
        },
        {
          id: 'skc-u06-t10-s2',
          speaker: 'F',
          jp: '{大空山|おおぞらやま}までは、やっぱり{電車|でんしゃ}とバスを{乗|の}り{継|つ}いで{行|い}くしかないのかな。5{時|じ}の{電車|でんしゃ}で{行|い}けば、{上|うえ}まで{登|のぼ}って{暗|くら}くなる{前|まえ}に{山|やま}を{下|お}りてこられるかしら。',
          vi: 'Đến núi Oozora thì chắc chỉ có cách nối chuyến tàu điện và xe buýt thôi nhỉ. Nếu đi chuyến tàu 5 giờ sáng thì liệu có leo lên đỉnh rồi xuống núi trước khi trời tối được không ta.',
        },
        {
          id: 'skc-u06-t10-s3',
          speaker: 'M1',
          jp: 'じゃ、4{時|じ}{起|お}きか、{大変|たいへん}だね。',
          vi: 'Thế thì phải dậy từ 4 giờ sáng à, vất vả đấy.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t10-s4',
          speaker: 'M2',
          jp: '{夜行|やこう}バスはどう？ {夜行|やこう}バスなら{半分|はんぶん}ぐらいの{値段|ねだん}で{行|い}けるし。',
          vi: 'Đi xe buýt đêm thì sao? Xe buýt đêm thì giá chỉ bằng khoảng một nửa thôi.',
        },
        {
          id: 'skc-u06-t10-s5',
          speaker: 'M1',
          jp: '{夜行|やこう}バスか。{乗|の}り{換|か}えもないし{楽|らく}かもね。',
          vi: 'Xe buýt đêm à. Không phải đổi chuyến nên chắc cũng khỏe đấy nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t10-s6',
          speaker: 'F',
          jp: 'たしかに{安|やす}いのは{魅力|みりょく}だけど、バスの{中|なか}で{眠|ねむ}れるかしら。',
          vi: 'Đúng là rẻ thì hấp dẫn thật, nhưng không biết có ngủ được trên xe buýt không nữa.',
        },
        {
          id: 'skc-u06-t10-s7',
          speaker: 'M1',
          jp: '{大丈夫|だいじょうぶ}だよ。{最近|さいきん}のバスはシートも{広|ひろ}くて、ベッドみたいに{倒|たお}せるんだって。',
          vi: 'Không sao đâu. Nghe nói xe buýt dạo này ghế rộng lắm, ngả ra được như cái giường ấy.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t10-s8',
          speaker: 'M2',
          jp: '{前|まえ}の{日|ひ}にぐっすり{寝|ね}たかったら、{前日|ぜんじつ}どこかに{宿|やど}を{取|と}るか。でも、もう{予約|よやく}はいっぱいだろうから、テントかなあ。',
          vi: 'Nếu muốn ngủ ngon từ hôm trước thì đặt nhà nghỉ đâu đó trước một ngày vậy. Cơ mà chắc giờ hết phòng rồi, hay ngủ lều nhỉ.',
        },
        {
          id: 'skc-u06-t10-s9',
          speaker: 'F',
          jp: 'え？ テントに{泊|と}まるの？ それだけは{勘弁|かんべん}してよ。',
          vi: 'Hả? Ngủ lều á? Riêng chuyện đó thì xin tha cho tớ đi!',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t10-s10',
          speaker: 'M1',
          jp: 'そうだよな。じゃ、やっぱり、{夜行|やこう}しかないでしょ。',
          vi: 'Đúng đấy. Vậy thì chỉ còn cách đi xe đêm thôi chứ sao.',
        },
        {
          id: 'skc-u06-t10-s11',
          speaker: 'M2',
          jp: '{荷物|にもつ}{増|ふ}えちゃうしな。',
          vi: 'Với lại mang lều thì hành lý cũng tăng thêm nữa.',
        },
        {
          id: 'skc-u06-t10-s12',
          speaker: 'F',
          jp: 'わかった。バスにしよう。',
          vi: 'Tớ hiểu rồi. Vậy đi xe buýt nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t10-s13',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}が{夜行|やこう}バスで{行|い}きたいと{思|おも}った{理由|りゆう}は{何|なん}ですか。',
          vi: 'Lý do người con gái quyết định muốn đi bằng xe buýt đêm là gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q13',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}が{夜行|やこう}バスで{行|い}きたいと{思|おも}った{理由|りゆう}は{何|なん}ですか。',
          translationVi: 'Lý do người con gái quyết định muốn đi bằng xe buýt đêm là gì?',
          correctKey: '4',
          grammarPoint: 'Phân biệt đúng phát ngôn của 女 vs 男1: それだけは勘弁してよ → テントに泊まりたくない',
          explanationVi:
            'Người nữ ban đầu vẫn băn khoăn việc ngủ trên xe buýt. Chỉ khi 男2 gợi ý ngủ lều (テント), cô phản đối gay gắt 「テントに泊まるの？ それだけは勘弁してよ」 rồi chấp nhận đi xe buýt đêm (「わかった。バスにしよう」). Do đó lý do trực tiếp là vì không muốn ngủ lều (đáp án 4).',
          options: [
            {
              key: '1',
              text: '{乗|の}り{換|か}えがないから',
              meaningVi: 'Vì không phải chuyển chuyến',
              noteVi: 'Sai — Đây là nhận xét của 男1, không phải lý do của người nữ.',
            },
            {
              key: '2',
              text: '4{時|じ}に{起|お}きられないから',
              meaningVi: 'Vì không thể dậy lúc 4 giờ',
              noteVi: 'Sai — Chính người nữ là người đề xuất đi chuyến tàu 5 giờ, còn 男1 mới kêu dậy 4 giờ vất vả.',
            },
            {
              key: '3',
              text: 'リラックスできるから',
              meaningVi: 'Vì có thể thư giãn thoải mái',
              noteVi: 'Sai — Người nữ ngược lại còn lo không ngủ được trên xe buýt.',
            },
            {
              key: '4',
              text: 'テントに{泊|と}まりたくないから',
              meaningVi: 'Vì không muốn ngủ lều',
              noteVi: 'Đúng — Ngay sau khi phản đối việc ngủ lều (それだけは勘弁してよ), cô đồng ý đi xe buýt đêm.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 11: 確認問題 (2) (B44)
    // =========================================================================
    {
      id: 'skc-u06-t11',
      badge: '確認問題 (2)',
      titleVi: 'Chọn quà Ngày của Mẹ tại trung tâm thương mại (Chuẩn JLPT 5-2)',
      audioSrc: '/audio/choukai/cd2/Track44.mp3',
      trackLabel: 'CD2 · B44',
      skillTipVi:
        'Bài chuẩn đề thi thật JLPT Mondai 5 dạng 2 (trọn 1 track dài gồm lời giới thiệu + hội thoại + 2 câu hỏi). Hãy vừa nghe vừa ghi chú 4 set:\n1. ありがとうセット: 赤いカーネーション + クッキー\n2. しあわせセット: お菓子2種類 + 紅茶\n3. ふんわりセット: タオル + エプロン (台所仕事)\n4. うきうきセット: スカーフ + 日傘 (外出・おしゃれ)\nCẩn thận bẫy ở cả 2 người: Nữ thích đồ ngọt nhưng loại hoa (vì mẹ ngại tưới nước) → chọn 2 (không phải 1). Nam ban đầu chọn đồ nấu ăn (3) nhưng bị nữ gợi ý mẹ sành điệu & hay ra ngoài vẽ tranh → đổi sang 4!',
      spokenNotes: [
        {
          expression: '〜を添える（そえる）',
          meaningVi: 'Kèm theo, điểm thêm (hoa cẩm chướng kèm bánh quy)',
        },
        {
          expression: 'めんどくさがる',
          meaningVi: 'Tỏ ra ngại / phiền phức (đuôi 〜がる diễn tả cảm giác của người thứ ba)',
        },
        {
          expression: '日傘（ひがさ）',
          meaningVi: 'Ô/dù che nắng',
        },
      ],
      script: [
        {
          id: 'skc-u06-t11-s1',
          speaker: 'N',
          jp: 'デパートで{店員|てんいん}が{話|はな}しています。',
          vi: 'Nhân viên đang giới thiệu sản phẩm tại trung tâm thương mại.',
        },
        {
          id: 'skc-u06-t11-s2',
          speaker: 'F1',
          jp: '{母|はは}の{日|ひ}のプレゼントですか。それなら、こちらにぴったりのセットが4{種類|しゅるい}ございます。',
          vi: 'Quý khách tìm quà Ngày của Mẹ phải không ạ? Nếu vậy thì ở đây có 4 set quà rất phù hợp.',
        },
        {
          id: 'skc-u06-t11-s3',
          speaker: 'F1',
          jp: '{一番|いちばん}{人気|にんき}が{高|たか}いのが、この「ありがとうセット」で、{母|はは}の{日|ひ}の{花|はな}、{赤|あか}いカーネーションにクッキーを{添|そ}えたセットでございます。',
          vi: 'Được ưa chuộng nhất là "Set Arigatou", gồm hoa cẩm chướng đỏ biểu tượng Ngày của Mẹ kèm theo bánh quy ạ.',
        },
        {
          id: 'skc-u06-t11-s4',
          speaker: 'F1',
          jp: '{次|つぎ}に、こちらの「しあわせセット」は、お{菓子|かし}2{種類|しゅるい}と{紅茶|こうちゃ}のセットで、お{好|す}きなお{菓子|かし}が{選|えら}べます。',
          vi: 'Tiếp theo, "Set Shiawase" là bộ gồm 2 loại bánh ngọt và trà đen, quý khách có thể tự chọn loại bánh yêu thích.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t11-s5',
          speaker: 'F1',
          jp: 'それから、こちらの「ふんわりセット」は、{柔|やわ}らかいタオルとエプロンのセットです。{台所仕事|だいどころしごと}が{多|おお}いお{母様|かあさま}に{喜|よろこ}ばれます。',
          vi: 'Tiếp nữa, "Set Funwari" là bộ khăn mềm và tạp dề. Các bà mẹ hay làm bếp sẽ rất thích set này.',
        },
        {
          id: 'skc-u06-t11-s6',
          speaker: 'F1',
          jp: '{最後|さいご}は「うきうきセット」ですが、おしゃれなスカーフと{日傘|ひがさ}のセットです。スカーフと{日傘|ひがさ}の{柄|がら}が{合|あ}っていて、{外出|がいしゅつ}の{多|おお}いおしゃれなお{母様|かあさま}にぴったりのセットです。',
          vi: 'Cuối cùng là "Set Ukiuki", bộ khăn choàng thời trang và ô che nắng. Họa tiết của khăn và ô rất hợp nhau, cực kỳ hợp với các bà mẹ sành điệu và hay ra ngoài ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t11-s7',
          speaker: 'F2',
          jp: 'うちのお{母|かあ}さん、{甘|あま}いもの{好|す}きだから、これにしようかな。',
          vi: 'Mẹ tớ thích đồ ngọt, nên chắc tớ chọn set này nhỉ.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t11-s8',
          speaker: 'M',
          jp: 'え？ お{花|はな}はいいの？',
          vi: 'Ủa? Cậu không chọn set có hoa à?',
        },
        {
          id: 'skc-u06-t11-s9',
          speaker: 'F2',
          jp: 'うん。{水|みず}やったりするの、めんどくさがるんだ。',
          vi: 'Ừ. Mẹ tớ ngại mấy chuyện tưới nước chăm hoa lắm.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t11-s10',
          speaker: 'M',
          jp: 'ふーん。{僕|ぼく}は、{料理|りょうり}のときに{使|つか}ってもらえるものにしようかな。',
          vi: 'Ừm. Tớ thì chắc chọn thứ dùng được lúc nấu ăn nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u06-t11-s11',
          speaker: 'F2',
          jp: 'でも、つよし{君|くん}のお{母|かあ}さん、おしゃれだから、これもいいんじゃない？',
          vi: 'Nhưng mẹ cậu sành điệu lắm mà, set này cũng hợp đấy chứ?',
        },
        {
          id: 'skc-u06-t11-s12',
          speaker: 'M',
          jp: 'ああ、そういえば、{最近|さいきん}は{絵|え}を{習|なら}い{始|はじ}めて{外|そと}に{出|で}ることも{増|ふ}えたしね。じゃ、これにしよう。',
          vi: 'À, nhắc mới nhớ, dạo này mẹ tớ bắt đầu học vẽ nên cũng hay ra ngoài hơn nữa. Vậy tớ chọn set này nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u06-t11-s13',
          speaker: 'Q',
          jp: '{質問|しつもん}1 {女|おんな}の{人|ひと}はどのセットを{選|えら}びますか。',
          vi: 'Câu hỏi 1: Người con gái chọn set nào?',
        },
        {
          id: 'skc-u06-t11-s14',
          speaker: 'Q',
          jp: '{質問|しつもん}2 {男|おとこ}の{人|ひと}はどのセットを{選|えら}びますか。',
          vi: 'Câu hỏi 2: Người con trai chọn set nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u06-q14',
          number: 1,
          prompt: '【{質問|しつもん}1】{女|おんな}の{人|ひと}はどのセットを{選|えら}びますか。',
          translationVi: '[Câu hỏi 1] Người con gái chọn set nào?',
          correctKey: '2',
          grammarPoint: 'Loại hoa (水やりめんどくさがる) + thích đồ ngọt (甘いもの好き) → しあわせセット',
          explanationVi:
            'Người nữ chọn quà vì mẹ thích đồ ngọt (甘いもの好き), nhưng khi bạn nam hỏi 「お花はいいの？」 thì cô xác nhận không chọn hoa vì mẹ ngại tưới nước. Do đó loại ありがとうセット (có hoa + bánh quy) và chọn しあわせセット (2 loại bánh ngọt + trà đen, đáp án 2).',
          options: [
            {
              key: '1',
              text: 'ありがとうセット',
              meaningVi: 'Set Arigatou (hoa cẩm chướng đỏ + bánh quy)',
              noteVi: 'Sai — Có hoa nên bị loại vì mẹ cô ngại tưới nước.',
            },
            {
              key: '2',
              text: 'しあわせセット',
              meaningVi: 'Set Shiawase (2 loại bánh ngọt + trà đen)',
              noteVi: 'Đúng — Không có hoa và hợp với sở thích đồ ngọt của mẹ cô.',
            },
            {
              key: '3',
              text: 'ふんわりセット',
              meaningVi: 'Set Funwari (khăn mềm + tạp dề)',
              noteVi: 'Sai — Không liên quan đến đồ ngọt.',
            },
            {
              key: '4',
              text: 'うきうきセット',
              meaningVi: 'Set Ukiuki (khăn choàng + ô che nắng)',
              noteVi: 'Sai — Đây là set mà người con trai chọn.',
            },
          ],
        },
        {
          id: 'skc-u06-q15',
          number: 2,
          prompt: '【{質問|しつもん}2】{男|おとこ}の{人|ひと}はどのセットを{選|えら}びますか。',
          translationVi: '[Câu hỏi 2] Người con trai chọn set nào?',
          correctKey: '4',
          grammarPoint: 'Bẫy đổi ý: 料理のとき (ふんわり) → おしゃれ + 外に出ることも増えた (うきうき)',
          explanationVi:
            'Ban đầu người nam định chọn đồ dùng khi nấu ăn (ふんわりセット), nhưng sau khi bạn nữ khen mẹ cậu sành điệu và cậu nhớ ra mẹ mới đi học vẽ nên hay ra ngoài hơn (「外に出ることも増えたしね」), cậu đổi sang chọn うきうきセット (khăn choàng + ô che nắng, đáp án 4).',
          options: [
            {
              key: '1',
              text: 'ありがとうセット',
              meaningVi: 'Set Arigatou (hoa cẩm chướng đỏ + bánh quy)',
              noteVi: 'Sai — Không được người nam chọn.',
            },
            {
              key: '2',
              text: 'しあわせセット',
              meaningVi: 'Set Shiawase (2 loại bánh ngọt + trà đen)',
              noteVi: 'Sai — Đây là set người nữ chọn.',
            },
            {
              key: '3',
              text: 'ふんわりセット',
              meaningVi: 'Set Funwari (khăn mềm + tạp dề)',
              noteVi: 'Sai — Bẫy ban đầu (料理のときに使ってもらえるもの); cậu đã đổi ý ở cuối.',
            },
            {
              key: '4',
              text: 'うきうきセット',
              meaningVi: 'Set Ukiuki (khăn choàng + ô che nắng)',
              noteVi: 'Đúng — Phù hợp với mẹ sành điệu (おしゃれ) và hay ra ngoài (外出が多い).',
            },
          ],
        },
      ],
    },
  ],
};
