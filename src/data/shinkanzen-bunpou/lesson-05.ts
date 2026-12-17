import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson05: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-05',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}5{課|か} ～だけ — {練習|れんしゅう}',
  titleVi: 'Bài 5: Chỉ giới hạn ở ~ (Bài tập thực hành)',
  subtitle: '24 câu luyện tập 4 mẫu ngữ pháp cốt lõi: ～に限り, ～限り（は）／～ない限り（は）, ～限りでは, ～に限って',
  sourcePages: 'Sách tr. 26–27 (PDF tr. 36–37) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l05-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に限（かぎ）り」 (Chỉ giới hạn đối với ~ — văn phong thông báo, quy định trang trọng).',
      focusTag: '① ～に限り',
      questions: [
        {
          id: 'skb-l05-1-1',
          number: 1,
          prompt: '{商品|しょうひん}の{返品|へんぴん}・{交換|こうかん}は、(___)に{限|かぎ}り、お{受|う}けしております。',
          translationVi: 'Về việc đổi trả hàng hóa, chúng tôi chỉ tiếp nhận duy nhất trong trường hợp hàng chưa qua sử dụng.',
          correctKey: 'b',
          grammarPoint: 'N (phạm vi hạn chế nhỏ/đặc biệt) + に限り',
          explanationVi:
            '「～に限り」 dùng để **giới hạn phạm vi áp dụng đặc biệt** trong thông báo, quy định. Điều kiện hạn chế hợp lý để đổi trả hàng là 「未使用の場合」 (trường hợp chưa sử dụng). 「お買い求めの方」 (người mua) và 「当店のすべての商品」 (toàn bộ sản phẩm) quá rộng, không có tính giới hạn điều kiện.',
          options: [
            { key: 'a', text: 'お{買|か}い{求|もと}めの{方|かた}', noteVi: 'Sai: Đương nhiên đổi trả là cho người đã mua, không mang tính giới hạn.' },
            { key: 'b', text: '{未使用|みしよう}の{場合|ばあい}', noteVi: 'Đúng: Giới hạn điều kiện đặc biệt (chỉ khi chưa dùng).' },
            { key: 'c', text: '{当店|とうてん}のすべての{商品|しょうひん}', noteVi: 'Sai: "tất cả sản phẩm" trái ngược với ý giới hạn của に限り.' },
          ],
        },
        {
          id: 'skb-l05-1-2',
          number: 2,
          prompt: 'この{遊園地|ゆうえんち}では(___)に{限|かぎ}り、{入場料|にゅうじょうりょう}が{無料|むりょう}になります。',
          translationVi: 'Tại công viên giải trí này, chỉ riêng ngày Chủ nhật thứ 4 hàng tháng là được miễn phí vé vào cửa.',
          correctKey: 'a',
          grammarPoint: '～に限り giới hạn vào một đối tượng/thời điểm đặc biệt, thiểu số',
          explanationVi:
            '「～に限り」 chỉ dùng cho **phạm vi nhỏ, đặc biệt, ngoại lệ** (như 「第4日曜日」 — Chủ nhật thứ 4). Không dùng cho phần lớn thời gian như 「月曜日から土曜日」 (6/7 ngày) hay 「週末以外」 (trừ cuối tuần).',
          options: [
            { key: 'a', text: '{第|だい}4{日曜日|にちようび}', noteVi: 'Đúng: Thời điểm đặc biệt, giới hạn (1 ngày/tháng).' },
            { key: 'b', text: '{月曜日|げつようび}から{土曜日|どようび}', noteVi: 'Sai: Phạm vi quá rộng (gần hết cả tuần).' },
            { key: 'c', text: '{週末以外|しゅうまついがい}', noteVi: 'Sai: Phần đa số các ngày trong tuần, không mang tính ưu đãi đặc biệt.' },
          ],
        },
        {
          id: 'skb-l05-1-3',
          number: 3,
          prompt: 'お{子様|こさま}に{限|かぎ}り、(___)。',
          translationVi: 'Chỉ dành riêng cho các em nhỏ, chúng tôi có quà tặng.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～に限り thường là ưu đãi/quy định đặc biệt áp dụng riêng cho đối tượng đó',
          explanationVi:
            '「お子様に限り」 đặt ra đối tượng được hưởng **ưu đãi đặc biệt** → 「プレゼントがあります」 (có quà tặng). Câu a bị lặp nghĩa thừa ("chỉ dành cho trẻ em, giá trẻ em là 100 yên"), còn câu b là câu cấm đoán (không hợp sắc thái ưu đãi/ngoại lệ của に限り).',
          options: [
            { key: 'a', text: '{子供料金|こどもりょうきん}は100{円|えん}です', noteVi: 'Sai: Lặp nghĩa với 「お子様に限り」.' },
            { key: 'b', text: 'ここには{入|はい}らないでください', noteVi: 'Sai: 「に限り」 không dùng cho câu cấm đoán 「～ないでください」.' },
            { key: 'c', text: 'プレゼントがあります', noteVi: 'Đúng: Ưu đãi đặc biệt chỉ dành riêng cho trẻ em.' },
          ],
        },
        {
          id: 'skb-l05-1-4',
          number: 4,
          prompt: '{成人女性|せいじんじょせい}に{限|かぎ}り、この{会|かい}に(___)。',
          translationVi: 'Chỉ giới hạn đối với nữ giới trưởng thành mới có thể tham gia hội này.',
          correctKey: 'a',
          grammarPoint: '～に限り + quy định/tư cách cho phép (参加することができる)',
          explanationVi:
            '「～に限り」 nêu **quy định chung, điều kiện được phép** → vế sau dùng thể khả năng/cho phép 「参加することができる」. Không dùng thì quá khứ đơn lẻ (参加した) hay câu khẳng định hành động chung chung (参加する).',
          options: [
            { key: 'a', text: '{参加|さんか}することができる', noteVi: 'Đúng: Nêu quy định về đối tượng được phép tham gia.' },
            { key: 'b', text: '{参加|さんか}した', noteVi: 'Sai: Không dùng để tường thuật sự việc đã xảy ra trong quá khứ.' },
            { key: 'c', text: '{参加|さんか}する', noteVi: 'Sai sắc thái: Không thể hiện ý nghĩa "được phép/có tư cách".' },
          ],
        },
        {
          id: 'skb-l05-1-5',
          number: 5,
          prompt: 'ここに{車|くるま}を{止|と}められるのは、{許可|きょか}をもらっている{人|ひと}(___)です。',
          translationVi: 'Những người có thể đỗ xe ở đây chỉ là những người đã xin giấy phép.',
          correctKey: 'b',
          grammarPoint: 'Vị trí vị ngữ cuối câu 「～だけです」 (không dùng 「～に限りです」)',
          explanationVi:
            '「～に限り」 là cụm bổ ngữ đứng giữa câu (không dùng dạng 「～に限りです」 ở cuối câu). Còn 「しか」 bắt buộc đi với thể phủ định (しかない). Do đó ở vị trí 「～です」 chỉ có **「だけ」** là đúng ngữ pháp.',
          options: [
            { key: 'a', text: 'しか', noteVi: 'Sai ngữ pháp: 「しか」 bắt buộc đi kèm phủ định 「～ない」.' },
            { key: 'b', text: 'だけ', noteVi: 'Đúng: 「許可をもらっている人だけです」.' },
            { key: 'c', text: 'に{限|かぎ}り', noteVi: 'Sai cấu trúc: Không kết thúc câu bằng 「～に限りです」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l05-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～限（かぎ）り（は）・～ない限（かぎ）り（は）」 (Chừng nào còn ~ / Trừ phi ~ nếu không thì ~).',
      focusTag: '② ～限り（は）・～ない限り（は）',
      questions: [
        {
          id: 'skb-l05-2-1',
          number: 1,
          prompt: 'あなたが{彼|かれ}に(___){限|かぎ}り、{彼|かれ}もあなたを{許|ゆる}さないだろう。',
          translationVi: 'Chừng nào bạn chưa xin lỗi anh ấy thì có lẽ anh ấy cũng sẽ không tha thứ cho bạn đâu.',
          correctKey: 'b',
          grammarPoint: 'Vない + 限り (nếu không ~ / trừ phi ~)',
          explanationVi:
            'Mẫu **「Vない限り」** mang nghĩa **"trừ phi ~ / nếu không ~ thì không..."** (謝らない限り — nếu không xin lỗi). 「謝る」 sai nghĩa khẳng định, còn 「謝っていない」 không dùng trong cấu trúc điều kiện giả định này (dùng Vない).',
          options: [
            { key: 'a', text: '{謝|あやま}る', noteVi: 'Sai nghĩa: "chừng nào còn xin lỗi thì không tha thứ" là ngược nghĩa.' },
            { key: 'b', text: '{謝|あやま}らない', noteVi: 'Đúng: 「謝らない限り」 = nếu bạn không xin lỗi anh ấy.' },
            { key: 'c', text: '{謝|あやま}っていない', noteVi: 'Sai tự nhiên: Điều kiện giả định dùng Vない 「謝らない限り」.' },
          ],
        },
        {
          id: 'skb-l05-2-2',
          number: 2,
          prompt: '(___){限|かぎ}りは、{社会|しゃかい}のルールに{従|したが}うべきだ。',
          translationVi: 'Chừng nào còn là một thành viên trong xã hội (người đi làm), chúng ta nên tuân thủ các quy tắc của xã hội.',
          correctKey: 'a',
          grammarPoint: 'Nである + 限りは (chừng nào còn ở tư cách/trạng thái N)',
          explanationVi:
            'Khi đi với danh từ để diễn tả điều kiện trạng thái ("chừng nào còn là N"), ta dùng **「Nである限り（は）」** (社会人である限りは). Không dùng 「社会人になる」 (động từ biến đổi khoảnh khắc) hay 「社会人の」 (Nの限り là mẫu của Bài 4 nghĩa là "hết sức/hết mức").',
          options: [
            { key: 'a', text: '{社会人|しゃかいじん}である', noteVi: 'Đúng: Nである + 限りは (chừng nào còn là người của xã hội).' },
            { key: 'b', text: '{社会人|しゃかいじん}になる', noteVi: 'Sai: Động từ khoảnh khắc (trở thành), không phải trạng thái kéo dài.' },
            { key: 'c', text: '{社会人|しゃかいじん}の', noteVi: 'Sai nghĩa: Nの限り mang nghĩa giới hạn phạm vi/hết mức (Bài 4).' },
          ],
        },
        {
          id: 'skb-l05-2-3',
          number: 3,
          prompt: '(___){限|かぎ}り、{出勤|しゅっきん}は{無理|むり}だ。',
          translationVi: 'Chừng nào cơn sốt cao vẫn còn tiếp diễn thì việc đi làm là bất khả thi.',
          correctKey: 'b',
          grammarPoint: '～限り (điều kiện) chỉ đi với động từ/tính từ biểu thị trạng thái kéo dài (không dùng Vた)',
          explanationVi:
            'Trước 「～限り」 với nghĩa "chừng nào tình trạng đó còn tiếp diễn" phải là **động từ biểu thị sự tiếp diễn/trạng thái ở dạng không quá khứ** (高熱が続く — sốt cao vẫn tiếp tục). Không dùng thì quá khứ Vた như 「熱が出た」 hay 「熱が38度になった」.',
          options: [
            { key: 'a', text: '{熱|ねつ}が{出|で}た', noteVi: 'Sai: Không dùng Vた trước 限り (điều kiện).' },
            { key: 'b', text: '{高熱|こうねつ}が{続|つづ}く', noteVi: 'Đúng: Trạng thái kéo dài (chừng nào sốt cao còn tiếp diễn).' },
            { key: 'c', text: '{熱|ねつ}が38{度|ど}になった', noteVi: 'Sai: Không dùng Vた.' },
          ],
        },
        {
          id: 'skb-l05-2-4',
          number: 4,
          prompt: '{父|ちち}がこの{結婚|けっこん}を{許|ゆる}してくれない{限|かぎ}り、(___)。',
          translationVi: 'Chừng nào bố vẫn chưa cho phép cuộc hôn nhân này thì tôi không thể kết hôn được.',
          correctKey: 'c',
          grammarPoint: '～ない限り + trạng thái tiếp diễn/phủ định tương ứng (không dùng mệnh lệnh/yêu cầu)',
          explanationVi:
            'Vế sau của 「～ない限り」 diễn tả **trạng thái tiếp diễn hoặc điều không thể thay đổi** chừng nào điều kiện phía trước còn tồn tại (わたしは結婚できない — tôi không thể kết hôn). Không dùng câu nhờ vả/yêu cầu (説得してください) hay hành động rời nhà đơn lẻ (家を出るつもりだ).',
          options: [
            { key: 'a', text: '{父|ちち}を{説得|せっとく}してください', noteVi: 'Sai: Không dùng câu nhờ vả/yêu cầu ở vế sau.' },
            { key: 'b', text: 'わたしは{家|いえ}を{出|で}るつもりだ', noteVi: 'Sai logic: Không phải trạng thái bị ràng buộc trực tiếp bởi điều kiện.' },
            { key: 'c', text: 'わたしは{結婚|けっこん}できない', noteVi: 'Đúng: Trạng thái không thể kết hôn vẫn tiếp diễn nếu bố chưa đồng ý.' },
          ],
        },
        {
          id: 'skb-l05-2-5',
          number: 5,
          prompt: '{選手一人一人|せんしゅひとりひとり}がチーム{全体|ぜんたい}のことを{考|かんが}えて{行動|こうどう}しない{限|かぎ}り、このチームは(___)。',
          translationVi: 'Nếu từng tuyển thủ không suy nghĩ cho cả đội bóng rồi mới hành động thì đội này sẽ không thể mạnh lên được.',
          correctKey: 'a',
          grammarPoint: '～ない限り + trạng thái phủ định mang tính quy luật (強くならない)',
          explanationVi:
            'Vế sau của 「～しない限り」 nêu **kết quả tất yếu mang tính trạng thái** khi điều kiện cần không được đáp ứng: 「強くならない」 (sẽ không mạnh lên). Câu b (強くなる) ngược nghĩa, còn câu c (今度の試合で負ける) chỉ là 1 sự kiện cụ thể trong một trận đấu chứ không phải trạng thái kéo dài.',
          options: [
            { key: 'a', text: '{強|つよ}くならない', noteVi: 'Đúng: Trạng thái không thể mạnh lên chừng nào chưa đoàn kết.' },
            { key: 'b', text: '{強|つよ}くなる', noteVi: 'Sai nghĩa: Ngược hoàn toàn logic câu.' },
            { key: 'c', text: '{今度|こんど}の{試合|しあい}で{負|ま}ける', noteVi: 'Sai sắc thái: Một sự kiện nhất thời, không mang tính trạng thái duy trì.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l05-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～限（かぎ）りでは」 (Trong phạm vi những gì tôi biết / tìm hiểu / nghe thấy thì ~).',
      focusTag: '③ ～限りでは',
      questions: [
        {
          id: 'skb-l05-3-1',
          number: 1,
          prompt: 'わたしが(___){限|かぎ}りでは、{彼|かれ}は{日本|にほん}に{来|き}てから5{回引|かいひ}っ{越|こ}した。',
          translationVi: 'Trong phạm vi những gì tôi còn nhớ thì từ khi đến Nhật, anh ấy đã chuyển nhà 5 lần rồi.',
          correctKey: 'c',
          grammarPoint: '知っている / 覚えている + 限りでは',
          explanationVi:
            'Để chỉ trạng thái đang lưu giữ trong trí nhớ/hiểu biết ở hiện tại, 「覚える」 và 「知る」 phải chia ở dạng **Vている**: 「覚えている限りでは」 (trong phạm vi tôi nhớ), 「知っている限りでは」 (trong phạm vi tôi biết).',
          options: [
            { key: 'a', text: '{覚|おぼ}える', noteVi: 'Sai: 覚える (Vる) nghĩa là "sẽ ghi nhớ".' },
            { key: 'b', text: '{覚|おぼ}えた', noteVi: 'Sai: Phải dùng trạng thái đang nhớ 「覚えている」.' },
            { key: 'c', text: '{覚|おぼ}えている', noteVi: 'Đúng: 「覚えている限りでは」 = theo như tôi nhớ thì.' },
          ],
        },
        {
          id: 'skb-l05-3-2',
          number: 2,
          prompt: '(___)の{限|かぎ}りでは、{首相|しゅしょう}の{支持率|しじりつ}は1{年前|ねんまえ}と{変|か}わっていない。',
          translationVi: 'Trong phạm vi cuộc khảo sát lấy ý kiến (thì thấy rằng), tỷ lệ ủng hộ thủ tướng không thay đổi so với 1 năm trước.',
          correctKey: 'b',
          grammarPoint: 'N (điều tra/khảo sát: 調査・研究) + の限りでは',
          explanationVi:
            'Danh từ đứng trước 「の限りでは」 thường là từ chỉ **hoạt động điều tra, nghiên cứu, kiểm chứng có giới hạn phạm vi** (như アンケート調査 — khảo sát bằng bảng hỏi, 調査, 研究). Không dùng với 「ニュース」 (nếu dùng sẽ là ニュースで見た限りでは) hay 「みんなの評判」.',
          options: [
            { key: 'a', text: 'ニュース', noteVi: 'Sai: Không dùng trực tiếp 「ニュースの限りでは」.' },
            { key: 'b', text: 'アンケート{調査|ちょうさ}', noteVi: 'Đúng: Phạm vi số liệu thu được từ cuộc khảo sát.' },
            { key: 'c', text: 'みんなの{評判|ひょうばん}', noteVi: 'Sai: Đánh giá/dư luận không đi với 「～の限りでは」.' },
          ],
        },
        {
          id: 'skb-l05-3-3',
          number: 3,
          prompt: '(___){限|かぎ}りでは、あの{会社|かいしゃ}は{今|いま}、アルバイトを{募集|ぼしゅう}していない。',
          translationVi: 'Trong phạm vi những gì tôi đã tra cứu trên Internet thì công ty đó hiện tại không tuyển nhân viên làm thêm.',
          correctKey: 'c',
          grammarPoint: 'Động từ tiếp nhận/tìm kiếm thông tin (見た・聞いた・調べた) + 限りでは',
          explanationVi:
            'Trước 「～限りでは」 phải là **động từ thu thập/tiếp nhận thông tin** (như 見る, 聞く, 調べる, 知っている). 「インターネットで調べた」 (đã tra cứu trên mạng) là phù hợp nhất. 「メールを書いた」 và 「メールで知らせた」 là hành động gửi thông tin đi, không phải tiếp nhận.',
          options: [
            { key: 'a', text: 'メールを{書|か}いた', noteVi: 'Sai: Hành động phát tin, không phải thu thập thông tin.' },
            { key: 'b', text: 'メールで{知|し}らせた', noteVi: 'Sai: Hành động thông báo cho người khác.' },
            { key: 'c', text: 'インターネットで{調|しら}べた', noteVi: 'Đúng: Hành động tìm kiếm/thu thập thông tin.' },
          ],
        },
        {
          id: 'skb-l05-3-4',
          number: 4,
          prompt: 'わたしが{知|し}っている{限|かぎ}りでは、(___)。',
          translationVi: 'Trong phạm vi những gì tôi biết thì vùng này chỉ có 3 khu suối nước nóng thôi.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～限りでは là thông tin khách quan/phán đoán dựa trên nguồn tin đó',
          explanationVi:
            'Sau 「わたしが知っている限りでは」 phải là **nội dung thông tin/sự thật khách quan** mà người nói biết được (この地方には温泉が3か所しかない). Không dùng với mong muốn cá nhân (回ってみたい) hay thói quen của chính bản thân (1年に2度来る).',
          options: [
            { key: 'a', text: 'この{地方|ちほう}には{温泉|おんせん}が3か{所|しょ}しかない', noteVi: 'Đúng: Thông tin thực tế trong phạm vi hiểu biết.' },
            { key: 'b', text: 'この{地方|ちほう}の{温泉|おんせん}を{回|まわ}ってみたい', noteVi: 'Sai: Mong muốn cá nhân.' },
            { key: 'c', text: 'この{地方|ちほう}の{温泉|おんせん}にわたしは1{年|ねん}に2{度来|どく}る', noteVi: 'Sai: Thói quen của bản thân không cần rào đón 「知っている限りでは」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l05-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に限（かぎ）って」 (Đúng vào dịp/ngày ~ lại ~ / Riêng người ~ thì chắc chắn không đời nào ~).',
      focusTag: '④ ～に限って',
      questions: [
        {
          id: 'skb-l05-4-1',
          number: 1,
          prompt: '(___){田中|たなか}さんに{限|かぎ}ってそんなミスをするはずがない。',
          translationVi: 'Riêng anh Tanaka vốn rất cẩn thận thì không đời nào lại mắc lỗi như thế được.',
          correctKey: 'c',
          grammarPoint: 'N (đối tượng đặc biệt tin tưởng) + に限って + ～はずがない',
          explanationVi:
            'Với nghĩa **"tin tưởng tuyệt đối nên khẳng định không thể có chuyện xấu"** (～はずがない), đặc điểm bổ nghĩa cho anh Tanaka phải trực tiếp củng cố lý do không mắc lỗi → **「注意深い」** (cẩn thận, chu đáo). 「いつも明るい」 (vui vẻ) không liên quan tới việc tránh lỗi, còn 「よく忘れ物をする」 (hay quên) lại trái ngược.',
          options: [
            { key: 'a', text: 'いつも{明|あか}るい', noteVi: 'Sai logic: Tính cách vui vẻ không đảm bảo việc không mắc lỗi.' },
            { key: 'b', text: 'よく{忘|わす}れ{物|もの}をする', noteVi: 'Sai logic: Người hay quên thì dễ mắc lỗi, trái với 「はずがない」.' },
            { key: 'c', text: '{注意深|ちゅういぶか}い', noteVi: 'Đúng: Người cẩn thận → cơ sở để tin chắc không mắc lỗi.' },
          ],
        },
        {
          id: 'skb-l05-4-2',
          number: 2,
          prompt: '{水泳|すいえい}の{練習|れんしゅう}は{大好|だいす}きだが、その{日|ひ}に{限|かぎ}って(___)。',
          translationVi: 'Tôi rất thích tập bơi, thế mà đúng vào ngày hôm đó lại chẳng có hứng thú chút nào.',
          correctKey: 'a',
          grammarPoint: '～に限って (khác hẳn với thường lệ)',
          explanationVi:
            'Vế trước nêu thói quen bình thường ("rất thích tập bơi"), nối bằng 「だが」 → vế sau của 「その日に限って」 phải là **điều trái ngược, khác hẳn thường ngày** (気が進まなかった — không thấy có hứng thú). Câu b và c không thể hiện sự trái ngược với việc thích tập bơi.',
          options: [
            { key: 'a', text: '{気|き}が{進|すす}まなかった', noteVi: 'Đúng: Khác hẳn thường lệ (bình thường thích nhưng hôm đó lại lười/không có hứng).' },
            { key: 'b', text: 'プールで{泳|およ}いだ', noteVi: 'Sai: Việc bình thường, không khác thường lệ.' },
            { key: 'c', text: '{特別|とくべつ}な{練習|れんしゅう}をした', noteVi: 'Sai: Không mâu thuẫn với vế 「大好きだが」.' },
          ],
        },
        {
          id: 'skb-l05-4-3',
          number: 3,
          prompt: '{期待|きたい}されていたあの{選手|せんしゅ}に{限|かぎ}って(___)なんて{思|おも}っていなかった。',
          translationVi: 'Tôi đã không hề nghĩ rằng riêng vận động viên rất được kỳ vọng đó lại mắc một sai lầm như thế này.',
          correctKey: 'b',
          grammarPoint: 'Nに限って + chuyện xấu/thất bại + なんて思っていなかった',
          explanationVi:
            'Mẫu 「Nに限って〜（悪いこと）はないはずだ／〜なんて思っていなかった」 dùng để nói **"riêng người đáng tin cậy như N thì không ngờ lại xảy ra chuyện xấu..."** → chọn 「こんな失敗をする」 (mắc sai lầm như thế này). Câu a và c là kết quả tốt nên sai.',
          options: [
            { key: 'a', text: '{優勝|ゆうしょう}する', noteVi: 'Sai: Chuyện tốt, không hợp với 「～に限って…なんて思っていなかった」.' },
            { key: 'b', text: 'こんな{失敗|しっぱい}をする', noteVi: 'Đúng: Chuyện xấu ngoài sức tưởng tượng đối với tuyển thủ được kỳ vọng.' },
            { key: 'c', text: 'こんなに{上手|じょうず}にできた', noteVi: 'Sai: Chuyện tốt và sai dạng trích dẫn.' },
          ],
        },
        {
          id: 'skb-l05-4-4',
          number: 4,
          prompt: '{急|いそ}いでいるときに{限|かぎ}って(___)。',
          translationVi: 'Cứ đúng những lúc đang vội thì cả xe buýt lẫn taxi đều chẳng thấy tới.',
          correctKey: 'b',
          grammarPoint: '～に限って (trùng hợp xui xẻo, bất mãn của người nói)',
          explanationVi:
            'Khi diễn tả sự **trùng hợp xui xẻo/trớ trêu**, vế sau của 「～に限って」 bắt buộc là **tình huống bất lợi, gây bực mình** (バスもタクシーも来ない — cả xe buýt lẫn taxi đều không đến). Câu a là chuyện may mắn, còn câu c là lời khuyên.',
          options: [
            { key: 'a', text: 'バスがすぐ{来|く}る', noteVi: 'Sai: Chuyện tốt/thuận lợi.' },
            { key: 'b', text: 'バスもタクシーも{来|こ}ない', noteVi: 'Đúng: Tình huống xui xẻo trớ trêu đúng lúc đang vội.' },
            { key: 'c', text: 'タクシーに{乗|の}らないほうがいい', noteVi: 'Sai: Lời khuyên, không phải sự việc trùng hợp xui xẻo.' },
          ],
        },
        {
          id: 'skb-l05-4-5',
          number: 5,
          prompt: '{僕|ぼく}たちの{先生|せんせい}は、どうしても{見|み}たいテレビ{番組|ばんぐみ}がある{日|ひ}に{限|かぎ}って(___)。',
          translationVi: 'Thầy giáo của bọn tôi cứ đúng những ngày có chương trình tivi muốn xem bằng được thì lại giao rất nhiều bài tập về nhà.',
          correctKey: 'a',
          grammarPoint: '～に限って + sự việc bất lợi gây bất mãn (たくさん宿題を出す)',
          explanationVi:
            'Đúng ngày học sinh rất muốn xem tivi thì lại xảy ra chuyện **xui xẻo/không mong muốn** → 「たくさん宿題を出す」 (giao thật nhiều bài tập). Câu b và c đều là chuyện thuận lợi cho việc xem tivi nên trái sắc thái của 「～に限って」.',
          options: [
            { key: 'a', text: 'たくさん{宿題|しゅくだい}を{出|だ}す', noteVi: 'Đúng: Tình huống trớ trêu, gây bất mãn cho học sinh.' },
            { key: 'b', text: 'たくさん{宿題|しゅくだい}を{出|だ}さない', noteVi: 'Sai: Chuyện thuận lợi.' },
            { key: 'c', text: '{早|はや}く{授業|じゅぎょう}を{終|お}わらせる', noteVi: 'Sai: Chuyện thuận lợi.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l05-s5',
      code: '1~4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 4 mẫu ngữ pháp của Bài 5.',
      focusTag: 'Tổng hợp phân biệt 1~4',
      questions: [
        {
          id: 'skb-l05-5-1',
          number: 1,
          prompt: '(___)、そんな{名前|なまえ}のホテルはこの{県|けん}にはないようだ。',
          translationVi: 'Trong phạm vi những gì tôi tìm kiếm trên Internet thì có vẻ như ở tỉnh này không có khách sạn nào tên như vậy.',
          correctKey: 'a',
          grammarPoint: 'Phân biệt ～た限りでは (trong phạm vi tìm hiểu) vs ～に限り / ～に限って',
          explanationVi:
            'Dựa vào nguồn thông tin tìm kiếm được (インターネットで検索した) để đưa ra phán đoán 「～ないようだ」 → chuẩn mẫu **「インターネットで検索した限りでは」**.',
          options: [
            { key: 'a', text: 'インターネットで{検索|けんさく}した{限|かぎ}りでは', noteVi: 'Đúng: Trong phạm vi thông tin đã tra cứu trên mạng.' },
            { key: 'b', text: 'インターネットでの{検索|けんさく}に{限|かぎ}り', noteVi: 'Sai: 「に限り」 dùng cho quy định giới hạn đối tượng/ưu đãi.' },
            { key: 'c', text: 'インターネットでの{検索|けんさく}に{限|かぎ}って', noteVi: 'Sai: 「に限って」 dùng cho trùng hợp xui xẻo hoặc khác thường.' },
          ],
        },
        {
          id: 'skb-l05-5-2',
          number: 2,
          prompt: 'サッカーの{練習|れんしゅう}はグラウンドで{行|おこな}います。ただし、(___)、{体育館|たいいくかん}を{使|つか}います。',
          translationVi: 'Buổi tập bóng đá sẽ diễn ra ở sân vận động. Tuy nhiên, chỉ riêng trường hợp mưa lớn thì sẽ sử dụng nhà thi đấu.',
          correctKey: 'a',
          grammarPoint: 'Nの場合に限り (chỉ riêng trường hợp ngoại lệ ~ trong quy định/thông báo)',
          explanationVi:
            'Đây là câu thông báo quy định chung và nêu **một trường hợp ngoại lệ duy nhất** (ただし〜) → chuẩn mẫu **「大雨の場合に限り」**. 「の限りでは」 sai nghĩa, còn 「大雨が降る限り」 nghĩa là "chừng nào trời còn mưa lớn".',
          options: [
            { key: 'a', text: '{大雨|おおあめ}の{場合|ばあい}に{限|かぎ}り', noteVi: 'Đúng: Chỉ riêng trường hợp mưa lớn (ngoại lệ trong quy định).' },
            { key: 'b', text: '{大雨|おおあめ}の{限|かぎ}りでは', noteVi: 'Sai cấu trúc và nghĩa.' },
            { key: 'c', text: '{大雨|おおあめ}が{降|ふ}る{限|かぎ}り', noteVi: 'Sai sắc thái: Không hợp văn phong quy định ngoại lệ sau 「ただし」.' },
          ],
        },
        {
          id: 'skb-l05-5-3',
          number: 3,
          prompt: 'わたしに{収入|しゅうにゅう}が(___)、{寄付|きふ}を{続|つづ}けるつもりだ。',
          translationVi: 'Chừng nào tôi vẫn còn thu nhập, tôi dự định sẽ tiếp tục quyên góp.',
          correctKey: 'c',
          grammarPoint: 'Vる (trạng thái: ある) + 限りは (chừng nào trạng thái còn tiếp diễn)',
          explanationVi:
            'Diễn tả điều kiện trạng thái kéo dài **"chừng nào còn có thu nhập"** để duy trì hành động 「寄付を続けるつもりだ」 → chọn **「ある限りは」**.',
          options: [
            { key: 'a', text: 'ある{場合|ばあい}に{限|かぎ}り', noteVi: 'Sai sắc thái: 「に限り」 là thông báo quy định cứng, không dùng với ý định cá nhân.' },
            { key: 'b', text: 'ある{限|かぎ}りでは', noteVi: 'Sai nghĩa: 「限りでは」 dùng cho phạm vi thông tin.' },
            { key: 'c', text: 'ある{限|かぎ}りは', noteVi: 'Đúng: Chừng nào tôi còn có thu nhập.' },
          ],
        },
        {
          id: 'skb-l05-5-4',
          number: 4,
          prompt: 'わたしが{歩|ある}いて(___)、この{町|まち}には{子供|こども}たちのための{安全|あんぜん}な{遊|あそ}び{場|ば}がほとんどない。',
          translationVi: 'Trong phạm vi những gì tôi đã đi bộ khảo sát thì ở thị trấn này hầu như không có sân chơi an toàn nào cho trẻ em.',
          correctKey: 'a',
          grammarPoint: 'Vた (điều tra/tìm hiểu: 調べた) + 限りでは',
          explanationVi:
            'Nêu nhận định dựa trên phạm vi bản thân trực tiếp đi bộ kiểm tra/khảo sát → chọn **「調べた限りでは」**.',
          options: [
            { key: 'a', text: '{調|しら}べた{限|かぎ}りでは', noteVi: 'Đúng: Trong phạm vi những gì tôi đã đi khảo sát.' },
            { key: 'b', text: '{調|しら}べたことに{限|かぎ}り', noteVi: 'Sai nghĩa và cách dùng.' },
            { key: 'c', text: '{調|しら}べたことに{限|かぎ}って', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'skb-l05-5-5',
          number: 5,
          prompt: '(___)、オートバイの{事故|じこ}なんか{起|お}こすはずはないと{思|おも}っていたのに……。',
          translationVi: 'Tôi đã cứ nghĩ rằng riêng đứa bé đó thì không đời nào gây ra tai nạn xe máy thế mà……',
          correctKey: 'b',
          grammarPoint: 'Nに限って + ～はずはない (riêng N thì chắc chắn không đời nào ~)',
          explanationVi:
            'Mẫu diễn tả niềm tin tuyệt đối vào một đối tượng ("riêng đứa bé đó thì không đời nào...") đi với 「～はずはない」 là **「あの子に限って」**.',
          options: [
            { key: 'a', text: 'あの{子|こ}に{限|かぎ}り', noteVi: 'Sai: 「に限り」 dùng cho thông báo quy định/ưu đãi.' },
            { key: 'b', text: 'あの{子|こ}に{限|かぎ}って', noteVi: 'Đúng: Riêng đứa bé đó thì không đời nào (thể hiện sự tin tưởng).' },
            { key: 'c', text: 'あの{子|こ}の{限|かぎ}りでは', noteVi: 'Sai cấu trúc và nghĩa.' },
          ],
        },
      ],
    },
  ],
};
