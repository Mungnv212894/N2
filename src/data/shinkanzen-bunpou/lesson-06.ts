import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson06: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-06',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}6{課|か} ～だけではなく・それに{加|くわ}えて — {練習|れんしゅう}',
  titleVi: 'Bài 6: Không chỉ ~ mà còn / Thêm vào đó ~ (Bài tập thực hành)',
  subtitle: '23 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～に限らず, ～のみならず, ～ばかりか, ～はもとより, ～上（に）',
  sourcePages: 'Sách tr. 32–33 (PDF tr. 42–43) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l06-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に限らず」 (Không chỉ giới hạn ở ~ mà còn rộng hơn nữa).',
      focusTag: '① ～に限らず',
      questions: [
        {
          id: 'skb-l06-1-1',
          number: 1,
          prompt: '(___)に{限|かぎ}らずこの{県全体|けんぜんたい}に{高層|こうそう}ビルが{増|ふ}えている。',
          translationVi: 'Không chỉ ở thị trấn của tôi mà trên toàn tỉnh này, các tòa nhà cao tầng đang ngày càng tăng lên.',
          correctKey: 'a',
          grammarPoint: 'N（phạm vi hẹp）＋に限らず＋phạm vi bao hàm rộng hơn',
          explanationVi:
            '「Aに限らずB」 yêu cầu A phải là một phần nhỏ nằm trong phạm vi rộng B (ở đây B là 「この県全体」 — toàn tỉnh này). Chỉ có 「わたしの町」 (thị trấn của tôi) thuộc phạm vi hẹp hơn trong tỉnh; 「東京」 (thủ đô khác) và 「全国」 (rộng hơn cả tỉnh) đều sai quan hệ bao hàm.',
          options: [
            { key: 'a', text: 'わたしの{町|まち}', noteVi: 'Đúng: Nằm trong phạm vi hẹp thuộc 「この県全体」.' },
            { key: 'b', text: '{東京|とうきょう}', noteVi: 'Sai: Tokyo không thuộc 「この県」 (tỉnh này).' },
            { key: 'c', text: '{全国|ぜんこく}', noteVi: 'Sai: Toàn quốc rộng hơn cả tỉnh, ngược chiều bao hàm.' },
          ],
        },
        {
          id: 'skb-l06-1-2',
          number: 2,
          prompt: '{日本|にほん}のアニメは、(___)に{限|かぎ}らず{今|いま}や{世界中|せかいじゅう}で{評価|ひょうか}されている。',
          translationVi: 'Anime của Nhật Bản không chỉ trong nước Nhật mà ngày nay đã được đánh giá cao trên toàn thế giới.',
          correctKey: 'c',
          grammarPoint: '日本国内に限らず世界中で (mở rộng phạm vi địa lý)',
          explanationVi:
            'Vế sau là phạm vi địa lý rộng lớn 「世界中で」 (trên toàn thế giới), nên vế trước phải là phạm vi địa lý hẹp tương ứng: 「日本国内」 (trong nước Nhật). Đáp án a (tác phẩm) và b (nhóm người) lệch trục so sánh với 「世界中で」.',
          options: [
            { key: 'a', text: '{人気作家|にんきさっか}の{作品|さくひん}', noteVi: 'Sai: Không cùng trục địa lý với 「世界中で」.' },
            { key: 'b', text: 'アニメ{好|ず}きな{若者|わかもの}', noteVi: 'Sai: Chỉ đối tượng người, không đối ứng với 「世界中で」.' },
            { key: 'c', text: '{日本国内|にほんこくない}', noteVi: 'Đúng: Phạm vi hẹp (trong nước Nhật) mở rộng ra toàn thế giới.' },
          ],
        },
        {
          id: 'skb-l06-1-3',
          number: 3,
          prompt: 'りんごに{限|かぎ}らず(___){新鮮|しんせん}さが{大切|たいせつ}だ。',
          translationVi: 'Không chỉ riêng táo mà tất cả các loại hoa quả đều cần độ tươi ngon.',
          correctKey: 'c',
          grammarPoint: 'Aに限らず＋tập hợp lớn bao trùm A',
          explanationVi:
            'Sau 「～に限らず」 phải là tập hợp lớn hơn bao trùm cả đối tượng phía trước (như 「果物はみんな」 bao trùm 「りんご」), chứ không chỉ liệt kê thêm 1 đối tượng đơn lẻ ngang hàng như 「みかんも」 hay 「魚も」.',
          options: [
            { key: 'a', text: 'みかんも', noteVi: 'Sai: Chỉ thêm 1 ví dụ đơn lẻ, không phải phạm vi mở rộng.' },
            { key: 'b', text: '{魚|さかな}も', noteVi: 'Sai: Chỉ thêm 1 ví dụ khác loại, không bao trùm.' },
            { key: 'c', text: '{果物|くだもの}はみんな', noteVi: 'Đúng: Tập hợp rộng bao hàm cả táo lẫn các loại quả khác.' },
          ],
        },
        {
          id: 'skb-l06-1-4',
          number: 4,
          prompt: '{田中|たなか}さんに{限|かぎ}らず(___){昼休|ひるやす}みに{勉強|べんきょう}している。',
          translationVi: 'Không chỉ riêng anh Tanaka mà những người khác cũng đang học vào giờ nghỉ trưa.',
          correctKey: 'b',
          grammarPoint: 'Aに限らず＋ほかの人たちも (mở rộng ra nhiều người khác)',
          explanationVi:
            'Vế sau của 「～に限らず」 cần chỉ phạm vi rộng hơn nhiều người (ほかの人たちも — những người khác nữa), không chỉ là 1 cá nhân đơn lẻ (わたしは, 山中さんが).',
          options: [
            { key: 'a', text: 'わたしは', noteVi: 'Sai: Chỉ 1 cá nhân và dùng trợ từ は không hợp.' },
            { key: 'b', text: 'ほかの{人|ひと}たちも', noteVi: 'Đúng: Mở rộng từ anh Tanaka ra nhiều người khác.' },
            { key: 'c', text: '{山中|やまなか}さんが', noteVi: 'Sai: Chỉ 1 cá nhân đơn lẻ, không đúng sắc thái mở rộng phạm vi.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l06-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～のみならず」 (Không những ~ mà còn ~ — văn viết trang trọng).',
      focusTag: '② ～のみならず',
      questions: [
        {
          id: 'skb-l06-2-1',
          number: 1,
          prompt: '{今年|ことし}の6{月|がつ}は、{気温|きおん}が(___)のみならず、{大雨|おおあめ}の{日|ひ}も{多|おお}いようだ。',
          translationVi: 'Tháng 6 năm nay dường như không chỉ nhiệt độ bất ổn mà những ngày mưa lớn cũng nhiều.',
          correctKey: 'c',
          grammarPoint: 'Thể thông thường（Naな/である・Nである）＋のみならず',
          explanationVi:
            'Cách chia trước 「のみならず」: động từ/tính từ đuôi い dùng thể thông thường; **tính từ đuôi な phải bỏ だ hoặc đổi thành である** (KHÔNG dùng 「だ」). Ở đây 「不安定」 cần dùng 「不安定である」 (hoặc dạng không có だ trong văn cổ hơn, nhưng trong sách N2 chuẩn là 「である」 khi là vị ngữ của 「気温が」).',
          options: [
            { key: 'a', text: '{不安定|ふあんてい}', noteVi: 'Sai: Khi đứng làm vị ngữ sau 「気温が」, cần dạng 「不安定である」.' },
            { key: 'b', text: '{不安定|ふあんてい}だ', noteVi: 'Sai ngữ pháp: Trước 「のみならず」 không dùng 「だ」.' },
            { key: 'c', text: '{不安定|ふあんてい}である', noteVi: 'Đúng: Tính từ đuôi な + である + のみならず.' },
          ],
        },
        {
          id: 'skb-l06-2-2',
          number: 2,
          prompt: '{環境問題|かんきょうもんだい}は、(___)のみならず、{地球全体|ちきゅうぜんたい}の{問題|もんだい}である。',
          translationVi: 'Vấn đề môi trường không chỉ là vấn đề của nước ta mà là vấn đề của toàn cầu.',
          correctKey: 'a',
          grammarPoint: 'Văn phong trang trọng của ～のみならず và quan hệ bao hàm',
          explanationVi:
            '「のみならず」 là văn viết trang trọng và thường mở rộng từ phạm vi hẹp ra rộng (わが国 → 地球全体). 「わたし」 quá cá nhân/thân mật, còn 「人間」 không cùng trục địa lý với 「地球全体」.',
          options: [
            { key: 'a', text: 'わが{国|くに}', noteVi: 'Đúng: Văn phong trang trọng, mở rộng từ quốc gia ra toàn cầu.' },
            { key: 'b', text: 'わたし', noteVi: 'Sai: Quá cá nhân, lệch văn phong cứng của 「のみならず」.' },
            { key: 'c', text: '{人間|にんげん}', noteVi: 'Sai: Không đối ứng tự nhiên với 「地球全体」.' },
          ],
        },
        {
          id: 'skb-l06-2-3',
          number: 3,
          prompt: 'この{小説|しょうせつ}は、{賞|しょう}を{受賞|じゅしょう}したのみならず、(___)。',
          translationVi: 'Cuốn tiểu thuyết này không những đã đoạt giải thưởng mà còn được chuyển thể thành phim nữa.',
          correctKey: 'b',
          grammarPoint: '～のみならず、～も (bổ sung thêm sự kiện cùng chiều, đã xảy ra)',
          explanationVi:
            'Vế sau của 「～のみならず」 thường đi với trợ từ 「も」 để bổ sung thêm một sự thật/thành tích nữa (映画化もされた). Câu a lặp nghĩa gần với đoạt giải và thiếu 「も」, còn câu c là phỏng đoán tương lai (だろう) nên không khớp với sự kiện đã xảy ra.',
          options: [
            { key: 'a', text: '{大変評価|たいへんひょうか}された', noteVi: 'Chưa tự nhiên: Thiếu 「も」 và ý trùng lặp với việc đoạt giải.' },
            { key: 'b', text: '{映画化|えいがか}もされた', noteVi: 'Đúng: Thêm một thành tích thực tế mới kèm trợ từ 「も」.' },
            { key: 'c', text: 'よく{売|う}れるだろう', noteVi: 'Sai: Phỏng đoán tương lai, không song song với sự thật ở vế trước.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l06-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ばかりか」 (Không những ~ mà đến mức / hơn thế nữa còn ~).',
      focusTag: '③ ～ばかりか',
      questions: [
        {
          id: 'skb-l06-3-1',
          number: 1,
          prompt: 'この{道具|どうぐ}は、{使|つか}い{方|かた}が(___)ばかりか、{壊|こわ}れやすい。',
          translationVi: 'Dụng cụ này không những cách sử dụng phức tạp mà còn rất dễ hỏng nữa.',
          correctKey: 'b',
          grammarPoint: 'Tính từ đuôi な (な) ＋ばかりか',
          explanationVi:
            'Trước 「ばかりか」, tính từ đuôi な chia ở dạng 「～な」 (hoặc 「～である」). Do đó 「複雑なばかりか」 là cách kết nối đúng.',
          options: [
            { key: 'a', text: '{複雑|ふくざつ}', noteVi: 'Sai kết nối: Tính từ đuôi な cần 「な」 trước 「ばかりか」.' },
            { key: 'b', text: '{複雑|ふくざつ}な', noteVi: 'Đúng: Tính từ đuôi な + な + ばかりか.' },
            { key: 'c', text: '{複雑|ふくざつ}で', noteVi: 'Sai kết nối: Thể て không đi trước 「ばかりか」.' },
          ],
        },
        {
          id: 'skb-l06-3-2',
          number: 2,
          prompt: '{今年|ことし}の{夏|なつ}の{暑|あつ}さはひどかった。(___)、{暑|あつ}さが{原因|げんいん}で{病気|びょうき}になる{人|ひと}が{続出|ぞくしゅつ}した。',
          translationVi: 'Cái nóng mùa hè năm nay thật khủng khiếp. Không chỉ người cao tuổi mà ngay cả thanh niên cũng liên tiếp có người bị bệnh do nóng.',
          correctKey: 'c',
          grammarPoint: 'AばかりかB（も／でも）: từ điều đương nhiên đến điều đáng ngạc nhiên hơn',
          explanationVi:
            '「AばかりかB」 nhấn mạnh mức độ tăng tiến từ A (dễ hiểu/đương nhiên) sang B (đáng ngạc nhiên hơn). Trời nóng làm người cao tuổi bị ốm là dễ hiểu, nhưng đến cả thanh niên khỏe mạnh (若者でも) cũng đổ bệnh là điều gây bất ngờ lớn → chọn c.',
          options: [
            { key: 'a', text: 'わたしばかりか{友人|ゆうじん}も', noteVi: 'Sai logic: Không khớp với 「人が続出した」 (nhiều người liên tiếp).' },
            { key: 'b', text: '{男性|だんせい}ばかりか{女性|じょせい}でも', noteVi: 'Sai sắc thái: Nam và nữ ngang nhau, không có sự tăng tiến bất ngờ.' },
            { key: 'c', text: '{高齢者|こうれいしゃ}ばかりか{若者|わかもの}でも', noteVi: 'Đúng: Tăng tiến từ đối tượng dễ bị ảnh hưởng sang đối tượng bất ngờ hơn.' },
          ],
        },
        {
          id: 'skb-l06-3-3',
          number: 3,
          prompt: '{昨日就職説明会|きのうしゅうしょくせつめいかい}があったが、{遅刻者|ちこくしゃ}が{多|おお}かったばかりか、(___)。',
          translationVi: 'Hôm qua có buổi giới thiệu việc làm, thế mà không chỉ có nhiều người đi muộn mà người nói chuyện riêng cũng nhiều nữa.',
          correctKey: 'a',
          grammarPoint: 'Hai vế của ～ばかりか phải cùng chiều đánh giá (tích cực–tích cực / tiêu cực–tiêu cực)',
          explanationVi:
            'Vế trước là đánh giá tiêu cực (nhiều người đi muộn: 遅刻者が多かった), nên vế sau cũng phải là điều tiêu cực tiếp nối và đi với 「も」: 「私語も多かった」 (nói chuyện riêng cũng nhiều). Câu b và c mang nghĩa tích cực nên mâu thuẫn.',
          options: [
            { key: 'a', text: '{私語|しご}も{多|おお}かった', noteVi: 'Đúng: Cùng chiều tiêu cực với vế trước.' },
            { key: 'b', text: '{真剣|しんけん}な{質問|しつもん}も{多|おお}かった', noteVi: 'Sai: Mang nghĩa tích cực, trái chiều với vế trước.' },
            { key: 'c', text: '{欠席者|けっせきしゃ}は{少|すく}なかった', noteVi: 'Sai: Mang nghĩa tích cực và dùng trợ từ は.' },
          ],
        },
        {
          id: 'skb-l06-3-4',
          number: 4,
          prompt: 'この{薬|くすり}を{飲|の}むようになってから、よく{眠|ねむ}れるようになったばかりか、(___)。',
          translationVi: 'Từ khi bắt đầu uống loại thuốc này, không những tôi đã ngủ ngon hơn mà còn thấy ăn ngon miệng trở lại nữa.',
          correctKey: 'a',
          grammarPoint: 'Cùng chiều tích cực với ～ばかりか',
          explanationVi:
            'Vế trước là kết quả tích cực (よく眠れるようになった — ngủ ngon hơn), nên vế sau cũng phải là một kết quả tích cực hơn nữa: 「食欲も出てきた」 (khẩu vị/cảm giác thèm ăn cũng trở lại). Câu b và c đều là tác dụng phụ tiêu cực.',
          options: [
            { key: 'a', text: '{食欲|しょくよく}も{出|で}てきた', noteVi: 'Đúng: Kết quả tích cực bổ sung cùng chiều.' },
            { key: 'b', text: 'のどが{渇|かわ}くようになった', noteVi: 'Sai: Tác dụng phụ tiêu cực, trái chiều.' },
            { key: 'c', text: '{集中力|しゅうちゅうりょく}もなくなった', noteVi: 'Sai: Tác dụng phụ tiêu cực, trái chiều.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l06-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～はもとより」 (A thì đương nhiên rồi, ngay cả B cũng ~).',
      focusTag: '④ ～はもとより',
      questions: [
        {
          id: 'skb-l06-4-1',
          number: 1,
          prompt: '(___){病気|びょうき}を{治|なお}すために{努力|どりょく}をしていかなければならない。',
          translationVi: 'Bác sĩ thì đương nhiên rồi, nhưng cả bệnh nhân cũng phải nỗ lực để chữa khỏi bệnh.',
          correctKey: 'a',
          grammarPoint: 'A（đương nhiên）はもとよりB（thêm ví dụ khác）も',
          explanationVi:
            'Trước 「はもとより」 là ví dụ mà người nói cho là đương nhiên nhất. Trong việc chữa bệnh, 「医者」 (bác sĩ) là người đương nhiên phải nỗ lực, và thêm vào đó 「患者も」 (bệnh nhân cũng phải cố gắng). Câu b (bệnh viện) và c (gia đình) không đúng thứ tự "đương nhiên nhất → mở rộng".',
          options: [
            { key: 'a', text: '{医者|いしゃ}はもとより{患者|かんじゃ}も', noteVi: 'Đúng: Bác sĩ là đương nhiên, bệnh nhân cũng cần nỗ lực.' },
            { key: 'b', text: '{病院|びょういん}はもとより{医者|いしゃ}も', noteVi: 'Sai logic: Bệnh viện và bác sĩ không tạo cặp mở rộng hợp lý.' },
            { key: 'c', text: '{家族|かぞく}はもとより{患者|かんじゃ}も', noteVi: 'Sai thứ tự: Bệnh nhân phải quan trọng/đương nhiên hơn gia đình.' },
          ],
        },
        {
          id: 'skb-l06-4-2',
          number: 2,
          prompt: '{息子|むすこ}がやっと{大学|だいがく}に{合格|ごうかく}しました。(___){喜|よろこ}んでいます。',
          translationVi: 'Con trai tôi cuối cùng cũng đỗ đại học rồi. Bản thân thằng bé thì đương nhiên rồi, cả gia đình cũng đều rất vui mừng.',
          correctKey: 'b',
          grammarPoint: '本人はもとより家族も (bản thân đương nhiên → gia đình cũng)',
          explanationVi:
            'Con trai đỗ đại học thì người vui mừng đương nhiên nhất phải là 「本人」 (bản thân người đó), sau đó mở rộng sang 「家族も」 (gia đình cũng vui). Đảo ngược thành 「家族はもとより本人も」 hay 「わたしはもとより本人も」 đều sai logic.',
          options: [
            { key: 'a', text: '{家族|かぞく}はもとより{本人|ほんにん}も', noteVi: 'Sai thứ tự: Bản thân người đỗ mới là điều đương nhiên trước tiên.' },
            { key: 'b', text: '{本人|ほんにん}はもとより{家族|かぞく}も', noteVi: 'Đúng: Đúng thứ tự từ đương nhiên (bản thân) đến mở rộng (gia đình).' },
            { key: 'c', text: 'わたしはもとより{本人|ほんにん}も', noteVi: 'Sai thứ tự: Đặt "tôi" trước "bản thân người đỗ" là ngược logic.' },
          ],
        },
        {
          id: 'skb-l06-4-3',
          number: 3,
          prompt: '{敬語|けいご}の{使|つか}い{方|かた}は、(___){難|むずか}しいようだ。',
          translationVi: 'Cách sử dụng kính ngữ dường như không chỉ khó với người nước ngoài mà ngay cả với người Nhật cũng khó.',
          correctKey: 'b',
          grammarPoint: '外国人はもとより日本人にも (đương nhiên khó → đến cả người bản xứ cũng khó)',
          explanationVi:
            'Kính ngữ tiếng Nhật khó với 「外国人」 (người nước ngoài) là điều hiển nhiên, ngay cả 「日本人にも」 (với cả người Nhật) cũng khó → khớp hoàn toàn sắc thái 「はもとより」. Ngược lại, kính ngữ vốn khó với học sinh hơn người đi làm (a), khó với tuổi teen hơn người lớn (c), nên a và c bị ngược logic.',
          options: [
            { key: 'a', text: '{社会人|しゃかいじん}はもとより{学生|がくせい}にも', noteVi: 'Sai thứ tự: Kính ngữ khó với sinh viên hơn là người đã đi làm.' },
            { key: 'b', text: '{外国人|がいこくじん}はもとより{日本人|にほんじん}にも', noteVi: 'Đúng: Người nước ngoài thấy khó là đương nhiên, người Nhật cũng thấy khó.' },
            { key: 'c', text: '{大人|おとな}はもとより10{代|だい}の{人|ひと}たちにも', noteVi: 'Sai thứ tự: Ngược mức độ đương nhiên.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l06-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～上（に）」 (Không chỉ ~ mà thêm vào đó còn ~ — chồng chất cùng chiều).',
      focusTag: '⑤ ～上（に）',
      questions: [
        {
          id: 'skb-l06-5-1',
          number: 1,
          prompt: '{彼|かれ}は{明|あか}るい{上|うえ}に、(___)。',
          translationVi: 'Anh ấy không những vui vẻ hoạt bát mà còn có tính cách rất nghiêm túc.',
          correctKey: 'a',
          grammarPoint: 'Trước và sau ～上に phải cùng chiều đánh giá (tốt + tốt / xấu + xấu)',
          explanationVi:
            'Vế trước 「明るい」 là điểm tốt về tính cách, nên vế sau cũng phải là một đánh giá tích cực tương đương: 「まじめな性格だ」. 「漫画が好きだ」 là sở thích trung tính không liên quan, còn 「趣味がない」 mang sắc thái tiêu cực/trái chiều.',
          options: [
            { key: 'a', text: 'まじめな{性格|せいかく}だ', noteVi: 'Đúng: Điểm tốt về tính cách chồng thêm điểm tốt.' },
            { key: 'b', text: '{漫画|まんが}が{好|す}きだ', noteVi: 'Sai: Sở thích trung tính, không cùng trục đánh giá.' },
            { key: 'c', text: '{趣味|しゅみ}がない', noteVi: 'Sai: Mang sắc thái tiêu cực, trái chiều.' },
          ],
        },
        {
          id: 'skb-l06-5-2',
          number: 2,
          prompt: '{彼|かれ}には30{分|ぷん}も{待|ま}たされた{上|うえ}、{夕食|ゆうしょく}を(___)。',
          translationVi: 'Tôi không chỉ bị anh ta bắt đợi tận 30 phút mà còn bị bắt phải khao bữa tối nữa.',
          correctKey: 'c',
          grammarPoint: 'Chồng chất hai việc tiêu cực (bị bắt đợi + bị bắt đãi ăn)',
          explanationVi:
            'Vế trước dùng thể bị động phàn nàn 「30分も待たされた」 (bị bắt đợi tận 30 phút — rất tiêu cực), nên vế sau cũng phải là sự việc gây khó chịu tương đương: 「ごちそうさせられた」 (bị bắt phải khao ăn). Câu b (được khao) là tích cực, câu a (tự khao) không thể hiện sắc thái bị ép/tiêu cực tương xứng.',
          options: [
            { key: 'a', text: 'ごちそうした', noteVi: 'Sai sắc thái: Hành động tự nguyện, không cùng chiều bị hại.' },
            { key: 'b', text: 'ごちそうしてもらった', noteVi: 'Sai: Điều tích cực, trái chiều với bị bắt đợi.' },
            { key: 'c', text: 'ごちそうさせられた', noteVi: 'Đúng: Thể sai khiến bị động — thêm một chuyện bực mình nữa.' },
          ],
        },
        {
          id: 'skb-l06-5-3',
          number: 3,
          prompt: '{山中|やまなか}さんにはプレゼントをいただいた{上|うえ}に、(___)。',
          translationVi: 'Tôi không chỉ được anh Yamanaka tặng quà mà còn được anh ấy đưa về tận nhà nữa.',
          correctKey: 'a',
          grammarPoint: 'Chồng chất hai hành động tốt bụng cùng chủ thể và cùng thời điểm',
          explanationVi:
            'Vế trước nói về việc được anh Yamanaka tặng quà (chủ đề là ân huệ nhận được lúc đó), nên vế sau chồng thêm một ân huệ khác từ anh ấy là 「家まで送っていただいた」. Câu b chuyển chủ ngữ sang món quà, còn câu c nói chung chung về thói quen hiện tại (lệch thì và cấu trúc với 「には」).',
          options: [
            { key: 'a', text: '{家|いえ}まで{送|おく}っていただいた', noteVi: 'Đúng: Thêm một việc tốt bụng khác được anh ấy làm cho.' },
            { key: 'b', text: 'プレゼントは{高価|こうか}なものだった', noteVi: 'Sai: Chỉ mô tả lại món quà, không khớp với 「山中さんには」.' },
            { key: 'c', text: 'いつも{優|やさ}しくしてくれる', noteVi: 'Sai: Lệch mức độ kính ngữ và lệch mạch kể sự kiện.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l06-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 6.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l06-6-1',
          number: 1,
          prompt: 'ビタミンB(___)、ビタミンEも{体|からだ}に{必要|ひつよう}な{栄養素|えいようそ}である。',
          translationVi: 'Không chỉ vitamin B mà vitamin E cũng là dưỡng chất cần thiết cho cơ thể.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～ばかりでなく (khách quan) vs ～ばかりか (nhấn mạnh bất ngờ)',
          explanationVi:
            'Câu nêu sự thật khoa học trung tính, ngang hàng (Vitamin B và Vitamin E đều cần thiết) → dùng 「ばかりでなく」. 「ばかりか」 mang sắc thái ngạc nhiên/tăng tiến (không hợp giữa hai loại vitamin ngang nhau), còn 「の上に」 không dùng để liệt kê hai chủ thể đơn thuần như thế này.',
          options: [
            { key: 'a', text: 'の{上|うえ}に', noteVi: 'Sai: 「の上に」 dùng chồng chất đặc điểm/sự việc, không nối 2 danh từ chủ thể.' },
            { key: 'b', text: 'ばかりでなく', noteVi: 'Đúng: Nêu thêm một đối tượng khác một cách khách quan.' },
            { key: 'c', text: 'ばかりか', noteVi: 'Sai sắc thái: Không có yếu tố ngạc nhiên/tăng tiến giữa B và E.' },
          ],
        },
        {
          id: 'skb-l06-6-2',
          number: 2,
          prompt: '{元気|げんき}なとき(___)、つらいときもわたしは{散歩|さんぽ}に{出|で}かける。',
          translationVi: 'Lúc khỏe mạnh thì đương nhiên rồi, nhưng ngay cả lúc buồn khổ tôi cũng ra ngoài đi dạo.',
          correctKey: 'a',
          grammarPoint: 'N＋はもちろん (đương nhiên là A, ngay cả B cũng...)',
          explanationVi:
            'Lúc khỏe mạnh/vui vẻ đi dạo là điều đương nhiên, lúc buồn khổ cũng đi dạo → dùng 「はもちろん」. 「ばかりか」 không đi trực tiếp sau danh từ kiểu liệt kê hai thời điểm trái ngược mà không có tính tăng tiến cùng chiều; 「に限らず」 cần phạm vi bao hàm lớn ở vế sau.',
          options: [
            { key: 'a', text: 'はもちろん', noteVi: 'Đúng: Lúc vui khỏe là đương nhiên, cả lúc buồn cũng vậy.' },
            { key: 'b', text: 'ばかりか', noteVi: 'Sai: Không hợp ngữ cảnh hai vế đối lập (元気 vs つらい).' },
            { key: 'c', text: 'に{限|かぎ}らず', noteVi: 'Sai: Vế sau 「つらいときも」 không phải tập hợp rộng bao trùm vế trước.' },
          ],
        },
        {
          id: 'skb-l06-6-3',
          number: 3,
          prompt: '{残業|ざんぎょう}(___){休日出勤|きゅうじつしゅっきん}もしたので、{今週|こんしゅう}はとても{疲|つか}れた。',
          translationVi: 'Tuần này không chỉ tăng ca mà thêm vào đó tôi còn phải đi làm ngày nghỉ nữa nên rất mệt.',
          correctKey: 'c',
          grammarPoint: 'N＋の上に (chồng chất thêm một gánh nặng/sự việc cùng chiều)',
          explanationVi:
            'Hai việc mệt mỏi chồng chất lên nhau (残業 + 休日出勤) dẫn đến kết quả rất mệt → chuẩn mẫu 「Nの上に」. 「はもとより」 sai sắc thái (tăng ca không phải điều đương nhiên so với đi làm ngày nghỉ), 「に限らず」 sai vì không phải mở rộng phạm vi bao hàm.',
          options: [
            { key: 'a', text: 'はもとより', noteVi: 'Sai sắc thái: Không mang nghĩa "đương nhiên là tăng ca".' },
            { key: 'b', text: 'に{限|かぎ}らず', noteVi: 'Sai: Không có quan hệ phạm vi hẹp → rộng.' },
            { key: 'c', text: 'の{上|うえ}に', noteVi: 'Đúng: Chồng chất hai sự việc tiêu cực gây mệt mỏi.' },
          ],
        },
        {
          id: 'skb-l06-6-4',
          number: 4,
          prompt: '{彼|かれ}はかっこいい(___)、ギターも{歌|うた}も{上手|じょうず}だ。',
          translationVi: 'Anh ấy không những đẹp trai mà còn chơi guitar lẫn hát đều giỏi nữa.',
          correctKey: 'c',
          grammarPoint: 'Tính từ đuôi い＋ばかりか',
          explanationVi:
            'Trước chỗ trống là tính từ đuôi い 「かっこいい」. Chỉ có 「ばかりか」 kết nối được với tính từ đuôi い; cả 「に限らず」 và 「はもとより」 chỉ đi sau Danh từ.',
          options: [
            { key: 'a', text: 'に{限|かぎ}らず', noteVi: 'Sai kết nối: Chỉ đi với Danh từ.' },
            { key: 'b', text: 'はもとより', noteVi: 'Sai kết nối: Chỉ đi với Danh từ.' },
            { key: 'c', text: 'ばかりか', noteVi: 'Đúng: Kết nối được với tính từ đuôi い, nhấn mạnh nhiều ưu điểm.' },
          ],
        },
        {
          id: 'skb-l06-6-5',
          number: 5,
          prompt: '{留学中|りゅうがくちゅう}は{日本|にほん}の{言語|げんご}や{文化|ぶんか}を{学|まな}ぶ(___)、{自分|じぶん}の{国|くに}のことも{伝|つた}えていこうと{考|かんが}えている。',
          translationVi: 'Trong thời gian du học, tôi dự định không chỉ học ngôn ngữ và văn hóa Nhật Bản mà còn giới thiệu cả về đất nước mình nữa.',
          correctKey: 'b',
          grammarPoint: 'Vる＋のみならず (đi được với câu ý chí ở vế sau)',
          explanationVi:
            'Vế sau là câu thể hiện ý định/ý chí 「伝えていこうと考えている」. Mẫu 「上（に）」 không đi với câu ý chí/tác động, còn 「ばかりか」 dùng để nhấn mạnh điều đã có hoặc bất ngờ hơn là dự định cân bằng. 「のみならず」 vừa hợp văn phong nghiêm túc vừa đi được với dự định ở vế sau.',
          options: [
            { key: 'a', text: '{上|うえ}', noteVi: 'Sai: 「上（に）」 không dùng cho hai dự định cân bằng có ý chí như vậy.' },
            { key: 'b', text: 'のみならず', noteVi: 'Đúng: Văn phong trang trọng, bổ sung thêm mục tiêu thứ hai.' },
            { key: 'c', text: 'ばかりか', noteVi: 'Không hợp sắc thái: Không mang ý ngạc nhiên hay mức độ tăng tiến.' },
          ],
        },
        {
          id: 'skb-l06-6-6',
          number: 6,
          prompt: '{禁煙|きんえん}するには、{本人|ほんにん}の{意志|いし}(___)、{一緒|いっしょ}に{暮|く}らす{家族|かぞく}の{協力|きょうりょく}が{欠|か}かせない。',
          translationVi: 'Để cai thuốc lá, ý chí của bản thân thì đương nhiên rồi, nhưng sự hợp tác của gia đình sống chung cũng không thể thiếu.',
          correctKey: 'a',
          grammarPoint: '本人の意志はもとより、家族の協力が欠かせない',
          explanationVi:
            'Ý chí của bản thân là điều đương nhiên trước hết khi cai thuốc, và thêm vào đó cần cả sự hợp tác của gia đình → dùng 「はもとより」. 「に限らず」 sai vì gia đình không bao trùm ý chí bản thân; 「の上」 sai kết nối (danh từ phải là 「の上（に）」 với 「の」 và sai nghĩa).',
          options: [
            { key: 'a', text: 'はもとより', noteVi: 'Đúng: Điều đương nhiên trước tiên (ý chí bản thân) + điều bổ sung.' },
            { key: 'b', text: 'に{限|かぎ}らず', noteVi: 'Sai: Không phải quan hệ phạm vi bao hàm.' },
            { key: 'c', text: 'の{上|うえ}', noteVi: 'Sai nghĩa: Không phải sự chồng chất hai sự việc xảy ra.' },
          ],
        },
      ],
    },
  ],
};
