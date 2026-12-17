import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouReview0115: QuizUnit = {
  id: 'shinkanzen-bunpou-review-01-15',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{問題|もんだい}（1{課|か}〜15{課|か}）',
  titleVi: 'Đề ôn tập tổng hợp (Bài 1–15)',
  subtitle: '15 câu trắc nghiệm 4 lựa chọn tổng hợp ngữ pháp Bài 1 đến Bài 15 (giả định, nhượng bộ, nghịch tiếp, bỏ qua, khẳng định/phủ định)',
  sourcePages: 'Sách tr. 72–73 (PDF tr. 82–83) · Đáp án tr. 223 (phụ lục tr. 4)',
  sections: [
    {
      id: 'skb-r15-s1',
      code: '問題 1〜15課',
      instructionJp: '{次|つぎ}の{文|ぶん}の(___)に{入|い}れるのに{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn 1 đáp án đúng nhất từ 1, 2, 3, 4 để điền vào chỗ trống (___) trong các câu sau.',
      focusTag: 'Tổng hợp Bài 1–15 (15 câu)',
      questions: [
        {
          id: 'skb-r15-1',
          number: 1,
          prompt: 'たとえ{何|なに}か{理由|りゆう}がある(___)、{彼女|かのじょ}があんな{態度|たいど}をとれば{悪|わる}く{受|う}け{取|と}られるだろう。',
          translationVi: 'Cho dù có lý do gì đi chăng nữa, nếu cô ấy cư xử với thái độ như vậy thì hẳn sẽ bị hiểu theo chiều hướng xấu thôi.',
          correctKey: '4',
          grammarPoint: 'たとえ〜にせよ (cho dù ~ đi chăng nữa)',
          explanationVi:
            'Phó từ 「たとえ」 (cho dù) luôn đi cặp với mẫu nhượng bộ giả định như 「～にせよ／にしても／としても」. 「にすると」 và 「としたら」 chỉ giả định đơn thuần không đi với 「たとえ」; 「として」 chỉ tư cách/vai trò.',
          options: [
            { key: '1', text: 'にすると', noteVi: 'Sai: Không đi cặp với phó từ nhượng bộ 「たとえ」.' },
            { key: '2', text: 'としたら', noteVi: 'Sai: Giả định đơn thuần ("nếu giả sử"), không đi với 「たとえ」.' },
            { key: '3', text: 'として', noteVi: 'Sai: Nghĩa là "với tư cách là", không hợp câu giả định.' },
            { key: '4', text: 'にせよ', noteVi: 'Đúng: 「たとえ〜にせよ」 = cho dù có lý do gì đi nữa.' },
          ],
        },
        {
          id: 'skb-r15-2',
          number: 2,
          prompt: 'レポートの{内容|ないよう}(___)、{締|し}め{切|き}りに{間|ま}に{合|あ}って{良|よ}かった。',
          translationVi: 'Nội dung báo cáo thì tạm khoan bàn tới, trước mắt kịp hạn nộp là tốt rồi.',
          correctKey: '2',
          grammarPoint: 'N + はともかく (chuyện A thì tạm gác sang một bên, điều quan trọng trước mắt là B)',
          explanationVi:
            '「はともかく」 dùng để tạm gác lại một vấn đề (nội dung báo cáo hay dở ra sao chưa bàn) để nhấn mạnh điều quan trọng hơn trước mắt (kịp hạn nộp). 「を問わず」 và 「にかかわりなく」 mang nghĩa "bất kể ~ (áp dụng đồng đều)", 「を抜きにして」 là "bỏ qua/không tính đến ~ (thường dùng cho việc thực hiện)".',
          options: [
            { key: '1', text: 'を{問|と}わず', noteVi: 'Sai: Nghĩa là "không phân biệt ~" (vd: 年齢を問わず).' },
            { key: '2', text: 'はともかく', noteVi: 'Đúng: Nội dung báo cáo hay dở thế nào tạm gác lại, kịp hạn đã là may.' },
            { key: '3', text: 'を{抜|ぬ}きにして', noteVi: 'Sai: Nghĩa là "loại bỏ/không có ~" (vd: 冗談を抜きにして).' },
            { key: '4', text: 'にかかわりなく', noteVi: 'Sai: Nghĩa là "không liên quan đến / bất kể ~".' },
          ],
        },
        {
          id: 'skb-r15-3',
          number: 3,
          prompt: '{今日|きょう}は{暖|あたた}かいという{予報|よほう}だったが、{暖|あたた}かくなる(___)、{雪|ゆき}まで{降|ふ}ってきた。',
          translationVi: 'Dự báo nói hôm nay trời ấm, thế nhưng ấm lên đâu chẳng thấy, thậm chí tuyết còn rơi nữa.',
          correctKey: '3',
          grammarPoint: 'A どころか B (đừng nói là A, mà ngược lại còn B đến mức...)',
          explanationVi:
            'Phủ định hoàn toàn vế trước (暖かくなる — ấm lên) và nêu thực tế trái ngược hẳn (雪まで降ってきた — tuyết còn rơi) → dùng 「どころか」. 「ばかりで」 là "toàn là / chỉ có", 「ばかりか」 là "không chỉ A mà còn B" (cùng chiều), 「ところが」 đứng đầu câu nối 2 mệnh đề độc lập.',
          options: [
            { key: '1', text: 'ばかりで', noteVi: 'Sai: Không diễn tả sự trái ngược phủ định vế trước.' },
            { key: '2', text: 'ばかりか', noteVi: 'Sai: Mang nghĩa "không những A mà còn B" (cùng chiều tăng tiến).' },
            { key: '3', text: 'どころか', noteVi: 'Đúng: Đừng nói là ấm lên, tuyết còn rơi xuống nữa kìa.' },
            { key: '4', text: 'ところが', noteVi: 'Sai: Là liên từ đầu câu hoặc dạng 「Vたところが」 (thử làm thì thấy...).' },
          ],
        },
        {
          id: 'skb-r15-4',
          number: 4,
          prompt: '{専門的|せんもんてき}なこと(___)、この{絵|え}が{素晴|すば}らしいことはわたしにもわかる。',
          translationVi: 'Những chuyện mang tính chuyên môn thì tạm gác sang một bên, nhưng bức tranh này tuyệt vời ra sao thì ngay cả tôi cũng hiểu được.',
          correctKey: '2',
          grammarPoint: 'N + はさておき (tạm gác chuyện A sang một bên để nói đến điều quan trọng/hiển nhiên B)',
          explanationVi:
            '「専門的なことはさておき」 tạm gác những kiến thức chuyên sâu sang một bên để nêu nhận xét rõ ràng hơn (bức tranh này rất đẹp). 「もかまわず」 (chẳng màng đến — thường đi với hành động vô tư/bất chấp), 「に基づいて」 (dựa trên), 「のもとで」 (dưới sự chỉ đạo/điều kiện).',
          options: [
            { key: '1', text: 'もかまわず', noteVi: 'Sai: Nghĩa là "bất chấp / không thèm để ý đến" (vd: 人目もかまわず).' },
            { key: '2', text: 'はさておき', noteVi: 'Đúng: Tạm gác chuyện chuyên môn lại, tôi cũng thấy tranh này rất đẹp.' },
            { key: '3', text: 'に{基|もと}づいて', noteVi: 'Sai: Nghĩa là "dựa trên cơ sở ~", trái nghĩa với ngữ cảnh.' },
            { key: '4', text: 'のもとで', noteVi: 'Sai: Nghĩa là "dưới sự ~".' },
          ],
        },
        {
          id: 'skb-r15-5',
          number: 5,
          prompt: '{台風|たいふう}が(___)、{祭|まつ}りは{続|つづ}けられている。',
          translationVi: 'Mặc dù cơn bão đang tiến lại gần nhưng lễ hội vẫn đang được tiếp tục tổ chức.',
          correctKey: '1',
          grammarPoint: '～にもかかわらず (mặc dù ~ nhưng vẫn... — dùng được khi hai vế khác chủ ngữ)',
          explanationVi:
            'Vế 1 có chủ ngữ 「台風が」 (cơn bão), vế 2 có chủ ngữ 「祭りは」 (lễ hội) → hai chủ ngữ KHÁC NHAU. 「～ながらも」 và 「～つつ（も）」 BẮT BUỘC hai vế phải cùng một chủ ngữ nên loại 3 và 4. 「といっても」 nghĩa là "tuy nói là ~ nhưng thực ra không đến mức đó" (sai nghĩa). Do đó chọn 「近づいているにもかかわらず」.',
          options: [
            { key: '1', text: '{近|ちか}づいているにもかかわらず', noteVi: 'Đúng: Dùng được khi hai vế khác chủ ngữ, diễn tả nghịch tiếp mạnh.' },
            { key: '2', text: '{近|ちか}づいているといっても', noteVi: 'Sai: Dùng để đính chính mức độ thực tế không lớn như lời nói.' },
            { key: '3', text: '{近|ちか}づきながらも', noteVi: 'Sai: Hai vế phải cùng một chủ ngữ.' },
            { key: '4', text: '{近|ちか}づきつつ', noteVi: 'Sai: Vừa sai điều kiện đồng chủ ngữ, vừa thiếu も để mang nghĩa nghịch tiếp rõ.' },
          ],
        },
        {
          id: 'skb-r15-6',
          number: 6,
          prompt: 'この{会社|かいしゃ}では、{年齢|ねんれい}(___)リーダーになるチャンスが{皆|みな}に{平等|びょうどう}に{与|あた}えられている。',
          translationVi: 'Ở công ty này, không phân biệt tuổi tác, cơ hội trở thành trưởng nhóm được trao bình đẳng cho tất cả mọi người.',
          correctKey: '4',
          grammarPoint: 'N + にかかわらず (bất kể / không phụ thuộc vào ~)',
          explanationVi:
            'Đi cùng danh từ mang tính biến số/phạm vi như 「年齢」 (tuổi tác) để nói cơ hội bình đẳng không phụ thuộc vào tuổi tác → dùng 「にかかわらず」. 「にもかかわらず」 là "mặc dù" (phải đi với một sự thật cụ thể chứ không đi với danh từ biến số 「年齢」), 「に沿って」 (tuân theo), 「にしたがって」 (càng ~ càng ~).',
          options: [
            { key: '1', text: 'に{沿|そ}って', noteVi: 'Sai: Nghĩa là "bám theo / dọc theo".' },
            { key: '2', text: 'にしたがって', noteVi: 'Sai: Nghĩa là "theo sự thay đổi của ~".' },
            { key: '3', text: 'にもかかわらず', noteVi: 'Sai: Mang nghĩa "mặc dù", không đi với danh từ tiêu chí chung 「年齢」.' },
            { key: '4', text: 'にかかわらず', noteVi: 'Đúng: 「年齢にかかわらず」 = bất kể tuổi tác.' },
          ],
        },
        {
          id: 'skb-r15-7',
          number: 7,
          prompt: '{手術|しゅじゅつ}を(___){早|はや}いほうがいいと{医者|いしゃ}に{言|い}われた。',
          translationVi: 'Bác sĩ bảo tôi rằng nếu giả sử có làm phẫu thuật thì càng sớm càng tốt.',
          correctKey: '3',
          grammarPoint: 'Vる + としたら (nếu giả sử làm ~ thì...)',
          explanationVi:
            '「手術をするとしたら」 đặt ra giả định "nếu quyết định sẽ làm phẫu thuật thì nên làm sớm". 「しようものなら」 đi với kết quả xấu/nguy hiểm khủng khiếp; 「するものなら」 sai kết nối (phải là thể khả năng 「できるものなら」 mới mang nghĩa "nếu có thể làm thì..."); 「しようとしたら」 mang nghĩa "khi tôi vừa định làm thì (xảy ra chuyện)".',
          options: [
            { key: '1', text: 'しようものなら', noteVi: 'Sai: Vế sau phải là hậu quả tồi tệ, không đi với lời khuyên 「早いほうがいい」.' },
            { key: '2', text: 'するものなら', noteVi: 'Sai: Mẫu 「～ものなら」 mang nghĩa ước muốn phải đi với động từ thể khả năng.' },
            { key: '3', text: 'するとしたら', noteVi: 'Đúng: Nếu giả định là sẽ phẫu thuật thì làm sớm sẽ tốt hơn.' },
            { key: '4', text: 'しようとしたら', noteVi: 'Sai: Nghĩa là "vừa định làm thì..." (kể lại sự việc).' },
          ],
        },
        {
          id: 'skb-r15-8',
          number: 8,
          prompt: '{山田|やまだ}さんは{趣味|しゅみ}の{映画|えいが}のこと(___)ご{飯|はん}を{食|た}べるのも{忘|わす}れてしまうほどだ。',
          translationVi: 'Anh Yamada hễ cứ đụng đến chuyện phim ảnh — sở thích của anh ấy — là đến mức quên cả ăn cơm luôn.',
          correctKey: '4',
          grammarPoint: 'N + となると (hễ cứ đụng đến chuyện ~ / một khi trở thành chuyện ~ thì lại...)',
          explanationVi:
            '「～となると」 dùng để nêu một chủ đề/tình huống đặc biệt mà hễ cứ đụng đến đó thì thái độ/hành động sẽ thay đổi rõ rệt (quên cả ăn). 「はさておき」「はともかく」 là tạm gác sang một bên (ngược nghĩa), 「とすると」 là giả định "nếu cho rằng ~ thì".',
          options: [
            { key: '1', text: 'はさておき', noteVi: 'Sai: Nghĩa là "tạm gác lại".' },
            { key: '2', text: 'はともかく', noteVi: 'Sai: Nghĩa là "khoan bàn đến".' },
            { key: '3', text: 'とすると', noteVi: 'Sai: Dùng cho giả thiết suy luận logic ("nếu giả sử như vậy thì...").' },
            { key: '4', text: 'となると', noteVi: 'Đúng: Hễ cứ liên quan đến sở thích phim ảnh là anh ấy say mê quên cả ăn.' },
          ],
        },
        {
          id: 'skb-r15-9',
          number: 9,
          prompt: '{母|はは}が{病気|びょうき}という{知|し}らせをもらった。{今|いま}すぐ{国|くに}へ(___)そうしたい。',
          translationVi: 'Tôi vừa nhận được tin mẹ bị ốm. Nếu mà có thể về nước ngay bây giờ thì tôi muốn về liền.',
          correctKey: '1',
          grammarPoint: 'V（thể khả năng）+ ものなら (nếu có thể ~ thì tôi rất muốn... — biết là khó thực hiện)',
          explanationVi:
            'Mẫu 「V（khả năng）ものなら〜たい」 diễn tả mong ước tha thiết nhưng trong thực tế rất khó thực hiện: 「帰れるものならそうしたい」 (nếu về được thì tôi muốn về ngay). 「帰ろうものなら」 nghĩa là "lỡ mà về thì sẽ gặp hậu quả xấu", còn 2 và 4 sai cả cấu trúc lẫn nghĩa.',
          options: [
            { key: '1', text: '{帰|かえ}れるものなら', noteVi: 'Đúng: Thể khả năng + ものなら diễn tả ước muốn mạnh mẽ dù khó thực hiện.' },
            { key: '2', text: '{帰|かえ}れないことには', noteVi: 'Sai: Nghĩa là "nếu không về được thì không thể...", phải đi với vế sau phủ định.' },
            { key: '3', text: '{帰|かえ}ろうものなら', noteVi: 'Sai: Thể ý chí + ものなら dùng cho kết quả tồi tệ/nguy hiểm.' },
            { key: '4', text: '{帰|かえ}れないことでは', noteVi: 'Sai cấu trúc và nghĩa.' },
          ],
        },
        {
          id: 'skb-r15-10',
          number: 10,
          prompt: 'わたしは10{年|ねん}も{中国|ちゅうごく}で(___)、{中国語|ちゅうごくご}がほとんど{話|はな}せない。',
          translationVi: 'Mặc dù đã sống ở Trung Quốc tới tận 10 năm rồi mà tôi hầu như chẳng nói được tiếng Trung.',
          correctKey: '3',
          grammarPoint: 'Vてい + ながら（も）(mặc dù đang/đã ~ thế nhưng lại... — đồng chủ ngữ)',
          explanationVi:
            'Cùng một chủ ngữ 「わたし」 và mang nghĩa nghịch tiếp thực tế (đã sống 10 năm nhưng vẫn không nói được) → dùng 「暮らしていながら」. 「暮らしたにしても」 là nhượng bộ giả định ("dù cho có sống đi nữa thì..."), 「暮らしたからといって」 đi với phủ định một phần ("không hẳn vì sống mà..."), 「暮らしてこのかた」 là "kể từ khi sống đến nay".',
          options: [
            { key: '1', text: '{暮|く}らしたにしても', noteVi: 'Sai: Dùng để công nhận một giả định/đánh giá, không hợp kể thực tế bản thân kiểu này.' },
            { key: '2', text: '{暮|く}らしたからといって', noteVi: 'Sai: Vế sau phải đi với mẫu phủ định một phần như 「～わけではない／～とは限らない」.' },
            { key: '3', text: '{暮|く}らしていながら', noteVi: 'Đúng: Nghịch tiếp thực tế đồng chủ ngữ ("mặc dù đã sống 10 năm mà...").' },
            { key: '4', text: '{暮|く}らしてこのかた', noteVi: 'Sai: Nghĩa là "kể từ khi ~ đến nay", không có nghĩa nghịch tiếp.' },
          ],
        },
        {
          id: 'skb-r15-11',
          number: 11,
          prompt: '{駅|えき}から{会場|かいじょう}まで(___){歩|ある}けるけど、40{分|ぷん}はかかるよ。タクシーで{行|い}こうよ。',
          translationVi: 'Từ ga đến hội trường nói là đi bộ được thì cũng đi bộ được đấy, nhưng mất tận 40 phút cơ. Đi taxi thôi.',
          correctKey: '3',
          grammarPoint: 'A といえば A が (nói là A thì cũng A thật đấy, nhưng mà...)',
          explanationVi:
            'Cấu trúc lặp từ công nhận một phần rồi phản bác/bổ sung nhược điểm: 「歩けるといえば歩けるけど」 (nói đi bộ được thì cũng đi được đấy, nhưng mất 40 phút). Phải lặp đúng động từ khả năng 「歩ける」 ở cả hai vế và dùng 「といえば」 (không dùng 「というと」).',
          options: [
            { key: '1', text: '{歩|ある}けるというと', noteVi: 'Sai: Mẫu lặp công nhận này dùng 「といえば」, không dùng 「というと」.' },
            { key: '2', text: '{歩|ある}くというと', noteVi: 'Sai cả dạng động từ lẫn 「というと」.' },
            { key: '3', text: '{歩|ある}けるといえば', noteVi: 'Đúng: 「歩けるといえば歩けるけど」 = nói đi được thì cũng được đấy nhưng...' },
            { key: '4', text: '{歩|ある}くといえば', noteVi: 'Sai: Không khớp thể khả năng 「歩ける」 ở phía sau.' },
          ],
        },
        {
          id: 'skb-r15-12',
          number: 12,
          prompt: '{景気|けいき}は{徐々|じょじょ}に(___)、{就職状況|しゅうしょくじょうきょう}には{改善|かいぜん}が{見|み}られない。',
          translationVi: 'Tuy nói rằng nền kinh tế đang dần hồi phục, thế nhưng ở tình hình tìm việc làm vẫn chưa thấy có sự cải thiện nào.',
          correctKey: '2',
          grammarPoint: 'Vますつつある + とはいうものの (tuy nói rằng đang dần ~ nhưng thực tế lại...)',
          explanationVi:
            'Kết hợp hai điểm ngữ pháp: 「徐々に」 (dần dần) đi với 「回復しつつある」 (đang dần hồi phục; loại 「回復するばかりだ」 vì không hợp sắc thái tích cực từ từ), và vế nghịch tiếp cần 「とはいうものの」 (tuy nói thế nhưng; loại 「といって」 vì không mang nghĩa nghịch tiếp).',
          options: [
            { key: '1', text: '{回復|かいふく}するばかりだといって', noteVi: 'Sai cả 「ばかりだ」 lẫn 「といって」.' },
            { key: '2', text: '{回復|かいふく}しつつあるとはいうものの', noteVi: 'Đúng: Đang dần hồi phục (つつある) + tuy nói vậy nhưng (とはいうものの).' },
            { key: '3', text: '{回復|かいふく}しつつあるといって', noteVi: 'Sai: 「といって」 không diễn tả sự nghịch tiếp giữa hai mệnh đề.' },
            { key: '4', text: '{回復|かいふく}するばかりだとはいうものの', noteVi: 'Sai: 「Vるばかりだ」 thường diễn tả chiều hướng xấu đi.' },
          ],
        },
        {
          id: 'skb-r15-13',
          number: 13,
          prompt: 'この{絵本|えほん}は(___)が、{大人|おとな}の{読者|どくしゃ}が{多|おお}い。',
          translationVi: 'Cuốn sách tranh này không hẳn là dành cho người lớn, nhưng lại có rất nhiều độc giả là người lớn.',
          correctKey: '1',
          grammarPoint: '～というわけではない (không hẳn là ~ / không có nghĩa là ~)',
          explanationVi:
            '「大人向け」 là danh từ (dành cho người lớn), nên loại 3 và 4 (「大人に向ける」 dùng sai ngoại động từ). Để phủ định một phần ý suy đoán ("không phải là viết dành riêng cho người lớn đâu, thế nhưng..."), dùng 「というわけではない」. 「ということではない」 thường dùng để đính chính/phủ định nghĩa của một phát ngôn trước đó.',
          options: [
            { key: '1', text: '{大人向|おとなむ}けというわけではない', noteVi: 'Đúng: Phủ định một phần "không hẳn là dành cho người lớn, nhưng...".' },
            { key: '2', text: '{大人向|おとなむ}けということではない', noteVi: 'Sai sắc thái: Dùng để giải thích/phủ định nội dung câu nói ("không có ý nói là...").' },
            { key: '3', text: '{大人|おとな}に{向|む}けるわけではない', noteVi: 'Sai cách diễn đạt: Không dùng ngoại động từ 「大人に向ける」 cho đối tượng sách.' },
            { key: '4', text: '{大人|おとな}に{向|む}けることではない', noteVi: 'Sai cấu trúc và nghĩa.' },
          ],
        },
        {
          id: 'skb-r15-14',
          number: 14,
          prompt: '「デジカメ」とは「デジタルカメラ」(___)。',
          translationVi: '"Dejikame" là cách viết tắt của "Dejitaru Kamera" (máy ảnh kỹ thuật số).',
          correctKey: '1',
          grammarPoint: 'A とは B である／のことだ (A là định nghĩa/giải thích của B)',
          explanationVi:
            'Câu định nghĩa từ ngữ 「Aとは〜である」. 「デジタルカメラの省略である」 (là dạng rút gọn của Digital Camera) là câu định nghĩa chuẩn xác nhất. 「を省略するのだ」 sai nghĩa (mang nghĩa "sẽ/phải lược bỏ"), 「というものだ」 dùng cho chân lý/nhận định cảm tính, 「を省略することだ」 là hành động lược bỏ (lệch với danh từ "デジカメ").',
          options: [
            { key: '1', text: 'の{省略|しょうりゃく}である', noteVi: 'Đúng: Câu định nghĩa chuẩn 「AとはBの省略である」.' },
            { key: '2', text: 'を{省略|しょうりゃく}するのだ', noteVi: 'Sai: Diễn tả giải thích hành động chứ không phải định nghĩa từ.' },
            { key: '3', text: 'の{省略|しょうりゃく}というものだ', noteVi: 'Sai: 「というものだ」 mang tính nhận xét chủ quan/cảm thán, không dùng cho định nghĩa từ điển.' },
            { key: '4', text: 'を{省略|しょうりゃく}することだ', noteVi: 'Sai: "デジカメ" là tên gọi/từ viết tắt chứ không phải "việc lược bỏ".' },
          ],
        },
        {
          id: 'skb-r15-15',
          number: 15,
          prompt: 'あの{人|ひと}が(___)。{遊|あそ}んでばかりですよ。',
          translationVi: 'Người đó mà chăm chỉ/nghiêm túc nỗi gì chứ! Toàn chơi bời suốt ngày đấy thôi.',
          correctKey: '2',
          grammarPoint: '～ものですか (làm gì có chuyện ~ chứ! — phủ định mạnh bằng câu hỏi tu từ)',
          explanationVi:
            '「まじめなものですか」 là cách phủ định cực mạnh bằng hình thức câu hỏi tu từ ("người đó mà nghiêm túc cái nỗi gì!"), khớp hoàn toàn với câu sau 「遊んでばかりですよ」 (toàn chơi suốt ngày đấy). 「ことです」「はずですか」「というものです」 không tạo thành mẫu phủ định tu từ này.',
          options: [
            { key: '1', text: 'まじめなことですか', noteVi: 'Sai: Không có mẫu phủ định tu từ 「～ことですか」.' },
            { key: '2', text: 'まじめなものですか', noteVi: 'Đúng: 「～ものですか」 = làm gì có chuyện nghiêm túc chứ!' },
            { key: '3', text: 'まじめなはずですか', noteVi: 'Sai cấu trúc (dạng chuẩn để phủ định là 「はずがない」).' },
            { key: '4', text: 'まじめというものですか', noteVi: 'Sai nghĩa và không tự nhiên.' },
          ],
        },
      ],
    },
  ],
};
