import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson11: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-11',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}11{課|か} ～に{関係|かんけい}なく・{無視|むし}して — {練習|れんしゅう}',
  titleVi: 'Bài 11: Bất kể ~ / Mặc kệ ~ (Bài tập thực hành)',
  subtitle: '24 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～を問わず, ～にかかわらず, ～（の）もかまわず, ～はともかく（として）, ～はさておき',
  sourcePages: 'Sách tr. 54–55 (PDF tr. 64–65) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l11-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～を問わず」 (Bất kể ~, không phân biệt ~).',
      focusTag: '① ～を問わず',
      questions: [
        {
          id: 'skb-l11-1-1',
          number: 1,
          prompt: 'このスポーツクラブのデイタイム{会員|かいいん}は、{昼間|ひるま}なら(___)を{問|と}わず{施設|しせつ}を{利用|りよう}することができる。',
          translationVi: 'Hội viên gói ban ngày của câu lạc bộ thể thao này nếu là ban ngày thì có thể sử dụng cơ sở vật chất bất kể thứ mấy trong tuần.',
          correctKey: 'c',
          grammarPoint: 'Danh từ chỉ phạm vi/khái niệm chung + を問わず',
          explanationVi:
            'Trước 「～を問わず」 phải là **danh từ mang nghĩa bao quát một phạm trù/nhiều khả năng** (như 曜日, 年齢, 性別, 季節, 経験の有無), không dùng danh từ chỉ một đối tượng cụ thể đơn lẻ (水曜日・木曜日, 週末).',
          options: [
            { key: 'a', text: '{水曜日|すいようび}、{木曜日|もくようび}', noteVi: 'Sai: Chỉ ngày cụ thể, không phải danh từ phạm trù chung.' },
            { key: 'b', text: '{週末|しゅうまつ}', noteVi: 'Sai: Chỉ phạm vi hẹp (cuối tuần), không đi với を問わず.' },
            { key: 'c', text: '{曜日|ようび}', noteVi: 'Đúng: 「曜日を問わず」 = bất kể thứ nào trong tuần.' },
          ],
        },
        {
          id: 'skb-l11-1-2',
          number: 2,
          prompt: 'この{仕事|しごと}は(___)を{問|と}わず、だれでもできます。',
          translationVi: 'Công việc này bất kể có kinh nghiệm hay không, ai cũng có thể làm được.',
          correctKey: 'b',
          grammarPoint: '～の有無 + を問わず (bất kể có hay không)',
          explanationVi:
            '「経験の有無」 (có hay không có kinh nghiệm) mang hai cực đối lập nên rất hợp với 「～を問わず」. 「給料」 (tiền lương) sai logic tuyển dụng với "ai cũng làm được", còn 「未成年」 (vị thành niên) chỉ một nhóm cụ thể chứ không phải phạm trù rộng như 「年齢」.',
          options: [
            { key: 'a', text: '{給料|きゅうりょう}', noteVi: 'Sai nghĩa: Không hợp với "ai cũng làm được".' },
            { key: 'b', text: '{経験|けいけん}の{有無|うむ}', noteVi: 'Đúng: 「経験の有無を問わず」 = bất kể có kinh nghiệm hay không.' },
            { key: 'c', text: '{未成年|みせいねん}', noteVi: 'Sai: Chỉ một nhóm tuổi cụ thể, không phải danh từ phạm trù chung.' },
          ],
        },
        {
          id: 'skb-l11-1-3',
          number: 3,
          prompt: 'このスポーツは{年齢|ねんれい}を{問|と}わず、(___)。',
          translationVi: 'Môn thể thao này bất kể tuổi tác, ai cũng có thể chơi vui vẻ.',
          correctKey: 'a',
          grammarPoint: 'Sự tương ứng logic giữa 「年齢を問わず」 và 「だれでも」',
          explanationVi:
            'Vế trước là 「年齢を問わず」 (bất kể tuổi tác — liên quan đến con người), nên vế sau phải tương ứng với đối tượng con người là 「だれでも楽しめます」 (ai cũng có thể tận hưởng). 「いつでも」 ứng với thời gian, 「どこでも」 ứng với địa điểm.',
          options: [
            { key: 'a', text: 'だれでも{楽|たの}しめます', noteVi: 'Đúng: Tương ứng trực tiếp với yếu tố tuổi tác (con người).' },
            { key: 'b', text: 'いつでも{楽|たの}しめます', noteVi: 'Sai: 「いつでも」 tương ứng với thời gian/mùa, không phải tuổi tác.' },
            { key: 'c', text: 'どこでも{楽|たの}しめます', noteVi: 'Sai: 「どこでも」 tương ứng với nơi chốn.' },
          ],
        },
        {
          id: 'skb-l11-1-4',
          number: 4,
          prompt: 'わたしは{季節|きせつ}を{問|と}わず、(___)。',
          translationVi: 'Tôi thích leo núi bất kể mùa nào.',
          correctKey: 'b',
          grammarPoint: 'Vế sau của ～を問わず phải là điều đúng trong mọi trường hợp',
          explanationVi:
            '「季節を問わず」 nghĩa là "không phân biệt mùa nào (mùa nào cũng vậy)". Câu a chỉ nói riêng mùa đông (特に冬山) nên mâu thuẫn; câu c lặp từ và sai tự nhiên vì đã nói 「季節を問わず」 rồi lại nói 「どんな季節も」.',
          options: [
            { key: 'a', text: '{特|とく}に{冬山|ふゆやま}に{登|のぼ}ることが{好|す}きだ。', noteVi: 'Sai: Giới hạn vào mùa đông, mâu thuẫn với 「季節を問わず」.' },
            { key: 'b', text: '{山登|やまのぼ}りをすることが{好|す}きだ', noteVi: 'Đúng: Mùa nào cũng thích đi leo núi.' },
            { key: 'c', text: 'どんな{季節|きせつ}も{好|す}きだ', noteVi: 'Sai: Trùng lặp ý và không tự nhiên với 「季節を問わず」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l11-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にかかわらず・～にかかわりなく」 (Bất kể ~, không liên quan đến ~).',
      focusTag: '② ～にかかわらず・～にかかわりなく',
      questions: [
        {
          id: 'skb-l11-2-1',
          number: 1,
          prompt: '{父|ちち}は(___)にかかわらず、{日曜日|にちようび}ごとにゴルフを{楽|たの}しんでいます。',
          translationVi: 'Bố tôi bất kể thời tiết thế nào, cứ mỗi Chủ nhật đều đi chơi golf.',
          correctKey: 'c',
          grammarPoint: 'N + にかかわらず (không bị ảnh hưởng bởi điều kiện/yếu tố ~)',
          explanationVi:
            'Đi chơi golf ngoài trời chịu ảnh hưởng trực tiếp bởi thời tiết, nên 「天候にかかわらず」 (bất kể thời tiết nắng mưa) là tự nhiên nhất. Câu b 「高齢」 là từ chỉ một phía (tuổi cao) chứ không phải từ phạm trù hai chiều; còn 「年齢にかかわらず」 thường dùng khi nói về nhiều người ở các độ tuổi khác nhau, không dùng cho một người cố định (父は).',
          options: [
            { key: 'a', text: '{年齢|ねんれい}', noteVi: 'Sai ngữ cảnh: Chủ ngữ là một cá nhân (父), không dùng 「年齢にかかわらず」.' },
            { key: 'b', text: '{高齢|こうれい}', noteVi: 'Sai: Chỉ một trạng thái cụ thể (tuổi cao), phải dùng 「にもかかわらず」.' },
            { key: 'c', text: '{天候|てんこう}', noteVi: 'Đúng: 「天候にかかわらず」 = bất kể thời tiết ra sao.' },
          ],
        },
        {
          id: 'skb-l11-2-2',
          number: 2,
          prompt: 'ここにある{商品|しょうひん}は{大|おお}きさにかかわらず、(___)。',
          translationVi: 'Hàng hóa ở đây bất kể kích thước lớn nhỏ, cái nào cũng đều 500 yên.',
          correctKey: 'a',
          grammarPoint: 'Kết quả/quy định đồng nhất ở vế sau của ～にかかわらず',
          explanationVi:
            'Sau 「～にかかわらず」 phải là một **kết quả/mức độ đồng nhất, không thay đổi** (どれでも500円です). Câu b (có cái đắt cái rẻ) trái ngược ý đồng nhất, còn câu c là câu hỏi chọn lựa không liên quan.',
          options: [
            { key: 'a', text: 'どれでも500{円|えん}です', noteVi: 'Đúng: Giá đồng nhất bất kể lớn nhỏ.' },
            { key: 'b', text: '{高|たか}いのも{安|やす}いのもあります', noteVi: 'Sai: Mâu thuẫn với ý "không phụ thuộc kích thước".' },
            { key: 'c', text: 'どれがいいですか', noteVi: 'Sai: Không hợp mạch câu.' },
          ],
        },
        {
          id: 'skb-l11-2-3',
          number: 3,
          prompt: '(___)にかかわりなく、{年会費|ねんかいひ}をお{納|おさ}めください。',
          translationVi: 'Bất kể có tham gia hay không tham gia chuyến du lịch lần này, xin vui lòng đóng hội phí hằng năm.',
          correctKey: 'b',
          grammarPoint: 'Cặp từ đối lập (参加、不参加) + にかかわりなく',
          explanationVi:
            'Trước 「～にかかわりなく」 phải là **cặp từ đối lập** hoặc danh từ hàm ý nhiều khả năng (参加、不参加 — tham gia hay không tham gia). Nếu chỉ nêu một phía (不参加 hoặc 参加) thì không dùng được mẫu này.',
          options: [
            { key: 'a', text: '{今度|こんど}の{旅行|りょこう}への{不参加|ふさんか}', noteVi: 'Sai: Chỉ có một phía (không tham gia).' },
            { key: 'b', text: '{今度|こんど}の{旅行|りょこう}への{参加|さんか}、{不参加|ふさんか}', noteVi: 'Đúng: Cặp từ đối lập (tham gia / không tham gia).' },
            { key: 'c', text: '{今度|こんど}の{旅行|りょこう}への{参加|さんか}', noteVi: 'Sai: Chỉ có một phía (tham gia).' },
          ],
        },
      ],
    },
    {
      id: 'skb-l11-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～（の）もかまわず」 (Bất chấp ~, mặc kệ ~ mà cứ làm).',
      focusTag: '③ ～（の）もかまわず',
      questions: [
        {
          id: 'skb-l11-3-1',
          number: 1,
          prompt: 'あの{人|ひと}は(___)のもかまわず、{公園|こうえん}で{服|ふく}を{着替|きが}えている。',
          translationVi: 'Người kia mặc kệ việc có người đang nhìn mà vẫn thay quần áo ngay trong công viên.',
          correctKey: 'a',
          grammarPoint: 'Vている + のもかまわず (làm điều kỳ quặc bất chấp tình huống đáng lẽ phải ngại)',
          explanationVi:
            '「～のもかまわず」 nhấn mạnh hành động **không màng tới chuyện đáng lẽ phải để ý/kiêng dè** (có người đang nhìn: 人が見ている). Nếu xung quanh tối (b) hay không có ai (c) thì lại là điều kiện thuận lợi để thay đồ chứ không phải thứ cần "mặc kệ".',
          options: [
            { key: 'a', text: '{人|ひと}が{見|み}ている', noteVi: 'Đúng: Đáng lẽ có người nhìn phải ngại, nhưng vẫn mặc kệ.' },
            { key: 'b', text: 'あたりが{暗|くら}い', noteVi: 'Sai logic: Trời tối không phải điều khiến việc thay đồ trở nên bất chấp.' },
            { key: 'c', text: '{人|ひと}がいない', noteVi: 'Sai logic: Không có ai thì chẳng có gì phải bận tâm.' },
          ],
        },
        {
          id: 'skb-l11-3-2',
          number: 2,
          prompt: 'わたしが{一人|ひとり}で{仕事|しごと}を{片付|かたづ}けているのもかまわず、{田中|たなか}さんは{先|さき}に(___)。',
          translationVi: 'Mặc kệ tôi đang dọn dẹp công việc một mình, anh Tanaka đã về mất trước rồi.',
          correctKey: 'c',
          grammarPoint: 'Không dùng câu yêu cầu/cho phép ở vế sau của ～のもかまわず',
          explanationVi:
            'Vế sau của 「～のもかまわず」 diễn tả **sự việc thực tế đã/đang xảy ra** (thường mang sắc thái trách móc, ngạc nhiên: 帰ってしまった), KHÔNG dùng câu yêu cầu (帰ってください) hay cho phép (帰ってもいいですよ).',
          options: [
            { key: 'a', text: '{帰|かえ}ってください', noteVi: 'Sai: Không đi với câu nhờ vả/yêu cầu.' },
            { key: 'b', text: '{帰|かえ}ってもいいですよ', noteVi: 'Sai: Không đi với câu cho phép.' },
            { key: 'c', text: '{帰|かえ}ってしまった', noteVi: 'Đúng: Hành động thực tế gây bất mãn/ngạc nhiên.' },
          ],
        },
        {
          id: 'skb-l11-3-3',
          number: 3,
          prompt: '{雨|あめ}が{降|ふ}っているのもかまわず、{選手|せんしゅ}たちは(___)。',
          translationVi: 'Bất chấp trời đang mưa, các tuyển thủ vẫn tiếp tục tập luyện.',
          correctKey: 'a',
          grammarPoint: 'Không dùng rủ rê, mệnh lệnh sau ～のもかまわず',
          explanationVi:
            'Sau 「～のもかまわず」 không đi với câu rủ rê (練習を続けましょう) hay mệnh lệnh (練習を続けろ). Chỉ có câu tường thuật sự việc khách quan (練習を続けている) là đúng.',
          options: [
            { key: 'a', text: '{練習|れんしゅう}を{続|つづ}けている', noteVi: 'Đúng: Tường thuật hành động đang diễn ra bất chấp trời mưa.' },
            { key: 'b', text: '{練習|れんしゅう}を{続|つづ}けましょう', noteVi: 'Sai: Câu rủ rê (～ましょう).' },
            { key: 'c', text: '{練習|れんしゅう}を{続|つづ}けろ', noteVi: 'Sai: Câu mệnh lệnh.' },
          ],
        },
        {
          id: 'skb-l11-3-4',
          number: 4,
          prompt: '{天候|てんこう}が{良|よ}くないのもかまわず、(___)。',
          translationVi: 'Bất chấp thời tiết không tốt, anh ấy vẫn đi câu cá.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～のもかまわず vs ～にもかかわらず',
          explanationVi:
            '「～のもかまわず」 mang sắc thái "bất chấp, không thèm bận tâm" và thường dùng cho hành động của người thứ 3 có phần liều lĩnh hoặc nhiệt tình quá mức (彼は釣りに出かけていった). Câu a (ようこそおいでくださいました) dùng với 「にもかかわらず」 để cảm ơn lịch sự; câu c (〜なければならない) diễn tả nghĩa vụ bắt buộc chứ không phải "mặc kệ".',
          options: [
            { key: 'a', text: 'ようこそおいでくださいました', noteVi: 'Sai sắc thái: Lời chào cảm ơn lịch sự phải dùng 「にもかかわらず」.' },
            { key: 'b', text: '{彼|かれ}は{釣|つ}りに{出|で}かけていった', noteVi: 'Đúng: Hành động bất chấp thời tiết xấu của anh ấy.' },
            { key: 'c', text: 'どうしても{出|で}かけなければならない', noteVi: 'Sai: Diễn tả bắt buộc phải đi chứ không phải mặc kệ.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l11-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～はともかく（として）」 (Khoan hãy bàn đến ~ / Tạm gác ~ sang một bên, điều quan trọng hơn là...).',
      focusTag: '④ ～はともかく（として）',
      questions: [
        {
          id: 'skb-l11-4-1',
          number: 1,
          prompt: '{子供|こども}はともかく、(___)。',
          translationVi: 'Trẻ con thì khoan hãy nói, nhưng người lớn thì phải biết lắng nghe lời người khác cho đàng hoàng.',
          correctKey: 'a',
          grammarPoint: 'Đối chiếu tương phản: A はともかく、B (nhấn mạnh B)',
          explanationVi:
            '「子供はともかく」 (trẻ con thì tạm gác lại) đòi hỏi vế sau phải nêu một đối tượng **tương phản và quan trọng hơn** (大人は〜べきだ). Câu b và c không đối chiếu với "trẻ con".',
          options: [
            { key: 'a', text: '{大人|おとな}はちゃんとほかの{人|ひと}の{話|はなし}を{聞|き}くべきだ', noteVi: 'Đúng: Đối chiếu trực tiếp "trẻ con" với "người lớn".' },
            { key: 'b', text: 'だれもが{連休|れんきゅう}を{楽|たの}しみにしている', noteVi: 'Sai: Không có sự đối lập hay nhấn mạnh tương ứng.' },
            { key: 'c', text: 'みんな{寝|ね}ている{顔|かお}がかわいい', noteVi: 'Sai: Không đối chiếu với chủ thể 「子供」.' },
          ],
        },
        {
          id: 'skb-l11-4-2',
          number: 2,
          prompt: '{日本語|にほんご}を{勉強|べんきょう}するなら、{漢字|かんじ}はともかく、ひらがなは(___)。',
          translationVi: 'Nếu đã học tiếng Nhật thì Kanji khoan hãy bàn, còn Hiragana thì nên nhớ cho sớm.',
          correctKey: 'c',
          grammarPoint: '～はともかく + nhấn mạnh điều quan trọng/cần thiết hơn',
          explanationVi:
            'Vế sau của 「～はともかく」 phải là **đánh giá, chủ trương, lời khuyên nhấn mạnh** của người nói (早く覚えたほうがいいです), không chỉ nêu sự thật khách quan đơn thuần (a, b).',
          options: [
            { key: 'a', text: '{日本|にほん}で{作|つく}られた{字|じ}です', noteVi: 'Sai: Chỉ là thông tin khách quan, không có ý nhấn mạnh so với Kanji.' },
            { key: 'b', text: '48{字|じ}だけです', noteVi: 'Sai: Chỉ nêu số lượng, không phải nhận định nhấn mạnh.' },
            { key: 'c', text: '{早|はや}く{覚|おぼ}えたほうがいいです', noteVi: 'Đúng: Đưa ra lời khuyên nhấn mạnh tầm quan trọng của Hiragana.' },
          ],
        },
        {
          id: 'skb-l11-4-3',
          number: 3,
          prompt: '(___)はともかくとして、{会長|かいちょう}の{考|かんが}えは{筋|すじ}が{通|とお}っていると{思|おも}う。',
          translationVi: 'Chuyện có tán thành hay không thì tạm gác sang một bên, tôi thấy suy nghĩ của chủ tịch rất có lý.',
          correctKey: 'a',
          grammarPoint: '（疑問詞）～か / ～かどうか + はともかく（として）',
          explanationVi:
            'Trước 「はともかく（として）」 dùng danh từ, dạng danh từ hóa 「～のは」, hoặc **mệnh đề nghi vấn 「～かどうか」** (賛成するかどうか). Không gắn trực tiếp mệnh đề thường (賛成できない) hay câu hỏi một vế gượng ép (賛成できないか).',
          options: [
            { key: 'a', text: '{賛成|さんせい}するかどうか', noteVi: 'Đúng: Dạng 「～かどうかはともかくとして」 chuẩn cấu trúc.' },
            { key: 'b', text: '{賛成|さんせい}できないか', noteVi: 'Sai: Thiếu 「どうか」, không tự nhiên.' },
            { key: 'c', text: '{賛成|さんせい}できない', noteVi: 'Sai kết nối: Động từ thể thường phải thêm 「の」 trước 「はともかく」.' },
          ],
        },
        {
          id: 'skb-l11-4-4',
          number: 4,
          prompt: '{日本|にほん}の{夏|なつ}は、{暑|あつ}いのはともかく、(___)。',
          translationVi: 'Mùa hè ở Nhật Bản, chuyện nóng thì khoan hãy nói, nhưng độ ẩm cao nên tôi rất ghét.',
          correctKey: 'b',
          grammarPoint: 'A はともかく、B (B mới là vấn đề lớn hơn / đáng nói hơn)',
          explanationVi:
            'Nói 「暑いのはともかく」 (nóng thì tạm bỏ qua) tức là người nói muốn nhấn mạnh một điểm khác **còn đáng nói hơn / tệ hơn nữa** → 「湿度が高いので嫌だ」 (độ ẩm cao nên khó chịu). Câu a và c không đưa ra khía cạnh nhấn mạnh tương phản mạnh hơn.',
          options: [
            { key: 'a', text: 'わたしの{国|くに}ほどではない', noteVi: 'Sai logic: Đang phủ định độ nóng thay vì nêu yếu tố khác.' },
            { key: 'b', text: '{湿度|しつど}が{高|たか}いので{嫌|いや}だ', noteVi: 'Đúng: Nêu điểm khó chịu hơn cả cái nóng (độ ẩm cao).' },
            { key: 'c', text: 'クーラーがあればいい', noteVi: 'Sai sắc thái: Không khớp cấu trúc nhấn mạnh của 「はともかく」.' },
          ],
        },
        {
          id: 'skb-l11-4-5',
          number: 5,
          prompt: '{優勝|ゆうしょう}できるかどうかはともかく、(___)。',
          translationVi: 'Chuyện có vô địch được hay không thì tạm gác sang một bên, trước hết hãy cố gắng hết sức mình nào.',
          correctKey: 'a',
          grammarPoint: '～かどうかはともかく + ý chí/mục tiêu quan trọng hơn',
          explanationVi:
            'Gác kết quả thắng thua (優勝できるかどうか) sang một bên để nhấn mạnh **điều quan trọng nhất cần làm ngay** là cố gắng hết mình (精いっぱい頑張ろう). Câu b và c không thể hiện điều quan trọng hơn cần nhấn mạnh.',
          options: [
            { key: 'a', text: '{精|せい}いっぱい{頑張|がんば}ろう', noteVi: 'Đúng: Nhấn mạnh nỗ lực hết mình quan trọng hơn kết quả.' },
            { key: 'b', text: 'あまり{気|き}にしないほうがいい', noteVi: 'Sai: Trùng lặp ý "đừng bận tâm", không nêu điều nhấn mạnh mới.' },
            { key: 'c', text: '{今|いま}はとても{緊張|きんちょう}している', noteVi: 'Sai: Chỉ tả cảm xúc hiện tại, không hợp ý gác lại để tập trung.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l11-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～はさておき」 (Tạm gác ~ sang một bên, trước hết hãy ưu tiên...).',
      focusTag: '⑤ ～はさておき',
      questions: [
        {
          id: 'skb-l11-5-1',
          number: 1,
          prompt: '(___)はさておき、{値段|ねだん}の{安|やす}さが{気|き}に{入|い}った。',
          translationVi: 'Chất lượng thì tạm gác sang một bên, tôi rất ưng cái giá rẻ của nó.',
          correctKey: 'a',
          grammarPoint: 'Danh từ trung tính (chưa đánh giá tốt/xấu) + はさておき',
          explanationVi:
            '「～はさておき」 mang nghĩa "tạm gác khía cạnh đó sang một bên, chưa bàn tới (tốt hay xấu)", nên danh từ phía trước phải là **khái niệm chung/trung tính** (品質 — chất lượng), không gắn sẵn tính từ đánh giá như 「いい品質」 hay 「悪い品質」.',
          options: [
            { key: 'a', text: '{品質|ひんしつ}', noteVi: 'Đúng: Danh từ trung tính 「品質はさておき」.' },
            { key: 'b', text: 'いい{品質|ひんしつ}', noteVi: 'Sai: Đã đánh giá là "tốt" rồi thì không cần gác lại.' },
            { key: 'c', text: '{悪|わる}い{品質|ひんしつ}', noteVi: 'Sai: Gắn sẵn đánh giá xấu, không dùng với 「はさておき」.' },
          ],
        },
        {
          id: 'skb-l11-5-2',
          number: 2,
          prompt: 'スポーツ{大会|たいかい}のプログラムはさておき、(___)。',
          translationVi: 'Chương trình chi tiết của đại hội thể thao tạm gác lại đã, hãy quyết định lịch trình (ngày tổ chức) trước đi.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～はさておき là việc có độ ưu tiên cao hơn / cơ bản hơn',
          explanationVi:
            'Đặc trưng cốt lõi của 「～はさておき」 là **gác việc thứ yếu sang một bên để làm việc cơ bản hơn / ưu tiên trước** (日程を決めよう — quyết định ngày tổ chức trước). Câu b (chuẩn bị xong hết rồi) mâu thuẫn, câu c (tôi cũng muốn tham gia) không phải việc ưu tiên xử lý trước.',
          options: [
            { key: 'a', text: '{日程|にってい}を{決|き}めよう', noteVi: 'Đúng: Quyết định ngày tổ chức là bước cơ bản ưu tiên hàng đầu.' },
            { key: 'b', text: '{準備|じゅんび}はすべて{整|ととの}った', noteVi: 'Sai: Mâu thuẫn với việc chương trình còn đang gác lại.' },
            { key: 'c', text: 'わたしも{参加|さんか}したい', noteVi: 'Sai: Không liên quan đến thứ tự ưu tiên công việc.' },
          ],
        },
        {
          id: 'skb-l11-5-3',
          number: 3,
          prompt: '{料理|りょうり}の{注文|ちゅうもん}はさておき、(___)。',
          translationVi: 'Chuyện gọi món ăn tạm để sau đi, trước hết chúng ta hãy cụng ly nào!',
          correctKey: 'b',
          grammarPoint: '～はさておき、まず～ (gác việc kia lại, trước hết làm việc này)',
          explanationVi:
            '「～はさておき」 rất hay đi với 「まず〜」 (trước hết hãy...). Gác chuyện gọi món (料理の注文) để làm việc ưu tiên trước trong tiệc là 「まず乾杯しましょう」 (trước hết cụng ly nào). Câu c hỏi muốn ăn gì lại mâu thuẫn với việc gác chuyện gọi món.',
          options: [
            { key: 'a', text: 'わたしたちはたくさん{飲|の}んだ', noteVi: 'Sai: Diễn tả quá khứ, không mang nghĩa ưu tiên hành động trước mắt.' },
            { key: 'b', text: 'まず{乾杯|かんぱい}しましょう', noteVi: 'Đúng: Việc ưu tiên làm trước trong bữa tiệc.' },
            { key: 'c', text: 'まず{何|なに}が{食|た}べたいですか', noteVi: 'Sai logic: Lại quay về chuyện gọi món vừa gác lại.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l11-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 11.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l11-6-1',
          number: 1,
          prompt: '{山田君|やまだくん}は{分野|ぶんや}(___)、いろいろな{本|ほん}を{読|よ}んでいる。',
          translationVi: 'Cậu Yamada đọc đủ mọi loại sách, bất kể lĩnh vực nào.',
          correctKey: 'a',
          grammarPoint: '分野を問わず (bất kể lĩnh vực nào)',
          explanationVi:
            '「分野」 (lĩnh vực) là danh từ phạm trù rộng → dùng 「分野を問わず」 (bất kể lĩnh vực nào) là chuẩn xác nhất. 「もかまわず」 không đi với danh từ phạm trù trung tính như vậy, còn 「はさておき」 mang nghĩa gác chủ đề sang một bên để bàn việc ưu tiên hơn.',
          options: [
            { key: 'a', text: 'を{問|と}わず', noteVi: 'Đúng: 「分野を問わず」 = không phân biệt lĩnh vực.' },
            { key: 'b', text: 'もかまわず', noteVi: 'Sai: Không mang nghĩa "bất chấp trở ngại".' },
            { key: 'c', text: 'はさておき', noteVi: 'Sai: Không phải gác chủ đề để ưu tiên việc khác.' },
          ],
        },
        {
          id: 'skb-l11-6-2',
          number: 2,
          prompt: '{子供|こども}は{服|ふく}が{汚|よご}れるの(___)、{泥遊|どろあそ}びを{続|つづ}けている。',
          translationVi: 'Lũ trẻ mặc kệ quần áo bị lấm bẩn mà vẫn cứ tiếp tục nghịch bùn.',
          correctKey: 'b',
          grammarPoint: 'Vる + のもかまわず (mặc kệ điều đáng ngại)',
          explanationVi:
            '「服が汚れるの」 là việc đáng lẽ phải tránh/bận tâm, nhưng bọn trẻ vẫn mặc kệ để chơi bùn → chuẩn mẫu 「～のもかまわず」. 「を問わず」 chỉ đi với danh từ phạm trù, còn 「はともかく」 không dùng cho hành động đang diễn ra bất chấp như thế này.',
          options: [
            { key: 'a', text: 'を{問|と}わず', noteVi: 'Sai kết nối và sai nghĩa.' },
            { key: 'b', text: 'もかまわず', noteVi: 'Đúng: 「服が汚れるのもかまわず」 = mặc kệ quần áo bẩn.' },
            { key: 'c', text: 'はともかく', noteVi: 'Sai sắc thái: Không dùng để tả việc bất chấp nghịch bùn.' },
          ],
        },
        {
          id: 'skb-l11-6-3',
          number: 3,
          prompt: 'お{酒|さけ}を{飲|の}むか{飲|の}まないか(___)、{新年会|しんねんかい}の{会費|かいひ}は{全員|ぜんいん}7,000{円|えん}です。',
          translationVi: 'Bất kể có uống rượu hay không uống rượu, hội phí tiệc tân niên là 7.000 yên cho tất cả mọi người.',
          correctKey: 'c',
          grammarPoint: 'VるかVないか + にかかわらず (bất kể có ~ hay không)',
          explanationVi:
            'Cấu trúc 「VるかVないかにかかわらず」 (bất kể có làm hay không) đi với quy định đồng nhất ở vế sau (会費は全員7,000円です). 「もかまわず」 và 「はさておき」 đều sai cấu trúc và nghĩa ở đây.',
          options: [
            { key: 'a', text: 'もかまわず', noteVi: 'Sai kết nối: Không đi sau 「～か～ないか」.' },
            { key: 'b', text: 'はさておき', noteVi: 'Sai nghĩa: Đây là quy định đồng nhất chứ không phải gác chủ đề.' },
            { key: 'c', text: 'にかかわらず', noteVi: 'Đúng: 「飲むか飲まないかにかかわらず」 = bất kể uống hay không.' },
          ],
        },
        {
          id: 'skb-l11-6-4',
          number: 4,
          prompt: '{試合|しあい}の{勝|か}ち{負|ま}け(___)、{自分|じぶん}が{大|おお}きな{失敗|しっぱい}をしなかったことはうれしい。',
          translationVi: 'Chuyện thắng thua của trận đấu thì khoan hãy nói, nhưng tôi vui vì bản thân đã không mắc sai lầm lớn nào.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～はともかく vs ～にかかわらず',
          explanationVi:
            'Người nói muốn **tạm gác chuyện thắng thua sang một bên để nhấn mạnh điều mình thấy vui hơn** (không mắc sai lầm lớn) → dùng 「はともかく」. Không dùng 「にかかわらず」 vì câu không diễn tả một quy định/kết quả khách quan bất biến, mà là đánh giá chủ quan của người nói.',
          options: [
            { key: 'a', text: 'にかかわらず', noteVi: 'Sai sắc thái: Không hợp với cảm xúc chủ quan nhấn mạnh một khía cạnh khác.' },
            { key: 'b', text: 'はともかく', noteVi: 'Đúng: Gác chuyện thắng thua lại để nhấn mạnh niềm vui khác.' },
            { key: 'c', text: 'もかまわず', noteVi: 'Sai: Không phải hành động bất chấp.' },
          ],
        },
        {
          id: 'skb-l11-6-5',
          number: 5,
          prompt: 'わたしのこと(___)、あなたは{今|いま}、{一番大切|いちばんたいせつ}な{人|ひと}のことを{考|かんが}えるべきです。',
          translationVi: 'Chuyện của tôi hãy tạm gác sang một bên đi, lúc này bạn nên nghĩ đến người quan trọng nhất của mình.',
          correctKey: 'c',
          grammarPoint: '～はさておき (gác chuyện này lại để ưu tiên chuyện quan trọng hơn)',
          explanationVi:
            'Vế sau nhấn mạnh điều có **độ ưu tiên cao nhất lúc này** (今、一番大切な人のことを考えるべきです), nên gác chuyện của bản thân sang một bên bằng 「はさておき」 là chuẩn xác nhất.',
          options: [
            { key: 'a', text: 'もかまわず', noteVi: 'Sai: Không đi với lời khuyên 「～べきです」.' },
            { key: 'b', text: 'を{問|と}わず', noteVi: 'Sai: 「わたしのこと」 không phải danh từ phạm trù.' },
            { key: 'c', text: 'はさておき', noteVi: 'Đúng: Tạm gác chuyện của tôi để ưu tiên điều quan trọng nhất.' },
          ],
        },
      ],
    },
  ],
};
