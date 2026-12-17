import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson21: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-21',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}21{課|か} {強|つよ}く{言|い}う・{軽|かる}く{言|い}う — {練習|れんしゅう}',
  titleVi: 'Bài 21: Nói nhấn mạnh / Nói giảm nhẹ (Bài tập thực hành)',
  subtitle: '26 câu luyện tập 6 mẫu ngữ pháp: ～くらい／ぐらい, ～など／なんか／なんて, ～まで／てまで, ～として～ない, ～さえ, ～てでも',
  sourcePages: 'Sách tr. 98–99 (PDF tr. 108–109) · Đáp án tr. 224',
  sections: [
    {
      id: 'skb-l21-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～くらい（で）／～ぐらい」 (Chỉ mới mức độ nhẹ như ~ mà đã...).',
      focusTag: '① ～くらい・～ぐらい',
      questions: [
        {
          id: 'skb-l21-1-1',
          number: 1,
          prompt: '100メートル{走|はし}ったくらいで(___)なんて、{運動不足|うんどうぶそく}だ。',
          translationVi: 'Mới chạy có 100 mét mà đã mệt lả rồi thì đúng là thiếu vận động.',
          correctKey: 'a',
          grammarPoint: 'Vた + くらいで (chỉ mới ở mức nhẹ mà đã...)',
          explanationVi:
            '「～くらいで」 dùng để xem nhẹ mức độ phía trước ("chỉ mới chạy có 100m"), kéo theo đánh giá bất ngờ/chê trách ở vế sau ("vậy mà đã mệt rồi thì đúng là thiếu vận động").',
          options: [
            { key: 'a', text: '{疲|つか}れてしまった', noteVi: 'Đúng: Hợp logic "mới chạy 100m đã mệt → thiếu vận động".' },
            { key: 'b', text: 'まだ{走|はし}れる', noteVi: 'Sai nghĩa: "vẫn còn chạy được" mâu thuẫn với "thiếu vận động".' },
            { key: 'c', text: 'もっと{走|はし}ろう', noteVi: 'Sai nghĩa: Câu rủ rê/ý chí không khớp với 「なんて、運動不足だ」.' },
          ],
        },
        {
          id: 'skb-l21-1-2',
          number: 2,
          prompt: 'メールの{返事|へんじ}を1{件|けん}{書|か}くくらい(___)。',
          translationVi: 'Chuyện viết trả lời có một bức email thì đơn giản thôi mà.',
          correctKey: 'b',
          grammarPoint: 'Vる + くらい (chỉ cỡ việc ~ thì quá nhẹ nhàng)',
          explanationVi:
            '「～くらい」 mang sắc thái coi nhẹ sự việc ("chỉ viết trả lời 1 email thôi mà"), nên vế sau phải mang nghĩa dễ dàng/đơn giản (簡単でしょう).',
          options: [
            { key: 'a', text: '{大変|たいへん}ですよ', noteVi: 'Sai sắc thái: 「くらい」 coi nhẹ sự việc nên không đi với "vất vả".' },
            { key: 'b', text: '{簡単|かんたん}でしょう', noteVi: 'Đúng: Hợp sắc thái coi nhẹ "chỉ cỡ đó thì đơn giản thôi".' },
            { key: 'c', text: '1{時間|じかん}かかりました', noteVi: 'Sai nghĩa: Mất 1 tiếng không khớp với ý coi nhẹ.' },
          ],
        },
        {
          id: 'skb-l21-1-3',
          number: 3,
          prompt: 'わたしは(___)くらいで{薬|くすり}は{飲|の}まない。',
          translationVi: 'Tôi thì chỉ bị cảm xoàng thôi sẽ không uống thuốc đâu.',
          correctKey: 'a',
          grammarPoint: 'Mức độ nhẹ + くらいで～ない',
          explanationVi:
            'Trước 「くらいで」 phải là một mức độ/sự việc mà người nói coi là nhẹ, không đáng kể (風邪を引いた - bị cảm xoàng). 「病気になった」 quá chung chung/nặng, còn 「熱がない」 (không sốt) thì vốn dĩ không cần uống thuốc.',
          options: [
            { key: 'a', text: '{風邪|かぜ}を{引|ひ}いた', noteVi: 'Đúng: Bị cảm nhẹ là mức độ nhỏ không đáng để uống thuốc.' },
            { key: 'b', text: '{病気|びょうき}になった', noteVi: 'Sai sắc thái: "Bị bệnh" nói chung không mang nghĩa bệnh nhẹ.' },
            { key: 'c', text: '{熱|ねつ}がない', noteVi: 'Sai logic: Không sốt thì không ai nói "chỉ mức không sốt mà không uống thuốc".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l21-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～など・～なんか・～なんて」 (Thứ như ~ thì... — sắc thái coi nhẹ, chê bai).',
      focusTag: '② ～など・～なんか・～なんて',
      questions: [
        {
          id: 'skb-l21-2-1',
          number: 1,
          prompt: 'お{金|かね}など(___)と{思|おも}っていた{時|とき}もあった。',
          translationVi: 'Cũng đã có thời tôi nghĩ rằng thứ như tiền bạc thì chẳng cần thiết.',
          correctKey: 'b',
          grammarPoint: 'N + など (thứ như ~ thì chẳng đáng gì)',
          explanationVi:
            '「お金など」 thể hiện thái độ xem nhẹ/phủ nhận giá trị của tiền bạc, do đó vế sau phải mang nghĩa tiêu cực/phủ định như 「必要ない」 (không cần thiết).',
          options: [
            { key: 'a', text: 'たくさん{欲|ほ}しい', noteVi: 'Sai sắc thái: Mong muốn nhiều không đi với thái độ coi nhẹ 「など」.' },
            { key: 'b', text: '{必要|ひつよう}ない', noteVi: 'Đúng: Khớp với sắc thái xem nhẹ tiền bạc.' },
            { key: 'c', text: 'どんどんなくなってしまう', noteVi: 'Sai nghĩa: Mô tả thực tế mất tiền không hợp với sắc thái 「お金など」.' },
          ],
        },
        {
          id: 'skb-l21-2-2',
          number: 2,
          prompt: 'カップラーメンなんか(___)。',
          translationVi: 'Thứ như mì ly thì tôi chẳng muốn ăn mỗi ngày đâu.',
          correctKey: 'a',
          grammarPoint: 'N + なんか (văn nói, coi nhẹ/chê bai)',
          explanationVi:
            '「～なんか」 trong ngữ cảnh đánh giá một đồ vật thường mang sắc thái chê bai hoặc không coi trọng, nên vế sau mang ý tiêu cực 「毎日は食べたくない」.',
          options: [
            { key: 'a', text: '{毎日|まいにち}は{食|た}べたくない', noteVi: 'Đúng: Khớp sắc thái chê/không thích của 「なんか」.' },
            { key: 'b', text: '{安|やす}くて{便利|べんり}でいい', noteVi: 'Sai sắc thái: Khen ngợi không đi với 「なんか」 mang nghĩa coi thường.' },
            { key: 'c', text: 'わたしは{好|す}きだ', noteVi: 'Sai sắc thái: Không dùng 「なんか」 khi nói thích một cách tích cực.' },
          ],
        },
        {
          id: 'skb-l21-2-3',
          number: 3,
          prompt: '{漫画|まんが}なんて(___)。',
          translationVi: 'Thứ như truyện tranh thì vứt quách đi cho rồi.',
          correctKey: 'c',
          grammarPoint: 'N + なんて (coi thường, hạ thấp giá trị)',
          explanationVi:
            '「漫画なんて」 thể hiện thái độ coi thường truyện tranh, nên đi với mệnh lệnh mang ý vứt bỏ 「捨ててしまえ」.',
          options: [
            { key: 'a', text: '{大切|たいせつ}にとっておけ', noteVi: 'Sai sắc thái: Giữ gìn cẩn thận mâu thuẫn với 「なんて」.' },
            { key: 'b', text: 'たくさん{読|よ}んでみろ', noteVi: 'Sai sắc thái: Khuyên đọc nhiều mâu thuẫn với ý coi nhẹ.' },
            { key: 'c', text: '{捨|す}ててしまえ', noteVi: 'Đúng: Khớp hoàn toàn sắc thái xem thường của 「漫画なんて」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l21-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～まで・～てまで」 (Đến cả mức cực đoan như ~).',
      focusTag: '③ ～まで・～てまで',
      questions: [
        {
          id: 'skb-l21-3-1',
          number: 1,
          prompt: '(___)までそのコンサートを{見|み}に{行|い}きたかったんですか。',
          translationVi: 'Cậu muốn đi xem buổi hòa nhạc đó đến mức phải nói dối bố mẹ cơ à?',
          correctKey: 'a',
          grammarPoint: 'Vて + まで (làm đến cả việc cực đoan ~ để...)',
          explanationVi:
            '「～てまで」 nhấn mạnh việc dùng một hành động cực đoan, bất thường (như nói dối bố mẹ: 親にうそをついて) để đạt mục đích. Hỏi ý kiến bố mẹ (相談して) là việc bình thường, còn 「止められて」 là bị động không phải hành động chủ động dùng làm phương tiện.',
          options: [
            { key: 'a', text: '{親|おや}にうそをついて', noteVi: 'Đúng: Hành động cực đoan, gây ngạc nhiên.' },
            { key: 'b', text: '{親|おや}に{止|と}められて', noteVi: 'Sai: Bị ngăn cản không hợp cấu trúc phương tiện 「～てまで」.' },
            { key: 'c', text: '{親|おや}と{相談|そうだん}して', noteVi: 'Sai sắc thái: Việc hoàn toàn bình thường, không mang tính cực đoan.' },
          ],
        },
        {
          id: 'skb-l21-3-2',
          number: 2,
          prompt: '{昨日|きのう}のマラソン{大会|たいかい}には、(___)まで{参加|さんか}した。',
          translationVi: 'Ở giải chạy marathon hôm qua, đến cả cụ già 90 tuổi cũng tham gia.',
          correctKey: 'c',
          grammarPoint: 'N (ví dụ cực đoan/bất ngờ) + まで',
          explanationVi:
            '「～まで」 dùng để nêu một ví dụ cực đoan, gây bất ngờ nhất. Trong giải marathon, phụ nữ trẻ hay học sinh cấp 3 tham gia là bình thường; cụ già 90 tuổi (90歳のお年寄り) mới là ví dụ cực đoan đáng ngạc nhiên.',
          options: [
            { key: 'a', text: '{若|わか}い{女性|じょせい}', noteVi: 'Sai sắc thái: Đối tượng bình thường, không bất ngờ.' },
            { key: 'b', text: '{高校生|こうこうせい}', noteVi: 'Sai sắc thái: Học sinh cấp 3 tham gia marathon là chuyện bình thường.' },
            { key: 'c', text: '90{歳|さい}のお{年寄|としよ}り', noteVi: 'Đúng: Ví dụ cực đoan, gây bất ngờ nhất.' },
          ],
        },
        {
          id: 'skb-l21-3-3',
          number: 3,
          prompt: 'うちの{母|はは}は{料理好|りょうりず}きで、(___)まで{自分|じぶん}で{作|つく}る。',
          translationVi: 'Mẹ tôi rất thích nấu ăn, đến cả đậu phụ bà cũng tự làm.',
          correctKey: 'b',
          grammarPoint: 'N (mức độ cực đoan) + まで',
          explanationVi:
            'Bữa tối (晩ご飯) hay salad (サラダ) tự làm ở nhà là chuyện thường tình. Đậu phụ (豆腐) vốn thường mua sẵn, nên tự làm cả đậu phụ mới là mức độ cực đoan hợp với 「～まで」.',
          options: [
            { key: 'a', text: '{晩|ばん}ご{飯|はん}', noteVi: 'Sai sắc thái: Tự nấu cơm tối là chuyện bình thường.' },
            { key: 'b', text: '{豆腐|とうふ}', noteVi: 'Đúng: Thứ bình thường phải mua mà cũng tự làm → cực đoan.' },
            { key: 'c', text: 'サラダ', noteVi: 'Sai sắc thái: Tự làm salad không có gì đặc biệt.' },
          ],
        },
        {
          id: 'skb-l21-3-4',
          number: 4,
          prompt: 'お{金|かね}を{借|か}りてまで{車|くるま}を(___)。',
          translationVi: 'Không cần thiết phải vay tiền để mua ô tô đâu.',
          correctKey: 'a',
          grammarPoint: 'Vてまで + 必要はない (không cần phải đến mức...)',
          explanationVi:
            '「～てまで」 thường đi với câu phủ định/nhận xét phê phán như 「～必要はない」 (không cần thiết phải đến mức vay tiền mua xe). Nếu muốn nói quyết tâm "dù phải vay tiền cũng muốn mua" thì phải dùng 「～てでも」(mục 6).',
          options: [
            { key: 'a', text: '{買|か}う{必要|ひつよう}はない', noteVi: 'Đúng: 「～てまで～必要はない」 là cách kết hợp rất tự nhiên.' },
            { key: 'b', text: '{買|か}いたい', noteVi: 'Sai: Muốn nhấn mạnh quyết tâm/nguyện vọng phải dùng 「借りてでも」.' },
            { key: 'c', text: '{買|か}わなかった', noteVi: 'Sai sắc thái: Không tự nhiên khi kể đơn thuần sự việc đã không mua.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l21-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～として～ない」 (Dù chỉ một đơn vị nhỏ nhất cũng hoàn toàn không).',
      focusTag: '④ ～として～ない',
      questions: [
        {
          id: 'skb-l21-4-1',
          number: 1,
          prompt: '{今|いま}まで(___)としてあの{人|ひと}のことを{思|おも}い{出|だ}さない{日|ひ}はなかった。',
          translationVi: 'Từ trước đến nay chưa từng có lấy một ngày nào mà tôi không nhớ đến người ấy.',
          correctKey: 'a',
          grammarPoint: 'Đơn vị nhỏ nhất (一 + trợ số từ) + として～ない',
          explanationVi:
            '「～として～ない」 đi với đơn vị nhỏ nhất khớp với danh từ được phủ định phía sau. Vế sau là 「思い出さない日はなかった」 (không có ngày nào), nên đơn vị nhỏ nhất tương ứng phải là 「1日」.',
          options: [
            { key: 'a', text: '1{日|にち}', noteVi: 'Đúng: Đơn vị nhỏ nhất khớp với 「日」 ở vế sau.' },
            { key: 'b', text: '1{週間|しゅうかん}', noteVi: 'Sai: Không phải đơn vị nhỏ nhất của "ngày".' },
            { key: 'c', text: '1か{月|げつ}', noteVi: 'Sai: Đơn vị lớn hơn, không khớp với 「日」.' },
          ],
        },
        {
          id: 'skb-l21-4-2',
          number: 2,
          prompt: '{今|いま}までの{人生|じんせい}には{何一|なにひと}つとして(___)。',
          translationVi: 'Trong cuộc đời từ trước tới nay, chưa từng có lấy một chuyện gì cay đắng cả.',
          correctKey: 'b',
          grammarPoint: '何一つとして + thể phủ định (～ない)',
          explanationVi:
            '「～として～ない」 bắt buộc phải kết thúc bằng thể phủ định (nhấn mạnh phủ định hoàn toàn 100%). Chỉ có b (つらいことはなかった) là thể phủ định.',
          options: [
            { key: 'a', text: '{楽|たの}しいことばかりだった', noteVi: 'Sai ngữ pháp: Thể khẳng định không đi với 「何一つとして」.' },
            { key: 'b', text: 'つらいことはなかった', noteVi: 'Đúng: Thể phủ định, nhấn mạnh "không có lấy một chuyện cay đắng nào".' },
            { key: 'c', text: 'いい{思|おも}い{出|で}がある', noteVi: 'Sai ngữ pháp: Thể khẳng định không đi với 「何一つとして」.' },
          ],
        },
        {
          id: 'skb-l21-4-3',
          number: 3,
          prompt: 'わたしは{今|いま}まで{何回|なんかい}も{彼|かれ}と{試合|しあい}をしているが、1{回|かい}として(___)。',
          translationVi: 'Từ trước đến nay tôi đã đấu với anh ấy bao nhiêu lần rồi nhưng chưa từng thắng lấy một lần.',
          correctKey: 'c',
          grammarPoint: '1回として + ～ない (chưa một lần nào)',
          explanationVi:
            'Sau 「1回として」 bắt buộc phải dùng thể phủ định để nhấn mạnh "dù chỉ 1 lần cũng không".',
          options: [
            { key: 'a', text: '{負|ま}けた', noteVi: 'Sai ngữ pháp: Thể khẳng định không đi với 「1回として」.' },
            { key: 'b', text: '{勝|か}った', noteVi: 'Sai ngữ pháp: Thể khẳng định.' },
            { key: 'c', text: '{勝|か}ったことはない', noteVi: 'Đúng: Thể phủ định khớp cấu trúc 「1回として～ない」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l21-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～さえ」 (Ngay cả ~ cũng / Chỉ cần ~ là đủ).',
      focusTag: '⑤ ～さえ',
      questions: [
        {
          id: 'skb-l21-5-1',
          number: 1,
          prompt: 'こんな{簡単|かんたん}な{機械|きかい}は、(___)でさえ{使|つか}える。',
          translationVi: 'Cái máy đơn giản thế này thì ngay cả trẻ con cũng dùng được.',
          correctKey: 'a',
          grammarPoint: 'N + でさえ (ngay cả đối tượng cực đoan ~ cũng)',
          explanationVi:
            '「～でさえ」 nêu một ví dụ cực đoan ("ngay cả trẻ con mà còn dùng được thì người khác đương nhiên dùng được"). Chuyên gia (プロ) hay người lớn (大人) dùng được máy đơn giản là chuyện hiển nhiên, không gây bất ngờ.',
          options: [
            { key: 'a', text: '{子供|こども}', noteVi: 'Đúng: Ví dụ cực đoan cho việc máy quá dễ sử dụng.' },
            { key: 'b', text: 'プロ', noteVi: 'Sai logic: Chuyên gia dùng được máy đơn giản là đương nhiên.' },
            { key: 'c', text: '{大人|おとな}', noteVi: 'Sai logic: Người lớn dùng được không thể hiện sự dễ dàng cực độ.' },
          ],
        },
        {
          id: 'skb-l21-5-2',
          number: 2,
          prompt: '{自分|じぶん}のことさえ{自分|じぶん}でやれば、(___)。',
          translationVi: 'Chỉ cần tự làm lấy việc của bản thân thì con muốn làm gì tùy thích cũng được.',
          correctKey: 'c',
          grammarPoint: 'N + さえ～ば (chỉ cần thỏa mãn 1 điều kiện tối thiểu thì...)',
          explanationVi:
            'Mẫu 「～さえ～ば」 diễn tả: chỉ cần đáp ứng một điều kiện duy nhất này thì mọi chuyện khác đều không thành vấn đề / đều được phép. Câu c (何でも好きなことをしていいよ) thể hiện đúng ý "mọi thứ khác đều OK".',
          options: [
            { key: 'a', text: 'とてもいいことだよ', noteVi: 'Sai cấu trúc ý nghĩa: Không thể hiện kết quả "chỉ cần điều kiện đó là đủ".' },
            { key: 'b', text: 'あまりいいことではないよ', noteVi: 'Sai nghĩa hoàn toàn.' },
            { key: 'c', text: '{何|なん}でも{好|す}きなことをしていいよ', noteVi: 'Đúng: Chỉ cần tự lo việc mình, còn lại làm gì cũng được.' },
          ],
        },
        {
          id: 'skb-l21-5-3',
          number: 3,
          prompt: 'お{金|かね}さえあれば、(___)。',
          translationVi: 'Chẳng lẽ chỉ cần có tiền là làm được mọi thứ sao?',
          correctKey: 'b',
          grammarPoint: 'N + さえ～ば (chỉ cần ~ là đủ sao?)',
          explanationVi:
            '「お金さえあれば」 (chỉ cần có tiền) phải đi với kết quả mang ý "mọi thứ khác đều giải quyết được / làm được hết" — kể cả khi đặt dưới dạng câu hỏi tu từ phản bác 「何でもできるのか」.',
          options: [
            { key: 'a', text: 'できないこともある', noteVi: 'Sai logic: Nếu dùng ý trái ngược phải dùng 「あっても」 chứ không dùng 「さえあれば」.' },
            { key: 'b', text: '{何|なん}でもできるのか', noteVi: 'Đúng: Khớp logic điều kiện đủ của 「さえ～ば」.' },
            { key: 'c', text: '{何|なに}もできないのか', noteVi: 'Sai logic: Có tiền mà chẳng làm được gì là vô lý.' },
          ],
        },
        {
          id: 'skb-l21-5-4',
          number: 4,
          prompt: 'あなたさえOKなら、(___)。',
          translationVi: 'Chỉ cần anh đồng ý thì phương án này sẽ được quyết định.',
          correctKey: 'a',
          grammarPoint: 'N + さえ～なら (chỉ cần điều kiện duy nhất ~ là ổn)',
          explanationVi:
            '「あなたさえOKなら」 có nghĩa là điều kiện duy nhất còn lại là sự đồng ý của bạn; nếu bạn OK thì kết quả tích cực sẽ đạt được (この案は決まります).',
          options: [
            { key: 'a', text: 'この{案|あん}は{決|き}まります', noteVi: 'Đúng: Khớp logic "chỉ cần bạn OK là phương án được chốt".' },
            { key: 'b', text: 'この{案|あん}は{決|き}まりません', noteVi: 'Sai logic: Kết quả phủ định mâu thuẫn với điều kiện đủ.' },
            { key: 'c', text: 'わたしはOKしません', noteVi: 'Sai logic: Không ăn khớp với điều kiện 「あなたさえOKなら」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l21-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～てでも」 (Dù phải dùng đến biện pháp cực đoan ~ cũng muốn...).',
      focusTag: '⑥ ～てでも',
      questions: [
        {
          id: 'skb-l21-6-1',
          number: 1,
          prompt: '(___)でも{医師|いし}の{資格|しかく}を{取|と}りたい。',
          translationVi: 'Dù có phải học suốt 10 năm tôi cũng muốn lấy được bằng bác sĩ.',
          correctKey: 'a',
          grammarPoint: 'Vて (biện pháp cực đoan/khắc nghiệt) + でも',
          explanationVi:
            'Trước 「～てでも」 phải là một biện pháp cực đoan, khó khăn hoặc hy sinh lớn mà bình thường người ta ngại làm (như học tới 10 năm: 10年間勉強して). Học tiếp (勉強を続けて) hay học chăm chỉ (一生懸命勉強して) là điều bình thường khi thi bác sĩ.',
          options: [
            { key: 'a', text: '10{年間|ねんかん}{勉強|べんきょう}して', noteVi: 'Đúng: Nỗ lực/thời gian cực đoan, hợp với 「～てでも」.' },
            { key: 'b', text: 'これからも{勉強|べんきょう}を{続|つづ}けて', noteVi: 'Sai sắc thái: Không mang tính cực đoan.' },
            { key: 'c', text: '{一生懸命|いっしょうけんめい}{勉強|べんきょう}して', noteVi: 'Sai sắc thái: Chuyện đương nhiên, không phải biện pháp bất thường.' },
          ],
        },
        {
          id: 'skb-l21-6-2',
          number: 2,
          prompt: '(___)でもあしたのサッカーの{試合|しあい}は{見|み}るつもりだ。',
          translationVi: 'Dù có phải nghỉ làm tôi cũng định xem trận đấu bóng đá ngày mai.',
          correctKey: 'b',
          grammarPoint: 'Vて (hành động cực đoan) + でも + 意向',
          explanationVi:
            'Nghỉ làm (仕事を休んで) để xem bóng đá là hành động cực đoan, thể hiện quyết tâm cao độ. Câu a (仕事をしなくて) sai dạng kết nối tự nhiên của hành động chủ ý, còn c (テレビの前に座って) là việc hoàn toàn bình thường.',
          options: [
            { key: 'a', text: '{仕事|しごと}をしなくて', noteVi: 'Sai sắc thái/kết nối: Không diễn tả biện pháp quyết liệt bằng 「休んで」.' },
            { key: 'b', text: '{仕事|しごと}を{休|やす}んで', noteVi: 'Đúng: Biện pháp cực đoan thể hiện quyết tâm xem bằng được.' },
            { key: 'c', text: 'テレビの{前|まえ}に{座|すわ}って', noteVi: 'Sai sắc thái: Việc quá bình thường, không cần dùng 「てでも」.' },
          ],
        },
        {
          id: 'skb-l21-6-3',
          number: 3,
          prompt: '(___)でもお{金|かね}をもうけたいと{言|い}う{人|ひと}がいる。',
          translationVi: 'Có những người nói rằng dù có phải dùng thủ đoạn bẩn thỉu cũng muốn kiếm tiền.',
          correctKey: 'c',
          grammarPoint: 'Biện pháp cực đoan + てでも',
          explanationVi:
            'Cố gắng hơn người khác (他人より頑張って) hay nhờ người khác hợp tác (協力してもらって) là chuyện bình thường. Dùng thủ đoạn bẩn thỉu (汚い手段を使って) mới là biện pháp cực đoan bất thường.',
          options: [
            { key: 'a', text: '{他人|たにん}より{頑張|がんば}って', noteVi: 'Sai sắc thái: Việc bình thường, tích cực.' },
            { key: 'b', text: '{他人|たにん}に{協力|きょうりょく}してもらって', noteVi: 'Sai sắc thái: Biện pháp thông thường.' },
            { key: 'c', text: '{汚|きたな}い{手段|しゅだん}を{使|つか}って', noteVi: 'Đúng: Biện pháp cực đoan, bất chấp tất cả.' },
          ],
        },
        {
          id: 'skb-l21-6-4',
          number: 4,
          prompt: '{病気|びょうき}ではないとうそをついてでも{母|はは}を(___)。',
          translationVi: 'Dù có phải nói dối là mình không bị bệnh, tôi cũng muốn làm mẹ yên tâm.',
          correctKey: 'b',
          grammarPoint: '～てでも + 希望・意向 (nguyện vọng / ý chí)',
          explanationVi:
            'Sau 「～てでも」 phải là câu thể hiện **nguyện vọng, ý chí, sự cần thiết** của người nói (～たい, ～つもりだ, ～なければならない), không dùng để trần thuật sự thật đã/đang diễn ra đơn thuần (安心させた, 安心させている).',
          options: [
            { key: 'a', text: '{安心|あんしん}させた', noteVi: 'Sai: Trần thuật quá khứ không đi với 「～てでも」 (dùng 「てまで」).' },
            { key: 'b', text: '{安心|あんしん}させたい', noteVi: 'Đúng: Thể hiện nguyện vọng/ý chí của người nói.' },
            { key: 'c', text: '{安心|あんしん}させている', noteVi: 'Sai: Trạng thái hiện tại không hợp với 「～てでも」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l21-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp Bài 21.',
      focusTag: 'Tổng hợp Bài 21 (1~6)',
      questions: [
        {
          id: 'skb-l21-7-1',
          number: 1,
          prompt: '{昔|むかし}のボーイフレンドのこと(___)あまり{覚|おぼ}えていない。',
          translationVi: 'Chuyện về bạn trai cũ ấy à, tôi chẳng nhớ mấy đâu.',
          correctKey: 'b',
          grammarPoint: 'N + なんか (coi nhẹ, không đáng bận tâm)',
          explanationVi:
            'Câu mang sắc thái xem nhẹ, không bận tâm đến chuyện bạn trai cũ nên dùng 「なんか」. 「ぐらい」 dùng cho mức độ/số lượng, còn 「こそ」 là nhấn mạnh tích cực "chính là".',
          options: [
            { key: 'a', text: 'ぐらい', noteVi: 'Sai: Không dùng để coi nhẹ đối tượng danh từ theo kiểu "chuyện về ~ thì...".' },
            { key: 'b', text: 'なんか', noteVi: 'Đúng: Thể hiện thái độ xem nhẹ, không để tâm.' },
            { key: 'c', text: 'こそ', noteVi: 'Sai nghĩa: 「こそ」 nhấn mạnh "chính là", không đi với 「あまり覚えていない」.' },
          ],
        },
        {
          id: 'skb-l21-7-2',
          number: 2,
          prompt: '{小|ちい}さい{子供|こども}を(___)パチンコに{行|い}きたかったんですか。',
          translationVi: 'Anh muốn đi chơi pachinko đến mức phải dắt theo cả con nhỏ cơ à?',
          correctKey: 'c',
          grammarPoint: 'Vてまで (hỏi/phê phán hành động cực đoan đã xảy ra)',
          explanationVi:
            'Đây là câu hỏi bày tỏ sự ngạc nhiên/trách móc về một hành động cực đoan đã xảy ra trong quá khứ (行きたかったんですか) → dùng 「連れてまで」. 「連れてでも」 dùng cho ý chí/nguyện vọng hiện tại của bản thân.',
          options: [
            { key: 'a', text: '{連|つ}れてでも', noteVi: 'Sai: 「てでも」 dùng cho quyết tâm/nguyện vọng, không dùng để trách móc quá khứ.' },
            { key: 'b', text: '{連|つ}れてなど', noteVi: 'Sai kết nối/ý nghĩa.' },
            { key: 'c', text: '{連|つ}れてまで', noteVi: 'Đúng: Nhấn mạnh mức độ cực đoan gây bất ngờ/phê phán.' },
          ],
        },
        {
          id: 'skb-l21-7-3',
          number: 3,
          prompt: '1{回|かい}(___){事業|じぎょう}に{失敗|しっぱい}しても、またやり{直|なお}せる。',
          translationVi: 'Dù có thất bại trong kinh doanh cỡ một lần thì vẫn có thể làm lại được.',
          correctKey: 'a',
          grammarPoint: 'Số lượng nhỏ + ぐらい (chỉ cỡ ~ thôi)',
          explanationVi:
            '「1回ぐらい」 mang nghĩa coi nhẹ mức độ ("chỉ cỡ 1 lần thôi mà"). 「ほど」 chỉ mức độ lớn/xấp xỉ, còn 「として」 phải đi với thể phủ định (～ない).',
          options: [
            { key: 'a', text: 'ぐらい', noteVi: 'Đúng: Coi nhẹ mức độ "chỉ mới 1 lần".' },
            { key: 'b', text: 'ほど', noteVi: 'Sai sắc thái: Không dùng để coi nhẹ số lần nhỏ trong câu này.' },
            { key: 'c', text: 'として', noteVi: 'Sai ngữ pháp: 「1回として」 phải đi với câu phủ định.' },
          ],
        },
        {
          id: 'skb-l21-7-4',
          number: 4,
          prompt: 'わたしは1{円|えん}(___){無駄|むだ}に{使|つか}いたくない。',
          translationVi: 'Tôi không muốn tiêu phí dù chỉ một yên.',
          correctKey: 'c',
          grammarPoint: 'Đơn vị nhỏ nhất (1円) + として～ない',
          explanationVi:
            'Kết hợp giữa đơn vị nhỏ nhất 「1円」 và thể phủ định 「使いたくない」 để nhấn mạnh phủ định tuyệt đối ("dù chỉ 1 yên cũng không") → dùng 「1円として」.',
          options: [
            { key: 'a', text: 'ぐらい', noteVi: 'Sai nghĩa: "khoảng 1 yên" không mang nghĩa nhấn mạnh phủ định tuyệt đối.' },
            { key: 'b', text: 'ほど', noteVi: 'Sai nghĩa: Không nhấn mạnh phủ định đơn vị tối thiểu.' },
            { key: 'c', text: 'として', noteVi: 'Đúng: 「1円として～ない」 = dù chỉ 1 yên cũng hoàn toàn không.' },
          ],
        },
        {
          id: 'skb-l21-7-5',
          number: 5,
          prompt: 'その{人|ひと}については{名前|なまえ}(___){知|し}らない。',
          translationVi: 'Về người đó, tôi thậm chí đến tên cũng không biết.',
          correctKey: 'b',
          grammarPoint: 'N + さえ～ない (ngay cả ~ cơ bản nhất cũng không)',
          explanationVi:
            '「名前さえ知らない」 nhấn mạnh rằng ngay cả thông tin cơ bản tối thiểu nhất là cái tên mà còn không biết, huống chi những chuyện khác. 「でも」 không đi với phủ định kiểu này.',
          options: [
            { key: 'a', text: 'ぐらい', noteVi: 'Sai nghĩa: "khoảng tên" là vô nghĩa.' },
            { key: 'b', text: 'さえ', noteVi: 'Đúng: Nhấn mạnh ví dụ cơ bản/cực đoan "ngay cả tên cũng không biết".' },
            { key: 'c', text: 'でも', noteVi: 'Sai ngữ pháp: Không dùng 「でも」 để nhấn mạnh phủ định như 「さえ」.' },
          ],
        },
      ],
    },
  ],
};
