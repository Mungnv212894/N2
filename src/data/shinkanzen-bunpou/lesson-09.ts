import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson09: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-09',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}9{課|か} ～に{関連|かんれん}して・～に{対応|たいおう}して — {練習|れんしゅう}',
  titleVi: 'Bài 9: Liên quan đến ~ / Tương ứng theo ~ (Bài tập thực hành)',
  subtitle: '25 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～につれて・～にしたがって, ～に伴って・～とともに, ～次第だ, ～に応じて, ～につけて',
  sourcePages: 'Sách tr. 44–45 (PDF tr. 54–55) · Đáp án tr. 222–223',
  sections: [
    {
      id: 'skb-l09-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～につれて・～にしたがって」 (Càng ~ thì càng biến đổi theo cùng một chiều).',
      focusTag: '① ～につれて・～にしたがって',
      questions: [
        {
          id: 'skb-l09-1-1',
          number: 1,
          prompt: '{彼|かれ}は(___)につれて、{一人|ひとり}でいる{時間|じかん}が{多|おお}くなっていった。',
          translationVi: 'Cùng với việc trưởng thành/lớn lên, thời gian anh ấy ở một mình ngày càng nhiều lên.',
          correctKey: 'b',
          grammarPoint: 'V（biến đổi dần theo thời gian）＋につれて',
          explanationVi:
            'Trước 「につれて」 phải là **động từ biểu thị sự biến đổi dần dần, liên tục theo một chiều** (như 大人になる — lớn dần lên). 「高校を卒業する」 và 「社会人になる」 là sự kiện chuyển đổi chỉ xảy ra tại một mốc thời điểm duy nhất nên không dùng được.',
          options: [
            { key: 'a', text: '{高校|こうこう}を{卒業|そつぎょう}する', noteVi: 'Sai: Sự kiện xảy ra 1 lần tại 1 thời điểm, không phải quá trình biến đổi dần.' },
            { key: 'b', text: '{大人|おとな}になる', noteVi: 'Đúng: Quá trình trưởng thành diễn ra dần dần theo thời gian.' },
            { key: 'c', text: '{社会人|しゃかいじん}になる', noteVi: 'Sai: Mốc chuyển đổi một lần, không phải quá trình tăng tiến liên tục.' },
          ],
        },
        {
          id: 'skb-l09-1-2',
          number: 2,
          prompt: '{父|ちち}は(___)につれて、{気|き}が{弱|よわ}くなっていった。',
          translationVi: 'Càng có tuổi, bố tôi càng trở nên yếu lòng/nhụt chí dần đi.',
          correctKey: 'a',
          grammarPoint: '年をとるにつれて (quá trình già đi dần dần)',
          explanationVi:
            '「年をとる」 (già đi/có tuổi dần) là quá trình biến đổi liên tục theo thời gian. 「90歳になる」 (tròn 90 tuổi) và 「わたしが結婚する」 (tôi kết hôn) đều là sự kiện 1 thời điểm duy nhất.',
          options: [
            { key: 'a', text: '{年|とし}をとる', noteVi: 'Đúng: Quá trình biến đổi dần theo thời gian.' },
            { key: 'b', text: '90{歳|さい}になる', noteVi: 'Sai: Một mốc tuổi cụ thể, không phải quá trình liên tục.' },
            { key: 'c', text: 'わたしが{結婚|けっこん}する', noteVi: 'Sai: Sự kiện diễn ra một lần.' },
          ],
        },
        {
          id: 'skb-l09-1-3',
          number: 3,
          prompt: '{気温|きおん}が(___)にしたがって、ビールの{売|う}れ{行|ゆ}きが{伸|の}びていく。',
          translationVi: 'Nhiệt độ càng tăng lên thì doanh số bán bia cũng tăng theo.',
          correctKey: 'b',
          grammarPoint: 'Sự biến đổi một chiều rõ ràng (気温が上がる) ＋にしたがって',
          explanationVi:
            '「～にしたがって」 diễn tả sự biến đổi tỷ lệ thuận theo **một chiều hướng nhất định** (上がる — tăng lên). 「変化する」 không rõ tăng hay giảm nên không tạo quan hệ tỷ lệ một chiều; 「30度を超える」 là vượt qua 1 ngưỡng cố định (chỉ 1 mốc).',
          options: [
            { key: 'a', text: '{変化|へんか}する', noteVi: 'Sai: Không xác định rõ chiều hướng biến đổi (tăng hay giảm).' },
            { key: 'b', text: '{上|あ}がる', noteVi: 'Đúng: Biến đổi tăng dần theo một chiều rõ rệt.' },
            { key: 'c', text: '30{度|ど}を{超|こ}える', noteVi: 'Sai: Chỉ một mốc ngưỡng cố định, không phải quá trình liên tục.' },
          ],
        },
        {
          id: 'skb-l09-1-4',
          number: 4,
          prompt: '{日本語|にほんご}が{話|はな}せるようになるにつれて、(___)。',
          translationVi: 'Cùng với việc ngày càng nói được tiếng Nhật, tôi đã có thêm nhiều bạn bè người Nhật.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～につれて cũng phải là động từ chỉ sự biến đổi dần (増えた)',
          explanationVi:
            'Cả hai vế của 「～につれて」 đều phải diễn tả **sự biến đổi song song**. 「日本人の友達が増えた」 (bạn người Nhật tăng lên) biểu thị sự thay đổi rõ ràng. Câu b là cảm xúc trạng thái, câu c là hành động có chủ đích chứ không phải sự biến đổi tự nhiên kéo theo.',
          options: [
            { key: 'a', text: '{日本人|にほんじん}の{友達|ともだち}が{増|ふ}えた', noteVi: 'Đúng: Số lượng bạn bè tăng dần song song với trình độ tiếng Nhật.' },
            { key: 'b', text: '{日本人|にほんじん}と{一緒|いっしょ}にいるのが{楽|たの}しかった', noteVi: 'Sai: Chỉ trạng thái cảm xúc, không phải sự biến đổi.' },
            { key: 'c', text: '{日本|にほん}の{各地|かくち}へ{旅行|りょこう}に{行|い}った', noteVi: 'Sai: Hành động có chủ ý, không phải biến đổi tỷ lệ.' },
          ],
        },
        {
          id: 'skb-l09-1-5',
          number: 5,
          prompt: 'この{辺|あた}りは{暗|くら}くなるにしたがって、(___)。',
          translationVi: 'Khu vực quanh đây trời càng tối thì càng trở nên nhộn nhịp.',
          correctKey: 'b',
          grammarPoint: '～にしたがって＋động từ biến đổi (にぎやかになる)',
          explanationVi:
            'Vế sau cần biểu thị sự **biến đổi tăng tiến song song** với việc trời tối dần: 「にぎやかになる」 (trở nên nhộn nhịp dần). 「にぎやかだ」 là trạng thái tĩnh, còn 「人々が集まった」 ở thì quá khứ hoàn thành cho 1 sự việc cụ thể không khớp với quy luật chung hiện tại 「暗くなる」.',
          options: [
            { key: 'a', text: 'にぎやかだ', noteVi: 'Sai: Tính từ trạng thái tĩnh, không biểu thị sự biến đổi.' },
            { key: 'b', text: 'にぎやかになる', noteVi: 'Đúng: Biến đổi dần sang trạng thái nhộn nhịp khi trời tối dần.' },
            { key: 'c', text: '{人々|ひとびと}が{集|あつ}まった', noteVi: 'Sai thì và sắc thái: Quá khứ đơn lẻ không khớp với quy luật hiện tại.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l09-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に伴って・～とともに」 (Cùng với sự biến đổi/tiến triển ~ thì kéo theo biến đổi ~).',
      focusTag: '② ～に伴って・～とともに',
      questions: [
        {
          id: 'skb-l09-2-1',
          number: 1,
          prompt: '{社会|しゃかい}が{複雑|ふくざつ}に(___)に{伴|ともな}って、{人間関係|にんげんかんけい}は{薄|うす}くなっていくのではないか。',
          translationVi: 'Phải chăng cùng với việc xã hội ngày càng trở nên phức tạp, mối quan hệ giữa người với người cũng trở nên lỏng lẻo dần đi?',
          correctKey: 'a',
          grammarPoint: 'Vる（thể từ điển）＋に伴って',
          explanationVi:
            'Trước 「に伴って」 (khi đi với động từ), bắt buộc phải dùng **động từ thể từ điển (Vる)**, KHÔNG dùng Vた (なった) hay Vている (なっている).',
          options: [
            { key: 'a', text: 'なる', noteVi: 'Đúng: Động từ thể từ điển + に伴って.' },
            { key: 'b', text: 'なった', noteVi: 'Sai kết nối: Không dùng thể quá khứ Vた trước 「に伴って」.' },
            { key: 'c', text: 'なっている', noteVi: 'Sai kết nối: Không dùng dạng ている trước 「に伴って」.' },
          ],
        },
        {
          id: 'skb-l09-2-2',
          number: 2,
          prompt: '(___)とともに、{湿度|しつど}が{高|たか}くなる。',
          translationVi: 'Cùng với việc lượng mưa tăng lên, độ ẩm cũng trở nên cao hơn.',
          correctKey: 'c',
          grammarPoint: 'Động từ biến đổi (雨の量が多くなる) ＋とともに',
          explanationVi:
            'Vế sau là biến đổi 「湿度が高くなる」 (độ ẩm tăng lên), nên vế trước cũng phải là một sự **biến đổi tăng tiến** tương ứng: 「雨の量が多くなる」 (lượng mưa nhiều lên). 「雨が降る」 không thể hiện mức độ tăng tiến, còn 「雨が多い」 là tính từ trạng thái (không chia được dạng này cho nghĩa "cùng với sự biến đổi").',
          options: [
            { key: 'a', text: '{雨|あめ}が{降|ふ}る', noteVi: 'Sai: Không thể hiện sự biến đổi tăng dần về mức độ.' },
            { key: 'b', text: '{雨|あめ}が{多|おお}い', noteVi: 'Sai: Tính từ chỉ trạng thái chứ không phải quá trình biến đổi.' },
            { key: 'c', text: '{雨|あめ}の{量|りょう}が{多|おお}くなる', noteVi: 'Đúng: Biến đổi tăng dần về lượng mưa kéo theo độ ẩm tăng.' },
          ],
        },
        {
          id: 'skb-l09-2-3',
          number: 3,
          prompt: '{仕事|しごと}の{経験|けいけん}が{増|ま}すに{伴|ともな}って、(___)。',
          translationVi: 'Cùng với việc kinh nghiệm làm việc tăng lên, vị trí của tôi trong công ty cũng dần cao hơn.',
          correctKey: 'c',
          grammarPoint: '～に伴って＋quá trình biến đổi song song (地位が上がっていった)',
          explanationVi:
            'Kinh nghiệm tăng dần lên là quá trình kéo dài, nên vế sau cũng phải là quá trình biến đổi song song: 「会社内での地位が上がっていった」. Câu a (lên trưởng phòng — 1 lần) và câu b (tăng đúng 3 vạn yên — 1 lần cụ thể) đều là sự kiện đơn lẻ một thời điểm.',
          options: [
            { key: 'a', text: '{課長|かちょう}になった', noteVi: 'Sai: Sự kiện thăng chức 1 lần, không phải quá trình biến đổi song song.' },
            { key: 'b', text: '{給料|きゅうりょう}が3{万円増|まんえんふ}えた', noteVi: 'Sai: Con số cụ thể tăng 1 lần duy nhất.' },
            { key: 'c', text: '{会社内|かいしゃない}での{地位|ちい}が{上|あ}がっていった', noteVi: 'Đúng: Quá trình nâng cao vị thế diễn ra song song với kinh nghiệm.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l09-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～次第だ・～次第で・～次第では」 (Tùy thuộc vào ~ mà kết quả quyết định / thay đổi).',
      focusTag: '③ ～次第だ',
      questions: [
        {
          id: 'skb-l09-3-1',
          number: 1,
          prompt: '(___)は、{努力|どりょく}と{運次第|うんしだい}だ。',
          translationVi: 'Việc có thể đạt được kết quả tốt hay không là tùy thuộc vào nỗ lực và may mắn.',
          correctKey: 'b',
          grammarPoint: '～かどうかは＋N次第だ (kết quả chưa xác định, có thể thay đổi)',
          explanationVi:
            'Chủ đề của 「～次第だ」 phải là **điều chưa ngã ngũ, có nhiều khả năng khác nhau** (いい結果を出せるかどうか — có đạt được kết quả tốt hay không). 「いい結果」 hay 「いい結果が出たの」 đã cố định là kết quả tốt rồi nên sai logic.',
          options: [
            { key: 'a', text: 'いい{結果|けっか}', noteVi: 'Sai: Đã khẳng định là "kết quả tốt", không còn tính tùy biến.' },
            { key: 'b', text: 'いい{結果|けっか}を{出|だ}せるかどうか', noteVi: 'Đúng: Vấn đề chưa xác định (được hay không) tùy thuộc vào nỗ lực và vận may.' },
            { key: 'c', text: 'いい{結果|けっか}が{出|で}たの', noteVi: 'Sai: Sự việc đã xảy ra xong rồi.' },
          ],
        },
        {
          id: 'skb-l09-3-2',
          number: 2,
          prompt: 'その{夏|なつ}の(___){次第|しだい}で、{米|こめ}や{果物|くだもの}の{収穫量|しゅうかくりょう}が{変|か}わる。',
          translationVi: 'Tùy thuộc vào thời tiết mùa hè năm đó mà sản lượng thu hoạch gạo và hoa quả sẽ thay đổi.',
          correctKey: 'c',
          grammarPoint: 'Trước 次第 phải là danh từ có biên độ thay đổi (天候, やり方, 努力...)',
          explanationVi:
            'Trước 「次第」 phải là danh từ mang nghĩa **có thể thay đổi đa dạng/có biên độ** (như 天候 — thời tiết nói chung). 「いい天気」 (trời đẹp) và 「雨天」 (trời mưa) đều đã bị cố định vào 1 trạng thái duy nhất nên không dùng được.',
          options: [
            { key: 'a', text: 'いい{天気|てんき}', noteVi: 'Sai: Đã cố định là thời tiết đẹp, không có biên độ thay đổi.' },
            { key: 'b', text: '{雨天|うてん}', noteVi: 'Sai: Đã cố định là trời mưa.' },
            { key: 'c', text: '{天候|てんこう}', noteVi: 'Đúng: Thời tiết nói chung (có thể nắng, mưa, nóng, lạnh).' },
          ],
        },
        {
          id: 'skb-l09-3-3',
          number: 3,
          prompt: '{君|きみ}のやる{気|き}(___)、いい{仕事|しごと}が{取|と}れるかどうかが{決|き}まるのです。',
          translationVi: 'Tùy thuộc vào động lực/quyết tâm của cậu mà việc có lấy được công việc tốt hay không sẽ được quyết định.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～次第で (kết quả 決まる／変わる) vs ～次第では (một khả năng cụ thể ～かもしれない)',
          explanationVi:
            'Vế sau là 「～かどうかが決まる」 (quyết định được hay không) → phải dùng 「次第で」. Còn 「次第では」 chỉ đi với 1 khả năng cụ thể trong số nhiều khả năng (thường đi với かもしれない, こともある). 「次第」 đứng trơ thiếu trợ từ không nối mệnh đề ở đây.',
          options: [
            { key: 'a', text: '{次第|しだい}', noteVi: 'Sai kết nối: Thiếu trợ từ 「で」.' },
            { key: 'b', text: '{次第|しだい}で', noteVi: 'Đúng: Đi với vế sau 「～が決まる／変わる」.' },
            { key: 'c', text: '{次第|しだい}では', noteVi: 'Sai: 「次第では」 đi với 1 khả năng cụ thể (～かもしれない), không đi với 「～かどうかが決まる」.' },
          ],
        },
        {
          id: 'skb-l09-3-4',
          number: 4,
          prompt: '{試合|しあい}の{相手次第|あいてしだい}では、(___)。',
          translationVi: 'Tùy vào đối thủ trong trận đấu, biết đâu chúng ta có thể tiến tới tận vòng tứ kết.',
          correctKey: 'a',
          grammarPoint: '～次第では＋một khả năng cụ thể (～かもしれない)',
          explanationVi:
            'Khác với câu 3, ở đây là 「次第では」, nên vế sau phải nêu **một khả năng cụ thể** có thể xảy ra: 「準々決勝まで進めるかもしれない」. Câu b (～かどうかが決まる) và c (結果が変わる) phải đi với 「次第で」 (không có は).',
          options: [
            { key: 'a', text: '{準々決勝|じゅんじゅんけっしょう}まで{進|すす}めるかもしれない', noteVi: 'Đúng: Nêu 1 khả năng cụ thể khớp với 「次第では」.' },
            { key: 'b', text: '{準々決勝|じゅんじゅんけっしょう}まで{行|い}けるかどうかが{決|き}まる', noteVi: 'Sai: Câu này phải đi với 「次第で」.' },
            { key: 'c', text: '{試合|しあい}の{結果|けっか}が{変|か}わる', noteVi: 'Sai: Câu này phải đi với 「次第で」.' },
          ],
        },
        {
          id: 'skb-l09-3-5',
          number: 5,
          prompt: '{転職|てんしょく}するかどうかは(___){次第|しだい}だ。',
          translationVi: 'Việc có chuyển việc hay không là tùy thuộc vào điều kiện của công việc tiếp theo.',
          correctKey: 'c',
          grammarPoint: '次の仕事の条件次第だ (danh từ trung tính có biên độ thay đổi)',
          explanationVi:
            'Tương tự câu 2, trước 「次第だ」 phải là yếu tố trung tính có thể tốt hoặc xấu: 「次の仕事の条件」 (điều kiện của công việc tới). Câu a (công việc đáng ghét) và câu b (công việc tốt) đã gắn sẵn đánh giá cố định nên sai.',
          options: [
            { key: 'a', text: '{今|いま}の{嫌|いや}な{仕事|しごと}', noteVi: 'Sai: Đã gắn đánh giá cố định (đáng ghét).' },
            { key: 'b', text: '{次|つぎ}のいい{仕事|しごと}', noteVi: 'Sai: Đã gắn đánh giá cố định (tốt).' },
            { key: 'c', text: '{次|つぎ}の{仕事|しごと}の{条件|じょうけん}', noteVi: 'Đúng: Yếu tố có thể thay đổi (điều kiện lương, giờ làm...) quyết định việc chuyển việc.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l09-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に応じて」 (Tùy theo sự thay đổi của ~ mà điều chỉnh / thay đổi tương ứng).',
      focusTag: '④ ～に応じて',
      questions: [
        {
          id: 'skb-l09-4-1',
          number: 1,
          prompt: '(___)に{応|おう}じて{給料|きゅうりょう}が{決|き}まる。',
          translationVi: 'Tiền lương được quyết định tương ứng theo số năm kinh nghiệm.',
          correctKey: 'c',
          grammarPoint: 'N（biến số có nhiều mức độ khác nhau）＋に応じて',
          explanationVi:
            'Trước 「に応じて」 phải là danh từ chỉ **yếu tố đa dạng, có nhiều mức độ/thay đổi** (như 経験年数 — số năm kinh nghiệm, 能力, 年齢, 収入). Không dùng cho lựa chọn nhị phân cố định 2 cực như 「男女」 hay câu lựa chọn 「パートタイムかフルタイムか」.',
          options: [
            { key: 'a', text: '{男女|だんじょ}', noteVi: 'Sai: Không phải yếu tố thay đổi theo nhiều mức độ.' },
            { key: 'b', text: 'パートタイムかフルタイムか', noteVi: 'Sai kết nối & nghĩa: Mệnh đề lựa chọn 2 cực không đi với 「に応じて」.' },
            { key: 'c', text: '{経験年数|けいけんねんすう}', noteVi: 'Đúng: Biến số có nhiều mức độ tương ứng với mức lương.' },
          ],
        },
        {
          id: 'skb-l09-4-2',
          number: 2,
          prompt: 'この{老人|ろうじん}ホームでは、(___)に{応|おう}じて{食事|しょくじ}の{献立|こんだて}をいろいろ{工夫|くふう}している。',
          translationVi: 'Ở viện dưỡng lão này, họ sáng tạo thực đơn bữa ăn rất phong phú tùy theo sở thích của người cư trú.',
          correctKey: 'b',
          grammarPoint: '入居者の好みに応じて (tùy theo sở thích đa dạng của từng người)',
          explanationVi:
            'Thực đơn được điều chỉnh đa dạng cho phù hợp với từng người → căn cứ phải là 「入居者の好み」 (sở thích của các cụ). 「献立表」 (bảng thực đơn) và 「楽しいアイディア」 không phải yếu tố đầu vào để điều chỉnh thực đơn theo.',
          options: [
            { key: 'a', text: '{献立表|こんだてひょう}', noteVi: 'Sai: Bảng thực đơn là thứ cố định, không phải yếu tố biến thiên.' },
            { key: 'b', text: '{入居者|にゅうきょしゃ}の{好|この}み', noteVi: 'Đúng: Sở thích đa dạng của từng người cư trú.' },
            { key: 'c', text: '{楽|たの}しいアイディア', noteVi: 'Sai nghĩa: Không phải yếu tố để điều chỉnh tương ứng.' },
          ],
        },
        {
          id: 'skb-l09-4-3',
          number: 3,
          prompt: '{時|とき}と{場合|ばあい}に{応|おう}じて(___)。',
          translationVi: 'Tùy theo thời điểm và hoàn cảnh mà tôi thay đổi trang phục mặc đi.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～に応じて phải là hành động điều chỉnh/thay đổi cho phù hợp',
          explanationVi:
            'Sau 「～に応じて」 phải là **động từ thể hiện sự điều chỉnh, thay đổi linh hoạt cho khớp** (着ていく服を変えます). Câu b (không ra ngoài) và c (thời gian vắng nhà dài) không thể hiện sự điều chỉnh tương ứng.',
          options: [
            { key: 'a', text: '{着|き}ていく{服|ふく}を{変|か}えます', noteVi: 'Đúng: Thay đổi trang phục linh hoạt theo hoàn cảnh.' },
            { key: 'b', text: '{外出|がいしゅつ}しません', noteVi: 'Sai: Phủ định hành động, không có sự điều chỉnh tương ứng.' },
            { key: 'c', text: '{留守|るす}の{時間|じかん}が{長|なが}いです', noteVi: 'Sai: Câu tính từ mô tả trạng thái cố định.' },
          ],
        },
        {
          id: 'skb-l09-4-4',
          number: 4,
          prompt: 'このサングラスのレンズは{周|まわ}りの{明|あか}るさに{応|おう}じて(___)。',
          translationVi: 'Tròng kính của chiếc kính râm này thay đổi màu sắc tương ứng theo độ sáng xung quanh.',
          correctKey: 'a',
          grammarPoint: '～に応じて＋色が変わる (thay đổi tương ứng)',
          explanationVi:
            'Độ sáng xung quanh thay đổi thì tròng kính cũng biến đổi tương ứng → 「色が変わる」. Câu b (màu đậm) và c (màu không cố định) chỉ là câu mô tả trạng thái tĩnh, không diễn tả động thái biến đổi tương ứng.',
          options: [
            { key: 'a', text: '{色|いろ}が{変|か}わる', noteVi: 'Đúng: Động từ biến đổi tương ứng với độ sáng.' },
            { key: 'b', text: '{色|いろ}が{濃|こ}い', noteVi: 'Sai: Tính từ chỉ trạng thái cố định.' },
            { key: 'c', text: '{色|いろ}が{一定|いってい}ではない', noteVi: 'Sai: Mô tả trạng thái tĩnh, không diễn tả cơ chế biến đổi theo.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l09-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～につけて」 (Mỗi khi ~ thì lại tự nhiên nảy sinh cảm xúc/suy nghĩ ~).',
      focusTag: '⑤ ～につけて',
      questions: [
        {
          id: 'skb-l09-5-1',
          number: 1,
          prompt: '{自然災害|しぜんさいがい}のニュースを(___)につけ、{自然|しぜん}の{恐|おそ}ろしさを{感|かん}じる。',
          translationVi: 'Mỗi khi nghe tin tức về thiên tai, tôi lại cảm nhận được sự đáng sợ của thiên nhiên.',
          correctKey: 'b',
          grammarPoint: 'Vる（thể từ điển）＋につけて／につけ',
          explanationVi:
            'Trước 「につけて／につけ」 bắt buộc phải dùng **động từ thể từ điển (Vる)** (聞く). Không dùng Vている (聞いている) hay Vた (聞いた).',
          options: [
            { key: 'a', text: '{聞|き}いている', noteVi: 'Sai kết nối: Không dùng Vている.' },
            { key: 'b', text: '{聞|き}く', noteVi: 'Đúng: Động từ thể từ điển (Vる) + につけ.' },
            { key: 'c', text: '{聞|き}いた', noteVi: 'Sai kết nối: Không dùng Vた.' },
          ],
        },
        {
          id: 'skb-l09-5-2',
          number: 2,
          prompt: 'この{古|ふる}いアルバムを{見|み}るにつけて、(___)。',
          translationVi: 'Mỗi khi xem cuốn album cũ này, tôi lại nhớ về mẹ.',
          correctKey: 'b',
          grammarPoint: 'Vế sau của ～につけて phải là cảm xúc, hồi ức, suy nghĩ tự nhiên dâng lên',
          explanationVi:
            'Quy tắc đặc trưng của 「～につけて」: vế sau luôn là **biến chuyển trong tâm trạng, cảm xúc, hồi ức tự nhiên** (như 母を思い出す — nhớ về mẹ). Không dùng cho hành động có chủ ý (元の場所にしまっておく) hay sự phát hiện sự kiện khách quan (面白いことを発見する).',
          options: [
            { key: 'a', text: '{面白|おもしろ}いことを{発見|はっけん}する', noteVi: 'Sai: Không phải rung động cảm xúc/hồi ức tự nhiên.' },
            { key: 'b', text: '{母|はは}を{思|おも}い{出|だ}す', noteVi: 'Đúng: Hồi ức/cảm xúc tự nhiên trào dâng mỗi khi xem ảnh.' },
            { key: 'c', text: 'また{元|もと}の{場所|ばしょ}にしまっておく', noteVi: 'Sai: Hành động có chủ ý.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l09-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 9.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l09-6-1',
          number: 1,
          prompt: '{運動量|うんどうりょう}の{増減|ぞうげん}(___)、{体重|たいじゅう}が{変化|へんか}した。',
          translationVi: 'Cân nặng đã thay đổi theo sự tăng giảm của lượng vận động.',
          correctKey: 'b',
          grammarPoint: 'N（biến đổi）＋にしたがって (「につれて」 không đi sau Danh từ trong câu N2 chuẩn)',
          explanationVi:
            'Chú ý cực quan trọng về kết nối: 「運動量の増減」 là **Danh từ**. Trong Shin Kanzen Master N2, 「～にしたがって」 đi được với **Danh từ** (cũng như Vる), còn 「～につれて」 và 「～につけて」 chỉ đi với động từ thể từ điển (Vる) (ngoại lệ 「何かにつけて」). Vì vậy chọn 「にしたがって」.',
          options: [
            { key: 'a', text: 'につれて', noteVi: 'Sai kết nối chuẩn: 「につれて」 đi với Vる, không đi trực tiếp sau Danh từ như 「にしたがって」.' },
            { key: 'b', text: 'にしたがって', noteVi: 'Đúng: 「N（biến đổi）＋にしたがって」.' },
            { key: 'c', text: 'につけて', noteVi: 'Sai cả kết nối lẫn nghĩa (không phải cảm xúc).' },
          ],
        },
        {
          id: 'skb-l09-6-2',
          number: 2,
          prompt: 'わたしはその{日|ひ}の{天候|てんこう}(___)、{服|ふく}を{選|えら}んでおしゃれを{楽|たの}んでいます。',
          translationVi: 'Tôi chọn quần áo tùy theo thời tiết hôm đó và tận hưởng niềm vui ăn mặc đẹp.',
          correctKey: 'a',
          grammarPoint: 'その日の天候に応じて＋服を選ぶ',
          explanationVi:
            'Thay đổi cách chọn trang phục linh hoạt tương ứng với thời tiết từng ngày (điều chỉnh cho phù hợp) → chọn 「に応じて」. 「とともに」 và 「につれて」 diễn tả biến đổi tự nhiên một chiều chứ không phải hành động lựa chọn linh hoạt.',
          options: [
            { key: 'a', text: 'に{応|おう}じて', noteVi: 'Đúng: Điều chỉnh việc chọn quần áo tương ứng theo thời tiết.' },
            { key: 'b', text: 'とともに', noteVi: 'Sai: Không dùng cho hành động lựa chọn linh hoạt có chủ ý.' },
            { key: 'c', text: 'につれて', noteVi: 'Sai kết nối (sau danh từ) và sai nghĩa.' },
          ],
        },
        {
          id: 'skb-l09-6-3',
          number: 3,
          prompt: '{季節|きせつ}の{移|うつ}り{変|か}わり(___)、{山|やま}の{木々|きぎ}の{様子|ようす}もいろいろに{変化|へんか}する。',
          translationVi: 'Cùng với sự chuyển giao của các mùa, dáng vẻ của cây cối trên núi cũng biến đổi đa dạng.',
          correctKey: 'b',
          grammarPoint: 'N（sự biến đổi）＋に伴い (dạng văn viết trang trọng của に伴って)',
          explanationVi:
            '「季節の移り変わり」 là Danh từ chỉ sự biến đổi tự nhiên → đi với 「に伴い」 (dạng văn viết của に伴って). 「につれて」 không đi sau danh từ; 「次第では」 mang nghĩa "tùy vào ~ mà có khả năng..." nên sai nghĩa.',
          options: [
            { key: 'a', text: 'につれて', noteVi: 'Sai kết nối: Không đi trực tiếp sau Danh từ.' },
            { key: 'b', text: 'に{伴|ともな}い', noteVi: 'Đúng: 「Nに伴い」 = cùng với sự chuyển mùa.' },
            { key: 'c', text: '{次第|しだい}では', noteVi: 'Sai nghĩa: Không phải nêu một khả năng tùy biến.' },
          ],
        },
        {
          id: 'skb-l09-6-4',
          number: 4,
          prompt: 'この{仕事|しごと}は、やり{方|かた}(___)もっと{早|はや}く{終|お}わらせることができるかもしれない。',
          translationVi: 'Công việc này tùy vào cách làm, biết đâu có thể hoàn thành nhanh hơn nữa.',
          correctKey: 'b',
          grammarPoint: 'やり方次第では＋～かもしれない',
          explanationVi:
            'Từ khóa rõ rệt 「～かもしれない」 (nêu một khả năng cụ thể tùy vào cách làm) → chọn ngay 「次第では」.',
          options: [
            { key: 'a', text: 'にしたがって', noteVi: 'Sai nghĩa: Không phải biến đổi song song.' },
            { key: 'b', text: '{次第|しだい}では', noteVi: 'Đúng: Tùy vào cách làm mà có khả năng xong nhanh hơn.' },
            { key: 'c', text: 'に{応|おう}じて', noteVi: 'Sai nghĩa: Không khớp với 「かもしれない」.' },
          ],
        },
        {
          id: 'skb-l09-6-5',
          number: 5,
          prompt: 'この{音楽|おんがく}を{聞|き}く(___)、ヨーロッパを{旅|たび}したくなる。',
          translationVi: 'Mỗi khi nghe bản nhạc này, tôi lại thấy muốn đi du lịch châu Âu.',
          correctKey: 'c',
          grammarPoint: 'Vる＋につけて＋cảm xúc/mong muốn tự nhiên (旅したくなる)',
          explanationVi:
            'Nghe nhạc → tự nhiên nảy sinh cảm xúc muốn đi du lịch (旅したくなる) mỗi khi nghe → chuẩn 100% mẫu 「につけて」.',
          options: [
            { key: 'a', text: 'につれて', noteVi: 'Sai: Không phải biến đổi tăng tiến dần dần.' },
            { key: 'b', text: 'に{伴|ともな}って', noteVi: 'Sai: Không phải biến đổi kéo theo.' },
            { key: 'c', text: 'につけて', noteVi: 'Đúng: Mỗi khi nghe là lại nảy sinh cảm xúc/mong muốn đó.' },
          ],
        },
        {
          id: 'skb-l09-6-6',
          number: 6,
          prompt: '{当旅行社|とうりょこうしゃ}では、{見学場所|けんがくばしょ}など、お{客様|きゃくさま}のご{希望|きぼう}(___)スケジュールを{調節|ちょうせつ}しております。',
          translationVi: 'Tại công ty du lịch chúng tôi, chúng tôi điều chỉnh lịch trình như địa điểm tham quan... tương ứng theo nguyện vọng của quý khách.',
          correctKey: 'c',
          grammarPoint: 'お客様のご希望に応じて＋スケジュールを調節する',
          explanationVi:
            'Điều chỉnh lịch trình linh hoạt cho khớp với nguyện vọng đa dạng của khách hàng (ご希望 + 調節しております) → chọn 「に応じて」.',
          options: [
            { key: 'a', text: 'に{伴|ともな}って', noteVi: 'Sai: Không phải biến đổi song song.' },
            { key: 'b', text: 'とともに', noteVi: 'Sai: Không mang nghĩa điều chỉnh linh hoạt theo yêu cầu.' },
            { key: 'c', text: 'に{応|おう}じて', noteVi: 'Đúng: Điều chỉnh lịch trình tương ứng theo nguyện vọng khách hàng.' },
          ],
        },
      ],
    },
  ],
};
