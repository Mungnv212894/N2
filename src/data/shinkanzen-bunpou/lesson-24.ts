import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson24: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-24',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}24{課|か} {提案|ていあん}する・{意志|いし}を{表|あらわ}す — {練習|れんしゅう}',
  titleVi: 'Bài 24: Đề xuất / Thể hiện ý chí (Bài tập thực hành)',
  subtitle: '24 câu luyện tập 6 mẫu ngữ pháp: ～（よ）うではないか, ～ことだ, ～ものだ／ものではない, ～ことはない, ～まい／（よ）うか～まいか, ～ものか',
  sourcePages: 'Sách tr. 110–111 (PDF tr. 120–121) · Đáp án tr. 224',
  sections: [
    {
      id: 'skb-l24-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～（よ）うではないか・～（よ）うではありませんか」 (Chúng ta hãy cùng ~ nào!).',
      focusTag: '① ～（よ）うではないか',
      questions: [
        {
          id: 'skb-l24-1-1',
          number: 1,
          prompt: 'これからわたしたちの{力|ちから}で、{明|あか}るい{日本|にほん}を(___)ではありませんか。',
          translationVi: 'Từ bây giờ, chúng ta hãy cùng nhau dùng sức mạnh của mình xây dựng một nước Nhật tươi sáng nào!',
          correctKey: 'a',
          grammarPoint: 'V thể ý chí (～よう／～おう) + ではないか／ではありませんか',
          explanationVi:
            'Mẫu kêu gọi trang trọng luôn dùng **động từ thể ý chí (作っていこう)** + 「ではありませんか」. Không dùng thể từ điển 「作っていく」 hay 「作っていくの」.',
          options: [
            { key: 'a', text: '{作|つく}っていこう', noteVi: 'Đúng: Thể ý chí (作っていこう) + ではありませんか.' },
            { key: 'b', text: '{作|つく}っていく', noteVi: 'Sai chia thể: Phải là thể ý chí, không phải thể từ điển.' },
            { key: 'c', text: '{作|つく}っていくの', noteVi: 'Sai chia thể: Không dùng 「の」.' },
          ],
        },
        {
          id: 'skb-l24-1-2',
          number: 2,
          prompt: '{皆|みな}さん、リサイクル{運動|うんどう}に(___)。',
          translationVi: 'Mọi người ơi, chúng ta hãy cùng chung tay hợp tác vào phong trào tái chế nào!',
          correctKey: 'c',
          grammarPoint: 'V thể ý chí + ではないか (dạng chuẩn cố định)',
          explanationVi:
            'Mẫu chuẩn kết thúc bằng 「ではないか」 (có 「か」 và không chèn 「の」). Thiếu 「か」 (ではない) hay chèn 「の」 (ではないのか) đều sai.',
          options: [
            { key: 'a', text: '{協力|きょうりょく}しようではない', noteVi: 'Sai cấu trúc: Thiếu trợ từ 「か」 ở cuối.' },
            { key: 'b', text: '{協力|きょうりょく}しようではないのか', noteVi: 'Sai cấu trúc: Không chèn 「の」 vào mẫu kêu gọi này.' },
            { key: 'c', text: '{協力|きょうりょく}しようではないか', noteVi: 'Đúng: Cấu trúc chuẩn 「Vよう + ではないか」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l24-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ことだ」 (Nên ~ / Điều quan trọng là phải ~ — khuyên nhủ trong tình huống cụ thể).',
      focusTag: '② ～ことだ',
      questions: [
        {
          id: 'skb-l24-2-1',
          number: 1,
          prompt: 'けがをしたくなければ、{工事現場|こうじげんば}には(___)。',
          translationVi: 'Nếu không muốn bị thương thì đừng có vào công trường xây dựng.',
          correctKey: 'b',
          grammarPoint: 'Phủ định của lời khuyên ～ことだ là 「Vない + ことだ」',
          explanationVi:
            'Khi khuyên "không nên làm gì", ta chia động từ sang **thể ない + ことだ** (入らないことだ). KHÔNG dùng 「入ることではない」 và không ghép lặp 「ほうがいいことだ」.',
          options: [
            { key: 'a', text: '{入|はい}ることではない', noteVi: 'Sai ngữ pháp: Phủ định của lời khuyên 「ことだ」 phải là 「Vないことだ」.' },
            { key: 'b', text: '{入|はい}らないことだ', noteVi: 'Đúng: Vない + ことだ = khuyên không nên làm.' },
            { key: 'c', text: '{入|はい}らないほうがいいことだ', noteVi: 'Sai ngữ pháp: Lặp cấu trúc khuyên 「ほうがいい」 + 「ことだ」.' },
          ],
        },
        {
          id: 'skb-l24-2-2',
          number: 2,
          prompt: '{子供|こども}にはまず{正|ただ}しい{生活習慣|せいかつしゅうかん}を(___)ことだと{思|おも}う。',
          translationVi: 'Tôi nghĩ trước tiên điều quan trọng là phải rèn cho trẻ em thói quen sinh hoạt đúng đắn.',
          correctKey: 'a',
          grammarPoint: 'Vる (thể từ điển) + ことだ',
          explanationVi:
            'Mẫu khuyên nhủ 「～ことだ」 chỉ đi với **Vる** hoặc **Vない** (không dùng quá khứ Vた hay Vての).',
          options: [
            { key: 'a', text: '{身|み}につけさせる', noteVi: 'Đúng: Thể từ điển (身につけさせる) + ことだ.' },
            { key: 'b', text: '{身|み}につけさせた', noteVi: 'Sai chia thể: Không dùng thể quá khứ Vた.' },
            { key: 'c', text: '{身|み}につけさせての', noteVi: 'Sai chia thể: Không tồn tại cách nối này.' },
          ],
        },
        {
          id: 'skb-l24-2-3',
          number: 3,
          prompt: '(___)、うそをつかないことだ。',
          translationVi: 'Nếu muốn được người khác tin tưởng thì điều quan trọng là không được nói dối.',
          correctKey: 'c',
          grammarPoint: 'Vế điều kiện mục đích (～たいなら／～には) + Vないことだ',
          explanationVi:
            'Lời khuyên 「～ことだ」 thường đi kèm với một vế điều kiện/mục đích ("Nếu muốn được tin tưởng thì..." → 人に信用されたいのなら). Câu a và b kết thúc bằng 「は」 tạo ra lỗi không tương xứng chủ-vị với lời khuyên 「うそをつかないことだ」.',
          options: [
            { key: 'a', text: '{信頼関係|しんらいかんけい}を{作|つく}るのは', noteVi: 'Sai cấu trúc: Thiếu vế mục đích/điều kiện (nên dùng 「作るには」).' },
            { key: 'b', text: '{信用|しんよう}される{人|ひと}というのは', noteVi: 'Sai cấu trúc: Chủ ngữ là "người" không khớp vị ngữ 「うそをつかないことだ」.' },
            { key: 'c', text: '{人|ひと}に{信用|しんよう}されたいのなら', noteVi: 'Đúng: Vế điều kiện mục đích khớp hoàn toàn với lời khuyên 「～ことだ」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l24-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものだ／～ものではない」 (Lẽ thường/đạo lý nên ~ / không nên ~).',
      focusTag: '③ ～ものだ・～ものではない',
      questions: [
        {
          id: 'skb-l24-3-1',
          number: 1,
          prompt: '{親|おや}は{子供|こども}の{面倒|めんどう}をちゃんと(___)ものだ。',
          translationVi: 'Cha mẹ thì lẽ đương nhiên phải chăm sóc con cái cho đàng hoàng.',
          correctKey: 'a',
          grammarPoint: 'Vる (thể từ điển) + ものだ (đạo lý/lẽ thường)',
          explanationVi:
            'Mẫu đạo lý/quy tắc xã hội 「～ものだ」 đi với **động từ thể từ điển (見る)**, không dùng 「見ている」 hay 「見た」.',
          options: [
            { key: 'a', text: '{見|み}る', noteVi: 'Đúng: Vる (見る) + ものだ = lẽ thường phải chăm sóc.' },
            { key: 'b', text: '{見|み}ている', noteVi: 'Sai chia thể: Không dùng thể tiếp diễn.' },
            { key: 'c', text: '{見|み}た', noteVi: 'Sai chia thể: 「Vたものだ」 mang nghĩa hoài niệm quá khứ.' },
          ],
        },
        {
          id: 'skb-l24-3-2',
          number: 2,
          prompt: '(___)は、{借|か}りたらすぐ{返|かえ}すものだ。',
          translationVi: 'Tiền bạc là thứ hễ vay xong thì phải trả ngay.',
          correctKey: 'b',
          grammarPoint: '～ものだ dùng cho đạo lý chung, KHÔNG dùng cho sự việc cụ thể cá biệt',
          explanationVi:
            '「～ものだ」 mang tính khuyên răn theo **đạo lý chung phổ quát**, nên chủ đề phải mang tính khái quát (お金 - tiền bạc nói chung), không dùng cho số tiền hay thời điểm cụ thể (1,000円, あの時のお金).',
          options: [
            { key: 'a', text: '1,000{円|えん}', noteVi: 'Sai sắc thái: Quá cụ thể, không hợp đạo lý chung 「ものだ」.' },
            { key: 'b', text: 'お{金|かね}', noteVi: 'Đúng: Khái niệm chung, phù hợp với đạo lý phổ quát.' },
            { key: 'c', text: 'あの{時|とき}のお{金|かね}', noteVi: 'Sai sắc thái: Chỉ trường hợp cá biệt cụ thể.' },
          ],
        },
        {
          id: 'skb-l24-3-3',
          number: 3,
          prompt: '(___)ときは、{前日|ぜんじつ}よく{休|やす}むものです。',
          translationVi: 'Khi đi leo núi thì hôm trước nên nghỉ ngơi cho thật kỹ.',
          correctKey: 'a',
          grammarPoint: 'Tình huống tổng quát + ものだ',
          explanationVi:
            'Tương tự câu 2, 「～ものです」 dùng cho lời khuyên mang tính kinh nghiệm/lẽ thường chung ("khi leo núi" → 山登りをする), không dùng cho lịch trình cụ thể cá biệt như "kỳ nghỉ sắp tới leo núi Phú Sĩ" hay "tour của công ty A".',
          options: [
            { key: 'a', text: '{山登|やまのぼ}りをする', noteVi: 'Đúng: Tình huống chung tổng quát, hợp với 「ものです」.' },
            { key: 'b', text: '{今度|こんど}の{連休|れんきゅう}に{富士山|ふじさん}に{登|のぼ}る', noteVi: 'Sai sắc thái: Kế hoạch cụ thể không đi với 「ものだ」.' },
            { key: 'c', text: 'A{社|しゃ}のツアーで{富士山|ふじさん}に{登|のぼ}る', noteVi: 'Sai sắc thái: Quá cụ thể.' },
          ],
        },
        {
          id: 'skb-l24-3-4',
          number: 4,
          prompt: '{人|ひと}にはさみを{渡|わた}すときは、とがったほうを{相手|あいて}に{向|む}ける(___)。',
          translationVi: 'Khi đưa kéo cho người khác thì không được hướng đầu nhọn về phía đối phương.',
          correctKey: 'b',
          grammarPoint: 'Vる + ものではない (lẽ thường không được/không nên làm)',
          explanationVi:
            'Theo phép lịch sự và an toàn, khi đưa kéo KHÔNG ĐƯỢC hướng đầu nhọn về phía người nhận → 「向けるものではありません」.',
          options: [
            { key: 'a', text: 'ものです', noteVi: 'Sai nghĩa: "nên hướng đầu nhọn về đối phương" là nguy hiểm, ngược nghĩa.' },
            { key: 'b', text: 'ものではありません', noteVi: 'Đúng: Phủ định đạo lý "không nên/không được làm thế".' },
            { key: 'c', text: 'ものですか', noteVi: 'Sai sắc thái: Câu nghi vấn không hợp câu dặn dò phép lịch sự.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l24-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ことはない」 (Không cần thiết phải ~).',
      focusTag: '④ ～ことはない',
      questions: [
        {
          id: 'skb-l24-4-1',
          number: 1,
          prompt: '{試合|しあい}に{負|ま}けたことに、あなた{一人|ひとり}が{責任|せきにん}を(___)ことはありません。チームみんなの{責任|せきにん}です。',
          translationVi: 'Về chuyện thua trận, một mình cậu không cần phải cảm thấy có trách nhiệm đâu. Đó là trách nhiệm của cả đội.',
          correctKey: 'a',
          grammarPoint: 'Vる (thể từ điển) + ことはない',
          explanationVi:
            'Mẫu 「～ことはない」 (không cần phải ~) luôn nối với **động từ thể từ điển (感じる)**.',
          options: [
            { key: 'a', text: '{感|かん}じる', noteVi: 'Đúng: Vる (感じる) + ことはありません = không cần phải cảm thấy.' },
            { key: 'b', text: '{感|かん}じた', noteVi: 'Sai chia thể: 「Vたことはない」 nghĩa là "chưa từng có kinh nghiệm".' },
            { key: 'c', text: '{感|かん}じている', noteVi: 'Sai chia thể: Không dùng thể ている.' },
          ],
        },
        {
          id: 'skb-l24-4-2',
          number: 2,
          prompt: 'ここは{無料駐車場|むりょうちゅうしゃじょう}だから、お{金|かね}を(___)よね。',
          translationVi: 'Ở đây là bãi đỗ xe miễn phí nên không cần phải trả tiền đâu nhỉ.',
          correctKey: 'c',
          grammarPoint: 'Vる + ことはありません (không cần thiết phải trả tiền)',
          explanationVi:
            'Miễn phí nghĩa là "không cần phải trả tiền" → 「払うことはありません」. 「払わないことです」 (khuyên đừng trả) và 「払うべきではありません」 (lẽ phải không nên trả) đều sai sắc thái.',
          options: [
            { key: 'a', text: '{払|はら}わないことです', noteVi: 'Sai sắc thái: Mang nghĩa khuyên răn "đừng trả", không hợp ngữ cảnh bãi xe miễn phí.' },
            { key: 'b', text: '{払|はら}うべきではありません', noteVi: 'Sai sắc thái: Mang nghĩa đạo lý "không nên trả".' },
            { key: 'c', text: '{払|はら}うことはありません', noteVi: 'Đúng: "Không cần thiết phải trả tiền".' },
          ],
        },
        {
          id: 'skb-l24-4-3',
          number: 3,
          prompt: '{来週|らいしゅう}{木曜日|もくようび}に{健康診断|けんこうしんだん}を{行|おこな}います。{当日|とうじつ}は{朝|あさ}ご{飯|はん}を(___)。',
          translationVi: 'Thứ Năm tuần sau sẽ tiến hành khám sức khỏe. Ngày hôm đó xin vui lòng đừng ăn sáng.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～ことはない (không cần) vs ～ないでください (cấm/yêu cầu đừng làm)',
          explanationVi:
            'Trước khi khám sức khỏe là yêu cầu **nhịn ăn sáng (cấm ăn)** chứ không phải "không cần thiết phải ăn (ăn cũng được không ăn cũng được)" hay "đạo lý chung". Do đó phải dùng 「食べないでください」.',
          options: [
            { key: 'a', text: '{食|た}べることはありません', noteVi: 'Sai nghĩa: "Không cần ăn sáng (nhưng muốn ăn thì vẫn được)" → sai yêu cầu khám bệnh.' },
            { key: 'b', text: '{食|た}べないでください', noteVi: 'Đúng: Yêu cầu/quy định rõ ràng "xin đừng ăn sáng".' },
            { key: 'c', text: '{食|た}べるものではありません', noteVi: 'Sai sắc thái: Không dùng đạo lý chung 「ものではない」 cho thông báo cụ thể.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l24-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～まい／～（よ）うか～まいか」 (Quyết không ~ / Phân vân không biết nên ~ hay không).',
      focusTag: '⑤ ～まい・～（よ）うか～まいか',
      questions: [
        {
          id: 'skb-l24-5-1',
          number: 1,
          prompt: 'たばこはもう(___)と{決心|けっしん}したが、やっぱりやめられない。',
          translationVi: 'Tôi đã quyết tâm sẽ không hút thuốc nữa, nhưng rốt cuộc vẫn không bỏ được.',
          correctKey: 'a',
          grammarPoint: 'Động từ nhóm I (Vる) + まい (ý chí phủ định: quyết không ~)',
          explanationVi:
            'Động từ nhóm I 「吸う」 nối trực tiếp với 「まい」 thành 「吸うまい」 (quyết không hút). Không chia sang thể ý chí 「吸おうまい」.',
          options: [
            { key: 'a', text: '{吸|す}うまい', noteVi: 'Đúng: Động từ nhóm I (Vる) + まい = quyết không hút.' },
            { key: 'b', text: '{吸|す}おうまい', noteVi: 'Sai chia thể: Không dùng thể ý chí trước 「まい」.' },
            { key: 'c', text: '{吸|す}わないよう', noteVi: 'Sai ngữ pháp: Thiếu 「にしよう」 nếu muốn nói quyết tâm.' },
          ],
        },
        {
          id: 'skb-l24-5-2',
          number: 2,
          prompt: 'もうこんな{危|あぶ}ないことは(___)まいと{心|こころ}に{決|き}めた。',
          translationVi: 'Tôi đã tự nhủ trong lòng rằng sẽ không bao giờ làm chuyện nguy hiểm thế này nữa.',
          correctKey: 'c',
          grammarPoint: 'Động từ ý chí (する) + まい',
          explanationVi:
            '「～まい」 biểu thị **ý chí phủ định** nên phải đi với **động từ có chủ ý** (する - làm), không dùng với động từ vô ý chí (できる, ある).',
          options: [
            { key: 'a', text: 'できる', noteVi: 'Sai: Động từ khả năng/vô ý chí không đi với 「まい」 mang nghĩa ý chí.' },
            { key: 'b', text: 'ある', noteVi: 'Sai: Động từ tồn tại vô ý chí.' },
            { key: 'c', text: 'する', noteVi: 'Đúng: Động từ có chủ ý (するまい / すまい) = quyết không làm.' },
          ],
        },
        {
          id: 'skb-l24-5-3',
          number: 3,
          prompt: '{親|おや}に{本当|ほんとう}のことを{言|い}おうか{言|い}うまいか(___)。',
          translationVi: 'Tôi đã suy nghĩ suốt 3 ngày rồi không biết có nên nói sự thật với bố mẹ hay không.',
          correctKey: 'b',
          grammarPoint: 'V（よ）うか + Vまいか + động từ chỉ sự do dự/suy nghĩ',
          explanationVi:
            'Mẫu 「～（よ）うか～まいか」 (nên ~ hay không nên ~) luôn đi với các động từ thể hiện sự **phân vân, suy nghĩ, do dự** như 「迷っている」, 「考えている」, 「決心がつかない」.',
          options: [
            { key: 'a', text: 'わからない', noteVi: 'Sai sắc thái: Không tự nhiên bằng động từ chỉ quá trình đắn đo.' },
            { key: 'b', text: '3{日|みっか}も{考|かんが}えている', noteVi: 'Đúng: Khớp hoàn toàn với sự phân vân, suy nghĩ do dự.' },
            { key: 'c', text: '{関係|かんけい}ない', noteVi: 'Sai nghĩa: Không liên quan.' },
          ],
        },
        {
          id: 'skb-l24-5-4',
          number: 4,
          prompt: '{彼|かれ}は{勉強|べんきょう}への{興味|きょうみ}を{失|うしな}ったので、(___)。',
          translationVi: 'Vì anh ấy đã mất hứng thú với việc học nên đang nghĩ xem có nên nghỉ học không.',
          correctKey: 'b',
          grammarPoint: 'So sánh 「退学しようかと考えている」 vs lỗi sai của 「～まいか」',
          explanationVi:
            'Câu a thiếu vế sau (cụt câu), câu c sai nghĩa/cấu trúc (「退学しまいかと迷っている」 = lo sợ không nghỉ học? — phải là 「退学しようかしまいか」 mới đủ cặp). Chỉ có b (退学しようかと考えている) là đúng hoàn toàn về ngữ pháp và ý nghĩa.',
          options: [
            { key: 'a', text: '{退学|たいがく}しようかするまいか', noteVi: 'Sai: Cụt câu, thiếu động từ chỉ sự do dự ở cuối.' },
            { key: 'b', text: '{退学|たいがく}しようかと{考|かんが}えている', noteVi: 'Đúng: Diễn đạt tự nhiên, đầy đủ ngữ pháp ("đang nghĩ xem có nên thôi học không").' },
            { key: 'c', text: '{退学|たいがく}しまいかと{迷|まよ}っている', noteVi: 'Sai cấu trúc: Thiếu vế khẳng định 「しようか」 trước 「しまいか」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l24-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものか・～もんか」 (Đời nào ~ / Tuyệt đối không chịu ~ — phủ định đầy cảm xúc).',
      focusTag: '⑥ ～ものか・～もんか',
      questions: [
        {
          id: 'skb-l24-6-1',
          number: 1,
          prompt: 'お{兄|にい}ちゃんなんかに(___)もんか。',
          translationVi: 'Đời nào em chịu thua anh chứ!',
          correctKey: 'a',
          grammarPoint: 'Vる (khẳng định) + もんか = tuyệt đối không ~',
          explanationVi:
            'Bản thân 「～もんか」 đã mang nghĩa **phủ định mạnh mẽ**, nên phía trước phải là động từ thể khẳng định mang ý bị phủ định: 「負けるもんか」 (Đời nào chịu thua = tuyệt đối không thua).',
          options: [
            { key: 'a', text: '{負|ま}ける', noteVi: 'Đúng: 「負けるもんか」 = Đời nào chịu thua!' },
            { key: 'b', text: '{勝|か}つ', noteVi: 'Sai nghĩa: 「勝つもんか」 nghĩa là "đời nào tôi thắng" (ngược nghĩa).' },
            { key: 'c', text: '{負|ま}けない', noteVi: 'Sai ngữ pháp: Không dùng thể phủ định Vない trước 「もんか」.' },
          ],
        },
        {
          id: 'skb-l24-6-2',
          number: 2,
          prompt: 'あ、どろぼう。{財布|さいふ}を{取|と}られた。(___)もんか。{必|かなら}ず{捕|つか}まえるぞ。',
          translationVi: 'Á, tên trộm! Tôi bị lấy mất ví rồi. Đời nào tôi để mày chạy thoát! Nhất định sẽ bắt được!',
          correctKey: 'c',
          grammarPoint: 'Tha động từ Vる (逃がす - để sổng) + もんか',
          explanationVi:
            'Chủ ngữ là người bị mất ví ("tôi"), muốn nói "tuyệt đối không để tên trộm chạy thoát" → phải dùng tha động từ 「逃がす」 (để thoát/để sổng) + 「もんか」. 「逃げる」 (tự mình bỏ chạy) là tự động từ nên sai chủ ngữ.',
          options: [
            { key: 'a', text: '{逃|に}げる', noteVi: 'Sai nghĩa: 「逃げるもんか」 = "đời nào TÔI bỏ chạy".' },
            { key: 'b', text: '{逃|に}げた', noteVi: 'Sai chia thể: Không dùng thể quá khứ Vた trước 「もんか」.' },
            { key: 'c', text: '{逃|に}がす', noteVi: 'Đúng: 「逃がすもんか」 = Đời nào tôi để mày thoát!' },
          ],
        },
      ],
    },
    {
      id: 'skb-l24-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp Bài 24.',
      focusTag: 'Tổng hợp Bài 24 (1~6)',
      questions: [
        {
          id: 'skb-l24-7-1',
          number: 1,
          prompt: '{先生|せんせい}、(___)。',
          translationVi: 'Thưa thầy/cô, xin thầy/cô đừng làm việc quá sức ạ.',
          correctKey: 'c',
          grammarPoint: 'Không dùng ～ことだ / ～ものではない để dạy bảo người bề trên',
          explanationVi:
            'Cả 「～ことだ」 và 「～ものではない」 đều mang sắc thái khuyên răn/dạy bảo từ trên xuống, nên **KHÔNG được dùng trực tiếp với người bề trên** như 先生. Phải dùng kính ngữ cầu chúc lịch sự 「無理をなさいませんように」.',
          options: [
            { key: 'a', text: '{無理|むり}をしないことですよ', noteVi: 'Sai phép lịch sự: 「～ことだ」 mang giọng điệu bề trên, thất lễ với thầy cô.' },
            { key: 'b', text: '{無理|むり}をするものではありませんよ', noteVi: 'Sai phép lịch sự: 「～ものではない」 mang tính răn dạy, không dùng với bề trên.' },
            { key: 'c', text: '{無理|むり}をなさいませんように', noteVi: 'Đúng: Cách chúc/dặn dò kính trọng, lịch sự với thầy cô.' },
          ],
        },
        {
          id: 'skb-l24-7-2',
          number: 2,
          prompt: '{来年|らいねん}の{試験|しけん}に{合格|ごうかく}したかったら、(___)。',
          translationVi: 'Nếu muốn đỗ kỳ thi năm sau thì điều quan trọng là phải nỗ lực nhiều hơn nữa.',
          correctKey: 'c',
          grammarPoint: 'Điều kiện mục đích cụ thể (～たかったら) + ～ことだ',
          explanationVi:
            'Với lời khuyên gắn liền với mục tiêu cụ thể của người nghe ("nếu muốn đỗ kỳ thi năm sau thì..."), mẫu chuẩn nhất là 「もっと努力することだ」. 「ものだ」 dùng cho đạo lý chung không gắn mục tiêu cá nhân cụ thể.',
          options: [
            { key: 'a', text: 'もっと{努力|どりょく}しようではないか', noteVi: 'Sai sắc thái: Câu kêu gọi tập thể không hợp vế điều kiện 「合格したかったら」.' },
            { key: 'b', text: 'もっと{努力|どりょく}するものだ', noteVi: 'Sai sắc thái: 「ものだ」 dùng cho đạo lý phổ quát, không hợp lời khuyên theo mục tiêu cá nhân.' },
            { key: 'c', text: 'もっと{努力|どりょく}することだ', noteVi: 'Đúng: Lời khuyên trực tiếp để đạt mục tiêu cụ thể.' },
          ],
        },
        {
          id: 'skb-l24-7-3',
          number: 3,
          prompt: '{皆|みな}さん、{今日|きょう}のパーティーは{楽|たの}しく(___)',
          translationVi: 'Mọi người ơi, hôm nay chúng ta hãy cùng nhau tận hưởng bữa tiệc thật vui vẻ nào!',
          correctKey: 'a',
          grammarPoint: 'V thể ý chí + じゃありませんか (kêu gọi mọi người)',
          explanationVi:
            'Lời kêu gọi tập thể (皆さん) hãy cùng nhau tận hưởng bữa tiệc → dùng 「過ごそうじゃありませんか」.',
          options: [
            { key: 'a', text: '{過|す}ごそうじゃありませんか', noteVi: 'Đúng: Lời kêu gọi tập thể đầy hào hứng.' },
            { key: 'b', text: '{過|す}ごすものですよ', noteVi: 'Sai sắc thái: Nghe như đang răn dạy đạo lý.' },
            { key: 'c', text: '{過|す}ごすことですよ', noteVi: 'Sai sắc thái: Không hợp lời kêu gọi chung vui.' },
          ],
        },
        {
          id: 'skb-l24-7-4',
          number: 4,
          prompt: '{失敗作|しっぱいさく}と{言|い}っても、(___)。これで{十分|じゅうぶん}です。',
          translationVi: 'Dù nói là sản phẩm lỗi, nhưng cũng không cần phải làm lại đâu. Thế này là đủ rồi.',
          correctKey: 'b',
          grammarPoint: 'Vる + ことはありません (không cần thiết phải ~)',
          explanationVi:
            'Câu sau nói "thế này là đủ rồi" (これで十分です), nên vế trước mang nghĩa "không cần thiết phải làm lại đâu" → 「作り直すことはありません」.',
          options: [
            { key: 'a', text: '{作|つく}り{直|なお}さないことです', noteVi: 'Sai nghĩa: Mang nghĩa khuyên răn "đừng nên làm lại".' },
            { key: 'b', text: '{作|つく}り{直|なお}すことはありません', noteVi: 'Đúng: "Không cần thiết phải làm lại đâu".' },
            { key: 'c', text: '{作|つく}り{直|なお}さないものです', noteVi: 'Sai ngữ pháp & nghĩa: Không dùng 「Vないものです」 kiểu này.' },
          ],
        },
        {
          id: 'skb-l24-7-5',
          number: 5,
          prompt: '{親|おや}の{言|い}うことはもう(___)。{僕|ぼく}の{気持|きも}ちをぜんぜんわかっていない。',
          translationVi: 'Đời nào tôi nghe lời bố mẹ nữa! Họ chẳng hiểu cảm xúc của tôi chút nào cả.',
          correctKey: 'c',
          grammarPoint: 'Vる + ものか (ý chí phủ định mạnh mẽ đầy cảm xúc)',
          explanationVi:
            'Thể hiện cảm xúc bực bội và quyết tâm phủ định mạnh mẽ của bản thân ("đời nào tôi nghe lời nữa") → dùng 「聞くものか」.',
          options: [
            { key: 'a', text: '{聞|き}かないことだ', noteVi: 'Sai sắc thái: 「ことだ」 dùng để khuyên người khác, không thể hiện cảm xúc bản thân.' },
            { key: 'b', text: '{聞|き}くものではない', noteVi: 'Sai sắc thái: Mang nghĩa đạo lý chung "không nên nghe lời cha mẹ" (vô lý).' },
            { key: 'c', text: '{聞|き}くものか', noteVi: 'Đúng: Thể hiện ý chí phủ định mạnh mẽ, đầy cảm xúc.' },
          ],
        },
        {
          id: 'skb-l24-7-6',
          number: 6,
          prompt: '{君|きみ}が{悪|わる}いんじゃないんだから(___)。',
          translationVi: 'Vì không phải lỗi của cậu đâu nên cậu không cần phải xin lỗi đâu.',
          correctKey: 'a',
          grammarPoint: 'Vる + ことはない (trấn an: không cần phải ~)',
          explanationVi:
            'An ủi, trấn an người nghe rằng họ không có lỗi nên "không cần phải xin lỗi" → 「謝ることはない」. 「謝るまい」 là ý chí của bản thân người nói, không dùng để nói với 「君」.',
          options: [
            { key: 'a', text: '{謝|あやま}ることはない', noteVi: 'Đúng: "Không cần phải xin lỗi đâu".' },
            { key: 'b', text: '{謝|あやま}るものではない', noteVi: 'Sai sắc thái: Đạo lý chung không hợp tình huống an ủi cụ thể này.' },
            { key: 'c', text: '{謝|あやま}るまい', noteVi: 'Sai chủ ngữ: 「まい」 thể hiện ý chí của bản thân người nói.' },
          ],
        },
      ],
    },
  ],
};
