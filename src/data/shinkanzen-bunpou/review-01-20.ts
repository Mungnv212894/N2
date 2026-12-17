import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouReview0120: QuizUnit = {
  id: 'shinkanzen-bunpou-review-01-20',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{問題|もんだい}（1{課|か}〜20{課|か}）',
  titleVi: 'Đề ôn tập tổng hợp (Bài 1–20)',
  subtitle: '15 câu trắc nghiệm 4 lựa chọn tổng hợp ngữ pháp Bài 1 đến Bài 20 (lập trường, nguyên nhân, khả năng/bất khả năng, kết cục)',
  sourcePages: 'Sách tr. 94–95 (PDF tr. 104–105) · Đáp án tr. 224 (phụ lục tr. 5)',
  sections: [
    {
      id: 'skb-r20-s1',
      code: '問題 1〜20課',
      instructionJp: '{次|つぎ}の{文|ぶん}の(___)に{入|い}れるのに{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn 1 đáp án đúng nhất từ 1, 2, 3, 4 để điền vào chỗ trống (___) trong các câu sau.',
      focusTag: 'Tổng hợp Bài 1–20 (15 câu)',
      questions: [
        {
          id: 'skb-r20-1',
          number: 1,
          prompt: 'メール(___)コミュニケーションには、ある{種|しゅ}の{危険性|きけんせい}が{伴|ともな}うと{思|おも}う。',
          translationVi: 'Tôi nghĩ rằng việc giao tiếp bằng/thông qua email luôn đi kèm với một dạng rủi ro nhất định.',
          correctKey: '1',
          grammarPoint: 'N + による + N (bằng phương tiện / do ~ — bổ nghĩa danh từ)',
          explanationVi:
            'Phía sau chỗ trống là danh từ 「コミュニケーション」, cần dạng định ngữ bổ nghĩa danh từ chỉ phương tiện → 「による」 (loại 「によって」 vì là dạng trạng ngữ). 「といった」 dùng để liệt kê ví dụ (chỉ có 1 mục 「メール」 và không mang nghĩa phương tiện), 「といって」 sai cấu trúc.',
          options: [
            { key: '1', text: 'による', noteVi: 'Đúng: 「メールによるコミュニケーション」 = giao tiếp bằng phương tiện email.' },
            { key: '2', text: 'によって', noteVi: 'Sai dạng bổ nghĩa: Không nối trực tiếp trước danh từ 「コミュニケーション」.' },
            { key: '3', text: 'といった', noteVi: 'Sai nghĩa: Nghĩa là "như là ~", không diễn tả phương tiện.' },
            { key: '4', text: 'といって', noteVi: 'Sai cấu trúc ngữ pháp.' },
          ],
        },
        {
          id: 'skb-r20-2',
          number: 2,
          prompt: '{日本|にほん}の{歴史|れきし}について{知|し}らないのでは、{日本人|にほんじん}(___){恥|は}ずかしい。',
          translationVi: 'Nếu mà không biết gì về lịch sử Nhật Bản thì với tư cách là một người Nhật thật là xấu hổ.',
          correctKey: '4',
          grammarPoint: 'N + として (với tư cách là / trên cương vị là ~)',
          explanationVi:
            'Nêu tư cách/danh phận 「日本人」 làm chuẩn mực đánh giá ("với tư cách là người Nhật thì thật đáng xấu hổ") → chọn 「として」. 「にしては」 nghĩa là "so với tiêu chuẩn của ~ thì lại (bất ngờ)", thường đi với nhận xét trái dự đoán; 「といって」「といっても」 sai nghĩa.',
          options: [
            { key: '1', text: 'といって', noteVi: 'Sai cấu trúc và nghĩa.' },
            { key: '2', text: 'にしては', noteVi: 'Sai: Nghĩa là "so với mức của người Nhật thì..." (không hợp với 「恥ずかしい」 ở đây).' },
            { key: '3', text: 'といっても', noteVi: 'Sai: Nghĩa là "tuy nói là ~ nhưng thực ra không đến mức đó".' },
            { key: '4', text: 'として', noteVi: 'Đúng: 「日本人として恥ずかしい」 = xấu hổ với tư cách là người Nhật.' },
          ],
        },
        {
          id: 'skb-r20-3',
          number: 3,
          prompt: 'この{映画|えいが}は、{難|むずか}しいタイトル(___){内容|ないよう}はわかりやすい。',
          translationVi: 'Bộ phim này so với cái tiêu đề nghe có vẻ khó nhằn thì nội dung lại rất dễ hiểu.',
          correctKey: '3',
          grammarPoint: 'Nの + わりには (so với ~ thì lại bất ngờ ngược lại)',
          explanationVi:
            'Sự tương phản ngoài dự đoán giữa tiêu đề khó (難しいタイトル) và nội dung dễ hiểu (内容はわかりやすい) → chuẩn mẫu 「のわりには」. 「にしたら」 (nếu đứng trên lập trường của người nào đó), 「にしても」 (dù là ~ thì cũng), 「だけに」 (chính vì ~ nên càng — cùng chiều, trái nghĩa).',
          options: [
            { key: '1', text: 'にしたら', noteVi: 'Sai: Dùng cho lập trường của con người/đối tượng có suy nghĩ.' },
            { key: '2', text: 'にしても', noteVi: 'Sai: Mang nghĩa nhượng bộ "dù là ~ thì cũng...".' },
            { key: '3', text: 'のわりには', noteVi: 'Đúng: So với tiêu đề khó thì nội dung lại dễ hiểu bất ngờ.' },
            { key: '4', text: 'だけに', noteVi: 'Sai: Dùng cho kết quả tương xứng cùng chiều ("chính vì tiêu đề khó nên nội dung càng...").' },
          ],
        },
        {
          id: 'skb-r20-4',
          number: 4,
          prompt: '{赤|あか}ちゃん(___){寝|ね}ることは{仕事|しごと}だ。',
          translationVi: 'Đối với em bé sơ sinh, ngủ chính là công việc.',
          correctKey: '3',
          grammarPoint: 'N + にとって (đối với ~ — đứng từ góc độ/lập trường của đối tượng đó)',
          explanationVi:
            'Đánh giá tầm quan trọng của việc ngủ từ góc độ của em bé → dùng 「にとって」. 「のことだから」 dùng để suy đoán hành động dựa trên tính cách quen thuộc của một người cụ thể; 「のことだし」 sai sắc thái; 「によって」 là bởi/tùy theo.',
          options: [
            { key: '1', text: 'のことだから', noteVi: 'Sai: Dùng để suy đoán ("vốn tính anh A nên chắc hẳn...").' },
            { key: '2', text: 'のことだし', noteVi: 'Sai cấu trúc và nghĩa.' },
            { key: '3', text: 'にとって', noteVi: 'Đúng: 「赤ちゃんにとって」 = đối với em bé.' },
            { key: '4', text: 'によって', noteVi: 'Sai: Nghĩa là "bởi / tùy theo".' },
          ],
        },
        {
          id: 'skb-r20-5',
          number: 5,
          prompt: '{本日|ほんじつ}は{定休日|ていきゅうび}(___){休業|きゅうぎょう}させていただきます。',
          translationVi: 'Hôm nay do là ngày nghỉ định kỳ nên chúng tôi xin phép đóng cửa nghỉ kinh doanh.',
          correctKey: '4',
          grammarPoint: 'N + につき (vì / do ~ — văn viết cực kỳ trang trọng trong bảng thông báo)',
          explanationVi:
            'Câu thông báo cửa hàng chuẩn mực: 「本日は定休日につき休業させていただきます」. 「につき」 biểu thị lý do trong thông báo, biển báo, thư từ công việc. 「につけて／につけ」 (mỗi khi), 「について」 (về vấn đề).',
          options: [
            { key: '1', text: 'につけて', noteVi: 'Sai: Nghĩa là "mỗi khi ~ lại nảy sinh cảm xúc".' },
            { key: '2', text: 'につけ', noteVi: 'Sai: Dạng ngắn của 「につけて」.' },
            { key: '3', text: 'について', noteVi: 'Sai: Nghĩa là "về / liên quan đến".' },
            { key: '4', text: 'につき', noteVi: 'Đúng: Văn phong thông báo "vì hôm nay là ngày nghỉ định kỳ nên...".' },
          ],
        },
        {
          id: 'skb-r20-6',
          number: 6,
          prompt: '{間違|まちが}ってほかの{人|ひと}にメールを{送|おく}ってしまった(___)、とんでもない{誤解|ごかい}をされた。',
          translationVi: 'Chỉ vì lỡ gửi nhầm email cho người khác mà tôi đã bị hiểu lầm một cách kinh khủng.',
          correctKey: '2',
          grammarPoint: 'Vた + ばかりに (chỉ vì lỡ ~ mà dẫn đến hậu quả đáng tiếc)',
          explanationVi:
            '「～ばかりに」 diễn tả nguyên nhân duy nhất (thường là sơ suất nhỏ) dẫn đến kết quả tồi tệ, đầy hối tiếc ở vế sau (bị hiểu lầm kinh khủng: とんでもない誤解をされた). 「ばかりか」 là "không những ~ mà còn", 「ばかりで」 là "chỉ toàn ~", 「ばかり」 thiếu trợ từ nối nguyên nhân.',
          options: [
            { key: '1', text: 'ばかりか', noteVi: 'Sai: Mang nghĩa "không chỉ A mà còn B".' },
            { key: '2', text: 'ばかりに', noteVi: 'Đúng: Chỉ vì lỡ gửi nhầm email mà bị hiểu lầm nặng nề.' },
            { key: '3', text: 'ばかりで', noteVi: 'Sai: Không mang nghĩa nguyên nhân hối tiếc.' },
            { key: '4', text: 'ばかり', noteVi: 'Sai cấu trúc nối mệnh đề nguyên nhân.' },
          ],
        },
        {
          id: 'skb-r20-7',
          number: 7,
          prompt: '{自分|じぶん}でこの{犬|いぬ}を{飼|か}うと(___)、{責任|せきにん}を{持|も}って{面倒|めんどう}をみなければならない。',
          translationVi: 'Một khi đã tự mình nói là sẽ nuôi con chó này rồi thì phải có trách nhiệm chăm sóc nó.',
          correctKey: '1',
          grammarPoint: 'Vた + 以上（は）(một khi đã ~ rồi thì đương nhiên phải...)',
          explanationVi:
            'Vế sau là nghĩa vụ/trách nhiệm tất yếu 「責任を持って面倒をみなければならない」 → đi chuẩn với 「言った以上」 (một khi đã nói ra rồi thì...). 「言った上に」 (đã nói rồi hơn nữa lại còn...), 「言った末に」 (sau bao vất vả/quá trình dài nói thì kết cục là...), 「言った上で」 (sau khi nói xong rồi mới làm bước tiếp theo).',
          options: [
            { key: '1', text: '{言|い}った{以上|いじょう}', noteVi: 'Đúng: Một khi đã tự tuyên bố nuôi chó thì phải có trách nhiệm.' },
            { key: '2', text: '{言|い}った{上|うえ}に', noteVi: 'Sai: Nghĩa là "hơn nữa / chồng chất thêm".' },
            { key: '3', text: '{言|い}った{末|すえ}に', noteVi: 'Sai: Dùng cho kết cục cuối cùng sau một quá trình dài gian nan.' },
            { key: '4', text: '{言|い}った{上|うえ}で', noteVi: 'Sai: Không có sắc thái ràng buộc nghĩa vụ như 「以上」.' },
          ],
        },
        {
          id: 'skb-r20-8',
          number: 8,
          prompt: '{足|あし}の{小指|こゆび}をぶつけて、(___){飛|と}び{上|あ}がった。',
          translationVi: 'Bị đập ngón út chân vào đồ vật, vì quá đau nên tôi nhảy dựng lên.',
          correctKey: '1',
          grammarPoint: 'あまりの + N（đau đớn/cảm xúc）+ に (vì quá đỗi ~ đến mức...)',
          explanationVi:
            'Mẫu chuẩn: 「あまりの + Danh từ + に」 = vì quá đỗi ~ nên đã có phản ứng ngoài tầm kiểm soát (nhảy dựng lên). Dạng đúng duy nhất về kết nối là 「あまりの痛さに」 (hoặc 「痛さのあまり」 — không có trong đáp án). Các đáp án 2, 3, 4 đều sai kết nối ngữ pháp.',
          options: [
            { key: '1', text: 'あまりの{痛|いた}さに', noteVi: 'Đúng: Cấu trúc chuẩn 「あまりの + N + に」.' },
            { key: '2', text: 'あまりに{痛|いた}さで', noteVi: 'Sai kết nối: Phải là 「あまりの痛さに」.' },
            { key: '3', text: '{痛|いた}いあまりで', noteVi: 'Sai kết nối: Tính từ い không đi trực tiếp với 「あまりで」.' },
            { key: '4', text: '{痛|いた}さあまりに', noteVi: 'Sai kết nối: Phải có trợ từ の (「痛さのあまり」).' },
          ],
        },
        {
          id: 'skb-r20-9',
          number: 9,
          prompt: 'この{天気|てんき}では、{今日|きょう}はハイキングには(___)。',
          translationVi: 'Với thời tiết như thế này thì hôm nay không thể đi leo núi dã ngoại được rồi.',
          correctKey: '2',
          grammarPoint: 'Phân biệt thể khả năng thông thường (行けない) vs ～得ない / ～かねる / ～がたい',
          explanationVi:
            'Do điều kiện khách quan bên ngoài (thời tiết xấu) khiến không thể đi leo núi → chỉ dùng thể khả năng phủ định bình thường 「行けない」! 「行き得ない」 (không thể nào xảy ra về mặt logic — văn cứng), 「行きかねる」 (khó lòng từ chối/làm vì ngại về tâm lý/xã hội), 「行きがたい」 (rất khó làm về mặt tâm lý/cảm xúc như 信じがたい, 許しがたい).',
          options: [
            { key: '1', text: '{行|い}き{得|え}ない', noteVi: 'Sai: Dùng cho khả năng xảy ra về mặt logic (vd: あり得ない).' },
            { key: '2', text: '{行|い}けない', noteVi: 'Đúng: Không thể đi được do hoàn cảnh khách quan (thời tiết xấu).' },
            { key: '3', text: '{行|い}きかねる', noteVi: 'Sai: Dùng khi khó làm vì lý do tế nhị/lịch sự trong giao tiếp.' },
            { key: '4', text: '{行|い}きがたい', noteVi: 'Sai: Chỉ sự khó khăn về mặt tâm lý (như khó tin, khó tha thứ), không dùng cho thời tiết.' },
          ],
        },
        {
          id: 'skb-r20-10',
          number: 10,
          prompt: '{山田|やまだ}さんとはだいぶ{前|まえ}に{一度|いちど}{駅|えき}で(___){会|あ}っていない。{元気|げんき}だろうか。',
          translationVi: 'Với anh Yamada, kể từ một lần lướt qua nhau ở nhà ga khá lâu trước đây thì tôi chẳng gặp lại nữa. Không biết anh ấy có khỏe không.',
          correctKey: '2',
          grammarPoint: 'Vた + きり (kể từ lần cuối làm ~ đó đến nay vẫn không...)',
          explanationVi:
            '「Vたきり〜ない」 diễn tả sau một hành động làm mốc cuối cùng (lướt qua nhau ở ga), suốt từ đó đến nay trạng thái "không gặp lại" cứ tiếp diễn. 「たまま」 nhấn mạnh giữ nguyên trạng thái kết quả của hành động đó (không hợp với 「すれちがう」), 「た限りで」 và 「た限り」 sai nghĩa.',
          options: [
            { key: '1', text: 'すれちがったまま', noteVi: 'Sai: 「たまま」 chỉ trạng thái vật lý giữ nguyên (như 電気をつけたまま).' },
            { key: '2', text: 'すれちがったきり', noteVi: 'Đúng: Kể từ lần lướt qua nhau ở ga đó đến nay vẫn chưa gặp lại.' },
            { key: '3', text: 'すれちがった{限|かぎ}りで', noteVi: 'Sai cấu trúc và nghĩa.' },
            { key: '4', text: 'すれちがった{限|かぎ}り', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'skb-r20-11',
          number: 11,
          prompt: '{明日|あした}は{大切|たいせつ}な{試験|しけん}の{日|ひ}なので、(___)。',
          translationVi: 'Vì ngày mai là ngày thi quan trọng nên tôi không thể nghỉ được.',
          correctKey: '1',
          grammarPoint: 'Vる + わけにはいかない (không thể làm ~ được về mặt đạo lý/trách nhiệm/tình huống)',
          explanationVi:
            '「休むわけにはいかない」 diễn tả dù có muốn nghỉ (hoặc mệt) cũng không thể nghỉ được vì hoàn cảnh/trách nhiệm quan trọng (kỳ thi). 「というわけがない」 là "không đời nào có chuyện", 「ことにはいかない」 sai cấu trúc, 「というものではない」 là "không phải cứ làm thế là được".',
          options: [
            { key: '1', text: '{休|やす}むわけにはいかない', noteVi: 'Đúng: Không thể nghỉ được vì ngày mai thi quan trọng.' },
            { key: '2', text: '{休|やす}むというわけがない', noteVi: 'Sai: Mang nghĩa phán đoán "không đời nào có chuyện nghỉ".' },
            { key: '3', text: '{休|やす}むことにはいかない', noteVi: 'Sai cấu trúc ngữ pháp.' },
            { key: '4', text: '{休|やす}むというものではない', noteVi: 'Sai sắc thái: Dùng để khuyên/bàn luận quy tắc chung.' },
          ],
        },
        {
          id: 'skb-r20-12',
          number: 12,
          prompt: '{長時間|ちょうじかん}いろいろと{話|はな}し{合|あ}ったあげく、(___)。',
          translationVi: 'Sau một thời gian dài bàn bạc đủ mọi thứ, rốt cuộc chẳng đi đến được kết luận nào cả.',
          correctKey: '3',
          grammarPoint: 'Vた + あげく（に）(rốt cuộc sau bao công sức/thời gian lại dẫn đến kết cục tệ/đáng thất vọng)',
          explanationVi:
            'Đặc trưng quan trọng nhất của 「～あげく」 là vế sau phải là một **kết quả tiêu cực, đáng thất vọng hoặc vô ích** (ở đây là 「結論は出なかった」 — không ra được kết luận nào). Loại 2 (tích cực), loại 1 (câu hỏi), loại 4 (kết thúc bình thường không mang sắc thái kết cục đáng tiếc).',
          options: [
            { key: '1', text: 'どんな{結論|けつろん}でしたか', noteVi: 'Sai: Không kết thúc bằng câu hỏi như vậy.' },
            { key: '2', text: 'いいことを{思|おも}いついた', noteVi: 'Sai: 「あげく」 đi với kết quả tiêu cực, không dùng cho kết quả tốt đẹp.' },
            { key: '3', text: '{結論|けつろん}は{出|で}なかった', noteVi: 'Đúng: Kết cục tiêu cực/vô ích sau thời gian dài thảo luận.' },
            { key: '4', text: '{会議|かいぎ}は{終|お}わった', noteVi: 'Sai: Quá trung tính, không nêu rõ kết cục tiêu cực tương xứng với 「あげく」.' },
          ],
        },
        {
          id: 'skb-r20-13',
          number: 13,
          prompt: '{上手|じょうず}に{説明|せつめい}ができなくてもしかたがないよ。まだ(___)。',
          translationVi: 'Nó không giải thích khéo được thì cũng đành chịu thôi mà. Tại nó vẫn còn là trẻ con mà.',
          correctKey: '4',
          grammarPoint: '～もの／もん（だもの）(tại vì ~ mà! — đưa ra lý do biện hộ thân mật trong văn nói)',
          explanationVi:
            'Trong văn nói thân mật (「～よ」), mẫu 「～んだもの」 (hoặc 「～だもの」) dùng để nêu lý do mang tính biện hộ/thông cảm: "tại nó vẫn còn là trẻ con mà". Các đáp án 1, 2, 3 đều sai cấu trúc hoặc sai nghĩa.',
          options: [
            { key: '1', text: '{子供|こども}のことなんだ', noteVi: 'Sai: Nghĩa là "là chuyện của trẻ con", không hợp văn cảnh biện hộ.' },
            { key: '2', text: '{子供|こども}のものなんだ', noteVi: 'Sai: Nghĩa là "là đồ vật của trẻ con".' },
            { key: '3', text: '{子供|こども}なんだこと', noteVi: 'Sai cấu trúc ngữ pháp.' },
            { key: '4', text: '{子供|こども}なんだもの', noteVi: 'Đúng: 「まだ子供なんだもの」 = tại nó vẫn còn là trẻ con mà!' },
          ],
        },
        {
          id: 'skb-r20-14',
          number: 14,
          prompt: 'ああ、{気|き}がついて{良|よ}かった。{危|あや}うく{降|お}りる{駅|えき}を(___)。',
          translationVi: 'Ôi, nhận ra kịp thật may quá. Suýt chút nữa thì tôi đã xuống nhầm ga rồi.',
          correctKey: '1',
          grammarPoint: '危うく + Vる + ところだった (suýt chút nữa thì đã ~ rồi, may mà không sao)',
          explanationVi:
            'Phó từ 「危うく」 (suýt nữa thì) luôn đi cặp với 「Vる（thể từ điển）+ ところだった」 để diễn tả một chuyện không hay suýt xảy ra nhưng may mắn tránh được ở phút chót. Chú ý PHẢI dùng thể từ điển 「間違えるところだった」, KHÔNG dùng thể quá khứ 「間違えたところだった」 (mang nghĩa "vừa mới làm nhầm xong").',
          options: [
            { key: '1', text: '{間違|まちが}えるところだった', noteVi: 'Đúng: 「危うく + Vる + ところだった」 = suýt nữa thì xuống nhầm ga.' },
            { key: '2', text: '{間違|まちが}えたところだった', noteVi: 'Sai thì: 「Vたところだった」 nghĩa là "vừa mới làm nhầm xong".' },
            { key: '3', text: '{間違|まちが}えるどころではなかった', noteVi: 'Sai nghĩa: 「どころではない」 nghĩa là "đang bận/căng thẳng không còn tâm trí đâu mà...".' },
            { key: '4', text: '{間違|まちが}えたどころではなかった', noteVi: 'Sai cả cấu trúc lẫn nghĩa.' },
          ],
        },
        {
          id: 'skb-r20-15',
          number: 15,
          prompt: '{辞書|じしょ}がなくてその{漢字|かんじ}が{正|ただ}しいかどうか(___)、うっかりそのままにしてしまいました。',
          translationVi: 'Vì không có từ điển nên không có cách nào kiểm tra xem chữ Hán đó có đúng không, thế là tôi lỡ để nguyên như vậy mất.',
          correctKey: '3',
          grammarPoint: 'Vますようがない (không có cách nào để ~) + もので (vì ~ nên — lý do phân trần/xin lỗi)',
          explanationVi:
            'Kết hợp 2 điểm ngữ pháp: ① 「確かめようがなかった」 (không có cách nào xác nhận được vì không có từ điển — hợp lý hơn 「確かめるようにしなかった」 nghĩa là cố tình không xác nhận); ② 「もので」 (nêu lý do mang sắc thái phân trần/xin lỗi khi kết thúc bằng 「～てしまいました」; loại 「ところ」 vì 「Vたところ」 dùng cho kết quả tìm ra được sau khi thử).',
          options: [
            { key: '1', text: '{確|たし}かめようがなかったところ', noteVi: 'Sai: 「ところ」 không dùng để nối nguyên nhân phân trần.' },
            { key: '2', text: '{確|たし}かめるようにしなかったところ', noteVi: 'Sai cả nghĩa lẫn từ nối 「ところ」.' },
            { key: '3', text: '{確|たし}かめようがなかったもので', noteVi: 'Đúng: Không có cách nào kiểm tra (ようがない) + lý do phân trần (もので).' },
            { key: '4', text: '{確|たし}かめるようにしなかったもので', noteVi: 'Sai nghĩa: "cố gắng không kiểm tra" mâu thuẫn với lý do "không có từ điển".' },
          ],
        },
      ],
    },
  ],
};
