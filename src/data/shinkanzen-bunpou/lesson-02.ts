import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson02: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-02',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}2{課|か} ～している（{進行中|しんこうちゅう}） — {練習|れんしゅう}',
  titleVi: 'Bài 2: Đang tiến hành ~ (Bài tập thực hành)',
  subtitle: '26 câu luyện tập 6 mẫu ngữ pháp cốt lõi: ～最中に, ～うちに, ～ばかりだ／～一方だ, ～（よ）うとしている, ～つつある, ～つつ',
  sourcePages: 'Sách tr. 14–15 (PDF tr. 24–25) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l02-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～最中（さいちゅう）に」 (Đúng lúc đang làm ~ thì bất ngờ có chuyện xen vào).',
      focusTag: '① ～最中（に）',
      questions: [
        {
          id: 'skb-l02-1-1',
          number: 1,
          prompt: '{弟|おとうと}のことを{家族|かぞく}で(___){最中|さいちゅう}に、{本人|ほんにん}が{帰|かえ}ってきた。',
          translationVi: 'Đúng lúc cả nhà đang nói chuyện về em trai thì chính chủ lại về tới nhà.',
          correctKey: 'b',
          grammarPoint: 'Vている + 最中に',
          explanationVi:
            'Cấu trúc của 「～最中に」 đi với động từ phải ở dạng **Vている** (đang diễn ra) hoặc danh từ hành động + の (Nの最中に). Không dùng Vる (話す) hay Vて (話して).',
          options: [
            { key: 'a', text: '{話|はな}す', noteVi: 'Sai chia thể: Động từ trước 最中に phải ở dạng Vている.' },
            { key: 'b', text: '{話|はな}している', noteVi: 'Đúng: Vている + 最中に (đúng lúc đang nói chuyện).' },
            { key: 'c', text: '{話|はな}して', noteVi: 'Sai chia thể: Không dùng thể て trước 最中に.' },
          ],
        },
        {
          id: 'skb-l02-1-2',
          number: 2,
          prompt: '(___){最中|さいちゅう}に、{何度|なんど}も{電話|でんわ}がかかってきた。',
          translationVi: 'Đúng lúc đang tra cứu tài liệu thì có điện thoại gọi tới hết lần này đến lần khác.',
          correctKey: 'b',
          grammarPoint: 'Hành động nhất thời/tập trung vs trạng thái kéo dài lâu năm',
          explanationVi:
            '「～最中に」 chỉ dùng cho **hành động đang diễn ra trong một khoảng thời gian ngắn/nhất định** (như 調べものをしている — đang tra cứu), KHÔNG dùng cho trạng thái kéo dài suốt thời gian dài như du học 1 năm (1年間留学している) hay đang đi làm công ty (会社に勤めている).',
          options: [
            { key: 'a', text: '{日本|にほん}に1{年間|ねんかん}{留学|りゅうがく}している', noteVi: 'Sai: Khoảng thời gian dài 1 năm, không phải hành động tập trung ngắn hạn.' },
            { key: 'b', text: '{調|しら}べものをしている', noteVi: 'Đúng: Hành động đang tập trung thực hiện thì bị điện thoại làm phiền.' },
            { key: 'c', text: '{会社|かいしゃ}に{勤|つと}めている', noteVi: 'Sai: Trạng thái làm việc lâu dài, không dùng 最中に.' },
          ],
        },
        {
          id: 'skb-l02-1-3',
          number: 3,
          prompt: '(___){最中|さいちゅう}に、{水道|すいどう}が{止|と}まってしまった。',
          translationVi: 'Đúng lúc đang giặt đồ thì nước máy lại bị cúp mất.',
          correctKey: 'a',
          grammarPoint: 'Nの最中に (sự cố bất ngờ cản trở hành động đang làm)',
          explanationVi:
            '「～最中に」 diễn tả một sự việc bất ngờ xảy ra **gây cản trở/gián đoạn** hành động đang làm. Nước bị cúp (水道が止まった) ảnh hưởng trực tiếp đến việc giặt giũ (洗濯の最中に), còn mua sắm (買い物) hay đi công tác (出張) không liên quan trực tiếp đến việc cúp nước.',
          options: [
            { key: 'a', text: '{洗濯|せんたく}の', noteVi: 'Đúng: Giặt đồ thì bị cúp nước — cản trở trực tiếp.' },
            { key: 'b', text: '{買|か}い{物|もの}の', noteVi: 'Sai logic: Đang đi mua sắm không liên quan tới việc cúp nước ở nhà.' },
            { key: 'c', text: '{出張|しゅっちょう}の', noteVi: 'Sai: Chuyến công tác kéo dài và không gắn trực tiếp với sự cố cúp nước.' },
          ],
        },
        {
          id: 'skb-l02-1-4',
          number: 4,
          prompt: 'ホームパーティーの{準備|じゅんび}をしている{最中|さいちゅう}に、(___)。',
          translationVi: 'Đúng lúc đang chuẩn bị cho bữa tiệc tại nhà thì động đất xảy ra.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～最中に là sự việc bất ngờ/xen ngang',
          explanationVi:
            'Vế sau của 「～最中に」 phải là một **sự kiện đột ngột xen vào** (thường mang tính cản trở hoặc ngoài dự kiến như 地震があった — xảy ra động đất). Không dùng để mô tả cảm nhận (とても楽しかった) hay một việc bình thường nằm trong kế hoạch chuẩn bị (デザートも作った).',
          options: [
            { key: 'a', text: '{地震|じしん}があった', noteVi: 'Đúng: Sự việc bất ngờ xảy ra giữa lúc đang chuẩn bị.' },
            { key: 'b', text: 'とても{楽|たの}しかった', noteVi: 'Sai: Chỉ cảm xúc, không phải sự kiện xen ngang.' },
            { key: 'c', text: 'デザートも{作|つく}った', noteVi: 'Sai: Việc bình thường trong quá trình chuẩn bị, không có tính bất ngờ.' },
          ],
        },
        {
          id: 'skb-l02-1-5',
          number: 5,
          prompt: '{面接|めんせつ}を{受|う}けている{最中|さいちゅう}に、(___)。',
          translationVi: 'Đúng lúc đang trả lời phỏng vấn thì điện thoại di động lại đổ chuông mất.',
          correctKey: 'c',
          grammarPoint: 'Sự cố ngoài ý muốn / gây phiền toái ở vế sau ～最中に',
          explanationVi:
            '「～最中に」 thường đi với **sự cố gây cản trở, rắc rối hoặc ngoài ý muốn** (携帯電話が鳴ってしまった — lỡ để điện thoại đổ chuông). Câu a (tự tin) là cảm xúc bên trong, câu b (được người phỏng vấn khen) là diễn biến tự nhiên trong buổi phỏng vấn chứ không phải sự việc xen ngang.',
          options: [
            { key: 'a', text: 'とても{自信|じしん}を{持|も}った', noteVi: 'Sai: Diễn biến tâm lý, không phải sự cố xen ngang.' },
            { key: 'b', text: '{面接官|めんせつかん}に{褒|ほ}められた', noteVi: 'Sai: Hoạt động thông thường trong buổi phỏng vấn.' },
            { key: 'c', text: '{携帯電話|けいたいでんわ}が{鳴|な}ってしまった', noteVi: 'Đúng: Sự cố ngoài ý muốn làm gián đoạn buổi phỏng vấn.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l02-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～うちに」 (Nhân lúc còn ~ / Trong lúc đang ~ thì tự nhiên thay đổi).',
      focusTag: '② ～うちに',
      questions: [
        {
          id: 'skb-l02-2-1',
          number: 1,
          prompt: 'アイスクリームが(___)うちに{食|た}べなければ……。',
          translationVi: 'Phải ăn kem nhân lúc nó chưa bị tan chảy mất thôi……',
          correctKey: 'c',
          grammarPoint: 'Vない + うちに (tranh thủ lúc chưa ~)',
          explanationVi:
            'Mẫu 「Vない + うちに」 mang nghĩa **"nhân lúc chưa ~ / trước khi ~"** (tranh thủ làm việc gì trước khi trạng thái thay đổi theo hướng bất lợi). Kem phải ăn lúc chưa tan: 「溶けないうちに」.',
          options: [
            { key: 'a', text: '{溶|と}ける', noteVi: 'Sai nghĩa: Nếu dùng Vる thì thành "trong lúc tan".' },
            { key: 'b', text: '{溶|と}けている', noteVi: 'Sai nghĩa: "trong lúc đang tan".' },
            { key: 'c', text: '{溶|と}けない', noteVi: 'Đúng: 「溶けないうちに」 = nhân lúc chưa tan.' },
          ],
        },
        {
          id: 'skb-l02-2-2',
          number: 2,
          prompt: '{山道|やまみち}を(___)うちに{汗|あせ}が{出|で}てきた。',
          translationVi: 'Trong lúc đang đi bộ trên đường núi thì mồ hôi đã túa ra.',
          correctKey: 'c',
          grammarPoint: 'Vている + うちに (trong lúc đang làm A thì tự nhiên xuất hiện biến đổi B)',
          explanationVi:
            'Trước 「うちに」 **không dùng thì quá khứ (Vた / Vていた)** mà luôn dùng dạng không quá khứ (Vている / Vる / Vない). Vì vậy 「歩いているうちに」 là cách kết nối duy nhất đúng.',
          options: [
            { key: 'a', text: '{歩|ある}いていた', noteVi: 'Sai ngữ pháp: Không dùng thì quá khứ trước うちに.' },
            { key: 'b', text: '{歩|ある}いた', noteVi: 'Sai ngữ pháp: Không dùng Vた trước うちに.' },
            { key: 'c', text: '{歩|ある}いている', noteVi: 'Đúng: Vている + うちに (trong lúc đang đi bộ).' },
          ],
        },
        {
          id: 'skb-l02-2-3',
          number: 3,
          prompt: '(___)うちに{欲|ほ}しい{物|もの}を{買|か}っておこう。',
          translationVi: 'Nhân lúc còn đang có tiền, hãy mua sẵn món đồ mình muốn đi thôi.',
          correctKey: 'a',
          grammarPoint: 'Động từ trạng thái (Vる) + うちに (nhân lúc trạng thái còn duy trì)',
          explanationVi:
            '「～うちに」 đi với **từ biểu thị trạng thái kéo dài** (như お金がある — đang có tiền) để nói "tranh thủ lúc trạng thái đó chưa biến mất". 「給料をもらう」 là hành động nhất thời, còn 「お金が残る」 cũng là biến đổi chứ không phải trạng thái sẵn có như 「ある」.',
          options: [
            { key: 'a', text: 'お{金|かね}がある', noteVi: 'Đúng: Trạng thái còn đang có tiền + うちに.' },
            { key: 'b', text: '{給料|きゅうりょう}をもらう', noteVi: 'Sai: Động từ hành động khoảnh khắc, không phải trạng thái.' },
            { key: 'c', text: 'お{金|かね}が{残|のこ}る', noteVi: 'Sai: Muốn dùng phải là trạng thái 「残っているうちに」.' },
          ],
        },
        {
          id: 'skb-l02-2-4',
          number: 4,
          prompt: 'この{料理|りょうり}、{熱|あつ}いうちに(___)。',
          translationVi: 'Món ăn này, xin mời anh/chị dùng ngay khi còn nóng nhé.',
          correctKey: 'b',
          grammarPoint: 'Tính từ + うちに + hành động có chủ ý (khuyên/mời làm ngay)',
          explanationVi:
            'Với nghĩa **"nhân lúc trạng thái tốt vẫn còn (熱いうちに)"**, vế sau phải là một **hành động có chủ ý** (như mời ăn: 召し上がってください). Câu a và c chỉ nêu đặc điểm/trạng thái chứ không phải hành động tranh thủ làm.',
          options: [
            { key: 'a', text: 'おいしいですよ', noteVi: 'Sai: Chỉ tính chất, không phải hành động tranh thủ làm.' },
            { key: 'b', text: '{召|め}し{上|あ}がってください', noteVi: 'Đúng: Lời mời ăn ngay khi món còn nóng.' },
            { key: 'c', text: 'いい{香|かお}りがします', noteVi: 'Sai: Chỉ trạng thái mùi hương.' },
          ],
        },
        {
          id: 'skb-l02-2-5',
          number: 5,
          prompt: 'わたしはサッカーのルールがよくわからなかったんですが、テレビで{試合|しあい}を{見|み}ているうちに(___)。',
          translationVi: 'Tôi vốn không hiểu rõ luật bóng đá lắm, nhưng trong lúc xem các trận đấu trên tivi thì dần dần đã hiểu ra.',
          correctKey: 'c',
          grammarPoint: 'Vているうちに + biến đổi tự nhiên (わかってきました)',
          explanationVi:
            'Khi dùng 「Vているうちに」 với nghĩa **"trong quá trình làm A thì tự nhiên xảy ra sự biến đổi B"**, vế sau phải là **động từ biểu thị sự thay đổi tự nhiên** (như わかってきました — đã dần hiểu ra). Câu a và b chỉ nêu cảm tưởng, không thể hiện quá trình chuyển biến.',
          options: [
            { key: 'a', text: 'とても{楽|たの}しかったです', noteVi: 'Sai: Chỉ cảm xúc, không phải sự biến đổi.' },
            { key: 'b', text: 'おもしろいと{思|おも}いました', noteVi: 'Sai: Chỉ suy nghĩ/cảm nhận, không đối lập với vế "không hiểu luật".' },
            { key: 'c', text: 'わかってきました', noteVi: 'Đúng: Biến đổi dần từ không hiểu → dần hiểu ra.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l02-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～ばかりだ・～一方（いっぽう）だ」 (Càng ngày càng ~ theo một chiều hướng).',
      focusTag: '③ ～ばかりだ・～一方だ',
      questions: [
        {
          id: 'skb-l02-3-1',
          number: 1,
          prompt: '{交通費|こうつうひ}は(___){一方|いっぽう}だ。',
          translationVi: 'Chi phí đi lại thì càng ngày càng tăng giá.',
          correctKey: 'a',
          grammarPoint: 'Vる (thể từ điển) + 一方だ／ばかりだ',
          explanationVi:
            'Cả 「～一方だ」 và 「～ばかりだ」 đều kết nối với **động từ thể từ điển (Vる)** biểu thị sự biến đổi. Không dùng Vている hay Vた.',
          options: [
            { key: 'a', text: '{値上|ねあ}がりする', noteVi: 'Đúng: Động từ biến đổi ở thể từ điển (Vる) + 一方だ.' },
            { key: 'b', text: '{値上|ねあ}がりしている', noteVi: 'Sai chia thể: Không dùng Vている trước 一方だ.' },
            { key: 'c', text: '{値上|ねあ}がりした', noteVi: 'Sai chia thể: Không dùng Vた trước 一方だ.' },
          ],
        },
        {
          id: 'skb-l02-3-2',
          number: 2,
          prompt: 'これからは(___){一方|いっぽう}だから、{風邪|かぜ}を{引|ひ}かないようにね。',
          translationVi: 'Từ giờ trở đi trời sẽ chỉ càng ngày càng lạnh hơn thôi, nên đừng để bị cảm nhé.',
          correctKey: 'b',
          grammarPoint: 'Động từ biến đổi (寒くなる) + 一方だ',
          explanationVi:
            'Trước 「～一方だ」 bắt buộc là **động từ chỉ sự biến đổi** (như 寒くなる — trở nên lạnh). Không kết nối trực tiếp với tính từ (寒い) hay danh từ (寒さの).',
          options: [
            { key: 'a', text: '{寒|さむ}い', noteVi: 'Sai cấu trúc: Tính từ い không đi trực tiếp với 一方だ.' },
            { key: 'b', text: '{寒|さむ}くなる', noteVi: 'Đúng: Động từ biến đổi (Aくなる) + 一方だ.' },
            { key: 'c', text: '{寒|さむ}さの', noteVi: 'Sai cấu trúc: Không đi với Nの.' },
          ],
        },
        {
          id: 'skb-l02-3-3',
          number: 3,
          prompt: '{祖父|そふ}は{今年|ことし}80{歳|さい}。{病気|びょうき}をしてから、{体力|たいりょく}が(___)ばかりです。',
          translationVi: 'Ông tôi năm nay 80 tuổi rồi. Từ sau khi bị ốm, thể lực cứ ngày càng suy giảm dần.',
          correctKey: 'c',
          grammarPoint: '～ばかりだ thường dùng cho biến đổi theo chiều hướng xấu đi',
          explanationVi:
            '「～ばかりだ」 đi với động từ chỉ sự biến đổi và **đặc biệt hay dùng cho chiều hướng tiêu cực/xấu đi** (体力がなくなる — mất dần thể lực). 「ある」 không phải động từ biến đổi, còn 「つく」 (tăng thể lực) không hợp ngữ cảnh sau khi ốm ở tuổi 80 và không hợp sắc thái tiêu cực của 「ばかりだ」.',
          options: [
            { key: 'a', text: 'ある', noteVi: 'Sai: Động từ trạng thái, không phải động từ biến đổi.' },
            { key: 'b', text: 'つく', noteVi: 'Sai ngữ cảnh và sắc thái: 「ばかりだ」 ít dùng cho biến đổi tích cực.' },
            { key: 'c', text: 'なくなる', noteVi: 'Đúng: Động từ biến đổi theo chiều hướng xấu đi + ばかりです.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l02-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～（よ）うとしている」 (Sắp sửa ~ / Đang ở ngay trước khoảnh khắc xảy ra biến đổi).',
      focusTag: '④ ～（よ）うとしている',
      questions: [
        {
          id: 'skb-l02-4-1',
          number: 1,
          prompt: 'わたしが{牛小屋|うしごや}に{入|はい}ったとき、{牛|うし}の{赤|あか}ちゃんが(___)としていた。',
          translationVi: 'Khi tôi bước vào chuồng bò, con bê con đang sắp sửa chào đời.',
          correctKey: 'c',
          grammarPoint: 'V（よ）う + としている (thể ý chí của động từ khoảnh khắc)',
          explanationVi:
            'Cấu trúc chuẩn là **V(よ)う + としている** (dùng thể ý chí của động từ biểu thị biến đổi tức thời: 生まれる → 生まれよう). Không dùng Vる (生まれる) hay Vそう (生まれそう).',
          options: [
            { key: 'a', text: '{生|う}まれる', noteVi: 'Sai chia thể: Phải chia sang thể ý chí (生まれよう).' },
            { key: 'b', text: '{生|う}まれそう', noteVi: 'Sai chia thể: Không dùng ようたい (そう) trước としている.' },
            { key: 'c', text: '{生|う}まれよう', noteVi: 'Đúng: 「生まれようとしていた」 = đang sắp sửa ra đời.' },
          ],
        },
        {
          id: 'skb-l02-4-2',
          number: 2,
          prompt: '(___)としています。',
          translationVi: 'Mùa hè chẳng mấy chốc nữa là sắp kết thúc rồi.',
          correctKey: 'a',
          grammarPoint: 'Động từ khoảnh khắc (終わる) + （よ）うとしている',
          explanationVi:
            '「～（よ）うとしている」 với nghĩa "sắp sửa xảy ra biến đổi" chỉ đi với **động từ khoảnh khắc / mốc hoàn tất** (như 終わる, 始まる, 完成する) kết hợp với từ chỉ thời điểm ngay trước mắt (間もなく). 「雨が降る」 hay 「寒くなる」 ở câu b, c không phải mốc khoảnh khắc ngay trước mắt kiểu dự báo thời tiết/mùa trong văn phong này.',
          options: [
            { key: 'a', text: '{間|ま}もなく{夏|なつ}が{終|お}わろう', noteVi: 'Đúng: Mốc kết thúc mùa hè sắp diễn ra (終わる là động từ khoảnh khắc).' },
            { key: 'b', text: '{今日|きょう}は{雨|あめ}が{降|ふ}ろう', noteVi: 'Sai: Dự đoán thời tiết trong ngày không dùng 「～うとしている」.' },
            { key: 'c', text: '{今年|ことし}の{冬|ふゆ}は{寒|さむ}くなろう', noteVi: 'Sai: Quá trình biến đổi dài của mùa đông, không phải khoảnh khắc sắp xảy ra.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l02-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～つつある」 (Đang dần ~ / Sự biến đổi đang trong quá trình tiến triển — văn phong trang trọng).',
      focusTag: '⑤ ～つつある',
      questions: [
        {
          id: 'skb-l02-5-1',
          number: 1,
          prompt: '{就職|しゅうしょく}して3か{月|げつ}。{仕事|しごと}にも(___)つつある。',
          translationVi: 'Đã đi làm được 3 tháng. Tôi cũng đang dần quen với công việc rồi.',
          correctKey: 'a',
          grammarPoint: 'Vます (bỏ ます) + つつある',
          explanationVi:
            '「～つつある」 kết nối với **Vます (bỏ ます)** của động từ chỉ sự biến đổi (慣れる → 慣れつつある). Không dùng dạng ている (慣れてい) hay cụm dài dòng lặp nghĩa biến đổi (慣れるようになり).',
          options: [
            { key: 'a', text: '{慣|な}れ', noteVi: 'Đúng: Vます (bỏ ます) + つつある (đang dần quen).' },
            { key: 'b', text: '{慣|な}れてい', noteVi: 'Sai: Bản thân つつある đã mang nghĩa đang tiến triển, không ghép với てい.' },
            { key: 'c', text: '{慣|な}れるようになり', noteVi: 'Sai/dư thừa: 慣れる đã là động từ biến đổi, không cần ようになる.' },
          ],
        },
        {
          id: 'skb-l02-5-2',
          number: 2,
          prompt: '【{手紙|てがみ}】わたしは(___)つつありますので、どうぞご{安心|あんしん}ください。',
          translationVi: '[Thư] Tôi đang dần hồi phục lại thể lực rồi nên xin anh/chị cứ yên tâm.',
          correctKey: 'b',
          grammarPoint: '～つつある chỉ đi với động từ biểu thị sự biến đổi',
          explanationVi:
            'Trước 「～つつある」 phải là **động từ biểu thị sự biến đổi** (như 体力を取り戻す — lấy lại/hồi phục thể lực). Không dùng cho hành động thông thường có chủ ý như đi tìm việc (就職活動をする) hay ăn đồ bổ (食べる).',
          options: [
            { key: 'a', text: '{就職活動|しゅうしょくかつどう}をし', noteVi: 'Sai: Hành động thường ngày, không phải động từ biến đổi.' },
            { key: 'b', text: '{体力|たいりょく}を{取|と}り{戻|もど}し', noteVi: 'Đúng: Động từ biến đổi (hồi phục thể lực) + つつあります.' },
            { key: 'c', text: '{栄養|えいよう}のあるものを{食|た}べ', noteVi: 'Sai: Hành động ăn uống bình thường, không dùng つつある.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l02-s6',
      code: '6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～つつ」 (Vừa ~ vừa ~ — văn phong trang trọng hơn ながら).',
      focusTag: '⑥ ～つつ',
      questions: [
        {
          id: 'skb-l02-6-1',
          number: 1,
          prompt: '{結婚式|けっこんしき}のことは{彼女|かのじょ}とよく{相談|そうだん}しつつ、(___)。',
          translationVi: 'Về chuyện đám cưới, tôi muốn vừa bàn bạc kỹ với bạn gái vừa dần dần quyết định.',
          correctKey: 'b',
          grammarPoint: 'Hai vế của ～つつ phải cùng chủ ngữ và diễn ra song song',
          explanationVi:
            'Quy tắc quan trọng của 「～つつ」: **cả hai vế phải có cùng chủ ngữ** và diễn tả hai hành động tiến hành song song. 「決めていきたいと思う」 (tôi muốn vừa bàn bạc vừa quyết định dần) cùng chủ ngữ "tôi" và đúng nghĩa song song. Câu a (cuối cùng chia tay) sai nghĩa song hành (nếu trái ngược phải dùng つつも), còn câu c (やっと決まった) đổi chủ ngữ sang "chuyện đám cưới".',
          options: [
            { key: 'a', text: '{結局|けっきょく}{別|わか}れた', noteVi: 'Sai nghĩa: Không phải hai hành động diễn ra đồng thời.' },
            { key: 'b', text: '{決|き}めていきたいと{思|おも}う', noteVi: 'Đúng: Cùng chủ ngữ, hai hành động song song (bàn bạc + quyết định).' },
            { key: 'c', text: 'やっと{決|き}まった', noteVi: 'Sai: Đổi chủ ngữ (tự động từ 決まった) và là kết quả sau cùng.' },
          ],
        },
        {
          id: 'skb-l02-6-2',
          number: 2,
          prompt: '(___)つつ、いろいろなことを{思|おも}い{出|だ}した。',
          translationVi: 'Vừa chèo thuyền, tôi vừa nhớ lại đủ thứ chuyện.',
          correctKey: 'a',
          grammarPoint: '～つつ đi với động từ hành động có độ dài thời gian',
          explanationVi:
            '「～つつ」 đi với **động từ biểu thị hành động kéo dài trong một khoảng thời gian** (như ボートをこぐ — chèo thuyền). 「座る」 (ngồi xuống) và 「乗る」 (bước lên tàu) là động từ khoảnh khắc (chỉ hành động ngồi/lên trong tích tắc), nên không dùng trực tiếp với 「つつ」.',
          options: [
            { key: 'a', text: 'ボートをこぎ', noteVi: 'Đúng: Hành động chèo thuyền kéo dài có thể làm song song với suy nghĩ.' },
            { key: 'b', text: 'ソファに{座|すわ}り', noteVi: 'Sai: 座る là động từ khoảnh khắc.' },
            { key: 'c', text: '{電車|でんしゃ}に{乗|の}り', noteVi: 'Sai: 乗る là động từ khoảnh khắc.' },
          ],
        },
        {
          id: 'skb-l02-6-3',
          number: 3,
          prompt: '(___)たばこを{吸|す}わないでよ。',
          translationVi: 'Đừng có vừa đi bộ vừa hút thuốc chứ!',
          correctKey: 'c',
          grammarPoint: 'Phân biệt văn phong: ～つつ (cứng/trang trọng) vs ～ながら (đời thường)',
          explanationVi:
            'Câu có đuôi 「～ないでよ」 là **văn nói thân mật, suồng sã** nên không thể dùng 「歩きつつ」 (văn phong trang trọng/văn viết). Phải chọn 「歩きながら」 (vừa đi vừa hút thuốc). 「歩いて」 thì mang nghĩa thứ tự trước-sau chứ không phải song song.',
          options: [
            { key: 'a', text: '{歩|ある}いて', noteVi: 'Sai sắc thái: Không diễn tả hai hành động song song rõ ràng.' },
            { key: 'b', text: '{歩|ある}きつつ', noteVi: 'Sai văn phong: Quá trang trọng so với đuôi 「～ないでよ」.' },
            { key: 'c', text: '{歩|ある}きながら', noteVi: 'Đúng: Tự nhiên trong hội thoại hằng ngày.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l02-s7',
      code: '1~6',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 6 mẫu ngữ pháp của Bài 2.',
      focusTag: 'Tổng hợp phân biệt 1~6',
      questions: [
        {
          id: 'skb-l02-7-1',
          number: 1,
          prompt: 'わたしが{生|い}きている(___)、わたしの{土地|とち}を{売|う}ってしまいたい。',
          translationVi: 'Nhân lúc tôi vẫn còn sống, tôi muốn bán dứt mảnh đất của mình đi.',
          correctKey: 'b',
          grammarPoint: 'Phân biệt ～うちに vs ～最中に / ～間',
          explanationVi:
            'Mang sắc thái **"tranh thủ lúc trạng thái còn duy trì (trước khi chết)"** → dùng 「生きているうちに」. Không dùng 「最中に」 vì sống là trạng thái cả đời (không phải hành động ngắn hạn), còn 「間」 (trong suốt khoảng thời gian) phải đi với hành động kéo dài suốt khoảng đó chứ không hợp với hành động dứt điểm 「売ってしまいたい」.',
          options: [
            { key: 'a', text: '{最中|さいちゅう}に', noteVi: 'Sai: Không dùng cho trạng thái kéo dài cả đời.' },
            { key: 'b', text: 'うちに', noteVi: 'Đúng: Tranh thủ làm trước khi trạng thái thay đổi.' },
            { key: 'c', text: '{間|あいだ}', noteVi: 'Sai: 「間」 dùng cho việc liên tục suốt cả khoảng thời gian (nếu 1 lần phải là 間に, nhưng うちに tự nhiên hơn nhiều ở ngữ cảnh này).' },
          ],
        },
        {
          id: 'skb-l02-7-2',
          number: 2,
          prompt: '{野球|やきゅう}の{練習|れんしゅう}を(___)、{体調|たいちょう}が{悪|わる}くなってしまった。',
          translationVi: 'Đúng lúc đang tập bóng chày thì tôi đột nhiên thấy trong người không khỏe.',
          correctKey: 'a',
          grammarPoint: 'Phân biệt ～ている最中に vs ～しつつある / ～しつつ',
          explanationVi:
            'Đang thực hiện một hành động (tập bóng chày) thì đột ngột gặp sự cố ngoài ý muốn (ốm/mệt) → chuẩn mẫu 「している最中に」. 「練習をする」 không phải động từ biến đổi nên không dùng 「つつある」, còn 「つつ」 đòi hỏi hai hành động có chủ ý song song.',
          options: [
            { key: 'a', text: 'している{最中|さいちゅう}に', noteVi: 'Đúng: Sự cố sức khỏe xảy ra giữa lúc đang tập luyện.' },
            { key: 'b', text: 'しつつあるとき', noteVi: 'Sai: 練習する không phải động từ biến đổi.' },
            { key: 'c', text: 'しつつ', noteVi: 'Sai: Không phải hai hành động song song có chủ đích.' },
          ],
        },
        {
          id: 'skb-l02-7-3',
          number: 3,
          prompt: '{薬|くすり}を{飲|の}んだが、{症状|しょうじょう}はひどくなる(___)。',
          translationVi: 'Tôi đã uống thuốc rồi nhưng triệu chứng cứ ngày càng nặng thêm.',
          correctKey: 'b',
          grammarPoint: 'Vる + ばかりだ (ngày càng xấu đi)',
          explanationVi:
            '「ひどくなる」 là động từ biến đổi theo chiều hướng xấu đi → kết hợp chuẩn xác với 「ばかりだ」 (càng ngày càng tệ hơn). 「最中だ」 và 「ところだ」 không đi với Vる để diễn tả xu hướng tăng tiến tiêu cực như vậy.',
          options: [
            { key: 'a', text: '{最中|さいちゅう}だ', noteVi: 'Sai cấu trúc và nghĩa: Không đi với Vる.' },
            { key: 'b', text: 'ばかりだ', noteVi: 'Đúng: 「ひどくなるばかりだ」 = ngày càng nặng thêm.' },
            { key: 'c', text: 'ところだ', noteVi: 'Sai nghĩa: 「Vるところだ」 nghĩa là "sắp sửa làm".' },
          ],
        },
        {
          id: 'skb-l02-7-4',
          number: 4,
          prompt: '{足|あし}のけがも(___)、{今度|こんど}の{試合|しあい}には{出|で}られると{思|おも}う。',
          translationVi: 'Vì chấn thương ở chân cũng đang dần bình phục rồi nên tôi nghĩ mình có thể ra sân ở trận đấu tới.',
          correctKey: 'c',
          grammarPoint: 'Phân biệt ～つつある (biến đổi tích cực đang tiến triển) vs ～ばかり (tiêu cực)',
          explanationVi:
            'Chấn thương đang dần tốt lên là **biến đổi tích cực đang tiến triển** → dùng 「良くなりつつあるので」. 「ばかりで」 thiên về chiều hướng xấu đi, còn 「良くなりつつ」 nghĩa là "vừa tốt lên vừa..." (không hợp chủ ngữ và quan hệ nguyên nhân–kết quả).',
          options: [
            { key: 'a', text: '{良|よ}くなるばかりで', noteVi: 'Sai sắc thái: 「ばかりだ」 thường dùng cho chiều hướng tiêu cực.' },
            { key: 'b', text: '{良|よ}くなりつつ', noteVi: 'Sai nghĩa: 「つつ」 = "vừa ~ vừa ~", không diễn tả nguyên nhân.' },
            { key: 'c', text: '{良|よ}くなりつつあるので', noteVi: 'Đúng: Đang dần bình phục nên có thể tham gia trận đấu.' },
          ],
        },
        {
          id: 'skb-l02-7-5',
          number: 5,
          prompt: '{会議|かいぎ}が(___)、リンさんが{慌|あわ}てて{入|はい}ってきた。',
          translationVi: 'Đúng lúc cuộc họp sắp sửa bắt đầu thì bạn Linh hớt hải chạy vào.',
          correctKey: 'c',
          grammarPoint: '～（よ）うとしているとき (ngay trước khoảnh khắc sắp bắt đầu)',
          explanationVi:
            '「始まる」 là động từ khoảnh khắc (bắt đầu trong tích tắc), nên không có trạng thái kéo dài để dùng 「始まるうちに」 hay 「始まっている最中に」. Phải dùng 「始まろうとしているとき」 (lúc sắp sửa bắt đầu).',
          options: [
            { key: 'a', text: '{始|はじ}まるうちに', noteVi: 'Sai: 始まる là động từ khoảnh khắc, không đi với うちに.' },
            { key: 'b', text: '{始|はじ}まっている{最中|さいちゅう}に', noteVi: 'Sai: 「始まっている」 là trạng thái đã bắt đầu rồi, không phải hành động đang tiến hành.' },
            { key: 'c', text: '{始|はじ}まろうとしているとき', noteVi: 'Đúng: Đúng lúc cuộc họp sắp sửa bắt đầu.' },
          ],
        },
        {
          id: 'skb-l02-7-6',
          number: 6,
          prompt: '{飛行機|ひこうき}は{今|いま}(___)。',
          translationVi: 'Chiếc máy bay hiện tại đang sắp sửa cất cánh.',
          correctKey: 'a',
          grammarPoint: 'Động từ khoảnh khắc (飛び立つ) + （よ）うとしている',
          explanationVi:
            '「飛び立つ」 (cất cánh) là **động từ khoảnh khắc**, không phải động từ biến đổi dần dần nên không dùng 「つつあります」, và 「最中」 không đi với Vる (phải là Vている). Do đó 「飛び立とうとしています」 (đang sắp sửa cất cánh) là duy nhất đúng.',
          options: [
            { key: 'a', text: '{飛|と}び{立|た}とうとしています', noteVi: 'Đúng: V(よ)うとしています + động từ khoảnh khắc (sắp cất cánh).' },
            { key: 'b', text: '{飛|と}び{立|た}ちつつあります', noteVi: 'Sai: Cất cánh là khoảnh khắc, không phải biến đổi từ từ.' },
            { key: 'c', text: '{飛|と}び{立|た}つ{最中|さいちゅう}です', noteVi: 'Sai cấu trúc: 最中 không đi với Vる.' },
          ],
        },
      ],
    },
  ],
};
