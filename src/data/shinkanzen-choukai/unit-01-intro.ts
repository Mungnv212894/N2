import type { ListeningUnit } from '../../types/content';

export const shinkanzenChoukaiUnit01Intro: ListeningUnit = {
  id: 'shinkanzen-choukai-u01-intro',
  bookId: 'shinkanzen-choukai',
  kind: 'listening',
  titleJp: '{問題紹介|もんだいしょうかい}（{全|ぜん}5{形式|けいしき}）',
  titleVi: 'Giới thiệu 5 dạng bài nghe JLPT N2 (A01–A06)',
  subtitle: '課題理解・ポイント理解・概要理解・即時応答・統合理解（例題1〜6）',
  sourcePages: 'pp. 2–12',
  tracks: [
    // =========================================================================
    // A01: 1 課題理解 (例題1) — pp. 2–3
    // =========================================================================
    {
      id: 'skc-u01-t01',
      badge: '1 課題理解・例題1',
      titleVi: 'Chuẩn bị cho lễ hội văn hóa ngày mai',
      audioSrc: '/audio/choukai/cd1/Track01.mp3',
      trackLabel: 'CD1 Track 01 (A01)',
      skillTipVi:
        'Dạng「課題理解」(Hiểu nhiệm vụ) yêu cầu nghe các chỉ thị, nhờ vả hoặc lời khuyên trong hội thoại để xác định "từ bây giờ phải làm gì". Cần tách bạch rõ việc ĐÃ LÀM XONG (bẫy loại trừ) với việc CHƯA LÀM / PHẢI LÀM TIẾP, đồng thời chú ý thứ tự ưu tiên nếu câu hỏi có từ まず (trước tiên).',
      spokenNotes: [
        {
          expression: '出さなきゃいけない',
          fullForm: '出さなければいけない',
          meaningVi: 'phải đặt / bày ra (biển chỉ dẫn)',
        },
        {
          expression: 'できてる',
          fullForm: 'できている',
          meaningVi: 'đã xong / đã chuẩn bị xong',
        },
        {
          expression: 'やっときました',
          fullForm: 'やっておきました',
          meaningVi: 'đã làm sẵn trước rồi',
        },
        {
          expression: 'やっちゃいましょうか',
          fullForm: 'やってしまいましょうか',
          meaningVi: 'chúng ta làm cho xong nốt đi nhé',
        },
      ],
      script: [
        {
          id: 'skc-u01-t01-s01',
          speaker: 'N',
          jp: '{市民会館|しみんかいかん}で{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{文化祭|ぶんかさい}の{準備|じゅんび}について{話|はな}しています。{2人|ふたり}はこれから{何|なに}を{準備|じゅんび}しますか。',
          vi: 'Tại hội trường thành phố, một người đàn ông và một người phụ nữ đang nói chuyện về việc chuẩn bị cho lễ hội văn hóa. Từ bây giờ hai người sẽ chuẩn bị những gì?',
        },
        {
          id: 'skc-u01-t01-s02',
          speaker: 'M',
          jp: 'あしたの{文化祭|ぶんかさい}の{準備|じゅんび}、もう{済|す}みましたか。',
          vi: 'Việc chuẩn bị cho lễ hội văn hóa ngày mai đã xong hết chưa ạ?',
        },
        {
          id: 'skc-u01-t01-s03',
          speaker: 'F',
          jp: 'もう{少|すこ}しです。あと、{案内表示|あんないひょうじ}を{出|だ}さなきゃいけないんですけど。',
          vi: 'Sắp xong rồi ạ. Còn phải bày biển chỉ dẫn ra nữa.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t01-s04',
          speaker: 'M',
          jp: '{各部屋|かくへや}のマイクなんかの{用意|ようい}はできてるんですか。',
          vi: 'Những thứ như micro ở các phòng đã chuẩn bị xong cả chưa ạ?',
        },
        {
          id: 'skc-u01-t01-s05',
          speaker: 'F',
          jp: '{大丈夫|だいじょうぶ}です。あ、ただ、{受付|うけつけ}の{机|つくえ}がまだ……。',
          vi: 'Ổn rồi ạ. À, chỉ có cái bàn ở quầy lễ tân là vẫn chưa...',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t01-s06',
          speaker: 'M',
          jp: 'じゃ、それ、{手伝|てつだ}いましょう。',
          vi: 'Vậy để tôi phụ giúp việc đó nhé.',
        },
        {
          id: 'skc-u01-t01-s07',
          speaker: 'F',
          jp: 'すみません、{助|たす}かります。',
          vi: 'Xin lỗi đã làm phiền, có anh giúp đỡ tốt quá.',
        },
        {
          id: 'skc-u01-t01-s08',
          speaker: 'M',
          jp: 'いすはもう{並|なら}べてあるんですか。',
          vi: 'Ghế thì đã xếp sẵn hết chưa ạ?',
        },
        {
          id: 'skc-u01-t01-s09',
          speaker: 'F',
          jp: 'はい。さっき、ごみ{箱|ばこ}を{並|なら}べたときに、{一緒|いっしょ}にやっときました。',
          vi: 'Rồi ạ. Lúc nãy khi xếp thùng rác, tôi đã xếp sẵn ghế luôn cùng lúc rồi.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t01-s10',
          speaker: 'M',
          jp: 'そうですか。じゃ、さっそく{残|のこ}りをやっちゃいましょうか。',
          vi: 'Vậy à. Thế thì chúng ta bắt tay vào làm nốt phần còn lại ngay thôi nhé.',
        },
        {
          id: 'skc-u01-t01-s11',
          speaker: 'F',
          jp: 'はい。',
          vi: 'Vâng ạ.',
        },
        {
          id: 'skc-u01-t01-s12',
          speaker: 'Q',
          jp: '{2人|ふたり}はこれから{何|なに}を{準備|じゅんび}しますか。',
          vi: 'Từ bây giờ hai người sẽ chuẩn bị những gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u01-t01-q01',
          number: 1,
          prompt:
            '{2人|ふたり}はこれから{何|なに}を{準備|じゅんび}しますか。（ア：{案内表示|あんないひょうじ}／イ：マイク／ウ：{机|つくえ}／エ：いす／オ：ごみ{箱|ばこ}）',
          translationVi:
            'Từ bây giờ hai người sẽ chuẩn bị những gì? (ア: Biển chỉ dẫn / イ: Micro / ウ: Bàn / エ: Ghế / オ: Thùng rác)',
          options: [
            {
              key: '1',
              text: 'ア　イ　ウ',
              meaningVi: 'Biển chỉ dẫn, micro, bàn',
              noteVi:
                'Sai vì micro (イ) người nữ đã nói「大丈夫です」(đã chuẩn bị xong rồi).',
            },
            {
              key: '2',
              text: 'ア　ウ　オ',
              meaningVi: 'Biển chỉ dẫn, bàn, thùng rác',
              noteVi:
                'Sai vì thùng rác (オ) người nữ nói「さっき、ごみ箱を並べた」(đã xếp lúc nãy rồi).',
            },
            {
              key: '3',
              text: 'ウ　オ',
              meaningVi: 'Bàn, thùng rác',
              noteVi:
                'Sai vì thiếu biển chỉ dẫn (ア) và thừa thùng rác (オ - đã làm xong).',
            },
            {
              key: '4',
              text: 'ア　ウ',
              meaningVi: 'Biển chỉ dẫn, bàn',
              noteVi:
                'Đúng! Biển chỉ dẫn「出さなきゃいけない」(phải bày ra) và bàn lễ tân「まだ」(vẫn chưa) là 2 thứ cần chuẩn bị.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Người nữ nêu rõ 2 việc còn tồn đọng: biển chỉ dẫn (ア)「出さなきゃいけない」và bàn ở quầy lễ tân (ウ)「まだ……」(vẫn chưa làm). Trong khi đó, micro (イ) đã「大丈夫」, còn thùng rác (オ) và ghế (エ) đã được xếp cùng lúc trước đó (「さっき、ごみ箱を並べたときに、一緒にやっときました」). Do đó đáp án là 4 (ア・ウ).',
          grammarPoint: 'Phân biệt việc đã hoàn thành (〜てある / 〜ときました) và việc còn lại (〜なきゃいけない / まだ)',
        },
      ],
    },

    // =========================================================================
    // A02: 2 ポイント理解 (例題2) — pp. 4–5
    // =========================================================================
    {
      id: 'skc-u01-t02',
      badge: '2 ポイント理解・例題2',
      titleVi: 'Lý do không thể dự tiệc chia tay đồng nghiệp',
      audioSrc: '/audio/choukai/cd1/Track02.mp3',
      trackLabel: 'CD1 Track 02 (A02)',
      skillTipVi:
        'Dạng「ポイント理解」(Hiểu trọng điểm) cho thời gian đọc trước 4 phương án rồi mới nghe. Hãy khoanh vùng thông tin liên quan trực tiếp đến câu hỏi (lý do, mục đích, tâm trạng) và cảnh giác vì lời thoại thường dùng cách diễn đạt khác (paraphrase) với đáp án in trên giấy.',
      spokenNotes: [
        {
          expression: 'すっごく',
          fullForm: 'すごく',
          meaningVi: 'cực kỳ, vô cùng (nhấn mạnh trong văn nói)',
        },
        {
          expression: '行かなきゃいけなくて',
          fullForm: '行かなければいけなくて',
          meaningVi: 'vì phải đi...',
        },
        {
          expression: '人間ドック',
          meaningVi: 'khám sức khỏe tổng quát chuyên sâu',
        },
        {
          expression: '〜もんだから',
          fullForm: '〜ものだから',
          meaningVi: 'tại vì... (nêu lý do mang tính phân trần)',
        },
        {
          expression: 'メールしとくわ',
          fullForm: 'メールしておくわ',
          meaningVi: 'tôi sẽ nhắn email sẵn (xin lỗi cô ấy)',
        },
      ],
      script: [
        {
          id: 'skc-u01-t02-s01',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{電話|でんわ}で{話|はな}しています。{女|おんな}の{人|ひと}はどうして{送別会|そうべつかい}に{行|い}けないと{言|い}っていますか。',
          vi: 'Một người đàn ông và một người phụ nữ đang nói chuyện điện thoại. Người phụ nữ nói tại sao không thể đi dự tiệc chia tay?',
        },
        {
          id: 'skc-u01-t02-s02',
          speaker: 'M',
          jp: 'もしもし、{松本|まつもと}さん？　{渡辺|わたなべ}です。メール{見|み}てくれましたか。{土曜日|どようび}の{古川|ふるかわ}さんの{送別会|そうべつかい}のこと。',
          vi: 'Alo, chị Matsumoto phải không ạ? Tôi là Watanabe đây. Chị đã xem email chưa? Về buổi tiệc chia tay chị Furukawa vào thứ Bảy ấy.',
        },
        {
          id: 'skc-u01-t02-s03',
          speaker: 'F',
          jp: 'え？　ごめん、このところ{子供|こども}のことですっごく{忙|いそが}しくてメール{見|み}られなかったのよ。{土曜日|どようび}ってあさっての？　ずいぶん{急|きゅう}な{日|ひ}になったのね。',
          vi: 'Hả? Xin lỗi nhé, dạo này bận chuyện con cái quá nên tôi chưa xem được email. Thứ Bảy là ngày kia à? Sao lại gấp thế nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t02-s04',
          speaker: 'M',
          jp: 'ええ。{月曜日|げつようび}にはもうマレーシアに{発|た}つんだそうですよ。お{子|こ}さん、ご{病気|びょうき}か{何|なに}かですか。',
          vi: 'Vâng. Nghe nói thứ Hai chị ấy đã lên đường sang Malaysia rồi. Bé nhà chị bị ốm hay sao thế ạ?',
        },
        {
          id: 'skc-u01-t02-s05',
          speaker: 'F',
          jp: 'ええ、でも、それはもう{治|なお}ったからいいんですけどね。{実|じつ}は、その{日|ひ}わたしの{方|ほう}が{病院|びょういん}に{行|い}かなきゃいけなくて……。',
          vi: 'Ừ, nhưng bé khỏi rồi nên không sao nữa. Thật ra hôm đó đến lượt tôi phải đi bệnh viện...',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t02-s06',
          speaker: 'M',
          jp: 'えー！　どこか{悪|わる}いんですか。',
          vi: 'Ối! Chị bị đau ở đâu ạ?',
        },
        {
          id: 'skc-u01-t02-s07',
          speaker: 'F',
          jp: 'いえ、{悪|わる}いところがないか、{人間|にんげん}ドックでまとめて{健康診断|けんこうしんだん}をしてもらおうと{思|おも}ってね。その{日|ひ}やっと{予約|よやく}が{取|と}れたもんだから……。',
          vi: 'Không, tôi định đi kiểm tra sức khỏe tổng quát xem có chỗ nào bất ổn không thôi. Mãi mới đặt được lịch vào đúng hôm đó nên...',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t02-s08',
          speaker: 'M',
          jp: 'そうなんですか。でも、まあ、{健康|けんこう}が{何|なに}より{大切|たいせつ}ですから……。',
          vi: 'Ra vậy ạ. Thôi thì sức khỏe vẫn là quan trọng hơn cả mà...',
        },
        {
          id: 'skc-u01-t02-s09',
          speaker: 'F',
          jp: 'ごめんなさい。{行|い}きたいんだけど。{彼女|かのじょ}にはわたしからおわびのメールしとくわ。',
          vi: 'Xin lỗi nhé, tôi cũng muốn đi lắm. Tôi sẽ tự gửi email xin lỗi cô ấy.',
        },
        {
          id: 'skc-u01-t02-s10',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}はどうして{送別会|そうべつかい}に{行|い}けないと{言|い}っていますか。',
          vi: 'Người phụ nữ nói tại sao không thể đi dự tiệc chia tay?',
        },
      ],
      questions: [
        {
          id: 'skc-u01-t02-q01',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどうして{送別会|そうべつかい}に{行|い}けないと{言|い}っていますか。',
          translationVi: 'Người phụ nữ nói tại sao không thể đi dự tiệc chia tay?',
          options: [
            {
              key: '1',
              text: '{家|いえ}の{用事|ようじ}で{忙|いそが}しいから',
              meaningVi: 'Vì bận việc gia đình',
              noteVi:
                'Bẫy! 「子供のことですっごく忙しくて」là lý do gần đây không xem được email, không phải lý do ngày thứ Bảy.',
            },
            {
              key: '2',
              text: '{子供|こども}の{具合|ぐあい}が{悪|わる}いから',
              meaningVi: 'Vì con bị ốm',
              noteVi:
                'Bẫy! Người nữ đã nói rõ bệnh của con「もう治ったからいいんですけどね」(đã khỏi rồi).',
            },
            {
              key: '3',
              text: '{体調|たいちょう}が{悪|わる}いから',
              meaningVi: 'Vì sức khỏe bản thân không tốt',
              noteVi:
                'Bẫy! Khi bị hỏi có đau ở đâu không, người nữ phủ nhận「いえ、悪いところがないか…」.',
            },
            {
              key: '4',
              text: '{健康診断|けんこうしんだん}を{受|う}けるから',
              meaningVi: 'Vì đi khám sức khỏe',
              noteVi:
                'Đúng! Sau từ khóa dẫn dắt「実は」, người nữ giải thích phải đi bệnh viện để khám sức khỏe tổng quát (健康診断をしてもらおうと思って).',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Sau từ chuyển ý「実は」(thật ra là), người phụ nữ nêu lý do chính xác: phải đi bệnh viện để「人間ドックでまとめて健康診断をしてもらおうと思って」(khám sức khỏe tổng quát, và mãi mới đặt được lịch hôm đó). Các phương án 1, 2, 3 đều là bẫy nghe thoáng qua từ khóa rồi chọn nhầm.',
          grammarPoint: 'Chú ý từ báo hiệu lý do thật「実は」và cách nói tương đương「健康診断をしてもらう」＝「健康診断を受ける」',
        },
      ],
    },

    // =========================================================================
    // A03: 3 概要理解 (例題3) — pp. 6–7
    // =========================================================================
    {
      id: 'skc-u01-t03',
      badge: '3 概要理解・例題3',
      titleVi: 'Giới thiệu giá sách dạng trượt trên TV',
      audioSrc: '/audio/choukai/cd1/Track03.mp3',
      trackLabel: 'CD1 Track 03 (A03)',
      skillTipVi:
        'Dạng「概要理解」(Hiểu khái quát) KHÔNG in câu hỏi và đáp án trên đề, cũng không đọc câu hỏi trước. Bạn phải nghe toàn bộ bài nói, gom các từ khóa và ý chính (đặc biệt phần sau từ chuyển tiếp しかし) để tự tóm lược chủ đề, ý đồ hoặc chủ trương của người nói.',
      spokenNotes: [
        {
          expression: '固定式（こていしき）',
          meaningVi: 'loại cố định (không di chuyển được vị trí kệ)',
        },
        {
          expression: 'スライド式（しき）',
          meaningVi: 'loại trượt (đẩy sang ngang được)',
        },
        {
          expression: '〜といった使い方',
          meaningVi: 'cách sử dụng kiểu như là...',
        },
        {
          expression: 'とにかく',
          meaningVi: 'dù sao đi nữa / tóm lại là (nhấn mạnh ưu điểm)',
        },
      ],
      script: [
        {
          id: 'skc-u01-t03-s01',
          speaker: 'N',
          jp: 'テレビで{男|おとこ}の{人|ひと}が{話|はな}しています。',
          vi: 'Một người đàn ông đang nói chuyện trên truyền hình.',
        },
        {
          id: 'skc-u01-t03-s02',
          speaker: 'M',
          jp: '{一般的|いっぱんてき}な{本棚|ほんだな}は{棚|たな}の{位置|いち}が{動|うご}かせない{固定式|こていしき}で、{棚|たな}の{奥|おく}までがかなりあります。それで、つい{本|ほん}が{並|なら}べてある{手前|てまえ}にもまた{本|ほん}を{並|なら}べてしまって、{必要|ひつよう}なときに{奥|おく}の{本|ほん}が{取|と}り{出|だ}せないということがありました。',
          vi: 'Giá sách thông thường là loại cố định không thể di chuyển vị trí kệ, và lòng kệ khá sâu. Vì thế, người ta hay lỡ xếp thêm sách ở phía trước hàng sách đã xếp, dẫn đến lúc cần lại không lấy được sách ở phía trong.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t03-s03',
          speaker: 'M',
          jp: 'しかし、{今日|きょう}ご{紹介|しょうかい}するこちらのスライド{式|しき}は、{奥|おく}にある{本|ほん}を{簡単|かんたん}に{取|と}り{出|だ}すことができます。{棚|たな}が{手前|てまえ}と{奥|おく}とに2つあって、{手前|てまえ}の{方|ほう}の{棚|たな}を{横|よこ}にスライドさせれば、{奥|おく}の{棚|たな}が{見|み}えるようになっています。よく{使|つか}う{本|ほん}は{手前|てまえ}、{大切|たいせつ}なファイルなどは{奥|おく}にしまうといった{使|つか}い{方|かた}もできますし、とにかく{空間|くうかん}を{有効|ゆうこう}に{使|つか}えます。',
          vi: 'Tuy nhiên, loại giá sách trượt mà hôm nay chúng tôi giới thiệu đây có thể dễ dàng lấy ra những cuốn sách ở phía trong. Kệ gồm 2 lớp trước và sau, chỉ cần trượt kệ phía trước sang ngang là có thể nhìn thấy kệ phía sau. Bạn cũng có thể xếp sách hay dùng ở phía trước, còn hồ sơ quan trọng cất phía trong, nói chung tận dụng không gian vô cùng hiệu quả.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t03-s04',
          speaker: 'M',
          jp: '{値段|ねだん}は{固定式|こていしき}のものに{比|くら}べて{少々|しょうしょう}{高|たか}いですが、この{使|つか}いやすさが{特徴|とくちょう}です。',
          vi: 'Giá cả có hơi cao hơn một chút so với loại cố định, nhưng sự tiện dụng này chính là điểm nổi bật của nó.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t03-s05',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}は、{何|なに}について{話|はな}していますか。',
          vi: 'Người đàn ông đang nói về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u01-t03-q01',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}は、{何|なに}について{話|はな}していますか。',
          translationVi: 'Người đàn ông đang nói về điều gì?',
          options: [
            {
              key: '1',
              text: '{固定式本棚|こていしきほんだな}の{長所|ちょうしょ}',
              meaningVi: 'Ưu điểm của giá sách loại cố định',
              noteVi:
                'Sai. Bài chỉ nhắc sơ giá loại cố định rẻ hơn chứ không phân tích ưu điểm của nó.',
            },
            {
              key: '2',
              text: '{固定式本棚|こていしきほんだな}の{短所|たんしょ}',
              meaningVi: 'Nhược điểm của giá sách loại cố định',
              noteVi:
                'Bẫy mở bài! Phần đầu nêu bất tiện của loại cố định chỉ để làm nền cho「しかし、今日ご紹介するこちらのスライド式」.',
            },
            {
              key: '3',
              text: 'スライド{式本棚|しきほんだな}の{長所|ちょうしょ}',
              meaningVi: 'Ưu điểm của giá sách loại trượt',
              noteVi:
                'Đúng! Toàn bộ trọng tâm sau「しかし」nhấn mạnh ưu điểm: dễ lấy sách, tận dụng không gian, tiện dụng.',
            },
            {
              key: '4',
              text: 'スライド{式本棚|しきほんだな}の{短所|たんしょ}',
              meaningVi: 'Nhược điểm của giá sách loại trượt',
              noteVi:
                'Sai. Dù có nhắc「値段は少々高いですが」(giá hơi cao) nhưng đó chỉ là nhượng bộ trước mệnh đề chính「この使いやすさが特徴です」.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Người nói chỉ dùng nhược điểm của giá sách cố định ở mở đầu để đối chiếu. Trọng tâm thực sự nằm sau「しかし、今日ご紹介するこちらのスライド式は…」với hàng loạt điểm tốt: dễ lấy sách phía trong (簡単に取り出すことができます), tận dụng không gian hiệu quả (空間を有効に使えます), đặc trưng là sự tiện dụng (使いやすさが特徴). Do đó đáp án là 3.',
          grammarPoint: 'Cấu trúc bài giới thiệu: Vấn đề cũ →「しかし」→ Trọng tâm sản phẩm mới +「〜が、〜が特徴です」',
        },
      ],
    },

    // =========================================================================
    // A04: 4 即時応答 (例題4) — pp. 8–9
    // =========================================================================
    {
      id: 'skc-u01-t04',
      badge: '4 即時応答・例題4',
      titleVi: 'Phản xạ đối đáp nhanh (2 câu mẫu)',
      audioSrc: '/audio/choukai/cd1/Track04.mp3',
      trackLabel: 'CD1 Track 04 (A04)',
      skillTipVi:
        'Dạng「即時応答」(Phản xạ tức thì) có câu thoại rất ngắn và chỉ có 3 đáp án (1–3). Phải nắm ngay lập tức "ai làm gì", quan hệ trên-dưới, kính ngữ/khiêm nhường ngữ, đồng thời cực kỳ chú ý biến âm văn nói, ngữ điệu (intonation) và cao độ cuối câu vì chúng quyết định sắc thái nghĩa.',
      spokenNotes: [
        {
          expression: '片づけちゃう',
          fullForm: '片づけてしまう',
          meaningVi: 'dọn / giải quyết cho xong hết',
        },
        {
          expression: '〜って言ってたじゃない',
          fullForm: '〜と言っていたではないか',
          meaningVi: 'chẳng phải đã nói là... sao? (xác nhận khi thấy thực tế khác dự đoán)',
        },
        {
          expression: '風邪気味（かぜぎみ）',
          meaningVi: 'hơi có triệu chứng cảm cúm',
        },
        {
          expression: '相談に乗る（そうだんにのる）',
          meaningVi: 'lắng nghe tâm sự / tư vấn giúp',
        },
      ],
      script: [
        {
          id: 'skc-u01-t04-s01',
          speaker: 'N',
          jp: '（1）',
          vi: '(Câu 1)',
        },
        {
          id: 'skc-u01-t04-s02',
          speaker: 'F',
          jp: 'あれ？　{田中|たなか}くん、{今日|きょう}は{残|のこ}って{仕事|しごと}{片|かた}づけちゃうって{言|い}ってたじゃない。',
          vi: 'Ủa? Tanaka, chẳng phải hôm nay cậu bảo sẽ ở lại giải quyết cho xong việc sao?',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t04-s03',
          speaker: 'M',
          jp: '1　うん、{今日|きょう}は{言|い}ってなかったね。',
          vi: '1. Ừ, hôm nay tôi không có nói thế đâu.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t04-s04',
          speaker: 'M',
          jp: '2　ああ、{仕事|しごと}がたくさん{残|のこ}ってるんだ。',
          vi: '2. À, việc còn tồn đọng nhiều lắm.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t04-s05',
          speaker: 'M',
          jp: '3　でも、{風邪気味|かぜぎみ}だから、もう{帰|かえ}るよ。',
          vi: '3. Nhưng tôi hơi có triệu chứng cảm nên về luôn đây.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t04-s06',
          speaker: 'N',
          jp: '（2）',
          vi: '(Câu 2)',
        },
        {
          id: 'skc-u01-t04-s07',
          speaker: 'M',
          jp: '{今日|きょう}は{話|はなし}を{聞|き}いていただけて、よかったです。',
          vi: 'Hôm nay được chị lắng nghe câu chuyện của tôi, thật tốt quá ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t04-s08',
          speaker: 'F',
          jp: '1　いえ、つまらない{話|はなし}ばかりですみません。',
          vi: '1. Không có gì, xin lỗi vì toàn kể chuyện nhạt nhẽo.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t04-s09',
          speaker: 'F',
          jp: '2　また{何|なに}かあったら{相談|そうだん}に{乗|の}りますよ。',
          vi: '2. Lần sau có chuyện gì tôi lại lắng nghe tư vấn cho nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t04-s10',
          speaker: 'F',
          jp: '3　{時間|じかん}がとれなくて、{申|もう}し{訳|わけ}ありません。',
          vi: '3. Xin lỗi vì tôi không sắp xếp được thời gian.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u01-t04-q01',
          number: 1,
          prompt:
            '（1）{女|おんな}：「あれ？　{田中|たなか}くん、{今日|きょう}は{残|のこ}って{仕事|しごと}{片|かた}づけちゃうって{言|い}ってたじゃない。」',
          translationVi:
            '(1) Nữ: "Ủa? Tanaka, chẳng phải hôm nay cậu bảo sẽ ở lại giải quyết cho xong việc sao?"',
          options: [
            {
              key: '1',
              text: 'うん、{今日|きょう}は{言|い}ってなかったね。',
              meaningVi: 'Ừ, hôm nay tôi không có nói thế đâu.',
              noteVi:
                'Bẫy nhầm nghĩa phủ định! 「〜じゃない」ở đây không phải phủ định mà là xác nhận ("chẳng phải đã nói sao?").',
            },
            {
              key: '2',
              text: 'ああ、{仕事|しごと}がたくさん{残|のこ}ってるんだ。',
              meaningVi: 'À, việc còn tồn đọng nhiều lắm.',
              noteVi:
                'Sai tình huống: người nữ thốt lên「あれ？」(ủa?) chứng tỏ thấy Tanaka đang chuẩn bị về chứ không phải đang ở lại làm.',
            },
            {
              key: '3',
              text: 'でも、{風邪気味|かぜぎみ}だから、もう{帰|かえ}るよ。',
              meaningVi: 'Nhưng tôi hơi bị cảm nên về luôn đây.',
              noteVi:
                'Đúng! Giải thích hợp lý tại sao hành động hiện tại (sắp về) lại khác với lời nói trước đó (ở lại làm nốt).',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Cần chú ý「あれ？」(ngạc nhiên trước tình huống hiện tại) kết hợp với「〜じゃない」(xác nhận lại chuyện trước đó: "chẳng phải đã bảo là... sao?"). Từ đó suy ra Tanaka không ở lại mà đang định ra về, nên câu đáp lý do「でも、風邪気味だから、もう帰るよ」là khớp nhất.',
          grammarPoint: '「あれ？」＋「〜じゃない」(ngạc nhiên & xác nhận khi hành động thực tế trái với dự đoán)',
        },
        {
          id: 'skc-u01-t04-q02',
          number: 2,
          prompt:
            '（2）{男|おとこ}：「{今日|きょう}は{話|はなし}を{聞|き}いていただけて、よかったです。」',
          translationVi:
            '(2) Nam: "Hôm nay được chị lắng nghe câu chuyện của tôi, thật tốt quá ạ."',
          options: [
            {
              key: '1',
              text: 'いえ、つまらない{話|はなし}ばかりですみません。',
              meaningVi: 'Không, xin lỗi vì toàn chuyện nhạt nhẽo.',
              noteVi:
                'Sai chủ thể! Người nói chuyện là người nam, còn người nữ là người NGHE, nên người nữ không thể tự xin lỗi vì "kể chuyện nhạt nhẽo".',
            },
            {
              key: '2',
              text: 'また{何|なに}かあったら{相談|そうだん}に{乗|の}りますよ。',
              meaningVi: 'Lần sau có chuyện gì tôi lại lắng nghe tư vấn cho nhé.',
              noteVi:
                'Đúng! Đáp lại lời cảm ơn vì đã lắng nghe một cách tự nhiên, nghĩa là "lần sau tôi sẵn sàng nghe tiếp".',
            },
            {
              key: '3',
              text: '{時間|じかん}がとれなくて、{申|もう}し{訳|わけ}ありません。',
              meaningVi: 'Xin lỗi vì không thu xếp được thời gian.',
              noteVi:
                'Sai nội dung: người nam đang cảm ơn vì ĐÃ được lắng nghe rồi (聞いてもらえた), không phải bị từ chối.',
            },
          ],
          correctKey: '2',
          explanationVi:
            '「話を聞いていただけて、よかったです」là lời cảm ơn đối phương đã lắng nghe câu chuyện của mình (〜ていただけて = thể khả năng của いただく). Đáp lại lời cảm ơn này, câu 2「また何かあったら相談に乗りますよ」(có chuyện gì cứ nói, tôi lại tư vấn cho) là chính xác nhất.',
          grammarPoint: 'Phân định rõ chủ thể hành động trong thể cho-nhận「〜ていただけて」',
        },
      ],
    },

    // =========================================================================
    // A05: 5 統合理解（タイプ1：3人の会話）(例題5) — pp. 10–11
    // =========================================================================
    {
      id: 'skc-u01-t05',
      badge: '5 統合理解・例題5',
      titleVi: 'Gia đình 3 người bàn kế hoạch vận động ngày nghỉ',
      audioSrc: '/audio/choukai/cd1/Track05.mp3',
      trackLabel: 'CD1 Track 05 (A05)',
      skillTipVi:
        'Dạng「統合理解」(Hiểu tổng hợp) không có phần luyện tập (練習) trong đề thi thật. Ở kiểu bài 1 (từ 3 người trở lên thảo luận), nhiều phương án sẽ được đưa ra rồi bác bỏ liên tục — hãy theo dõi sát lập trường và phản ứng (đồng tình/phản đối) của nhân vật được hỏi để lọc ra quyết định cuối cùng.',
      spokenNotes: [
        {
          expression: 'ごろごろ',
          meaningVi: 'nằm ườn, lăn lóc không làm gì',
        },
        {
          expression: '太っちゃった',
          fullForm: '太ってしまった',
          meaningVi: 'lỡ tăng cân / béo lên mất rồi',
        },
        {
          expression: 'つまんない',
          fullForm: 'つまらない',
          meaningVi: 'nhàm chán',
        },
        {
          expression: 'やんない',
          fullForm: 'やらない',
          meaningVi: 'không chơi / không làm đến mức đó đâu',
        },
        {
          expression: '仕事に差し支える（さしつかえる）',
          meaningVi: 'gây ảnh hưởng / trở ngại đến công việc',
        },
      ],
      script: [
        {
          id: 'skc-u01-t05-s01',
          speaker: 'N',
          jp: '{家族|かぞく}{3人|さんにん}が{休日|きゅうじつ}の{過|す}ごし{方|かた}について{話|はな}しています。',
          vi: 'Gia đình 3 người đang nói chuyện về cách tận hưởng ngày nghỉ.',
        },
        {
          id: 'skc-u01-t05-s02',
          speaker: 'F',
          jp: 'お{父|とう}さん、またテレビの{前|まえ}でごろごろ？　{外|そと}に{出|で}て{体|からだ}を{動|うご}かしたほうがいいんじゃないの？　ちょっと{太|ふと}ってきたみたいだし。プールにでも{行|い}ってくれば？',
          vi: 'Bố nó ơi, lại nằm ườn trước TV nữa à? Ra ngoài vận động cơ thể chút có hơn không? Hình như dạo này hơi béo lên rồi đấy. Hay đi bơi đi?',
          isTrap: true,
        },
        {
          id: 'skc-u01-t05-s03',
          speaker: 'M1',
          jp: 'たしかに{少|すこ}し{運動不足|うんどうぶそく}だよな。{水泳|すいえい}ねえ。{太|ふと}っちゃったから{水着|みずぎ}が{入|はい}らないかもな。',
          vi: 'Đúng là hơi thiếu vận động thật. Bơi lội à... Béo lên rồi khéo không mặc vừa đồ bơi nữa ấy chứ.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t05-s04',
          speaker: 'M2',
          jp: 'ねえ、{公園|こうえん}でサッカーしようよ。',
          vi: 'Bố ơi, ra công viên đá bóng đi.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t05-s05',
          speaker: 'M1',
          jp: 'サッカーは{久|ひさ}しぶりだな。でも{最近|さいきん}、{運動|うんどう}してないから、{体|からだ}が{動|うご}くかな。{健康|けんこう}のためなら、{本当|ほんとう}はジョギングなんかの{方|ほう}が{続|つづ}けやすいんだけど。たかし、{一緒|いっしょ}に{走|はし}るか。',
          vi: 'Lâu rồi bố không đá bóng. Mà dạo này không tập luyện không biết người có chạy nổi không. Vì sức khỏe thì thật ra chạy bộ dễ duy trì hơn đấy. Takashi, chạy bộ cùng bố không?',
          isTrap: true,
        },
        {
          id: 'skc-u01-t05-s06',
          speaker: 'M2',
          jp: 'えー、ただ{走|はし}るだけなんてつまんないよ。',
          vi: 'Ơ, chỉ chạy không thôi thì chán lắm.',
          isTrap: true,
        },
        {
          id: 'skc-u01-t05-s07',
          speaker: 'F',
          jp: 'だけど、サッカーやってけがなんかしたら、{仕事|しごと}に{差|さ}し{支|つか}えるんじゃない？',
          vi: 'Nhưng mà đá bóng nhỡ chấn thương thì ảnh hưởng đến công việc đấy nhé?',
        },
        {
          id: 'skc-u01-t05-s08',
          speaker: 'M1',
          jp: 'プロじゃないんだから、けがするほどやんないよ。',
          vi: 'Có phải cầu thủ chuyên nghiệp đâu mà đá đến mức chấn thương được.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t05-s09',
          speaker: 'M2',
          jp: 'キャッチボールでもいいよ。',
          vi: 'Chơi ném bắt bóng cũng được bố ạ.',
        },
        {
          id: 'skc-u01-t05-s10',
          speaker: 'M1',
          jp: 'それじゃ、あんまり{運動|うんどう}にならないなあ。うーん、{最近|さいきん}たかしともゆっくり{遊|あそ}んでないし……。よし。じゃ、{行|い}こうか。',
          vi: 'Thế thì chẳng vận động được mấy nhỉ. Ừm, dạo này cũng ít có thời gian chơi thong thả với Takashi... Được rồi, vậy đi thôi nào.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t05-s11',
          speaker: 'Q',
          jp: 'お{父|とう}さんは{今日|きょう}、{何|なに}をすることにしましたか。',
          vi: 'Người bố đã quyết định hôm nay sẽ làm gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u01-t05-q01',
          number: 1,
          prompt: 'お{父|とう}さんは{今日|きょう}、{何|なに}をすることにしましたか。',
          translationVi: 'Người bố đã quyết định hôm nay sẽ làm gì?',
          options: [
            {
              key: '1',
              text: 'プールで{泳|およ}ぐ',
              meaningVi: 'Bơi ở bể bơi',
              noteVi:
                'Loại: Người bố tỏ ra không hào hứng vì「水着が入らないかもな」(chắc không mặc vừa đồ bơi).',
            },
            {
              key: '2',
              text: 'サッカーをする',
              meaningVi: 'Đá bóng',
              noteVi:
                'Đúng! Người bố bác bỏ nỗi lo chấn thương của vợ (けがするほどやんないよ), chê ném bóng ít vận động rồi quyết định「よし。じゃ、行こうか」.',
            },
            {
              key: '3',
              text: 'ジョギングをする',
              meaningVi: 'Chạy bộ',
              noteVi:
                'Loại: Bố rủ con nhưng con phản đối「つまんないよ」nên bố bỏ qua.',
            },
            {
              key: '4',
              text: 'キャッチボールをする',
              meaningVi: 'Chơi ném bắt bóng',
              noteVi:
                'Loại: Người bố phản đối ngay「それじゃ、あんまり運動にならないなあ」(như thế thì chẳng vận động được mấy).',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Tổng hợp lập trường của người bố qua từng phương án: (1) Bơi → ngại không vừa đồ bơi; (3) Chạy bộ → con trai chê chán nên thôi; (4) Ném bắt bóng → chê không đủ vận động; (2) Đá bóng → khi vợ lo chấn thương, bố gạt đi bảo không sao (「けがするほどやんないよ」) rồi chốt đi chơi với con (「よし。じゃ、行こうか」). Vậy đáp án là 2.',
          grammarPoint: 'Loại trừ từng phương án theo phản ứng tán thành / phản đối của nhân vật chính',
        },
      ],
    },

    // =========================================================================
    // A06: 5 統合理解（タイプ2：情報整理＋会話、2問）(例題6) — pp. 10, 12
    // =========================================================================
    {
      id: 'skc-u01-t06',
      badge: '5 統合理解・例題6',
      titleVi: 'Chọn tuyến xe buýt đi ga Yamashita (2 câu hỏi)',
      audioSrc: '/audio/choukai/cd1/Track06.mp3',
      trackLabel: 'CD1 Track 06 (A06)',
      skillTipVi:
        'Ở kiểu bài 2 của「統合理解」(gồm 1 đoạn giới thiệu 4 phương án + 1 đoạn hội thoại và 2 câu hỏi), bắt buộc phải GHI CHÚ NHANH (memo) đặc điểm của từng lựa chọn 1–4 khi nghe đoạn đầu, sau đó đối chiếu với điều kiện của từng người trong đoạn hội thoại sau.',
      spokenNotes: [
        {
          expression: '系統（けいとう）',
          meaningVi: 'tuyến (xe buýt)',
        },
        {
          expression: '遠回り（とおまわり）',
          meaningVi: 'đi đường vòng',
        },
        {
          expression: 'そっか',
          fullForm: 'そうか',
          meaningVi: 'vậy à / ra thế',
        },
        {
          expression: 'これだっけ',
          fullForm: 'これだったっけ',
          meaningVi: 'là tuyến này nhỉ? (tự xác nhận trí nhớ)',
        },
        {
          expression: 'どうせ〜なら',
          meaningVi: 'đằng nào cũng... thì thà...',
        },
      ],
      script: [
        {
          id: 'skc-u01-t06-s01',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}がバスについての{案内|あんない}を{聞|き}いています。',
          vi: 'Một người đàn ông và một người phụ nữ đang nghe hướng dẫn về các tuyến xe buýt.',
        },
        {
          id: 'skc-u01-t06-s02',
          speaker: 'M1',
          jp: 'ここから{山下駅|やましたえき}に{行|い}くバスは4{系統|けいとう}{出|で}ています。{一番|いちばん}{早|はや}く{着|つ}くのは、1{番|ばん}のバスなんですが、{次|つぎ}のバスまではあと20{分|ぷん}ぐらいですね。2{番|ばん}のバスは{商店街|しょうてんがい}を{通|とお}ります。マツダデパート{前|まえ}にも{止|と}まりますが、これもあと20{分|ぷん}ほど{待|ま}ちますね。3{番|ばん}は{安田大学前|やすだだいがくまえ}を{通|とお}って{行|い}くので{遠回|とおまわ}りになりますが、もうすぐ{来|く}るので1{番|ばん}のバスに{乗|の}るのと{着|つ}く{時間|じかん}はほとんど{変|か}わらないでしょうね。あと、4{番|ばん}は{今|いま}そこに{止|と}まっていますが、{住宅地|じゅうたくち}の{中|なか}を{通|とお}るバスで、この{時間|じかん}だと{駅|えき}まで{一番|いちばん}{時間|じかん}がかかるかもしれませんね。',
          vi: 'Từ đây đi ga Yamashita có 4 tuyến xe buýt. Đến nơi nhanh nhất là xe số 1, nhưng còn khoảng 20 phút nữa mới có chuyến tiếp theo. Xe số 2 đi qua khu phố mua sắm, có dừng trước trung tâm thương mại Matsuda, nhưng chuyến này cũng phải đợi khoảng 20 phút nữa. Xe số 3 đi qua trước Đại học Yasuda nên hơi vòng, nhưng sắp tới rồi nên thời gian đến ga hầu như không khác gì đi xe số 1. Còn xe số 4 đang đỗ ngay đằng kia, nhưng chạy qua khu dân cư nên vào khung giờ này có khi mất nhiều thời gian đến ga nhất đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t06-s03',
          speaker: 'M2',
          jp: '{僕|ぼく}、この{後|あと}{用事|ようじ}があるから、できるだけ{早|はや}く{帰|かえ}りたいんだけど。',
          vi: 'Sau đây tớ có việc nên muốn về càng sớm càng tốt.',
        },
        {
          id: 'skc-u01-t06-s04',
          speaker: 'F',
          jp: 'そう。わたしはちょっと{買|か}い{物|もの}もしたいし、{商店街|しょうてんがい}の{方|ほう}に{寄|よ}っていこうかな。',
          vi: 'Thế à. Tớ cũng muốn mua sắm một chút nên định ghé qua khu phố mua sắm đây.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t06-s05',
          speaker: 'M2',
          jp: 'そっか。じゃ、{悪|わる}いけど、{違|ちが}うバスで{先|さき}に{帰|かえ}るよ。{一番|いちばん}{早|はや}いって{言|い}ってたのは、これだっけ。うーん、あと20{分|ぷん}か。{雨|あめ}が{降|ふ}ってるし、{寒|さむ}いから、{外|そと}で{待|ま}ちたくないな。どうせ{着|つ}く{時間|じかん}が{同|おな}じくらいなら、あっちに{乗|の}るよ。ね、{一緒|いっしょ}に{乗|の}って、{駅|えき}で{買|か}い{物|もの}したらどう？',
          vi: 'Vậy à. Thế ngại quá, tớ đi chuyến khác về trước nhé. Chuyến nhanh nhất lúc nãy họ bảo là chuyến này nhỉ? Ừm, còn 20 phút nữa cơ à. Trời đang mưa lại lạnh, tớ chẳng muốn đứng ngoài đợi đâu. Đằng nào giờ tới nơi cũng như nhau thì tớ đi chuyến kia vậy. Này, hay cậu đi cùng rồi mua sắm ở ga luôn đi?',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t06-s06',
          speaker: 'F',
          jp: 'うーん、{町|まち}の{中|なか}も{見|み}てみたいし、やっぱり{商店街|しょうてんがい}に{寄|よ}ってから{帰|かえ}るわ。',
          vi: 'Ừm, tớ cũng muốn dạo ngắm phố phường nữa nên thôi vẫn ghé qua khu phố mua sắm rồi mới về.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t06-s07',
          speaker: 'M2',
          jp: 'そっか。あ、バスが{来|き}た。じゃ、またね。',
          vi: 'Vậy à. À, xe buýt đến rồi. Thôi hẹn gặp lại nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u01-t06-s08',
          speaker: 'Q',
          jp: '{質問|しつもん}1　{女|おんな}の{人|ひと}はどのバスに{乗|の}りますか。',
          vi: 'Câu hỏi 1: Người phụ nữ sẽ lên xe buýt số mấy?',
        },
        {
          id: 'skc-u01-t06-s09',
          speaker: 'Q',
          jp: '{質問|しつもん}2　{男|おとこ}の{人|ひと}はどのバスに{乗|の}りますか。',
          vi: 'Câu hỏi 2: Người đàn ông sẽ lên xe buýt số mấy?',
        },
      ],
      questions: [
        {
          id: 'skc-u01-t06-q01',
          number: 1,
          prompt: '{質問|しつもん}1：{女|おんな}の{人|ひと}はどのバスに{乗|の}りますか。',
          translationVi: 'Câu hỏi 1: Người phụ nữ sẽ lên xe buýt số mấy?',
          options: [
            {
              key: '1',
              text: '1{番|ばん}',
              meaningVi: 'Xe số 1 (nhanh nhất, đợi 20 phút)',
              noteVi: 'Sai: Xe số 1 không đi qua khu phố mua sắm.',
            },
            {
              key: '2',
              text: '2{番|ばん}',
              meaningVi: 'Xe số 2 (qua khu phố mua sắm, đợi 20 phút)',
              noteVi:
                'Đúng! Người nữ giữ nguyên ý định「やっぱり商店街に寄ってから帰るわ」(vẫn ghé khu phố mua sắm).',
            },
            {
              key: '3',
              text: '3{番|ばん}',
              meaningVi: 'Xe số 3 (đi vòng, sắp tới, đến nơi gần bằng xe 1)',
              noteVi:
                'Sai: Người nam rủ đi chung xe số 3 để mua sắm ở ga nhưng người nữ từ chối.',
            },
            {
              key: '4',
              text: '4{番|ばん}',
              meaningVi: 'Xe số 4 (đang đỗ, qua khu dân cư, lâu nhất)',
              noteVi: 'Sai: Không ai chọn xe số 4.',
            },
          ],
          correctKey: '2',
          explanationVi:
            'Dù người nam rủ đi chung ra ga để mua sắm, người nữ vẫn chốt「やっぱり商店街に寄ってから帰るわ」(vẫn ghé khu phố mua sắm rồi mới về). Đối chiếu thông tin phần đầu, tuyến đi qua khu phố mua sắm (商店街を通ります) là xe số 2.',
          grammarPoint: 'Đối chiếu điều kiện cuối cùng của người nói với bảng ghi chú 4 phương án',
        },
        {
          id: 'skc-u01-t06-q02',
          number: 2,
          prompt: '{質問|しつもん}2：{男|おとこ}の{人|ひと}はどのバスに{乗|の}りますか。',
          translationVi: 'Câu hỏi 2: Người đàn ông sẽ lên xe buýt số mấy?',
          options: [
            {
              key: '1',
              text: '1{番|ばん}',
              meaningVi: 'Xe số 1 (nhanh nhất, đợi 20 phút)',
              noteVi:
                'Bẫy! Ban đầu anh ấy nghĩ tới xe số 1 (一番早いって言ってたのは), nhưng phải đợi 20 phút ngoài trời mưa lạnh nên bỏ.',
            },
            {
              key: '2',
              text: '2{番|ばん}',
              meaningVi: 'Xe số 2 (qua khu phố mua sắm, đợi 20 phút)',
              noteVi: 'Sai: Đây là chuyến người nữ chọn.',
            },
            {
              key: '3',
              text: '3{番|ばん}',
              meaningVi: 'Xe số 3 (sắp tới, thời gian đến ga gần như xe 1)',
              noteVi:
                'Đúng! Khớp đủ 3 manh mối: không muốn đợi ngoài trời lạnh, giờ tới nơi gần bằng xe 1, và ngay sau đó「あ、バスが来た」.',
            },
            {
              key: '4',
              text: '4{番|ばん}',
              meaningVi: 'Xe số 4 (đang đỗ, lâu nhất)',
              noteVi:
                'Sai: Anh ấy muốn về càng sớm càng tốt, trong khi xe số 4 tốn thời gian nhất.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Người đàn ông muốn về nhanh nhưng trời mưa lạnh nên không muốn đợi 20 phút (loại xe 1). Anh ấy nói「どうせ着く時間が同じくらいなら、あっちに乗るよ」(đằng nào giờ đến nơi cũng như nhau thì đi chuyến kia) và lát sau「あ、バスが来た」(xe tới rồi) — khớp hoàn toàn với mô tả xe số 3 (もうすぐ来る・着く時間はほとんど変わらない).',
          grammarPoint: 'Kết hợp 3 điều kiện (早く帰りたい + 外で待ちたくない + 着く時間が同じくらい) → chọn phương án tối ưu',
        },
      ],
    },
  ],
};
