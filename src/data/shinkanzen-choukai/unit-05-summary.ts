import type { ListeningUnit } from '../../types/content';

export const shinkanzenChoukaiUnit05Summary: ListeningUnit = {
  id: 'shinkanzen-choukai-u05-summary',
  bookId: 'shinkanzen-choukai',
  kind: 'listening',
  titleJp: 'V 「{概要理解|がいようりかい}」のスキルを{学|まな}ぶ',
  titleVi: 'Phần V: Kỹ năng Hiểu khái quát (概要理解)',
  subtitle: 'ステップアップ問題 1〜4・確認問題 (1)〜(3)（A81・B09〜B30）',
  sourcePages: 'pp. 62–84',
  tracks: [
    // =========================================================================
    // A81: ステップアップ問題1 — p. 69 (Script p. 21)
    // =========================================================================
    {
      id: 'skc-u05-t01',
      badge: 'ステップアップ問題 1',
      titleVi: 'Lưu ý khi sử dụng kính ngữ trong lớp học',
      audioSrc: '/audio/choukai/cd1/Track81.mp3',
      trackLabel: 'CD1 · A81',
      skillTipVi:
        'Kỹ năng V-1「例と例をまとめる言葉を聞き分けて、話題をつかむ」: Tách biệt các ví dụ cụ thể (「いただいてください」「先生はいかがいたしますか」「伺ってください」) khỏi từ/câu khái quát bao trùm toàn bài (「敬語を使うときは、それがだれの動作について言う言葉かを考えなければなりません」). Đáp án đúng luôn ở cấp độ khái quát, không sa vào một ví dụ đơn lẻ.',
      spokenNotes: [
        {
          expression: '冷めないうちに',
          meaningVi: 'tranh thủ lúc (cà phê) chưa nguội',
        },
        {
          expression: '〜てよいでしょうか',
          meaningVi: 'nói là ... có được không?',
        },
        {
          expression: 'いただく / 召し上がる',
          meaningVi: 'khiêm nhường ngữ (hành động của mình) vs. tôn kính ngữ (hành động của đối phương)',
        },
        {
          expression: '〜べきです',
          meaningVi: 'nên / phải làm gì (lời khuyên chuẩn mực)',
        },
      ],
      script: [
        {
          id: 'skc-u05-t01-s01',
          speaker: 'N',
          jp: '{授業|じゅぎょう}で{先生|せんせい}が{話|はな}しています。',
          vi: 'Thầy giáo đang giảng bài trong lớp học.',
        },
        {
          id: 'skc-u05-t01-s02',
          speaker: 'M',
          jp: 'だれかにコーヒーを{勧|すす}めながら「{冷|さ}めないうちに{飲|の}んでください」と{言|い}いたいとき、「{冷|さ}めないうちにいただいてください」と{言|い}ってよいでしょうか。{実|じつ}は{間違|まちが}った{敬語|けいご}なんですが、どうしてかわかりますか。',
          vi: 'Khi muốn mời ai đó uống cà phê và nói "Hãy uống lúc còn nóng (chưa nguội)", liệu nói là "冷めないうちにいただいてください" có được không? Thật ra đó là kính ngữ sai, các em có biết tại sao không?',
          isTrap: true,
        },
        {
          id: 'skc-u05-t01-s03',
          speaker: 'M',
          jp: '「いただく」はもともと{自分|じぶん}の{動作|どうさ}に{使|つか}う{言葉|ことば}なので、それを{相手|あいて}に{対|たい}して{使|つか}うのはおかしいんです。{相手|あいて}に{言|い}うなら「{召|め}し{上|あ}がってください」と{言|い}うべきです。',
          vi: '"いただく" vốn là từ dùng cho hành động của bản thân mình, nên dùng nó cho đối phương là sai. Nếu nói với đối phương thì phải dùng "召し上がってください".',
        },
        {
          id: 'skc-u05-t01-s04',
          speaker: 'M',
          jp: '「{先生|せんせい}はいかがいたしますか」や「{伺|うかが}ってください」も{同|おな}じですが、{敬語|けいご}を{使|つか}うときは、それがだれの{動作|どうさ}について{言|い}う{言葉|ことば}かを{考|かんが}えなければなりません。これが{反対|はんたい}になってしまうと、とてもおかしく{聞|き}こえます。',
          vi: '"先生はいかがいたしますか" hay "伺ってください" cũng tương tự: khi sử dụng kính ngữ, ta phải suy nghĩ xem từ đó nói về hành động của ai. Nếu bị đảo ngược thì nghe sẽ rất kỳ cục.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t01-s05',
          speaker: 'Q',
          jp: '{先生|せんせい}は{何|なに}について{話|はな}していますか。',
          vi: 'Thầy giáo đang nói về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u05-t01-q01',
          number: 1,
          prompt: '{先生|せんせい}は{何|なに}について{話|はな}していますか。',
          translationVi: 'Thầy giáo đang nói về điều gì?',
          options: [
            {
              key: '1',
              text: '「{飲|の}んでください」の{正|ただ}しい{敬語|けいご}',
              meaningVi: 'Kính ngữ đúng của "飲んでください"',
              noteVi:
                'Bẫy ví dụ hẹp! 「召し上がってください」chỉ là một ví dụ mở đầu, sau đó thầy còn đưa thêm「いかがいたしますか」「伺ってください」.',
            },
            {
              key: '2',
              text: '「いただいてください」のおかしさ',
              meaningVi: 'Sự kỳ cục của câu "いただいてください"',
              noteVi:
                'Bẫy ví dụ hẹp! Đây cũng chỉ là một trong 3 ví dụ minh họa cho nguyên tắc chung về kính ngữ.',
            },
            {
              key: '3',
              text: '{敬語|けいご}を{使|つか}う{相手|あいて}',
              meaningVi: 'Đối tượng cần dùng kính ngữ',
              noteVi:
                'Bẫy lệch trọng tâm! Bài không bàn về việc gặp ai thì dùng kính ngữ, mà nhấn mạnh phải phân biệt "hành động đó là của ai (mình hay đối phương)".',
            },
            {
              key: '4',
              text: '{敬語|けいご}を{話|はな}すとき{気|き}をつけること',
              meaningVi: 'Điều cần chú ý khi nói kính ngữ',
              noteVi:
                'Đúng! Câu chốt khái quát toàn bài là「敬語を使うときは、それがだれの動作について言う言葉かを考えなければなりません」(khi dùng kính ngữ phải chú ý xem từ đó chỉ hành động của ai).',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Thầy giáo đưa ra hàng loạt ví dụ kính ngữ sai (「いただいてください」「先生はいかがいたしますか」「伺ってください」) rồi tổng kết bằng câu chủ đề ở cuối: khi dùng kính ngữ, cần chú ý từ đó diễn tả hành động của ai (mình hay đối phương). Do đó đáp án bao quát đúng nhất là 4.',
          grammarPoint: 'Phân biệt ví dụ cụ thể (例) và câu khái quát chủ đề (例をまとめる言葉)',
        },
      ],
    },

    // =========================================================================
    // B09: ステップアップ問題2 — p. 75 (Script p. 24)
    // =========================================================================
    {
      id: 'skc-u05-t02',
      badge: 'ステップアップ問題 2',
      titleVi: 'Các phương thức di chuyển phát tán của thực vật',
      audioSrc: '/audio/choukai/cd2/Track09.mp3',
      trackLabel: 'CD2 · B09',
      skillTipVi:
        'Kỹ năng V-2「キーワードを関連づけて、話の構造をつかむ」: Nối các từ khóa thành cấu trúc cây: Chủ đề gốc「さまざまな移動方法」(các cách di chuyển của thực vật) chia làm 3 nhánh ngang hàng: ① 自分の力 (tự bật hạt), ② 風の力 (nhờ gió như bồ công anh), ③ 動物を利用 (bám vào thú hoặc nhờ thú ăn quả). Đáp án đúng phải là nút gốc bao trùm cả 3 nhánh.',
      spokenNotes: [
        {
          expression: '生活範囲（せいかつはんい）を広げる',
          meaningVi: 'mở rộng phạm vi sinh sống / phân bố',
        },
        {
          expression: '〜を身につけている',
          meaningVi: 'sở hữu / trang bị (khả năng, phương thức)',
        },
        {
          expression: '〜もあれば、〜もある',
          meaningVi: 'có loài thì ..., cũng có loài thì ... (liệt kê các nhánh ví dụ)',
        },
        {
          expression: 'まき散らす（まきちらす）',
          meaningVi: 'rải ra / phát tán khắp nơi',
        },
      ],
      script: [
        {
          id: 'skc-u05-t02-s01',
          speaker: 'N',
          jp: 'テレビで{女|おんな}の{人|ひと}が{話|はな}しています。',
          vi: 'Một người phụ nữ đang nói chuyện trên truyền hình.',
        },
        {
          id: 'skc-u05-t02-s02',
          speaker: 'F',
          jp: '{動物|どうぶつ}は{自分|じぶん}で{動|うご}いて{生活|せいかつ}の{場所|ばしょ}を{変|か}えることができますが、{植物|しょくぶつ}はそれができません。',
          vi: 'Động vật có thể tự di chuyển để thay đổi nơi sinh sống, còn thực vật thì không thể làm vậy.',
          isTrap: true,
        },
        {
          id: 'skc-u05-t02-s03',
          speaker: 'F',
          jp: 'でも、{自分|じぶん}で{動|うご}けない{植物|しょくぶつ}も、{親|おや}から{離|はな}れて{生活範囲|せいかつはんい}を{広|ひろ}げるために、さまざまな{移動方法|いどうほうほう}を{身|み}につけています。',
          vi: 'Thế nhưng, ngay cả thực vật không thể tự di chuyển cũng đã trang bị nhiều phương pháp di chuyển khác nhau để rời xa cây mẹ và mở rộng phạm vi sinh sống.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t02-s04',
          speaker: 'F',
          jp: '{種|たね}が{割|わ}れて{遠|とお}くへ{飛|と}ぶなど{自分|じぶん}の{力|ちから}だけで{動|うご}くものもあれば、たんぽぽのように{風|かぜ}の{力|ちから}を{利用|りよう}して、{遠|とお}くに{飛|と}ばされて、{親|おや}の{植物|しょくぶつ}から{数百|すうひゃく}メートルも{離|はな}れたところで{成長|せいちょう}するものもあります。',
          vi: 'Có loài chỉ dùng sức của chính mình như tách vỏ hạt bắn ra xa; cũng có loài tận dụng sức gió như bồ công anh, bị thổi bay đi xa và phát triển ở nơi cách cây mẹ tới vài trăm mét.',
        },
        {
          id: 'skc-u05-t02-s05',
          speaker: 'F',
          jp: 'また、そばを{通|とお}った{動物|どうぶつ}にくっついて{遠|とお}くに{運|はこ}んでもらうとか、{甘|あま}い{実|み}をつけて{食|た}べられ、ふんとしてまき{散|ち}らしてもらうなど、{動物|どうぶつ}を{利用|りよう}して{移動|いどう}するものもあります。',
          vi: 'Ngoài ra, cũng có loài di chuyển nhờ động vật, chẳng hạn như bám vào con vật đi ngang qua để được mang đi xa, hay kết trái ngọt cho chúng ăn rồi phát tán theo phân.',
        },
        {
          id: 'skc-u05-t02-s06',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          vi: 'Người phụ nữ đang nói về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u05-t02-q01',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          translationVi: 'Người phụ nữ đang nói về điều gì?',
          options: [
            {
              key: '1',
              text: '{植物|しょくぶつ}が{動物|どうぶつ}と{違|ちが}う{点|てん}',
              meaningVi: 'Điểm khác nhau giữa thực vật và động vật',
              noteVi:
                'Bẫy câu mở đầu! Việc so sánh động vật tự di chuyển được còn thực vật thì không chỉ là câu dẫn (導入) trước từ chuyển tiếp「でも」.',
            },
            {
              key: '2',
              text: '{植物|しょくぶつ}が{育|そだ}つ{範囲|はんい}',
              meaningVi: 'Phạm vi phát triển của thực vật',
              noteVi:
                'Bẫy chi tiết phụ! 「生活範囲を広げるために」là mục đích, và "vài trăm mét" chỉ là một chi tiết nhỏ trong ví dụ bồ công anh.',
            },
            {
              key: '3',
              text: '{植物|しょくぶつ}が{移動|いどう}する{方法|ほうほう}',
              meaningVi: 'Phương pháp di chuyển của thực vật',
              noteVi:
                'Đúng! Câu chủ đề sau「でも」nêu rõ「さまざまな移動方法を身につけています」, theo sau là 3 phương pháp: tự lực, nhờ gió, nhờ động vật.',
            },
            {
              key: '4',
              text: '{植物|しょくぶつ}が{動物|どうぶつ}を{利用|りよう}する{方法|ほうほう}',
              meaningVi: 'Cách thực vật lợi dụng động vật',
              noteVi:
                'Bẫy nhánh đơn lẻ! Lợi dụng động vật chỉ là 1 trong 3 cách di chuyển được nhắc ở cuối bài, không bao quát toàn bộ nội dung.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Sau câu dẫn tương phản bằng「でも」, người nói nêu thẳng chủ đề「さまざまな移動方法を身につけています」(nhiều phương pháp di chuyển của thực vật), rồi liệt kê song song 3 nhóm: tự bắn hạt, nhờ sức gió và nhờ động vật. Vì vậy đáp án bao trùm cấu trúc bài là 3.',
          grammarPoint: 'Cấu trúc tổng–phân (総論→各論): 「さまざまな移動方法」→ 「〜もあれば、〜もある。また、〜もある」',
        },
      ],
    },

    // =========================================================================
    // B18: ステップアップ問題3 — p. 78 (Script p. 26)
    // =========================================================================
    {
      id: 'skc-u05-t03',
      badge: 'ステップアップ問題 3',
      titleVi: 'Ưu điểm của nồi nấu không nước (無水鍋)',
      audioSrc: '/audio/choukai/cd2/Track18.mp3',
      trackLabel: 'CD2 · B18',
      skillTipVi:
        'Kỹ năng V-3「文を関連づけて、話の主題をまとめる」: Liên kết các câu liệt kê để rút ra chủ đề. Nhân viên bán hàng liên tiếp nêu các điểm tốt của「無水鍋」(nồi không nước): luộc nhanh dưới 1/3 thời gian → tiết kiệm gas, điện, nước → giữ nguyên dinh dưỡng → thân thiện với sức khỏe, trái đất và ví tiền. Tất cả gom về「無水鍋の長所」(ưu điểm của nồi không nước).',
      spokenNotes: [
        {
          expression: '深なべ（ふかなべ）',
          meaningVi: 'nồi sâu lòng (loại nồi thông thường dùng để so sánh)',
        },
        {
          expression: '無水鍋（むすいなべ）',
          meaningVi: 'nồi nấu không cần nước (tận dụng độ ẩm tự nhiên của thực phẩm)',
        },
        {
          expression: '水気（みずけ）',
          meaningVi: 'chút nước đọng lại (sau khi rửa rau)',
        },
        {
          expression: 'お財布（さいふ）に優しい',
          meaningVi: 'thân thiện với ví tiền (tiết kiệm chi phí)',
        },
      ],
      script: [
        {
          id: 'skc-u05-t03-s01',
          speaker: 'N',
          jp: 'デパートで{店員|てんいん}が{話|はな}しています。',
          vi: 'Nhân viên bán hàng đang giới thiệu sản phẩm ở trung tâm thương mại.',
        },
        {
          id: 'skc-u05-t03-s02',
          speaker: 'F',
          jp: 'えー、これ、{普通|ふつう}の{深|ふか}なべと{同|おな}じように{見|み}えますね。{実|じつ}は{無水鍋|むすいなべ}と{言|い}って{使|つか}い{方|かた}が{違|ちが}うんです。',
          vi: 'À, chiếc nồi này trông giống nồi sâu lòng bình thường nhỉ. Thật ra nó gọi là nồi không nước và cách dùng khác hẳn đấy ạ.',
          isTrap: true,
        },
        {
          id: 'skc-u05-t03-s03',
          speaker: 'F',
          jp: '{無水|むすい}、つまり{水|みず}がないということからわかるように、{野菜|やさい}をゆでるときに、{水|みず}がほとんど{要|い}りません。',
          vi: 'Đúng như tên gọi "vô thủy", tức là không có nước, khi luộc rau ta hầu như không cần cho nước.',
        },
        {
          id: 'skc-u05-t03-s04',
          speaker: 'F',
          jp: 'このように{洗|あら}ったときの{水気|みずけ}だけでゆでることができ、お{湯|ゆ}を{沸|わ}かす{時間|じかん}が{必要|ひつよう}ないので、{深|ふか}なべの3{分|ぶん}の1{以下|いか}の{時間|じかん}でゆでられます。',
          vi: 'Như thế này, chỉ cần chút nước còn đọng lại lúc rửa rau là có thể luộc được, lại không tốn thời gian đun sôi nước nên thời gian luộc chỉ bằng chưa đến 1/3 so với nồi sâu lòng thường.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t03-s05',
          speaker: 'F',
          jp: 'ガス{代|だい}や{電気代|でんきだい}、{水道代|すいどうだい}も{節約|せつやく}できます。そのうえ、{栄養|えいよう}も{水|みず}に{溶|と}けないで{野菜|やさい}に{残|のこ}ったままなんですね。{健康|けんこう}にも{地球|ちきゅう}にも、そしてお{財布|さいふ}にも{優|やさ}しい{無水鍋|むすいなべ}です。',
          vi: 'Tiền gas, tiền điện và cả tiền nước cũng tiết kiệm được. Hơn nữa, chất dinh dưỡng không bị hòa tan vào nước mà vẫn giữ nguyên trong rau. Đây là chiếc nồi không nước vừa tốt cho sức khỏe, vừa thân thiện với trái đất lẫn ví tiền của bạn.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t03-s06',
          speaker: 'Q',
          jp: '{店員|てんいん}は{何|なに}について{説明|せつめい}していますか。',
          vi: 'Nhân viên bán hàng đang giải thích về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u05-t03-q01',
          number: 1,
          prompt: '{店員|てんいん}は{何|なに}について{説明|せつめい}していますか。',
          translationVi: 'Nhân viên bán hàng đang giải thích về điều gì?',
          options: [
            {
              key: '1',
              text: '{深|ふか}なべの{長所|ちょうしょ}',
              meaningVi: 'Ưu điểm của nồi sâu lòng',
              noteVi:
                'Bẫy nhầm đối tượng! 「深なべ」chỉ được nhắc làm mốc so sánh để làm nổi bật ưu điểm của「無水鍋」.',
            },
            {
              key: '2',
              text: '{深|ふか}なべの{短所|たんしょ}',
              meaningVi: 'Nhược điểm của nồi sâu lòng',
              noteVi:
                'Bẫy nhầm đối tượng! Trọng tâm bài giới thiệu sản phẩm không phải là chê nồi sâu lòng mà là quảng bá nồi không nước.',
            },
            {
              key: '3',
              text: '{無水鍋|むすいなべ}の{長所|ちょうしょ}',
              meaningVi: 'Ưu điểm của nồi không nước',
              noteVi:
                'Đúng! Toàn bộ bài liệt kê hàng loạt ưu điểm của nồi không nước: nhanh gấp 3 lần, tiết kiệm điện/gas/nước, giữ nguyên dinh dưỡng, tốt cho sức khỏe và ví tiền.',
            },
            {
              key: '4',
              text: '{無水鍋|むすいなべ}の{短所|たんしょ}',
              meaningVi: 'Nhược điểm của nồi không nước',
              noteVi:
                'Sai hoàn toàn! Không có bất kỳ nhược điểm nào của nồi không nước được đề cập.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Bối cảnh là nhân viên bán hàng đang giới thiệu「無水鍋」tại trung tâm thương mại. Các câu liên tiếp được nối bằng「そのうえ」đều nêu mặt tích cực (nhanh hơn, tiết kiệm hóa đơn, giữ dinh dưỡng, thân thiện sức khỏe – môi trường – ví tiền), nên chủ đề chính là「無水鍋の長所」(đáp án 3).',
          grammarPoint: 'Bối cảnh「デパートで店員が話す」+ chuỗi liệt kê ưu điểm「〜できます。そのうえ、〜」',
        },
      ],
    },

    // =========================================================================
    // B23: ステップアップ問題4 — p. 81 (Script p. 27)
    // =========================================================================
    {
      id: 'skc-u05-t04',
      badge: 'ステップアップ問題 4',
      titleVi: 'Quan điểm về việc nên bỏ quy định "ghế ưu tiên"',
      audioSrc: '/audio/choukai/cd2/Track23.mp3',
      trackLabel: 'CD2 · B23',
      skillTipVi:
        'Kỹ năng V-4「表現を手がかりに意見や主張を聞き取る」: Phân biệt ý kiến chung (一般論) với chủ trương thật của người nói qua từ nối đối lập và kết câu: Câu đầu giải thích mục đích chung của「優先席」(〜のでしょう) → chuyển ý bằng「けれども」(tuy nhiên) chỉ ra mặt trái → chốt chủ trương sau「ですから」(vì vậy) +「〜ほうがいいのではないでしょうか」(chẳng phải nên... sao?).',
      spokenNotes: [
        {
          expression: '優先席（ゆうせんせき）',
          meaningVi: 'ghế ưu tiên (trên tàu điện, xe buýt)',
        },
        {
          expression: '体の不自由な人（からだのふじゆうなひと）',
          meaningVi: 'người khuyết tật / người gặp khó khăn về vận động',
        },
        {
          expression: '遠慮なく（えんりょなく）',
          meaningVi: 'không cần ngại ngùng',
        },
        {
          expression: '〜ほうがいいのではないでしょうか',
          meaningVi: 'chẳng phải nên ... thì tốt hơn sao? (mẫu câu nêu chủ trương rất hay gặp ở N2)',
        },
      ],
      script: [
        {
          id: 'skc-u05-t04-s01',
          speaker: 'N',
          jp: '{男|おとこ}の{人|ひと}が{優先席|ゆうせんせき}について{話|はな}しています。',
          vi: 'Một người đàn ông đang nói về ghế ưu tiên.',
        },
        {
          id: 'skc-u05-t04-s02',
          speaker: 'M',
          jp: '{電車|でんしゃ}やバスには、お{年寄|としよ}りや{体|からだ}の{不自由|ふじゆう}な{人|ひと}のための「{優先席|ゆうせんせき}」と{呼|よ}ばれる{席|せき}があります。{席|せき}を{必要|ひつよう}としている{人|ひと}が{遠慮|えんりょ}なく{優先的|ゆうせんてき}に{座|すわ}れるようにこういう{席|せき}を{作|つく}ったのでしょう。',
          vi: 'Trên tàu điện và xe buýt có loại ghế gọi là "ghế ưu tiên" dành cho người già và người khuyết tật. Có lẽ người ta tạo ra loại ghế này để những người cần chỗ ngồi có thể yên tâm ngồi ưu tiên mà không phải ngại ngùng.',
          isTrap: true,
        },
        {
          id: 'skc-u05-t04-s03',
          speaker: 'M',
          jp: 'けれども、{優先席|ゆうせんせき}があるのだからほかの{席|せき}は{譲|ゆず}らなくてもいいと{思|おも}っている{人|ひと}がいるような{気|き}がします。それでは{必要|ひつよう}な{人|ひと}が{本当|ほんとう}に{座|すわ}れることにはなりません。',
          vi: 'Tuy nhiên, tôi có cảm giác có những người nghĩ rằng vì đã có ghế ưu tiên rồi nên các ghế khác không cần nhường cũng được. Nếu vậy thì những người cần thực sự vẫn không có chỗ ngồi.',
        },
        {
          id: 'skc-u05-t04-s04',
          speaker: 'M',
          jp: 'ですから、{優先席|ゆうせんせき}などと{決|き}めずに、いつでも{必要|ひつよう}な{人|ひと}に{席|せき}を{譲|ゆず}るようにしたほうがいいのではないでしょうか。どんな{席|せき}でも{譲|ゆず}り{合|あ}う{社会|しゃかい}であれば、それは{必要|ひつよう}ないのです。',
          vi: 'Vì vậy, chẳng phải tốt hơn hết là không quy định ghế ưu tiên gì cả, mà lúc nào cũng sẵn sàng nhường chỗ cho người cần hay sao? Nếu là một xã hội mà ai cũng nhường nhau ở bất kỳ chiếc ghế nào, thì ghế ưu tiên đâu cần thiết nữa.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t04-s05',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}はどのように{考|かんが}えていますか。',
          vi: 'Người đàn ông suy nghĩ như thế nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u05-t04-q01',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}はどのように{考|かんが}えていますか。',
          translationVi: 'Người đàn ông suy nghĩ như thế nào?',
          options: [
            {
              key: '1',
              text: '{必要|ひつよう}な{人|ひと}が{座|すわ}りやすいので、{優先席|ゆうせんせき}を{作|つく}ったほうがいい',
              meaningVi: 'Vì người cần sẽ dễ ngồi hơn nên lập ghế ưu tiên thì tốt hơn',
              noteVi:
                'Bẫy ý kiến chung (一般論)! Đây chỉ là phỏng đoán về lý do ban đầu tạo ra ghế ưu tiên, ngay sau đó bị người nói phản biện bằng「けれども」.',
            },
            {
              key: '2',
              text: '{優先席|ゆうせんせき}があったほうが、ほかの{人|ひと}に{譲|ゆず}りやすい',
              meaningVi: 'Có ghế ưu tiên thì dễ nhường cho người khác hơn',
              noteVi:
                'Ngược ý bài! Người nói cho rằng chính vì có ghế ưu tiên nên nhiều người ngồi ghế thường lại nghĩ không cần nhường.',
            },
            {
              key: '3',
              text: '{優先席|ゆうせんせき}に{座|すわ}っていなければ、{席|せき}は{譲|ゆず}らなくてもいい',
              meaningVi: 'Nếu không ngồi ở ghế ưu tiên thì không cần nhường chỗ',
              noteVi:
                'Bẫy nhầm chủ thể quan điểm! Đây là suy nghĩ của「思っている人」(một số người khác) mà người nói đang phê phán.',
            },
            {
              key: '4',
              text: '{優先席|ゆうせんせき}をなくして、{席|せき}を{譲|ゆず}り{合|あ}うようにしたほうがいい',
              meaningVi: 'Nên bỏ ghế ưu tiên đi và tạo thói quen nhường chỗ cho nhau',
              noteVi:
                'Đúng! Khớp trực tiếp với câu chốt sau「ですから」: 「優先席などと決めずに、いつでも必要な人に席を譲るようにしたほうがいいのではないでしょうか」.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Cấu trúc bài rõ ràng theo công thức phản biện: mục đích ban đầu (〜のでしょう) → mặt trái (けれども〜) → chủ trương của người nói (ですから、優先席などと決めずに〜譲るようにしたほうがいいのではないでしょうか). Nên đáp án đúng là 4.',
          grammarPoint: 'Từ khóa dẫn chủ trương: 「けれども」→「ですから」+「〜ほうがいいのではないでしょうか」',
        },
      ],
    },

    // =========================================================================
    // B28: 確認問題 (1) — p. 84 (Script p. 29)
    // =========================================================================
    {
      id: 'skc-u05-t05',
      badge: '確認問題 (1)',
      titleVi: 'Cách đặt tên cho các màu sắc từ 3 màu cơ bản',
      audioSrc: '/audio/choukai/cd2/Track28.mp3',
      trackLabel: 'CD2 · B28',
      skillTipVi:
        'Chú ý câu hỏi dẫn dắt (問いかけ) ở giữa bài:「では、これらの色の名前はどうやってつけられたのでしょうか。」(Vậy tên gọi của những màu sắc này được đặt ra như thế nào?). Trong dạng 概要理解, câu hỏi tự đặt của diễn giả hầu như luôn chỉ thẳng vào chủ đề chính của bài nói; phần mở đầu về cách pha 3 màu cơ bản chỉ là nền dẫn nhập.',
      spokenNotes: [
        {
          expression: '色の3原色（いろのさんげんしょく）',
          meaningVi: '3 màu cơ bản (đỏ, vàng, xanh lam)',
        },
        {
          expression: '〜と〜を組み合わせて混ぜる',
          meaningVi: 'kết hợp và trộn ... với ...',
        },
        {
          expression: '桃色（ももいろ） / 水色（みずいろ）',
          meaningVi: 'màu hồng đào / màu xanh nước biển nhạt',
        },
        {
          expression: '〜をイメージしたもの',
          meaningVi: 'thứ gợi hình ảnh / liên tưởng từ ...',
        },
      ],
      script: [
        {
          id: 'skc-u05-t05-s01',
          speaker: 'N',
          jp: 'テレビで{男|おとこ}の{人|ひと}が{話|はな}しています。',
          vi: 'Một người đàn ông đang nói chuyện trên truyền hình.',
        },
        {
          id: 'skc-u05-t05-s02',
          speaker: 'M',
          jp: '{赤|あか}、{黄色|きいろ}、{青|あお}を{色|いろ}の3{原色|げんしょく}と{呼|よ}びますが、この3{原色|げんしょく}を{組|く}み{合|あ}わせて{混|ま}ぜるといろいろな{色|いろ}ができます。{例|たと}えば{赤|あか}と{黄色|きいろ}を{混|ま}ぜるとオレンジ{色|いろ}ができます。また、{白|しろ}を{加|くわ}えると{別|べつ}の{色|いろ}が{生|う}まれます。{赤|あか}が{桃色|ももいろ}になったり、{青|あお}が{水色|みずいろ}になったりするのです。',
          vi: 'Đỏ, vàng, xanh lam được gọi là 3 màu cơ bản; khi kết hợp và pha trộn 3 màu này sẽ tạo ra rất nhiều màu sắc. Chẳng hạn trộn đỏ với vàng ra màu cam. Ngoài ra, thêm màu trắng sẽ sinh ra màu khác: đỏ thành màu hồng đào, xanh lam thành màu xanh nước.',
          isTrap: true,
        },
        {
          id: 'skc-u05-t05-s03',
          speaker: 'M',
          jp: 'では、これらの{色|いろ}の{名前|なまえ}はどうやってつけられたのでしょうか。',
          vi: 'Vậy thì, tên gọi của những màu sắc này đã được đặt ra bằng cách nào?',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t05-s04',
          speaker: 'M',
          jp: '{色|いろ}の3{原色|げんしょく}は{何|なに}かをイメージしたものではありませんが、3{原色|げんしょく}から{作|つく}られた{色|いろ}は、{実|じつ}は{自然|しぜん}の{中|なか}にあるものを{色|いろ}の{名前|なまえ}にしているものが{多|おお}いんです。{桃色|ももいろ}と{言|い}えば、{説明|せつめい}しなくてもどんな{色|いろ}かすぐわかりますね。',
          vi: 'Ba màu cơ bản không lấy hình ảnh từ sự vật nào, nhưng các màu được tạo ra từ 3 màu cơ bản thật ra lại có rất nhiều màu lấy tên của sự vật có trong tự nhiên. Hễ nói "màu đào" (桃色) thì chẳng cần giải thích ai cũng hiểu ngay đó là màu gì nhỉ.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t05-s05',
          speaker: 'Q',
          jp: '{男|おとこ}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          vi: 'Người đàn ông đang nói về điều gì?',
        },
      ],
      questions: [
        {
          id: 'skc-u05-t05-q01',
          number: 1,
          prompt: '{男|おとこ}の{人|ひと}は{何|なに}について{話|はな}していますか。',
          translationVi: 'Người đàn ông đang nói về điều gì?',
          options: [
            {
              key: '1',
              text: '{色|いろ}の{呼|よ}び{方|かた}',
              meaningVi: 'Cách gọi tên màu sắc',
              noteVi:
                'Đúng! Câu hỏi dẫn chủ đề「これらの色の名前はどうやってつけられたのでしょうか」và phần giải thích sau「実は」đều nói về cách đặt tên / gọi tên các màu sắc.',
            },
            {
              key: '2',
              text: '{色|いろ}の{混|ま}ぜ{方|かた}',
              meaningVi: 'Cách pha trộn màu sắc',
              noteVi:
                'Bẫy phần mở đầu! Việc trộn đỏ + vàng ra cam hay thêm trắng chỉ để giới thiệu các màu như オレンジ色、桃色、水色 trước khi đi vào chủ đề tên gọi.',
            },
            {
              key: '3',
              text: '{桃色|ももいろ}という{名前|なまえ}の{由来|ゆらい}',
              meaningVi: 'Nguồn gốc của tên gọi "màu đào"',
              noteVi:
                'Bẫy ví dụ quá hẹp! 「桃色」chỉ là một ví dụ minh họa bên cạnh オレンジ色、水色.',
            },
            {
              key: '4',
              text: '3{原色|げんしょく}の{使|つか}い{方|かた}',
              meaningVi: 'Cách sử dụng 3 màu cơ bản',
              noteVi:
                'Sai trọng tâm! Bài không hướng dẫn cách dùng 3 màu cơ bản trong hội họa hay thiết kế.',
            },
          ],
          correctKey: '1',
          explanationVi:
            'Nửa đầu bài chỉ làm nền giới thiệu các màu pha từ 3 màu cơ bản. Trọng tâm thực sự bắt đầu từ câu hỏi chuyển hướng「では、これらの色の名前はどうやってつけられたのでしょうか」và câu giải thích「自然の中にあるものを色の名前にしているものが多いんです」→ tương đương với「色の呼び方」(đáp án 1).',
          grammarPoint: 'Câu hỏi dẫn chủ đề「では、〜はどうやって〜のでしょうか」+ paraphrasing「名前のつけ方」＝「呼び方」',
        },
      ],
    },

    // =========================================================================
    // B29: 確認問題 (2) — p. 84 (Script p. 29)
    // =========================================================================
    {
      id: 'skc-u05-t06',
      badge: '確認問題 (2)',
      titleVi: 'Ý tưởng lập câu lạc bộ đồ ngọt dành cho nam giới',
      audioSrc: '/audio/choukai/cd2/Track29.mp3',
      trackLabel: 'CD2 · B29',
      skillTipVi:
        'Kỹ năng phân biệt định kiến xã hội / thế hệ trước với quan điểm của người nói: Người đàn ông nhắc tới định kiến「恥ずかしいと思う人が多い」「甘いものは男らしくない、男なら酒を飲め」(tất cả đều là bẫy nếu chọn theo từ khóa), rồi chốt quan điểm bản thân ở lượt nói cuối bằng「〜必要はないんじゃないでしょうか。わたしがこの会を作ったのはそういうわけなんです」.',
      spokenNotes: [
        {
          expression: '〜といった（甘いもの）',
          meaningVi: 'những thứ như là ... (liệt kê ví dụ)',
        },
        {
          expression: 'かっこわるい',
          meaningVi: 'không ngầu / trông mất mặt, quê mùa',
        },
        {
          expression: '〜ようとしませんでした',
          meaningVi: 'nhất quyết không chịu làm ... (ý chí phủ định)',
        },
        {
          expression: '〜んじゃないでしょうか',
          fullForm: '〜のではないでしょうか',
          meaningVi: 'chẳng phải là ... hay sao? (nêu ý kiến mềm mỏng nhưng chắc chắn)',
        },
      ],
      script: [
        {
          id: 'skc-u05-t06-s01',
          speaker: 'N',
          jp: 'テレビで{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。',
          vi: 'Một người phụ nữ và một người đàn ông đang trò chuyện trên truyền hình.',
        },
        {
          id: 'skc-u05-t06-s02',
          speaker: 'F',
          jp: '{竹中|たけなか}さんは{男性|だんせい}のための{面白|おもしろ}いクラブを{作|つく}られたそうですね。',
          vi: 'Nghe nói anh Takenaka đã lập ra một câu lạc bộ rất thú vị dành cho nam giới ạ?',
        },
        {
          id: 'skc-u05-t06-s03',
          speaker: 'M',
          jp: 'ええ。{子|こ}どものころから、ケーキなんかが{大好|だいす}きでして。',
          vi: 'Vâng. Từ hồi nhỏ tôi đã cực kỳ thích những món như bánh ngọt rồi.',
        },
        {
          id: 'skc-u05-t06-s04',
          speaker: 'F',
          jp: '「{男性|だんせい}のための」というのは？',
          vi: 'Còn ý nghĩa của "dành cho nam giới" là sao ạ?',
        },
        {
          id: 'skc-u05-t06-s05',
          speaker: 'M',
          jp: 'はい。{女性|じょせい}がケーキやアイスクリームといった{甘|あま}いものを{楽|たの}しむのは{一般的|いっぱんてき}ですが、ふつう、そういう{店|みせ}に{男性|だんせい}が1{人|ひとり}で{入|はい}るのは、{恥|は}ずかしいと{思|おも}う{人|ひと}が{多|おお}いでしょう？',
          vi: 'Vâng. Phụ nữ thưởng thức đồ ngọt như bánh kem hay kem thì rất bình thường, nhưng thông thường, nhiều người nghĩ đàn ông mà vào những quán như vậy một mình thì ngại lắm đúng không?',
          isTrap: true,
        },
        {
          id: 'skc-u05-t06-s06',
          speaker: 'F',
          jp: 'そうですね。',
          vi: 'Đúng là vậy ạ.',
        },
        {
          id: 'skc-u05-t06-s07',
          speaker: 'M',
          jp: '{実|じつ}はわたしの{父|ちち}も{昔|むかし}から{甘|あま}いものが{好|す}きなんですが、{父|ちち}はそれをかっこわるいと{思|おも}っていたようで、{外|そと}では{食|た}べようとしませんでした。{特|とく}に{父|ちち}なんかの{世代|せだい}では、{甘|あま}いものは{男|おとこ}らしくない、{男|おとこ}なら{酒|さけ}を{飲|の}めという{考|かんが}え{方|かた}が{強|つよ}かったんですね。',
          vi: 'Thật ra bố tôi từ xưa cũng thích đồ ngọt, nhưng ông có vẻ thấy chuyện đó không ngầu nên nhất quyết không chịu ăn ở bên ngoài. Đặc biệt ở thế hệ của bố tôi, quan niệm "đồ ngọt không nam tính, là đàn ông thì phải uống rượu" rất mạnh mẽ.',
          isTrap: true,
        },
        {
          id: 'skc-u05-t06-s08',
          speaker: 'F',
          jp: 'はあ。',
          vi: 'Ra vậy ạ.',
        },
        {
          id: 'skc-u05-t06-s09',
          speaker: 'M',
          jp: 'お{酒|さけ}でもケーキでも、{好|す}きなものを{男|おとこ}だからとか、{女|おんな}だからってあきらめる{必要|ひつよう}はないんじゃないでしょうか。わたしがこの{会|かい}を{作|つく}ったのはそういうわけなんです。',
          vi: 'Dù là rượu hay bánh ngọt, chẳng phải chúng ta không cần phải từ bỏ thứ mình thích chỉ vì mình là đàn ông hay phụ nữ hay sao? Đó chính là lý do tôi lập ra câu lạc bộ này.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t06-s10',
          speaker: 'Q',
          jp: 'この{男|おとこ}の{人|ひと}は、どう{考|かんが}えていますか。',
          vi: 'Người đàn ông này suy nghĩ như thế nào?',
        },
      ],
      questions: [
        {
          id: 'skc-u05-t06-q01',
          number: 1,
          prompt: 'この{男|おとこ}の{人|ひと}は、どう{考|かんが}えていますか。',
          translationVi: 'Người đàn ông này suy nghĩ như thế nào?',
          options: [
            {
              key: '1',
              text: '{男性|だんせい}は{甘|あま}いものを{隠|かく}れて{食|た}べるべきだ',
              meaningVi: 'Đàn ông nên lén lút ăn đồ ngọt',
              noteVi:
                'Bẫy! Việc ngại ăn ở ngoài là cách hành xử của người bố trong quá khứ, không phải điều anh Takenaka ủng hộ.',
            },
            {
              key: '2',
              text: '{男性|だんせい}が{甘|あま}いものを{食|た}べるのは{恥|は}ずかしいことだ',
              meaningVi: 'Đàn ông ăn đồ ngọt là chuyện đáng xấu hổ',
              noteVi:
                'Bẫy định kiến chung! 「恥ずかしいと思う人が多い」là tâm lý phổ biến ngoài xã hội mà anh muốn phá bỏ.',
            },
            {
              key: '3',
              text: '{男性|だんせい}にも{自由|じゆう}に{甘|あま}いものを{楽|たの}しんでほしい',
              meaningVi: 'Muốn nam giới cũng có thể thoải mái thưởng thức đồ ngọt',
              noteVi:
                'Đúng! Khớp với lời kết「好きなものを男だからとか、女だからってあきらめる必要はないんじゃないでしょうか」và mục đích lập câu lạc bộ đồ ngọt cho nam.',
            },
            {
              key: '4',
              text: '{男性|だんせい}は{甘|あま}いものを{食|た}べるより{酒|さけ}を{飲|の}んだほうがいい',
              meaningVi: 'Đàn ông nên uống rượu hơn là ăn đồ ngọt',
              noteVi:
                'Bẫy quan niệm cũ! 「男なら酒を飲め」là tư tưởng cổ hủ của thế hệ bố anh.',
            },
          ],
          correctKey: '3',
          explanationVi:
            'Cả 3 đáp án sai (1, 2, 4) đều bẫy bằng cách trích lại định kiến xã hội hoặc suy nghĩ của thế hệ người bố. Quan điểm thật sự của người đàn ông nằm ở câu chốt cuối cùng「〜あきらめる必要はないんじゃないでしょうか。わたしがこの会を作ったのはそういうわけなんです」→ đáp án 3.',
          grammarPoint: 'Phân biệt định kiến người khác (〜と思う人が多い / 〜という考え方) với quan điểm cá nhân (〜必要はないんじゃないでしょうか)',
        },
      ],
    },

    // =========================================================================
    // B30: 確認問題 (3) — p. 84 (Script p. 30)
    // =========================================================================
    {
      id: 'skc-u05-t07',
      badge: '確認問題 (3)',
      titleVi: 'Cuộc gọi hủy hẹn ngày mai với bạn',
      audioSrc: '/audio/choukai/cd2/Track30.mp3',
      trackLabel: 'CD2 · B30',
      skillTipVi:
        'Kỹ năng V-5「表現を手がかりに意図を考える」: Khi người Nhật muốn nói chuyện khó mở lời (từ chối, hủy hẹn, nhờ vả), họ thường rào trước bằng chuỗi dấu hiệu: ① Báo chủ đề「あしたのことなんだけど」, ② Mở lời chuyện khó nói「実は〜ことになっちゃって」, ③ Xin lỗi chốt ý đồ「急にキャンセルして、本当にごめんね」. Bắt đúng chuỗi này sẽ nhận ra ngay ý đồ cuộc gọi là hủy hẹn.',
      spokenNotes: [
        {
          expression: '〜のことなんだけど',
          meaningVi: 'về chuyện ... ấy mà (mở đầu báo chủ đề)',
        },
        {
          expression: '実は（じつは）〜なっちゃって',
          fullForm: '実は〜なってしまって',
          meaningVi: 'thật ra là lỡ thành ra ... (dấu hiệu mở lời chuyện khó nói / từ chối)',
        },
        {
          expression: '言われちゃって / しちゃったんだ',
          fullForm: '言われてしまって / してしまったんだ',
          meaningVi: 'bị nói mất / đành quyết định mất rồi (nuối tiếc, áy náy)',
        },
        {
          expression: '考えとくよ',
          fullForm: '考えておくよ',
          meaningVi: 'tôi sẽ nghĩ sẵn (món muốn được mời) nhé',
        },
      ],
      script: [
        {
          id: 'skc-u05-t07-s01',
          speaker: 'N',
          jp: '{女|おんな}の{人|ひと}が{男|おとこ}の{人|ひと}に{電話|でんわ}をかけて{話|はな}しています。',
          vi: 'Một người phụ nữ đang gọi điện nói chuyện với một người đàn ông.',
        },
        {
          id: 'skc-u05-t07-s02',
          speaker: 'F',
          jp: 'もしもし？ {鈴木|すずき}です。{中田君|なかたくん}？',
          vi: 'Alo? Suzuki đây. Nakata phải không?',
        },
        {
          id: 'skc-u05-t07-s03',
          speaker: 'M',
          jp: 'あ、のぞみちゃん？ {何|なに}？',
          vi: 'À, Nozomi hả? Có chuyện gì thế?',
        },
        {
          id: 'skc-u05-t07-s04',
          speaker: 'F',
          jp: 'あのー、あしたのことなんだけど。',
          vi: 'Ừm, về chuyện ngày mai ấy mà.',
        },
        {
          id: 'skc-u05-t07-s05',
          speaker: 'M',
          jp: 'うん。3{時|じ}だったよね。',
          vi: 'Ừ. Là 3 giờ nhỉ.',
          isTrap: true,
        },
        {
          id: 'skc-u05-t07-s06',
          speaker: 'F',
          jp: 'うん……{実|じつ}は{急|きゅう}に{先生|せんせい}と{会|あ}うことになっちゃって。',
          vi: 'Ừ... thật ra mình lại đột xuất có lịch phải gặp thầy giáo mất rồi.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t07-s07',
          speaker: 'M',
          jp: 'そうなの？',
          vi: 'Thế à?',
        },
        {
          id: 'skc-u05-t07-s08',
          speaker: 'F',
          jp: 'うん。{論文|ろんぶん}のことで{来週|らいしゅう}{会|あ}うことになってたんだけど、{先生|せんせい}に{急|きゅう}な{用事|ようじ}ができちゃったらしくて、あしたしか{空|あ}いてないって{言|い}われちゃって。',
          vi: 'Ừ. Vốn định tuần sau mới gặp bàn chuyện luận văn, nhưng nghe bảo thầy đột nhiên có việc bận nên thầy bảo chỉ rảnh mỗi ngày mai thôi.',
        },
        {
          id: 'skc-u05-t07-s09',
          speaker: 'M',
          jp: 'ふーん。',
          vi: 'Ừm.',
        },
        {
          id: 'skc-u05-t07-s10',
          speaker: 'F',
          jp: '{次|つぎ}に{会|あ}えるとしたら2{週間先|しゅうかんさき}だから、その{間|あいだ}、{論文|ろんぶん}の{話|はなし}ができないのも{心配|しんぱい}で、{研究室|けんきゅうしつ}に{行|い}くことにしちゃったんだ。',
          vi: 'Nếu để lần sau mới gặp thì phải 2 tuần nữa cơ, mình lo trong thời gian đó không bàn được chuyện luận văn nên đã lỡ nhận lời đến phòng nghiên cứu rồi.',
        },
        {
          id: 'skc-u05-t07-s11',
          speaker: 'M',
          jp: 'そっか。',
          vi: 'Vậy à.',
        },
        {
          id: 'skc-u05-t07-s12',
          speaker: 'F',
          jp: '{急|きゅう}にキャンセルして、{本当|ほんとう}にごめんね。{今度|こんど}、{何|なに}かおごるから。',
          vi: 'Đột ngột hủy hẹn thế này, thật sự xin lỗi cậu nhé. Lần tới mình sẽ mời cậu ăn gì đó.',
          isEvidence: true,
        },
        {
          id: 'skc-u05-t07-s13',
          speaker: 'M',
          jp: 'わかった。{何|なに}ごちそうしてもらおうかな。{考|かんが}えとくよ。',
          vi: 'Được rồi. Để xem bảo cậu đãi món gì nào. Mình sẽ nghĩ trước nhé.',
          isTrap: true,
        },
        {
          id: 'skc-u05-t07-s14',
          speaker: 'Q',
          jp: '{女|おんな}の{人|ひと}はどうして{友達|ともだち}に{電話|でんわ}をかけましたか。',
          vi: 'Tại sao người phụ nữ lại gọi điện cho bạn?',
        },
      ],
      questions: [
        {
          id: 'skc-u05-t07-q01',
          number: 1,
          prompt: '{女|おんな}の{人|ひと}はどうして{友達|ともだち}に{電話|でんわ}をかけましたか。',
          translationVi: 'Tại sao người phụ nữ lại gọi điện cho bạn?',
          options: [
            {
              key: '1',
              text: '{約束|やくそく}を{確認|かくにん}するため',
              meaningVi: 'Để xác nhận lại cuộc hẹn',
              noteVi:
                'Bẫy! Người nam nói「3時だったよね」chỉ là tự xác nhận khi nghe bạn nhắc chuyện ngày mai, không phải mục đích gọi điện của người nữ.',
            },
            {
              key: '2',
              text: '{先生|せんせい}の{都合|つごう}を{知|し}らせるため',
              meaningVi: 'Để báo lịch rảnh/bận của thầy giáo',
              noteVi:
                'Bẫy chi tiết! Lịch đột xuất của thầy chỉ là LÝ DO giải thích cho việc cô phải hủy hẹn.',
            },
            {
              key: '3',
              text: 'ごちそうすることを{約束|やくそく}するため',
              meaningVi: 'Để hứa sẽ khao ăn',
              noteVi:
                'Bẫy phần kết! 「今度、何かおごるから」chỉ là lời bù đắp sau khi xin lỗi hủy hẹn.',
            },
            {
              key: '4',
              text: 'あしたの{約束|やくそく}を{断|ことわ}るため',
              meaningVi: 'Để từ chối / hủy cuộc hẹn ngày mai',
              noteVi:
                'Đúng! Cô gọi để xin lỗi hủy hẹn ngày mai (「急にキャンセルして、本当にごめんね」) vì trùng lịch gặp thầy hướng dẫn luận văn.',
            },
          ],
          correctKey: '4',
          explanationVi:
            'Người nữ mở đầu bằng「あしたのことなんだけど」→「実は急に先生と会うことになっちゃって」→ giải thích lý do phải lên phòng nghiên cứu ngày mai → chốt bằng「急にキャンセルして、本当にごめんね」. Mục đích thực sự của cuộc gọi là hủy cuộc hẹn ngày mai (đáp án 4).',
          grammarPoint: 'Dấu hiệu nhận diện ý đồ khó nói: 「〜のことなんだけど」→「実は〜」→「キャンセルしてごめんね」',
        },
      ],
    },
  ],
};
