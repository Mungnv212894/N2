import type { QuizUnit } from '../../types/content';
import { mimiVocabU13 } from './vocab/vocab-u13';

export const mimiGoiUnit13: QuizUnit = {
  id: 'mimi-goi-unit-13',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 06/13 {副詞|ふくし}・{接続詞|せつぞくし}・{連体詞|れんたいし} — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Unit 06/13: Phó từ · Liên từ · Liên thể từ (Từ 511 ~ 580 / 1091 ~ 1160) — Bài tập tổng hợp II',
  subtitle: '20 câu trắc nghiệm sát cấu trúc đề thi JLPT N2 (Điền từ, Đồng nghĩa, Cách dùng từ)',
  sourcePages: 'Sách tr. 252–253 (PDF tr. 253–254) · Đáp án tr. 287',
  vocabEntries: mimiVocabU13,
  sections: [
    {
      id: 'mimi-u13-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ phù hợp nhất về ngữ nghĩa và ngữ cảnh để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u13-1-1',
          number: 1,
          prompt: '{終業|しゅうぎょう}のベルが{鳴|な}ると、{工員|こういん}たちは(___){帰|かえ}りじたくを{始|はじ}めた。',
          translationVi: 'Khi chuông tan làm reo lên, các công nhân đồng loạt bắt đầu thu dọn để ra về.',
          correctKey: 'd',
          grammarPoint: 'いっせいに（一斉に）: đồng loạt, cùng một lúc',
          explanationVi:
            '「いっせいに（一斉に）」 diễn tả hành động nhiều người/vật cùng thực hiện đồng loạt vào cùng một thời điểm (chuông reo → mọi người đồng loạt chuẩn bị về).',
          options: [
            { key: 'a', text: 'しだいに', meaningVi: 'dần dần', noteVi: 'Chỉ sự biến đổi từ từ, không hợp với phản ứng ngay khi chuông reo.' },
            { key: 'b', text: 'ふと', meaningVi: 'bất chợt, thoáng qua', noteVi: 'Dùng cho suy nghĩ/ký ức chợt nảy ra.' },
            { key: 'c', text: 'ほぼ', meaningVi: 'hầu như, gần như', noteVi: 'Dùng với số lượng/tỷ lệ/trạng thái hoàn thành.' },
            {
              key: 'd',
              text: 'いっせいに',
              meaningVi: 'đồng loạt, cùng lúc',
              noteVi: 'Đúng: いっせいに帰りじたくを始めた = đồng loạt thu dọn ra về.',
            },
          ],
        },
        {
          id: 'mimi-u13-1-2',
          number: 2,
          prompt: '{今日|きょう}のテストは{難|むずか}しかった。(___){60点|ろくじってん}ぐらいしか{取|と}れないだろう。',
          translationVi: 'Bài kiểm tra hôm nay khó quá. Nhiều nhất thì chắc cũng chỉ được khoảng 60 điểm thôi.',
          correctKey: 'a',
          grammarPoint: 'せいぜい〜しか〜ない: nhiều nhất cũng chỉ ~',
          explanationVi:
            '「せいぜい」 biểu thị giới hạn trên ở mức thấp ("nhiều nhất / giỏi lắm cũng chỉ..."), thường đi kèm cấu trúc phủ định hạn định 「〜しか〜ない」 hoặc 「〜程度だ」. Phân biệt với 「せめて」 (ít nhất thì cũng muốn... — mang sắc thái mong muốn/hy vọng).',
          options: [
            {
              key: 'a',
              text: 'せいぜい',
              meaningVi: 'nhiều nhất cũng chỉ, giỏi lắm là',
              noteVi: 'Đúng: せいぜい60点ぐらいしか取れない = giỏi lắm chỉ được tầm 60 điểm.',
            },
            { key: 'b', text: 'せめて', meaningVi: 'ít nhất thì cũng (mong muốn)', noteVi: 'Đi với mong muốn/yêu cầu (せめて60点は取りたい), không đi với しか取れない.' },
            { key: 'c', text: 'どうにか', meaningVi: 'xoay xở bằng cách nào đó', noteVi: 'Không hợp với sắc thái giới hạn thấp 「しか取れない」.' },
            { key: 'd', text: 'ともかく', meaningVi: 'tạm gác lại, dù sao đi nữa', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u13-1-3',
          number: 3,
          prompt: '{田中|たなか}さんは(___)のことでは{仕事|しごと}を{休|やす}んだりしない{人|ひと}だ。',
          translationVi: 'Anh Tanaka là người sẽ không nghỉ làm chỉ vì mấy chuyện nhỏ nhặt đâu.',
          correctKey: 'c',
          grammarPoint: '少々のことでは〜ない（しょうしょうのことでは〜ない）: chuyện nhỏ nhặt thì không đến mức ~',
          explanationVi:
            '「少々（しょうしょう）」 nghĩa là một chút, hơi, nhỏ nhặt. Cụm 「少々のことでは〜ない」 (chỉ vì chút chuyện nhỏ thì không...) là cách diễn đạt rất tự nhiên để khen ai đó kiên trì/có trách nhiệm.',
          options: [
            { key: 'a', text: '{相当|そうとう}', meaningVi: 'khá là, đáng kể', noteVi: 'Mang nghĩa mức độ lớn, trái ngược với ý câu.' },
            { key: 'b', text: '{至急|しきゅう}', meaningVi: 'khẩn cấp, gấp', noteVi: 'Không ghép thành 至急のことでは.' },
            {
              key: 'c',
              text: '{少々|しょうしょう}',
              meaningVi: 'một chút, nhỏ nhặt',
              noteVi: 'Đúng: 少々のことでは休まない = chuyện nhỏ nhặt thì không nghỉ làm.',
            },
            { key: 'd', text: '{万一|まんいち}', meaningVi: 'nhỡ đâu, vạn nhất', noteVi: 'Dùng trong câu giả định (万一のことがあったら).' },
          ],
        },
        {
          id: 'mimi-u13-1-4',
          number: 4,
          prompt: '{事前|じぜん}に(___){可能性|かのうせい}を{考|かんが}えておくべきだ。',
          translationVi: 'Cần phải suy tính trước mọi khả năng có thể xảy ra.',
          correctKey: 'a',
          grammarPoint: 'あらゆる + Danh từ: tất cả mọi ~ (liên thể từ)',
          explanationVi:
            '「あらゆる」 là liên thể từ (連体詞), đứng trực tiếp trước danh từ mà KHÔNG cần 「の」 (あらゆる可能性 = mọi khả năng). Còn 「すべて」 là danh từ/phó từ, nếu bổ nghĩa cho danh từ phía sau bắt buộc phải có 「の」 (すべての可能性).',
          options: [
            {
              key: 'a',
              text: 'あらゆる',
              meaningVi: 'mọi, tất cả mọi',
              noteVi: 'Đúng: 連体詞 đi thẳng trước danh từ 「あらゆる可能性」.',
            },
            { key: 'b', text: 'すべて', meaningVi: 'tất cả', noteVi: 'Sai ngữ pháp: phải có 「の」 mới bổ nghĩa cho danh từ (すべての可能性).' },
            { key: 'c', text: 'いわゆる', meaningVi: 'cái gọi là', noteVi: 'Không hợp nghĩa trong câu.' },
            { key: 'd', text: 'ぎっしり', meaningVi: 'chật ních, ken đặc', noteVi: 'Phó từ mô tả đồ vật xếp kín mít, không bổ nghĩa cho 可能性.' },
          ],
        },
        {
          id: 'mimi-u13-1-5',
          number: 5,
          prompt: '{子|こ}どもはしばらく{泣|な}いていたが、(___){寝|ね}てしまった。',
          translationVi: 'Đứa bé khóc một lúc, nhưng chẳng mấy chốc (một lát sau) đã ngủ thiếp đi mất.',
          correctKey: 'b',
          grammarPoint: 'そのうち: chẳng bao lâu sau, rồi chẳng mấy chốc',
          explanationVi:
            '「そのうち」 khi dùng với thì quá khứ mang nghĩa "trong lúc đó / chẳng mấy chốc sau thì đã..." (đứa bé khóc một lúc rồi chẳng mấy chốc đã ngủ mất). 「いずれ」 chỉ tương lai ("rồi một ngày nào đó"), còn 「だんだん」 chỉ sự thay đổi từ từ nên không đi với động từ khoảnh khắc 「寝てしまった」.',
          options: [
            { key: 'a', text: '{先|さき}ほど', meaningVi: 'vừa nãy', noteVi: 'Chỉ thời điểm ngay trước hiện tại, không nối tiếp với 「しばらく泣いていたが」.' },
            {
              key: 'b',
              text: 'そのうち',
              meaningVi: 'chẳng mấy chốc, một lát sau',
              noteVi: 'Đúng: しばらく泣いていたが、そのうち寝てしまった.',
            },
            { key: 'c', text: 'いずれ', meaningVi: 'rồi một ngày nào đó (tương lai)', noteVi: 'Không dùng cho sự việc đã xảy ra ở thì quá khứ.' },
            { key: 'd', text: 'だんだん', meaningVi: 'dần dần', noteVi: 'Không hợp với động từ tức thời 「寝てしまった」 (phải là だんだん眠くなってきた).' },
          ],
        },
        {
          id: 'mimi-u13-1-6',
          number: 6,
          prompt: '{最近|さいきん}{年|とし}のせいか、(___){忘|わす}れ{物|もの}をするようになった。',
          translationVi: 'Dạo này không biết có phải do tuổi tác không mà tôi cứ hay để quên đồ suốt.',
          correctKey: 'd',
          grammarPoint: 'しょっちゅう: suốt ngày, thường xuyên (lặp đi lặp lại)',
          explanationVi:
            '「しょっちゅう」 mang nghĩa "thường xuyên, suốt ngày, lặp đi lặp lại rất nhiều lần" (thường dùng trong văn nói hoặc cho thói quen/sự việc không hay). 「常に」 quá cứng nhắc (luôn luôn 100% lúc nào cũng quên là vô lý), 「めったに」 đi với phủ định, 「続々と」 là nối tiếp nhau kéo đến.',
          options: [
            { key: 'a', text: '{常|つね}に', meaningVi: 'luôn luôn (không ngừng)', noteVi: 'Quá trang trọng và mang nghĩa lúc nào cũng vậy 100%, không tự nhiên với 忘れ物.' },
            { key: 'b', text: 'めったに', meaningVi: 'hiếm khi', noteVi: 'Bắt buộc đi với thể phủ định (めったに〜ない).' },
            { key: 'c', text: '{続々|ぞくぞく}と', meaningVi: 'nối tiếp nhau, liên tiếp', noteVi: 'Dùng khi nhiều người/thứ liên tiếp xuất hiện (khách đến, đơn đăng ký).' },
            {
              key: 'd',
              text: 'しょっちゅう',
              meaningVi: 'suốt ngày, thường xuyên',
              noteVi: 'Đúng: しょっちゅう忘れ物をする = hay quên đồ suốt.',
            },
          ],
        },
        {
          id: 'mimi-u13-1-7',
          number: 7,
          prompt: '{私|わたし}が(___){料理|りょうり}を{作|つく}って{待|ま}っていたのに、{家族|かぞく}は{皆|みな}、{帰|かえ}りが{遅|おそ}かった。',
          translationVi: 'Tôi đã cất công nấu cơm chờ sẵn thế mà cả nhà ai cũng về muộn.',
          correctKey: 'c',
          grammarPoint: 'せっかく〜のに: đã cất công ~ thế mà (tiếc nuối)',
          explanationVi:
            '「せっかく」 diễn tả sự việc tốn công sức hoặc cơ hội hiếm có, rất hay kết hợp với 「〜のに」 để bày tỏ cảm giác uổng phí, tiếc nuối.',
          options: [
            { key: 'a', text: 'どっと', meaningVi: 'ào ạt, ập đến đột ngột', noteVi: 'Dùng cho cảm giác mệt mỏi ập đến (疲れがどっと出る) hoặc tiếng cười òa lên.' },
            { key: 'b', text: 'わざと', meaningVi: 'cố tình, cố ý', noteVi: 'Thường mang nghĩa tiêu cực (cố tình làm hỏng/chọc tức).' },
            {
              key: 'c',
              text: 'せっかく',
              meaningVi: 'cất công, khó khăn lắm mới',
              noteVi: 'Đúng: せっかく料理を作って待っていたのに = mất công nấu ăn chờ sẵn thế mà.',
            },
            { key: 'd', text: 'できるだけ', meaningVi: 'cố gắng hết mức có thể', noteVi: 'Không khớp với sắc thái tiếc nuối của vế sau.' },
          ],
        },
        {
          id: 'mimi-u13-1-8',
          number: 8,
          prompt: '「いくら{私|わたし}でも、(___){3回|さんかい}も{続|つづ}けて{同|おな}じ{間違|まちが}いはしませんよ」',
          translationVi: '“Dù có là tôi đi nữa thì quả thực cũng không đến nỗi mắc cùng một lỗi sai liền 3 lần liên tiếp đâu nhé.”',
          correctKey: 'a',
          grammarPoint: 'さすがに: quả thực là / dẫu sao đi nữa cũng (không đến nỗi)',
          explanationVi:
            '「さすがに」 ngoài nghĩa khen ngợi ("đúng là xứng danh") còn có nghĩa rất hay thi ở N2 là "dẫu sao đi nữa / kể cả như vậy thì cũng (phải có giới hạn)" — hay đi kèm 「いくら〜でも、さすがに〜ない」.',
          options: [
            {
              key: 'a',
              text: 'さすがに',
              meaningVi: 'dẫu sao cũng, quả thực không đến nỗi',
              noteVi: 'Đúng: いくら私でも、さすがに3回も続けて…しない = dù là tôi cũng không đến mức sai liền 3 lần.',
            },
            { key: 'b', text: 'さっそく', meaningVi: 'ngay lập tức', noteVi: 'Dùng khi bắt tay làm ngay việc gì đó.' },
            { key: 'c', text: 'どうせ', meaningVi: 'đằng nào cũng', noteVi: 'Mang sắc thái buông xuôi, tiêu cực, không hợp ý tự bảo vệ bản thân.' },
            { key: 'd', text: 'どうにか', meaningVi: 'bằng cách nào đó xoay xở được', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u13-1-9',
          number: 9,
          prompt: 'いい{天気|てんき}なので、(___){歩|ある}きながら{帰|かえ}った。',
          translationVi: 'Vì thời tiết đẹp nên tôi vừa đi dạo thong thả vừa về nhà.',
          correctKey: 'b',
          grammarPoint: 'ぶらぶら歩く: đi dạo thong thả, nhàn nhã không vội vàng',
          explanationVi:
            'Phân biệt 4 từ láy chỉ dáng đi kinh điển của N2: 「ぶらぶら」 là đi dạo thong thả, thư thái không mục đích vội vã; 「ふらふら」 là đi loạng choạng (do chóng mặt, say rượu, mệt); 「うろうろ」 là đi loanh quanh lảng vảng (có vẻ lạc đường hoặc đáng nghi); 「のろのろ」 là đi lề mề, chậm chạp (sắc thái chê bai).',
          options: [
            { key: 'a', text: 'ふらふら', meaningVi: 'loạng choạng, chao đảo', noteVi: 'Dùng khi mệt lả, chóng mặt, say xỉn.' },
            {
              key: 'b',
              text: 'ぶらぶら',
              meaningVi: 'thong thả, nhàn nhã (đi dạo)',
              noteVi: 'Đúng: いい天気なので、ぶらぶら歩きながら帰った.',
            },
            { key: 'c', text: 'うろうろ', meaningVi: 'loanh quanh, lảng vảng', noteVi: 'Dùng khi không biết đi đâu, đi đi lại lại đầy bồn chồn/đáng nghi.' },
            { key: 'd', text: 'のろのろ', meaningVi: 'lề mề, chậm chạp', noteVi: 'Mang sắc thái tiêu cực (chậm rì rì).' },
          ],
        },
        {
          id: 'mimi-u13-1-10',
          number: 10,
          prompt: 'あの{選手|せんしゅ}は{運動能力|うんどうのうりょく}が{高|たか}い。(___){練習熱心|れんしゅうねっしん}だ。',
          translationVi: 'Vận động viên kia có năng lực thể chất cao. Hơn nữa, anh ấy lại còn rất chăm chỉ luyện tập.',
          correctKey: 'b',
          grammarPoint: 'しかも: hơn nữa, thêm vào đó (bổ sung thông tin cùng chiều)',
          explanationVi:
            'Hai câu đều là điểm khen ngợi (năng lực cao + chăm chỉ luyện tập) nên cần liên từ bổ sung cùng chiều 「しかも」 (hơn nữa, không những thế). 「ただ」 là nhưng/chỉ có điều (nghịch chiều), 「すなわち」 là tức là (giải thích lại), 「したがって」 là do đó (kết quả).',
          options: [
            { key: 'a', text: 'ただ', meaningVi: 'tuy nhiên, chỉ có điều', noteVi: 'Dùng để nêu điểm ngoại lệ/hạn chế ngược chiều.' },
            {
              key: 'b',
              text: 'しかも',
              meaningVi: 'hơn nữa, thêm vào đó',
              noteVi: 'Đúng: Bổ sung thêm ưu điểm thứ hai cho vận động viên.',
            },
            { key: 'c', text: 'すなわち', meaningVi: 'tức là, nói cách khác', noteVi: 'Dùng để diễn giải lại cùng một nội dung.' },
            { key: 'd', text: 'したがって', meaningVi: 'do đó, vì vậy', noteVi: 'Chỉ quan hệ nguyên nhân → kết quả; năng lực cao không phải nguyên nhân dẫn tới chăm chỉ.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u13-s2',
      code: 'II',
      instructionJp: '[[　　　]]に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-u13-2-1',
          number: 1,
          prompt: '{彼|かれ}の{話|はなし}は[[すべて]]うそだった。',
          translationVi: 'Câu chuyện của anh ta tất cả đều là nói dối.',
          correctKey: 'd',
          grammarPoint: 'すべて ＝ 何もかも（なにもかも）: tất tần tật, mọi thứ không chừa cái gì',
          explanationVi:
            '「すべて」 nghĩa là tất cả, toàn bộ — đồng nghĩa với 「何もかも（なにもかも）」 (tất tần tật mọi thứ).',
          options: [
            { key: 'a', text: 'ほぼ', meaningVi: 'hầu như, gần như', noteVi: 'Chỉ gần hết (~90%), không phải toàn bộ 100%.' },
            { key: 'b', text: '{多少|たしょう}', meaningVi: 'ít nhiều, một chút', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'かなり', meaningVi: 'khá là', noteVi: 'Chỉ mức độ cao, không phải toàn bộ.' },
            { key: 'd', text: '{何|なに}もかも', meaningVi: 'tất tần tật, mọi thứ', noteVi: 'Đúng: すべて = 何もかも.' },
          ],
        },
        {
          id: 'mimi-u13-2-2',
          number: 2,
          prompt: '{高校|こうこう}{3年|さんねん}になると、{勉強|べんきょう}は[[さらに]]{難|むずか}しくなった。',
          translationVi: 'Lên lớp 12 (năm 3 cấp 3), việc học trở nên khó hơn nữa.',
          correctKey: 'c',
          grammarPoint: 'さらに ＝ いちだんと（一段と）: hơn nữa, tăng thêm một bậc',
          explanationVi:
            '「さらに（更に）」 nghĩa là càng thêm, hơn nữa — đồng nghĩa sát nhất với 「いちだんと（一段と）」 (hơn hẳn một bậc).',
          options: [
            { key: 'a', text: 'たえず', meaningVi: 'không ngừng nghỉ, liên tục', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'じょじょに', meaningVi: 'từ từ, dần dần', noteVi: 'Chỉ tốc độ thay đổi chậm rãi, khác với "hơn nữa".' },
            { key: 'c', text: 'いちだんと', meaningVi: 'hơn hẳn một bậc, càng thêm', noteVi: 'Đúng: さらに難しくなった = いちだんと難しくなった.' },
            { key: 'd', text: '{案|あん}の{定|じょう}', meaningVi: 'quả nhiên như dự đoán', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u13-2-3',
          number: 3,
          prompt: '{私|わたし}の{提案|ていあん}は{会議|かいぎ}で[[あっさり]]{認|みと}められた。',
          translationVi: 'Đề xuất của tôi đã được thông qua một cách dễ dàng / gọn lẹ trong cuộc họp.',
          correctKey: 'a',
          grammarPoint: 'あっさり ＝ かんたんに: dễ dàng, gọn lẹ (không rườm rà hay phản đối)',
          explanationVi:
            'Ngoài nghĩa chỉ vị thanh đạm (ăn uống), 「あっさり」 khi đi với hành động/kết quả mang nghĩa "một cách dễ dàng, nhanh gọn, không hề lằng nhằng hay gặp trở ngại" — đồng nghĩa với 「かんたんに（簡単に）」.',
          options: [
            { key: 'a', text: 'かんたんに', meaningVi: 'một cách dễ dàng', noteVi: 'Đúng: あっさり認められた = かんたんに認められた.' },
            { key: 'b', text: 'しつこく', meaningVi: 'dai dẳng, lằng nhằng', noteVi: 'Trái nghĩa với あっさり.' },
            { key: 'c', text: 'とりあえず', meaningVi: 'tạm thời, trước mắt', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: '{何|なん}とか', meaningVi: 'xoay xở bằng cách nào đó', noteVi: 'Mang nghĩa chật vật mới làm được, ngược sắc thái với あっさり.' },
          ],
        },
        {
          id: 'mimi-u13-2-4',
          number: 4,
          prompt: '{昨日|きのう}、{駅|えき}で[[{偶然|ぐうぜん}]]、{中学時代|ちゅうがくじだい}のクラスメートと{会|あ}った。',
          translationVi: 'Hôm qua ở nhà ga, tôi đã tình cờ bắt gặp người bạn cùng lớp hồi cấp 2.',
          correctKey: 'a',
          grammarPoint: '偶然会う ＝ ばったり会う: tình cờ gặp mặt bất ngờ',
          explanationVi:
            '「ばったり」 là phó từ tượng thanh/tượng hình chuyên đi với động từ 「会う／出会う」 với nghĩa "tình cờ bắt gặp ai đó một cách bất ngờ không hẹn trước" — đồng nghĩa trực tiếp với 「偶然（ぐうぜん）会う」.',
          options: [
            { key: 'a', text: 'ばったり', meaningVi: 'tình cờ bất ngờ (gặp mặt)', noteVi: 'Đúng: 偶然会った = ばったり会った.' },
            { key: 'b', text: 'たびたび', meaningVi: 'nhiều lần, thường xuyên', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'たまに', meaningVi: 'thỉnh thoảng', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'とっくに', meaningVi: 'từ lâu rồi', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u13-2-5',
          number: 5,
          prompt: '「{最近|さいきん}、お{仕事|しごと}の{方|ほう}はいかがですか」「[[さっぱり]]です」',
          translationVi: '“Dạo này công việc của anh thế nào rồi?” — “Chán lắm / Chẳng ra làm sao cả.”',
          correctKey: 'b',
          grammarPoint: 'さっぱり（〜ない / です）＝ ぜんぜん（ダメだ）: hoàn toàn không / chẳng ra làm sao',
          explanationVi:
            'Khi đi với phủ định (hoặc đứng rút gọn làm câu trả lời 「さっぱりです」), 「さっぱり」 mang nghĩa "hoàn toàn không / chẳng được chút nào" — đồng nghĩa với 「ぜんぜん（全然）」 (ぜんぜんです = ぜんぜんダメです).',
          options: [
            { key: 'a', text: 'まあまあ', meaningVi: 'tàm tạm, cũng được', noteVi: 'Mức độ trung bình, không tiêu cực như さっぱり.' },
            { key: 'b', text: 'ぜんぜん', meaningVi: 'hoàn toàn không (chẳng ra sao)', noteVi: 'Đúng: さっぱりです = ぜんぜん（ダメ）です.' },
            { key: 'c', text: 'とてもいい', meaningVi: 'rất tốt', noteVi: 'Trái nghĩa.' },
            { key: 'd', text: 'わからない', meaningVi: 'không biết', noteVi: 'Sai nghĩa.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u13-s3',
      code: 'III',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng từ cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-u13-3-1',
          number: 1,
          targetWord: 'いきなり',
          prompt: '「いきなり」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Khi đi bơi, không được bất thình lình nhảy ùm xuống nước ngay (mà phải khởi động trước).',
          correctKey: 'a',
          grammarPoint: 'いきなり: đột ngột, bất thình lình (bỏ qua các bước chuẩn bị/trình tự thông thường)',
          explanationVi:
            '「いきなり」 diễn tả hành động xảy ra đột ngột, **bỏ qua các bước chuẩn bị hoặc trình tự cần thiết trước đó** (VD: 準備運動もせずにいきなり水に飛び込む). Nó KHÔNG đồng nghĩa với 「さっそく」 (ngay lập tức vì háo hức — câu b), 「あっという間に」 (chớp mắt đã hết hàng — câu c), hay 「直ちに」 (lập tức xuất động theo quy trình khẩn cấp — câu d).',
          options: [
            {
              key: 'a',
              text: '{泳|およ}ぐとき、[[いきなり]]{水|みず}に{飛|と}び{込|こ}んではいけない。',
              noteVi: 'Đúng: Bỏ qua bước khởi động mà nhảy ngay xuống nước dùng 「いきなり」 cực chuẩn.',
            },
            {
              key: 'b',
              text: '{近所|きんじょ}に{新|あたら}しいレストランができたので、[[いきなり]]{行|い}ってみた。',
              noteVi: 'Sai: Có quán mới nên đi thử ngay phải dùng 「さっそく」.',
            },
            {
              key: 'c',
              text: '{広告|こうこく}の{品|しな}は[[いきなり]]{売|う}り{切|き}れてしまった。',
              noteVi: 'Sai: Bán hết vèo trong chốc lát dùng 「あっという間に」 hoặc 「すぐに」.',
            },
            {
              key: 'd',
              text: '{火事|かじ}の{連絡|れんらく}が{入|はい}り、[[いきなり]]{消防車|しょうぼうしゃ}が{出動|しゅつどう}した。',
              noteVi: 'Sai: Xe cứu hỏa xuất động ngay khi có báo cháy là phản ứng đúng quy trình, phải dùng 「直ちに（ただちに）」 hoặc 「すぐに」.',
            },
          ],
        },
        {
          id: 'mimi-u13-3-2',
          number: 2,
          targetWord: 'なんとも',
          prompt: '「なんとも」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Bị hỏi bất ngờ “Bạn nghĩ sao về tôi?”, tôi chẳng biết phải trả lời thế nào cả.',
          correctKey: 'd',
          grammarPoint: 'なんとも〜ない: chẳng thể nào ~ / không biết nói sao (đi với phủ định)',
          explanationVi:
            '「なんとも（何とも）」 khi dùng ở dạng phó từ chủ yếu đi với thể phủ định hoặc từ mang nghĩa khó diễn tả (VD: なんとも言えない, なんとも答えようがない, なんとも思わない). Tránh nhầm với: 「なんとか」 (xoay xở bằng cách nào đó — câu a), 「なんとなく」 (không hiểu sao lại có cảm giác — câu b), 「なんだか」 (cảm thấy sao sao ấy — câu c).',
          options: [
            {
              key: 'a',
              text: '{経済的|けいざいてき}には{厳|きび}しいが、[[なんとも]]{子|こ}どもを{留学|りゅうがく}させてやりたい。',
              noteVi: 'Sai: Muốn cố gắng xoay xở cho con đi du học phải dùng 「なんとか」 hoặc 「どうしても」.',
            },
            {
              key: 'b',
              text: '{理由|りゆう}はよくわからないが、{私|わたし}はあの{映画|えいが}が[[なんとも]]{好|す}きだ。',
              noteVi: 'Sai: Thích mà không rõ lý do phải dùng 「なんとなく」.',
            },
            {
              key: 'c',
              text: '[[なんとも]]{眠|ねむ}くなってきた。{宿題|しゅくだい}は{明日|あした}の{朝|あさ}やることにしよう。',
              noteVi: 'Sai: Tự nhiên thấy buồn ngủ dùng 「なんだか」 hoặc 「どうにも」.',
            },
            {
              key: 'd',
              text: '{急|きゅう}に「{私|わたし}をどう{思|おも}う？」と{聞|き}かれ、[[なんとも]]{答|こた}えようがなかった。',
              noteVi: 'Đúng: なんとも答えようがない = chẳng biết trả lời thế nào cả.',
            },
          ],
        },
        {
          id: 'mimi-u13-3-3',
          number: 3,
          targetWord: 'こっそり',
          prompt: '「こっそり」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Chuyện này vẫn còn là bí mật đấy, nhưng tôi chỉ lén nói riêng cho mỗi mình bạn biết thôi.',
          correctKey: 'b',
          grammarPoint: 'こっそり: lén lút, bí mật (để người khác không phát hiện ra)',
          explanationVi:
            '「こっそり」 mang nghĩa "làm lén lút, bí mật để người khác không hay biết" (VD: こっそり教える, こっそり抜け出す). Phân biệt cực kỳ quan trọng với 「そっと」 (nhẹ nhàng, khẽ khàng để không làm phiền/làm vỡ — câu c là 「そっとしておく」, câu d là 「そっと運ぶ」). Còn câu a làm nhanh kẻo tối là 「さっさと」.',
          options: [
            {
              key: 'a',
              text: '[[こっそり]]やらないと、{日|ひ}が{暮|く}れてしまうよ。',
              noteVi: 'Sai: Làm nhanh nhẹn lên kẻo trời tối phải dùng 「さっさと」.',
            },
            {
              key: 'b',
              text: 'これはまだ{秘密|ひみつ}なんだけど、あなたにだけ[[こっそり]]{教|おし}えてあげる。',
              noteVi: 'Đúng: 秘密をこっそり教える = lén tiết lộ bí mật riêng cho ai đó.',
            },
            {
              key: 'c',
              text: 'へんに{慰|なぐさ}めるより、{今|いま}は[[こっそり]]しておいた{方|ほう}がいいと{思|おも}うよ。',
              noteVi: 'Sai (bẫy kinh điển!): Để yên cho ai đó một mình là 「そっとしておく」.',
            },
            {
              key: 'd',
              text: '{壊|こわ}れやすいものですから、[[こっそり]]{運|はこ}んでください。',
              noteVi: 'Sai: Khiêng đồ dễ vỡ nhẹ nhàng cẩn thận dùng 「そっと」.',
            },
          ],
        },
        {
          id: 'mimi-u13-3-4',
          number: 4,
          targetWord: 'たっぷり',
          prompt: '「たっぷり」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Nghe nói ở đất nước đó người ta dành trọn vẹn hẳn 2 tiếng đồng hồ để thưởng thức bữa trưa.',
          correctKey: 'd',
          grammarPoint: 'たっぷり: dồi dào, dư dả, trọn vẹn hẳn (số lượng, thời gian, không gian)',
          explanationVi:
            '「たっぷり」 diễn tả lượng/thời gian dồi dào, dư dả, trọn vẹn — khi đứng trước khoảng thời gian 「たっぷり2時間もかけて」 nghĩa là "dành trọn hẳn 2 tiếng đồng hồ". Câu a ngán ngẩm lời biện minh là 「うんざりだ / たくさんだ」; câu b phải dùng 「十分に寝ている」 hoặc 「たっぷり寝ている」 (không chèn 「時間」 ngay trước); câu c ánh nắng tràn ngập phòng là 「部屋いっぱいに」.',
          options: [
            {
              key: 'a',
              text: '{言|い}い{訳|わけ}はもう[[たっぷり]]だ。',
              noteVi: 'Sai: Quá đủ / ngán ngẩm rồi phải dùng 「たくさんだ」 hoặc 「うんざりだ」.',
            },
            {
              key: 'b',
              text: '{私|わたし}はいつも{時間|じかん}[[たっぷり]]{寝|ね}ている。',
              noteVi: 'Sai cách kết hợp: Không nói 「時間たっぷり寝る」, chỉ nói 「たっぷり寝る」 hoặc 「十分寝る」.',
            },
            {
              key: 'c',
              text: '{部屋|へや}[[たっぷり]]に{日|ひ}が{差|さ}し{込|こ}んで、とても{暖|あたた}かそうだ。',
              noteVi: 'Sai: Tràn ngập khắp căn phòng phải dùng 「部屋いっぱいに」.',
            },
            {
              key: 'd',
              text: 'あの{国|くに}では[[たっぷり]]{2時間|にじかん}もかけて、{昼食|ちゅうしょく}を{楽|たの}しむそうだ。',
              noteVi: 'Đúng: たっぷり2時間もかけて = dành trọn vẹn hẳn 2 tiếng đồng hồ.',
            },
          ],
        },
        {
          id: 'mimi-u13-3-5',
          number: 5,
          targetWord: 'いよいよ',
          prompt: '「いよいよ」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Về đêm, mưa gió càng lúc càng trở nên dữ dội hơn.',
          correctKey: 'c',
          grammarPoint: 'いよいよ: (1) càng lúc càng ~ hơn nữa; (2) cuối cùng thời khắc đó cũng sắp đến',
          explanationVi:
            '「いよいよ」 có 2 nghĩa chính ở N2: (1) mức độ gia tăng mạnh hơn nữa (VD: 風雨はいよいよ強まった = mưa gió càng lúc càng mạnh hơn); (2) cuối cùng cũng sắp đến thời điểm mong chờ/quan trọng (いよいよ出発だ). Câu a ký ức mơ hồ là 「あいまいだ / ぼんやりしている」; câu b nghỉ không phép liên tục là 「たびたび / しょっちゅう」; câu d xin phép về là 「そろそろ失礼します」.',
          options: [
            {
              key: 'a',
              text: '{何年|なんねん}も{前|まえ}のことなので、{記憶|きおく}が[[いよいよ]]だ。',
              noteVi: 'Sai: Ký ức mơ hồ dùng 「あいまいだ」.',
            },
            {
              key: 'b',
              text: 'あまり[[いよいよ]]{無断欠勤|むだんけっきん}するので{注意|ちゅうい}した。',
              noteVi: 'Sai: Nghỉ không phép nhiều lần dùng 「たびたび」 hoặc 「しょっちゅう」.',
            },
            {
              key: 'c',
              text: '{夜|よる}になって、{風雨|ふうう}は[[いよいよ]]{強|つよ}まった。',
              noteVi: 'Đúng: 風雨はいよいよ強まった = mưa gió càng lúc càng mạnh hơn.',
            },
            {
              key: 'd',
              text: '「{今日|きょう}は[[いよいよ]]{失礼|しつれい}します」「まだいいじゃないですか」',
              noteVi: 'Sai: Đến lúc phải xin phép về dùng 「そろそろ失礼します」.',
            },
          ],
        },
      ],
    },
  ],
};
