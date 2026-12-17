import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson01: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-01',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}1{課|か} ～とき・～{直後|ちょくご}に — {練習|れんしゅう}',
  titleVi: 'Bài 1: Khi ~ / Ngay sau khi ~ (Bài tập thực hành)',
  subtitle: '25 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～際に, ～に際して／にあたって, ～たとたん, ～かと思うと, ～か～ないかのうちに',
  sourcePages: 'Sách tr. 10–11 (PDF tr. 20–21) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l01-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～際（に）」 (Khi ~, dịp ~ — văn phong trang trọng).',
      focusTag: '① ～際（に）',
      questions: [
        {
          id: 'skb-l01-1-1',
          number: 1,
          prompt: '(___){際|さい}に、{家|いえ}の{中|なか}で{修理|しゅうり}をするところがあるかどうか{調|しら}べておく{必要|ひつよう}がある。',
          translationVi: 'Nhân dịp tổng vệ sinh, cần phải kiểm tra trước xem trong nhà có chỗ nào cần sửa chữa không.',
          correctKey: 'b',
          grammarPoint: 'Vる／Vた／Nの + 際（に）',
          explanationVi:
            '「～際に」 dùng cho hành động/sự kiện mang tính thời điểm đặc biệt hoặc dịp trang trọng (không dùng với trạng thái kéo dài hay tính từ/danh từ thời tiết như 「いい天気の」 hay 「時間がある」). 「大掃除の際に」 (nhân dịp tổng vệ sinh) là phù hợp nhất.',
          options: [
            { key: 'a', text: 'いい{天気|てんき}の', noteVi: 'Sai: 「際に」 không đi với trạng thái thời tiết.' },
            { key: 'b', text: '{大掃除|おおそうじ}の', noteVi: 'Đúng: Danh từ sự kiện/hành động + の際に.' },
            { key: 'c', text: '{時間|じかん}がある', noteVi: 'Sai: Không dùng với động từ chỉ trạng thái 「ある」.' },
          ],
        },
        {
          id: 'skb-l01-1-2',
          number: 2,
          prompt: '(___){際|さい}、{音|おと}が{出|で}る{電子辞書|でんしじしょ}は{大変便利|たいへんべんり}です。',
          translationVi: 'Khi tra phát âm, kim từ điển có phát ra âm thanh thì vô cùng tiện lợi.',
          correctKey: 'c',
          grammarPoint: 'Động từ hành động + 際（に）',
          explanationVi:
            'Trước 「際（に）」 phải là **động từ biểu thị hành động** (như 調べる) hoặc danh từ hành động. Không dùng với tính từ (難しい) hay thể phủ định trạng thái (わからない).',
          options: [
            { key: 'a', text: '{発音|はつおん}が{難|むずか}しい', noteVi: 'Sai: Tính từ đuôi い không đi trước 「際」.' },
            { key: 'b', text: '{発音|はつおん}がわからない', noteVi: 'Sai: Thể phủ định chỉ trạng thái không đi với 「際」.' },
            { key: 'c', text: '{発音|はつおん}を{調|しら}べる', noteVi: 'Đúng: Động từ hành động (Vる) + 際.' },
          ],
        },
        {
          id: 'skb-l01-1-3',
          number: 3,
          prompt: '(___){際|さい}は、こちらのテーブルをお{使|つか}いいただけます。',
          translationVi: 'Khi dùng bữa, quý khách có thể sử dụng bàn ở bên này ạ.',
          correctKey: 'a',
          grammarPoint: 'Văn phong trang trọng của ～際は',
          explanationVi:
            '「～際は」 mang sắc thái trang trọng/lịch sự, hay dùng trong thông báo, tiếp khách. 「お食事の際は」 đồng bộ về mức độ lịch sự với 「お使いいただけます」. 「ご飯を食べる」 quá xuồng xã, còn 「お一人様の」 không phải hành động/sự kiện.',
          options: [
            { key: 'a', text: 'お{食事|しょくじ}の', noteVi: 'Đúng: Danh từ hành động trang trọng + の際は.' },
            { key: 'b', text: 'ご{飯|はん}を{食|た}べる', noteVi: 'Không hợp sắc thái lịch sự với kính ngữ phía sau.' },
            { key: 'c', text: 'お{一人様|ひとりさま}の', noteVi: 'Sai: Chỉ số người, không phải sự kiện/hành động.' },
          ],
        },
        {
          id: 'skb-l01-1-4',
          number: 4,
          prompt: '(___){際|さい}は、{以下|いか}のことに{注意|ちゅうい}してください。',
          translationVi: 'Khi đi khám sức khỏe, xin hãy lưu ý những điều dưới đây.',
          correctKey: 'c',
          grammarPoint: 'Sự kiện nhất thời vs thói quen hằng ngày',
          explanationVi:
            '「～際に」 dùng cho sự kiện có tính thời điểm/dịp đặc biệt (như khám sức khỏe: 健康診断を受ける), KHÔNG dùng cho việc lặp lại hằng ngày (毎日学校へ行く) hay trạng thái sinh sống lâu dài (寮での生活).',
          options: [
            { key: 'a', text: '{毎日|まいにち}{学校|がっこう}へ{行|い}く', noteVi: 'Sai: Thói quen hằng ngày không dùng 際.' },
            { key: 'b', text: '{寮|りょう}での{生活|せいかつ}の', noteVi: 'Sai: Trạng thái kéo dài, thường dùng 「～においては」.' },
            { key: 'c', text: '{健康診断|けんこうしんだん}を{受|う}ける', noteVi: 'Đúng: Sự kiện cụ thể theo dịp (khám sức khỏe).' },
          ],
        },
        {
          id: 'skb-l01-1-5',
          number: 5,
          prompt: '{地震|じしん}の{際|さい}は、(___)。',
          translationVi: 'Khi xảy ra động đất, phải hành động thật bình tĩnh (không hoảng loạn).',
          correctKey: 'a',
          grammarPoint: 'Văn phong cứng/lịch sự đi kèm ～際は',
          explanationVi:
            'Vì 「地震の際は」 là cách nói trang trọng (dạng văn viết/hướng dẫn), vế sau không đi với văn nói suồng sã như 「慌てちゃだめ」. Câu c (慌てていない) thì sai nghĩa logic.',
          options: [
            { key: 'a', text: '{慌|あわ}てずに{行動|こうどう}しなければならない', noteVi: 'Đúng: Văn phong nghiêm túc, đúng logic hướng dẫn.' },
            { key: 'b', text: '{慌|あわ}てちゃだめ', noteVi: 'Sai sắc thái: Quá suồng sã, lệch tông với 「際は」.' },
            { key: 'c', text: '{慌|あわ}てていない', noteVi: 'Sai nghĩa: "đang không hoảng loạn" không hợp vế điều kiện.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l01-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に際して」 và 「～にあたって」 (Trước thềm / Nhân dịp một sự kiện trọng đại).',
      focusTag: '② ～に際して・～にあたって',
      questions: [
        {
          id: 'skb-l01-2-1',
          number: 1,
          prompt: '{父|ちち}は(___)に{際|さい}して、{医者|いしゃ}にいろいろ{質問|しつもん}した。',
          translationVi: 'Trước khi tiến hành phẫu thuật, bố tôi đã hỏi bác sĩ rất nhiều điều.',
          correctKey: 'b',
          grammarPoint: 'Vる / N + に際して (trước/khi làm một việc quan trọng)',
          explanationVi:
            '「～に際して」 dùng cho hành động/sự kiện quan trọng, có chủ đích hoặc đặc biệt (như phẫu thuật: 手術を受ける). Không dùng cho việc lặp lại hằng ngày (毎日病院へ行く) hay quá trình hồi phục tự nhiên không phải mốc hành động để hỏi trước (病気が回復する).',
          options: [
            { key: 'a', text: '{病気|びょうき}が{回復|かいふく}する', noteVi: 'Sai: Không hợp logic hỏi bác sĩ khi hồi phục.' },
            { key: 'b', text: '{手術|しゅじゅつ}を{受|う}ける', noteVi: 'Đúng: Sự kiện y tế quan trọng, cần hỏi kỹ bác sĩ trước khi làm.' },
            { key: 'c', text: '{毎日|まいにち}{病院|びょういん}へ{行|い}く', noteVi: 'Sai: Thói quen hằng ngày không đi với に際して.' },
          ],
        },
        {
          id: 'skb-l01-2-2',
          number: 2,
          prompt: '{研修旅行|けんしゅうりょこう}に{際|さい}して、(___)。',
          translationVi: 'Trước thềm chuyến đi thực tập/tu nghiệp, một buổi hướng dẫn đã được tổ chức.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～に際して phải là hành động chuẩn bị/thực hiện có chủ đích',
          explanationVi:
            'Sau 「～に際して」 là **hành động có chủ ý** được tiến hành nhân dịp/trước sự kiện đó (như tổ chức buổi họp giải thích: 説明会が開かれた), không dùng với trạng thái thể chất (体調が良くなかった) hay cảm xúc lo âu (天候が気がかりだった).',
          options: [
            { key: 'a', text: '{体調|たいちょう}が{良|よ}くなかった', noteVi: 'Sai: Trạng thái sức khỏe, không phải hành động chuẩn bị.' },
            { key: 'b', text: '{天候|てんこう}が{気|き}がかりだった', noteVi: 'Sai: Trạng thái tâm lý lo lắng.' },
            { key: 'c', text: '{説明会|せつめいかい}が{開|ひら}かれた', noteVi: 'Đúng: Hành động chuẩn bị tổ chức buổi hướng dẫn.' },
          ],
        },
        {
          id: 'skb-l01-2-3',
          number: 3,
          prompt: '(___)にあたって、{必要|ひつよう}な{書類|しょるい}を{準備|じゅんび}した。',
          translationVi: 'Trước khi đi du học, tôi đã chuẩn bị các giấy tờ cần thiết.',
          correctKey: 'b',
          grammarPoint: 'Vる / N + にあたって (khi đứng trước bước ngoặt/sự kiện lớn tích cực)',
          explanationVi:
            '「～にあたって」 chỉ dùng cho **sự kiện trọng đại, bước ngoặt lớn** (kết hôn, khai trương, du học, khởi nghiệp...). Không dùng cho việc thường nhật như đi làm (出勤する) hay đi thư viện (図書館へ行く).',
          options: [
            { key: 'a', text: '{出勤|しゅっきん}する', noteVi: 'Sai: Việc thường nhật hằng ngày.' },
            { key: 'b', text: '{留学|りゅうがく}する', noteVi: 'Đúng: Sự kiện bước ngoặt quan trọng cần chuẩn bị giấy tờ.' },
            { key: 'c', text: '{図書館|としょかん}へ{行|い}く', noteVi: 'Sai: Việc nhỏ hằng ngày.' },
          ],
        },
        {
          id: 'skb-l01-2-4',
          number: 4,
          prompt: '{新|あたら}しいオフィスへの{移転|いてん}にあたりまして、(___)。',
          translationVi: 'Nhân dịp chuyển sang văn phòng mới, tôi xin phép có đôi lời phát biểu chào mừng.',
          correctKey: 'c',
          grammarPoint: '～にあたりまして (dạng cực kỳ trang trọng trong diễn văn/lời chào)',
          explanationVi:
            '「～にあたりまして」 là cách nói cực kỳ trang trọng thường xuất hiện ở mở đầu bài phát biểu/lễ khai mạc, vế sau đi với hành động mang tính nghi thức như 「一言ごあいさつ申し上げます」 (xin có đôi lời chào hỏi), không đi với câu bày tỏ cảm xúc đơn thuần (a, b).',
          options: [
            { key: 'a', text: '{気持|きも}ちも{新|あたら}しくなりました', noteVi: 'Sai: Chỉ cảm xúc cá nhân, không phải hành động nghi thức.' },
            { key: 'b', text: '{非常|ひじょう}にうれしいです', noteVi: 'Sai: Chỉ cảm xúc đơn thuần.' },
            { key: 'c', text: '{一言|ひとこと}ごあいさつ{申|もう}し{上|あ}げます', noteVi: 'Đúng: Câu phát biểu nghi thức chuẩn mực.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l01-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～たとたん（に）」 (Vừa mới ~ thì ngay lập tức xảy ra chuyện bất ngờ).',
      focusTag: '③ ～たとたん（に）',
      questions: [
        {
          id: 'skb-l01-3-1',
          number: 1,
          prompt: '(___)とたん、{眠|ねむ}くなった。',
          translationVi: 'Vừa mới học xong một cái là tôi lập tức thấy buồn ngủ.',
          correctKey: 'a',
          grammarPoint: 'Động từ khoảnh khắc (Vた) + とたん（に）',
          explanationVi:
            'Trước 「とたん（に）」 phải là **động từ thể hiện hành động/biến đổi tức thời trong khoảnh khắc** (như 終わる, 立つ, 飲む, 変わる). Không dùng động từ kéo dài (勉強をした, 勉強をしていた).',
          options: [
            { key: 'a', text: '{勉強|べんきょう}が{終|お}わった', noteVi: 'Đúng: 終わる là động từ khoảnh khắc.' },
            { key: 'b', text: '{勉強|べんきょう}をした', noteVi: 'Sai: Hành động kéo dài, không phải mốc khoảnh khắc.' },
            { key: 'c', text: '{勉強|べんきょう}をしていた', noteVi: 'Sai: Trạng thái tiếp diễn 「～ていた」 không đi với とたん.' },
          ],
        },
        {
          id: 'skb-l01-3-2',
          number: 2,
          prompt: '(___)とたんに、{気分|きぶん}が{悪|わる}くなってしまった。',
          translationVi: 'Vừa mới cán đích (về đích) thì tôi lập tức cảm thấy khó chịu/mệt lả.',
          correctKey: 'c',
          grammarPoint: 'Động từ khoảnh khắc (ゴールインした) + とたんに',
          explanationVi:
            'Chỉ có 「ゴールインした」 (về đích/cán đích) là hành động hoàn tất trong một khoảnh khắc rõ rệt. Câu a là trạng thái tiếp diễn, câu b là biến đổi dần dần.',
          options: [
            { key: 'a', text: 'ゴールに{向|む}かっていた', noteVi: 'Sai: Đang tiếp diễn.' },
            { key: 'b', text: 'ゴールに{近|ちか}くなった', noteVi: 'Sai: Biến đổi dần, không phải khoảnh khắc dứt khoát.' },
            { key: 'c', text: 'ゴールインした', noteVi: 'Đúng: Thời điểm cán đích xảy ra ngay khoảnh khắc đó.' },
          ],
        },
        {
          id: 'skb-l01-3-3',
          number: 3,
          prompt: '{彼女|かのじょ}はわたしの{顔|かお}を{見|み}たとたんに、(___)。',
          translationVi: 'Vừa nhìn thấy mặt tôi, cô ấy lập tức òa khóc.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～たとたん（に） mang tính bất ngờ / ngoài dự đoán',
          explanationVi:
            'Vế sau của 「～たとたんに」 phải là **sự việc xảy ra đột ngột, mang tính bất ngờ** (như 泣き出した — bật khóc). 「あいさつした」 là việc bình thường không bất ngờ, còn 「うれしそうだった」 là trạng thái chứ không phải sự kiện đột phát.',
          options: [
            { key: 'a', text: '{泣|な}き{出|だ}した', noteVi: 'Đúng: Sự việc đột ngột, mang tính bất ngờ.' },
            { key: 'b', text: 'あいさつした', noteVi: 'Sai: Hành động thông thường, không có yếu tố bất ngờ.' },
            { key: 'c', text: 'うれしそうだった', noteVi: 'Sai: Mô tả trạng thái, không phải sự kiện đột phát.' },
          ],
        },
        {
          id: 'skb-l01-3-4',
          number: 4,
          prompt: '{電車|でんしゃ}が{駅|えき}に{着|つ}いたとたん、(___)。',
          translationVi: 'Tàu vừa mới tới ga một cái là hành khách đã ùa lên rất đông.',
          correctKey: 'b',
          grammarPoint: 'Không dùng ý chí/rủ rê/hành động có chủ ý của người nói ở vế sau',
          explanationVi:
            'Sau 「～たとたん」 KHÔNG đi với câu biểu thị **ý chí, mong muốn, rủ rê của người nói** (友達に電話をしよう) hay hành động bình thường có chủ đích của bản thân (乗りかえのホームに行った). 「乗客が大勢乗り込んできた」 là sự việc xảy ra tức thì, ngoài tầm kiểm soát của người nói.',
          options: [
            { key: 'a', text: '{友達|ともだち}に{電話|でんわ}をしよう', noteVi: 'Sai: Thể ý chí (～よう) không được dùng sau とたん.' },
            { key: 'b', text: '{乗客|じょうきゃく}が{大勢|おおぜい}{乗|の}り{込|こ}んできた', noteVi: 'Đúng: Hiện tượng xảy ra ngay tức thì, khách quan.' },
            { key: 'c', text: '{乗|の}りかえのホームに{行|い}った', noteVi: 'Sai: Hành động có chủ đích thông thường của người nói.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l01-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～（か）と思うと・～（か）と思ったら」 (Vừa mới tưởng là ~ thì ngay sau đó đã ~).',
      focusTag: '④ ～（か）と思うと・～（か）と思ったら',
      questions: [
        {
          id: 'skb-l01-4-1',
          number: 1,
          prompt: '(___){車|くるま}から{降|お}りたかと{思|おも}うと、{海|うみ}に{向|む}かって{走|はし}り{出|だ}した。',
          translationVi: 'Đứa bé đó vừa mới bước xuống khỏi xe đã lập tức chạy ùa về phía biển.',
          correctKey: 'c',
          grammarPoint: 'Không dùng cho hành vi của chính người nói (ngôi thứ nhất)',
          explanationVi:
            'Quy tắc vàng của 「～（か）と思うと」: **KHÔNG dùng cho hành vi có chủ ý của người nói** (わたしは / わたしたちは), mà dùng để quan sát hành động của người khác (ngôi thứ 3: あの子は) hoặc hiện tượng tự nhiên.',
          options: [
            { key: 'a', text: 'わたしは', noteVi: 'Sai: Không dùng ngôi thứ nhất.' },
            { key: 'b', text: 'わたしたちは', noteVi: 'Sai: Không dùng ngôi thứ nhất số nhiều.' },
            { key: 'c', text: 'あの{子|こ}は', noteVi: 'Đúng: Quan sát hành động nhanh chóng của người khác.' },
          ],
        },
        {
          id: 'skb-l01-4-2',
          number: 2,
          prompt: 'さっきまで{大雨|おおあめ}が{降|ふ}っていたかと{思|おも}うと、{今|いま}は(___)。',
          translationVi: 'Mới vừa nãy còn mưa như trút nước mà bây giờ mặt trời đã ló rạng rồi.',
          correctKey: 'b',
          grammarPoint: 'Biến đổi lớn, trái ngược bất ngờ ngay sau đó',
          explanationVi:
            '「～かと思うと」 nhấn mạnh sự **biến đổi lớn, bất ngờ và thường có tính tương phản** (vừa mưa to → nay đã có nắng: 太陽が出ている). Câu a (nhỏ đi chút) chưa đủ tương phản mạnh bằng b, còn câu c (mưa nặng hạt hơn) đi cùng chiều chứ không phải sự chuyển biến đột ngột.',
          options: [
            { key: 'a', text: '{雨|あめ}は{弱|よわ}くなった', noteVi: 'Chưa đủ tính chuyển biến trái ngược mạnh.' },
            { key: 'b', text: '{太陽|たいよう}が{出|で}ている', noteVi: 'Đúng: Biến đổi thời tiết trái ngược rõ rệt và bất ngờ.' },
            { key: 'c', text: '{雨|あめ}はさらに{激|はげ}しくなった', noteVi: 'Sai sắc thái: Không thể hiện sự chuyển trạng thái bất ngờ.' },
          ],
        },
        {
          id: 'skb-l01-4-3',
          number: 3,
          prompt: '7{時|じ}の{時報|じほう}が{鳴|な}ったかと{思|おも}うと、(___)。',
          translationVi: 'Tiếng báo hiệu 7 giờ vừa vang lên thì anh ấy đột nhiên đứng phắt dậy.',
          correctKey: 'c',
          grammarPoint: 'Sự việc kế tiếp mang tính bất ngờ (thường ở thì quá khứ)',
          explanationVi:
            'Vế sau cần một sự việc nối tiếp ngay lập tức và **có yếu tố bất ngờ** (彼は突然立ち上がった). Tin tức bắt đầu lúc 7h là chuyện hiển nhiên hằng ngày (a), còn câu b (鳴っていた) là diễn ra song song chứ không phải nối tiếp.',
          options: [
            { key: 'a', text: 'ニュースが{始|はじ}まる', noteVi: 'Sai: Chuyện thường lệ, không bất ngờ và không ở thì quá khứ.' },
            { key: 'b', text: '{時計|とけい}のベルも{鳴|な}っていた', noteVi: 'Sai: Diễn ra song song, không phải diễn biến kế tiếp.' },
            { key: 'c', text: '{彼|かれ}は{突然|とつぜん}{立|た}ち{上|あ}がった', noteVi: 'Đúng: Hành động bất ngờ nối tiếp ngay sau tiếng chuông.' },
          ],
        },
        {
          id: 'skb-l01-4-4',
          number: 4,
          prompt: 'サッカーの{試合|しあい}が{始|はじ}まったかと{思|おも}うと、テレビの{前|まえ}に(___)。',
          translationVi: 'Trận bóng đá vừa mới bắt đầu thì mọi người đã tụ tập rất đông trước tivi.',
          correctKey: 'a',
          grammarPoint: 'Không đi với rủ rê, xin phép, ý chí của người nói',
          explanationVi:
            'Sau 「～かと思うと」 không dùng câu rủ rê (集まろうよ) hay câu hỏi xin phép/tác động lên người nghe (座っていいですか). Chỉ có câu tường thuật sự việc khách quan (人が大勢集まってきた) là đúng.',
          options: [
            { key: 'a', text: '{人|ひと}が{大勢|おおぜい}{集|あつ}まってきた', noteVi: 'Đúng: Sự việc diễn ra ngay lập tức trước mắt người nói.' },
            { key: 'b', text: '{集|あつ}まろうよ', noteVi: 'Sai: Câu rủ rê (働きかけの文).' },
            { key: 'c', text: '{座|すわ}っていいですか', noteVi: 'Sai: Câu xin phép.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l01-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～か～ないかのうちに」 (Vừa mới kịp ~ / Chưa kịp ~ xong thì đã ~).',
      focusTag: '⑤ ～か～ないかのうちに',
      questions: [
        {
          id: 'skb-l01-5-1',
          number: 1,
          prompt: '{弟|おとうと}は、やっと{見|み}つけた{就職先|しゅうしょくさき}なのに、(___)のうちに、もう{辞|や}めてしまった。',
          translationVi: 'Em trai tôi vất vả lắm mới tìm được chỗ làm, thế mà còn chưa kịp nhớ việc đã nghỉ mất rồi.',
          correctKey: 'a',
          grammarPoint: 'Vる/Vた + か + Vない + かのうちに (chỉ dùng động từ biến đổi/khoảnh khắc)',
          explanationVi:
            'Mẫu 「Vる/Vた + か + Vない + かのうちに」 chỉ đi với **động từ hoàn tất/khoảnh khắc** (như 覚える, 着く, 終わる, たつ). Không dùng với động từ trạng thái (いる) hay thể đang tiếp diễn (働いている).',
          options: [
            { key: 'a', text: '{仕事|しごと}を{覚|おぼ}えたか{覚|おぼ}えないか', noteVi: 'Đúng: 覚える (nhớ được việc) là động từ hoàn tất.' },
            { key: 'b', text: '{働|はたら}いているかいないか', noteVi: 'Sai: Không dùng dạng 「～ている」.' },
            { key: 'c', text: '{友達|ともだち}がいるかいないか', noteVi: 'Sai: Động từ trạng thái 「いる」 không dùng được.' },
          ],
        },
        {
          id: 'skb-l01-5-2',
          number: 2,
          prompt: 'あの{学生|がくせい}は、{試験|しけん}が{始|はじ}まって(___)のうちに、{教室|きょうしつ}を{出|で}ていった。',
          translationVi: 'Cậu sinh viên đó vừa thi chưa đầy 10 phút đã bước ra khỏi phòng thi rồi.',
          correctKey: 'b',
          grammarPoint: '10分たったかたたいかのうちに: chưa đầy 10 phút đã...',
          explanationVi:
            '「10分たつ」 (trôi qua 10 phút) là mốc hoàn tất rõ ràng, tạo nên cụm rất tự nhiên 「10分たったかたたいかのうちに」 (vừa mới qua 10 phút / chưa kịp hết 10 phút). Còn 「よく考える」 hay 「頑張る」 là hành động tiếp diễn nên không hợp.',
          options: [
            { key: 'a', text: 'よく{考|かんが}えたか{考|かんが}えないか', noteVi: 'Sai: Động từ kéo dài, không phải mốc hoàn tất tức thời.' },
            { key: 'b', text: '10{分|ぷん}たったかたたないか', noteVi: 'Đúng: 「10分たったかたたないかのうちに」 = chưa đầy 10 phút.' },
            { key: 'c', text: '{頑張|がんば}ったか{頑張|がんば}らないか', noteVi: 'Sai: Động từ kéo dài, không phù hợp.' },
          ],
        },
        {
          id: 'skb-l01-5-3',
          number: 3,
          prompt: '{雨|あめ}がやんだかやまないかのうちに、(___)。',
          translationVi: 'Mưa vừa mới tạnh (thậm chí chưa kịp tạnh hẳn) thì ve đã bắt đầu kêu.',
          correctKey: 'a',
          grammarPoint: 'Không dùng ý chí/mong muốn ở vế sau của ～か～ないかのうちに',
          explanationVi:
            'Giống như 「とたん」 và 「かと思うと」, vế sau của 「～か～ないかのうちに」 KHÔNG đi với câu ý chí/rủ rê (再開しよう) hay mong muốn (出発したい). Chỉ có 「せみが鳴き出した」 là sự việc xảy ra gần như đồng thời.',
          options: [
            { key: 'a', text: 'せみが{鳴|な}き{出|だ}した', noteVi: 'Đúng: Hiện tượng tự nhiên xảy ra gần như ngay lúc mưa tạnh.' },
            { key: 'b', text: '{試合|しあい}を{再開|さいかい}しよう', noteVi: 'Sai: Thể ý chí/rủ rê.' },
            { key: 'c', text: '{出発|しゅっぱつ}したい', noteVi: 'Sai: Thể mong muốn 「～たい」.' },
          ],
        },
        {
          id: 'skb-l01-5-4',
          number: 4,
          prompt: '{森|もり}さんは{部長|ぶちょう}の{話|はなし}が{終|お}わるか{終|お}わらないかのうちに、{会議室|かいぎしつ}の{方|ほう}へ(___)。',
          translationVi: 'Lời trưởng phòng còn chưa kịp dứt, anh Mori đã chạy thẳng về phía phòng họp rồi.',
          correctKey: 'b',
          grammarPoint: 'Vế sau phải là sự việc đã xảy ra (không dùng mệnh lệnh/khuyên nhủ)',
          explanationVi:
            'Sau 「～か～ないかのうちに」 không dùng câu nhờ vả/mệnh lệnh (走っていってください) hay lời khuyên (走っていったほうがいい). Phải là sự việc thực tế đã diễn ra 「走っていった」.',
          options: [
            { key: 'a', text: '{走|はし}っていってください', noteVi: 'Sai: Câu yêu cầu/mệnh lệnh.' },
            { key: 'b', text: '{走|はし}っていった', noteVi: 'Đúng: Diễn tả hành động diễn ra tức thì ngay khi lời chưa dứt.' },
            { key: 'c', text: '{走|はし}っていったほうがいい', noteVi: 'Sai: Câu khuyên nhủ.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l01-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 1.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l01-6-1',
          number: 1,
          prompt: '{一|ひと}つの{問題|もんだい}が(___)、すぐ{次|つぎ}の{問題|もんだい}を{渡|わた}された。',
          translationVi: 'Vừa mới làm xong một bài thì ngay lập tức đã bị đưa cho bài tiếp theo.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～かと思うと vs ～際に / ～にあたって',
          explanationVi:
            'Từ khóa 「すぐ」 (ngay lập tức) + sắc thái việc nối tiếp liên tục đến mức bất ngờ → chọn 「終わったかと思うと」. 「際に」 và 「にあたって」 dùng cho dịp trang trọng/chuẩn bị trước chứ không dùng để nhấn mạnh sự nối tiếp tức thời.',
          options: [
            { key: 'a', text: '{終|お}わった{際|さい}に', noteVi: 'Sai: Không hợp sắc thái "ngay lập tức nối tiếp" của すぐ.' },
            { key: 'b', text: '{終|お}わるにあたって', noteVi: 'Sai: Không phải sự kiện lớn cần chuẩn bị.' },
            { key: 'c', text: '{終|お}わったかと{思|おも}うと', noteVi: 'Đúng: Vừa xong việc này đã lập tức tới việc khác.' },
          ],
        },
        {
          id: 'skb-l01-6-2',
          number: 2,
          prompt: 'やっと{来|き}たバスに(___)、{忘|わす}れ{物|もの}に{気|き}がついた。',
          translationVi: 'Vừa mới bước lên chuyến xe buýt mãi mới tới thì tôi chợt nhận ra mình để quên đồ.',
          correctKey: 'c',
          grammarPoint: '～たとたん (ngay khoảnh khắc đó xảy ra chuyện bất ngờ/ngoài ý muốn)',
          explanationVi:
            'Việc vừa lên xe buýt (động từ khoảnh khắc: 乗った) thì ngay lập tức nhận ra quên đồ (bất ngờ, ngoài ý muốn) là ngữ cảnh điển hình 100% của 「～たとたん」.',
          options: [
            { key: 'a', text: '{乗|の}った{際|さい}に', noteVi: 'Sai: Quá trang trọng, không có sắc thái khoảnh khắc bất ngờ.' },
            { key: 'b', text: '{乗|の}るにあたって', noteVi: 'Sai: Lên xe buýt không phải sự kiện trọng đại.' },
            { key: 'c', text: '{乗|の}ったとたん', noteVi: 'Đúng: Vừa bước lên xe một cái là phát hiện quên đồ ngay.' },
          ],
        },
        {
          id: 'skb-l01-6-3',
          number: 3,
          prompt: 'テニスコートをお{使|つか}いになる(___)、{事務所|じむしょ}でロッカーのかぎをお{受|う}け{取|と}りください。',
          translationVi: 'Khi sử dụng sân tennis, xin quý khách vui lòng nhận chìa khóa tủ đồ tại văn phòng.',
          correctKey: 'a',
          grammarPoint: 'Kính ngữ + 際は (thông báo hướng dẫn trang trọng)',
          explanationVi:
            'Đây là câu thông báo lịch sự cho khách sử dụng dịch vụ (お使いになる〜、お受け取りください). 「際は」 là lựa chọn chuẩn xác nhất. 「にあたって」 chỉ dùng cho dịp đặc biệt/bước ngoặt, còn 「かないかのうちに」 sai cả cấu trúc lẫn nghĩa.',
          options: [
            { key: 'a', text: '{際|さい}は', noteVi: 'Đúng: Câu hướng dẫn lịch sự dùng 「Vる際は」.' },
            { key: 'b', text: 'にあたって', noteVi: 'Sai: Sử dụng sân tennis không phải bước ngoặt lớn.' },
            { key: 'c', text: 'かならないかのうちに', noteVi: 'Sai cấu trúc và sai nghĩa.' },
          ],
        },
        {
          id: 'skb-l01-6-4',
          number: 4,
          prompt: '{選挙|せんきょ}に(___)、{大勢|おおぜい}の{方|かた}に{協力|きょうりょく}を{依頼|いらい}した。',
          translationVi: 'Trước thềm ra tranh cử, tôi đã nhờ cậy sự hợp tác của rất nhiều người.',
          correctKey: 'a',
          grammarPoint: '選挙に出るにあたって (trước một sự kiện lớn/bước ngoặt)',
          explanationVi:
            'Ra tranh cử (選挙に出る) là một sự kiện trọng đại, trước khi thực hiện phải chuẩn bị bằng cách nhờ mọi người giúp đỡ (協力を依頼した) → chuẩn mẫu 「～にあたって」. Không dùng 「とたん」 hay 「かと思うと」 vì đây là hành động có chủ ý chuẩn bị trước.',
          options: [
            { key: 'a', text: '{出|で}るにあたって', noteVi: 'Đúng: Sự kiện lớn + hành động chuẩn bị trước đó.' },
            { key: 'b', text: '{出|で}たとたんに', noteVi: 'Sai: Không đi với hành động chuẩn bị có chủ đích.' },
            { key: 'c', text: '{出|で}たかと{思|おも}うと', noteVi: 'Sai: Không dùng cho hành vi có chủ ý của người nói.' },
          ],
        },
      ],
    },
  ],
};
