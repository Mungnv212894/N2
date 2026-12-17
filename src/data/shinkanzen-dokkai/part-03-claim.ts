import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart03Claim: ReadingUnit = {
  id: 'shinkanzen-dokkai-p3-claim',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}3{部|ぶ} {実戦問題|じっせんもんだい} 2. {主張理解|しゅちょうりかい}（{長文|ちょうぶん}）',
  titleVi: 'Phần 3 · Đề thực chiến 2: Hiểu chủ trương đoạn văn dài (主張理解・長文)',
  subtitle:
    '5 bài đọc hiểu trường văn chuẩn đề thi JLPT N2 (例題29 & 練習57–60, 15 câu hỏi) kèm dịch song ngữ từng câu, sơ đồ lập luận, từ vựng & giải thích đáp án đối chiếu chính thức',
  sourcePages: 'Sách tr. 132–143 (PDF tr. 136–147)',
  introNoteJp:
    '{論理展開|ろんりてんかい}が{比較的明快|ひかくてきめいかい}な{評論|ひょうろん}など、900{字程度|じていど}の{文章|ぶんしょう}について、{第|だい}1{部|ぶ}で{解|と}いたような{問|と}いが{出題|しゅつだい}されます。{問|と}いが{三|みっ}つあり、その{中|なか}の1{問|もん}は{筆者|ひっしゃ}の{主張|しゅちょう}を{問|と}うものです。',
  introNoteVi:
    'Ở phần Thực chiến 2 — Hiểu chủ trương (長文), bạn sẽ đọc các bài bình luận và tản văn dài khoảng 900 chữ có mạch lập luận rõ ràng, mỗi bài gồm 3 câu hỏi — trong đó luôn có 1 câu hỏi về chủ trương cốt lõi của tác giả (筆者が最も言いたいこと). Hãy tóm ý từng đoạn để nắm toàn cảnh trước khi chốt đáp án!',
  passages: [
    {
      id: 'dokkai-p3-cl-ex29',
      badge: '例題 29',
      titleVi: '"Dịch vụ thực chất" ở bưu điện & vụ việc sổ đựng tem (本多勝一)',
      sourceCitation: '本多勝一『新・貧困なる精神 ―携帯電話と立ち小便―』講談社',
      strategyTipJp:
        '{体験談|たいけんだん}が{長|なが}く{続|つづ}く{長文|ちょうぶん}では、{出来事|できごと}の{流|なが}れを{段落|だんらく}ごとに{整理|せいり}しつつ、{筆者|ひっしゃ}の{不満|ふまん}・{抗議|こうぎ}（{第|だい}6・8{段落|だんらく}）と{冒頭|ぼうとう}の「{本質的|ほんしつてき}なサービス」を{結|むす}びつけよう。',
      strategyTipVi:
        'Bài viết mở đầu bằng chi tiết bưu điện mời nước trái cây rồi dẫn vào trải nghiệm 3 tháng trước (mua nhầm sổ sưu tập tem không được đổi trả). Hãy nối cụm 「もっと本質的なサービスがあるはずですがね」 ở đoạn 2 với lời phản đối so sánh với cửa hàng thông thường ở đoạn 6.',
      keywordsJp: ['{郵便局|ゆうびんきょく}', 'サービス', '「ストックブック」', '{切手|きって}', 'バカなこと'],
      themeVi: 'Phê phán cung cách quan liêu của bưu điện: thiếu dịch vụ thực chất vốn là lẽ thường ở cửa hàng bình thường',
      paragraphs: [
        {
          id: 'p3cl-ex29-p1',
          sentences: [
            {
              id: 'p3cl-ex29-p1-s1',
              jp: '{先日|せんじつ}、{東京|とうきょう}で{世田谷区内|せたがやくない}のある{郵便局|ゆうびんきょく}へ{行|い}ったところ、ジュースを{出|だ}してくれました。',
              vi: 'Hôm trước, khi tôi đến một bưu điện ở quận Setagaya tại Tokyo, họ đã mời tôi nước trái cây.',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 'p3cl-ex29-p1-s2',
              jp: '{五〇歳前後|ごじゅっさいぜんご}と{思|おも}われるその{女性|じょせい}に、これはどういう{意味|いみ}なのかお{聞|き}きしたところ、{客|きゃく}へのサービスとのことです。',
              vi: 'Khi tôi hỏi người phụ nữ có vẻ trạc tuổi 50 ấy rằng việc này có ý nghĩa gì, thì được biết đó là dịch vụ dành cho khách hàng.',
            },
          ],
        },
        {
          id: 'p3cl-ex29-p2',
          sentences: [
            {
              id: 'p3cl-ex29-p2-s1',
              jp: 'ん！？ サービス！？ ……{私|わたし}は{一瞬|いっしゅん}ことばにつまったあと「もっと{本質的|ほんしつてき}なサービスがあるはずですがね」と{言|い}ったものの、{彼女|かのじょ}に{責任|せきにん}のある{問題|もんだい}ではないので、それ{以上|いじょう}の{意地悪質問|いじわるしつもん}はやめました。',
              vi: 'Hả?! Dịch vụ ư?! ... Sau một thoáng nghẹn lời, tôi buột miệng nói "Lẽ ra phải có những dịch vụ mang tính thực chất hơn chứ nhỉ", nhưng vì đây không phải vấn đề thuộc trách nhiệm của cô ấy nên tôi dừng lại không hỏi vặn vẹo thêm nữa.',
              roleTag: 'Đoạn 2: Nêu khái niệm "dịch vụ thực chất"',
            },
            {
              id: 'p3cl-ex29-p2-s2',
              jp: 'というのは、①[[こんな「{本質的|ほんしつてき}」{事件|じけん}]]があったからです。',
              vi: 'Bởi vì trước đó từng xảy ra một "vụ việc mang tính bản chất" như thế này.',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
          ],
        },
        {
          id: 'p3cl-ex29-p3',
          sentences: [
            {
              id: 'p3cl-ex29-p3-s1',
              jp: 'この「ジュース」のときから{三ヵ月|さんかげつ}ほど{前|まえ}になりますが、{同|おな}じ{郵便局|ゆうびんきょく}へ{行|い}ったとき、たまたまガラス{棚|だな}の{中|なか}に「ストックブック」と{書|か}かれた{札|ふだ}とともに{切手入|きってい}れ{帳|ちょう}の{見本|みほん}があるのに{気|き}づきました。',
              vi: 'Chuyện xảy ra khoảng ba tháng trước vụ "nước trái cây" này: khi đến chính bưu điện đó, tôi tình cờ nhìn thấy trong tủ kính có quyển sổ đựng tem mẫu kèm tấm bảng ghi "Stockbook".',
              roleTag: 'Đoạn 3: Mua sổ đựng tem',
            },
            {
              id: 'p3cl-ex29-p3-s2',
              jp: 'しかし{鍵|かぎ}がかかっているので、{手|て}にして{実物|じつぶつ}を{調|しら}べることはできません。',
              vi: 'Tuy nhiên tủ bị khóa nên tôi không thể cầm tận tay để kiểm tra hàng thật được.',
            },
            {
              id: 'p3cl-ex29-p3-s3',
              jp: '{近|ちか}くにいた{職員|しょくいん}の{一人|ひとり}に、これを{買|か}いたいむねを{告|つ}げると、{奥|おく}から{別|べつ}の{一冊|いっさつ}をもってきてくれました。',
              vi: 'Khi tôi nói với một nhân viên ở gần đó rằng mình muốn mua quyển này, người đó đã mang một quyển khác từ phía trong ra.',
            },
          ],
        },
        {
          id: 'p3cl-ex29-p4',
          sentences: [
            {
              id: 'p3cl-ex29-p4-s1',
              jp: 'なぜこれが{欲|ほ}しかったかというと、{使|つか}う{切手|きって}を{保存|ほぞん}するさい、{種類別|しゅるいべつ}に{整理|せいり}してあると、そのときどきに{必要|ひつよう}な{切手|きって}をさがしやすいし、{汚|よご}れも{防|ふせ}ぎやすいからです。',
              vi: 'Lý do tôi muốn mua quyển sổ này là vì khi bảo quản tem dùng thường ngày, nếu phân loại sẵn theo từng mệnh giá thì mỗi lúc cần sẽ dễ tìm và cũng dễ tránh bị bẩn.',
              roleTag: 'Đoạn 4: Mục đích mua hàng',
            },
            {
              id: 'p3cl-ex29-p4-s2',
              jp: '{以前|いぜん}ある{弁護士事務所|べんごしじむしょ}を{訪|たず}ねたとき、そのような{切手分類保存帳|きってぶんるいほぞんちょう}を{見|み}て「これは{俺|おれ}も{買|か}っておこう」と{思|おも}っていたのでした。',
              vi: 'Trước đây khi ghé một văn phòng luật sư, thấy họ có quyển sổ phân loại bảo quản tem như vậy nên tôi đã nghĩ "mình cũng phải mua một quyển mới được".',
            },
          ],
        },
        {
          id: 'p3cl-ex29-p5',
          sentences: [
            {
              id: 'p3cl-ex29-p5-s1',
              jp: 'で、さっそく{買|か}って{帰|かえ}り、{雑然|ざつぜん}と{袋|ふくろ}にはいっている{自宅|じたく}の{切手|きって}を{種類別|しゅるいべつ}に{分|わ}けて{入|い}れようとしたところ、どうも{勝手|かって}が{違|ちが}うんですね。',
              vi: 'Thế là tôi lập tức mua mang về, định phân loại đống tem đang để lộn xộn trong túi ở nhà bỏ vào sổ, nhưng thấy cách sử dụng cứ khác hẳn.',
              roleTag: 'Đoạn 5: Mua nhầm & đem trả',
            },
            {
              id: 'p3cl-ex29-p5-s2',
              jp: 'つまり{出|だ}し{入|い}れが{非常|ひじょう}に{面倒|めんどう}なのです。',
              vi: 'Tức là việc lấy tem ra cho tem vào vô cùng bất tiện.',
            },
            {
              id: 'p3cl-ex29-p5-s3',
              jp: 'よくよく{見|み}ると、これは{記念切手|きねんきって}を{保存|ほぞん}するための、{切手|きって}の{趣味人|しゅみじん}たちが{使|つか}うアルバムらしい。',
              vi: 'Nhìn kỹ lại thì hóa ra đây là cuốn album để bảo quản tem kỷ niệm dành cho giới sưu tập tem.',
            },
            {
              id: 'p3cl-ex29-p5-s4',
              jp: '{実用切手|じつようきって}のためには{全|まった}く{不便|ふべん}です。',
              vi: 'Dùng cho tem thông thường hàng ngày thì hoàn toàn bất tiện.',
            },
            {
              id: 'p3cl-ex29-p5-s5',
              jp: '「ストックブック」といえば{記念切手用|きねんきってよう}だけのことを{意味|いみ}するのか、{私|わたし}はよく{知|し}りませんけれど、ともかくこれでは{使|つか}い{道|みち}がありません。',
              vi: 'Tôi không rõ liệu "Stockbook" có phải chỉ dùng để chỉ loại dành riêng cho tem kỷ niệm hay không, nhưng dù sao thì với tôi quyển này chẳng dùng vào việc gì được.',
            },
            {
              id: 'p3cl-ex29-p5-s6',
              jp: '{仕方|しかた}がないので、{郵便局|ゆうびんきょく}へ{返|かえ}しに{行|い}きました。',
              vi: 'Đành chịu, tôi mang ra bưu điện để trả lại.',
            },
            {
              id: 'p3cl-ex29-p5-s7',
              jp: '{実用|じつよう}のためのものと{交換|こうかん}してほしい。',
              vi: 'Tôi muốn đổi sang loại dùng cho tem thường.',
            },
            {
              id: 'p3cl-ex29-p5-s8',
              jp: 'もしそれがないのであれば{引|ひ}きとってほしい。',
              vi: 'Nếu không có loại đó thì mong họ nhận trả lại hàng.',
            },
          ],
        },
        {
          id: 'p3cl-ex29-p6',
          sentences: [
            {
              id: 'p3cl-ex29-p6-s1',
              jp: 'ところが、{窓口|まどぐち}の{人|ひと}は②[[{妙|みょう}な{態度|たいど}]]なのですね。',
              vi: 'Thế nhưng, nhân viên ở quầy lại có một thái độ rất kỳ quặc.',
              roleTag: 'Đoạn 6: Bưu điện từ chối & lời phản đối',
            },
            {
              id: 'p3cl-ex29-p6-s2',
              jp: '{実用|じつよう}のためのものはないし、いったん{売|う}ったものはひきとれない、と。',
              vi: 'Họ bảo loại dùng thực tế thì không có, mà hàng đã bán ra rồi thì không thể nhận lại được.',
            },
            {
              id: 'p3cl-ex29-p6-s3',
              jp: 'もちろん{使|つか}わなかったので{新品|しんぴん}のままですし、なんの{欠陥|けっかん}もありません。',
              vi: 'Tất nhiên vì tôi chưa dùng nên nó vẫn còn nguyên như mới, chẳng hề hư hỏng gì.',
            },
            {
              id: 'p3cl-ex29-p6-s4',
              jp: '「そんなバカな……」と、{私|わたし}は{少々|しょうしょう}{声|こえ}をあららげました。',
              vi: '"Làm gì có chuyện vô lý thế..." — tôi hơi lớn tiếng.',
            },
            {
              id: 'p3cl-ex29-p6-s5',
              jp: 'すると{窓口|まどぐち}の{彼氏|かれし}は{奥|おく}から{別|べつ}の{人|ひと}を{呼|よ}び、その{人|ひと}は{私|わたし}を{局内|きょくない}の{別室|べっしつ}へつれていきました。',
              vi: 'Thế là anh chàng nhân viên ở quầy gọi một người khác từ phía trong ra, và người đó đưa tôi vào một phòng riêng trong bưu điện.',
            },
            {
              id: 'p3cl-ex29-p6-s6',
              jp: '{郵便課長|ゆうびんかちょう}とのことです。',
              vi: 'Nghe giới thiệu đó là trưởng phòng bưu chính.',
            },
            {
              id: 'p3cl-ex29-p6-s7',
              jp: 'そこで{改|あらた}めて、これはひきとれないと{主張|しゅちょう}します。',
              vi: 'Vào trong đó, ông ta lại một lần nữa khăng khăng rằng món này không thể nhận trả lại.',
            },
            {
              id: 'p3cl-ex29-p6-s8',
              jp: '{私|わたし}も{言|い}いました。',
              vi: 'Tôi cũng lên tiếng nói.',
            },
            {
              id: 'p3cl-ex29-p6-s9',
              jp: '{一般|いっぱん}の{商店|しょうてん}ではこんなバカなことは{考|かんが}えられない。',
              vi: 'Ở các cửa hàng bình thường thì không thể nào tưởng tượng nổi chuyện vô lý như thế này.',
              roleTag: 'Chủ trương cốt lõi (Lời phản đối)',
            },
            {
              id: 'p3cl-ex29-p6-s10',
              jp: 'たとえば{文具店|ぶんぐてん}でこの{種|しゅ}のものを{買|か}った{場合|ばあい}、{目的|もくてき}が{違|ちが}えば{交換|こうかん}してくれるし、なければ{引|ひ}きとってくれる。（{中略|ちゅうりゃく}）',
              vi: 'Chẳng hạn nếu mua loại đồ này ở tiệm văn phòng phẩm, nếu không đúng mục đích họ sẽ đổi cho, còn không có thì họ sẽ nhận trả lại hàng.',
            },
          ],
        },
        {
          id: 'p3cl-ex29-p7',
          sentences: [
            {
              id: 'p3cl-ex29-p7-s1',
              jp: '{課長|かちょう}は{言|い}いました――「いま{会計|かいけい}のところへ{行|い}って{聞|き}いてきましたが、やっぱりダメだそうです」',
              vi: 'Vị trưởng phòng nói: "Tôi vừa sang bên bộ phận kế toán hỏi thử rồi, họ bảo quả nhiên là không được".',
              roleTag: 'Đoạn 7: Kết quả từ kế toán',
            },
          ],
        },
        {
          id: 'p3cl-ex29-p8',
          sentences: [
            {
              id: 'p3cl-ex29-p8-s1',
              jp: '{会計|かいけい}がどう{言|い}おうと、そんなものはますます{官僚主義|かんりょうしゅぎ}の{正体|しょうたい}を{示|しめ}すだけのこと、{何|なん}の{弁解|べんかい}にもなりません。',
              vi: 'Dù kế toán có nói thế nào đi nữa, chuyện đó chỉ càng phơi bày bản chất quan liêu cứng nhắc mà thôi, chẳng thể coi là lời biện minh gì cả.',
              roleTag: 'Đoạn 8: Chốt phê phán',
            },
            {
              id: 'p3cl-ex29-p8-s2',
              jp: 'それによって{私|わたし}の{抗議|こうぎ}が{変|か}わるわけでもありません。',
              vi: 'Vì thế sự phản đối của tôi cũng chẳng hề thay đổi.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1〜2段落（導入・問題提起）',
          contentJp: '{郵便局|ゆうびんきょく}でジュースを{出|だ}されたが、「もっと{本質的|ほんしつてき}なサービスがあるはず」と{思|おも}った。',
          contentVi: 'Bưu điện mời nước trái cây làm dịch vụ, nhưng tác giả cho rằng cần có "dịch vụ thực chất hơn".',
          accent: 'neutral',
        },
        {
          label: '第3〜5段落（事件の経緯）',
          contentJp: '3{ヵ月前|かげつまえ}、{切手入|きってい}れ{帳|ちょう}「ストックブック」を{買|か}ったが{目的|もくてき}と{違|ちが}うので{交換|こうかん}・{返品|へんぴん}を{頼|たの}んだ。',
          contentVi: '3 tháng trước tác giả mua nhầm sổ sưu tập tem nên mang ra đổi hoặc trả lại hàng còn mới nguyên.',
          accent: 'contrast',
        },
        {
          label: '第6〜8段落（拒否と筆者の抗議・主張）',
          contentJp: '{郵便局|ゆうびんきょく}は{返品|へんぴん}を{拒否|きょひ}。{一般|いっぱん}の{商店|しょうてん}では{常識|じょうしき}の{交換|こうかん}・{返品|へんぴん}という{本質的|ほんしつてき}なサービスをすべきだ。',
          contentVi: 'Bưu điện khước từ vì lối làm việc quan liêu → Tác giả khẳng định bưu điện cần thực hiện dịch vụ thực chất vốn là lẽ thường ở cửa hàng bình thường.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{郵便局|ゆうびんきょく}はジュースを{出|だ}すようなサービスをしているが、{一般|いっぱん}の{商店|しょうてん}で{普通|ふつう}に{行|おこな}われている{新品|しんぴん}の{交換|こうかん}・{返品|へんぴん}といった「{本質的|ほんしつてき}なサービス」をしていない。これはおかしい。',
      summaryVi:
        'Bưu điện tuy làm dịch vụ hình thức như mời nước trái cây, nhưng lại không thực hiện được "dịch vụ thực chất" vốn là lẽ thường ở cửa hàng bình thường như đổi trả hàng mới nguyên khi mua nhầm.',
      readingTipsVi: [
        'Câu 1 hỏi chỉ thị từ 「こんな『本質的』事件」 — từ nối 「というのは、〜からです」 báo hiệu nội dung chi tiết nằm ở các đoạn PHÍA SAU (Đoạn 3–8: mua nhầm Stockbook và không được trả lại).',
        'Câu 2 hỏi 「妙な態度」 — đọc ngay câu giải thích liền sau nó: 「実用のためのものはないし、いったん売ったものはひきとれない、と。」 (= không đáp ứng yêu cầu của tác giả).',
        'Câu 3 cần kết nối câu mở đầu ở đoạn 2 (「もっと本質的なサービスがあるはず」) với lời phản đối ở đoạn 6 (「一般の商店ではこんなバカなことは考えられない」).',
      ],
      vocabNotes: [
        {
          term: '本質的（な）',
          reading: 'ほんしつてき',
          type: 'vocab',
          meaningVi: 'mang tính bản chất, cốt lõi, thực chất',
        },
        {
          term: '～むねを告げる',
          reading: '～むねをつげる',
          type: 'expression',
          meaningVi: 'thông báo / cho biết nội dung rằng ~',
        },
        {
          term: '勝手が違う',
          reading: 'かってがちがう',
          type: 'expression',
          meaningVi: 'cách dùng khác hẳn so với dự tính / không quen tay',
        },
        {
          term: '引き取る',
          reading: 'ひきとる',
          type: 'vocab',
          meaningVi: 'nhận lại (hàng trả lại)',
        },
        {
          term: '声をあららげる',
          reading: 'こえをあららげる',
          type: 'expression',
          meaningVi: 'lớn tiếng, gắt lên vì bực tức',
        },
        {
          term: '官僚主義',
          reading: 'かんりょうしゅぎ',
          type: 'vocab',
          meaningVi: 'chủ nghĩa quan liêu, máy móc cứng nhắc',
        },
        {
          term: '弁解',
          reading: 'べんかい',
          type: 'vocab',
          meaningVi: 'lời biện minh, bào chữa',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-cl-ex29-q1',
          number: 1,
          promptJp: '①[[こんな「{本質的|ほんしつてき}」{事件|じけん}]]の{内容|ないよう}として{最|もっと}も{適切|てきせつ}なものはどれか。',
          promptVi: 'Phương án nào mô tả phù hợp nhất nội dung của ① "vụ việc mang tính ‘bản chất’ như thế này"?',
          correctKey: '2',
          evidenceSentenceIds: ['p3cl-ex29-p3-s1', 'p3cl-ex29-p5-s6', 'p3cl-ex29-p6-s2', 'p3cl-ex29-p6-s7'],
          explanationVi:
            'Các đoạn 3–8 kể lại sự việc 3 tháng trước: tác giả mua sổ Stockbook tại bưu điện nhưng không đúng mục đích sử dụng nên mang ra trả lại, song bưu điện nhất quyết không cho trả hàng (ひきとれない). Đáp án 2 chính xác.',
          options: [
            {
              key: '1',
              text: '{欲|ほ}しかった「ストックブック」が{郵便局|ゆうびんきょく}で{見|み}つからなかったこと',
              meaningVi: 'Việc không tìm thấy cuốn "Stockbook" muốn mua ở bưu điện.',
              noteVi: 'Sai: Tác giả đã nhìn thấy và mua được cuốn Stockbook.',
            },
            {
              key: '2',
              text: '{郵便局|ゆうびんきょく}で{買|か}った「ストックブック」が{返品|へんぴん}できなかったこと',
              meaningVi: 'Việc không thể trả lại cuốn "Stockbook" đã mua ở bưu điện.',
              noteVi: 'Đúng: Khớp hoàn toàn diễn biến từ đoạn 3 đến đoạn 8.',
            },
            {
              key: '3',
              text: '{郵便局|ゆうびんきょく}で{買|か}わされた「ストックブック」の{質|しつ}が{悪|わる}かったこと',
              meaningVi: 'Việc cuốn "Stockbook" bị ép mua ở bưu điện có chất lượng kém.',
              noteVi: 'Sai: Sổ không hề kém chất lượng hay có lỗi (なんの欠陥もありません), chỉ là không hợp mục đích dùng tem thường.',
            },
            {
              key: '4',
              text: '{郵便局|ゆうびんきょく}にあった「ストックブック」の{説明|せつめい}が{間違|まちが}っていたこと',
              meaningVi: 'Việc lời giải thích về "Stockbook" ở bưu điện bị sai.',
              noteVi: 'Sai: Tác giả tự nhìn thấy tấm bảng trong tủ kính khóa rồi mua, không nói nhân viên giải thích sai.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-ex29-q2',
          number: 2,
          promptJp: '②[[{妙|みょう}な{態度|たいど}]]とは、どのような{態度|たいど}か。',
          promptVi: '② "Thái độ kỳ quặc" là thái độ như thế nào?',
          correctKey: '1',
          evidenceSentenceIds: ['p3cl-ex29-p6-s1', 'p3cl-ex29-p6-s2'],
          explanationVi:
            'Ngay sau 「窓口の人は妙な態度なのですね」, bài giải thích rõ: 「実用のためのものはないし、いったん売ったものはひきとれない、と。」 — tức là thái độ không thể đáp ứng yêu cầu đổi/trả hàng của tác giả. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{筆者|ひっしゃ}の{要求|ようきゅう}に{対応|たいおう}できないという{態度|たいど}',
              meaningVi: 'Thái độ bảo rằng không thể đáp ứng yêu cầu của tác giả.',
              noteVi: 'Đúng: Khớp trực tiếp với câu giải thích ngay sau phần gạch chân.',
            },
            {
              key: '2',
              text: '{筆者|ひっしゃ}と{二人|ふたり}だけでゆっくり{話|はな}したいという{態度|たいど}',
              meaningVi: 'Thái độ muốn nói chuyện riêng thong thả với tác giả.',
              noteVi: 'Sai: Không hề viết nhân viên quầy muốn nói chuyện riêng với tác giả.',
            },
            {
              key: '3',
              text: '{筆者|ひっしゃ}がだれなのかわからなくて{困|こま}ったという{態度|たいど}',
              meaningVi: 'Thái độ bối rối vì không biết tác giả là ai.',
              noteVi: 'Sai: Không có chi tiết nào như vậy.',
            },
            {
              key: '4',
              text: '{筆者|ひっしゃ}とは{話|はな}したくないので、ほかの{人|ひと}に{代|か}わってほしいという{態度|たいど}',
              meaningVi: 'Thái độ không muốn nói chuyện với tác giả nên muốn người khác thay.',
              noteVi: 'Sai: Nhân viên chỉ gọi cấp trên sau khi tác giả lớn tiếng 「そんなバカな……」.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-ex29-q3',
          number: 3,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p3cl-ex29-p2-s1', 'p3cl-ex29-p6-s9', 'p3cl-ex29-p6-s10', 'p3cl-ex29-p8-s2'],
          explanationVi:
            'Từ câu nói ở đoạn 2 ("Lẽ ra phải có dịch vụ thực chất hơn") và lời phản đối ở đoạn 6 ("Ở cửa hàng bình thường thì nếu không đúng mục đích họ sẽ đổi hoặc nhận trả lại"), chủ trương cốt lõi của tác giả là bưu điện cần thực hiện những "dịch vụ thực chất" vốn là lẽ thường ở các cửa hàng thông thường. Đáp án 2 chính xác.',
          options: [
            {
              key: '1',
              text: '{郵便局|ゆうびんきょく}は、ジュースを{出|だ}すといった「{本質的|ほんしつてき}でないサービス」をすぐにやめるべきだ。',
              meaningVi: 'Bưu điện nên lập tức dừng những "dịch vụ không thực chất" như mời nước trái cây.',
              noteVi: 'Sai: Tác giả không bảo phải dừng ngay việc mời nước trái cây.',
            },
            {
              key: '2',
              text: '{郵便局|ゆうびんきょく}は、{一般|いっぱん}の{商店|しょうてん}では{常識|じょうしき}の「{本質的|ほんしつてき}なサービス」をするべきだ。',
              meaningVi: 'Bưu điện nên thực hiện "dịch vụ thực chất" vốn là lẽ thường ở các cửa hàng thông thường.',
              noteVi: 'Đúng: Kết nối chính xác ý đoạn 2 và lời phản đối ở đoạn 6.',
            },
            {
              key: '3',
              text: '{郵便局|ゆうびんきょく}は、{客|きゃく}の{欲|ほ}しがる{商品|しょうひん}をいつでも{出|だ}せるように{準備|じゅんび}しておくべきだ。',
              meaningVi: 'Bưu điện nên chuẩn bị sẵn để lúc nào cũng có hàng khách muốn mua.',
              noteVi: 'Sai: Trọng tâm không phải việc nhập sẵn đủ loại hàng, mà là dịch vụ đổi trả cơ bản.',
            },
            {
              key: '4',
              text: '{郵便局|ゆうびんきょく}は、{窓口|まどぐち}の{担当者|たんとうしゃ}を{会計|かいけい}のわかる{人|ひと}にするべきだ。',
              meaningVi: 'Bưu điện nên bố trí người hiểu về kế toán trực ở quầy.',
              noteVi: 'Sai: Tác giả phê phán thói quan liêu lấy kế toán làm bình phong, không đòi đổi nhân viên quầy sang người biết kế toán.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-cl-pr57',
      badge: '練習 57',
      titleVi: 'Tâm lý tiêu xài lãng phí — sự phản kháng nhỏ bé với đồng tiền (五木寛之)',
      sourceCitation: '五木寛之『生きるヒント ―自分の人生を愛するための12章―』角川書店',
      strategyTipJp:
        '「〜{気|き}がする」「〜んじゃないでしょうか」「〜のです」といった{筆者|ひっしゃ}の{主張表現|しゅちょうひょうげん}を{追|お}いながら、{一般論|いっぱんろん}（{第|だい}1{段落|だんらく}）と{筆者|ひっしゃ}の{見方|みかた}（{第|だい}2～4{段落|だんらく}）を{対比|たいひ}しよう。',
      strategyTipVi:
        'Chú ý phép đối chiếu giữa định kiến xã hội về "mua sắm lãng phí" (đoạn 1) và góc nhìn nhân văn sâu sắc của tác giả (đoạn 2–4): tiêu tiền hoang phí đôi khi là sự phản kháng để giành lại vị thế làm chủ và khôi phục nhân tính trước áp lực đồng tiền.',
      keywordsJp: ['{物|もの}を{買|か}う', '{無駄遣|むだづか}い', 'お{金|かね}', '{反抗|はんこう}', '{人間性|にんげんせい}'],
      themeVi: 'Ý nghĩa tâm lý đằng sau hành vi tiêu tiền lãng phí của những người vất vả vì tiền bạc',
      paragraphs: [
        {
          id: 'p3cl-pr57-p1',
          sentences: [
            {
              id: 'p3cl-pr57-p1-s1',
              jp: '{物|もの}を{買|か}う、という{行為|こうい}は、この{国|くに}ではなぜかあまり{褒|ほ}められない{行為|こうい}のようにうけとられています。',
              vi: 'Hành vi mua sắm đồ đạc, không hiểu sao ở đất nước này lại hay bị nhìn nhận như một hành vi chẳng mấy đáng khen.',
              roleTag: 'Đoạn 1: Định kiến xã hội vs Đặt vấn đề',
            },
            {
              id: 'p3cl-pr57-p1-s2',
              jp: '〈{浪費癖|ろうひぐせ}〉だとか〈{衝動買|しょうどうが}い〉だとか〈{無駄遣|むだづか}い〉だとか、そういう{言葉|ことば}に{表現|ひょうげん}されるように、{必要以外|ひつよういがい}のものを{買|か}う{人間|にんげん}はあまりかんばしい{評判|ひょうばん}を{得|え}られません。',
              vi: 'Như thể hiện qua những từ ngữ kiểu "thói hoang phí", "mua sắm bốc đồng" hay "tiêu xài lãng phí", những người mua những thứ ngoài mức cần thiết thường không nhận được đánh giá tốt đẹp gì.',
            },
            {
              id: 'p3cl-pr57-p1-s3',
              jp: 'しかし、{以前|いぜん}から{思|おも}っていることなのですが、{物|もの}を{買|か}う、ということは、{決|けっ}してただお{金|かね}を{浪費|ろうひ}し{虚栄心|きょえいしん}を{満足|まんぞく}させるだけのことではないような{気|き}がするのです。',
              vi: 'Thế nhưng, đây là điều tôi vẫn nghĩ từ trước đến nay: tôi cảm thấy việc mua sắm tuyệt đối không chỉ đơn thuần là lãng phí tiền bạc để thỏa mãn tính hư vinh.',
              roleTag: 'Đảo chiều (しかし)',
            },
          ],
        },
        {
          id: 'p3cl-pr57-p2',
          sentences: [
            {
              id: 'p3cl-pr57-p2-s1',
              jp: '{何|なに}かいやなことがあって、むしゃくしゃした{気分|きぶん}を{抑|おさ}えるためにショッピングをする{人|ひと}がいます。',
              vi: 'Có những người khi gặp chuyện bực mình liền đi mua sắm để kìm nén tâm trạng bức bối.',
              roleTag: 'Đoạn 2: Mua sắm để cân bằng tinh thần',
            },
            {
              id: 'p3cl-pr57-p2-s2',
              jp: '{必要|ひつよう}のないものにお{金|かね}を{遣|つか}うなんて{愚|おろ}かしい{行為|こうい}だと{理性的|りせいてき}な{人|ひと}は{言|い}うでしょうが、それでも{人間|にんげん}の{精神|せいしん}のバランスをとるために{費用|ひよう}をかけたと{思|おも}えば、①[[それはそれでいいんじゃないでしょうか]]。',
              vi: 'Người lý trí hẳn sẽ bảo tiêu tiền vào những thứ không cần thiết là hành vi ngu ngốc, nhưng dẫu vậy nếu nghĩ rằng đó là chi phí bỏ ra để giữ cân bằng tinh thần con người, thì chẳng phải như thế cũng ổn sao?',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
          ],
        },
        {
          id: 'p3cl-pr57-p3',
          sentences: [
            {
              id: 'p3cl-pr57-p3-s1',
              jp: '{人間|にんげん}は{大人|おとな}になって{死|し}ぬまでの{間|あいだ}、お{金|かね}のことで{苦労|くろう}しながら{生|い}きてゆきます。',
              vi: 'Con người từ lúc trưởng thành cho đến khi lìa đời vẫn luôn phải chật vật vì chuyện tiền bạc mà sống.',
              roleTag: 'Đoạn 3: Bị đồng tiền chi phối',
            },
            {
              id: 'p3cl-pr57-p3-s2',
              jp: '{生|う}まれながらにして{無限|むげん}の{富|とみ}を{与|あた}えられた{人|ひと}は{別|べつ}ですが、ほとんどの{人|ひと}はお{金|かね}の{苦労|くろう}というものでエネルギーをすり{減|へ}らすことになります。',
              vi: 'Trừ những người sinh ra đã được ban cho của cải vô tận, hầu hết mọi người đều bị hao mòn năng lượng bởi nỗi nhọc nhằn mang tên tiền bạc.',
            },
            {
              id: 'p3cl-pr57-p3-s3',
              jp: 'そんな{中|なか}で{一瞬|いっしゅん}ふっと、お{金|かね}のほうが{主役|しゅやく}で、{自分|じぶん}はそれによってふり{回|まわ}されているつまらない{存在|そんざい}のように{感|かん}じられることがあります。',
              vi: 'Giữa hoàn cảnh ấy, đôi khi thoáng trong một khoảnh khắc, ta bỗng có cảm giác đồng tiền mới là nhân vật chính, còn bản thân mình chỉ là một sinh vật tầm thường bị nó quay mòng mòng.',
            },
          ],
        },
        {
          id: 'p3cl-pr57-p4',
          sentences: [
            {
              id: 'p3cl-pr57-p4-s1',
              jp: 'お{金|かね}のことで{苦労|くろう}し、{血|ち}と{汗|あせ}を{流|なが}している{人|ひと}ほど、どういうものか{無駄遣|むだづか}いすることがあるのです。',
              vi: 'Chính những người càng vất vả, đổ mồ hôi sôi nước mắt vì tiền bạc, không hiểu sao lại càng có lúc tiêu xài hoang phí.',
              roleTag: 'Đoạn 4: Ý nghĩa sâu xa của việc tiêu hoang',
            },
            {
              id: 'p3cl-pr57-p4-s2',
              jp: '{一見|いっけん}、{逆|ぎゃく}のようですが、②[[それ]]はお{金|かね}に{対|たい}する{人間性|にんげんせい}のささやかな{反抗|はんこう}とでもいえるんじゃないでしょうか。',
              vi: 'Thoạt nhìn có vẻ nghịch lý, nhưng chẳng phải điều đó có thể gọi là một sự phản kháng nhỏ bé của nhân tính trước đồng tiền hay sao?',
              roleTag: 'Câu chứa phần gạch chân ②',
            },
            {
              id: 'p3cl-pr57-p4-s3',
              jp: 'お{金|かね}を{浪費|ろうひ}する、やけっぱちになって{紙屑|かみくず}のように{遣|つか}う、そのことでもって、こちらのほうが{主人|しゅじん}なんだぞ、お{金|かね}に{使|つか}われてるんじゃないぞ、と{心|こころ}の{中|なか}でうっぷんを{晴|は}らしているのかもしれません。',
              vi: 'Lãng phí tiền bạc, bất cần đời tiêu tiền như giấy vụn — biết đâu bằng hành động ấy họ đang xả nỗi uất ức trong lòng rằng: "Chính ta mới là chủ nhân, chứ không phải ta bị tiền sai khiến đâu nhé!"',
              roleTag: 'Chủ trương cốt lõi',
            },
            {
              id: 'p3cl-pr57-p4-s4',
              jp: 'お{金|かね}に{復讐|ふくしゅう}することで{人間性|にんげんせい}を{回復|かいふく}しようとしているのです。',
              vi: 'Họ đang cố gắng khôi phục nhân tính của mình bằng cách "trả đũa" đồng tiền đấy.',
              roleTag: 'Kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1〜2段落（一般論との対比）',
          contentJp: '{必要以外|ひつよういがい}のものを{買|か}うことは{評判|ひょうばん}が{悪|わる}いが、{精神|せいしん}のバランスをとるためと{思|おも}えば、それはそれでいい。',
          contentVi: 'Tiêu tiền vào thứ không cần thiết hay bị chê, nhưng nếu coi là phí cân bằng tinh thần thì cũng chẳng sao.',
          accent: 'neutral',
        },
        {
          label: '第3段落（お金にふり回される人間）',
          contentJp: '{多|おお}くの{人|ひと}はお{金|かね}に{苦労|くろう}し、お{金|かね}のほうが{主役|しゅやく}で{自分|じぶん}がふり{回|まわ}されているように{感|かん}じる。',
          contentVi: 'Con người chật vật vì tiền bạc và có cảm giác đồng tiền mới là chủ nhân còn mình bị sai khiến.',
          accent: 'contrast',
        },
        {
          label: '第4段落（筆者の主張）',
          contentJp: '{浪費|ろうひ}は「こちらのほうが{主人|しゅじん}だ」というお{金|かね}へのささやかな{反抗|はんこう}であり、{人間性|にんげんせい}を{回復|かいふく}しようとする{行為|こうい}だ。',
          contentVi: 'Tiêu hoang thực chất là sự phản kháng để khẳng định "chính mình mới là nhân vật chính/chủ nhân, không phải đồng tiền".',
          accent: 'main',
        },
      ],
      summaryJp:
        '{必要以外|ひつよういがい}のものにお{金|かね}を{遣|つか}うことは{一般|いっぱん}に{良|よ}く{思|おも}われないが、お{金|かね}にふり{回|まわ}される{人生|じんせい}の{中|なか}で、お{金|かね}より{自分|じぶん}のほうが{主役|しゅやく}だと{言|い}いたい{気持|きも}ちから{浪費|ろうひ}をして{人間性|にんげんせい}を{回復|かいふく}しようとしているのだ。',
      summaryVi:
        'Dù việc tiêu tiền vào những thứ không cần thiết thường bị đánh giá xấu, tác giả cho rằng trong cuộc đời bị tiền bạc chi phối, hành vi lãng phí xuất phát từ tâm lý muốn khẳng định mình mới là chủ nhân chứ không phải đồng tiền.',
      readingTipsVi: [
        'Câu 1 hỏi 「それはそれでいいんじゃないでしょうか」: hãy nhìn vế đầu cùng câu — 「必要のないものにお金を遣うなんて愚かしい行為だと…が、それでも…それはそれでいい」 → 「それ」 = tiêu tiền vào thứ không cần thiết.',
        'Câu 2 hỏi 「それ」 ở đầu câu 2 đoạn 4: nhìn ngay câu 1 đoạn 4 — 「お金のことで苦労し、血と汗を流している人ほど、どういうものか無駄遣いすることがある」.',
        'Câu 3 cẩn thận các lựa chọn khuyên nhủ (「〜ほうがいい」「〜すべきだ」「〜たい」): tác giả KHÔNG khuyên mọi người đi tiêu hoang hay mua sắm nhiều hơn, mà chỉ giải thích/biện hộ cho tâm lý đằng sau hành vi lãng phí.',
      ],
      vocabNotes: [
        {
          term: 'かんばしい',
          type: 'vocab',
          meaningVi: 'tốt đẹp, khả quan (thường đi với phủ định: かんばしくない)',
        },
        {
          term: '虚栄心',
          reading: 'きょえいしん',
          type: 'vocab',
          meaningVi: 'tính hư vinh, sĩ diện hão',
        },
        {
          term: 'むしゃくしゃする',
          type: 'vocab',
          meaningVi: 'bức bối, bực dọc, khó chịu trong lòng',
        },
        {
          term: 'すり減らす',
          reading: 'すりへらす',
          type: 'vocab',
          meaningVi: 'làm hao mòn, bào mòn (năng lượng, thần kinh)',
        },
        {
          term: 'ふり回される',
          reading: 'ふりまわされる',
          type: 'vocab',
          meaningVi: 'bị quay mòng mòng, bị chi phối, sai khiến',
        },
        {
          term: 'やけっぱち',
          type: 'vocab',
          meaningVi: 'bất cần đời, liều lĩnh vì tuyệt vọng/bực tức',
        },
        {
          term: 'うっぷんを晴らす',
          reading: 'うっぷんをはらす',
          type: 'expression',
          meaningVi: 'xả nỗi uất ức, giải tỏa bực dọc',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-cl-pr57-q1',
          number: 1,
          promptJp: '①[[それはそれでいいんじゃないでしょうか]]とあるが、どういうことか。',
          promptVi: 'Bài viết nói ① "như thế cũng ổn chứ nhỉ", điều đó có nghĩa là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3cl-pr57-p2-s2'],
          explanationVi:
            'Trong câu 「必要のないものにお金を遣うなんて愚かしい行為だと理性的な人は言うでしょうが、それでも人間の精神のバランスをとるために費用をかけたと思えば、それはそれでいいんじゃないでしょうか」, 「それ」 chỉ trực tiếp 「必要のないものにお金を遣うこと」. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: 'ショッピングで{必要|ひつよう}なものを{買|か}ってもいい。',
              meaningVi: 'Đi mua sắm mua những thứ cần thiết cũng được.',
              noteVi: 'Sai: Trong bài là 「必要のないもの」 (thứ KHÔNG cần thiết), không phải thứ cần thiết.',
            },
            {
              key: '2',
              text: '{何|なに}かいやなことがあってもいい。',
              meaningVi: 'Có chuyện bực mình gì đó xảy ra cũng được.',
              noteVi: 'Sai: Không phải chuyện bực mình bản thân nó là tốt.',
            },
            {
              key: '3',
              text: 'むしゃくしゃした{気分|きぶん}を{抑|おさ}えなくてもいい。',
              meaningVi: 'Không cần kìm nén tâm trạng bức bối cũng được.',
              noteVi: 'Sai: Bài nói họ đi mua sắm ĐỂ kìm nén tâm trạng bức bối, không bảo khỏi cần kìm nén.',
            },
            {
              key: '4',
              text: '{必要|ひつよう}のないものにお{金|かね}を{遣|つか}ってもいい。',
              meaningVi: 'Tiêu tiền vào những thứ không cần thiết cũng được.',
              noteVi: 'Đúng: Khớp chính xác chủ ngữ 「それ」 ngay đầu câu.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr57-q2',
          number: 2,
          promptJp: '②[[それ]]は{何|なに}を{指|さ}しているか。',
          promptVi: '② "Điều đó" chỉ điều gì?',
          correctKey: '1',
          evidenceSentenceIds: ['p3cl-pr57-p4-s1', 'p3cl-pr57-p4-s2'],
          explanationVi:
            'Câu ngay trước 「それ」 viết: 「お金のことで苦労し、血と汗を流している人ほど、どういうものか無駄遣いすることがあるのです。」 Do đó 「それ」 chỉ việc người vất vả vì tiền bạc lại tiêu xài hoang phí. Đáp án 1 chính xác.',
          options: [
            {
              key: '1',
              text: 'お{金|かね}のことで{苦労|くろう}している{人|ひと}が、{無駄遣|むだづか}いをすること',
              meaningVi: 'Việc người đang vất vả vì tiền bạc lại tiêu xài lãng phí.',
              noteVi: 'Đúng: Khớp nguyên văn câu 1 đoạn 4.',
            },
            {
              key: '2',
              text: 'お{金|かね}のことで{苦労|くろう}している{人|ひと}が、{無駄遣|むだづか}いをしないこと',
              meaningVi: 'Việc người đang vất vả vì tiền bạc không tiêu xài lãng phí.',
              noteVi: 'Sai ngược nghĩa.',
            },
            {
              key: '3',
              text: 'お{金|かね}で{苦労|くろう}しないお{金持|かねも}ちが、{無駄遣|むだづか}いをすること',
              meaningVi: 'Việc người giàu không vất vả vì tiền lại tiêu xài lãng phí.',
              noteVi: 'Sai đối tượng: Đoạn 4 nói về 「お金のことで苦労し、血と汗を流している人」.',
            },
            {
              key: '4',
              text: 'お{金|かね}で{苦労|くろう}しないお{金持|かねも}ちが、{無駄遣|むだづか}いをしないこと',
              meaningVi: 'Việc người giàu không vất vả vì tiền không tiêu xài lãng phí.',
              noteVi: 'Sai hoàn toàn.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr57-q3',
          number: 3,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '3',
          evidenceSentenceIds: ['p3cl-pr57-p3-s3', 'p3cl-pr57-p4-s2', 'p3cl-pr57-p4-s3', 'p3cl-pr57-p4-s4'],
          explanationVi:
            'Đoạn 3–4 chốt lại luận điểm trọng tâm: con người bị tiền bạc quay mòng mòng nên việc tiêu tiền hoang phí là sự phản kháng để khẳng định 「こちらのほうが主人なんだぞ、お金に使われてるんじゃないぞ」 (chính bản thân mình mới là nhân vật chính chứ không phải đồng tiền). Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: 'いやなことがあったら、{買|か}い{物|もの}をして{精神|せいしん}のバランスをとったほうがいい。',
              meaningVi: 'Nếu có chuyện bực mình thì nên đi mua sắm để cân bằng tinh thần.',
              noteVi: 'Sai: Tác giả không khuyên mọi người nên đi mua sắm, mà chỉ nhận định đó là điều chấp nhận được.',
            },
            {
              key: '2',
              text: 'お{金|かね}にふり{回|まわ}される{人生|じんせい}にならないよう、お{金|かね}の{遣|つか}いすぎに{注意|ちゅうい}すべきだ。',
              meaningVi: 'Để không sống cuộc đời bị tiền chi phối, nên chú ý đừng tiêu quá tay.',
              noteVi: 'Sai: Tác giả không khuyên phải chú ý tránh tiêu quá tay.',
            },
            {
              key: '3',
              text: 'お{金|かね}を{浪費|ろうひ}するのは、お{金|かね}より{自分|じぶん}のほうが{主役|しゅやく}だと{言|い}いたい{気持|きも}ちがあるからだ。',
              meaningVi: 'Người ta tiêu tiền lãng phí là vì có tâm lý muốn khẳng định bản thân mình mới là nhân vật chính chứ không phải đồng tiền.',
              noteVi: 'Đúng: Tóm gọn chính xác tinh thần đoạn 3 và đoạn 4.',
            },
            {
              key: '4',
              text: 'お{金|かね}を{遣|つか}えば{人間性|にんげんせい}が{回復|かいふく}できるのだから、{買|か}い{物|もの}にもっとエネルギーを{注|そそ}ぎたい。',
              meaningVi: 'Vì tiêu tiền sẽ khôi phục được nhân tính nên tôi muốn dồn nhiều năng lượng hơn cho việc mua sắm.',
              noteVi: 'Sai: Tác giả không hề nói muốn dồn năng lượng vào mua sắm.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-cl-pr58',
      badge: '練習 58',
      titleVi: 'Bộ đàm tuổi thơ và lý do tôi không dùng điện thoại di động (アーサー・ビナード)',
      sourceCitation: 'アーサー・ビナード『日々の非常口』新潮社',
      strategyTipJp:
        '{子供時代|こどもじだい}の「ウォーキートーキー」（{第|だい}1～3{段落|だんらく}）と{現代|げんだい}の「{携帯電話|けいたいでんわ}」（{第|だい}4～6{段落|だんらく}）の{共通点|きょうつうてん}（{現在地確認|げんざいちかくにん}ばかり・{中身|なかみ}の{物足|ものた}りなさ）を{押|お}さえて、{最終段落|さいしゅうだんらく}の{主張|しゅちょう}を{読|よ}み{取|と}ろう！',
      strategyTipVi:
        'Bài viết song song hai mạch thời gian: tuổi thơ chơi bộ đàm (cuối cùng vẫn thích gặp mặt trực tiếp hơn) và hiện tại ở Tokyo nghe đầy những mẩu hội thoại điện thoại vô vị (toàn báo vị trí kiểu "đang trên tàu"). Đoạn cuối chốt trực diện: vì đã thấy giới hạn của bộ đàm ngày xưa nên tôi không dùng điện thoại di động.',
      keywordsJp: ['ウォーキートーキー', '{現在地|げんざいち}', '{携帯電話|けいたいでんわ}（ケータイ）', '{盗|ぬす}み{聞|ぎ}き', '{限界|げんかい}'],
      themeVi: 'Từ trải nghiệm chơi bộ đàm thời thơ ấu đến lý do tác giả không muốn sở hữu điện thoại di động',
      paragraphs: [
        {
          id: 'p3cl-pr58-p1',
          sentences: [
            {
              id: 'p3cl-pr58-p1-s1',
              jp: '{小学二年生|しょうがくにねんせい}のとき、{隣|となり}に{住|す}んでいたダッグという{友|とも}だちが、{親|おや}からバースデープレゼントに「ウォーキートーキー」をもらった。',
              vi: 'Hồi lớp 2 tiểu học, cậu bạn tên Doug sống cạnh nhà tôi được bố mẹ tặng quà sinh nhật là một bộ "walkie-talkie".',
              roleTag: 'Đoạn 1: Kỷ niệm bộ đàm',
            },
            {
              id: 'p3cl-pr58-p1-s2',
              jp: 'つまり「{携帯用無線電話器|けいたいようむせんでんわき}」だ。',
              vi: 'Tức là "máy điện đàm không dây cầm tay" đấy.',
            },
            {
              id: 'p3cl-pr58-p1-s3',
              jp: '{警察官|けいさつかん}や{兵隊|へいたい}が{使用|しよう}するものと{形|かたち}はそっくり。',
              vi: 'Hình dáng giống hệt loại mà cảnh sát hay binh lính sử dụng.',
            },
            {
              id: 'p3cl-pr58-p1-s4',
              jp: 'ただし{子供用|こどもよう}に{安|やす}っぽくできていて、{通|つう}じる{範囲|はんい}はせいぜい{百五十|ひゃくごじゅう}メーター。',
              vi: 'Chỉ có điều nó được làm rẻ tiền cho trẻ con nên phạm vi bắt sóng tối đa chỉ khoảng 150 mét.',
            },
            {
              id: 'p3cl-pr58-p1-s5',
              jp: '①[[それでも]]{近所|きんじょ}で{遊|あそ}ぶには{十分|じゅうぶん}だった。',
              vi: 'Dẫu vậy, để chơi quanh xóm thì thế là quá đủ rồi.',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
          ],
        },
        {
          id: 'p3cl-pr58-p2',
          sentences: [
            {
              id: 'p3cl-pr58-p2-s1',
              jp: 'ダッグが{裏庭|うらにわ}の{塀|へい}の{裏|うら}へ{回|まわ}り、ぼくは{家|いえ}の{前|まえ}の{道|みち}を{渡|わた}って{木立|こだち}に{駆|か}け{込|こ}む。',
              vi: 'Doug vòng ra sau bức tường sân sau, còn tôi băng qua con đường trước nhà chạy ùa vào rặng cây.',
              roleTag: 'Đoạn 2: Cách chơi bộ đàm',
            },
            {
              id: 'p3cl-pr58-p2-s2',
              jp: 'そしてだれにも{見|み}られなかったことを{確認|かくにん}した{上|うえ}で、ボタンを{押|お}して{交信開始|こうしんかいし}――「ポプラの{木|き}まできた。そっちはどこ？ どうぞ」。',
              vi: 'Rồi sau khi kiểm tra chắc chắn không bị ai nhìn thấy, tôi bấm nút bắt đầu liên lạc: "Tớ tới chỗ cây dương rồi. Cậu đang ở đâu? Hết."',
            },
          ],
        },
        {
          id: 'p3cl-pr58-p3',
          sentences: [
            {
              id: 'p3cl-pr58-p3-s1',
              jp: '{方々|ほうぼう}{走|はし}りながら{見|み}えない{相手|あいて}と{会話|かいわ}できるというのは、{当時|とうじ}のぼくらにとって{衝撃的|しょうげきてき}だった。',
              vi: 'Việc có thể vừa chạy khắp nơi vừa trò chuyện với người không nhìn thấy mặt đối với bọn tôi hồi đó thật sự gây chấn động.',
              roleTag: 'Đoạn 3: Giới hạn của bộ đàm',
            },
            {
              id: 'p3cl-pr58-p3-s2',
              jp: 'けれど、{互|たが}いの{現在地|げんざいち}を{確認|かくにん}したあと{何|なに}を{話|はな}すのか、{中身|なかみ}の{面|めん}では{物足|ものた}りなさをいつも{感|かん}じた。',
              vi: 'Thế nhưng, sau khi xác nhận vị trí hiện tại của nhau xong thì chẳng biết nói gì tiếp, về mặt nội dung tôi luôn cảm thấy hụt hẫng, thiếu thốn.',
            },
            {
              id: 'p3cl-pr58-p3-s3',
              jp: 'からかい{合|あ}ったり、{小学生|しょうがくせい}なりの{世間話|せけんばなし}をしたり、{戦争|せんそう}ごっこにもあの{無線|むせん}をずいぶん{使|つか}ったが、{結局|けっきょく}、{互|たが}いの{顔|かお}を{見|み}ながらしゃべったほうが{楽|たの}しく、「コリンズおばさんの{庭|にわ}のスズカケの{木|き}で{落|お}ち{合|あ}おう。どうぞ」と{合流地点|ごうりゅうちてん}を{決|き}めて、スイッチをオフに。',
              vi: 'Bọn tôi cũng dùng bộ đàm đó khá nhiều để trêu chọc nhau, tán gẫu kiểu trẻ con hay chơi trò đánh trận giả, nhưng rốt cuộc nhìn mặt nhau nói chuyện vẫn vui hơn, nên lại chốt điểm hẹn "Gặp nhau ở cây tiêu huyền vườn nhà cô Collins nhé. Hết" rồi tắt công tắc.',
            },
          ],
        },
        {
          id: 'p3cl-pr58-p4',
          sentences: [
            {
              id: 'p3cl-pr58-p4-s1',
              jp: '{今|いま}、{東京|とうきょう}の{街|まち}を{歩|ある}いていると、{携帯電話|けいたいでんわ}の{会話|かいわ}の{断片|だんぺん}があちこちから{聞|き}こえてくる。',
              vi: 'Ngày nay, khi đi dạo trên phố Tokyo, những mẩu hội thoại điện thoại di động cứ vang lên từ khắp nơi.',
              roleTag: 'Đoạn 4: Điện thoại di động hiện nay',
            },
            {
              id: 'p3cl-pr58-p4-s2',
              jp: '{仕事|しごと}の{段取|だんど}りや、{部下|ぶか}を{叱|しか}る{上司|じょうし}、{恋人|こいびと}をふっているような{話|はなし}などなど。',
              vi: 'Nào là sắp xếp công việc, sếp mắng cấp dưới, chuyện giống như đang đá người yêu, đủ cả.',
            },
            {
              id: 'p3cl-pr58-p4-s3',
              jp: 'だが、むかしダッグと{二人|ふたり}で{散々|さんざん}やった{現在地確認|げんざいちかくにん}の{類|たぐ}いが、{圧倒的|あっとうてき}に{多|おお}い。',
              vi: 'Nhưng áp đảo hơn cả vẫn là kiểu xác nhận vị trí hiện tại giống hệt trò ngày xưa tôi với Doug chơi mãi đến chán.',
            },
            {
              id: 'p3cl-pr58-p4-s4',
              jp: '{車内|しゃない}で、②[[「いま{電車|でんしゃ}」という{言葉|ことば}を{何度|なんど}{耳|みみ}にしたことか]]。',
              vi: 'Trên tàu điện, biết bao lần tôi đã phải nghe câu "đang trên tàu" rồi.',
              roleTag: 'Câu chứa phần gạch chân ②',
            },
          ],
        },
        {
          id: 'p3cl-pr58-p5',
          sentences: [
            {
              id: 'p3cl-pr58-p5-s1',
              jp: 'こっちは{聞|き}くつもりなんか{毛頭|もうとう}ないのに、{盗|ぬす}み{聞|ぎ}きを{強|し}いられるというのが、{気|き}に{障|さわ}る{主原因|しゅげんいん}だろう。',
              vi: 'Nguyên nhân chính khiến tôi khó chịu có lẽ là dù bản thân hoàn toàn không có ý định nghe, nhưng lại bị ép buộc phải nghe lỏm.',
              roleTag: 'Đoạn 5: Sự khó chịu khi bị ép nghe lỏm',
            },
            {
              id: 'p3cl-pr58-p5-s2',
              jp: 'おまけに{内容|ないよう}も、ほとんどが{退屈|たいくつ}なしろもので、{少々|しょうしょう}{興味|きょうみ}をそそられるはずの{別|わか}れ{話|ばなし}さえ、ケータイで{済|す}まされてしまっていると、かなり{殺風景|さっぷうけい}だ。',
              vi: 'Đã thế nội dung hầu hết lại toàn thứ tẻ nhạt, đến cả chuyện chia tay lẽ ra có chút khơi gợi tò mò mà cũng giải quyết qua điện thoại di động thì thật quá đỗi khô khan, vô vị.',
            },
          ],
        },
        {
          id: 'p3cl-pr58-p6',
          sentences: [
            {
              id: 'p3cl-pr58-p6-s1',
              jp: 'ぼくはケータイを{持|も}たない。',
              vi: 'Tôi không dùng điện thoại di động.',
              roleTag: 'Đoạn 6: Chủ trương cốt lõi',
            },
            {
              id: 'p3cl-pr58-p6-s2',
              jp: '{一種|いっしゅ}の{食|く}わず{嫌|ぎら}いだが、{在|あ}りし{日|ひ}のウォーキートーキーでだいたい、{交信|こうしん}の{限界|げんかい}が{分|わ}かったのか。',
              vi: 'Cũng là một kiểu chưa thử đã ghét, nhưng phải chăng qua chiếc bộ đàm ngày xưa tôi đã đại khái hiểu ra giới hạn của việc liên lạc từ xa rồi.',
              roleTag: 'Lý do chính (Dẫn chứng)',
            },
            {
              id: 'p3cl-pr58-p6-s3',
              jp: 'それに{外|そと}を{歩|ある}いているとき、{電話|でんわ}に{出|で}たいとは{思|おも}わない。',
              vi: 'Hơn nữa khi đang đi bộ ngoài đường, tôi chẳng muốn phải nghe điện thoại.',
            },
            {
              id: 'p3cl-pr58-p6-s4',
              jp: '{歩|ある}きながら{考|かんが}えたいと{思|おも}う。',
              vi: 'Tôi muốn vừa đi bộ vừa suy ngẫm.',
            },
            {
              id: 'p3cl-pr58-p6-s5',
              jp: 'しかも、{他人|たにん}のケータイの{会話|かいわ}に{妨害|ぼうがい}されずに。',
              vi: 'Và hơn thế nữa, là không bị quấy rầy bởi những cuộc nói chuyện điện thoại của người khác.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1〜3段落（子供の頃の体験）',
          contentJp: 'ウォーキートーキーは{衝撃的|しょうげきてき}だったが、{現在地|げんざいち}の{確認|かくにん}ばかりで{中身|なかみ}に{物足|ものた}りなく、{結局|けっきょく}{顔|かお}を{見|み}て{話|はな}すほうが{楽|たの}しかった。',
          contentVi: 'Hồi nhỏ chơi bộ đàm chỉ toàn báo vị trí, nội dung nhạt nhẽo, cuối cùng gặp mặt trực tiếp vẫn vui hơn.',
          accent: 'neutral',
        },
        {
          label: '第4〜5段落（現代の携帯電話）',
          contentJp: '{街|まち}や{車内|しゃない}で{聞|き}こえる{携帯|けいたい}の{会話|かいわ}も{現在地確認|げんざいちかくにん}が{圧倒的|あっとうてき}に{多|おお}く、{盗|ぬす}み{聞|ぎ}きを{強|し}いられて{不愉快|ふゆかい}だ。',
          contentVi: 'Điện thoại di động ngày nay cũng toàn báo vị trí vô vị, lại ép người khác nghe lỏm gây khó chịu.',
          accent: 'contrast',
        },
        {
          label: '第6段落（筆者の主張）',
          contentJp: '{昔|むかし}のウォーキートーキーで{交信|こうしん}の{限界|げんかい}が{分|わ}かったこともあり、ぼくはケータイを{持|も}たない。',
          contentVi: 'Từ trải nghiệm bộ đàm thời nhỏ và sự phiền toái hiện tại, tác giả không muốn sở hữu điện thoại di động.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{子供|こども}の{頃|ころ}のウォーキートーキーと{同様|どうよう}に、{現代|げんだい}の{携帯電話|けいたいでんわ}も{現在地|げんざいち}の{確認|かくにん}ばかりで{中身|なかみ}が{退屈|たいくつ}だし、{他人|たにん}の{会話|かいわ}を{聞|き}かされるのも{不愉快|ふゆかい}だ。その{経験|けいけん}から{言|い}っても、{筆者|ひっしゃ}は{携帯電話|けいたいでんわ}を{持|も}つ{気|き}になれない。',
      summaryVi:
        'Giống như bộ đàm thời thơ ấu, điện thoại di động ngày nay chủ yếu cũng chỉ để xác nhận vị trí với nội dung tẻ nhạt và gây khó chịu cho người xung quanh. Từ trải nghiệm đó, tác giả không hề muốn dùng điện thoại di động.',
      readingTipsVi: [
        'Câu 1 hỏi 「それでも」: nhìn ngay câu trước 「ただし子供用に安っぽくできていて、通じる範囲はせいぜい百五十メーター」 — tức là tính năng kém (không liên lạc xa được), nhưng chơi quanh xóm vẫn đủ.',
        'Câu 2 hỏi 「『いま電車』という言葉を何度耳にしたことか」: chú ý ngữ pháp cảm thán 「何度〜たことか」 (= đã nghe vô số lần) và bối cảnh đoạn 4 là tác giả đi tàu điện bị nghe lỏm người khác gọi điện thoại.',
        'Câu 3 cần nhìn rõ đoạn cuối: câu chuyện bộ đàm chỉ là bước đệm để giải thích tại sao tác giả 「ケータイを持たない」.',
      ],
      vocabNotes: [
        {
          term: 'せいぜい',
          type: 'vocab',
          meaningVi: 'nhiều lắm là, tối đa cũng chỉ',
        },
        {
          term: '物足りなさ',
          reading: 'ものたりなさ',
          type: 'vocab',
          meaningVi: 'cảm giác thiếu thốn, chưa thỏa mãn, hụt hẫng',
        },
        {
          term: '落ち合う',
          reading: 'おちあう',
          type: 'vocab',
          meaningVi: 'gặp gỡ, hội ngộ tại một điểm hẹn',
        },
        {
          term: '散々',
          reading: 'さんざん',
          type: 'vocab',
          meaningVi: 'chán chê, lặp đi lặp lại rất nhiều lần',
        },
        {
          term: '毛頭ない',
          reading: 'もうとうない',
          type: 'expression',
          meaningVi: 'hoàn toàn không có chút nào',
        },
        {
          term: '気に障る',
          reading: 'きにさわる',
          type: 'expression',
          meaningVi: 'gây khó chịu, chướng tai gai mắt',
        },
        {
          term: '殺風景（な）',
          reading: 'さっぷうけい',
          type: 'vocab',
          meaningVi: 'khô khan, tẻ nhạt, thiếu cảm xúc/thi vị',
        },
        {
          term: '食わず嫌い',
          reading: 'くわずぎらい',
          type: 'expression',
          meaningVi: 'chưa ăn/chưa thử đã ghét (thành kiến trước khi trải nghiệm)',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-cl-pr58-q1',
          number: 1,
          promptJp: '①[[それでも]]とはどういうことか。',
          promptVi: '① "Dẫu vậy" có nghĩa là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3cl-pr58-p1-s4', 'p3cl-pr58-p1-s5'],
          explanationVi:
            'Câu ngay trước 「それでも」 viết: 「ただし子供用に安っぽくできていて、通じる範囲はせいぜい百五十メーター」 — tức là tính năng của chiếc bộ đàm không tốt (chỉ liên lạc được tối đa 150 mét), nhưng dẫu vậy để chơi quanh xóm vẫn đủ. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: 'ウォーキートーキーが{自分|じぶん}のものでなくても',
              meaningVi: 'Dù chiếc bộ đàm không phải của mình',
              noteVi: 'Sai: Không liên quan đến câu hạn chế ngay trước 「それでも」.',
            },
            {
              key: '2',
              text: 'ウォーキートーキーの{形|かたち}が{良|よ}くなくても',
              meaningVi: 'Dù hình dáng chiếc bộ đàm không đẹp',
              noteVi: 'Sai: Bài nói hình dáng giống hệt loại cảnh sát và binh lính dùng (形はそっくり).',
            },
            {
              key: '3',
              text: 'ウォーキートーキーで{会話|かいわ}しなくても',
              meaningVi: 'Dù không trò chuyện bằng bộ đàm',
              noteVi: 'Sai: Hai đứa trẻ dùng bộ đàm để nói chuyện chơi đùa.',
            },
            {
              key: '4',
              text: 'ウォーキートーキーの{機能|きのう}が{良|よ}くなくても',
              meaningVi: 'Dù tính năng của bộ đàm không tốt',
              noteVi: 'Đúng: Khớp trực tiếp với 「安っぽくできていて、通じる範囲はせいぜい百五十メーター」.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr58-q2',
          number: 2,
          promptJp: '②[[「いま{電車|でんしゃ}」という{言葉|ことば}を{何度|なんど}{耳|みみ}にしたことか]]とはどういうことか。',
          promptVi: '② "Biết bao lần tôi đã nghe câu ‘đang trên tàu’" có nghĩa là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['p3cl-pr58-p4-s1', 'p3cl-pr58-p4-s3', 'p3cl-pr58-p4-s4'],
          explanationVi:
            'Đoạn 4 kể việc tác giả đi ngoài phố hay trong tàu điện (車内) cứ liên tục nghe lỏm các mẩu hội thoại điện thoại của người khác, nhiều nhất là kiểu báo vị trí 「いま電車」. Cấu trúc 「何度〜たことか」 nhấn mạnh tần suất rất nhiều lần. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{他人|たにん}が「いま{電車|でんしゃ}（の{中|なか}です）」と{携帯電話|けいたいでんわ}に{向|む}かって{言|い}うのを、{筆者|ひっしゃ}は{何度|なんど}も{聞|き}いた。',
              meaningVi: 'Tác giả đã nhiều lần nghe người khác nói vào điện thoại di động rằng "đang (ở trên) tàu điện".',
              noteVi: 'Đúng: Khớp hoàn toàn với chủ thể nghe (tác giả) và bối cảnh đoạn 4.',
            },
            {
              key: '2',
              text: '{筆者|ひっしゃ}に{携帯電話|けいたいでんわ}がかかってきて、「いま{電車|でんしゃ}（の{中|なか}ですか）」と{何度|なんど}も{聞|き}かれた。',
              meaningVi: 'Có điện thoại gọi đến cho tác giả và hỏi nhiều lần rằng "đang trên tàu à?".',
              noteVi: 'Sai: Tác giả không hề dùng điện thoại di động.',
            },
            {
              key: '3',
              text: '{筆者|ひっしゃ}が{携帯電話|けいたいでんわ}で{相手|あいて}に「いま{電車|でんしゃ}（の{中|なか}ですか）」と{何度|なんど}も{聞|き}いた。',
              meaningVi: 'Tác giả đã gọi điện hỏi đối phương nhiều lần rằng "đang trên tàu à?".',
              noteVi: 'Sai: Tác giả không có điện thoại di động.',
            },
            {
              key: '4',
              text: '「いま{電車|でんしゃ}（の{中|なか}です）」と{言|い}うダッグの{声|こえ}を、{筆者|ひっしゃ}は{携帯電話|けいたいでんわ}で{何度|なんど}も{聞|き}いた。',
              meaningVi: 'Tác giả đã nhiều lần nghe giọng Doug nói "đang trên tàu" qua điện thoại di động.',
              noteVi: 'Sai: Doug là bạn hồi lớp 2 chơi bộ đàm, không phải gọi điện thoại ở Tokyo.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr58-q3',
          number: 3,
          promptJp: '{筆者|ひっしゃ}がこの{文章|ぶんしょう}で{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3cl-pr58-p6-s1', 'p3cl-pr58-p6-s2', 'p3cl-pr58-p6-s3'],
          explanationVi:
            'Đoạn cuối tổng kết chủ trương của tác giả: từ trải nghiệm chơi bộ đàm hồi nhỏ đã hiểu giới hạn của việc liên lạc từ xa, cộng thêm sự khó chịu với hội thoại điện thoại ngoài đường, tác giả hoàn toàn không muốn dùng điện thoại di động. Đáp án 4 chính xác.',
          options: [
            {
              key: '1',
              text: '{子供|こども}の{頃|ころ}ウォーキートーキーで{遊|あそ}んだことは、{私|わたし}にとっていい{思|おも}い{出|で}だ。',
              meaningVi: 'Việc chơi bộ đàm hồi nhỏ là kỷ niệm đẹp đối với tôi.',
              noteVi: 'Sai: Kỷ niệm bộ đàm chỉ là phần dẫn để nói về thái độ với điện thoại di động.',
            },
            {
              key: '2',
              text: '{今|いま}の{携帯電話|けいたいでんわ}と{子供|こども}の{頃|ころ}のウォーキートーキーは、{使|つか}われ{方|かた}が{全|まった}く{違|ちが}う。',
              meaningVi: 'Cách sử dụng điện thoại di động ngày nay và bộ đàm hồi nhỏ hoàn toàn khác nhau.',
              noteVi: 'Sai ngược ý: Bài nhấn mạnh chúng GIỐNG NHAU ở chỗ toàn xác nhận vị trí hiện tại.',
            },
            {
              key: '3',
              text: '{現代|げんだい}でも、ウォーキートーキーさえあれば、{携帯電話|けいたいでんわ}がなくても{構|かま}わない。',
              meaningVi: 'Ngay cả thời nay, chỉ cần có bộ đàm thì không cần điện thoại di động cũng không sao.',
              noteVi: 'Sai: Tác giả không hề nói cần bộ đàm thời nay.',
            },
            {
              key: '4',
              text: 'ウォーキートーキーで{遊|あそ}んだ{経験|けいけん}から{言|い}っても、{携帯電話|けいたいでんわ}は{持|も}つ{気|き}になれない。',
              meaningVi: 'Xét từ cả trải nghiệm từng chơi bộ đàm, tôi không hề có ý định dùng điện thoại di động.',
              noteVi: 'Đúng: Khớp trực tiếp với đoạn 6 (ぼくはケータイを持たない / 在りし日のウォーキートーキーでだいたい交信の限界が分かったのか).',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-cl-pr59',
      badge: '練習 59',
      titleVi: '"Chuẩn bị tâm lý" cho cuộc đối thoại giữa cha mẹ và con cái (河合隼雄)',
      sourceCitation: '河合隼雄『ココロの止まり木』朝日新聞社',
      strategyTipJp:
        '「{必要|ひつよう}である」「〜でなければならない」「〜のは{駄目|だめ}である」「と{私|わたし}は{思|おも}っている」など{主張|しゅちょう}の{目印|めじるし}を{結|むす}びつけ、「{親|おや}がすべき{準備|じゅんび}」の3{要素|ようそ}（{体調|たいちょう}・{聴|き}く{覚悟|かくご}・リラックス）を{整理|せいり}しよう！',
      strategyTipVi:
        'Bài viết phân tích rất hệ thống 2 trụ cột chuẩn bị của CHA MẸ khi cần đối thoại quan trọng với con: (1) Chuẩn bị thể lực (ăn ngủ đủ) và (2) Chuẩn bị tâm lý (quyết tâm lắng nghe triệt để + thả lỏng tinh thần, không căng cứng).',
      keywordsJp: ['{準備|じゅんび}', '{対話|たいわ}', '{心|こころ}の{準備|じゅんび}', '{徹底|てってい}して{聴|き}く', 'リラックス'],
      themeVi: 'Sự chuẩn bị về thể chất và tâm lý mà cha mẹ cần có trước những cuộc đối thoại quan trọng với con cái',
      paragraphs: [
        {
          id: 'p3cl-pr59-p1',
          sentences: [
            {
              id: 'p3cl-pr59-p1-s1',
              jp: '{何|なに}ごとをするにも{準備|じゅんび}が{必要|ひつよう}である。',
              vi: 'Làm bất cứ việc gì cũng đều cần có sự chuẩn bị.',
              roleTag: 'Đoạn 1: Mở bài',
            },
            {
              id: 'p3cl-pr59-p1-s2',
              jp: '{高|たか}い{山|やま}の{登山|とざん}などというと、{山頂|さんちょう}に{立|た}つのは、ほとんど{一瞬|いっしゅん}といっていいほどだが、それに{対|たい}する{準備|じゅんび}には、どのくらいの{労力|ろうりょく}と{期間|きかん}がかかっているか、{素人|しろうと}には{想像|そうぞう}もつかないほどである。（{中略|ちゅうりゃく}）',
              vi: 'Nói đến chuyện leo núi cao chẳng hạn, khoảnh khắc đứng trên đỉnh núi gần như chỉ là một thoáng chớp mắt, nhưng khâu chuẩn bị cho nó tốn bao nhiêu công sức và thời gian thì người ngoài cuộc khó lòng tưởng tượng nổi.',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p2',
          sentences: [
            {
              id: 'p3cl-pr59-p2-s1',
              jp: 'このように、すべて「{準備|じゅんび}」が{必要|ひつよう}であることをだれでも{知|し}っているのだが、{実|じつ}に{大切|たいせつ}なことであるのに、あんがい「{準備|じゅんび}」なしで{臨|のぞ}んでしまうことに「{対話|たいわ}」ということがある、と{私|わたし}は{思|おも}っている。',
              vi: 'Như vậy, ai cũng biết mọi việc đều cần "chuẩn bị", nhưng tôi cho rằng có một việc vô cùng quan trọng mà người ta lại hay bước vào mà không hề "chuẩn bị", đó chính là "đối thoại".',
              roleTag: 'Đoạn 2: Nêu chủ đề "Đối thoại"',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p3',
          sentences: [
            {
              id: 'p3cl-pr59-p3-s1',
              jp: 'その{対話|たいわ}の{成|な}り{行|ゆ}きが、その{人|ひと}の{一生|いっしょう}を{左右|さゆう}する、とまではいかないにしても、{一生|いっしょう}、{問題|もんだい}を{引|ひ}きずってゆくことになるのに、{準備|じゅんび}なしで{覚悟|かくご}もないままに{臨|のぞ}んでしまうために、{失敗|しっぱい}をしてしまうのである。',
              vi: 'Dù diễn biến của cuộc đối thoại đó chưa đến mức quyết định cả cuộc đời một con người, nhưng nó có thể khiến họ mang theo vấn đề suốt đời; vậy mà vì cứ bước vào không chuẩn bị, không tâm thế nên mới dẫn tới thất bại.',
              roleTag: 'Đoạn 3: Hệ lụy khi thiếu chuẩn bị',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p4',
          sentences: [
            {
              id: 'p3cl-pr59-p4-s1',
              jp: 'どうも、{中学生|ちゅうがくせい}の{息子|むすこ}の{様子|ようす}がおかしい。',
              vi: 'Gần đây biểu hiện của cậu con trai học cấp 2 có gì đó rất lạ.',
              roleTag: 'Đoạn 4: Ví dụ cụ thể về gia đình',
            },
            {
              id: 'p3cl-pr59-p4-s2',
              jp: '{落|お}ち{着|つ}きがないし、{家族|かぞく}を{避|さ}けるようにばかりしている。',
              vi: 'Nó bồn chồn không yên và cứ toàn tìm cách lánh mặt gia đình.',
            },
            {
              id: 'p3cl-pr59-p4-s3',
              jp: 'これはどうしても{話|はな}し{合|あ}いが{必要|ひつよう}だ。',
              vi: 'Thế này thì nhất định phải ngồi nói chuyện với nhau rồi.',
            },
            {
              id: 'p3cl-pr59-p4-s4',
              jp: 'このようなとき、{対話|たいわ}に{臨|のぞ}むに{際|さい}して、{親|おや}はどれだけの{準備|じゅんび}をしているだろうか。',
              vi: 'Những lúc như thế, khi bước vào cuộc đối thoại, cha mẹ đã chuẩn bị được đến mức nào?',
            },
            {
              id: 'p3cl-pr59-p4-s5',
              jp: 'このときの{話|はな}し{合|あ}いの{結果|けっか}には、その{子|こ}の、あるいはその{家族|かぞく}の{将来|しょうらい}がかかっているのだ。',
              vi: 'Kết quả của cuộc trò chuyện lúc này gắn liền với tương lai của đứa trẻ đó, hay thậm chí cả gia đình đó.',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p5',
          sentences: [
            {
              id: 'p3cl-pr59-p5-s1',
              jp: 'ではどのような{準備|じゅんび}が{必要|ひつよう}か。',
              vi: 'Vậy cần sự chuẩn bị như thế nào?',
              roleTag: 'Đoạn 5: 2 loại chuẩn bị cần thiết',
            },
            {
              id: 'p3cl-pr59-p5-s2',
              jp: 'まず{体調|たいちょう}を{整|ととの}えることである。',
              vi: 'Trước hết là điều chỉnh thể trạng cho tốt.',
            },
            {
              id: 'p3cl-pr59-p5-s3',
              jp: 'ちゃんと{食事|しょくじ}をし{睡眠|すいみん}をとり、たとえ{話|はなし}が{徹夜|てつや}になろうと{大丈夫|だいじょうぶ}という{状態|じょうたい}でなければならない。',
              vi: 'Phải ăn uống đầy đủ, ngủ nghỉ đàng hoàng để ở trong trạng thái dẫu cuộc nói chuyện có kéo dài xuyên đêm cũng vẫn ổn.',
            },
            {
              id: 'p3cl-pr59-p5-s4',
              jp: '{次|つぎ}に①[[「{心|こころ}の{準備|じゅんび}」]]である。',
              vi: 'Tiếp theo là "sự chuẩn bị tâm lý".',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
            {
              id: 'p3cl-pr59-p5-s5',
              jp: '{実|じつ}は、これができていない{人|ひと}が{多|おお}いのである。',
              vi: 'Thực ra, có rất nhiều người chưa làm được điều này.',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p6',
          sentences: [
            {
              id: 'p3cl-pr59-p6-s1',
              jp: '「{心|こころ}の{準備|じゅんび}」で{最大|さいだい}のことは、{徹底|てってい}して{相手|あいて}の{話|はなし}を{聴|き}こうと{覚悟|かくご}することである。',
              vi: 'Điều lớn nhất trong "sự chuẩn bị tâm lý" là quyết tâm lắng nghe câu chuyện của đối phương một cách triệt để.',
              roleTag: 'Đoạn 6: Cốt lõi của "chuẩn bị tâm lý"',
            },
            {
              id: 'p3cl-pr59-p6-s2',
              jp: '{多|おお}くの{親|おや}は、{子|こ}どもと「{対話|たいわ}」すると{言|い}いながら、まったく{相互的|そうごてき}な{話|はな}し{合|あ}いにならず、{一方的|いっぽうてき}に{言|い}い{立|た}てる{場合|ばあい}が{多|おお}いのだ。',
              vi: 'Nhiều bậc cha mẹ tuy nói là "đối thoại" với con, nhưng lại chẳng hề trở thành cuộc trao đổi hai chiều mà thường chỉ nói một chiều, áp đặt.',
              roleTag: 'Hậu quả khi thiếu chuẩn bị tâm lý',
            },
            {
              id: 'p3cl-pr59-p6-s3',
              jp: 'まず{相手|あいて}の{言|い}うことに{耳|みみ}を{傾|かたむ}けて{聴|き}く。',
              vi: 'Trước tiên hãy chú tâm lắng nghe những gì đối phương nói.',
            },
            {
              id: 'p3cl-pr59-p6-s4',
              jp: 'これはよほどの{覚悟|かくご}がないとできないし、{何|なん}でも{聴|き}こうという{心|こころ}の{広|ひろ}がりがないと{駄目|だめ}である。',
              vi: 'Điều này nếu không có sự quyết tâm lớn sẽ không làm nổi, và nếu không có tấm lòng rộng mở sẵn sàng nghe mọi điều thì cũng không được.',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p7',
          sentences: [
            {
              id: 'p3cl-pr59-p7-s1',
              jp: '{親|おや}でも{教師|きょうし}でも、「{何|なん}でも{自由|じゆう}に{話|はな}しなさい」と{言|い}って{話|はなし}を{聴|き}こうとしたが、{子|こ}どもが{何|なに}も{言|い}ってくれない、という{人|ひと}がよくあるが、これはまさに「{心|こころ}の{準備|じゅんび}」{不足|ぶそく}である。',
              vi: 'Cả cha mẹ lẫn giáo viên rất hay rơi vào cảnh đã bảo "cứ nói tự do bất cứ điều gì" để lắng nghe rồi mà đứa trẻ vẫn không chịu nói gì — đây chính xác là do thiếu "sự chuẩn bị tâm lý".',
              roleTag: 'Đoạn 7: Ví dụ thiếu chuẩn bị tâm lý',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p8',
          sentences: [
            {
              id: 'p3cl-pr59-p8-s1',
              jp: 'スポーツマンも、{体調|たいちょう}を{整|ととの}えて{準備|じゅんび}をしてゆくが、{勝負|しょうぶ}のときは、{大変|たいへん}な{集中力|しゅうちゅうりょく}とともに、リラックスしていないといけない。',
              vi: 'Vận động viên thể thao cũng điều chỉnh thể trạng để chuẩn bị, nhưng đến lúc thi đấu thì bên cạnh sự tập trung cao độ, họ cần phải thả lỏng.',
              roleTag: 'Đoạn 8: Ví dụ thể thao (thả lỏng)',
            },
            {
              id: 'p3cl-pr59-p8-s2',
              jp: 'いわゆる「{肩|かた}に{力|ちから}が{入|はい}る」{状態|じょうたい}はよくない。',
              vi: 'Cái gọi là trạng thái "gồng cứng vai" (quá căng thẳng) là không tốt.',
            },
            {
              id: 'p3cl-pr59-p8-s3',
              jp: 'すべてに{緊張|きんちょう}しているのは{駄目|だめ}である。',
              vi: 'Căng thẳng trong mọi thứ là không ổn.',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p9',
          sentences: [
            {
              id: 'p3cl-pr59-p9-s1',
              jp: '「{何|なん}でも{自由|じゆう}に」などと{言|い}いながら、{大人|おとな}のほうが{自由|じゆう}でなくては{話|はなし}にならない。',
              vi: 'Miệng thì nói "cứ tự do nói mọi điều", nhưng nếu chính người lớn lại không thoải mái, tự do thì chẳng ăn thua gì.',
              roleTag: 'Đoạn 9: Phép ví von (Gạch chân ②)',
            },
            {
              id: 'p3cl-pr59-p9-s2',
              jp: 'どんなことを{話|はな}しても{大丈夫|だいじょうぶ}というリラックスした{心|こころ}のあり{方|かた}を{大人|おとな}が{持|も}っていないと、{口|くち}で{言|い}うだけでは{意味|いみ}がない。',
              vi: 'Nếu người lớn không có tâm thế thả lỏng rằng đối phương có nói gì đi nữa cũng chẳng sao, thì chỉ nói suông ngoài miệng cũng vô nghĩa.',
            },
            {
              id: 'p3cl-pr59-p9-s3',
              jp: '②[[{相手|あいて}の{体|からだ}を{縛|しば}っておいて、「{自由|じゆう}に{動|うご}きなさい」と{言|い}うのと{同|おな}じような「{対話|たいわ}」]]をしたがる{大人|おとな}が{多|おお}いのだ。',
              vi: 'Có rất nhiều người lớn thích kiểu "đối thoại" chẳng khác nào trói chặt người đối phương lại rồi bảo "hãy cử động tự do đi".',
            },
          ],
        },
        {
          id: 'p3cl-pr59-p10',
          sentences: [
            {
              id: 'p3cl-pr59-p10-s1',
              jp: '{心|こころ}の{準備|じゅんび}をしての{対話|たいわ}はエネルギーも{時間|じかん}もかかって、{大変|たいへん}だ。',
              vi: 'Cuộc đối thoại có sự chuẩn bị tâm lý tốn cả năng lượng lẫn thời gian, thật sự rất vất vả.',
              roleTag: 'Đoạn 10: Kết luận',
            },
            {
              id: 'p3cl-pr59-p10-s2',
              jp: 'しかし、{一生|いっしょう}の{間|あいだ}に{何度|なんど}かは、{家族|かぞく}の{間|あいだ}にこのようなことが{必要|ひつよう}だ、と{私|わたし}は{思|おも}っている。',
              vi: 'Thế nhưng, tôi nghĩ trong suốt cuộc đời, giữa các thành viên gia đình có những lúc cần thiết phải có những cuộc đối thoại như thế này.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1〜4段落（問題提起）',
          contentJp: '{大切|たいせつ}な{対話|たいわ}（{特|とく}に{親子|おやこ}の{話|はな}し{合|あ}い）なのに、{準備|じゅんび}なしで{臨|のぞ}んで{失敗|しっぱい}しがちだ。',
          contentVi: 'Đối thoại giữa cha mẹ và con cái rất quan trọng cho tương lai, nhưng người lớn thường thiếu chuẩn bị.',
          accent: 'neutral',
        },
        {
          label: '第5〜7段落（体調＋心の準備）',
          contentJp: '{親|おや}は①{体調|たいちょう}を{整|ととの}え、②{徹底|てってい}して{子|こ}どもの{話|はなし}を{聴|き}く{覚悟|かくご}（{心|こころ}の{準備|じゅんび}）をする{必要|ひつよう}がある。',
          contentVi: 'Cần chuẩn bị thể trạng tốt và chuẩn bị tâm lý: quyết tâm lắng nghe con triệt để, tránh nói một chiều.',
          accent: 'contrast',
        },
        {
          label: '第8〜10段落（リラックスと結論）',
          contentJp: '{大人|おとな}が{肩|かた}の{力|ちから}を{抜|ぬ}きリラックスした{心|こころ}で{臨|のぞ}む{対話|たいわ}が、{一生|いっしょう}に{何度|なんど}かは{必要|ひつよう}だ。',
          contentVi: 'Người lớn cần thả lỏng tinh thần (không gồng căng) để con thoải mái chia sẻ — đây là sự chuẩn bị cốt lõi.',
          accent: 'main',
        },
      ],
      summaryJp:
        '{親子|おやこ}の{大切|たいせつ}な{対話|たいわ}を{成功|せいこう}させるためには、{親|おや}は{体調|たいちょう}を{整|ととの}えたうえで、{肩|かた}の{力|ちから}を{抜|ぬ}いてリラックスし、{徹底|てってい}して{子|こ}どもの{話|はなし}を{聴|き}こうとする「{心|こころ}の{準備|じゅんび}」をして{臨|のぞ}まなければならない。',
      summaryVi:
        'Khi bước vào cuộc đối thoại quan trọng giữa cha mẹ và con cái, người làm cha mẹ cần chuẩn bị thể trạng tốt, thả lỏng tinh thần và sẵn sàng lắng nghe câu chuyện của con một cách triệt để.',
      readingTipsVi: [
        'Câu 1 hỏi hậu quả khi đối thoại mà KHÔNG 「心の準備」: đọc ngay câu 2 đoạn 6 — 「多くの親は、子どもと『対話』すると言いながら、まったく相互的な話し合いにならず、一方的に言い立てる場合が多いのだ」.',
        'Câu 2 hỏi phép ví von 「相手の体を縛っておいて、『自由に動きなさい』と言うのと同じような『対話』」: ghép với đoạn 8–9 về 「肩に力が入る」「緊張」「リラックスした心のあり方」 → miệng bảo cứ nói tự do nhưng lại khiến đối phương căng thẳng không thể nói được.',
        'Câu 3 cần kiểm tra kỹ CHỦ THỂ của việc chuẩn bị: bài viết tập trung vào việc CHA MẸ (親) chuẩn bị thể trạng, thả lỏng vai và lắng nghe con (không phải cả hai phía それぞれ như bẫy đáp án 3).',
      ],
      vocabNotes: [
        {
          term: '臨む',
          reading: 'のぞむ',
          type: 'vocab',
          meaningVi: 'bước vào, đối mặt với (một tình huống, sự việc quan trọng)',
        },
        {
          term: '覚悟',
          reading: 'かくご',
          type: 'vocab',
          meaningVi: 'sự quyết tâm, tâm thế sẵn sàng đón nhận',
        },
        {
          term: '言い立てる',
          reading: 'いいたてる',
          type: 'vocab',
          meaningVi: 'nói gay gắt đủ điều, áp đặt một chiều',
        },
        {
          term: '肩に力が入る',
          reading: 'かたにちからがはいる',
          type: 'expression',
          meaningVi: 'gồng cứng vai, quá căng thẳng',
        },
        {
          term: '縛る',
          reading: 'しばる',
          type: 'vocab',
          meaningVi: 'trói buộc, ràng buộc',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-cl-pr59-q1',
          number: 1,
          promptJp: '①[[「{心|こころ}の{準備|じゅんび}」]]をしないで{対話|たいわ}をするとどんな{結果|けっか}になると{筆者|ひっしゃ}は{言|い}っているか。',
          promptVi: 'Tác giả nói nếu đối thoại mà không có ① "sự chuẩn bị tâm lý" thì sẽ dẫn tới kết quả gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p3cl-pr59-p5-s5', 'p3cl-pr59-p6-s1', 'p3cl-pr59-p6-s2'],
          explanationVi:
            'Đoạn 5 nói nhiều người chưa làm được 「心の準備」, và đoạn 6 giải thích ngay kết quả: nhiều bậc cha mẹ tuy nói là đối thoại nhưng không thành trao đổi hai chiều mà toàn nói áp đặt một chiều (一方的に言い立てる場合が多い). Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{子|こ}どもに{落|お}ち{着|つ}きがなくなり、{家族|かぞく}を{避|さ}けて、{意見|いけん}を{言|い}わなくなる。',
              meaningVi: 'Đứa trẻ trở nên bồn chồn, lánh mặt gia đình và không chịu nói ý kiến.',
              noteVi: 'Sai: Bồn chồn, lánh mặt gia đình là TÌNH HUỐNG dẫn đến cần đối thoại (đoạn 4), không phải kết quả của việc thiếu chuẩn bị.',
            },
            {
              key: '2',
              text: '{親|おや}が{子|こ}どもの{話|はなし}を{聴|き}くことができず、{話|はなし}が{一方的|いっぽうてき}になる。',
              meaningVi: 'Cha mẹ không thể lắng nghe con nói và cuộc trò chuyện trở nên một chiều.',
              noteVi: 'Đúng: Khớp trực tiếp với đoạn 6 (まったく相互的な話し合いにならず、一方的に言い立てる).',
            },
            {
              key: '3',
              text: '{話|はな}し{合|あ}いが{長引|ながび}き、お{互|たが}いに{疲|つか}れて{問題|もんだい}が{解決|かいけつ}しなくなる。',
              meaningVi: 'Cuộc nói chuyện kéo dài, cả hai mệt mỏi và vấn đề không được giải quyết.',
              noteVi: 'Sai: Không viết thiếu chuẩn bị tâm lý làm cuộc nói chuyện kéo dài.',
            },
            {
              key: '4',
              text: '{親|おや}が{子|こ}どもの{将来|しょうらい}を{一方的|いっぽうてき}に{決|き}めてしまいがちになる。',
              meaningVi: 'Cha mẹ dễ tự ý quyết định một chiều tương lai của con.',
              noteVi: 'Sai: Bài chỉ nói tương lai đứa trẻ gắn với cuộc đối thoại, không nói cha mẹ tự ý quyết định tương lai con.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr59-q2',
          number: 2,
          promptJp: '②[[{相手|あいて}の{体|からだ}を{縛|しば}っておいて、「{自由|じゆう}に{動|うご}きなさい」と{言|い}うのと{同|おな}じような「{対話|たいわ}」]]とあるが、どういうことか。',
          promptVi: '② "Kiểu ‘đối thoại’ giống như trói chặt cơ thể đối phương rồi bảo ‘hãy cử động tự do đi’" có nghĩa là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['p3cl-pr59-p8-s3', 'p3cl-pr59-p9-s1', 'p3cl-pr59-p9-s2', 'p3cl-pr59-p9-s3'],
          explanationVi:
            'Câu ngay trước phần gạch chân giải thích: người lớn miệng nói 「何でも自由に」 nhưng bản thân lại căng thẳng, không có tâm thế thả lỏng (リラックスした心のあり方) khiến trẻ bị gò bó, căng thẳng không thể mở lòng. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '「{何|なん}でも{自由|じゆう}に」と{言|い}いながら、{相手|あいて}を{緊張|きんちょう}させるような{対話|たいわ}',
              meaningVi: 'Cuộc đối thoại mà miệng nói "cứ nói tự do" nhưng lại khiến đối phương căng thẳng.',
              noteVi: 'Đúng: Diễn giải chuẩn xác phép ẩn dụ trong mạch đoạn 8–9.',
            },
            {
              key: '2',
              text: '「{自由|じゆう}に{話|はな}しなさい」と{言|い}って、{親|おや}が{子|こ}どもに{何|なん}でも{話|はな}させるような{対話|たいわ}',
              meaningVi: 'Cuộc đối thoại mà cha mẹ bảo "cứ nói tự do" khiến con nói ra mọi thứ.',
              noteVi: 'Sai ngược nghĩa: Thực tế đứa trẻ KHÔNG nói được gì.',
            },
            {
              key: '3',
              text: '「{何|なん}でも{自由|じゆう}に」と{言|い}いながら、{相手|あいて}が{自由|じゆう}に{言|い}ったことには{反対|はんたい}する{対話|たいわ}',
              meaningVi: 'Cuộc đối thoại mà miệng bảo tự do nhưng lại phản đối điều đối phương nói.',
              noteVi: 'Sai: Đoạn 9 nói về sự thiếu thả lỏng khiến con không mở lời, không nói về việc phản đối lời con.',
            },
            {
              key: '4',
              text: '「{自由|じゆう}に{話|はな}しなさい」と{言|い}って、{親|おや}が{子|こ}どもを{安心|あんしん}させるような{対話|たいわ}',
              meaningVi: 'Cuộc đối thoại mà cha mẹ bảo "cứ nói tự do" giúp con yên tâm.',
              noteVi: 'Sai ngược nghĩa: Phép ví von mang nghĩa tiêu cực (trói chặt = làm căng thẳng).',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr59-q3',
          number: 3,
          promptJp: '{筆者|ひっしゃ}がこの{文章|ぶんしょう}で{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3cl-pr59-p5-s2', 'p3cl-pr59-p6-s1', 'p3cl-pr59-p8-s2', 'p3cl-pr59-p10-s2'],
          explanationVi:
            'Xuyên suốt đoạn 5–10, tác giả nhấn mạnh những điều CHA MẸ phải chuẩn bị khi đối thoại quan trọng với con: điều chỉnh thể trạng (体調を整え), thả lỏng không gồng cứng (肩の力を抜き / リラックス), và sẵn sàng lắng nghe con (徹底して聴く). Đáp án 4 hội tụ đầy đủ và chính xác cả 3 điểm này.',
          options: [
            {
              key: '1',
              text: '{親子|おやこ}が{重要|じゅうよう}な{対話|たいわ}をするときには、{親|おや}が{自分|じぶん}の{気持|きも}ちを{十分|じゅうぶん}に{話|はな}せるような{準備|じゅんび}をしなければならない。',
              meaningVi: 'Khi đối thoại quan trọng, cha mẹ phải chuẩn bị để bản thân có thể nói hết cảm xúc của mình.',
              noteVi: 'Sai ngược ý: Phải chuẩn bị để LẮNG NGHE con chứ không phải để cha mẹ nói.',
            },
            {
              key: '2',
              text: '{親子|おやこ}は{一生|いっしょう}の{間|あいだ}に{一度|いちど}か{二度|にど}は、{子|こ}どもや{家族|かぞく}の{将来|しょうらい}について{重要|じゅうよう}な{対話|たいわ}をするべきである。',
              meaningVi: 'Cha mẹ và con cái cả đời nên có một hai lần đối thoại quan trọng về tương lai gia đình.',
              noteVi: 'Sai: Bỏ sót trọng tâm cốt lõi của toàn bài là "sự chuẩn bị của cha mẹ để lắng nghe con".',
            },
            {
              key: '3',
              text: '{親子|おやこ}が{大切|たいせつ}な{対話|たいわ}をするときには、それぞれが{相手|あいて}の{話|はなし}を{徹底的|てっていてき}に{聴|き}こうとする{心|こころ}の{準備|じゅんび}をするべきである。',
              meaningVi: 'Khi đối thoại quan trọng, mỗi bên (cả cha mẹ và con) đều nên chuẩn bị tâm lý lắng nghe đối phương triệt để.',
              noteVi: 'Sai bẫy chữ 「それぞれ」: Toàn bài yêu cầu CHA MẸ (người lớn) là phía phải chuẩn bị tâm lý lắng nghe con.',
            },
            {
              key: '4',
              text: '{親子|おやこ}が{大切|たいせつ}な{対話|たいわ}をするとき、{親|おや}は{体調|たいちょう}を{整|ととの}え、{肩|かた}の{力|ちから}を{抜|ぬ}き、{子|こ}どもの{話|はなし}をよく{聴|き}く{準備|じゅんび}をしなければならない。',
              meaningVi: 'Khi cha mẹ và con cái có cuộc đối thoại quan trọng, cha mẹ phải điều chỉnh thể trạng, thả lỏng vai và chuẩn bị kỹ để lắng nghe con nói.',
              noteVi: 'Đúng: Khớp trọn vẹn các luận điểm ở đoạn 5, 6, 8 và 9.',
            },
          ],
        },
      ],
    },
    {
      id: 'dokkai-p3-cl-pr60',
      badge: '練習 60',
      titleVi: 'Sự biến mất của "Đại thực đường" trong trung tâm thương mại (長野まゆみ)',
      sourceCitation: '長野まゆみ「あのころのデパート よそゆきと、おでかけ」『yom yom』2010年10月号 新潮社',
      strategyTipJp:
        '{第|だい}1{段落|だんらく}と{第|だい}6{段落|だんらく}で{繰|く}り{返|かえ}される「サービスの{質|しつ}」というキーワードと、{第|だい}7{段落|だんらく}の{強|つよ}い{感情表現|かんじょうひょうげん}（「だれが{楽|たの}しめるものか」「わたしはごめんこうむる」）を{押|お}さえよう！',
      strategyTipVi:
        'Tác giả khẳng định nguyên nhân "Đại thực đường" ở các trung tâm thương mại biến mất là do chất lượng dịch vụ quá tệ (đoạn 1 và đoạn 6), liệt kê hàng loạt bất cập ở đoạn 2–5, rồi chốt dứt khoát ở đoạn 7 rằng bản thân chẳng hề thấy hoài niệm một hệ thống đáng bị đào thải như vậy.',
      keywordsJp: ['{大食堂|だいしょくどう}', 'サービスの{質|しつ}', '{混乱|こんらん}', '{郷愁|きょうしゅう}', 'ごめんこうむる'],
      themeVi: 'Lý do "Đại thực đường" ở trung tâm thương mại biến mất và thái độ không hề luyến tiếc của tác giả',
      paragraphs: [
        {
          id: 'p3cl-pr60-p1',
          sentences: [
            {
              id: 'p3cl-pr60-p1-s1',
              jp: '{関東|かんとう}のおもだったデパートの「{大食堂|だいしょくどう}」は、とっくに{姿|すがた}を{消|け}した。',
              vi: 'Các "Đại thực đường" ở những trung tâm thương mại lớn vùng Kanto đã biến mất từ lâu lắm rồi.',
              roleTag: 'Đoạn 1: Mở bài & luận điểm chính',
            },
            {
              id: 'p3cl-pr60-p1-s2',
              jp: 'ある{年齢以下|ねんれいいか}の{人|ひと}にはなんのことかもわからないだろう。',
              vi: 'Với những người dưới một độ tuổi nào đó, có lẽ họ còn chẳng biết đó là cái gì.',
            },
            {
              id: 'p3cl-pr60-p1-s3',
              jp: '{子|こ}どもと{高齢者|こうれいしゃ}のいる{家族|かぞく}づれが、{和洋中|わようちゅう}のなかから{好|す}きなものをえらんで、ひとつのテーブルで{一度|いちど}に{食事|しょくじ}ができた{場所|ばしょ}のことだ。',
              vi: 'Đó là nơi các gia đình có cả trẻ nhỏ lẫn người cao tuổi có thể chọn món mình thích giữa đồ Nhật, Âu, Hoa rồi cùng ăn một lượt trên cùng một chiếc bàn.',
            },
            {
              id: 'p3cl-pr60-p1-s4',
              jp: 'ファミリーレストランとのちがいは、サービスの{質|しつ}だろう（{後者|こうしゃ}のほうがよい）。',
              vi: 'Điểm khác biệt so với nhà hàng gia đình (family restaurant) có lẽ nằm ở chất lượng dịch vụ (loại sau tốt hơn).',
            },
          ],
        },
        {
          id: 'p3cl-pr60-p2',
          sentences: [
            {
              id: 'p3cl-pr60-p2-s1',
              jp: '{大食堂|だいしょくどう}では、{注文|ちゅうもん}するものや、その{日|ひ}の{混雑具合|こんざつぐあい}によって、{料理|りょうり}がはこばれてくる{時間|じかん}にばらつきがあり、ひと{家族|かぞく}の{注文|ちゅうもん}したものが{一度|いちど}に{出|で}てくることはまずない。',
              vi: 'Ở Đại thực đường, tùy vào món gọi và mức độ đông đúc hôm đó mà thời gian món ăn được bưng ra rất chênh lệch, chuyện món ăn của cả một gia đình gọi được mang ra cùng lúc gần như không bao giờ có.',
              roleTag: 'Đoạn 2: Bất cập 1 (Thời gian lên món)',
            },
            {
              id: 'p3cl-pr60-p2-s2',
              jp: '①[[それ]]もサービスのうちにふくまれる{今日|こんにち}では、まともな{飲食店|いんしょくてん}であれば{連|つ}れの{注文|ちゅうもん}したものがきわだって{遅|おそ}いということはまれだが、{昭和|しょうわ}も{四十年代|よんじゅうねんだい}には、あたりはずれの{差|さ}が{大|おお}きく、ひとりが{食|た}べおわっても、ほかの{人|ひと}の{料理|りょうり}がまだこない、ということがありえた。',
              vi: 'Ngày nay khi điều đó cũng được tính là một phần của dịch vụ, nếu là quán ăn đàng hoàng thì hiếm khi có chuyện món của người đi cùng ra chậm hẳn; nhưng hồi thập niên 40 thời Showa, độ may rủi chênh lệch rất lớn, hoàn toàn có thể xảy ra cảnh một người ăn xong rồi mà món của người khác vẫn chưa thấy đâu.',
              roleTag: 'Câu chứa phần gạch chân ①',
            },
          ],
        },
        {
          id: 'p3cl-pr60-p3',
          sentences: [
            {
              id: 'p3cl-pr60-p3-s1',
              jp: '{大食堂|だいしょくどう}のシステムは、{見本|みほん}をみて{食|た}べたいものを{選|えら}んだら{食券|しょっけん}を{買|か}い、{自分|じぶん}で{席|せき}をさがしてテーブルにつく。',
              vi: 'Hệ thống của Đại thực đường là: nhìn mô hình trưng bày chọn món muốn ăn rồi mua phiếu ăn, sau đó tự tìm chỗ ngồi vào bàn.',
              roleTag: 'Đoạn 3: Quy trình gọi món',
            },
            {
              id: 'p3cl-pr60-p3-s2',
              jp: 'ウエイトレスかウエイターを{呼|よ}びとめ、{半券|はんけん}を{手渡|てわた}せば{注文|ちゅうもん}したことになる。',
              vi: 'Gọi nhân viên phục vụ lại và đưa nửa cuống phiếu là coi như đã đặt món xong.',
            },
          ],
        },
        {
          id: 'p3cl-pr60-p4',
          sentences: [
            {
              id: 'p3cl-pr60-p4-s1',
              jp: 'やがて{料理|りょうり}をはこんできた{人|ひと}が、のこった{半券|はんけん}を{回収|かいしゅう}してゆく。',
              vi: 'Một lát sau người bưng món ra sẽ thu lại nửa phiếu còn lại.',
              roleTag: 'Đoạn 4: Bất cập 2 (Lộn xộn món & thứ tự)',
            },
            {
              id: 'p3cl-pr60-p4-s2',
              jp: 'これで{完了|かんりょう}だが、{混雑時|こんざつじ}には{注文|ちゅうもん}したものとちがう{料理|りょうり}がはこばれてきたり、あきらかにあとから{席|せき}についたとなりのテーブルへ、{自分|じぶん}が{注文|ちゅうもん}したのとおなじ{料理|りょうり}が{先|さき}にはこばれたり、などというサービスの{基本|きほん}にかかわる、{混乱|こんらん}がたびたび{生|しょう}じた。',
              vi: 'Thế là xong, nhưng vào giờ cao điểm lại thường xuyên xảy ra những sự lộn xộn liên quan đến nguyên tắc cơ bản của dịch vụ, chẳng hạn như bưng nhầm món khác với món đã gọi, hay bàn bên cạnh rõ ràng ngồi vào sau mà món giống hệt mình gọi lại được bưng ra trước.',
            },
          ],
        },
        {
          id: 'p3cl-pr60-p5',
          sentences: [
            {
              id: 'p3cl-pr60-p5-s1',
              jp: '{席|せき}の{案内係|あんないがかり}というのも{機能|きのう}しておらず、もうじき{席|せき}を{立|た}ちそうな{人|ひと}の{後|うし}ろで{待|ま}ちかまえる、というふうだった（{行列|ぎょうれつ}のマナーが{今|いま}ほど{浸透|しんとう}していない）。',
              vi: 'Nhân viên hướng dẫn chỗ ngồi cũng chẳng hoạt động ra hồn, thành ra khách cứ phải đứng chực ngay sau lưng người có vẻ sắp đứng dậy (văn hóa xếp hàng hồi đó chưa phổ biến như bây giờ).',
              roleTag: 'Đoạn 5: Bất cập 3 (Không có điều phối chỗ ngồi)',
            },
          ],
        },
        {
          id: 'p3cl-pr60-p6',
          sentences: [
            {
              id: 'p3cl-pr60-p6-s1',
              jp: '{大食堂|だいしょくどう}が{消|き}えた{要因|よういん}として、「{食|しょく}のニーズの{多様化|たようか}」などと{云|い}われもしたが、わたしはそれよりも、{消費者|しょうひしゃ}が{質|しつ}のよいサービスをもとめるようになったからだと{思|おも}う。',
              vi: 'Người ta cũng nói một trong những nguyên nhân khiến Đại thực đường biến mất là "sự đa dạng hóa nhu cầu ăn uống", nhưng tôi nghĩ hơn thế nữa, đó là vì người tiêu dùng đã bắt đầu đòi hỏi dịch vụ chất lượng cao.',
              roleTag: 'Đoạn 6: Nguyên nhân biến mất (Chốt luận điểm)',
            },
            {
              id: 'p3cl-pr60-p6-s2',
              jp: '{大食堂|だいしょくどう}という{乱雑|らんざつ}な{形式|けいしき}では、それにこたえることは{不可能|ふかのう}だったのだ。（{中略|ちゅうりゃく}）',
              vi: 'Với mô hình lộn xộn như Đại thực đường thì không thể nào đáp ứng nổi đòi hỏi đó.',
            },
          ],
        },
        {
          id: 'p3cl-pr60-p7',
          sentences: [
            {
              id: 'p3cl-pr60-p7-s1',
              jp: 'こんな{具合|ぐあい}の{日曜日|にちようび}の{大食堂|だいしょくどう}で、だれが{楽|たの}しめるものか。',
              vi: 'Ở cái Đại thực đường ngày Chủ nhật trong tình trạng như thế, ai mà tận hưởng nổi chứ.',
              roleTag: 'Đoạn 7: Thái độ dứt khoát của tác giả',
            },
            {
              id: 'p3cl-pr60-p7-s2',
              jp: 'まともなサービスが{追|お}いつかず、{消|き}えるべくして{消|き}えた{大食堂|だいしょくどう}というシステムを、{郷愁|きょうしゅう}だけでなつかしむ{人|ひと}がいるようだが、わたしはごめんこうむる。',
              vi: 'Dường như vẫn có người chỉ vì hoài niệm mà nhớ nhung cái hệ thống Đại thực đường vốn không theo kịp dịch vụ tử tế và đã biến mất như một lẽ tất yếu ấy, nhưng riêng tôi thì xin kiếu.',
              roleTag: 'Chủ trương cốt lõi',
            },
          ],
        },
        {
          id: 'p3cl-pr60-p8',
          sentences: [
            {
              id: 'p3cl-pr60-p8-s1',
              jp: 'あんなざわざわがやがやしたところで（しかもお{安|やす}くない）{食|た}べるくらいなら、セルフサービスのカフェのほうがよい、というのが{現代|げんだい}だと{思|おも}う。',
              vi: 'Tôi nghĩ thời đại ngày nay là thời mà thà ăn ở một quán cà phê tự phục vụ còn hơn phải ăn ở một nơi ồn ào nhốn nháo như thế (đã vậy lại còn chẳng rẻ chút nào).',
              roleTag: 'Đoạn 8: Kết luận',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '第1段落（主題）',
          contentJp: 'デパートの{大食堂|だいしょくどう}は{姿|すがた}を{消|け}した。ファミリーレストランとの{違|ちが}いは「サービスの{質|しつ}」だ。',
          contentVi: 'Đại thực đường đã biến mất; điểm thua kém so với nhà hàng gia đình nằm ở chất lượng dịch vụ.',
          accent: 'neutral',
        },
        {
          label: '第2〜5段落（サービスの悪さの具体例）',
          contentJp: '{料理|りょうり}が{一度|いちど}に{出|で}ない・{注文|ちゅうもん}ミスや{順番|じゅんばん}の{混乱|こんらん}・{席|せき}の{案内係|あんないがかり}が{機能|きのう}しない。',
          contentVi: 'Liệt kê các vấn đề dịch vụ: lên món lệch giờ, nhầm món/nhầm thứ tự, không điều phối chỗ ngồi.',
          accent: 'contrast',
        },
        {
          label: '第6〜8段落（要因と筆者の主張）',
          contentJp: '{質|しつ}のよいサービスに{応|こた}えられず{消|き}えるべくして{消|き}えた。{郷愁|きょうしゅう}でなつかしむ{気持|きも}ちにはなれない。',
          contentVi: 'Biến mất là tất yếu vì dịch vụ kém; tác giả hoàn toàn không hề có tâm trạng hoài niệm nó.',
          accent: 'main',
        },
      ],
      summaryJp:
        'デパートの{大食堂|だいしょくどう}が{消|き}えたのは、{料理|りょうり}の{出|だ}し{方|かた}や{席|せき}の{案内|あんない}などのサービスの{質|しつ}が{悪|わる}く、{消費者|しょうひしゃ}の{要求|ようきゅう}に{応|こた}えられなかったからだ。だから{筆者|ひっしゃ}は{大食堂|だいしょくどう}をなつかしむ{気持|きも}ちにはなれない。',
      summaryVi:
        'Đại thực đường biến mất là do chất lượng dịch vụ kém (cách lên món, thứ tự phục vụ, hướng dẫn chỗ ngồi) không đáp ứng nổi yêu cầu của người tiêu dùng, nên tác giả hoàn toàn không có cảm giác hoài niệm nó.',
      readingTipsVi: [
        'Câu 1 hỏi 「それ」 trong 「それもサービスのうちにふくまれる今日では」: hãy nhìn vế KHẲNG ĐỊNH ẩn trong câu phủ định ngay trước nó — 「ひと家族の注文したものが一度に出てくることはまずない」 → 「それ」 = việc món ăn cả gia đình gọi được mang ra cùng lúc!',
        'Câu 2 hỏi nguyên nhân Đại thực đường biến mất theo tác giả: nối đoạn 6 (「質のよいサービスをもとめるようになったから」) với các ví dụ dịch vụ kém ở đoạn 2–5.',
        'Câu 3 chú ý cụm từ cực mạnh ở đoạn 7: 「郷愁だけでなつかしむ人がいるようだが、わたしはごめんこうむる」 (tôi thì xin kiếu = không thể thấy hoài niệm được).',
      ],
      vocabNotes: [
        {
          term: 'おもだった',
          type: 'vocab',
          meaningVi: 'chủ yếu, chính, lớn',
        },
        {
          term: '和洋中',
          reading: 'わようちゅう',
          type: 'vocab',
          meaningVi: 'ẩm thực Nhật – Âu – Hoa',
        },
        {
          term: 'ばらつき',
          type: 'vocab',
          meaningVi: 'sự không đồng đều, chênh lệch lung tung',
        },
        {
          term: '待ちかまえる',
          reading: 'まちかまえる',
          type: 'vocab',
          meaningVi: 'đứng chực sẵn, chờ chực',
        },
        {
          term: '乱雑（な）',
          reading: 'らんざつ',
          type: 'vocab',
          meaningVi: 'lộn xộn, bừa bãi, thiếu trật tự',
        },
        {
          term: '郷愁',
          reading: 'きょうしゅう',
          type: 'vocab',
          meaningVi: 'nỗi hoài niệm, nhớ nhung quá khứ',
        },
        {
          term: 'ごめんこうむる',
          type: 'expression',
          meaningVi: 'xin kiếu, từ chối thẳng vì không thích',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-cl-pr60-q1',
          number: 1,
          promptJp: '①[[それ]]とは、{何|なに}を{指|さ}しているか。',
          promptVi: '① "Điều đó" chỉ điều gì?',
          correctKey: '1',
          evidenceSentenceIds: ['p3cl-pr60-p2-s1', 'p3cl-pr60-p2-s2'],
          explanationVi:
            'Câu trước nói ở Đại thực đường xưa, 「ひと家族の注文したものが一度に出てくることはまずない」 (chuyện món cả gia đình gọi ra cùng lúc gần như không có). Câu sau nói ngày nay 「それもサービスのうちにふくまれる」 (điều đó cũng nằm trong dịch vụ), rồi giải thích thêm là quán đàng hoàng hiếm khi để món người đi cùng ra quá chậm. Vậy 「それ」 = món ăn của cả gia đình gọi được mang ra cùng lúc. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: 'ひと{家族|かぞく}の{注文|ちゅうもん}した{料理|りょうり}が、{同時|どうじ}に{出|で}てくること。',
              meaningVi: 'Việc món ăn cả một gia đình gọi được mang ra cùng lúc.',
              noteVi: 'Đúng: Khớp chính xác ngữ cảnh dịch vụ ngày nay so với Đại thực đường xưa.',
            },
            {
              key: '2',
              text: 'ひと{家族|かぞく}の{注文|ちゅうもん}した{料理|りょうり}が、{同時|どうじ}ではなく{別々|べつべつ}に{出|で}てくること。',
              meaningVi: 'Việc món ăn cả gia đình gọi ra riêng lẻ không cùng lúc.',
              noteVi: 'Sai ngược nghĩa: Việc ra riêng lẻ không thể được gọi là "nằm trong dịch vụ ngày nay".',
            },
            {
              key: '3',
              text: 'どんなに{混雑|こんざつ}していても、{料理|りょうり}が{早|はや}くはこばれてくること。',
              meaningVi: 'Việc dù đông đến mấy món ăn vẫn được bưng ra nhanh.',
              noteVi: 'Sai: Trọng tâm là sự ĐỒNG BỘ (一度に出てくる) giữa các thành viên, không phải tốc độ nhanh bất chấp đông đúc.',
            },
            {
              key: '4',
              text: '{料理|りょうり}がはこばれてくるのが、{早|はや}かったり{遅|おそ}かったりすること。',
              meaningVi: 'Việc món ăn bưng ra lúc nhanh lúc chậm.',
              noteVi: 'Sai: Đó là nhược điểm của Đại thực đường, không phải dịch vụ tốt ngày nay.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr60-q2',
          number: 2,
          promptJp: '{筆者|ひっしゃ}の{考|かんが}える{大食堂|だいしょくどう}が{消|き}えた{理由|りゆう}は{何|なに}か。',
          promptVi: 'Lý do khiến Đại thực đường biến mất theo suy nghĩ của tác giả là gì?',
          correctKey: '1',
          evidenceSentenceIds: ['p3cl-pr60-p2-s1', 'p3cl-pr60-p4-s2', 'p3cl-pr60-p5-s1', 'p3cl-pr60-p6-s1'],
          explanationVi:
            'Đoạn 6 khẳng định nguyên nhân là người tiêu dùng đòi hỏi dịch vụ chất lượng cao mà Đại thực đường không đáp ứng nổi. Các đoạn 2, 4, 5 nêu rõ các vấn đề dịch vụ đó: cách lên món không đều, nhầm món/nhầm thứ tự phục vụ, và khâu hướng dẫn chỗ ngồi không hoạt động. Đáp án 1 chính xác.',
          options: [
            {
              key: '1',
              text: '{料理|りょうり}の{出|だ}し{方|かた}やはこんでくる{順番|じゅんばん}、{席|せき}への{案内|あんない}などのサービスに{問題|もんだい}があったから。',
              meaningVi: 'Vì dịch vụ có vấn đề ở cách lên món, thứ tự bưng món, hướng dẫn chỗ ngồi...',
              noteVi: 'Đúng: Tổng hợp đầy đủ các vấn đề dịch vụ ở đoạn 2, 4, 5 và kết luận đoạn 6.',
            },
            {
              key: '2',
              text: '{消費者|しょうひしゃ}が、{子|こ}どもでも{高齢者|こうれいしゃ}でも{好|す}きなものを{食|た}べられるようなサービスを{望|のぞ}んだから。',
              meaningVi: 'Vì người tiêu dùng mong muốn dịch vụ mà trẻ nhỏ lẫn người già đều chọn được món thích.',
              noteVi: 'Sai: Chính Đại thực đường vốn ĐÃ có ưu điểm này (đoạn 1).',
            },
            {
              key: '3',
              text: '{消費者|しょうひしゃ}が、{騒|さわ}がしい{場所|ばしょ}でセルフサービスで{食|た}べるようなシステムを{嫌|いや}がったから。',
              meaningVi: 'Vì người tiêu dùng ghét hệ thống tự phục vụ ở nơi ồn ào.',
              noteVi: 'Sai: Đại thực đường không phải hệ thống tự phục vụ (có nhân viên phục vụ), và đoạn 8 tác giả còn khen quán cà phê tự phục vụ tốt hơn.',
            },
            {
              key: '4',
              text: '{消費者|しょうひしゃ}は、どのような{料理|りょうり}か{目|め}でみて{確認|かくにん}してから{注文|ちゅうもん}したかったから。',
              meaningVi: 'Vì người tiêu dùng muốn tận mắt xem món ăn thế nào rồi mới gọi.',
              noteVi: 'Sai: Ở Đại thực đường vốn đã có mô hình trưng bày (見本をみて) rồi.',
            },
          ],
        },
        {
          id: 'dokkai-p3-cl-pr60-q3',
          number: 3,
          promptJp: 'この{文章|ぶんしょう}で{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。',
          promptVi: 'Điều tác giả muốn nói nhất trong bài văn này là gì?',
          correctKey: '2',
          evidenceSentenceIds: ['p3cl-pr60-p6-s1', 'p3cl-pr60-p6-s2', 'p3cl-pr60-p7-s2'],
          explanationVi:
            'Đoạn 6–7 nêu trực diện chủ trương: Đại thực đường biến mất là vì chất lượng dịch vụ kém không đáp ứng nổi yêu cầu của khách hàng, và tác giả hoàn toàn không có tâm trạng hoài niệm (郷愁だけでなつかしむ人がいるようだが、わたしはごめんこうむる). Đáp án 2 chính xác.',
          options: [
            {
              key: '1',
              text: 'もう{一度|いちど}、{家族|かぞく}とともに、なつかしいデパートの{大食堂|だいしょくどう}で{食事|しょくじ}をしてみたい。',
              meaningVi: 'Tôi muốn một lần nữa cùng gia đình đi ăn ở Đại thực đường đáng nhớ trong trung tâm thương mại.',
              noteVi: 'Sai hoàn toàn ngược ý: Tác giả bảo 「わたしはごめんこうむる」 (tôi xin kiếu).',
            },
            {
              key: '2',
              text: '{大食堂|だいしょくどう}が{消|き}えたのはサービスの{質|しつ}が{悪|わる}かったためで、なつかしむ{気持|きも}ちにはなれない。',
              meaningVi: 'Đại thực đường biến mất là do chất lượng dịch vụ kém nên tôi không thể có tâm trạng hoài niệm nó được.',
              noteVi: 'Đúng: Khớp hoàn toàn nội dung đoạn 6 và đoạn 7.',
            },
            {
              key: '3',
              text: '{現代人|げんだいじん}は、{騒|さわ}がしい{場所|ばしょ}より{静|しず}かな{場所|ばしょ}でゆっくり{食|た}べたいと{考|かんが}えている。',
              meaningVi: 'Người hiện đại muốn ăn thong thả ở nơi yên tĩnh hơn là nơi ồn ào.',
              noteVi: 'Sai: Chỉ là một ý phụ mở rộng sai trọng tâm, bài nhấn mạnh vào chất lượng dịch vụ của Đại thực đường.',
            },
            {
              key: '4',
              text: 'ファミリーレストランやセルフサービスのカフェが{生|う}まれたのは、{大食堂|だいしょくどう}のおかげだ。',
              meaningVi: 'Nhà hàng gia đình và quán cà phê tự phục vụ ra đời là nhờ có Đại thực đường.',
              noteVi: 'Sai: Bài không hề viết chúng ra đời "nhờ" Đại thực đường.',
            },
          ],
        },
      ],
    },
  ],
};
