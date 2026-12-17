import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson14: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-14',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}14{課|か} ～けれど — {練習|れんしゅう}',
  titleVi: 'Bài 14: Mặc dù ~ / Tuy ~ nhưng ~ (Bài tập thực hành)',
  subtitle: '24 câu luyện tập 6 mẫu ngữ pháp cốt lõi: ～にもかかわらず, ～ものの, ～ながら（も）, ～つつ（も）, ～といっても, ～からといって',
  sourcePages: 'Sách tr. 66–67 (PDF tr. 76–77) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l14-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にもかかわらず」 (Mặc dù ~ vậy mà vẫn ~).',
      focusTag: '① ～にもかかわらず',
      questions: [
        {
          id: 'skb-l14-1-1',
          number: 1,
          prompt: '{彼|かれ}は{母親|ははおや}が(___)にもかかわらず、{毎日遊|まいにちあそ}び{歩|ある}いている。',
          translationVi: 'Anh ta mặc dù mẹ đang nằm viện mà ngày nào cũng đi chơi lêu lổng.',
          correctKey: 'c',
          grammarPoint: 'Mệnh đề có chủ ngữ riêng (母親が) + Nである + にもかかわらず',
          explanationVi:
            'Vì có chủ ngữ 「母親が」 nên phía sau phải là một vị ngữ hoàn chỉnh (không thể chỉ để danh từ trần 「入院」). Trước 「にもかかわらず」, danh từ/tính từ đuôi な KHÔNG đi với 「だ」 mà phải bỏ だ hoặc dùng **「である」** → 「入院中であるにもかかわらず」.',
          options: [
            { key: 'a', text: '{入院|にゅういん}', noteVi: 'Sai: Thiếu vị ngữ sau chủ ngữ 「母親が」 (phải là 「母親の入院にもかかわらず」 mới dùng danh từ trần).' },
            { key: 'b', text: '{入院中|にゅういんちゅう}だ', noteVi: 'Sai kết nối: Không giữ 「だ」 trước 「にもかかわらず」.' },
            { key: 'c', text: '{入院中|にゅういんちゅう}である', noteVi: 'Đúng: Dạng 「Nであるにもかかわらず」 vừa đúng kết nối vừa đủ vị ngữ.' },
          ],
        },
        {
          id: 'skb-l14-1-2',
          number: 2,
          prompt: '「うるさい」と{注意|ちゅうい}されたにもかかわらず、みんな(___)。',
          translationVi: 'Mặc dù đã bị nhắc nhở là "ồn quá" rồi, vậy mà mọi người vẫn không ngừng nói chuyện phiếm.',
          correctKey: 'a',
          grammarPoint: '～にもかかわらず diễn tả kết quả trái ngược với dự đoán thông thường',
          explanationVi:
            'Bị nhắc là ồn thì đáng lẽ phải im lặng (b, c), nhưng 「にもかかわらず」 nối với **kết quả trái ngược ngoài dự đoán** → 「おしゃべりをやめない」 (vẫn không chịu ngừng nói chuyện).',
          options: [
            { key: 'a', text: 'おしゃべりをやめない', noteVi: 'Đúng: Kết quả trái ngược với việc vừa bị nhắc nhở.' },
            { key: 'b', text: '{黙|だま}っている', noteVi: 'Sai: Kết quả thuận chiều, không dùng 「にもかかわらず」.' },
            { key: 'c', text: 'しばらく{静|しず}かにした', noteVi: 'Sai: Kết quả thuận chiều.' },
          ],
        },
        {
          id: 'skb-l14-1-3',
          number: 3,
          prompt: 'このような{大雨|おおあめ}にもかかわらず、(___)。',
          translationVi: 'Mặc dù trời mưa to thế này, xin chân thành cảm ơn quý vị đã đến tham dự đông đủ.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～にもかかわらず không đi với câu yêu cầu/rủ rê',
          explanationVi:
            'Sau 「～にもかかわらず」 chỉ đi với **sự việc đã/đang xảy ra thực tế** (ようこそお集まりくださいました — cảm ơn vì đã đến), KHÔNG đi với câu mệnh lệnh, yêu cầu (集まってください) hay rủ rê (集まりましょう).',
          options: [
            { key: 'a', text: '{皆|みな}さん、{集|あつ}まってください', noteVi: 'Sai: Câu yêu cầu (働きかけの文).' },
            { key: 'b', text: 'みんなで{集|あつ}まりましょう', noteVi: 'Sai: Câu rủ rê (～ましょう).' },
            { key: 'c', text: 'ようこそお{集|あつ}まりくださいました', noteVi: 'Đúng: Lời chào cảm ơn cho sự việc thực tế mọi người đã đến.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l14-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものの」 (Tuy đã ~ nhưng sự thật lại không như mong đợi).',
      focusTag: '② ～ものの',
      questions: [
        {
          id: 'skb-l14-2-1',
          number: 1,
          prompt: '{兄|あに}はいい{会社|かいしゃ}に(___)ものの、{仕事|しごと}にはあまり{熱心|ねっしん}ではない。',
          translationVi: 'Anh trai tôi tuy đã vào làm ở một công ty tốt nhưng lại không mấy nhiệt huyết với công việc.',
          correctKey: 'b',
          grammarPoint: 'Vた + ものの (tuy đã thực hiện/đạt được điều đó rồi nhưng...)',
          explanationVi:
            'Trước 「ものの」 phải là **thể thường của động từ/tính từ** (không dùng danh từ trần 「就職」), và trong ngữ cảnh anh trai đã đi làm rồi thì phải dùng thì quá khứ **「就職した」** (tuy đã vào làm ở công ty tốt).',
          options: [
            { key: 'a', text: '{就職|しゅうしょく}する', noteVi: 'Sai thì: Đang nói về việc đã vào công ty và thái độ làm việc hiện tại.' },
            { key: 'b', text: '{就職|しゅうしょく}した', noteVi: 'Đúng: 「就職したものの」 = tuy đã xin được vào công ty tốt nhưng...' },
            { key: 'c', text: '{就職|しゅうしょく}', noteVi: 'Sai kết nối: Danh từ không gắn trực tiếp trước ものの.' },
          ],
        },
        {
          id: 'skb-l14-2-2',
          number: 2,
          prompt: 'カンさんの{気持|きも}ちは(___)ものの、{彼|かれ}の{言|い}うとおりにはしたくない。',
          translationVi: 'Tuy tôi đã hiểu được tâm trạng của anh Kan nhưng tôi không muốn làm theo ý anh ấy.',
          correctKey: 'c',
          grammarPoint: '～ものの nối 2 vế trái ngược (đã hiểu nhưng không làm theo)',
          explanationVi:
            '「ものの」 là liên từ nghịch tiếp (tuy... nhưng...). Vế sau là phủ định 「言うとおりにはしたくない」 (không muốn làm theo), nên vế trước phải là khẳng định **「理解できた」** (tuy hiểu được). Nếu chọn a hoặc b (không hiểu) sẽ thành thuận chiều.',
          options: [
            { key: 'a', text: '{理解|りかい}できない', noteVi: 'Sai logic: Không hiểu nên không làm theo là quan hệ nguyên nhân, không phải nghịch tiếp.' },
            { key: 'b', text: '{理解|りかい}できなかった', noteVi: 'Sai logic: Thuận chiều nhân quả.' },
            { key: 'c', text: '{理解|りかい}できた', noteVi: 'Đúng: Nghịch tiếp "tuy hiểu nhưng không muốn làm theo".' },
          ],
        },
        {
          id: 'skb-l14-2-3',
          number: 3,
          prompt: '{今度|こんど}の{旅行|りょこう}、{参加申|さんかもう}し{込|こ}みをしたものの、(___)。',
          translationVi: 'Chuyến du lịch lần này, tuy tôi đã đăng ký tham gia rồi nhưng vẫn đang phân vân không biết có nên đi hay không.',
          correctKey: 'a',
          grammarPoint: 'Sau ～ものの không dùng câu ý chí quyết định mạnh hay câu yêu cầu',
          explanationVi:
            'Sau 「～ものの」 thường là **thực tế/tâm trạng trái ngược** (行くかどうかまだ迷っている — vẫn đang phân vân), KHÔNG đi với câu biểu thị ý chí quyết tâm (行かないことにしよう) hay câu nhờ vả/yêu cầu (キャンセルをお願いします).',
          options: [
            { key: 'a', text: '{行|い}くかどうかまだ{迷|まよ}っている', noteVi: 'Đúng: Diễn tả trạng thái thực tế còn đang do dự.' },
            { key: 'b', text: '{行|い}かないことにしよう', noteVi: 'Sai: Câu ý chí (～よう) không đi sau ものの.' },
            { key: 'c', text: 'キャンセルをお{願|ねが}いします', noteVi: 'Sai: Câu yêu cầu/nhờ vả.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l14-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ながら（も）」 (Tuy ~ nhưng vẫn ~ — hai trạng thái trái ngược cùng tồn tại).',
      focusTag: '③ ～ながら（も）',
      questions: [
        {
          id: 'skb-l14-3-1',
          number: 1,
          prompt: '{海|うみ}の{近|ちか}くに{生|う}まれながら、わたしは(___)。',
          translationVi: 'Tuy sinh ra ở gần biển nhưng tôi lại không thích cá.',
          correctKey: 'b',
          grammarPoint: 'Vます + ながら (nghịch tiếp: sinh ra gần biển nhưng lại không thích cá)',
          explanationVi:
            '「ながら」 ở đây mang nghĩa nghịch tiếp (mặc dù ~ nhưng ~). Sinh ra ở gần biển mà lại **không thích cá** (魚が好きではない) mới tạo ra sự tương phản. Câu a và c đều thuận chiều.',
          options: [
            { key: 'a', text: '{魚|さかな}が{好|す}きだ', noteVi: 'Sai: Thuận chiều với "sinh ra gần biển".' },
            { key: 'b', text: '{魚|さかな}が{好|す}きではない', noteVi: 'Đúng: Nghịch tiếp với hoàn cảnh sinh ra gần biển.' },
            { key: 'c', text: '{魚|さかな}とともに{生|い}きてきた', noteVi: 'Sai: Thuận chiều.' },
          ],
        },
        {
          id: 'skb-l14-3-2',
          number: 2,
          prompt: '{彼女|かのじょ}は{小|ちい}さい{子供|こども}が3{人|にん}もいながら、(___)。',
          translationVi: 'Cô ấy tuy có tận 3 đứa con nhỏ nhưng vẫn làm việc bên ngoài đến tận khuya.',
          correctKey: 'a',
          grammarPoint: 'Vます + ながら + trạng thái/hành động trái ngược đáng ngạc nhiên',
          explanationVi:
            'Có tận 3 con nhỏ thì thường sẽ ở nhà chăm con, nhưng trái lại cô ấy lại **làm việc bên ngoài đến tối muộn** (夜遅くまで外で働いている) → đúng sắc thái nghịch tiếp của 「ながら」.',
          options: [
            { key: 'a', text: '{夜遅|よるおそ}くまで{外|そと}で{働|はたら}いている', noteVi: 'Đúng: Tương phản rõ rệt với việc có 3 con nhỏ.' },
            { key: 'b', text: '{子供|こども}を{大切|たいせつ}に{育|そだ}てている', noteVi: 'Sai: Thuận chiều tự nhiên.' },
            { key: 'c', text: 'いつも{子供|こども}と{一緒|いっしょ}だ', noteVi: 'Sai: Thuận chiều.' },
          ],
        },
        {
          id: 'skb-l14-3-3',
          number: 3,
          prompt: '{大雨|おおあめ}が(___)、まり{子|こ}は{自転車|じてんしゃ}で{出|で}かけた。',
          translationVi: 'Mặc dù biết rõ là trời sẽ mưa to, Mariko vẫn đạp xe đi ra ngoài.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ hai vế của ～ながら（も） phải đồng nhất',
          explanationVi:
            'Quy tắc cực quan trọng của 「～ながら（も）」: **Chủ ngữ của hai vế phải GIỐNG NHAU**. Vế sau chủ ngữ là 「まり子」 nên vế trước không thể là 「大雨が降りながら」 (chủ ngữ là 大雨 — khác chủ ngữ), mà phải là 「（まり子は）大雨が降るとわかっていながら」 (Mariko biết rõ trời sẽ mưa to).',
          options: [
            { key: 'a', text: '{降|ふ}りながら', noteVi: 'Sai: Khác chủ ngữ (vế trước là 「大雨」, vế sau là 「まり子」).' },
            { key: 'b', text: '{降|ふ}るとわかっていながら', noteVi: 'Đúng: Cùng chủ ngữ 「まり子」 (Mariko biết rõ mưa to mà vẫn đi).' },
            { key: 'c', text: '{降|ふ}りそうながら', noteVi: 'Sai: Vừa sai chủ ngữ vừa sai kết nối.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l14-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～つつ（も）」 (Tuy trong lòng nghĩ/biết ~ nhưng hành động lại trái ngược).',
      focusTag: '④ ～つつ（も）',
      questions: [
        {
          id: 'skb-l14-4-1',
          number: 1,
          prompt: 'つまらない{番組|ばんぐみ}だと{思|おも}いつつ、(___)。',
          translationVi: 'Tuy trong lòng nghĩ là chương trình chán phèo nhưng tôi vẫn lỡ xem đến tận hết.',
          correctKey: 'a',
          grammarPoint: 'Vます (động từ tâm lý: 思う・知る) + つつ + hành động trái ngược',
          explanationVi:
            '「～つつ（も）」 diễn tả sự mâu thuẫn giữa **suy nghĩ/nhận thức trong lòng** (nghĩ là chương trình chán) với **hành động thực tế** (vẫn xem đến tận cuối: 最後まで見てしまった). Câu b thuận chiều, câu c khác chủ ngữ.',
          options: [
            { key: 'a', text: '{最後|さいご}まで{見|み}てしまった', noteVi: 'Đúng: Hành động trái ngược với suy nghĩ "chương trình chán".' },
            { key: 'b', text: '{途中|とちゅう}で{見|み}るのをやめた', noteVi: 'Sai: Hành động thuận chiều với suy nghĩ.' },
            { key: 'c', text: 'いい{番組|ばんぐみ}はほかになかった', noteVi: 'Sai: Khác chủ ngữ và không phải hành động trái ngược.' },
          ],
        },
        {
          id: 'skb-l14-4-2',
          number: 2,
          prompt: '{彼|かれ}はすべてを{知|し}りつつ、(___)。',
          translationVi: 'Anh ấy tuy biết hết mọi chuyện nhưng lại không hề có ý định nói sự thật cho bất kỳ ai.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ hai vế của ～つつ（も） phải giống nhau',
          explanationVi:
            'Giống 「ながら（も）」, hai vế của 「～つつ（も）」 bắt buộc phải **cùng một chủ ngữ** (彼). Chỉ có câu b giữ nguyên chủ ngữ 「彼」 (anh ấy không định nói cho ai), còn câu a (だれも) và c (みんな) đều đổi chủ ngữ.',
          options: [
            { key: 'a', text: 'だれも{彼|かれ}に{本当|ほんとう}のことを{聞|き}こうとしなかった', noteVi: 'Sai: Đổi chủ ngữ sang 「だれも」.' },
            { key: 'b', text: 'だれにも{本当|ほんとう}のことを{話|はな}そうとしなかった', noteVi: 'Đúng: Cùng chủ ngữ 「彼」 và trái ngược với việc biết hết mọi chuyện.' },
            { key: 'c', text: 'みんなは{何|なに}も{知|し}らなかった', noteVi: 'Sai: Đổi chủ ngữ sang 「みんな」.' },
          ],
        },
        {
          id: 'skb-l14-4-3',
          number: 3,
          prompt: '{悪|わる}いと{知|し}りつつカンニングを(___)。',
          translationVi: 'Tuy biết là xấu nhưng tôi đã lỡ quay cóp mất rồi.',
          correctKey: 'a',
          grammarPoint: 'Sau ～つつ（も） không dùng mệnh lệnh, cấm đoán, ý chí rủ rê',
          explanationVi:
            'Sau 「～つつ（も）」 chỉ đi với **hành động thực tế** (してしまった), KHÔNG đi với câu cấm đoán (するな) hay ý chí rủ rê (してみよう).',
          options: [
            { key: 'a', text: 'してしまった', noteVi: 'Đúng: Diễn tả hành động thực tế đã trót làm dù biết là xấu.' },
            { key: 'b', text: 'するな', noteVi: 'Sai: Câu cấm đoán (働きかけの文).' },
            { key: 'c', text: 'してみよう', noteVi: 'Sai: Câu ý chí/rủ rê.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l14-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～といっても」 (Nói là ~ thế thôi chứ thực tế không như hình dung đâu).',
      focusTag: '⑤ ～といっても',
      questions: [
        {
          id: 'skb-l14-5-1',
          number: 1,
          prompt: '{夏休|なつやす}みといっても、(___)。',
          translationVi: 'Nói là nghỉ hè thế thôi chứ thực ra chỉ được nghỉ có 2 ngày.',
          correctKey: 'b',
          grammarPoint: 'N + といっても (thực tế khác/ít hơn so với hình ảnh thường thấy của N)',
          explanationVi:
            'Nghe 「夏休み」 (nghỉ hè) người ta thường tưởng tượng là nghỉ rất dài, nhưng 「といっても」 dùng để **đính chính rằng thực tế không được như thế** → 「休めるのは2日しかない」 (chỉ được nghỉ có 2 ngày).',
          options: [
            { key: 'a', text: '1か{月|げつ}も{休|やす}める', noteVi: 'Sai: Đúng với hình ảnh nghỉ hè dài, không có yếu tố đính chính.' },
            { key: 'b', text: '{休|やす}めるのは2{日|ふつか}しかない', noteVi: 'Đúng: Đính chính thực tế ít hơn hẳn hình dung về "nghỉ hè".' },
            { key: 'c', text: 'やりたいことがいろいろある', noteVi: 'Sai: Không phủ định hay thu hẹp hình ảnh của 「夏休み」.' },
          ],
        },
        {
          id: 'skb-l14-5-2',
          number: 2,
          prompt: '{年|とし}をとっているといっても、{父|ちち}は(___)。',
          translationVi: 'Nói là có tuổi rồi thế thôi chứ bố tôi vẫn còn khỏe mạnh lắm.',
          correctKey: 'c',
          grammarPoint: 'Vている + といっても (khác với hình dung thông thường)',
          explanationVi:
            'Nghe "có tuổi" (年をとっている) người ta hay nghĩ là già yếu, nên đính chính bằng điều trái với hình dung đó → 「まだとても元気だ」 (vẫn còn rất khỏe).',
          options: [
            { key: 'a', text: 'もう90{歳|さい}だ', noteVi: 'Sai: Càng khẳng định thêm sự già cả, không phải đính chính.' },
            { key: 'b', text: '{定年退職|ていねんたいしょく}になった', noteVi: 'Sai: Khớp với hình dung về người lớn tuổi.' },
            { key: 'c', text: 'まだとても{元気|げんき}だ', noteVi: 'Đúng: Trái với hình ảnh yếu ớt thường gắn với người có tuổi.' },
          ],
        },
        {
          id: 'skb-l14-5-3',
          number: 3,
          prompt: '{彼|かれ}と{仲|なか}がいいといっても、(___)。',
          translationVi: 'Nói là thân thiết với anh ấy thế thôi chứ tôi không hề nghĩ tới chuyện kết hôn đâu.',
          correctKey: 'a',
          grammarPoint: '～といっても + giới hạn mức độ (không tới mức như người nghe tưởng)',
          explanationVi:
            '「仲がいいといっても」 dùng để **giới hạn lại mức độ thân thiết**, tránh để đối phương hiểu lầm là sắp cưới → 「結婚は考えていない」.',
          options: [
            { key: 'a', text: '{結婚|けっこん}は{考|かんが}えていない', noteVi: 'Đúng: Làm rõ giới hạn, khác với hình dung "thân là sẽ cưới".' },
            { key: 'b', text: '{結婚|けっこん}を{考|かんが}えている', noteVi: 'Sai: Đi quá sâu theo chiều thuận, không phải đính chính.' },
            { key: 'c', text: 'よくいろいろなことを{話|はな}す', noteVi: 'Sai: Hoàn toàn đúng với hình ảnh "thân thiết".' },
          ],
        },
        {
          id: 'skb-l14-5-4',
          number: 4,
          prompt: '(___)といっても、{前|まえ}に{何回|なんかい}か{会|あ}ったことがあるだけです。',
          translationVi: 'Nói là quen biết cô ấy thế thôi chứ thực ra trước đây tôi mới chỉ gặp cô ấy vài lần thôi.',
          correctKey: 'c',
          grammarPoint: 'Aといっても、～だけです (nói là A chứ thực ra chỉ mới ở mức...)',
          explanationVi:
            'Vế sau giải thích 「前に何回か会ったことがあるだけです」 (chỉ mới gặp vài lần thôi) là để **thu hẹp phạm vi** của câu khẳng định 「彼女を知っている」 (quen biết cô ấy). Nếu điền câu phủ định (a, b) sẽ mâu thuẫn hoàn toàn.',
          options: [
            { key: 'a', text: '{彼女|かのじょ}とは{親|した}しくない', noteVi: 'Sai logic: Đã nói không thân rồi thì không cần đính chính "chỉ gặp vài lần".' },
            { key: 'b', text: '{彼女|かのじょ}を{知|し}らない', noteVi: 'Sai logic: "Không biết" mâu thuẫn với "đã gặp vài lần".' },
            { key: 'c', text: '{彼女|かのじょ}を{知|し}っている', noteVi: 'Đúng: "Nói là biết cô ấy chứ thực ra chỉ gặp vài lần thôi".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l14-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～からといって」 (Không phải cứ lấy lý do là ~ thì được phép / thì đương nhiên ~).',
      focusTag: '⑥ ～からといって',
      questions: [
        {
          id: 'skb-l14-6-1',
          number: 1,
          prompt: '{子供|こども}だからといって、(___)だめだ。',
          translationVi: 'Không phải cứ vì là trẻ con mà nuông chiều quá mức là không được đâu.',
          correctKey: 'a',
          grammarPoint: '～からといって、～てはだめだ (bác bỏ sự biện minh)',
          explanationVi:
            'Người ta hay nghĩ "vì là trẻ con nên chiều một chút cũng được", nhưng câu dùng 「からといって〜だめだ」 để **bác bỏ điều đó** → 「甘やかしてはだめだ」 (không được nuông chiều). Câu b sai nghĩa (phải dịu dàng hơn), câu c ngược logic (đối xử như người lớn không phải điều người ta suy ra từ lý do "vì là trẻ con").',
          options: [
            { key: 'a', text: '{甘|あま}やかしては', noteVi: 'Đúng: Bác bỏ việc lấy cớ trẻ con để nuông chiều.' },
            { key: 'b', text: 'もっと{優|やさ}しくしなければ', noteVi: 'Sai logic: Không phải điều bị bác bỏ của 「からといって」.' },
            { key: 'c', text: '{大人|おとな}と{同|おな}じに{扱|あつか}っては', noteVi: 'Sai logic: Trẻ con thì vốn không ai suy ra là "đối xử như người lớn".' },
          ],
        },
        {
          id: 'skb-l14-6-2',
          number: 2,
          prompt: '{成績|せいせき}がいいからといって、(___)。',
          translationVi: 'Không phải cứ vì thành tích học tập tốt mà nhất định sẽ xin được việc làm đâu.',
          correctKey: 'c',
          grammarPoint: '～からといって + phủ định một phần (～とは限らない・～わけではない)',
          explanationVi:
            'Mẫu kinh điển của N2: **「～からといって、～とは限らない」** (không phải cứ vì ~ thì nhất định sẽ ~). Câu a không có phủ định nên sai cấu trúc của 「からといって」, còn câu b (không thể xin việc) lại phủ định cực đoan sai thực tế.',
          options: [
            { key: 'a', text: '{就職|しゅうしょく}は{心配|しんぱい}ない', noteVi: 'Sai: Thiếu phủ định kết quả suy đoán từ lý do.' },
            { key: 'b', text: '{就職|しゅうしょく}ができない', noteVi: 'Sai nghĩa: Khẳng định hoàn toàn không xin được việc là vô lý.' },
            { key: 'c', text: '{就職|しゅうしょく}ができるとは{限|かぎ}らない', noteVi: 'Đúng: Phủ định một phần "không hẳn cứ học giỏi là xin được việc".' },
          ],
        },
        {
          id: 'skb-l14-6-3',
          number: 3,
          prompt: '{何|なに}をしても{自由|じゆう}だからといって、{人|ひと}に{迷惑|めいわく}を(___)。',
          translationVi: 'Không phải cứ vì được tự do làm bất cứ điều gì mà được phép gây phiền phức cho người khác đâu.',
          correctKey: 'c',
          grammarPoint: '～からといって、～てはいけない (không được lấy lý do ~ để làm việc xấu)',
          explanationVi:
            '「～からといって」 bác bỏ sự suy diễn "vì tự do nên làm phiền người khác cũng được" bằng câu cấm đoán chuẩn mực **「かけてはいけない」** (không được gây phiền phức). Câu a và b chỉ nói ý định/quá khứ cá nhân, không khớp.',
          options: [
            { key: 'a', text: 'かけないつもりだ', noteVi: 'Sai: Ý định cá nhân, không hợp sắc thái bác bỏ lý do.' },
            { key: 'b', text: 'かけなかった', noteVi: 'Sai: Sự việc quá khứ đơn thuần.' },
            { key: 'c', text: 'かけてはいけない', noteVi: 'Đúng: Cấm đoán việc vin vào cớ tự do để làm phiền người khác.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l14-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp của Bài 14.',
      focusTag: 'Tổng hợp phân biệt 1~6',
      questions: [
        {
          id: 'skb-l14-7-1',
          number: 1,
          prompt: '{父|ちち}は{会社|かいしゃ}を{経営|けいえい}しています。{会社|かいしゃ}(___){社員|しゃいん}は6{人|にん}だけです。',
          translationVi: 'Bố tôi đang điều hành một công ty. Nói là công ty thế thôi chứ nhân viên chỉ có 6 người thôi.',
          correctKey: 'b',
          grammarPoint: 'N + といっても (nói là N chứ thực tế quy mô nhỏ hơn hình dung)',
          explanationVi:
            'Thu hẹp quy mô so với hình ảnh hoành tráng của từ "công ty" (chỉ có 6 nhân viên) → chuẩn mẫu 「といっても」.',
          options: [
            { key: 'a', text: 'にもかかわらず', noteVi: 'Sai: Danh từ 「会社」 một mình không tạo sự việc nghịch tiếp.' },
            { key: 'b', text: 'といっても', noteVi: 'Đúng: "Nói là công ty thế thôi chứ..."' },
            { key: 'c', text: 'だからといって', noteVi: 'Sai: Vế sau không phải phủ định lý do.' },
          ],
        },
        {
          id: 'skb-l14-7-2',
          number: 2,
          prompt: 'あの{人|ひと}は{事実|じじつ}を(___)、わたしには{何|なに}も{言|い}わなかった。',
          translationVi: 'Người đó mặc dù biết rõ sự thật nhưng lại chẳng nói gì với tôi cả.',
          correctKey: 'a',
          grammarPoint: 'Vていながら (mặc dù đang biết ~ mà vẫn ~)',
          explanationVi:
            'Cùng chủ ngữ 「あの人」, diễn tả sự tương phản giữa việc biết sự thật (知っている) và hành động im lặng → 「知っていながら」. 「といっても」 và 「からといって」 đều sai nghĩa ở đây.',
          options: [
            { key: 'a', text: '{知|し}っていながら', noteVi: 'Đúng: "Mặc dù biết sự thật mà vẫn không nói gì".' },
            { key: 'b', text: '{知|し}っているといっても', noteVi: 'Sai: Không phải đính chính mức độ hiểu biết.' },
            { key: 'c', text: '{知|し}っているからといって', noteVi: 'Sai: Không phải phủ định quy luật nhân quả.' },
          ],
        },
        {
          id: 'skb-l14-7-3',
          number: 3,
          prompt: 'いつかスイスに{行|い}ってみたいと(___)、なかなか{行|い}くチャンスがない。',
          translationVi: 'Tuy trong lòng vẫn luôn nghĩ muốn đi Thụy Sĩ một lần, nhưng mãi vẫn chưa có cơ hội để đi.',
          correctKey: 'b',
          grammarPoint: '思いつつ (trong lòng nghĩ vậy nhưng thực tế chưa làm được)',
          explanationVi:
            'Mâu thuẫn giữa mong muốn/suy nghĩ trong lòng (行ってみたいと思う) và thực tế chưa đi được (なかなか行くチャンスがない) → chuẩn mẫu 「思いつつ」.',
          options: [
            { key: 'a', text: '{思|おも}うといっても', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: '{思|おも}いつつ', noteVi: 'Đúng: "Vẫn luôn nghĩ vậy nhưng mãi không có cơ hội".' },
            { key: 'c', text: '{思|おも}うからといって', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'skb-l14-7-4',
          number: 4,
          prompt: '{工事費|こうじひ}が{高|たか}い(___)、この{施設|しせつ}はもう3{回|かい}も{建|た}て{直|なお}しをしている。',
          translationVi: 'Mặc dù chi phí thi công rất cao, cơ sở này vẫn đã xây đi xây lại tận 3 lần rồi.',
          correctKey: 'a',
          grammarPoint: 'Aい + にもかかわらず (chấp nhận 2 vế khác chủ ngữ)',
          explanationVi:
            'Hai vế có **hai chủ ngữ khác nhau** (vế trước: 工事費, vế sau: この施設) và diễn tả nghịch tiếp mạnh → chỉ có 「にもかかわらず」 là đúng. 「ながら」 yêu cầu cùng chủ ngữ, còn 「といっても」 sai nghĩa.',
          options: [
            { key: 'a', text: 'にもかかわらず', noteVi: 'Đúng: Dùng được khi hai vế khác chủ ngữ và nghịch tiếp mạnh.' },
            { key: 'b', text: 'といっても', noteVi: 'Sai nghĩa: Không phải đính chính khái niệm "đắt".' },
            { key: 'c', text: 'ながら', noteVi: 'Sai: Hai vế khác chủ ngữ (工事費 vs この施設).' },
          ],
        },
        {
          id: 'skb-l14-7-5',
          number: 5,
          prompt: '{春|はる}が(___)、まだ{寒|さむ}い{日|ひ}が{続|つづ}く。',
          translationVi: 'Tuy nói là mùa xuân đã về rồi nhưng những ngày lạnh giá vẫn còn tiếp diễn.',
          correctKey: 'c',
          grammarPoint: '～とはいうものの (dạng nhấn mạnh của ～ものの: tuy nói là ~ nhưng...)',
          explanationVi:
            '「春が来たとはいうものの」 là cách nói cực kỳ tự nhiên và chuẩn mực (tuy nói là xuân đã về nhưng trời vẫn lạnh). Câu a thiếu phủ định đặc trưng của 「からといって」 ở vế sau, câu b 「来ながら」 sai chủ ngữ và sai sắc thái.',
          options: [
            { key: 'a', text: '{来|き}たからといって', noteVi: 'Sai: Vế sau phải là dạng phủ định (như 暖かくなるとは限らない).' },
            { key: 'b', text: '{来|き}ながら', noteVi: 'Sai: Khác chủ ngữ (春 vs 寒い日) và động từ khoảnh khắc 来る không dùng kiểu này.' },
            { key: 'c', text: '{来|き}たとはいうものの', noteVi: 'Đúng: "Tuy nói là mùa xuân đã tới nhưng..."' },
          ],
        },
      ],
    },
  ],
};
