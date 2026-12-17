import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson17: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-17',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}17{課|か} ～だから（{理由|りゆう}）-2 — {練習|れんしゅう}',
  titleVi: 'Bài 17: Vì ~ (Nguyên nhân / Lý do - Phần 2) (Bài tập thực hành)',
  subtitle: '23 câu luyện tập 5 mẫu ngữ pháp chỉ nguyên nhân/lý do nâng cao: ～ことだし, ～のことだから, ～だけに, ～ばかりに, ～からには／以上（は）／上は',
  sourcePages: 'Sách tr. 80–81 (PDF tr. 90–91) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l17-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ことだし」 (Vả lại cũng vì ~ nên hãy/muốn ~).',
      focusTag: '① ～ことだし',
      questions: [
        {
          id: 'skb-l17-1-1',
          number: 1,
          prompt: '{出発|しゅっぱつ}まで{時間|じかん}も{十分|じゅうぶん}(___)ことだし、ロビーでちょっとお{茶|ちゃ}でも{飲|の}みませんか。',
          translationVi: 'Vả lại cho đến lúc khởi hành cũng còn dư dả thời gian, hay là chúng ta ra sảnh uống chút trà nhé?',
          correctKey: 'a',
          grammarPoint: 'Thể thông thường (Vる / Aい / Aな / Nの) + ことだし',
          explanationVi:
            'Trước 「ことだし」 bắt buộc dùng **thể thông thường** (ある). Không dùng thể lịch sự 「あります」 hay thêm 「の」 sau động từ 「あるの」.',
          options: [
            { key: 'a', text: 'ある', noteVi: 'Đúng: Thể thông thường + ことだし.' },
            { key: 'b', text: 'あります', noteVi: 'Sai cách nối: Không dùng thể lịch sự 「ます」 trước 「ことだし」.' },
            { key: 'c', text: 'あるの', noteVi: 'Sai cách nối: Không thêm 「の」 giữa động từ và 「ことだし」.' },
          ],
        },
        {
          id: 'skb-l17-1-2',
          number: 2,
          prompt: '{今週|こんしゅう}は{忙|いそが}しかったことだし、(___)。',
          translationVi: 'Tuần này cũng đã bận rộn rồi, nên cuối tuần tôi muốn nghỉ ngơi thư thả.',
          correctKey: 'c',
          grammarPoint: 'Sau ～ことだし đi với ý chí, mong muốn, rủ rê hoặc phán đoán của người nói',
          explanationVi:
            '「～ことだし」 nêu một lý do tiêu biểu để dẫn sang **ý hướng, mong muốn, đề nghị/rủ rê** ở vế sau (週末はゆっくり休みたい). Không dùng để tường thuật đơn thuần kết quả quá khứ (a, b).',
          options: [
            { key: 'a', text: 'とても{疲|つか}れた', noteVi: 'Sai: Chỉ là kết quả quá khứ đơn thuần, không có ý hướng/đề xuất.' },
            { key: 'b', text: 'メールもできなかった', noteVi: 'Sai: Tường thuật sự việc đã qua, không hợp 「ことだし」.' },
            { key: 'c', text: '{週末|しゅうまつ}はゆっくり{休|やす}みたい', noteVi: 'Đúng: Thể hiện mong muốn của người nói ở vế sau.' },
          ],
        },
        {
          id: 'skb-l17-1-3',
          number: 3,
          prompt: 'このベッドは{品質|ひんしつ}もいいことだし、(___)。',
          translationVi: 'Chiếc giường này chất lượng cũng tốt đấy, nên tôi quyết định mua chiếc này vậy.',
          correctKey: 'b',
          grammarPoint: '～ことだし + Quyết định/ý chí (～ことにしよう)',
          explanationVi:
            'Từ lý do tích cực "chất lượng cũng tốt", người nói đưa ra **quyết định/ý chí** 「これを買うことにしよう」 (quyết định mua cái này). Câu a (giá đắt) ngược nghĩa, còn câu c (bán chạy) là sự thật quá khứ không phải ý hướng của người nói.',
          options: [
            { key: 'a', text: '{値段|ねだん}が{高|たか}い', noteVi: 'Sai nghĩa và không phải vế ý hướng/quyết định.' },
            { key: 'b', text: 'これを{買|か}うことにしよう', noteVi: 'Đúng: Quyết định/ý chí của người nói dựa trên lý do vế trước.' },
            { key: 'c', text: 'よく{売|う}れた', noteVi: 'Sai: Sự việc đã xảy ra, không phải ý chí/đề xuất.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l17-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～のことだから」 (Vì là người có tính cách/đặc điểm ~ nên chắc hẳn ~).',
      focusTag: '② ～のことだから',
      questions: [
        {
          id: 'skb-l17-2-1',
          number: 1,
          prompt: '{海|うみ}が{好|す}きな{母|はは}のことだから、(___)。',
          translationVi: 'Vì là mẹ tôi—người vốn rất thích biển—nên tầm này chắc hẳn mẹ đang tận hưởng ở Hawaii rồi.',
          correctKey: 'a',
          grammarPoint: 'N（người）+ のことだから + Suy đoán (～だろう／はずだ／に違いない)',
          explanationVi:
            'Vế sau của 「～のことだから」 bắt buộc phải là **phán đoán/suy đoán** của người nói dựa trên sự hiểu biết về tính cách/thói quen của nhân vật đó (今ごろはハワイで楽しんでいるだろう). Không dùng câu khẳng định sự thật trực tiếp không có yếu tố suy đoán (b, c).',
          options: [
            { key: 'a', text: '{今|いま}ごろはハワイで{楽|たの}しんでいるだろう', noteVi: 'Đúng: Câu suy đoán 「～だろう」 rất chuẩn với 「のことだから」.' },
            { key: 'b', text: '{海|うみ}で{遊|あそ}ぶのをとても{楽|たの}しみにしている', noteVi: 'Sai: Tường thuật trạng thái hiện tại, thiếu sắc thái suy đoán.' },
            { key: 'c', text: '{海|うみ}に{行|い}けて{良|よ}かったと{言|い}っている', noteVi: 'Sai: Tường thuật lời nói thực tế, không phải suy đoán.' },
          ],
        },
        {
          id: 'skb-l17-2-2',
          number: 2,
          prompt: '{厳|きび}しい{原田|はらだ}コーチのことだから、(___)。',
          translationVi: 'Vì là huấn luyện viên Harada vốn rất nghiêm khắc nên nếu thua trận chắc chắn ông ấy sẽ nổi giận ghê lắm đấy.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ vế sau là nhân vật ở vế trước + Suy đoán chắc chắn (きっと～よ)',
          explanationVi:
            'Sau 「～のことだから」 phải nói về **phản ứng/hành động được suy đoán của chính nhân vật đó** (原田コーチ → 試合に負けたらきっとすごく怒るよ). Câu a và c lại nói về cảm xúc của "chúng tôi/tôi" (僕たち/僕), sai trọng tâm.',
          options: [
            { key: 'a', text: '{僕|ぼく}たちはとても{緊張|きんちょう}した', noteVi: 'Sai: Nói về cảm xúc quá khứ của "chúng tôi", không phải suy đoán về HLV.' },
            { key: 'b', text: '{試合|しあい}に{負|ま}けたらきっとすごく{怒|おこ}るよ', noteVi: 'Đúng: Suy đoán hành động của HLV Harada dựa trên tính nghiêm khắc.' },
            { key: 'c', text: '{僕|ぼく}は{試合|しあい}には{負|ま}けたくないよ', noteVi: 'Sai: Mong muốn của người nói, không phải suy đoán về nhân vật.' },
          ],
        },
        {
          id: 'skb-l17-2-3',
          number: 3,
          prompt: '{栄養士|えいようし}の{彼女|かのじょ}のことだから、{食|た}べ{物|もの}には{十分|じゅうぶん}(___)。',
          translationVi: 'Vì là cô ấy—một chuyên gia dinh dưỡng—nên chắc chắn cô ấy rất chú ý đến ăn uống.',
          correctKey: 'c',
          grammarPoint: '～のことだから + ～はずだ (suy đoán có cơ sở)',
          explanationVi:
            'Cần đuôi câu suy đoán có căn cứ → 「気をつけているはずだ」 (chắc hẳn là đang chú ý). Câu a chỉ trần thuật sự thật, còn câu b là mong muốn/nhờ vả 「～てほしい」 không đi với 「のことだから」.',
          options: [
            { key: 'a', text: '{気|き}をつけている', noteVi: 'Sai: Thiếu biểu hiện suy đoán ở cuối câu.' },
            { key: 'b', text: '{気|き}をつけてほしい', noteVi: 'Sai: Câu mong muốn tác động lên người khác không dùng với 「のことだから」.' },
            { key: 'c', text: '{気|き}をつけているはずだ', noteVi: 'Đúng: Đuôi suy đoán 「～はずだ」 phù hợp hoàn hảo.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l17-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～だけに」 (Chính vì ~ nên càng ~ / Tương xứng với ~).',
      focusTag: '③ ～だけに',
      questions: [
        {
          id: 'skb-l17-3-1',
          number: 1,
          prompt: 'みんなに{期待|きたい}されているだけに、(___)。',
          translationVi: 'Chính vì được mọi người kỳ vọng nên tôi lại càng lo lắng không biết có làm ra được tác phẩm tốt hay không.',
          correctKey: 'b',
          grammarPoint: '～だけに (chính vì thế nên càng cảm thấy/càng trở nên...)',
          explanationVi:
            '「～だけに」 nhấn mạnh mức độ tương xứng của kết quả/trạng thái phía sau ("chính vì được kỳ vọng nhiều nên nỗi lo càng lớn": いい作品ができるかどうか心配だ). Không đi với câu mệnh lệnh (頑張れ), còn câu c (không làm được) không thể hiện sắc thái "tương xứng/càng hơn".',
          options: [
            { key: 'a', text: 'いい{作品|さくひん}ができるように{頑張|がんば}れ', noteVi: 'Sai: Câu mệnh lệnh không đi sau 「だけに」.' },
            { key: 'b', text: 'いい{作品|さくひん}ができるかどうか{心配|しんぱい}だ', noteVi: 'Đúng: Chính vì kỳ vọng lớn nên áp lực/lo lắng càng lớn.' },
            { key: 'c', text: 'いい{作品|さくひん}ができなかった', noteVi: 'Sai sắc thái: Không hợp logic tương xứng của 「だけに」.' },
          ],
        },
        {
          id: 'skb-l17-3-2',
          number: 2,
          prompt: '{彼|かれ}はクラスのリーダーだけに、(___)。',
          translationVi: 'Chính vì anh ấy là lớp trưởng nên trách nhiệm rất nặng nề.',
          correctKey: 'c',
          grammarPoint: 'N + だけに (tương xứng với cương vị/đặc điểm đó)',
          explanationVi:
            'Với cương vị là lớp trưởng (クラスのリーダー), hệ quả tương xứng đương nhiên là 「責任が重い」 (trách nhiệm nặng nề). Câu a (tôi thích anh ấy) không phải hệ quả tương xứng trực tiếp, còn câu b là câu ý chí/tác động 「頑張ってもらおう」 không đi sau 「だけに」.',
          options: [
            { key: 'a', text: 'わたしは{彼|かれ}が{好|す}きだ', noteVi: 'Sai: Cảm xúc cá nhân không mang tính hệ quả tương xứng.' },
            { key: 'b', text: '{頑張|がんば}ってもらおう', noteVi: 'Sai: Câu biểu thị ý hướng không đi sau 「だけに」.' },
            { key: 'c', text: '{責任|せきにん}が{重|おも}い', noteVi: 'Đúng: Hệ quả tương xứng với vị trí lớp trưởng.' },
          ],
        },
        {
          id: 'skb-l17-3-3',
          number: 3,
          prompt: '{彼|かれ}は{営業|えいぎょう}の{仕事|しごと}をしているだけに、(___)。',
          translationVi: 'Chính vì làm công việc kinh doanh (sales) nên anh ấy ăn nói khéo léo hơn người khác.',
          correctKey: 'a',
          grammarPoint: 'Đánh giá tương xứng với nghề nghiệp/kinh nghiệm',
          explanationVi:
            'Làm sales nên ăn nói khéo hơn người khác (ほかの人より話すのが上手だ) là nhận xét đánh giá cực kỳ tương xứng. Câu b (được gọi là nhân viên sales) và c (làm việc chạy ngoài) chỉ là định nghĩa hiển nhiên của nghề, không mang sắc thái khen/nhấn mạnh của 「だけに」.',
          options: [
            { key: 'a', text: 'ほかの{人|ひと}より{話|はな}すのが{上手|じょうず}だ', noteVi: 'Đúng: Năng lực tương xứng rõ rệt với công việc sales.' },
            { key: 'b', text: '{営業|えいぎょう}マンと{呼|よ}ばれている', noteVi: 'Sai: Chỉ là tên gọi hiển nhiên, không phải đánh giá tương xứng.' },
            { key: 'c', text: '{外回|そとまわ}りの{仕事|しごと}をする', noteVi: 'Sai: Mô tả công việc thông thường, không có sắc thái nhấn mạnh.' },
          ],
        },
        {
          id: 'skb-l17-3-4',
          number: 4,
          prompt: '{田中君|たなかくん}は{海|うみ}に{近|ちか}い{村|むら}で{育|そだ}っただけに、(___)。',
          translationVi: 'Chính vì lớn lên ở ngôi làng gần biển nên Tanaka rất rành tên các loài cá.',
          correctKey: 'a',
          grammarPoint: 'Trải nghiệm vế trước → Kết quả tương xứng thuận chiều',
          explanationVi:
            'Lớn lên ở làng chài gần biển → hệ quả tương xứng thuận chiều là 「魚の名前をよく知っている」 (biết rất rõ tên các loài cá). Câu b ngược chiều (nếu ngược chiều phải dùng 「わりに」), còn câu c (mang quà biển về) là hành động nhất thời không phải đặc điểm tương xứng.',
          options: [
            { key: 'a', text: '{魚|さかな}の{名前|なまえ}をよく{知|し}っている', noteVi: 'Đúng: Kiến thức hoàn toàn tương xứng với nơi lớn lên.' },
            { key: 'b', text: '{魚|さかな}の{名前|なまえ}はあまり{知|し}らない', noteVi: 'Sai: Trái ngược kỳ vọng (phải dùng 「わりに」 hoặc 「のに」).' },
            { key: 'c', text: '{海|うみ}のお{土産|みやげ}を{持|も}ってきてくれた', noteVi: 'Sai: Hành động ngẫu nhiên, không phải kết quả tương xứng từ việc lớn lên ở đó.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l17-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ばかりに」 (Chỉ vì ~ mà gây ra hậu quả xấu / Vì quá muốn ~ nên làm điều khác thường).',
      focusTag: '④ ～ばかりに',
      questions: [
        {
          id: 'skb-l17-4-1',
          number: 1,
          prompt: 'バスに(___)ばかりに、{予定|よてい}の{新幹線|しんかんせん}に{乗|の}れなかった。',
          translationVi: 'Chỉ vì lỡ chuyến xe buýt mà tôi đã không kịp lên chuyến Shinkansen theo dự định.',
          correctKey: 'c',
          grammarPoint: 'Thể thông thường (Vた) + ばかりに',
          explanationVi:
            '「～ばかりに」 nối sau **thể thông thường** (thường là Vた khi chỉ nguyên nhân đã xảy ra → 乗り遅れたばかりに). Không nối với 「の」 (a) hay thể て (b).',
          options: [
            { key: 'a', text: '{乗|の}り{遅|おく}れの', noteVi: 'Sai cách nối: Không dùng 「Nの + ばかりに」.' },
            { key: 'b', text: '{乗|の}り{遅|おく}れて', noteVi: 'Sai cách nối: Thể て không nối với 「ばかりに」.' },
            { key: 'c', text: '{乗|の}り{遅|おく}れた', noteVi: 'Đúng: Thể thông thường quá khứ Vた + ばかりに.' },
          ],
        },
        {
          id: 'skb-l17-4-2',
          number: 2,
          prompt: '{木村氏|きむらし}は{記者会見|きしゃかいけん}の{時|とき}、{一言|ひとこと}{多|おお}かったばかりに、(___)。',
          translationVi: 'Ông Kimura chỉ vì lỡ nói thừa một câu trong buổi họp báo mà đã đánh mất hoàn toàn uy tín.',
          correctKey: 'a',
          grammarPoint: '～ばかりに + Hậu quả xấu ngoài dự kiến (sắc thái hối tiếc)',
          explanationVi:
            '「～ばかりに」 (khi không đi sau ～たい) luôn dẫn đến **hậu quả tiêu cực ngoài mong đợi** kèm sắc thái tiếc nuối → 「信用をなくしてしまった」 (đánh mất lòng tin). Không đi với kết quả tốt (b) hay hành động khắc phục có chủ ý (c).',
          options: [
            { key: 'a', text: '{信用|しんよう}をなくしてしまった', noteVi: 'Đúng: Hậu quả xấu nặng nề chỉ vì một sơ suất nhỏ.' },
            { key: 'b', text: 'すっかり{人気者|にんきもの}になった', noteVi: 'Sai: Kết quả tích cực không đi với nghĩa này của 「ばかりに」.' },
            { key: 'c', text: 'すぐに{言|い}い{直|なお}した', noteVi: 'Sai: Hành động xử lý chủ động, không phải hậu quả xấu.' },
          ],
        },
        {
          id: 'skb-l17-4-3',
          number: 3,
          prompt: '{外国|がいこく}で、その{国|くに}の{言葉|ことば}が{話|はな}せないばかりに、(___)。',
          translationVi: 'Ở nước ngoài, chỉ vì không nói được ngôn ngữ của nước đó mà tôi đã lỡ mua phải món đồ đắt cắt cổ.',
          correctKey: 'c',
          grammarPoint: 'Hậu quả xấu ngoài ý muốn (～てしまった) sau ～ばかりに',
          explanationVi:
            'Cần một kết quả tiêu cực/đáng tiếc → 「高い買い物をしてしまった」 (lỡ mua hớ/mua đồ đắt). Câu a là giải pháp bình thường, còn câu b là suy nghĩ/ý chí 「～ようと思った」 không đi sau 「ばかりに」.',
          options: [
            { key: 'a', text: 'ガイドを{頼|たの}んで{通訳|つうやく}してもらった', noteVi: 'Sai: Hành động ứng phó bình thường, không phải hậu quả xấu.' },
            { key: 'b', text: '{外国語|がいこくご}をしっかり{勉強|べんきょう}しようと{思|おも}った', noteVi: 'Sai: Không đi với ý hướng/quyết tâm của người nói.' },
            { key: 'c', text: '{高|たか}い{買|か}い{物|もの}をしてしまった', noteVi: 'Đúng: Hậu quả đáng tiếc do bất đồng ngôn ngữ.' },
          ],
        },
        {
          id: 'skb-l17-4-4',
          number: 4,
          prompt: '{弟|おとうと}はジェットコースターに{乗|の}りたいばかりに、(___)そうだ。',
          translationVi: 'Nghe nói em trai tôi chỉ vì quá muốn đi tàu lượn siêu tốc mà đã đứng xếp hàng chờ suốt tận 2 tiếng đồng hồ.',
          correctKey: 'c',
          grammarPoint: 'Vたい + ばかりに + Hành động phi thường / vượt mức bình thường',
          explanationVi:
            'Khi 「～ばかりに」 đi sau dạng mong muốn 「～たい」 (乗りたいばかりに), vế sau diễn tả **hành động ở mức độ khác thường, bỏ công sức rất lớn** để đạt được mong muốn đó (2時間も並んで待った — xếp hàng đợi tận 2 tiếng). Câu a và b chỉ là sở thích/suy nghĩ bình thường.',
          options: [
            { key: 'a', text: '{遊園地|ゆうえんち}が{好|す}きなのだ', noteVi: 'Sai: Chỉ sở thích thông thường.' },
            { key: 'b', text: 'どの{遊園地|ゆうえんち}がいいか{考|かんが}えている', noteVi: 'Sai: Hành động suy nghĩ bình thường, không có mức độ khác thường.' },
            { key: 'c', text: '2{時間|じかん}も{並|なら}んで{待|ま}った', noteVi: 'Đúng: Hành động vượt mức thông thường chỉ vì quá muốn đạt mục đích.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l17-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～からには・～以上（は）・～上は」 (Một khi đã ~ thì đương nhiên phải / nhất định sẽ ~).',
      focusTag: '⑤ ～からには・～以上（は）・～上は',
      questions: [
        {
          id: 'skb-l17-5-1',
          number: 1,
          prompt: 'A{社|しゃ}の{社長|しゃちょう}が{来|く}るからには、(___)。',
          translationVi: 'Một khi giám đốc công ty A đã đích thân đến thì chúng ta cũng phải chuẩn bị thật chu đáo.',
          correctKey: 'b',
          grammarPoint: '～からには + Hành động/ý chí mang tính đương nhiên phải làm',
          explanationVi:
            '「～からには」 nhấn mạnh sự **đương nhiên về mặt lý lẽ/trách nhiệm** (giám đốc đối tác đến → ta phải chuẩn bị kỹ: 我々もしっかり準備をしよう). Câu a (cùng đi đánh golf) không phải điều đương nhiên, còn câu c (giám đốc bên mình đang căng thẳng) chỉ là trạng thái chứ không phải ý hướng/phán đoán.',
          options: [
            { key: 'a', text: '{一緒|いっしょ}にゴルフをしよう', noteVi: 'Sai logic: Không phải việc đương nhiên cần làm.' },
            { key: 'b', text: '{我々|われわれ}もしっかり{準備|じゅんび}をしよう', noteVi: 'Đúng: Ý chí/hành động chuẩn bị đương nhiên cần thực hiện.' },
            { key: 'c', text: 'うちの{社長|しゃちょう}は{緊張|きんちょう}している', noteVi: 'Sai: Chỉ miêu tả trạng thái, không phải phán đoán/ý chí.' },
          ],
        },
        {
          id: 'skb-l17-5-2',
          number: 2,
          prompt: '{君|きみ}がそこまで{言|い}うからには、(___)。',
          translationVi: 'Một khi cậu đã nói đến mức đó thì chắc hẳn phải có lý do gì đó rồi nhỉ.',
          correctKey: 'a',
          grammarPoint: '～からには + Phán đoán/suy luận mang tính hiển nhiên (～だろうね)',
          explanationVi:
            'Sau 「～からには」 có thể là **phán đoán đương nhiên** của người nói (何か理由があるんだろうね — hẳn là có lý do gì đó). Câu b và c là sự việc đã xảy ra ở quá khứ, không đi với 「からには」.',
          options: [
            { key: 'a', text: '{何|なに}か{理由|りゆう}があるんだろうね', noteVi: 'Đúng: Phán đoán hợp lý, đương nhiên từ việc đối phương khẳng định mạnh mẽ.' },
            { key: 'b', text: '{僕|ぼく}はわかったよ', noteVi: 'Sai: Tường thuật trạng thái đã hiểu, không có sắc thái đương nhiên.' },
            { key: 'c', text: 'みんなが{理解|りかい}できたよ', noteVi: 'Sai: Sự việc đã hoàn tất, không hợp 「からには」.' },
          ],
        },
        {
          id: 'skb-l17-5-3',
          number: 3,
          prompt: '{入館料|にゅうかんりょう}を1,000{円|えん}{払|はら}った{以上|いじょう}、(___)。',
          translationVi: 'Đã bỏ tiền mua vé vào cửa 1.000 yên rồi thì phải tham quan cho thật kỹ mới được.',
          correctKey: 'b',
          grammarPoint: 'Vた + 以上（は） + Quyết tâm/ý chí (～しよう)',
          explanationVi:
            'Đã bỏ 1.000 yên mua vé rồi → quyết tâm đương nhiên là 「しっかり見学しよう」 (tham quan cho đáng đồng tiền). Câu a (đòi tiền thừa) sai logic, còn câu c (vào được rồi) chỉ là kết quả đương nhiên chứ không phải ý chí/phán đoán.',
          options: [
            { key: 'a', text: 'おつりをもらえませんか', noteVi: 'Sai logic: Không liên quan đến ý chí sau khi đã trả tiền vé.' },
            { key: 'b', text: 'しっかり{見学|けんがく}しよう', noteVi: 'Đúng: Ý chí/quyết tâm tận dụng tối đa sau khi đã trả tiền.' },
            { key: 'c', text: 'さあ、{入館|にゅうかん}できる', noteVi: 'Sai: Không phải phán đoán trách nhiệm hay quyết tâm.' },
          ],
        },
        {
          id: 'skb-l17-5-4',
          number: 4,
          prompt: '{子供|こども}を{預|あず}かる{上|うえ}は、(___)。',
          translationVi: 'Một khi đã nhận trông giữ trẻ thì bắt buộc phải có trách nhiệm.',
          correctKey: 'a',
          grammarPoint: 'Vる/Vた + 上は + Nghĩa vụ/trách nhiệm (～なければならない)',
          explanationVi:
            '「～上は」 là dạng văn viết/trang trọng tương đương 「～からには・～以上は」, thường đi với nghĩa vụ, quyết tâm mạnh mẽ → 「責任を持たなければならない」 (phải có trách nhiệm). Không đi với cảm nhận nhẹ nhàng (b) hay tường thuật quá khứ (c).',
          options: [
            { key: 'a', text: '{責任|せきにん}を{持|も}たなければならない', noteVi: 'Đúng: Nghĩa vụ đương nhiên khi đã nhận trông trẻ.' },
            { key: 'b', text: '{楽|たの}しくなると{思|おも}う', noteVi: 'Sai sắc thái: Không thể hiện tính nghiêm túc/đương nhiên của 「上は」.' },
            { key: 'c', text: 'いろいろ{準備|じゅんび}をした', noteVi: 'Sai: Hành động đã làm trong quá khứ.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l17-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 17.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l17-6-1',
          number: 1,
          prompt: 'この{町|まち}は{人口|じんこう}が{少|すく}ない(___)、{個人的|こじんてき}なことがみんなに{知|し}られてしまう。',
          translationVi: 'Chính vì thị trấn này ít dân nên chuyện riêng tư của ai cũng bị mọi người biết hết.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～だけに vs ～ことだから / ～以上は',
          explanationVi:
            'Chỉ hệ quả tương xứng đương nhiên với đặc điểm của địa điểm (thị trấn ít dân → ai cũng biết chuyện của nhau) → dùng 「だけに」. 「ことだから」 chỉ dùng cho người (Nのことだから), còn 「以上は」 phải đi với vế sau là ý chí/nghĩa vụ.',
          options: [
            { key: 'a', text: 'ことだから', noteVi: 'Sai: 「～のことだから」 dùng sau danh từ chỉ người + vế sau suy đoán.' },
            { key: 'b', text: '{以上|いじょう}は', noteVi: 'Sai: Vế sau không phải ý chí/nghĩa vụ mà là thực tế.' },
            { key: 'c', text: 'だけに', noteVi: 'Đúng: Chính vì ít dân nên chuyện riêng càng dễ lan truyền.' },
          ],
        },
        {
          id: 'skb-l17-6-2',
          number: 2,
          prompt: '{外|そと}は{寒|さむ}い(___)、{建物|たてもの}の{中|なか}でタクシーが{来|く}るのを{待|ま}ちましょう。',
          translationVi: 'Ngoài trời cũng lạnh đấy, chúng ta vào trong tòa nhà đợi taxi tới đi.',
          correctKey: 'b',
          grammarPoint: '～ことだし + Câu rủ rê nhẹ nhàng (～ましょう)',
          explanationVi:
            'Nêu lý do nhẹ nhàng (ngoài trời lạnh) để đưa ra lời rủ rê 「待ちましょう」 → dùng 「ことだし」. 「だけに」 không đi với câu rủ rê, còn 「からには」 quá nặng nề về trách nhiệm/quyết tâm.',
          options: [
            { key: 'a', text: 'だけに', noteVi: 'Sai: Không đi với câu rủ rê 「～ましょう」.' },
            { key: 'b', text: 'ことだし', noteVi: 'Đúng: Lý do nhẹ nhàng dẫn sang đề nghị/rủ rê.' },
            { key: 'c', text: 'からには', noteVi: 'Sai sắc thái: Quá nặng nề, không dùng cho chuyện thời tiết.' },
          ],
        },
        {
          id: 'skb-l17-6-3',
          number: 3,
          prompt: '{大|おお}きな{仕事|しごと}を{引|ひ}き{受|う}けた(___)、{最後|さいご}まで{頑張|がんば}らなければいけない。',
          translationVi: 'Một khi đã nhận công việc lớn thì phải cố gắng đến cùng.',
          correctKey: 'c',
          grammarPoint: 'Vた + からには + Nghĩa vụ/quyết tâm (～なければいけない)',
          explanationVi:
            'Đã nhận việc lớn → trách nhiệm đương nhiên phải cố gắng đến cuối cùng → chuẩn mẫu 「からには」. 「だけに」 và 「ばかりに」 đều không đi với nghĩa vụ 「～なければいけない」.',
          options: [
            { key: 'a', text: 'だけに', noteVi: 'Sai: Không đi với nghĩa vụ/ý chí mạnh mẽ.' },
            { key: 'b', text: 'ばかりに', noteVi: 'Sai: Dùng cho hậu quả xấu ngoài ý muốn.' },
            { key: 'c', text: 'からには', noteVi: 'Đúng: Một khi đã nhận việc thì phải có trách nhiệm làm đến cùng.' },
          ],
        },
        {
          id: 'skb-l17-6-4',
          number: 4,
          prompt: '{彼女|かのじょ}はモデルになりたい(___)、{無理|むり}なダイエットをしているそうだ。',
          translationVi: 'Nghe nói cô ấy chỉ vì quá muốn trở thành người mẫu nên đang ăn kiêng quá sức.',
          correctKey: 'a',
          grammarPoint: 'Vたい + ばかりに (chỉ vì quá muốn ~ nên làm điều cực đoan)',
          explanationVi:
            'Cấu trúc kinh điển 「Vたい + ばかりに」 (chỉ vì quá muốn làm người mẫu) + hành động cực đoan (ăn kiêng quá sức: 無理なダイエットをしている). 「からには」 và 「ことだし」 không diễn tả sắc thái "quá khao khát đến mức làm chuyện cực đoan".',
          options: [
            { key: 'a', text: 'ばかりに', noteVi: 'Đúng: 「なりたいばかりに」 = chỉ vì quá muốn trở thành...' },
            { key: 'b', text: 'からには', noteVi: 'Sai: Không đi sau 「～たい」 với vế sau tường thuật khách quan.' },
            { key: 'c', text: 'ことだし', noteVi: 'Sai sắc thái: Không diễn tả động cơ cực đoan.' },
          ],
        },
        {
          id: 'skb-l17-6-5',
          number: 5,
          prompt: 'ここは{禁煙席|きんえんせき}(___)、ここでのおたばこはご{遠慮願|えんりょねが}います。',
          translationVi: 'Vì đây là khu vực ghế không hút thuốc, xin quý khách vui lòng không hút thuốc tại đây.',
          correctKey: 'b',
          grammarPoint: 'Thông báo lịch sự thông thường → dùng ～ですので',
          explanationVi:
            'Đây là câu nhắc nhở/yêu cầu lịch sự thông thường (ご遠慮願います) dựa trên sự thật khách quan (ghế cấm hút thuốc) → dùng 「ですので」. 「のことだから」 chỉ dùng cho người + suy đoán, còn 「だけに」 không đi với câu yêu cầu/cấm đoán.',
          options: [
            { key: 'a', text: 'のことだから', noteVi: 'Sai: Chỉ dùng cho người và vế sau là suy đoán.' },
            { key: 'b', text: 'ですので', noteVi: 'Đúng: Lý do lịch sự, chuẩn mực cho câu nhắc nhở khách hàng.' },
            { key: 'c', text: 'だけに', noteVi: 'Sai: Không đi với câu yêu cầu/nhắc nhở 「ご遠慮願います」.' },
          ],
        },
      ],
    },
  ],
};
