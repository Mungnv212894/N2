import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouReview0105: QuizUnit = {
  id: 'shinkanzen-bunpou-review-01-05',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{問題|もんだい}（1{課|か}〜5{課|か}）',
  titleVi: 'Đề ôn tập tổng hợp (Bài 1–5)',
  subtitle: '15 câu trắc nghiệm 4 lựa chọn tổng hợp toàn bộ ngữ pháp Bài 1 đến Bài 5 (thời gian, diễn tiến, phạm vi, giới hạn)',
  sourcePages: 'Sách tr. 28–29 (PDF tr. 38–39) · Đáp án tr. 222 (phụ lục tr. 3)',
  sections: [
    {
      id: 'skb-r05-s1',
      code: '問題 1〜5課',
      instructionJp: '{次|つぎ}の{文|ぶん}の(___)に{入|い}れるのに{最|もっと}もよいものを、1・2・3・4から{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn 1 đáp án đúng nhất từ 1, 2, 3, 4 để điền vào chỗ trống (___) trong các câu sau.',
      focusTag: 'Tổng hợp Bài 1–5 (15 câu)',
      questions: [
        {
          id: 'skb-r05-1',
          number: 1,
          prompt: '{今日|きょう}も{暑|あつ}くなりそうだ。{朝|あさ}の(___)、{庭仕事|にわしごと}をしてしまおう。',
          translationVi: 'Hôm nay trời có vẻ lại sắp nóng rồi. Tranh thủ lúc còn sáng sớm (chưa nóng), làm xong việc làm vườn thôi.',
          correctKey: '2',
          grammarPoint: 'Nの + うちに (tranh thủ lúc trạng thái còn duy trì)',
          explanationVi:
            '「～うちに」 diễn tả việc tranh thủ làm gì đó trước khi trạng thái hiện tại thay đổi (ở đây là tranh thủ buổi sáng còn mát trước khi trời nóng lên). 「間に」 chỉ khoảng thời gian chung không mang sắc thái tranh thủ tránh biến đổi, 「最中に」 đi với sự kiện bất ngờ xen vào, 「ときに」 chỉ thời điểm đơn thuần.',
          options: [
            { key: '1', text: '{間|あいだ}に', noteVi: 'Sai: Chỉ khoảng thời gian chung, không có sắc thái "tranh thủ trước khi trời nóng".' },
            { key: '2', text: 'うちに', noteVi: 'Đúng: 「朝のうちに」 = tranh thủ lúc còn buổi sáng (trước khi nắng nóng).' },
            { key: '3', text: '{最中|さいちゅう}に', noteVi: 'Sai: Dùng cho hành động đang diễn ra dở dang thì có chuyện bất ngờ xen vào.' },
            { key: '4', text: 'ときに', noteVi: 'Sai: Không nối trực tiếp kiểu 「朝のときに」 để diễn tả sự tranh thủ.' },
          ],
        },
        {
          id: 'skb-r05-2',
          number: 2,
          prompt: '{家|いえ}がぐらっと(___)、{本箱|ほんばこ}が{倒|たお}れた。',
          translationVi: 'Ngôi nhà vừa rung lắc mạnh một cái thì tủ sách đã đổ ập xuống.',
          correctKey: '2',
          grammarPoint: 'Vた + かと思うと (vừa mới ~ thì ngay lập tức xảy ra chuyện bất ngờ)',
          explanationVi:
            'Từ tượng thanh 「ぐらっと」 diễn tả động tác rung lắc mạnh trong khoảnh khắc. Mẫu 「Vたかと思うと」 diễn tả hai sự việc nối tiếp nhau tức thì và mang tính bất ngờ. Các phương án 3, 4 dùng 「揺れている」 (đang tiếp diễn) không hợp với 「ぐらっと」.',
          options: [
            { key: '1', text: '{揺|ゆ}れるにあたって', noteVi: 'Sai: 「にあたって」 dùng cho sự kiện trọng đại cần chuẩn bị trước.' },
            { key: '2', text: '{揺|ゆ}れたかと{思|おも}うと', noteVi: 'Đúng: Vừa rung lắc một cái (ぐらっと) thì tủ sách đổ ngay.' },
            { key: '3', text: '{揺|ゆ}れているうちに', noteVi: 'Sai: 「ぐらっと」 là khoảnh khắc, không đi với trạng thái tiếp diễn 「揺れている」.' },
            { key: '4', text: '{揺|ゆ}れている{最中|さいちゅう}に', noteVi: 'Sai: Không hợp với phó từ khoảnh khắc 「ぐらっと」.' },
          ],
        },
        {
          id: 'skb-r05-3',
          number: 3,
          prompt: 'このテキストは{難|むずか}しそうだ。{漢字|かんじ}の{多|おお}さ(___){大変|たいへん}そうだ。',
          translationVi: 'Cuốn giáo trình này trông có vẻ khó đấy. Ngay từ số lượng chữ Hán nhiều đã thấy có vẻ vất vả rồi.',
          correctKey: '1',
          grammarPoint: 'N + からして (ngay từ ~ đã thấy... — thường đánh giá tiêu cực/ấn tượng mạnh)',
          explanationVi:
            '「～からして」 đưa ra một chi tiết bề ngoài làm căn cứ để phán đoán toàn bộ (những thứ khác hẳn cũng thế): "ngay từ độ nhiều của chữ Hán thôi đã thấy vất vả rồi". 「をはじめ」 liệt kê ví dụ tiêu biểu, 「に限り」 giới hạn đối tượng, 「にわたって」 trải dài phạm vi.',
          options: [
            { key: '1', text: 'からして', noteVi: 'Đúng: Ngay từ chi tiết số lượng chữ Hán đã thấy khó nhằn.' },
            { key: '2', text: 'をはじめ', noteVi: 'Sai: Dùng để liệt kê ví dụ tiêu biểu đứng đầu một nhóm.' },
            { key: '3', text: 'に{限|かぎ}り', noteVi: 'Sai: Mang nghĩa "chỉ giới hạn ở ~".' },
            { key: '4', text: 'にわたって', noteVi: 'Sai: Dùng cho khoảng thời gian/không gian trải dài.' },
          ],
        },
        {
          id: 'skb-r05-4',
          number: 4,
          prompt: 'リサイクルの{店|みせ}を(___)、いろいろな{方面|ほうめん}から{話|はなし}を{聞|き}いた。',
          translationVi: 'Trước thềm mở cửa hàng đồ tái chế, tôi đã lắng nghe ý kiến từ nhiều phía khác nhau.',
          correctKey: '3',
          grammarPoint: 'Vる + にあたって (trước thềm / nhân dịp một sự kiện lớn tích cực)',
          explanationVi:
            'Mở cửa hàng (店を開く) là sự kiện bước ngoặt quan trọng, và việc đi hỏi thăm ý kiến nhiều phía là hành động chuẩn bị trước đó → dùng 「Vるにあたって」. 「開き次第」 nghĩa là mở xong rồi mới nghe (sai logic), 「開きつつ／開きながら」 nghĩa là vừa mở vừa nghe (không hợp).',
          options: [
            { key: '1', text: '{開|ひら}き{次第|しだい}', noteVi: 'Sai: Nghĩa là "ngay sau khi mở thì sẽ...", trái với hành động chuẩn bị trước.' },
            { key: '2', text: '{開|ひら}きつつ', noteVi: 'Sai: Nghĩa là "vừa mở vừa..." hoặc "mặc dù mở...".' },
            { key: '3', text: '{開|ひら}くにあたって', noteVi: 'Đúng: Trước khi bắt tay vào sự kiện lớn (mở cửa hàng).' },
            { key: '4', text: '{開|ひら}きながら', noteVi: 'Sai: Diễn tả hai hành động làm đồng thời.' },
          ],
        },
        {
          id: 'skb-r05-5',
          number: 5,
          prompt: 'これからはどんどん{日|ひ}が{短|みじか}くなる(___)。',
          translationVi: 'Từ nay trở đi, ngày sẽ cứ ngày càng ngắn đi mãi thôi.',
          correctKey: '1',
          grammarPoint: 'Vる + 一方だ (càng ngày càng ~ theo một chiều hướng)',
          explanationVi:
            'Đi cùng phó từ 「どんどん」 (ngày càng, liên tục) và động từ biến đổi 「短くなる」, mẫu 「Vる一方だ」 diễn tả xu hướng tiếp diễn mạnh theo một chiều. 「ところだ」 chỉ thời điểm sắp/đang/vừa, 「最中だ」 đang giữa chừng, 「しかない」 chỉ còn cách.',
          options: [
            { key: '1', text: '{一方|いっぽう}だ', noteVi: 'Đúng: Diễn tả xu hướng biến đổi một chiều (ngày càng ngắn đi).' },
            { key: '2', text: 'ところだ', noteVi: 'Sai: Không đi với xu hướng biến đổi liên tục 「どんどん」.' },
            { key: '3', text: '{最中|さいちゅう}だ', noteVi: 'Sai: Chỉ trạng thái đang diễn ra cao trào, không đi với 「どんどん〜なる」.' },
            { key: '4', text: 'しかない', noteVi: 'Sai: Mang nghĩa "đành phải / không còn cách nào khác".' },
          ],
        },
        {
          id: 'skb-r05-6',
          number: 6,
          prompt: 'あの{子|こ}は5、6{歩|ぽ}(___){転|ころ}んでしまった。',
          translationVi: 'Đứa bé đó vừa mới bước được 5, 6 bước (chưa kịp đi vững) thì đã ngã mất rồi.',
          correctKey: '4',
          grammarPoint: 'VたかVないかのうちに (vừa mới kịp ~ / chưa kịp ~ xong thì đã)',
          explanationVi:
            'Diễn tả sự việc vế sau (ngã) xảy ra gần như đồng thời khi hành động vế trước (bước 5–6 bước) vừa mới kịp thực hiện xong hoặc chưa kịp dứt → 「歩いたか歩かないかのうちに」. 「た上で」 (sau khi làm A rồi mới làm B có chủ đích), 「次第」 (ngay sau khi ~ sẽ làm gì có ý chí), 「た際」 (trang trọng, không dùng cho chuyện ngã bất ngờ).',
          options: [
            { key: '1', text: '{歩|ある}いた{上|うえ}で', noteVi: 'Sai: Vế sau của 「た上で」 phải là hành động có chủ đích.' },
            { key: '2', text: '{歩|ある}き{次第|しだい}', noteVi: 'Sai: Vế sau phải là hành động ý chí ở tương lai, không dùng quá khứ 「転んでしまった」.' },
            { key: '3', text: '{歩|ある}いた{際|さい}', noteVi: 'Sai: Văn phong trang trọng, không hợp ngữ cảnh ngã tức thì.' },
            { key: '4', text: '{歩|ある}いたか{歩|ある}かないかのうちに', noteVi: 'Đúng: Vừa mới bước được 5, 6 bước đã ngã ngay.' },
          ],
        },
        {
          id: 'skb-r05-7',
          number: 7,
          prompt: '{母|はは}に(___)どうしても{本当|ほんとう}のことを{言|い}わないといけないと{思|おも}う。',
          translationVi: 'Ít nhất là với mẹ thì dù thế nào tôi cũng nghĩ mình phải nói ra sự thật.',
          correctKey: '4',
          grammarPoint: 'Nに + だけは (riêng chỉ với ~ thì nhất định...)',
          explanationVi:
            '「母にだけは」 nhấn mạnh ngoại lệ/giới hạn tối thiểu: có thể giấu người khác, nhưng riêng với mẹ thì nhất định phải nói thật. 「に限り」 là văn viết thông báo (chỉ giới hạn cho), 「に限って」 dùng cho điều trớ trêu hoặc tin tưởng "riêng người đó thì không đời nào", 「ばかり」 không gắn kiểu 「母にばかり」 trong ngữ cảnh này.',
          options: [
            { key: '1', text: '{限|かぎ}り', noteVi: 'Sai: 「に限り」 dùng trong thông báo/ưu đãi trang trọng.' },
            { key: '2', text: 'ばかり', noteVi: 'Sai: Nghĩa là "toàn là / suốt ngày", không hợp nghĩa câu.' },
            { key: '3', text: '{限|かぎ}って', noteVi: 'Sai: 「母に限って」 thường đi với phủ định "riêng mẹ thì không bao giờ..." hoặc sự trớ trêu.' },
            { key: '4', text: 'だけは', noteVi: 'Đúng: 「母にだけは」 = ít nhất/riêng với mẹ thì phải nói thật.' },
          ],
        },
        {
          id: 'skb-r05-8',
          number: 8,
          prompt: '{部長|ぶちょう}のチェックを(___)、{積極的|せっきょくてき}に{話|はなし}を{進|すす}めてもいいよ。',
          translationVi: 'Nếu là sau khi đã được trưởng phòng kiểm tra rồi thì cậu cứ chủ động xúc tiến câu chuyện cũng được đấy.',
          correctKey: '2',
          grammarPoint: 'Vてからなら (nếu sau khi ~ rồi thì mới có thể/được phép...)',
          explanationVi:
            'Vế sau là câu cho phép khẳng định 「～てもいいよ」 (làm cũng được) → cần điều kiện khẳng định 「受けてからなら」 (nếu sau khi được kiểm tra rồi thì...). Nếu dùng 「受けてからでないと」 (nếu chưa kiểm tra thì...) thì vế sau BẮT BUỘC phải là phủ định (進められない / 進めてはいけない).',
          options: [
            { key: '1', text: '{受|う}けてからだと', noteVi: 'Sai: 「～だと」 thường đi với kết quả tiêu cực/hệ quả không mong muốn ("nếu đợi đến sau khi... thì muộn mất").' },
            { key: '2', text: '{受|う}けてからなら', noteVi: 'Đúng: Điều kiện khẳng định phù hợp với vế cho phép 「進めてもいいよ」.' },
            { key: '3', text: '{受|う}けてからでないと', noteVi: 'Sai: Vế sau phải là thể phủ định (進めてはいけない / 進められない).' },
            { key: '4', text: '{受|う}けてからでないなら', noteVi: 'Sai cấu trúc và sai logic khẳng định ở vế sau.' },
          ],
        },
        {
          id: 'skb-r05-9',
          number: 9,
          prompt: '{自分|じぶん}で{家事|かじ}を(___)、{母|はは}の{気持|きも}ちがわかった。',
          translationVi: 'Sau khi tự mình thử làm việc nhà rồi, tôi mới lần đầu tiên thấu hiểu được nỗi lòng của mẹ.',
          correctKey: '2',
          grammarPoint: 'Vて + はじめて (chỉ sau khi làm ~ thì mới lần đầu nhận ra/hiểu ra)',
          explanationVi:
            '「Vてはじめて」 diễn tả một nhận thức, cảm giác mới mẻ mà trước khi trải nghiệm hành động A thì không hề biết. 「やってみてはじめてわかった」 là cách kết hợp kinh điển. 「みはじめ」 sai cấu trúc, 「みたとたん」 mang tính đột ngột tức thì, 「みて以来」 chỉ trạng thái kéo dài từ mốc quá khứ.',
          options: [
            { key: '1', text: 'やってみはじめ', noteVi: 'Sai cấu trúc ngữ pháp.' },
            { key: '2', text: 'やってみてはじめて', noteVi: 'Đúng: Chỉ sau khi tự mình làm thử rồi mới hiểu ra.' },
            { key: '3', text: 'やってみたとたん', noteVi: 'Sai: Không phải khoảnh khắc tức thời bất ngờ.' },
            { key: '4', text: 'やってみて{以来|いらい}', noteVi: 'Sai: 「～て以来」 diễn tả trạng thái tiếp diễn liên tục đến hiện tại, không đi với 「わかった」.' },
          ],
        },
        {
          id: 'skb-r05-10',
          number: 10,
          prompt: '{佐藤君|さとうくん}、{今|いま}やっている{作業|さぎょう}が(___)、{山口君|やまぐちくん}の{方|ほう}を{手伝|てつだ}ってやってくれ。',
          translationVi: 'Sato à, công việc cậu đang làm hễ xong ngay một cái là sang giúp đỡ Yamaguchi hộ tôi nhé.',
          correctKey: '3',
          grammarPoint: 'Vます + 次第 (ngay sau khi ~ xong thì lập tức làm việc tiếp theo)',
          explanationVi:
            '「Vます次第」 dùng cho hành động trong tương lai có ý chí/yêu cầu ở vế sau (手伝ってやってくれ): ngay khi việc A hoàn thành thì lập tức làm B. 「終われば」 chỉ điều kiện thông thường yếu hơn về tính tức thời; 「終わった上で」 dùng khi A là tiền đề/bước chuẩn bị cho B; 「終わったかと思えば」 không đi với câu mệnh lệnh/nhờ vả.',
          options: [
            { key: '1', text: '{終|お}われば', noteVi: 'Không chuẩn bằng 「終わり次第」 về sắc thái "ngay khi xong là sang giúp liền".' },
            { key: '2', text: '{終|お}わった{上|うえ}で', noteVi: 'Sai: Việc đang làm không phải bước chuẩn bị/cơ sở cho việc giúp Yamaguchi.' },
            { key: '3', text: '{終|お}わり{次第|しだい}', noteVi: 'Đúng: Ngay sau khi xong việc hiện tại thì sang giúp ngay.' },
            { key: '4', text: '{終|お}わったかと{思|おも}えば', noteVi: 'Sai: Không dùng với câu mệnh lệnh/yêu cầu ở vế sau.' },
          ],
        },
        {
          id: 'skb-r05-11',
          number: 11,
          prompt: '{海|うみ}の{向|む}こうに{真|ま}っ{赤|か}な{太陽|たいよう}が(___)。{感動的|かんどうてき}な{景色|けしき}だった。',
          translationVi: 'Phía bên kia mặt biển, vầng mặt trời đỏ rực đang chuẩn bị lặn xuống. Đó quả là một khung cảnh đầy xúc động.',
          correctKey: '1',
          grammarPoint: 'Vようとしている (sắp sửa / đang ngay trước thời điểm biến đổi)',
          explanationVi:
            'Với động từ vô ý chí như 「沈む」 (lặn), dạng 「Vようとしている」 diễn tả trạng thái "ngay trước khoảnh khắc sắp xảy ra" (mặt trời đang sắp lặn xuống đường chân trời). 「沈むばかりだった」 nghĩa là chỉ còn chờ lặn/ngày càng lặn, 「沈んでいた」 là đã lặn rồi (không còn thấy mặt trời đỏ rực), 「沈む最中だった」 sai kết nối (phải là 「沈んでいる最中」).',
          options: [
            { key: '1', text: '{沈|しず}もうとしていた', noteVi: 'Đúng: Mặt trời đang ngay khoảnh khắc sắp lặn xuống biển.' },
            { key: '2', text: '{沈|しず}むばかりだった', noteVi: 'Sai: 「Vるばかりだ」 chỉ xu hướng xấu đi hoặc "chỉ còn chờ mỗi việc ~".' },
            { key: '3', text: '{沈|しず}んでいた', noteVi: 'Sai nghĩa: 「沈んでいた」 mang nghĩa trạng thái kết quả "đã lặn khuất rồi".' },
            { key: '4', text: '{沈|しず}む{最中|さいちゅう}だった', noteVi: 'Sai chia thể: Phải là 「Vている最中」, không dùng 「Vる最中」.' },
          ],
        },
        {
          id: 'skb-r05-12',
          number: 12,
          prompt: 'なぜかあの{日|ひ}(___){車|くるま}のエンジンがなかなかかからなかったんです。',
          translationVi: 'Không hiểu sao đúng vào cái ngày hôm đó thì động cơ xe ô tô mãi mà không nổ máy được.',
          correctKey: '2',
          grammarPoint: 'N + に限って (đúng lúc / đúng ngày ~ thì lại xảy ra chuyện trớ trêu)',
          explanationVi:
            '「～に限って」 diễn tả sự trớ trêu, xui xẻo: bình thường chẳng sao, thế mà đúng vào ngày hôm đó thì xe lại không nổ máy. 「限り」 (trong phạm vi), 「限りで」 (chấm dứt vào mốc thời gian đó), 「限りでは」 (theo như phạm vi biết/điều tra).',
          options: [
            { key: '1', text: '{限|かぎ}り', noteVi: 'Sai: Không diễn tả sự trớ trêu.' },
            { key: '2', text: 'に{限|かぎ}って', noteVi: 'Đúng: 「あの日に限って」 = đúng vào cái ngày hôm đó thì lại...' },
            { key: '3', text: '{限|かぎ}りで', noteVi: 'Sai: Nghĩa là "kết thúc ở mốc đó là hết" (vd: 今日限りで閉店).' },
            { key: '4', text: '{限|かぎ}りでは', noteVi: 'Sai: Dùng sau động từ như 知っている・調べた để giới hạn phạm vi thông tin.' },
          ],
        },
        {
          id: 'skb-r05-13',
          number: 13,
          prompt: '2{年|ねん}(___){新|あたら}しい{道路|どうろ}の{建設工事|けんせつこうじ}がやっと{終|お}わった。',
          translationVi: 'Công trình xây dựng con đường mới kéo dài suốt 2 năm cuối cùng cũng đã hoàn thành.',
          correctKey: '2',
          grammarPoint: 'N + にわたる + N (kéo dài suốt / trải rộng trên phạm vi ~ — bổ nghĩa danh từ)',
          explanationVi:
            'Phía sau chỗ trống là cụm danh từ 「新しい道路の建設工事」 (công trình xây dựng con đường mới), cần dạng bổ nghĩa danh từ (định ngữ) → 「にわたる」. Nếu là trạng ngữ bổ nghĩa động từ thì mới dùng 「にわたって」. 「を通して」 dùng với thời gian có tính chu kỳ (一年を通して) chứ không dùng với 「2年」.',
          options: [
            { key: '1', text: 'にわたって', noteVi: 'Sai dạng bổ nghĩa: Phía sau không có dấu phẩy và nối trực tiếp bổ nghĩa cho danh từ 「建設工事」.' },
            { key: '2', text: 'にわたる', noteVi: 'Đúng: Dạng định ngữ 「2年にわたる建設工事」 = công trình kéo dài 2 năm.' },
            { key: '3', text: 'を{通|とお}して', noteVi: 'Sai: Không dùng với khoảng thời gian cụ thể có số đếm như 「2年」.' },
            { key: '4', text: 'を{通|とお}す', noteVi: 'Sai cấu trúc ngữ pháp.' },
          ],
        },
        {
          id: 'skb-r05-14',
          number: 14,
          prompt: '{今日|きょう}の{面接|めんせつ}では、(___)のことはやった。{後|あと}は{運|うん}を{天|てん}に{任|まか}せよう。',
          translationVi: 'Trong buổi phỏng vấn hôm nay, tất cả những gì có thể làm tôi đều đã làm hết rồi. Phần còn lại cứ phó mặc cho ông trời thôi.',
          correctKey: '3',
          grammarPoint: 'Vる（thể khả năng）+ だけ（のN）(hết mức có thể)',
          explanationVi:
            'Cụm cố định 「やれるだけのことはやった」 (đã làm tất cả những gì có thể làm). 「だけ」 đi sau động từ khả năng biểu thị mức độ tối đa ("tất cả trong khả năng"). 「ばかり」「ところ」「上」 đều không kết hợp với 「やれる〜のこと」.',
          options: [
            { key: '1', text: 'やれるばかり', noteVi: 'Sai: Không tạo nghĩa "hết mức có thể".' },
            { key: '2', text: 'やれるところ', noteVi: 'Sai cách kết hợp tự nhiên trong cụm quán dụng.' },
            { key: '3', text: 'やれるだけ', noteVi: 'Đúng: 「やれるだけのことはやった」 = đã làm hết sức có thể.' },
            { key: '4', text: 'やれる{上|うえ}', noteVi: 'Sai cấu trúc và nghĩa.' },
          ],
        },
        {
          id: 'skb-r05-15',
          number: 15,
          prompt: '{最近|さいきん}、{失敗|しっぱい}(___)しているので{気分|きぶん}が{晴|は}れない。{少|すこ}し{休暇|きゅうか}を{取|と}ろう。',
          translationVi: 'Gần đây tôi toàn gặp thất bại nên tâm trạng chẳng thể nào khuây khỏa. Xin nghỉ phép một chút thôi.',
          correctKey: '2',
          grammarPoint: 'N / Vて + ばかりいる (toàn là ~, cứ lặp đi lặp lại điều không tốt)',
          explanationVi:
            '「失敗ばかりしている」 diễn tả một sự việc tiêu cực lặp đi lặp lại liên tục (toàn thất bại hết lần này đến lần khác). 「だけ」 chỉ đơn thuần là "chỉ ~" không mang sắc thái lặp lại liên tục, 「に限って」 và 「の限りを」 sai cả cấu trúc lẫn nghĩa.',
          options: [
            { key: '1', text: 'だけ', noteVi: 'Sai: Không diễn tả sắc thái lặp đi lặp lại liên tục gây chán nản.' },
            { key: '2', text: 'ばかり', noteVi: 'Đúng: 「失敗ばかりしている」 = dạo này toàn thất bại liên miên.' },
            { key: '3', text: 'に{限|かぎ}って', noteVi: 'Sai cấu trúc và nghĩa.' },
            { key: '4', text: 'の{限|かぎ}りを', noteVi: 'Sai: 「の限りを尽くす」 mang nghĩa dốc hết sức lực.' },
          ],
        },
      ],
    },
  ],
};
