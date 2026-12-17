import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson18: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-18',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}18{課|か} ～できない・{困難|こんなん}だ・～できる — {練習|れんしゅう}',
  titleVi: 'Bài 18: Không thể / Khó có thể / Có thể ~ (Bài tập thực hành)',
  subtitle: '25 câu luyện tập 6 mẫu ngữ pháp khả năng & khó khăn: ～がたい, ～わけにはいかない, ～かねる, ～ようがない, ～どころではない, ～得る／得ない',
  sourcePages: 'Sách tr. 84–85 (PDF tr. 94–95) · Đáp án tr. 224',
  sections: [
    {
      id: 'skb-l18-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～がたい」 (Khó lòng mà ~ về mặt tâm lý/tình cảm).',
      focusTag: '① ～がたい',
      questions: [
        {
          id: 'skb-l18-1-1',
          number: 1,
          prompt: 'これは{思|おも}い{出|で}のシャツなので、(___)がたい。',
          translationVi: 'Vì đây là chiếc áo sơ mi đầy kỷ niệm nên tôi khó lòng mà vứt đi được.',
          correctKey: 'b',
          grammarPoint: 'Vます（bỏ ます）+ がたい',
          explanationVi:
            'Cách nối của 「～がたい」 là **động từ thể ます bỏ ます** (捨て + がたい = 捨てがたい). Không nối với thể từ điển (捨てる) hay thể て (捨てて).',
          options: [
            { key: 'a', text: '{捨|す}てる', noteVi: 'Sai cách nối: Không dùng thể từ điển trước 「がたい」.' },
            { key: 'b', text: '{捨|す}て', noteVi: 'Đúng: Vます（bỏ ます）+ がたい.' },
            { key: 'c', text: '{捨|す}てて', noteVi: 'Sai cách nối: Không dùng thể て trước 「がたい」.' },
          ],
        },
        {
          id: 'skb-l18-1-2',
          number: 2,
          prompt: 'うちの{子供|こども}はまだ(___)。',
          translationVi: 'Con nhà tôi vẫn chưa biết đi (chưa thể đi được).',
          correctKey: 'c',
          grammarPoint: 'Phân biệt năng lực thể chất (歩けない) vs khó về mặt tâm lý (～がたい) / khó thao tác (～にくい)',
          explanationVi:
            'Đứa bé còn nhỏ chưa có khả năng đi lại về mặt thể chất → phải dùng thể khả năng phủ định thông thường 「歩けない」. 「歩きがたい」 sai vì 「がたい」 chỉ dùng cho rào cản tâm lý/tình cảm, còn 「歩きにくい」 dùng cho bề mặt/giày dép gây khó đi.',
          options: [
            { key: 'a', text: '{歩|ある}きがたい', noteVi: 'Sai: 「がたい」 không dùng cho năng lực thể chất.' },
            { key: 'b', text: '{歩|ある}きにくい', noteVi: 'Sai: 「にくい」 nói về tính chất vật lý gây khó khăn (như đường xấu, giày chật).' },
            { key: 'c', text: '{歩|ある}けない', noteVi: 'Đúng: Không có khả năng đi được (năng lực thể chất).' },
          ],
        },
        {
          id: 'skb-l18-1-3',
          number: 3,
          prompt: 'この{靴|くつ}は(___)。',
          translationVi: 'Đôi giày này khó đi quá.',
          correctKey: 'b',
          grammarPoint: 'Tính chất vật lý gây khó thao tác → Vます + にくい',
          explanationVi:
            'Diễn tả đặc tính vật lý của đôi giày khiến người mang cảm thấy khó bước đi → dùng 「歩きにくい」. 「歩きがたい」 không dùng cho hành động vật lý thông thường như đi bộ, còn 「歩けない」 thì chủ ngữ không phải là đôi giày.',
          options: [
            { key: 'a', text: '{歩|ある}きがたい', noteVi: 'Sai: Không dùng 「がたい」 cho đặc tính vật lý của đồ vật.' },
            { key: 'b', text: '{歩|ある}きにくい', noteVi: 'Đúng: Đôi giày có thiết kế/độ vừa khó đi.' },
            { key: 'c', text: '{歩|ある}けない', noteVi: 'Sai: Đôi giày không phải chủ thể thực hiện hành động đi.' },
          ],
        },
        {
          id: 'skb-l18-1-4',
          number: 4,
          prompt: 'みんなの{信頼|しんらい}を{裏切|うらぎ}るなんて、(___)ことだ。',
          translationVi: 'Phản bội lòng tin của mọi người là chuyện thật khó lòng tha thứ được.',
          correctKey: 'a',
          grammarPoint: '許しがたい (khó lòng tha thứ — rào cản tâm lý/đạo đức)',
          explanationVi:
            '「許しがたい」 là cách kết hợp cố định rất tự nhiên trong tiếng Nhật khi nói đến việc không thể tha thứ về mặt đạo đức/tình cảm (許しがたいことだ). 「にくい」 và 「づらい」 mang sắc thái nhẹ hơn hoặc nghiêng về khó khăn thực tế.',
          options: [
            { key: 'a', text: '{許|ゆる}しがたい', noteVi: 'Đúng: Rất tự nhiên khi nhấn mạnh không thể chấp nhận/tha thứ về mặt tâm lý.' },
            { key: 'b', text: '{許|ゆる}しにくい', noteVi: 'Không tự nhiên bằng 「許しがたい」 trong văn phong khẳng định mạnh mẽ.' },
            { key: 'c', text: '{許|ゆる}しづらい', noteVi: 'Không hợp sắc thái trang trọng, mạnh mẽ của câu.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l18-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～わけにはいかない」 (Không thể làm ~ được vì lý do xã hội/đạo đức/tâm lý).',
      focusTag: '② ～わけにはいかない',
      questions: [
        {
          id: 'skb-l18-2-1',
          number: 1,
          prompt: 'みんなが{残|のこ}って{頑張|がんば}っているのだから、わたしだけ(___)わけにはいかない。',
          translationVi: 'Vì mọi người đều đang ở lại cố gắng nên tôi không thể một mình về trước được.',
          correctKey: 'a',
          grammarPoint: 'Vる + わけにはいかない (không dùng thể khả năng trước わけにはいかない)',
          explanationVi:
            'Trước 「わけにはいかない」 dùng **động từ thể từ điển (Vる)** → 「帰るわけにはいかない」. Không dùng thể khả năng (帰れる), còn 「帰らないわけにはいかない」 lại mang nghĩa ngược ("bắt buộc phải về").',
          options: [
            { key: 'a', text: '{帰|かえ}る', noteVi: 'Đúng: Vる + わけにはいかない = không thể về.' },
            { key: 'b', text: '{帰|かえ}れる', noteVi: 'Sai cách nối: Không dùng thể khả năng trước 「わけにはいかない」.' },
            { key: 'c', text: '{帰|かえ}らない', noteVi: 'Sai nghĩa: 「帰らないわけにはいかない」 = bắt buộc phải về.' },
          ],
        },
        {
          id: 'skb-l18-2-2',
          number: 2,
          prompt: '(___)ので、{今週末|こんしゅうまつ}はドライブに{行|い}くわけにはいかない。',
          translationVi: 'Vì bị nhờ một công việc gấp nên cuối tuần này tôi không thể đi lái xe dạo chơi được.',
          correctKey: 'a',
          grammarPoint: 'Lý do xã hội/trách nhiệm (急ぎの仕事を頼まれた) → ～わけにはいかない',
          explanationVi:
            '「～わけにはいかない」 dùng khi **về mặt hoàn cảnh xã hội/trách nhiệm/lẽ thường** mình không thể làm điều đó dù muốn (bị giao việc gấp: 急ぎの仕事を頼まれた). Không dùng cho lý do vật lý tuyệt đối như không có xe (c) hay chỉ là thời tiết có vẻ xấu (b).',
          options: [
            { key: 'a', text: '{急|いそ}ぎの{仕事|しごと}を{頼|たの}まれた', noteVi: 'Đúng: Lý do trách nhiệm công việc khiến mình không thể đi chơi.' },
            { key: 'b', text: '{天気|てんき}が{悪|わる}そうな', noteVi: 'Sai sắc thái: Thời tiết xấu chỉ là lý do lựa chọn bình thường, không mang tính ràng buộc của 「わけにはいかない」.' },
            { key: 'c', text: '{車|くるま}を{持|も}っていない', noteVi: 'Sai: Lý do không đủ điều kiện vật lý thì dùng 「行けない」.' },
          ],
        },
        {
          id: 'skb-l18-2-3',
          number: 3,
          prompt: '(___)ので、{早|はや}く{結婚|けっこん}したくてもするわけにはいかないんです。',
          translationVi: 'Vì công việc vẫn chưa ổn định (chưa tìm được việc) nên dù muốn kết hôn sớm tôi cũng không thể kết hôn được.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt lý do không thể về mặt hoàn cảnh/trách nhiệm vs điều kiện tiên quyết',
          explanationVi:
            'Chưa có đối tượng (a) là điều kiện thực tế bất khả thi ("không có ai để cưới" → dùng できない), còn thích sống một mình (b) thì mâu thuẫn với 「早く結婚したくても」. Chỉ có 「まだ仕事が決まらない」 (chưa ổn định công việc) mới là lý do hoàn cảnh/trách nhiệm phù hợp với 「～わけにはいかない」.',
          options: [
            { key: 'a', text: 'まだ{相手|あいて}がいない', noteVi: 'Sai: Không có đối tượng là không thể thực hiện về mặt thực tế (結婚できない).' },
            { key: 'b', text: '{一人|ひとり}でいるのが{好|す}きな', noteVi: 'Sai logic: Mâu thuẫn với vế sau "dù muốn kết hôn sớm".' },
            { key: 'c', text: 'まだ{仕事|しごと}が{決|き}まらない', noteVi: 'Đúng: Lý do hoàn cảnh/trách nhiệm khiến không thể kết hôn dù muốn.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l18-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～かねる」 (Khó lòng mà ~ / Từ chối khéo / Không thể chịu đựng thêm).',
      focusTag: '③ ～かねる',
      questions: [
        {
          id: 'skb-l18-3-1',
          number: 1,
          prompt: 'せっかくですが、この{仕事|しごと}は(___)かねます。',
          translationVi: 'Thật quý hóa nhưng công việc này tôi e là khó lòng nhận lời được.',
          correctKey: 'b',
          grammarPoint: 'Vます（bỏ ます）+ かねる',
          explanationVi:
            'Cách nối của 「～かねる」 là **động từ thể ます bỏ ます** (引き受け + かねます). Không dùng thể từ điển (引き受ける) hay thể khả năng (引き受けられ).',
          options: [
            { key: 'a', text: '{引|ひ}き{受|う}ける', noteVi: 'Sai cách nối: Thể từ điển không đi trước 「かねる」.' },
            { key: 'b', text: '{引|ひ}き{受|う}け', noteVi: 'Đúng: Vます（bỏ ます）+ かねます (cách từ chối lịch sự).' },
            { key: 'c', text: '{引|ひ}き{受|う}けられ', noteVi: 'Sai cách nối: Không dùng thể khả năng trước 「かねる」.' },
          ],
        },
        {
          id: 'skb-l18-3-2',
          number: 2,
          prompt: '(___)、こちらではお{答|こた}えしかねます。',
          translationVi: 'Vì đó là thông tin cá nhân nên phía chúng tôi xin phép không thể trả lời được ạ.',
          correctKey: 'b',
          grammarPoint: 'Từ chối lịch sự vì quy định/lập trường (個人情報ですから)',
          explanationVi:
            '「お答えしかねます」 là cách từ chối lịch sự vì **quy định, nguyên tắc hoặc lập trường** (đó là thông tin cá nhân: それは個人情報ですから). Không dùng khi bản thân không đủ năng lực/không hiểu câu hỏi (a, c).',
          options: [
            { key: 'a', text: 'この{問題|もんだい}はとても{難|むずか}しくて', noteVi: 'Sai: Không giải được do năng lực thì dùng 「答えられません」.' },
            { key: 'b', text: 'それは{個人情報|こじんじょうほう}ですから', noteVi: 'Đúng: Lý do quy định/bảo mật phù hợp cách từ chối lịch sự 「かねます」.' },
            { key: 'c', text: '{質問|しつもん}の{意味|いみ}がわからないので', noteVi: 'Sai: Không hiểu câu hỏi không dùng 「お答えしかねます」.' },
          ],
        },
        {
          id: 'skb-l18-3-3',
          number: 3,
          prompt: '{太郎|たろう}は{練習|れんしゅう}の{厳|きび}しさに{耐|た}えかねて、(___)。',
          translationVi: 'Vì không thể chịu nổi sự khắc nghiệt của việc tập luyện nên Taro đã bỏ câu lạc bộ bóng đá mất rồi.',
          correctKey: 'a',
          grammarPoint: '耐えかねて (không thể chịu đựng thêm được nữa nên đã...)',
          explanationVi:
            '「耐えかねて」 nghĩa là "không thể chịu đựng nổi nữa" → kết quả hợp logic là đã bỏ cuộc 「サッカー部を辞めてしまった」. Câu b và c đều trái ngược hoàn toàn về nghĩa.',
          options: [
            { key: 'a', text: 'サッカー{部|ぶ}を{辞|や}めてしまった', noteVi: 'Đúng: Không chịu nổi cường độ tập luyện nên đã rời câu lạc bộ.' },
            { key: 'b', text: 'サッカー{部|ぶ}に{入|はい}りたがっている', noteVi: 'Sai logic: Đang tập trong CLB mà chịu không nổi thì không thể là "muốn vào".' },
            { key: 'c', text: 'サッカー{部|ぶ}のレギュラー{選手|せんしゅ}になった', noteVi: 'Sai logic: Trái ngược với "không chịu đựng nổi".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l18-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ようがない」 (Không có cách nào để ~ / Đành bó tay).',
      focusTag: '④ ～ようがない',
      questions: [
        {
          id: 'skb-l18-4-1',
          number: 1,
          prompt: '{東京|とうきょう}は{人|ひと}が{多|おお}いので、{渋滞|じゅうたい}や{混雑|こんざつ}は(___)ようがない。',
          translationVi: 'Vì Tokyo đông người nên tình trạng kẹt xe và đông đúc là không có cách nào tránh khỏi.',
          correctKey: 'b',
          grammarPoint: 'Vます（bỏ ます）+ ようがない',
          explanationVi:
            'Cách nối của 「～ようがない」 là **động từ thể ます bỏ ます** (避け + ようがない = 避けようがない). Không dùng thể từ điển (避ける) hay thể khả năng (避けられ).',
          options: [
            { key: 'a', text: '{避|さ}ける', noteVi: 'Sai cách nối: Thể từ điển không nối với 「ようがない」.' },
            { key: 'b', text: '{避|さ}け', noteVi: 'Đúng: 「避けようがない」 = không có cách nào tránh được.' },
            { key: 'c', text: '{避|さ}けられ', noteVi: 'Sai cách nối: Không dùng thể khả năng trước 「ようがない」.' },
          ],
        },
        {
          id: 'skb-l18-4-2',
          number: 2,
          prompt: '{日本語|にほんご}の{勉強|べんきょう}を{始|はじ}めたばかりのトムさんには(___)だろう。',
          translationVi: 'Đối với anh Tom—người vừa mới bắt đầu học tiếng Nhật—thì chắc hẳn là chưa thể viết được chữ Kanji khó đâu.',
          correctKey: 'a',
          grammarPoint: 'Phân biệt năng lực cá nhân (書けない) vs không có phương cách/phương tiện (～ようがない)',
          explanationVi:
            'Vừa mới học tiếng Nhật nên chưa có kỹ năng/năng lực viết chữ Kanji khó → dùng thể khả năng phủ định 「難しい漢字は書けない」. 「書きようがない」 chỉ dùng khi không có phương pháp/công cụ (ví dụ không có bút, không biết đề tài), không dùng cho trình độ cá nhân.',
          options: [
            { key: 'a', text: '{難|むずか}しい{漢字|かんじ}は{書|か}けない', noteVi: 'Đúng: Nói về giới hạn năng lực học tập của người mới bắt đầu.' },
            { key: 'b', text: '{難|むずか}しい{漢字|かんじ}の{書|か}きようがない', noteVi: 'Sai sắc thái: 「～ようがない」 dùng khi hoàn cảnh không có cách nào làm, không phải thiếu trình độ.' },
            { key: 'c', text: '{難|むずか}しい{漢字|かんじ}を{書|か}けようがない', noteVi: 'Sai ngữ pháp: Không dùng thể khả năng 「書け」 + 「ようがない」.' },
          ],
        },
        {
          id: 'skb-l18-4-3',
          number: 3,
          prompt: 'おいしそうなお{弁当|べんとう}だったけど、(___)ので、{食|た}べようがなかった。',
          translationVi: 'Đó là một hộp cơm trông rất ngon, nhưng vì chẳng có đũa mà cũng chẳng có thìa nên tôi chẳng có cách nào ăn được.',
          correctKey: 'a',
          grammarPoint: 'Không có phương tiện/cách thức → ～ようがない',
          explanationVi:
            '「食べようがなかった」 nhấn mạnh **không có cách nào/phương tiện nào để ăn** (không có đũa lẫn thìa: はしもスプーンもなかった). Đau bụng (b) hay không có thời gian (c) chỉ là lý do khiến không ăn được (食べられなかった) chứ không phải "không có cách thức ăn".',
          options: [
            { key: 'a', text: 'はしもスプーンもなかった', noteVi: 'Đúng: Thiếu dụng cụ khiến không có cách nào để ăn.' },
            { key: 'b', text: 'おなかが{痛|いた}かった', noteVi: 'Sai sắc thái: Lý do sức khỏe dùng 「食べられなかった」.' },
            { key: 'c', text: '{時間|じかん}がなかった', noteVi: 'Sai sắc thái: Thiếu thời gian dùng 「食べられなかった」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l18-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～どころではない」 (Không phải lúc để ~ / Hoàn cảnh không cho phép ~).',
      focusTag: '⑤ ～どころではない',
      questions: [
        {
          id: 'skb-l18-5-1',
          number: 1,
          prompt: '{趣味|しゅみ}はスキーだが、{去年|きょねん}はずっと{忙|いそが}しくて、スキーに(___)どころではなかった。',
          translationVi: 'Sở thích của tôi là trượt tuyết, nhưng năm ngoái bận rộn suốt nên chẳng còn tâm trí/thời gian đâu mà đi trượt tuyết nữa.',
          correctKey: 'a',
          grammarPoint: 'Vる / N + どころではない',
          explanationVi:
            'Trước 「どころではない」 chỉ dùng **động từ thể từ điển (Vる)** hoặc Danh từ → 「行くどころではなかった」. Không dùng thể khả năng (行ける) hay thể quá khứ (行った).',
          options: [
            { key: 'a', text: '{行|い}く', noteVi: 'Đúng: Vる + どころではなかった.' },
            { key: 'b', text: '{行|い}ける', noteVi: 'Sai cách nối: Không dùng thể khả năng trước 「どころではない」.' },
            { key: 'c', text: '{行|い}った', noteVi: 'Sai cách nối: Không dùng thể quá khứ Vた trước 「どころではない」.' },
          ],
        },
        {
          id: 'skb-l18-5-2',
          number: 2,
          prompt: '(___)、{仕事|しごと}どころではない。',
          translationVi: 'Tôi đang bị sốt nên chẳng còn sức đâu mà làm việc nữa.',
          correctKey: 'b',
          grammarPoint: 'Tình huống khẩn cấp/sức khỏe khiến không thể làm việc bình thường → ～どころではない',
          explanationVi:
            '「仕事どころではない」 diễn tả tình trạng bản thân không đủ sức lực/tinh thần/thời gian do một vấn đề nghiêm trọng hơn (đang bị sốt: 熱があって). Nội dung khó (a) hay lương thấp (c) không phải tình huống cấp bách khiến bỏ ngang mọi việc.',
          options: [
            { key: 'a', text: '{内容|ないよう}が{難|むずか}しくて', noteVi: 'Sai sắc thái: Nội dung khó không khiến "không phải lúc làm việc".' },
            { key: 'b', text: '{熱|ねつ}があって', noteVi: 'Đúng: Đang sốt nên sức khỏe không cho phép làm việc.' },
            { key: 'c', text: '{給料|きゅうりょう}が{安|やす}くて', noteVi: 'Sai sắc thái: Lương thấp không phải hoàn cảnh cấp bách.' },
          ],
        },
        {
          id: 'skb-l18-5-3',
          number: 3,
          prompt: '(___)、この{本|ほん}を{読|よ}むどころではなかった。',
          translationVi: 'Vì có khách đến nên tôi chẳng còn rảnh rỗi đâu mà đọc cuốn sách này.',
          correctKey: 'a',
          grammarPoint: 'Có việc khác chiếm hết thời gian/tâm trí (来客があって) → ～どころではない',
          explanationVi:
            'Vì có khách tới (来客があって) nên phải tiếp khách, không có thời gian/tâm trí đọc sách → dùng 「読むどころではなかった」. Chữ nhỏ (b) hay không có kính (c) là trở ngại vật lý trực tiếp khiến không đọc được (読めなかった).',
          options: [
            { key: 'a', text: '{来客|らいきゃく}があって', noteVi: 'Đúng: Bận tiếp khách nên không có hoàn cảnh/tâm trí để đọc sách.' },
            { key: 'b', text: '{字|じ}が{小|ちい}さくて', noteVi: 'Sai: Trở ngại trực tiếp về thị giác dùng 「読みにくい／読めない」.' },
            { key: 'c', text: '{眼鏡|めがね}がなくて', noteVi: 'Sai: Thiếu công cụ đọc sách dùng 「読めなかった」.' },
          ],
        },
        {
          id: 'skb-l18-5-4',
          number: 4,
          prompt: 'のどが{痛|いた}くて、(___)どころではない。',
          translationVi: 'Đau họng quá nên chẳng còn hơi sức đâu mà hát karaoke nữa.',
          correctKey: 'a',
          grammarPoint: '～どころではない đi với hoạt động đòi hỏi trạng thái tốt/hào hứng (カラオケで歌う)',
          explanationVi:
            'Đau họng nên hoàn toàn không thể làm hoạt động cần giọng khỏe/vui chơi như 「カラオケで歌う」 (hát karaoke). Phát ra giọng nhỏ (b) không đủ tương phản mạnh, còn uống thuốc (c) lại là việc NÊN làm khi đau họng.',
          options: [
            { key: 'a', text: 'カラオケで{歌|うた}う', noteVi: 'Đúng: Không phải lúc/không đủ sức để hát karaoke.' },
            { key: 'b', text: '{小|ちい}さい{声|こえ}を{出|だ}す', noteVi: 'Sai sắc thái: Không hợp ngữ cảnh loại trừ mạnh của 「どころではない」.' },
            { key: 'c', text: '{薬|くすり}を{飲|の}む', noteVi: 'Sai logic: Đau họng thì càng phải uống thuốc.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l18-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～得る（うる／える）・～得ない（えない）」 (Có khả năng ~ / Không thể nào ~).',
      focusTag: '⑥ ～得る・～得ない',
      questions: [
        {
          id: 'skb-l18-6-1',
          number: 1,
          prompt: '{危機|きき}はチャンスにも(___){得|う}る。',
          translationVi: 'Khủng hoảng cũng có thể trở thành cơ hội.',
          correctKey: 'b',
          grammarPoint: 'Vます（bỏ ます）+ 得る（うる／える）',
          explanationVi:
            'Cách nối của 「～得る」 là **động từ thể ます bỏ ます** (なり + 得る = なり得る). Không dùng thể từ điển (なる) hay thể khả năng (なれ).',
          options: [
            { key: 'a', text: 'なる', noteVi: 'Sai cách nối: Không dùng thể từ điển trước 「得る」.' },
            { key: 'b', text: 'なり', noteVi: 'Đúng: 「なり得る」 = có khả năng trở thành.' },
            { key: 'c', text: 'なれ', noteVi: 'Sai cách nối: Không dùng thể khả năng/mệnh lệnh.' },
          ],
        },
        {
          id: 'skb-l18-6-2',
          number: 2,
          prompt: 'どんな{場合|ばあい}でも{事故|じこ}は(___)。',
          translationVi: 'Trong bất cứ hoàn cảnh nào thì tai nạn cũng đều có khả năng xảy ra.',
          correctKey: 'c',
          grammarPoint: 'Khả năng xảy ra của sự việc vô ý chí (事故は起こり得る)',
          explanationVi:
            '「起こる」 (xảy ra) là động từ vô ý chí nên KHÔNG chia sang thể khả năng 「起これる」 hay 「起こることができる」. Để diễn tả "có khả năng xảy ra", tiếng Nhật bắt buộc dùng 「起こり得る」.',
          options: [
            { key: 'a', text: '{起|お}これる', noteVi: 'Sai ngữ pháp: Động từ vô ý chí 「起こる」 không chia thể khả năng thông thường.' },
            { key: 'b', text: '{起|お}こることができる', noteVi: 'Sai: 「ことができる」 chỉ dùng cho hành động có ý chí hoặc năng lực.' },
            { key: 'c', text: '{起|お}こり{得|う}る', noteVi: 'Đúng: 「起こり得る」 = có khả năng xảy ra.' },
          ],
        },
        {
          id: 'skb-l18-6-3',
          number: 3,
          prompt: 'この{子|こ}はまだ(___)。',
          translationVi: 'Đứa bé này vẫn chưa biết đọc chữ.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt năng lực cá nhân (字が読めない) vs khả năng lý thuyết (～得ない)',
          explanationVi:
            'Nói về năng lực cá nhân của một đứa trẻ (chưa biết đọc chữ) phải dùng thể khả năng thông thường 「字が読めない」. 「～得ない」 chỉ dùng cho khả năng xảy ra trên phương diện logic/khách quan, không dùng cho kỹ năng cá nhân.',
          options: [
            { key: 'a', text: '{字|じ}を{読|よ}み{得|え}ない', noteVi: 'Sai: 「～得ない」 không dùng để nói về năng lực/kỹ năng cá nhân.' },
            { key: 'b', text: '{字|じ}が{読|よ}めない', noteVi: 'Đúng: Thể khả năng phủ định chỉ năng lực của đứa trẻ.' },
            { key: 'c', text: '{字|じ}を{読|よ}むことができ{得|え}ない', noteVi: 'Sai ngữ pháp: Trùng lặp biểu hiện khả năng.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l18-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp của Bài 18.',
      focusTag: 'Tổng hợp phân biệt 1~6',
      questions: [
        {
          id: 'skb-l18-7-1',
          number: 1,
          prompt: '{風邪|かぜ}を{引|ひ}いたので、{学校|がっこう}に(___)。',
          translationVi: 'Vì bị cảm cúm nên tôi không thể đến trường được.',
          correctKey: 'a',
          grammarPoint: 'Bệnh tật/thể chất không thể đi học → thể khả năng thông thường 行けません',
          explanationVi:
            'Bị cảm không thể đi học là lý do sức khỏe thông thường → dùng 「行けません」. 「行きかねます」 dùng để từ chối lời mời/đề nghị lịch sự, còn 「行きがたい」 chỉ rào cản tâm lý.',
          options: [
            { key: 'a', text: '{行|い}けません', noteVi: 'Đúng: Không thể đi vì lý do sức khỏe.' },
            { key: 'b', text: '{行|い}きかねます', noteVi: 'Sai: Dùng để từ chối lịch sự, không hợp ngữ cảnh bị cảm nghỉ học.' },
            { key: 'c', text: '{行|い}きがたいです', noteVi: 'Sai: Không phải khó đi về mặt tâm lý.' },
          ],
        },
        {
          id: 'skb-l18-7-2',
          number: 2,
          prompt: '{夜遅|よるおそ}くなり、わたしは{子供|こども}の{帰|かえ}りを(___)、{駅|えき}まで{迎|むか}えに{行|い}った。',
          translationVi: 'Trời đã khuya, tôi không thể chờ con về thêm được nữa nên đã ra tận ga đón.',
          correctKey: 'c',
          grammarPoint: '待ちかねて (không thể chờ nổi thêm nữa)',
          explanationVi:
            '「待ちかねて」 là cụm cố định rất hay gặp trong JLPT N2, mang nghĩa "sốt ruột không thể chờ thêm được nữa". 「待ち得なくて」 và 「待ちようがなくて」 đều sai sắc thái.',
          options: [
            { key: 'a', text: '{待|ま}ち{得|え}なくて', noteVi: 'Sai: Không dùng 「得る」 với sắc thái sốt ruột không chờ nổi.' },
            { key: 'b', text: '{待|ま}ちようがなくて', noteVi: 'Sai: Không phải "không có phương pháp chờ".' },
            { key: 'c', text: '{待|ま}ちかねて', noteVi: 'Đúng: Cụm cố định 「待ちかねて」 = không chờ thêm được nữa.' },
          ],
        },
        {
          id: 'skb-l18-7-3',
          number: 3,
          prompt: 'サラダは{野菜|やさい}を{切|き}って{混|ま}ぜるだけだから、だれでも(___)。',
          translationVi: 'Món salad chỉ cần cắt rau rồi trộn lên thôi nên ai làm cũng chẳng có cách nào thất bại được đâu.',
          correctKey: 'a',
          grammarPoint: '失敗のしようがない (không có cách nào để thất bại được — cực kỳ đơn giản)',
          explanationVi:
            'Cấu trúc 「N（danh động từ）+ のしようがない」 (失敗のしようがない = không thể nào thất bại được) dùng để nhấn mạnh việc quá đơn giản. 「失敗できない」 sai nghĩa ("không được phép thất bại"), còn 「失敗しかねる」 mang nghĩa không tự nhiên.',
          options: [
            { key: 'a', text: '{失敗|しっぱい}のしようがない', noteVi: 'Đúng: Quá đơn giản đến mức muốn thất bại cũng không có cách nào.' },
            { key: 'b', text: '{失敗|しっぱい}できない', noteVi: 'Sai nghĩa: Thường mang nghĩa "không được phép thất bại".' },
            { key: 'c', text: '{失敗|しっぱい}しかねる', noteVi: 'Sai sắc thái: Không dùng 「かねる」 theo nghĩa này.' },
          ],
        },
        {
          id: 'skb-l18-7-4',
          number: 4,
          prompt: '{雨|あめ}が{降|ふ}っているので、{散歩|さんぽ}に(___)。',
          translationVi: 'Vì trời đang mưa nên tôi không thể đi dạo được.',
          correctKey: 'c',
          grammarPoint: 'Trở ngại thời tiết thông thường → 行けない',
          explanationVi:
            'Trời mưa không thể đi dạo là điều kiện ngoại cảnh thông thường → dùng 「行けない」. Không phải rào cản tâm lý (行きがたい) hay ràng buộc trách nhiệm xã hội (行くわけにはいかない).',
          options: [
            { key: 'a', text: '{行|い}きがたい', noteVi: 'Sai: Không phải khó đi về mặt tình cảm/tâm lý.' },
            { key: 'b', text: '{行|い}くわけにはいかない', noteVi: 'Sai: Không có ràng buộc đạo đức hay xã hội nào ở đây.' },
            { key: 'c', text: '{行|い}けない', noteVi: 'Đúng: Không thể đi dạo do trời mưa.' },
          ],
        },
        {
          id: 'skb-l18-7-5',
          number: 5,
          prompt: '{歌手|かしゅ}になるのは{難|むずか}しいとわかっているが、{会社|かいしゃ}も{辞|や}めてしまったのだから、(___)。',
          translationVi: 'Tôi biết trở thành ca sĩ rất khó, nhưng vì đã nghỉ việc ở công ty rồi nên giờ không thể bỏ cuộc được.',
          correctKey: 'b',
          grammarPoint: 'あきらめるわけにはいかない (không thể bỏ cuộc được vì hoàn cảnh/quyết tâm đã đặt cược)',
          explanationVi:
            'Vì đã đánh đổi nghỉ việc ở công ty rồi nên về mặt hoàn cảnh/trách nhiệm với chính lựa chọn của mình, không thể từ bỏ được → 「あきらめるわけにはいかない」. 「あきらめようがない」 và 「あきらめがたい」 không hợp bằng với lý do ràng buộc 「会社も辞めてしまったのだから」.',
          options: [
            { key: 'a', text: 'あきらめようがない', noteVi: 'Sai: Không phải "không có cách nào để bỏ cuộc".' },
            { key: 'b', text: 'あきらめるわけにはいかない', noteVi: 'Đúng: Hoàn cảnh đã nghỉ việc khiến bản thân không thể cho phép mình từ bỏ.' },
            { key: 'c', text: 'あきらめがたい', noteVi: 'Sai sắc thái: 「がたい」 chỉ lưu luyến cảm tính, không mạnh mẽ bằng lý lẽ 「～のだから～わけにはいかない」.' },
          ],
        },
      ],
    },
  ],
};
