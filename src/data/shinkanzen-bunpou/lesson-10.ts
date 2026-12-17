import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson10: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-10',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}10{課|か} ～や～など — {練習|れんしゅう}',
  titleVi: 'Bài 10: Nào là ~ nào là ~ / Như là ~ (Bài tập thực hành)',
  subtitle: '19 câu luyện tập 4 mẫu ngữ pháp cốt lõi: ～やら～やら, ～というか～というか, ～にしても～にしても・～にしろ～にしろ・～にせよ～にせよ, ～といった',
  sourcePages: 'Sách tr. 48–49 (PDF tr. 58–59) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l10-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～やら～やら」 (Nào là ~ nào là ~ — liệt kê nhiều thứ/cảm xúc lẫn lộn, thường bận rộn hoặc rắc rối).',
      focusTag: '① ～やら～やら',
      questions: [
        {
          id: 'skb-l10-1-1',
          number: 1,
          prompt: '{面接|めんせつ}で{不合格|ふごうかく}になったときは{情|なさ}けないやら(___)やらで、しばらくだれとも{話|はな}す{気持|きも}ちになれなかった。',
          translationVi: 'Lúc trượt phỏng vấn, tôi vừa thấy thảm hại vừa thấy ấm ức nên một thời gian chẳng có tâm trạng nói chuyện với ai cả.',
          correctKey: 'a',
          grammarPoint: 'Vる・Aい・Na（bỏ だ）・N＋やら～やら',
          explanationVi:
            'Cách kết nối trước 「やら」: **động từ thể từ điển (Vる), tính từ đuôi い (Aい), tính từ đuôi な bỏ だ, hoặc Danh từ**. KHÔNG dùng 「だ」 (残念だ) và KHÔNG dùng quá khứ Vた (腹が立った). Do đó chỉ có tính từ đuôi い 「悔しい」 là đúng.',
          options: [
            { key: 'a', text: '{悔|くや}しい', noteVi: 'Đúng: Tính từ đuôi い nguyên thể + やら.' },
            { key: 'b', text: '{残念|ざんねん}だ', noteVi: 'Sai kết nối: Tính từ đuôi な phải bỏ 「だ」 (nếu dùng thì là 残念やら).' },
            { key: 'c', text: '{腹|はら}が{立|た}った', noteVi: 'Sai kết nối: Không dùng thì quá khứ Vた trước 「やら」.' },
          ],
        },
        {
          id: 'skb-l10-1-2',
          number: 2,
          prompt: '{隣|となり}のうちでは(___){大事|だいじ}にしている。',
          translationVi: 'Nhà bên cạnh nuôi và chăm chút nào là chó nào là mèo.',
          correctKey: 'a',
          grammarPoint: 'Liệt kê các ví dụ cụ thể cùng nhóm (không dùng số lượng cụ thể hay khái niệm quá rộng)',
          explanationVi:
            '「～やら～やら」 dùng để liệt kê ví dụ tiêu biểu (犬やら猫やらを — nào là chó nào là mèo và nhiều thú cưng khác). Không dùng với số lượng đếm chính xác cố định (犬1匹やら猫3匹やら — vì やら mang nghĩa còn nhiều thứ khác không kể hết), còn 「動物やら植物やら」 quá rộng và chung chung không tự nhiên bằng a.',
          options: [
            { key: 'a', text: '{犬|いぬ}やら{猫|ねこ}やらを', noteVi: 'Đúng: Ví dụ tiêu biểu cùng nhóm thú cưng.' },
            { key: 'b', text: '{動物|どうぶつ}やら{植物|しょくぶつ}やらを', noteVi: 'Không tự nhiên: Phạm trù quá rộng, không giống cách liệt kê ví dụ của やら.' },
            { key: 'c', text: '{犬|いぬ}1{匹|ぴき}やら{猫|ねこ}3{匹|ひき}やらを', noteVi: 'Sai sắc thái: Số lượng đếm chính xác mâu thuẫn với ý "nhiều thứ linh tinh" của やら.' },
          ],
        },
        {
          id: 'skb-l10-1-3',
          number: 3,
          prompt: 'この{夏休|なつやす}みは(___)やら(___)やらで、{大変|たいへん}だった。',
          translationVi: 'Kỳ nghỉ hè này nào là làm thêm nào là viết báo cáo, thật sự rất vất vả.',
          correctKey: 'c',
          grammarPoint: 'Hai từ nối bằng やら～やら phải cùng loại từ / cùng tính chất (アルバイト／レポート)',
          explanationVi:
            'Hai vế đi với 「やら～やら」 phải là **hai ví dụ cùng nhóm, đồng nhất về tính chất** gây ra kết quả ở vế sau (アルバイト／レポート — cả hai đều là việc phải làm khiến kỳ nghỉ hè vất vả). Câu a trộn danh từ (引っ越し) với tính từ (暑い) lệch loại; câu b 「体調」 (tình trạng sức khỏe) không mang nghĩa tiêu cực rõ ràng nếu đứng một mình (phải là 体調不良).',
          options: [
            { key: 'a', text: '{引|ひ}っ{越|こ}し／{暑|あつ}い', noteVi: 'Sai: Lệch loại từ và không cùng nhóm ví dụ.' },
            { key: 'b', text: '{宿題|しゅくだい}／{体調|たいちょう}', noteVi: 'Sai: 「体調」 một mình là từ trung tính, không hợp với 「大変だった」.' },
            { key: 'c', text: 'アルバイト／レポート', noteVi: 'Đúng: Hai việc bận rộn cùng nhóm làm kỳ nghỉ vất vả.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l10-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～というか～というか」 (Nên nói là ~ hay là ~ đây — ngập ngừng tìm từ diễn đạt chính xác).',
      focusTag: '② ～というか～というか',
      questions: [
        {
          id: 'skb-l10-2-1',
          number: 1,
          prompt: 'うちの{娘|むすめ}はのんびりしているというか(___)というか、とにかく{変|か}わっているんですよ。',
          translationVi: 'Con gái nhà tôi không biết nên nói là ung dung thong thả hay là sống theo nhịp riêng của mình nữa, tóm lại là rất kỳ lạ đấy.',
          correctKey: 'b',
          grammarPoint: 'Hai từ gần nghĩa hoặc cùng sắc thái diễn đạt một trạng thái khó gọi tên',
          explanationVi:
            '「AというかBというか」 dùng để đưa ra **hai cách diễn đạt tương đồng/gần nghĩa** khi người nói không biết dùng từ nào cho thật chuẩn xác. 「のんびりしている」 (thong thả, không vội vàng) gần nghĩa với 「マイペース」 (theo nhịp độ riêng của mình). 「頑固」 (bướng bỉnh) và 「怒りっぽい」 (dễ nổi nóng) đều khác hẳn nghĩa.',
          options: [
            { key: 'a', text: '{頑固|がんこ}', noteVi: 'Sai: Không cùng trường nghĩa với 「のんびりしている」.' },
            { key: 'b', text: 'マイペース', noteVi: 'Đúng: Gần nghĩa với 「のんびりしている」 (thong thả, theo nhịp riêng).' },
            { key: 'c', text: '{怒|おこ}りっぽい', noteVi: 'Sai: Trái ngược hoàn toàn với 「のんびりしている」.' },
          ],
        },
        {
          id: 'skb-l10-2-2',
          number: 2,
          prompt: 'わたしの{説明|せつめい}は{長|なが}すぎるとよく{言|い}われるんですが、{言|い}い{切|き}るのが{怖|こわ}いというか、(___)というか、そんな{気持|きも}ちがあってどうしても{長|なが}くなってしまうんです。',
          translationVi: 'Tôi hay bị nói là giải thích dài dòng quá, nhưng không biết nên nói là sợ khẳng định dứt khoát hay là thiếu tự tin nữa, cứ có cảm giác đó nên kiểu gì cũng bị dài ra mất.',
          correctKey: 'a',
          grammarPoint: '言い切るのが怖いというか、自信がないというか',
          explanationVi:
            '「言い切るのが怖い」 (sợ khẳng định chắc chắn) xuất phát từ tâm lý 「自信がない」 (không tự tin) — hai cách diễn đạt cùng một cảm giác 「そんな気持ち」. Câu b và c sai hẳn về mặt tâm lý và logic.',
          options: [
            { key: 'a', text: '{自信|じしん}がない', noteVi: 'Đúng: Cùng chỉ tâm lý e ngại, thiếu tự tin với 「言い切るのが怖い」.' },
            { key: 'b', text: '{言|い}い{切|き}ってもいい', noteVi: 'Sai: Trái ngược với vế trước.' },
            { key: 'c', text: '{短|みじか}くまとめるべき', noteVi: 'Sai: Đây là lời khuyên/nghĩa vụ, không phải tâm lý khiến nói dài.' },
          ],
        },
        {
          id: 'skb-l10-2-3',
          number: 3,
          prompt: 'この{映画|えいが}の{主人公|しゅじんこう}は(___)というか(___)というか、わたしにはよく{理解|りかい}できない{性格|せいかく}の{人物|じんぶつ}だ。',
          translationVi: 'Nhân vật chính của bộ phim này không biết nên nói là thông minh hay là ranh mãnh nữa, là một kiểu tính cách mà tôi không hiểu nổi.',
          correctKey: 'c',
          grammarPoint: 'Hai cách nhìn/đánh giá cận biên về cùng một đặc điểm (賢い／ずるい)',
          explanationVi:
            '「賢い」 (thông minh, khôn ngoan) và 「ずるい」 (ranh mãnh, gian xảo) là hai cách đánh giá sát ranh giới về cùng một kiểu hành xử khó phân định → cực kỳ chuẩn với 「というか～というか」. 「男性／女性」 là giới tính rạch ròi khách quan (không phải cảm nhận khó gọi tên), còn 「いい人／悪い人」 đối lập quá đơn giản và chung chung.',
          options: [
            { key: 'a', text: 'いい{人|ひと}／{悪|わる}い{人|ひと}', noteVi: 'Không tự nhiên bằng c: Đối lập cực đoan chung chung.' },
            { key: 'b', text: '{男性|だんせい}／{女性|じょせい}', noteVi: 'Sai: Giới tính không liên quan đến 「性格」 (tính cách).' },
            { key: 'c', text: '{賢|かしこ}い／ずるい', noteVi: 'Đúng: Hai góc nhìn sát ranh giới về tính cách khó hiểu.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l10-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にしても～にしても・～にしろ～にしろ・～にせよ～にせよ」 (Dù là A hay B đi nữa thì cũng đều như nhau).',
      focusTag: '③ ～にしても～にしても・～にしろ～にしろ・～にせよ～にせよ',
      questions: [
        {
          id: 'skb-l10-3-1',
          number: 1,
          prompt: '(___)にしても(___)にしても、この{店|みせ}は{込|こ}んでいる。',
          translationVi: 'Dù là ngày thường hay cuối tuần thì quán này lúc nào cũng đông khách.',
          correctKey: 'c',
          grammarPoint: 'Cặp từ cùng nhóm hoặc đối lập song song (平日／週末)',
          explanationVi:
            'Hai danh từ đặt trước 「にしても～にしても」 phải **cùng phạm trù hoặc đối lập tương xứng nhau** như 「平日／週末」 (ngày thường / cuối tuần). 「平日／夜」 lệch phạm trù (ngày trong tuần vs buổi trong ngày), còn 「毎日／ときどき」 không tạo cặp ví dụ hợp lý với ý quán lúc nào cũng đông.',
          options: [
            { key: 'a', text: '{平日|へいじつ}／{夜|よる}', noteVi: 'Sai: Lệch phạm trù (ngày thường vs buổi tối).' },
            { key: 'b', text: '{毎日|まいにち}／ときどき', noteVi: 'Sai: Trạng từ tần suất không hợp nghĩa và cấu trúc.' },
            { key: 'c', text: '{平日|へいじつ}／{週末|しゅうまつ}', noteVi: 'Đúng: Cặp đối lập hoàn chỉnh bao quát cả tuần.' },
          ],
        },
        {
          id: 'skb-l10-3-2',
          number: 2,
          prompt: '{今度|こんど}の{会|かい}に{参加|さんか}するにしろしないにしろ、(___)。',
          translationVi: 'Dù bạn có tham gia buổi họp mặt lần tới hay không thì hội phí hằng năm vẫn không thay đổi.',
          correctKey: 'c',
          grammarPoint: 'VるにしろVないにしろ＋kết luận giống nhau không phụ thuộc vào lựa chọn',
          explanationVi:
            'Dù chọn A (tham gia) hay không A (không tham gia) thì **kết luận ở vế sau vẫn đúng trong cả hai trường hợp**: 「年会費は変わりません」 (hội phí năm không đổi). Câu a (là bên nào?) hỏi chọn 1 trong 2, câu b (nên tham gia) lại thiên về 1 phía nên mâu thuẫn.',
          options: [
            { key: 'a', text: 'どちらですか', noteVi: 'Sai: Hỏi chọn 1 trong 2, mâu thuẫn với ý "dù thế nào cũng...".' },
            { key: 'b', text: '{参加|さんか}したほうがいいです', noteVi: 'Sai: Khuyên chọn riêng 1 phía, sai logic.' },
            { key: 'c', text: '{年会費|ねんかいひ}は{変|か}わりません', noteVi: 'Đúng: Kết luận giữ nguyên bất kể tham gia hay không.' },
          ],
        },
        {
          id: 'skb-l10-3-3',
          number: 3,
          prompt: '{映画|えいが}を{見|み}るにせよドライブに{行|い}くにせよ、(___)。',
          translationVi: 'Dù là đi xem phim hay đi lái xe dạo chơi thì cũng đều tốn tiền cả.',
          correctKey: 'a',
          grammarPoint: '～にせよ～にせよ＋nhận định/phán đoán chung (お金はかかる)',
          explanationVi:
            'Vế sau của 「～にせよ～にせよ」 thường là **phán đoán, nhận định chung của người nói hoặc câu tác động** áp dụng cho cả hai lựa chọn: 「お金はかかる」 (đều tốn tiền). Câu b ở thì quá khứ kể việc đã làm (sai logic), câu c là câu hỏi sở thích không liên quan.',
          options: [
            { key: 'a', text: 'お{金|かね}はかかる', noteVi: 'Đúng: Nhận định chung đúng cho cả hai hoạt động.' },
            { key: 'b', text: 'いろいろなところへ{出|で}かけた', noteVi: 'Sai: Sự việc đã xảy ra trong quá khứ.' },
            { key: 'c', text: '{好|す}きですか', noteVi: 'Sai: Câu hỏi không khớp với cấu trúc giả định 「にせよ」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l10-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～といった」 (Như là ~ — tổng hợp các ví dụ tiêu biểu rồi bổ nghĩa cho danh từ khái quát).',
      focusTag: '④ ～といった',
      questions: [
        {
          id: 'skb-l10-4-1',
          number: 1,
          prompt: 'この{町|まち}では(___)といった{交通手段|こうつうしゅだん}が{発達|はったつ}している。',
          translationVi: 'Ở thành phố này, các phương tiện giao thông như tàu điện ngầm hay xe buýt rất phát triển.',
          correctKey: 'b',
          grammarPoint: 'AやB＋といった＋N (ngụ ý còn nhiều ví dụ khác nữa)',
          explanationVi:
            'Trước 「といった」 cần thể hiện rằng **đây chỉ là vài ví dụ tiêu biểu và còn những thứ khác nữa**, nên rất hay kết hợp với 「や」「とか」 (地下鉄やバス). 「地下鉄」 một mình quá ít ví dụ, còn 「地下鉄とバス」 dùng 「と」 mang nghĩa liệt kê hết toàn bộ (chỉ có 2 thứ đó) nên mâu thuẫn với sắc thái của 「といった」.',
          options: [
            { key: 'a', text: '{地下鉄|ちかてつ}', noteVi: 'Chưa tự nhiên: Chỉ nêu 1 danh từ đơn lẻ không cho thấy tính đa dạng.' },
            { key: 'b', text: '{地下鉄|ちかてつ}やバス', noteVi: 'Đúng: Dùng 「や」 để nêu ví dụ tiêu biểu, ngụ ý còn nhiều phương tiện khác.' },
            { key: 'c', text: '{地下鉄|ちかてつ}とバス', noteVi: 'Sai sắc thái: Trợ từ 「と」 mang nghĩa liệt kê trọn vẹn, không hợp với 「といった」.' },
          ],
        },
        {
          id: 'skb-l10-4-2',
          number: 2,
          prompt: '{日本|にほん}で{京都|きょうと}や{奈良|なら}といった(___)。',
          translationVi: 'Ở Nhật Bản, tôi đã đi du lịch những nơi như Kyoto hay Nara.',
          correctKey: 'c',
          grammarPoint: '～といった＋Danh từ khái quát bao hàm các ví dụ phía trước (所)',
          explanationVi:
            'Sau 「といった」 bắt buộc phải là một **Danh từ bao quát** nhóm ví dụ phía trước (京都や奈良 → 「所」: những nơi như Kyoto hay Nara). Câu a và b thiếu danh từ bao quát sau 「といった」 (「旅行」 không phải danh từ chỉ địa điểm bao hàm Kyoto và Nara).',
          options: [
            { key: 'a', text: '{旅行|りょこう}をしたい', noteVi: 'Sai kết nối: 「京都や奈良といった旅行」 là sai nghĩa.' },
            { key: 'b', text: '{旅行|りょこう}したところだ', noteVi: 'Sai kết nối: Sau 「といった」 phải là Danh từ chỉ địa điểm.' },
            { key: 'c', text: '{所|ところ}を{旅行|りょこう}した', noteVi: 'Đúng: Danh từ 「所」 bao hàm Kyoto và Nara.' },
          ],
        },
        {
          id: 'skb-l10-4-3',
          number: 3,
          prompt: 'これはレモネード(___){飲|の}み{物|もの}だ。',
          translationVi: 'Đây là một loại đồ uống có tên gọi là nước chanh (lemonade).',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～という (định danh tên gọi cụ thể) vs ～といった (liệt kê ví dụ)',
          explanationVi:
            'Câu này giới thiệu **tên gọi cụ thể** của 1 loại đồ uống (đây là thứ nước tên là lemonade) chứ không phải liệt kê ví dụ → phải dùng 「という」. 「といった」 dùng để nêu ví dụ đại diện cho cả nhóm, còn 「といって」 không bổ nghĩa danh từ.',
          options: [
            { key: 'a', text: 'といった', noteVi: 'Sai nghĩa: Câu này nêu tên gọi chính xác chứ không phải nêu ví dụ.' },
            { key: 'b', text: 'という', noteVi: 'Đúng: 「NというN」 dùng để định danh/giới thiệu tên gọi.' },
            { key: 'c', text: 'といって', noteVi: 'Sai kết nối: Không đứng trước danh từ 「飲み物」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l10-s5',
      code: '1~4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 4 mẫu ngữ pháp của Bài 10.',
      focusTag: 'Tổng hợp phân biệt 1~4',
      questions: [
        {
          id: 'skb-l10-5-1',
          number: 1,
          prompt: 'キャンプに{行|い}く(___){海水浴|かいすいよく}に{行|い}く(___)、{子供|こども}にも{準備|じゅんび}を{手伝|てつだ}わせたほうがいい。',
          translationVi: 'Dù là đi cắm trại hay đi tắm biển thì cũng nên để trẻ con giúp chuẩn bị đồ đạc.',
          correctKey: 'c',
          grammarPoint: 'AにしてもBにしても＋lời khuyên chung (～たほうがいい)',
          explanationVi:
            'Vế sau là lời khuyên áp dụng chung cho cả hai trường hợp (đi cắm trại hay đi tắm biển đều nên cho trẻ cùng chuẩn bị) → chọn 「にしても／にしても」.',
          options: [
            { key: 'a', text: 'やら／やら', noteVi: 'Sai: Không đi với lời khuyên chung cho 2 lựa chọn giả định.' },
            { key: 'b', text: 'というか／というか', noteVi: 'Sai: Cắm trại và tắm biển là 2 hoạt động khác nhau, không phải ngập ngừng chọn từ.' },
            { key: 'c', text: 'にしても／にしても', noteVi: 'Đúng: Dù chọn hoạt động nào thì lời khuyên vẫn như nhau.' },
          ],
        },
        {
          id: 'skb-l10-5-2',
          number: 2,
          prompt: 'ジェットコースターに{乗|の}った{人|ひと}たちは、{大声|おおごえ}を{出|だ}す(___){硬|かた}い{表情|ひょうじょう}をする(___)、いろいろだった。',
          translationVi: 'Những người đi tàu lượn siêu tốc phản ứng đủ kiểu, nào là hét toáng lên nào là mặt cứng đờ.',
          correctKey: 'a',
          grammarPoint: 'AやらBやら、いろいろだ (liệt kê các phản ứng đa dạng hỗn tạp)',
          explanationVi:
            'Liệt kê nhiều trạng thái/hành động hỗn tạp xảy ra cùng lúc (hét to, mặt cứng đờ...) kết bằng 「いろいろだった」 → chọn 「やら／やら」.',
          options: [
            { key: 'a', text: 'やら／やら', noteVi: 'Đúng: Liệt kê các phản ứng đa dạng, hỗn tạp.' },
            { key: 'b', text: 'というか／というか', noteVi: 'Sai: Đây là các hành động khác nhau của nhiều người, không phải ngập ngừng tìm từ.' },
            { key: 'c', text: 'にしても／にしても', noteVi: 'Sai: Không khớp với kết luận kể chuyện quá khứ 「いろいろだった」.' },
          ],
        },
        {
          id: 'skb-l10-5-3',
          number: 3,
          prompt: 'この{服|ふく}は、デザインが{変|か}わっている(___){新鮮|しんせん}(___)、とにかく{派手|はで}すぎてわたしには{合|あ}わないと{思|おも}う。',
          translationVi: 'Bộ quần áo này không biết nên nói là thiết kế lạ mắt hay là mới mẻ nữa, tóm lại là sặc sỡ quá nên tôi nghĩ không hợp với mình.',
          correctKey: 'b',
          grammarPoint: '～というか～というか、とにかく... (ngập ngừng chọn từ gần nghĩa)',
          explanationVi:
            'Từ khóa quen thuộc 「とにかく」 (tóm lại là) + hai cách nhận xét gần sắc thái 「デザインが変わっている」 và 「新鮮」 → chọn ngay 「というか／というか」.',
          options: [
            { key: 'a', text: 'やら／やら', noteVi: 'Sai: Không phải liệt kê nhiều việc bận rộn/hỗn tạp.' },
            { key: 'b', text: 'というか／というか', noteVi: 'Đúng: Đắn đo giữa hai cách diễn đạt gần nghĩa, sau đó chốt bằng 「とにかく」.' },
            { key: 'c', text: 'にしろ／にしろ', noteVi: 'Sai kết nối (新鮮 là tính từ đuôi な không đi trực tiếp với にしろ kiểu này và sai sắc thái).' },
          ],
        },
        {
          id: 'skb-l10-5-4',
          number: 4,
          prompt: '{英語|えいご}(___){中国語|ちゅうごくご}(___){日本語|にほんご}(___)、{文法|ぶんぽう}は{言葉|ことば}を{効率良|こうりつよ}く{学習|がくしゅう}するための{道具|どうぐ}だと{思|おも}う。',
          translationVi: 'Dù là tiếng Anh, tiếng Trung hay tiếng Nhật đi nữa thì tôi nghĩ ngữ pháp vẫn là công cụ để học ngôn ngữ một cách hiệu quả.',
          correctKey: 'c',
          grammarPoint: 'AにしろBにしろCにしろ＋nhận định đúng chung cho tất cả',
          explanationVi:
            'Nêu ra 3 ngôn ngữ tiêu biểu và khẳng định một chân lý/nhận định đúng chung cho tất cả các ngôn ngữ đó → chọn 「にしろ／にしろ／にしろ」.',
          options: [
            { key: 'a', text: 'やら／やら／やら', noteVi: 'Sai: Không phải liệt kê lộn xộn.' },
            { key: 'b', text: 'というか／というか／というか', noteVi: 'Sai: Không phải phân vân tìm từ diễn đạt.' },
            { key: 'c', text: 'にしろ／にしろ／にしろ', noteVi: 'Đúng: Dù là ngôn ngữ nào đi nữa thì cũng đều đúng như vậy.' },
          ],
        },
        {
          id: 'skb-l10-5-5',
          number: 5,
          prompt: 'この{袋|ふくろ}には、{水|みず}(___){食料|しょくりょう}(___){非常用|ひじょうよう}の{物|もの}が{入|はい}っている。',
          translationVi: 'Trong chiếc túi này có đựng đồ dùng khẩn cấp nào là nước uống nào là lương thực.',
          correctKey: 'a',
          grammarPoint: '水やら食料やら＋非常用の物 (liệt kê các đồ vật có trong túi)',
          explanationVi:
            'Liệt kê nhiều thứ đồ khác nhau có trong túi cứu hộ (nước, lương thực và nhiều thứ khác nữa) → chọn 「やら／やら」. 「といった」 chỉ đặt **một lần** ở cuối chuỗi ví dụ (ví dụ: 水や食料といった非常用の物), không lặp lại 2 lần.',
          options: [
            { key: 'a', text: 'やら／やら', noteVi: 'Đúng: Liệt kê nhiều thứ đồ đựng chung trong túi.' },
            { key: 'b', text: 'というか／というか', noteVi: 'Sai nghĩa: Nước và lương thực là hai vật cụ thể tách biệt.' },
            { key: 'c', text: 'といった／といった', noteVi: 'Sai cấu trúc: 「といった」 không lặp lại 2 lần.' },
          ],
        },
        {
          id: 'skb-l10-5-6',
          number: 6,
          prompt: 'この{庭|にわ}にはゆり、くちなし、ラベンダー(___){香|かお}りの{強|つよ}い{花|はな}がたくさん{植|う}えられている。',
          translationVi: 'Trong khu vườn này trồng rất nhiều loài hoa có hương thơm nồng như hoa ly, hoa dành dành, hoa oải hương.',
          correctKey: 'c',
          grammarPoint: 'A、B、C＋といった＋Danh từ khái quát (香りの強い花)',
          explanationVi:
            'Đứng sau một loạt 3 ví dụ (ゆり、くちなし、ラベンダー) để tổng hợp lại rồi bổ nghĩa cho danh từ khái quát 「香りの強い花」 → chuẩn 100% mẫu 「といった」.',
          options: [
            { key: 'a', text: 'という', noteVi: 'Sai: Không dùng 「という」 sau một chuỗi ví dụ liệt kê để khái quát nhóm.' },
            { key: 'b', text: 'というか', noteVi: 'Sai kết nối và sai nghĩa.' },
            { key: 'c', text: 'といった', noteVi: 'Đúng: Tổng hợp các ví dụ tiêu biểu đứng trước danh từ bao quát.' },
          ],
        },
        {
          id: 'skb-l10-5-7',
          number: 7,
          prompt: '{彼女|かのじょ}は{慎重|しんちょう}(___){気|き}が{弱|よわ}い(___)、とにかく{自己主張|じこしゅちょう}しない{人|ひと}だ。',
          translationVi: 'Cô ấy không biết nên nói là thận trọng hay là nhút nhát nữa, tóm lại là người không hay thể hiện chính kiến của mình.',
          correctKey: 'a',
          grammarPoint: '～というか～というか、とにかく... (ngập ngừng chọn từ miêu tả tính cách)',
          explanationVi:
            'Hai tính cách gần nhau về biểu hiện bên ngoài (thận trọng vs nhút nhát) kèm từ khóa 「とにかく」 ở vế sau → chọn 「というか／というか」.',
          options: [
            { key: 'a', text: 'というか／というか', noteVi: 'Đúng: Do dự giữa hai cách mô tả tính cách, chốt bằng 「とにかく」.' },
            { key: 'b', text: 'といった／といった', noteVi: 'Sai cấu trúc và sai nghĩa.' },
            { key: 'c', text: 'にせよ／にせよ', noteVi: 'Sai sắc thái và kết nối (慎重 là tính từ đuôi な, không đi tự nhiên với とにかく như vậy).' },
          ],
        },
      ],
    },
  ],
};
