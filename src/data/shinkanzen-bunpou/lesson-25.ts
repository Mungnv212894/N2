import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson25: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-25',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}25{課|か} {強|つよ}くそう{感|かん}じる・{思|おも}いが{強|し}いられる — {練習|れんしゅう}',
  titleVi: 'Bài 25: Cảm nhận mãnh liệt / Bị thôi thúc không kìm được (Bài tập thực hành)',
  subtitle: '24 câu luyện tập 5 mẫu ngữ pháp: ～てしかたがない／しょうがない／たまらない, ～てならない, ～ないではいられない／ずにはいられない, ～ないわけにはいかない, ～ざるを得ない',
  sourcePages: 'Sách tr. 114–115 (PDF tr. 124–125) · Đáp án tr. 224–225',
  sections: [
    {
      id: 'skb-l25-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～てしかたがない・～てしょうがない・～てたまらない」 (Vô cùng ~ / không chịu nổi).',
      focusTag: '① ～てしかたがない・～てしょうがない・～てたまらない',
      questions: [
        {
          id: 'skb-l25-1-1',
          number: 1,
          prompt: 'この{自転車|じてんしゃ}は(___)しょうがない。',
          translationVi: 'Chiếc xe đạp này khó đi kinh khủng.',
          correctKey: 'b',
          grammarPoint: 'Từ biểu thị cảm giác/cảm nhận chủ quan + てしょうがない',
          explanationVi:
            'Trước 「てしょうがない」 dùng tính từ/động từ biểu thị **cảm giác, cảm xúc, sự khó chịu chủ quan** (乗りにくくて - khó đi). 「古くて」 (cũ) là thuộc tính khách quan, còn 「気に入って」 (ưng ý) thường không đi với 「しょうがない」 theo kiểu này.',
          options: [
            { key: 'a', text: '{古|ふる}くて', noteVi: 'Sai sắc thái: Thuộc tính khách quan không đi với 「てしょうがない」.' },
            { key: 'b', text: '{乗|の}りにくくて', noteVi: 'Đúng: Cảm giác bất tiện/khó chịu chủ quan khi sử dụng.' },
            { key: 'c', text: '{気|き}に{入|い}って', noteVi: 'Sai sắc thái: Không tự nhiên khi dùng 「気に入ってしょうがない」.' },
          ],
        },
        {
          id: 'skb-l25-1-2',
          number: 2,
          prompt: '{犬|いぬ}が{飼|か}い{主|ぬし}にそっくりなのが(___)たまらなかった。',
          translationVi: 'Con chó giống hệt chủ nhân của nó làm tôi thấy buồn cười không chịu nổi.',
          correctKey: 'a',
          grammarPoint: 'Tính từ cảm xúc (おかしくて) + たまらない',
          explanationVi:
            '「～てたまらない」 đi với từ chỉ **cảm xúc, cảm giác tự nhiên** (おかしくて - buồn cười). 「珍しくて」 là đánh giá khách quan, còn 「笑って」 là hành động có ý chí nên không đi với 「たまらない」.',
          options: [
            { key: 'a', text: 'おかしくて', noteVi: 'Đúng: Cảm xúc buồn cười mãnh liệt.' },
            { key: 'b', text: '{珍|めずら}しくて', noteVi: 'Sai sắc thái: Không phải cảm xúc mãnh liệt.' },
            { key: 'c', text: '{笑|わら}って', noteVi: 'Sai ngữ pháp: Động từ hành động không đi với 「てたまらない」.' },
          ],
        },
        {
          id: 'skb-l25-1-3',
          number: 3,
          prompt: '{妹|いもうと}はわたしが{持|も}っているバッグが(___)。',
          translationVi: 'Em gái tôi có vẻ rất muốn có cái túi mà tôi đang dùng.',
          correctKey: 'c',
          grammarPoint: 'Chủ ngữ ngôi thứ 3 + ～てしかたがない + ようだ／そうだ',
          explanationVi:
            'Khi nói về cảm xúc/mong muốn của **ngôi thứ 3 (妹)**, ta phải thêm đuôi suy đoán/biểu hiện như 「ようだ」 → 「欲しくてしかたがないようだ」. Không dùng trực tiếp 「欲しくてしかたがない」 hay 「欲しがってしかたがない」.',
          options: [
            { key: 'a', text: '{欲|ほ}しくてしかたがない', noteVi: 'Sai ngôi: Không khẳng định trực tiếp cảm xúc bên trong của ngôi thứ 3.' },
            { key: 'b', text: '{欲|ほ}しがってしかたがない', noteVi: 'Sai: 「欲しがる」 là động từ biểu hiện ra ngoài, không đi với 「てしかたがない」.' },
            { key: 'c', text: '{欲|ほ}しくてしかたがないようだ', noteVi: 'Đúng: Có 「ようだ」 phù hợp với chủ ngữ ngôi thứ 3 (妹).' },
          ],
        },
        {
          id: 'skb-l25-1-4',
          number: 4,
          prompt: '{仕事中|しごとちゅう}だが、{今|いま}やっている{試合|しあい}の(___)しょうがない。',
          translationVi: 'Đang trong giờ làm việc nhưng tôi cứ bồn chồn lo lắng về kết quả trận đấu đang diễn ra không yên được.',
          correctKey: 'b',
          grammarPoint: 'Động từ vô ý chí (気になる - cứ để tâm/bồn chồn) + てしょうがない',
          explanationVi:
            '「気になる」 là động từ vô ý chí (tự nhiên thấy để tâm, lo lắng) nên đi được với 「てしょうがない」 → 「結果が気になってしょうがない」. 「気にする」 là động từ có ý chí nên sai.',
          options: [
            { key: 'a', text: '{結果|けっか}を{気|き}にして', noteVi: 'Sai: 「気にする」 là động từ ý chí, không đi với 「てしょうがない」.' },
            { key: 'b', text: '{結果|けっか}が{気|き}になって', noteVi: 'Đúng: Động từ cảm giác vô ý chí 「気になる」 + てしょうがない.' },
            { key: 'c', text: '{結果|けっか}がわからなくて', noteVi: 'Sai sắc thái: Không diễn tả cảm xúc bồn chồn không yên.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l25-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～てならない」 (Cảm thấy vô cùng ~ một cách tự nhiên, không kiềm chế được).',
      focusTag: '② ～てならない',
      questions: [
        {
          id: 'skb-l25-2-1',
          number: 1,
          prompt: '{一人暮|ひとりぐ}らしを{始|はじ}めて{最初|さいしょ}のころは、(___)ならなかった。',
          translationVi: 'Thời gian đầu mới bắt đầu sống một mình, tôi cảm thấy cô đơn vô cùng.',
          correctKey: 'c',
          grammarPoint: 'Từ chỉ cảm xúc (寂しくて) + ならない',
          explanationVi:
            '「～てならない」 chỉ đi với **từ biểu thị cảm xúc, suy nghĩ tự nhiên dâng trào** (寂しくて - cô đơn). 「お金がかかって」 hay 「時間が足りなくて」 là tình trạng thực tế chứ không phải cảm xúc.',
          options: [
            { key: 'a', text: 'お{金|かね}がかかって', noteVi: 'Sai: Sự việc khách quan, không phải cảm xúc.' },
            { key: 'b', text: '{時間|じかん}が{足|た}りなくて', noteVi: 'Sai: Trạng thái khách quan, không phải cảm xúc.' },
            { key: 'c', text: '{寂|さび}しくて', noteVi: 'Đúng: Cảm xúc tự nhiên dâng trào + てならない.' },
          ],
        },
        {
          id: 'skb-l25-2-2',
          number: 2,
          prompt: '{一人|ひとり}ぼっちで{生|い}きているこの{小説|しょうせつ}の{主人公|しゅじんこう}が(___)ならない。',
          translationVi: 'Tôi thấy nhân vật chính sống cô độc một mình trong cuốn tiểu thuyết này thật đáng thương vô cùng.',
          correctKey: 'c',
          grammarPoint: 'Tính từ cảm xúc chủ quan (かわいそうで) + ならない',
          explanationVi:
            '「かわいそう」 (đáng thương) là tính từ thể hiện **cảm xúc thương cảm** của người nói nên đi được với 「てならない」. 「偉い」 và 「立派」 là từ đánh giá khách quan (hơn nữa sống cô độc một mình không hợp nghĩa với vĩ đại/tài giỏi).',
          options: [
            { key: 'a', text: '{偉|えら}くて', noteVi: 'Sai sắc thái & nghĩa.' },
            { key: 'b', text: '{立派|りっぱ}で', noteVi: 'Sai sắc thái & nghĩa.' },
            { key: 'c', text: 'かわいそうで', noteVi: 'Đúng: Cảm xúc thương cảm tự nhiên + でならない.' },
          ],
        },
        {
          id: 'skb-l25-2-3',
          number: 3,
          prompt: '{今日|きょう}{紹介|しょうかい}された{松本|まつもと}さんにはどこかで{一度|いちど}{会|あ}っているような(___)ならない。',
          translationVi: 'Tôi cứ có cảm giác mãnh liệt rằng hình như mình đã từng gặp anh Matsumoto vừa được giới thiệu hôm nay ở đâu đó rồi.',
          correctKey: 'a',
          grammarPoint: '～ような気がしてならない (cứ có cảm giác như là ~)',
          explanationVi:
            'Cụm cố định rất hay gặp trong JLPT N2: **「～ような気がしてならない」** (cứ có cảm giác như là ~ không thôi).',
          options: [
            { key: 'a', text: '{気|き}がして', noteVi: 'Đúng: Cụm chuẩn 「～ような気がしてならない」.' },
            { key: 'b', text: '{気|き}にして', noteVi: 'Sai kết nối & nghĩa.' },
            { key: 'c', text: '{気|き}になって', noteVi: 'Sai kết nối với 「会っているような」.' },
          ],
        },
        {
          id: 'skb-l25-2-4',
          number: 4,
          prompt: '{母|はは}は{叔父|おじ}のことが{不愉快|ふゆかい}に(___)',
          translationVi: 'Mẹ tôi có vẻ luôn cảm thấy vô cùng khó chịu về chuyện của chú.',
          correctKey: 'b',
          grammarPoint: '思えてならない + ようだ (ngôi thứ 3 + động từ tự phát 思える)',
          explanationVi:
            'Hai điểm ngữ pháp cùng lúc: (1) Với 「てならない」 phải dùng động từ tự phát **思えて** (không dùng động từ ý chí 思って); (2) Chủ ngữ là ngôi thứ 3 (**母**) nên cần thêm **ようだ** → 「思えてならないようだ」.',
          options: [
            { key: 'a', text: '{思|おも}えてならない', noteVi: 'Sai ngôi: Chủ ngữ ngôi thứ 3 (母) cần thêm 「ようだ」.' },
            { key: 'b', text: '{思|おも}えてならないようだ', noteVi: 'Đúng: Dùng 「思えて」 (tự phát) + 「ようだ」 (ngôi thứ 3).' },
            { key: 'c', text: '{思|おも}ってならない', noteVi: 'Sai: Phải dùng 「思えて」 chứ không dùng 「思って」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l25-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ないではいられない・～ずにはいられない」 (Không thể kiềm chế được mà phải ~).',
      focusTag: '③ ～ないではいられない・～ずにはいられない',
      questions: [
        {
          id: 'skb-l25-3-1',
          number: 1,
          prompt: '(___)は{大地震|おおじしん}の{後|あと}の{町|まち}の{変|か}わりようを{見|み}て、{涙|なみだ}を{流|なが}さずにはいられなかった。',
          translationVi: 'Nhìn sự thay đổi của khu phố sau trận động đất lớn, tôi không thể kìm được nước mắt.',
          correctKey: 'a',
          grammarPoint: 'Chủ ngữ ngôi thứ 1 (わたし) + ～ずにはいられない',
          explanationVi:
            'Câu kết thúc khẳng định trực tiếp 「いられなかった」 (không có ようだ／そうだ), diễn tả cảm xúc/hành động tự nhiên bộc phát từ bên trong → chủ ngữ phải là **ngôi thứ 1 (わたし)**. Nếu là ngôi thứ 3 (彼女, うちの母) phải có 「ようだ／そうだ」.',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Đúng: Ngôi thứ 1 phù hợp với câu kết thúc trực tiếp.' },
            { key: 'b', text: '{彼女|かのじょ}', noteVi: 'Sai ngôi: Ngôi thứ 3 cụ thể cần thêm 「そうだ／ようだ」.' },
            { key: 'c', text: 'うちの{母|はは}', noteVi: 'Sai ngôi: Ngôi thứ 3 cụ thể cần thêm 「そうだ／ようだ」.' },
          ],
        },
        {
          id: 'skb-l25-3-2',
          number: 2,
          prompt: 'この{映画|えいが}のラストシーンには、(___)いられなかった。',
          translationVi: 'Trước cảnh kết của bộ phim này, tôi không thể nào không xúc động.',
          correctKey: 'a',
          grammarPoint: 'Vない + ではいられない',
          explanationVi:
            'Cấu trúc chuẩn là **Vない + ではいられない** → 「感動しないではいられなかった」 (không thể không cảm động).',
          options: [
            { key: 'a', text: '{感動|かんどう}しないでは', noteVi: 'Đúng: Vない + ではいられなかった.' },
            { key: 'b', text: '{感動|かんどう}しては', noteVi: 'Sai nghĩa/cấu trúc: 「Vてはいられない」 nghĩa là "không thể cứ mãi ~ được".' },
            { key: 'c', text: '{感動|かんどう}させないでは', noteVi: 'Sai thể: Thể sai khiến làm sai nghĩa ("không thể không làm ai đó cảm động").' },
          ],
        },
        {
          id: 'skb-l25-3-3',
          number: 3,
          prompt: '{小|ちい}さな{子供|こども}たちが{一生懸命|いっしょうけんめい}{踊|おど}っている{姿|すがた}を{見|み}て、(___)いられなかった。',
          translationVi: 'Nhìn dáng vẻ những đứa trẻ nhỏ đang nhảy múa hết sức mình, tôi không thể không mỉm cười.',
          correctKey: 'b',
          grammarPoint: 'Vない (bỏ ない) + ずにはいられない (hành động tự nhiên của bản thân)',
          explanationVi:
            'Bản thân mình tự nhiên mỉm cười là 「笑顔になる」 → bỏ ない thêm ずには thành **「笑顔にならずにはいられなかった」**. Câu a là sai khiến, câu c là bị động nên đều sai.',
          options: [
            { key: 'a', text: '{笑顔|えがお}にさせずには', noteVi: 'Sai thể: Sai khiến (làm cho ai cười).' },
            { key: 'b', text: '{笑顔|えがお}にならずには', noteVi: 'Đúng: Tự nhiên mỉm cười (笑顔になる → 笑顔にならずには).' },
            { key: 'c', text: '{笑顔|えがお}にされずには', noteVi: 'Sai thể: Bị động không tự nhiên.' },
          ],
        },
        {
          id: 'skb-l25-3-4',
          number: 4,
          prompt: '{今日|きょう}は{会議|かいぎ}があるので(___)。',
          translationVi: 'Hôm nay có cuộc họp nên tôi phải đi làm.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～ずにはいられない (cảm xúc tự phát) vs ～なければならない (nghĩa vụ)',
          explanationVi:
            '「～ずにはいられない／～ないではいられない」 chỉ dùng cho **cảm xúc/hành động bộc phát tự nhiên không kìm được**, KHÔNG dùng cho nghĩa vụ công việc như "vì có họp nên phải đi làm". Do đó dùng 「出勤しなければならない」.',
          options: [
            { key: 'a', text: '{出勤|しゅっきん}せずにはいられない', noteVi: 'Sai sắc thái: Đi làm vì có họp là nghĩa vụ, không phải cảm xúc tự phát.' },
            { key: 'b', text: '{出勤|しゅっきん}しないではいられない', noteVi: 'Sai sắc thái: Tương tự a, không dùng cho nghĩa vụ công việc.' },
            { key: 'c', text: '{出勤|しゅっきん}しなければならない', noteVi: 'Đúng: Diễn tả nghĩa vụ công việc thông thường.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l25-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ないわけに（は）いかない」 (Không thể không ~ vì hoàn cảnh/lẽ thường xã hội).',
      focusTag: '④ ～ないわけに（は）いかない',
      questions: [
        {
          id: 'skb-l25-4-1',
          number: 1,
          prompt: '{暑|あつ}くても{服|ふく}を(___)わけにはいかない。',
          translationVi: 'Dù trời có nóng cũng không thể không mặc quần áo được.',
          correctKey: 'b',
          grammarPoint: 'Vない + わけにはいかない (lẽ thường xã hội bắt buộc phải làm)',
          explanationVi:
            'Cấu trúc chuẩn là **Vない + わけにはいかない** = "không thể không ~" → 「服を着ないわけにはいかない」 (không thể không mặc quần áo).',
          options: [
            { key: 'a', text: '{着|き}る', noteVi: 'Sai nghĩa: 「着るわけにはいかない」 = "không thể mặc" (ngược nghĩa).' },
            { key: 'b', text: '{着|き}ない', noteVi: 'Đúng: Vない + わけにはいかない = không thể không mặc.' },
            { key: 'c', text: '{着|き}ず', noteVi: 'Sai kết nối: Không dùng 「Vず」 trước 「わけにはいかない」.' },
          ],
        },
        {
          id: 'skb-l25-4-2',
          number: 2,
          prompt: '{早|はや}く{帰|かえ}りたいのだが、{母|はは}に{頼|たの}まれた{本|ほん}を(___)わけにはいかない。',
          translationVi: 'Tôi muốn về nhà sớm nhưng không thể không mua cuốn sách mẹ nhờ rồi mới về được.',
          correctKey: 'a',
          grammarPoint: 'Vて帰らない + わけにはいかない',
          explanationVi:
            'Nghĩa là "không thể không mua sách mang về" → chia động từ cuối cùng sang thể ない: **「買って帰らないわけにはいかない」**. Câu b (買って帰る) thành "không thể mua về" (ngược nghĩa), câu c (買わないで帰らない) thành phủ định kép sai nghĩa.',
          options: [
            { key: 'a', text: '{買|か}って{帰|かえ}らない', noteVi: 'Đúng: "Không thể không mua mang về".' },
            { key: 'b', text: '{買|か}って{帰|かえ}る', noteVi: 'Sai nghĩa: "không thể mua mang về" (ngược nghĩa).' },
            { key: 'c', text: '{買|か}わないで{帰|かえ}らない', noteVi: 'Sai nghĩa: Phủ định kép gây rối và sai ý.' },
          ],
        },
        {
          id: 'skb-l25-4-3',
          number: 3,
          prompt: 'せっかくわたしのために{作|つく}ってくれた{料理|りょうり}だから、(___)。',
          translationVi: 'Vì là món ăn người ta đã cất công nấu cho mình, nên không thể nào lại hoàn toàn không ăn chút nào được.',
          correctKey: 'c',
          grammarPoint: '全くVない + わけにはいかない (vì phép lịch sự/tình nghĩa)',
          explanationVi:
            'Vì người ta đã cất công (せっかく) nấu cho mình nên phép lịch sự không cho phép "hoàn toàn không ăn" → 「全く食べないわけにはいかない」. Câu a và b đều mang nghĩa "không thể ăn", ngược hoàn toàn với 「せっかく」.',
          options: [
            { key: 'a', text: 'どうしても{食|た}べるわけにはいかない', noteVi: 'Sai nghĩa: "nhất quyết không thể ăn" (ngược với せっかく).' },
            { key: 'b', text: 'あまりたくさん{食|た}べるわけにはいかない', noteVi: 'Sai nghĩa: "không thể ăn quá nhiều" không khớp với 「せっかく」.' },
            { key: 'c', text: '{全|まった}く{食|た}べないわけにはいかない', noteVi: 'Đúng: "Không thể hoàn toàn không ăn được".' },
          ],
        },
      ],
    },
    {
      id: 'skb-l25-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ざるを得ない」 (Đành phải ~ / Bất đắc dĩ phải ~ dù không muốn).',
      focusTag: '⑤ ～ざるを得ない',
      questions: [
        {
          id: 'skb-l25-5-1',
          number: 1,
          prompt: 'この{映画監督|えいがかんとく}は{問題発言|もんだいはつげん}が{多|おお}いことで{有名|ゆうめい}だが、その{才能|さいのう}は(___)ざるを{得|え}ない。',
          translationVi: 'Vị đạo diễn phim này nổi tiếng vì hay có những phát ngôn gây tranh cãi, nhưng tài năng của ông ấy thì đành phải công nhận.',
          correctKey: 'b',
          grammarPoint: 'Vない (bỏ ない) + ざるを得ない',
          explanationVi:
            'Cách chia: **động từ thể ない bỏ ない + ざるを得ない**. 「認める」 → 「認めない」 → **「認めざるを得ない」**.',
          options: [
            { key: 'a', text: '{認|みと}める', noteVi: 'Sai chia thể: Không dùng thể từ điển trước 「ざるを得ない」.' },
            { key: 'b', text: '{認|みと}め', noteVi: 'Đúng: Thể ない bỏ ない (認め) + ざるを得ない.' },
            { key: 'c', text: '{認|みと}めない', noteVi: 'Sai chia thể: Phải bỏ 「ない」 trước khi ghép 「ざるを得ない」.' },
          ],
        },
        {
          id: 'skb-l25-5-2',
          number: 2,
          prompt: '{平日|へいじつ}しか{病院|びょういん}の{予約|よやく}がとれなかったので、{仕事|しごと}を(___)を{得|え}なかった。',
          translationVi: 'Vì chỉ đặt được lịch khám bệnh vào ngày thường nên tôi đành phải nghỉ làm.',
          correctKey: 'c',
          grammarPoint: '休む → 休まざるを得なかった',
          explanationVi:
            'Chỉ có thể đi khám vào ngày thường nên bất đắc dĩ phải **nghỉ làm** (休む → 休まざるを得なかった). Câu a (せざる = đành phải làm) và b (させざる = đành phải bắt làm) đều sai nghĩa.',
          options: [
            { key: 'a', text: 'せざる', noteVi: 'Sai nghĩa: "đành phải làm việc" mâu thuẫn với việc đi khám bệnh.' },
            { key: 'b', text: 'させざる', noteVi: 'Sai nghĩa: Thể sai khiến không hợp.' },
            { key: 'c', text: '{休|やす}まざる', noteVi: 'Đúng: 休む → 休まざるを得なかった = đành phải nghỉ làm.' },
          ],
        },
        {
          id: 'skb-l25-5-3',
          number: 3,
          prompt: '{地球上|ちきゅうじょう}から{戦争|せんそう}を(___)。',
          translationVi: 'Chúng ta phải xóa bỏ chiến tranh khỏi trái đất này.',
          correctKey: 'a',
          grammarPoint: 'Không dùng ～ざるを得ない / ～ないわけにはいかない cho khẩu hiệu đạo đức lý tưởng',
          explanationVi:
            'Cả 「ざるを得ない」 (không muốn nhưng bất đắc dĩ phải làm) và 「ないわけにはいかない」 (lẽ thường/tình nghĩa ép buộc) đều mang sắc thái miễn cưỡng. Xóa bỏ chiến tranh là lý tưởng tích cực cần thực hiện → dùng 「なくさなければならない」.',
          options: [
            { key: 'a', text: 'なくさなければならない', noteVi: 'Đúng: Thể hiện nghĩa vụ/mục tiêu tích cực "phải xóa bỏ".' },
            { key: 'b', text: 'なくさざるを{得|え}ない', noteVi: 'Sai sắc thái: Nghe như "không muốn xóa bỏ chiến tranh nhưng bất đắc dĩ phải xóa".' },
            { key: 'c', text: 'なくさないわけにはいかない', noteVi: 'Sai sắc thái: Mang sắc thái miễn cưỡng vì hoàn cảnh, không hợp.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l25-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp Bài 25.',
      focusTag: 'Tổng hợp Bài 25 (1~5)',
      questions: [
        {
          id: 'skb-l25-6-1',
          number: 1,
          prompt: 'この{文章|ぶんしょう}はだれかの{文章|ぶんしょう}をまねしたように(___)。',
          translationVi: 'Tôi cứ cảm thấy bài văn này hình như là bắt chước bài văn của ai đó vậy.',
          correctKey: 'c',
          grammarPoint: '～ように思えてならない (cứ cảm thấy như là ~)',
          explanationVi:
            'Động từ tự phát 「思える」 kết hợp với 「てならない」 tạo thành **「思えてならない」** (cứ cảm thấy mãnh liệt như thế). 「思えてたまらない」 không tự nhiên, còn 「思えないわけにはいかない」 sai ngữ pháp (phải là động từ ý chí).',
          options: [
            { key: 'a', text: '{思|おも}えないわけにはいかない', noteVi: 'Sai: 「わけにはいかない」 đi với động từ ý chí, không đi với 「思える」.' },
            { key: 'b', text: '{思|おも}えてたまらない', noteVi: 'Sai kết hợp: Với 「思える」 dùng chuẩn là 「思えてならない」.' },
            { key: 'c', text: '{思|おも}えてならない', noteVi: 'Đúng: Cách kết hợp tự nhiên nhất để nói "cứ cảm thấy như là ~".' },
          ],
        },
        {
          id: 'skb-l25-6-2',
          number: 2,
          prompt: 'このホールは{冷房|れいぼう}が{効|き}きすぎていて、(___)。',
          translationVi: 'Hội trường này bật điều hòa lạnh quá mức, tôi thấy lạnh kinh khủng.',
          correctKey: 'a',
          grammarPoint: 'Tính từ cảm giác (寒くて) + ならない',
          explanationVi:
            'Cảm giác lạnh buốt tự nhiên dâng lên → dùng 「寒くてならない」. 「ないではいられない」 và 「ざるを得ない」 không dùng với trạng thái lạnh tự nhiên 「寒くなる」.',
          options: [
            { key: 'a', text: '{寒|さむ}くてならない', noteVi: 'Đúng: Cảm giác lạnh vô cùng.' },
            { key: 'b', text: '{寒|さむ}くならないではいられない', noteVi: 'Sai cách dùng: Không dùng cho cảm giác vật lý do điều hòa.' },
            { key: 'c', text: '{寒|さむ}くならざるを{得|え}ない', noteVi: 'Sai: 「ざるを得ない」 chỉ đi với động từ có chủ ý.' },
          ],
        },
        {
          id: 'skb-l25-6-3',
          number: 3,
          prompt: 'わたしは{飛行機|ひこうき}が{怖|こわ}い。{乗|の}るときにはいつも「どうか{落|お}ちませんように」と(___)。',
          translationVi: 'Tôi rất sợ máy bay. Mỗi khi lên máy bay lúc nào tôi cũng không thể không cầu nguyện rằng "cầu trời đừng rơi".',
          correctKey: 'b',
          grammarPoint: 'Hành động tự nhiên không kìm được (祈る) + ずにはいられない',
          explanationVi:
            'Vì sợ nên tự nhiên không kìm được mà cứ phải cầu nguyện → dùng 「祈らずにはいられない」. 「祈ってならない」 sai vì 「祈る」 là động từ hành động chứ không phải cảm xúc; 「祈らざるを得ない」 mang sắc thái hoàn cảnh bắt buộc miễn cưỡng, không hợp bằng.',
          options: [
            { key: 'a', text: '{祈|いの}ってならない', noteVi: 'Sai: 「てならない」 không đi với động từ hành động 「祈る」.' },
            { key: 'b', text: '{祈|いの}らずにはいられない', noteVi: 'Đúng: Cảm xúc sợ hãi thôi thúc tự nhiên phải cầu nguyện.' },
            { key: 'c', text: '{祈|いの}らざるを{得|え}ない', noteVi: 'Sai sắc thái: Không hợp với hành động bộc phát theo tâm lý.' },
          ],
        },
        {
          id: 'skb-l25-6-4',
          number: 4,
          prompt: '{電車|でんしゃ}の{中|なか}で、{前|まえ}に{座|すわ}っていた{人|ひと}がいねむりをしていて{席|せき}から{落|お}ちた。おかしくて、(___)。',
          translationVi: 'Trên tàu điện, người ngồi đối diện ngủ gật rồi ngã nhào khỏi ghế. Buồn cười quá, tôi không nhịn cười nổi.',
          correctKey: 'b',
          grammarPoint: '～ないではいられなかった (không thể kìm được mà bật cười)',
          explanationVi:
            'Buồn cười đến mức không thể kìm nén được mà bật cười → 「笑わないではいられなかった」. 「笑わないわけにはいかなかった」 (vì phép lịch sự phải cười) và 「笑わざるを得なかった」 (bất đắc dĩ phải cười) đều sai sắc thái.',
          options: [
            { key: 'a', text: '{笑|わら}わないわけにはいかなかった', noteVi: 'Sai sắc thái: Không phải vì lễ nghĩa hay bổn phận mà cười.' },
            { key: 'b', text: '{笑|わら}わないではいられなかった', noteVi: 'Đúng: Cảm xúc buồn cười tự nhiên bộc phát không kìm được.' },
            { key: 'c', text: '{笑|わら}わざるを{得|え}なかった', noteVi: 'Sai sắc thái: Quá cứng và mang nghĩa miễn cưỡng.' },
          ],
        },
        {
          id: 'skb-l25-6-5',
          number: 5,
          prompt: '{国|くに}の{母|はは}が{懐|なつ}かしい。(___)。',
          translationVi: 'Tôi nhớ mẹ ở quê hương quá. Tôi muốn gặp mẹ vô cùng.',
          correctKey: 'a',
          grammarPoint: 'Vたくてたまらない (mong muốn mãnh liệt không chịu nổi)',
          explanationVi:
            'Diễn tả nỗi nhớ nhung và mong muốn gặp mẹ mãnh liệt → 「会いたくてたまらない」. 「会わないわけにはいかない」 và 「会わざるを得ない」 đều mang nghĩa miễn cưỡng "không muốn nhưng phải gặp".',
          options: [
            { key: 'a', text: '{会|あ}いたくてたまらない', noteVi: 'Đúng: Mong muốn gặp mãnh liệt.' },
            { key: 'b', text: '{会|あ}わないわけにはいかない', noteVi: 'Sai sắc thái: Nghĩa là "không muốn nhưng vì nghĩa vụ phải gặp".' },
            { key: 'c', text: '{会|あ}わざるを{得|え}ない', noteVi: 'Sai sắc thái: Nghĩa là "bất đắc dĩ phải gặp".' },
          ],
        },
        {
          id: 'skb-l25-6-6',
          number: 6,
          prompt: '{外国旅行|がいこくりょこう}の{時|とき}はパスポートを(___)。',
          translationVi: 'Khi đi du lịch nước ngoài thì phải mang theo hộ chiếu.',
          correctKey: 'c',
          grammarPoint: 'Quy định bắt buộc khách quan → ～なければならない',
          explanationVi:
            'Mang hộ chiếu khi đi nước ngoài là **quy định bắt buộc đương nhiên**, nên dùng 「持っていかなければならない」. Câu a (持っていくわけにはいかない = không thể mang đi) ngược nghĩa, câu b (持っていかないではいられない = không kìm được mà mang đi) sai hoàn toàn sắc thái.',
          options: [
            { key: 'a', text: '{持|も}っていくわけにはいかない', noteVi: 'Sai nghĩa: "không thể mang hộ chiếu đi" (ngược nghĩa).' },
            { key: 'b', text: '{持|も}っていかないではいられない', noteVi: 'Sai sắc thái: Không phải cảm xúc tự phát không kìm được.' },
            { key: 'c', text: '{持|も}っていかなければならない', noteVi: 'Đúng: Quy định bắt buộc khi xuất ngoại.' },
          ],
        },
      ],
    },
  ],
};
