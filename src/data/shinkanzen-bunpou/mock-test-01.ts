import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouMock01: QuizUnit = {
  id: 'shinkanzen-bunpou-mock-01',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{模擬試験|もぎしけん} {第|だい}1{回|かい}',
  titleVi: 'Đề thi thử số 1 (模擬試験 第1回)',
  subtitle: '22 câu chuẩn đề thi JLPT N2: 問題1 (12 câu chọn ngữ pháp), 問題2 (5 câu sắp xếp ★), 問題3 (5 câu ngữ pháp đoạn văn)',
  sourcePages: 'Sách tr. 200–203 (PDF tr. 209–212) · Đáp án tr. 228',
  sections: [
    {
      id: 'skb-m1-s1',
      code: '問題1',
      instructionJp: '{次|つぎ}の{文|ぶん}の(___)に{入|い}れるのに{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn đáp án thích hợp nhất (1, 2, 3 hoặc 4) điền vào chỗ trống (___).',
      focusTag: '文の文法1（12問）',
      questions: [
        {
          id: 'skb-m1-q01',
          number: 1,
          prompt: '{就職|しゅうしょく}する(___)、{林先生|はやしせんせい}には{大変|たいへん}お{世話|せわ}になりました。',
          translationVi: 'Khi xin việc (đứng trước bước ngoặt đi làm), tôi đã nhận được rất nhiều sự giúp đỡ từ thầy Hayashi.',
          correctKey: '2',
          grammarPoint: 'Vる / N + にあたって',
          explanationVi:
            '「～にあたって」 dùng khi đứng trước một sự kiện/bước ngoặt quan trọng (như xin việc: 就職する). 「において」 chỉ nơi chốn/lĩnh vực (đi sau danh từ), 「にかけて」 chỉ phạm vi thời gian/không gian, 「にともなって」 chỉ sự biến đổi song song.',
          options: [
            { key: '1', text: 'において', noteVi: 'Sai: Chỉ địa điểm/phạm vi và nối sau danh từ, không nối sau động từ.' },
            { key: '2', text: 'にあたって', noteVi: 'Đúng: Vる + にあたって (nhân dịp/khi đứng trước bước ngoặt xin việc).' },
            { key: '3', text: 'にかけて', noteVi: 'Sai: Chỉ khoảng thời gian/không gian (～から～にかけて), nối sau danh từ.' },
            { key: '4', text: 'にともなって', noteVi: 'Sai: Diễn tả sự thay đổi kéo theo, không hợp ngữ cảnh cảm ơn khi xin việc.' },
          ],
        },
        {
          id: 'skb-m1-q02',
          number: 2,
          prompt: 'このメーカーは、デジタルカメラや{携帯電話|けいたいでんわ}(___){製品|せいひん}を{多|おお}く{作|つく}っている。',
          translationVi: 'Nhà sản xuất này chế tạo rất nhiều sản phẩm chẳng hạn như máy ảnh kỹ thuật số hay điện thoại di động.',
          correctKey: '2',
          grammarPoint: 'N + といった + N (liệt kê ví dụ)',
          explanationVi:
            '「～といった + N」 dùng để nêu ví dụ tiêu biểu (máy ảnh kỹ thuật số, điện thoại di động) thuộc nhóm danh từ khái quát phía sau (製品). 「という」 chỉ đồng cách/định nghĩa đơn thuần, 「とする／とした」 chỉ giả định hoặc tư cách/mục tiêu.',
          options: [
            { key: '1', text: 'という', noteVi: 'Sai: Không dùng để liệt kê ví dụ tiêu biểu như 「AやBといったN」.' },
            { key: '2', text: 'といった', noteVi: 'Đúng: Liệt kê ví dụ điển hình trước danh từ khái quát 「製品」.' },
            { key: '3', text: 'とする', noteVi: 'Sai: Nghĩa là "cho là / lấy làm", không hợp nghĩa.' },
            { key: '4', text: 'とした', noteVi: 'Sai: Dạng bổ nghĩa của 「とする」, không dùng để nêu ví dụ.' },
          ],
        },
        {
          id: 'skb-m1-q03',
          number: 3,
          prompt: 'この{二|ふた}つは{同|おな}じ{値段|ねだん}だが、{量|りょう}(___)こちらを{買|か}ったほうが{得|とく}だ。',
          translationVi: 'Hai món này cùng giá tiền, nhưng xét về mặt số lượng thì mua cái bên này sẽ hời hơn.',
          correctKey: '1',
          grammarPoint: 'N + からいうと (xét từ góc độ N)',
          explanationVi:
            '「～からいうと」 mang nghĩa "xét từ phương diện/góc độ ~ mà nói". Ở đây so sánh hai món cùng giá và đánh giá dựa trên tiêu chí 「量」 (số lượng). 「からでは」 sai cấu trúc, 「といえば」 dùng để liên tưởng chủ đề, 「にしては」 mang nghĩa "so với mức thông thường của ~ thì lại (ngạc nhiên)".',
          options: [
            { key: '1', text: 'からいうと', noteVi: 'Đúng: Xét về mặt số lượng thì bên này có lợi hơn.' },
            { key: '2', text: 'からでは', noteVi: 'Sai: Không tạo thành mẫu đánh giá theo tiêu chí.' },
            { key: '3', text: 'といえば', noteVi: 'Sai: Dùng để nhắc tới điều liên tưởng đầu tiên khi nghe đến N.' },
            { key: '4', text: 'にしては', noteVi: 'Sai: Dùng để nêu kết quả trái ngược kỳ vọng.' },
          ],
        },
        {
          id: 'skb-m1-q04',
          number: 4,
          prompt: '{面接|めんせつ}では(___)、{頭|あたま}が{真|ま}っ{白|しろ}になってしまった。',
          translationVi: 'Trong buổi phỏng vấn, vì quá căng thẳng nên đầu óc tôi trở nên trống rỗng.',
          correctKey: '1',
          grammarPoint: 'Nの / Vる + あまり (vì quá ~ đến mức)',
          explanationVi:
            '「～のあまり」 diễn tả nguyên nhân do cảm xúc/trạng thái vượt quá mức bình thường (căng thẳng quá độ) dẫn đến kết quả tiêu cực/bất thường (đầu óc trống rỗng). 「うちに」 (trong lúc), 「ところ」 (khi thử làm thì), 「とたん」 (ngay khoảnh khắc Vた) đều không hợp.',
          options: [
            { key: '1', text: '{緊張|きんちょう}のあまり', noteVi: 'Đúng: Vì quá căng thẳng nên đầu óc trống rỗng.' },
            { key: '2', text: '{緊張|きんちょう}のうちに', noteVi: 'Sai: 「うちに」 không diễn tả nguyên nhân mức độ quá tải.' },
            { key: '3', text: '{緊張|きんちょう}したところ', noteVi: 'Sai: 「Vたところ」 dùng cho hành động có chủ đích dẫn đến phát hiện.' },
            { key: '4', text: '{緊張|きんちょう}したとたん', noteVi: 'Sai: 「緊張する」 không phải hành động khoảnh khắc đi với 「とたん」 trong ngữ cảnh này.' },
          ],
        },
        {
          id: 'skb-m1-q05',
          number: 5,
          prompt: '{外国|がいこく}で{暮|く}らす(___)ものの{見方|みかた}が{広|ひろ}がるものだ。',
          translationVi: 'Hễ sống ở nước ngoài thì tự nhiên tầm nhìn và cách nhìn nhận sự việc sẽ mở rộng ra.',
          correctKey: '3',
          grammarPoint: 'Vる + と～ものだ (quy luật tự nhiên / chân lý)',
          explanationVi:
            '「Vると～」 diễn tả kết quả tất yếu hoặc quy luật tự nhiên, rất hay đi cùng 「～ものだ」 ở cuối câu để nêu nhận định chung. 「とは」 dùng để định nghĩa/ngạc nhiên, 「なら」 giả định theo ngữ cảnh đối thoại, 「のに」 mang nghĩa nghịch tiếp "mặc dù".',
          options: [
            { key: '1', text: 'とは', noteVi: 'Sai: Dùng cho định nghĩa hoặc cảm thán bất ngờ.' },
            { key: '2', text: 'なら', noteVi: 'Sai: Không diễn tả kết quả quy luật tự nhiên đi kèm 「ものだ」.' },
            { key: '3', text: 'と', noteVi: 'Đúng: Điều kiện tất yếu/quy luật tự nhiên 「外国で暮らすと～広がるものだ」.' },
            { key: '4', text: 'のに', noteVi: 'Sai: Nghĩa tương phản "mặc dù", ngược logic câu.' },
          ],
        },
        {
          id: 'skb-m1-q06',
          number: 6,
          prompt: '{昔|むかし}はどの{家|いえ}の{父親|ちちおや}も{厳|きび}しく、{文句|もんく}を(___)すぐにたたかれた。',
          translationVi: 'Ngày xưa bố ở nhà nào cũng nghiêm khắc, hễ mà càu nhàu phàn nàn là lập tức bị đánh ngay.',
          correctKey: '1',
          grammarPoint: 'V意向形 + ものなら (nếu lỡ mà ~ thì sẽ có hậu quả xấu)',
          explanationVi:
            '「Vようものなら」 mang nghĩa "hễ mà thử làm V / nếu lỡ V thì lập tức xảy ra kết quả tồi tệ". Ở đây: hễ mà phàn nàn (文句を言おうものなら) là bị đánh ngay (すぐにたたかれた).',
          options: [
            { key: '1', text: '{言|い}おうものなら', noteVi: 'Đúng: Thể ý chí + ものなら, giả định dẫn đến hậu quả nghiêm trọng.' },
            { key: '2', text: '{言|い}うはもとより', noteVi: 'Sai: 「～はもとより」 nối sau danh từ ("N thì khỏi nói, ngay cả...").' },
            { key: '3', text: '{言|い}おうとして', noteVi: 'Sai: Nghĩa "định nói rồi", không hợp sắc thái giả định quy luật.' },
            { key: '4', text: '{言|い}うどころか', noteVi: 'Sai: Nghĩa "đừng nói là ~ mà còn ngược lại", sai logic.' },
          ],
        },
        {
          id: 'skb-m1-q07',
          number: 7,
          prompt: '(___){我々|われわれ}のような{素人|しろうと}だけで{経営|けいえい}がうまくいくのか、{心配|しんぱい}だった。',
          translationVi: 'Tôi đã rất lo lắng không biết liệu chỉ toàn những người tay mơ như chúng tôi thì việc kinh doanh có thực sự suôn sẻ nổi không.',
          correctKey: '4',
          grammarPoint: '果たして～か (liệu thực sự có ~ không)',
          explanationVi:
            'Phó từ 「果たして」 luôn hô ứng với câu hỏi nghi vấn (～か／～だろうか) để nhấn mạnh sự nghi ngờ, lo âu "liệu thực sự có... hay không". 「たとえ」 đi với 「～ても」, 「たいして」 đi với phủ định, 「いかに」 nhấn mạnh mức độ ("biết bao nhiêu").',
          options: [
            { key: '1', text: 'たとえ', noteVi: 'Sai: Hô ứng với 「～ても／にしても」.' },
            { key: '2', text: 'たいして', noteVi: 'Sai: Hô ứng với phủ định 「～ない」 ("không đáng kể").' },
            { key: '3', text: 'いかに', noteVi: 'Sai: Nghĩa "như thế nào / biết bao nhiêu", không hợp với câu hỏi có/không 「うまくいくのか」.' },
            { key: '4', text: '{果|は}たして', noteVi: 'Đúng: Hô ứng với 「～のか」 diễn tả sự băn khoăn "liệu thực sự có...".' },
          ],
        },
        {
          id: 'skb-m1-q08',
          number: 8,
          prompt: 'わざと{忘|わす}れた(___)、{許|ゆる}してあげたらどうですか。',
          translationVi: 'Nếu không phải là cố tình quên thì bạn thử tha thứ cho người ta xem sao?',
          correctKey: '3',
          grammarPoint: '～わけではないのなら (nếu không phải là ~ thì)',
          explanationVi:
            '「わざと忘れたわけではない」 (không phải là cố tình quên) kết hợp với điều kiện 「のなら」 (nếu đúng là như vậy thì) để đưa ra lời khuyên 「許してあげたらどうですか」. 「はずではない」 (lẽ ra không), 「つもりではない」 (không có ý định — không đi sau Vた 「忘れた」).',
          options: [
            { key: '1', text: 'はずではないとすると', noteVi: 'Sai: Cách nói 「はずではないとすると」 không tự nhiên và sai nghĩa.' },
            { key: '2', text: 'のではないとすると', noteVi: 'Sai: 「とすると」 dùng để đặt giả thuyết suy luận, ít hợp với lời khuyên trực tiếp như 「のなら」.' },
            { key: '3', text: 'わけではないのなら', noteVi: 'Đúng: Phủ định một phần 「わけではない」 + giả định 「のなら」.' },
            { key: '4', text: 'つもりではないのなら', noteVi: 'Sai: 「つもり」 chỉ ý định, không ghép sau 「わざと忘れた」.' },
          ],
        },
        {
          id: 'skb-m1-q09',
          number: 9,
          prompt: '{最初|さいしょ}は{簡単|かんたん}な{仕事|しごと}でも、{今後経験|こんごけいけん}が(___)、いろいろな{仕事|しごと}をさせてもらえるようになるだろう。',
          translationVi: 'Ban đầu dù là công việc đơn giản, nhưng cùng với việc kinh nghiệm ngày càng tăng lên trong tương lai, chắc bạn sẽ được giao cho làm nhiều công việc khác nhau.',
          correctKey: '4',
          grammarPoint: 'Vていく + にしたがって (càng ~ về sau thì càng)',
          explanationVi:
            'Vì có 「今後」 (trong tương lai), sự tích lũy kinh nghiệm diễn ra từ hiện tại hướng về tương lai nên phải dùng 「増えていく」 (chứ không dùng 「増えてくる」 — hướng từ quá khứ tới hiện tại). Kết hợp với 「にしたがって」 (tỷ lệ thuận / theo đà biến đổi). 「のによって」 sai ngữ pháp.',
          options: [
            { key: '1', text: '{増|ふ}えてくるのによって', noteVi: 'Sai: 「のによって」 sai cấu trúc và 「くる」 sai hướng thời gian.' },
            { key: '2', text: '{増|ふ}えていくのによって', noteVi: 'Sai: 「によって」 không nối với động từ qua 「の」 để chỉ sự biến đổi tỷ lệ thuận.' },
            { key: '3', text: '{増|ふ}えてくるにしたがって', noteVi: 'Sai hướng thời gian: 「今後」 (tương lai) phải đi với 「～ていく」.' },
            { key: '4', text: '{増|ふ}えていくにしたがって', noteVi: 'Đúng: Hướng về tương lai 「増えていく」 + 「にしたがって」.' },
          ],
        },
        {
          id: 'skb-m1-q10',
          number: 10,
          prompt: '{部長|ぶちょう}「{山田|やまだ}さん、{例|れい}の{日程|にってい}、{決|き}まった？」\n{山田|やまだ}「{明日打|あしたう}ち{合|あ}わせに{行|い}ってくるので、(___)。」',
          translationVi: 'Trưởng phòng: "Yamada này, lịch trình vụ đó chốt chưa?"\nYamada: "Ngày mai tôi sẽ đi họp bàn, nên ngay khi quyết định xong tôi sẽ báo lại cho anh ạ."',
          correctKey: '1',
          grammarPoint: 'Vます + 次第 & Khiêm nhường ngữ おVします',
          explanationVi:
            'Thứ nhất, 「Vます次第」 (ngay khi V xong sẽ làm ngay hành động phía sau trong tương lai) phù hợp hơn 「決まった際」. Thứ hai, chủ thể hành động báo lại là Yamada (nói với cấp trên là trưởng phòng) nên phải dùng khiêm nhường ngữ 「お伝えします」 (không dùng tôn kính ngữ 「お伝えになります」).',
          options: [
            { key: '1', text: '{決|き}まり{次第|しだい}、お{伝|つた}えします', noteVi: 'Đúng: 「Vます次第」 (ngay khi quyết định) + khiêm nhường ngữ 「お伝えします」.' },
            { key: '2', text: '{決|き}まり{次第|しだい}、お{伝|つた}えになります', noteVi: 'Sai kính ngữ: 「お～になる」 là tôn kính ngữ, không dùng cho hành động của bản thân.' },
            { key: '3', text: '{決|き}まった{際|さい}、お{伝|つた}えします', noteVi: 'Không tự nhiên: 「際」 không diễn tả sắc thái "ngay lập tức khi xong" bằng 「次第」.' },
            { key: '4', text: '{決|き}まった{際|さい}、お{伝|つた}えになります', noteVi: 'Sai cả 「際」 lẫn kính ngữ 「お伝えになります」.' },
          ],
        },
        {
          id: 'skb-m1-q11',
          number: 11,
          prompt: '{今回|こんかい}の{事故|じこ}は、{歩行者|ほこうしゃ}も{信号無視|しんごうむし}をしているのだから、{運転手|うんてんしゅ}が{悪|わる}い(___)だろう。',
          translationVi: 'Vụ tai nạn lần này người đi bộ cũng vượt đèn đỏ, nên có lẽ không thể chỉ đổ lỗi hoàn toàn cho tài xế được.',
          correctKey: '2',
          grammarPoint: '～とばかりは言えない (không thể cứ nói mãi rằng chỉ có ~)',
          explanationVi:
            '「～とばかりは言えない」 mang nghĩa "không thể chỉ khẳng định một chiều rằng ~". Cấu trúc cố định là 「と」 đứng trước 「ばかりは言えない」 (không phải 「ばかりとは言えない」). 「言いかねない」 mang nghĩa "rất có khả năng nói ra (điều xấu)", sai nghĩa hoàn toàn.',
          options: [
            { key: '1', text: 'ばかりとは{言|い}えない', noteVi: 'Sai trật tự trợ từ: Phải là 「とばかりは言えない」.' },
            { key: '2', text: 'とばかりは{言|い}えない', noteVi: 'Đúng: Không thể chỉ kết luận một phía là tài xế có lỗi.' },
            { key: '3', text: 'ばかりとは{言|い}いかねない', noteVi: 'Sai cả cấu trúc lẫn nghĩa 「かねない」 (có nguy cơ làm gì).' },
            { key: '4', text: 'とばかりは{言|い}いかねない', noteVi: 'Sai nghĩa: 「言いかねない」 không hợp ngữ cảnh.' },
          ],
        },
        {
          id: 'skb-m1-q12',
          number: 12,
          prompt: 'この{曲|きょく}は{一生懸命練習|いっしょうけんめいれんしゅう}してきただけに、(___)。',
          translationVi: 'Chính vì đã luyện tập bản nhạc này rất chăm chỉ từ trước đến nay nên tôi khá là tự tin.',
          correctKey: '3',
          grammarPoint: '～だけに (chính vì ~ nên quả nhiên / tương xứng)',
          explanationVi:
            '「～だけに」 diễn tả kết quả/trạng thái hoàn toàn tương xứng với nguyên nhân vế trước, và vế sau KHÔNG dùng câu mệnh lệnh/yêu cầu (loại 2: ぜひ聞いてください). Vì đã luyện tập chăm chỉ (vế trước) nên có sự tự tin tương xứng (3: かなり自信がある). Câu 1 và 4 không phải kết quả trực tiếp từ việc đã luyện tập chăm chỉ.',
          options: [
            { key: '1', text: 'すごく{難|むずか}しかった', noteVi: 'Sai logic: Việc luyện tập chăm chỉ không phải nguyên nhân khiến bài hát khó.' },
            { key: '2', text: 'ぜひ{聞|き}いてください', noteVi: 'Sai ngữ pháp: Sau 「だけに」 không dùng câu yêu cầu/mệnh lệnh.' },
            { key: '3', text: 'かなり{自信|じしん}がある', noteVi: 'Đúng: Kết quả tự nhiên, tương xứng với quá trình luyện tập chăm chỉ.' },
            { key: '4', text: 'とてもいい{曲|きょく}だ', noteVi: 'Sai logic: Luyện tập chăm chỉ không phải lý do làm bài hát trở nên hay.' },
          ],
        },
      ],
    },
    {
      id: 'skb-m1-s2',
      code: '問題2',
      instructionJp: '{次|つぎ}の{文|ぶん}の ★ に{入|はい}る{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Sắp xếp 4 cụm từ thành câu hoàn chỉnh và chọn đáp án điền vào vị trí ★.',
      focusTag: '文の文法2・★並べ替え（5問）',
      questions: [
        {
          id: 'skb-m1-q13',
          number: 13,
          prompt: 'スーパーのレジで{子供|こども}が ＿＿＿　＿＿＿　★　＿＿＿ 10{円出|えんだ}してやった。',
          translationVi: 'Ở quầy thu ngân siêu thị, không đành lòng nhìn đứa trẻ lúng túng vì thiếu tiền nên tôi đã bỏ ra 10 yên cho nó.',
          correctKey: '1',
          grammarPoint: '～のを見かねて (không đành lòng đứng nhìn)',
          explanationVi:
            'Thứ tự đúng: 2 → 4 → ★1 → 3: 「スーパーのレジで子供が【お金が】【足りなくて】【★困っているのを】【見かねて】10円出してやった。」\nMẫu 「～のを見かねて」 (không thể làm ngơ / không đành lòng nhìn cảnh ~).',
          options: [
            { key: '1', text: '{困|こま}っているのを', noteVi: 'Đúng (vị trí ★): Bổ ngữ trực tiếp cho 「見かねて」.' },
            { key: '2', text: 'お{金|かね}が', noteVi: 'Đứng vị trí 1, chủ ngữ của 「足りなくて」.' },
            { key: '3', text: '{見|み}かねて', noteVi: 'Đứng vị trí 4, nối với hành động giúp đỡ 「10円出してやった」.' },
            { key: '4', text: '{足|た}りなくて', noteVi: 'Đứng vị trí 2, nêu nguyên nhân của 「困っている」.' },
          ],
        },
        {
          id: 'skb-m1-q14',
          number: 14,
          prompt: 'そのとき ＿＿＿　＿＿＿　★　＿＿＿ ものだった。',
          translationVi: 'Điều kiện được đưa ra vào lúc đó là thứ khó lòng chấp nhận được đối với chúng tôi.',
          correctKey: '4',
          grammarPoint: '～にとって + Vます + がたい',
          explanationVi:
            'Thứ tự đúng: 1 → 3 → ★4 → 2: 「そのとき【示された】【条件は】【★我々にとって】【受け入れがたい】ものだった。」\n「そのとき示された条件は」 là chủ ngữ; 「我々にとって受け入れがたい」 (khó chấp nhận đối với chúng tôi) bổ nghĩa cho 「ものだった」.',
          options: [
            { key: '1', text: '{示|しめ}された', noteVi: 'Đứng vị trí 1, bổ nghĩa cho 「条件」.' },
            { key: '2', text: '{受|う}け{入|い}れがたい', noteVi: 'Đứng vị trí 4, bổ nghĩa trực tiếp cho 「ものだった」.' },
            { key: '3', text: '{条件|じょうけん}は', noteVi: 'Đứng vị trí 2, chủ ngữ chính của câu.' },
            { key: '4', text: '{我々|われわれ}にとって', noteVi: 'Đúng (vị trí ★): Nêu lập trường đánh giá trước 「受け入れがたい」.' },
          ],
        },
        {
          id: 'skb-m1-q15',
          number: 15,
          prompt: 'とれたての{魚|さかな}を{工場|こうじょう}の ＿＿＿　＿＿＿　★　＿＿＿ {輸送|ゆそう}しています。',
          translationVi: 'Chúng tôi cấp đông nhanh cá vừa đánh bắt dưới sự quản lý nhiệt độ nghiêm ngặt của nhà máy rồi vận chuyển đi.',
          correctKey: '3',
          grammarPoint: '～のもとで (dưới sự kiểm soát/điều kiện của)',
          explanationVi:
            'Thứ tự đúng: 2 → 1 → ★3 → 4: 「とれたての魚を工場の【徹底した】【温度管理の】【★もとで】【急速冷凍し】輸送しています。」\nCấu trúc 「Nのもとで」 (dưới sự quản lý nhiệt độ triệt để). Động từ liên dụng 「急速冷凍し」 nối trực tiếp sang 「輸送しています」.',
          options: [
            { key: '1', text: '{温度管理|おんどかんり}の', noteVi: 'Đứng vị trí 2, được bổ nghĩa bởi 「徹底した」 và nối vào 「もとで」.' },
            { key: '2', text: '{徹底|てってい}した', noteVi: 'Đứng vị trí 1, bổ nghĩa cho 「温度管理」.' },
            { key: '3', text: 'もとで', noteVi: 'Đúng (vị trí ★): Hoàn thành cụm trạng ngữ điều kiện 「温度管理のもとで」.' },
            { key: '4', text: '{急速冷凍|きゅうそくれいとう}し', noteVi: 'Đứng vị trí 4, nối liên tiếp với 「輸送しています」.' },
          ],
        },
        {
          id: 'skb-m1-q16',
          number: 16,
          prompt: 'これから ＿＿＿　＿＿＿　★　＿＿＿ {説明|せつめい}させていただきます。',
          translationVi: 'Sau đây tôi xin phép giải thích về những điểm cần đặc biệt lưu ý trong công việc hôm nay.',
          correctKey: '1',
          grammarPoint: '～において & Vるべき + N',
          explanationVi:
            'Thứ tự đúng: 3 → 2 → ★1 → 4: 「これから【本日の作業】【において】【★特に注意するべき】【点について】説明させていただきます。」\n「本日の作業において」 (trong công việc hôm nay) + 「特に注意するべき点」 (những điểm cần đặc biệt lưu ý) + 「について説明する」.',
          options: [
            { key: '1', text: '{特|とく}に{注意|ちゅうい}するべき', noteVi: 'Đúng (vị trí ★): Bổ nghĩa trực tiếp cho danh từ 「点」.' },
            { key: '2', text: 'において', noteVi: 'Đứng vị trí 2, đi sau 「本日の作業」.' },
            { key: '3', text: '{本日|ほんじつ}の{作業|さぎょう}', noteVi: 'Đứng vị trí 1, nêu phạm vi cho 「において」.' },
            { key: '4', text: '{点|てん}について', noteVi: 'Đứng vị trí 4, làm bổ ngữ chủ đề cho 「説明させていただきます」.' },
          ],
        },
        {
          id: 'skb-m1-q17',
          number: 17,
          prompt: 'この{間|あいだ}のことで{何|なに}か ＿＿＿　＿＿＿　★　＿＿＿ してしまい、{失礼|しつれい}しました。',
          translationVi: 'Về chuyện hôm trước, trong lòng cứ nghĩ phải cảm ơn anh cái gì đó mà rốt cuộc tôi lại để bẵng đi mất, thật thất lễ quá.',
          correctKey: '2',
          grammarPoint: '～と思いつつ (dù vẫn nghĩ rằng ~ nhưng vẫn)',
          explanationVi:
            'Thứ tự đúng: 3 → 4 → ★2 → 1: 「この間のことで何か【お礼を】【しなければ】【★と思いつつ】【そのままに】してしまい、失礼しました。」\n「何かお礼をしなければ（ならない）と思いつつ」 (cứ nghĩ phải cảm ơn gì đó nhưng) + 「そのままにしてしまい」 (lại cứ để nguyên như vậy mất).',
          options: [
            { key: '1', text: 'そのままに', noteVi: 'Đứng vị trí 4, ghép với 「してしまい」 thành 「そのままにしてしまい」.' },
            { key: '2', text: 'と{思|おも}いつつ', noteVi: 'Đúng (vị trí ★): Nối sau suy nghĩ 「お礼をしなければ」 diễn tả sự mâu thuẫn giữa ý định và hành động.' },
            { key: '3', text: 'お{礼|れい}を', noteVi: 'Đứng vị trí 1, đi sau 「何か」 làm tân ngữ cho 「しなければ」.' },
            { key: '4', text: 'しなければ', noteVi: 'Đứng vị trí 2, dạng rút gọn của 「しなければならない」 trước 「と思いつつ」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-m1-s3',
      code: '問題3',
      instructionJp:
        '{次|つぎ}の{文章|ぶんしょう}を{読|よ}んで、{文章全体|ぶんしょうぜんたい}の{内容|ないよう}を{考|かんが}えて、[18]から[22]の{中|なか}に{入|はい}る{最|もっと}もよいものを1・2・3・4から{一|ひと}つ{選|えら}びなさい。\n\n「インターネットができて、ますます{忙|いそが}しい」\nこの{問題|もんだい}は、まさに{自分自身|じぶんじしん}の{悩|なや}みでもあるのですが。インターネットが{発達|はったつ}して{便利|べんり}になったのですから、「インターネットでできた{余暇|よか}を、これからどう{使|つか}う？」というふうに [18] のに、{現実|げんじつ}はまったく{逆|ぎゃく}で、「インターネットができて、ますます{忙|いそが}しい」ということになってしまっています。\n{新幹線|しんかんせん}ができたら、{東京|とうきょう}と{大阪|おおさか}の{往復|おうふく}がずっと{時間短縮|じかんたんしゅく}できたのですから、その{分|ぶん}、ビジネスマンたちはらくになってもよかったのですが、{実際|じっさい}には、[19] {商談|しょうだん}をまとめて{日帰|ひがえ}りの{出張|しゅっちょう}ができると、かえって{忙|いそが}しくなった{人|ひと}のほうが{多|おお}かった。これと{同|おな}じようなことが、{起|お}こっています。{昼|ひる}でも{夜|よる}でも{調|しら}べものができるし、いつでも{都合|つごう}のいい{時間|じかん}に{連絡|れんらく}のメールを{出|だ}せる。[20]、{世界|せかい}のどこへでも{瞬間的|しゅんかんてき}に{情報|じょうほう}を{送|おく}れる、となったら、その{便利|べんり}を{利用|りよう}して、{少|すこ}しでも{有利|ゆうり}なビジネスを{展開|てんかい}しようと{考|かんが}えてもおかしくはありません。だって、「よりたくさん{生産|せいさん}する」ことが{価値|かち}だ、という{社会|しゃかい}なのですから、そこにこんなに{便利|べんり}な{道具|どうぐ}が{登場|とうじょう}したら、{生産|せいさん}のためにひっきりなしに [21] {当然|とうぜん}のことだと{言|い}えます。\nしかし、そうです。たくさん{生産|せいさん}できても、{消費|しょうひ}する{市場|しじょう}がそれに{見合|みあ}った{力|ちから}を{持|も}っていなかったら、いくら{忙|いそが}しく{働|はたら}いても、つくったこと、つくったものが、{実|じつ}はムダになってしまう。[22]、{真剣|しんけん}に{研究|けんきゅう}するべき{課題|かだい}です。{特|とく}に、インターネットという、いつでも、いくらでも{仕事|しごと}をし{続|つづ}けられるような{道具|どうぐ}ができたら、もっと「{休|やす}み{方|かた}」を{真剣|しんけん}に{考|かんが}えていかないと、キツイことになるはずです。\n（{糸井重里|いといしげさと}『インターネット{的|てき}』PHP{新書|しんしょ}による）',
      instructionVi: 'Đọc đoạn văn "Có Internet rồi mà lại càng bận rộn hơn" và chọn đáp án đúng nhất điền vào các vị trí [18]–[22].',
      focusTag: '文章の文法（5問）',
      questions: [
        {
          id: 'skb-m1-q18',
          number: 18,
          prompt: 'インターネットが{発達|はったつ}して{便利|べんり}になったのですから、「インターネットでできた{余暇|よか}を、これからどう{使|つか}う？」というふうに (___) のに、{現実|げんじつ}はまったく{逆|ぎゃく}で、「インターネットができて、ますます{忙|いそが}しい」ということになってしまっています。',
          translationVi: 'Vì Internet phát triển trở nên tiện lợi nên có trở thành chuyện "thời gian rảnh nhờ Internet tạo ra sẽ dùng vào việc gì đây?" cũng chẳng có gì lạ, thế mà thực tế lại hoàn toàn ngược lại, thành ra "có Internet rồi lại càng bận hơn".',
          correctKey: '3',
          grammarPoint: '～てもおかしくない (dù có ~ cũng không có gì lạ)',
          explanationVi:
            'Phía sau có 「のに、現実はまったく逆で」 (thế mà thực tế lại hoàn toàn ngược lại), nên vế trước phải diễn tả điều lẽ ra rất hợp lý: 「なってもおかしくない」 (dù có trở thành như vậy cũng không có gì lạ).',
          options: [
            { key: '1', text: 'ならなければおかしくない', noteVi: 'Sai nghĩa: "nếu không trở thành thì không lạ" — trái ngược logic.' },
            { key: '2', text: 'なればおかしい', noteVi: 'Sai nghĩa: "nếu trở thành thì thật kỳ lạ".' },
            { key: '3', text: 'なってもおかしくない', noteVi: 'Đúng: Lẽ ra có thành như thế cũng chẳng có gì lạ (thế mà thực tế lại ngược lại).' },
            { key: '4', text: 'なってもおかしい', noteVi: 'Sai ngữ pháp & nghĩa: 「ても」 không đi với khẳng định 「おかしい」 theo nghĩa này.' },
          ],
        },
        {
          id: 'skb-m1-q19',
          number: 19,
          prompt: '{新幹線|しんかんせん}ができたら、{東京|とうきょう}と{大阪|おおさか}の{往復|おうふく}がずっと{時間短縮|じかんたんしゅく}できたのですから、その{分|ぶん}、ビジネスマンたちはらくになってもよかったのですが、{実際|じっさい}には、(___) {商談|しょうだん}をまとめて{日帰|ひがえ}りの{出張|しゅっちょう}ができると、かえって{忙|いそが}しくなった{人|ひと}のほうが{多|おお}かった。',
          translationVi: '...nhưng trên thực tế, vì nghĩ rằng "với khoảng cách cỡ này thì có thể gom các cuộc thương thảo lại để đi công tác trong ngày được", nên số người ngược lại còn bận hơn lại nhiều hơn.',
          correctKey: '1',
          grammarPoint: 'このNくらいなら (với mức độ nhỏ/vừa phải cỡ N này thì)',
          explanationVi:
            'Tàu Shinkansen giúp rút ngắn thời gian đi lại giữa Tokyo–Osaka, khiến người ta cảm thấy khoảng cách đó trở nên gần/ngắn ("chỉ cỡ khoảng cách này thôi thì..."), nên dùng 「この距離くらいなら」 (đánh giá mức độ nhẹ/dễ). 「これほどの距離」 mang nghĩa "khoảng cách lớn/xa đến nhường này", ngược ý.',
          options: [
            { key: '1', text: 'この{距離|きょり}くらいなら', noteVi: 'Đúng: Nhấn mạnh cảm giác "chỉ cỡ khoảng cách này thôi thì đi về trong ngày được".' },
            { key: '2', text: 'この{距離|きょり}くらいでは', noteVi: 'Sai: 「くらいでは」 thường đi với vế sau phủ định ("chỉ cỡ này thì không đủ").' },
            { key: '3', text: 'これほどの{距離|きょり}があれば', noteVi: 'Sai nghĩa: "nếu có khoảng cách xa đến mức này thì..." — ngược logic.' },
            { key: '4', text: 'これほどの{距離|きょり}では', noteVi: 'Sai: 「これほど～では」 mang sắc thái tiêu cực ("khoảng cách lớn thế này thì không thể...").' },
          ],
        },
        {
          id: 'skb-m1-q20',
          number: 20,
          prompt: '{昼|ひる}でも{夜|よる}でも{調|しら}べものができるし、いつでも{都合|つごう}のいい{時間|じかん}に{連絡|れんらく}のメールを{出|だ}せる。(___)、{世界|せかい}のどこへでも{瞬間的|しゅんかんてき}に{情報|じょうほう}を{送|おく}れる、となったら…',
          translationVi: 'Cả ngày lẫn đêm đều có thể tra cứu, lúc nào tiện cũng gửi được email liên lạc. Hơn nữa lại có thể gửi thông tin tức thì đi khắp mọi nơi trên thế giới...',
          correctKey: '2',
          grammarPoint: 'Liên từ bổ sung thông tin 「しかも」',
          explanationVi:
            'Câu trước liệt kê hai ưu điểm tiện lợi của Internet (tra cứu ngày đêm, gửi mail bất cứ lúc nào), câu sau bổ sung thêm một ưu điểm mạnh hơn nữa (gửi thông tin tức thì đi khắp thế giới) → dùng liên từ bổ sung 「しかも」 (hơn nữa / không những thế).',
          options: [
            { key: '1', text: 'つまり', noteVi: 'Sai: Dùng để tóm tắt/nói lại cùng một ý, không phải bổ sung thêm điểm mới.' },
            { key: '2', text: 'しかも', noteVi: 'Đúng: Bổ sung thêm ưu điểm vượt trội tiếp theo cho chuỗi liệt kê.' },
            { key: '3', text: 'あるいは', noteVi: 'Sai: Nghĩa "hoặc là" (lựa chọn).' },
            { key: '4', text: 'それでも', noteVi: 'Sai: Nghĩa "dù vậy vẫn" (nghịch tiếp).' },
          ],
        },
        {
          id: 'skb-m1-q21',
          number: 21,
          prompt: 'そこにこんなに{便利|べんり}な{道具|どうぐ}が{登場|とうじょう}したら、{生産|せいさん}のためにひっきりなしに (___) {当然|とうぜん}のことだと{言|い}えます。',
          translationVi: 'Khi một công cụ tiện lợi đến thế xuất hiện trong xã hội đó, việc sử dụng nó không ngừng nghỉ để phục vụ sản xuất có thể nói là điều đương nhiên.',
          correctKey: '3',
          grammarPoint: 'Vるのは当然のことだ',
          explanationVi:
            'Cấu trúc chủ ngữ – vị ngữ 「Vるのは当然のことだ」 (việc làm V là điều đương nhiên). Chủ ngữ là con người sử dụng công cụ tiện lợi đó nên dùng thể chủ động 「使うのは」 (không dùng bị động 「使われれば」 hay sai khiến 「使わせるのは」).',
          options: [
            { key: '1', text: '{使|つか}えば', noteVi: 'Sai ngữ pháp: 「使えば当然のことだ」 thiếu chủ ngữ cho 「当然のことだ」.' },
            { key: '2', text: '{使|つか}われれば', noteVi: 'Sai cả dạng điều kiện lẫn thể bị động.' },
            { key: '3', text: '{使|つか}うのは', noteVi: 'Đúng: Danh từ hóa làm chủ ngữ cho 「当然のことだ」 ("việc sử dụng không ngừng nghỉ là điều đương nhiên").' },
            { key: '4', text: '{使|つか}わせるのは', noteVi: 'Sai: Thể sai khiến "bắt ai đó dùng" không hợp mạch văn.' },
          ],
        },
        {
          id: 'skb-m1-q22',
          number: 22,
          prompt: 'たくさん{生産|せいさん}できても、{消費|しょうひ}する{市場|しじょう}がそれに{見合|みあ}った{力|ちから}を{持|も}っていなかったら、いくら{忙|いそが}しく{働|はたら}いても、つくったこと、つくったものが、{実|じつ}はムダになってしまう。(___)、{真剣|しんけん}に{研究|けんきゅう}するべき{課題|かだい}です。{特|とく}に、インターネットという、いつでも、いくらでも{仕事|しごと}をし{続|つづ}けられるような{道具|どうぐ}ができたら、もっと「{休|やす}み{方|かた}」を{真剣|しんけん}に{考|かんが}えていかないと、キツイことになるはずです。',
          translationVi: 'Cách nghỉ ngơi cũng giống như công việc vậy, là một đề tài cần phải nghiên cứu một cách nghiêm túc.',
          correctKey: '1',
          grammarPoint: 'Mạch liên kết câu sau (「休み方」を真剣に考えていかないと)',
          explanationVi:
            'Câu ngay sau nhấn mạnh 「もっと『休み方』を真剣に考えていかないと」 (phải suy nghĩ nghiêm túc hơn về "cách nghỉ ngơi"). Do đó chủ ngữ của câu [22] là 「休み方も」: cách nghỉ ngơi cũng giống như công việc (仕事のように), cần được nghiên cứu nghiêm túc.',
          options: [
            { key: '1', text: '{休|やす}み{方|かた}も、{仕事|しごと}のように', noteVi: 'Đúng: Mở trực tiếp sang ý câu sau là cần suy nghĩ nghiêm túc về "cách nghỉ ngơi" giống như với công việc.' },
            { key: '2', text: '{仕事|しごと}も、{休|やす}み{方|かた}のように', noteVi: 'Sai trọng tâm: Đảo ngược chủ đề; tác giả muốn nhấn mạnh 「休み方」.' },
            { key: '3', text: '{休|やす}み{方|かた}は、{仕事|しごと}と{違|ちが}って', noteVi: 'Sai logic: Nghĩa "khác với công việc, cần nghiên cứu nghiêm túc" (ngụ ý công việc không cần nghiên cứu nghiêm túc).' },
            { key: '4', text: '{仕事|しごと}は、{休|やす}み{方|かた}と{違|ちが}って', noteVi: 'Sai cả trọng tâm lẫn logic đoạn kết.' },
          ],
        },
      ],
    },
  ],
};
