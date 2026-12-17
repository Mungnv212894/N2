import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson03: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-03',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}3{課|か} ～{後|あと}で — {練習|れんしゅう}',
  titleVi: 'Bài 3: Sau khi ~ (Bài tập thực hành)',
  subtitle: '25 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～てはじめて, ～上で, ～次第, ～て以来／～てこのかた, ～てからでないと／～てからでなければ',
  sourcePages: 'Sách tr. 18–19 (PDF tr. 28–29) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l03-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～てはじめて」 (Sau khi trải qua ~ thì lần đầu tiên mới nhận ra / cảm nhận được ~).',
      focusTag: '① ～てはじめて',
      questions: [
        {
          id: 'skb-l03-1-1',
          number: 1,
          prompt: '(___)はじめて、{犬|いぬ}のかわいさがわかった。',
          translationVi: 'Sau khi tự mình nuôi chó thì tôi mới lần đầu tiên hiểu được sự đáng yêu của loài chó.',
          correctKey: 'a',
          grammarPoint: 'Vて + はじめて (trải nghiệm hành động rồi mới nhận ra)',
          explanationVi:
            '「～てはじめて」 kết nối với **động từ thể て (Vて)** biểu thị một hành động hoặc trải nghiệm đã xảy ra (犬を飼って — nuôi chó). Không kết nối với tính từ (小さくて) hay thể phủ định trạng thái (いなくて).',
          options: [
            { key: 'a', text: '{犬|いぬ}を{飼|か}って', noteVi: 'Đúng: Vて biểu thị trải nghiệm thực tế.' },
            { key: 'b', text: '{犬|いぬ}が{小|ちい}さくて', noteVi: 'Sai: Tính từ đuôi い không đi với ～てはじめて.' },
            { key: 'c', text: '{犬|いぬ}がいなくて', noteVi: 'Sai: Thể phủ định không kết nối với ～てはじめて.' },
          ],
        },
        {
          id: 'skb-l03-1-2',
          number: 2,
          prompt: '{学校|がっこう}を{卒業|そつぎょう}してはじめて、(___)。',
          translationVi: 'Sau khi tốt nghiệp ra trường thì tôi mới lần đầu tiên biết được tầm quan trọng của việc học.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～てはじめて là sự nhận thức/thay đổi trạng thái mới',
          explanationVi:
            'Vế sau của 「～てはじめて」 diễn tả **sự nhận ra, thấu hiểu hoặc nhận thức mới** (như 知った, わかった, 気づいた, 感じた). Không dùng câu ý chí (独立しよう) hay chỉ cảm xúc đơn thuần (うれしかった).',
          options: [
            { key: 'a', text: '{勉強|べんきょう}の{大切|たいせつ}さを{知|し}った', noteVi: 'Đúng: Nhận thức mới xuất hiện sau khi tốt nghiệp.' },
            { key: 'b', text: '{親|おや}から{独立|どくりつ}しよう', noteVi: 'Sai: Câu ý chí không đi sau ～てはじめて.' },
            { key: 'c', text: 'うれしかった', noteVi: 'Sai: Chỉ cảm xúc đơn thuần, không phải sự nhận thức mới.' },
          ],
        },
        {
          id: 'skb-l03-1-3',
          number: 3,
          prompt: '{営業|えいぎょう}の{仕事|しごと}を{経験|けいけん}してはじめて、(___)。',
          translationVi: 'Sau khi trải nghiệm công việc kinh doanh (sales), tôi mới thực sự hiểu sự khắc nghiệt của việc đi làm.',
          correctKey: 'b',
          grammarPoint: '～てはじめて + わかった / 知った / 気づいた',
          explanationVi:
            'Vế sau của 「～てはじめて」 cần diễn tả **nhận thức mới** (働く厳しさがわかった — hiểu ra sự khắc nghiệt khi làm việc), không dùng tính từ mô tả đơn thuần (とても大変だった) hay hành động đột ngột (会社をすぐ辞めた).',
          options: [
            { key: 'a', text: 'とても{大変|たいへん}だった', noteVi: 'Sai: Mô tả tính chất, không phải động từ nhận thức.' },
            { key: 'b', text: '{働|はたら}く{厳|きび}しさがわかった', noteVi: 'Đúng: Hiểu ra điều trước đây chưa từng biết.' },
            { key: 'c', text: '{会社|かいしゃ}をすぐ{辞|や}めた', noteVi: 'Sai: Hành động bỏ việc, không mang sắc thái "lần đầu nhận ra".' },
          ],
        },
        {
          id: 'skb-l03-1-4',
          number: 4,
          prompt: '{親|おや}になってはじめて、(___)。',
          translationVi: 'Sau khi làm cha mẹ rồi thì tôi mới cảm nhận được sự vất vả/khó khăn của việc nuôi dạy con cái.',
          correctKey: 'c',
          grammarPoint: '～てはじめて + 感じた (cảm nhận sâu sắc)',
          explanationVi:
            '「子育ての難しさを感じた」 (cảm nhận được sự khó khăn của việc nuôi con) thể hiện đúng nhận thức sâu sắc lần đầu có được sau khi làm cha mẹ. 「忙しかった」 là tính từ trạng thái, còn 「どうしたらいいかわからなかった」 là sự lúng túng chứ không phải sự "ngộ ra/nhận thức".',
          options: [
            { key: 'a', text: '{忙|いそが}しかった', noteVi: 'Sai: Chỉ trạng thái bận rộn, không phải sự nhận thức.' },
            { key: 'b', text: 'どうしたらいいかわからなかった', noteVi: 'Sai: Không mang nghĩa "lần đầu hiểu ra/cảm nhận được".' },
            { key: 'c', text: '{子育|こそだ}ての{難|むずか}しさを{感|かん}じた', noteVi: 'Đúng: Cảm nhận sâu sắc sau trải nghiệm làm cha mẹ.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l03-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～上（うえ）で」 (Sau khi thực hiện bước chuẩn bị ~ rồi mới ~).',
      focusTag: '② ～上で',
      questions: [
        {
          id: 'skb-l03-2-1',
          number: 1,
          prompt: 'この{書類|しょるい}をよく{読|よ}み、はんこを(___){上|うえ}で、{提出|ていしゅつ}してください。',
          translationVi: 'Xin hãy đọc kỹ tài liệu này, sau khi đóng dấu xong rồi hãy nộp.',
          correctKey: 'c',
          grammarPoint: 'Vた / Nの + 上で',
          explanationVi:
            'Cấu trúc ngữ pháp của 「～上で」 đi với động từ bắt buộc phải chia ở **thể quá khứ Vた** (押した上で) hoặc Nの上で. Không dùng Vる (押す) hay Vて (押して).',
          options: [
            { key: 'a', text: '{押|お}す', noteVi: 'Sai chia thể: Không dùng Vる trước 上で.' },
            { key: 'b', text: '{押|お}して', noteVi: 'Sai chia thể: Không dùng Vて trước 上で.' },
            { key: 'c', text: '{押|お}した', noteVi: 'Đúng: Vた + 上で (sau khi đã đóng dấu).' },
          ],
        },
        {
          id: 'skb-l03-2-2',
          number: 2,
          prompt: '{一緒|いっしょ}に{料理|りょうり}を(___){食|た}べませんか。',
          translationVi: 'Chúng ta cùng nhau nấu ăn rồi ăn nhé?',
          correctKey: 'a',
          grammarPoint: 'Phân biệt ～て (thường nhật) vs ～た上で (trang trọng, mang tính thủ tục/cân nhắc)',
          explanationVi:
            '「～た上で」 là cách nói trang trọng dùng cho **các bước chuẩn bị/thủ tục quan trọng** (khảo sát, bàn bạc, đọc kỹ hướng dẫn...), KHÔNG dùng cho lời rủ rê nấu ăn đời thường. Còn 「作って食べませんか」 tự nhiên hơn 「作ってから」 trong lời mời rủ cùng làm hai việc nối tiếp.',
          options: [
            { key: 'a', text: '{作|つく}って', noteVi: 'Đúng: Cách rủ rê tự nhiên trong sinh hoạt hằng ngày.' },
            { key: 'b', text: '{作|つく}ってから', noteVi: 'Không tự nhiên bằng 作って khi rủ cùng nấu rồi ăn.' },
            { key: 'c', text: '{作|つく}った{上|うえ}で', noteVi: 'Sai sắc thái: Quá trang trọng, không dùng cho chuyện nấu ăn thường nhật.' },
          ],
        },
        {
          id: 'skb-l03-2-3',
          number: 3,
          prompt: 'この{薬|くすり}は、(___){上|うえ}でお{飲|の}みください。',
          translationVi: 'Loại thuốc này, xin quý khách hãy đọc kỹ tờ hướng dẫn sử dụng rồi mới uống.',
          correctKey: 'c',
          grammarPoint: 'Hai vế của ～上で phải có cùng chủ ngữ hành động có chủ ý',
          explanationVi:
            'Quy tắc quan trọng của 「～上で」: **hai vế phải có cùng một chủ thể thực hiện hành động** (người uống thuốc cũng chính là người đọc hướng dẫn: 説明書をよく読んだ上で). Câu a (食事が終わった) không phải hành động có chủ ý cùng chủ ngữ, câu b (医師が説明した) khác chủ ngữ (bác sĩ vs bệnh nhân).',
          options: [
            { key: 'a', text: '{食事|しょくじ}が{終|お}わった', noteVi: 'Sai: Chủ ngữ là 「食事」, không phải hành động có chủ ý của người uống.' },
            { key: 'b', text: '{医師|いし}が{説明|せつめい}した', noteVi: 'Sai: Khác chủ ngữ (bác sĩ giải thích ≠ bệnh nhân uống).' },
            { key: 'c', text: '{説明書|せつめいしょ}をよく{読|よ}んだ', noteVi: 'Đúng: Cùng chủ ngữ (người bệnh đọc hướng dẫn rồi uống thuốc).' },
          ],
        },
        {
          id: 'skb-l03-2-4',
          number: 4,
          prompt: 'いくらぐらいかかるか(___){上|うえ}で、{修理|しゅうり}をお{願|ねが}いするかどうか{決|き}めます。',
          translationVi: 'Sau khi nhận được thông báo xem chi phí hết khoảng bao nhiêu, tôi sẽ quyết định xem có nhờ sửa hay không.',
          correctKey: 'a',
          grammarPoint: 'Giữ đồng nhất chủ ngữ bằng khiêm nhường ngữ 「～いただく」',
          explanationVi:
            'Chủ ngữ vế sau là **"tôi"** (決めます — tôi quyết định). Để vế trước cũng có chủ ngữ là **"tôi"**, ta phải dùng **「お知らせいただいた」** (tôi nhận được sự thông báo từ phía anh/chị). Nếu dùng 「くださった」 thì chủ ngữ vế trước bị đổi thành "đối phương", còn 「してあげた」 sai nghĩa cho-nhận.',
          options: [
            { key: 'a', text: 'お{知|し}らせいただいた', noteVi: 'Đúng: Chủ ngữ là "tôi" (nhận thông báo) → đồng nhất với vế sau (tôi quyết định).' },
            { key: 'b', text: 'お{知|し}らせくださった', noteVi: 'Sai chủ ngữ: Chủ ngữ là đối phương (anh/chị báo cho tôi).' },
            { key: 'c', text: 'お{知|し}らせしてあげた', noteVi: 'Sai nghĩa và bất lịch sự: "tôi báo cho anh/chị".' },
          ],
        },
        {
          id: 'skb-l03-2-5',
          number: 5,
          prompt: '{新幹線|しんかんせん}の{切符|きっぷ}は、ホテルの{予約|よやく}をした{上|うえ}で(___)。',
          translationVi: 'Về vé tàu Shinkansen, tôi đã quyết định sẽ mua sau khi đặt xong khách sạn.',
          correctKey: 'b',
          grammarPoint: 'Vế sau của ～上で phải là hành động có ý chí / quyết định (không dùng thể khả năng)',
          explanationVi:
            'Sau 「～上で」 là **hành động mang tính chủ ý, quyết định của người nói** (như 買うことにした — quyết định sẽ mua). Không dùng với câu diễn tả khả năng hay kết quả khách quan như 「買うことができた」 (đã có thể mua) hay 「買えることになった」 (được phép mua).',
          options: [
            { key: 'a', text: '{買|か}うことができた', noteVi: 'Sai: Thể khả năng không đi sau ～上で.' },
            { key: 'b', text: '{買|か}うことにした', noteVi: 'Đúng: Hành động quyết định có chủ ý sau khi hoàn thành bước đặt phòng.' },
            { key: 'c', text: '{買|か}えることになった', noteVi: 'Sai: Diễn tả kết quả khách quan/khả năng.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l03-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～次第（しだい）」 (Ngay sau khi ~ hoàn tất/xảy ra thì lập tức ~ — văn phong trang trọng).',
      focusTag: '③ ～次第',
      questions: [
        {
          id: 'skb-l03-3-1',
          number: 1,
          prompt: '{全員|ぜんいん}(___){次第|しだい}、{出発|しゅっぱつ}します。',
          translationVi: 'Ngay khi mọi người tập trung đầy đủ, chúng ta sẽ xuất phát.',
          correctKey: 'b',
          grammarPoint: 'Vます (bỏ ます) + 次第',
          explanationVi:
            'Cấu trúc kết nối của 「～次第」 là **Vます (bỏ ます) + 次第** (集まります → 集まり次第). Không dùng Vる (集まる) hay Vて (集まって).',
          options: [
            { key: 'a', text: '{集|あつ}まる', noteVi: 'Sai chia thể: Không dùng Vる.' },
            { key: 'b', text: '{集|あつ}まり', noteVi: 'Đúng: Vます (bỏ ます) + 次第.' },
            { key: 'c', text: '{集|あつ}まって', noteVi: 'Sai chia thể: Không dùng Vて.' },
          ],
        },
        {
          id: 'skb-l03-3-2',
          number: 2,
          prompt: '(___){次第|しだい}、すぐお{知|し}らせください。',
          translationVi: 'Ngay khi nhận được email từ hiện trường/địa phương, xin hãy báo cho tôi biết ngay.',
          correctKey: 'c',
          grammarPoint: '～次第 chỉ đi với việc chắc chắn/đương nhiên sẽ xảy ra theo tiến trình',
          explanationVi:
            'Trước 「～次第」 là sự việc **dự kiến chắc chắn sẽ xảy ra khi đến lúc** (như 現地からメールが届き — email từ đó gửi tới). Không dùng cho tai nạn bất ngờ (事故が起こり) hay chuyện xấu không mong đợi (体調が悪くなり).',
          options: [
            { key: 'a', text: '{事故|じこ}が{起|お}こり', noteVi: 'Sai: Sự cố bất ngờ, không phải việc đương nhiên sẽ tới.' },
            { key: 'b', text: '{体調|たいちょう}が{悪|わる}くなり', noteVi: 'Sai: Tình huống bất lợi ngoài dự kiến.' },
            { key: 'c', text: '{現地|げんち}からメールが{届|とど}き', noteVi: 'Đúng: Việc được mong đợi/chắc chắn sẽ tới theo kế hoạch.' },
          ],
        },
        {
          id: 'skb-l03-3-3',
          number: 3,
          prompt: '(___){次第|しだい}、{帰国|きこく}して{就職|しゅうしょく}するつもりだ。',
          translationVi: 'Ngay khi kết thúc thời gian du học, tôi dự định sẽ về nước và đi tìm việc.',
          correctKey: 'c',
          grammarPoint: 'Thời điểm hoàn tất chắc chắn sẽ đến (留学期間が終わり次第)',
          explanationVi:
            '「留学期間が終わる」 (thời gian du học kết thúc) là mốc thời gian chắc chắn sẽ đến. 「入学試験に失敗し」 là việc không mong muốn/không chắc chắn, còn 「留学し」 (du học xong là về ngay?) vô lý về nghĩa.',
          options: [
            { key: 'a', text: '{入学試験|にゅうがくしけん}に{失敗|しっぱい}し', noteVi: 'Sai: Sự việc tiêu cực không chắc chắn xảy ra.' },
            { key: 'b', text: '{留学|りゅうがく}し', noteVi: 'Sai logic: Vừa đi du học đã về nước tìm việc.' },
            { key: 'c', text: '{留学期間|りゅうがくきかん}が{終|お}わり', noteVi: 'Đúng: Mốc kết thúc chắc chắn sẽ đến theo thời hạn.' },
          ],
        },
        {
          id: 'skb-l03-3-4',
          number: 4,
          prompt: '{資料|しりょう}は、{読|よ}み{終|お}わり{次第|しだい}、{受付|うけつけ}に(___)。',
          translationVi: 'Về tài liệu, ngay sau khi đọc xong, xin quý khách vui lòng trả lại cho quầy lễ tân.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～次第 hướng tới tương lai (yêu cầu, dự định, ý chí — không dùng quá khứ)',
          explanationVi:
            '「～次第」 diễn tả hành động **sẽ thực hiện trong tương lai** (như yêu cầu lịch sự: お返しください, dự định, ý chí). KHÔNG dùng với thì quá khứ (返しました) hay trạng thái hiện tại phủ định (返していません).',
          options: [
            { key: 'a', text: 'お{返|かえ}しください', noteVi: 'Đúng: Lời yêu cầu lịch sự hướng tới tương lai.' },
            { key: 'b', text: '{返|かえ}しました', noteVi: 'Sai: Không dùng thì quá khứ sau ～次第.' },
            { key: 'c', text: '{返|かえ}していません', noteVi: 'Sai: Không diễn tả trạng thái phủ định hiện tại.' },
          ],
        },
        {
          id: 'skb-l03-3-5',
          number: 5,
          prompt: '{会議|かいぎ}が{終|お}わり{次第|しだい}、{会議室|かいぎしつ}の{掃除|そうじ}を(___)。',
          translationVi: 'Ngay sau khi cuộc họp kết thúc, chúng tôi sẽ bắt đầu dọn dẹp phòng họp.',
          correctKey: 'b',
          grammarPoint: 'Vế sau của ～次第 là hành động tích cực/chủ đích sẽ làm ngay',
          explanationVi:
            'Sau 「～次第」 phải là **hành động chủ động sẽ làm ngay trong tương lai** (始めます — sẽ bắt đầu). Không dùng thì quá khứ (しました) hay câu phủ định không cần làm (しなくてもいいです).',
          options: [
            { key: 'a', text: 'しなくてもいいです', noteVi: 'Sai: Không mang nghĩa hành động tiến hành ngay sau mốc đó.' },
            { key: 'b', text: '{始|はじ}めます', noteVi: 'Đúng: Hành động sẽ thực hiện ngay khi họp xong.' },
            { key: 'c', text: 'しました', noteVi: 'Sai: Không dùng thì quá khứ với ～次第.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l03-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～て以来（いらい）・～てこのかた」 (Kể từ khi ~ đến tận bây giờ vẫn luôn ~).',
      focusTag: '④ ～て以来・～てこのかた',
      questions: [
        {
          id: 'skb-l03-4-1',
          number: 1,
          prompt: '{父|ちち}は(___){以来|いらい}、ずっと{何|なに}か{悩|なや}んでいるようだ。',
          translationVi: 'Kể từ khi chuyển sang nơi làm việc mới đến giờ, bố tôi dường như cứ luôn trăn trở chuyện gì đó.',
          correctKey: 'c',
          grammarPoint: '～て以来 dùng cho mốc quá khứ đã qua một khoảng thời gian đáng kể',
          explanationVi:
            '「～て以来」 **không dùng cho mốc thời gian quá gần** (như mới về nhà lúc nãy: 家に帰ってきて, hay vừa ăn cơm xong: 食事が終わって). Phải là một mốc sự kiện đã diễn ra từ một khoảng thời gian trước (新しい職場に移って — chuyển sang chỗ làm mới).',
          options: [
            { key: 'a', text: '{家|いえ}に{帰|かえ}ってきて', noteVi: 'Sai: Quá khứ quá gần, không dùng 以来.' },
            { key: 'b', text: '{食事|しょくじ}が{終|お}わって', noteVi: 'Sai: Quá khứ quá gần trong ngày.' },
            { key: 'c', text: '{新|あたら}しい{職場|しょくば}に{移|うつ}って', noteVi: 'Đúng: Mốc sự kiện đủ xa để trạng thái kéo dài 「ずっと」.' },
          ],
        },
        {
          id: 'skb-l03-4-2',
          number: 2,
          prompt: 'わたしはこの{町|まち}に{引|ひ}っ{越|こ}してきて{以来|いらい}、(___)。',
          translationVi: 'Kể từ khi chuyển đến thị trấn này cho đến tận bây giờ, tôi chưa từng quay lại siêu thị ở thị trấn cũ nữa.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～て以来 phải là trạng thái kéo dài liên tục tới hiện tại',
          explanationVi:
            '「～て以来」 đòi hỏi vế sau phải mang nghĩa **"liên tục giữ nguyên trạng thái đó cho tới tận bây giờ"** (行っていない — từ đó đến nay vẫn chưa đi). Câu b (một lần đi) là hành động đơn lẻ 1 lần, câu c (không đi trong một khoảng thời gian ở quá khứ) không kéo dài tới hiện tại.',
          options: [
            { key: 'a', text: '{前|まえ}に{住|す}んでいた{町|まち}のスーパーには{行|い}っていない', noteVi: 'Đúng: Trạng thái duy trì liên tục đến tận hiện tại.' },
            { key: 'b', text: '{一度|いちど}この{町|まち}のスーパーに{行|い}った', noteVi: 'Sai: Hành động xảy ra 1 lần đơn lẻ, không kéo dài liên tục.' },
            { key: 'c', text: 'しばらくこの{町|まち}のスーパーには{行|い}かなかった', noteVi: 'Sai: Trạng thái đã kết thúc trong quá khứ (しばらく).' },
          ],
        },
        {
          id: 'skb-l03-4-3',
          number: 3,
          prompt: '{兄|あに}がアメリカへ{行|い}ってこのかた、わたしが{母|はは}の{相談相手|そうだんあいて}に(___)。',
          translationVi: 'Kể từ khi anh trai đi Mỹ đến nay, tôi đã trở thành người để mẹ tâm sự, bàn bạc mọi chuyện.',
          correctKey: 'b',
          grammarPoint: '～てこのかた không dùng cho dự định/phỏng đoán tương lai',
          explanationVi:
            'Tương tự 「～て以来」, vế sau của 「～てこのかた」 diễn tả **trạng thái liên tục kéo dài tới hiện tại** (なっている), KHÔNG dùng cho dự định (なるつもりだ) hay phỏng đoán tương lai (なるだろう).',
          options: [
            { key: 'a', text: 'なるつもりだ', noteVi: 'Sai: Dự định tương lai không đi với ～てこのかた.' },
            { key: 'b', text: 'なっている', noteVi: 'Đúng: Trạng thái kéo dài liên tục từ lúc đó tới nay.' },
            { key: 'c', text: 'なるだろう', noteVi: 'Sai: Phỏng đoán tương lai.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l03-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～てからでないと・～てからでなければ」 (Nếu không ~ trước thì không thể ~).',
      focusTag: '⑤ ～てからでないと・～てからでなければ',
      questions: [
        {
          id: 'skb-l03-5-1',
          number: 1,
          prompt: '(___)からでないと、{新|あたら}しい{事業|じぎょう}に{取|と}りかかれない。',
          translationVi: 'Nếu chưa chuẩn bị xong tiền bạc thì không thể bắt tay vào dự án kinh doanh mới được.',
          correctKey: 'c',
          grammarPoint: 'Điều kiện tiên quyết mang tính hành động/hoàn thành + てからでないと',
          explanationVi:
            'Trước 「～てからでないと」 phải là **điều kiện tiên quyết mang tính hoàn tất một việc trước** (お金の準備ができて — chuẩn bị xong vốn). 「車の運転ができて」 không liên quan đến khởi nghiệp, còn 「いいアイディアがあって」 là trạng thái sở hữu (ある) không dùng với 「てから」.',
          options: [
            { key: 'a', text: '{車|くるま}の{運転|うんてん}ができて', noteVi: 'Sai nghĩa: Lái xe không phải điều kiện tiên quyết để bắt đầu dự án.' },
            { key: 'b', text: 'いいアイディアがあって', noteVi: 'Sai ngữ pháp: Động từ trạng thái 「ある」 không chia 「あってから」.' },
            { key: 'c', text: 'お{金|かね}の{準備|じゅんび}ができて', noteVi: 'Đúng: Hoàn tất khâu chuẩn bị tiền vốn rồi mới bắt tay làm.' },
          ],
        },
        {
          id: 'skb-l03-5-2',
          number: 2,
          prompt: 'この{家|いえ}を{買|か}うかどうかは、{家族|かぞく}でよく{話|はな}し{合|あ}ってからでなければ(___)。',
          translationVi: 'Chuyện có mua ngôi nhà này hay không, nếu chưa bàn bạc kỹ với gia đình thì tôi không thể trả lời được.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～てからでなければ bắt buộc mang nghĩa phủ định',
          explanationVi:
            'Quy tắc bắt buộc của 「～てからでないと／～てからでなければ」: **vế sau luôn là câu mang nghĩa phủ định** (お返事できません — không thể trả lời, 無理だ, わからない...). Câu a và b đều ở thể khẳng định nên sai.',
          options: [
            { key: 'a', text: '1{週間後|しゅうかんご}にお{返事|へんじ}します', noteVi: 'Sai: Thể khẳng định không đi với ～てからでなければ.' },
            { key: 'b', text: 'お{返事|へんじ}を{待|ま}ってください', noteVi: 'Sai: Câu yêu cầu khẳng định.' },
            { key: 'c', text: 'お{返事|へんじ}できません', noteVi: 'Đúng: Thể phủ định (không thể trả lời nếu chưa bàn bạc).' },
          ],
        },
        {
          id: 'skb-l03-5-3',
          number: 3,
          prompt: '{会長|かいちょう}の{山田|やまだ}さんが{来|き}てからでないと、(___)。',
          translationVi: 'Nếu chủ tịch Yamada chưa tới thì không thể bắt đầu cuộc thảo luận được.',
          correctKey: 'b',
          grammarPoint: '～てからでないと + biểu hiện phủ định (話し合いが始められない)',
          explanationVi:
            'Vế sau cần một biểu hiện **phủ định** nêu điều không thể thực hiện nếu thiếu điều kiện phía trước → 「話し合いが始められない」 (không thể bắt đầu thảo luận). Câu a và c mang nghĩa khẳng định nên loại.',
          options: [
            { key: 'a', text: '{寂|さび}しい{感|かん}じがする', noteVi: 'Sai: Không phải điều kiện tiên quyết + phủ định.' },
            { key: 'b', text: '{話|はな}し{合|あ}いが{始|はじ}められない', noteVi: 'Đúng: Phủ định khả năng (không thể bắt đầu nếu chủ tịch chưa tới).' },
            { key: 'c', text: 'わたしが{司会|しかい}をする', noteVi: 'Sai: Câu khẳng định.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l03-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 3.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l03-6-1',
          number: 1,
          prompt: '{家族|かぞく}と(___)、{引|ひ}っ{越|こ}し{先|さき}を{決|き}めようと{思|おも}います。',
          translationVi: 'Tôi định sẽ bàn bạc với gia đình xong rồi mới quyết định nơi chuyển nhà.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～た上で (làm bước A rồi quyết định B) vs ～てはじめて / ～てこのかた',
          explanationVi:
            'Vế sau là ý định thực hiện hành động có chủ ý sau bước chuẩn bị bàn bạc (決めようと思います) → chuẩn mẫu **「相談した上で」**. 「てはじめて」 đi với sự nhận thức (quá khứ), còn 「てこのかた」 diễn tả trạng thái kéo dài từ quá khứ tới nay.',
          options: [
            { key: 'a', text: '{相談|そうだん}してはじめて', noteVi: 'Sai: Không đi với dự định tương lai (決めようと思う).' },
            { key: 'b', text: '{相談|そうだん}した{上|うえ}で', noteVi: 'Đúng: Làm bước bàn bạc trước rồi mới quyết định.' },
            { key: 'c', text: '{相談|そうだん}してからこのかた', noteVi: 'Sai cả cấu trúc (phải là 相談してこのかた) lẫn nghĩa.' },
          ],
        },
        {
          id: 'skb-l03-6-2',
          number: 2,
          prompt: '{一度|いちど}{駅|えき}で(___)、{彼|かれ}の{姿|すがた}を{見|み}ていない。',
          translationVi: 'Kể từ một lần tình cờ gặp ở nhà ga đến giờ, tôi không còn nhìn thấy bóng dáng anh ấy nữa.',
          correctKey: 'a',
          grammarPoint: '～て以来 + trạng thái phủ định kéo dài tới hiện tại (見ていない)',
          explanationVi:
            'Trạng thái "không thấy bóng dáng anh ấy nữa" kéo dài liên tục từ mốc sự kiện "một lần gặp ở ga" tới hiện tại → chọn **「会って以来」**. 「会った上で」 dùng cho bước chuẩn bị có chủ ý, còn 「会ってからでなければ」 mang nghĩa điều kiện tiên quyết.',
          options: [
            { key: 'a', text: '{会|あ}って{以来|いらい}', noteVi: 'Đúng: Kể từ lần gặp đó đến nay chưa thấy lại.' },
            { key: 'b', text: '{会|あ}った{上|うえ}で', noteVi: 'Sai nghĩa: Không phải hành động chuẩn bị.' },
            { key: 'c', text: '{会|あ}ってからでなければ', noteVi: 'Sai nghĩa: "nếu chưa gặp ở ga thì không thấy" là vô lý.' },
          ],
        },
        {
          id: 'skb-l03-6-3',
          number: 3,
          prompt: 'マンションを{買|か}うときは{実際|じっさい}に(___)、{心配|しんぱい}だ。',
          translationVi: 'Khi mua chung cư, nếu không xem tận mắt ngoài thực tế trước thì thật đáng lo.',
          correctKey: 'c',
          grammarPoint: '～てからでないと + từ mang sắc thái phủ định/bất an (心配だ)',
          explanationVi:
            '「心配だ」 (đáng lo lắng, không yên tâm) là biểu hiện mang **sắc thái phủ định/bất lợi** nếu thiếu điều kiện tiên quyết "xem thực tế trước" → chọn **「見てからでないと」**.',
          options: [
            { key: 'a', text: '{見|み}た{上|うえ}で', noteVi: 'Sai nghĩa: "sau khi xem xong thì đáng lo" không hợp logic.' },
            { key: 'b', text: '{見|み}て{以来|いらい}', noteVi: 'Sai nghĩa: Không phải trạng thái kéo dài từ quá khứ.' },
            { key: 'c', text: '{見|み}てからでないと', noteVi: 'Đúng: Nếu chưa xem tận mắt thì không yên tâm.' },
          ],
        },
        {
          id: 'skb-l03-6-4',
          number: 4,
          prompt: '{彼|かれ}と(___)、{彼|かれ}の{大切|たいせつ}さに{気|き}づいた。',
          translationVi: 'Sau khi chia tay anh ấy rồi tôi mới lần đầu tiên nhận ra sự quan trọng của anh ấy.',
          correctKey: 'a',
          grammarPoint: '～てはじめて + 気づいた (sau trải nghiệm mới nhận ra)',
          explanationVi:
            'Vế sau là động từ nhận thức **「気づいた」** (nhận ra, ở thì quá khứ) → dấu hiệu kinh điển của **「別れてはじめて」**. 「別れ次第」 chỉ dùng cho tương lai, còn 「別れて以来」 phải đi với trạng thái kéo dài tới hiện tại.',
          options: [
            { key: 'a', text: '{別|わか}れてはじめて', noteVi: 'Đúng: Sau khi chia tay mới nhận ra anh ấy quan trọng thế nào.' },
            { key: 'b', text: '{別|わか}れ{次第|しだい}', noteVi: 'Sai: Không dùng với thì quá khứ và việc không mang tính kế hoạch.' },
            { key: 'c', text: '{別|わか}れて{以来|いらい}', noteVi: 'Sai: 気づいた là khoảnh khắc nhận ra, không phải trạng thái kéo dài.' },
          ],
        },
        {
          id: 'skb-l03-6-5',
          number: 5,
          prompt: 'この{会議|かいぎ}が(___)、{作業|さぎょう}を{始|はじ}めなければならない。',
          translationVi: 'Ngay sau khi cuộc họp này kết thúc, chúng ta phải bắt đầu công việc ngay.',
          correctKey: 'c',
          grammarPoint: 'Vます + 次第 + hành động phải làm ngay trong tương lai',
          explanationVi:
            'Vế sau là hành động khẳng định hướng tới tương lai (作業を始めなければならない — phải bắt đầu làm việc) ngay sau khi sự kiện chắc chắn xảy ra (họp xong) → chọn **「終わり次第」**. Câu a cần vế sau phủ định, câu b đi với nhận thức.',
          options: [
            { key: 'a', text: '{終|お}わってからでないと', noteVi: 'Sai: Vế sau là câu khẳng định 「始めなければならない」.' },
            { key: 'b', text: '{終|お}わってはじめて', noteVi: 'Sai: Không diễn tả sự nhận thức mới.' },
            { key: 'c', text: '{終|お}わり{次第|しだい}', noteVi: 'Đúng: Ngay khi họp kết thúc thì phải bắt tay vào việc.' },
          ],
        },
      ],
    },
  ],
};
