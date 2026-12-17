import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouReview0126: QuizUnit = {
  id: 'shinkanzen-bunpou-review-01-26',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{問題|もんだい}（1{課|か}〜26{課|か}）',
  titleVi: 'Đề ôn tập tổng hợp (Bài 1–26)',
  subtitle: '15 câu trắc nghiệm 4 lựa chọn tổng hợp toàn bộ Phần 1 (Bài 1 đến Bài 26: ý chí, đánh giá, cảm xúc, bắt buộc, khẳng định)',
  sourcePages: 'Sách tr. 120–121 (PDF tr. 130–131) · Đáp án tr. 225 (phụ lục tr. 6)',
  sections: [
    {
      id: 'skb-r26-s1',
      code: '問題 1〜26課',
      instructionJp: '{次|つぎ}の{文|ぶん}の(___)に{入|い}れるのに{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn 1 đáp án đúng nhất từ 1, 2, 3, 4 để điền vào chỗ trống (___) trong các câu sau.',
      focusTag: 'Tổng hợp Bài 1–26 (15 câu)',
      questions: [
        {
          id: 'skb-r26-1',
          number: 1,
          prompt: 'それ、{睡眠時間|すいみんじかん}を(___)やるべき{仕事|しごと}なんですか。',
          translationVi: 'Việc đó có đáng là công việc phải làm đến mức cắt xén cả thời gian ngủ không vậy?',
          correctKey: '1',
          grammarPoint: 'Vて + まで (đến mức hy sinh cả ~ để làm...)',
          explanationVi:
            '「睡眠時間を削ってまで」 diễn tả sự kinh ngạc/nghi ngờ trước mức độ cực đoan ("đến mức cắt xén cả giấc ngủ mà vẫn làm sao?"). 「てさえ」 (chỉ cần ~ / ngay cả ~), 「てからして」「てなどして」 sai cấu trúc và nghĩa.',
          options: [
            { key: '1', text: '{削|けず}ってまで', noteVi: 'Đúng: Làm đến mức cực đoan (cắt giảm cả thời gian ngủ).' },
            { key: '2', text: '{削|けず}ってさえ', noteVi: 'Sai: 「さえ」 đi với điều kiện tối thiểu ("chỉ cần ~") hoặc nhấn mạnh cực đoan theo hướng khác.' },
            { key: '3', text: '{削|けず}ってからして', noteVi: 'Sai cấu trúc: 「からして」 đi sau danh từ.' },
            { key: '4', text: '{削|けず}ってなどして', noteVi: 'Sai cấu trúc và nghĩa.' },
          ],
        },
        {
          id: 'skb-r26-2',
          number: 2,
          prompt: 'こんな{不注意|ふちゅうい}な{事故|じこ}は{二度|にど}と(___)と{心|こころ}に{決|き}めた。',
          translationVi: 'Tôi đã quyết tâm trong lòng rằng tuyệt đối sẽ không bao giờ gây ra tai nạn bất cẩn như thế này lần thứ hai nữa.',
          correctKey: '2',
          grammarPoint: 'Vる（tha động từ có ý chí）+ まい (quyết tâm tuyệt đối không làm ~ nữa)',
          explanationVi:
            'Vế sau là 「心に決めた」 (quyết tâm trong lòng) → phải đi với **tha động từ có ý chí** (起こす: gây ra tai nạn) kết hợp mẫu phủ định ý chí 「まい」 → 「起こすまい」 (quyết không gây ra nữa). 「起こる」 là tự động từ vô ý chí (loại 1), 「かねない」 nghĩa là "e rằng có nguy cơ xảy ra" (sai nghĩa quyết tâm).',
          options: [
            { key: '1', text: '{起|お}こるまい', noteVi: 'Sai động từ: 「起こる」 là tự động từ, không dùng cho quyết tâm chủ động 「心に決めた」.' },
            { key: '2', text: '{起|お}こすまい', noteVi: 'Đúng: Tha động từ 「起こす」 + 「まい」 = quyết không gây ra tai nạn nữa.' },
            { key: '3', text: '{起|お}こりかねない', noteVi: 'Sai nghĩa: "có nguy cơ xảy ra", không hợp với 「二度と〜心に決めた」.' },
            { key: '4', text: '{起|お}こしかねない', noteVi: 'Sai nghĩa: "có nguy cơ gây ra".' },
          ],
        },
        {
          id: 'skb-r26-3',
          number: 3,
          prompt: '{真実|しんじつ}を{知|し}れば{彼女|かのじょ}が{悲|かな}しむのはわかっているが、うそをつくことはできない。{本当|ほんとう}のことを(___)だろう。',
          translationVi: 'Tôi biết rằng nếu biết sự thật cô ấy sẽ đau buồn, nhưng tôi không thể nói dối được. Chắc là tôi không thể không nói ra sự thật được rồi.',
          correctKey: '4',
          grammarPoint: 'Vない + わけに（は）いかない (không thể không làm ~ / buộc phải làm ~)',
          explanationVi:
            'Vì không thể nói dối (うそをつくことはできない) nên buộc phải nói sự thật → dùng phủ định kép 「話さないわけにいかない」 (không thể không nói ra). 「話さないというわけでもない」 (cũng không hẳn là không nói), 「話さないわけがない」 (không đời nào không nói — suy đoán), 「話さないわけではない」 (không phải là không nói).',
          options: [
            { key: '1', text: '{話|はな}さないというわけでもない', noteVi: 'Sai: Nghĩa là "cũng không hẳn là không nói", quá mơ hồ.' },
            { key: '2', text: '{話|はな}さないわけがない', noteVi: 'Sai: Nghĩa là "không đời nào không nói" (suy đoán chắc chắn về người khác).' },
            { key: '3', text: '{話|はな}さないわけではない', noteVi: 'Sai: Nghĩa là "không phải là không nói (tức là có nói phần nào)".' },
            { key: '4', text: '{話|はな}さないわけにいかない', noteVi: 'Đúng: Phủ định kép = không thể không nói ra sự thật.' },
          ],
        },
        {
          id: 'skb-r26-4',
          number: 4,
          prompt: '{朝|あさ}から{何|なに}も{食|た}べていないので、おなかが(___)。{今|いま}すぐ{何|なに}か{食|た}べたい。',
          translationVi: 'Từ sáng đến giờ chưa ăn gì nên bụng tôi đói không chịu nổi. Ngay bây giờ tôi muốn ăn thứ gì đó.',
          correctKey: '3',
          grammarPoint: 'Vて / Aくて + たまらない (quá đỗi ~ đến mức không chịu nổi)',
          explanationVi:
            'Diễn tả cảm giác sinh lý/cảm xúc đạt mức cực độ không thể chịu đựng được → 「おなかがすいてたまらない」 (đói cồn cào không chịu nổi). 「～たものだ」 dùng để hồi tưởng quá khứ, 「～たことだ」 sai cấu trúc cảm thán ở đây, 「～てはいられない」 nghĩa là "không thể cứ ngồi yên ~ mãi được".',
          options: [
            { key: '1', text: 'すいてしまったものだ', noteVi: 'Sai: 「たものだ」 dùng cho hồi tưởng thói quen quá khứ.' },
            { key: '2', text: 'すいてしまったことだ', noteVi: 'Sai cấu trúc và sắc thái.' },
            { key: '3', text: 'すいてたまらない', noteVi: 'Đúng: Đói bụng đến mức không chịu đựng nổi.' },
            { key: '4', text: 'すいてはいられない', noteVi: 'Sai: Không dùng với động từ vô ý chí 「おなかがすく」.' },
          ],
        },
        {
          id: 'skb-r26-5',
          number: 5,
          prompt: '{小川|おがわ}さんの{作|つく}る{料理|りょうり}はおいしい(___)。なにしろプロなんだから。',
          translationVi: 'Món ăn do anh Ogawa nấu chắc chắn là ngon rồi. Dù sao anh ấy cũng là đầu bếp chuyên nghiệp cơ mà.',
          correctKey: '1',
          grammarPoint: '～にきまっている (chắc chắn là ~ / nhất định là ~ — phán đoán chủ quan đầy tin chắc)',
          explanationVi:
            'Đi cùng câu giải thích đầy chắc chắn 「なにしろプロなんだから」 (dù sao cũng là dân chuyên nghiệp mà) → chuẩn mẫu 「おいしいにきまっていますよ」 (chắc chắn là ngon rồi!). 「とみえます」 (dựa vào dấu hiệu bên ngoài có vẻ như), 「ことがあります」 (thỉnh thoảng có lúc), 「ものがあります」 (có điều gì đó khiến người ta cảm thấy...).',
          options: [
            { key: '1', text: 'にきまっていますよ', noteVi: 'Đúng: Khẳng định chắc nịch dựa trên lý do 「プロなんだから」.' },
            { key: '2', text: 'とみえますよ', noteVi: 'Sai: Suy đoán khách quan qua biểu hiện bề ngoài ("trông có vẻ như").' },
            { key: '3', text: 'ことがありますよ', noteVi: 'Sai: Nghĩa là "thỉnh thoảng ngon", trái với ý khen đầu bếp chuyên nghiệp.' },
            { key: '4', text: 'ものがありますよ', noteVi: 'Sai: Không đi với tính từ 「おいしい」 trong câu khẳng định chắc nịch này.' },
          ],
        },
        {
          id: 'skb-r26-6',
          number: 6,
          prompt: '{社長|しゃちょう}のやり{方|かた}を{批判|ひはん}しようものなら、{会社|かいしゃ}を(___)。',
          translationVi: 'Nếu mà lỡ chỉ trích cách làm của giám đốc thì hoàn toàn có nguy cơ bị ép phải nghỉ việc ở công ty đấy.',
          correctKey: '2',
          grammarPoint: 'Vようものなら〜Vますかねない (lỡ mà ~ thì rất có nguy cơ xảy ra hậu quả xấu)',
          explanationVi:
            'Phía trước là 「批判しようものなら」 (lỡ mà chỉ trích — giả định dẫn đến hậu quả tệ hại) → vế sau cần mẫu 「～かねない」 (có nguy cơ xảy ra điều xấu). Đồng thời về mặt chủ thể: bị giám đốc sa thải/ép nghỉ việc phải dùng thể **sai khiến bị động** 「辞めさせられかねない」 (loại 「辞めかねない」 vì nghĩa là tự mình có nguy cơ nghỉ việc).',
          options: [
            { key: '1', text: '{辞|や}めかねない', noteVi: 'Sai thể: Nghĩa là "tự bản thân có thể sẽ nghỉ việc", không hợp ngữ cảnh bị trù dập.' },
            { key: '2', text: '{辞|や}めさせられかねない', noteVi: 'Đúng: Thể sai khiến bị động + かねない = có nguy cơ bị ép nghỉ việc.' },
            { key: '3', text: '{辞|や}めさせ{得|う}る', noteVi: 'Sai chủ ngữ (mang nghĩa chủ động "có thể bắt ai nghỉ việc").' },
            { key: '4', text: '{辞|や}めさせられ{得|え}ない', noteVi: 'Sai nghĩa: "không thể nào bị ép nghỉ việc" (ngược hoàn toàn).' },
          ],
        },
        {
          id: 'skb-r26-7',
          number: 7,
          prompt: 'この{子|こ}はまだ3{歳|さい}だから、{乗車券|じょうしゃけん}を(___)。',
          translationVi: 'Bé này mới 3 tuổi thôi nên không cần phải mua vé tàu đâu nhỉ.',
          correctKey: '3',
          grammarPoint: 'Phân biệt ～なくてもいい (không cần thiết) vs ～べきではない / ～ほどではない',
          explanationVi:
            'Theo quy định tàu xe ở Nhật, trẻ 3 tuổi được miễn phí nên chỉ cần nói "không cần mua vé" → 「買わなくてもいいですね」. 「買うべきではありません」 (không nên mua — quá nặng về đạo lý/quy phạm), 「買うほどではありません」 (không đến mức phải mua — sai sắc thái quy định), 「買わずにはいられません」 (không thể nhịn mua — sai nghĩa).',
          options: [
            { key: '1', text: '{買|か}うべきではありませんね', noteVi: 'Sai sắc thái: Nghĩa là "không được phép / không nên mua" (khuyên răn đạo lý).' },
            { key: '2', text: '{買|か}うほどではありませんね', noteVi: 'Sai: Chỉ mức độ ("không lớn đến mức phải..."), không dùng cho quy định vé trẻ em.' },
            { key: '3', text: '{買|か}わなくてもいいですね', noteVi: 'Đúng: Không cần thiết phải mua vé.' },
            { key: '4', text: '{買|か}わずにはいられませんね', noteVi: 'Sai nghĩa: "không thể kìm lòng mà phải mua".' },
          ],
        },
        {
          id: 'skb-r26-8',
          number: 8,
          prompt: 'まだたっぷり{時間|じかん}があったのだから、あんなに(___)。',
          translationVi: 'Vì vẫn còn dư dả thời gian thế cơ mà, đáng lẽ chẳng cần phải vội vàng đến mức như vậy đâu.',
          correctKey: '1',
          grammarPoint: 'Vる + ことはなかった (đáng lẽ đã không cần phải ~ đâu — tiếc/thừa thãi về việc đã làm)',
          explanationVi:
            '「Vることはない」 = không cần thiết phải làm ~; ở thì quá khứ 「急ぐことはなかった」 diễn tả thực tế đã vội rồi nhưng nhìn lại thì thấy chẳng cần thiết phải vội như thế. 「急ぐものではなかった」 (không nên vội theo lẽ thường), 「急ぐはずがなかった」 (không đời nào vội), 「急ぐよりほかなかった」 (đành phải vội — ngược nghĩa).',
          options: [
            { key: '1', text: '{急|いそ}ぐことはなかった', noteVi: 'Đúng: Đã chẳng cần thiết phải vội vàng đến vậy đâu.' },
            { key: '2', text: '{急|いそ}ぐものではなかった', noteVi: 'Sai: 「ものではない」 dùng cho quy tắc đạo đức chung.' },
            { key: '3', text: '{急|いそ}ぐはずがなかった', noteVi: 'Sai: Mang nghĩa phán đoán "lẽ ra không thể nào vội".' },
            { key: '4', text: '{急|いそ}ぐよりほかなかった', noteVi: 'Sai nghĩa: "không còn cách nào khác ngoài việc vội".' },
          ],
        },
        {
          id: 'skb-r26-9',
          number: 9,
          prompt: '{彼|かれ}のちょっとした{態度|たいど}だけで{自分|じぶん}が{嫌|きら}われていると{思|おも}うなんて、(___)。',
          translationVi: 'Chỉ vì một thái độ nhỏ nhặt của anh ấy mà đã nghĩ mình bị ghét thì đúng là nghĩ quá lên rồi đấy.',
          correctKey: '2',
          grammarPoint: 'N + というものだ (đúng thật là ~ / quả thực là ~ — đưa ra nhận định, đánh giá bản chất)',
          explanationVi:
            '「考えすぎというものだ」 đưa ra đánh giá, nhận xét dứt khoát từ góc nhìn người nói: "như thế gọi là suy diễn quá đà đấy". 「考えすぎるものだ」 là chân lý/lời khuyên ("vốn dĩ nên nghĩ quá lên" — sai nghĩa), 「考えすぎたものだ」 là hồi tưởng quá khứ, 「考えすぎというものではない」 mang nghĩa phủ định (trái ngữ cảnh).',
          options: [
            { key: '1', text: '{考|かんが}えすぎるものだ', noteVi: 'Sai: 「Vるものだ」 mang nghĩa "nên ~" hoặc "bản chất tự nhiên là ~".' },
            { key: '2', text: '{考|かんが}えすぎというものだ', noteVi: 'Đúng: Đánh giá bản chất "như vậy đúng là nghĩ quá lên rồi".' },
            { key: '3', text: '{考|かんが}えすぎたものだ', noteVi: 'Sai: Dùng để hồi tưởng chuyện ngày xưa.' },
            { key: '4', text: '{考|かんが}えすぎというものではない', noteVi: 'Sai nghĩa: Phủ định "không phải là nghĩ quá lên".' },
          ],
        },
        {
          id: 'skb-r26-10',
          number: 10,
          prompt: '{残念|ざんねん}だが、これだけ{結果|けっか}が{悪|わる}ければ、この{計画|けいかく}は{失敗|しっぱい}だと(___)。',
          translationVi: 'Thật đáng tiếc nhưng kết quả đã tệ đến mức này rồi thì đành phải nói rằng kế hoạch này là thất bại thôi.',
          correctKey: '4',
          grammarPoint: 'Vない（bỏ ない）+ ざるを得ない (đành phải ~ / không còn cách nào khác ngoài việc ~)',
          explanationVi:
            'Đi với 「残念だが」 (tuy đáng tiếc nhưng...), người nói không muốn thừa nhận nhưng thực tế quá rõ nên buộc phải công nhận → 「言わざるを得ない」 (đành phải nói là thất bại). 「言うものだ」 (vốn dĩ nên nói), 「言ったところだ」 (vừa mới nói xong), 「言わないことはない」 (cũng có lúc nói / không phải là không nói).',
          options: [
            { key: '1', text: '{言|い}うものだ', noteVi: 'Sai: Nghĩa là "nên nói" hoặc "thường nói".' },
            { key: '2', text: '{言|い}ったところだ', noteVi: 'Sai: Nghĩa là "vừa mới nói xong".' },
            { key: '3', text: '{言|い}わないことはない', noteVi: 'Sai: Nghĩa là "không phải là không nói (vẫn có khả năng nói)".' },
            { key: '4', text: '{言|い}わざるを{得|え}ない', noteVi: 'Đúng: Dù không muốn nhưng buộc lòng phải thừa nhận là thất bại.' },
          ],
        },
        {
          id: 'skb-r26-11',
          number: 11,
          prompt: '{若|わか}いうちにいろいろなことを{経験|けいけん}しておく(___)。',
          translationVi: 'Tranh thủ khi còn trẻ, không gì tốt bằng việc trải nghiệm thật nhiều thứ.',
          correctKey: '2',
          grammarPoint: 'Vる + に越したことはない (không gì tốt hơn là ~ / tốt nhất vẫn là nên ~)',
          explanationVi:
            '「経験しておくに越したことはない」 là lời khuyên quen thuộc mang nghĩa "cứ trải nghiệm trước nhiều thứ khi còn trẻ thì chẳng gì bằng / là tốt nhất". 「にすぎない」 (chỉ là ~ thôi), 「に違いない」 (chắc chắn là — suy đoán), 「にほかならない」 (chính là / không gì khác ngoài).',
          options: [
            { key: '1', text: 'にすぎない', noteVi: 'Sai: Nghĩa là "chỉ là ~ mà thôi".' },
            { key: '2', text: 'に{越|こ}したことはない', noteVi: 'Đúng: Tốt nhất vẫn là nên trải nghiệm nhiều khi còn trẻ.' },
            { key: '3', text: 'に{違|ちが}いない', noteVi: 'Sai: Dùng cho suy đoán chắc chắn, không hợp với lời khuyên 「～ておく」.' },
            { key: '4', text: 'にほかならない', noteVi: 'Sai: Dùng để nhấn mạnh nguyên nhân/bản chất ("chính là vì ~").' },
          ],
        },
        {
          id: 'skb-r26-12',
          number: 12,
          prompt: 'あんな{大工|だいく}には{二度|にど}と{修理|しゅうり}を(___)。',
          translationVi: 'Đời nào tôi lại nhờ cái tay thợ mộc như thế sửa chữa thêm lần thứ hai nữa chứ!',
          correctKey: '1',
          grammarPoint: 'Vる + ものですか (đời nào tôi lại ~ chứ! — phủ định ý chí cực mạnh)',
          explanationVi:
            'Phó từ 「二度と」 (không bao giờ lần thứ hai) kết hợp với mẫu phủ định mạnh 「Vるものですか」 (đời nào tôi lại nhờ nữa!). Lưu ý phải dùng thể từ điển 「頼むものですか」 (chỉ ý chí không làm trong tương lai), loại 「頼んだものですか」 (sai thì) và 「頼んだことはありません」 (chưa từng nhờ — mâu thuẫn với 「二度と」).',
          options: [
            { key: '1', text: '{頼|たの}むものですか', noteVi: 'Đúng: Phủ định ý chí cực mạnh ("đời nào tôi lại nhờ lần thứ 2 nữa!").' },
            { key: '2', text: '{頼|たの}んだものですか', noteVi: 'Sai thì: Không dùng quá khứ 「頼んだ」 với 「二度と」.' },
            { key: '3', text: '{頼|たの}むものがあります', noteVi: 'Sai nghĩa và cấu trúc.' },
            { key: '4', text: '{頼|たの}んだことはありません', noteVi: 'Sai logic: Đã dùng 「二度と」 (lần thứ 2) thì chứng tỏ đã từng nhờ 1 lần rồi.' },
          ],
        },
        {
          id: 'skb-r26-13',
          number: 13,
          prompt: 'その{客|きゃく}のマナーがあまりにひどかったので、(___)。',
          translationVi: 'Vì phép lịch sự của vị khách đó quá đỗi tệ hại nên tôi đã không thể nào nhịn được mà phải lên tiếng nhắc nhở.',
          correctKey: '4',
          grammarPoint: 'Vない（bỏ ない）+ ずにはいられない (không thể kìm lòng mà phải ~)',
          explanationVi:
            'Thái độ khách quá tệ (あまりにひどかったので) khiến cảm xúc trào dâng không thể làm ngơ → 「注意せずにはいられなかった」 (không thể không lên tiếng nhắc nhở; với する thì dùng 「せずにはいられない」). 「に越したことはなかった」 (tốt nhất là nên), 「せずじまいだった」 (cuối cùng vẫn không nhắc — sai logic nhân quả), 「することはなかった」 (chẳng cần nhắc — ngược nghĩa).',
          options: [
            { key: '1', text: '{注意|ちゅうい}するに{越|こ}したことはなかった', noteVi: 'Sai: Không diễn tả phản ứng tức thời không kìm nén được.' },
            { key: '2', text: '{注意|ちゅうい}せずじまいだった', noteVi: 'Sai nghĩa: "rốt cuộc vẫn không nhắc", trái với mạch nhân quả 「あまりにひどかったので」.' },
            { key: '3', text: '{注意|ちゅうい}することはなかった', noteVi: 'Sai nghĩa: "đã chẳng cần nhắc".' },
            { key: '4', text: '{注意|ちゅうい}せずにはいられなかった', noteVi: 'Đúng: Quá bức xúc nên không thể nhịn được mà phải nhắc nhở.' },
          ],
        },
        {
          id: 'skb-r26-14',
          number: 14,
          prompt: '{留学生|りゅうがくせい}には{日本語|にほんご}だけでなく、{日本|にほん}の{文化|ぶんか}や{社会|しゃかい}のことも(___)。',
          translationVi: 'Tôi rất mong các bạn du học sinh không chỉ học tiếng Nhật mà còn học hỏi cả văn hóa và xã hội Nhật Bản nữa.',
          correctKey: '4',
          grammarPoint: 'Nには〜Vてほしいものだ (tôi thực sự mong muốn ai đó hãy làm ~)',
          explanationVi:
            'Chủ thể thực hiện hành động học được đánh dấu bằng trợ từ 「留学生には」 (đối với du học sinh / mong ở du học sinh) → đi chuẩn nhất với mẫu bày tỏ nguyện vọng chân thành hướng tới người khác 「学んでほしいものだ」. 「学ぶものだ」 là khuyên chung (thường đi với 「留学生は」), 「学ばせるものだ」 sai chủ ngữ, 「学びたいものだ」 là mong muốn cho chính bản thân người nói (không đi với 「留学生には」).',
          options: [
            { key: '1', text: '{学|まな}ぶものだ', noteVi: 'Sai trợ từ chủ ngữ: Không hợp với 「留学生には」.' },
            { key: '2', text: '{学|まな}ばせるものだ', noteVi: 'Sai sắc thái: Thể sai khiến "bắt học" quá áp đặt.' },
            { key: '3', text: '{学|まな}びたいものだ', noteVi: 'Sai chủ thể: 「たい」 dùng cho mong muốn của chính người nói, không khớp 「留学生には」.' },
            { key: '4', text: '{学|まな}んでほしいものだ', noteVi: 'Đúng: Nguyện vọng chân thành mong muốn các du học sinh học hỏi thêm.' },
          ],
        },
        {
          id: 'skb-r26-15',
          number: 15,
          prompt: '{最近|さいきん}の{科学技術|かがくぎじゅつ}の{進歩|しんぽ}には(___)。',
          translationVi: 'Trong sự tiến bộ của khoa học kỹ thuật gần đây có những điều thực sự đáng kinh ngạc.',
          correctKey: '3',
          grammarPoint: '～ものがある (có một điều gì đó thật đáng ~ — cảm nhận sâu sắc của người nói)',
          explanationVi:
            'Cụm cố định rất hay gặp trong N2: 「～には驚くべきものがある」 (trong ~ có những điều thực sự đáng kinh ngạc). 「ものがある」 đi sau các động từ/tính từ cảm nhận (驚くべき, 見るべき, 感心させられる...) để nêu cảm giác ấn tượng sâu sắc. Không dùng 「驚くべきことがある」 (nghe như liệt kê sự việc cụ thể), còn 「というものだ／というものではない」 sai ngữ pháp với trợ từ 「進歩には」.',
          options: [
            { key: '1', text: '{驚|おどろ}くべきことがある', noteVi: 'Sai sắc thái: Không tự nhiên bằng cụm cố định 「驚くべきものがある」.' },
            { key: '2', text: '{驚|おどろ}くというものだ', noteVi: 'Sai: Không khớp với chủ đề có trợ từ 「進歩には」.' },
            { key: '3', text: '{驚|おどろ}くべきものがある', noteVi: 'Đúng: Cụm chuẩn N2 「～には驚くべきものがある」 = thực sự có điểm đáng kinh ngạc.' },
            { key: '4', text: '{驚|おどろ}くというものではない', noteVi: 'Sai cấu trúc và nghĩa.' },
          ],
        },
      ],
    },
  ],
};
