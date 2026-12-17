import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson16: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-16',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}16{課|か} ～だから（{理由|りゆう}）-1 — {練習|れんしゅう}',
  titleVi: 'Bài 16: Vì ~ (Nguyên nhân / Lý do - Phần 1) (Bài tập thực hành)',
  subtitle: '24 câu luyện tập 5 mẫu ngữ pháp chỉ nguyên nhân/lý do: ～によって／により／による, ～もの（だ）／ものだから／もので, ～おかげだ／せいだ, ～あまり／あまりの～に, ～につき',
  sourcePages: 'Sách tr. 76–77 (PDF tr. 86–87) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l16-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～によって・～により・～による」 (Bằng phương tiện ~ / Do nguyên nhân ~).',
      focusTag: '① ～によって・～により・～による',
      questions: [
        {
          id: 'skb-l16-1-1',
          number: 1,
          prompt: '{結果|けっか}については(___)によりお{知|し}らせします。',
          translationVi: 'Về kết quả, chúng tôi sẽ thông báo bằng văn bản.',
          correctKey: 'b',
          grammarPoint: 'N + により (phương tiện trang trọng trong thông báo/văn viết)',
          explanationVi:
            '「～により」 là dạng trang trọng, văn viết cứng của 「～によって」, thường đi với danh từ mang sắc thái hành chính/công văn như 「文書」 (văn bản). 「手紙」 (thư tay) và 「電話」 (điện thoại) mang tính đời thường nên thường dùng 「で」 hơn là 「により」.',
          options: [
            { key: 'a', text: '{手紙|てがみ}', noteVi: 'Sai sắc thái: Từ đời thường, không hợp văn phong trang trọng của 「により」.' },
            { key: 'b', text: '{文書|ぶんしょ}', noteVi: 'Đúng: 「文書によりお知らせします」 là cách nói công văn chuẩn mực.' },
            { key: 'c', text: '{電話|でんわ}', noteVi: 'Sai sắc thái: Phương tiện thường ngày thường dùng 「電話で」.' },
          ],
        },
        {
          id: 'skb-l16-1-2',
          number: 2,
          prompt: 'この{薬|くすり}は、20{回以上|かいいじょう}の{実験|じっけん}(___){効果|こうか}が{証明|しょうめい}された。',
          translationVi: 'Loại thuốc này đã được chứng minh hiệu quả thông qua hơn 20 lần thí nghiệm.',
          correctKey: 'a',
          grammarPoint: 'N + によって + Mệnh đề (bổ nghĩa cho động từ phía sau)',
          explanationVi:
            'Ở đây cụm 「20回以上の実験(___)」 bổ nghĩa cho động từ 「証明された」 (được chứng minh bằng cách nào), không phải bổ nghĩa cho danh từ 「効果」. Do đó phải dùng 「によって」 (dạng trạng ngữ), không dùng 「による」 (dạng định ngữ bổ nghĩa danh từ) hay 「によっての」.',
          options: [
            { key: 'a', text: 'によって', noteVi: 'Đúng: Bổ nghĩa cho động từ 「証明された」.' },
            { key: 'b', text: 'による', noteVi: 'Sai: 「による」 dùng để bổ nghĩa trực tiếp cho danh từ.' },
            { key: 'c', text: 'によっての', noteVi: 'Sai cấu trúc: Không có dạng nối 「によっての」.' },
          ],
        },
        {
          id: 'skb-l16-1-3',
          number: 3,
          prompt: 'この{地震|じしん}(___){津波|つなみ}の{心配|しんぱい}はありません。',
          translationVi: 'Không có lo ngại về sóng thần do trận động đất này gây ra.',
          correctKey: 'b',
          grammarPoint: 'N1 + による + N2 (N2 do N1 gây ra)',
          explanationVi:
            'Cụm 「この地震(___)」 bổ nghĩa trực tiếp cho danh từ 「津波」 (sóng thần do trận động đất này). Vì đứng trước danh từ nên phải dùng dạng định ngữ 「による」.',
          options: [
            { key: 'a', text: 'によって', noteVi: 'Sai: Không nối trực tiếp trước danh từ 「津波」 để bổ nghĩa cho nó.' },
            { key: 'b', text: 'による', noteVi: 'Đúng: 「この地震による津波」 = sóng thần do trận động đất này gây ra.' },
            { key: 'c', text: 'によっての', noteVi: 'Sai cấu trúc: Dạng bổ nghĩa danh từ chuẩn là 「による」.' },
          ],
        },
        {
          id: 'skb-l16-1-4',
          number: 4,
          prompt: '{事故|じこ}の{原因|げんいん}は{運転手|うんてんしゅ}の{不注意|ふちゅうい}(___){信号無視|しんごうむし}だった。',
          translationVi: 'Nguyên nhân vụ tai nạn là do việc vượt đèn đỏ bắt nguồn từ sự bất cẩn của tài xế.',
          correctKey: 'b',
          grammarPoint: 'N1 + による + N2 (bổ nghĩa danh từ chỉ nguyên nhân)',
          explanationVi:
            'Bổ nghĩa cho danh từ 「信号無視」 (việc vượt đèn đỏ do sự bất cẩn của tài xế) phải dùng 「による」. 「から」 và 「によって」 không thể đứng trực tiếp làm định ngữ bổ nghĩa cho danh từ.',
          options: [
            { key: 'a', text: 'から', noteVi: 'Sai: 「から」 không trực tiếp bổ nghĩa danh từ theo cấu trúc này.' },
            { key: 'b', text: 'による', noteVi: 'Đúng: 「不注意による信号無視」 = việc vượt đèn đỏ do bất cẩn.' },
            { key: 'c', text: 'によって', noteVi: 'Sai: Không làm định ngữ trước danh từ 「信号無視」.' },
          ],
        },
        {
          id: 'skb-l16-1-5',
          number: 5,
          prompt: '{中川先生|なかがわせんせい}と{出会|であ}ったことによって、わたしは(___)。',
          translationVi: 'Nhờ gặp được thầy Nakagawa mà tôi đã thay đổi rất nhiều.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～ことによって chỉ kết quả/sự biến đổi khách quan',
          explanationVi:
            '「～ことによって」 diễn tả nguyên nhân/phương tiện dẫn đến một **sự việc hoặc sự thay đổi khách quan** (như 大きく変わった — thay đổi lớn), KHÔNG đi với vế sau chỉ cảm xúc/đánh giá chủ quan đơn thuần như 「うれしかった」 hay 「たいへん良かった」.',
          options: [
            { key: 'a', text: 'うれしかった', noteVi: 'Sai: Chỉ cảm xúc cá nhân đơn thuần.' },
            { key: 'b', text: 'たいへん{良|よ}かった', noteVi: 'Sai: Chỉ đánh giá cảm tính.' },
            { key: 'c', text: '{大|おお}きく{変|か}わった', noteVi: 'Đúng: Diễn tả sự biến đổi rõ rệt do nguyên nhân vế trước.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l16-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～もの（だ）・～ものだから・～もので」 (Tại vì ~ / Bào chữa, giải thích lý do chủ quan).',
      focusTag: '② ～もの（だ）・～ものだから・～もので',
      questions: [
        {
          id: 'skb-l16-2-1',
          number: 1,
          prompt: 'A「どうしてこれ、{食|た}べないの？」\nB「だって、(___)。ぜんぜん{食|た}べられないよ。」',
          translationVi: 'A: "Sao cậu không ăn món này thế?"\nB: "Tại vì tớ ghét cay ghét đắng nó mà. Tớ chẳng ăn nổi chút nào đâu."',
          correctKey: 'b',
          grammarPoint: 'だって～んだもの (bào chữa kiểu thân mật/nũng nịu)',
          explanationVi:
            'Khi giải thích/bào chữa trong hội thoại thân mật với 「だって」 ở cuối câu, tính từ đuôi な dùng dạng 「大嫌いなんだもの」 (hoặc 「大嫌いなのだもの」). Dạng 「大嫌いなもの」 nghe như danh từ "thứ ghét", còn 「大嫌いであるもの」 quá cứng, không hợp văn nói 「だって」.',
          options: [
            { key: 'a', text: '{大嫌|だいきら}いなもの', noteVi: 'Sai: Thiếu 「んだ」 nên dễ hiểu nhầm thành danh từ "món ghét".' },
            { key: 'b', text: '{大嫌|だいきら}いなんだもの', noteVi: 'Đúng: Cấu trúc giải thích/bào chữa tự nhiên 「だって～んだもの」.' },
            { key: 'c', text: '{大嫌|だいきら}いであるもの', noteVi: 'Sai sắc thái: 「である」 quá cứng, lệch tông với 「だって」.' },
          ],
        },
        {
          id: 'skb-l16-2-2',
          number: 2,
          prompt: '{朝|あさ}ご{飯|はん}を{食|た}べなかったものだから、(___)。',
          translationVi: 'Tại vì tôi đã không ăn sáng nên giờ bụng bắt đầu đói rồi.',
          correctKey: 'a',
          grammarPoint: '～ものだから không đi với câu rủ rê/xin phép/ý chí ở vế sau',
          explanationVi:
            'Vế sau của 「～ものだから」 là **kết quả tự nhiên/ngoài ý muốn** (おなかがすいてきた), KHÔNG dùng câu tác động lên người nghe như rủ rê (～しよう) hay xin phép (～てもいいですか).',
          options: [
            { key: 'a', text: 'おなかがすいてきた', noteVi: 'Đúng: Kết quả sinh lý tự nhiên từ việc bỏ bữa sáng.' },
            { key: 'b', text: '{早|はや}く{昼|ひる}ご{飯|はん}にしよう', noteVi: 'Sai: Câu rủ rê 「～しよう」 không dùng sau 「ものだから」.' },
            { key: 'c', text: 'ここで{食|た}べてもいいですか', noteVi: 'Sai: Câu xin phép không dùng sau 「ものだから」.' },
          ],
        },
        {
          id: 'skb-l16-2-3',
          number: 3,
          prompt: 'ちょっと{寒|さむ}いんです。(___)もので。',
          translationVi: 'Tôi thấy hơi lạnh một chút. Tại vì tôi chỉ mặc mỗi một chiếc áo sơ mi thôi ạ.',
          correctKey: 'c',
          grammarPoint: '～もので (bào chữa, giải thích hoàn cảnh cá nhân/ngoài dự kiến)',
          explanationVi:
            '「～もので」 dùng để giải thích lý do mang tính hoàn cảnh cá nhân hoặc biện minh nhẹ nhàng (vì chỉ mặc có 1 chiếc áo sơ mi: シャツ1枚しか着ていない). Không dùng cho nguyên nhân hiển nhiên khách quan mà ai cũng biết như "trời sang đông" (冬になった) hay "nhiệt độ là 8 độ" (気温が8度な).',
          options: [
            { key: 'a', text: '{冬|ふゆ}になった', noteVi: 'Sai: Sự thật hiển nhiên chung, không phải lý do biện minh cá nhân.' },
            { key: 'b', text: '{気温|きおん}が8{度|ど}な', noteVi: 'Sai: Sự kiện khách quan thời tiết, không hợp sắc thái biện minh của 「もので」.' },
            { key: 'c', text: 'シャツ1{枚|まい}しか{着|き}ていない', noteVi: 'Đúng: Lý do cá nhân cụ thể giải thích tại sao mình thấy lạnh.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l16-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～おかげだ／～せいだ」 (Nhờ có ~ mà tốt / Tại vì ~ mà xấu).',
      focusTag: '③ ～おかげだ／～せいだ',
      questions: [
        {
          id: 'skb-l16-3-1',
          number: 1,
          prompt: '{田中|たなか}さんの(___)、{楽|たの}しい{旅行|りょこう}ができました。ありがとうございました。',
          translationVi: 'Nhờ có anh Tanaka mà tôi đã có một chuyến du lịch thật vui vẻ. Xin cảm ơn anh rất nhiều.',
          correctKey: 'a',
          grammarPoint: 'Nの + おかげで (nhờ có ai/cái gì mà đạt kết quả tốt)',
          explanationVi:
            'Sau 「田中さんの」 để chỉ nguyên nhân mang lại kết quả tốt phải dùng 「おかげで」. 「おかげさまで」 đứng độc lập đầu câu (không đi sau 「田中さんの」), còn 「おかげか」 mang nghĩa phỏng đoán không chắc chắn ("không biết có phải nhờ... không"), không hợp khi đang cảm ơn trực tiếp.',
          options: [
            { key: 'a', text: 'おかげで', noteVi: 'Đúng: 「田中さんのおかげで」 = nhờ có anh Tanaka.' },
            { key: 'b', text: 'おかげさまで', noteVi: 'Sai: 「おかげさまで」 không đi kèm danh từ 「～の」 phía trước.' },
            { key: 'c', text: 'おかげか', noteVi: 'Sai sắc thái: Mang tính suy đoán mơ hồ, không hợp lời cảm ơn trực tiếp.' },
          ],
        },
        {
          id: 'skb-l16-3-2',
          number: 2,
          prompt: '{体力|たいりょく}がついてきたおかげで、これからは(___)。',
          translationVi: 'Nhờ thể lực đã tốt lên nên từ nay tôi có thể cố gắng được rồi.',
          correctKey: 'b',
          grammarPoint: 'Sau ～おかげで là kết quả tốt (không dùng ý chí/quyết định chủ quan)',
          explanationVi:
            'Sau 「～おかげで」 phải là một **kết quả tốt thực tế/khả năng đạt được** (頑張れる — có thể cố gắng), KHÔNG đi với câu biểu thị ý chí (頑張ろう) hay quyết định chủ quan (頑張ることにした).',
          options: [
            { key: 'a', text: '{頑張|がんば}ろう', noteVi: 'Sai: Thể ý chí không dùng sau 「おかげで」.' },
            { key: 'b', text: '{頑張|がんば}れる', noteVi: 'Đúng: Thể khả năng diễn tả kết quả tích cực có được nhờ thể lực tốt.' },
            { key: 'c', text: '{頑張|がんば}ることにした', noteVi: 'Sai: Biểu thị ý định/quyết định cá nhân.' },
          ],
        },
        {
          id: 'skb-l16-3-3',
          number: 3,
          prompt: '{来客|らいきゃく}が{多|おお}かったせいで、とても(___)。',
          translationVi: 'Tại vì có quá nhiều khách đến chơi nên tôi mệt lử.',
          correctKey: 'c',
          grammarPoint: '～せいで + Kết quả xấu / tiêu cực',
          explanationVi:
            '「～せいで」 luôn đi với **kết quả xấu/không mong muốn** (疲れた — mệt mỏi). Không thể đi với kết quả tích cực như 「良かった」 hay 「楽しかった」.',
          options: [
            { key: 'a', text: '{良|よ}かった', noteVi: 'Sai: Kết quả tốt không đi với 「せいで」.' },
            { key: 'b', text: '{楽|たの}しかった', noteVi: 'Sai: Kết quả tích cực không đi với 「せいで」.' },
            { key: 'c', text: '{疲|つか}れた', noteVi: 'Đúng: Kết quả tiêu cực (mệt mỏi).' },
          ],
        },
        {
          id: 'skb-l16-3-4',
          number: 4,
          prompt: 'この{夏|なつ}、{気温|きおん}が{上|あ}がらなかった(___)、ぶどうが{甘|あま}くない。',
          translationVi: 'Tại vì mùa hè này nhiệt độ không tăng cao nên nho không ngọt.',
          correctKey: 'a',
          grammarPoint: 'Kết quả xấu (ぶどうが甘くない) → dùng ～せいで',
          explanationVi:
            'Vế sau là kết quả xấu (nho không ngọt: ぶどうが甘くない) → phải chọn 「せいで」. Không dùng 「おかげで」 hay 「おかげか」.',
          options: [
            { key: 'a', text: 'せいで', noteVi: 'Đúng: Nguyên nhân dẫn đến kết quả xấu (nho không ngọt).' },
            { key: 'b', text: 'おかげで', noteVi: 'Sai: Chỉ dùng cho kết quả tốt.' },
            { key: 'c', text: 'おかげか', noteVi: 'Sai: Dùng cho suy đoán nguyên nhân kết quả tốt.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l16-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～あまり・あまりの～に」 (Vì quá ~ nên dẫn đến kết quả khác thường).',
      focusTag: '④ ～あまり・あまりの～に',
      questions: [
        {
          id: 'skb-l16-4-1',
          number: 1,
          prompt: '{結論|けつろん}を(___)あまり、{相手|あいて}を{怒|おこ}らせてしまった。',
          translationVi: 'Vì quá nóng vội đi đến kết luận nên tôi đã làm đối phương nổi giận.',
          correctKey: 'a',
          grammarPoint: 'Vる / Vた + あまり (cách nối trực tiếp không có の)',
          explanationVi:
            'Cách nối của 「～あまり」: Danh từ + のあまり, còn **Động từ thể thường khẳng định (Vる / Vた)** nối trực tiếp với 「あまり」 (急いだあまり). Không có dạng 「急いだの」 hay 「急いで」.',
          options: [
            { key: 'a', text: '{急|いそ}いだ', noteVi: 'Đúng: Vた + あまり.' },
            { key: 'b', text: '{急|いそ}いだの', noteVi: 'Sai cách nối: Sau động từ không thêm 「の」.' },
            { key: 'c', text: '{急|いそ}いで', noteVi: 'Sai cách nối: Thể て không nối với 「あまり」.' },
          ],
        },
        {
          id: 'skb-l16-4-2',
          number: 2,
          prompt: 'わたしが{書|か}いた{小説|しょうせつ}が{入選|にゅうせん}した。その{晩|ばん}はうれしさのあまり(___)。',
          translationVi: 'Tiểu thuyết tôi viết đã đoạt giải. Đêm hôm đó vì quá vui mừng nên tôi đã không thể ngủ ngon được.',
          correctKey: 'b',
          grammarPoint: 'Sau ～あまり là kết quả khác thường / vượt mức bình thường',
          explanationVi:
            'Vế sau của 「～あまり」 phải diễn tả **kết quả bất thường, cực đoan** (không ngủ được: よく眠れなかった) do cảm xúc quá mạnh. Ngủ ngon (よく眠った) hay ngủ một chút (少し眠った) không mang sắc thái "quá mức dẫn đến bất thường".',
          options: [
            { key: 'a', text: 'よく{眠|ねむ}った', noteVi: 'Sai sắc thái: Ngủ ngon là kết quả bình thường, không hợp 「あまり」.' },
            { key: 'b', text: 'よく{眠|ねむ}れなかった', noteVi: 'Đúng: Quá vui đến mức trằn trọc không ngủ được (kết quả khác thường).' },
            { key: 'c', text: '{少|すこ}し{眠|ねむ}った', noteVi: 'Sai sắc thái: Không thể hiện phản ứng bất thường do quá vui.' },
          ],
        },
        {
          id: 'skb-l16-4-3',
          number: 3,
          prompt: 'お{祭|まつ}りの{後|あと}はごみがいっぱいだった。あまりの{汚|きたな}さに(___)。',
          translationVi: 'Sau lễ hội rác rưởi vứt đầy đường. Vì quá bẩn nên tôi cảm thấy khó chịu/buồn nôn.',
          correctKey: 'b',
          grammarPoint: 'あまりのNに + Phản ứng tự phát / kết quả ngoài ý muốn',
          explanationVi:
            'Sau 「あまりの～に」 là **phản ứng/trạng thái xảy ra ngoài ý muốn** (気分が悪くなった — thấy khó chịu). Không dùng câu nêu ý kiến chủ quan (良くないと思う) hay câu yêu cầu/mệnh lệnh (すぐ掃除をしてください).',
          options: [
            { key: 'a', text: '{良|よ}くないと{思|おも}う', noteVi: 'Sai: Chỉ ý kiến đánh giá bình thường, không phải phản ứng bất thường.' },
            { key: 'b', text: '{気分|きぶん}が{悪|わる}くなった', noteVi: 'Đúng: Phản ứng tự nhiên/khác thường trước cảnh quá bẩn.' },
            { key: 'c', text: 'すぐ{掃除|そうじ}をしてください', noteVi: 'Sai: Câu yêu cầu/tác động không đi sau 「あまりの～に」.' },
          ],
        },
        {
          id: 'skb-l16-4-4',
          number: 4,
          prompt: '{沖縄|おきなわ}の{海|うみ}は{本当|ほんとう}にきれいだった。あまりの{美|うつく}しさに(___)。',
          translationVi: 'Biển Okinawa đẹp thực sự. Vì đẹp đến ngỡ ngàng nên tôi cứ đứng ngẩn ngơ ra.',
          correctKey: 'a',
          grammarPoint: 'Phản ứng khác thường (ぼーっとしてしまった) sau あまりの美しさに',
          explanationVi:
            'Chỉ có 「ぼーっとしてしまった」 (ngẩn ngơ/thất thần ra) mới diễn tả được trạng thái khác thường do bị choáng ngợp bởi vẻ đẹp. 「よく見た」 (nhìn kỹ) hay 「とてもうれしかった」 (rất vui) chỉ là hành động/cảm xúc thông thường.',
          options: [
            { key: 'a', text: 'ぼーっとしてしまった', noteVi: 'Đúng: Trạng thái ngẩn ngơ khác thường vì quá đẹp.' },
            { key: 'b', text: 'よく{見|み}た', noteVi: 'Sai: Hành động có chủ ý bình thường.' },
            { key: 'c', text: 'とてもうれしかった', noteVi: 'Sai: Cảm xúc thông thường, không có kết quả đặc biệt.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l16-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～につき」 (Vì lý do ~ — văn phong bảng thông báo, công văn).',
      focusTag: '⑤ ～につき',
      questions: [
        {
          id: 'skb-l16-5-1',
          number: 1,
          prompt: 'ただ{今|いま}(___)につき、{入室|にゅうしつ}はご{遠慮|えんりょ}ください。',
          translationVi: 'Hiện tại đang thu âm nên xin vui lòng không vào phòng.',
          correctKey: 'c',
          grammarPoint: 'N (tình trạng hiện tại) + につき',
          explanationVi:
            '「～につき」 chỉ nối với **danh từ diễn tả tình trạng hiện tại** (như 清掃中, 工事中, 録音中, 故障) trong bảng thông báo. Không nối với tính từ đuôi い (忙しい) hay danh từ chung chung (仕事).',
          options: [
            { key: 'a', text: '{忙|いそが}しい', noteVi: 'Sai cách nối: Tính từ い không đi với 「につき」.' },
            { key: 'b', text: '{仕事|しごと}', noteVi: 'Không tự nhiên bằng danh từ chỉ trạng thái đang diễn ra 「～中」.' },
            { key: 'c', text: '{録音中|ろくおんちゅう}', noteVi: 'Đúng: Danh từ chỉ trạng thái hiện tại 「ただ今録音中につき」.' },
          ],
        },
        {
          id: 'skb-l16-5-2',
          number: 2,
          prompt: '{雨天|うてん}につき、(___)。',
          translationVi: 'Vì trời mưa nên trận đấu bóng chày hôm nay sẽ bị hủy bỏ.',
          correctKey: 'b',
          grammarPoint: 'Văn phong thông báo công khai của ～につき',
          explanationVi:
            '「～につき」 dùng trong **thông báo công khai/biển báo** nên vế sau phải mang văn phong thông báo chính thức (本日の野球の試合は中止とする), không dùng cho mong muốn/ý định cá nhân hằng ngày (a, c).',
          options: [
            { key: 'a', text: '{今日|きょう}は{出|で}かけたくない', noteVi: 'Sai: Cảm xúc/mong muốn cá nhân, không phải thông báo công khai.' },
            { key: 'b', text: '{本日|ほんじつ}の{野球|やきゅう}の{試合|しあい}は{中止|ちゅうし}とする', noteVi: 'Đúng: Câu thông báo chính thức, đồng bộ văn phong với 「雨天につき」.' },
            { key: 'c', text: '{今日|きょう}は{外出|がいしゅつ}はやめよう', noteVi: 'Sai: Ý định cá nhân, văn nói.' },
          ],
        },
        {
          id: 'skb-l16-5-3',
          number: 3,
          prompt: 'このプリンターは{故障|こしょう}につき、(___)。',
          translationVi: 'Chiếc máy in này đang bị hỏng nên không thể sử dụng được.',
          correctKey: 'c',
          grammarPoint: 'Biển báo/giấy dán thông báo trạng thái (使用できません)',
          explanationVi:
            'Đây là câu dán trên máy in bị hỏng → phải là thông báo trạng thái/quy định 「使用できません」 (không thể sử dụng). Câu a (đề nghị sửa hộ) và b (nhờ sửa kiểu suồng sã) đều sai văn phong bảng thông báo.',
          options: [
            { key: 'a', text: 'わたしが{直|なお}しましょうか', noteVi: 'Sai: Câu đề nghị cá nhân trong hội thoại.' },
            { key: 'b', text: '{直|なお}してくださいよ', noteVi: 'Sai: Văn nói suồng sã.' },
            { key: 'c', text: '{使用|しよう}できません', noteVi: 'Đúng: Câu thông báo ngắn gọn, chuẩn mực trên biển báo.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l16-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 16.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l16-6-1',
          number: 1,
          prompt: 'あの{議員|ぎいん}は{不注意|ふちゅうい}な{発言|はつげん}(___){人気|にんき}がなくなってしまった。',
          translationVi: 'Vị nghị sĩ đó đã đánh mất sự ủng hộ do phát ngôn bất cẩn.',
          correctKey: 'a',
          grammarPoint: 'Phân biệt ～によって vs ～のあまり / ～につき',
          explanationVi:
            'Diễn tả nguyên nhân khách quan dẫn đến một kết quả xã hội (mất tín nhiệm) → dùng 「によって」. 「のあまり」 phải đi với cảm xúc/hành động quá độ, còn 「につき」 chỉ dùng cho thông báo công khai.',
          options: [
            { key: 'a', text: 'によって', noteVi: 'Đúng: Nguyên nhân khách quan gây ra kết quả.' },
            { key: 'b', text: 'のあまり', noteVi: 'Sai: 「不注意な発言」 không phải cảm xúc/mức độ quá đà.' },
            { key: 'c', text: 'につき', noteVi: 'Sai: Chỉ dùng cho biển báo/thông báo chính thức.' },
          ],
        },
        {
          id: 'skb-l16-6-2',
          number: 2,
          prompt: 'わたしたちのチームがとうとう{優勝|ゆうしょう}した。{感激|かんげき}の(___)、{涙|なみだ}が{出|で}た。',
          translationVi: 'Đội của chúng tôi cuối cùng cũng đã vô địch. Vì quá xúc động nên nước mắt tôi đã trào ra.',
          correctKey: 'c',
          grammarPoint: '感激のあまり (vì quá xúc động đến mức...)',
          explanationVi:
            'Cảm xúc quá dâng trào (感激 — cảm kích/xúc động) dẫn đến phản ứng tự phát (涙が出た — rơi nước mắt) → dùng 「あまり」 (感激のあまり). 「せいで」 chỉ kết quả xấu, 「おかげで」 không diễn tả sắc thái "quá mức đến độ bật khóc".',
          options: [
            { key: 'a', text: 'せいで', noteVi: 'Sai: Chỉ dùng cho nguyên nhân kết quả xấu.' },
            { key: 'b', text: 'おかげで', noteVi: 'Sai sắc thái: Không diễn tả mức độ cảm xúc quá mạnh.' },
            { key: 'c', text: 'あまり', noteVi: 'Đúng: 「感激のあまり」 = vì quá xúc động.' },
          ],
        },
        {
          id: 'skb-l16-6-3',
          number: 3,
          prompt: '{工事中|こうじちゅう}(___)、この{道|みち}は{通行止|つうこうど}めです。',
          translationVi: 'Vì đang thi công nên con đường này cấm lưu thông.',
          correctKey: 'c',
          grammarPoint: '工事中につき (biển báo giao thông/công trình)',
          explanationVi:
            'Đây là nội dung điển hình của biển báo ngoài đường (đang thi công, cấm đi lại) → dùng 「につき」. 「なものだから」 là văn nói bào chữa, còn 「のあまり」 sai nghĩa.',
          options: [
            { key: 'a', text: 'なものだから', noteVi: 'Sai: Văn nói bào chữa, không dùng cho biển báo.' },
            { key: 'b', text: 'のあまり', noteVi: 'Sai nghĩa: Không phải "vì quá đang thi công".' },
            { key: 'c', text: 'につき', noteVi: 'Đúng: 「工事中につき、通行止めです」 là mẫu biển báo kinh điển.' },
          ],
        },
        {
          id: 'skb-l16-6-4',
          number: 4,
          prompt: 'ミスをしないようにと{気|き}にする(___)、つい{消極的|しょうきょくてき}になってしまう。',
          translationVi: 'Vì quá để tâm đến việc không mắc sai lầm nên tôi cứ vô tình trở nên thụ động.',
          correctKey: 'b',
          grammarPoint: 'Vる + あまり (vì quá ~ nên vô tình dẫn đến kết quả không hay)',
          explanationVi:
            '「気にするあまり」 (vì quá bận tâm) → dẫn đến kết quả xấu/ngoài ý muốn (つい消極的になってしまう — lỡ trở nên thụ động). 「おかげで」 chỉ kết quả tốt, còn 「もの」 không nối kiểu này ở giữa câu.',
          options: [
            { key: 'a', text: 'おかげで', noteVi: 'Sai: Vế sau là kết quả tiêu cực (thụ động).' },
            { key: 'b', text: 'あまり', noteVi: 'Đúng: 「Vるあまり」 = vì quá làm gì đó nên...' },
            { key: 'c', text: 'もの', noteVi: 'Sai cấu trúc: Không dùng 「もの」 đứng một mình nối hai vế câu.' },
          ],
        },
        {
          id: 'skb-l16-6-5',
          number: 5,
          prompt: '(___)、{本日|ほんじつ}の{野外写生会|やがいしゃせいかい}は{延期|えんき}させていただきます。',
          translationVi: 'Do thời tiết xấu, buổi vẽ ngoài trời hôm nay xin phép được hoãn lại.',
          correctKey: 'a',
          grammarPoint: 'Phân biệt ～ため (thông báo trang trọng) vs ～もので / ～せいで',
          explanationVi:
            'Vế sau là thông báo trang trọng có kính ngữ 「延期させていただきます」 (xin phép hoãn) → dùng 「悪天候のため」 (vì thời tiết xấu). 「悪天候なもので」 mang sắc thái bào chữa suồng sã không hợp thông báo chính thức, còn 「せいで」 không đi với quyết định/ý hướng trang trọng ở vế sau.',
          options: [
            { key: 'a', text: '{悪天候|あくてんこう}のため', noteVi: 'Đúng: Trang trọng, khách quan, phù hợp thông báo hoãn sự kiện.' },
            { key: 'b', text: '{悪天候|あくてんこう}なもので', noteVi: 'Sai sắc thái: 「もので」 dùng để biện minh cá nhân, không hợp văn phong thông báo.' },
            { key: 'c', text: '{悪天候|あくてんこう}のせいで', noteVi: 'Sai: 「せいで」 không đi với vế sau biểu thị ý hướng/quyết định của người nói.' },
          ],
        },
      ],
    },
  ],
};
