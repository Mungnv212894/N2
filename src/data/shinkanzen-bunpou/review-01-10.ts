import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouReview0110: QuizUnit = {
  id: 'shinkanzen-bunpou-review-01-10',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{問題|もんだい}（1{課|か}〜10{課|か}）',
  titleVi: 'Đề ôn tập tổng hợp (Bài 1–10)',
  subtitle: '15 câu trắc nghiệm 4 lựa chọn tổng hợp ngữ pháp Bài 1 đến Bài 10 (liên kết, kèm theo, đối tượng, căn cứ, liệt kê)',
  sourcePages: 'Sách tr. 50–51 (PDF tr. 60–61) · Đáp án tr. 223 (phụ lục tr. 4)',
  sections: [
    {
      id: 'skb-r10-s1',
      code: '問題 1〜10課',
      instructionJp: '{次|つぎ}の{文|ぶん}の(___)に{入|い}れるのに{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn 1 đáp án đúng nhất từ 1, 2, 3, 4 để điền vào chỗ trống (___) trong các câu sau.',
      focusTag: 'Tổng hợp Bài 1–10 (15 câu)',
      questions: [
        {
          id: 'skb-r10-1',
          number: 1,
          prompt: '{時代|じだい}(___){人気|にんき}の{対象|たいしょう}も{変|か}わるのだろうか。',
          translationVi: 'Phải chăng tùy theo thời đại mà đối tượng được yêu thích cũng thay đổi?',
          correctKey: '3',
          grammarPoint: 'N + によって (tùy thuộc vào ~ mà có sự khác biệt/thay đổi)',
          explanationVi:
            'Vế sau có động từ 「変わる」 (thay đổi) → mẫu 「Nによって」 diễn tả sự khác biệt/thay đổi tùy theo từng thời đại. 「を通じて」 (xuyên suốt / thông qua), 「に対して」 (đối với / trái ngược với), 「に基づいて」 (dựa trên căn cứ).',
          options: [
            { key: '1', text: 'を{通|つう}じて', noteVi: 'Sai: Nghĩa là "xuyên suốt" hoặc "thông qua phương tiện".' },
            { key: '2', text: 'に{対|たい}して', noteVi: 'Sai: Nghĩa là "đối với" hoặc "trái ngược với".' },
            { key: '3', text: 'によって', noteVi: 'Đúng: 「時代によって変わる」 = thay đổi tùy theo từng thời đại.' },
            { key: '4', text: 'に{基|もと}づいて', noteVi: 'Sai: Nghĩa là "dựa trên cơ sở/tài liệu".' },
          ],
        },
        {
          id: 'skb-r10-2',
          number: 2,
          prompt: '{今日中|きょうじゅう}に{買|か}いたい{物|もの}があったのに、{今日|きょう}(___){財布|さいふ}を{忘|わす}れてきてしまった。',
          translationVi: 'Đã có thứ muốn mua trong hôm nay rồi, thế mà đúng hôm nay lại để quên ví ở nhà mất.',
          correctKey: '1',
          grammarPoint: 'N + に限って (đúng vào lúc/ngày ~ thì lại xảy ra chuyện trớ trêu)',
          explanationVi:
            'Câu mang sắc thái trớ trêu, xui xẻo: ngày cần mua đồ thì lại quên ví → dùng 「今日に限って」. 「限り」 sai kết nối và nghĩa, 「だけは」 và 「ばかりは」 không diễn tả sự trớ trêu ngoài ý muốn như 「に限って」.',
          options: [
            { key: '1', text: 'に{限|かぎ}って', noteVi: 'Đúng: 「今日に限って」 = đúng vào hôm nay thì lại quên ví.' },
            { key: '2', text: '{限|かぎ}り', noteVi: 'Sai cấu trúc và nghĩa.' },
            { key: '3', text: 'だけは', noteVi: 'Sai sắc thái: Không thể hiện sự trớ trêu.' },
            { key: '4', text: 'ばかりは', noteVi: 'Sai: Thường dùng cho điều đặc biệt khó/không thể làm chủ được.' },
          ],
        },
        {
          id: 'skb-r10-3',
          number: 3,
          prompt: 'わが{社|しゃ}では、{商品|しょうひん}の{品質改善|ひんしつかいぜん}(___)、アフターサービスにも{最大限|さいだいげん}の{努力|どりょく}をしております。',
          translationVi: 'Tại công ty chúng tôi, việc cải thiện chất lượng sản phẩm là đương nhiên rồi, mà đối với dịch vụ hậu mãi chúng tôi cũng đang nỗ lực hết mình.',
          correctKey: '3',
          grammarPoint: 'A はもとより Bも (A là đương nhiên, mà ngay cả B cũng...)',
          explanationVi:
            'Vế sau có 「～にも」 (đối với B cũng...) mang nghĩa bổ sung mở rộng từ điều hiển nhiên (chất lượng sản phẩm) sang dịch vụ hậu mãi → chuẩn mẫu 「はもとより」. 「からして」 dùng để phán đoán từ 1 chi tiết nhỏ, 「に関して」 là "liên quan đến", 「をはじめ」 liệt kê ví dụ tiêu biểu cùng loại.',
          options: [
            { key: '1', text: 'からして', noteVi: 'Sai: Dùng để suy đoán toàn bộ từ một dấu hiệu bề ngoài.' },
            { key: '2', text: 'に{関|かん}して', noteVi: 'Sai: Nghĩa là "liên quan đến", không nối với 「～にも」 kiểu song song này.' },
            { key: '3', text: 'はもとより', noteVi: 'Đúng: A là điều tất yếu, mà B cũng được chú trọng hết sức.' },
            { key: '4', text: 'をはじめ', noteVi: 'Sai: Phải đi với danh từ tập hợp rộng hơn ở vế sau (nhiều mục cùng loại).' },
          ],
        },
        {
          id: 'skb-r10-4',
          number: 4,
          prompt: 'この{地域|ちいき}(___)、この{国|くに}には{全国的|ぜんこくてき}に{山|やま}が{多|おお}い。',
          translationVi: 'Không chỉ giới hạn ở khu vực này, đất nước này trên toàn quốc đều có rất nhiều núi.',
          correctKey: '2',
          grammarPoint: 'N + に限らず (không chỉ giới hạn ở ~ mà còn rộng hơn thế)',
          explanationVi:
            'Phía trước nêu phạm vi hẹp 「この地域」 (khu vực này), phía sau mở rộng ra 「全国的に」 (trên toàn quốc) → chuẩn mẫu 「に限らず」 (không chỉ giới hạn ở A). 「からして」 sai nghĩa, 「の上で」 (trên phương diện / sau khi), 「の上に」 (hơn nữa, chồng chất).',
          options: [
            { key: '1', text: 'からして', noteVi: 'Sai nghĩa.' },
            { key: '2', text: 'に{限|かぎ}らず', noteVi: 'Đúng: Không chỉ riêng khu vực này mà trên toàn quốc đều nhiều núi.' },
            { key: '3', text: 'の{上|うえ}で', noteVi: 'Sai: Mang nghĩa "về mặt ~" hoặc "sau khi ~".' },
            { key: '4', text: 'の{上|うえ}に', noteVi: 'Sai: Nghĩa là "thêm vào đó", không nối danh từ đơn kiểu này.' },
          ],
        },
        {
          id: 'skb-r10-5',
          number: 5,
          prompt: 'インターネットで(___)、このテーマについての{論文|ろんぶん}は{発表|はっぴょう}されていない。',
          translationVi: 'Trong phạm vi những gì tôi đã tìm kiếm trên Internet thì chưa có luận văn nào về chủ đề này được công bố.',
          correctKey: '2',
          grammarPoint: 'Vた + 限りでは (trong phạm vi tôi đã biết/tìm hiểu/nghe thấy thì...)',
          explanationVi:
            '「調べた限りでは」 giới hạn phạm vi thông tin làm căn cứ cho kết luận ở vế sau (trong phạm vi đã tra cứu trên mạng). 「調べた上で」 dùng khi vế sau là hành động có chủ ý (quyết định, chọn lựa), 「調べて以来」 là kể từ khi tra cứu, 「調べただけでは」 là nếu chỉ tra cứu thôi thì (chưa đủ).',
          options: [
            { key: '1', text: '{調|しら}べた{上|うえ}で', noteVi: 'Sai: Vế sau phải là hành động có chủ đích dựa trên kết quả điều tra.' },
            { key: '2', text: '{調|しら}べた{限|かぎ}りでは', noteVi: 'Đúng: Trong phạm vi đã tra cứu trên Internet thì chưa thấy công bố.' },
            { key: '3', text: '{調|しら}べて{以来|いらい}', noteVi: 'Sai: Diễn tả trạng thái kéo dài kể từ một mốc thời gian.' },
            { key: '4', text: '{調|しら}べただけでは', noteVi: 'Sai nghĩa: "nếu chỉ tra cứu thôi thì..." không hợp với 「発表されていない」.' },
          ],
        },
        {
          id: 'skb-r10-6',
          number: 6,
          prompt: '{虫|むし}の{写真|しゃしん}(___)、わたしはかなり{自信|じしん}があります。',
          translationVi: 'Riêng về khoản chụp ảnh côn trùng thì tôi khá là tự tin đấy.',
          correctKey: '2',
          grammarPoint: 'N + にかけては (riêng về lĩnh vực/khả năng ~ thì không ai bằng / rất tự tin)',
          explanationVi:
            '「～にかけては」 dùng để nêu lĩnh vực mà chủ thể vượt trội, giỏi giang hoặc tự tin (thường đi với 自信がある, 負けない, 一番だ). 「に限って」 mang nghĩa trớ trêu/tin tưởng phủ định, 「に対しては」 là đối với, 「につけて」 là mỗi khi.',
          options: [
            { key: '1', text: 'に{限|かぎ}って', noteVi: 'Sai: Không dùng để khoe/nêu thế mạnh.' },
            { key: '2', text: 'にかけては', noteVi: 'Đúng: Riêng về lĩnh vực ảnh côn trùng thì rất tự tin.' },
            { key: '3', text: 'に{対|たい}しては', noteVi: 'Sai: Chỉ đối tượng hướng tới thái độ, không mang sắc thái thế mạnh.' },
            { key: '4', text: 'につけて', noteVi: 'Sai: Nghĩa là "mỗi khi ~ thì lại nảy sinh cảm xúc".' },
          ],
        },
        {
          id: 'skb-r10-7',
          number: 7,
          prompt: '{兄弟|きょうだい}の{間|あいだ}で、{財産問題|ざいさんもんだい}(___){争|あらそ}いがなかなか{解決|かいけつ}しない。',
          translationVi: 'Giữa anh em với nhau, cuộc tranh chấp xoay quanh vấn đề tài sản mãi mà không giải quyết được.',
          correctKey: '4',
          grammarPoint: 'N + をめぐる + N (xoay quanh ~ — thường đi với tranh cãi, thảo luận, xung đột)',
          explanationVi:
            'Từ khóa 「争い」 (cuộc tranh chấp/xung đột) đi cực chuẩn với 「をめぐる」 (xoay quanh vấn đề gì đó có nhiều ý kiến/lợi ích đối lập). 「にこたえる」 (đáp ứng kỳ vọng), 「に対する」 (đối với), 「にわたる」 (kéo dài/trải rộng).',
          options: [
            { key: '1', text: 'にこたえる', noteVi: 'Sai: Nghĩa là "đáp lại (kỳ vọng/yêu cầu)".' },
            { key: '2', text: 'に{対|たい}する', noteVi: 'Sai: Không dùng để diễn tả tâm điểm tranh chấp 「争い」.' },
            { key: '3', text: 'にわたる', noteVi: 'Sai: Chỉ phạm vi trải dài về thời gian/không gian.' },
            { key: '4', text: 'をめぐる', noteVi: 'Đúng: 「財産問題をめぐる争い」 = cuộc tranh chấp xoay quanh vấn đề tài sản.' },
          ],
        },
        {
          id: 'skb-r10-8',
          number: 8,
          prompt: 'みち{子|こ}さんはどんな{時|とき}にも、{自分|じぶん}のこと(___)ほかの{人|ひと}たちのことにも{気配|きくば}りしている。',
          translationVi: 'Chị Michiko lúc nào cũng không chỉ lo cho bản thân mình mà còn chu đáo quan tâm đến cả những người khác nữa.',
          correctKey: '1',
          grammarPoint: 'A だけでなく Bも (không chỉ A mà còn B nữa)',
          explanationVi:
            'Vế sau có 「ほかの人たちのことにも」 (cả chuyện của người khác nữa) → cấu trúc đối xứng 「自分のことだけでなく」 (không chỉ chuyện của bản thân). 「からして」 sai nghĩa, 「の上に」 mang nghĩa chồng chất hai tính chất cùng hướng (không nối danh từ 「自分のこと」 kiểu này), 「をはじめ」 dùng để liệt kê ví dụ tiêu biểu.',
          options: [
            { key: '1', text: 'だけでなく', noteVi: 'Đúng: Không chỉ việc của bản thân mà còn quan tâm người khác.' },
            { key: '2', text: 'からして', noteVi: 'Sai nghĩa.' },
            { key: '3', text: 'の{上|うえ}に', noteVi: 'Sai: Nghĩa là "hơn nữa", không hợp nối 「自分のこと」 với 「ほかの人たちのこと」.' },
            { key: '4', text: 'をはじめ', noteVi: 'Sai: Không mang nghĩa mở rộng từ bản thân sang người khác.' },
          ],
        },
        {
          id: 'skb-r10-9',
          number: 9,
          prompt: '{子供|こども}の{数|かず}の{減少|げんしょう}(___)、{使|つか}わない{教室|きょうしつ}が{増|ふ}えた。',
          translationVi: 'Cùng với sự suy giảm số lượng trẻ em, các phòng học không sử dụng cũng tăng lên.',
          correctKey: '3',
          grammarPoint: 'N + とともに (cùng với sự biến đổi A thì B cũng biến đổi theo)',
          explanationVi:
            'Hai sự biến đổi diễn ra song song: số trẻ em giảm (減少) → số phòng học trống tăng (増えた). Dùng 「とともに」 (cùng với). 「次第で」 là tùy thuộc vào, 「にわたって」 là trải dài phạm vi, 「に沿って」 là dọc theo / tuân theo kế hoạch.',
          options: [
            { key: '1', text: '{次第|しだい}で', noteVi: 'Sai: Nghĩa là "tùy thuộc vào ~ mà kết quả khác nhau".' },
            { key: '2', text: 'にわたって', noteVi: 'Sai: Chỉ phạm vi thời gian/không gian.' },
            { key: '3', text: 'とともに', noteVi: 'Đúng: Cùng với sự giảm số trẻ em, phòng học bỏ trống tăng lên.' },
            { key: '4', text: 'に{沿|そ}って', noteVi: 'Sai: Nghĩa là "tuân theo (chính sách/kế hoạch)" hoặc "dọc theo".' },
          ],
        },
        {
          id: 'skb-r10-10',
          number: 10,
          prompt: '{会長|かいちょう}(___){社長|しゃちょう}(___)、「{長|ちょう}」と{名|な}のつく{立場|たちば}の{人|ひと}にはしっかりと{未来|みらい}を{見通|みとお}す{力|ちから}が{必要|ひつよう}だ。',
          translationVi: 'Dù là chủ tịch hay giám đốc đi chăng nữa, người ở cương vị có chữ "Trưởng" đều cần có năng lực nhìn thấu tương lai một cách vững chắc.',
          correctKey: '2',
          grammarPoint: 'A にしろ B にしろ (dù là A hay B đi nữa thì đều...)',
          explanationVi:
            'Đưa ra hai ví dụ đại diện (Chủ tịch, Giám đốc) để khẳng định kết luận chung áp dụng cho cả hai (người giữ chức vụ đứng đầu đều cần tầm nhìn) → dùng 「にしろ／にしろ」. 「というか／というか」 dùng khi lưỡng lự chọn từ diễn đạt, 「や／や」 sai cấu trúc, 「やら／やら」 liệt kê lộn xộn/nhiều thứ.',
          options: [
            { key: '1', text: 'というか／というか', noteVi: 'Sai: Dùng khi phân vân không biết nên gọi là A hay B.' },
            { key: '2', text: 'にしろ／にしろ', noteVi: 'Đúng: Dù là Chủ tịch hay Giám đốc thì đều cần tầm nhìn.' },
            { key: '3', text: 'や／や', noteVi: 'Sai: Không dùng 「Aや Bや、」 để làm chủ ngữ điều kiện kiểu này.' },
            { key: '4', text: 'やら／やら', noteVi: 'Sai: Dùng để liệt kê nhiều thứ hỗn tạp/ngổn ngang.' },
          ],
        },
        {
          id: 'skb-r10-11',
          number: 11,
          prompt: '{計画表|けいかくひょう}(___){工事|こうじ}は{順調|じゅんちょう}に{進|すす}められている。',
          translationVi: 'Công trình đang được tiến hành thuận lợi bám sát theo bảng kế hoạch.',
          correctKey: '4',
          grammarPoint: 'N + に沿って (dọc theo / tuân theo sát kế hoạch, phương châm, chỉ thị)',
          explanationVi:
            'Đi cùng danh từ 「計画表」 (bảng kế hoạch) để chỉ việc tiến hành công việc bám sát đúng kế hoạch đó → dùng 「に沿って」. 「にあたって」 (trước thềm dịp lớn), 「にこたえて」 (đáp lại kỳ vọng), 「に関して」 (liên quan đến).',
          options: [
            { key: '1', text: 'にあたって', noteVi: 'Sai: Nghĩa là "nhân dịp / trước thềm sự kiện lớn".' },
            { key: '2', text: 'にこたえて', noteVi: 'Sai: Nghĩa là "đáp ứng kỳ vọng/yêu cầu".' },
            { key: '3', text: 'に{関|かん}して', noteVi: 'Sai: Nghĩa là "về / liên quan đến".' },
            { key: '4', text: 'に{沿|そ}って', noteVi: 'Đúng: 「計画表に沿って」 = bám sát theo bảng kế hoạch.' },
          ],
        },
        {
          id: 'skb-r10-12',
          number: 12,
          prompt: '{関西地方|かんさいちほう}の5{大学|だいがく}の{協力|きょうりょく}(___)、{資源|しげん}の{有効利用|ゆうこうりよう}についての{研究|けんきゅう}が{行|おこな}われている。',
          translationVi: 'Dưới sự hợp tác của 5 trường đại học vùng Kansai, nghiên cứu về việc sử dụng hiệu quả tài nguyên đang được tiến hành.',
          correctKey: '3',
          grammarPoint: 'N + のもとに (dưới sự chỉ đạo / hợp tác / điều kiện của ~)',
          explanationVi:
            '「協力のもとに」 (dưới sự hợp tác của...) là cụm kết hợp rất quen thuộc của mẫu 「～のもとに」 (diễn tả điều kiện, sự hỗ trợ hoặc sự chỉ đạo làm nền tảng). 「に伴って」 (kéo theo biến đổi), 「の際に」 (vào dịp), 「をもとにして」 (lấy làm nguyên liệu/cốt truyện gốc).',
          options: [
            { key: '1', text: 'に{伴|ともな}って', noteVi: 'Sai: Dùng cho hai sự biến đổi đi kèm nhau.' },
            { key: '2', text: 'の{際|さい}に', noteVi: 'Sai: Chỉ thời điểm/dịp trang trọng.' },
            { key: '3', text: 'のもとに', noteVi: 'Đúng: 「5大学の協力のもとに」 = với/dưới sự hợp tác của 5 trường đại học.' },
            { key: '4', text: 'をもとにして', noteVi: 'Sai: Dùng cho nguyên liệu, dữ liệu gốc hay câu chuyện có thật làm cơ sở sáng tác.' },
          ],
        },
        {
          id: 'skb-r10-13',
          number: 13,
          prompt: 'うちの{子|こ}は{言葉|ことば}の{数|かず}が{増|ふ}える(___)、{遊|あそ}びも{活発|かっぱつ}になってきた。',
          translationVi: 'Con nhà tôi càng biết thêm nhiều từ vựng thì cách chơi đùa cũng trở nên năng động hơn theo.',
          correctKey: '3',
          grammarPoint: 'Vる + にしたがって (càng ~ thì càng ~ theo)',
          explanationVi:
            'Hai biến đổi diễn ra đồng thời theo tỷ lệ thuận: vốn từ tăng lên (増える) → việc vui chơi cũng năng động dần lên (活発になってきた) → dùng 「にしたがって」. 「にあたって」 (nhân dịp), 「にこたえて」 (đáp lại), 「につけて」 (mỗi khi ~ lại nảy sinh cảm xúc).',
          options: [
            { key: '1', text: 'にあたって', noteVi: 'Sai: Dùng trước một sự kiện trọng đại.' },
            { key: '2', text: 'にこたえて', noteVi: 'Sai: Không nối trực tiếp sau động từ 「増える」 và sai nghĩa.' },
            { key: '3', text: 'にしたがって', noteVi: 'Đúng: Biến đổi A kéo theo biến đổi B tương ứng.' },
            { key: '4', text: 'につけて', noteVi: 'Sai: Vế sau phải là cảm xúc/suy nghĩ tự nhiên nảy ra (như 思い出す, うれしくなる).' },
          ],
        },
        {
          id: 'skb-r10-14',
          number: 14,
          prompt: '{運動|うんどう}の{内容|ないよう}は、その{日|ひ}の{体調|たいちょう}(___){変|か}えてください。',
          translationVi: 'Nội dung tập thể dục xin hãy thay đổi cho phù hợp với thể trạng của ngày hôm đó.',
          correctKey: '2',
          grammarPoint: 'N + に応じて (tùy theo / tương ứng với ~ mà điều chỉnh cho phù hợp)',
          explanationVi:
            'Vế sau là hành động điều chỉnh có chủ đích 「変えてください」 (hãy thay đổi cho phù hợp) dựa theo biến số 「体調」 (thể trạng) → chuẩn mẫu 「に応じて」. 「とともに」 và 「につれて」 diễn tả biến đổi tự nhiên đi kèm nhau (không đi với mệnh lệnh điều chỉnh), 「につけて」 là mỗi khi.',
          options: [
            { key: '1', text: 'とともに', noteVi: 'Sai: Không dùng để diễn tả việc điều chỉnh cho phù hợp với từng tình huống.' },
            { key: '2', text: 'に{応|おう}じて', noteVi: 'Đúng: 「体調に応じて変える」 = thay đổi tùy theo thể trạng.' },
            { key: '3', text: 'につけて', noteVi: 'Sai: Nghĩa là "mỗi khi ~ lại thấy...".' },
            { key: '4', text: 'につれて', noteVi: 'Sai: Dùng cho sự biến đổi tự nhiên một chiều, không đi với câu mệnh lệnh.' },
          ],
        },
        {
          id: 'skb-r10-15',
          number: 15,
          prompt: 'あの{森|もり}にはくま(___)たぬき(___)、いろいろな{動物|どうぶつ}が{住|す}んでいるらしい。',
          translationVi: 'Nghe nói trong khu rừng kia có nào là gấu nào là lửng chó, rất nhiều loài động vật sinh sống.',
          correctKey: '3',
          grammarPoint: 'A やら B やら (nào là A, nào là B — liệt kê ví dụ tiêu biểu trong số nhiều thứ)',
          explanationVi:
            'Liệt kê hai ví dụ tiêu biểu (gấu, lửng chó) rồi khái quát bằng 「いろいろな動物」 (đủ loại động vật) → chuẩn mẫu 「やら／やら」. 「というか／というか」 dùng khi phân vân cách gọi; 「といった」 không lặp kiểu 「AといったBといった」; 「にしても／にしても」 nghĩa là "dù A hay B thì đều...".',
          options: [
            { key: '1', text: 'というか／というか', noteVi: 'Sai: Dùng khi lưỡng lự giữa hai cách diễn đạt cho cùng một đối tượng.' },
            { key: '2', text: 'といった／といった', noteVi: 'Sai cấu trúc: Chỉ dùng 「AやBといったN」 chứ không lặp 「といった」.' },
            { key: '3', text: 'やら／やら', noteVi: 'Đúng: Nào là gấu, nào là lửng chó, đủ các loài động vật.' },
            { key: '4', text: 'にしても／にしても', noteVi: 'Sai: Mang nghĩa nhượng bộ "dù là A hay B thì đều...".' },
          ],
        },
      ],
    },
  ],
};
