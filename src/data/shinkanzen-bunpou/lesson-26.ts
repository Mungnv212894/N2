import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson26: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-26',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}26{課|か} {願|ねが}う・{感動|かんどう}する — {練習|れんしゅう}',
  titleVi: 'Bài 26: Ước nguyện / Cảm thán (Bài tập thực hành)',
  subtitle: '25 câu luyện tập 6 mẫu ngữ pháp: ～たいものだ／てほしいものだ, ～ものだ (hoài niệm/cảm thán), ～ないもの（だろう）か, ～ものがある, ～ことだ, ～ことだろう／ことか',
  sourcePages: 'Sách tr. 118–119 (PDF tr. 128–129) · Đáp án tr. 225',
  sections: [
    {
      id: 'skb-l26-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～たいものだ・～てほしいものだ」 (Tha thiết mong muốn ~ — nguyện vọng sâu sắc, không dùng cho yêu cầu thực tế tức thì).',
      focusTag: '① ～たいものだ・～てほしいものだ',
      questions: [
        {
          id: 'skb-l26-1-1',
          number: 1,
          prompt: 'すみません、{来週|らいしゅう}の{旅行|りょこう}なんですが、{用事|ようじ}ができたので(___)が。',
          translationVi: 'Xin lỗi, về chuyến du lịch tuần sau ấy, vì tôi có việc bận đột xuất nên tôi muốn hủy ạ.',
          correctKey: 'a',
          grammarPoint: 'Không dùng ～たいものだ khi đề nghị/yêu cầu thực tế trực tiếp',
          explanationVi:
            '「～たいものだ／～てほしいものだ」 diễn tả nguyện vọng sâu sắc chung chung hoặc ước mơ, **KHÔNG dùng để trình bày yêu cầu thực tế trực tiếp** (như xin hủy tour du lịch). Trong giao tiếp thực tế phải dùng 「キャンセルしたいんです」.',
          options: [
            { key: 'a', text: 'キャンセルしたいんです', noteVi: 'Đúng: Cách trình bày yêu cầu hủy chuyến thực tế, tự nhiên.' },
            { key: 'b', text: 'キャンセルしたいものです', noteVi: 'Sai sắc thái: 「～たいものだ」 không dùng cho yêu cầu thực tế trước mắt.' },
            { key: 'c', text: 'キャンセルしてほしいものです', noteVi: 'Sai sắc thái: Không dùng để yêu cầu trực tiếp người đối diện.' },
          ],
        },
        {
          id: 'skb-l26-1-2',
          number: 2,
          prompt: '{彼|かれ}はこの{問題|もんだい}に{関係|かんけい}ないのだから、(___)ものだ。',
          translationVi: 'Vì anh ta chẳng liên quan gì đến vấn đề này nên tôi thật lòng mong anh ta đừng xen miệng vào.',
          correctKey: 'b',
          grammarPoint: 'Vないでほしい + ものだ (mong muốn người khác đừng làm gì)',
          explanationVi:
            'Chủ ngữ là người khác (彼), người nói bày tỏ mong muốn anh ta đừng xen vào → dùng **「口をはさまないでほしいものだ」**. Câu a (はさみたくない) và c (はさまないでいたい) đều là nguyện vọng cho hành động của chính người nói.',
          options: [
            { key: 'a', text: '{口|くち}をはさみたくない', noteVi: 'Sai chủ ngữ: Diễn tả ý muốn của bản thân người nói, không khớp với 「彼は」.' },
            { key: 'b', text: '{口|くち}をはさまないでほしい', noteVi: 'Đúng: Mong muốn người khác (彼) đừng xen miệng vào.' },
            { key: 'c', text: '{口|くち}をはさまないでいたい', noteVi: 'Sai chủ ngữ: Diễn tả trạng thái mong muốn của bản thân.' },
          ],
        },
        {
          id: 'skb-l26-1-3',
          number: 3,
          prompt: '(___)を{食|た}べてみたいものだ。',
          translationVi: 'Tôi thật lòng muốn một lần được ăn thử loài cá hiếm đó.',
          correctKey: 'c',
          grammarPoint: 'Ước muốn trừu tượng/chưa thực hiện ngay + てみたいものだ',
          explanationVi:
            '「～てみたいものだ」 dùng cho ước muốn sâu xa, mơ ước ("một lần muốn thử..." → 一度、その珍しい魚), KHÔNG dùng cho đồ ăn đang bày ngay trước mắt (あ、このおいしそうな料理) hay kế hoạch ăn ngay hôm nay (今日はユリさんのうちで手料理).',
          options: [
            { key: 'a', text: 'あ、このおいしそうな{料理|りょうり}', noteVi: 'Sai sắc thái: Thứ ngay trước mắt không dùng 「たいものだ」.' },
            { key: 'b', text: '{今日|きょう}はユリさんのうちで{手料理|てりょうり}', noteVi: 'Sai sắc thái: Kế hoạch thực tế ngay hôm nay không hợp 「たいものだ」.' },
            { key: 'c', text: '{一度|いちど}、その{珍|めずら}しい{魚|さかな}', noteVi: 'Đúng: Mơ ước "một lần được thử", rất hợp với 「食べてみたいものだ」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l26-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものだ」 (Hoài niệm quá khứ "ngày xưa hay ~" / Cảm thán "thật đáng kinh ngạc").',
      focusTag: '② ～ものだ (hoài niệm & cảm thán)',
      questions: [
        {
          id: 'skb-l26-2-1',
          number: 1,
          prompt: '{国|くに}にいたころ(___){家族|かぞく}でハイキングに{行|い}ったものです。',
          translationVi: 'Hồi còn ở quê nhà, tôi thường hay đi dã ngoại leo núi cùng gia đình.',
          correctKey: 'b',
          grammarPoint: 'よく + Vたものだ (hoài niệm thói quen lặp lại trong quá khứ)',
          explanationVi:
            'Mẫu hoài niệm 「～たものだ」 chỉ dùng cho **thói quen/hành động lặp đi lặp lại nhiều lần** trong quá khứ (đi kèm phó từ 「よく」), KHÔNG dùng cho việc chỉ xảy ra 1 lần (一度) hay tương lai (いつか).',
          options: [
            { key: 'a', text: '{一度|いちど}', noteVi: 'Sai: Việc chỉ làm 1 lần không dùng 「～たものだ」.' },
            { key: 'b', text: 'よく', noteVi: 'Đúng: Chỉ thói quen lặp đi lặp lại nhiều lần hồi xưa.' },
            { key: 'c', text: 'いつか', noteVi: 'Sai thì/nghĩa: Không khớp với hoài niệm thói quen quá khứ.' },
          ],
        },
        {
          id: 'skb-l26-2-2',
          number: 2,
          prompt: '{昔|むかし}は{元気|げんき}でしたから、{頑張|がんば}って(___)ものです。',
          translationVi: 'Ngày xưa tôi còn khỏe lắm, nên thường cố gắng leo lên những ngọn núi cao.',
          correctKey: 'a',
          grammarPoint: 'Hành động lặp lại được (高い山に登った) + ものだ',
          explanationVi:
            'Leo núi cao (高い山に登った) là hoạt động có thể lặp lại nhiều lần khi còn khỏe. Mua nhà (家を買った) hay đỗ kỳ thi (試験に合格した) là sự kiện đơn lẻ một lần nên không dùng với 「～たものだ」.',
          options: [
            { key: 'a', text: '{高|たか}い{山|やま}に{登|のぼ}った', noteVi: 'Đúng: Hành động lặp đi lặp lại trong quá khứ.' },
            { key: 'b', text: '{家|いえ}を{買|か}った', noteVi: 'Sai: Sự kiện đơn lẻ, không phải thói quen lặp lại.' },
            { key: 'c', text: '{試験|しけん}に{合格|ごうかく}した', noteVi: 'Sai: Sự kiện đơn lẻ.' },
          ],
        },
        {
          id: 'skb-l26-2-3',
          number: 3,
          prompt: 'この{人|ひと}は{変|か}わった{種類|しゅるい}のトイレットペーパーを{集|あつ}めているのか。(___)ものだ。',
          translationVi: 'Người này sưu tầm các loại giấy vệ sinh kỳ lạ cơ à? Đúng là trên đời có đủ kiểu người thật đấy.',
          correctKey: 'a',
          grammarPoint: 'Thể thông thường + ものだ (cảm thán sâu sắc)',
          explanationVi:
            'Cảm thán "quả thực có đủ kiểu người trên đời" → 「いろんな人がいるものだ」. Câu b (変な人の) sai kết nối, câu c (一般には理解されない) không diễn tả sự cảm thán tự nhiên bằng câu a.',
          options: [
            { key: 'a', text: 'いろんな{人|ひと}がいる', noteVi: 'Đúng: Câu cảm thán rất tự nhiên "đúng là có đủ loại người thật".' },
            { key: 'b', text: '{変|へん}な{人|ひと}の', noteVi: 'Sai kết nối ngữ pháp.' },
            { key: 'c', text: '{一般|いっぱん}には{理解|りかい}されない', noteVi: 'Sai sắc thái: Nghe như nhận xét khô khan, không phải cảm thán.' },
          ],
        },
        {
          id: 'skb-l26-2-4',
          number: 4,
          prompt: 'ラーメンを3{杯|ばい}も(___){食|た}べられるものだ。',
          translationVi: 'Thật đáng kinh ngạc là cậu lại có thể ăn được tới tận 3 bát mì ramen đấy!',
          correctKey: 'c',
          grammarPoint: 'よく + Vられる + ものだ (cảm thán thán phục/ngạc nhiên)',
          explanationVi:
            'Phó từ **「よく」** kết hợp với 「～ものだ」 mang nghĩa cảm thán kinh ngạc/thán phục ("giỏi thật đấy, sao mà làm được đến thế!").',
          options: [
            { key: 'a', text: 'そんなに', noteVi: 'Sai kết hợp: Đã có 「3杯も」 nên 「そんなに」 bị thừa và không tạo sắc thái thán phục như 「よく」.' },
            { key: 'b', text: 'どうして', noteVi: 'Sai: Từ nghi vấn không đi với câu cảm thán khẳng định 「ものだ」.' },
            { key: 'c', text: 'よく', noteVi: 'Đúng: 「よく～ものだ」 = thật đáng kinh ngạc là có thể ~.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l26-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ないもの（だろう）か」 (Ước gì có thể ~ biết mấy — mong ước điều khó thực hiện).',
      focusTag: '③ ～ないもの（だろう）か',
      questions: [
        {
          id: 'skb-l26-3-1',
          number: 1,
          prompt: '{何|なん}とかしてこの{犬|いぬ}の{飼|か}い{主|ぬし}を(___)ものだろうか。',
          translationVi: 'Không biết có cách nào tìm giúp được chủ nhân cho chú chó này không nhỉ?',
          correctKey: 'c',
          grammarPoint: 'Động từ khả năng thể ない (見つけてあげられない) + ものだろうか',
          explanationVi:
            '「～ないもの（だろう）か」 luôn nối với **động từ khả năng thể phủ định (Vられない)** hoặc động từ vô ý chí thể ない → 「見つけてあげられないものだろうか」.',
          options: [
            { key: 'a', text: '{見|み}つけてあげたい', noteVi: 'Sai cấu trúc: Không dùng 「～たい」 trước 「ものだろうか」.' },
            { key: 'b', text: '{見|み}つけてあげない', noteVi: 'Sai: Động từ ý chí thường không dùng, phải dùng thể khả năng.' },
            { key: 'c', text: '{見|み}つけてあげられない', noteVi: 'Đúng: Thể khả năng phủ định + ものだろうか = ước gì có thể tìm giúp.' },
          ],
        },
        {
          id: 'skb-l26-3-2',
          number: 2,
          prompt: '{何|なに}かもっと{簡単|かんたん}に{日本語|にほんご}が{上手|じょうず}になる{方法|ほうほう}は(___)ものか。',
          translationVi: 'Ước gì có cách nào đó giúp giỏi tiếng Nhật dễ dàng hơn một chút nhỉ.',
          correctKey: 'b',
          grammarPoint: 'ない + ものか (ước gì có ~)',
          explanationVi:
            'Phủ định của 「ある」 là 「ない」 → **「方法はないものか」** (không biết có cách nào không nhỉ / ước gì có cách nào).',
          options: [
            { key: 'a', text: 'ある', noteVi: 'Sai ngữ pháp: Phải dùng thể phủ định 「ない」 trước 「ものか」.' },
            { key: 'b', text: 'ない', noteVi: 'Đúng: 「ないものか」 = ước gì có ~.' },
            { key: 'c', text: 'わからない', noteVi: 'Sai nghĩa: "ước gì biết được phương pháp" không tự nhiên bằng 「方法はないものか」.' },
          ],
        },
        {
          id: 'skb-l26-3-3',
          number: 3,
          prompt: 'もっと{給料|きゅうりょう}が{高|たか}くて{楽|らく}な{仕事|しごと}は(___)ものか。',
          translationVi: 'Ước gì tìm được công việc nào lương cao hơn mà lại nhàn nhã nhỉ.',
          correctKey: 'a',
          grammarPoint: 'Động từ vô ý chí thể ない (見つからない) + ものか',
          explanationVi:
            'Trước 「ないものか」 dùng **tự động từ / động từ vô ý chí** (見つかる → 見つからない), không dùng tha động từ có ý chí (見つけない) hay 「見つけたい」.',
          options: [
            { key: 'a', text: '{見|み}つからない', noteVi: 'Đúng: Động từ vô ý chí thể ない + ものか.' },
            { key: 'b', text: '{見|み}つけない', noteVi: 'Sai: Tha động từ ý chí không đi với 「～ないものか」.' },
            { key: 'c', text: '{見|み}つけたい', noteVi: 'Sai cấu trúc: Không dùng 「～たい」.' },
          ],
        },
        {
          id: 'skb-l26-3-4',
          number: 4,
          prompt: '{朝|あさ}のラッシュは{何|なん}とか(___)ものか。',
          translationVi: 'Tình trạng kẹt xe/đông đúc giờ cao điểm buổi sáng ước gì có cách nào giải quyết được nhỉ.',
          correctKey: 'a',
          grammarPoint: '何とかならないものか (ước gì giải quyết được phần nào)',
          explanationVi:
            'Cụm cố định: 「何とかなる」 (giải quyết/xoay xở được) → phủ định **「何とかならないものか」**. 「しない」 là động từ ý chí, còn 「なれない」 là sai dạng của 「なる」.',
          options: [
            { key: 'a', text: 'ならない', noteVi: 'Đúng: 「何とかならないものか」 = ước gì giải quyết được.' },
            { key: 'b', text: 'しない', noteVi: 'Sai: Động từ ý chí, không đi với 「ラッシュは」.' },
            { key: 'c', text: 'なれない', noteVi: 'Sai nghĩa: 「なれない」 là không thể trở thành.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l26-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものがある」 (Có cảm giác / có điều gì đó thật ~).',
      focusTag: '④ ～ものがある',
      questions: [
        {
          id: 'skb-l26-4-1',
          number: 1,
          prompt: '10{代|だい}の{心|こころ}は{微妙|びみょう}だ。この{時期|じき}の{子供|こども}の{扱|あつか}いはなかなか(___)ものがある。',
          translationVi: 'Tâm lý tuổi vị thành niên rất tinh tế. Cách ứng xử với trẻ ở giai đoạn này quả thực có phần rất khó khăn.',
          correctKey: 'b',
          grammarPoint: 'Tính từ/động từ hiện tại biểu thị cảm nhận + ものがある',
          explanationVi:
            '「～ものがある」 nối với **thể thông thường hiện tại** của từ diễn tả cảm nhận/đánh giá (難しい). Không nối với 「Nの」 (問題の) hay thể quá khứ (わからなかった).',
          options: [
            { key: 'a', text: '{問題|もんだい}の', noteVi: 'Sai kết nối: Không dùng 「Nの + ものがある」.' },
            { key: 'b', text: '{難|むずか}しい', noteVi: 'Đúng: Tính từ hiện tại + ものがある = có phần thật khó.' },
            { key: 'c', text: 'わからなかった', noteVi: 'Sai chia thể: Không dùng thể quá khứ trước 「ものがある」.' },
          ],
        },
        {
          id: 'skb-l26-4-2',
          number: 2,
          prompt: '{彼|かれ}の{音楽|おんがく}は{実|じつ}に{素晴|すば}らしい。(___)ものがある。',
          translationVi: 'Âm nhạc của anh ấy quả thực tuyệt vời. Nó có một sức lay động lòng người.',
          correctKey: 'c',
          grammarPoint: 'Tha động từ (人の心を動かす) + ものがある',
          explanationVi:
            'Chủ ngữ ngầm của câu sau vẫn là 「彼の音楽」 (âm nhạc của anh ấy), nên âm nhạc **làm lay động lòng người** → tha động từ **「人の心を動かすものがある」**.',
          options: [
            { key: 'a', text: '{人|ひと}の{心|こころ}が{動|うご}く', noteVi: 'Sai chủ ngữ/sắc thái: Không tự nhiên bằng 「人の心を動かす」 khi chủ ngữ là âm nhạc.' },
            { key: 'b', text: '{人|ひと}の{心|こころ}に{動|うご}かされる', noteVi: 'Sai nghĩa: "bị lòng người làm lay động" là ngược nghĩa.' },
            { key: 'c', text: '{人|ひと}の{心|こころ}を{動|うご}かす', noteVi: 'Đúng: "Có sức mạnh làm lay động lòng người".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l26-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ことだ」 (Thật là ~ biết bao! — bày tỏ sự ngạc nhiên, cảm động, mỉa mai).',
      focusTag: '⑤ ～ことだ (cảm thán)',
      questions: [
        {
          id: 'skb-l26-5-1',
          number: 1,
          prompt: '{使|つか}っていない{紙|かみ}をこんなに{捨|す}てているなんて、(___)ことだ。',
          translationVi: 'Vứt bỏ nhiều giấy chưa dùng đến như thế này, thật là lãng phí biết bao!',
          correctKey: 'a',
          grammarPoint: 'Tính từ chủ quan (もったいない) + ことだ',
          explanationVi:
            'Mẫu cảm thán 「～ことだ」 nối với **tính từ đuôi い / tính từ đuôi な** diễn tả đánh giá chủ quan của người nói (もったいないことだ - thật lãng phí). Không nối với mệnh đề động từ quá khứ hay 「Nの」.',
          options: [
            { key: 'a', text: 'もったいない', noteVi: 'Đúng: Tính từ biểu thị đánh giá chủ quan + ことだ.' },
            { key: 'b', text: 'だれかが{捨|す}てた', noteVi: 'Sai ngữ pháp & sắc thái: Mệnh đề sự thật không tạo câu cảm thán.' },
            { key: 'c', text: '{無駄遣|むだづか}いの', noteVi: 'Sai kết nối: Không dùng 「Nの」 trước 「ことだ」 cảm thán.' },
          ],
        },
        {
          id: 'skb-l26-5-2',
          number: 2,
          prompt: '{定年後|ていねんご}は{夫婦|ふうふ}で{海外旅行|かいがいりょこう}ですか。まあ、それは(___)ことですね。',
          translationVi: 'Sau khi nghỉ hưu hai vợ chồng sẽ đi du lịch nước ngoài ạ? Ôi, thế thì thật là tuyệt vời quá!',
          correctKey: 'b',
          grammarPoint: 'Tính từ đuôi な (けっこうな) + ことですね',
          explanationVi:
            '「けっこうなことですね」 (thật là tốt đẹp/tuyệt vời quá) là cách nói cảm thán lịch sự rất phổ biến khi khen ngợi, chúc mừng người khác.',
          options: [
            { key: 'a', text: '{同|おな}じ{趣味|しゅみ}の', noteVi: 'Sai kết nối & sắc thái.' },
            { key: 'b', text: 'けっこうな', noteVi: 'Đúng: Tính từ đuôi な (けっこうな) + ことですね = thật tuyệt vời quá.' },
            { key: 'c', text: 'お{金|かね}が{必要|ひつよう}な', noteVi: 'Sai sắc thái: Không phải lời cảm thán chúc mừng tự nhiên.' },
          ],
        },
        {
          id: 'skb-l26-5-3',
          number: 3,
          prompt: '{家|いえ}に{忘|わす}れ{物|もの}をして{駅|えき}まで2{往復|おうふく}ですか。それは(___)ことです。',
          translationVi: 'Để quên đồ ở nhà nên phải đi đi lại lại ra ga tới 2 lần cơ à? Thật là vất vả quá!',
          correctKey: 'c',
          grammarPoint: 'Tính từ đuôi な (ご苦労な) + ことです',
          explanationVi:
            '「ご苦労なことです」 dùng để bày tỏ sự cảm thán/chia sẻ (đôi khi pha chút trêu đùa nhẹ) về sự vất vả của người nghe. 「急いだ」 và 「疲れた」 là động từ quá khứ không hợp kết nối cảm thán này.',
          options: [
            { key: 'a', text: '{急|いそ}いだ', noteVi: 'Sai kết nối: Động từ hành động không dùng để cảm thán với 「ことです」.' },
            { key: 'b', text: '{疲|つか}れた', noteVi: 'Sai sắc thái: Không nói 「疲れたことです」 để cảm thán với người khác.' },
            { key: 'c', text: 'ご{苦労|くろう}な', noteVi: 'Đúng: Tính từ đuôi な + ことです = "thật vất vả quá".' },
          ],
        },
        {
          id: 'skb-l26-5-4',
          number: 4,
          prompt: '{事故|じこ}にあった{全員|ぜんいん}の{命|いのち}が{助|たす}かった。{本当|ほんとう}に(___)ことだ。',
          translationVi: 'Tính mạng của tất cả những người gặp tai nạn đều được cứu sống. Thật sự là một điều đáng mừng biết bao.',
          correctKey: 'a',
          grammarPoint: 'Tính từ cảm xúc (うれしい) + ことだ',
          explanationVi:
            'Bày tỏ cảm xúc vui mừng chân thành → dùng tính từ 「うれしい」 + 「ことだ」. 「喜んだ」 là động từ không đi với mẫu này, còn 「命は大切な」 bị lặp ý và sai cấu trúc vị ngữ.',
          options: [
            { key: 'a', text: 'うれしい', noteVi: 'Đúng: Tính từ cảm xúc + ことだ = "thật là điều đáng mừng".' },
            { key: 'b', text: '{喜|よろこ}んだ', noteVi: 'Sai: Động từ quá khứ không dùng cho mẫu cảm thán này.' },
            { key: 'c', text: '{命|いのち}は{大切|たいせつ}な', noteVi: 'Sai ngữ pháp/logic câu.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l26-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ことだろう・～ことか」 (Biết bao nhiêu / biết chừng nào — cảm thán văn viết).',
      focusTag: '⑥ ～ことだろう・～ことか',
      questions: [
        {
          id: 'skb-l26-6-1',
          number: 1,
          prompt: 'この{曲|きょく}は{素晴|すば}らしい。{今|いま}まで(___){聞|き}いたことか。',
          translationVi: 'Bản nhạc này thật tuyệt vời. Từ trước đến nay tôi đã nghe không biết bao nhiêu lần rồi!',
          correctKey: 'c',
          grammarPoint: 'Từ nghi vấn mức độ (何度) + ～ことか (KHÔNG thêm か／も)',
          explanationVi:
            'Mẫu 「～ことか」 đi kèm trực tiếp với **từ nghi vấn chỉ mức độ/số lượng** như 「何度」, 「何回」, 「どれほど」, 「どんなに」. Không thêm 「か」 (何度か) hay 「も」 (何度も) sau từ nghi vấn.',
          options: [
            { key: 'a', text: '{何度|なんど}か', noteVi: 'Sai: 「何度か」 nghĩa là "vài lần", không hợp cảm thán "không biết bao nhiêu lần".' },
            { key: 'b', text: '{何度|なんど}も', noteVi: 'Sai kết hợp: Đã có 「ことか」 cuối câu nên không dùng 「も」 sau 「何度」.' },
            { key: 'c', text: '{何度|なんど}', noteVi: 'Đúng: 「何度～たことか」 = đã ~ không biết bao nhiêu lần.' },
          ],
        },
        {
          id: 'skb-l26-6-2',
          number: 2,
          prompt: '{何年|なんねん}も{会|あ}っていない{友達|ともだち}を{突然|とつぜん}{訪|たず}ねていったら、(___){驚|おどろ}くことだろう。',
          translationVi: 'Nếu đột ngột đến thăm người bạn đã nhiều năm không gặp, chắc cậu ấy sẽ ngạc nhiên biết chừng nào!',
          correctKey: 'b',
          grammarPoint: 'どんなに + Vる + ことだろう (biết chừng nào)',
          explanationVi:
            'Đi với động từ biểu thị mức độ cảm xúc (驚く - ngạc nhiên) ta dùng phó từ nghi vấn mức độ **「どんなに」**. 「なんと」 thường đi với tính từ, còn 「いくら」 dùng với 「～ても」.',
          options: [
            { key: 'a', text: 'なんと', noteVi: 'Sai kết hợp: 「なんと」 thường đi với tính từ/danh từ, không đi với 「驚くことだろう」.' },
            { key: 'b', text: 'どんなに', noteVi: 'Đúng: 「どんなに驚くことだろう」 = chắc sẽ ngạc nhiên biết chừng nào.' },
            { key: 'c', text: 'いくら', noteVi: 'Sai kết hợp: 「いくら」 không đi với 「ことだろう」 trong câu này.' },
          ],
        },
        {
          id: 'skb-l26-6-3',
          number: 3,
          prompt: 'ついに{長年|ながねん}の{夢|ゆめ}がかなって、{彼女|かのじょ}はどれほど(___)ことだろう。',
          translationVi: 'Cuối cùng giấc mơ bao năm cũng thành hiện thực, cô ấy hẳn đã vui mừng biết bao nhiêu!',
          correctKey: 'c',
          grammarPoint: 'どれほど + tính từ cảm xúc quá khứ (うれしかった) + ことだろう',
          explanationVi:
            'Để nói về cảm xúc vui mừng tột độ của cô ấy khi ước mơ thành hiện thực, ta dùng tính từ cảm xúc **「うれしかったことだろう」**. 「喜びの」 sai kết nối, còn 「よかった」 không phù hợp để đo mức độ bằng 「どれほど」 cho cảm xúc của chủ ngữ 「彼女は」.',
          options: [
            { key: 'a', text: '{喜|よろこ}びの', noteVi: 'Sai kết nối: Không dùng 「Nの + ことだろう」.' },
            { key: 'b', text: 'よかった', noteVi: 'Sai sắc thái: Không đi với chủ ngữ 「彼女は」 và phó từ 「どれほど」.' },
            { key: 'c', text: 'うれしかった', noteVi: 'Đúng: 「どれほどうれしかったことだろう」 = hẳn đã vui mừng biết bao.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l26-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp Bài 26.',
      focusTag: 'Tổng hợp Bài 26 (1~6)',
      questions: [
        {
          id: 'skb-l26-7-1',
          number: 1,
          prompt: '{年|とし}をとっても{夢|ゆめ}を(___)。',
          translationVi: 'Dù có lớn tuổi đi nữa tôi vẫn tha thiết muốn tiếp tục giữ mãi ước mơ.',
          correctKey: 'b',
          grammarPoint: 'Vたい + ものだ (nguyện vọng sâu sắc)',
          explanationVi:
            'Bày tỏ ước nguyện sâu xa, lâu dài → dùng **「持ち続けていたいものだ」**. 「たいことだ」 và 「たいことか」 không dùng cho mẫu nguyện vọng.',
          options: [
            { key: 'a', text: '{持|も}ち{続|つづ}けていたいことだ', noteVi: 'Sai: Nguyện vọng đi với 「ものだ」, không đi với 「ことだ」.' },
            { key: 'b', text: '{持|も}ち{続|つづ}けていたいものだ', noteVi: 'Đúng: 「～たいものだ」 = tha thiết mong muốn ~.' },
            { key: 'c', text: '{持|も}ち{続|つづ}けていたいことか', noteVi: 'Sai: 「ことか」 là cảm thán đi kèm từ nghi vấn.' },
          ],
        },
        {
          id: 'skb-l26-7-2',
          number: 2,
          prompt: 'いつまでも{小|ちい}さいことでけんかしているのは、{実|じつ}に(___)。',
          translationVi: 'Cứ cãi nhau mãi vì chuyện cỏn con thì quả thực là chuyện thật vớ vẩn.',
          correctKey: 'a',
          grammarPoint: '実に + tính từ đánh giá (くだらない) + ことだ',
          explanationVi:
            'Cảm thán/nhận xét trực tiếp về một sự việc (đi kèm phó từ 「実に」) → dùng **「くだらないことだ」**. 「ことだろう」 cần từ nghi vấn mức độ đi kèm.',
          options: [
            { key: 'a', text: 'くだらないことだ', noteVi: 'Đúng: Câu cảm thán đánh giá trực tiếp "quả thực thật vớ vẩn".' },
            { key: 'b', text: 'くだらないことだろう', noteVi: 'Sai: Thiếu từ nghi vấn mức độ (どんなに／どれほど).' },
            { key: 'c', text: 'くだらないものだ', noteVi: 'Sai sắc thái: Không hợp với 「実に」 và nhận xét hành động cụ thể này.' },
          ],
        },
        {
          id: 'skb-l26-7-3',
          number: 3,
          prompt: '{最後|さいご}の{最後|さいご}に{逆転負|ぎゃくてんま}けしたなんて、どれほど(___)。',
          translationVi: 'Bị thua ngược vào đúng phút chót như thế, thật là cay đắng biết nhường nào!',
          correctKey: 'a',
          grammarPoint: 'どれほど + tính từ + ことか (cảm thán mức độ)',
          explanationVi:
            'Có từ nghi vấn chỉ mức độ **「どれほど」** nên cuối câu bắt buộc phải khớp với **「ことか／ことだろう」** → 「悔しいことか」.',
          options: [
            { key: 'a', text: '{悔|くや}しいことか', noteVi: 'Đúng: Cặp chuẩn 「どれほど～ことか」.' },
            { key: 'b', text: '{悔|くや}しいものか', noteVi: 'Sai: 「ものか」 là phủ định mạnh mẽ ("đời nào cay đắng").' },
            { key: 'c', text: '{悔|くや}しいものがある', noteVi: 'Sai kết hợp: 「どれほど」 không đi với 「ものがある」.' },
          ],
        },
        {
          id: 'skb-l26-7-4',
          number: 4,
          prompt: '{迷惑|めいわく}をかけてしまった{人|ひと}たちのことを{考|かんが}えると、{今|いま}でも(___)。',
          translationVi: 'Mỗi khi nghĩ đến những người mà tôi đã trót gây phiền hà, đến tận bây giờ tôi vẫn thấy trong lòng vô cùng áy náy.',
          correctKey: 'c',
          grammarPoint: 'Tính từ cảm nhận (心苦しい) + ものがある',
          explanationVi:
            'Diễn tả cảm giác sâu lắng vẫn còn đọng lại trong lòng ("có cảm giác vô cùng áy náy") → dùng **「心苦しいものがある」**. 「ものだ」 và 「ことだ」 không diễn tả cảm xúc nội tâm chủ thể đang cảm thấy như 「ものがある」.',
          options: [
            { key: 'a', text: '{心苦|こころぐる}しいものだ', noteVi: 'Sai sắc thái: 「ものだ」 dùng cho bản chất chung hoặc cảm thán khách quan.' },
            { key: 'b', text: '{心苦|こころぐる}しいことだ', noteVi: 'Sai sắc thái: Không dùng để nói cảm giác còn đọng lại của bản thân.' },
            { key: 'c', text: '{心苦|こころぐる}しいものがある', noteVi: 'Đúng: Diễn tả cảm giác sâu sắc "thấy có điều gì đó thật áy náy".' },
          ],
        },
        {
          id: 'skb-l26-7-5',
          number: 5,
          prompt: 'よくもまあ、こんな{細|こま}かい{彫刻|ちょうこく}が(___)。',
          translationVi: 'Thật đáng khâm phục làm sao khi người ta có thể tạo ra được tác phẩm điêu khắc tinh xảo đến nhường này!',
          correctKey: 'b',
          grammarPoint: 'よくもまあ + Vられる + ものだ (cảm thán kinh ngạc/thán phục)',
          explanationVi:
            'Phó từ cảm thán **「よくもまあ」** luôn đi cặp với **「～ものだ」** để bày tỏ sự thán phục, kinh ngạc trước tài năng/sự việc phi thường → 「できるものだ」.',
          options: [
            { key: 'a', text: 'できることか', noteVi: 'Sai: 「ことか」 đi với từ nghi vấn (どれほど／何度), không đi với 「よくもまあ」.' },
            { key: 'b', text: 'できるものだ', noteVi: 'Đúng: Cặp cảm thán chuẩn 「よく（もまあ）～ものだ」.' },
            { key: 'c', text: 'できないものか', noteVi: 'Sai nghĩa: "ước gì làm được" không hợp ngữ cảnh đang khen tác phẩm đã hoàn thành trước mắt.' },
          ],
        },
      ],
    },
  ],
};
