import type { QuizUnit } from '../../types/content';
import { mimiVocabM01 } from './vocab/vocab-m01';

export const mimiGoiMatome01: QuizUnit = {
  id: 'mimi-goi-matome-01',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'まとめ 1 {複合動詞|ふくごうどうし} — {練習問題|れんしゅうもんだい} II',
  titleVi: 'Tổng hợp 1: Động từ ghép (Từ 371 ~ 460) — Bài tập tổng hợp II',
  subtitle: '21 câu trắc nghiệm chuyên sâu về Động từ ghép (複合動詞) sát đề thi JLPT N2',
  sourcePages: 'Sách tr. 94–95 (PDF tr. 95–96) · Đáp án tr. 279',
  vocabEntries: mimiVocabM01,
  sections: [
    {
      id: 'mimi-m01-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn một đáp án phù hợp nhất trong a, b, c, d để tạo thành động từ ghép chính xác.',
      focusTag: 'Cấu tạo động từ ghép (語形成)',
      questions: [
        {
          id: 'mimi-m01-1-1',
          number: 1,
          prompt: '{毎朝|まいあさ}オフィスに{着|つ}くと、すぐにパソコンを(___){上|あ}げる。',
          translationVi: 'Mỗi sáng vừa đến văn phòng là tôi lập tức khởi động máy tính.',
          correctKey: 'b',
          grammarPoint: '立ち上げる（たちあげる）: khởi động (máy tính, phần mềm) / sáng lập (dự án, công ty)',
          explanationVi:
            'Động từ ghép 「立ち上げる（たちあげる）」 có hai nghĩa rất hay thi N2: (1) khởi động máy tính/phần mềm (パソコンを立ち上げる), và (2) khởi xướng/thành lập dự án, công ty (新しい事業を立ち上げる).',
          options: [
            { key: 'a', text: 'くり', meaningVi: 'đẩy sớm lên (くり上げる)', noteVi: 'Dùng cho lịch trình, thời gian (予定をくり上げる).' },
            {
              key: 'b',
              text: '{立|た}ち',
              meaningVi: 'khởi động (立ち上げる)',
              noteVi: 'Đúng: パソコンを立ち上げる = khởi động máy tính.',
            },
            { key: 'c', text: '{立|た}て', meaningVi: 'dựng lên', noteVi: 'Không có từ 立て上げる.' },
            { key: 'd', text: '{積|つ}み', meaningVi: 'tích lũy (積み上げる)', noteVi: 'Dùng cho xếp chồng vật thể hoặc tích lũy thành tích/kinh nghiệm.' },
          ],
        },
        {
          id: 'mimi-m01-1-2',
          number: 2,
          prompt: '{点|てん}を{取|と}ったり{取|と}られたりで、{試合|しあい}は{大|おお}いに(___){上|あ}がった。',
          translationVi: 'Hai bên ăn miếng trả miếng ghi điểm liên tục nên trận đấu đã diễn ra vô cùng sôi nổi, kịch tính.',
          correctKey: 'c',
          grammarPoint: '盛り上がる（もりあがる）: trở nên sôi nổi, hào hứng, cao trào',
          explanationVi:
            '「盛り上がる（もりあがる）」 diễn tả bầu không khí trận đấu, bữa tiệc, cuộc trò chuyện trở nên hào hứng, sôi nổi, đẩy lên cao trào.',
          options: [
            { key: 'a', text: '{飛|と}び', meaningVi: 'nhảy vọt lên (飛び上がる)', noteVi: 'Chỉ hành động nhảy bật lên vì bất ngờ hoặc vui mừng.' },
            { key: 'b', text: '{燃|も}え', meaningVi: 'bùng cháy lên (燃え上がる)', noteVi: 'Dùng cho ngọn lửa bùng cháy hoặc tình cảm mãnh liệt.' },
            {
              key: 'c',
              text: '{盛|も}り',
              meaningVi: 'sôi nổi, hào hứng (盛り上がる)',
              noteVi: 'Đúng: 試合が大いに盛り上がった = trận đấu vô cùng sôi nổi, kịch tính.',
            },
            { key: 'd', text: 'わき', meaningVi: 'trào dâng (わき上がる)', noteVi: 'Dùng cho cảm xúc, tiếng reo hò, mây cuồn cuộn dâng lên.' },
          ],
        },
        {
          id: 'mimi-m01-1-3',
          number: 3,
          prompt: '{会社|かいしゃ}を{辞|や}め、{全|まった}く{新|あたら}しい{世界|せかい}に(___){込|こ}もうと{思|おも}う。',
          translationVi: 'Tôi định nghỉ việc ở công ty và dấn thân vào một thế giới hoàn toàn mới.',
          correctKey: 'c',
          grammarPoint: '飛び込む（とびこむ）: lao vào, dấn thân vào (một lĩnh vực/thế giới mới)',
          explanationVi:
            '「飛び込む（とびこむ）」 ngoài nghĩa đen là nhảy ùm xuống nước/lao vào nhà, còn có nghĩa bóng rất hay dùng là "dấn thân, bước mạnh dạn vào một lĩnh vực/môi trường mới" (新しい世界に飛び込む).',
          options: [
            { key: 'a', text: '{駆|か}け', meaningVi: 'chạy vội vào (駆け込む)', noteVi: 'Dùng cho chạy vội lên tàu sắp đóng cửa hoặc chạy vào đồn cảnh sát.' },
            { key: 'b', text: '{差|さ}し', meaningVi: 'cắm vào / chiếu vào (差し込む)', noteVi: 'Dùng cho cắm phích điện hoặc ánh nắng chiếu vào phòng.' },
            {
              key: 'c',
              text: '{飛|と}び',
              meaningVi: 'lao vào, dấn thân vào (飛び込む)',
              noteVi: 'Đúng: 新しい世界に飛び込む = dấn thân vào một thế giới mới.',
            },
            { key: 'd', text: '{割|わ}り', meaningVi: 'chen ngang (割り込む)', noteVi: 'Dùng cho chen hàng hoặc ngắt lời người khác.' },
          ],
        },
        {
          id: 'mimi-m01-1-4',
          number: 4,
          prompt: '{学生|がくせい}{時代|じだい}は{音楽|おんがく}に(___){込|こ}んだ。',
          translationVi: 'Thời sinh viên tôi đã say mê, dồn hết tâm huyết vào âm nhạc.',
          correctKey: 'a',
          grammarPoint: '打ち込む（うちこむ）: say mê, dồn hết tâm sức vào (thể thao, âm nhạc, nghiên cứu)',
          explanationVi:
            '「〜に打ち込む（うちこむ）」 mang nghĩa miệt mài, tập trung toàn bộ tâm huyết vào một hoạt động nào đó như học hành, âm nhạc, thể thao, công việc.',
          options: [
            {
              key: 'a',
              text: '{打|う}ち',
              meaningVi: 'dồn hết tâm huyết (打ち込む)',
              noteVi: 'Đúng: 音楽に打ち込む = say mê, hết mình với âm nhạc.',
            },
            { key: 'b', text: '{注|そそ}ぎ', meaningVi: 'rót vào, dồn vào (注ぎ込む)', noteVi: 'Tha động từ đi với を (全力を注ぎ込む).' },
            { key: 'c', text: '{詰|つ}め', meaningVi: 'nhồi nhét vào (詰め込む)', noteVi: 'Tha động từ đi với を (かばんに服を詰め込む).' },
            { key: 'd', text: '{引|ひ}き', meaningVi: 'kéo vào, thu hút (引き込む)', noteVi: 'Tha động từ đi với を (話に引き込む).' },
          ],
        },
        {
          id: 'mimi-m01-1-5',
          number: 5,
          prompt: 'タンスから{古|ふる}い{服|ふく}を(___){出|だ}して、{数年|すうねん}ぶりに{着|き}てみた。',
          translationVi: 'Tôi lôi bộ quần áo cũ từ trong tủ ra và mặc thử sau mấy năm trời.',
          correctKey: 'd',
          grammarPoint: '引っぱり出す（ひっぱりだす）: lôi ra, kéo ra (từ sâu trong tủ/kho)',
          explanationVi:
            '「引っぱり出す（ひっぱりだす）」 diễn tả hành động lôi một vật bị cất sâu hoặc để lâu ngày ra ngoài (タンスから古い服を引っぱり出す).',
          options: [
            { key: 'a', text: '{引|ひ}き', meaningVi: 'rút (tiền) / khai thác (引き出す)', noteVi: 'Dùng cho rút tiền ngân hàng (お金を引き出す) hoặc khơi gợi năng lực.' },
            { key: 'b', text: '{放|ほう}り', meaningVi: 'ném ra ngoài (放り出す)', noteVi: 'Nghĩa là quăng ra ngoài hoặc bỏ dở công việc.' },
            { key: 'c', text: '{持|も}ち', meaningVi: 'mang ra ngoài (持ち出す)', noteVi: 'Nghĩa là mang tài liệu/đồ vật ra khỏi nhà/công ty.' },
            {
              key: 'd',
              text: '{引|ひ}っぱり',
              meaningVi: 'lôi ra (引っぱり出す)',
              noteVi: 'Đúng: タンスから古い服を引っぱり出す = lôi quần áo cũ từ trong tủ ra.',
            },
          ],
        },
        {
          id: 'mimi-m01-1-6',
          number: 6,
          prompt: '{重体|じゅうたい}の{祖父|そふ}は、{新|あたら}しい{薬|くすり}が{効|き}いて、{少|すこ}し(___){直|なお}した。',
          translationVi: 'Ông nội tôi đang nguy kịch nhưng nhờ thuốc mới có tác dụng nên sức khỏe đã khá lên (hồi phục lại) một chút.',
          correctKey: 'c',
          grammarPoint: '持ち直す（もちなおす）: hồi phục lại, khá lên (sức khỏe, thời tiết, kinh tế, tâm trạng)',
          explanationVi:
            '「持ち直す（もちなおす）」 là tự động từ mang nghĩa tình trạng đang xấu đi (bệnh tình, thời tiết, kinh tế, tâm trạng) dần quay trở lại chiều hướng tốt hơn.',
          options: [
            { key: 'a', text: 'あり', meaningVi: 'không có từ あり直す', noteVi: 'Không tồn tại động từ ghép này.' },
            { key: 'b', text: '{生|い}き', meaningVi: 'không có từ 生き直す', noteVi: 'Dùng 生き返る (sống lại), không dùng 生き直す.' },
            {
              key: 'c',
              text: '{持|も}ち',
              meaningVi: 'hồi phục, khá lên (持ち直す)',
              noteVi: 'Đúng: 少し持ち直した = tình trạng đã hồi phục/khá lên một chút.',
            },
            { key: 'd', text: '{治|なお}り', meaningVi: 'không có từ 治り直す', noteVi: 'Không tồn tại động từ ghép này.' },
          ],
        },
        {
          id: 'mimi-m01-1-7',
          number: 7,
          prompt: 'あまりの{寒|さむ}さにふるえ(___)。',
          translationVi: 'Vì quá lạnh nên tôi run bần bật (run cầm cập).',
          correctKey: 'a',
          grammarPoint: 'ふるえ上がる（ふるえあがる）: run rẩy dữ dội, run cầm cập (vì lạnh hoặc sợ hãi)',
          explanationVi:
            'Hậu tố 「〜上がる」 gắn sau động từ diễn tả trạng thái đạt đến mức độ cực điểm. 「ふるえ上がる」 nghĩa là run rẩy dữ dội đến tột độ vì quá lạnh hoặc quá sợ.',
          options: [
            {
              key: 'a',
              text: '{上|あ}がった',
              meaningVi: 'run cầm cập (ふるえ上がる)',
              noteVi: 'Đúng: 寒さにふるえ上がる = run bần bật vì lạnh.',
            },
            { key: 'b', text: '{合|あ}った', meaningVi: 'cùng nhau', noteVi: 'Không có từ ふるえ合う.' },
            { key: 'c', text: '{合|あ}わせた', meaningVi: 'khớp lại', noteVi: 'Không có từ ふるえ合わせる.' },
            { key: 'd', text: 'こんだ', meaningVi: 'vào sâu', noteVi: 'Không có từ ふるえ込む.' },
          ],
        },
        {
          id: 'mimi-m01-1-8',
          number: 8,
          prompt: '{二人|ふたり}は{同|おな}じバスに{乗|の}り(___)ことがきっかけで、{仲良|なかよ}くなった。',
          translationVi: 'Hai người trở nên thân thiết bắt nguồn từ lần tình cờ đi chung một chuyến xe buýt.',
          correctKey: 'b',
          grammarPoint: '乗り合わせる（のりあわせる）: tình cờ đi chung một chuyến xe/tàu/máy bay',
          explanationVi:
            'Hậu tố 「〜合わせる」 mang nghĩa "tình cờ trùng hợp" (như 居合わせる = tình cờ có mặt, 乗り合わせる = tình cờ đi chung chuyến xe/tàu).',
          options: [
            { key: 'a', text: '{合|あ}った', meaningVi: 'cùng nhau', noteVi: 'Không có động từ 乗り合う (chỉ có danh từ 乗り合いバス).' },
            {
              key: 'b',
              text: '{合|あ}わせた',
              meaningVi: 'tình cờ đi chung chuyến (乗り合わせる)',
              noteVi: 'Đúng: 同じバスに乗り合わせる = tình cờ ngồi chung chuyến xe buýt.',
            },
            { key: 'c', text: '{込|こ}んだ', meaningVi: 'bước lên xe / xông vào (乗り込む)', noteVi: 'Không mang nghĩa tình cờ gặp nhau đi chung.' },
            { key: 'd', text: '{込|こ}めた', meaningVi: 'nhét vào', noteVi: 'Không có từ 乗り込める.' },
          ],
        },
        {
          id: 'mimi-m01-1-9',
          number: 9,
          prompt: '{野党|やとう}は{与党|よとう}の{責任|せきにん}を{追及|ついきゅう}し、{解散|かいさん}に{追|お}い(___)。',
          translationVi: 'Đảng đối lập truy cứu trách nhiệm của đảng cầm quyền và dồn họ vào thế phải giải tán (Quốc hội).',
          correctKey: 'c',
          grammarPoint: '追い込む（おいこむ）: dồn vào đường cùng, ép vào tình thế phải làm gì',
          explanationVi:
            '「〜に追い込む（おいこむ）」 nghĩa là dồn đối phương vào bước đường cùng hoặc vào một tình thế bắt buộc (解散に追い込む = ép phải giải tán, 窮地に追い込む = dồn vào thế bí).',
          options: [
            { key: 'a', text: '{出|だ}した', meaningVi: 'đuổi ra ngoài (追い出す)', noteVi: 'Đi với trợ từ から (部屋から追い出す).' },
            { key: 'b', text: '{越|こ}した', meaningVi: 'vượt qua (追い越す)', noteVi: 'Đi với を (前の車を追い越す).' },
            {
              key: 'c',
              text: '{込|こ}んだ',
              meaningVi: 'dồn ép vào (追い込む)',
              noteVi: 'Đúng: 解散に追い込む = dồn vào thế phải giải tán.',
            },
            { key: 'd', text: 'ついた', meaningVi: 'đuổi kịp (追いつく)', noteVi: 'Tự động từ, mang nghĩa đuổi kịp đối thủ phía trước.' },
          ],
        },
        {
          id: 'mimi-m01-1-10',
          number: 10,
          prompt: '「{申|もう}し{訳|わけ}ありません、{村田|むらた}はただいま、{席|せき}をはずしております」\n「では、10{分|ぷん}ほどしたら、かけ(___)ます」',
          translationVi: '"Xin lỗi, hiện tại anh Murata đang rời khỏi chỗ ngồi."\n"Vậy thì khoảng 10 phút nữa tôi sẽ gọi điện lại."',
          correctKey: 'd',
          grammarPoint: 'かけ直す（かけなおす）: gọi điện lại (tha động từ)',
          explanationVi:
            'Hậu tố 「〜直す（なおす）」 (tha động từ) gắn sau động từ mang nghĩa "làm lại cho đúng/làm lại lần nữa". 「電話をかけ直す」 = gọi điện thoại lại. Chú ý tránh nhầm với 「直る（なおる）」 (tự động từ).',
          options: [
            { key: 'a', text: '{込|こ}み', meaningVi: 'chạy vội vào (駆け込む)', noteVi: 'Không dùng cho gọi điện lại.' },
            { key: 'b', text: '{出|だ}し', meaningVi: 'bắt đầu chạy (駆け出す)', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{直|なお}り', meaningVi: 'tự động từ (直る)', noteVi: 'Sai: Hậu tố làm lại luôn là tha động từ 「〜直す（なおす）」.' },
            {
              key: 'd',
              text: '{直|なお}し',
              meaningVi: 'gọi lại (かけ直す)',
              noteVi: 'Đúng: （電話を）かけ直します = tôi sẽ gọi lại sau.',
            },
          ],
        },
      ],
    },
    {
      id: 'mimi-m01-s2',
      code: 'II',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn động từ ghép phù hợp nhất về ngữ nghĩa để điền vào chỗ trống.',
      focusTag: 'Điền từ theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-m01-2-1',
          number: 1,
          prompt: '{講師|こうし}の{話|はな}し{方|かた}が{上手|じょうず}なので、すっかり{話|はなし}に(___)しまった。',
          translationVi: 'Vì cách nói chuyện của giảng viên rất lôi cuốn nên tôi đã bị cuốn hút hoàn toàn vào câu chuyện.',
          correctKey: 'b',
          grammarPoint: '話に引き込まれる（はなしにひきこまれる）: bị cuốn hút vào câu chuyện',
          explanationVi:
            '「引き込む（ひきこむ）」 nghĩa là kéo vào, lôi cuốn; dạng bị động 「〜に引き込まれる」 diễn tả việc bị mê hoặc, cuốn hút hoàn toàn vào câu chuyện, bộ phim, tác phẩm.',
          options: [
            { key: 'a', text: 'しみ{込|こ}んで', meaningVi: 'thấm sâu vào (染み込む)', noteVi: 'Dùng cho nước/vết bẩn/mùi hương thấm vào vật liệu.' },
            {
              key: 'b',
              text: '{引|ひ}き{込|こ}まれて',
              meaningVi: 'bị cuốn hút vào (引き込まれる)',
              noteVi: 'Đúng: すっかり話に引き込まれてしまった = bị cuốn hút hoàn toàn vào bài nói.',
            },
            { key: 'c', text: '{引|ひ}っ{込|こ}んで', meaningVi: 'rút lui vào trong (引っ込む)', noteVi: 'Nghĩa là lùi vào bên trong, ở ẩn.' },
            { key: 'd', text: '{差|さ}し{込|こ}まれて', meaningVi: 'bị cắm vào', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-m01-2-2',
          number: 2,
          prompt: '「お{断|ことわ}りします」「もう{一度|いちど}、(___)いただけませんか」',
          translationVi: '"Tôi xin phép từ chối." "Ngài không thể suy nghĩ lại một lần nữa sao?"',
          correctKey: 'd',
          grammarPoint: '考え直す（かんがえなおす）: suy nghĩ lại, cân nhắc lại',
          explanationVi:
            'Khi bị từ chối và muốn thuyết phục đối phương xem xét lại quyết định, ta dùng 「考え直す（かんがえなおす）」 (suy nghĩ lại).',
          options: [
            { key: 'a', text: '{思|おも}い{上|あ}がって', meaningVi: 'tự cao tự đại (思い上がる)', noteVi: 'Mang nghĩa tiêu cực là kiêu ngạo.' },
            { key: 'b', text: '{思|おも}い{込|こ}んで', meaningVi: 'đinh ninh, tưởng nhầm (思い込む)', noteVi: 'Tin chắc một cách chủ quan.' },
            { key: 'c', text: '{考|かんが}え{抜|ぬ}いて', meaningVi: 'suy nghĩ thấu đáo đến cùng (考え抜く)', noteVi: 'Không hợp sắc thái "suy nghĩ lại" với もう一度.' },
            {
              key: 'd',
              text: '{考|かんが}え{直|なお}して',
              meaningVi: 'suy nghĩ lại (考え直す)',
              noteVi: 'Đúng: もう一度、考え直していただけませんか = xin hãy cân nhắc lại một lần nữa.',
            },
          ],
        },
        {
          id: 'mimi-m01-2-3',
          number: 3,
          prompt: '{会議|かいぎ}で(___)ことをまとめ、メールで{関係者|かんけいしゃ}に{送|おく}った。',
          translationVi: 'Tôi đã tổng hợp lại những điều đã thống nhất trong cuộc họp và gửi email cho những người liên quan.',
          correctKey: 'd',
          grammarPoint: '申し合わせる（もうしあわせる）: thỏa thuận, bàn bạc thống nhất trước',
          explanationVi:
            '「申し合わせる（もうしあわせる）」 là động từ ghép mang nghĩa nhiều người cùng bàn bạc và đi đến thỏa thuận/thống nhất chung (会議で申し合わせたこと).',
          options: [
            { key: 'a', text: '{言|い}い{合|あ}った', meaningVi: 'cãi vã, tranh cãi nhau (言い合う)', noteVi: 'Thường mang nghĩa cãi nhau.' },
            { key: 'b', text: '{言|い}い{合|あ}わせた', meaningVi: 'thống nhất lời khai (言い合わせる)', noteVi: 'Thường dùng trong ngữ cảnh thống nhất lời nói dối/lời khai (口裏を合わせる).' },
            { key: 'c', text: '{申|もう}し{合|あ}った', meaningVi: 'không dùng dạng này', noteVi: 'Không tồn tại động từ 申し合う.' },
            {
              key: 'd',
              text: '{申|もう}し{合|あ}わせた',
              meaningVi: 'thống nhất, thỏa thuận (申し合わせる)',
              noteVi: 'Đúng: 会議で申し合わせたこと = những nội dung đã thống nhất trong cuộc họp.',
            },
          ],
        },
        {
          id: 'mimi-m01-2-4',
          number: 4,
          prompt: 'お{客様|きゃくさま}からの(___)には、ていねいに{答|こた}えるようにしましょう。',
          translationVi: 'Hãy cố gắng trả lời một cách lịch sự đối với những thắc mắc/yêu cầu hỏi đáp từ khách hàng.',
          correctKey: 'a',
          grammarPoint: '問い合わせ（といあわせ）: sự hỏi thăm thông tin, thắc mắc (từ 問い合わせる)',
          explanationVi:
            '「問い合わせ（といあわせ）」 là danh từ chuyển hóa từ động từ ghép 「問い合わせる」 (hỏi thăm thông tin, xác nhận với công ty/cơ quan). Cụm cực kỳ quen thuộc trong kinh doanh: 「お客様からの問い合わせ」.',
          options: [
            {
              key: 'a',
              text: '{問|と}い{合|あ}わせ',
              meaningVi: 'câu hỏi, thắc mắc (問い合わせ)',
              noteVi: 'Đúng: お客様からの問い合わせに答える = giải đáp thắc mắc của khách hàng.',
            },
            { key: 'b', text: '{話|はな}し{合|あ}わせ', meaningVi: 'không có từ này', noteVi: 'Không tồn tại danh từ 話し合わせ.' },
            { key: 'c', text: '{問|と}い{合|あ}い', meaningVi: 'không có từ này', noteVi: 'Không tồn tại danh từ 問い合い.' },
            { key: 'd', text: '{話|はな}し{合|あ}い', meaningVi: 'cuộc thảo luận (話し合い)', noteVi: 'Không đi với お客様からの〜に答える.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-m01-s3',
      code: 'III',
      instructionJp: '[[　　　]]の{言葉|ことば}に{意味|いみ}が{最|もっと}も{近|ちか}いものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ gần nghĩa nhất với phần được gạch chân (Đồng nghĩa).',
      focusTag: 'Từ đồng nghĩa (言い換え類義)',
      questions: [
        {
          id: 'mimi-m01-3-1',
          number: 1,
          prompt: 'そろそろ{練習|れんしゅう}を[[{切|き}り{上|あ}げる]]{時間|じかん}だ。',
          translationVi: 'Cũng sắp đến giờ kết thúc buổi luyện tập rồi.',
          correctKey: 'b',
          grammarPoint: '切り上げる（きりあげる）＝ 終える（おえる）: kết thúc, khép lại (công việc, buổi tập)',
          explanationVi:
            '「切り上げる（きりあげる）」 mang nghĩa dừng/kết thúc công việc hoặc hoạt động đang làm dở ở một điểm thích hợp (đồng nghĩa với 「終える」). (Chú ý nghĩa khác: làm tròn số lên trong toán học).',
          options: [
            { key: 'a', text: '{始|はじ}める', meaningVi: 'bắt đầu', noteVi: 'Trái nghĩa.' },
            {
              key: 'b',
              text: '{終|お}える',
              meaningVi: 'kết thúc',
              noteVi: 'Đúng: 練習を切り上げる = 練習を終える.',
            },
            { key: 'c', text: '{休憩|きゅうけい}する', meaningVi: 'nghỉ giải lao', noteVi: 'Chỉ nghỉ tạm giữa chừng, còn 切り上げる là dừng hẳn hôm đó.' },
            { key: 'd', text: '{集中|しゅうちゅう}する', meaningVi: 'tập trung', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-m01-3-2',
          number: 2,
          prompt: 'この{子|こ}は{本当|ほんとう}に[[{飲|の}み{込|こ}みのいい]]{子|こ}だ。',
          translationVi: 'Đứa trẻ này thực sự là một đứa trẻ tiếp thu rất nhanh.',
          correctKey: 'c',
          grammarPoint: '飲み込みがいい（のみこみがいい）＝ 理解が早い（りかいがはやい）: tiếp thu nhanh, sáng dạ',
          explanationVi:
            'Thành ngữ từ động từ ghép 「飲み込む」 (nuốt vào / lĩnh hội): 「飲み込みがいい／早い」 nghĩa là tiếp thu nhanh, hiểu bài nhanh, đồng nghĩa với 「理解が早い」.',
          options: [
            { key: 'a', text: '{好|す}き{嫌|きら}いがない', meaningVi: 'không kén ăn', noteVi: 'Bẫy nghĩa đen của 飲み込む (ăn uống).' },
            { key: 'b', text: 'よく{言|い}うことを{聞|き}く', meaningVi: 'ngoan ngoãn nghe lời', noteVi: 'Sai nghĩa.' },
            {
              key: 'c',
              text: '{理解|りかい}が{早|はや}い',
              meaningVi: 'hiểu nhanh, tiếp thu nhanh',
              noteVi: 'Đúng: 飲み込みがいい = 理解が早い.',
            },
            { key: 'd', text: '{集中力|しゅうちゅうりょく}がある', meaningVi: 'có khả năng tập trung', noteVi: 'Khác nghĩa với khả năng tiếp thu/lĩnh hội.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-m01-s4',
      code: 'IV',
      instructionJp: '{次|つぎ}の{言葉|ことば}の{使|つか}い{方|かた}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn câu sử dụng động từ ghép cho sẵn đúng và tự nhiên nhất (Cách dùng từ — 用法).',
      focusTag: 'Cách dùng từ (用法)',
      questions: [
        {
          id: 'mimi-m01-4-1',
          number: 1,
          targetWord: 'わき{上|あ}がる',
          prompt: '「わき{上|あ}がる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Khi ở một mình trong phòng, nỗi buồn lại trào dâng lên trong lòng tôi.',
          correctKey: 'c',
          grammarPoint: 'わき上がる（湧き上がる）: trào dâng (cảm xúc, tiếng vỗ tay, mây)',
          explanationVi:
            '「わき上がる（湧き上がる）」 diễn tả cảm xúc (悲しみ, 喜び, 怒り), tiếng hoan hô (歓声), hay đám mây từ từ dâng trào lên mạnh mẽ từ bên trong.\n- Câu a: Cát bụi bị gió thổi bay lên dùng 「舞い上がる（まいあがる）」.\n- Câu b: Người vui sướng nhảy cẫng lên dùng 「飛び上がる（とびあがる）」.\n- Câu d: Nước sôi lên dùng 「沸く（わく）」 (お湯がわいた), không dùng わき上がる.',
          options: [
            {
              key: 'a',
              text: '{強|つよ}い{風|かぜ}が{吹|ふ}き、{砂|すな}が[[わき{上|あ}がって]]しまった。',
              noteVi: 'Sai: Cát bụi bay cuộn lên trời dùng 「舞い上がって（まいあがって）」.',
            },
            {
              key: 'b',
              text: '{合格|ごうかく}がわかった{瞬間|しゅんかん}、うれしくて[[わき{上|あ}がった]]。',
              noteVi: 'Sai: Chủ ngữ là người vui mừng nhảy cẫng lên dùng 「飛び上がった」 (còn わき上がる chủ ngữ là cảm xúc: 喜びがわき上がった).',
            },
            {
              key: 'c',
              text: '{部屋|へや}で{一人|ひとり}になると、{悲|かな}しみが[[わき{上|あ}がって]]きた。',
              noteVi: 'Đúng: 悲しみがわき上がってくる = nỗi buồn trào dâng lên.',
            },
            {
              key: 'd',
              text: 'お{湯|ゆ}が[[わき{上|あ}がった]]から、お{茶|ちゃ}にしましょう。',
              noteVi: 'Sai: Nước sôi dùng 「お湯が沸いた（わいた）」.',
            },
          ],
        },
        {
          id: 'mimi-m01-4-2',
          number: 2,
          targetWord: 'くり{上|あ}げる',
          prompt: '「くり{上|あ}げる」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi đã quyết định đẩy lịch trình sớm lên và về nước sớm hơn 1 ngày.',
          correctKey: 'a',
          grammarPoint: 'くり上げる（繰り上げる）: đẩy sớm lên (lịch trình, thời hạn) / đôn lên (thứ hạng)',
          explanationVi:
            '「くり上げる（繰り上げる）」 nghĩa là dời thời gian/lịch trình sớm hơn dự định (予定をくり上げる) hoặc đôn thứ hạng lên. Trái nghĩa với 「繰り下げる」 (lùi lại).\n- Câu b: Lật tờ lịch sang tháng mới dùng 「めくる」.\n- Câu c: Làm tròn số lên sau dấu phẩy trong toán học dùng 「切り上げる（きりあげる）」 (bẫy cực hay thi giữa くり上げる và きり上げる!).\n- Câu d: Cộng dồn/tính lại con số dùng 「数え直す / 計算し直す」.',
          options: [
            {
              key: 'a',
              text: '{予定|よてい}を[[くり{上|あ}げて]]、1{日|にち}{早|はや}く{帰国|きこく}することにした。',
              noteVi: 'Đúng: 予定をくり上げる = đẩy lịch trình sớm hơn dự kiến.',
            },
            {
              key: 'b',
              text: '{月|つき}が{変|か}わったから、カレンダーを[[くり{上|あ}げて]]ください。',
              noteVi: 'Sai: Lật tờ lịch dùng 「カレンダーをめくる」.',
            },
            {
              key: 'c',
              text: '{平均点|へいきんてん}を{出|だ}すとき、{小数点|しょうすうてん}{以下|いか}は[[くり{上|あ}げて]]ください。',
              noteVi: 'Sai (bẫy kinh điển!): Làm tròn số lên là 「切り上げる（きりあげる）」, không phải くり上げる.',
            },
            {
              key: 'd',
              text: '{計算|けいさん}が{合|あ}わないので、もう{一度|いちど}{数字|すうじ}を{一|ひと}つ{一|ひと}つ[[くり{上|あ}げて]]みた。',
              noteVi: 'Sai: Kiểm tra/tính lại từng số dùng 「数え直して」 hoặc 「足し直して」.',
            },
          ],
        },
        {
          id: 'mimi-m01-4-3',
          number: 3,
          targetWord: '{投|な}げ{出|だ}す',
          prompt: '「{投|な}げ{出|だ}す」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Con gái tôi cứ gặp bài toán hơi khó một chút là lập tức bỏ cuộc giữa chừng.',
          correctKey: 'c',
          grammarPoint: '投げ出す（なげだす）: bỏ dở giữa chừng, từ bỏ trách nhiệm / duỗi thẳng chân',
          explanationVi:
            '「投げ出す（なげだす）」 mang nghĩa bóng rất phổ biến ở N2 là "bỏ cuộc, vứt bỏ giữa chừng không chịu làm tiếp" (仕事を投げ出す, 勉強を投げ出す). Ngoài ra còn có nghĩa duỗi thẳng chân ra phía trước (足を投げ出す) hoặc bị văng ra khỏi xe khi tai nạn.\n- Câu a: Ném bóng cho bạn chỉ cần dùng 「投げる」.\n- Câu b: Đuổi chồng ra khỏi nhà dùng 「追い出す（おいだす）」.\n- Câu d: Lấy file ra khỏi hộp dùng 「取り出す（とりだす）」.',
          options: [
            {
              key: 'a',
              text: '{子|こ}どもは{悔|くや}しそうにボールを{友|とも}だちに[[{投|な}げ{出|だ}した]]。',
              noteVi: 'Sai: Ném bóng cho bạn dùng 「投げた」 hoặc 「投げ返した」.',
            },
            {
              key: 'b',
              text: '{怒|おこ}った{妻|つま}は「もう{帰|かえ}ってこなくていい」と{夫|おっと}を[[{投|な}げ{出|だ}した]]。',
              noteVi: 'Sai: Đuổi ai ra khỏi nhà dùng 「追い出した（おいだした）」.',
            },
            {
              key: 'c',
              text: '{娘|むすめ}は{問題|もんだい}がちょっと{難|むずか}しいと、すぐ[[{投|な}げ{出|だ}して]]しまう。',
              noteVi: 'Đúng: すぐ投げ出してしまう = lập tức bỏ dở, bỏ cuộc giữa chừng.',
            },
            {
              key: 'd',
              text: '{箱|はこ}の{中|なか}から{青|あお}いファイルを[[{投|な}げ{出|だ}して]]ください。',
              noteVi: 'Sai: Lấy đồ ra khỏi hộp dùng 「取り出して（とりだして）」.',
            },
          ],
        },
        {
          id: 'mimi-m01-4-4',
          number: 4,
          targetWord: '{割|わ}り{込|こ}む',
          prompt: '「{割|わ}り{込|こ}む」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Dù có đông đúc đến đâu thì việc chen ngang vào hàng cũng không được phép.',
          correctKey: 'b',
          grammarPoint: '割り込む（わりこむ）: chen ngang (vào hàng, vào cuộc nói chuyện, vào làn xe)',
          explanationVi:
            '「割り込む（わりこむ）」 nghĩa là chen ngang vào giữa một hàng người đang xếp hàng (列に割り込む), chen vào cuộc trò chuyện (話に割り込む), hoặc tạt đầu/chen vào làn xe.\n- Câu a: Chen chúc bước lên tàu điện đông đúc dùng 「乗り込む」 hoặc 「乗る」.\n- Câu c: Khắc sâu vào tim dùng 「胸に刻まれている / 胸に焼き付いている」.\n- Câu d: Ánh nắng chiếu tràn vào phòng dùng 「差し込んで（さしこんで）」.',
          options: [
            {
              key: 'a',
              text: '{込|こ}んだ{電車|でんしゃ}にやっと[[{割|わ}り{込|こ}む]]ことができた。',
              noteVi: 'Sai: Lên tàu điện đông dùng 「乗る」 hoặc 「乗り込む」 (割り込む là chen vào giữa khoảng trống/hàng).',
            },
            {
              key: 'b',
              text: '{込|こ}んでいても、{列|れつ}に[[{割|わ}り{込|こ}む]]ことは{許|ゆる}されない。',
              noteVi: 'Đúng: 列に割り込む = chen ngang vào hàng.',
            },
            {
              key: 'c',
              text: '{国|くに}を{出|で}るとき{母|はは}に{言|い}われたことが、{胸|むね}に[[{割|わ}り{込|こ}んで]]いる。',
              noteVi: 'Sai: Lời mẹ dặn khắc sâu trong tim dùng 「胸に刻まれている」 hoặc 「心に残っている」.',
            },
            {
              key: 'd',
              text: '{部屋|へや}いっぱいに{太陽|たいよう}の{光|ひかり}が[[{割|わ}り{込|こ}んで]]、{暖|あたた}かそうだ。',
              noteVi: 'Sai: Ánh sáng chiếu vào phòng dùng 「差し込んで（さしこんで）」.',
            },
          ],
        },
        {
          id: 'mimi-m01-4-5',
          number: 5,
          targetWord: '{巻|ま}き{込|こ}む',
          prompt: '「{巻|ま}き{込|こ}む」の{使|つか}い{方|かた}として{最|もっと}もよいものを{選|えら}びなさい。',
          translationVi: 'Tôi đã bị cuốn vào (vạ lây) một vụ tai nạn và bị thương.',
          correctKey: 'd',
          grammarPoint: '事故に巻き込まれる（じこにまきこまれる）: bị cuốn vào, bị vạ lây (tai nạn, rắc rối, chiến tranh)',
          explanationVi:
            '「巻き込む（まきこむ）」 mang nghĩa kéo ai đó vào rắc rối/sự cố; dạng bị động 「〜に巻き込まれる」 mang sắc thái **bị động, tiêu cực** (bị vạ lây vào tai nạn, vụ án, tranh chấp: 事故に巻き込まれる, 事件に巻き込まれる).\n- Câu a: Bị cuốn hút vào câu chuyện dùng 「話に引き込まれ」.\n- Câu b: Đắm chìm/dồn tâm huyết vào nghiên cứu mới dùng 「打ち込んでいる」 hoặc 「取り組んでいる」.\n- Câu c: Bị sếp giao đột xuất công việc dùng 「仕事を押し付けられ」 hoặc 「仕事を任され」.',
          options: [
            {
              key: 'a',
              text: '{話|はなし}に[[{巻|ま}き{込|こ}まれ]]、{時|とき}がたつのを{忘|わす}れてしまった。',
              noteVi: 'Sai: Bị cuốn hút vào câu chuyện dùng 「話に引き込まれ」.',
            },
            {
              key: 'b',
              text: '{父|ちち}は{新|あたら}しい{研究|けんきゅう}に[[{巻|ま}き{込|こ}まれて]]いるそうだ。',
              noteVi: 'Sai: Miệt mài nghiên cứu dùng 「打ち込んでいる」 hoặc 「取り組んでいる」.',
            },
            {
              key: 'c',
              text: '{急|きゅう}に{上司|じょうし}から{仕事|しごと}を[[{巻|ま}き{込|こ}まれ]]、{残業|ざんぎょう}しなければならなくなった。',
              noteVi: 'Sai: Bị giao/đẩy việc đột xuất dùng 「押し付けられ」 hoặc 「頼まれ」.',
            },
            {
              key: 'd',
              text: '{事故|じこ}に[[{巻|ま}き{込|こ}まれて]]けがをしてしまった。',
              noteVi: 'Đúng: 事故に巻き込まれる = bị cuốn vào/vạ lây vụ tai nạn.',
            },
          ],
        },
      ],
    },
  ],
};
