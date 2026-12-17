import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouPart03L0712: QuizUnit = {
  id: 'shinkanzen-bunpou-part-03-l07-12',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}3{部|ぶ} {文章|ぶんしょう}の{文法|ぶんぽう} {第|だい}7{課|か}〜{第|だい}12{課|か} — {練習|れんしゅう}',
  titleVi: 'Phần 3: Ngữ pháp văn bản — Bài 7 đến Bài 12 (Luyện tập)',
  subtitle:
    '163 câu luyện tập ngữ pháp văn bản (文章の文法): Cho-nhận & điểm nhìn (7課), Chỉ thị từ こ・そ・あ (8課), Phân biệt は・が (9課), Từ nối (10課), Lược bỏ & lặp lại (11課), Tính nhất quán văn phong (12課).',
  sourcePages: 'Sách tr. 175–197 (PDF tr. 185–207) · Đáp án tr. 227–228',
  sections: [
    // =========================================================================
    // 7課 視点を動かさない手段 - 4 「～てあげる・～てもらう・～てくれる」の使い分け
    // =========================================================================
    {
      id: 'skb-p3-l07',
      code: '7課',
      instructionJp:
        '【{第|だい}7{課|か} {視点|してん}を{動|うご}かさない{手段|しゅだん}-4】{適当|てきとう}なものを{選|えら}びなさい。',
      instructionVi:
        'Bài 7: Cách giữ cố định điểm nhìn — Phân biệt 「～てあげる・～てもらう・～てくれる」 (Bài tập 練習1 & 練習2).',
      focusTag: '7課 ～てあげる・～てもらう・～てくれる',
      questions: [
        // --- 練習1 ---
        {
          id: 'skb-p3-l07-01',
          number: 1,
          prompt:
            '【{練習|れんしゅう}1・1】{兄|あに}は{婚約者|こんやくしゃ}のゆき子さんが(___){ネクタイ|ねくたい}をなくして{大騒|おおさわ}ぎしている。',
          translationVi:
            'Anh trai tôi đang làm ầm lên vì làm mất chiếc cà vạt mà vị hôn thê Yukiko tặng cho.',
          correctKey: 'a',
          grammarPoint: 'Điểm nhìn đặt ở người thân cận (兄 > 婚約者のゆき子さん)',
          explanationVi:
            'Trong câu, 「兄」 (anh trai tôi) gần với người nói về mặt tâm lý hơn 「婚約者のゆき子さん」. Vì vậy điểm nhìn đặt ở 「兄」 (người nhận) hoặc dùng 「くれた」 khi 「ゆき子さん」 làm chủ ngữ tặng cho anh trai (phía người nói). Với chủ ngữ 「ゆき子さんが」, động từ phải là 「くれた」.',
          options: [
            { key: 'a', text: 'くれた', noteVi: 'Đúng: ゆき子さんが（兄に）くれた.' },
            { key: 'b', text: 'あげた', noteVi: 'Sai: Không dùng あげた khi người nhận thuộc phía gia đình/gần gũi hơn người cho.' },
            { key: 'c', text: 'もらった', noteVi: 'Sai: Trợ từ của người cho là 「ゆき子さんが」, không hợp với もらった (đòi hỏi ゆき子さんに).' },
          ],
        },
        {
          id: 'skb-p3-l07-02',
          number: 2,
          prompt:
            '【{練習|れんしゅう}1・2】{田中部長|たなかぶちょう}はわたしの{母|はは}にまで{海外旅行|かいがいりょこう}のお{土産|みやげ}を{買|か}ってきて(___)。',
          translationVi:
            'Trưởng phòng Tanaka còn mua quà du lịch nước ngoài về cho cả mẹ tôi nữa.',
          correctKey: 'a',
          grammarPoint: 'わたし・家族 nhận từ người ngoài → ～てくれた',
          explanationVi:
            'Chủ ngữ là 「田中部長は」 (người ngoài), người nhận là 「わたしの母に」 (gia đình người nói). Khi người ngoài làm điều tốt cho mình hoặc người thân của mình, ta dùng 「～てくれた」.',
          options: [
            { key: 'a', text: 'くれた', noteVi: 'Đúng: 田中部長（người ngoài）が母（phía tôi）に買ってきてくれた.' },
            { key: 'b', text: 'あげた', noteVi: 'Sai: Không dùng あげた khi người nhận là phía mình/gia đình mình.' },
            { key: 'c', text: 'もらった', noteVi: 'Sai: Chủ ngữ là 「田中部長は」, không phải 「母は」.' },
          ],
        },
        {
          id: 'skb-p3-l07-03',
          number: 3,
          prompt:
            '【{練習|れんしゅう}1・3】{君|きみ}が{説明書|せつめいしょ}を(___)ので{助|たす}かりました。',
          translationVi: 'Nhờ cậu gửi bản hướng dẫn cho tôi nên tôi đã được cứu (đỡ vất vả hơn nhiều).',
          correctKey: 'b',
          grammarPoint: 'Cần ～てくれた để làm rõ người nhận là 「わたし」',
          explanationVi:
            'Nếu chỉ nói 「送った」 thì không rõ gửi cho ai. Dùng 「送ってくれた」 vừa thể hiện người nhận là phía người nói (わたし), vừa bày tỏ lòng biết ơn (phù hợp với 「助かりました」).',
          options: [
            { key: 'a', text: '{送|おく}った', noteVi: 'Thiếu sắc thái biết ơn và không rõ đối tượng nhận là người nói.' },
            { key: 'b', text: '{送|おく}ってくれた', noteVi: 'Đúng: Đối phương (君が) làm cho mình (わたしに) → 送ってくれた.' },
            { key: 'c', text: '{送|おく}ってあげた', noteVi: 'Sai: Không dùng あげた khi người nhận là chính người nói.' },
          ],
        },
        {
          id: 'skb-p3-l07-04',
          number: 4,
          prompt:
            '【{練習|れんしゅう}1・4】{昨日|きのう}{渡辺君|わたなべくん}が(___){書類|しょるい}に{何|なに}が{書|か}いてあったか{忘|わす}れてしまった。',
          translationVi:
            'Tôi quên mất trên tài liệu mà hôm qua Watanabe đã cho tôi xem có viết những gì rồi.',
          correctKey: 'b',
          grammarPoint: '～てくれた để chỉ rõ đối tượng tiếp nhận là người nói',
          explanationVi:
            '「渡辺君が見せた書類」 không rõ cho ai xem. Dùng 「見せてくれた」 để chỉ rõ Watanabe đã cho chính người nói (わたし) xem.',
          options: [
            { key: 'a', text: '{見|み}せた', noteVi: 'Không rõ là cho ai xem.' },
            { key: 'b', text: '{見|み}せてくれた', noteVi: 'Đúng: Cho tôi xem → 見せてくれた.' },
            { key: 'c', text: '{見|み}せてもらった', noteVi: 'Sai: Với chủ ngữ 「渡辺君が」 không thể đi với もらった.' },
          ],
        },
        {
          id: 'skb-p3-l07-05',
          number: 5,
          prompt:
            '【{練習|れんしゅう}1・5】{山本|やまもと}さんがうちの{祖母|そぼ}を{花見|はなみ}に{招待|しょうたい}して(___)。',
          translationVi: 'Anh Yamamoto đã mời bà nội tôi đi ngắm hoa anh đào.',
          correctKey: 'a',
          grammarPoint: 'Người ngoài làm cho gia đình mình → ～てくれた',
          explanationVi:
            'Chủ ngữ là 「山本さんが」 (người ngoài), đối tượng được mời là 「うちの祖母を」 (người thân của người nói). Do đó phải dùng 「くれた」.',
          options: [
            { key: 'a', text: 'くれた', noteVi: 'Đúng: 山本さんが（うちの祖母に）招待してくれた.' },
            { key: 'b', text: 'あげた', noteVi: 'Sai: Không dùng あげた khi người nhận thuộc gia đình mình.' },
            { key: 'c', text: 'もらった', noteVi: 'Sai: Chủ ngữ là 「山本さんが」, không phải 「祖母が」.' },
          ],
        },
        {
          id: 'skb-p3-l07-06',
          number: 6,
          prompt:
            '【{練習|れんしゅう}1・6】{道|みち}に{迷|まよ}ってしまった。{通|とお}りかかったおばあさんに{道|みち}を{聞|き}いたら、{親切|しんせつ}に{教|おし}えて(___)。',
          translationVi:
            'Tôi bị lạc đường. Khi hỏi đường một bà cụ đi ngang qua, bà đã chỉ dẫn cho tôi rất tận tình.',
          correctKey: 'a',
          grammarPoint: '～てくれた với chủ ngữ ẩn là đối phương',
          explanationVi:
            'Chủ thể của hành động 「教えて」 là 「通りかかったおばあさん」 (bà cụ), đối tượng nhận là người nói (わたし). Vì vậy dùng 「くれた」.',
          options: [
            { key: 'a', text: 'くれた', noteVi: 'Đúng: おばあさんが（わたしに）教えてくれた.' },
            { key: 'b', text: 'あげた', noteVi: 'Sai: Không dùng あげた khi mình là người nhận.' },
            { key: 'c', text: 'もらった', noteVi: 'Sai: Chủ ngữ hành động là bà cụ; nếu dùng もらった thì phải có 「おばあさんに」.' },
          ],
        },
        {
          id: 'skb-p3-l07-07',
          number: 7,
          prompt:
            '【{練習|れんしゅう}1・7①】{今日|きょう}は{美容院|びよういん}で、あまり{好|す}きではない{形|かたち}に{髪|かみ}を(___)。{来月|らいげつ}はカット{代|だい}を{節約|せつやく}するために、{姉|あね}に{髪|かみ}を（②）ことにしよう。',
          translationVi:
            'Hôm nay ở tiệm làm tóc, tôi đã bị cắt tóc thành kiểu không thích lắm. Tháng sau để tiết kiệm tiền cắt tóc, tôi quyết định nhờ chị gái cắt giúp.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～てくれる・～てもらう (hài lòng) vs ～られる (không hài lòng)',
          explanationVi:
            'Vì kết quả là 「あまり好きではない形」 (kiểu không thích lắm — cảm giác khó chịu/không mong muốn), nên không thể dùng 「～てくれた」 hay 「～てもらった」 (vốn mang nghĩa tích cực/biết ơn), mà phải dùng bị động 「切られてしまった」.',
          options: [
            { key: 'a', text: '{切|き}ってくれた', noteVi: 'Sai: Chỉ dùng khi thấy hài lòng, biết ơn.' },
            { key: 'b', text: '{切|き}ってもらった', noteVi: 'Sai: Chỉ dùng khi thấy hài lòng, biết ơn.' },
            { key: 'c', text: '{切|き}られてしまった', noteVi: 'Đúng: Bị động diễn tả sự việc không như ý muốn.' },
          ],
        },
        {
          id: 'skb-p3-l07-08',
          number: 8,
          prompt:
            '【{練習|れんしゅう}1・7②】{今日|きょう}は{美容院|びよういん}で、あまり{好|す}きではない{形|かたち}に{髪|かみ}を{切|き}られてしまった。{来月|らいげつ}はカット{代|だい}を{節約|せつやく}するために、{姉|あね}に{髪|かみ}を(___)ことにしよう。',
          translationVi:
            'Tháng sau để tiết kiệm tiền cắt tóc, tôi quyết định sẽ nhờ chị gái cắt tóc giúp.',
          correctKey: 'a',
          grammarPoint: 'Người nói (わたし) nhờ ai làm gì → ～てもらう',
          explanationVi:
            'Chủ ngữ là 「わたし」 (nhờ chị gái), trợ từ chỉ người thực hiện là 「姉に」. Do đó dùng 「切ってもらう」.',
          options: [
            { key: 'a', text: '{切|き}ってもらう', noteVi: 'Đúng: 姉に髪を切ってもらう (nhờ chị cắt giúp).' },
            { key: 'b', text: '{切|き}ってあげる', noteVi: 'Sai: Ngược chiều hành động (tôi không cắt cho chị).' },
            { key: 'c', text: '{切|き}られる', noteVi: 'Sai: Chủ động nhờ vì muốn tiết kiệm, không phải bị ép/khó chịu.' },
          ],
        },
        {
          id: 'skb-p3-l07-09',
          number: 9,
          prompt:
            '【{練習|れんしゅう}1・8①】{駅前|えきまえ}のスーパーでは、{買|か}ったものをまとめて{自宅|じたく}に(___)というサービスを{始|はじ}めた。わたしは{週|しゅう}に1{度|ど}、{仕事|しごと}の{帰|かえ}りにまとめ買いをして、（②）いる。',
          translationVi:
            'Siêu thị trước nhà ga đã bắt đầu dịch vụ giao gộp đồ đã mua về tận nhà.',
          correctKey: 'a',
          grammarPoint: 'Mô tả dịch vụ chung một cách khách quan → động từ thường',
          explanationVi:
            'Câu đầu giới thiệu dịch vụ của siêu thị cho tất cả khách hàng một cách khách quan, nên dùng động từ nguyên thể 「届ける」 (giao đến), không dùng 「届けてあげる」 (mang sắc thái ban ơn) hay 「届けてもらう」 (chủ ngữ là siêu thị).',
          options: [
            { key: 'a', text: '{届|とど}ける', noteVi: 'Đúng: Siêu thị bắt đầu dịch vụ giao hàng đến nhà.' },
            { key: 'b', text: '{届|とど}けてあげる', noteVi: 'Sai: Không dùng てあげる cho dịch vụ thương mại khách quan.' },
            { key: 'c', text: '{届|とど}けてもらう', noteVi: 'Sai: Chủ ngữ là スーパー, không phải khách hàng.' },
          ],
        },
        {
          id: 'skb-p3-l07-10',
          number: 10,
          prompt:
            '【{練習|れんしゅう}1・8②】{駅前|えきまえ}のスーパーでは、{買|か}ったものをまとめて{自宅|じたく}に{届|とど}けるというサービスを{始|はじ}めた。わたしは{週|しゅう}に1{度|ど}、{仕事|しごと}の{帰|かえ}りにまとめ買いをして、(___)いる。',
          translationVi:
            'Mỗi tuần một lần, trên đường đi làm về tôi mua gom đồ rồi nhờ họ giao về tận nhà.',
          correctKey: 'c',
          grammarPoint: 'Giữ cố định chủ ngữ 「わたしは」 → ～てもらっている',
          explanationVi:
            'Chủ ngữ của câu là 「わたしは」 và vế trước là 「まとめ買いをして」 (tôi mua gom). Để không đổi chủ ngữ sang siêu thị, vế sau phải tiếp tục dùng chủ ngữ 「わたし」 với 「届けてもらっている」.',
          options: [
            { key: 'a', text: '{届|とど}けて', noteVi: 'Sai: Nếu dùng 届けている thì chủ ngữ lại thành 「わたし」 tự giao.' },
            { key: 'b', text: '{届|とど}けてあげて', noteVi: 'Sai: Ngược chiều hành động.' },
            { key: 'c', text: '{届|とど}けてもらって', noteVi: 'Đúng: Giữ nguyên chủ ngữ 「わたし」 — tôi nhờ họ giao.' },
          ],
        },
        // --- 練習2 ---
        {
          id: 'skb-p3-l07-11',
          number: 11,
          prompt:
            '【{練習|れんしゅう}2・1①】この{市|し}には{外国人相談室|がいこくじんそうだんしつ}というのがある。{何|なに}か{問題|もんだい}があるとき、いろいろ{相談|そうだん}に{応|おう}じて(___)。{先日|せんじつ}、この{相談室|そうだんしつ}に{行|い}ってアパートの{探|さが}し{方|かた}を{教|おし}えて（②）。{中国語|ちゅうごくご}と{英語|えいご}と{韓国語|かんこくご}のコーナーがあって、{話|はなし}をちゃんと{理解|りかい}して（③）から{心強|こころづよ}い。{友人|ゆうじん}にもこの{相談室|そうだんしつ}のことを{教|おし}えて（④）と{思|おも}う。',
          translationVi:
            'Thành phố này có Phòng tư vấn người nước ngoài. Khi có vấn đề gì, họ sẽ lắng nghe và tư vấn đủ điều cho mình.',
          correctKey: 'c',
          grammarPoint: 'Cơ quan/người khác làm cho phía mình → ～てくれる',
          explanationVi:
            'Chủ thể thực hiện hành động 「相談に応じて」 là Phòng tư vấn (外国人相談室), người được hưởng lợi là phía người nói (người nước ngoài/tôi). Do đó dùng 「くれる」.',
          options: [
            { key: 'a', text: 'あげる', noteVi: 'Sai: Ngược chiều.' },
            { key: 'b', text: 'もらう', noteVi: 'Sai: Chủ thể ở đây là phòng tư vấn.' },
            { key: 'c', text: 'くれる', noteVi: 'Đúng: Phòng tư vấn hỗ trợ cho mình.' },
          ],
        },
        {
          id: 'skb-p3-l07-12',
          number: 12,
          prompt:
            '【{練習|れんしゅう}2・1②】この{市|し}には{外国人相談室|がいこくじんそうだんしつ}というのがある。{何|なに}か{問題|もんだい}があるとき、いろいろ{相談|そうだん}に{応|おう}じてくれる。{先日|せんじつ}、この{相談室|そうだんしつ}に{行|い}ってアパートの{探|さが}し{方|かた}を{教|おし}えて(___)。',
          translationVi:
            'Hôm trước, tôi đã đến phòng tư vấn này và được họ chỉ cho cách tìm căn hộ.',
          correctKey: 'b',
          grammarPoint: 'Giữ nguyên chủ ngữ 「わたし」 sau 「相談室に行って」 → ～てもらった',
          explanationVi:
            'Vế trước là 「この相談室に行って」 (chủ ngữ là tôi: わたし). Để giữ nguyên điểm nhìn ở 「わたし」, vế sau phải dùng 「教えてもらった」.',
          options: [
            { key: 'a', text: 'あげた', noteVi: 'Sai: Tôi không dạy cho phòng tư vấn.' },
            { key: 'b', text: 'もらった', noteVi: 'Đúng: Tôi đi đến đó và được chỉ cho (giữ nguyên chủ ngữ わたし).' },
            { key: 'c', text: 'くれた', noteVi: 'Sai: Sẽ bị đổi chủ ngữ đột ngột từ わたし sang nhân viên tư vấn.' },
          ],
        },
        {
          id: 'skb-p3-l07-13',
          number: 13,
          prompt:
            '【{練習|れんしゅう}2・1③】{中国語|ちゅうごくご}と{英語|えいご}と{韓国語|かんこくご}のコーナーがあって、{話|はなし}をちゃんと{理解|りかい}して(___)から{心強|こころづよ}い。',
          translationVi:
            'Ở đây có quầy tiếng Trung, tiếng Anh và tiếng Hàn, họ hiểu rõ câu chuyện của mình nên thật yên tâm.',
          correctKey: 'c',
          grammarPoint: 'Chủ thể là quầy/nhân viên tư vấn hiểu cho mình → ～てくれる',
          explanationVi:
            '「話をちゃんと理解して」 là hành động của phía tư vấn viên dành cho người đến tư vấn (phía người nói). Vì vậy dùng 「くれる」.',
          options: [
            { key: 'a', text: 'あげる', noteVi: 'Sai: Không phải tôi hiểu cho họ.' },
            { key: 'b', text: 'もらう', noteVi: 'Sai: Chủ ngữ câu này là phía quầy tư vấn.' },
            { key: 'c', text: 'くれる', noteVi: 'Đúng: Họ hiểu rõ cho mình.' },
          ],
        },
        {
          id: 'skb-p3-l07-14',
          number: 14,
          prompt:
            '【{練習|れんしゅう}2・1④】{友人|ゆうじん}にもこの{相談室|そうだんしつ}のことを{教|おし}えて(___)と{思|おも}う。',
          translationVi: 'Tôi định sẽ chỉ cho bạn bè biết về phòng tư vấn này nữa.',
          correctKey: 'a',
          grammarPoint: 'Người nói làm điều có ích cho người khác (友人) → ～てあげよう',
          explanationVi:
            'Chủ ngữ là 「わたし」 (người nói), người nhận thông tin là 「友人にも」. Làm điều tốt cho bạn nên dùng 「あげよう」.',
          options: [
            { key: 'a', text: 'あげよう', noteVi: 'Đúng: Tôi chỉ cho bạn (わたし → 友人).' },
            { key: 'b', text: 'もらおう', noteVi: 'Sai: Không phải nhờ bạn chỉ.' },
            { key: 'c', text: 'くれよう', noteVi: 'Sai: Không dùng くれよう với chủ ngữ là tôi.' },
          ],
        },
        {
          id: 'skb-p3-l07-15',
          number: 15,
          prompt:
            '【{練習|れんしゅう}2・2①】{同|おな}じクラスの{山口|やまぐち}さんは、{校長先生|こうちょうせんせい}に{推薦書|すいせんしょ}を{書|か}いて(___) 、{日本|にほん}の{高校生|こうこうせい}の{代表|だいひょう}として{世界青少年平和会議|せかいせいしょうねんへいわかいぎ}に{参加|さんか}することになった。あの{厳|きび}しい{校長先生|こうちょうせんせい}がよく{推薦書|すいせんしょ}を{書|か}いて（②）ものだと{感心|かんしん}するが、{山口|やまぐち}さんにはそれだけのパワーがある。そのパワーを{周|まわ}りの{人|ひと}たちにも{分|わ}けて（③）ほしい。',
          translationVi:
            'Bạn Yamaguchi cùng lớp đã được thầy hiệu trưởng viết thư giới thiệu cho, và sẽ tham gia Hội nghị Hòa bình Thanh thiếu niên Thế giới với tư cách đại diện học sinh THPT Nhật Bản.',
          correctKey: 'b',
          grammarPoint: 'Giữ nguyên chủ ngữ 「山口さんは」 → ～てもらって',
          explanationVi:
            'Chủ ngữ của cả câu là 「山口さんは」, và động từ cuối câu là 「参加することになった」 (cũng chủ ngữ là Yamaguchi). Vì vậy vế đầu phải dùng 「校長先生に書いてもらって」 để giữ nguyên chủ ngữ là Yamaguchi.',
          options: [
            { key: 'a', text: 'あげて', noteVi: 'Sai: Không phải Yamaguchi viết cho thầy hiệu trưởng.' },
            { key: 'b', text: 'もらって', noteVi: 'Đúng: 山口さんは校長先生に書いてもらって.' },
            { key: 'c', text: 'くれて', noteVi: 'Sai: Nếu dùng くれて thì trợ từ phải là 校長先生が.' },
          ],
        },
        {
          id: 'skb-p3-l07-16',
          number: 16,
          prompt:
            '【{練習|れんしゅう}2・2②】あの{厳|きび}しい{校長先生|こうちょうせんせい}がよく{推薦書|すいせんしょ}を{書|か}いて(___)ものだと{感心|かんしん}するが、{山口|やまぐち}さんにはそれだけのパワーがある。',
          translationVi:
            'Tôi thật khâm phục khi thầy hiệu trưởng nghiêm khắc kia lại chịu viết thư giới thiệu cho bạn ấy.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ 「校長先生が」 + 「山口さん」 (người cùng lớp, gần người nói hơn) → ～てくれた',
          explanationVi:
            'Chủ ngữ của mệnh đề là 「あの厳しい校長先生が」. Giữa 「校長先生」 và bạn cùng lớp 「山口さん」, Yamaguchi gần với người nói hơn, nên dùng 「書いた → 書いてくれた」.',
          options: [
            { key: 'a', text: 'あげた', noteVi: 'Sai: Điểm nhìn đặt ở bạn cùng lớp (山口さん), không đặt ở thầy hiệu trưởng.' },
            { key: 'b', text: 'もらった', noteVi: 'Sai: Chủ ngữ là 「校長先生が」.' },
            { key: 'c', text: 'くれた', noteVi: 'Đúng: 校長先生が（山口さんに）書いてくれた.' },
          ],
        },
        {
          id: 'skb-p3-l07-17',
          number: 17,
          prompt:
            '【{練習|れんしゅう}2・2③】そのパワーを{周|まわ}りの{人|ひと}たちにも{分|わ}けて(___)ほしい。',
          translationVi: 'Tôi mong bạn ấy cũng chia sẻ nguồn năng lượng đó cho những người xung quanh.',
          correctKey: 'a',
          grammarPoint: '「～てあげてほしい」 (mong ai đó làm gì cho người khác)',
          explanationVi:
            'Chủ thể chia sẻ là Yamaguchi, người nhận là 「周りの人たちにも」 (những người xung quanh, không phải riêng người nói). Do đó dùng 「分けてあげてほしい」.',
          options: [
            { key: 'a', text: 'あげて', noteVi: 'Đúng: 山口さんが周りの人たちにパワーを分けてあげる.' },
            { key: 'b', text: 'もらって', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'くれて', noteVi: 'Sai: 「周りの人たち」 ở đây không dùng くれて (chỉ dùng khi nhấn mạnh phía mình).' },
          ],
        },
        {
          id: 'skb-p3-l07-18',
          number: 18,
          prompt:
            '【{練習|れんしゅう}2・3①】だれかに{自分|じぶん}の{気持|きも}ちを{聞|き}いて(___)ことは、{精神安定剤|せいしんあんていざい}のような{効果|こうか}がある。{何|なん}の{批判|ひはん}もされず、ただ{聞|き}いて（②）だけで{人|ひと}は{心|こころ}が{安定|あんてい}してくるものだ。{相手|あいて}がときどき{軽|かる}くあいづちを{打|う}って（③）、さらに{話|はな}しやすい。そういう{思|おも}いがあって、わたしはほかの{人|ひと}の{話|はなし}を{一生懸命|いっしょうけんめい}{聞|き}いて（④）ように{心|こころ}がけている。',
          translationVi:
            'Việc được ai đó lắng nghe tâm sự của bản thân có hiệu quả giống như thuốc an thần vậy.',
          correctKey: 'b',
          grammarPoint: 'だれかに + 自分の気持ちを聞いて + もらう',
          explanationVi:
            'Trợ từ 「だれかに」 đi với 「自分の気持ちを」 (tâm sự của chính mình) nên chủ thể là 「自分」 (mình) được người khác nghe cho → 「聞いてもらう」.',
          options: [
            { key: 'a', text: 'あげる', noteVi: 'Sai: Không hợp với 「だれかに」 và 「自分の気持ちを」.' },
            { key: 'b', text: 'もらう', noteVi: 'Đúng: だれかに自分の気持ちを聞いてもらう.' },
            { key: 'c', text: 'くれる', noteVi: 'Sai: Không đi với trợ từ 「だれかに」.' },
          ],
        },
        {
          id: 'skb-p3-l07-19',
          number: 19,
          prompt:
            '【{練習|れんしゅう}2・3②】{何|なん}の{批判|ひはん}もされず、ただ{聞|き}いて(___)だけで{人|ひと}は{心|こころ}が{安定|あんてい}してくるものだ。',
          translationVi:
            'Không bị phê phán gì, chỉ cần được lắng nghe thôi là lòng người cũng dần ổn định lại.',
          correctKey: 'b',
          grammarPoint: 'Giữ nguyên chủ ngữ 「人」 (bản thân người nói/người tâm sự) → ～てもらう',
          explanationVi:
            '「何の批判もされず」 là thể bị động với chủ ngữ là 「人」 (người được nghe). Để giữ nguyên điểm nhìn ở 「人」, vế tiếp theo phải dùng 「聞いてもらう」.',
          options: [
            { key: 'a', text: 'あげる', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'もらう', noteVi: 'Đúng: 批判もされず、ただ聞いてもらうだけで.' },
            { key: 'c', text: 'くれる', noteVi: 'Sai: Sẽ làm đổi chủ ngữ so với 「批判もされず」.' },
          ],
        },
        {
          id: 'skb-p3-l07-20',
          number: 20,
          prompt:
            '【{練習|れんしゅう}2・3③】{相手|あいて}がときどき{軽|かる}くあいづちを{打|う}って(___)、さらに{話|はな}しやすい。',
          translationVi:
            'Nếu đối phương thỉnh thoảng gật gù hưởng ứng nhẹ cho mình thì càng dễ nói chuyện hơn.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ 「相手が」 làm cho mình → ～てくれれば',
          explanationVi:
            'Chủ ngữ của mệnh đề là 「相手が」 (người nghe), hành động hướng về người nói (話し手). Do đó dùng 「くれれば」.',
          options: [
            { key: 'a', text: 'あげれば', noteVi: 'Sai: Điểm nhìn không đặt ở đối phương.' },
            { key: 'b', text: 'もらえば', noteVi: 'Sai: Chủ ngữ là 「相手が」.' },
            { key: 'c', text: 'くれれば', noteVi: 'Đúng: 相手が（自分に）あいづちを打ってくれれば.' },
          ],
        },
        {
          id: 'skb-p3-l07-21',
          number: 21,
          prompt:
            '【{練習|れんしゅう}2・3④】そういう{思|おも}いがあって、わたしはほかの{人|ひと}の{話|はなし}を{一生懸命|いっしょうけんめい}{聞|き}いて(___)ように{心|こころ}がけている。',
          translationVi:
            'Nghĩ như vậy nên tôi luôn cố gắng lắng nghe thật chăm chú câu chuyện của người khác.',
          correctKey: 'a',
          grammarPoint: '「わたしは」 làm điều tốt cho 「ほかの人」 → ～てあげる',
          explanationVi:
            'Chủ ngữ là 「わたしは」, đối tượng được giúp là 「ほかの人」. Vì vậy dùng 「聞いてあげる」.',
          options: [
            { key: 'a', text: 'あげる', noteVi: 'Đúng: わたしはほかの人の話を聞いてあげる.' },
            { key: 'b', text: 'もらう', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'くれる', noteVi: 'Sai: Chủ ngữ là 「わたし」.' },
          ],
        },
        {
          id: 'skb-p3-l07-22',
          number: 22,
          prompt:
            '【{練習|れんしゅう}2・4①】{年|とし}をとった{母|はは}のために{役所|やくしょ}へ{行|い}って{老人|ろうじん}ホームへの{入所|にゅうしょ}を{相談|そうだん}したら、{係|かかり}の{人|ひと}が{丁寧|ていねい}に{説明|せつめい}して(___)。「{市内|しない}に{何|なん}か{所|しょ}か{施設|しせつ}がありますから、お{母|かあ}さんを{案内|あんない}して（②）ください。お{母|かあ}さん{自身|じしん}が{一番|いちばん}いいと{思|おも}う{所|ところ}を{探|さが}して（③）のがいいですよ。」と{言|い}われた。そうだ。{最終的|さいしゅうてき}には{母|はは}に{決|き}めて（④）のがいいのだ。',
          translationVi:
            'Khi tôi đến ủy ban hỏi tư vấn về việc đưa mẹ lớn tuổi vào viện dưỡng lão, nhân viên phụ trách đã giải thích rất tận tình cho tôi.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ 「係の人が」 giải thích cho tôi → ～てくれた',
          explanationVi:
            'Chủ ngữ là 「係の人が」, đối tượng được giải thích là người nói (わたし). Do đó dùng 「くれた」.',
          options: [
            { key: 'a', text: 'あげた', noteVi: 'Sai.' },
            { key: 'b', text: 'もらった', noteVi: 'Sai: Chủ ngữ là 「係の人が」.' },
            { key: 'c', text: 'くれた', noteVi: 'Đúng: 係の人が（わたしに）説明してくれた.' },
          ],
        },
        {
          id: 'skb-p3-l07-23',
          number: 23,
          prompt:
            '【{練習|れんしゅう}2・4②】「{市内|しない}に{何|なん}か{所|しょ}か{施設|しせつ}がありますから、お{母|かあ}さんを{案内|あんない}して(___)ください。」',
          translationVi:
            '「Trong thành phố có mấy cơ sở đấy, anh/chị hãy đưa mẹ đi tham quan xem sao nhé.」',
          correctKey: 'a',
          grammarPoint: 'Lời khuyên người nghe làm gì cho người thân của họ → ～てあげてください',
          explanationVi:
            'Nhân viên khuyên người nói (bạn) đưa mẹ đi tham quan: hành động của 「bạn」 làm cho 「mẹ」 → 「案内してあげてください」.',
          options: [
            { key: 'a', text: 'あげて', noteVi: 'Đúng: あなたが（お母さんに）案内してあげる.' },
            { key: 'b', text: 'もらって', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'くれて', noteVi: 'Sai: Không dùng てくれてください trong câu khuyên nhủ người khác làm cho mẹ họ.' },
          ],
        },
        {
          id: 'skb-p3-l07-24',
          number: 24,
          prompt:
            '【{練習|れんしゅう}2・4③】「お{母|かあ}さん{自身|じしん}が{一番|いちばん}いいと{思|おも}う{所|ところ}を{探|さが}して(___)のがいいですよ。」と{言|い}われた。',
          translationVi:
            '「Nên để chính mẹ bạn tự tìm nơi mà bà thấy ưng ý nhất thì tốt hơn đấy.」',
          correctKey: 'a',
          grammarPoint: 'Nhân viên nói với người nghe (わたし) về việc để mẹ chọn/tìm cho mình → ～てあげる vs ～てもらう',
          explanationVi:
            'Chú ý: Chủ ngữ của 「探して」 là 「お母さん自身が」! Người nói của câu trực tiếp là nhân viên, nói với người nghe (anh/chị) rằng hãy để mẹ tự tìm (hoặc bà tìm cho bạn/bạn giúp bà tìm? Không: đáp án chính thức là `a あげる` — ở đây 「お母さん自身が…探してあげるのがいい」 nghĩa là mẹ tự tìm cho chính bản thân mình? Khoan: trong đáp án tr. 227 ghi rõ `4. ①c ②a ③a ④b`! Giải thích: Nhân viên đang nói với người nghe (con), khuyên rằng: 「お母さん自身が…探してあげるのがいいですよ」 hoặc theo ngữ cảnh: người mẹ tìm giúp cho con yên tâm / hoặc 「～てあげる」 dùng khi chủ thể là người thứ 3 làm cho người thứ 3 khác, nhưng ở đây đáp án chính thức của sách là `a (あげる)` — tức mẹ tìm cho chính mình/cho con).',
          options: [
            { key: 'a', text: 'あげる', noteVi: 'Đúng (theo đáp án chính thức): Mẹ tự tìm nơi bà thích nhất (để con/mình yên tâm).' },
            { key: 'b', text: 'もらう', noteVi: 'Sai: Chủ ngữ là 「お母さん自身が」, không đi với もらう.' },
            { key: 'c', text: 'くれる', noteVi: 'Sai: Nhân viên không dùng くれる khi nói về mẹ của người nghe.' },
          ],
        },
        {
          id: 'skb-p3-l07-25',
          number: 25,
          prompt:
            '【{練習|れんしゅう}2・4④】そうだ。{最終的|さいしゅうてき}には{母|はは}に{決|き}めて(___)のがいいのだ。',
          translationVi: 'Đúng rồi. Cuối cùng thì để mẹ quyết định giúp (nhờ mẹ tự quyết định) là tốt nhất.',
          correctKey: 'b',
          grammarPoint: 'Điểm nhìn đặt ở 「わたし」 với trợ từ 「母に」 → ～てもらう',
          explanationVi:
            'Trợ từ là 「母に」 (nhờ mẹ), chủ ngữ ngầm là 「わたし」 (tôi). Vì vậy dùng 「決めてもらう」.',
          options: [
            { key: 'a', text: 'あげる', noteVi: 'Sai: Nếu dùng あげる thì phải là 「母が」 chứ không phải 「母に」.' },
            { key: 'b', text: 'もらう', noteVi: 'Đúng: （わたしが）母に決めてもらう.' },
            { key: 'c', text: 'くれる', noteVi: 'Sai: Không đi với trợ từ 「母に」.' },
          ],
        },
        {
          id: 'skb-p3-l07-26',
          number: 26,
          prompt:
            '【{練習|れんしゅう}2・5①】{近|ちか}くの{公園内|こうえんない}のベンチが{壊|こわ}れているので{早|はや}く{直|なお}して(___)と{思|おも}って、{役所|やくしょ}に{電話|でんわ}で（②）。{係|かかり}の{人|ひと}は{一応|いちおう}{話|はなし}を{聞|き}いて（③）、{何日|なんにち}{待|ま}っても{直|なお}しに{来|き}て（④）。{住民|じゅうみん}の{要求|ようきゅう}にもっと{早|はや}く（⑤）。',
          translationVi:
            'Ghế băng trong công viên gần nhà bị hỏng nên tôi muốn họ sửa sớm cho...',
          correctKey: 'b',
          grammarPoint: 'Mong muốn người khác làm cho mình → ～てもらいたい',
          explanationVi:
            'Người viết muốn chính quyền sửa ghế cho mình/người dân → 「直してもらいたい」 (muốn được sửa cho). Không dùng 「～てくれたい」.',
          options: [
            { key: 'a', text: 'あげたい', noteVi: 'Sai: Không phải mình sửa cho ai.' },
            { key: 'b', text: 'もらいたい', noteVi: 'Đúng: 役所・係の人に直してもらいたい.' },
            { key: 'c', text: 'くれたい', noteVi: 'Sai ngữ pháp: 「～てくれる」 không chia với 「～たい」.' },
          ],
        },
        {
          id: 'skb-p3-l07-27',
          number: 27,
          prompt:
            '【{練習|れんしゅう}2・5②】{早|はや}く{直|なお}してもらいたいと{思|おも}って、{役所|やくしょ}に{電話|でんわ}で(___)。',
          translationVi: '...nên tôi đã gọi điện liên lạc với ủy ban.',
          correctKey: 'a',
          grammarPoint: 'Hành động bình thường của bản thân → 連絡した',
          explanationVi:
            'Người viết gọi điện báo cho ủy ban biết việc ghế hỏng để yêu cầu sửa, đây là hành động thông báo bình thường chứ không phải làm ơn cho ủy ban, nên không dùng 「連絡してあげた」.',
          options: [
            { key: 'a', text: '{連絡|れんらく}した', noteVi: 'Đúng: Liên lạc thông báo bình thường.' },
            { key: 'b', text: '{連絡|れんらく}してあげた', noteVi: 'Sai: Mang sắc thái ban ơn không phù hợp.' },
            { key: 'c', text: '{連絡|れんらく}してもらった', noteVi: 'Sai nghĩa: Không phải nhờ ủy ban liên lạc.' },
          ],
        },
        {
          id: 'skb-p3-l07-28',
          number: 28,
          prompt:
            '【{練習|れんしゅう}2・5③】{係|かかり}の{人|ひと}は{一応|いちおう}{話|はなし}を{聞|き}いて(___)、{何日|なんにち}{待|ま}っても{直|なお}しに{来|き}て（④）。',
          translationVi:
            'Nhân viên phụ trách cũng tạm nghe tôi trình bày đấy, nhưng đợi bao nhiêu ngày cũng chẳng thấy đến sửa.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ 「係の人は」 nghe cho mình → ～てくれたが',
          explanationVi:
            'Chủ ngữ là 「係の人は」, đối tượng được nghe là người nói (わたし). Vì vậy dùng 「聞いてくれたが」.',
          options: [
            { key: 'a', text: 'あげたが', noteVi: 'Sai.' },
            { key: 'b', text: 'もらったが', noteVi: 'Sai: Chủ ngữ là 「係の人は」.' },
            { key: 'c', text: 'くれたが', noteVi: 'Đúng: 係の人は（わたしの）話を聞いてくれたが.' },
          ],
        },
        {
          id: 'skb-p3-l07-29',
          number: 29,
          prompt:
            '【{練習|れんしゅう}2・5④】{係|かかり}の{人|ひと}は{一応|いちおう}{話|はなし}を{聞|き}いてくれたが、{何日|なんにち}{待|ま}っても{直|なお}しに{来|き}て(___)。',
          translationVi: '...nhưng đợi bao nhiêu ngày cũng không đến sửa cho.',
          correctKey: 'b',
          grammarPoint: 'Giữ nguyên chủ ngữ 「係の人」 không đến sửa cho mình → ～てくれない',
          explanationVi:
            'Chủ ngữ vẫn là 「係の人」 từ vế trước, hành động hướng về phía người nói/cư dân → 「直しに来てくれない」.',
          options: [
            { key: 'a', text: 'あげない', noteVi: 'Sai.' },
            { key: 'b', text: 'くれない', noteVi: 'Đúng: （係の人が）直しに来てくれない.' },
            { key: 'c', text: 'もらわない', noteVi: 'Sai: Sẽ bị đổi chủ ngữ.' },
          ],
        },
        {
          id: 'skb-p3-l07-30',
          number: 30,
          prompt:
            '【{練習|れんしゅう}2・5⑤】{住民|じゅうみん}の{要求|ようきゅう}にもっと{早|はや}く(___)。',
          translationVi: 'Tôi mong họ đáp ứng yêu cầu của người dân nhanh hơn nữa.',
          correctKey: 'a',
          grammarPoint: 'Không dùng 「～てくれてほしい」; dùng 「～てほしい」',
          explanationVi:
            'Trong tiếng Nhật không nói 「～てくれてほしい」. Để mong đối phương làm gì cho mình/phía mình, ta dùng trực tiếp 「Vてほしい」: 「応じてほしい」.',
          options: [
            { key: 'a', text: '{応|おう}じてほしい', noteVi: 'Đúng: Vてほしい diễn đạt mong muốn đối phương làm gì.' },
            { key: 'b', text: '{応|おう}じてあげてほしい', noteVi: 'Sai: 「住民」 là phía mình, không dùng あげて.' },
            { key: 'c', text: '{応|おう}じてくれてほしい', noteVi: 'Sai ngữ pháp: Không kết hợp 「～てくれる」 với 「～てほしい」.' },
          ],
        },
      ],
    },

    // =========================================================================
    // 8課 指示表現「こ・そ・あ」の使い分け
    // =========================================================================
    {
      id: 'skb-p3-l08',
      code: '8課',
      instructionJp:
        '【{第|だい}8{課|か} {指示表現|しじひょうげん}「こ・そ・あ」の{使|つか}い{分|わ}け】{適当|てきとう}なものを{選|えら}びなさい。',
      instructionVi:
        'Bài 8: Phân biệt từ chỉ thị 「こ・そ・あ」 trong văn bản (問題1 & 問題2).',
      focusTag: '8課 指示表現「こ・そ・あ」',
      questions: [
        // --- 問題1 ---
        {
          id: 'skb-p3-l08-01',
          number: 1,
          prompt:
            '【{問題|もんだい}1・1】「{国境|くにざかい}の{長|なが}いトンネルを{抜|ぬ}けると{雪国|ゆきぐに}であった」―(___)は『{雪国|ゆきぐに}』という{小説|しょうせつ}の{有名|ゆうめい}な{一節|いっせつ}である。',
          translationVi:
            '「Ra khỏi đường hầm dài nơi ranh giới là xứ tuyết」— đây là một đoạn trích nổi tiếng trong tiểu thuyết 「Xứ tuyết」.',
          correctKey: 'a',
          grammarPoint: 'Câu trích dẫn ngay trước mắt người đọc → これ',
          explanationVi:
            'Khi nhắc lại một câu trích dẫn, câu nói hoặc ví dụ vừa được đưa ra ngay trước đó như một đối tượng đang bày ra trước mắt, ta dùng 「これ」.',
          options: [
            { key: 'a', text: 'これ', noteVi: 'Đúng: Chỉ trích dẫn vừa nêu ngay trước đó.' },
            { key: 'b', text: 'それ', noteVi: 'Không tự nhiên bằng これ khi chỉ câu trích dẫn trực tiếp.' },
          ],
        },
        {
          id: 'skb-p3-l08-02',
          number: 2,
          prompt:
            '【{問題|もんだい}1・2】ある{雑誌|ざっし}にわたしはK. N. の{名|な}を{見|み}つけた。(___){人|ひと}とわたしにはある{秘密|ひみつ}のつながりがあった。',
          translationVi:
            'Trong một tờ tạp chí, tôi bắt gặp cái tên K. N. Giữa người này (người đó) và tôi từng có một mối liên hệ bí mật.',
          correctKey: 'a',
          grammarPoint: 'Đáp án chính thức: a / b đều được (この人 / その人)',
          explanationVi:
            'Theo đáp án chính thức (a / b): Có thể dùng **この** để kéo nhân vật K. N. lại gần trung tâm câu chuyện của người viết (văn kể chuyện), hoặc dùng **その** để chỉ khách quan nhân vật vừa được nhắc đến ở câu trước.',
          options: [
            { key: 'a', text: 'この', noteVi: 'Đúng (a/b đều đúng): Đưa nhân vật vào gần mạch kể chuyện.' },
            { key: 'b', text: 'その', noteVi: 'Đúng (a/b đều đúng): Chỉ đối tượng vừa nhắc ở câu trước.' },
          ],
        },
        {
          id: 'skb-p3-l08-03',
          number: 3,
          prompt:
            '【{問題|もんだい}1・3】{現在|げんざい}{日本|にほん}でウェブニュースを{読|よ}む{人|ひと}の{割合|わりあい}は20{代|だい}が{最|もっと}も{高|たか}く、72.8%、{読|よ}まない{人|ひと}は26.9%、{同|おな}じ{年代|ねんだい}で{新聞|しんぶん}を{読|よ}む{人|ひと}は52.7%、{読|よ}まない{人|ひと}は46.7%となっている〈{平成|へいせい}21{年|ねん}{文化庁調査|ぶんかちょうちょうさ}〉。(___){数字|すうじ}からどんなことが{言|い}えるだろうか。',
          translationVi:
            'Hiện nay tại Nhật Bản, tỷ lệ người đọc tin tức trên web ở độ tuổi 20 là cao nhất với 72,8%... Từ những con số này có thể rút ra điều gì?',
          correctKey: 'a',
          grammarPoint: 'Dẫn số liệu/tình huống cụ thể để bàn luận tiếp → この',
          explanationVi:
            'Khi người viết đưa ra một loạt số liệu cụ thể làm chủ đề trung tâm để phân tích ở câu tiếp theo, ta dùng hệ 「こ」 (この数字).',
          options: [
            { key: 'a', text: 'この', noteVi: 'Đúng: Chỉ số liệu vừa trình bày làm trọng tâm bàn luận.' },
            { key: 'b', text: 'その', noteVi: 'Không phù hợp bằng この khi triển khai chủ đề trung tâm.' },
          ],
        },
        {
          id: 'skb-p3-l08-04',
          number: 4,
          prompt:
            '【{問題|もんだい}1・4】{町|まち}の{本屋|ほんや}の{閉店|へいてん}が{相次|あいつ}いでいる。(___)は{主|おも}に、インターネットによる{直接購入|ちょくせつこうにゅう}や{大型書店|おおがたしょてん}の{出現|しゅつげん}で、{利用率|りようりつ}が{下|さ}がったためと{考|かんが}えられる。',
          translationVi:
            'Các hiệu sách trong thị trấn liên tiếp đóng cửa. Điều này chủ yếu được cho là do tỷ lệ sử dụng giảm vì việc mua trực tiếp qua mạng và sự xuất hiện của các hiệu sách lớn.',
          correctKey: 'a',
          grammarPoint: 'Nêu hiện tượng rồi giải thích nguyên nhân → これは',
          explanationVi:
            'Khi nêu ra một hiện tượng ở câu trước rồi giải thích nguyên nhân/lý do cho hiện tượng đó (「これは主に〜ためと考えられる」), người viết dùng 「これ」.',
          options: [
            { key: 'a', text: 'これ', noteVi: 'Đúng: Chỉ hiện tượng vừa nêu để giải thích nguyên nhân.' },
            { key: 'b', text: 'それ', noteVi: 'Ít dùng trong cấu trúc giải thích chủ đề vừa nêu này.' },
          ],
        },
        {
          id: 'skb-p3-l08-05',
          number: 5,
          prompt:
            '【{問題|もんだい}1・5】まっすぐ{行|い}くと{入|い}り{口|ぐち}があります。(___)に{立|た}っている{人|ひと}が{入館許可証|にゅうかんきょかしょう}を{渡|わた}してくれるはずです。',
          translationVi:
            'Đi thẳng sẽ có lối vào. Người đứng ở đó chắc chắn sẽ phát thẻ ra vào cho bạn.',
          correctKey: 'b',
          grammarPoint: 'Chỉ nơi/đối tượng gắn với chỉ dẫn cho người nghe → そこ',
          explanationVi:
            'Khi chỉ dẫn đường đi hoặc hướng dẫn cho người nghe (「まっすぐ行くと入り口があります」), nơi đó nằm ngoài tầm tay hiện tại và gắn với hành động của người nghe nên dùng 「そこ」.',
          options: [
            { key: 'a', text: 'ここ', noteVi: 'Sai: Lối vào ở phía trước khi đi thẳng, không phải tại chỗ đang đứng.' },
            { key: 'b', text: 'そこ', noteVi: 'Đúng: Chỉ địa điểm vừa hướng dẫn cho người nghe.' },
          ],
        },
        {
          id: 'skb-p3-l08-06',
          number: 6,
          prompt:
            '【{問題|もんだい}1・6】この{原稿|げんこう}を{チェック|ちぇっく}して{問題点|もんだいてん}を{見|み}つけ{出|だ}してください。(___){箇所|かしょ}は{後|あと}でわたしが{再|さい}チェックします。',
          translationVi:
            'Hãy kiểm tra bản thảo này và tìm ra các điểm có vấn đề nhé. Những chỗ đó sau này tôi sẽ kiểm tra lại.',
          correctKey: 'b',
          grammarPoint: 'Chỉ kết quả/đối tượng liên quan đến yêu cầu dành cho người nghe → その',
          explanationVi:
            '「問題点」 là những chỗ mà người nghe sẽ tìm ra trong tương lai (người nói chưa biết cụ thể ở đâu), nên dùng 「その箇所」.',
          options: [
            { key: 'a', text: 'この', noteVi: 'Sai: Người nói chưa xác định được chỗ nào có vấn đề.' },
            { key: 'b', text: 'その', noteVi: 'Đúng: Chỉ đối tượng gắn với hành động yêu cầu người nghe làm.' },
          ],
        },
        {
          id: 'skb-p3-l08-07',
          number: 7,
          prompt:
            '【{問題|もんだい}1・7】もし{別|べつ}の{人|ひと}がこの{会|かい}を{運営|うんえい}することになったら、(___){人|ひと}にしっかり{会|かい}の{内容|ないよう}を{説明|せつめい}したい。',
          translationVi:
            'Nếu có một người khác đảm nhận việc điều hành hội này, tôi muốn giải thích kỹ nội dung của hội cho người đó.',
          correctKey: 'b',
          grammarPoint: 'Đối tượng giả định 「もし別の人が〜」 → その',
          explanationVi:
            '「別の人」 là người giả định, chưa xác định cụ thể là ai, nên phải dùng 「その人」 (người đó), không dùng 「この人」.',
          options: [
            { key: 'a', text: 'この', noteVi: 'Sai: Không dùng この cho người giả định chưa xác định.' },
            { key: 'b', text: 'その', noteVi: 'Đúng: Chỉ đối tượng giả định vừa nhắc đến.' },
          ],
        },
        {
          id: 'skb-p3-l08-08',
          number: 8,
          prompt:
            '【{問題|もんだい}1・8】このイベントに{参加|さんか}していただけるのは、{小学生|しょうがくせい}と(___){保護者|ほごしゃ}です。',
          translationVi:
            'Những người có thể tham gia sự kiện này là học sinh tiểu học và phụ huynh của các em đó.',
          correctKey: 'b',
          grammarPoint: 'Chỉ danh từ đứng ngay trước đó (「小学生と〜」) → その',
          explanationVi:
            'Khi thay thế/nhắc lại danh từ đứng ngay trước đó trong cùng một cụm từ (「A と その B」 = A và B của A), ta luôn dùng 「その」.',
          options: [
            { key: 'a', text: 'この', noteVi: 'Sai: Không dùng この trong cấu trúc lặp lại từ đứng ngay trước.' },
            { key: 'b', text: 'その', noteVi: 'Đúng: 小学生とその保護者 (học sinh tiểu học và phụ huynh của các em).' },
          ],
        },
        {
          id: 'skb-p3-l08-09',
          number: 9,
          prompt:
            '【{問題|もんだい}1・9①】アンケート{結果|けっか}については{図|ず}Aを{見|み}ていただきたい。(___){グラフ|ぐらふ}からわかるように、{買|か}い{物袋|ものぶくろ}を{必|かなら}ず{持参|じさん}する{人|ひと}はまだ{多|おお}いとは{言|い}えない。（②）は「{持|も}ち{歩|ある}くのが{面倒|めんどう}」、「なんとなく{格好|かっこう}が{悪|わる}い」というのが{主|おも}な{理由|りゆう}のようである。',
          translationVi:
            'Về kết quả khảo sát, xin mời xem Hình A. Như có thể thấy từ biểu đồ này, số người luôn mang theo túi đi chợ vẫn chưa thể nói là nhiều.',
          correctKey: 'a',
          grammarPoint: 'Chỉ biểu đồ/tài liệu đang cùng xem → この',
          explanationVi:
            'Người viết vừa mời người đọc xem Hình A, nên biểu đồ đó là đối tượng đang cùng nhìn trước mắt → 「このグラフ」.',
          options: [
            { key: 'a', text: 'この', noteVi: 'Đúng: Chỉ tài liệu/biểu đồ đang trình bày.' },
            { key: 'b', text: 'その', noteVi: 'Không tự nhiên bằng この khi chỉ hình minh họa đi kèm.' },
          ],
        },
        {
          id: 'skb-p3-l08-10',
          number: 10,
          prompt:
            '【{問題|もんだい}1・9②】このグラフからわかるように、{買|か}い{物袋|ものぶくろ}を{必|かなら}ず{持参|じさん}する{人|ひと}はまだ{多|おお}いとは{言|い}えない。(___)は「{持|も}ち{歩|ある}くのが{面倒|めんどう}」、「なんとなく{格好|かっこう}が{悪|わる}い」というのが{主|おも}な{理由|りゆう}のようである。',
          translationVi:
            'Điều này (việc chưa có nhiều người mang túi) dường như chủ yếu là do các lý do như 「mang theo phiền phức」, 「thấy hơi mất thẩm mỹ」.',
          correctKey: 'a',
          grammarPoint: 'Giải thích nguyên nhân cho nội dung vừa nêu → これ',
          explanationVi:
            'Câu trước nêu kết luận từ biểu đồ, câu sau giải thích nguyên nhân của việc đó (tương tự câu 4) nên dùng 「これ」.',
          options: [
            { key: 'a', text: 'これ', noteVi: 'Đúng: Chỉ nội dung vừa nêu để giải thích lý do.' },
            { key: 'b', text: 'それ', noteVi: 'Không tự nhiên bằng これ.' },
          ],
        },
        {
          id: 'skb-p3-l08-11',
          number: 11,
          prompt:
            '【{問題|もんだい}1・10①】{大学|だいがく}の{前|まえ}にある{喫茶店|きっさてん}でよくコーヒーを{飲|の}んだものだ。(___){喫茶店|きっさてん}はまだ（②）{場所|ばしょ}にあるだろうか。',
          translationVi:
            'Ngày xưa tôi thường hay uống cà phê ở quán cà phê trước trường đại học. Quán cà phê ấy liệu bây giờ vẫn còn ở...',
          correctKey: 'b',
          grammarPoint: 'Hồi tưởng ký ức cá nhân trong quá khứ → あの',
          explanationVi:
            '「〜たものだ」 diễn tả hồi ức cá nhân về quá khứ. Khi người viết hồi tưởng lại sự vật/nơi chốn trong ký ức cá nhân của mình, ta dùng hệ 「あ」 (あの喫茶店).',
          options: [
            { key: 'a', text: 'その', noteVi: 'Sai: Không mang sắc thái hồi tưởng ký ức.' },
            { key: 'b', text: 'あの', noteVi: 'Đúng: Hồi tưởng về quán cà phê trong ký ức.' },
          ],
        },
        {
          id: 'skb-p3-l08-12',
          number: 12,
          prompt:
            '【{問題|もんだい}1・10②】{大学|だいがく}の{前|まえ}にある{喫茶店|きっさてん}でよくコーヒーを{飲|の}んだものだ。あの{喫茶店|きっさてん}はまだ(___){場所|ばしょ}にあるだろうか。',
          translationVi: 'Quán cà phê ấy liệu bây giờ vẫn còn ở nơi đó (nơi ấy) chứ?',
          correctKey: 'b',
          grammarPoint: 'Hồi tưởng địa điểm trong ký ức cá nhân → あの場所',
          explanationVi:
            'Tương tự 「あの喫茶店」, địa điểm trước trường đại học cũng nằm trong ký ức hồi tưởng của người viết nên dùng 「あの場所」.',
          options: [
            { key: 'a', text: 'その', noteVi: 'Sai: Thiếu sắc thái hồi tưởng.' },
            { key: 'b', text: 'あの', noteVi: 'Đúng: Địa điểm trong ký ức.' },
          ],
        },
        // --- 問題2 ---
        {
          id: 'skb-p3-l08-13',
          number: 13,
          prompt:
            '【{問題|もんだい}2・①】{新聞|しんぶん}を{読|よ}んでいて、これはと{思|おも}う{記事|きじ}にぶつかる。あとで{切|き}り{抜|ぬ}いておこう、と{思|おも}いながら、ほかのところへ{目|め}を{移|うつ}す。ところが、この「あとで」がくせものである。しばしば、その「あとで」はとうとう、やってこない。\n{忘|わす}れてしまう、というのではない。{覚|おぼ}えてはいる。ただ、とりまぎれて、{二日|ふつか}も{三日|みっか}も{経|た}ってしまうことがすくなくない。そこで{思|おも}い{出|だ}して、そうそう、(___)を{切|き}り{抜|ぬ}かなくてはと、{新聞|しんぶん}をとり{出|だ}して、たぶん、（②）ではなかったか、と{思|おも}うところを{見|み}ると、ない。',
          translationVi:
            'Rồi chợt nhớ ra, "à đúng rồi, phải cắt bài báo đó ra mới được", bèn lấy tờ báo ra...',
          correctKey: 'c',
          grammarPoint: 'Nhớ lại một việc/bài báo đã đọc từ 2–3 ngày trước → あれ',
          explanationVi:
            '「そこで思い出して、そうそう」 là lúc nhớ lại một sự việc đã qua từ vài ngày trước trong ký ức (câu tự nhủ trong đầu). Vì vậy dùng 「あれ」.',
          options: [
            { key: 'a', text: 'これ', noteVi: 'Sai: Bài báo chưa nằm trước mắt lúc nhớ ra.' },
            { key: 'b', text: 'それ', noteVi: 'Sai: Không phải hồi tưởng ký ức.' },
            { key: 'c', text: 'あれ', noteVi: 'Đúng: Nhớ lại bài báo trong ký ức.' },
          ],
        },
        {
          id: 'skb-p3-l08-14',
          number: 14,
          prompt:
            '【{問題|もんだい}2・②】そこで{思|おも}い{出|だ}して、そうそう、あれを{切|き}り{抜|ぬ}かなくてはと、{新聞|しんぶん}をとり{出|だ}して、たぶん、(___)ではなかったか、と{思|おも}うところを{見|み}ると、ない。',
          translationVi:
            '...bèn lấy tờ báo ra, mở xem chỗ mà mình nghĩ "chắc là ở chỗ này chứ nhỉ", thì chẳng thấy đâu.',
          correctKey: 'a',
          grammarPoint: 'Đã lấy tờ báo ra cầm trên tay và nhìn vào chỗ cụ thể → ここ',
          explanationVi:
            'Lúc này nhân vật đã lấy tờ báo ra (「新聞をとり出して」) và đang nhìn trực tiếp vào một vị trí trên trang báo trước mặt → 「ここ」.',
          options: [
            { key: 'a', text: 'ここ', noteVi: 'Đúng: Đang mở tờ báo ngay trước mắt để tìm.' },
            { key: 'b', text: 'そこ', noteVi: 'Sai: Không đúng khoảng cách chỉ thị trước mắt.' },
            { key: 'c', text: 'あそこ', noteVi: 'Sai: Tờ báo đang cầm trên tay rồi.' },
          ],
        },
        {
          id: 'skb-p3-l08-15',
          number: 15,
          prompt:
            '【{問題|もんだい}2・③】おかしい、とすこしあわてる。こうなると、もう{見|み}つからない。さては、{夕刊|ゆうかん}だったか。(___)ことはない。たしかに{朝刊|ちょうかん}で、（④）ページだったと{目|め}を{皿|さら}のようにするが、{見|み}つからない。',
          translationVi:
            'Hay là báo buổi chiều nhỉ? Không đời nào có chuyện đó (như thế).',
          correctKey: 'b',
          grammarPoint: 'Bác bỏ phán đoán/ý nghĩ vừa nêu ngay trước đó → そんなことはない',
          explanationVi:
            '「そんなことはない」 là cụm cố định dùng để phủ định/bác bỏ điều vừa nêu ở câu ngay trước (「夕刊だったか」).',
          options: [
            { key: 'a', text: 'こんな', noteVi: 'Sai: Phủ định ý vừa nêu dùng 「そんなことはない」.' },
            { key: 'b', text: 'そんな', noteVi: 'Đúng: Cụm 「そんなことはない」 (làm gì có chuyện đó).' },
            { key: 'c', text: 'あんな', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l08-16',
          number: 16,
          prompt:
            '【{問題|もんだい}2・④】たしかに{朝刊|ちょうかん}で、(___)ページだったと{目|め}を{皿|さら}のようにするが、{見|み}つからない。',
          translationVi:
            'Chắc chắn là báo sáng, và đúng là trang này rồi — căng mắt ra tìm nhưng vẫn không thấy.',
          correctKey: 'a',
          grammarPoint: 'Chỉ trang báo đang mở ngay trước mắt → このページ',
          explanationVi:
            'Đang mở tờ báo sáng và căng mắt nhìn vào chính trang báo trước mặt → 「このページ」.',
          options: [
            { key: 'a', text: 'この', noteVi: 'Đúng: Trang báo đang mở trước mắt.' },
            { key: 'b', text: 'その', noteVi: 'Sai.' },
            { key: 'c', text: 'あの', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l08-17',
          number: 17,
          prompt:
            '【{問題|もんだい}2・⑤】どうも、{興味|きょうみ}をもって{読|よ}んだものは、{頭|あたま}の{中|なか}へ{入|はい}ると、{勝手|かって}に{変化|へんか}するらしい。たしか、(___){見出|みだ}しの{感|かん}じだったと{思|おも}ってさがすのに、{見当|みあ}たらない。',
          translationVi:
            'Hình như những thứ đọc với sự hứng thú khi vào đầu rồi sẽ tự biến đổi. Rõ ràng mình nhớ là kiểu tiêu đề như thế này mà tìm mãi không thấy.',
          correctKey: 'a',
          grammarPoint: 'Hình dung trực tiếp hình ảnh tiêu đề trong đầu → こんな見出し',
          explanationVi:
            'Người viết đang hình dung trực tiếp trước mắt/trong đầu hình ảnh của tiêu đề bài báo khi đi tìm → 「こんな見出しの感じ」.',
          options: [
            { key: 'a', text: 'こんな', noteVi: 'Đúng: Hình dung cụ thể hình ảnh tiêu đề.' },
            { key: 'b', text: 'そんな', noteVi: 'Sai: Không dùng そんな khi tự hình dung cụ thể trong đầu.' },
            { key: 'c', text: 'どんな', noteVi: 'Sai: Không phải câu hỏi.' },
          ],
        },
        {
          id: 'skb-p3-l08-18',
          number: 18,
          prompt:
            '【{問題|もんだい}2・⑥】それでも{出|で}てくればいい{方|ほう}である。{三|みっ}、{四日|よっか}{前|まえ}に(___){記事|きじ}があった、というのでさがすときなど、まず、{見|み}つからない{方|ほう}が{多|おお}い。',
          translationVi:
            'Thế mà tìm ra được vẫn còn là may. Những lúc tìm vì nhớ "ba bốn ngày trước có bài báo như thế này"...',
          correctKey: 'a',
          grammarPoint: 'Trích lại lời/ý nghĩ cụ thể trong đầu khi tìm báo → こんな記事',
          explanationVi:
            'Tương tự ⑤, 「『三、四日前にこんな記事があった』というので」 mô tả nội dung cụ thể mà người tìm đang hình dung trong đầu.',
          options: [
            { key: 'a', text: 'こんな', noteVi: 'Đúng: Hình dung nội dung bài báo cụ thể.' },
            { key: 'b', text: 'そんな', noteVi: 'Sai.' },
            { key: 'c', text: 'どんな', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l08-19',
          number: 19,
          prompt:
            '【{問題|もんだい}2・⑦】{購読紙|こうどくし}が{一紙|いっし}だけならいいが、{三紙|さんし}も{四紙|よんし}もあると、そもそも(___){新聞|しんぶん}だったかすら、あやしくなってしまう。',
          translationVi:
            'Nếu chỉ đặt một tờ báo thì không sao, nhưng nếu có tận ba bốn tờ thì ngay cả việc đó là tờ báo nào cũng trở nên mơ hồ.',
          correctKey: 'c',
          grammarPoint: 'Từ nghi vấn lựa chọn trong 3–4 tờ báo → どの新聞だったか',
          explanationVi:
            'Có 3–4 tờ báo nên không nhớ nổi là **tờ báo nào** (「どの新聞だったか」).',
          options: [
            { key: 'a', text: 'この', noteVi: 'Sai: Cần từ nghi vấn đi với 「〜だったかすら」.' },
            { key: 'b', text: 'その', noteVi: 'Sai.' },
            { key: 'c', text: 'どの', noteVi: 'Đúng: どの新聞だったか (tờ báo nào).' },
          ],
        },
      ],
    },
    // =========================================================================
    // 9課 「は・が」の使い分け
    // =========================================================================
    {
      id: 'skb-p3-l09',
      code: '9課',
      instructionJp:
        '【{第|だい}9{課|か} 「は・が」の{使|つか}い{分|わ}け】「は」か「が」を(___)に{入|い}れなさい。',
      instructionVi:
        'Bài 9: Phân biệt trợ từ 「は」 và 「が」 trong văn bản (Bài tập 練習1 & 練習2).',
      focusTag: '9課 「は・が」の使い分け',
      questions: [
        // --- 練習1 ---
        {
          id: 'skb-p3-l09-01',
          number: 1,
          prompt:
            '【{練習|れんしゅう}1・1】わたしは{田中博士|たなかはかせ}の{部屋|へや}を{訪|たず}ねた。{目|め}が{大|おお}きく{髪|かみ}の{長|なが}い、{美|うつく}しい{女性|じょせい}(___){博士|はかせ}だった。',
          translationVi:
            'Tôi đến thăm phòng của tiến sĩ Tanaka. Chính người phụ nữ xinh đẹp mắt to tóc dài ấy là tiến sĩ.',
          correctKey: 'b',
          grammarPoint: 'Thông tin mới nằm ở chủ ngữ (trả lời cho câu hỏi "Ai là tiến sĩ?") → が',
          explanationVi:
            '「博士」 đã được nhắc đến ở câu trước (thông tin cũ), còn 「目が大きく髪の長い、美しい女性」 là thông tin mới xác định danh tính tiến sĩ. Khi chủ ngữ là thông tin mới cần nhấn mạnh ("chính X là..."), ta dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: 「美しい女性」 là thông tin mới, không phải chủ đề cũ.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Nhấn mạnh chủ ngữ mang thông tin mới.' },
          ],
        },
        {
          id: 'skb-p3-l09-02',
          number: 2,
          prompt:
            '【{練習|れんしゅう}1・2】わたしは{田中博士|たなかはかせ}の{部屋|へや}を{訪|たず}ねた。{博士|はかせ}(___){目|め}が{大|おお}きく{髪|かみ}の{長|なが}い、{美|うつく}しい{女性|じょせい}だった。',
          translationVi:
            'Tôi đến thăm phòng của tiến sĩ Tanaka. Tiến sĩ là một người phụ nữ xinh đẹp mắt to tóc dài.',
          correctKey: 'a',
          grammarPoint: 'Chủ đề đã xuất hiện ở câu trước (博士) → は',
          explanationVi:
            'Khác với câu 1, ở đây 「博士」 là đối tượng đã xuất hiện ở câu trước, được đưa lên làm chủ đề để mô tả đặc điểm (vị ngữ là thông tin mới). Do đó dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Nêu chủ đề đã biết để miêu tả tính chất.' },
            { key: 'b', text: 'が', noteVi: 'Sai: Sẽ đổi trọng tâm thành "chính tiến sĩ là..." không tự nhiên.' },
          ],
        },
        {
          id: 'skb-p3-l09-03',
          number: 3,
          prompt:
            '【{練習|れんしゅう}1・3①】{日本|にほん}の{各地|かくち}に「{富士|ふじ}」(___)ついた{地名|ちめい}（②）ある。それほど{富士山|ふじさん}（③）{人々|ひとびと}に{親|した}しまれ、{大切|たいせつ}にされているのだ。',
          translationVi: 'Ở khắp các địa phương của Nhật Bản có những địa danh gắn với chữ "Fuji".',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong mệnh đề định ngữ (連体修飾節) → が',
          explanationVi:
            '「『富士』がついた地名」 là mệnh đề bổ nghĩa cho danh từ 「地名」. Chủ ngữ bên trong mệnh đề định ngữ dùng **が** (không dùng は).',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Không dùng は cho chủ ngữ của mệnh đề bổ nghĩa danh từ.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề định ngữ dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-04',
          number: 4,
          prompt:
            '【{練習|れんしゅう}1・3②】{日本|にほん}の{各地|かくち}に「{富士|ふじ}」がついた{地名|ちめい}(___)ある。',
          translationVi: 'Ở khắp các địa phương của Nhật Bản có những địa danh gắn với chữ "Fuji".',
          correctKey: 'b',
          grammarPoint: 'Câu tồn tại giới thiệu sự vật mới (～に～がある) → が',
          explanationVi:
            'Mẫu câu giới thiệu sự tồn tại lần đầu 「場所＋に＋N＋がある」 luôn dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Đây là câu giới thiệu thông tin mới, chưa phải chủ đề.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Câu tồn tại giới thiệu đối tượng mới dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-05',
          number: 5,
          prompt:
            '【{練習|れんしゅう}1・3③】それほど{富士山|ふじさん}(___){人々|ひとびと}に{親|した}しまれ、{大切|たいせつ}にされているのだ。',
          translationVi: 'Đến mức như vậy, núi Phú Sĩ được mọi người yêu mến và trân trọng.',
          correctKey: 'a',
          grammarPoint: 'Chủ đề chung / đã rõ trong ngữ cảnh → は',
          explanationVi:
            '「富士山」 là đối tượng nổi tiếng và đã liên hệ từ 「富士」 ở câu trước, đóng vai trò chủ đề của câu nhận xét (「～のだ」) nên dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Nêu chủ đề 「富士山」 để giải thích/nhận xét.' },
            { key: 'b', text: 'が', noteVi: 'Sai: Không cần nhấn mạnh đối chiếu chủ ngữ.' },
          ],
        },
        {
          id: 'skb-p3-l09-06',
          number: 6,
          prompt:
            '【{練習|れんしゅう}1・4①】{今年|ことし}の{夏|なつ}の{平均気温|へいきんきおん}(___){記録的|きろくてき}だった。{気温|きおん}（②）35{度|ど}{以上|いじょう}の{猛暑日|もうしょび}（③）{続|つづ}いて、{死者|ししゃ}（④）{出|で}るほどだった。',
          translationVi: 'Nhiệt độ trung bình mùa hè năm nay đạt mức kỷ lục.',
          correctKey: 'a',
          grammarPoint: 'Chủ đề của đoạn văn → は',
          explanationVi:
            'Câu mở đầu nêu chủ đề chính để bàn luận là 「今年の夏の平均気温」, nên dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Thiết lập chủ đề của câu đầu.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-07',
          number: 7,
          prompt:
            '【{練習|れんしゅう}1・4②】{気温|きおん}(___)35{度|ど}{以上|いじょう}の{猛暑日|もうしょび}（③）{続|つづ}いて、{死者|ししゃ}（④）{出|で}るほどだった。',
          translationVi: 'Những ngày nắng nóng gay gắt có nhiệt độ trên 35 độ kéo dài liên tiếp...',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong mệnh đề định ngữ (気温が35度以上の猛暑日) → が',
          explanationVi:
            '「気温が35度以上の」 là cụm bổ nghĩa cho danh từ 「猛暑日」. Chủ ngữ bên trong định ngữ dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Không dùng は trong mệnh đề định ngữ.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong cụm bổ nghĩa danh từ dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-08',
          number: 8,
          prompt:
            '【{練習|れんしゅう}1・4③】{気温|きおん}が35{度|ど}{以上|いじょう}の{猛暑日|もうしょび}(___){続|つづ}いて、{死者|ししゃ}（④）{出|で}るほどだった。',
          translationVi: '...những ngày nắng nóng trên 35 độ kéo dài liên tiếp, đến mức có cả người tử vong.',
          correctKey: 'b',
          grammarPoint: 'Mô tả hiện tượng, sự việc xảy ra → が',
          explanationVi:
            'Kể lại hiện tượng thời tiết cụ thể xảy ra (ngày nắng nóng kéo dài) và nối tiếp bằng 「～て」 dẫn đến hệ quả → dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Không phải chủ đề chung, đây là tường thuật sự kiện.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Tường thuật hiện tượng xảy ra dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-09',
          number: 9,
          prompt:
            '【{練習|れんしゅう}1・4④】{気温|きおん}が35{度|ど}{以上|いじょう}の{猛暑日|もうしょび}が{続|つづ}いて、{死者|ししゃ}(___){出|で}るほどだった。',
          translationVi: '...đến mức có cả người tử vong.',
          correctKey: 'b',
          grammarPoint: 'Hiện tượng phát sinh mới (死者が出る) → が',
          explanationVi:
            '「死者が出る」 là sự việc/hiện tượng mới phát sinh, kết hợp với 「～ほどだった」 diễn tả mức độ → dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Hiện tượng phát sinh dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-10',
          number: 10,
          prompt:
            '【{練習|れんしゅう}1・5①】たばこ(___){値上|ねあ}がりして、{喜|よろこ}ぶ{人|ひと}（②）だれか。{自分|じぶん}も{含|ふく}め、{家族|かぞく}（③）たばこを{吸|す}わない{人|ひと}（④）{一番|いちばん}{喜|よろこ}ぶのではないか。',
          translationVi: 'Thuốc lá tăng giá thì ai là người vui mừng?',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong mệnh đề phụ điều kiện/nguyên nhân (〜て) → が',
          explanationVi:
            '「たばこが値上がりして」 là mệnh đề phụ nêu sự việc/nguyên nhân dẫn đến câu hỏi ở vế sau (chủ ngữ của vế sau là 「喜ぶ人」 chứ không phải 「たばこ」). Vì vậy dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Chủ ngữ vế sau khác với chủ ngữ vế đầu.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề phụ khác chủ ngữ chính dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-11',
          number: 11,
          prompt:
            '【{練習|れんしゅう}1・5②】たばこが{値上|ねあ}がりして、{喜|よろこ}ぶ{人|ひと}(___)だれか。',
          translationVi: 'Thuốc lá tăng giá thì ai là người vui mừng?',
          correctKey: 'a',
          grammarPoint: 'Từ nghi vấn nằm ở vị ngữ (だれか) → chủ ngữ dùng は',
          explanationVi:
            'Khi từ để hỏi nằm ở phần vị ngữ (「だれか」), phần đứng trước là chủ đề đã xác định nên dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: N は だれか (ai là người...).' },
            { key: 'b', text: 'が', noteVi: 'Sai: Nếu dùng が thì nghĩa sẽ lệch sang nhấn mạnh đối tượng.' },
          ],
        },
        {
          id: 'skb-p3-l09-12',
          number: 12,
          prompt:
            '【{練習|れんしゅう}1・5③】{自分|じぶん}も{含|ふく}め、{家族|かぞく}(___)たばこを{吸|す}わない{人|ひと}（④）{一番|いちばん}{喜|よろこ}ぶのではないか。',
          translationVi: 'Kể cả bản thân mình, những người có gia đình không hút thuốc lá...',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong mệnh đề định ngữ (家族がたばこを吸わない人) → が',
          explanationVi:
            '「家族がたばこを吸わない」 bổ nghĩa cho danh từ 「人」. Chủ ngữ của mệnh đề bổ nghĩa danh từ dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Không dùng は trong mệnh đề định ngữ.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề định ngữ dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-13',
          number: 13,
          prompt:
            '【{練習|れんしゅう}1・5④】{自分|じぶん}も{含|ふく}め、{家族|かぞく}がたばこを{吸|す}わない{人|ひと}(___){一番|いちばん}{喜|よろこ}ぶのではないか。',
          translationVi: '...chẳng phải những người mà gia đình không hút thuốc chính là người vui nhất sao?',
          correctKey: 'b',
          grammarPoint: 'Câu trả lời cho từ nghi vấn 「だれか」 → chủ ngữ thông tin mới dùng が',
          explanationVi:
            'Đây là câu trả lời cho câu hỏi 「喜ぶ人はだれか」 ngay trước đó. Đối tượng được chỉ ra là thông tin mới → dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Đây là phần trả lời cho câu hỏi "Ai?".' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Trả lời cho câu hỏi "ai" → N が.' },
          ],
        },
        {
          id: 'skb-p3-l09-14',
          number: 14,
          prompt:
            '【{練習|れんしゅう}1・6①】{近所|きんじょ}の{公園|こうえん}に{高齢者|こうれいしゃ}のためのスポーツ{広場|ひろば}(___)できた。{毎朝|まいあさ}、{数人|すうにん}（②）{集|あつ}まってきて、{体|からだ}を{動|うご}かしている。',
          translationVi:
            'Ở công viên gần nhà vừa mới có một sân tập thể thao dành cho người cao tuổi.',
          correctKey: 'b',
          grammarPoint: 'Giới thiệu sự vật/tin tức mới xuất hiện → が',
          explanationVi:
            '「～に～ができた」 báo tin về một địa điểm mới xuất hiện lần đầu trong bài → dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Sự vật mới xuất hiện lần đầu.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Tin tức/sự vật mới dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-15',
          number: 15,
          prompt:
            '【{練習|れんしゅう}1・6②】{近所|きんじょ}の{公園|こうえん}に{高齢者|こうれいしゃ}のためのスポーツ{広場|ひろば}ができた。{毎朝|まいあさ}、{数人|すうにん}(___){集|あつ}まってきて、{体|からだ}を{動|うご}かしている。',
          translationVi: 'Mỗi sáng có vài người tập trung đến và vận động cơ thể.',
          correctKey: 'b',
          grammarPoint: 'Số lượng bất định (数人) làm chủ ngữ mới → が',
          explanationVi:
            '「数人」 (vài người — số lượng chưa xác định, xuất hiện lần đầu) không thể làm chủ đề với は, nên dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Danh từ chỉ số lượng bất định như 数人 thường không đi với は.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: 数人が集まってきて.' },
          ],
        },
        {
          id: 'skb-p3-l09-16',
          number: 16,
          prompt:
            '【{練習|れんしゅう}1・7①】{母|はは}の{友人|ゆうじん}に{山川|やまかわ}さくらさんという{人|ひと}(___)いる。さくらさん（②）80{歳|さい}を{過|す}ぎてもおしゃれをして、よく{出歩|である}き、よくおしゃべりをしていた。そのさくらさん（③）{最近|さいきん}{全|まった}く{元気|げんき}がなくなったというのである。',
          translationVi: 'Trong số bạn của mẹ tôi có một người tên là Yamakawa Sakura.',
          correctKey: 'b',
          grammarPoint: 'Giới thiệu nhân vật mới lần đầu (～に～がいる) → が',
          explanationVi:
            'Giới thiệu nhân vật mới lần đầu với mẫu 「～に～がいる」 dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Giới thiệu nhân vật mới.' },
          ],
        },
        {
          id: 'skb-p3-l09-17',
          number: 17,
          prompt:
            '【{練習|れんしゅう}1・7②】{母|はは}の{友人|ゆうじん}に{山川|やまかわ}さくらさんという{人|ひと}がいる。さくらさん(___)80{歳|さい}を{過|す}ぎてもおしゃれをして、よく{出歩|である}き、よくおしゃべりをしていた。',
          translationVi:
            'Bà Sakura dù đã ngoài 80 tuổi vẫn ăn mặc sành điệu, hay đi ra ngoài và hay trò chuyện.',
          correctKey: 'a',
          grammarPoint: 'Nhân vật đã giới thiệu trở thành chủ đề của câu tiếp theo → は',
          explanationVi:
            '「さくらさん」 đã được giới thiệu ở câu 1, sang câu 2 trở thành chủ đề quen thuộc để miêu tả thói quen/tính cách → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề đã xuất hiện ở câu trước.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-18',
          number: 18,
          prompt:
            '【{練習|れんしゅう}1・7③】そのさくらさん(___){最近|さいきん}{全|まった}く{元気|げんき}がなくなったというのである。',
          translationVi:
            'Ấy vậy mà nghe nói gần đây bà Sakura đó hoàn toàn mất hết sức sống.',
          correctKey: 'b',
          grammarPoint: 'Mạch văn chuyển hướng đột ngột / bất ngờ → dùng が dù đã nhắc trước đó',
          explanationVi:
            'Dù 「さくらさん」 đã là chủ đề, nhưng câu 3 chuyển sang một biến cố/sự thay đổi bất ngờ trái ngược hoàn toàn với câu 2 (đang khỏe mạnh bỗng nhiên mất hết sức sống). Khi mạch văn chuyển hướng mạnh như vậy, ta dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Không thể hiện được sự chuyển biến bất ngờ của câu chuyện.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Dùng が khi dòng chảy câu chuyện thay đổi lớn/bất ngờ.' },
          ],
        },
        // --- 練習2 ---
        {
          id: 'skb-p3-l09-19',
          number: 19,
          prompt:
            '【{練習|れんしゅう}2・1①】ミルクを{買|か}って{家|いえ}に{帰|かえ}ると、{拾|ひろ}ってきた{子猫|こねこ}がいない。あれほど{見|み}ていてと{頼|たの}んだのに……。のんびり{漫画|まんが}を{読|よ}んでいる{兄|あに}に{怒|おこ}って{聞|き}いた。\n「ねえ、どこなの？」\n「あ、お{母|かあ}さん(___){買|か}い{物|もの}。」\n「そうじゃなくて、{猫|ねこ}よ、{猫|ねこ}！」\n「ああ、さっき、お{父|とう}さん（②）{外|そと}に…….{体|からだ}（③）{汚|よご}れているからだめって……。」\nわたし（④）{最後|さいご}まで{聞|き}かずに{家|いえ}を{飛|と}び{出|だ}した。',
          translationVi:
            '「Này, đâu rồi?」 「À, mẹ thì đi mua đồ rồi.」',
          correctKey: 'a',
          grammarPoint: 'Hiểu nhầm câu hỏi về chủ đề khác (mẹ đâu?) → は',
          explanationVi:
            'Người anh tưởng em gái hỏi về mẹ (hoặc nêu chủ đề là mẹ để trả lời), dùng 「お母さんは買い物」 (Còn mẹ thì đi mua đồ rồi).',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Đưa 「お母さん」 làm chủ đề (mẹ thì...).' },
            { key: 'b', text: 'が', noteVi: 'Sai: Không phải trả lời cho câu hỏi "Ai đi mua đồ?".' },
          ],
        },
        {
          id: 'skb-p3-l09-20',
          number: 20,
          prompt:
            '【{練習|れんしゅう}2・1②】「そうじゃなくて、{猫|ねこ}よ、{猫|ねこ}！」\n「ああ、さっき、お{父|とう}さん(___){外|そと}に……。{体|からだ}（③）{汚|よご}れているからだめって……。」',
          translationVi: '「À, lúc nãy, bố đã (đem nó) ra ngoài...」',
          correctKey: 'b',
          grammarPoint: 'Báo cáo sự việc vừa xảy ra (chủ ngữ là người thực hiện mới) → が',
          explanationVi:
            'Người anh kể lại một sự việc bất ngờ/tin mới vừa xảy ra (bố đã mang con mèo ra ngoài). Trong câu tường thuật sự kiện mới, chủ ngữ 「お父さん」 đi với **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Không phải nói về thói quen hay giải thích chủ đề bố.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Tường thuật sự việc vừa xảy ra.' },
          ],
        },
        {
          id: 'skb-p3-l09-21',
          number: 21,
          prompt:
            '【{練習|れんしゅう}2・1③】「ああ、さっき、お{父|とう}さんが{外|そと}に……。{体|からだ}(___){汚|よご}れているからだめって……。」',
          translationVi: '「...Bố bảo tại người nó bẩn nên không được nuôi...」',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong mệnh đề nguyên nhân 「～から」 → が',
          explanationVi:
            '「体が汚れているから」 là mệnh đề chỉ lý do (chủ ngữ phụ của lý do, không phải chủ đề chính của câu), nên dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề nguyên nhân/trạng thái dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-22',
          number: 22,
          prompt:
            '【{練習|れんしゅう}2・1④】わたし(___){最後|さいご}まで{聞|き}かずに{家|いえ}を{飛|と}び{出|だ}した。',
          translationVi: 'Tôi không thèm nghe hết câu đã lao ra khỏi nhà.',
          correctKey: 'a',
          grammarPoint: 'Chủ đề của cả đoạn văn tự sự (わたし) → は',
          explanationVi:
            '「わたし」 là nhân vật chính (người kể chuyện xuyên suốt từ đầu đoạn), quay lại mô tả hành động của mình nên dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề nhân vật chính 「わたしは」.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-23',
          number: 23,
          prompt:
            '【{練習|れんしゅう}2・2①】{音楽|おんがく}(___){人|ひと}の{心|こころ}を{優|やさ}しくする。{音楽|おんがく}の{中|なか}では、クラシックのピアノ{曲|きょく}（②）{特|とく}にいいが、ピアノ{曲|きょく}（③）クラシックでなくても、{最近|さいきん}の{若|わか}い{作曲家|さっきょくか}のものも{気|き}に{入|い}っている。そして、わたしは{音楽|おんがく}（④）{好|す}きな{人|ひと}（⑤）{好|す}きだ。{音楽|おんがく}（⑥）{好|す}きな{人|ひと}（⑦）、きっと{音楽|おんがく}と{同|おな}じようにわたしの{心|こころ}を{優|やさ}しくしてくれるだろうと{思|おも}う。',
          translationVi: 'Âm nhạc làm dịu dàng trái tim con người.',
          correctKey: 'a',
          grammarPoint: 'Nêu chân lý/nhận định chung về chủ đề 「音楽」 → は',
          explanationVi:
            'Câu mở đầu nêu định nghĩa/nhận định khái quát về chủ đề 「音楽」 → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề khái quát.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-24',
          number: 24,
          prompt:
            '【{練習|れんしゅう}2・2②】{音楽|おんがく}の{中|なか}では、クラシックのピアノ{曲|きょく}(___){特|とく}にいいが、',
          translationVi: 'Trong các loại âm nhạc, bản nhạc piano cổ điển thì đặc biệt hay, nhưng...',
          correctKey: 'b',
          grammarPoint: 'Chọn ra một đối tượng tiêu biểu trong phạm vi 「～の中では」 → が',
          explanationVi:
            'Trong phạm vi 「音楽の中では」 (trong số âm nhạc), chỉ ra thứ đặc biệt hay nhất (câu trả lời cho "Cái nào hay?") → dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chỉ định đối tượng nổi bật trong một nhóm.' },
          ],
        },
        {
          id: 'skb-p3-l09-25',
          number: 25,
          prompt:
            '【{練習|れんしゅう}2・2③】クラシックのピアノ{曲|きょく}が{特|とく}にいいが、ピアノ{曲|きょく}(___)クラシックでなくても、{最近|さいきん}の{若|わか}い{作曲家|さっきょくか}のものも{気|き}に{入|い}っている。',
          translationVi: '...nhưng về nhạc piano thì dù không phải nhạc cổ điển, tôi cũng thích cả nhạc của các nhà soạn nhạc trẻ gần đây.',
          correctKey: 'a',
          grammarPoint: 'Chủ đề đã xuất hiện (ピアノ曲) + đối chiếu → は',
          explanationVi:
            '「ピアノ曲」 vừa được nhắc đến ở vế trước, nay đưa ra làm chủ đề để nói tiếp về ngoại lệ/mở rộng → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề vừa nhắc đến.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-26',
          number: 26,
          prompt:
            '【{練習|れんしゅう}2・2④】そして、わたしは{音楽|おんがく}(___){好|す}きな{人|ひと}（⑤）{好|す}きだ。',
          translationVi: 'Và tôi thích những người yêu thích âm nhạc.',
          correctKey: 'b',
          grammarPoint: 'Đối tượng của 「好き」 trong mệnh đề định ngữ (音楽が好きな人) → が',
          explanationVi:
            'Tính từ 「好きだ」 đi với trợ từ **が** (「音楽が好きな人」).',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Trong mệnh đề định ngữ không dùng は.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: 音楽が好き.' },
          ],
        },
        {
          id: 'skb-p3-l09-27',
          number: 27,
          prompt:
            '【{練習|れんしゅう}2・2⑤】そして、わたしは{音楽|おんがく}が{好|す}きな{人|ひと}(___){好|す}きだ。',
          translationVi: 'Và tôi thích những người yêu thích âm nhạc.',
          correctKey: 'b',
          grammarPoint: 'Đối tượng của 「好きだ」 ở vị ngữ chính → が',
          explanationVi:
            'Mẫu câu 「わたしは X が好きだ」 (tôi thích X) dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Trừ trường hợp đối chiếu, 「～が好きだ」 dùng が.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: わたしは〜が好きだ.' },
          ],
        },
        {
          id: 'skb-p3-l09-28',
          number: 28,
          prompt:
            '【{練習|れんしゅう}2・2⑥】{音楽|おんがく}(___){好|す}きな{人|ひと}（⑦）、きっと{音楽|おんがく}と{同|おな}じようにわたしの{心|こころ}を{優|やさ}しくしてくれるだろうと{思|おも}う。',
          translationVi: 'Những người thích âm nhạc thì chắc chắn cũng sẽ làm trái tim tôi dịu dàng giống như âm nhạc.',
          correctKey: 'b',
          grammarPoint: 'Đối tượng của 「好き」 trong mệnh đề định ngữ → が',
          explanationVi:
            'Giống ④, trong mệnh đề định ngữ 「音楽が好きな人」 luôn dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: 音楽が好きな人.' },
          ],
        },
        {
          id: 'skb-p3-l09-29',
          number: 29,
          prompt:
            '【{練習|れんしゅう}2・2⑦】{音楽|おんがく}が{好|す}きな{人|ひと}(___)、きっと{音楽|おんがく}と{同|おな}じようにわたしの{心|こころ}を{優|やさ}しくしてくれるだろうと{思|おも}う。',
          translationVi: 'Những người thích âm nhạc thì chắc chắn cũng sẽ làm trái tim tôi dịu dàng giống như âm nhạc.',
          correctKey: 'a',
          grammarPoint: 'Nhắc lại đối tượng vừa nêu để đưa ra nhận định/suy đoán → は',
          explanationVi:
            '「音楽が好きな人」 đã được giới thiệu ở câu trước, nay trở thành chủ đề để người viết nêu suy nghĩ/phán đoán ở câu cuối → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề đã nêu ở câu trước.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-30',
          number: 30,
          prompt:
            '【{練習|れんしゅう}2・3①】{君|きみ}は{広島|ひろしま}に{行|い}ったことがありますか。{広島|ひろしま}の{原爆|げんばく}ドーム(___){世界遺産|せかいいさん}にも{指定|してい}されています。{日本|にほん}には{世界遺産|せかいいさん}（②）10{数|すう}か{所|しょ}あり、いろいろな{国|くに}の{人|ひと}（③）{訪|おとず}れますが、{近代|きんだい}の{戦争|せんそう}のきずあとを{世界遺産|せかいいさん}にしているの（④）ここだけなので、ぜひ{一度|いちど}{見|み}に{行|い}ってみるといいでしょう。',
          translationVi: 'Bạn đã từng đến Hiroshima chưa? Mái vòm bom nguyên tử ở Hiroshima cũng được công nhận là Di sản Thế giới đấy.',
          correctKey: 'a',
          grammarPoint: 'Nêu chủ đề liên quan đến 「広島」 vừa hỏi → は',
          explanationVi:
            'Sau khi hỏi về Hiroshima, người viết nêu 「広島の原爆ドーム」 làm chủ đề giải thích thông tin về nó → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề của câu giới thiệu thông tin.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-31',
          number: 31,
          prompt:
            '【{練習|れんしゅう}2・3②】{日本|にほん}には{世界遺産|せかいいさん}(___)10{数|すう}か{所|しょ}あり、',
          translationVi: 'Ở Nhật Bản có hơn mười di sản thế giới...',
          correctKey: 'b',
          grammarPoint: 'Đáp án chính thức: が / は đều được',
          explanationVi:
            'Theo đáp án chính thức (が / は): Có thể dùng **が** theo mẫu tồn tại 「日本には〜がある」, hoặc dùng **は** vì 「世界遺産」 đã xuất hiện ở câu trước và mang sắc thái liệt kê/giới hạn số lượng.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng (が/は đều đúng): Chủ đề đã nhắc ở câu trước.' },
            { key: 'b', text: 'が', noteVi: 'Đúng (が/は đều đúng): Mẫu câu tồn tại 「Nには〜がある」.' },
          ],
        },
        {
          id: 'skb-p3-l09-32',
          number: 32,
          prompt:
            '【{練習|れんしゅう}2・3③】いろいろな{国|くに}の{人|ひと}(___){訪|おとず}れますが、',
          translationVi: '...và có người từ nhiều quốc gia đến tham quan, nhưng...',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ mới chưa xác định (いろいろな国の人) → が',
          explanationVi:
            '「いろいろな国の人」 là đối tượng mới, mang tính liệt kê chung, không phải chủ đề → dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ mới, bất định.' },
          ],
        },
        {
          id: 'skb-p3-l09-33',
          number: 33,
          prompt:
            '【{練習|れんしゅう}2・3④】{近代|きんだい}の{戦争|せんそう}のきずあとを{世界遺産|せかいいさん}にしているの(___)ここだけなので、ぜひ{一度|いちど}{見|み}に{行|い}ってみるといいでしょう。',
          translationVi: '...nơi biến dấu tích chiến tranh cận đại thành di sản thế giới thì chỉ có ở đây thôi, nên bạn nhất định hãy thử đến xem một lần nhé.',
          correctKey: 'a',
          grammarPoint: 'Nhấn mạnh vế vị ngữ (〜のは〜だけだ) → は',
          explanationVi:
            'Cấu trúc nhấn mạnh phần vị ngữ 「〜のはここだけだ」 luôn dùng **は** sau 「の」.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Cấu trúc nhấn mạnh 「～のは〜だけだ」.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-34',
          number: 34,
          prompt:
            '【{練習|れんしゅう}2・4①】いつだったかわたし(___){連絡|れんらく}せずに{遅|おそ}く{帰|かえ}ったので、{父|ちち}にしかられた。{父|ちち}（②）とても{心配|しんぱい}したらしい。もともとうちの{父|ちち}（③）{母|はは}より{心配性|しんぱいしょう}で、{何|なに}かとしんぱいすること（④）{多|おお}い。その{父|ちち}（⑤）、ある{日|ひ}から{突然|とつぜん}、{性格|せいかく}（⑥）{変|か}わったように{何|なに}も{心配|しんぱい}しなくなった。これにはわたしより{母|はは}の{方|ほう}（⑦）{驚|おどろ}いたようだ。',
          translationVi: 'Chẳng nhớ hôm nào đó, vì tôi về muộn mà không liên lạc nên bị bố mắng.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ của mệnh đề nguyên nhân 「～ので」 (khác chủ đề? hay kể chuyện quá khứ) → が',
          explanationVi:
            '「いつだったか〜」 mở đầu câu chuyện hồi tưởng, và trong mệnh đề phụ 「わたしが連絡せずに遅く帰ったので」 (vì tôi về muộn nên bị bố mắng — bị động/nguyên nhân), dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Đây là mệnh đề phụ nêu lý do cụ thể trong hồi ức.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề nguyên nhân 「～ので」.' },
          ],
        },
        {
          id: 'skb-p3-l09-35',
          number: 35,
          prompt:
            '【{練習|れんしゅう}2・4②】{父|ちち}に{しかられた|叱られた}。{父|ちち}(___)とても{心配|しんぱい}したらしい。',
          translationVi: 'Hình như bố đã rất lo lắng.',
          correctKey: 'a',
          grammarPoint: 'Nhắc lại 「父」 làm chủ đề giải thích tâm trạng → は',
          explanationVi:
            '「父」 đã xuất hiện ở câu trước, sang câu này trở thành chủ đề để giải thích lý do bố mắng → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề đã xuất hiện.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-36',
          number: 36,
          prompt:
            '【{練習|れんしゅう}2・4③】もともとうちの{父|ちち}(___){母|はは}より{心配性|しんぱいしょう}で、',
          translationVi: 'Vốn dĩ bố tôi hay lo lắng hơn mẹ...',
          correctKey: 'a',
          grammarPoint: 'Tiếp tục nói về tính cách của chủ đề 「父」 (và so sánh với mẹ) → は',
          explanationVi:
            'Mô tả bản chất/tính cách cố hữu của chủ đề 「うちの父」 (đồng thời đối chiếu với 「母より」) → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Nêu tính chất của chủ đề.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-37',
          number: 37,
          prompt:
            '【{練習|れんしゅう}2・4④】もともとうちの{父|ちち}は{母|はは}より{心配性|しんぱいしょう}で、{何|なに}かとしんぱいすること(___){多|おお}い。',
          translationVi: '...nên hay có nhiều chuyện để lo lắng.',
          correctKey: 'b',
          grammarPoint: 'Cấu trúc 「Xは Yが 多い」 (tính chất của chủ đề X) → が',
          explanationVi:
            'Trong mẫu 「～は～が多い」 (bố hay có nhiều điều lo lắng), chủ ngữ của vị ngữ 「多い」 dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Mẫu 「～は～が多い」.' },
          ],
        },
        {
          id: 'skb-p3-l09-38',
          number: 38,
          prompt:
            '【{練習|れんしゅう}2・4⑤】その{父|ちち}(___)、ある{日|ひ}から{突然|とつぜん}、{性格|せいかく}（⑥）{変|か}わったように{何|なに}も{心配|しんぱい}しなくなった。',
          translationVi: 'Vậy mà người bố ấy, từ một ngày nọ bỗng nhiên không còn lo lắng gì nữa như thể tính cách đã thay đổi.',
          correctKey: 'b',
          grammarPoint: 'Mạch văn thay đổi bất ngờ (ある日から突然) → が',
          explanationVi:
            'Dù 「その父」 đã là chủ đề quen thuộc, nhưng từ đây câu chuyện rẽ ngoặt đột ngột (「ある日から突然…何も心配しなくなった」). Theo quy tắc C.1 (khi mạch văn thay đổi lớn), ta dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai: Không thể hiện được sự chuyển biến đột ngột của câu chuyện.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chuyển biến bất ngờ trong câu chuyện dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-39',
          number: 39,
          prompt:
            '【{練習|れんしゅう}2・4⑥】その{父|ちち}が、ある{日|ひ}から{突然|とつぜん}、{性格|せいかく}(___){変|か}わったように{何|なに}も{心配|しんぱい}しなくなった。',
          translationVi: '...như thể tính cách đã thay đổi.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong mệnh đề phụ so sánh 「～ように」 → が',
          explanationVi:
            '「性格が変わった」 nằm trong mệnh đề phụ 「～ように」, dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề phụ dùng が.' },
          ],
        },
        {
          id: 'skb-p3-l09-40',
          number: 40,
          prompt:
            '【{練習|れんしゅう}2・4⑦】これにはわたしより{母|はは}の{方|ほう}(___){驚|おどろ}いたようだ。',
          translationVi: 'Trước chuyện này, dường như mẹ còn ngạc nhiên hơn cả tôi.',
          correctKey: 'b',
          grammarPoint: 'So sánh 「AよりBのほうが〜」 → が',
          explanationVi:
            'Trong cấu trúc so sánh chỉ đối tượng hơn 「AよりBのほうが…」, luôn dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Mẫu 「AよりBのほうが」.' },
          ],
        },
        {
          id: 'skb-p3-l09-41',
          number: 41,
          prompt:
            '【{練習|れんしゅう}2・5①】「{力|ちから}がある{人|ひと}(___){何|なん}でも{一人|ひとり}で{決|き}めるのではだめだ。{多数決|たすうけつ}で{決|き}めよう。」と、「{多数決|たすうけつ}」という{方法|ほうほう}がよく{使|つか}われる。{多数決|たすうけつ}（②）{民主主義的手段|みんしゅしゅぎてきしゅだん}としてわたしたちの{日常|にちじょう}の{中|なか}に{入|はい}り{込|こ}んでいる。みんなに{同|おな}じ{権利|けんり}（③）あって、{一番|いちばん}{多|おお}く{賛成|さんせい}を{得|え}られた{意見|いけん}（④）{尊重|そんちょう}される。{多数決|たすうけつ}（⑤）{確|たし}かに{民主主義的|みんしゅしゅぎてき}な{方法|ほうほう}ではあるだろう。しかし、ときどき{問題|もんだい}になること（⑥）ある。{少数|しょうすう}の{意見|いけん}（⑦）どうなるか。この{点|てん}も{考|かんが}えられなければならない。{徹底的|てっていてき}に{話|はな}し{合|あ}いを{行|おこな}い、{少数|しょうすう}の{意見|いけん}（⑧）{考慮|こうりょ}されてこそ、{多数決|たすうけつ}が{民主的手段|みんしゅてきしゅだん}になるのだと{思|おも}う。',
          translationVi: '「Không thể để một người có quyền lực tự quyết định mọi thứ một mình được.」',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong câu danh từ hóa 「～のではだめだ」 → が',
          explanationVi:
            '「力がある人が何でも一人で決めるの」 là một mệnh đề danh từ hóa đi với 「ではだめだ」 (chủ ngữ không phải chủ đề của cả câu trích dẫn) → dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề 「～のはだめだ」.' },
          ],
        },
        {
          id: 'skb-p3-l09-42',
          number: 42,
          prompt:
            '【{練習|れんしゅう}2・5②】{多数決|たすうけつ}(___){民主主義的手段|みんしゅしゅぎてきしゅだん}としてわたしたちの{日常|にちじょう}の{中|なか}に{入|はい}り{込|こ}んでいる。',
          translationVi: 'Biểu quyết theo số đông đã đi vào đời sống thường nhật của chúng ta như một phương thức dân chủ.',
          correctKey: 'a',
          grammarPoint: 'Chủ đề chính vừa được giới thiệu ở câu trước → は',
          explanationVi:
            '「多数決」 đã được nêu ở câu trước và trở thành chủ đề chính của đoạn văn → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề chính của đoạn.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-43',
          number: 43,
          prompt:
            '【{練習|れんしゅう}2・5③】みんなに{同|おな}じ{権利|けんり}(___)あって、',
          translationVi: 'Mọi người đều có quyền lợi như nhau...',
          correctKey: 'b',
          grammarPoint: 'Cấu trúc sở hữu/tồn tại 「～に～がある」 → が',
          explanationVi:
            '「みんなに同じ権利があって」 dùng mẫu tồn tại 「～に～がある」 → **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: みんなに〜がある.' },
          ],
        },
        {
          id: 'skb-p3-l09-44',
          number: 44,
          prompt:
            '【{練習|れんしゅう}2・5④】{一番|いちばん}{多|おお}く{賛成|さんせい}を{得|え}られた{意見|いけん}(___){尊重|そんちょう}される。',
          translationVi: '...và ý kiến nhận được nhiều sự tán thành nhất sẽ được tôn trọng.',
          correctKey: 'b',
          grammarPoint: 'Chỉ định đối tượng được chọn (一番多く賛成を得られた意見) → が',
          explanationVi:
            '「一番〜」 mang tính xác định chọn lọc (ý kiến nào được tôn trọng? — chính là ý kiến được nhiều tán thành nhất) nên dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ được chọn lọc với 「一番」.' },
          ],
        },
        {
          id: 'skb-p3-l09-45',
          number: 45,
          prompt:
            '【{練習|れんしゅう}2・5⑤】{多数決|たすうけつ}(___){確|たし}かに{民主主義的|みんしゅしゅぎてき}な{方法|ほうほう}ではあるだろう。',
          translationVi: 'Biểu quyết theo số đông quả thực là một phương pháp mang tính dân chủ.',
          correctKey: 'a',
          grammarPoint: 'Chủ đề chính 「多数決」 trong câu nhượng bộ (～ではあるだろう) → は',
          explanationVi:
            'Đưa chủ đề 「多数決」 ra thừa nhận một mặt trước khi dùng 「しかし」 để phản biện → dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: Chủ đề chính + nhượng bộ.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-46',
          number: 46,
          prompt:
            '【{練習|れんしゅう}2・5⑥】しかし、ときどき{問題|もんだい}になること(___)ある。',
          translationVi: 'Tuy nhiên, đôi khi cũng có lúc trở thành vấn đề.',
          correctKey: 'b',
          grammarPoint: 'Mẫu 「～ことがある」 → が',
          explanationVi:
            'Trong mẫu câu tồn tại/tình huống 「Vることがある」, luôn dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Mẫu 「ことがある」.' },
          ],
        },
        {
          id: 'skb-p3-l09-47',
          number: 47,
          prompt:
            '【{練習|れんしゅう}2・5⑦】{少数|しょうすう}の{意見|いけん}(___)どうなるか。この{点|てん}も{考|かんが}えられなければならない。',
          translationVi: 'Ý kiến của thiểu số thì sẽ ra sao?',
          correctKey: 'a',
          grammarPoint: 'Từ nghi vấn nằm ở vị ngữ (どうなるか) → chủ đề dùng は',
          explanationVi:
            'Giống 練習1・5②, từ nghi vấn 「どうなるか」 nằm ở vị ngữ, nên đối tượng nêu ra để hỏi dùng **は**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Đúng: N は どうなるか.' },
            { key: 'b', text: 'が', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l09-48',
          number: 48,
          prompt:
            '【{練習|れんしゅう}2・5⑧】{徹底的|てっていてき}に{話|はな}し{合|あ}いを{行|おこな}い、{少数|しょうすう}の{意見|いけん}(___){考慮|こうりょ}されてこそ、{多数決|たすうけつ}が{民主的手段|みんしゅてきしゅだん}になるのだと{思|おも}う。',
          translationVi: 'Tôi nghĩ rằng chỉ khi thảo luận triệt để và ý kiến của thiểu số được cân nhắc thì biểu quyết theo số đông mới trở thành phương tiện dân chủ.',
          correctKey: 'b',
          grammarPoint: 'Chủ ngữ trong mệnh đề điều kiện 「～てこそ」 → が',
          explanationVi:
            '「少数の意見が考慮されてこそ」 là mệnh đề điều kiện (khác chủ ngữ với vế sau là 「多数決が」), nên dùng **が**.',
          options: [
            { key: 'a', text: 'は', noteVi: 'Sai.' },
            { key: 'b', text: 'が', noteVi: 'Đúng: Chủ ngữ trong mệnh đề điều kiện 「～てこそ」.' },
          ],
        },
      ],
    },

    // =========================================================================
    // 10課 接続表現
    // =========================================================================
    {
      id: 'skb-p3-l10',
      code: '10課',
      instructionJp:
        '【{第|だい}10{課|か} {接続表現|せつぞくひょうげん}】{文脈|ぶんみゃく}に{合|あ}う{接続表現|せつぞくひょうげん}を{選|えら}びなさい。',
      instructionVi:
        'Bài 10: Từ nối / Biểu hiện liên kết câu trong văn bản (Bài tập 練習1 & 練習2).',
      focusTag: '10課 接続表現',
      questions: [
        // --- 練習1 ---
        {
          id: 'skb-p3-l10-01',
          number: 1,
          prompt:
            '【{練習|れんしゅう}1・1①】DVDを{借|か}りたい。(___)、{近|ちか}くにはDVDを{借|か}りられる{店|みせ}がない。そのような{人|ひと}も{多|おお}いでしょう。（②）、{考|かんが}え{出|だ}されたのが、インターネットでDVDが{借|か}りられるシステムです。',
          translationVi:
            'Muốn thuê DVD. Thế nhưng, ở gần nhà lại không có cửa hàng cho thuê DVD.',
          correctKey: 'b',
          grammarPoint: 'それなのに (thế nhưng — trái ngược với mong muốn/tình huống trước)',
          explanationVi:
            'Vế trước là 「DVDを借りたい」 (muốn thuê DVD), vế sau là 「近くには店がない」 (ở gần lại không có tiệm) — hai vế trái ngược nhau, nên dùng 「それなのに」.',
          options: [
            { key: 'a', text: 'そのうえ', noteVi: 'Sai: Chỉ sự bổ sung thêm, không hợp nghĩa tương phản.' },
            { key: 'b', text: 'それなのに', noteVi: 'Đúng: Thế nhưng (tương phản, đáng tiếc).' },
            { key: 'c', text: 'すると', noteVi: 'Sai: Chỉ kết quả xảy ra ngay sau hành động.' },
          ],
        },
        {
          id: 'skb-p3-l10-02',
          number: 2,
          prompt:
            '【{練習|れんしゅう}1・1②】DVDを{借|か}りたい。それなのに、{近|ちか}くにはDVDを{借|か}りられる{店|みせ}がない。そのような{人|ひと}も{多|おお}いでしょう。(___)、{考|かんが}え{出|だ}されたのが、インターネットでDVDが{借|か}りられるシステムです。',
          translationVi:
            'Chắc cũng có nhiều người như vậy. Vì thế, người ta đã nghĩ ra hệ thống có thể thuê DVD qua mạng.',
          correctKey: 'c',
          grammarPoint: 'そこで (vì thế / do đó — dẫn đến hành động giải quyết vấn đề)',
          explanationVi:
            'Khi nêu một vấn đề/tình huống khó khăn ở trước rồi đưa ra hành động, giải pháp được thực hiện để giải quyết vấn đề đó (「考え出された」), ta dùng **そこで**.',
          options: [
            { key: 'a', text: 'ところで', noteVi: 'Sai: Dùng để chuyển chủ đề.' },
            { key: 'b', text: 'したがって', noteVi: 'Sai: 「したがって」 dùng để rút ra kết luận logic, không dùng cho hành động giải pháp.' },
            { key: 'c', text: 'そこで', noteVi: 'Đúng: Từ lý do/vấn đề đó dẫn đến hành động giải quyết.' },
          ],
        },
        {
          id: 'skb-p3-l10-03',
          number: 3,
          prompt:
            '【{練習|れんしゅう}1・2①】「あそこに{咲|さ}いていた{花|はな}はきれいだったね」と{言|い}われても、{覚|おぼ}えていないことがある。(___)、{記憶|きおく}は{人|ひと}によって{異|こと}なる。（②）、{見|み}たものが{必|かなら}ず{記憶|きおく}に{残|のこ}るとは{限|かぎ}らないのだ。',
          translationVi:
            'Dù có được bảo "Bông hoa nở ở đằng kia đẹp nhỉ", cũng có lúc ta chẳng nhớ gì. Như vậy đấy, trí nhớ khác nhau tùy từng người.',
          correctKey: 'a',
          grammarPoint: 'このように (như thế này / như vậy — tổng kết từ ví dụ vừa nêu)',
          explanationVi:
            'Câu trước đưa ra một ví dụ cụ thể (chuyện bông hoa), câu sau tổng kết lại thành nhận định chung (「記憶は人によって異なる」) → dùng **このように**.',
          options: [
            { key: 'a', text: 'このように', noteVi: 'Đúng: Tổng kết lại từ ví dụ cụ thể vừa nêu.' },
            { key: 'b', text: 'ただ', noteVi: 'Sai: Dùng để bổ sung ngoại lệ hoặc điều chỉnh đánh giá.' },
            { key: 'c', text: 'さて', noteVi: 'Sai: Dùng để chuyển sang bước/chủ đề mới.' },
          ],
        },
        {
          id: 'skb-p3-l10-04',
          number: 4,
          prompt:
            '【{練習|れんしゅう}1・2②】このように、{記憶|きおく}は{人|ひと}によって{異|こと}なる。(___)、{見|み}たものが{必|かなら}ず{記憶|きおく}に{残|のこ}るとは{限|かぎ}らないのだ。',
          translationVi:
            'Nói cách khác (tức là), không phải lúc nào những gì đã nhìn thấy cũng đọng lại trong trí nhớ.',
          correctKey: 'c',
          grammarPoint: 'つまり (tức là / nói cách khác — diễn đạt lại rõ hơn)',
          explanationVi:
            'Câu sau diễn đạt lại câu trước (「記憶は人によって異なる」) theo một cách nói khác dễ hiểu và nhấn mạnh hơn → dùng **つまり**.',
          options: [
            { key: 'a', text: 'ところが', noteVi: 'Sai: Chỉ sự việc bất ngờ trái ngược.' },
            { key: 'b', text: 'あるいは', noteVi: 'Sai: Chỉ sự lựa chọn ("hoặc là").' },
            { key: 'c', text: 'つまり', noteVi: 'Đúng: Diễn đạt lại bằng lời khác (tức là).' },
          ],
        },
        {
          id: 'skb-p3-l10-05',
          number: 5,
          prompt:
            '【{練習|れんしゅう}1・3①】{出版物|しゅっぱんぶつ}などのコピーは{私的|してき}な{利用|りよう}だけに{制限|せいげん}されている。(___)、ほかの{人|ひと}が{書|か}いた{本|ほん}を{許可|きょか}なくそのままコピーして{多|おお}くの{人|ひと}に{配|くば}ることはできない。（②）、{目|め}の{不自由|ふじゆう}な{人|ひと}のために{点字|てんじ}に{直|なお}すことなどは{認|みと}められている。',
          translationVi:
            'Việc sao chép xuất bản phẩm bị giới hạn chỉ trong phạm vi sử dụng cá nhân. Do đó, không thể tự ý sao chép nguyên văn sách người khác viết rồi phát cho nhiều người được.',
          correctKey: 'c',
          grammarPoint: 'したがって (do đó / vì vậy — suy ra kết luận logic)',
          explanationVi:
            'Từ quy định nêu ở câu 1 (chỉ được dùng cá nhân), câu 2 rút ra kết luận logic tất yếu (không được phép phân phát cho nhiều người) → dùng **したがって**.',
          options: [
            { key: 'a', text: 'あるいは', noteVi: 'Sai: Chỉ lựa chọn.' },
            { key: 'b', text: 'ところが', noteVi: 'Sai: Chỉ nghịch lý bất ngờ.' },
            { key: 'c', text: 'したがって', noteVi: 'Đúng: Rút ra kết luận logic từ tiền đề.' },
          ],
        },
        {
          id: 'skb-p3-l10-06',
          number: 6,
          prompt:
            '【{練習|れんしゅう}1・3②】したがって、ほかの{人|ひと}が{書|か}いた{本|ほん}を{許可|きょか}なくそのままコピーして{多|おお}くの{人|ひと}に{配|くば}ることはできない。(___)、{目|め}の{不自由|ふじゆう}な{人|ひと}のために{点字|てんじ}に{直|なお}すことなどは{認|みと}められている。',
          translationVi:
            'Tuy nhiên (ngoại trừ trường hợp), việc chuyển sang chữ nổi cho người khiếm thị thì vẫn được công nhận.',
          correctKey: 'c',
          grammarPoint: 'ただし (tuy nhiên / ngoại trừ — nêu điều kiện ngoại lệ)',
          explanationVi:
            'Câu trước nêu quy tắc cấm chung, câu sau nêu một trường hợp ngoại lệ được phép → dùng **ただし**.',
          options: [
            { key: 'a', text: 'さらに', noteVi: 'Sai: Chỉ bổ sung thêm cùng chiều.' },
            { key: 'b', text: 'それとも', noteVi: 'Sai: Dùng trong câu hỏi lựa chọn.' },
            { key: 'c', text: 'ただし', noteVi: 'Đúng: Nêu trường hợp ngoại lệ.' },
          ],
        },
        {
          id: 'skb-p3-l10-07',
          number: 7,
          prompt:
            '【{練習|れんしゅう}1・4①】{多|おお}くの{人|ひと}が、どこへ{行|い}くにも{携帯電話|けいたいでんわ}を{持|も}ち{歩|ある}いている。(___)、{携帯電話|けいたいでんわ}は{体|からだ}の{一部|いちぶ}と{言|い}ってもいい。{今|いま}の{携帯電話|けいたいでんわ}は「{電話|でんわ}」という{名前以上|なまえいじょう}の{働|はたら}きをする。（②）、{持|も}ち{主|ぬし}が{今|いま}どこにいるかもわかり、{必要|ひつよう}な{情報|じょうほう}を{送|おく}ってくれる。（③）、{銀行|ぎんこう}の{通帳|つうちょう}のような{役割|やくわり}も{持|も}っている。（④）、わたしは{携帯電話|けいたいでんわ}を{持|も}ちたくはない。この{反抗心|はんこうしん}は{何|なん}なのか。',
          translationVi:
            'Nhiều người đi đâu cũng mang theo điện thoại di động. Có thể nói, điện thoại di động giống như một phần cơ thể vậy.',
          correctKey: 'b',
          grammarPoint: 'いわば (có thể nói là / ví như — dùng cách ví von)',
          explanationVi:
            'Câu sau ví von điện thoại di động là 「体の一部」 (một phần cơ thể) đi kèm với 「～と言ってもいい」 → dùng **いわば**.',
          options: [
            { key: 'a', text: 'しかも', noteVi: 'Sai: Dùng để bổ sung thêm thông tin.' },
            { key: 'b', text: 'いわば', noteVi: 'Đúng: Ví von (có thể nói là).' },
            { key: 'c', text: 'そこで', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l10-08',
          number: 8,
          prompt:
            '【{練習|れんしゅう}1・4②】{今|いま}の{携帯電話|けいたいでんわ}は「{電話|でんわ}」という{名前以上|なまえいじょう}の{働|はたら}きをする。(___)、{持|も}ち{主|ぬし}が{今|いま}どこにいるかもわかり、{必要|ひつよう}な{情報|じょうほう}を{送|おく}ってくれる。',
          translationVi:
            'Chẳng hạn như, nó biết chủ nhân đang ở đâu và gửi đến những thông tin cần thiết.',
          correctKey: 'a',
          grammarPoint: 'たとえば (ví dụ như — đưa ví dụ minh họa cho nhận định trước)',
          explanationVi:
            'Câu trước nói khái quát 「『電話』という名前以上の働きをする」 (làm nhiều việc hơn cái tên điện thoại), câu sau đưa ví dụ cụ thể về chức năng đó → dùng **たとえば**.',
          options: [
            { key: 'a', text: 'たとえば', noteVi: 'Đúng: Đưa ví dụ minh họa cụ thể.' },
            { key: 'b', text: 'なぜなら', noteVi: 'Sai: Chỉ lý do.' },
            { key: 'c', text: 'すると', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l10-09',
          number: 9,
          prompt:
            '【{練習|れんしゅう}1・4③】たとえば、{持|も}ち{主|ぬし}が{今|いま}どこにいるかもわかり、{必要|ひつよう}な{情報|じょうほう}を{送|おく}ってくれる。(___)、{銀行|ぎんこう}の{通帳|つうちょう}のような{役割|やくわり}も{持|も}っている。',
          translationVi:
            'Không chỉ vậy, nó còn có vai trò giống như sổ ngân hàng nữa.',
          correctKey: 'b',
          grammarPoint: 'そればかりでなく (không chỉ thế mà còn — bổ sung thêm chức năng khác)',
          explanationVi:
            'Bổ sung thêm một vai trò khác của điện thoại (đi kèm với 「〜も持っている」) → dùng **そればかりでなく**.',
          options: [
            { key: 'a', text: 'それとも', noteVi: 'Sai: Chỉ lựa chọn ("hay là").' },
            { key: 'b', text: 'そればかりでなく', noteVi: 'Đúng: Không những thế mà còn.' },
            { key: 'c', text: 'つまり', noteVi: 'Sai: Không phải giải thích lại.' },
          ],
        },
        {
          id: 'skb-p3-l10-10',
          number: 10,
          prompt:
            '【{練習|れんしゅう}1・4④】そればかりでなく、{銀行|ぎんこう}の{通帳|つうちょう}のような{役割|やくわり}も{持|も}っている。(___)、わたしは{携帯電話|けいたいでんわ}を{持|も}ちたくはない。この{反抗心|はんこうしん}は{何|なん}なのか。',
          translationVi:
            'Ấy vậy mà, tôi vẫn không muốn mang điện thoại di động. Tâm lý phản kháng này là sao nhỉ?',
          correctKey: 'c',
          grammarPoint: 'それでも (dù vậy vẫn / ấy thế mà vẫn — bất chấp sự thật trước)',
          explanationVi:
            'Dù biết điện thoại tiện lợi đủ đường như đã kể ở trên, nhưng người viết vẫn không muốn dùng (「それでも、持ちたくはない」) → dùng **それでも**.',
          options: [
            { key: 'a', text: 'そのため', noteVi: 'Sai: Chỉ nguyên nhân – kết quả thuận chiều.' },
            { key: 'b', text: 'ただし', noteVi: 'Sai: Chỉ ngoại lệ quy tắc.' },
            { key: 'c', text: 'それでも', noteVi: 'Đúng: Dù vậy vẫn không thay đổi ý định.' },
          ],
        },
        // --- 練習2 ---
        {
          id: 'skb-p3-l10-11',
          number: 11,
          prompt:
            '【{練習|れんしゅう}2・1①】バナナがまだ{青|あお}くて{硬|かた}い{場合|ばあい}はりんごと{一緒|いっしょ}に{保存|ほぞん}しておく。(___)、{早|はや}く{柔|やわ}らかくなる。（②）、りんごからはエチレンという{物質|ぶっしつ}がたくさん{出|で}ているからだ。この{物質|ぶっしつ}がほかの{果物|くだもの}を{柔|やわ}らかく{甘|あま}くするのだ。',
          translationVi:
            'Nếu chuối còn xanh và cứng thì bảo quản chung với táo. Thế là chuối sẽ nhanh mềm.',
          correctKey: 'c',
          grammarPoint: 'すると (thế là / làm thế thì — kết quả tự nhiên xảy ra ngay sau đó)',
          explanationVi:
            'Làm hành động A (để chuối chung với táo), kết quả tự nhiên xảy ra (chuối nhanh mềm) → dùng **すると**.',
          options: [
            { key: 'a', text: '{一方|いっぽう}', noteVi: 'Sai.' },
            { key: 'b', text: 'そこで', noteVi: 'Sai: Chuối nhanh mềm là kết quả tự nhiên, không phải hành động chủ đích tiếp theo.' },
            { key: 'c', text: 'すると', noteVi: 'Đúng: Làm vậy thì kết quả là...' },
            { key: 'd', text: 'なぜなら', noteVi: 'Sai.' },
            { key: 'e', text: 'こうして', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l10-12',
          number: 12,
          prompt:
            '【{練習|れんしゅう}2・1②】すると、{早|はや}く{柔|やわ}らかくなる。(___)、りんごからはエチレンという{物質|ぶっしつ}がたくさん{出|で}ているからだ。この{物質|ぶっしつ}がほかの{果物|くだもの}を{柔|やわ}らかく{甘|あま}くするのだ。',
          translationVi:
            'Bởi vì từ quả táo tiết ra rất nhiều chất gọi là ethylene.',
          correctKey: 'd',
          grammarPoint: 'なぜなら〜からだ (bởi vì — giải thích nguyên nhân)',
          explanationVi:
            'Cuối câu có 「〜からだ」 giải thích nguyên nhân cho hiện tượng chuối nhanh mềm → dùng **なぜなら**.',
          options: [
            { key: 'a', text: '{一方|いっぽう}', noteVi: 'Sai.' },
            { key: 'b', text: 'そこで', noteVi: 'Sai.' },
            { key: 'c', text: 'すると', noteVi: 'Sai.' },
            { key: 'd', text: 'なぜなら', noteVi: 'Đúng: Đi cặp với 「～からだ」 để giải thích lý do.' },
            { key: 'e', text: 'こうして', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l10-13',
          number: 13,
          prompt:
            '【{練習|れんしゅう}2・2①】テレビが{登場|とうじょう}したばかりのころ、「{向|む}こうから{見|み}られている{気|き}がする」という{苦情|くじょう}が{多|おお}く{来|き}たのだそうだ。そのころのテレビ{画面|がめん}は{丸|まる}かった。(___)、{画面|がめん}を{四角|しかく}いものに{変|か}えたら、このような{苦情|くじょう}はなくなった。{目玉|めだま}にしても、カメラのレンズにしても、{丸|まる}いものはこちらをのぞくものだという{意識|いしき}が{働|はたら}く。（②）、{窓|まど}のような{四角|しかく}い{穴|あな}なら、こちらから{眺|なが}めるというテレビの{機能|きのう}と{合|あ}っているというわけだ。（③）、テレビ{画面|がめん}は{丸|まる}ではなくて{四角|しかく}い{形|かたち}が{用|もち}いられるようになったのだという。',
          translationVi:
            'Hồi đó màn hình tivi hình tròn. Vì thế, khi đổi màn hình sang hình vuông thì những phàn nàn như vậy không còn nữa.',
          correctKey: 'b',
          grammarPoint: 'そこで (vì thế — thực hiện hành động giải quyết vấn đề trước đó)',
          explanationVi:
            'Trước đó nêu vấn đề (nhiều lời phàn nàn khi màn hình tròn), tiếp theo là hành động giải quyết (đổi màn hình sang hình vuông) → dùng **そこで**.',
          options: [
            { key: 'a', text: '{一方|いっぽう}', noteVi: 'Sai.' },
            { key: 'b', text: 'そこで', noteVi: 'Đúng: Dẫn đến hành động giải quyết vấn đề.' },
            { key: 'c', text: 'すると', noteVi: 'Sai.' },
            { key: 'd', text: 'なぜなら', noteVi: 'Sai.' },
            { key: 'e', text: 'こうして', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l10-14',
          number: 14,
          prompt:
            '【{練習|れんしゅう}2・2②】{目玉|めだま}にしても、カメラのレンズにしても、{丸|まる}いものはこちらをのぞくものだという{意識|いしき}が{働|はたら}く。(___)、{窓|まど}のような{四角|しかく}い{穴|あな}なら、こちらから{眺|なが}めるというテレビの{機能|きのう}と{合|あ}っているというわけだ。',
          translationVi:
            'Ngược lại (mặt khác), nếu là lỗ hình vuông như cửa sổ thì lại hợp với chức năng của tivi là nhìn ngắm từ phía này.',
          correctKey: 'a',
          grammarPoint: '一方 (mặt khác / ngược lại — đối chiếu hai khía cạnh)',
          explanationVi:
            'Đối chiếu giữa 「丸いもの」 (vật tròn tạo cảm giác bị nhìn trộm) và 「四角い穴」 (hình vuông hợp để nhìn từ phía mình) → dùng **一方**.',
          options: [
            { key: 'a', text: '{一方|いっぽう}', noteVi: 'Đúng: Đối chiếu hai mặt (hình tròn vs hình vuông).' },
            { key: 'b', text: 'そこで', noteVi: 'Sai.' },
            { key: 'c', text: 'すると', noteVi: 'Sai.' },
            { key: 'd', text: 'なぜなら', noteVi: 'Sai.' },
            { key: 'e', text: 'こうして', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l10-15',
          number: 15,
          prompt:
            '【{練習|れんしゅう}2・2③】{一方|いっぽう}、{窓|まど}のような{四角|しかく}い{穴|あな}なら、こちらから{眺|なが}めるというテレビの{機能|きのう}と{合|あ}っているというわけだ。(___)、テレビ{画面|がめん}は{丸|まる}ではなくて{四角|しかく}い{形|かたち}が{用|もち}いられるようになったのだという。',
          translationVi:
            'Nhờ quá trình như thế (vậy là), màn hình tivi đã chuyển sang dùng hình vuông chứ không phải hình tròn.',
          correctKey: 'e',
          grammarPoint: 'こうして (nhờ vậy / trải qua quá trình đó mà — kết luận quá trình)',
          explanationVi:
            'Tổng kết toàn bộ quá trình câu chuyện (từ phàn nàn → đổi sang hình vuông → lý do tâm lý → kết quả cuối cùng được áp dụng rộng rãi) → dùng **こうして**.',
          options: [
            { key: 'a', text: '{一方|いっぽう}', noteVi: 'Sai.' },
            { key: 'b', text: 'そこで', noteVi: 'Sai.' },
            { key: 'c', text: 'すると', noteVi: 'Sai.' },
            { key: 'd', text: 'なぜなら', noteVi: 'Sai.' },
            { key: 'e', text: 'こうして', noteVi: 'Đúng: Tổng kết kết quả sau một quá trình.' },
          ],
        },
      ],
    },
    // =========================================================================
    // 11課 省略・繰り返し・言い換え
    // =========================================================================
    {
      id: 'skb-p3-l11',
      code: '11課',
      instructionJp:
        '【{第|だい}11{課|か} {省略|しょうりゃく}・{繰|く}り{返|かえ}し・{言|い}い{換|か}え】{下線|かせん}の{言葉|ことば}が{省略|しょうりゃく}できるか、また{下線部|かせんぶ}の{主語|しゅご}は{何|なに}かを{選|えら}びなさい。',
      instructionVi:
        'Bài 11: Lược bỏ, lặp lại và diễn đạt lại trong văn bản (Bài tập 練習1 & 練習2).',
      focusTag: '11課 省略・繰り返し・言い換え',
      questions: [
        // --- 練習1 ---
        {
          id: 'skb-p3-l11-01',
          number: 1,
          prompt:
            '【{練習|れんしゅう}1・1】{仕事|しごと}と{生活|せいかつ}のバランスを{保|たも}つのは{難|むずか}しい。[[{仕事|しごと}と{生活|せいかつ}の]]バランスが{崩|くず}れると{体調|たいちょう}にも{影響|えいきょう}する。\n→ {下線部|かせんぶ}「{仕事|しごと}と{生活|せいかつ}の」は{省略|しょうりゃく}できるか？',
          translationVi:
            'Việc giữ cân bằng giữa công việc và cuộc sống thật khó. Nếu sự cân bằng (giữa công việc và cuộc sống) bị phá vỡ thì sẽ ảnh hưởng đến cả thể trạng.',
          correctKey: 'a',
          grammarPoint: 'Lược bỏ phần định ngữ đã rõ ở câu ngay trước',
          explanationVi:
            'Cụm 「仕事と生活の」 vừa được nhắc đến ngay ở câu trước cùng với 「バランス」, nên ở câu sau chỉ cần nói 「バランスが崩れると」 là người đọc hoàn toàn hiểu được — có thể lược bỏ.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Đúng: Có thể lược bỏ thành 「バランスが崩れると」.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-02',
          number: 2,
          prompt:
            '【{練習|れんしゅう}1・2】サイレンが{鳴|な}った。[[サイレンは]]3{回|かい}{鳴|な}った。\n→ {下線部|かせんぶ}「サイレンは」は{省略|しょうりゃく}できるか？',
          translationVi: 'Còi báo động đã reo. (Còi báo động) đã reo 3 lần.',
          correctKey: 'a',
          grammarPoint: 'Lược bỏ chủ ngữ trùng lặp liên tiếp',
          explanationVi:
            'Chủ ngữ 「サイレン」 đã được nêu ở câu 1, câu 2 vẫn giữ nguyên chủ ngữ đó nên có thể lược bỏ 「サイレンは」 thành 「3回鳴った。」.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Đúng: Có thể lược bỏ 「サイレンは」.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-03',
          number: 3,
          prompt:
            '【{練習|れんしゅう}1・3①】この{料理|りょうり}は{豆腐|とうふ}と{卵|たまご}で{作|つく}ります。まず、ボールに[[{豆腐|とうふ}]]を{入|い}れ、はしでかき{混|ま}ぜて{豆腐|とうふ}を{崩|くず}します。\n→ 1つ{目|め}の{下線部|かせんぶ}「ボールに{豆腐|とうふ}を{入|い}れ」の「{豆腐|とうふ}」は{省略|しょうりゃく}できるか？',
          translationVi:
            'Món ăn này làm bằng đậu phụ và trứng. Trước tiên, cho đậu phụ vào bát...',
          correctKey: 'b',
          grammarPoint: 'Không lược bỏ khi có nhiều đối tượng (豆腐と卵) gây mơ hồ',
          explanationVi:
            'Câu 1 nhắc đến cả 「豆腐」 và 「卵」. Nếu lược bỏ 「豆腐」 ở câu 2 thành 「ボールに入れ」 thì người đọc không biết cho đậu phụ hay cho trứng vào bát. Vì vậy không thể lược bỏ.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Sai: Sẽ không rõ cho đậu phụ hay trứng vào bát.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Đúng: Cần nêu rõ là 「豆腐」.' },
          ],
        },
        {
          id: 'skb-p3-l11-04',
          number: 4,
          prompt:
            '【{練習|れんしゅう}1・3②】この{料理|りょうり}は{豆腐|とうふ}と{卵|たまご}で{作|つく}ります。まず、ボールに{豆腐|とうふ}を{入|い}れ、はしでかき{混|ま}ぜて[[{豆腐|とうふ}を]]{崩|くず}します。\n→ 2つ{目|め}の{下線部|かせんぶ}「{豆腐|とうふ}を{崩|くず}します」の「{豆腐|とうふ}を」は{省略|しょうりゃく}できるか？',
          translationVi: '...lấy đũa khuấy trộn làm nát (đậu phụ).',
          correctKey: 'a',
          grammarPoint: 'Lược bỏ tân ngữ đã xác định ngay ở vế trước trong cùng câu',
          explanationVi:
            'Ngay ở vế trước trong cùng một câu đã nói 「ボールに豆腐を入れ」, nên vế sau 「はしでかき混ぜて崩します」 tự động hiểu là làm nát đậu phụ — có thể lược bỏ 「豆腐を」.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Đúng: Có thể lược bỏ thành 「はしでかき混ぜて崩します」.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-05',
          number: 5,
          prompt:
            '【{練習|れんしゅう}1・4】「{世界|せかい}どこでもトラベル」という{番組|ばんぐみ}はとても{人気|にんき}がある。この{番組|ばんぐみ}はクラスのほとんどの{人|ひと}が{見|み}ている。わたしも[[この{番組|ばんぐみ}を]]{毎週|まいしゅう}{楽|たの}しみにしている。\n→ {下線部|かせんぶ}「この{番組|ばんぐみ}を」は{省略|しょうりゃく}できるか？',
          translationVi:
            'Chương trình "Du lịch khắp thế giới" rất được yêu thích. Chương trình này hầu hết mọi người trong lớp đều xem. Tôi cũng mong chờ (chương trình này) mỗi tuần.',
          correctKey: 'a',
          grammarPoint: 'Lược bỏ tân ngữ trùng với chủ đề đang bàn luận',
          explanationVi:
            'Cả đoạn đều nói về 「この番組」. Ở câu 3 chỉ cần nói 「わたしも毎週楽しみにしている」 là hoàn toàn tự nhiên và rõ nghĩa — có thể lược bỏ.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Đúng: Có thể lược bỏ 「この番組を」.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-06',
          number: 6,
          prompt:
            '【{練習|れんしゅう}1・5】ストレスという{言葉|ことば}を{最初|さいしょ}に{使|つか}ったカナダのハンス・セリエ{博士|はかせ}によれば、{心|こころ}と{体|からだ}は{別々|べつべつ}のものではなく、{心|こころ}で{起|お}きたことは[[{体|からだ}に]]{影響|えいきょう}を{及|およ}ぼし、[[{体|からだ}で]]{起|お}きたことは[[{心|こころ}に]]{影響|えいきょう}を{与|あた}える。したがって、{心身|しんしん}の{健康|けんこう}を{考|かんが}えるとき、[[ストレスを]]どう{扱|あつか}うかは{大切|たいせつ}なことである。\n→ {下線部|かせんぶ}「{体|からだ}に」「{体|からだ}で」「{心|こころ}に」「ストレスを」は{省略|しょうりゃく}できるか？',
          translationVi:
            '...những gì xảy ra ở tâm trí sẽ ảnh hưởng đến cơ thể, và những gì xảy ra ở cơ thể sẽ tác động đến tâm trí. Do đó, khi nghĩ về sức khỏe tâm thân, việc xử lý stress thế nào là điều quan trọng.',
          correctKey: 'b',
          grammarPoint: 'Không thể lược bỏ khi có cấu trúc đối chiếu (心 ↔ 体) hoặc đổi chủ đề (ストレス)',
          explanationVi:
            'Ở câu 1 có sự đối chiếu chéo giữa 「心」 và 「体」 nên không thể lược bỏ các từ này. Ở câu 2, 「ストレス」 không phải chủ đề của câu trước mà là đối tượng được đưa ra kết luận, nên cũng không thể lược bỏ.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Sai: Lược bỏ sẽ làm mất nghĩa đối chiếu và chủ thể.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Đúng: Tất cả các chỗ gạch chân đều không thể lược bỏ.' },
          ],
        },
        {
          id: 'skb-p3-l11-07',
          number: 7,
          prompt:
            '【{練習|れんしゅう}1・6】{睡眠|すいみん}にはレム{睡眠|すいみん}とノンレム{睡眠|すいみん}がある。[[レム{睡眠|すいみん}は]]、{体|からだ}は{休|やす}んでいるが{脳|のう}は{覚|さ}めている{眠|ねむ}りのことである。\n→ {下線部|かせんぶ}「レム{睡眠|すいみん}は」は{省略|しょうりゃく}できるか？',
          translationVi:
            'Giấc ngủ gồm có giấc ngủ REM và giấc ngủ non-REM. Giấc ngủ REM là giấc ngủ mà cơ thể nghỉ ngơi nhưng não vẫn tỉnh táo.',
          correctKey: 'b',
          grammarPoint: 'Không thể lược bỏ khi câu trước liệt kê 2 đối tượng (AとB)',
          explanationVi:
            'Câu 1 giới thiệu cả 「レム睡眠」 và 「ノンレム睡眠」. Nếu lược bỏ 「レム睡眠は」 ở câu 2, người đọc không biết đang định nghĩa loại giấc ngủ nào.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Sai: Có 2 đối tượng được nêu ở câu trước.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Đúng: Phải nêu rõ là 「レム睡眠は」.' },
          ],
        },
        {
          id: 'skb-p3-l11-08',
          number: 8,
          prompt:
            '【{練習|れんしゅう}1・7①】わたしが{住|す}んでいる{所|ところ}は{小|ちい}さい{村|むら}のはずれだ。[[わたしが{住|住|す}んでいる{所|ところ}は]]{周囲|しゅうい}に{人家|じんか}がない{寂|さび}しい{所|ところ}である。{人家|じんか}は15{分|ふん}{歩|ある}いた{所|ところ}にやっと1{軒|けん}ある。\n→ 1つ{目|め}の{下線部|かせんぶ}「わたしが{住|す}んでいる{所|ところ}は」は{省略|しょうりゃく}できるか？',
          translationVi:
            'Nơi tôi đang sống nằm ở rìa một ngôi làng nhỏ. (Nơi tôi đang sống) là một nơi vắng vẻ xung quanh không có nhà dân.',
          correctKey: 'a',
          grammarPoint: 'Lược bỏ chủ đề giống hệt câu trước',
          explanationVi:
            'Chủ đề của câu 1 và câu 2 giống hệt nhau (「わたしが住んでいる所は」), nên ở câu 2 có thể lược bỏ thành 「周囲に人家がない寂しい所である。」.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Đúng: Chủ đề trùng hoàn toàn với câu 1.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-09',
          number: 9,
          prompt:
            '【{練習|れんしゅう}1・7②】わたしが{住|す}んでいる{所|ところ}は{小|ちい}さい{村|むら}のはずれだ。わたしが{住|す}んでいる{所|ところ}は{周囲|しゅうい}に{人家|じんか}がない{寂|さび}しい{所|ところ}である。[[{人家|じんか}は]]15{分|ふん}{歩|ある}いた{所|ところ}にやっと1{軒|けん}ある。\n→ 2つ{目|め}の{下線部|かせんぶ}「{人家|じんか}は」は{省略|しょうりゃく}できるか？',
          translationVi: 'Nhà dân thì đi bộ 15 phút mới thấy lác đác 1 căn.',
          correctKey: 'b',
          grammarPoint: 'Chuyển sang chủ đề mới (人家) ở câu 3 → không thể lược bỏ',
          explanationVi:
            'Câu 2 chủ đề là 「わたしが住んでいる所」, sang câu 3 chủ đề đổi thành 「人家」 (nhà dân). Theo quy tắc, khi chủ đề thay đổi ở câu tiếp theo thì không được lược bỏ.',
          options: [
            { key: 'a', text: '{省略|しょうりゃく}できる', noteVi: 'Sai: Nếu lược bỏ sẽ hiểu nhầm chủ ngữ vẫn là 「わたしが住んでいる所」.' },
            { key: 'b', text: '{省略|しょうりゃく}できない', noteVi: 'Đúng: Đổi chủ đề sang 「人家」 nên bắt buộc giữ lại.' },
          ],
        },
        // --- 練習2 ---
        {
          id: 'skb-p3-l11-10',
          number: 10,
          prompt:
            '【{練習|れんしゅう}2・1①】{山田|やまだ}さん、ごぶさたしています。お{宅|たく}のみなさんはお{元気|げんき}ですか。おととし[[①お{会|あ}いした]]ときには、{年内|ねんない}に{仕事|しごと}でスイスに[[②{行|い}かれる]]とのことでしたが、その後、またどこかに[[③{出張|しゅっちょう}されました]]か。\n{実|じつ}は、わたしも{先日|せんじつ}、スイスに{行|い}ってまいりました。{本当|ほんとう}に{美|うつく}しい[[④{国|くに}ですね]]。あちこち[[⑤{見|み}て{回|まわ}りました]]。スイスにいとこが{住|す}んでいるので、{何|なに}かと[[⑥{世話|せわ}してくれました]]。いとこは{今度|こんど}は、{日本|にほん}で[[⑦{仕事|しごと}をする]]のだそうで、{久|ひさ}しぶりに{日本|にほん}に{帰|かえ}れると{言|い}って、[[⑧{喜|よろこ}んでいました]]。\n→ ①「お{会|あ}いした」の{主語|しゅご}はどれか？',
          translationVi: 'Lần trước khi (tôi) gặp (anh/chị) cách đây hai năm...',
          correctKey: 'a',
          grammarPoint: 'Khiêm nhường ngữ 「お会いする」 → chủ ngữ là người viết (わたし)',
          explanationVi:
            '「お会いする」 là khiêm nhường ngữ (謙譲語) của 「会う」, hạ thấp hành động của người viết khi gặp anh Yamada. Vì vậy chủ ngữ là **わたし**.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Đúng: 「お～する」 là khiêm nhường ngữ của người viết.' },
            { key: 'b', text: '{山田|やまだ}さん', noteVi: 'Sai: Với anh Yamada phải dùng tôn kính ngữ.' },
            { key: 'c', text: 'お{宅|たく}のみなさん', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-11',
          number: 11,
          prompt:
            '【{練習|れんしゅう}2・1②】おととしお{会|あ}いしたときには、{年内|ねんない}に{仕事|しごと}でスイスに[[②{行|い}かれる]]とのことでしたが、\n→ ②「{行|い}かれる」の{主語|しゅご}はどれか？',
          translationVi: '...nghe nói trong năm đó (anh Yamada) sẽ đi Thụy Sĩ công tác...',
          correctKey: 'b',
          grammarPoint: 'Tôn kính ngữ 「行かれる」 → chủ ngữ là người nhận thư (山田さん)',
          explanationVi:
            '「行かれる」 là thể tôn kính (尊敬語) của 「行く」, dùng cho hành động của người nhận thư là **山田さん**.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Sai: Không dùng tôn kính ngữ cho bản thân.' },
            { key: 'b', text: '{山田|やまだ}さん', noteVi: 'Đúng: Tôn kính ngữ chỉ hành động của anh Yamada.' },
            { key: 'c', text: 'いとこ', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-12',
          number: 12,
          prompt:
            '【{練習|れんしゅう}2・1③】その後、またどこかに[[③{出張|しゅっちょう}されました]]か。\n→ ③「{出張|しゅっちょう}されました」の{主語|しゅご}はどれか？',
          translationVi: '...sau đó, (anh Yamada) lại có đi công tác ở đâu nữa không?',
          correctKey: 'b',
          grammarPoint: 'Tôn kính ngữ 「出張される」 → chủ ngữ là 「山田さん」',
          explanationVi:
            '「出張される」 là tôn kính ngữ, hỏi về người nhận thư là **山田さん**.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Sai.' },
            { key: 'b', text: '{山田|やまだ}さん', noteVi: 'Đúng: Tôn kính ngữ hỏi thăm anh Yamada.' },
            { key: 'c', text: 'お{宅|たく}のみなさん', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-13',
          number: 13,
          prompt:
            '【{練習|れんしゅう}2・1④】{実|じつ}は、わたしも{先日|せんじつ}、スイスに{行|い}ってまいりました。{本当|ほんとう}に{美|うつく}しい[[④{国|くに}ですね]]。\n→ ④「{国|くに}ですね」の{主語|しゅご}はどれか？',
          translationVi: 'Thật sự là một đất nước (Thụy Sĩ) xinh đẹp nhỉ.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ ngầm từ câu trước → スイス',
          explanationVi:
            'Câu trước vừa nhắc 「スイスに行ってまいりました」, nên 「本当に美しい国ですね」 có chủ ngữ là **スイス** (Thụy Sĩ là một đất nước thật đẹp).',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Sai.' },
            { key: 'b', text: '{日本|にほん}', noteVi: 'Sai.' },
            { key: 'c', text: 'スイス', noteVi: 'Đúng: 「スイスは本当に美しい国ですね」.' },
          ],
        },
        {
          id: 'skb-p3-l11-14',
          number: 14,
          prompt:
            '【{練習|れんしゅう}2・1⑤】{実|じつ}は、わたしも{先日|せんじつ}、スイスに{行|い}ってまいりました。{本当|ほんとう}に{美|うつく}しい{国|くに}ですね。あちこち[[⑤{見|み}て{回|まわ}りました]]。\n→ ⑤「{見|み}て{回|まわ}りました」の{主語|しゅご}はどれか？',
          translationVi: '(Tôi) đã đi tham quan khắp nơi.',
          correctKey: 'a',
          grammarPoint: 'Kể lại trải nghiệm chuyến đi của bản thân → わたし',
          explanationVi:
            'Người viết tiếp tục kể về chuyến đi Thụy Sĩ của mình (「わたしも先日、スイスに行ってまいりました」) → chủ ngữ là **わたし**.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Đúng: Hành động của người viết khi đi Thụy Sĩ.' },
            { key: 'b', text: '{山田|やまだ}さん', noteVi: 'Sai.' },
            { key: 'c', text: 'いとこ', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-15',
          number: 15,
          prompt:
            '【{練習|れんしゅう}2・1⑥】スイスにいとこが{住|す}んでいるので、{何|なに}かと[[⑥{世話|せわ}してくれました]]。\n→ ⑥「{世話|せわ}してくれました」の{主語|しゅご}はどれか？',
          translationVi: 'Vì anh/chị họ sống ở Thụy Sĩ nên (anh/chị họ) đã chăm sóc giúp đỡ đủ điều cho tôi.',
          correctKey: 'c',
          grammarPoint: '「～てくれた」 → chủ ngữ là người thực hiện hành động giúp đỡ (いとこ)',
          explanationVi:
            'Động từ 「世話してくれた」 có hướng hành động từ người khác đến người viết (わたし). Người sống ở Thụy Sĩ giúp đỡ tôi chính là **いとこ**.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Sai: わたし là người nhận sự giúp đỡ.' },
            { key: 'b', text: '{山田|やまだ}さん', noteVi: 'Sai.' },
            { key: 'c', text: 'いとこ', noteVi: 'Đúng: いとこがわたしを世話してくれた.' },
          ],
        },
        {
          id: 'skb-p3-l11-16',
          number: 16,
          prompt:
            '【{練習|れんしゅう}2・1⑦】いとこは{今度|こんど}は、{日本|にほん}で[[⑦{仕事|しごと}をする]]のだそうで、\n→ ⑦「{仕事|しごと}をする」の{主語|しゅご}はどれか？',
          translationVi: 'Nghe nói lần tới người anh/chị họ đó sẽ làm việc ở Nhật Bản...',
          correctKey: 'c',
          grammarPoint: 'Chủ đề được nêu ngay đầu câu 「いとこは」 → いとこ',
          explanationVi:
            'Chủ ngữ 「いとこは」 đứng rõ ở đầu câu → **いとこ**.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Sai.' },
            { key: 'b', text: '{山田|やまだ}さん', noteVi: 'Sai.' },
            { key: 'c', text: 'いとこ', noteVi: 'Đúng: いとこは日本で仕事をする.' },
          ],
        },
        {
          id: 'skb-p3-l11-17',
          number: 17,
          prompt:
            '【{練習|れんしゅう}2・1⑧】いとこは{今度|こんど}は、{日本|にほん}で{仕事|しごと}をするのだそうで、{久|ひさ}しぶりに{日本|にほん}に{帰|かえ}れると{言|い}って、[[⑧{喜|よろこ}んでいました]]。\n→ ⑧「{喜|よろこ}んでいました」の{主語|しゅご}はどれか？',
          translationVi: '...nói rằng lâu lắm rồi mới được về Nhật nên (anh/chị họ) rất vui mừng.',
          correctKey: 'c',
          grammarPoint: 'Tiếp tục chủ đề 「いとこは」 + 「～ていました」 → いとこ',
          explanationVi:
            'Vẫn giữ nguyên chủ ngữ 「いとこ」 trong cùng câu, đồng thời 「喜んでいた」 (thể ている của cảm xúc) dùng cho ngôi thứ ba → **いとこ**.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Sai.' },
            { key: 'b', text: '{山田|やまだ}さん', noteVi: 'Sai.' },
            { key: 'c', text: 'いとこ', noteVi: 'Đúng: Chủ ngữ vẫn là いとこ.' },
          ],
        },
        {
          id: 'skb-p3-l11-18',
          number: 18,
          prompt:
            '【{練習|れんしゅう}2・2①】「コピーアンドペースト（コピペ）」という{言葉|ことば}が{話題|わだい}になっている。[[①「コピーしてはりつける」という{意味|いみ}だ]]。{元|もと}はパソコン{用語|ようご}だが、このごろは「ほかの{人|ひと}が{書|か}いて、ウェブ{上|じょう}に[[②{載|の}せた]]ものを、そのままコピーして{自分|じぶん}の{文章|ぶんしょう}の{中|なか}に{使|つか}う」という{意味|いみ}で[[③{使|つか}われる]]ことが{多|おお}い。「コピペ{論文|ろんぶん}はだめです。{自分|じぶん}の{言葉|ことば}で{書|か}きなさい」と[[④{言|い}って]]、{大学|だいがく}の{先生|せんせい}たちもこれを{禁止|きんし}しているが、なかなか[[⑤なくならない]]。{最近|さいきん}は{不正|ふせい}なコピペが{行|おこな}われていないかどうかを{調|しら}べるソフトが{作|つく}られているようだ。{大|おお}いに[[⑥{役立|やくだ}つ]]と{期待|きたい}される。\n→ ①「『コピーしてはりつける』という{意味|いみ}だ」の{主語|しゅご}はどれか？',
          translationVi: 'Từ "copy and paste (copipe)" đang trở thành chủ đề bàn tán. (Nó) có nghĩa là "sao chép rồi dán vào".',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ lược bỏ giống câu trước → 「コピーアンドペースト（コピペ）」という言葉',
          explanationVi:
            'Câu 1 vừa giới thiệu 「『コピーアンドペースト（コピペ）』という言葉」, câu 2 giải thích ý nghĩa của chính từ đó nên lược bỏ chủ ngữ **「コピーアンドペースト（コピペ）」という言葉**.',
          options: [
            { key: 'a', text: '「コピーアンドペースト（コピペ）」という{言葉|ことば}', noteVi: 'Đúng: Câu 2 giải thích nghĩa của từ vừa nêu ở câu 1.' },
            { key: 'b', text: 'パソコン{用語|ようご}', noteVi: 'Sai.' },
            { key: 'c', text: 'コピペ{論文|ろんぶん}', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-19',
          number: 19,
          prompt:
            '【{練習|れんしゅう}2・2②】「ほかの{人|ひと}が{書|か}いて、ウェブ{上|じょう}に[[②{載|の}せた]]ものを、\n→ ②「{載|の}せた」の{主語|しゅご}はどれか？',
          translationVi: '...những thứ mà người khác viết và (người khác) đăng lên mạng...',
          correctKey: 'b',
          grammarPoint: '「ほかの人が書いて、〜載せたもの」 → ほかの人',
          explanationVi:
            'Hai động từ 「書いて」 và 「載せた」 nối với nhau bằng dạng て trong cùng mệnh đề định ngữ, cùng chung chủ ngữ là **ほかの人**.',
          options: [
            { key: 'a', text: '「コピーアンドペースト（コピペ）」という{言葉|ことば}', noteVi: 'Sai.' },
            { key: 'b', text: 'ほかの{人|ひと}', noteVi: 'Đúng: ほかの人が書いて、ウェブ上に載せた.' },
            { key: 'c', text: '{大学|だいがく}の{先生|せんせい}たち', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-20',
          number: 20,
          prompt:
            '【{練習|れんしゅう}2・2③】{元|もと}はパソコン{用語|ようご}だが、このごろは「ほかの{人|ひと}が{書|か}いて、ウェブ{上|じょう}に{載|の}せたものを、そのままコピーして{自分|じぶん}の{文章|ぶんしょう}の{中|なか}に{使|つか}う」という{意味|いみ}で[[③{使|つか}われる]]ことが{多|おお}い。\n→ ③「{使|つか}われる」の{主語|しゅご}はどれか？',
          translationVi: '...gần đây (từ "copipe") thường được dùng với nghĩa là...',
          correctKey: 'a',
          grammarPoint: 'Chủ đề chính của câu 「元はパソコン用語だが」 → 「コピーアンドペースト（コピペ）」という言葉',
          explanationVi:
            'Chủ ngữ của cả câu (vốn là thuật ngữ máy tính, nhưng gần đây được dùng với nghĩa...) vẫn là **「コピーアンドペースト（コピペ）」という言葉**.',
          options: [
            { key: 'a', text: '「コピーアンドペースト（コピペ）」という{言葉|ことば}', noteVi: 'Đúng: Từ này được sử dụng với nghĩa...' },
            { key: 'b', text: 'ほかの{人|ひと}', noteVi: 'Sai.' },
            { key: 'c', text: 'コピペ{論文|ろんぶん}', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-21',
          number: 21,
          prompt:
            '【{練習|れんしゅう}2・2④】「コピペ{論文|ろんぶん}はだめです。{自分|じぶん}の{言葉|ことば}で{書|か}きなさい」と[[④{言|い}って]]、{大学|だいがく}の{先生|せんせい}たちもこれを{禁止|きんし}しているが、\n→ ④「{言|い}って」の{主語|しゅご}はどれか？',
          translationVi: 'Các giảng viên đại học cũng nói rằng "Không được viết luận văn copipe..." và cấm việc này...',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ của vế sau 「大学の先生たちも」 là chủ ngữ của cả hai động từ 「言って…禁止している」',
          explanationVi:
            'Người nói câu 「コピペ論文はだめです…」 và cấm đoán việc đó chính là **大学の先生たち**.',
          options: [
            { key: 'a', text: 'ほかの{人|ひと}', noteVi: 'Sai.' },
            { key: 'b', text: 'コピペ{論文|ろんぶん}', noteVi: 'Sai.' },
            { key: 'c', text: '{大学|だいがく}の{先生|せんせい}たち', noteVi: 'Đúng: Giảng viên đại học nói và cấm.' },
          ],
        },
        {
          id: 'skb-p3-l11-22',
          number: 22,
          prompt:
            '【{練習|れんしゅう}2・2⑤】「コピペ{論文|ろんぶん}はだめです。{自分|じぶん}の{言葉|ことば}で{書|か}きなさい」と{言|い}って、{大学|だいがく}の{先生|せんせい}たちもこれを{禁止|きんし}しているが、なかなか[[⑤なくならない]]。\n→ ⑤「なくならない」の{主語|しゅご}はどれか？',
          translationVi: '...nhưng (luận văn copipe) mãi vẫn không biến mất.',
          correctKey: 'b',
          grammarPoint: '「これ（＝コピペ論文）」 được nhắc lại làm chủ ngữ của 「なくならない」 → コピペ論文',
          explanationVi:
            'Thứ bị cấm (「これを禁止している」) nhưng mãi không hết chính là **コピペ論文**.',
          options: [
            { key: 'a', text: '{大学|だいがく}の{先生|せんせい}たち', noteVi: 'Sai.' },
            { key: 'b', text: 'コピペ{論文|ろんぶん}', noteVi: 'Đúng: Luận văn copipe mãi không biến mất.' },
            { key: 'c', text: 'ソフト', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l11-23',
          number: 23,
          prompt:
            '【{練習|れんしゅう}2・2⑥】{最近|さいきん}は{不正|ふせい}なコピペが{行|おこな}われていないかどうかを{調|しら}べるソフトが{作|つく}られているようだ。{大|おお}いに[[⑥{役立|やくだ}つ]]と{期待|きたい}される。\n→ ⑥「{役立|やくだ}つ」の{主語|しゅご}はどれか？',
          translationVi: 'Gần đây dường như đang có phần mềm kiểm tra xem có copipe gian lận hay không được tạo ra. (Phần mềm đó) được kỳ vọng sẽ rất hữu ích.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ của câu trước được đưa sang câu sau → 不正なコピペが行われていないかどうかを調べるソフト',
          explanationVi:
            'Thứ được kỳ vọng sẽ phát huy tác dụng lớn chính là chủ ngữ mới giới thiệu ở câu ngay trước đó: **不正なコピペが行われていないかどうかを調べるソフト**.',
          options: [
            { key: 'a', text: 'コピペ{論文|ろんぶん}', noteVi: 'Sai.' },
            { key: 'b', text: '{大学|だいがく}の{先生|せんせい}たち', noteVi: 'Sai.' },
            { key: 'c', text: '{不正|ふせい}なコピペが{行|おこな}われていないかどうかを{調|しら}べるソフト', noteVi: 'Đúng: Phần mềm kiểm tra copipe gian lận.' },
          ],
        },
      ],
    },

    // =========================================================================
    // 12課 文体の一貫性
    // =========================================================================
    {
      id: 'skb-p3-l12',
      code: '12課',
      instructionJp:
        '【{第|だい}12{課|か} {文体|ぶんたい}の{一貫性|いっかんせい}】{文体|ぶんたい}に{合|あ}うものを{選|えら}びなさい。',
      instructionVi:
        'Bài 12: Tính nhất quán của văn phong (Bài tập 練習1, 練習2 & まとめ).',
      focusTag: '12課 文体の一貫性',
      questions: [
        // --- 練習1 ---
        {
          id: 'skb-p3-l12-01',
          number: 1,
          prompt:
            '【{練習|れんしゅう}1・1①】このまま{温暖化|おんだんか}が{続|つづ}けば、{多|おお}くの{生物|せいぶつ}が{絶滅|ぜつめつ}するに(___)。さらに、{他|た}の{生物|せいぶつ}（②）{人間|にんげん}も{住|す}めなくなるだろう。',
          translationVi:
            'Nếu tình trạng ấm lên toàn cầu cứ tiếp tục thế này, chắc chắn nhiều loài sinh vật sẽ tuyệt chủng.',
          correctKey: 'a',
          grammarPoint: 'Văn phong trang trọng/văn viết (だ・である) → ～に違いない',
          explanationVi:
            'Câu mang văn phong nghị luận trang trọng (「～だろう」「さらに」), nên dùng **～に違いない** thay cho văn nói 「～にきまってる」.',
          options: [
            { key: 'a', text: '{違|ちが}いない', noteVi: 'Đúng: Phù hợp văn viết trang trọng.' },
            { key: 'b', text: 'きまってる', noteVi: 'Sai văn phong: Quá suồng sã (văn nói).' },
          ],
        },
        {
          id: 'skb-p3-l12-02',
          number: 2,
          prompt:
            '【{練習|れんしゅう}1・1②】さらに、{他|た}の{生物|せいぶつ}(___){人間|にんげん}も{住|す}めなくなるだろう。',
          translationVi:
            'Hơn nữa, không chỉ các sinh vật khác mà cả con người cũng sẽ không thể sống được nữa.',
          correctKey: 'a',
          grammarPoint: 'Văn viết trang trọng → ～のみならず',
          explanationVi:
            'Đồng bộ với 「さらに」「～だろう」 trong văn viết, ta dùng **～のみならず** thay cho văn nói 「～だけじゃなくて」.',
          options: [
            { key: 'a', text: 'のみならず', noteVi: 'Đúng: Văn viết trang trọng.' },
            { key: 'b', text: 'だけじゃなくて', noteVi: 'Sai văn phong: Dùng trong hội thoại hằng ngày.' },
          ],
        },
        {
          id: 'skb-p3-l12-03',
          number: 3,
          prompt:
            '【{練習|れんしゅう}1・2①】{自分|じぶん}が{悪|わる}いことをしたと{思|おも}ったのなら、(___)ならない。（②）{基本的|きほんてき}なことができない{大人|おとな}が（③）。',
          translationVi:
            'Nếu đã nghĩ mình làm điều sai trái thì phải xin lỗi.',
          correctKey: 'b',
          grammarPoint: 'Văn viết trang trọng → ～なければならない',
          explanationVi:
            'Câu mang tính chất bình luận nghiêm túc, không dùng rút gọn khẩu ngữ 「謝らなきゃ」.',
          options: [
            { key: 'a', text: '{謝|あやま}らなきゃ', noteVi: 'Sai văn phong: Khẩu ngữ thân mật.' },
            { key: 'b', text: '{謝|あやま}らなければ', noteVi: 'Đúng: Văn viết chuẩn mực.' },
          ],
        },
        {
          id: 'skb-p3-l12-04',
          number: 4,
          prompt:
            '【{練習|れんしゅう}1・2②】(___){基本的|きほんてき}なことができない{大人|おとな}が（③）。',
          translationVi: 'Những người lớn không làm nổi những điều cơ bản như thế này...',
          correctKey: 'b',
          grammarPoint: 'Văn viết trang trọng → このような',
          explanationVi:
            'Trong văn viết trang trọng, dùng **このような** thay cho 「こんな」.',
          options: [
            { key: 'a', text: 'こんな', noteVi: 'Sai văn phong: Dùng trong hội thoại.' },
            { key: 'b', text: 'このような', noteVi: 'Đúng: Phù hợp văn viết trang trọng.' },
          ],
        },
        {
          id: 'skb-p3-l12-05',
          number: 5,
          prompt:
            '【{練習|れんしゅう}1・2③】このような{基本的|きほんてき}なことができない{大人|おとな}が(___)。',
          translationVi: '...chẳng phải là quá nhiều hay sao?',
          correctKey: 'b',
          grammarPoint: 'Nhất quán văn phong 「だ・である」 (với câu 1 「ならない」) → ～のではないだろうか',
          explanationVi:
            'Câu trước kết thúc bằng thể thông thường 「ならない」, nên câu sau cũng phải giữ thể thông thường 「～のではないだろうか」 (không chuyển sang 「～でしょうか」 hay khẩu ngữ 「んじゃない」).',
          options: [
            { key: 'a', text: '{多|おお}すぎるんじゃないでしょうか', noteVi: 'Sai văn phong: Lẫn lộn 「ん」 khẩu ngữ và 「でしょうか」.' },
            { key: 'b', text: '{多|おお}すぎるのではないだろうか', noteVi: 'Đúng: Nhất quán văn phong bình luận.' },
          ],
        },
        {
          id: 'skb-p3-l12-06',
          number: 6,
          prompt:
            '【{練習|れんしゅう}1・3①】〈{親|した}しい{友達|ともだち}に〉「あ、{太郎君|たろうくん}。ごめん。{今|いま}、(___){困|こま}ったことが（②）、{家|いえ}を{出|で}られないの。{遅|おく}れる（③）から、{先|さき}に{行|い}ってて。」',
          translationVi:
            '〈Nói với bạn thân〉 「À, Taro à. Xin lỗi nhé. Giờ có chút chuyện rắc rối xảy ra nên tớ chưa ra khỏi nhà được.」',
          correctKey: 'b',
          grammarPoint: 'Hội thoại thân mật với bạn → ちょっと',
          explanationVi:
            'Ngữ cảnh là nói chuyện với bạn thân (「あ、太郎君。ごめん。」), nên dùng khẩu ngữ **ちょっと** thay cho văn viết cứng 「わずかに」.',
          options: [
            { key: 'a', text: 'わずかに', noteVi: 'Sai văn phong: Quá cứng trong hội thoại bạn bè.' },
            { key: 'b', text: 'ちょっと', noteVi: 'Đúng: Tự nhiên trong hội thoại thân mật.' },
          ],
        },
        {
          id: 'skb-p3-l12-07',
          number: 7,
          prompt:
            '【{練習|れんしゅう}1・3②】〈{親|した}しい{友達|ともだち}に〉「{今|いま}、ちょっと{困|こま}ったことが(___) 、{家|いえ}を{出|で}られないの。」',
          translationVi: '「...có chút chuyện rắc rối xảy ra mất rồi nên tớ chưa ra khỏi nhà được.」',
          correctKey: 'a',
          grammarPoint: 'Hội thoại thân mật → 起こっちゃって',
          explanationVi:
            'Với bạn thân, dùng dạng rút gọn **起こっちゃって** tự nhiên hơn từ Hán-Nhật cứng 「発生してしまって」.',
          options: [
            { key: 'a', text: '{起|お}こっちゃって', noteVi: 'Đúng: Khẩu ngữ thân mật.' },
            { key: 'b', text: '{発生|はっせい}してしまって', noteVi: 'Sai văn phong: Quá cứng/hành chính.' },
          ],
        },
        {
          id: 'skb-p3-l12-08',
          number: 8,
          prompt:
            '【{練習|れんしゅう}1・3③】「{遅|おく}れる(___)から、{先|さき}に{行|い}ってて。」',
          translationVi: '「Có lẽ tớ sẽ đến muộn nên cậu cứ đi trước đi nhé.」',
          correctKey: 'b',
          grammarPoint: 'Hội thoại thân mật → かもしれない',
          explanationVi:
            '「～おそれがある」 dùng trong văn viết/bản tin trang trọng (thường nói về nguy cơ nghiêm trọng). Trong hội thoại bạn bè dùng **かもしれない**.',
          options: [
            { key: 'a', text: 'おそれがある', noteVi: 'Sai văn phong: Dùng trong văn viết/tin tức.' },
            { key: 'b', text: 'かもしれない', noteVi: 'Đúng: Phù hợp hội thoại hằng ngày.' },
          ],
        },
        {
          id: 'skb-p3-l12-09',
          number: 9,
          prompt:
            '【{練習|れんしゅう}1・4①】ある{調査|ちょうさ}によると、{毎日|まいにち}(___)の{活字|かつじ}を{読|よ}んでいる{子供|こども}は、（②）{子供|こども}に{比|くら}べて、{自分|じぶん}の{意見|いけん}を（③）{能力|のうりょく}が{高|たか}いことがわかった。',
          translationVi:
            'Theo một cuộc khảo sát, trẻ em đọc chữ in như sách hay báo hằng ngày...',
          correctKey: 'a',
          grammarPoint: 'Văn phong báo cáo khảo sát → ～など',
          explanationVi:
            'Báo cáo kết quả khảo sát (「ある調査によると〜ことがわかった」) dùng liệt kê trang trọng **本や新聞など**, không dùng văn nói 「～とか～とか」.',
          options: [
            { key: 'a', text: '{本|ほん}や{新聞|しんぶん}など', noteVi: 'Đúng: Phù hợp văn phong báo cáo/bài viết.' },
            { key: 'b', text: '{本|ほん}とか{新聞|しんぶん}とか', noteVi: 'Sai văn phong: Quá suồng sã.' },
          ],
        },
        {
          id: 'skb-p3-l12-10',
          number: 10,
          prompt:
            '【{練習|れんしゅう}1・4②】{毎日|まいにち}{本|ほん}や{新聞|しんぶん}などの{活字|かつじ}を{読|よ}んでいる{子供|こども}は、(___){子供|こども}に{比|くら}べて、',
          translationVi: '...so với những trẻ em không như vậy...',
          correctKey: 'b',
          grammarPoint: 'Văn viết chuẩn mực → そうでない (bỏ い của văn nói じゃない)',
          explanationVi:
            'Trong văn viết dùng **そうでない**, không dùng dạng rút gọn khẩu ngữ 「そうじゃない」.',
          options: [
            { key: 'a', text: 'そうじゃない', noteVi: 'Sai văn phong: Khẩu ngữ.' },
            { key: 'b', text: 'そうでない', noteVi: 'Đúng: Văn viết chuẩn mực.' },
          ],
        },
        {
          id: 'skb-p3-l12-11',
          number: 11,
          prompt:
            '【{練習|れんしゅう}1・4③】{自分|じぶん}の{意見|いけん}を(___){能力|のうりょく}が{高|たか}いことがわかった。',
          translationVi: '...có năng lực truyền đạt ý kiến của bản thân cao hơn.',
          correctKey: 'b',
          grammarPoint: 'Từ vựng văn viết → 伝える (thay cho しゃべる)',
          explanationVi:
            '「しゃべる」 mang sắc thái khẩu ngữ ("tám, nói chuyện"). Trong văn bản khoa học/báo cáo dùng **伝える** (truyền đạt).',
          options: [
            { key: 'a', text: 'しゃべる', noteVi: 'Sai văn phong: Từ dùng trong hội thoại.' },
            { key: 'b', text: '{伝|つた}える', noteVi: 'Đúng: Phù hợp ngữ cảnh học thuật/báo cáo.' },
          ],
        },
        {
          id: 'skb-p3-l12-12',
          number: 12,
          prompt:
            '【{練習|れんしゅう}1・5①】〈{新聞記事|しんぶんきじ}〉{首相|しゅしょう}は23{日|にち}の{記者会見|きしゃかいけん}において、{新|あたら}しく{大臣|だいじん}に(___){議員|ぎいん}の{名前|なまえ}を（②）ことになっている。',
          translationVi:
            '〈Bài báo〉 Tại cuộc họp báo ngày 23, Thủ tướng dự kiến sẽ công bố tên các nghị sĩ mới nhậm chức bộ trưởng.',
          correctKey: 'a',
          grammarPoint: 'Văn phong báo chí khách quan → từ Hán-Nhật (就任する), không dùng tôn kính ngữ',
          explanationVi:
            'Trong bài báo tin tức khách quan, không dùng tôn kính ngữ 「なられる」 cho nhân vật, mà dùng từ Hán-Nhật trang trọng **就任する** (nhậm chức).',
          options: [
            { key: 'a', text: '{就任|しゅうにん}する', noteVi: 'Đúng: Từ vựng báo chí khách quan.' },
            { key: 'b', text: 'なられる', noteVi: 'Sai văn phong: Báo chí không dùng tôn kính ngữ cho chính trị gia.' },
          ],
        },
        {
          id: 'skb-p3-l12-13',
          number: 13,
          prompt:
            '【{練習|れんしゅう}1・5②】〈{新聞記事|しんぶんきじ}〉{首相|しゅしょう}は23{日|にち}の{記者会見|きしゃかいけん}において、{新|あたら}しく{大臣|だいじん}に{就任|しゅうにん}する{議員|ぎいん}の{名前|なまえ}を(___)ことになっている。',
          translationVi: '...sẽ công bố tên các nghị sĩ...',
          correctKey: 'b',
          grammarPoint: 'Từ vựng báo chí → 発表する (thay cho 言う)',
          explanationVi:
            'Trong họp báo chính thức, dùng **発表する** (công bố) thay cho 「言う」.',
          options: [
            { key: 'a', text: '{言|い}う', noteVi: 'Sai sắc thái: Quá thông thường so với họp báo.' },
            { key: 'b', text: '{発表|はっぴょう}する', noteVi: 'Đúng: Thuật ngữ báo chí chính thức.' },
          ],
        },
        // --- 練習2 ---
        {
          id: 'skb-p3-l12-14',
          number: 14,
          prompt:
            '【{練習|れんしゅう}2・1①】〈レポート〉{日本人|にほんじん}の{学生|がくせい}と{留学生|りゅうがくせい}を{対象|たいしょう}に[[①やった]]「{大学生活|だいがくせいかつ}への{満足度|まんぞくど}」に{関|かん}するアンケート{調査|ちょうさ}の{結果|けっか}を[[②ご{報告|ほうこく}いたします]]。{最|もっと}も{違|ちが}いが{大|おお}きかった{項目|こうもく}は「[[③なんで]]この{大学|だいがく}を{選|えら}んだか」[[④っていう]]{質問|しつもん}に{対|たい}する{答|こた}えで、「{自分|じぶん}の{学力|がくりょく}ではここしか{入|はい}れなかった[[⑤もんで]]」[[⑥とかの]]{消極的|しょうきょくてき}な{理由|りゆう}が{日本人学生|にほんじんがくせい}に{目立|めだ}った。\n→ ①「やった」をレポートの{文体|ぶんたい}に{合|あ}うように{書|か}き{換|か}えるとどれか？',
          translationVi: '〈Báo cáo〉 Kết quả khảo sát được thực hiện trên đối tượng sinh viên Nhật Bản và lưu học sinh...',
          correctKey: 'a',
          grammarPoint: 'Văn phong báo cáo (レポート) → 行った',
          explanationVi:
            '「やった」 là văn nói. Trong báo cáo khoa học/học tập dùng **行った** (tiến hành/thực hiện).',
          options: [
            { key: 'a', text: '{行|おこな}った', noteVi: 'Đúng: Từ vựng chuẩn trong báo cáo.' },
            { key: 'b', text: 'したんです', noteVi: 'Sai: Văn nói, lệch thể 「だ・である」.' },
            { key: 'c', text: 'やられた', noteVi: 'Sai: Không dùng tôn kính ngữ.' },
          ],
        },
        {
          id: 'skb-p3-l12-15',
          number: 15,
          prompt:
            '【{練習|れんしゅう}2・1②】〈レポート〉アンケート{調査|ちょうさ}の{結果|けっか}を[[②ご{報告|ほうこく}いたします]]。\n→ ②をレポートの{文体|ぶんたい}（だ・である{体|たい}）に{合|あ}わせるとどれか？',
          translationVi: '...xin báo cáo kết quả khảo sát.',
          correctKey: 'b',
          grammarPoint: 'Báo cáo dùng thể thông thường (だ・である体), không dùng khiêm nhường/lịch sự → 報告する',
          explanationVi:
            'Đoạn báo cáo dùng thể 「だ・である」 (cuối đoạn là 「目立った」). Không dùng 「ご報告いたします」 (kính ngữ/thể です・ます), mà sửa thành **報告する**.',
          options: [
            { key: 'a', text: 'ご{報告|ほうこく}します', noteVi: 'Sai: Vẫn còn thể ます và tiền tố lịch sự ご.' },
            { key: 'b', text: '{報告|ほうこく}する', noteVi: 'Đúng: Nhất quán thể thông thường trong báo cáo.' },
            { key: 'c', text: '{報告|ほうこく}してあげる', noteVi: 'Sai sắc thái.' },
          ],
        },
        {
          id: 'skb-p3-l12-16',
          number: 16,
          prompt:
            '【{練習|れんしゅう}2・1③】{最|もっと}も{違|ちが}いが{大|おお}きかった{項目|こうもく}は「[[③なんで]]この{大学|だいがく}を{選|えら}んだか」\n→ ③「なんで」を{書|か}き{換|か}えるとどれか？',
          translationVi: 'Hạng mục có sự khác biệt lớn nhất là câu hỏi "Tại sao lại chọn trường đại học này"...',
          correctKey: 'a',
          grammarPoint: 'なんで (khẩu ngữ) → なぜ (văn viết)',
          explanationVi:
            '「なんで」 là văn nói thân mật, trong báo cáo phải dùng **なぜ**.',
          options: [
            { key: 'a', text: 'なぜ', noteVi: 'Đúng: Phù hợp văn viết/báo cáo.' },
            { key: 'b', text: 'どうしてって', noteVi: 'Sai: Khẩu ngữ.' },
            { key: 'c', text: 'なんでか', noteVi: 'Sai: Khẩu ngữ.' },
          ],
        },
        {
          id: 'skb-p3-l12-17',
          number: 17,
          prompt:
            '【{練習|れんしゅう}2・1④】「なぜこの{大学|だいがく}を{選|えら}んだか」[[④っていう]]{質問|しつもん}に{対|たい}する{答|こた}えで、\n→ ④「っていう」を{書|か}き{換|か}えるとどれか？',
          translationVi: '...đối với câu hỏi là...',
          correctKey: 'b',
          grammarPoint: 'っていう (khẩu ngữ) → という (văn viết)',
          explanationVi:
            '「っていう」 là dạng nói tắt của **という**.',
          options: [
            { key: 'a', text: 'って', noteVi: 'Sai: Khẩu ngữ.' },
            { key: 'b', text: 'という', noteVi: 'Đúng: Dạng viết chuẩn mực.' },
            { key: 'c', text: 'みたいな', noteVi: 'Sai: Khẩu ngữ và lệch nghĩa.' },
          ],
        },
        {
          id: 'skb-p3-l12-18',
          number: 18,
          prompt:
            '【{練習|れんしゅう}2・1⑤】「{自分|じぶん}の{学力|がくりょく}ではここしか{入|はい}れなかった[[⑤もんで]]」\n→ ⑤「もんで」を{書|か}き{換|か}えるとどれか？',
          translationVi: '..."Vì với học lực của mình thì chỉ vào được mỗi trường này"...',
          correctKey: 'c',
          grammarPoint: 'もんで (khẩu ngữ của もので) → ため (văn viết)',
          explanationVi:
            '「もんで」 là văn nói suồng sã của 「もので」 (chỉ lý do). Trong báo cáo dùng **ため**.',
          options: [
            { key: 'a', text: 'ものだから', noteVi: 'Sai: Vẫn mang sắc thái văn nói.' },
            { key: 'b', text: 'せいで', noteVi: 'Không hợp ngữ cảnh bằng ため.' },
            { key: 'c', text: 'ため', noteVi: 'Đúng: Biểu hiện nguyên nhân chuẩn văn viết.' },
          ],
        },
        {
          id: 'skb-p3-l12-19',
          number: 19,
          prompt:
            '【{練習|れんしゅう}2・1⑥】「{自分|じぶん}の{学力|がくりょく}ではここしか{入|はい}れなかったため」[[⑥とかの]]{消極的|しょうきょくてき}な{理由|りゆう}が{日本人学生|にほんじんがくせい}に{目立|めだ}った。\n→ ⑥「とかの」を{書|か}き{換|か}えるとどれか？',
          translationVi: '...những lý do tiêu cực chẳng hạn như "..." nổi bật ở sinh viên Nhật Bản.',
          correctKey: 'a',
          grammarPoint: 'とかの (khẩu ngữ) → といった／などの (văn viết)',
          explanationVi:
            '「とかの」 là cách liệt kê ví dụ trong văn nói. Trong báo cáo dùng **といった** hoặc **などの**.',
          options: [
            { key: 'a', text: 'といった（などの）', noteVi: 'Đúng: Liệt kê ví dụ trong văn viết.' },
            { key: 'b', text: 'なんかの', noteVi: 'Sai: Khẩu ngữ.' },
            { key: 'c', text: 'だのの', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'skb-p3-l12-20',
          number: 20,
          prompt:
            '【{練習|れんしゅう}2・2①】〈{新聞記事|しんぶんきじ}〉{宇宙航空開発機構|うちゅうこうくうかいはつきこう}は5{日|か}、{台風|たいふう}の{影響|えいきょう}[[①があることだし]]、6{日|か}{早朝|そうちょう}7{時|じ}に{予定|よてい}されていた{人工衛星|じんこうえいせい}ロケットの{打|う}ち{上|あ}げを、{延期|えんき}すると{発表|はっぴょう}した。{新|あら}たな{打|う}ち{上|あ}げは、{関係者|かんけいしゃ}[[②のお話では]]、9{日|か}{午後|ごご}[[③だったら]]{調整可能|ちょうせいかのう}だという。{詳細|しょうさい}は[[④{決|き}まったらすぐ]]{発表|はっぴょう}するとしている。\n→ ①「があることだし」を{新聞記事|しんぶんきじ}の{文体|ぶんたい}に{合|あ}うように{書|か}き{換|か}えるとどれか？',
          translationVi: '〈Bài báo〉 Cơ quan Phát triển Hàng không Vũ trụ ngày 5 thông báo sẽ hoãn phóng tên lửa vệ tinh nhân tạo dự kiến vào 7h sáng sớm ngày 6 do ảnh hưởng của bão.',
          correctKey: 'b',
          grammarPoint: '～があることだし (khẩu ngữ) → により／のため (tin tức báo chí)',
          explanationVi:
            '「～ことだし」 là mẫu câu nêu lý do mang tính chủ quan, hội thoại. Trong bài báo tin tức dùng **により** hoặc **のため**.',
          options: [
            { key: 'a', text: 'があるものだから', noteVi: 'Sai: Văn nói.' },
            { key: 'b', text: 'により（のため）', noteVi: 'Đúng: Văn phong báo chí trang trọng.' },
            { key: 'c', text: 'があるからには', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'skb-p3-l12-21',
          number: 21,
          prompt:
            '【{練習|れんしゅう}2・2②】{新|あら}たな{打|う}ち{上|あ}げは、{関係者|かんけいしゃ}[[②のお話では]]、9{日|か}{午後|ごご}だったら{調整可能|ちょうせいかのう}だという。\n→ ②「のお話では」を{新聞記事|しんぶんきじ}の{文体|ぶんたい}に{合|あ}わせるとどれか？',
          translationVi: 'Theo lời người có liên quan, lịch phóng mới có thể điều chỉnh vào chiều ngày 9.',
          correctKey: 'a',
          grammarPoint: 'Báo chí không dùng kính ngữ 「お～」 → の話では／によると',
          explanationVi:
            'Trong tin tức báo chí khách quan không gắn tiền tố tôn kính 「お」 vào 「話」, mà viết **の話では** hoặc **によると**.',
          options: [
            { key: 'a', text: 'の{話|はなし}では（によると）', noteVi: 'Đúng: Cách dẫn nguồn chuẩn của báo chí.' },
            { key: 'b', text: 'がおっしゃるには', noteVi: 'Sai: Tôn kính ngữ không dùng trong bài báo.' },
            { key: 'c', text: 'の話だとさ', noteVi: 'Sai: Quá suồng sã.' },
          ],
        },
        {
          id: 'skb-p3-l12-22',
          number: 22,
          prompt:
            '【{練習|れんしゅう}2・2③】9{日|か}{午後|ごご}[[③だったら]]{調整可能|ちょうせいかのう}だという。\n→ ③「だったら」を{書|か}き{換|か}えるとどれか？',
          translationVi: '...nếu là chiều ngày 9 thì có thể điều chỉnh được.',
          correctKey: 'c',
          grammarPoint: 'だったら (khẩu ngữ) → であれば (văn viết)',
          explanationVi:
            '「だったら」 là văn nói của **であれば**.',
          options: [
            { key: 'a', text: 'ならね', noteVi: 'Sai: Khẩu ngữ.' },
            { key: 'b', text: 'としたらば', noteVi: 'Sai.' },
            { key: 'c', text: 'であれば', noteVi: 'Đúng: Điều kiện dạng văn viết.' },
          ],
        },
        {
          id: 'skb-p3-l12-23',
          number: 23,
          prompt:
            '【{練習|れんしゅう}2・2④】{詳細|しょうさい}は[[④{決|き}まったらすぐ]]{発表|はっぴょう}するとしている。\n→ ④「{決|き}まったらすぐ」を{書|か}き{換|か}えるとどれか？',
          translationVi: 'Chi tiết sẽ được công bố ngay sau khi có quyết định.',
          correctKey: 'b',
          grammarPoint: '決まったらすぐ (khẩu ngữ) → 決まり次第 (văn viết/thông báo)',
          explanationVi:
            'Trong thông cáo báo chí, cụm "ngay sau khi được quyết định" dùng mẫu **決まり次第** (Vます bỏ ます + 次第).',
          options: [
            { key: 'a', text: '{決|き}まったとたん', noteVi: 'Sai: 「たとたん」 dùng cho sự việc đã xảy ra bất ngờ.' },
            { key: 'b', text: '{決|き}まり{次第|しだい}', noteVi: 'Đúng: Văn phong thông báo/báo chí.' },
            { key: 'c', text: '{決|き}まったらすぐにでも', noteVi: 'Sai sắc thái.' },
          ],
        },
        // --- まとめ ---
        {
          id: 'skb-p3-l12-24',
          number: 24,
          prompt:
            '【まとめ・1】{日本人|にほんじん}は、たった50{年|ねん}ほどの{間|あいだ}に、{多|おお}くの{家電製品|かでんせいひん}に{囲|かこ}まれて{大量|たいりょう}にエネルギーを{使|つか}う{生活様式|せいかつようしき}へと{変化|へんか}しました。わたしたちの{生活空間|せいかつくうかん}はモノで{豊|ゆた}かになりましたが、{相変|あいか}わらず{生活時間|せいかつじかん}の{点|てん}では{貧乏|びんぼう}な{状態|じょうたい}がつづいています。これまでの{研究|けんきゅう}からは、いくら{労働|ろうどう}が{節約|せつやく}できる{製品|せいひん}が{開発|かいはつ}されても、わたしたちが{求|もと}めている{生活水準|せいかつすいじゅん}がそれ{以上|いじょう}に{上昇|じょうしょう}して[ 1 ]、{家事時間|かじじかん}は[ 2 ]{減|へ}らなかったことがわかっています。その{傾向|けいこう}はいまでもつづいているのです。\nまた、{生|う}まれてくる{子|こ}どもは{減|へ}り{続|つづ}けて、{少子高齢化|しょうしこうれいか}が{問題|もんだい}になっています。{日本|にほん}では、{仕事|しごと}をしている{人|ひと}は、{自分|じぶん}が{普通|ふつう}に{暮|く}らすための{家事|かじ}[ 3 ]{十分|じゅうぶん}にこなす{余裕|よゆう}がないこともわかりました。[ 4 ]、{子|こ}どものために{家事|かじ}や{育児|いくじ}をする{時間|じかん}がなく、{少子化|しょうしか}は{避|さ}けられません。{新|あたら}しいモノを{次々|つぎつぎ}と{大量|たいりょう}に{購入|こうにゅう}しては{買|か}い{換|か}え{続|つづ}けていることと、{時間|じかん}にゆとりを{持|も}てないことのあいだには{密接|みっせつ}な{関係|かんけい}が[ 5 ]。いまの{日本|にほん}の{生活様式|せいかつようしき}は、「{環境|かんきょう}を{破壊|はかい}しながら{国民|こくみん}が{消|き}えていく」ものになってしまっているという{点|てん}で、{持続可能|じぞくかのう}な{社会|しゃかい}とはほど{遠|とお}いのが{現状|げんじょう}です。\n→ [ 1 ] に{入|はい}るものを1〜4から{選|えら}びなさい。',
          translationVi:
            '...mức sống mà chúng ta đòi hỏi lại tăng cao hơn thế nữa, khiến thời gian làm việc nhà hầu như không giảm đi.',
          correctKey: '4',
          grammarPoint: 'Thể văn viết 「です・ます」 khách quan + chỉ nguyên nhân → しまったために',
          explanationVi:
            'Bài viết dùng văn phong 「です・ます」 trang trọng. 「しまったんで」(1) là khẩu ngữ; 「しまったし」(2) mang nghĩa liệt kê không phù hợp quan hệ nhân quả; 「しまったのですから」(3) không tự nhiên trong mệnh đề tường thuật kết quả nghiên cứu. Chỉ có **しまったために** (4) vừa đúng văn viết vừa đúng nghĩa nguyên nhân.',
          options: [
            { key: '1', text: 'しまったんで', noteVi: 'Sai văn phong: Khẩu ngữ.' },
            { key: '2', text: 'しまったし', noteVi: 'Sai nghĩa: Chỉ liệt kê, không nối nguyên nhân – kết quả chặt chẽ.' },
            { key: '3', text: 'しまったのですから', noteVi: 'Sai sắc thái: Mang tính giải thích/thuyết phục chủ quan.' },
            { key: '4', text: 'しまったために', noteVi: 'Đúng: Văn phong viết trang trọng, chỉ nguyên nhân.' },
          ],
        },
        {
          id: 'skb-p3-l12-25',
          number: 25,
          prompt:
            '【まとめ・2】{家事時間|かじじかん}は[ 2 ]{減|へ}らなかったことがわかっています。\n→ [ 2 ] に{入|はい}るものを1〜4から{選|えら}びなさい。',
          translationVi: '...thời gian làm việc nhà hầu như không giảm đi.',
          correctKey: '2',
          grammarPoint: 'Phó từ đi với phủ định trong văn viết → ほとんど〜ない',
          explanationVi:
            '「かなり」(1) không đi với phủ định; 「絶対」(3) nghĩa không hợp và quá tuyệt đối; 「あんまり」(4) là khẩu ngữ (văn viết là あまり). **ほとんど** (hầu như không) là đáp án đúng.',
          options: [
            { key: '1', text: 'かなり', noteVi: 'Sai: Không đi với thể phủ định.' },
            { key: '2', text: 'ほとんど', noteVi: 'Đúng: ほとんど減らなかった (hầu như không giảm).' },
            { key: '3', text: '絶対', noteVi: 'Sai nghĩa và văn phong.' },
            { key: '4', text: 'あんまり', noteVi: 'Sai văn phong: Khẩu ngữ.' },
          ],
        },
        {
          id: 'skb-p3-l12-26',
          number: 26,
          prompt:
            '【まとめ・3】{日本|にほん}では、{仕事|しごと}をしている{人|ひと}は、{自分|じぶん}が{普通|ふつう}に{暮|く}らすための{家事|かじ}[ 3 ]{十分|じゅうぶん}にこなす{余裕|よゆう}がないこともわかりました。\n→ [ 3 ] に{入|はい}るものを1〜4から{選|えら}びなさい。',
          translationVi:
            'Ở Nhật Bản, người đi làm ngay cả việc nhà tối thiểu để sống bình thường cũng không có đủ thời gian/tâm sức để xoay xở.',
          correctKey: '1',
          grammarPoint: 'Nhấn mạnh mức độ tối thiểu trong văn viết → でさえも',
          explanationVi:
            '「だって」(2), 「なんて」(3), 「なんかも」(4) đều mang sắc thái khẩu ngữ. **でさえも** (ngay cả ~ cũng) phù hợp hoàn toàn với văn phong trang trọng của bài viết.',
          options: [
            { key: '1', text: 'でさえも', noteVi: 'Đúng: Văn viết trang trọng, nghĩa "ngay cả ~ cũng".' },
            { key: '2', text: 'だって', noteVi: 'Sai văn phong: Khẩu ngữ.' },
            { key: '3', text: 'なんて', noteVi: 'Sai văn phong: Khẩu ngữ.' },
            { key: '4', text: 'なんかも', noteVi: 'Sai văn phong: Khẩu ngữ.' },
          ],
        },
        {
          id: 'skb-p3-l12-27',
          number: 27,
          prompt:
            '【まとめ・4】[ 4 ]、{子|こ}どものために{家事|かじ}や{育児|いくじ}をする{時間|じかん}がなく、{少子化|しょうしか}は{避|さ}けられません。\n→ [ 4 ] に{入|はい}るものを1〜4から{選|えら}びなさい。',
          translationVi:
            'Với tình trạng như thế này thì không có thời gian làm việc nhà hay nuôi dạy con cái, và tình trạng giảm tỷ lệ sinh là không thể tránh khỏi.',
          correctKey: '1',
          grammarPoint: 'Từ nối chỉ tình trạng tiêu cực vừa nêu trong văn viết → これでは',
          explanationVi:
            '「こんなのでは」(2) là khẩu ngữ; 「これなら」(3) dùng cho tình huống tích cực/chấp nhận được; 「こうしては」(4) không đúng cấu trúc chỉ tình trạng. **これでは** (với tình trạng như thế này thì) là chuẩn văn viết.',
          options: [
            { key: '1', text: 'これでは', noteVi: 'Đúng: Chỉ tình trạng hiện tại dẫn đến hệ quả tiêu cực.' },
            { key: '2', text: 'こんなのでは', noteVi: 'Sai văn phong: Khẩu ngữ.' },
            { key: '3', text: 'これなら', noteVi: 'Sai nghĩa: Thường dùng cho điều kiện tốt.' },
            { key: '4', text: 'こうしては', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'skb-p3-l12-28',
          number: 28,
          prompt:
            '【まとめ・5】{新|あたら}しいモノを{次々|つぎつぎ}と{大量|たいりょう}に{購入|こうにゅう}しては{買|か}い{換|か}え{続|つづ}けていることと、{時間|じかん}にゆとりを{持|も}てないことのあいだには{密接|みっせつ}な{関係|かんけい}が[ 5 ]。\n→ [ 5 ] に{入|はい}るものを1〜4から{選|えら}びなさい。',
          translationVi:
            'Giữa việc liên tục mua sắm số lượng lớn đồ mới rồi thay đổi liên miên với việc không thể có sự thong thả về thời gian, chẳng phải có một mối liên hệ mật thiết hay sao?',
          correctKey: '3',
          grammarPoint: 'Nhất quán thể 「です・ます」 (～のではないでしょうか)',
          explanationVi:
            'Toàn bài viết sử dụng thể lịch sự 「です・ます」 (変化しました、つづいています、現状です), nên câu kết cũng phải dùng thể 「です・ます」 là **あるのではないでしょうか** (3). Các lựa chọn có 「だ」(1) hay khẩu ngữ 「ん」(2, 4) đều sai văn phong.',
          options: [
            { key: '1', text: 'あるのではないだろうか', noteVi: 'Sai văn phong: Thể thông thường, không khớp 「です・ます」.' },
            { key: '2', text: 'あるんじゃないか', noteVi: 'Sai văn phong: Khẩu ngữ + thể thông thường.' },
            { key: '3', text: 'あるのではないでしょうか', noteVi: 'Đúng: Thể 「です・ます」 chuẩn văn viết lịch sự.' },
            { key: '4', text: 'あるんじゃないでしょうか', noteVi: 'Sai văn phong: Chứa 「ん」 khẩu ngữ.' },
          ],
        },
      ],
    },
  ],
};
