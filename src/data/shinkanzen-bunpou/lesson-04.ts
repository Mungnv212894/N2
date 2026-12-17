import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson04: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-04',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}4{課|か} {範囲|はんい}の{始|はじ}まりと{終|お}わり・その{間|あいだ} — {練習|れんしゅう}',
  titleVi: 'Bài 4: Điểm đầu, điểm cuối và khoảng phạm vi (Bài tập thực hành)',
  subtitle: '26 câu luyện tập 6 mẫu ngữ pháp cốt lõi: ～をはじめ, ～からして, ～にわたって, ～を通じて／～を通して, ～限り, ～だけ',
  sourcePages: 'Sách tr. 22–23 (PDF tr. 32–33) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l04-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～をはじめ（として）」 (Đứng đầu / Tiêu biểu là ~, và còn nhiều ~ khác nữa).',
      focusTag: '① ～をはじめ（として）',
      questions: [
        {
          id: 'skb-l04-1-1',
          number: 1,
          prompt: '(___)をはじめ、{日本|にほん}の{大|おお}きい{都市|とし}には{外国|がいこく}からの{観光客|かんこうきゃく}も{多|おお}い。',
          translationVi: 'Đứng đầu là Tokyo, tại các thành phố lớn của Nhật Bản có rất nhiều khách du lịch từ nước ngoài.',
          correctKey: 'b',
          grammarPoint: 'N tiêu biểu nhất + をはじめ',
          explanationVi:
            'Trước 「～をはじめ」 phải là **đối tượng tiêu biểu nhất, đại diện số 1** trong nhóm được nêu ở vế sau (các thành phố lớn của Nhật Bản → thủ đô **東京** là đại diện tiêu biểu nhất, không dùng Sendai hay Nagoya).',
          options: [
            { key: 'a', text: '{仙台|せんだい}', noteVi: 'Sai: Sendai không phải thành phố đại diện số 1 của Nhật Bản.' },
            { key: 'b', text: '{東京|とうきょう}', noteVi: 'Đúng: Đại diện tiêu biểu nhất cho các thành phố lớn của Nhật.' },
            { key: 'c', text: '{名古屋|なごや}', noteVi: 'Sai: Không phải thành phố tiêu biểu đứng đầu như Tokyo.' },
          ],
        },
        {
          id: 'skb-l04-1-2',
          number: 2,
          prompt: '{校長先生|こうちょうせんせい}をはじめ、(___)には{大変|たいへん}お{世話|せわ}になりました。',
          translationVi: 'Đứng đầu là thầy hiệu trưởng, tôi đã nhận được rất nhiều sự giúp đỡ từ các thầy cô giáo trong trường.',
          correctKey: 'a',
          grammarPoint: 'Aをはじめ、B (B phải là tập hợp lớn hơn bao hàm A)',
          explanationVi:
            'Trong mẫu 「Aをはじめ、B」, **B phải là nhóm lớn hơn bao hàm cả A** (thầy hiệu trưởng nằm trong tập hợp 「学校の先生たち」 — các thầy cô trong trường). 「佐藤先生」 chỉ là 1 cá nhân (không phải tập hợp), còn 「事務室の人たち」 (nhân viên văn phòng) không bao hàm hiệu trưởng.',
          options: [
            { key: 'a', text: '{学校|がっこう}の{先生|せんせい}たち', noteVi: 'Đúng: Tập hợp rộng bao hàm cả thầy hiệu trưởng.' },
            { key: 'b', text: '{佐藤先生|さとうせんせい}', noteVi: 'Sai: Chỉ một cá nhân đơn lẻ, không phải nhóm rộng hơn.' },
            { key: 'c', text: '{事務室|じむしつ}の{人|ひと}たち', noteVi: 'Sai: Nhóm nhân viên văn phòng không cùng loại/bao hàm hiệu trưởng.' },
          ],
        },
        {
          id: 'skb-l04-1-3',
          number: 3,
          prompt: 'オーストラリアではコアラをはじめ、(___)がいろいろ{見|み}られる。',
          translationVi: 'Ở Úc, tiêu biểu là gấu túi Koala, có thể nhìn thấy đủ loại động vật quý hiếm.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～をはじめ là danh từ khái quát bao trùm ví dụ phía trước',
          explanationVi:
            'Koala là một loài **động vật quý hiếm (珍しい動物)** nên 「珍しい動物」 là danh từ khái quát bao trùm chuẩn xác nhất. 「カンガルーなど」 chỉ là một loài khác cùng cấp chứ không bao trùm Koala, còn 「多くの鳥」 (nhiều loài chim) khác hoàn toàn loài với Koala.',
          options: [
            { key: 'a', text: '{珍|めずら}しい{動物|どうぶつ}', noteVi: 'Đúng: Nhóm khái quát bao hàm Koala.' },
            { key: 'b', text: 'カンガルーなど', noteVi: 'Sai: Cùng cấp liệt kê chứ không bao trùm Koala (hơn nữa vế sau đã có 「いろいろ」).' },
            { key: 'c', text: '{多|おお}くの{鳥|とり}', noteVi: 'Sai: Koala không phải loài chim.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l04-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～からして」 (Ngay từ cái nhỏ nhất/đầu tiên như ~ đã thấy ~ rồi, huống hồ những thứ khác).',
      focusTag: '② ～からして',
      questions: [
        {
          id: 'skb-l04-2-1',
          number: 1,
          prompt: 'あのレストランは、(___)からしてわたしは{好|す}きになれなかった。',
          translationVi: 'Nhà hàng đó, ngay từ màu sắc của bát đĩa thôi tôi đã không thể nào thích nổi rồi.',
          correctKey: 'b',
          grammarPoint: 'N (chi tiết nhỏ/phụ) + からして (ngay từ điểm nhỏ đã không ổn)',
          explanationVi:
            '「～からして」 đưa ra **một chi tiết nhỏ, phụ hoặc ấn tượng đầu tiên** để suy ra tổng thể đều tệ/không ổn (ngay cả màu bát đĩa 「食器の色」 đã không thích, huống chi là món ăn hay hương vị). 「料理」 và 「味」 là yếu tố chính cốt lõi nhất của nhà hàng nên không dùng 「からして」.',
          options: [
            { key: 'a', text: '{料理|りょうり}', noteVi: 'Sai: Món ăn là yếu tố chính, không phải chi tiết nhỏ/ban đầu.' },
            { key: 'b', text: '{食器|しょっき}の{色|いろ}', noteVi: 'Đúng: Chi tiết nhỏ/phụ nhưng ngay từ đó đã không ưng rồi.' },
            { key: 'c', text: '{味|あじ}', noteVi: 'Sai: Hương vị là yếu tố cốt lõi của nhà hàng.' },
          ],
        },
        {
          id: 'skb-l04-2-2',
          number: 2,
          prompt: '{君|きみ}は{選手|せんしゅ}になるのはまだ{無理|むり}だなあ。ボールの{投|な}げ{方|かた}からして(___)。',
          translationVi: 'Cậu để trở thành tuyển thủ thì vẫn chưa được đâu. Ngay từ cách ném bóng đã thấy thiếu luyện tập rồi.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～からして là đánh giá/nhận xét của người nói (không dùng rủ rê, mệnh lệnh)',
          explanationVi:
            'Sau 「～からして」 là **câu nêu đánh giá, nhận định của người nói** (練習が足りない — thiếu luyện tập), thường mang sắc thái chê bai/tiêu cực. KHÔNG dùng câu rủ rê (やろう) hay mệnh lệnh (やり直せ).',
          options: [
            { key: 'a', text: '{練習|れんしゅう}が{足|た}りない', noteVi: 'Đúng: Nhận định/đánh giá tiêu cực của người nói.' },
            { key: 'b', text: '{練習|れんしゅう}をしっかりやろう', noteVi: 'Sai: Câu rủ rê (働きかけの文).' },
            { key: 'c', text: '{練習|れんしゅう}をやり{直|なお}せ', noteVi: 'Sai: Câu mệnh lệnh.' },
          ],
        },
        {
          id: 'skb-l04-2-3',
          number: 3,
          prompt: '{息子|むすこ}は30{歳|さい}にもなるのに{話|はな}し{方|かた}からして(___)。',
          translationVi: 'Con trai tôi đã 30 tuổi đầu rồi mà ngay từ cách nói chuyện đã vẫn còn trẻ con quá.',
          correctKey: 'c',
          grammarPoint: '～からして thường đi với đánh giá tiêu cực / phê phán',
          explanationVi:
            'Kết hợp với 「30歳にもなるのに」 (đã 30 tuổi rồi mà...) và sắc thái phê phán đặc trưng của 「～からして」, vế sau phải là đánh giá tiêu cực **「まだ子供っぽい」** (vẫn còn trẻ con). Câu a và b mang nghĩa tích cực nên không hợp.',
          options: [
            { key: 'a', text: 'おもしろい', noteVi: 'Sai sắc thái: Không khớp với sự phàn nàn 「30歳にもなるのに」.' },
            { key: 'b', text: '{少|すこ}しうまくなった', noteVi: 'Sai sắc thái: Đánh giá tiến bộ tích cực.' },
            { key: 'c', text: 'まだ{子供|こども}っぽい', noteVi: 'Đúng: Phê phán ngay từ cách ăn nói đã còn trẻ con.' },
          ],
        },
        {
          id: 'skb-l04-2-4',
          number: 4,
          prompt: 'この{服|ふく}は(___)、{色|いろ}からしてどうもわたしには{合|あ}いそうもない。',
          translationVi: 'Bộ quần áo này, thiết kế thì khỏi nói rồi, ngay từ màu sắc thôi dường như cũng chẳng hợp với tôi.',
          correctKey: 'c',
          grammarPoint: '「Aはもちろん、Bからして〜」 (A đương nhiên đã tệ/không hợp, ngay cả B cũng...)',
          explanationVi:
            '「～からして」 mang hàm ý **không chỉ riêng điểm này mà những điểm khác cũng thế**. Vì vậy vế trước phải đi cùng chiều phủ định/không hợp như 「デザインはもちろん」 (thiết kế thì khỏi phải nói rồi, ngay từ màu sắc đã không hợp). Câu a và b lại khen/thích bộ đồ nên mâu thuẫn với hàm ý của 「からして」.',
          options: [
            { key: 'a', text: 'サイズもデザインも{満足|まんぞく}だが', noteVi: 'Sai sắc thái: Nếu các mặt khác đều hài lòng thì không dùng からして.' },
            { key: 'b', text: '{気|き}に{入|い}っているのだが', noteVi: 'Sai sắc thái: Trái với hàm ý tổng thể đều không hợp của からして.' },
            { key: 'c', text: 'デザインはもちろん', noteVi: 'Đúng: Cùng chiều tiêu cực ("thiết kế thì khỏi nói, ngay cả màu cũng không hợp").' },
          ],
        },
      ],
    },
    {
      id: 'skb-l04-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～にわたって」 (Kéo dài suốt khoảng thời gian / Trải rộng trên toàn bộ phạm vi ~).',
      focusTag: '③ ～にわたって',
      questions: [
        {
          id: 'skb-l04-3-1',
          number: 1,
          prompt: '(___)にわたってこの{町|まち}には{観光客|かんこうきゃく}が{大勢|おおぜい}{来|き}た。',
          translationVi: 'Suốt trong 1 tuần liền, rất đông khách du lịch đã đến thị trấn này.',
          correctKey: 'c',
          grammarPoint: 'Danh từ chỉ độ dài thời gian/phạm vi (1週間) + にわたって',
          explanationVi:
            'Trước 「～にわたって」 là danh từ chỉ **độ dài thời gian, số lần, hoặc phạm vi rộng** (như 1週間, 3日間, 10年, 全国). Không dùng với tên tháng cụ thể (5月) hay tên một kỳ nghỉ cụ thể (5月の連休).',
          options: [
            { key: 'a', text: '5{月|がつ}', noteVi: 'Sai: Tên tháng cụ thể, không phải từ chỉ độ dài/khoảng thời gian.' },
            { key: 'b', text: '5{月|がつ}の{連休|れんきゅう}', noteVi: 'Sai: Tên kỳ nghỉ cụ thể (nếu dùng sẽ là 「連休中」).' },
            { key: 'c', text: '1{週間|しゅうかん}', noteVi: 'Đúng: Độ dài khoảng thời gian 「1週間にわたって」.' },
          ],
        },
        {
          id: 'skb-l04-3-2',
          number: 2,
          prompt: '(___)にわたって{花|はな}が{多|おお}い。',
          translationVi: 'Trên khắp toàn bộ tỉnh này có rất nhiều hoa.',
          correctKey: 'c',
          grammarPoint: '～にわたって dùng cho phạm vi không gian rộng lớn',
          explanationVi:
            '「～にわたって」 mang sắc thái nhấn mạnh **phạm vi rộng lớn** (như この県全体 — toàn bộ tỉnh này, 全国, 世界中). Không dùng cho không gian nhỏ hẹp như sân vườn nhà mình (うちの庭) hay khu vực trước nhà ga (駅前).',
          options: [
            { key: 'a', text: 'うちの{庭|にわ}', noteVi: 'Sai: Không gian quá nhỏ.' },
            { key: 'b', text: '{駅前|えきまえ}', noteVi: 'Sai: Phạm vi hẹp, không hợp với にわたって.' },
            { key: 'c', text: 'この{県全体|けんぜんたい}', noteVi: 'Đúng: Phạm vi địa lý rộng lớn.' },
          ],
        },
        {
          id: 'skb-l04-3-3',
          number: 3,
          prompt: '{日本全国|にほんぜんこく}にわたって(___)。',
          translationVi: 'Trên khắp toàn quốc Nhật Bản có vô số vườn quốc gia.',
          correctKey: 'b',
          grammarPoint: 'Vế sau phải là sự việc/trạng thái phân bố rộng khắp phạm vi đó',
          explanationVi:
            'Vế sau của 「日本全国にわたって」 phải là thứ **trải rộng/tồn tại ở khắp nơi trên phạm vi đó** (数多くの国立公園がある — có rất nhiều vườn quốc gia). Núi Phú Sĩ chỉ nằm ở 1 chỗ (a), còn "có 4 hòn đảo lớn" (c) là cấu tạo địa lý tổng thể chứ không phải thứ phân bố khắp nơi.',
          options: [
            { key: 'a', text: '{富士山|ふじさん}が{一番高|いちばんたか}い', noteVi: 'Sai: Núi Phú Sĩ chỉ là 1 điểm duy nhất.' },
            { key: 'b', text: '{数多|かずおお}くの{国立公園|こくりつこうえん}がある', noteVi: 'Đúng: Phân bố trải rộng khắp toàn quốc.' },
            { key: 'c', text: '{四|よっ}つの{大|おお}きな{島|しま}がある', noteVi: 'Sai: Nêu số lượng đảo cấu thành đất nước, không phải trạng thái trải khắp.' },
          ],
        },
        {
          id: 'skb-l04-3-4',
          number: 4,
          prompt: 'うちでは{親子|おやこ}2{代|だい}にわたって(___)。',
          translationVi: 'Nhà tôi đã kinh doanh cửa hàng cá suốt 2 thế hệ cha con.',
          correctKey: 'a',
          grammarPoint: '～にわたって + trạng thái/hoạt động duy trì liên tục suốt khoảng thời gian đó',
          explanationVi:
            'Vế sau của 「2代にわたって」 (suốt 2 thế hệ) phải là **hoạt động kéo dài liên tục suốt khoảng thời gian đó** (魚屋をやっている — làm nghề bán cá). 「開いた」 (mở tiệm) và 「閉じた」 (đóng tiệm) đều là hành động xảy ra tại một thời điểm duy nhất.',
          options: [
            { key: 'a', text: '{魚屋|さかなや}をやっている', noteVi: 'Đúng: Hoạt động duy trì liên tục suốt 2 thế hệ.' },
            { key: 'b', text: '{魚屋|さかなや}を{開|ひら}いた', noteVi: 'Sai: Hành động khoảnh khắc (mở cửa hàng 1 lần).' },
            { key: 'c', text: '{魚屋|さかなや}を{閉|と}じた', noteVi: 'Sai: Hành động khoảnh khắc (đóng cửa 1 lần).' },
          ],
        },
      ],
    },
    {
      id: 'skb-l04-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～を通じて・～を通して」 (Suốt cả khoảng thời gian ~ / Thông qua trung gian ~).',
      focusTag: '④ ～を通じて・～を通して',
      questions: [
        {
          id: 'skb-l04-4-1',
          number: 1,
          prompt: 'この{高齢者施設|こうれいしゃしせつ}では、(___)を{通|つう}じていろいろ{楽|たの}しいイベントが{行|おこな}われる。',
          translationVi: 'Tại viện dưỡng lão này, suốt cả bốn mùa đều tổ chức rất nhiều sự kiện thú vị.',
          correctKey: 'a',
          grammarPoint: 'Khoảng thời gian tương đối dài/trọn chu kỳ (四季・一年) + を通じて',
          explanationVi:
            'Với nghĩa thời gian ("xuyên suốt"), 「～を通じて」 đi với **khoảng thời gian dài hoặc một chu kỳ trọn vẹn** như 「四季」 (bốn mùa), 「一年」 (cả năm), 「一生」 (cả đời). Không dùng cho khoảng ngắn như 「3時間」 hay từ chỉ thời điểm hiện tại kiểu 「今年」 (phải là 「この1年」).',
          options: [
            { key: 'a', text: '{四季|しき}', noteVi: 'Đúng: Cụm rất hay gặp 「四季を通じて」 (xuyên suốt bốn mùa).' },
            { key: 'b', text: '{今年|ことし}', noteVi: 'Sai: Không dùng 「今年を通じて」 (thường dùng 「一年を通じて」).' },
            { key: 'c', text: '3{時間|じかん}', noteVi: 'Sai: Khoảng thời gian quá ngắn.' },
          ],
        },
        {
          id: 'skb-l04-4-2',
          number: 2,
          prompt: '(___)を{通|つう}じて、{現地|げんち}のコンサートの{入場券|にゅうじょうけん}を{予約|よやく}しておいた。',
          translationVi: 'Tôi đã đặt trước vé vào cửa buổi hòa nhạc tại địa phương thông qua công ty du lịch.',
          correctKey: 'c',
          grammarPoint: '～を通じて／～を通して đi với phương tiện trung gian (không phải công cụ trực tiếp)',
          explanationVi:
            'Với nghĩa phương tiện ("thông qua"), 「～を通じて」 đi với **đối tượng đóng vai trò trung gian đứng giữa** (như 旅行会社 — công ty du lịch, 友人 — bạn bè, インターネット). Không dùng cho phương tiện/công cụ trực tiếp như 「英語で」 hay 「電話で」.',
          options: [
            { key: 'a', text: '{英語|えいご}', noteVi: 'Sai: Ngôn ngữ là công cụ trực tiếp (dùng 英語で).' },
            { key: 'b', text: '{電話|でんわ}', noteVi: 'Sai: Phương tiện liên lạc trực tiếp (dùng 電話で).' },
            { key: 'c', text: '{旅行会社|りょこうがいしゃ}', noteVi: 'Đúng: Đơn vị trung gian đứng ra đặt vé hộ.' },
          ],
        },
        {
          id: 'skb-l04-4-3',
          number: 3,
          prompt: 'リンさんはこの1{年|ねん}を{通|とお}して(___)。',
          translationVi: 'Suốt cả 1 năm nay, bạn Linh chưa từng đi muộn dù chỉ một lần.',
          correctKey: 'a',
          grammarPoint: '～を通して (thời gian) + trạng thái không đổi xuyên suốt cả giai đoạn',
          explanationVi:
            '「この1年を通して」 diễn tả **trạng thái đồng nhất, liên tục không đổi từ đầu đến cuối năm** (一度も遅刻しなかった — không hề đi muộn lần nào). 「時々遅刻した」 (thỉnh thoảng đi muộn) và 「一度だけ遅刻した」 (đi muộn 1 lần) không phải trạng thái xuyên suốt không đổi.',
          options: [
            { key: 'a', text: '{一度|いちど}も{遅刻|ちこく}しなかった', noteVi: 'Đúng: Trạng thái duy trì nhất quán suốt cả năm.' },
            { key: 'b', text: '{時々|ときどき}{遅刻|ちこく}した', noteVi: 'Sai: Sự việc ngắt quãng, không nhất quán suốt giai đoạn.' },
            { key: 'c', text: '{一度|いちど}だけ{遅刻|ちこく}した', noteVi: 'Sai: Sự việc đơn lẻ 1 lần.' },
          ],
        },
        {
          id: 'skb-l04-4-4',
          number: 4,
          prompt: '{子供|こども}たちが{書|か}いた{作文|さくぶん}を{通|とお}して(___)。',
          translationVi: 'Thông qua những bài tập làm văn do bọn trẻ viết, tôi đã biết được thực trạng của thế giới trẻ em.',
          correctKey: 'b',
          grammarPoint: '～を通して + kết quả nhận thức/giao lưu thu được qua vật trung gian',
          explanationVi:
            '「作文を通して」 lấy bài văn làm **cầu nối/trung gian** để hiểu sâu về đối tượng đằng sau nó (子供社会の現状を知った — biết được thực trạng xã hội trẻ em). Câu a (lập kế hoạch bài giảng) không dùng bài văn như cầu nối theo nghĩa này, còn câu c (rất cảm động) thì dùng nguyên nhân trực tiếp 「作文を読んで」.',
          options: [
            { key: 'a', text: '{授業計画|じゅぎょうけいかく}を{立|た}てた', noteVi: 'Sai: Thường dùng 「～をもとに」 (dựa trên cơ sở).' },
            { key: 'b', text: '{子供社会|こどもしゃかい}の{現状|げんじょう}を{知|し}った', noteVi: 'Đúng: Nhờ bài văn làm trung gian mà hiểu được thực trạng bên trong.' },
            { key: 'c', text: '{非常|ひじょう}に{感動|かんどう}した', noteVi: 'Sai: Cảm xúc trực tiếp khi đọc bài văn, không qua trung gian.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l04-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～限（かぎ）り」 (Trong suốt phạm vi / Hết mức giới hạn của ~).',
      focusTag: '⑤ ～限り',
      questions: [
        {
          id: 'skb-l04-5-1',
          number: 1,
          prompt: '{高山|たかやま}さんは、(___){限|かぎ}り{自分|じぶん}の{戦争体験|せんそうたいけん}を{伝|つた}えていきたいと{語|かた}った。',
          translationVi: 'Ông Takayama chia sẻ rằng ông muốn tiếp tục kể lại trải nghiệm chiến tranh của bản thân chừng nào còn sống (hết cả cuộc đời).',
          correctKey: 'a',
          grammarPoint: 'N + の + 限り (命の限り・力の限り・声の限り)',
          explanationVi:
            'Khi đi với danh từ, cấu trúc bắt buộc là **N + の限り** (命の限り — chừng nào còn hơi thở/mạng sống, 力の限り — hết sức lực). Không dùng 「命に」 hay ghép trực tiếp 「命」.',
          options: [
            { key: 'a', text: '{命|いのち}の', noteVi: 'Đúng: Danh từ + の限り (命の限り = suốt phần đời còn lại).' },
            { key: 'b', text: '{命|いのち}に', noteVi: 'Sai trợ từ: Phải dùng の.' },
            { key: 'c', text: '{命|いのち}', noteVi: 'Sai: Thiếu trợ từ の.' },
          ],
        },
        {
          id: 'skb-l04-5-2',
          number: 2,
          prompt: 'わたしが(___){限|かぎ}りのことはもうみんな{話|はな}した。{後|あと}は{自分|じぶん}で{判断|はんだん}しなさい。',
          translationVi: 'Tất cả những gì trong phạm vi tôi biết thì tôi đã nói hết rồi. Phần còn lại hãy tự mình phán đoán đi.',
          correctKey: 'b',
          grammarPoint: 'Vている / Động từ khả năng + 限り (trong toàn bộ phạm vi hiểu biết/khả năng)',
          explanationVi:
            'Trước 「～限り」 khi đi với động từ thường là **Vている** (知っている — biết) hoặc **động từ khả năng** (できる, 見える). Không dùng Vた như 「ニュースを見た」 hay 「カメラで撮った」.',
          options: [
            { key: 'a', text: 'ニュースを{見|み}た', noteVi: 'Sai: Không dùng Vた chỉ hành động quá khứ trước 限り.' },
            { key: 'b', text: '{知|し}っている', noteVi: 'Đúng: 「知っている限りのこと」 = tất cả những gì tôi biết.' },
            { key: 'c', text: 'カメラで{撮|と}った', noteVi: 'Sai: Không dùng Vた.' },
          ],
        },
        {
          id: 'skb-l04-5-3',
          number: 3,
          prompt: '{映画|えいが}が{好|す}きなので、{時間|じかん}とお{金|かね}が(___){限|かぎ}り{見|み}に{行|い}っている。',
          translationVi: 'Vì thích xem phim nên chừng nào thời gian và tiền bạc còn cho phép, tôi vẫn đi xem.',
          correctKey: 'a',
          grammarPoint: 'Cụm cố định 「時間とお金が許す限り」 (chừng nào thời gian và tiền bạc cho phép)',
          explanationVi:
            'Đây là cách diễn đạt cố định rất thông dụng: **「（時間・お金・体力など）が許す限り」** (dùng thể từ điển Vる 「許す」, không chia khả năng 「許せる」 hay quá khứ 「許した」).',
          options: [
            { key: 'a', text: '{許|ゆる}す', noteVi: 'Đúng: Cụm cố định 「～が許す限り」 (chừng nào ~ còn cho phép).' },
            { key: 'b', text: '{許|ゆる}せる', noteVi: 'Sai: Không chia thể khả năng trong cụm cố định này.' },
            { key: 'c', text: '{許|ゆる}した', noteVi: 'Sai: Không dùng thì quá khứ.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l04-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～だけ」 (Hết mức có thể / Bao nhiêu tùy thích trong giới hạn ~).',
      focusTag: '⑥ ～だけ',
      questions: [
        {
          id: 'skb-l04-6-1',
          number: 1,
          prompt: '{文房具|ぶんぼうぐ}が{必要|ひつよう}な{場合|ばあい}は、この{棚|たな}から(___)だけ{取|と}って{使|つか}ってください。',
          translationVi: 'Trường hợp cần văn phòng phẩm, hãy cứ lấy bao nhiêu tùy nhu cầu từ cái kệ này để dùng nhé.',
          correctKey: 'c',
          grammarPoint: 'Tính từ な (必要な・好きな) + だけ',
          explanationVi:
            'Khi kết nối tính từ đuôi な với 「だけ」 (mang nghĩa "bao nhiêu tùy thích/tùy cần"), ta giữ nguyên **な**: 「必要なだけ」 (bao nhiêu cần thiết), 「好きなだけ」 (bao nhiêu tùy thích).',
          options: [
            { key: 'a', text: '{必要|ひつよう}', noteVi: 'Sai chia thể: Thiếu な trước だけ.' },
            { key: 'b', text: '{必要|ひつよう}だ', noteVi: 'Sai chia thể: Không dùng だ trước だけ.' },
            { key: 'c', text: '{必要|ひつよう}な', noteVi: 'Đúng: 「必要なだけ」 = lấy đúng lượng cần thiết.' },
          ],
        },
        {
          id: 'skb-l04-6-2',
          number: 2,
          prompt: '{両手|りょうて}に(___)だけのみかんをもらって{帰|かえ}った。',
          translationVi: 'Tôi đã nhận và mang về nhiều quýt hết mức hai tay có thể ôm được.',
          correctKey: 'b',
          grammarPoint: 'Động từ thể khả năng (Vる) + だけ (hết mức có thể)',
          explanationVi:
            '「～だけ」 với nghĩa **"hết giới hạn khả năng"** rất hay đi với **động từ thể khả năng ở thể từ điển** (持てるだけ — hết mức có thể cầm được, 積めるだけ, 食べられるだけ). Không dùng thể thường 「持つ」 hay quá khứ 「持てた」.',
          options: [
            { key: 'a', text: '{持|も}つ', noteVi: 'Sai: Phải dùng thể khả năng 「持てる」 (có thể cầm).' },
            { key: 'b', text: '{持|も}てる', noteVi: 'Đúng: 「持てるだけ」 = hết mức hai tay có thể cầm được.' },
            { key: 'c', text: '{持|も}てた', noteVi: 'Sai: Không dùng thì quá khứ trước だけ.' },
          ],
        },
        {
          id: 'skb-l04-6-3',
          number: 3,
          prompt: '{家事|かじ}はわたしがやっておくから、(___)だけ{寝|ね}ていてもいいよ。',
          translationVi: 'Việc nhà cứ để tôi làm sẵn cho, cậu cứ ngủ bao nhiêu tùy thích cũng được đấy.',
          correctKey: 'b',
          grammarPoint: '好きなだけ (bao nhiêu tùy thích)',
          explanationVi:
            '「～だけ」 mang nghĩa giới hạn mức độ thường đi với 「～たい」「欲しい」「好きな」「必要な」. Cụm **「好きなだけ寝ていてもいいよ」** (cứ ngủ thỏa thích bao nhiêu cũng được) là tự nhiên nhất. 「疲れた」 và 「眠い」 không kết hợp kiểu này.',
          options: [
            { key: 'a', text: '{疲|つか}れた', noteVi: 'Sai: Không dùng Vた chỉ trạng thái mệt mỏi.' },
            { key: 'b', text: '{好|す}きな', noteVi: 'Đúng: 「好きなだけ」 = bao nhiêu tùy thích.' },
            { key: 'c', text: '{眠|ねむ}い', noteVi: 'Sai: Tính từ chỉ cảm giác buồn ngủ không dùng với だけ theo nghĩa mức độ giới hạn.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l04-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp của Bài 4.',
      focusTag: 'Tổng hợp phân biệt 1~6',
      questions: [
        {
          id: 'skb-l04-7-1',
          number: 1,
          prompt: 'ご{両親|りょうしん}(___){家族|かぞく}の{皆|みな}さんによろしくお{伝|つた}えください。',
          translationVi: 'Xin hãy gửi lời hỏi thăm của tôi tới mọi người trong gia đình, trước hết là hai bác (bố mẹ bạn).',
          correctKey: 'a',
          grammarPoint: 'N tiêu biểu (ご両親) + をはじめ + nhóm lớn hơn (家族の皆さん)',
          explanationVi:
            'Bố mẹ (ご両親) là đối tượng tiêu biểu đứng đầu trong tập hợp "mọi người trong gia đình" (家族の皆さん) → chuẩn mẫu **「をはじめ」**.',
          options: [
            { key: 'a', text: 'をはじめ', noteVi: 'Đúng: Đứng đầu là bố mẹ, cùng toàn thể gia đình.' },
            { key: 'b', text: 'からして', noteVi: 'Sai: Mang nghĩa phê phán/suy đoán từ chi tiết nhỏ.' },
            { key: 'c', text: 'を{通|つう}じて', noteVi: 'Sai: Không phải nhờ bố mẹ làm trung gian (nếu trung gian sẽ không hợp nghĩa với ngữ cảnh này).' },
          ],
        },
        {
          id: 'skb-l04-7-2',
          number: 2,
          prompt: '{彼|かれ}は{着|き}ているもの(___){人|ひと}とは{違|ちが}う。ちょっと{変|か}わった{人|ひと}だ。',
          translationVi: 'Anh ta ngay từ quần áo đang mặc thôi đã khác người rồi. Quả là một người hơi kỳ lạ.',
          correctKey: 'c',
          grammarPoint: '～からして (ngay từ ấn tượng bên ngoài đầu tiên đã thấy khác thường)',
          explanationVi:
            'Nêu một dấu hiệu dễ thấy ngay bên ngoài (着ているもの — quần áo mặc trên người) để nhận xét tổng thể rằng anh ta là người kỳ lạ → chuẩn **「からして」**.',
          options: [
            { key: 'a', text: 'をはじめ', noteVi: 'Sai: Phía sau không có nhóm rộng hơn bao hàm "quần áo".' },
            { key: 'b', text: 'にわたって', noteVi: 'Sai: Không phải khoảng thời gian hay phạm vi rộng.' },
            { key: 'c', text: 'からして', noteVi: 'Đúng: Ngay từ trang phục thôi đã khác người rồi.' },
          ],
        },
        {
          id: 'skb-l04-7-3',
          number: 3,
          prompt: '{全科目|ぜんかもく}(___){彼|かれ}は{成績|せいせき}がいい。',
          translationVi: 'Trên toàn bộ tất cả các môn học, thành tích của cậu ấy đều rất tốt.',
          correctKey: 'b',
          grammarPoint: 'Phạm vi bao quát (全科目) + にわたって',
          explanationVi:
            '「全科目」 (tất cả mọi môn học) là danh từ chỉ **toàn bộ phạm vi rộng** → kết hợp chuẩn với **「にわたって」** (xuyên suốt/trên toàn bộ các môn).',
          options: [
            { key: 'a', text: 'をはじめ', noteVi: 'Sai: 全科目 đã là toàn bộ rồi, không phải 1 ví dụ đại diện.' },
            { key: 'b', text: 'にわたって', noteVi: 'Đúng: Bao trùm toàn bộ phạm vi các môn học.' },
            { key: 'c', text: 'の{限|かぎ}り', noteVi: 'Sai nghĩa và không tự nhiên với 全科目.' },
          ],
        },
        {
          id: 'skb-l04-7-4',
          number: 4,
          prompt: 'スミスさんは{在日期間|ざいにちきかん}(___){環境保護|かんきょうほご}キャンペーンに{一生懸命|いっしょうけんめい}だった。',
          translationVi: 'Suốt cả thời gian sống ở Nhật, anh Smith đã hết mình tham gia chiến dịch bảo vệ môi trường.',
          correctKey: 'c',
          grammarPoint: 'Khoảng thời gian (在日期間) + を通して',
          explanationVi:
            '「在日期間」 (khoảng thời gian ở Nhật) là một giai đoạn thời gian tương đối dài, đi với trạng thái liên tục xuyên suốt cả giai đoạn đó → chọn **「を通して」**.',
          options: [
            { key: 'a', text: 'をはじめとして', noteVi: 'Sai: Không phải liệt kê ví dụ tiêu biểu.' },
            { key: 'b', text: 'からして', noteVi: 'Sai: Không phải chi tiết nhỏ để đánh giá.' },
            { key: 'c', text: 'を{通|とお}して', noteVi: 'Đúng: Xuyên suốt cả thời gian sống tại Nhật.' },
          ],
        },
        {
          id: 'skb-l04-7-5',
          number: 5,
          prompt: '{考|かんが}えられる(___){考|かんが}えてみたんですが、いい{案|あん}が{出|で}てきませんでした。',
          translationVi: 'Tôi đã thử suy nghĩ hết tất cả những gì có thể nghĩ ra rồi, nhưng vẫn không nảy ra được phương án nào hay.',
          correctKey: 'c',
          grammarPoint: 'Động từ khả năng (考えられる) + 限りのことは (hết mức trong phạm vi khả năng)',
          explanationVi:
            '「考えられる限りのことは考えてみた」 mang nghĩa **"đã thử suy nghĩ hết mọi thứ trong phạm vi có thể nghĩ được"**. 「ことを通じて」 (thông qua) và 「ことにわたって」 (trải rộng) đều sai nghĩa và không đi sau động từ khả năng kiểu này.',
          options: [
            { key: 'a', text: 'ことを{通|つう}じて', noteVi: 'Sai nghĩa: Không phải phương tiện trung gian.' },
            { key: 'b', text: 'ことにわたって', noteVi: 'Sai cấu trúc và nghĩa.' },
            { key: 'c', text: '{限|かぎ}りのことは', noteVi: 'Đúng: Hết toàn bộ những gì trong giới hạn có thể nghĩ ra.' },
          ],
        },
      ],
    },
  ],
};
