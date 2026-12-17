import type { ListeningUnit } from '../../types/content';

export const shinkanzenChoukaiUnit04Point: ListeningUnit = {
  id: 'shinkanzen-choukai-u04-point',
  bookId: 'shinkanzen-choukai',
  kind: 'listening',
  titleJp: 'IV 「ポイント理解」のスキルを学ぶ',
  titleVi: 'Phần IV: Kỹ năng Nghe hiểu điểm chính (ポイント理解)',
  subtitle:
    'Lọc thông tin cần thiết, nhận diện cách diễn đạt lại (言い換え) và bắt từ khóa trọng tâm — 12 bài nghe chuẩn JLPT (CD1 A57–A69)',
  sourcePages: 'pp. 48–61 (Đáp án & Script: 別冊 pp. 14–19)',
  tracks: [
    // =========================================================================
    // TRACK 1: 例題 2-2 (A57)
    // =========================================================================
    {
      id: 'skc-u04-t01',
      badge: '例題 2-2',
      titleVi: 'Chườm lạnh hay chườm ấm khi bị đau? (言い換え)',
      audioSrc: '/audio/choukai/cd1/Track57.mp3',
      trackLabel: 'CD1 · A57',
      skillTipVi:
        'Kỹ năng diễn đạt lại (言い換え): Câu hỏi hỏi khi nào nên "冷やす" (chườm lạnh). Khi nghe thấy 「急性は冷やし」 (đau cấp tính thì chườm lạnh), hãy tập trung ngay vào phần định nghĩa 「急性というのは〜」. Các ví dụ 「足をひねったり、急に腰が痛くなって」 được rút gọn thành 「突然痛みを感じたとき」.',
      spokenNotes: [
        {
          expression: 'ひねる',
          meaningVi: 'Bị trật khớp, bong gân (chân, cổ tay...)',
        },
        {
          expression: 'すりむく',
          meaningVi: 'Bị trầy xước da (do ngã)',
        },
        {
          expression: '急性 / 慢性',
          meaningVi: 'Cấp tính (xảy ra đột ngột) / Mạn tính (kéo dài)',
        },
      ],
      script: [
        {
          id: 'skc-u04-t01-s1',
          speaker: 'N',
          jp: '{講演会|こうえんかい}で{医者|いしゃ}が{話|はな}しています。どんなとき、{痛|いた}いところを{冷|ひ}やしたほうがいいと{言|い}っていますか。',
          vi: 'Một bác sĩ đang nói chuyện tại buổi thuyết giảng. Bác sĩ nói khi nào thì nên chườm lạnh chỗ bị đau?',
        },
        {
          id: 'skc-u04-t01-s2',
          speaker: 'F',
          jp: '{体|からだ}のどこかに{痛|いた}みを{感|かん}じた{場合|ばあい}、そこを{冷|ひ}やすべきか{温|あたた}めるべきかという{質問|しつもん}をよく{受|う}けます。',
          vi: 'Tôi thường nhận được câu hỏi rằng khi cảm thấy đau ở đâu đó trên cơ thể thì nên chườm lạnh hay chườm ấm.',
        },
        {
          id: 'skc-u04-t01-s3',
          speaker: 'F',
          jp: '{簡単|かんたん}に{言|い}うと、{急性|きゅうせい}は{冷|ひ}やし、{慢性|まんせい}は{温|あたた}めればいいのです。',
          vi: 'Nói một cách đơn giản, đau cấp tính thì chườm lạnh, còn đau mạn tính thì chườm ấm là được.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t01-s4',
          speaker: 'F',
          jp: '{急性|きゅうせい}というのは、{例|たと}えば、{変|へん}な{歩|ある}き{方|かた}をして{足|あし}をひねったり、{急|きゅう}に{腰|こし}が{痛|いた}くなって{動|うご}けなくなったりしたような{場合|ばあい}です。このようなときは{氷|こおり}などで{冷|ひ}やしてください。',
          vi: 'Đau cấp tính là những trường hợp chẳng hạn như bước đi sai tư thế làm trật chân, hay đột nhiên bị đau lưng đến mức không cử động được. Những lúc như thế hãy chườm lạnh bằng đá.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t01-s5',
          speaker: 'F',
          jp: 'でも、{転|ころ}んですりむいたようなときは、{冷|ひ}やす{必要|ひつよう}はありません。',
          vi: 'Tuy nhiên, những lúc bị ngã trầy xước da thì không cần phải chườm lạnh.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t01-s6',
          speaker: 'F',
          jp: 'また、{急|きゅう}な{痛|いた}みがなくなった{後|あと}、まだ{痛|いた}みを{感|かん}じるとか、{動|うご}けるけれども{痛|いた}みが{続|つづ}くというようなものは{急性|きゅうせい}ではありませんから、おふろに{入|はい}るなどして{温|あたた}めるのが{効果的|こうかてき}です。',
          vi: 'Ngoài ra, sau khi cơn đau đột ngột đã qua nhưng vẫn còn thấy đau, hoặc có thể cử động được nhưng cơn đau vẫn kéo dài thì không phải cấp tính, nên làm ấm bằng cách ngâm bồn tắm sẽ có hiệu quả.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q01',
          number: 1,
          prompt: 'どんなとき、{痛|いた}いところを{冷|ひ}やしたほうがいいと{言|い}っていますか。',
          translationVi: 'Bác sĩ nói khi nào thì nên chườm lạnh chỗ bị đau?',
          correctKey: '1',
          grammarPoint: '言い換え: 急に痛くなる → 突然痛みを感じたとき',
          explanationVi:
            'Bác sĩ khẳng định 「急性は冷やし」 (cấp tính thì chườm lạnh) và giải thích cấp tính là khi trật chân hoặc 「急に腰が痛くなって」 (đột ngột đau lưng). Cách diễn đạt này tương ứng với phương án 1: 「突然痛みを感じたとき」 (khi đột ngột cảm thấy đau).',
          options: [
            {
              key: '1',
              text: '{突然|とつぜん}{痛|いた}みを{感|かん}じたとき',
              meaningVi: 'Khi đột ngột cảm thấy đau',
              noteVi: 'Đúng — Diễn đạt lại của trường hợp đau cấp tính (急に痛くなる).',
            },
            {
              key: '2',
              text: '{体|からだ}に{傷|きず}ができたとき',
              meaningVi: 'Khi cơ thể có vết thương/trầy xước',
              noteVi: 'Sai — Bác sĩ nói rõ 「転んですりむいたようなときは、冷やす必要はありません」 (ngã trầy xước không cần chườm lạnh).',
            },
            {
              key: '3',
              text: '{痛|いた}みが{残|のこ}っているとき',
              meaningVi: 'Khi cơn đau vẫn còn sót lại',
              noteVi: 'Sai — Đau còn sót lại sau cơn đau cấp không phải cấp tính, nên chườm ấm.',
            },
            {
              key: '4',
              text: '{痛|いた}いけれど{活動|かつどう}できるとき',
              meaningVi: 'Khi đau nhưng vẫn có thể hoạt động được',
              noteVi: 'Sai — 「動けるけれども痛みが続く」 là trường hợp nên chườm ấm.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 2: 練習 2-2 (1) (A58)
    // =========================================================================
    {
      id: 'skc-u04-t02',
      badge: '練習 2-2 (1)',
      titleVi: 'Chọn mua ô gấp bền chắc (言い換え)',
      audioSrc: '/audio/choukai/cd1/Track58.mp3',
      trackLabel: 'CD1 · A58',
      skillTipVi:
        'Chú ý cách gộp thông tin từ hai lượt thoại: Người phụ nữ nói ban đầu muốn 「折りたたみ」 (ô gấp), sau đó nêu yêu cầu cốt lõi 「風が強くても折れにくいのがいい」 (gió mạnh cũng khó gãy) → được diễn đạt lại ngắn gọn thành 「丈夫で折りたためる傘」.',
      spokenNotes: [
        {
          expression: 'こないだ',
          fullForm: 'この間（このあいだ）',
          meaningVi: 'Hôm nọ, dạo gần đây (văn nói)',
        },
        {
          expression: 'ワンタッチ',
          meaningVi: 'Thao tác một chạm (bấm nút tự động đóng/mở)',
        },
        {
          expression: '傘の骨',
          meaningVi: 'Nan ô, khung xương của chiếc ô',
        },
      ],
      script: [
        {
          id: 'skc-u04-t02-s1',
          speaker: 'N',
          jp: '{店員|てんいん}と{女|おんな}の{人|ひと}が{傘|かさ}を{見|み}ながら{話|はな}しています。{女|おんな}の{人|ひと}はどんな{傘|かさ}が{欲|ほ}しいと{言|い}っていますか。',
          vi: 'Nhân viên bán hàng và người phụ nữ đang nói chuyện trong khi xem ô. Người phụ nữ nói muốn chiếc ô như thế nào?',
        },
        {
          id: 'skc-u04-t02-s2',
          speaker: 'M',
          jp: 'いらっしゃいませ。どんな{傘|かさ}をお{探|さが}しですか。',
          vi: 'Xin chào quý khách. Quý khách đang tìm loại ô nào ạ?',
        },
        {
          id: 'skc-u04-t02-s3',
          speaker: 'F',
          jp: 'あ、{折|お}りたたみです。',
          vi: 'À, tôi tìm ô gấp ạ.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t02-s4',
          speaker: 'M',
          jp: 'じゃ、こちらはいかがでしょうか。{軽|かる}いですよ。しかも、これ、ワンタッチで{開|ひら}いたり{閉|と}じたりできるんです。このボタン、{押|お}してみてください。',
          vi: 'Vậy chiếc này thế nào ạ? Nhẹ lắm đó. Hơn nữa cái này có thể đóng mở chỉ bằng một nút bấm. Chị thử bấm nút này xem.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t02-s5',
          speaker: 'F',
          jp: 'わあ、ほんとだ。{便利|べんり}ですね。でも、かなり{細|ほそ}いですね。',
          vi: 'Ồ, đúng thật. Tiện quá nhỉ. Nhưng mà trông khá mảnh nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t02-s6',
          speaker: 'M',
          jp: 'ええ、{軽|かる}くするために、{骨|ほね}を{細|ほそ}くしてあるんです。',
          vi: 'Vâng, để làm nhẹ đi thì người ta thiết kế nan ô mảnh lại ạ.',
        },
        {
          id: 'skc-u04-t02-s7',
          speaker: 'F',
          jp: 'あのー、うちの{会社|かいしゃ}の{近|ちか}く、ビルの{間|あいだ}の{風|かぜ}がとても{強|つよ}いんです。こないだもそれで{傘|かさ}の{骨|ほね}が{折|お}れてしまったんで、{風|かぜ}が{強|つよ}くても{折|お}れにくいのがいいんですけど。',
          vi: 'Ờm, gần công ty tôi gió luồn giữa các tòa nhà rất mạnh. Hôm nọ vì thế mà nan ô của tôi bị gãy mất, nên tôi muốn loại mà dù gió mạnh cũng khó bị gãy cơ.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t02-s8',
          speaker: 'M',
          jp: 'ああ、じゃ、こちらはどうでしょうか。{普通|ふつう}のものより{骨|ほね}の{数|かず}が{多|おお}いんです。',
          vi: 'À, vậy chiếc này thì sao ạ? Số lượng nan ô nhiều hơn loại thông thường đấy ạ.',
        },
        {
          id: 'skc-u04-t02-s9',
          speaker: 'F',
          jp: 'あ、ほんとですね。これなら{大丈夫|だいじょうぶ}そうですね。',
          vi: 'À, đúng thật nhỉ. Loại này thì có vẻ ổn đấy.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q02',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどんな{傘|かさ}が{欲|ほ}しいと{言|い}っていますか。',
          translationVi: 'Người phụ nữ nói muốn chiếc ô như thế nào?',
          correctKey: '3',
          grammarPoint: '言い換え: 折りたたみ + 風が強くても折れにくい → 丈夫で折りたためる傘',
          explanationVi:
            'Người phụ nữ ngay từ đầu yêu cầu 「折りたたみ」 (ô gấp). Khi nhân viên giới thiệu chiếc ô nhẹ, nan mảnh và bấm nút tự động, chị tỏ ý lo ngại vì 「かなり細い」 (khá mảnh) và nêu rõ điều kiện 「風が強くても折れにくいのがいい」 (gió mạnh cũng khó gãy = 丈夫). Do đó đáp án là 3.',
          options: [
            {
              key: '1',
              text: '{軽|かる}くて{細|ほそ}い{傘|かさ}',
              meaningVi: 'Chiếc ô nhẹ và mảnh',
              noteVi: 'Sai — Đây là chiếc ô đầu tiên nhân viên gợi ý, người phụ nữ e ngại vì sợ gãy trước gió mạnh.',
            },
            {
              key: '2',
              text: '{片手|かたて}で{開|ひら}ける{便利|べんり}な{傘|かさ}',
              meaningVi: 'Chiếc ô tiện lợi mở được bằng một tay',
              noteVi: 'Sai — Chị khen tiện lợi nhưng không chọn chiếc này vì nan quá mảnh.',
            },
            {
              key: '3',
              text: '{丈夫|じょうぶ}で{折|お}りたためる{傘|かさ}',
              meaningVi: 'Chiếc ô bền chắc và có thể gấp gọn',
              noteVi: 'Đúng — Kết hợp chính xác 2 điều kiện: 「折りたたみ」 và 「風が強くても折れにくい」.',
            },
            {
              key: '4',
              text: '{便利|べんり}で{骨|ほね}の{細|ほそ}い{傘|かさ}',
              meaningVi: 'Chiếc ô tiện lợi và nan mảnh',
              noteVi: 'Sai — Người phụ nữ muốn loại nhiều nan, chắc chắn chứ không phải nan mảnh.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 3: 練習 2-2 (2) (A59)
    // =========================================================================
    {
      id: 'skc-u04-t03',
      badge: '練習 2-2 (2)',
      titleVi: 'Mục đích của hội giao lưu phụ huynh – trẻ em',
      audioSrc: '/audio/choukai/cd1/Track59.mp3',
      trackLabel: 'CD1 · A59',
      skillTipVi:
        'Khi câu hỏi hỏi 「目的は何ですか」 (Mục đích là gì?), hãy bắt các cụm chỉ mục đích như 「〜を目指しています」 (hướng tới việc...), 「〜と感じてほしいと思っています」. Trong bài, 「自分を信じる力を持たせる」 được diễn đạt lại thành 「自信を持たせる」.',
      spokenNotes: [
        {
          expression: '〜されがち',
          meaningVi: 'Thường hay bị ~ (khuynh hướng tiêu cực)',
        },
        {
          expression: 'やればできる',
          meaningVi: 'Cứ làm là sẽ làm được (câu khích lệ tự tin)',
        },
      ],
      script: [
        {
          id: 'skc-u04-t03-s1',
          speaker: 'N',
          jp: '{親子|おやこ}イベントで{男|おとこ}の{人|ひと}が{話|はな}しています。この{会|かい}の{目的|もくてき}は{何|なん}ですか。',
          vi: 'Một người đàn ông đang phát biểu tại sự kiện dành cho phụ huynh và trẻ em. Mục đích của buổi hội này là gì?',
        },
        {
          id: 'skc-u04-t03-s2',
          speaker: 'M',
          jp: 'ようこそ{親子|おやこ}チャレンジへ。これから{半年間|はんとしかん}、{毎月|まいつき}この{親子交流会|おやここうりゅうかい}でいろんなことに{挑戦|ちょうせん}してもらいます。',
          vi: 'Chào mừng đến với chương trình "Thử thách Cha mẹ và Con cái". Trong nửa năm tới, mỗi tháng mọi người sẽ cùng thử sức với nhiều hoạt động khác nhau tại hội giao lưu này.',
        },
        {
          id: 'skc-u04-t03-s3',
          speaker: 'M',
          jp: 'この{親子|おやこ}チャレンジでは、いつもは{学校|がっこう}の{成績|せいせき}で{評価|ひょうか}されがちな{子供|こども}たちに、{自分|じぶん}を{信|しん}じる{力|ちから}を{持|も}たせることを{目指|めざ}しています。',
          vi: 'Tại chương trình này, chúng tôi hướng tới việc giúp các em nhỏ — vốn thường hay bị đánh giá qua thành tích học tập ở trường — có được sức mạnh tin tưởng vào bản thân.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t03-s4',
          speaker: 'M',
          jp: '{頑張|がんば}ることで{目標|もくひょう}を{達成|たっせい}し、その{満足感|まんぞくかん}を{通|つう}じて、やればできるんだと{感|かん}じてほしいと{思|おも}っています。',
          vi: 'Chúng tôi mong muốn các em đạt được mục tiêu nhờ nỗ lực, và thông qua cảm giác thỏa mãn đó, các em sẽ cảm nhận được rằng "chỉ cần cố gắng là mình làm được".',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t03-s5',
          speaker: 'M',
          jp: '{毎回|まいかい}、{親子|おやこ}で{話|はな}しながら{料理|りょうり}をしたり、{遊|あそ}び{道具|どうぐ}を{作|つく}ったり、ゲームをしたりします。できあがったものは{記念|きねん}に{持|も}って{帰|かえ}ってください。',
          vi: 'Mỗi lần, cha mẹ và các bé sẽ vừa trò chuyện vừa nấu ăn, làm đồ chơi, hay chơi trò chơi. Những món làm xong hãy mang về làm kỷ niệm nhé.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q03',
          number: 1,
          prompt: 'この{会|かい}の{目的|もくてき}は{何|なん}ですか。',
          translationVi: 'Mục đích của buổi hội này là gì?',
          correctKey: '2',
          grammarPoint: '言い換え: 自分を信じる力を持たせる → 自信を持たせる',
          explanationVi:
            'Người phát biểu nêu rõ mục đích bằng cụm 「〜を目指しています」: giúp trẻ 「自分を信じる力を持たせる」 (có sức mạnh tin vào bản thân) và cảm nhận 「やればできるんだ」 — chính là 「自信を持たせること」 (tạo sự tự tin cho trẻ). Các hoạt động nấu ăn, làm đồ chơi, mang về làm kỷ niệm chỉ là phương tiện/nội dung thực hiện.',
          options: [
            {
              key: '1',
              text: '{子供|こども}の{学校|がっこう}の{成績|せいせき}を{伸|の}ばすこと',
              meaningVi: 'Nâng cao thành tích ở trường của trẻ',
              noteVi: 'Sai — "Thành tích ở trường" chỉ được nhắc như bối cảnh trẻ thường hay bị đánh giá qua đó.',
            },
            {
              key: '2',
              text: '{子供|こども}に{自信|じしん}を{持|も}たせること',
              meaningVi: 'Giúp trẻ có sự tự tin',
              noteVi: 'Đúng — Diễn đạt lại trực tiếp của 「自分を信じる力を持たせることを目指しています」.',
            },
            {
              key: '3',
              text: '{親子|おやこ}で{話|はな}をすること',
              meaningVi: 'Để cha mẹ và con cái nói chuyện với nhau',
              noteVi: 'Sai — Đây chỉ là một phần trong cách thức hoạt động, không phải mục đích chính.',
            },
            {
              key: '4',
              text: '{親子|おやこ}で{記念|きねん}になる{物|もの}を{作|つく}ること',
              meaningVi: 'Để cha mẹ và con cái cùng làm đồ kỷ niệm',
              noteVi: 'Sai — Mang đồ làm xong về làm kỷ niệm chỉ là hoạt động đi kèm ở cuối buổi.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 4: 練習 2-2 (3) (A60)
    // =========================================================================
    {
      id: 'skc-u04-t04',
      badge: '練習 2-2 (3)',
      titleVi: 'Sinh viên trao đổi với giáo viên về việc học tiếp',
      audioSrc: '/audio/choukai/cd1/Track60.mp3',
      trackLabel: 'CD1 · A60',
      skillTipVi:
        'Phân biệt thông tin bị phủ nhận và lý do thật sự: Giáo viên hỏi có phải bất mãn công ty không → nữ sinh phủ nhận (いえ〜). Sau đó cô nêu lý do thật 「これぐらいの知識でやっていけるかなって心配になってきた」 = 「今の知識で仕事をするのは不安だから」.',
      spokenNotes: [
        {
          expression: 'やっていけるかな',
          meaningVi: 'Liệu mình có xoay xở/làm tốt được không nhỉ',
        },
        {
          expression: '〜を生かす（いかす）',
          meaningVi: 'Phát huy, vận dụng (kiến thức, kinh nghiệm...)',
        },
      ],
      script: [
        {
          id: 'skc-u04-t04-s1',
          speaker: 'N',
          jp: '{学生|がくせい}が{先生|せんせい}に{相談|そうだん}しています。{学生|がくせい}はどうして{勉強|べんきょう}を{続|つづ}けたいと{言|い}っていますか。',
          vi: 'Một sinh viên đang trao đổi với thầy giáo. Sinh viên nói tại sao muốn tiếp tục học?',
        },
        {
          id: 'skc-u04-t04-s2',
          speaker: 'F',
          jp: '{先生|せんせい}、{卒業後|そつぎょうご}の{進路|しんろ}のことで{相談|そうだん}があるんですが……。{実|じつ}は、{大学|だいがく}に{残|のこ}ってもう{少|すこ}し{勉強|べんきょう}を{続|つづ}けてもいいかなと{思|おも}い{始|はじ}めて。',
          vi: 'Thưa thầy, em có chuyện muốn xin tư vấn về định hướng sau khi tốt nghiệp ạ... Thực ra, em bắt đầu nghĩ hay là ở lại trường học tiếp thêm một chút nữa.',
        },
        {
          id: 'skc-u04-t04-s3',
          speaker: 'M',
          jp: 'どうしたんだ。ヤスダ{薬品|やくひん}じゃ{不満|ふまん}なのか。',
          vi: 'Sao vậy? Em có gì không hài lòng với công ty Dược phẩm Yasuda à?',
          isTrap: true,
        },
        {
          id: 'skc-u04-t04-s4',
          speaker: 'F',
          jp: 'いえ、あの{会社|かいしゃ}は{歴史|れきし}も{長|なが}いし、いいと{思|おも}うんですが。',
          vi: 'Không ạ, công ty đó có lịch sử lâu đời và em nghĩ là rất tốt, nhưng mà...',
        },
        {
          id: 'skc-u04-t04-s5',
          speaker: 'M',
          jp: 'あそこなら、{君|きみ}が{今|いま}まで{勉強|べんきょう}してきた{知識|ちしき}が{生|い}かせるんじゃないかな。',
          vi: 'Ở công ty đó thì em có thể vận dụng kiến thức đã học từ trước đến nay mà, phải không?',
          isTrap: true,
        },
        {
          id: 'skc-u04-t04-s6',
          speaker: 'F',
          jp: 'はあ。でも、{急|きゅう}にこれぐらいの{知識|ちしき}でやっていけるかなって{心配|しんぱい}になってきたんです。',
          vi: 'Vâng. Nhưng đột nhiên em trở nên lo lắng không biết với chừng này kiến thức thì mình có làm việc nổi không.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t04-s7',
          speaker: 'M',
          jp: '{大丈夫|だいじょうぶ}だと{思|おも}うよ。それに{大学院|だいがくいん}での{勉強|べんきょう}も{簡単|かんたん}じゃないからね。',
          vi: 'Thầy nghĩ là ổn thôi. Hơn nữa việc học ở cao học cũng không hề đơn giản đâu.',
        },
        {
          id: 'skc-u04-t04-s8',
          speaker: 'F',
          jp: 'はい、それはわかってるんですが、もっと{専門知識|せんもんちしき}を{身|み}につけてからの{方|ほう}が、{仕事|しごと}も{面白|おもしろ}くなるんじゃないかと{思|おも}いまして……。',
          vi: 'Vâng, em hiểu điều đó ạ, nhưng em nghĩ nếu trang bị thêm kiến thức chuyên môn rồi mới đi làm thì công việc cũng sẽ thú vị hơn...',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q04',
          number: 1,
          prompt: '{学生|がくせい}はどうして{勉強|べんきょう}を{続|つづ}けたいと{言|い}っていますか。',
          translationVi: 'Sinh viên nói tại sao muốn tiếp tục học?',
          correctKey: '3',
          grammarPoint: '言い換え: これぐらいの知識でやっていけるかなって心配 → 今の知識で仕事をするのは不安',
          explanationVi:
            'Nữ sinh phủ nhận việc bất mãn với công ty Yasuda và nói rõ lý do: 「これぐらいの知識でやっていけるかなって心配になってきた」 (lo lắng không biết với lượng kiến thức hiện tại có làm nổi không), tương ứng với phương án 3 「今の知識で仕事をするのは不安だから」.',
          options: [
            {
              key: '1',
              text: '{就職|しゅうしょく}する{会社|かいしゃ}に{不満|ふまん}があるから',
              meaningVi: 'Vì bất mãn với công ty sắp vào làm',
              noteVi: 'Sai — Nữ sinh phủ nhận ngay bằng 「いえ、あの会社は歴史も長いし、いいと思うんですが」.',
            },
            {
              key: '2',
              text: '{今|いま}までの{勉強|べんきょう}を{無駄|むだ}にしたくないから',
              meaningVi: 'Vì không muốn lãng phí những gì đã học',
              noteVi: 'Sai — Thầy chỉ nói công ty đó giúp phát huy kiến thức cũ, không phải lý do nữ sinh học tiếp.',
            },
            {
              key: '3',
              text: '{今|いま}の{知識|ちしき}で{仕事|しごと}をするのは{不安|ふあん}だから',
              meaningVi: 'Vì cảm thấy bất an khi đi làm với kiến thức hiện tại',
              noteVi: 'Đúng — Diễn đạt lại chính xác của 「これぐらいの知識でやっていけるかなって心配になってきた」.',
            },
            {
              key: '4',
              text: 'もっと{面白|おもしろ}そうな{仕事|しごと}があるから',
              meaningVi: 'Vì có công việc khác trông thú vị hơn',
              noteVi: 'Sai — Bẫy nghe từ 「仕事も面白くなる」: cô nói nếu có thêm chuyên môn thì công việc sẽ thú vị hơn, không phải có công việc khác thú vị hơn.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 5: 例題 3-1 (A61)
    // =========================================================================
    {
      id: 'skc-u04-t05',
      badge: '例題 3-1',
      titleVi: 'Điều quan trọng nhất khi thuyết trình (Từ khóa "nhất")',
      audioSrc: '/audio/choukai/cd1/Track61.mp3',
      trackLabel: 'CD1 · A61',
      skillTipVi:
        'Chiến thuật lọc ý quan trọng nhất: Bài nói liệt kê nhiều điểm quan trọng (dễ hiểu, chọn từ dễ, nhìn mặt người nghe...) nhưng câu hỏi hỏi 「最も大切なのは」 (quan trọng NHẤT). Hãy bắt cụm nhượng bộ + nhấn mạnh: 「もちろん大切ですが、一番大切なのは、やはり〜」!',
      spokenNotes: [
        {
          expression: '〜ももちろん大切ですが、一番大切なのは〜',
          meaningVi: 'Tuy ~ đương nhiên cũng quan trọng, nhưng điều quan trọng nhất là ~ (mẫu bẫy cực kỳ phổ biến trong N2)',
        },
        {
          expression: '中身（なかみ）',
          meaningVi: 'Nội dung bên trong, chất lượng thực chất (đồng nghĩa với 内容)',
        },
      ],
      script: [
        {
          id: 'skc-u04-t05-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}がスピーチの{仕方|しかた}について{話|はな}しています。スピーチで{最|もっと}も{大切|たいせつ}なのは{何|なん}だと{言|い}っていますか。',
          vi: 'Một người phụ nữ đang nói về cách thuyết trình. Cô ấy nói điều quan trọng nhất trong bài thuyết trình là gì?',
        },
        {
          id: 'skc-u04-t05-s2',
          speaker: 'F',
          jp: 'スピーチは、{聞|き}いている{人|ひと}にとってわかりやすいことが{大切|たいせつ}です。そのためには、{少|すこ}し{易|やさ}しい{言葉|ことば}を{選|えら}んだほうがいいですね。',
          vi: 'Trong bài thuyết trình, điều quan trọng là phải dễ hiểu đối với người nghe. Để làm được điều đó, nên chọn những từ ngữ hơi dễ hiểu một chút.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t05-s3',
          speaker: 'F',
          jp: '{話|はな}すときは、{大切|たいせつ}なところはゆっくり{話|はな}して、{発音|はつおん}などにもできるだけ{気|き}をつけたほうがいいです。でも、{全体的|ぜんたいてき}にゆっくり{話|はな}す{必要|ひつよう}はありません。{不自然|ふしぜん}になると{気持|きも}ちも{伝|つた}わりにくくなりますからね。',
          vi: 'Khi nói, những chỗ quan trọng thì nói chậm lại và cố gắng chú ý phát âm. Tuy nhiên, không cần thiết phải nói chậm toàn bộ bài. Vì nếu trở nên thiếu tự nhiên thì cảm xúc cũng khó truyền đạt được.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t05-s4',
          speaker: 'F',
          jp: 'そして、{聞|き}いている{人|ひと}の{顔|かお}を{見|み}ながら{話|はな}します。',
          vi: 'Và hãy vừa nhìn vào khuôn mặt của người nghe vừa nói.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t05-s5',
          speaker: 'F',
          jp: 'このような{話|はな}し{方|かた}ももちろん{大切|たいせつ}ですが、スピーチで{一番大切|いちばんたいせつ}なのは、やはり{話|はな}の{面白|おもしろ}さだと{思|おも}います。{中身|なかみ}がよければ、きちんと{評価|ひょうか}されます。',
          vi: 'Những cách nói như vậy đương nhiên cũng quan trọng, nhưng điều quan trọng nhất trong thuyết trình vẫn là sự thú vị của câu chuyện. Nếu nội dung hay thì chắc chắn sẽ được đánh giá tốt.',
          isEvidence: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q05',
          number: 1,
          prompt: 'スピーチで{最|もっと}も{大切|たいせつ}なのは{何|なん}だと{言|い}っていますか。',
          translationVi: 'Người phụ nữ nói điều quan trọng nhất trong bài thuyết trình là gì?',
          correctKey: '4',
          grammarPoint: 'Từ khóa quan trọng nhất: 一番大切なのは、やはり〜 + 中身 (= 内容)',
          explanationVi:
            'Sau khi công nhận các kỹ thuật nói là 「もちろん大切ですが」, người nói chốt ý chính bằng 「一番大切なのは、やはり話の面白さ」 (quan trọng nhất vẫn là sự thú vị của câu chuyện) và 「中身がよければ、きちんと評価されます」 (nội dung tốt sẽ được đánh giá cao) → phương án 4 「よい内容の話をする」.',
          options: [
            {
              key: '1',
              text: '{易|やさ}しい{言葉|ことば}を{選|えら}ぶ',
              meaningVi: 'Chọn từ ngữ dễ hiểu',
              noteVi: 'Sai — Chỉ là một điểm quan trọng trong cách nói, không phải điều quan trọng NHẤT.',
            },
            {
              key: '2',
              text: '{聞|き}いている{人|ひと}の{顔|かお}を{見|み}る',
              meaningVi: 'Nhìn vào mặt người nghe',
              noteVi: 'Sai — Chỉ là kỹ thuật trình bày phụ trợ, bị xếp sau 「一番大切なのは」.',
            },
            {
              key: '3',
              text: 'できるだけゆっくり{話|はな}す',
              meaningVi: 'Nói chậm hết mức có thể',
              noteVi: 'Sai — Người nói phủ nhận trực tiếp: 「全体的にゆっくり話す必要はありません」.',
            },
            {
              key: '4',
              text: 'よい{内容|ないよう}の{話|はな}をする',
              meaningVi: 'Nói một câu chuyện có nội dung hay',
              noteVi: 'Đúng — Khớp với 「一番大切なのは、やはり話の面白さ」 và 「中身がよければ」.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 6: 例題 3-2 (A62)
    // =========================================================================
    {
      id: 'skc-u04-t06',
      badge: '例題 3-2',
      titleVi: 'Lý do đến muộn buổi họp CLB (Nghe hết mạch câu chuyện)',
      audioSrc: '/audio/choukai/cd1/Track62.mp3',
      trackLabel: 'CD1 · A62',
      skillTipVi:
        'Chú ý từ dẫn nhập giải thích thật sự 「それがね」 (chuyện là thế này này) sau khi bác bỏ phỏng đoán của đối phương. Đừng vội chọn ngay từ khóa xuất hiện đầu tiên ("bạn bị ốm", "nghỉ học") mà phải nghe đến hết câu để thấy kết quả trực tiếp gây trễ là 「アルバイトが予定よりも長引いちゃって」.',
      spokenNotes: [
        {
          expression: 'それがね',
          meaningVi: 'Chuyện là thế này này... (báo hiệu sắp nêu lý do thật, khác với dự đoán của đối phương)',
        },
        {
          expression: '〜たとこなんだ',
          fullForm: '〜たところなんだ',
          meaningVi: 'Vừa mới ~ xong (văn nói)',
        },
        {
          expression: '長引いちゃって',
          fullForm: '長引いてしまって',
          meaningVi: 'Lỡ bị kéo dài mất rồi',
        },
      ],
      script: [
        {
          id: 'skc-u04-t06-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}が{友達|ともだち}と{電話|でんわ}で{話|はな}しています。{女|おんな}の{人|ひと}はどうして{遅|おく}れると{言|い}っていますか。',
          vi: 'Một người phụ nữ đang nói chuyện điện thoại với bạn. Cô ấy nói tại sao mình sẽ đến muộn?',
        },
        {
          id: 'skc-u04-t06-s2',
          speaker: 'F',
          jp: 'もしもし、{松下|まつした}さん？　{水野|みずの}だけど。',
          vi: 'Alo, Matsushita đấy à? Mizuno đây.',
        },
        {
          id: 'skc-u04-t06-s3',
          speaker: 'M',
          jp: 'ああ、{水野|みずの}さん？',
          vi: 'À, Mizuno à?',
        },
        {
          id: 'skc-u04-t06-s4',
          speaker: 'F',
          jp: '{悪|わる}いんだけど、{今日|きょう}のクラブのミーティング、ちょっと{遅|おく}れそうなの。',
          vi: 'Xin lỗi nhé, buổi họp câu lạc bộ hôm nay mình có vẻ sẽ đến muộn một chút.',
        },
        {
          id: 'skc-u04-t06-s5',
          speaker: 'M',
          jp: 'あ、{電車|でんしゃ}が{止|と}まってるんだってね。さっき、{鈴木|すずき}さんからも{電話|でんわ}があったよ。',
          vi: 'À, nghe nói tàu đang bị dừng đúng không? Lúc nãy Suzuki cũng vừa gọi điện báo thế.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t06-s6',
          speaker: 'F',
          jp: 'あ、そうなの？　こっちは{大丈夫|だいじょうぶ}そうだけど。それがね、{今|いま}、アルバイトが{終|お}わったとこなんだ。{友達|ともだち}が{病気|びょうき}になっちゃって、{今日|きょう}は{授業|じゅぎょう}が{休|やす}みだったから{代|か}わりに{引|ひ}き{受|う}けたんだけど、そしたら、{予定|よてい}よりも{長引|ながび}いちゃって。',
          vi: 'À, thế à? Bên này tàu vẫn ổn. Chuyện là thế này, mình vừa mới làm thêm xong. Bạn mình bị ốm mà hôm nay lớp lại được nghỉ nên mình nhận làm thay, ai ngờ nó lại kéo dài hơn dự kiến.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t06-s7',
          speaker: 'M',
          jp: 'そうなんだ。',
          vi: 'Ra là vậy.',
        },
        {
          id: 'skc-u04-t06-s8',
          speaker: 'F',
          jp: 'うん。{着|つ}くまでに30{分|ぷん}ぐらいはかかりそうだから、{悪|わる}いんだけど、ほかの{人|ひと}にも{伝|つた}えてくれるかな。',
          vi: 'Ừ. Có vẻ phải mất khoảng 30 phút mới tới nơi, ngại quá nhưng cậu nhắn lại với mọi người giúp mình nhé.',
        },
        {
          id: 'skc-u04-t06-s9',
          speaker: 'M',
          jp: 'わかった。じゃ、{気|き}をつけてね。',
          vi: 'Mình hiểu rồi. Thôi đi cẩn thận nhé.',
        },
      ],
      questions: [
        {
          id: 'skc-u04-q06',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどうして{遅|おく}れると{言|い}っていますか。',
          translationVi: 'Người phụ nữ nói tại sao mình sẽ đến muộn?',
          correctKey: '4',
          grammarPoint: 'Từ dẫn nhập 「それがね」 + nghe trọn mạch sự việc',
          explanationVi:
            'Bạn nam đoán tàu dừng nhưng Mizuno phủ nhận (こっちは大丈夫そうだけど) rồi dùng 「それがね」 để kể lý do thật: làm thêm thay cho bạn bị ốm và công việc làm thêm đó 「予定よりも長引いちゃって」 (kéo dài hơn dự kiến). Đáp án đúng là 4.',
          options: [
            {
              key: '1',
              text: '{電車|でんしゃ}が{止|と}まっているから',
              meaningVi: 'Vì tàu đang bị dừng',
              noteVi: 'Sai — Đó là lý do của Suzuki; tuyến tàu bên chỗ Mizuno vẫn bình thường.',
            },
            {
              key: '2',
              text: '{病気|びょうき}になったから',
              meaningVi: 'Vì bị ốm',
              noteVi: 'Sai — Người bị ốm là bạn của Mizuno, không phải bản thân cô.',
            },
            {
              key: '3',
              text: '{授業|じゅぎょう}が{長引|ながび}いたから',
              meaningVi: 'Vì tiết học bị kéo dài',
              noteVi: 'Sai — Hôm nay tiết học được nghỉ (授業が休みだった).',
            },
            {
              key: '4',
              text: 'アルバイトが{長引|ながび}いたから',
              meaningVi: 'Vì việc làm thêm bị kéo dài',
              noteVi: 'Đúng — Khớp hoàn toàn với 「アルバイト〜予定よりも長引いちゃって」.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 7: 練習 3 (1) (A63)
    // =========================================================================
    {
      id: 'skc-u04-t07',
      badge: '練習 3 (1)',
      titleVi: 'Thông báo về chuyến dã ngoại ngày mai',
      audioSrc: '/audio/choukai/cd1/Track63.mp3',
      trackLabel: 'CD1 · A63',
      skillTipVi:
        'Bắt đúng điều kiện trong câu hỏi: Bài nói chia 3 trường hợp thời tiết (tạnh mưa / mưa to / không rõ). Câu hỏi chỉ hỏi trường hợp 「はっきりしないとき」 (khi không rõ có đi hay không). Hãy bỏ qua 2 trường hợp đầu và tập trung ngay khi nghe thấy từ khóa 「判断が難しく、はっきりしない場合は」!',
      spokenNotes: [
        {
          expression: '〜ないように',
          meaningVi: 'Đừng quên ~ nhé (nhắc nhở nhẹ nhàng)',
        },
        {
          expression: '〜たりしないでください',
          meaningVi: 'Xin đừng làm những việc như ~',
        },
      ],
      script: [
        {
          id: 'skc-u04-t07-s1',
          speaker: 'N',
          jp: '{教室|きょうしつ}で{先生|せんせい}があしたの{遠足|えんそく}について{話|はな}しています。{遠足|えんそく}に{行|い}くかどうかはっきりしないときはどうしますか。',
          vi: 'Trong lớp học, cô giáo đang nói về chuyến dã ngoại ngày mai. Khi không rõ có đi dã ngoại hay không thì học sinh phải làm gì?',
        },
        {
          id: 'skc-u04-t07-s2',
          speaker: 'F',
          jp: 'えーと、あしたの{遠足|えんそく}ですが、ちょっとお{天気|てんき}が{心配|しんぱい}ですね。',
          vi: 'À, về chuyến dã ngoại ngày mai thì thời tiết hơi đáng lo một chút đấy.',
        },
        {
          id: 'skc-u04-t07-s3',
          speaker: 'F',
          jp: '{雨|あめ}がやんだら、{予定通|よていどお}り{出発|しゅっぱつ}しますので、8{時|じ}までに{校庭|こうてい}に{集合|しゅうごう}してください。',
          vi: 'Nếu tạnh mưa thì chúng ta sẽ khởi hành theo đúng kế hoạch, nên các em hãy tập trung ở sân trường trước 8 giờ.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t07-s4',
          speaker: 'F',
          jp: '{今|いま}のようにたくさん{雨|あめ}が{降|ふ}っている{場合|ばあい}は{中止|ちゅうし}ですので、いつもの{時間|じかん}に{登校|とうこう}してください。そのときは{授業|じゅぎょう}がありますから、{教科書|きょうかしょ}を{忘|わす}れないように。',
          vi: 'Trường hợp trời mưa to như bây giờ thì sẽ hủy, nên các em hãy đến trường theo giờ bình thường. Khi đó sẽ có tiết học nên đừng quên mang sách giáo khoa nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t07-s5',
          speaker: 'F',
          jp: 'それから、{朝|あさ}、{天気|てんき}を{見|み}ても、{遠足|えんそく}があるかどうか{判断|はんだん}が{難|むずか}しく、はっきりしない{場合|ばあい}は、{朝|あさ}7{時|じ}にメールで{連絡|れんらく}しますので、{家|いえ}で{待|ま}っていてください。',
          vi: 'Ngoài ra, buổi sáng dù nhìn thời tiết mà vẫn khó phán đoán, không rõ có đi dã ngoại hay không, thì 7 giờ sáng trường sẽ liên lạc qua email nên các em hãy đợi ở nhà.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t07-s6',
          speaker: 'F',
          jp: '{学校|がっこう}には{直接電話|ちょくせつでんわ}をかけたりしないでください。いいですか。',
          vi: 'Các em đừng gọi điện trực tiếp đến trường nhé. Rõ chưa nào?',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q07',
          number: 1,
          prompt: '{遠足|えんそく}に{行|い}くかどうかはっきりしないときはどうしますか。',
          translationVi: 'Khi không rõ có đi dã ngoại hay không thì phải làm gì?',
          correctKey: '3',
          grammarPoint: 'Bắt đúng điều kiện của câu hỏi: はっきりしない場合は〜',
          explanationVi:
            'Cô giáo nêu rõ 3 kịch bản: (1) tạnh mưa → tập trung sân trường 8h; (2) mưa to → hủy, mang SGK đi học bình thường; (3) không rõ có đi không (はっきりしない場合) → 「朝7時にメールで連絡しますので、家で待っていてください」 (đợi email ở nhà lúc 7h sáng) và cấm gọi điện trực tiếp tới trường. Đáp án là 3.',
          options: [
            {
              key: '1',
              text: '{予定通|よていどお}り8{時|じ}までに{教室|きょうしつ}に{集|あつ}まる',
              meaningVi: 'Tập trung ở lớp học trước 8 giờ như dự định',
              noteVi: 'Sai — Đây là trường hợp tạnh mưa (và địa điểm cũng là sân trường 校庭, không phải lớp học).',
            },
            {
              key: '2',
              text: 'いつも{通|どお}り{教科書|きょうかしょ}を{持|も}って{登校|とうこう}する',
              meaningVi: 'Mang sách giáo khoa đến trường như bình thường',
              noteVi: 'Sai — Đây là phương án cho trường hợp mưa to phải hủy chuyến đi.',
            },
            {
              key: '3',
              text: '{朝|あさ}7{時|じ}に{自宅|じたく}でメールを{待|ま}つ',
              meaningVi: 'Đợi email ở nhà lúc 7 giờ sáng',
              noteVi: 'Đúng — Khớp hoàn toàn với 「朝7時にメールで連絡しますので、家で待っていてください」.',
            },
            {
              key: '4',
              text: '{朝|あさ}7{時|じ}に{学校|がっこう}に{電話|でんわ}をする',
              meaningVi: 'Gọi điện đến trường lúc 7 giờ sáng',
              noteVi: 'Sai — Cô giáo dặn rõ 「学校には直接電話をかけたりしないでください」 (đừng gọi điện trực tiếp).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 8: 練習 3 (2) (A64)
    // =========================================================================
    {
      id: 'skc-u04-t08',
      badge: '練習 3 (2)',
      titleVi: 'Lý do chính khiến cửa sổ tàu thủy có hình tròn',
      audioSrc: '/audio/choukai/cd1/Track64.mp3',
      trackLabel: 'CD1 · A64',
      skillTipVi:
        'Bắt từ khóa chỉ mức độ "nhất": Câu hỏi hỏi 「一番の理由」 (lý do quan trọng nhất). Dù cả 4 phương án đều được nhắc tới trong bài (dễ nhìn, nhiều người thích, dễ lau chùi), hãy tập trung vào cụm 「なんといっても重要なのは〜」 (dù nói gì đi nữa, điều quan trọng nhất là...).',
      spokenNotes: [
        {
          expression: 'なんといっても',
          meaningVi: 'Dù nói gì đi nữa thì vẫn là..., hơn hết thảy (từ khóa chốt đáp án cực mạnh)',
        },
        {
          expression: '手入れが楽（ていれがらく）',
          meaningVi: 'Việc bảo dưỡng / lau chùi nhẹ nhàng, dễ dàng',
        },
      ],
      script: [
        {
          id: 'skc-u04-t08-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}が{男|おとこ}の{人|ひと}に{船|ふね}の{窓|まど}について{聞|き}いています。{男|おとこ}の{人|ひと}は{船|ふね}の{窓|まど}の{形|かたち}が{円|まる}い{一番|いちばん}の{理由|りゆう}は{何|なん}だと{言|い}っていますか。',
          vi: 'Một người phụ nữ đang hỏi người đàn ông về cửa sổ của tàu thủy. Người đàn ông nói lý do hàng đầu khiến cửa sổ tàu có hình tròn là gì?',
        },
        {
          id: 'skc-u04-t08-s2',
          speaker: 'F',
          jp: '{船|ふね}の{中|なか}って{面白|おもしろ}いですね。なんで{窓|まど}が{円|まる}いんですか。',
          vi: 'Bên trong tàu thú vị thật đấy. Sao cửa sổ lại hình tròn thế ạ?',
        },
        {
          id: 'skc-u04-t08-s3',
          speaker: 'M',
          jp: 'これはですね、いろんな{長所|ちょうしょ}がありますが、なんといっても{重要|じゅうよう}なのは{割|わ}れにくいことです。{船|ふね}はいつも{揺|ゆ}れていて、{縦|たて}、{横|よこ}、{斜|なな}め、いろいろな{方向|ほうこう}から{力|ちから}がかかるんですが、{四角|しかく}い{窓|まど}は{斜|なな}めからの{力|ちから}に{弱|よわ}いので、{円|まる}い{形|かたち}にしています。',
          vi: 'Cái này có nhiều ưu điểm lắm, nhưng hơn hết thảy điều quan trọng nhất là nó khó bị vỡ. Tàu luôn rung lắc và chịu lực từ đủ mọi hướng dọc, ngang, chéo; cửa sổ hình vuông yếu trước lực chéo nên người ta làm hình tròn.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t08-s4',
          speaker: 'M',
          jp: 'また、こうすると、いろいろな{方向|ほうこう}が{見|み}やすいんです。',
          vi: 'Ngoài ra, làm thế này thì cũng dễ nhìn ra nhiều hướng nữa.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t08-s5',
          speaker: 'F',
          jp: 'へえ、そうなんですね。{見|み}た{目|め}もかわいいですよね。',
          vi: 'Ồ, ra là thế. Nhìn bề ngoài cũng dễ thương nữa nhỉ.',
        },
        {
          id: 'skc-u04-t08-s6',
          speaker: 'M',
          jp: 'はい、{円|まる}い{窓|まど}が{好|す}きだとおっしゃる{方|かた}も{多|おお}いです。それから、{船|ふね}の{窓|まど}は{特別|とくべつ}な{道具|どうぐ}で{掃除|そうじ}をするんですが、{円|まる}い{方|ほう}が{手入|てい}れが{楽|らく}ですね。',
          vi: 'Vâng, cũng có nhiều người nói họ thích cửa sổ tròn. Ngoài ra, cửa sổ tàu được lau chùi bằng dụng cụ chuyên dụng, nên hình tròn giúp việc bảo dưỡng nhẹ nhàng hơn.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q08',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}は{船|ふね}の{窓|まど}の{形|かたち}が{円|まる}い{一番|いちばん}の{理由|りゆう}は{何|なん}だと{言|い}っていますか。',
          translationVi: 'Người đàn ông nói lý do hàng đầu khiến cửa sổ tàu thủy có hình tròn là gì?',
          correctKey: '1',
          grammarPoint: 'Từ khóa chốt ý: なんといっても重要なのは〜 + 割れにくい (= 丈夫)',
          explanationVi:
            'Cả 4 ưu điểm đều xuất hiện trong bài, nhưng người đàn ông nhấn mạnh ngay đầu câu trả lời bằng 「なんといっても重要なのは割れにくいことです」 (quan trọng hơn cả là khó vỡ = 丈夫). Các ý còn lại chỉ được thêm vào bằng 「また」「それから」 nên không phải lý do hàng đầu.',
          options: [
            {
              key: '1',
              text: '{円|まる}い{方|ほう}が{丈夫|じょうぶ}だから',
              meaningVi: 'Vì hình tròn bền chắc hơn',
              noteVi: 'Đúng — Diễn đạt lại của 「なんといっても重要なのは割れにくいことです」.',
            },
            {
              key: '2',
              text: '{円|まる}い{方|ほう}がよく{見|み}えるから',
              meaningVi: 'Vì hình tròn dễ nhìn hơn',
              noteVi: 'Sai — Chỉ là ưu điểm phụ được thêm vào sau từ 「また」.',
            },
            {
              key: '3',
              text: '{円|まる}い{形|かたち}が{好|す}きな{人|ひと}が{多|おお}いから',
              meaningVi: 'Vì có nhiều người thích hình tròn',
              noteVi: 'Sai — Chỉ là nhận xét hưởng ứng sau lời khen dễ thương của người phụ nữ.',
            },
            {
              key: '4',
              text: '{円|まる}い{方|ほう}が{掃除|そうじ}が{簡単|かんたん}だから',
              meaningVi: 'Vì hình tròn dễ lau chùi hơn',
              noteVi: 'Sai — Chỉ là ưu điểm phụ thêm vào sau từ 「それから」.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 9: 練習 3 (3) (A65)
    // =========================================================================
    {
      id: 'skc-u04-t09',
      badge: '練習 3 (3)',
      titleVi: 'Yếu tố quan trọng nhất để chạy nhanh',
      audioSrc: '/audio/choukai/cd1/Track65.mp3',
      trackLabel: 'CD1 · A65',
      skillTipVi:
        'Bắt cụm so sánh nhấn mạnh 「でも、それよりもっと大切なのが〜」 (nhưng điều quan trọng hơn thế nữa là...). Khi thầy giáo xác nhận vung tay cũng giúp tăng tốc rồi chuyển sang 「それよりもっと大切なのが、足です」, hãy tập trung nghe kỹ cách dùng chân: 「できるだけ大きく、足を広げる」.',
      spokenNotes: [
        {
          expression: 'それよりもっと大切なのが〜',
          meaningVi: 'Nhưng điều quan trọng hơn cả điều đó nữa là ~',
        },
        {
          expression: 'スピードが出る / スピードが落ちる',
          meaningVi: 'Tăng tốc độ / Giảm tốc độ',
        },
      ],
      script: [
        {
          id: 'skc-u04-t09-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}が{先生|せんせい}に{速|はや}く{走|はし}る{方法|ほうほう}について{聞|き}いています。{速|はや}く{走|はし}るためには{何|なに}が{最|もっと}も{大切|たいせつ}だと{言|い}っていますか。',
          vi: 'Một người phụ nữ đang hỏi thầy giáo về cách chạy nhanh. Thầy nói để chạy nhanh thì điều gì quan trọng nhất?',
        },
        {
          id: 'skc-u04-t09-s2',
          speaker: 'F',
          jp: '{先生|せんせい}、{速|はや}く{走|はし}るには{腕|うで}を{速|はや}く{振|ふ}るといいって{聞|き}いたんですが、{本当|ほんとう}ですか。',
          vi: 'Thưa thầy, em nghe nói để chạy nhanh thì nên đánh tay thật nhanh, có đúng không ạ?',
        },
        {
          id: 'skc-u04-t09-s3',
          speaker: 'M',
          jp: 'ええ、{腕|うで}を{意識|いしき}して{速|はや}く{振|ふ}れば、スピードが{出|で}ます。',
          vi: 'Ừ, nếu ý thức đánh tay thật nhanh thì tốc độ sẽ tăng lên.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t09-s4',
          speaker: 'F',
          jp: '{腕|うで}を{意識|いしき}するんですね。',
          vi: 'Là chú ý vào cánh tay ạ.',
        },
        {
          id: 'skc-u04-t09-s5',
          speaker: 'M',
          jp: 'ええ。でも、それよりもっと{大切|たいせつ}なのが、{足|あし}です。{速|はや}く{走|はし}りたいと{思|おも}うと、{何度|なんど}も{小|ちい}さく{足|あし}を{動|うご}かしてしまう{人|ひと}が{多|おお}いようですが、できるだけ{大|おお}きく、{足|あし}を{広|ひろ}げるように{意識|いしき}してください。',
          vi: 'Ừ. Nhưng điều quan trọng hơn thế nữa là đôi chân. Khi muốn chạy nhanh nhiều người hay bước chân nhỏ liên tục, nhưng hãy ý thức mở rộng sải chân hết mức có thể nhé.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t09-s6',
          speaker: 'F',
          jp: 'なるほど。スタートが{苦手|にがて}な{場合|ばあい}にいいやり{方|かた}はありますか。',
          vi: 'Ra vậy ạ. Nếu kém ở đoạn xuất phát thì có cách nào hay không ạ?',
        },
        {
          id: 'skc-u04-t09-s7',
          speaker: 'M',
          jp: '{走|はし}り{始|はじ}めるときは、{体|からだ}を{前|まえ}に{倒|たお}せば、{足|あし}が{自然|しぜん}に{前|まえ}に{出|で}ます。それから、ゴール{前|まえ}でスピードが{落|お}ちやすい{人|ひと}は、ゴールよりも{遠|とお}くを{見|み}て{走|はし}るといいですね。',
          vi: 'Khi bắt đầu chạy, nếu nghiêng người về phía trước thì chân sẽ tự nhiên bước lên. Ngoài ra, ai hay bị giảm tốc trước vạch đích thì nên nhìn xa hơn vạch đích để chạy nhé.',
          isTrap: true,
        },
      ],
      questions: [
        {
          id: 'skc-u04-q09',
          number: 1,
          prompt: '{速|はや}く{走|はし}るためには{何|なに}が{最|もっと}も{大切|たいせつ}だと{言|い}っていますか。',
          translationVi: 'Thầy nói để chạy nhanh thì điều gì là quan trọng nhất?',
          correctKey: '3',
          grammarPoint: 'Từ khóa nhấn mạnh: それよりもっと大切なのが〜',
          explanationVi:
            'Thầy giáo khẳng định 「でも、それよりもっと大切なのが、足です」 (nhưng quan trọng hơn thế là đôi chân) và hướng dẫn 「できるだけ大きく、足を広げるように意識してください」 (ý thức mở rộng sải chân lớn hết mức có thể) → phương án 3 「足の幅を広げて走る」.',
          options: [
            {
              key: '1',
              text: '{腕|うで}を{速|はや}く{動|うご}かす',
              meaningVi: 'Đánh tay thật nhanh',
              noteVi: 'Sai — Đúng là giúp tăng tốc nhưng không phải điều quan trọng NHẤT (bị đứng trước 「それよりもっと大切なのが」).',
            },
            {
              key: '2',
              text: '{足|あし}を{小|ちい}さく{動|うご}かす',
              meaningVi: 'Bước chân nhỏ',
              noteVi: 'Sai — Ngược nghĩa hoàn toàn: thầy bảo nhiều người hay mắc lỗi bước chân nhỏ, nên phải mở rộng sải chân.',
            },
            {
              key: '3',
              text: '{足|あし}の{幅|はば}を{広|ひろ}げて{走|はし}る',
              meaningVi: 'Chạy bằng cách mở rộng sải chân',
              noteVi: 'Đúng — Diễn đạt lại của 「できるだけ大きく、足を広げるように意識してください」.',
            },
            {
              key: '4',
              text: '{体|からだ}を{前|まえ}に{傾|かたむ}ける',
              meaningVi: 'Nghiêng người về phía trước',
              noteVi: 'Sai — Đây chỉ là mẹo riêng cho người kém lúc xuất phát (スタートが苦手な場合).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 10: 確認問題 (1) (A67)
    // =========================================================================
    {
      id: 'skc-u04-t10',
      badge: '確認問題 (1)',
      titleVi: 'Điểm thay đổi trong khóa đào tạo nhân viên mới năm nay',
      audioSrc: '/audio/choukai/cd1/Track67.mp3',
      trackLabel: 'CD1 · A67',
      skillTipVi:
        'Bài kiểm tra tổng hợp (確認問題): 4 hạng mục trong đáp án (địa điểm, sự kiện sau khóa học, thời gian, nội dung) đều lần lượt được nhắc tới. Hãy đánh dấu × cho những gì vẫn như cũ (懐かしい, 同じ) và đánh dấu ○ cho điểm thay đổi (期間が2日延びたの)!',
      spokenNotes: [
        {
          expression: '張り切る（はりきる）',
          meaningVi: 'Hăng hái, nhiệt tình hết mình',
        },
        {
          expression: '同期（どうき）',
          meaningVi: 'Đồng nghiệp cùng khóa / vào công ty cùng năm',
        },
        {
          expression: '〜からって',
          fullForm: '〜からといって / 〜からだと（言っていた）',
          meaningVi: 'Nghe nói là vì ~ (truyền đạt lại lý do)',
        },
      ],
      script: [
        {
          id: 'skc-u04-t10-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{新入社員研修|しんにゅうしゃいんけんしゅう}について{話|はな}しています。{今年変更|ことしへんこう}になった{点|てん}は{何|なん}ですか。',
          vi: 'Một người phụ nữ và một người đàn ông đang nói về khóa đào tạo nhân viên mới. Điểm thay đổi trong năm nay là gì?',
        },
        {
          id: 'skc-u04-t10-s2',
          speaker: 'F',
          jp: 'こないだ{会議|かいぎ}で{決|き}まった、{今年|ことし}の{新入社員研修|しんにゅうしゃいんけんしゅう}の{案|あん}、{見|み}る？',
          vi: 'Anh có xem bản kế hoạch đào tạo nhân viên mới năm nay vừa được chốt trong cuộc họp hôm nọ không?',
        },
        {
          id: 'skc-u04-t10-s3',
          speaker: 'M',
          jp: 'へえ、{場所|ばしょ}は……ああ、{富士合宿所|ふじがっしゅくじょ}、{懐|なつ}かしいねえ。{僕|ぼく}たちも{行|い}ったね。',
          vi: 'Ồ, địa điểm là... à, khu nhà tập huấn Fuji, hoài niệm quá nhỉ. Bọn mình trước đây cũng đi chỗ đó.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t10-s4',
          speaker: 'F',
          jp: 'それから、この{研修後|けんしゅうご}のバーベキュー・パーティーも{懐|なつ}かしいでしょ？',
          vi: 'Rồi cả tiệc nướng BBQ sau khóa đào tạo này nữa, cũng thấy nhớ lắm đúng không?',
          isTrap: true,
        },
        {
          id: 'skc-u04-t10-s5',
          speaker: 'M',
          jp: 'ああ、ゲームの{企画|きかく}を{任|まか}されて、{張|は}り{切|き}ったなあ。でも、あれのおかげで{同期|どうき}の{人|ひと}たちとも{仲良|なかよ}くなれたし、{貴重|きちょう}な{体験|たいけん}だったよな。あれ？　1{週間|しゅうかん}もやるの？',
          vi: 'À, hồi đó mình được giao lên kế hoạch trò chơi nên hăng hái lắm. Nhưng nhờ thế mà thân thiết được với các bạn cùng khóa, đúng là trải nghiệm quý giá. Ơ? Làm tận 1 tuần cơ à?',
        },
        {
          id: 'skc-u04-t10-s6',
          speaker: 'F',
          jp: 'そう。{期間|きかん}が2{日|ふつか}{延|の}びたの。',
          vi: 'Đúng rồi. Thời gian bị kéo dài thêm 2 ngày đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t10-s7',
          speaker: 'M',
          jp: 'ふーん、でも、{内容|ないよう}は{同|おな}じなんだね。',
          vi: 'Ừm, nhưng nội dung thì vẫn giống hệt nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t10-s8',
          speaker: 'F',
          jp: 'うん。{敬語|けいご}とか{連絡|れんらく}のこととか、{丁寧|ていねい}に{指導|しどう}しないと、{結局仕事|けっきょくしごと}を{始|はじ}めてから{時間|じかん}がかかるからって。',
          vi: 'Ừ. Nghe bảo nếu không hướng dẫn kỹ lưỡng mấy chuyện như kính ngữ hay cách liên lạc thì rốt cuộc lúc bắt đầu làm việc lại tốn thời gian hơn.',
        },
        {
          id: 'skc-u04-t10-s9',
          speaker: 'Q',
          jp: '{今年変更|ことしへんこう}になった{点|てん}は{何|なん}ですか。',
          vi: 'Điểm thay đổi trong năm nay là gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u04-q10',
          number: 1,
          prompt: '{今年変更|ことしへんこう}になった{点|てん}は{何|なん}ですか。',
          translationVi: 'Điểm thay đổi trong năm nay là gì?',
          correctKey: '3',
          grammarPoint: 'Loại trừ lần lượt các yếu tố không đổi (懐かしい / 同じ)',
          explanationVi:
            'Địa điểm (富士合宿所) và sự kiện sau khóa học (BBQ) đều được khen 「懐かしい」 (hoài niệm như hồi xưa), nội dung thì 「内容は同じなんだね」 (vẫn giống như cũ). Duy chỉ có thời gian thay đổi: 「期間が2日延びたの」 (kéo dài thêm 2 ngày). Đáp án đúng là 3.',
          options: [
            {
              key: '1',
              text: '{場所|ばしょ}',
              meaningVi: 'Địa điểm',
              noteVi: 'Sai — Vẫn là khu tập huấn Fuji như trước đây (僕たちも行ったね).',
            },
            {
              key: '2',
              text: '{研修後|けんしゅうご}のイベント',
              meaningVi: 'Sự kiện sau khóa đào tạo',
              noteVi: 'Sai — Tiệc BBQ vẫn được tổ chức như trước (懐かしいでしょ).',
            },
            {
              key: '3',
              text: '{期間|きかん}',
              meaningVi: 'Thời gian / thời lượng',
              noteVi: 'Đúng — Người phụ nữ xác nhận rõ 「期間が2日延びたの」 (kéo dài thêm 2 ngày).',
            },
            {
              key: '4',
              text: '{研修内容|けんしゅうないよう}',
              meaningVi: 'Nội dung đào tạo',
              noteVi: 'Sai — Hai người xác nhận 「内容は同じなんだね」「うん」 (nội dung vẫn giống cũ).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 11: 確認問題 (2) (A68)
    // =========================================================================
    {
      id: 'skc-u04-t11',
      badge: '確認問題 (2)',
      titleVi: 'Lý do người đàn ông tức giận với nhân viên mới Tanaka',
      audioSrc: '/audio/choukai/cd1/Track68.mp3',
      trackLabel: 'CD1 · A68',
      skillTipVi:
        'Bắt tín hiệu phủ định nhẹ rồi chuyển ý thật: Khi nghe 「まあね。それは別にいいんだよ。でも〜」 (ừ thì, chuyện đó không sao đâu. Nhưng mà...), mọi lý do trước đó (đi muộn, ngủ quên, tai nạn tàu) đều bị loại! Lý do thực sự nằm ngay sau 「でも」: việc báo muộn cuộc họp quan trọng mà chỉ nhắn qua email.',
      spokenNotes: [
        {
          expression: 'それは別にいいんだよ',
          meaningVi: 'Chuyện đó thì cũng không sao đâu (loại trừ phương án bẫy)',
        },
        {
          expression: '〜で済ませる（すませる）',
          meaningVi: 'Giải quyết cho xong chuyện bằng ~ (hàm ý qua loa, không chu đáo)',
        },
        {
          expression: 'まったく',
          meaningVi: 'Thật tình là... (thể hiện sự bực bội)',
        },
      ],
      script: [
        {
          id: 'skc-u04-t11-s1',
          speaker: 'N',
          jp: '{会社|かいしゃ}で{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。{男|おとこ}の{人|ひと}はどうして{怒|おこ}っていますか。',
          vi: 'Ở công ty, một người đàn ông và một người phụ nữ đang nói chuyện. Tại sao người đàn ông lại tức giận?',
        },
        {
          id: 'skc-u04-t11-s2',
          speaker: 'M',
          jp: 'また{遅刻|ちこく}だよ、{田中君|たなかくん}。{先週|せんしゅう}もだったのに。',
          vi: 'Cậu Tanaka lại đi muộn nữa rồi. Tuần trước cũng thế rồi mà.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t11-s3',
          speaker: 'F',
          jp: '{新|あたら}しく{入|はい}った{人|ひと}、まだ{来|き}てないの？　{朝|あさ}、{起|お}きられないから？',
          vi: 'Nhân viên mới vào vẫn chưa đến à? Do buổi sáng không dậy được sao?',
          isTrap: true,
        },
        {
          id: 'skc-u04-t11-s4',
          speaker: 'M',
          jp: 'いや、どっちも{電車|でんしゃ}の{事故|じこ}なんだけど。',
          vi: 'Không, cả hai lần đều do tai nạn tàu điện cơ.',
        },
        {
          id: 'skc-u04-t11-s5',
          speaker: 'F',
          jp: '{事故|じこ}なら、しょうがないじゃない。',
          vi: 'Nếu do tai nạn thì đành chịu thôi chứ sao.',
        },
        {
          id: 'skc-u04-t11-s6',
          speaker: 'M',
          jp: 'まあね。それは{別|べつ}にいいんだよ。でも、{大事|だいじ}な{会議|かいぎ}に{遅|おく}れるとか、そういうことはちゃんと{電話|でんわ}で{連絡|れんらく}してほしいよ。',
          vi: 'Ừ thì, chuyện đó cũng không sao đâu. Nhưng những việc như trễ cuộc họp quan trọng thì tôi muốn cậu ấy phải gọi điện thoại liên lạc đàng hoàng chứ.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t11-s7',
          speaker: 'F',
          jp: 'え？　どういうこと？',
          vi: 'Hả? Nghĩa là sao?',
        },
        {
          id: 'skc-u04-t11-s8',
          speaker: 'M',
          jp: 'いつもメールで{済|す}ませるんだ。こっちがいつ{読|よ}むかもわからないし、それじゃ{困|こま}るよ、まったく。{先週|せんしゅう}なんか、メール{見|み}たの、{会議|かいぎ}が{終|お}わってからだよ。{今日|きょう}ももしかしたらって{思|おも}って、{僕|ぼく}がメールを{見|み}たからよかったけど。',
          vi: 'Lúc nào cậu ta cũng chỉ gửi email cho xong chuyện. Bên này không biết lúc nào mới đọc được, làm thế thì phiền lắm, thật tình. Như tuần trước, tận lúc họp xong tôi mới thấy email. Hôm nay may mà tôi nghi nghi nên mở email kiểm tra trước đấy.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t11-s9',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}はどうして{怒|おこ}っていますか。',
          vi: 'Tại sao người đàn ông lại tức giận?',
        },
      ],
      questions: [
        {
          id: 'skc-u04-q11',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}はどうして{怒|おこ}っていますか。',
          translationVi: 'Tại sao người đàn ông lại tức giận?',
          correctKey: '3',
          grammarPoint: 'Phủ định bẫy 「それは別にいいんだよ。でも〜」',
          explanationVi:
            'Dù câu mở đầu phàn nàn việc Tanaka đi muộn, nhưng người đàn ông thừa nhận đi muộn do tai nạn tàu thì 「それは別にいいんだよ」 (không sao đâu). Điều khiến anh bực mình thực sự nằm sau 「でも」: việc quan trọng như trễ họp mà cậu ta 「いつもメールで済ませる」 (lúc nào cũng chỉ nhắn qua email cho xong) thay vì gọi điện. Đáp án là 3.',
          options: [
            {
              key: '1',
              text: '{田中|たなか}さんがよく{遅刻|ちこく}するから',
              meaningVi: 'Vì anh Tanaka hay đi muộn',
              noteVi: 'Sai — Anh đồng ý rằng đi muộn do sự cố tàu thì không sao (それは別にいいんだよ).',
            },
            {
              key: '2',
              text: '{田中|たなか}さんがよく{朝寝坊|あさねぼう}をするから',
              meaningVi: 'Vì anh Tanaka hay ngủ quên buổi sáng',
              noteVi: 'Sai — Anh phủ nhận ngay bằng 「いや、どっちも電車の事故なんだけど」.',
            },
            {
              key: '3',
              text: '{田中|たなか}さんが{大事|だいじ}な{連絡|れんらく}をメールでするから',
              meaningVi: 'Vì anh Tanaka báo những việc liên lạc quan trọng bằng email',
              noteVi: 'Đúng — Khớp với 「大事な会議に遅れるとか〜ちゃんと電話で連絡してほしい」「いつもメールで済ませるんだ」.',
            },
            {
              key: '4',
              text: '{田中|たなか}さんが{大事|だいじ}な{会議|かいぎ}に{遅|おく}れるから',
              meaningVi: 'Vì anh Tanaka đến muộn cuộc họp quan trọng',
              noteVi: 'Sai — Cốt lõi cơn giận không phải việc đến muộn mà là cách báo muộn bằng email.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // TRACK 12: 確認問題 (3) (A69)
    // =========================================================================
    {
      id: 'skc-u04-t12',
      badge: '確認問題 (3)',
      titleVi: 'Lý do người phụ nữ không thể vứt bỏ đồ đạc',
      audioSrc: '/audio/choukai/cd1/Track69.mp3',
      trackLabel: 'CD1 · A69',
      skillTipVi:
        'Cảnh giác bẫy thời gian (thì quá khứ vs hiện tại) và diễn đạt lại: Trong bài nói 「そのときは気に入って買った」 (HỒI ĐÓ thích nên mua ≠ hiện tại vẫn thích!) và 「1つ1つに思い出がありますからね」 (từng món đều có kỷ niệm → 懐かしい気持ちがある). Câu cuối 「結局使わないのはわかってる」 cũng loại bỏ ý "tương lai cần".',
      spokenNotes: [
        {
          expression: '身の回りをすっきりする',
          meaningVi: 'Dọn dẹp gọn gàng, ngăn nắp xung quanh mình',
        },
        {
          expression: 'ごちゃごちゃしている',
          meaningVi: 'Bừa bộn, lộn xộn',
        },
        {
          expression: 'そのときは〜',
          meaningVi: 'Vào thời điểm đó thì ~ (chỉ quá khứ, bẫy đối lập với 今も trong đáp án)',
        },
      ],
      script: [
        {
          id: 'skc-u04-t12-s1',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}が{片|かた}づけについて{話|はな}しています。{女|おんな}の{人|ひと}はどうして{物|もの}を{処分|しょぶん}できないと{言|い}っていますか。',
          vi: 'Một người phụ nữ đang nói về việc dọn dẹp. Cô ấy nói tại sao mình không thể vứt bỏ đồ đạc?',
        },
        {
          id: 'skc-u04-t12-s2',
          speaker: 'F',
          jp: '「もう{要|い}らない{物|もの}、{使|つか}わない{物|もの}は{早|はや}く{処分|しょぶん}して{身|み}の{回|まわ}りをすっきりしたらどう？」なんてよく{人|ひと}に{言|い}われます。{家|いえ}の{中|なか}にたくさん{物|もの}があってごちゃごちゃしているからでしょう。',
          vi: 'Tôi hay bị mọi người bảo rằng: "Những thứ không cần nữa, không dùng nữa thì bỏ sớm đi để không gian xung quanh gọn gàng hơn thì sao?". Chắc tại trong nhà tôi có nhiều đồ nên trông bừa bộn.',
        },
        {
          id: 'skc-u04-t12-s3',
          speaker: 'F',
          jp: 'でも、わたしは{物|もの}が{捨|す}てられないんです。それぞれみんなそのときは{気|き}に{入|い}って{買|か}った{物|もの}だし、1つ1つに{思|おも}い{出|で}がありますからね。',
          vi: 'Thế nhưng, tôi lại không thể vứt đồ đi được. Vì mỗi món hồi đó tôi đều rất ưng ý mới mua, và từng món một đều gắn liền với kỷ niệm mà.',
          isEvidence: true,
        },
        {
          id: 'skc-u04-t12-s4',
          speaker: 'F',
          jp: 'いつかは{使|つか}うかもしれないと{思|おも}っても、{結局|けっきょく}{使|つか}わないのはわかってるんですけど。',
          vi: 'Dù có nghĩ là biết đâu lúc nào đó sẽ dùng, nhưng tôi cũng thừa biết rốt cuộc là sẽ chẳng dùng đến đâu.',
          isTrap: true,
        },
        {
          id: 'skc-u04-t12-s5',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}はどうして{物|もの}を{処分|しょぶん}できないと{言|い}っていますか。',
          vi: 'Người phụ nữ nói tại sao mình không thể vứt bỏ đồ đạc?',
        },
      ],
      questions: [
        {
          id: 'skc-u04-q12',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどうして{物|もの}を{処分|しょぶん}できないと{言|い}っていますか。',
          translationVi: 'Người phụ nữ nói tại sao mình không thể vứt bỏ đồ đạc?',
          correctKey: '2',
          grammarPoint: '言い換え: 1つ1つに思い出がある → 懐かしい気持ちがある',
          explanationVi:
            'Người phụ nữ giải thích lý do không vứt được đồ là 「1つ1つに思い出がありますからね」 (từng món đều có kỷ niệm) → được diễn đạt lại thành 「懐かしい気持ちがあるから」 (vì có cảm giác hoài niệm). Cần cẩn thận bẫy phương án 3: trong bài nói 「そのときは気に入って買った」 (hồi đó thích) chứ không phải 「今も気に入っている」 (bây giờ vẫn thích).',
          options: [
            {
              key: '1',
              text: '{毎日|まいにち}{使|つか}っているから',
              meaningVi: 'Vì đang sử dụng mỗi ngày',
              noteVi: 'Sai — Đây là những món đồ không dùng tới (使わない物 / 結局使わない).',
            },
            {
              key: '2',
              text: '{懐|なつ}かしい{気持|きも}ちがあるから',
              meaningVi: 'Vì có cảm giác hoài niệm',
              noteVi: 'Đúng — Diễn đạt lại của 「1つ1つに思い出がありますからね」.',
            },
            {
              key: '3',
              text: '{今|いま}も{気|き}に{入|い}っているから',
              meaningVi: 'Vì bây giờ vẫn còn thích',
              noteVi: 'Sai — Bẫy thời gian: trong bài chỉ nói 「そのときは気に入って買った」 (hồi đó thích nên mua).',
            },
            {
              key: '4',
              text: '{将来|しょうらい}{必要|ひつよう}だから',
              meaningVi: 'Vì tương lai sẽ cần dùng',
              noteVi: 'Sai — Cô ấy tự biết rõ 「結局使わないのはわかってるんですけど」 (biết chắc rốt cuộc sẽ không dùng).',
            },
          ],
        },
      ],
    },
  ],
};
