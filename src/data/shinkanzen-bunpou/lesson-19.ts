import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson19: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-19',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}19{課|か} ～を{見|み}て{評価|ひょうか}すると・～の{立場|たちば}で{評価|ひょうか}すると — {練習|れんしゅう}',
  titleVi: 'Bài 19: Đánh giá theo tiêu chuẩn / đứng trên lập trường ~ (Bài tập thực hành)',
  subtitle: '25 câu luyện tập 6 mẫu ngữ pháp đánh giá & lập trường: ～わりに（は）, ～にしては, ～だけあって, ～として（は）, ～にとって（は）, ～にしたら／にすれば／にしても',
  sourcePages: 'Sách tr. 88–89 (PDF tr. 98–99) · Đáp án tr. 224',
  sections: [
    {
      id: 'skb-l19-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～わりに（は）」 (Tuy ~ nhưng lại / So với ~ thì lại trái ngược kỳ vọng).',
      focusTag: '① ～わりに（は）',
      questions: [
        {
          id: 'skb-l19-1-1',
          number: 1,
          prompt: 'この{寺|てら}は(___)わりには{観光客|かんこうきゃく}が{少|すく}ない。',
          translationVi: 'Ngôi chùa này tuy nổi tiếng nhưng lại ít khách du lịch.',
          correctKey: 'b',
          grammarPoint: 'Aな（+ な）+ わりに（は）',
          explanationVi:
            'Cách nối của 「～わりに（は）」 là **dạng bổ nghĩa danh từ** (Vる/Vた, Aい, Aな + な, Nの) → tính từ đuôi な phải giữ 「な」: 「有名なわりには」.',
          options: [
            { key: 'a', text: '{有名|ゆうめい}', noteVi: 'Sai cách nối: Thiếu 「な」 sau tính từ đuôi な.' },
            { key: 'b', text: '{有名|ゆうめい}な', noteVi: 'Đúng: Aな + な + わりには.' },
            { key: 'c', text: '{有名|ゆうめい}だ', noteVi: 'Sai cách nối: Không dùng 「だ」 trước 「わりには」.' },
          ],
        },
        {
          id: 'skb-l19-1-2',
          number: 2,
          prompt: '(___)わりにいい{成績|せいせき}が{残|のこ}せた。',
          translationVi: 'So với việc không luyện tập nhiều lắm thì tôi đã đạt được thành tích tốt đấy.',
          correctKey: 'c',
          grammarPoint: 'Nghĩa tương phản/nghịch lý của ～わりに',
          explanationVi:
            '「～わりに」 diễn tả kết quả **trái ngược với dự đoán thông thường** từ vế trước. Vế sau là 「いい成績が残せた」 (đạt thành tích tốt) → vế trước phải mang nghĩa ít nỗ lực: 「あまり練習しなかった」.',
          options: [
            { key: 'a', text: '3{時間練習|じかんれんしゅう}した', noteVi: 'Sai logic: Tập 3 tiếng mà đạt thành tích tốt là thuận chiều, không tương phản.' },
            { key: 'b', text: 'たくさん{練習|れんしゅう}した', noteVi: 'Sai logic: Tập nhiều đạt kết quả tốt thì phải dùng 「だけあって」.' },
            { key: 'c', text: 'あまり{練習|れんしゅう}しなかった', noteVi: 'Đúng: Ít tập mà kết quả lại tốt (trái với dự đoán).' },
          ],
        },
        {
          id: 'skb-l19-1-3',
          number: 3,
          prompt: '{期待|きたい}したわりには(___)。',
          translationVi: 'So với sự kỳ vọng thì điểm số lại chẳng được tốt cho lắm.',
          correctKey: 'b',
          grammarPoint: 'Kỳ vọng lớn (期待した) ↔ Kết quả không như mong đợi (点数は良くなかった)',
          explanationVi:
            'Vế trước là 「期待した」 (đã kỳ vọng nhiều) → vế sau phải là kết quả thấp hơn kỳ vọng: 「点数は良くなかった」. Câu a và c đều là kết quả tốt, không tương phản với sự kỳ vọng.',
          options: [
            { key: 'a', text: '{点数|てんすう}に{満足|まんぞく}できた', noteVi: 'Sai logic: Hài lòng với điểm số là đúng như kỳ vọng.' },
            { key: 'b', text: '{点数|てんすう}は{良|よ}くなかった', noteVi: 'Đúng: Trái ngược với kỳ vọng ban đầu.' },
            { key: 'c', text: '{点数|てんすう}は80{点以上|てんいじょう}だった', noteVi: 'Sai logic: Trên 80 điểm là kết quả cao, không tương phản.' },
          ],
        },
        {
          id: 'skb-l19-1-4',
          number: 4,
          prompt: 'この{事件|じけん}は、{新聞|しんぶん}で{騒|さわ}がれたわりには(___)。',
          translationVi: 'Vụ việc này tuy bị báo chí làm ầm ĩ nhưng lại có rất nhiều người không biết đến.',
          correctKey: 'a',
          grammarPoint: '～わりには dùng cho đánh giá mức độ/tỷ lệ chung (知らない人が多い)',
          explanationVi:
            '「～わりには」 mang nghĩa so sánh tương quan về **mức độ/tỷ lệ** ("báo chí làm rùm beng thế mà tỷ lệ người không biết lại nhiều": 知らない人が多い). Câu b ("có người không biết") và c ("tôi không biết") chỉ là trường hợp cá biệt chứ không mang tính đánh giá mức độ/tỷ lệ chung.',
          options: [
            { key: 'a', text: '{知|し}らない{人|ひと}が{多|おお}い', noteVi: 'Đúng: Đánh giá mức độ/tỷ lệ trái ngược với độ ồn ào trên báo.' },
            { key: 'b', text: '{知|し}らない{人|ひと}がいた', noteVi: 'Sai sắc thái: Chỉ nêu sự tồn tại cá biệt, không phải đánh giá mức độ.' },
            { key: 'c', text: 'わたしは{知|し}らなかった', noteVi: 'Sai sắc thái: Trải nghiệm cá nhân đơn lẻ không hợp 「わりには」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l19-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にしては」 (Xét với tư cách/trường hợp là ~ thì lại khác với dự đoán).',
      focusTag: '② ～にしては',
      questions: [
        {
          id: 'skb-l19-2-1',
          number: 1,
          prompt: 'いつも{派手|はで}な{服|ふく}を{着|き}ているさゆりさんにしては、(___)。',
          translationVi: 'So với một Sayuri vốn luôn mặc đồ sặc sỡ thì bộ đồ hôm nay của cô ấy thật đơn giản.',
          correctKey: 'c',
          grammarPoint: '～にしては + Trạng thái/đánh giá trái ngược với hình ảnh thông thường',
          explanationVi:
            'Bình thường Sayuri hay mặc đồ sặc sỡ → trái với hình ảnh thường thấy là 「今日の服はシンプルだ」 (bộ đồ hôm nay đơn giản). Câu a và b đều thuận chiều với hình ảnh thường ngày.',
          options: [
            { key: 'a', text: '{服|ふく}をたくさん{持|も}っている', noteVi: 'Sai logic: Thuận chiều với việc hay mặc đồ sặc sỡ.' },
            { key: 'b', text: '{今日|きょう}はすてきな{服|ふく}を{着|き}ている', noteVi: 'Sai logic: Không tạo sự tương phản rõ rệt.' },
            { key: 'c', text: '{今日|きょう}の{服|ふく}はシンプルだ', noteVi: 'Đúng: Tương phản rõ rệt với phong cách sặc sỡ thường ngày.' },
          ],
        },
        {
          id: 'skb-l19-2-2',
          number: 2,
          prompt: '{彼女|かのじょ}は{今日|きょう}{初|はじ}めてテニスをしたのだそうだ。{初|はじ}めてにしては、(___)。',
          translationVi: 'Nghe nói hôm nay là lần đầu tiên cô ấy chơi tennis. Với một người mới chơi lần đầu thì cô ấy chơi giỏi thật đấy.',
          correctKey: 'a',
          grammarPoint: '初めてにしては + Đánh giá (上手だ)',
          explanationVi:
            'Lần đầu chơi tennis thường sẽ vụng về, nhưng trái với dự đoán là cô ấy 「上手だ」 (giỏi). Câu b (không giỏi) là chuyện đương nhiên. Câu c (thắng trận hôm nay) là sự việc cụ thể chứ không phải câu nhận xét/đánh giá mức độ như bản chất của 「にしては」.',
          options: [
            { key: 'a', text: '{上手|じょうず}だ', noteVi: 'Đúng: Nhận xét đánh giá vượt ngoài kỳ vọng đối với người mới chơi lần đầu.' },
            { key: 'b', text: 'うまくない', noteVi: 'Sai logic: Lần đầu chơi không giỏi là chuyện bình thường.' },
            { key: 'c', text: '{今日|きょう}の{試合|しあい}で{勝|か}った', noteVi: 'Sai sắc thái: 「にしては」 ưu tiên vế sau là nhận xét/đánh giá hơn là tường thuật sự kiện đơn thuần.' },
          ],
        },
        {
          id: 'skb-l19-2-3',
          number: 3,
          prompt: 'ジョンさんは{試験|しけん}に{合格|ごうかく}したにしては、(___)。',
          translationVi: 'Đậu kỳ thi rồi mà trông anh John có vẻ chẳng vui lắm nhỉ.',
          correctKey: 'b',
          grammarPoint: 'Vた + にしては + Đánh giá trạng thái trái ngược (うれしくなさそうだ)',
          explanationVi:
            'Thông thường thi đậu sẽ rất vui mừng, nhưng trái với lẽ thường là 「うれしくなさそうだ」 (trông có vẻ không vui). Câu a thuận chiều, còn câu c là hành động đơn thuần không phải đánh giá trái ngược trực tiếp.',
          options: [
            { key: 'a', text: '{大喜|おおよろこ}びしている', noteVi: 'Sai logic: Đậu thi mà vui mừng là chuyện đương nhiên.' },
            { key: 'b', text: 'うれしくなさそうだ', noteVi: 'Đúng: Trạng thái cảm xúc trái ngược với việc vừa thi đậu.' },
            { key: 'c', text: '{国|くに}へ{帰|かえ}ってしまった', noteVi: 'Sai sắc thái: Không phải đánh giá trái ngược với việc thi đậu.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l19-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～だけあって」 (Đúng là ~ có khác / Quả xứng danh ~).',
      focusTag: '③ ～だけあって',
      questions: [
        {
          id: 'skb-l19-3-1',
          number: 1,
          prompt: 'たくさん{練習|れんしゅう}しただけあって、(___)。',
          translationVi: 'Đúng là đã luyện tập rất nhiều có khác, đó quả là một bài thuyết trình tuyệt vời.',
          correctKey: 'b',
          grammarPoint: '～だけあって + Đánh giá tích cực/thán phục dựa trên thực tế đã thấy',
          explanationVi:
            '「～だけあって」 dùng khi người nói **đã xác nhận thực tế** và đánh giá cao một cách xứng đáng (素晴らしい発表だった). Không dùng suy đoán chưa xảy ra 「～だろう」 (a), còn câu c (không căng thẳng) chưa mang sắc thái khen ngợi/đánh giá rõ rệt bằng b.',
          options: [
            { key: 'a', text: 'きっと{素晴|すば}らしい{発表|はっぴょう}だろう', noteVi: 'Sai: 「だけあって」 không dùng cho suy đoán tương lai 「～だろう」.' },
            { key: 'b', text: '{素晴|すば}らしい{発表|はっぴょう}だった', noteVi: 'Đúng: Đánh giá cao kết quả thực tế hoàn toàn xứng đáng với công sức tập luyện.' },
            { key: 'c', text: '{緊張|きんちょう}はしなかった', noteVi: 'Sai sắc thái: Chỉ là trạng thái tâm lý, không phải lời khen ngợi kết quả.' },
          ],
        },
        {
          id: 'skb-l19-3-2',
          number: 2,
          prompt: 'あの{学校|がっこう}は{町|まち}の{中心|ちゅうしん}から{離|はな}れているだけあって、(___)。',
          translationVi: 'Đúng là ngôi trường đó nằm xa trung tâm thành phố có khác, yên tĩnh và môi trường rất tốt.',
          correctKey: 'a',
          grammarPoint: '～だけあって luôn đi với đánh giá TÍCH CỰC / khen ngợi',
          explanationVi:
            'Điểm cực quan trọng của 「～だけあって」: vế sau mang **đánh giá tích cực, khen ngợi** (静かで環境がいい — yên tĩnh, môi trường tốt), KHÔNG dùng cho nhận xét tiêu cực/phàn nàn như 「遠くて不便だ」 hay 「通うのに時間がかかる」 (nếu tiêu cực phải dùng 「だけに」).',
          options: [
            { key: 'a', text: '{静|しず}かで{環境|かんきょう}がいい', noteVi: 'Đúng: Đánh giá tích cực tương xứng với vị trí xa trung tâm.' },
            { key: 'b', text: '{遠|とお}くて{不便|ふべん}だ', noteVi: 'Sai: Đánh giá tiêu cực không đi với 「だけあって」.' },
            { key: 'c', text: '{通|かよ}うのに{時間|じかん}がかかる', noteVi: 'Sai: Điểm bất lợi/tiêu cực không dùng 「だけあって」.' },
          ],
        },
        {
          id: 'skb-l19-3-3',
          number: 3,
          prompt: 'あの{人|ひと}は{若|わか}いだけあって、(___)。',
          translationVi: 'Đúng là người đó còn trẻ có khác, tiếp thu công việc rất nhanh.',
          correctKey: 'c',
          grammarPoint: 'Đánh giá tích cực dựa trên thực tế (仕事を覚えるのが早い)',
          explanationVi:
            'Cần một đánh giá **tích cực và có thực** → 「仕事を覚えるのが早い」 (nhớ việc nhanh). Câu a là suy đoán tương lai (きっと～られる), còn câu b (suy nghĩ trẻ con) là đánh giá tiêu cực.',
          options: [
            { key: 'a', text: 'きっと{困難|こんなん}を{乗|の}り{越|こ}えられる', noteVi: 'Sai: Mang tính suy đoán tương lai 「きっと」.' },
            { key: 'b', text: '{考|かんが}え{方|かた}が{子供|こども}っぽい', noteVi: 'Sai: Đánh giá tiêu cực.' },
            { key: 'c', text: '{仕事|しごと}を{覚|おぼ}えるのが{早|はや}い', noteVi: 'Đúng: Đánh giá tích cực xứng đáng với sự trẻ trung.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l19-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～として（は）」 (Với tư cách là ~ / Với vai trò là ~).',
      focusTag: '④ ～として（は）',
      questions: [
        {
          id: 'skb-l19-4-1',
          number: 1,
          prompt: 'わたしは(___)として{日本|にほん}に{来|き}た。',
          translationVi: 'Tôi đã đến Nhật với tư cách là du học sinh.',
          correctKey: 'a',
          grammarPoint: 'N（tư cách / thân phận / vai trò）+ として',
          explanationVi:
            'Trước 「として」 phải là danh từ chỉ **tư cách, thân phận, vị trí** (留学生 — du học sinh). 「仕事」 và 「観光」 là mục đích chuyến đi nên phải dùng trợ từ 「で」 (仕事で／観光で日本に来た).',
          options: [
            { key: 'a', text: '{留学生|りゅうがくせい}', noteVi: 'Đúng: Chỉ tư cách/thân phận khi đến Nhật.' },
            { key: 'b', text: '{仕事|しごと}', noteVi: 'Sai: Chỉ mục đích/lý do (dùng 「仕事で」).' },
            { key: 'c', text: '{観光|かんこう}', noteVi: 'Sai: Chỉ mục đích du lịch (dùng 「観光で」).' },
          ],
        },
        {
          id: 'skb-l19-4-2',
          number: 2,
          prompt: '{新聞紙|しんぶんし}は(___)として{再利用|さいりよう}されます。',
          translationVi: 'Giấy báo được tái sử dụng như một nguồn tài nguyên.',
          correctKey: 'b',
          grammarPoint: 'N（vai trò / phân loại）+ として',
          explanationVi:
            'Giấy báo được tái sử dụng với vai trò là 「資源」 (tài nguyên). 「ごみ」 (rác) trái nghĩa với tái sử dụng, còn 「もったいない」 là tính từ đuôi い không nối với 「として」.',
          options: [
            { key: 'a', text: 'ごみ', noteVi: 'Sai nghĩa: Không ai tái sử dụng với vai trò là rác.' },
            { key: 'b', text: '{資源|しげん}', noteVi: 'Đúng: 「資源として再利用される」 = tái sử dụng như nguồn tài nguyên.' },
            { key: 'c', text: 'もったいない', noteVi: 'Sai từ loại: Tính từ い không đi trước 「として」.' },
          ],
        },
        {
          id: 'skb-l19-4-3',
          number: 3,
          prompt: '{彼|かれ}は{才能|さいのう}ある{建築家|けんちくか}として(___)。',
          translationVi: 'Ông ấy được đánh giá cao với tư cách là một kiến trúc sư tài năng.',
          correctKey: 'c',
          grammarPoint: '～として + Động từ đánh giá/công nhận (高く評価されている)',
          explanationVi:
            '「才能ある建築家として」 (với tư cách là kiến trúc sư tài năng) đi tự nhiên nhất với động từ thể hiện sự nhìn nhận/đánh giá từ xã hội 「高く評価されている」 (được đánh giá cao). Câu a và b không khớp cấu trúc chủ ngữ – vị ngữ với cụm 「～として」.',
          options: [
            { key: 'a', text: '{劇場|げきじょう}の{設計|せっけい}が{専門|せんもん}だ', noteVi: 'Sai cấu trúc: Không khớp tự nhiên với 「才能ある建築家として」.' },
            { key: 'b', text: 'この{劇場|げきじょう}が{代表作|だいひょうさく}だ', noteVi: 'Sai cấu trúc: Chủ ngữ vế sau đổi sang 「この劇場」.' },
            { key: 'c', text: '{高|たか}く{評価|ひょうか}されている', noteVi: 'Đúng: Được đánh giá cao với tư cách là một kiến trúc sư tài năng.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l19-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にとって（は）」 (Đối với ~ thì ... — nêu giá trị/đánh giá từ góc độ đối tượng).',
      focusTag: '⑤ ～にとって（は）',
      questions: [
        {
          id: 'skb-l19-5-1',
          number: 1,
          prompt: '{父|ちち}にとって(___)。',
          translationVi: 'Đối với bố tôi, công việc chính là cả cuộc đời.',
          correctKey: 'c',
          grammarPoint: 'N + にとって + Câu đánh giá giá trị/ý nghĩa (không dùng hành động/sở thích đơn thuần)',
          explanationVi:
            'Sau 「～にとって」 là câu nêu **đánh giá, giá trị, ý nghĩa** của một sự vật/sự việc đối với đối tượng đó (仕事は人生そのものだった — công việc chính là cuộc đời). Không dùng câu diễn tả cảm xúc thích/ghét (仕事が好きだった → phải dùng 「父は」) hay hành động (よく仕事を続けた).',
          options: [
            { key: 'a', text: '{仕事|しごと}が{好|す}きだった', noteVi: 'Sai: Chỉ sở thích cá nhân, dùng trợ từ 「父は」 chứ không dùng 「にとって」.' },
            { key: 'b', text: 'よく{仕事|しごと}を{続|つづ}けた', noteVi: 'Sai: Chỉ hành động, không phải đánh giá giá trị.' },
            { key: 'c', text: '{仕事|しごと}は{人生|じんせい}そのものだった', noteVi: 'Đúng: Nêu lên ý nghĩa/giá trị lớn lao của công việc đối với người bố.' },
          ],
        },
        {
          id: 'skb-l19-5-2',
          number: 2,
          prompt: '{君|きみ}にとって(___)、{考|かんが}えたことはありますか。',
          translationVi: 'Cậu đã bao giờ nghĩ xem đối với bản thân cậu điều gì là quan trọng chưa?',
          correctKey: 'a',
          grammarPoint: '～にとって + Tính từ đánh giá (何が大切か)',
          explanationVi:
            '「～にとって」 đi rất chuẩn với tính từ đánh giá như 「大切だ / 重要だ / 必要だ」 → 「何が大切か」 (điều gì là quan trọng). Câu b và c dùng động từ hành động 「大切にしている」 (đang trân trọng) nên không hợp với 「にとって」.',
          options: [
            { key: 'a', text: '{何|なに}が{大切|たいせつ}か', noteVi: 'Đúng: Tính từ đánh giá 「大切だ」 đi chuẩn với 「にとって」.' },
            { key: 'b', text: '{何|なに}を{大切|たいせつ}にしているか', noteVi: 'Sai: Hành động 「～を大切にする」 đi với chủ ngữ 「君は」.' },
            { key: 'c', text: '{大切|たいせつ}にしているものは{何|なに}か', noteVi: 'Sai: Vẫn dựa trên hành động 「大切にしている」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l19-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にしたら・～にすれば・～にしても」 (Đứng trên lập trường của ~ mà nghĩ thì...).',
      focusTag: '⑥ ～にしたら・～にすれば・～にしても',
      questions: [
        {
          id: 'skb-l19-6-1',
          number: 1,
          prompt: 'わたしはフルタイムで{働|はたら}きたいし、{夫|おっと}(___)、そのほうが{心強|こころづよ}いだろう。',
          translationVi: 'Tôi cũng muốn làm việc toàn thời gian, và đứng trên lập trường của chồng tôi thì như thế anh ấy cũng sẽ yên tâm hơn.',
          correctKey: 'b',
          grammarPoint: '～し、Nにしても (cũng vậy — đứng trên lập trường của người kia cũng thế)',
          explanationVi:
            'Vì vế trước có 「わたしは～し」 (tôi muốn thế, và về phía chồng tôi CŨNG thế) nên phải dùng 「にしても」 để mang sắc thái bổ sung "cũng". 「にしたら」 không có sắc thái "cũng", còn 「にしては」 mang nghĩa trái ngược kỳ vọng.',
          options: [
            { key: 'a', text: 'にしたら', noteVi: 'Chưa thể hiện sắc thái song song "cũng vậy" đi cùng 「～し」.' },
            { key: 'b', text: 'にしても', noteVi: 'Đúng: 「夫にしても」 = kể cả đứng về phía chồng tôi thì cũng...' },
            { key: 'c', text: 'にしては', noteVi: 'Sai nghĩa: 「にしては」 mang nghĩa trái với kỳ vọng.' },
          ],
        },
        {
          id: 'skb-l19-6-2',
          number: 2,
          prompt: 'わたしは{商品|しょうひん}の{売|う}り{込|こ}みの{電話|でんわ}はすぐ{切|き}ってしまうが、{営業|えいぎょう}マンにすれば(___)。',
          translationVi: 'Tôi thì hay cúp máy ngay khi nhận cuộc gọi chào hàng, nhưng đứng ở góc độ nhân viên kinh doanh thì chắc họ muốn nói chuyện càng lâu càng tốt.',
          correctKey: 'a',
          grammarPoint: '～にすれば + Suy đoán tâm lý/lập trường của đối phương',
          explanationVi:
            'Đứng trên lập trường nhân viên bán hàng (営業マンにすれば) thì trái ngược với người nghe máy muốn cúp nhanh, họ sẽ 「なるべく長く話したいだろう」 (muốn nói chuyện càng lâu càng tốt để thuyết phục mua hàng). Câu b và c trái logic nghề nghiệp.',
          options: [
            { key: 'a', text: 'なるべく{長|なが}く{話|はな}したいだろう', noteVi: 'Đúng: Suy đoán đúng tâm lý của nhân viên bán hàng.' },
            { key: 'b', text: '{早|はや}く{話|はなし}を{終|お}わらせたいだろう', noteVi: 'Sai logic: Nhân viên chào hàng không muốn kết thúc sớm.' },
            { key: 'c', text: 'それはありがたいことだろう', noteVi: 'Sai logic: Bị cúp máy ngay không phải chuyện đáng mừng với sales.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l19-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp của Bài 19.',
      focusTag: 'Tổng hợp phân biệt 1~6',
      questions: [
        {
          id: 'skb-l19-7-1',
          number: 1,
          prompt: 'ここは{幼稚園|ようちえん}(___)、にぎやかな{子供|こども}の{声|こえ}が{聞|き}こえない。',
          translationVi: 'Đây là nhà trẻ mà lại chẳng nghe thấy tiếng trẻ con rộn rã gì cả.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～にしては (tiêu chuẩn là danh từ sự vật/địa điểm) vs ～のわりには (mức độ/số lượng)',
          explanationVi:
            '「幼稚園」 là danh từ chỉ bản chất/địa điểm (không phải mức độ/số lượng như 年齢, 値段, 回数) → không dùng 「のわりには」 mà phải dùng 「にしては」. 「だけあって」 thì mang nghĩa thuận chiều.',
          options: [
            { key: 'a', text: 'のわりには', noteVi: 'Sai: 「のわりには」 thường đi với danh từ chỉ số lượng/mức độ (値段, 時間, 回数...).' },
            { key: 'b', text: 'にしては', noteVi: 'Đúng: 「幼稚園にしては」 = là nhà trẻ mà lại...' },
            { key: 'c', text: 'だけあって', noteVi: 'Sai nghĩa: Mang nghĩa thuận chiều khen ngợi.' },
          ],
        },
        {
          id: 'skb-l19-7-2',
          number: 2,
          prompt: '{実験|じっけん}の{回数|かいすう}(___){正確|せいかく}なデータは{得|え}られなかった。',
          translationVi: 'So với số lần thí nghiệm thì vẫn chưa thu được dữ liệu chính xác.',
          correctKey: 'c',
          grammarPoint: 'N（số lượng/mức độ: 実験の回数）+ のわりに',
          explanationVi:
            '「実験の回数」 (số lần thí nghiệm) là danh từ chỉ số lượng/mức độ + vế sau trái ngược kỳ vọng → chuẩn mẫu 「のわりに」. 「にしたら」 và 「にとって」 chỉ đi với danh từ chỉ người/tổ chức.',
          options: [
            { key: 'a', text: 'にしたら', noteVi: 'Sai: Dùng cho lập trường của người.' },
            { key: 'b', text: 'にとって', noteVi: 'Sai: Dùng cho đối tượng đánh giá.' },
            { key: 'c', text: 'のわりに', noteVi: 'Đúng: So với số lần thí nghiệm (nhiều) mà vẫn chưa ra dữ liệu chính xác.' },
          ],
        },
        {
          id: 'skb-l19-7-3',
          number: 3,
          prompt: '{子供|こども}のころのわたし(___){親|おや}は{神様|かみさま}だった。',
          translationVi: 'Đối với tôi hồi còn nhỏ, bố mẹ tựa như thần linh vậy.',
          correctKey: 'c',
          grammarPoint: 'N（người）+ にとっては (nêu ý nghĩa/giá trị của đối tượng khác đối với mình)',
          explanationVi:
            'Diễn tả giá trị/ý nghĩa của bố mẹ trong mắt "tôi hồi nhỏ" → dùng 「にとっては」. 「としては」 chỉ tư cách/vai trò, còn 「にしては」 chỉ sự trái ngược kỳ vọng.',
          options: [
            { key: 'a', text: 'としては', noteVi: 'Sai: 「としては」 chỉ tư cách/lập trường phát ngôn.' },
            { key: 'b', text: 'にしては', noteVi: 'Sai: Không có sự tương phản trái kỳ vọng.' },
            { key: 'c', text: 'にとっては', noteVi: 'Đúng: Đối với tôi hồi nhỏ thì bố mẹ là thần linh.' },
          ],
        },
        {
          id: 'skb-l19-7-4',
          number: 4,
          prompt: '{勉強時間|べんきょうじかん}(___){成績|せいせき}は{上|あ}がらなかった。',
          translationVi: 'So với thời gian học (bỏ ra nhiều) thì thành tích lại chẳng tăng lên.',
          correctKey: 'a',
          grammarPoint: 'N（mức độ/thời lượng: 勉強時間）+ のわりには',
          explanationVi:
            '「勉強時間」 là danh từ chỉ mức độ/thời lượng + kết quả trái ngược (thành tích không tăng) → chọn 「のわりには」. 「にしては」 không đi với danh từ mức độ như 「時間」, còn 「だけあって」 dùng cho kết quả thuận chiều tích cực.',
          options: [
            { key: 'a', text: 'のわりには', noteVi: 'Đúng: Danh từ chỉ thời lượng + のわりには + kết quả trái kỳ vọng.' },
            { key: 'b', text: 'にしては', noteVi: 'Sai: Không đi với danh từ chỉ thời lượng/mức độ.' },
            { key: 'c', text: 'だけあって', noteVi: 'Sai nghĩa: Dùng cho kết quả tốt thuận chiều.' },
          ],
        },
        {
          id: 'skb-l19-7-5',
          number: 5,
          prompt: 'この{町|まち}はしょうゆの{産地|さんち}(___){有名|ゆうめい}である。',
          translationVi: 'Thị trấn này nổi tiếng với tư cách là vùng sản xuất nước tương.',
          correctKey: 'b',
          grammarPoint: 'N + として有名である (nổi tiếng là / với vai trò là...)',
          explanationVi:
            'Cụm cố định 「Nとして有名である」 (nổi tiếng với tư cách là...) → chọn 「として」. 「にとって」 và 「にしたら」 đều sai nghĩa.',
          options: [
            { key: 'a', text: 'にとって', noteVi: 'Sai nghĩa: "đối với vùng sản xuất".' },
            { key: 'b', text: 'として', noteVi: 'Đúng: 「しょうゆの産地として有名である」.' },
            { key: 'c', text: 'にしたら', noteVi: 'Sai: Không dùng cho địa điểm vô tri.' },
          ],
        },
        {
          id: 'skb-l19-7-6',
          number: 6,
          prompt: '{農家|のうか}の{人|ひと}(___){米|こめ}の{値段|ねだん}をもっと{上|あ}げてほしいだろう。',
          translationVi: 'Đứng trên lập trường của người nông dân thì chắc hẳn họ muốn giá gạo tăng lên nữa.',
          correctKey: 'b',
          grammarPoint: 'N（người）+ にしたら + Suy đoán mong muốn của đối phương (～てほしいだろう)',
          explanationVi:
            'Vế sau là câu suy đoán về **mong muốn/cảm xúc** của người nông dân (もっと上げてほしいだろう) → phải dùng 「にしたら」 (đứng trên lập trường của họ mà nghĩ). 「にとって」 không đi với câu mong muốn 「～てほしい」.',
          options: [
            { key: 'a', text: 'にしては', noteVi: 'Sai nghĩa: Không phải tương phản kỳ vọng.' },
            { key: 'b', text: 'にしたら', noteVi: 'Đúng: Đứng trên lập trường người nông dân để suy đoán mong muốn của họ.' },
            { key: 'c', text: 'にとって', noteVi: 'Sai: 「にとって」 đi với đánh giá giá trị, không đi với mong muốn 「～てほしい」.' },
          ],
        },
        {
          id: 'skb-l19-7-7',
          number: 7,
          prompt: 'よう{子|こ}さんは{医学|いがく}を{勉強|べんきょう}した(___)、{健康|けんこう}についての{知識|ちしき}が{豊富|ほうふ}だ。',
          translationVi: 'Đúng là chị Yoko đã từng học y khoa có khác, kiến thức về sức khỏe của chị ấy thật phong phú.',
          correctKey: 'c',
          grammarPoint: 'Vた + だけあって (đúng là ~ có khác, đánh giá tích cực tương xứng)',
          explanationVi:
            'Đã học y khoa → kiến thức về sức khỏe phong phú (kết quả tích cực hoàn toàn xứng đáng) → dùng 「だけあって」. 「わりに」 và 「にしては」 đều mang nghĩa trái ngược kỳ vọng.',
          options: [
            { key: 'a', text: 'わりに', noteVi: 'Sai nghĩa: Dùng cho kết quả trái ngược kỳ vọng.' },
            { key: 'b', text: 'にしては', noteVi: 'Sai nghĩa: Dùng cho kết quả trái ngược kỳ vọng.' },
            { key: 'c', text: 'だけあって', noteVi: 'Đúng: Kết quả tích cực tương xứng với việc từng học y.' },
          ],
        },
        {
          id: 'skb-l19-7-8',
          number: 8,
          prompt: 'わたしは{田中|たなか}さんを{先輩|せんぱい}(___){尊敬|そんけい}しているが、{結婚相手|けっこんあいて}とは{考|かんが}えていない。',
          translationVi: 'Với tư cách là đàn anh thì tôi rất kính trọng anh Tanaka, nhưng tôi không xem anh ấy là đối tượng kết hôn.',
          correctKey: 'a',
          grammarPoint: 'N（vai trò/tư cách）+ としては (phân biệt rõ góc độ/vai trò)',
          explanationVi:
            'Đối chiếu hai vai trò của anh Tanaka: "với tư cách đàn anh" (先輩としては) thì kính trọng, nhưng "làm đối tượng kết hôn" (結婚相手とは) thì không → dùng 「としては」. 「にとっては」 dùng cho người đánh giá chứ không dùng cho vai trò của đối tượng được đánh giá.',
          options: [
            { key: 'a', text: 'としては', noteVi: 'Đúng: Nêu rõ tư cách/vai trò 「先輩としては」 để đối chiếu.' },
            { key: 'b', text: 'にとっては', noteVi: 'Sai: Không nói "đối với đàn anh thì tôi kính trọng".' },
            { key: 'c', text: 'だけあっては', noteVi: 'Sai cấu trúc và sai nghĩa.' },
          ],
        },
      ],
    },
  ],
};
