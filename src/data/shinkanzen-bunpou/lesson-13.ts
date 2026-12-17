import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson13: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-13',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}13{課|か} ～（{話題|わだい}）は — {練習|れんしゅう}',
  titleVi: 'Bài 13: Nói về chủ đề ~ (Bài tập thực hành)',
  subtitle: '22 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～とは, ～といえば, ～というと・～といえば・～といったら, ～（のこと）となると, ～といったら',
  sourcePages: 'Sách tr. 62–63 (PDF tr. 72–73) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l13-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～とは」 (Nói về ~ tức là / Định nghĩa khái niệm ~).',
      focusTag: '① ～とは',
      questions: [
        {
          id: 'skb-l13-1-1',
          number: 1,
          prompt: '「QOL」とは{生活|せいかつ}の{質|しつ}という(___)である。',
          translationVi: '"QOL" có nghĩa là chất lượng cuộc sống.',
          correctKey: 'c',
          grammarPoint: 'A とは B という意味である (định nghĩa từ ngữ/thuật ngữ)',
          explanationVi:
            '「～とは」 dùng để định nghĩa một thuật ngữ hay khái niệm, cuối câu thường kết thúc bằng **「～という意味である」** hoặc **「～のことである」** (ở đây là 「という意味である」). Không dùng 「というわけてある」 hay 「というものである」 cho định nghĩa từ vựng.',
          options: [
            { key: 'a', text: 'わけ', noteVi: 'Sai: 「というわけである」 diễn tả kết luận/lý lẽ, không dùng để dịch nghĩa thuật ngữ.' },
            { key: 'b', text: 'もの', noteVi: 'Sai: 「というものである」 dùng để nêu bản chất đạo lý chung.' },
            { key: 'c', text: '{意味|いみ}', noteVi: 'Đúng: 「〜という意味である」 = có nghĩa là...' },
          ],
        },
        {
          id: 'skb-l13-1-2',
          number: 2,
          prompt: '「{傾聴|けいちょう}」とは{耳|みみ}を{傾|かたむ}けて{熱心|ねっしん}に{聞|き}く(___)。',
          translationVi: '"Lắng nghe sâu (傾聴)" có nghĩa là chăm chú hướng tai lắng nghe một cách nhiệt thành.',
          correctKey: 'a',
          grammarPoint: 'A とは Vる + ということである (định nghĩa khái niệm bằng hành động)',
          explanationVi:
            'Khi giải thích định nghĩa của một từ bằng mệnh đề động từ, cuối câu đi với **「～ということである」** (hoặc 「～ことである」). 「というものである」 và 「というのである」 không dùng cho cấu trúc định nghĩa từ điển như thế này.',
          options: [
            { key: 'a', text: 'ということである', noteVi: 'Đúng: Cấu trúc định nghĩa chuẩn 「Aとは〜ということである」.' },
            { key: 'b', text: 'というものである', noteVi: 'Sai: Không dùng để giải thích nghĩa của từ.' },
            { key: 'c', text: 'というのである', noteVi: 'Sai: Dùng để giải thích nguyên nhân/sự việc, không phải định nghĩa.' },
          ],
        },
        {
          id: 'skb-l13-1-3',
          number: 3,
          prompt: '「{帰化|きか}」とは{希望|きぼう}してその{国|くに}の{国民|こくみん}になる(___)。',
          translationVi: '"Nhập tịch (帰化)" là việc tự nguyện trở thành công dân của quốc gia đó.',
          correctKey: 'a',
          grammarPoint: 'A とは Vる + ことである (là việc ~)',
          explanationVi:
            'Sau động từ 「なる」, muốn kết thúc câu định nghĩa ta dùng **「ことである」** (là việc...). Nếu muốn dùng 「意味である」 thì bắt buộc phải có 「という」 ở giữa (なるという意味である), nên câu b bị thiếu 「という」.',
          options: [
            { key: 'a', text: 'ことである', noteVi: 'Đúng: 「Vることである」 = là việc...' },
            { key: 'b', text: '{意味|いみ}である', noteVi: 'Sai kết nối: Phải là 「という意味である」 mới gắn sau động từ được.' },
            { key: 'c', text: 'のである', noteVi: 'Sai: 「のである」 dùng để giải thích lý do/tình huống, không dùng để định nghĩa.' },
          ],
        },
        {
          id: 'skb-l13-1-4',
          number: 4,
          prompt: '「おせち{料理|りょうり}」とは(___)。',
          translationVi: '"Món ăn Osechi" là món ăn thịnh soạn được ăn vào dịp năm mới ở Nhật Bản.',
          correctKey: 'b',
          grammarPoint: '～とは giải thích định nghĩa chung, khách quan (không phải kỷ niệm cá nhân hay chi tiết phụ)',
          explanationVi:
            'Câu định nghĩa bằng 「～とは」 phải giải thích **bản chất/định nghĩa tổng quát** của từ đó (日本で正月に食べるごちそうのことだ). Câu a chỉ nêu một chi tiết phụ, còn câu c là kỷ niệm cá nhân của người nói.',
          options: [
            { key: 'a', text: '{使|つか}われている{材料|ざいりょう}に{意味|いみ}がある', noteVi: 'Sai: Chỉ nói về chi tiết nguyên liệu, không phải định nghĩa tổng quát.' },
            { key: 'b', text: '{日本|にほん}で{正月|しょうがつ}に{食|た}べるごちそうのことだ', noteVi: 'Đúng: Định nghĩa rõ ràng, chuẩn mực và kết bằng 「～のことだ」.' },
            { key: 'c', text: '{母|はは}が{毎年|まいとし}{作|つく}ってくれたものだ', noteVi: 'Sai: Kỷ niệm cá nhân, không phải định nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l13-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～といえば」 (Nhắc đến ~ mới nhớ / Nói là ~ thì cũng đúng là ~).',
      focusTag: '② ～といえば',
      questions: [
        {
          id: 'skb-l13-2-1',
          number: 1,
          prompt: 'A「わたし、ピアノを{習|なら}い{始|はじ}めたんです。{楽|たの}しいですよ。」\nB「そうですか。ピアノといえば、(___)。」',
          translationVi: 'A: "Tôi mới bắt đầu học piano đấy. Vui lắm." — B: "Vậy à. Nhắc tới piano mới nhớ, nghe nói cậu Tanaka sắp kết hôn với một nghệ sĩ piano đấy."',
          correctKey: 'c',
          grammarPoint: 'N + といえば (nhắc đến N mới chợt nhớ ra một chuyện liên quan khác)',
          explanationVi:
            'Cách dùng chuyển chủ đề của 「～といえば」: mượn một từ đối phương vừa nói (ピアノ) để **chuyển sang một thông tin/chuyện khác có liên quan** (田中君がピアニストと結婚するそうですよ). Câu a và b chỉ là lời nhận xét trực tiếp về piano chứ không liên tưởng sang chuyện mới.',
          options: [
            { key: 'a', text: 'わたしはとても{好|す}きです', noteVi: 'Sai: Chỉ nêu cảm nghĩ trực tiếp, không chuyển sang chuyện liên quan mới.' },
            { key: 'b', text: 'いい{音|おと}ですね', noteVi: 'Sai: Chỉ nhận xét trực tiếp về tiếng đàn.' },
            { key: 'c', text: '{田中君|たなかくん}がピアニストと{結婚|けっこん}するそうですよ', noteVi: 'Đúng: Chợt nhớ ra tin tức mới có liên quan đến piano.' },
          ],
        },
        {
          id: 'skb-l13-2-2',
          number: 2,
          prompt: 'へー、{新|あたら}しいデジカメ{買|か}ったんですか。そうそう、(___)っていえば、この{間|あいだ}わたし、{写真|しゃしん}コンテストで{賞|しょう}をとったんですよ。',
          translationVi: 'Ồ, bạn mới mua máy ảnh kỹ thuật số mới à? À đúng rồi, nhắc tới máy ảnh mới nhớ, hôm trước tôi vừa đoạt giải trong cuộc thi ảnh đấy.',
          correctKey: 'b',
          grammarPoint: 'そうそう、Nっていえば (mượn từ khóa có liên quan từ câu trước để gợi chuyện)',
          explanationVi:
            'Đối phương vừa nhắc đến 「デジカメ」 (máy ảnh kỹ thuật số) → mượn danh từ chủ đề liên quan là 「カメラ」 (máy ảnh) để nối sang chuyện cuộc thi ảnh (カメラっていえば). 「買った」 là động từ không hợp làm chủ đề chuyển mạch ở đây, còn 「賞」 chưa hề được nhắc trước đó.',
          options: [
            { key: 'a', text: '{買|か}った', noteVi: 'Sai: Không lấy động từ 「買った」 để liên tưởng sang giải thưởng thi ảnh.' },
            { key: 'b', text: 'カメラ', noteVi: 'Đúng: Bắt nhịp từ 「デジカメ」 ở câu trước.' },
            { key: 'c', text: '{賞|しょう}', noteVi: 'Sai: Từ 「賞」 chưa xuất hiện trong ngữ cảnh trước.' },
          ],
        },
        {
          id: 'skb-l13-2-3',
          number: 3,
          prompt: 'A「あのお{宅|たく}の{犬|いぬ}、よくほえるね。」\nB「{犬|いぬ}といえば、(___)。」',
          translationVi: 'A: "Con chó nhà kia hay sủa nhỉ." — B: "Nhắc tới chó mới nhớ, gần nhà mình mới mở một cửa hàng thú cưng đấy."',
          correctKey: 'c',
          grammarPoint: 'Aといえば + chuyện mới liên quan đến A',
          explanationVi:
            'Tương tự câu 1, 「犬といえば」 dùng để **mở sang một câu chuyện mới có liên quan** (うちの近くにペットショップができたよ). Câu a và b chỉ bình luận quanh đặc điểm của con chó chứ không phải chuyện mới gợi nhớ ra.',
          options: [
            { key: 'a', text: 'かわいいね', noteVi: 'Sai: Chỉ là cảm thán trực tiếp.' },
            { key: 'b', text: 'ワンワンって{鳴|な}くね', noteVi: 'Sai: Chỉ nhắc lại điều hiển nhiên.' },
            { key: 'c', text: 'うちの{近|ちか}くにペットショップができたよ', noteVi: 'Đúng: Chuyển sang thông tin mới liên quan đến chó/thú cưng.' },
          ],
        },
        {
          id: 'skb-l13-2-4',
          number: 4,
          prompt: 'うちから{学校|がっこう}まで(___)けど、いい{運動|うんどう}になるから、たいてい{歩|ある}いていきます。',
          translationVi: 'Từ nhà tôi đến trường nói là xa thì cũng xa thật đấy, nhưng vì vận động tốt nên tôi hầu như toàn đi bộ.',
          correctKey: 'a',
          grammarPoint: 'AといえばAけど (nói là A thì cũng đúng là A đấy nhưng...)',
          explanationVi:
            'Cấu trúc lặp từ **「AといえばA」** dùng để thừa nhận một phần nhận định A trước khi đưa ra vế tương phản 「けど〜」 → 「遠いといえば遠い」 (nói là xa thì cũng xa đấy). Không phủ định lại ngay ở vế lặp (b, c).',
          options: [
            { key: 'a', text: '{遠|とお}いといえば{遠|とお}い', noteVi: 'Đúng: Cấu trúc chuẩn 「AといえばA」 (thừa nhận tạm thời).' },
            { key: 'b', text: '{遠|とお}いといえばそんなに{遠|とお}くない', noteVi: 'Sai cấu trúc: 「Aといえば」 phải lặp lại đúng từ A.' },
            { key: 'c', text: '{遠|とお}いといえばそんなに{近|ちか}くない', noteVi: 'Sai cấu trúc: Không lặp đúng từ 「遠い」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l13-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～というと・～といえば・～といったら」 (Nhắc đến ~ là nghĩ ngay tới ~ / Nói ~ tức là ý muốn xác nhận ~).',
      focusTag: '③ ～というと・～といえば・～といったら',
      questions: [
        {
          id: 'skb-l13-3-1',
          number: 1,
          prompt: 'ばらの{花|はな}といったら(___)。',
          translationVi: 'Nhắc tới hoa hồng là tôi nghĩ ngay đến mấy cái gai đâm đau.',
          correctKey: 'b',
          grammarPoint: 'N + といったら (hình ảnh liên tưởng đầu tiên khi nghe đến N)',
          explanationVi:
            '「～といったら」 diễn tả **điều đầu tiên bật ra trong đầu khi nghe thấy từ đó** → 「痛いとげのことを考えます」 (nghĩ đến những chiếc gai nhọn). Câu a là nhận xét hiện tại, câu c là câu hỏi kiến thức, không phải liên tưởng.',
          options: [
            { key: 'a', text: '{今|いま}、とてもきれいですね', noteVi: 'Sai: Chỉ tả hoa hồng hiện tại trước mắt.' },
            { key: 'b', text: '{痛|いた}いとげのことを{考|かんが}えます', noteVi: 'Đúng: Điều lập tức liên tưởng ra khi nhắc đến hoa hồng.' },
            { key: 'c', text: 'いつごろ{咲|さ}きますか', noteVi: 'Sai: Câu hỏi thông thường, không mang nghĩa liên tưởng.' },
          ],
        },
        {
          id: 'skb-l13-3-2',
          number: 2,
          prompt: 'ここに{身分|みぶん}を{証明|しょうめい}するものが{必要|ひつよう}と{書|か}いてありますが、{身分|みぶん}を{証明|しょうめい}するものというとパスポートでも(___)。',
          translationVi: 'Ở đây có ghi là cần giấy tờ chứng minh thân phận, vậy nói "giấy tờ chứng minh thân phận" thì hộ chiếu có được không ạ?',
          correctKey: 'a',
          grammarPoint: '～というと + câu hỏi xác nhận (～でしょうか・～ですね・～ですか)',
          explanationVi:
            'Khi dùng 「～というと」 để **xác nhận lại xem thứ mình hiểu có đúng với lời đối phương/văn bản nói hay không**, cuối câu phải là dạng hỏi xác nhận (**いいでしょうか** / いいんですよね). Câu b và c là câu khẳng định nên sai sắc thái.',
          options: [
            { key: 'a', text: 'いいでしょうか', noteVi: 'Đúng: Hỏi xác nhận lại thông tin một cách lịch sự.' },
            { key: 'b', text: 'いいです', noteVi: 'Sai: Câu khẳng định, không phải hỏi xác nhận.' },
            { key: 'c', text: 'いいですよ', noteVi: 'Sai: Lời trả lời/cho phép, không hợp vai người hỏi.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l13-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～（のこと）となると」 (Hễ cứ đụng tới chuyện ~ là thái độ thay đổi hẳn khác thường).',
      focusTag: '④ ～（のこと）となると',
      questions: [
        {
          id: 'skb-l13-4-1',
          number: 1,
          prompt: '{中山|なかやま}さんは{料理|りょうり}のこととなると(___)。',
          translationVi: 'Anh Nakayama hễ cứ đụng đến chuyện nấu nướng là bỗng nhiên trở nên cực kỳ nhiệt huyết.',
          correctKey: 'c',
          grammarPoint: 'N（のこと）となると + sự thay đổi thái độ khác thường',
          explanationVi:
            'Đặc trưng bắt buộc của 「～（のこと）となると」 là vế sau phải diễn tả **thái độ/hành động thay đổi đột ngột, khác hẳn bình thường** (急に熱心になる — bỗng trở nên nhiệt tình). Câu a (biết nhiều) và b (nhớ mẹ) chỉ là trạng thái thông thường, thiếu sự chuyển biến thái độ rõ rệt.',
          options: [
            { key: 'a', text: 'いろいろ{知|し}っている', noteVi: 'Sai: Trạng thái bình thường, không nhấn mạnh sự đổi thái độ.' },
            { key: 'b', text: 'お{母|かあ}さんを{思|おも}い{出|だ}すらしい', noteVi: 'Sai: Không thể hiện sự biến đổi thái độ khác thường.' },
            { key: 'c', text: '{急|きゅう}に{熱心|ねっしん}になる', noteVi: 'Đúng: Nhấn mạnh sự thay đổi thái độ đột ngột, khác hẳn thường ngày.' },
          ],
        },
        {
          id: 'skb-l13-4-2',
          number: 2,
          prompt: '{兄|あに}はバイクとなると(___)。',
          translationVi: 'Anh trai tôi hễ cứ dính tới xe mô tô là có bao nhiêu tiền cũng tiêu hết sạch.',
          correctKey: 'a',
          grammarPoint: 'Nとなると + hành vi cực đoan / khác thường',
          explanationVi:
            '「いくらでもお金を使ってしまう」 (tiêu bao nhiêu tiền cũng không tiếc) thể hiện rõ mức độ mê mẩn khác thường. Câu b (rất thích) và c (ngày nào cũng đi) chỉ là mô tả bình thường.',
          options: [
            { key: 'a', text: 'いくらでもお{金|かね}を{使|つか}ってしまう', noteVi: 'Đúng: Hành vi thái quá khác thường khi đụng đúng chủ đề.' },
            { key: 'b', text: 'とても{好|す}きだ', noteVi: 'Sai: Mô tả sở thích bình thường.' },
            { key: 'c', text: '{毎日乗|まいにちの}っている', noteVi: 'Sai: Thói quen bình thường.' },
          ],
        },
        {
          id: 'skb-l13-4-3',
          number: 3,
          prompt: '{母|はは}はお{金|かね}のこととなると(___)。',
          translationVi: 'Mẹ tôi hễ cứ đụng tới chuyện tiền bạc là sắc mặt lập tức sa sầm lại.',
          correctKey: 'b',
          grammarPoint: 'Nのこととなると + とたんに顔が曇る (thái độ thay đổi tức thì)',
          explanationVi:
            '「とたんに顔が曇る」 (lập tức sầm mặt xuống) diễn tả chính xác sự thay đổi thái độ ngay lập tức khi nhắc tới tiền bạc. Câu a nói về hoàn cảnh hiện tại nhất thời, câu c (có vẻ không quan tâm) không phải sự chuyển biến thái độ mạnh.',
          options: [
            { key: 'a', text: '{今|いま}、とても{困|こま}っているらしい', noteVi: 'Sai: Trạng thái hiện tại nhất thời, không phải phản ứng cố hữu.' },
            { key: 'b', text: 'とたんに{顔|かお}が{曇|くも}る', noteVi: 'Đúng: Phản ứng thay đổi sắc mặt rõ rệt ngay lập tức.' },
            { key: 'c', text: '{関心|かんしん}がないみたいだ', noteVi: 'Sai: Không diễn tả thái độ biến đổi đặc biệt.' },
          ],
        },
        {
          id: 'skb-l13-4-4',
          number: 4,
          prompt: '{中川|なかがわ}さんは{商売|しょうばい}のこととなると(___)。',
          translationVi: 'Anh Nakagawa hễ cứ đụng đến chuyện buôn bán là ánh mắt thay đổi hẳn (trở nên cực kỳ nghiêm túc/máu lửa).',
          correctKey: 'b',
          grammarPoint: '目の色が変わる (thay đổi ánh mắt/thái độ hoàn toàn)',
          explanationVi:
            'Thành ngữ 「目の色が変わる」 (sắc mắt thay đổi hẳn) là ví dụ kinh điển đi kèm 「～のこととなると」 để diễn tả sự biến đổi thái độ cực mạnh. Câu a và c chỉ là nhận xét tĩnh.',
          options: [
            { key: 'a', text: 'いい{営業|えいぎょう}マンだ', noteVi: 'Sai: Nhận xét nghề nghiệp tĩnh.' },
            { key: 'b', text: '{目|め}の{色|いろ}が{変|か}わる', noteVi: 'Đúng: Thái độ thay đổi hoàn toàn khác thường.' },
            { key: 'c', text: 'やる{気|き}がない', noteVi: 'Sai: Không nêu bật sự chuyển đổi thái độ.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l13-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～といったら」 (Nhấn mạnh mức độ phi thường, kinh ngạc của ~).',
      focusTag: '⑤ ～といったら',
      questions: [
        {
          id: 'skb-l13-5-1',
          number: 1,
          prompt: '{延長戦|えんちょうせん}で{負|ま}けたときの(___)といったら、{忘|わす}れようと{思|おも}っても{忘|わす}れられない。',
          translationVi: 'Nỗi cay cú lúc thua ở hiệp phụ thì khỏi phải nói, muốn quên cũng không thể nào quên nổi.',
          correctKey: 'a',
          grammarPoint: 'Danh từ (thường là tính từ hóa danh từ ～さ) + といったら',
          explanationVi:
            'Trước 「といったら」 (nhấn mạnh mức độ phi thường) BẮT BUỘC là **Danh từ** (như 悔しさ, 忙しさ, 驚き, 怖さ). Không dùng tính từ trực tiếp (残念だ, 悲しい).',
          options: [
            { key: 'a', text: '{悔|くや}しさ', noteVi: 'Đúng: Danh từ chỉ mức độ cảm xúc 「悔しさ」 + といったら.' },
            { key: 'b', text: '{残念|ざんねん}だ', noteVi: 'Sai kết nối: Không gắn tính từ đuôi な trước といったら (nhấn mạnh mức độ).' },
            { key: 'c', text: '{悲|かな}しい', noteVi: 'Sai kết nối: Tính từ đuôi い phải đổi thành danh từ 「悲しさ」.' },
          ],
        },
        {
          id: 'skb-l13-5-2',
          number: 2,
          prompt: '{学生時代|がくせいじだい}{初|はじ}めて{一人|ひとり}で{外国旅行|がいこくりょこう}をした。(___)といったら、{今思|いまおも}い{出|だ}してもおかしい。',
          translationVi: 'Thời sinh viên lần đầu tiên tôi đi du lịch nước ngoài một mình. Cái sự căng thẳng lúc đó thì thật là, đến giờ nhớ lại vẫn thấy buồn cười.',
          correctKey: 'a',
          grammarPoint: 'Danh từ chỉ trạng thái/cảm xúc (あの時の緊張) + といったら',
          explanationVi:
            'Cần một **cụm danh từ chỉ trạng thái/cảm xúc có mức độ** (あの時の緊張 — sự căng thẳng lúc đó). Câu b là mệnh đề động từ nên sai kết nối; câu c lấy trọng tâm là 「あの時」 (thời điểm) chứ không phải trạng thái có mức độ để cảm thán.',
          options: [
            { key: 'a', text: 'あの{時|とき}の{緊張|きんちょう}', noteVi: 'Đúng: Danh từ chỉ trạng thái cảm xúc 「緊張」.' },
            { key: 'b', text: 'あの{時|とき}は{緊張|きんちょう}した', noteVi: 'Sai kết nối: Phải là danh từ trước といったら.' },
            { key: 'c', text: '{緊張|きんちょう}したあの{時|とき}', noteVi: 'Sai trọng tâm: Danh từ chính là 「時」 (thời điểm), không đo mức độ được.' },
          ],
        },
        {
          id: 'skb-l13-5-3',
          number: 3,
          prompt: '{一人暮|ひとりぐ}らしを{始|はじ}めたころの{寂|さび}しさといったら、(___)。',
          translationVi: 'Nỗi cô đơn hồi mới bắt đầu sống một mình thì thật không sao tả xiết bằng lời.',
          correctKey: 'b',
          grammarPoint: 'Vế sau của ～といったら phải diễn tả mức độ phi thường (tránh lặp từ đơn giản)',
          explanationVi:
            'Vế sau của 「～といったら」 phải dùng cách diễn đạt nhấn mạnh **mức độ cực đại/không tưởng** (言葉にならないくらいだった — đến mức không nói nên lời). Câu a 「とても寂しかった」 lặp lại từ 「寂しさ」 và quá đơn điệu, câu c thì lệch nghĩa.',
          options: [
            { key: 'a', text: 'とても{寂|さび}しかった', noteVi: 'Sai tự nhiên: Lặp lại từ 「寂しさ」 và thiếu sắc thái nhấn mạnh cực độ.' },
            { key: 'b', text: '{言葉|ことば}にならないくらいだった', noteVi: 'Đúng: Nhấn mạnh mức độ phi thường "không nói nên lời".' },
            { key: 'c', text: '{今|いま}は{思|おも}い{出|だ}せない', noteVi: 'Sai nghĩa: Không nhấn mạnh được mức độ cô đơn.' },
          ],
        },
        {
          id: 'skb-l13-5-4',
          number: 4,
          prompt: '{日本|にほん}の{夏|なつ}の{蒸|む}し{暑|あつ}さといったら(___)。',
          translationVi: 'Cái nóng oi bức của mùa hè Nhật Bản thì thật sự không thể nào chịu đựng nổi.',
          correctKey: 'b',
          grammarPoint: '～といったら + mức độ phi thường (không dùng cho mức độ thấp/bình thường)',
          explanationVi:
            '「～といったら」 chỉ dùng để nhấn mạnh **mức độ cực kỳ cao/khác thường** (とても我慢できない — không thể chịu nổi), KHÔNG dùng để hạ thấp hay so sánh nhẹ (a, c).',
          options: [
            { key: 'a', text: 'わたしの{国|くに}よりはいい', noteVi: 'Sai: Làm giảm nhẹ mức độ, ngược chức năng của といったら.' },
            { key: 'b', text: 'とても{我慢|がまん}できない', noteVi: 'Đúng: Nhấn mạnh mức độ nóng ẩm cực kỳ khủng khiếp.' },
            { key: 'c', text: 'それほどでもない', noteVi: 'Sai: Phủ định mức độ cao.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l13-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 13.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l13-6-1',
          number: 1,
          prompt: 'ミカはケーキ(___)、ケーキ{屋|や}さんみたいに{詳|くわ}しく{説明|せつめい}を{始|はじ}める。',
          translationVi: 'Mika hễ cứ đụng tới chuyện bánh ngọt là bắt đầu giải thích tường tận cứ như chủ tiệm bánh vậy.',
          correctKey: 'c',
          grammarPoint: 'N + のこととなると (hễ nhắc đến chủ đề N là thái độ thay đổi hẳn)',
          explanationVi:
            'Vế sau diễn tả hành động say sưa khác thường (giải thích chi tiết như tiệm bánh) khi đụng tới chủ đề bánh ngọt → chọn 「のこととなると」.',
          options: [
            { key: 'a', text: 'とは', noteVi: 'Sai: Dùng để định nghĩa từ ngữ.' },
            { key: 'b', text: 'といえば', noteVi: 'Sai: Dùng để chuyển chủ đề hoặc liên tưởng chung.' },
            { key: 'c', text: 'のこととなると', noteVi: 'Đúng: Nhấn mạnh thái độ đặc biệt khi đụng đến chủ đề bánh ngọt.' },
          ],
        },
        {
          id: 'skb-l13-6-2',
          number: 2,
          prompt: '「{氷点|ひょうてん}」(___){液体|えきたい}が{氷|こおり}になる{温度|おんど}のことである。',
          translationVi: '"Điểm đóng băng (氷点)" là nhiệt độ mà tại đó chất lỏng chuyển thành băng.',
          correctKey: 'a',
          grammarPoint: '「Thuật ngữ」とは ～のことである (định nghĩa)',
          explanationVi:
            'Câu định nghĩa khoa học điển hình với từ trong ngoặc kép 「氷点」 và đuôi câu 「～のことである」 → chắc chắn là 「とは」.',
          options: [
            { key: 'a', text: 'とは', noteVi: 'Đúng: Định nghĩa thuật ngữ 「氷点」.' },
            { key: 'b', text: 'となると', noteVi: 'Sai: Không dùng để định nghĩa.' },
            { key: 'c', text: 'ということは', noteVi: 'Sai: Dùng để suy ra kết luận từ vế trước.' },
          ],
        },
        {
          id: 'skb-l13-6-3',
          number: 3,
          prompt: '{大勢|おおぜい}の{人|ひと}の{前|まえ}で{転|ころ}んだときの{恥|は}ずかしさ(___)、{思|おも}い{出|だ}したくもない。',
          translationVi: 'Cái sự xấu hổ lúc bị vấp ngã trước mặt bao nhiêu người thì thật là, đến nhớ lại tôi cũng không muốn.',
          correctKey: 'c',
          grammarPoint: 'Danh từ cảm xúc (恥ずかしさ) + といったら',
          explanationVi:
            'Nhấn mạnh mức độ xấu hổ tột độ đến mức không muốn nhớ lại → chuẩn mẫu 「～といったら」.',
          options: [
            { key: 'a', text: 'とは', noteVi: 'Sai: Không phải định nghĩa.' },
            { key: 'b', text: 'というと', noteVi: 'Sai: Không dùng để cảm thán mức độ phi thường.' },
            { key: 'c', text: 'といったら', noteVi: 'Đúng: Cảm thán mức độ xấu hổ cực độ.' },
          ],
        },
        {
          id: 'skb-l13-6-4',
          number: 4,
          prompt: 'A「もうすぐ{桜|さくら}が{咲|さ}くね。」\nB「{桜|さくら}(___)、この{間|あいだ}{桜|さくら}の{木|き}でできた{箱|はこ}を{買|か}ったんですよ。とても{気|き}に{入|い}っています。」',
          translationVi: 'A: "Sắp đến mùa hoa anh đào nở rồi nhỉ." — B: "Nhắc tới hoa anh đào mới nhớ, hôm trước tôi mới mua một chiếc hộp làm bằng gỗ anh đào đấy. Tôi ưng lắm."',
          correctKey: 'a',
          grammarPoint: 'N + といえば (mượn từ khóa của đối phương để chuyển sang chuyện liên quan)',
          explanationVi:
            'B mượn từ 「桜」 mà A vừa nhắc đến để nhớ ra và kể một câu chuyện mới có liên quan (mua hộp gỗ anh đào) → dùng 「といえば」. Không dùng 「というと」 cho chức năng chuyển sang chuyện mới kiểu này.',
          options: [
            { key: 'a', text: 'といえば', noteVi: 'Đúng: "Nhắc đến anh đào mới nhớ..." -> chuyển chủ đề liên quan.' },
            { key: 'b', text: 'というのは', noteVi: 'Sai: Dùng để định nghĩa/giải thích từ ngữ.' },
            { key: 'c', text: 'というと', noteVi: 'Sai: 「というと」 dùng để nêu hình ảnh liên tưởng chung hoặc hỏi xác nhận.' },
          ],
        },
      ],
    },
  ],
};
