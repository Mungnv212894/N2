import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson15: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-15',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}15{課|か} もしそうなら・たとえそうでも — {練習|れんしゅう}',
  titleVi: 'Bài 15: Giả sử nếu ~ / Cho dù ~ đi nữa (Bài tập thực hành)',
  subtitle: '25 câu luyện tập 6 mẫu ngữ pháp cốt lõi: ～としたら・～とすれば・～とすると・～となれば, ～ものなら (khả năng), ～ものなら (ý chí), ～ないことには, ～を抜きにしては, ～としても・～にしても・～にしろ・～にせよ',
  sourcePages: 'Sách tr. 70–71 (PDF tr. 80–81) · Đáp án tr. 223',
  sections: [
    {
      id: 'skb-l15-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～としたら・～とすれば・～とすると・～となれば・～となったら」 (Giả sử nếu ~ / Một khi đã trở thành ~).',
      focusTag: '① ～としたら・～とすれば・～とすると・～となれば',
      questions: [
        {
          id: 'skb-l15-1-1',
          number: 1,
          prompt: 'もし{彼|かれ}があの{風邪薬|かぜぐすり}を(___)としたら、{今|いま}ごろは{眠|ねむ}くなっているはずだ。',
          translationVi: 'Giả sử nếu anh ấy đã uống loại thuốc cảm đó rồi thì tầm này chắc chắn đang buồn ngủ rồi.',
          correctKey: 'b',
          grammarPoint: 'Vた + としたら (giả định một hành động đã xảy ra để suy đoán kết quả hiện tại)',
          explanationVi:
            'Vế sau là 「今ごろは眠くなっているはずだ」 (tầm này chắc đã buồn ngủ rồi), tức là thuốc phải được uống **trước đó** → dùng thì quá khứ **「飲んだ」** (飲んだとしたら). Không dùng 「飲む」 (tương lai) hay 「飲もう」 (ý chí).',
          options: [
            { key: 'a', text: '{飲|の}む', noteVi: 'Sai thì: Chưa uống thì tầm này chưa thể buồn ngủ được.' },
            { key: 'b', text: '{飲|の}んだ', noteVi: 'Đúng: Giả định anh ấy đã uống trước đó.' },
            { key: 'c', text: '{飲|の}もう', noteVi: 'Sai kết nối: Không dùng thể ý chí trước としたら.' },
          ],
        },
        {
          id: 'skb-l15-1-2',
          number: 2,
          prompt: '{課長|かちょう}、{海外出張|かいがいしゅっちょう}となれば、(___)。',
          translationVi: 'Trưởng phòng ơi, một khi đã là đi công tác nước ngoài thì khâu chuẩn bị vất vả lắm nhỉ.',
          correctKey: 'a',
          grammarPoint: 'N + となれば + đánh giá/suy đoán (không dùng để nhờ vả hay đề nghị trực tiếp)',
          explanationVi:
            'Sau 「～となれば」 thường là **suy đoán, nhận xét, đánh giá** về sự kiện đó (準備が大変ですね — chuẩn bị chắc vất vả lắm). Không đi với câu yêu cầu (連れていってください) hay đề nghị trực tiếp (お手伝いしましょうか).',
          options: [
            { key: 'a', text: '{準備|じゅんび}が{大変|たいへん}ですね', noteVi: 'Đúng: Nhận xét/đánh giá tự nhiên đi sau 「となれば」.' },
            { key: 'b', text: '{連|つ}れていってください', noteVi: 'Sai: Câu nhờ vả/yêu cầu.' },
            { key: 'c', text: 'お{手伝|てつだ}いしましょうか', noteVi: 'Sai: Câu đề nghị giúp đỡ.' },
          ],
        },
        {
          id: 'skb-l15-1-3',
          number: 3,
          prompt: 'もし、{林君|はやしくん}が{本当|ほんとう}にそんなことを{言|い}ったのだとすると、(___)。',
          translationVi: 'Giả sử nếu cậu Hayashi thực sự đã nói điều như vậy, thì tôi rất lo cho tình trạng tinh thần của cậu ấy.',
          correctKey: 'a',
          grammarPoint: '～とすると đi với đánh giá/phán đoán của người nói (không đi với yêu cầu/ý chí)',
          explanationVi:
            'Đặc trưng ngữ pháp quan trọng: sau **「～とすると」** chỉ đi với **phán đoán, suy luận, đánh giá** của người nói (彼の精神状態が心配だ), KHÔNG đi với câu yêu cầu/mong muốn hướng tới người khác (確かめてほしい) hay ý chí hành động của bản thân (話してみるつもりだ).',
          options: [
            { key: 'a', text: '{彼|かれ}の{精神状態|せいしんじょうたい}が{心配|しんぱい}だ', noteVi: 'Đúng: Suy luận/đánh giá của người nói.' },
            { key: 'b', text: '{彼|かれ}に{本当|ほんとう}かどうか{確|たし}かめてほしい', noteVi: 'Sai: Câu yêu cầu người khác (～てほしい) không đi sau とすると.' },
            { key: 'c', text: '{彼|かれ}とよく{話|はな}してみるつもりだ', noteVi: 'Sai: Câu ý chí (～つもりだ) không đi sau とすると.' },
          ],
        },
        {
          id: 'skb-l15-1-4',
          number: 4,
          prompt: 'この{計画|けいかく}を{実行|じっこう}するとすれば、(___)。',
          translationVi: 'Giả sử nếu tiến hành kế hoạch này thì sẽ tốn khoảng bao nhiêu tiền ạ?',
          correctKey: 'c',
          grammarPoint: '～とすれば đi với phán đoán, đánh giá, câu hỏi ước lượng (không đi với nhờ vả/ý chí)',
          explanationVi:
            'Giống 「とすると」, sau **「～とすれば」** dùng để nêu suy đoán/đánh giá hoặc **hỏi ước lượng** (いくらぐらいかかりますか), KHÔNG dùng với câu nhờ vả (手伝ってください) hay ý chí cá nhân (全部おろそう).',
          options: [
            { key: 'a', text: 'ぜひ{手伝|てつだ}ってください', noteVi: 'Sai: Câu nhờ vả/yêu cầu.' },
            { key: 'b', text: '{貯金|ちょきん}を{全部|ぜんぶ}おろそう', noteVi: 'Sai: Câu ý chí (～よう).' },
            { key: 'c', text: 'いくらぐらいかかりますか', noteVi: 'Đúng: Câu hỏi ước tính chi phí trong tình huống giả định.' },
          ],
        },
        {
          id: 'skb-l15-1-5',
          number: 5,
          prompt: '{早|はや}く{卒業|そつぎょう}したいと{思|おも}っているが、{本当|ほんとう}に{卒業|そつぎょう}する(___){寂|さび}しさを{感|かん}じるだろう。',
          translationVi: 'Tôi vẫn luôn nghĩ là muốn mau chóng tốt nghiệp, nhưng đến lúc thực sự tốt nghiệp rồi chắc sẽ cảm thấy trống trải lắm đây.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～となったら (sự việc chắc chắn sẽ đến) vs ～とすれば・～としたら (giả định)',
          explanationVi:
            'Chuyện tốt nghiệp là điều **chắc chắn sẽ xảy ra trong thực tế** chứ không phải giả thiết viển vông → dùng **「となったら」** (một khi thực sự đến lúc tốt nghiệp). 「とすれば」 và 「としたら」 mang sắc thái giả định chuyện chưa chắc có thật.',
          options: [
            { key: 'a', text: 'とすれば', noteVi: 'Sai sắc thái: Dùng cho giả thiết chưa chắc xảy ra.' },
            { key: 'b', text: 'としたら', noteVi: 'Sai sắc thái: Mang tính giả định hơn là mốc thực tế sắp tới.' },
            { key: 'c', text: 'となったら', noteVi: 'Đúng: "Một khi thực sự đến lúc tốt nghiệp thì..."' },
          ],
        },
      ],
    },
    {
      id: 'skb-l15-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものなら（可能形）」 (Nếu như có thể ~ thì tôi rất muốn ~ — giả định điều khó thành hiện thực).',
      focusTag: '② ～ものなら（可能形）',
      questions: [
        {
          id: 'skb-l15-2-1',
          number: 1,
          prompt: '(___)ものなら{月|つき}の{世界|せかい}へ{行|い}ってみたい。',
          translationVi: 'Nếu như có thể đi được thì tôi muốn thử đến thế giới trên mặt trăng.',
          correctKey: 'a',
          grammarPoint: 'V（thể khả năng）+ ものなら + mong muốn (～たい)',
          explanationVi:
            'Để diễn tả ước muốn "nếu có thể ~ thì muốn ~", trước 「ものなら」 bắt buộc phải là **động từ thể khả năng** (行ける → 行けるものなら). Không dùng thể từ điển 「行く」; còn thể ý chí 「行こうものなら」 lại mang nghĩa hoàn toàn khác (nếu lỡ mà ~ thì hậu quả khôn lường).',
          options: [
            { key: 'a', text: '{行|い}ける', noteVi: 'Đúng: Thể khả năng 「行けるものなら」 = nếu có thể đi được.' },
            { key: 'b', text: '{行|い}く', noteVi: 'Sai kết nối: Phải dùng thể khả năng.' },
            { key: 'c', text: '{行|い}こう', noteVi: 'Sai nghĩa: 「行こうものなら」 mang nghĩa cảnh báo hậu quả xấu.' },
          ],
        },
        {
          id: 'skb-l15-2-2',
          number: 2,
          prompt: 'マンションで{犬|いぬ}が{飼|か}えるものなら(___)。',
          translationVi: 'Nếu như có thể nuôi chó ở chung cư thì tôi rất muốn nuôi.',
          correctKey: 'b',
          grammarPoint: 'V（khả năng）+ ものなら + câu biểu thị mong muốn (～たい)',
          explanationVi:
            'Vế sau của mẫu 「V（khả năng）ものなら」 thường đi với **nguyện vọng, mong muốn mạnh mẽ** (僕は飼いたいよ — tôi rất muốn nuôi). Câu a (tôi sẽ chăm sóc) và c (vui nhỉ) không thể hiện nguyện vọng trực tiếp đi kèm động từ trước đó.',
          options: [
            { key: 'a', text: '{僕|ぼく}が{世話|せわ}をするよ', noteVi: 'Sai sắc thái: Không phải câu bày tỏ nguyện vọng 「～たい」.' },
            { key: 'b', text: '{僕|ぼく}は{飼|か}いたいよ', noteVi: 'Đúng: Bày tỏ ước muốn tha thiết "tôi rất muốn nuôi".' },
            { key: 'c', text: 'うれしいな', noteVi: 'Sai: Chỉ là cảm thán, không hợp với 「～ものなら」.' },
          ],
        },
        {
          id: 'skb-l15-2-3',
          number: 3,
          prompt: '100{歳|さい}まで{生|い}きられるものなら(___)。',
          translationVi: 'Nếu như có thể sống được tới 100 tuổi thì tôi nhất định muốn thử sống xem sao.',
          correctKey: 'a',
          grammarPoint: 'V（khả năng）+ ものなら + ぜひ～てみたい',
          explanationVi:
            'Tương tự câu 2, vế sau cần thể hiện **mong muốn của bản thân** (ぜひ生きてみたい — nhất định muốn thử sống tới lúc đó), không dùng lời khuyên/ý chí hành động cụ thể (b) hay kết quả khách quan (c).',
          options: [
            { key: 'a', text: 'ぜひ{生|い}きてみたい', noteVi: 'Đúng: Bày tỏ mong muốn tha thiết ứng với giả định khó tin.' },
            { key: 'b', text: 'もっと{健康|けんこう}に{気|き}をつけよう', noteVi: 'Sai: Câu rủ rê/ý chí hành động, không khớp với điều kiện giả định khó thành.' },
            { key: 'c', text: '{市長|しちょう}からお{祝|いわ}いがもらえる', noteVi: 'Sai: Chỉ là sự kiện khách quan, không phải nguyện vọng của người nói.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l15-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ものなら（意向形）」 (Nếu mà lỡ ~ thì chắc chắn gặp chuyện tồi tệ/hậu quả nghiêm trọng).',
      focusTag: '③ ～ものなら（意向形）',
      questions: [
        {
          id: 'skb-l15-3-1',
          number: 1,
          prompt: '{今回|こんかい}も{試験|しけん}に{失敗|しっぱい}しようものなら、(___)。',
          translationVi: 'Lần này mà lại trượt kỳ thi nữa thì đời coi như tối sầm lại (hỏng bét) luôn đấy.',
          correctKey: 'c',
          grammarPoint: 'V（thể ý chí）+ ものなら + hậu quả cực kỳ tồi tệ',
          explanationVi:
            'Cấu trúc 「V（意向形）+ ものなら」 luôn kéo theo một **kết quả cực kỳ nghiêm trọng/tồi tệ** ở vế sau (人生真っ暗だ — đời coi như tối sầm). Câu a (năm sau thi lại) và b (năm sau sẽ đỗ) quá lạc quan, sai hoàn toàn sắc thái cảnh báo.',
          options: [
            { key: 'a', text: '{来年|らいねん}また{受験|じゅけん}しよう', noteVi: 'Sai: Là câu ý chí lạc quan, không phải hậu quả tồi tệ.' },
            { key: 'b', text: '{来年|らいねん}は{必|かなら}ず{合格|ごうかく}すると{思|おも}う', noteVi: 'Sai: Kết quả tích cực, trái ngược hoàn toàn.' },
            { key: 'c', text: '{人生真|じんせいま}っ{暗|くら}だ', noteVi: 'Đúng: Nhấn mạnh hậu quả cực kỳ bi thảm nếu trượt lần nữa.' },
          ],
        },
        {
          id: 'skb-l15-3-2',
          number: 2,
          prompt: 'あの{人|ひと}と{一緒|いっしょ}にお{酒|さけ}を{飲|の}もうものなら、(___)よ。',
          translationVi: 'Hễ mà lỡ đi uống rượu cùng người đó thì ông ấy chẳng cho về cho tới tận sáng đâu đấy.',
          correctKey: 'b',
          grammarPoint: 'V（意向形）+ ものなら + kết cục phiền toái/đáng sợ',
          explanationVi:
            'Vế sau phải là **hậu quả phiền toái/khủng khiếp** (朝まで帰してくれません — giữ lại tới sáng không cho về). Câu a tích cực (vui), còn câu c là lời khuyên (nên thôi đi) không phải hậu quả suy đoán.',
          options: [
            { key: 'a', text: '{楽|たの}しいです', noteVi: 'Sai: Kết quả tích cực không đi với 「Vようものなら」.' },
            { key: 'b', text: '{朝|あさ}まで{帰|かえ}してくれません', noteVi: 'Đúng: Hậu quả phiền toái chắc chắn xảy ra.' },
            { key: 'c', text: 'やめたほうがいいです', noteVi: 'Sai: Không đi với câu khuyên nhủ 「～たほうがいい」.' },
          ],
        },
        {
          id: 'skb-l15-3-3',
          number: 3,
          prompt: '{会長|かいちょう}に{意見|いけん}を{言|い}おうものなら、(___)。',
          translationVi: 'Hễ mà dám có ý kiến với chủ tịch thì thể nào cũng bị quát mắng cho một trận.',
          correctKey: 'c',
          grammarPoint: 'V（意向形）+ ものなら + どなられる (hậu quả đáng sợ)',
          explanationVi:
            'Hậu quả tồi tệ khi dám góp ý với chủ tịch là **「どなられる」** (bị quát mắng). Câu a tích cực (lắng nghe kỹ), câu b là lời khuyên chuẩn bị trước (không phải hậu quả).',
          options: [
            { key: 'a', text: 'よく{聞|き}いてくれる', noteVi: 'Sai: Kết quả tích cực.' },
            { key: 'b', text: '{内容|ないよう}を{整理|せいり}しておいたほうがいい', noteVi: 'Sai: Lời khuyên, không phải hậu quả.' },
            { key: 'c', text: 'どなられる', noteVi: 'Đúng: Hậu quả tiêu cực nghiêm trọng xảy ra ngay.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l15-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ないことには」 (Nếu không ~ thì không thể ~).',
      focusTag: '④ ～ないことには',
      questions: [
        {
          id: 'skb-l15-4-1',
          number: 1,
          prompt: '{部屋|へや}がもっと{広|ひろ}くないことには、(___)。',
          translationVi: 'Nếu căn phòng không rộng hơn nữa thì không thể dùng cho cuộc họp 30 người được.',
          correctKey: 'c',
          grammarPoint: '～ないことには + vế sau mang nghĩa phủ định / không thể thực hiện',
          explanationVi:
            'Quy tắc bắt buộc của 「～ないことには」: vế sau PHẢI mang **nghĩa phủ định / bất khả thi** (30人の会議には使えない — không thể dùng cho cuộc họp 30 người). Câu a và b đều mang nghĩa khẳng định tích cực.',
          options: [
            { key: 'a', text: '{掃除|そうじ}が{楽|らく}だ', noteVi: 'Sai: Vế sau khẳng định tích cực.' },
            { key: 'b', text: '{家賃|やちん}も{安|やす}いはずだ', noteVi: 'Sai: Vế sau không phải kết quả bất khả thi/phủ định.' },
            { key: 'c', text: '30{人|にん}の{会議|かいぎ}には{使|つか}えない', noteVi: 'Đúng: Kết quả phủ định "không thể sử dụng được".' },
          ],
        },
        {
          id: 'skb-l15-4-2',
          number: 2,
          prompt: '{雪|ゆき}がもっと{降|ふ}らないことには、(___)。',
          translationVi: 'Nếu tuyết không rơi nhiều hơn nữa thì khu trượt tuyết sẽ không thể mở cửa được.',
          correctKey: 'b',
          grammarPoint: 'Vない + ことには + điều không thể thực hiện (オープンできない)',
          explanationVi:
            'Chỉ có câu b **「スキー場はオープンできない」** (sân trượt tuyết không thể khai trương) mang nghĩa phủ định/không thể thực hiện đúng quy tắc của 「～ないことには」.',
          options: [
            { key: 'a', text: 'わたしはありがたい', noteVi: 'Sai: Vế sau khẳng định tích cực.' },
            { key: 'b', text: 'スキー{場|じょう}はオープンできない', noteVi: 'Đúng: Không thể thực hiện được việc mở cửa.' },
            { key: 'c', text: 'スケート{場|じょう}の{客|きゃく}が{増|ふ}える', noteVi: 'Sai: Vế sau mang nghĩa khẳng định.' },
          ],
        },
        {
          id: 'skb-l15-4-3',
          number: 3,
          prompt: 'かぎがないことには、(___)。',
          translationVi: 'Nếu không có chìa khóa thì không thể vào trong phòng được.',
          correctKey: 'c',
          grammarPoint: 'Nがないことには + 部屋には入れない (kết quả phủ định)',
          explanationVi:
            'Không có chìa khóa thì **không thể vào phòng** (部屋には入れない). Câu a là lời khuyên (mượn người quản lý) và câu b là câu hỏi (nên làm sao) đều không phải kết quả phủ định đi sau 「～ないことには」.',
          options: [
            { key: 'a', text: '{管理人|かんりにん}から{借|か}りればいい', noteVi: 'Sai: Câu gợi ý giải pháp, không phải kết quả phủ định.' },
            { key: 'b', text: 'どうすればいいだろうか', noteVi: 'Sai: Câu hỏi băn khoăn, không đúng quy tắc vế sau.' },
            { key: 'c', text: '{部屋|へや}には{入|はい}れない', noteVi: 'Đúng: Kết quả phủ định "không thể vào phòng".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l15-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～を抜きにしては」 (Nếu thiếu vắng ~ thì không thể ~ — dùng cho yếu tố quan trọng được đánh giá cao).',
      focusTag: '⑤ ～を抜きにしては',
      questions: [
        {
          id: 'skb-l15-5-1',
          number: 1,
          prompt: '(___)を{抜|ぬ}きにしては、この{町|まち}の{活気|かっき}は{取|と}り{戻|もど}せないだろう。',
          translationVi: 'Nếu thiếu đi nguồn thu từ ngành du lịch thì chắc khó mà khôi phục lại được sức sống của thị trấn này.',
          correctKey: 'b',
          grammarPoint: 'Danh từ tích cực, được đánh giá cao + を抜きにしては',
          explanationVi:
            'Trước 「～を抜きにしては」 phải là **yếu tố tích cực, quan trọng mà người nói đánh giá cao** (観光事業の収入 — nguồn thu ngành du lịch). Không dùng yếu tố tiêu cực như thiên tai (自然災害) hay yếu tố không hợp logic như đất tăng giá (土地の値上がり).',
          options: [
            { key: 'a', text: '{自然災害|しぜんさいがい}', noteVi: 'Sai: Yếu tố tiêu cực, không thể là điều kiện cần để khôi phục sức sống.' },
            { key: 'b', text: '{観光事業|かんこうじぎょう}の{収入|しゅうにゅう}', noteVi: 'Đúng: Yếu tố tích cực then chốt giúp thị trấn hồi sinh.' },
            { key: 'c', text: '{土地|とち}の{値上|ねあ}がり', noteVi: 'Sai nghĩa: Không phải yếu tố tích cực cần thiết để lấy lại sức sống.' },
          ],
        },
        {
          id: 'skb-l15-5-2',
          number: 2,
          prompt: '{中山選手|なかやませんしゅ}の{活躍|かつやく}を{抜|ぬ}きにしては、(___)。',
          translationVi: 'Nếu thiếu đi sự tỏa sáng của tuyển thủ Nakayama thì chiến thắng chắc sẽ rất khó khăn.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～を抜きにしては phải mang nghĩa "không thể thành hiện thực" (khó đạt được/bất khả thi)',
          explanationVi:
            'Sau 「～を抜きにしては」 luôn là câu diễn tả **sự việc tốt đẹp không thể thực hiện được / khó đạt được** (勝利は難しいだろう — khó mà giành chiến thắng). Câu b (mọi người gặp khó) và c (chắc chắn sẽ thua) tuy mang nghĩa tiêu cực nhưng không diễn đạt theo khung "việc gì đó không thành hiện thực được".',
          options: [
            { key: 'a', text: '{勝利|しょうり}は{難|むずか}しいだろう', noteVi: 'Đúng: Diễn tả mục tiêu (chiến thắng) khó lòng thực hiện được.' },
            { key: 'b', text: 'みんな{困|こま}る', noteVi: 'Sai sắc thái: Không phải câu diễn tả sự bất thành của một mục tiêu.' },
            { key: 'c', text: 'きっと{負|ま}けてしまうだろう', noteVi: 'Sai: Nói về việc thua xảy ra chứ không phải phủ định sự thành lập/thực hiện.' },
          ],
        },
        {
          id: 'skb-l15-5-3',
          number: 3,
          prompt: '{周|まわ}りの{人|ひと}たちの{援助|えんじょ}を{抜|ぬ}きにしては、(___)。',
          translationVi: 'Nếu không có sự giúp đỡ của những người xung quanh thì hẳn đã không có anh ấy của ngày hôm nay.',
          correctKey: 'c',
          grammarPoint: '～を抜きにしては、今の彼はいなかったろう (sẽ không tồn tại/thành lập được)',
          explanationVi:
            'Tương tự câu 2, vế sau phải mang nghĩa **phủ định sự tồn tại/thành lập** → 「今の彼はいなかったろう」 (hẳn đã không có anh ấy của hiện tại). Câu a và b chỉ mô tả trạng thái (bất hạnh / tự do hơn) nên không chuẩn mẫu này.',
          options: [
            { key: 'a', text: '{彼|かれ}は{不幸|ふこう}だっただろう', noteVi: 'Sai: Mô tả tính chất/trạng thái, không phải phủ định sự thành lập.' },
            { key: 'b', text: '{彼|かれ}はもっと{自由|じゆう}だったろう', noteVi: 'Sai nghĩa và sai sắc thái.' },
            { key: 'c', text: '{今|いま}の{彼|かれ}はいなかったろう', noteVi: 'Đúng: Cụm chuẩn mực "nếu thiếu... thì đã không có anh ấy ngày nay".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l15-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～としても・～にしても・～にしろ・～にせよ」 (Cho dù ~ đi nữa thì ~).',
      focusTag: '⑥ ～としても・～にしても・～にしろ・～にせよ',
      questions: [
        {
          id: 'skb-l15-6-1',
          number: 1,
          prompt: '(___)にしても、{今年|ことし}の{夏|なつ}は{暑|あつ}かった。',
          translationVi: 'Cho dù không nóng bằng năm ngoái đi nữa thì mùa hè năm nay vẫn cứ là rất nóng.',
          correctKey: 'a',
          grammarPoint: '～にしても (tạm thừa nhận vế trước nhưng vẫn giữ vững đánh giá trái chiều ở vế sau)',
          explanationVi:
            'Vế sau khẳng định 「今年の夏は暑かった」 (mùa hè năm nay rất nóng), nên vế trước với 「にしても」 phải là sự nhượng bộ theo chiều ngược lại → **「昨年ほどではない」** (cho dù không đến mức như năm ngoái). Câu b và c đều đi cùng chiều "nóng hơn/nhất" nên vô lý.',
          options: [
            { key: 'a', text: '{昨年|さくねん}ほどではない', noteVi: 'Đúng: Nhượng bộ "dù không bằng năm ngoái nhưng vẫn rất nóng".' },
            { key: 'b', text: '{昨年|さくねん}よりひどい', noteVi: 'Sai logic: Thuận chiều chứ không phải nhượng bộ.' },
            { key: 'c', text: '{今|いま}までで{最高|さいこう}だった', noteVi: 'Sai logic: Thuận chiều.' },
          ],
        },
        {
          id: 'skb-l15-6-2',
          number: 2,
          prompt: 'できないことではないにせよ、{彼|かれ}の{当選|とうせん}は(___)。',
          translationVi: 'Cho dù không phải là chuyện bất khả thi đi nữa, tôi vẫn nghĩ việc anh ấy trúng cử là khá khó khăn.',
          correctKey: 'c',
          grammarPoint: '～にせよ + đánh giá/phán đoán của người nói (không mâu thuẫn hoàn toàn với vế nhượng bộ)',
          explanationVi:
            'Vế trước đã nhượng bộ 「できないことではないにせよ」 (dù không phải là không thể làm được), nên vế sau không thể phủ định sạch trơn là 「不可能だ」 (bất khả thi — mâu thuẫn trực tiếp với vế trước), mà phải là đánh giá thận trọng **「かなり難しいと思う」** (tôi nghĩ là khá khó). Câu b (khả năng cao) thì lại thuận chiều sai nghĩa.',
          options: [
            { key: 'a', text: '{不可能|ふかのう}だ', noteVi: 'Sai logic: Tự mâu thuẫn với vế trước 「できないことではない」 (không phải là bất khả thi).' },
            { key: 'b', text: '{可能性|かのうせい}が{高|たか}い', noteVi: 'Sai: Thuận chiều chứ không phải nghịch tiếp/nhượng bộ.' },
            { key: 'c', text: 'かなり{難|むずか}しいと{思|おも}う', noteVi: 'Đúng: Giữ đúng sự nhượng bộ (không hẳn bất khả thi, nhưng khá khó).' },
          ],
        },
      ],
    },
    {
      id: 'skb-l15-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp của Bài 15.',
      focusTag: 'Tổng hợp phân biệt 1~6',
      questions: [
        {
          id: 'skb-l15-7-1',
          number: 1,
          prompt: 'わざとではない(___)、{大事|だいじ}なものを{壊|こわ}されたんですから{怒|おこ}るのは{当|あ}たり{前|まえ}です。',
          translationVi: 'Cho dù không phải cố ý đi nữa, bị làm hỏng mất đồ quan trọng thì chuyện nổi giận cũng là đương nhiên thôi.',
          correctKey: 'c',
          grammarPoint: '～にしても (dù là thực tế không cố ý đi nữa thì đánh giá vẫn không đổi)',
          explanationVi:
            'Người nói tạm thừa nhận rằng đối phương không cố ý (わざとではない) nhưng vẫn khẳng định việc tức giận là đương nhiên → dùng mẫu nhượng bộ **「にしても」**. 「とすれば」 và 「としたら」 là điều kiện thuận (nếu ~ thì ~), không phải nhượng bộ.',
          options: [
            { key: 'a', text: 'とすれば', noteVi: 'Sai: Mang nghĩa điều kiện "nếu như", không phải nhượng bộ "cho dù".' },
            { key: 'b', text: 'としたら', noteVi: 'Sai: Điều kiện thuận, sai logic câu.' },
            { key: 'c', text: 'にしても', noteVi: 'Đúng: Nhượng bộ "cho dù không cố ý đi nữa".' },
          ],
        },
        {
          id: 'skb-l15-7-2',
          number: 2,
          prompt: 'この{会社|かいしゃ}に{入|はい}っていなかった(___)、{今|いま}ごろは{何|なに}をしていただろうか。',
          translationVi: 'Giả sử nếu tôi đã không vào công ty này thì không biết tầm này tôi đang làm gì nhỉ?',
          correctKey: 'a',
          grammarPoint: '～としたら (giả định trái với thực tế hiện tại)',
          explanationVi:
            'Thực tế là người nói ĐÃ vào công ty này rồi, nay đặt giả thuyết trái với thực tế (nếu đã không vào thì giờ đang làm gì) → dùng **「としたら」**. 「となると」 không dùng cho giả thiết trái thực tế quá khứ kiểu này, còn 「にせよ」 là nhượng bộ.',
          options: [
            { key: 'a', text: 'としたら', noteVi: 'Đúng: Giả định ngược thực tế "nếu như đã không vào công ty này".' },
            { key: 'b', text: 'となると', noteVi: 'Sai: Dùng cho tình huống có khả năng trở thành sự thật.' },
            { key: 'c', text: 'にせよ', noteVi: 'Sai: Nhượng bộ "cho dù", không hợp ngữ cảnh.' },
          ],
        },
        {
          id: 'skb-l15-7-3',
          number: 3,
          prompt: 'いい{小説|しょうせつ}を{書|か}いて、{将来|しょうらい}は(___){文学賞|ぶんがくしょう}をとってみたい。',
          translationVi: 'Tôi muốn viết một cuốn tiểu thuyết hay, và tương lai nếu có thể giành được thì tôi muốn thử đoạt giải thưởng văn học.',
          correctKey: 'b',
          grammarPoint: 'V（thể khả năng）+ ものなら (nếu có thể ~ thì muốn ~)',
          explanationVi:
            'Bày tỏ ước mơ khó thành hiện thực đi với 「とってみたい」 → dùng thể khả năng + ものなら: **「とれるものなら」** (nếu có thể đoạt được). 「とろうものなら」 lại mang nghĩa cảnh báo hậu quả xấu.',
          options: [
            { key: 'a', text: 'とれるにせよ', noteVi: 'Sai: Nhượng bộ, không hợp mạch ước mơ.' },
            { key: 'b', text: 'とれるものなら', noteVi: 'Đúng: "Nếu có thể đoạt được thì muốn thử đoạt giải".' },
            { key: 'c', text: 'とろうものなら', noteVi: 'Sai: Thể ý chí + ものなら chỉ dùng cho hậu quả nghiêm trọng.' },
          ],
        },
        {
          id: 'skb-l15-7-4',
          number: 4,
          prompt: '{心身|しんしん}ともに{健康|けんこう}でない(___)、{責任|せきにん}がある{仕事|しごと}はできない。',
          translationVi: 'Nếu không khỏe mạnh cả về thể chất lẫn tinh thần thì không thể đảm đương công việc có trách nhiệm được.',
          correctKey: 'a',
          grammarPoint: '～ない + ことには + kết quả phủ định (できない)',
          explanationVi:
            'Cấu trúc điều kiện cần với phủ định ở cả hai vế: 「健康でないことには、〜できない」 (nếu không khỏe mạnh thì không thể làm được). 「ものなら」 không đi sau phủ định 「ない」, còn 「にしろ」 là nhượng bộ.',
          options: [
            { key: 'a', text: 'ことには', noteVi: 'Đúng: 「～ないことには、〜できない」 = nếu không ~ thì không thể ~.' },
            { key: 'b', text: 'ものなら', noteVi: 'Sai kết nối và sai nghĩa.' },
            { key: 'c', text: 'にしろ', noteVi: 'Sai nghĩa: Nhượng bộ "cho dù".' },
          ],
        },
        {
          id: 'skb-l15-7-5',
          number: 5,
          prompt: '{大|おお}きい{地震|じしん}が(___)、この{家|いえ}はたちまち{壊|こわ}れてしまうだろう。',
          translationVi: 'Nếu mà lỡ xảy ra một trận động đất lớn thì ngôi nhà này chắc chắn sẽ lập tức sụp đổ mất thôi.',
          correctKey: 'b',
          grammarPoint: 'V（意向形）+ ものなら (nếu lỡ xảy ra thì hậu quả thảm khốc)',
          explanationVi:
            'Vế sau là hậu quả thảm khốc xảy ra tức thì 「たちまち壊れてしまうだろう」 (lập tức sụp đổ mất) → khớp hoàn hảo với **「起ころうものなら」** (nếu mà lỡ xảy ra động đất lớn). Câu a ngược nghĩa (nếu không xảy ra), câu c 「起こるとなったら」 không mạnh bằng sắc thái cảnh báo hậu quả tức thì của 「起ころうものなら」 và không tự nhiên với thiên tai đột ngột.',
          options: [
            { key: 'a', text: '{起|お}こらないことには', noteVi: 'Sai nghĩa: "Nếu không xảy ra động đất thì sụp đổ" -> vô lý.' },
            { key: 'b', text: '{起|お}ころうものなら', noteVi: 'Đúng: Giả định tình huống xấu kéo theo hậu quả nghiêm trọng ngay lập tức.' },
            { key: 'c', text: '{起|お}こるとなったら', noteVi: 'Sai sắc thái: Không tự nhiên bằng 「起ころうものなら」 cho thiên tai bất ngờ.' },
          ],
        },
        {
          id: 'skb-l15-7-6',
          number: 6,
          prompt: '(___)、{商品|しょうひん}は{売|う}れないのである。',
          translationVi: 'Nếu thiếu đi dịch vụ thì hàng hóa sẽ không thể bán được.',
          correctKey: 'c',
          grammarPoint: 'N + を抜きにしては (nếu thiếu N thì không thể thành lập/thực hiện)',
          explanationVi:
            '「サービス」 là yếu tố tích cực then chốt; thiếu nó thì hàng không bán được → chuẩn mẫu **「サービスを抜きにしては」**. Câu a (dù không có dịch vụ) sai logic nhượng bộ, còn câu b (ないものなら) sai kết nối của 「ものなら」.',
          options: [
            { key: 'a', text: 'サービスがないにせよ', noteVi: 'Sai logic: Nhượng bộ "cho dù không có dịch vụ" không khớp vế sau.' },
            { key: 'b', text: 'サービスがないものなら', noteVi: 'Sai kết nối: 「ものなら」 không gắn sau phủ định 「ない」.' },
            { key: 'c', text: 'サービスを{抜|ぬ}きにしては', noteVi: 'Đúng: "Nếu thiếu đi dịch vụ thì hàng hóa sẽ không bán được".' },
          ],
        },
      ],
    },
  ],
};
