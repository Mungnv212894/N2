import type { ReadingUnit } from '../../types/content';

export const shinkanzenDokkaiPart03InfoSearch: ReadingUnit = {
  id: 'shinkanzen-dokkai-p3-info-search',
  bookId: 'shinkanzen-dokkai',
  kind: 'reading',
  titleJp: '{第|だい}3{部|ぶ} {実戦問題|じっせんもんだい} 4. {情報検索|じょうほうけんさく}',
  titleVi: 'Phần 3 · Đề thực chiến 4: Tìm kiếm thông tin (情報検索)',
  subtitle:
    '7 bài đọc thực tế dạng đề thi JLPT N2 (例題32–33 & 練習66–70, 14 câu hỏi) gồm thông báo hành chính, bảng giá khách sạn, hướng dẫn đăng ký, tờ rơi, hướng dẫn trồng cây, lịch trường đại học & danh sách ký túc xá',
  sourcePages: 'Sách tr. 161–177 (PDF tr. 166–182)',
  introNoteJp:
    '{情報検索|じょうほうけんさく}は、{広告|こうこく}、パンフレット、お{知|し}らせ、{情報誌|じょうほうし}、ビジネス{文書|ぶんしょ}などの{実用的|じつようてき}な{文章|ぶんしょう}（{情報素材|じょうほうそざい}）の{中|なか}から、{必要|ひつよう}な{情報|じょうほう}を{探|さが}し{出|だ}す{問題|もんだい}である。{問題文|もんだいぶん}・{問|と}い・{選択肢|せんたくし}のキーワードから{本文|ほんぶん}の{該当箇所|がいとうかしょ}を素早（すばや）く{探|さが}そう。',
  introNoteVi:
    'Ở phần Thực chiến 4 — Tìm kiếm thông tin (情報検索), hãy đọc câu hỏi và 4 lựa chọn TRƯỚC để khoanh vùng điều kiện (ngày giờ, đối tượng, chi phí, ngoại lệ), sau đó quét nhanh vào bảng biểu hoặc đề mục tương ứng trong văn bản. Luôn chú ý các dòng chữ nhỏ có dấu ＊, ※, ( ) hoặc ghi chú cuối bảng!',
  passages: [
    // =========================================================================
    // 例題 32
    // =========================================================================
    {
      id: 'dokkai-p3-info-ex32',
      badge: '例題 32 · お知らせ',
      titleVi: 'Thông báo của Tòa thị chính Minami: Khi ốm đau đột xuất vào ngày nghỉ/ban đêm',
      strategyTipJp:
        '{問|と}い1は「{日曜日|にちようび}の{午後|ごご}8{時頃|じごろ}・{高熱|こうねつ}」、{問|と}い2は「12{月|がつ}31{日|にち}{午後|ごご}6{時頃|じごろ}・{歯|は}が{痛|いた}い」がキーワード。「■{休日等夜間急病診療所|きゅうじつとうやかんきゅうびょうしんりょうじょ}」「■{当番医|とうばんい}」「■{休日等歯科急病診療所|きゅうじつとうしかきゅうびょうしんりょうじょ}」の{受付時間|うけつけじかん}と{注意書|ちゅういが}きを{確認|かくにん}しよう。',
      strategyTipVi:
        'Chú ý đối chiếu đúng triệu chứng (sốt cao vs đau răng) và khung giờ khám! Đừng nhầm số FAX với số điện thoại, và chú ý giờ kết thúc tiếp nhận (30 phút trước khi đóng cửa) cũng như các dịch vụ đang tạm ngừng.',
      keywordsJp: ['{休日等夜間急病診療所|きゅうじつとうやかんきゅうびょうしんりょうじょ}', '{当番医|とうばんい}', '{年末年始|ねんまつねんし}', '{歯科|しか}', '{健康保険証|けんこうほけんしょう}'],
      themeVi: 'Hướng dẫn tìm cơ sở y tế khám cấp cứu ban đêm, ngày lễ và dịp cuối năm tại thành phố Minami',
      paragraphs: [
        {
          id: 'p3info-ex32-p1',
          sentences: [
            {
              id: 'p3info-ex32-p1-s1',
              jp: 'みなみ{市役所|しやくしょ}からのお{知|し}らせ ／ ―もしも{急病|きゅうびょう}のときは― ／ {休日|きゅうじつ}、{夜間|やかん}に{受診|じゅしん}できる{機関|きかん}',
              vi: 'Thông báo từ Tòa thị chính Minami / — Khi bị ốm đau đột xuất — / Các cơ sở có thể khám vào ngày nghỉ, ban đêm.',
              roleTag: 'Tiêu đề thông báo',
            },
          ],
        },
        {
          id: 'p3info-ex32-p2',
          sentences: [
            {
              id: 'p3info-ex32-p2-s1',
              jp: '・・・・{熱|ねつ}が{出|で}た！・・・・ ／ ■{休日等夜間急病診療所|きゅうじつとうやかんきゅうびょうしんりょうじょ}（みなみ{保健所|ほけんじょ}2{階|かい}） ☎329-6522 FAX:329-6521',
              vi: '・・・・Khi bị sốt!・・・・ / ■ Phòng khám cấp cứu ban đêm ngày nghỉ (Tầng 2 Trung tâm Y tế Minami) ĐT: 329-6522 FAX: 329-6521.',
              roleTag: 'Mục 1: Sốt — Phòng khám ban đêm',
            },
            {
              id: 'p3info-ex32-p2-s2',
              jp: '【{診療科目|しんりょうかもく}】{内科|ないか}、{小児科|しょうにか}、{外科|げか}、{耳鼻咽喉科|じびいんこうか}',
              vi: '【Chuyên khoa】Nội khoa, Nhi khoa, Ngoại khoa, Tai Mũi Họng.',
            },
            {
              id: 'p3info-ex32-p2-s3',
              jp: '○{平日夜間|へいじつやかん} ＝ {午後|ごご}7{時|じ}30{分|ふん}〜10{時|じ}30{分|ふん} ／ ○{土曜日|どようび} ＝ {午後|ごご}5{時|じ}〜10{時|じ} ／ ○{日曜日|にちようび}・{祝日|しゅくじつ}・{年末年始|ねんまつねんし} ＝ {午前|ごぜん}9{時|じ}〜{午後|ごご}10{時|じ}',
              vi: '○ Đêm ngày thường: 19:30–22:30 / ○ Thứ Bảy: 17:00–22:00 / ○ Chủ Nhật, ngày lễ, cuối năm & đầu năm: 09:00–22:00.',
              roleTag: 'Giờ khám Chủ Nhật (tới 22:00)',
            },
            {
              id: 'p3info-ex32-p2-s4',
              jp: '※ {診療受付|しんりょううけつけ}は{診療終了時間|しんりょうしゅうりょうじかん}の30{分前|ぷんまえ}までです。 ／ ※ {健康保険証|けんこうほけんしょう}・その他の{医療証|いりょうしょう}（コピー{不可|ふか}）を{必|かなら}ず{持参|じさん}してください。',
              vi: '※ Tiếp nhận khám đến trước giờ kết thúc 30 phút. / ※ Nhất định mang theo Thẻ bảo hiểm y tế và các giấy chứng nhận y tế khác (không chấp nhận bản photo).',
            },
          ],
        },
        {
          id: 'p3info-ex32-p3',
          sentences: [
            {
              id: 'p3info-ex32-p3-s1',
              jp: '■{当番医|とうばんい}：{休日等夜間急病診療所|きゅうじつとうやかんきゅうびょうしんりょうじょ}がご{自宅|じたく}から{遠|とお}い{方|かた}には、{近|ちか}くの{当番医|とうばんい}を{紹介|しょうかい}します。みなみ{市急病医療情報|しきゅうびょういりょうじょうほう}センターにご{連絡|れんらく}ください。☎329-5754',
              vi: '■ Bác sĩ trực phiên: Đối với người nhà xa Phòng khám cấp cứu ban đêm ngày nghỉ, chúng tôi sẽ giới thiệu bác sĩ trực gần nhà. Xin liên hệ Trung tâm thông tin y tế cấp cứu thành phố Minami. ĐT: 329-5754.',
              roleTag: 'Mục 2: Bác sĩ trực phiên',
            },
            {
              id: 'p3info-ex32-p3-s2',
              jp: '○{日曜日|にちようび}・{祝日|しゅくじつ}・{年末年始|ねんまつねんし} ＝ {午前|ごぜん}9{時|じ}〜{午後|ごご}5{時|じ}（※ {診療受付|しんりょううけつけ}は4{時|じ}30{分|ふん}まで。{健康保険証等|けんこうほけんしょうとう}を{必|かなら}ず{持参|じさん}）',
              vi: '○ Chủ Nhật, ngày lễ, cuối/đầu năm: 09:00–17:00 (※ Tiếp nhận đến 16:30. Nhất định mang theo thẻ bảo hiểm y tế...).',
            },
          ],
        },
        {
          id: 'p3info-ex32-p4',
          sentences: [
            {
              id: 'p3info-ex32-p4-s1',
              jp: '・・・・{歯|は}が{痛|いた}い！・・・・ ／ ■{休日等歯科急病診療所|きゅうじつとうしかきゅうびょうしんりょうじょ}（みなみ{保健所|ほけんじょ}3{階|かい}） ☎329-6191',
              vi: '・・・・Khi bị đau răng!・・・・ / ■ Phòng khám nha khoa cấp cứu ngày nghỉ (Tầng 3 Trung tâm Y tế Minami) ĐT: 329-6191.',
              roleTag: 'Mục 3: Đau răng',
            },
            {
              id: 'p3info-ex32-p4-s2',
              jp: '○{日曜日|にちようび}・{祝日|しゅくじつ}・{年末年始|ねんまつねんし} ＝ {午前|ごぜん}9{時|じ}〜{午後|ごご}5{時|じ}（※ {診療受付|しんりょううけつけ}は4{時|じ}30{分|ふん}まで。{健康保険証等|けんこうほけんしょうとう}を{必|かなら}ず{持参|じさん}）',
              vi: '○ Chủ Nhật, ngày lễ, cuối/đầu năm: 09:00–17:00 (※ Tiếp nhận đến 16:30. Nhất định mang theo thẻ bảo hiểm y tế...).',
            },
            {
              id: 'p3info-ex32-p4-s3',
              jp: '○{平日|へいじつ}、{土曜日|どようび}も{含|ふく}め{夜間急病|やかんきゅうびょう}は、みなみ{市歯科医情報|ししかいじょうほう}センターにご{相談|そうだん}ください。☎329-6196',
              vi: '○ Trường hợp cấp cứu ban đêm bao gồm cả ngày thường và thứ Bảy, xin vui lòng trao đổi với Trung tâm thông tin nha sĩ thành phố Minami. ĐT: 329-6196.',
              roleTag: 'Cấp cứu răng ban đêm',
            },
            {
              id: 'p3info-ex32-p4-s4',
              jp: '■{歯科当番医制度|しかとうばんいせいど}は{現在休止|げんざいきゅうし}しております。',
              vi: '■ Chế độ bác sĩ nha khoa trực phiên hiện đang tạm ngưng.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問 1 (Chủ Nhật 20:00, sốt cao)',
          contentJp: '{休日等夜間急病診療所|きゅうじつとうやかんきゅうびょうしんりょうじょ}（{日曜|にちよう} 9:00〜22:00、{受付|うけつけ}21:30まで）＋ {健康保険証持参|けんこうほけんしょうじさん}',
          contentVi: '20:00 tối Chủ Nhật: Bác sĩ trực (17:00 hết giờ) đã nghỉ, chỉ còn Phòng khám cấp cứu ban đêm ngày nghỉ (mở đến 22:00).',
          accent: 'main',
        },
        {
          label: '問 2 (31/12 lúc 18:00, đau răng)',
          contentJp: '{休日等歯科急病診療所|きゅうじつとうしかきゅうびょうしんりょうじょ}は17:00まで → {夜間急病|やかんきゅうびょう}は「みなみ{市歯科医情報|ししかいじょうほう}センター」に{相談|そうだん}',
          contentVi: '18:00 ngày 31/12 đã quá 17:00; nha khoa trực phiên tạm ngưng → gọi Trung tâm thông tin nha sĩ thành phố Minami.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{急病|きゅうびょう}（{発熱|はつねつ}）で{日曜夜|にちようよる}8{時|じ}なら「{休日等夜間急病診療所|きゅうじつとうやかんきゅうびょうしんりょうじょ}」へ{健康保険証|けんこうほけんしょう}を{持|も}って{行|い}き、12{月|がつ}31{日午後|にちごご}6{時|じ}の{歯痛|しつう}なら「みなみ{市歯科医情報|ししかいじょうほう}センター」に{電話相談|でんわそうだん}する。',
      summaryVi:
        'Sốt cao lúc 20:00 Chủ Nhật: mang thẻ bảo hiểm y tế đến Phòng khám cấp cứu ban đêm ngày nghỉ. Đau răng lúc 18:00 ngày 31/12: gọi Trung tâm thông tin nha sĩ thành phố Minami để được tư vấn.',
      readingTipsVi: [
        'Luôn đối chiếu mốc giờ với giờ tiếp nhận (受付時間), ví dụ 20:00 thì 当番医 (đến 17:00) đã đóng cửa.',
        'Chú ý phân biệt 「329-6521」 là số FAX chứ không phải số điện thoại tư vấn.',
      ],
      vocabNotes: [
        {
          term: '当番医',
          reading: 'とうばんい',
          type: 'vocab',
          meaningVi: 'bác sĩ trực phiên (theo lịch luân phiên ngày nghỉ)',
        },
        {
          term: '年末年始',
          reading: 'ねんまつねんし',
          type: 'vocab',
          meaningVi: 'dịp cuối năm và đầu năm mới',
        },
        {
          term: '持参する',
          reading: 'じさんする',
          type: 'vocab',
          meaningVi: 'mang theo bên mình',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-info-ex32-q1',
          number: 1,
          promptJp: '{日曜日|にちようび}の{午後|ごご}8{時頃|じごろ}、{祖母|そぼ}が{急|きゅう}に{高熱|こうねつ}を{出|だ}した。{医者|いしゃ}に{診|み}てもらうにはどうすればいいか。',
          promptVi: 'Khoảng 8 giờ tối Chủ Nhật, bà nội đột nhiên bị sốt cao. Để được bác sĩ khám thì phải làm thế nào?',
          correctKey: '3',
          evidenceSentenceIds: ['p3info-ex32-p2-s3', 'p3info-ex32-p2-s4'],
          explanationVi:
            'Chủ Nhật lúc 20:00: Phòng khám cấp cứu ban đêm ngày nghỉ mở đến 22:00 (nhận đến 21:30), cần mang theo thẻ bảo hiểm y tế (健康保険証). Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '329-6521に{電話|でんわ}をかけて、{相談|そうだん}する。',
              meaningVi: 'Gọi điện đến số 329-6521 để hỏi.',
              noteVi: 'Sai: 329-6521 là số FAX.',
            },
            {
              key: '2',
              text: '329-5754に{電話|でんわ}をかけて、{相談|そうだん}する。',
              meaningVi: 'Gọi điện đến số 329-5754 để hỏi.',
              noteVi: 'Sai: Số này giới thiệu 当番医 (chỉ làm việc đến 17:00 ngày Chủ Nhật).',
            },
            {
              key: '3',
              text: '{健康保険証|けんこうほけんしょう}を{持|も}って、{休日等夜間急病診療所|きゅうじつとうやかんきゅうびょうしんりょうじょ}へ{行|い}く。',
              meaningVi: 'Mang theo thẻ bảo hiểm y tế đến Phòng khám cấp cứu ban đêm ngày nghỉ.',
              noteVi: 'Đúng: Chủ Nhật mở đến 22:00 và bắt buộc mang theo 健康保険証.',
            },
            {
              key: '4',
              text: '{健康保険証|けんこうほけんしょう}を{持|も}って、{当番医|とうばんい}に{行|い}く。',
              meaningVi: 'Mang theo thẻ bảo hiểm y tế đến bác sĩ trực phiên.',
              noteVi: 'Sai: Bác sĩ trực phiên chỉ khám đến 17:00 Chủ Nhật.',
            },
          ],
        },
        {
          id: 'dokkai-p3-info-ex32-q2',
          number: 2,
          promptJp: '12{月|がつ}31{日午後|にちごご}6{時頃|じごろ}、{急|きゅう}に{歯|は}が{痛|いた}くなり、がまんできなくなった。{歯医者|はいしゃ}に{診|み}てもらうにはどうすればいいか。',
          promptVi: 'Khoảng 6 giờ chiều ngày 31/12, đột nhiên bị đau răng không chịu nổi. Muốn khám nha sĩ phải làm thế nào?',
          correctKey: '4',
          evidenceSentenceIds: ['p3info-ex32-p4-s2', 'p3info-ex32-p4-s3', 'p3info-ex32-p4-s4'],
          explanationVi:
            'Ngày 31/12 là 年末年始: Phòng khám nha khoa cấp cứu chỉ mở đến 17:00, chế độ nha khoa trực phiên đã tạm ngưng. Do đó lúc 18:00 cần gọi みなみ市歯科医情報センター (329-6196). Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{健康保険証|けんこうほけんしょう}を{持|も}って、{休日等歯科急病診療所|きゅうじつとうしかきゅうびょうしんりょうじょ}へ{行|い}く。',
              meaningVi: 'Mang thẻ bảo hiểm đến Phòng khám nha khoa cấp cứu ngày nghỉ.',
              noteVi: 'Sai: Phòng khám này chỉ mở đến 17:00 (đã quá 18:00).',
            },
            {
              key: '2',
              text: '{健康保険証|けんこうほけんしょう}を{持|も}って、{歯科当番医|しかとうばんい}へ{行|い}く。',
              meaningVi: 'Mang thẻ bảo hiểm đến bác sĩ nha khoa trực phiên.',
              noteVi: 'Sai: Chế độ 歯科当番医 hiện đang tạm ngưng.',
            },
            {
              key: '3',
              text: 'みなみ{市急病医療情報|しきゅうびょういりょうじょうほう}センターに{電話|でんわ}をかけて、{相談|そうだん}する。',
              meaningVi: 'Gọi điện đến Trung tâm thông tin y tế cấp cứu thành phố Minami.',
              noteVi: 'Sai: Đây là trung tâm dành cho bệnh thông thường, không phải nha khoa.',
            },
            {
              key: '4',
              text: 'みなみ{市歯科医情報|ししかいじょうほう}センターに{電話|でんわ}をかけて、{相談|そうだん}する。',
              meaningVi: 'Gọi điện đến Trung tâm thông tin nha sĩ thành phố Minami để tư vấn.',
              noteVi: 'Đúng: Khớp với 「夜間急病は、みなみ市歯科医情報センターにご相談ください」.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 例題 33
    // =========================================================================
    {
      id: 'dokkai-p3-info-ex33',
      badge: '例題 33 · 表・リスト',
      titleVi: 'Bảng hướng dẫn cơ sở lưu trú khu vực hồ Suginoko (宿泊施設：杉ノ湖地区)',
      strategyTipJp:
        '{表|ひょう}の{問題|もんだい}は、{問|と}いの{条件|じょうけん}を1つずつ{項目|こうもく}にあてはめて{絞|しぼ}り{込|こ}むのが鉄則。{問|と}い1は「{天然温泉|てんねんおんせん}○」かつ「{日帰|ひがえ}り{入浴|にゅうよく}（{貸切風呂含|かしきりぶろふく}む）」、{問|と}い2は「{天然温泉|てんねんおんせん}○」「1{泊|ぱく}10,000{円以下|えんいか}」「{料理自慢|りょうりじまん}」で{絞|しぼ}ろう。',
      strategyTipVi:
        'Với bài dạng bảng biểu (10 khách sạn/lữ quán), đừng đọc hết cả bảng! Hãy lọc theo từng cột điều kiện: (1) cột 天然温泉 có dấu ○; (2) cột giá 朝夕食つき1泊; (3) cột おすすめ xem từ khóa 日帰り hoặc 料理が自慢.',
      keywordsJp: ['{天然温泉|てんねんおんせん}', '{日帰|ひがえ}り{入浴|にゅうよく}', '1{泊|ぱく}10,000{円以下|えんいか}', '{料理|りょうり}が{自慢|じまん}'],
      themeVi: 'Tra cứu bảng thông tin 10 cơ sở lưu trú ở khu du lịch Suginoko theo điều kiện cụ thể',
      paragraphs: [
        {
          id: 'p3info-ex33-p1',
          sentences: [
            {
              id: 'p3info-ex33-p1-s1',
              jp: '{宿泊施設|しゅくはくしせつ}：{杉ノ湖地区|すぎのこちく}（①〜⑤）\n①{杉ノ湖高原|すぎのここうげん}ホテル（300{人|にん}・60{部屋|へや}｜{天然温泉|てんねんおんせん}：○｜{朝夕食|あさゆうしょく}つき1{泊|ぱく}：12,000〜15,000{円|えん}）：{乳白色|にゅうはくしょく}の{露天風呂|ろてんぶろ}、{土地|とち}の{野菜|やさい}や{魚|さかな}を{使|つか}ったおいしい{料理|りょうり}でおくつろぎください。',
              vi: '① Khách sạn Suginoko Kogen (300 khách / 60 phòng | Suối nước nóng tự nhiên: ○ | 12.000–15.000 yên gồm 2 bữa): Tắm lộ thiên màu trắng sữa, thư giãn cùng món ăn ngon từ rau và cá địa phương.',
              roleTag: 'Cơ sở ①–⑤',
            },
            {
              id: 'p3info-ex33-p1-s2',
              jp: '②{杉ノ湖大西|すぎのこおおにし}ホテル（220{人|にん}・44{部屋|へや}｜{天然温泉|てんねんおんせん}：○｜{朝夕食|あさゆうしょく}つき1{泊|ぱく}：13,000〜40,000{円|えん}）：{自家栽培|じかさいばい}の{野菜|やさい}を{使|つか}った{料理|りょうり}が{好評|こうひょう}です。{日帰|ひがえ}り{入浴|にゅうよく}（{大人|おとな}1,000{円|えん}{小人|こども}800{円|えん}）もございます。',
              vi: '② Khách sạn Suginoko Onishi (220 khách / 44 phòng | Suối nước nóng tự nhiên: ○ | 13.000–40.000 yên): Món ăn dùng rau tự trồng được đánh giá cao. Có cả dịch vụ tắm trong ngày (người lớn 1.000 yên, trẻ em 800 yên).',
              roleTag: '② Có tắm ngày & suối nóng',
            },
            {
              id: 'p3info-ex33-p1-s3',
              jp: '③パークロッジ（220{人|にん}・44{部屋|へや}｜{天然温泉|てんねんおんせん}：なし｜8,000〜12,000{円|えん}）：お{部屋|へや}とレストランの{大|おお}きな{窓|まど}からの{眺望|ちょうぼう}は{杉ノ湖随一|すぎのこずいいち}です。',
              vi: '③ Park Lodge (220 khách / 44 phòng | Không suối nóng tự nhiên | 8.000–12.000 yên): Tầm nhìn từ cửa sổ lớn ở phòng và nhà hàng đẹp nhất Suginoko.',
            },
            {
              id: 'p3info-ex33-p1-s4',
              jp: '④{山|やま}の{湯|ゆ}・{森|もり}のホテル（130{人|にん}・26{部屋|へや}｜{天然温泉|てんねんおんせん}：○｜10,000〜25,000{円|えん}）：{森|もり}の{静寂|せいじゃく}。{大露天岩風呂|だいろてんいわぶろ}は{杉ノ湖随一|すぎのこずいいち}の{規模|きぼ}。',
              vi: '④ Khách sạn Yama no Yu / Mori no Hotel (130 khách / 26 phòng | Suối nóng tự nhiên: ○ | 10.000–25.000 yên): Sự tĩnh lặng của rừng. Bồn tắm đá lộ thiên lớn quy mô nhất Suginoko.',
            },
            {
              id: 'p3info-ex33-p1-s5',
              jp: '⑤スパビレッジやすらぎ（56{人|にん}・14{部屋|へや}｜{天然温泉|てんねんおんせん}：○｜7,200{円|えん}）：{宿泊|しゅくはく}のみ（お{食事|しょくじ}なし）のリーズナブルなプラン（2{名様以上|めいさまいじょう}。お{一人|ひとり}4,800{円|えん}）もご{用意|ようい}。',
              vi: '⑤ Spa Village Yasuragi (56 khách / 14 phòng | Suối nóng tự nhiên: ○ | 7.200 yên): Có gói giá hợp lý chỉ lưu trú không ăn (từ 2 người trở lên, 4.800 yên/người).',
            },
          ],
        },
        {
          id: 'p3info-ex33-p2',
          sentences: [
            {
              id: 'p3info-ex33-p2-s1',
              jp: '⑥{深山|みやま}の{宿|やど} もりのいえ（35{人|にん}・11{部屋|へや}｜{天然温泉|てんねんおんせん}：なし｜16,400〜26,900{円|えん}）：{自慢|じまん}の{特製山菜料理|とくせいさんさいりょうり}の{昼食|ちゅうしょく}＋{入浴|にゅうよく}の{日帰|ひがえ}りプラン（{要予約|ようよやく}）もあり。',
              vi: '⑥ Lữ quán Miyama no Yado Mori no Ie (35 khách / 11 phòng | Không suối nóng tự nhiên | 16.400–26.900 yên): Có gói đi về trong ngày gồm bữa trưa đặc sản rau rừng + tắm (cần đặt trước).',
              roleTag: 'Cơ sở ⑥–⑩',
            },
            {
              id: 'p3info-ex33-p2-s2',
              jp: '⑦{湖畔|こはん}の{宿|やど}{杉ノ湖|すぎのこ}（220{人|にん}・40{部屋|へや}｜{天然温泉|てんねんおんせん}：○｜11,000〜15,000{円|えん}）：{杉ノ湖|すぎのこ}を{眼下|がんか}に{望|のぞ}む{豊富|ほうふ}な{温泉|おんせん}。{川魚料理|かわざかなりょうり}が{自慢|じまん}。{日帰|ひがえ}り{入浴可|にゅうよくか}。',
              vi: '⑦ Kohan no Yado Suginoko (220 khách / 40 phòng | Suối nóng tự nhiên: ○ | 11.000–15.000 yên): Suối nước nóng dồi dào nhìn xuống hồ Suginoko. Tự hào với món cá sông. Có thể tắm trong ngày.',
              roleTag: '⑦ Có tắm ngày & suối nóng',
            },
            {
              id: 'p3info-ex33-p2-s3',
              jp: '⑧{青富士荘|あおふじそう}（28{人|にん}・8{部屋|へや}｜{天然温泉|てんねんおんせん}：なし｜8,000〜12,000{円|えん}）：{少人数|しょうにんずう}のお{客様|きゃくさま}に{最適|さいてき}な、のんびりとくつろげる{宿|やど}です。',
              vi: '⑧ Aofujiso (28 khách / 8 phòng | Không suối nóng tự nhiên | 8.000–12.000 yên): Lữ quán thư giãn thoải mái, lý tưởng cho nhóm ít người.',
            },
            {
              id: 'p3info-ex33-p2-s4',
              jp: '⑨{旅館湖月|りょかんこげつ}（60{人|にん}・15{部屋|へや}｜{天然温泉|てんねんおんせん}：なし｜10,500〜13,000{円|えん}）：{家庭的|かていてき}なサービス、{山|やま}でとれた{山菜|さんさい}やきのこ、{川魚料理|かわざかなりょうり}がおいしい。',
              vi: '⑨ Lữ quán Kogetsu (60 khách / 15 phòng | Không suối nóng tự nhiên | 10.500–13.000 yên): Dịch vụ ấm cúng như gia đình, các món rau rừng, nấm và cá sông rất ngon.',
            },
            {
              id: 'p3info-ex33-p2-s5',
              jp: '⑩{杉屋敷旅館|すぎやしきりょかん}（111{人|にん}・32{部屋|へや}｜{天然温泉|てんねんおんせん}：○｜8,500〜15,000{円|えん}）：{明治|めいじ}12{年創業|ねんそうぎょう}。{趣|おもむき}のある{建物|たてもの}と{土地|とち}の{食材|しょくざい}を{使|つか}った{旬|しゅん}の{料理|りょうり}が{自慢|じまん}です。{日帰|ひがえ}り{貸切風呂|かしきりぶろ}4,500{円|えん}。',
              vi: '⑩ Sugiyashiki Ryokan (111 khách / 32 phòng | Suối nóng tự nhiên: ○ | 8.500–15.000 yên): Thành lập năm Minh Trị 12. Tự hào với kiến trúc cổ kính và món ăn theo mùa dùng nguyên liệu địa phương. Tắm bồn thuê riêng trong ngày 4.500 yên.',
              roleTag: '⑩ Thỏa mãn cả 問1 & 問2',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問 1 (Tắm suối nóng trong ngày)',
          contentJp: '{天然温泉|てんねんおんせん}○（①②④⑤⑦⑩）→ 「{日帰|ひがえ}り」あり ＝ ②・⑦・⑩（3か{所|しょ}）',
          contentVi: 'Trong 6 nơi có suối nước nóng tự nhiên (①②④⑤⑦⑩), có 3 nơi cho phép tắm trong ngày: ②, ⑦, ⑩.',
          accent: 'main',
        },
        {
          label: '問 2 (Suối nóng + ≤10.000円 + Ẩm thực ngon)',
          contentJp: '{天然温泉|てんねんおんせん}○ ＆ 10,000{円以下|えんいか}（⑤⑩）→ 料理が自慢 ＝ ⑩{杉屋敷旅館|すぎやしきりょかん}',
          contentVi: 'Trong 4 lựa chọn: ③ không suối nóng, ⑤ không nhắc đến đồ ăn, ⑦ giá từ 11.000 yên → chỉ còn ⑩ Sugiyashiki Ryokan.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{表|ひょう}の{項目|こうもく}（{天然温泉|てんねんおんせん}・{料金|りょうきん}・おすすめ）を{順番|じゅんばん}に{絞|しぼ}り{込|こ}むと、{日帰|ひがえ}り{天然温泉|てんねんおんせん}は②⑦⑩の3か{所|しょ}、{天然温泉|てんねんおんせん}・1{万円以下|まんえんいか}・{料理自慢|りょうりじまん}のすべてを{満|み}たすのは⑩{杉屋敷旅館|すぎやしきりょかん}となる。',
      summaryVi:
        'Lọc lần lượt theo các cột trong bảng: có 3 cơ sở tắm suối nước nóng tự nhiên trong ngày (②, ⑦, ⑩); và cơ sở đáp ứng đủ suối nước nóng tự nhiên + giá từ 10.000 yên trở xuống + tự hào về ẩm thực là ⑩ Sugiyashiki Ryokan.',
      readingTipsVi: [
        'Cẩn thận bẫy cơ sở ⑥ (深山の宿 もりのいえ): có gói 日帰りプラン nhưng KHÔNG có 天然温泉 (cột suối nóng tự nhiên để trống).',
        'Trong câu 2, ④ (山の湯・森のホテル) giá tối thiểu 10.000 yên nhưng không có trong 4 lựa chọn; ③, ⑤, ⑦, ⑩ mới là 4 lựa chọn cần kiểm tra trực tiếp.',
      ],
      vocabNotes: [
        {
          term: '日帰り',
          reading: 'ひがえり',
          type: 'vocab',
          meaningVi: 'đi về trong ngày (không ở lại qua đêm)',
        },
        {
          term: '随一',
          reading: 'ずいいち',
          type: 'vocab',
          meaningVi: 'số một, hàng đầu, độc nhất',
        },
        {
          term: '貸切風呂',
          reading: 'かしきりぶろ',
          type: 'vocab',
          meaningVi: 'bồn tắm thuê riêng cho nhóm/gia đình',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-info-ex33-q1',
          number: 1,
          promptJp: 'ヤンさんは、{日帰|ひがえ}りで{天然温泉|てんねんおんせん}に{入|はい}りたいと{思|おも}っている。{条件|じょうけん}に{合|あ}う{施設|しせつ}はいくつあるか。',
          promptVi: 'Anh Yang muốn đi tắm suối nước nóng tự nhiên và về trong ngày. Có bao nhiêu cơ sở phù hợp với điều kiện?',
          correctKey: '2',
          evidenceSentenceIds: ['p3info-ex33-p1-s2', 'p3info-ex33-p2-s2', 'p3info-ex33-p2-s5'],
          explanationVi:
            'Các cơ sở có 天然温泉 (○) là ①, ②, ④, ⑤, ⑦, ⑩. Trong số này, những nơi có ghi dịch vụ trong ngày (日帰り入浴 / 日帰り貸切風呂) là ②, ⑦, ⑩ → tổng cộng 3 cơ sở. (Lưu ý ⑥ có 日帰り nhưng không có 天然温泉). Đáp án 2 (3か所) đúng.',
          options: [
            { key: '1', text: '2か{所|しょ}', meaningVi: '2 nơi', noteVi: 'Sai: Đếm thiếu ⑩ có 「日帰り貸切風呂」.' },
            { key: '2', text: '3か{所|しょ}', meaningVi: '3 nơi', noteVi: 'Đúng: ②, ⑦ và ⑩.' },
            { key: '3', text: '4か{所|しょ}', meaningVi: '4 nơi', noteVi: 'Sai: Bẫy nếu đếm nhầm cả ⑥ (không có 天然温泉).' },
            { key: '4', text: '5か{所|しょ}', meaningVi: '5 nơi', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'dokkai-p3-info-ex33-q2',
          number: 2,
          promptJp: 'ダノンさんは、2{泊|ぱく}3{日|にち}で{天然温泉|てんねんおんせん}に{入|はい}り、おいしい{食事|しょくじ}を{楽|たの}しみたいと{思|おも}っている。{料理|りょうり}が{自慢|じまん}で、{一人|ひとり}1{泊|ぱく}10,000{円以下|えんいか}で{利用|りよう}できるのはどの{施設|しせつ}か。',
          promptVi: 'Anh Danon muốn ở 2 đêm 3 ngày, tắm suối nước nóng tự nhiên và thưởng thức bữa ăn ngon. Cơ sở nào tự hào về ẩm thực và có giá từ 10.000 yên/người/đêm trở xuống?',
          correctKey: '4',
          evidenceSentenceIds: ['p3info-ex33-p2-s5'],
          explanationVi:
            'Kiểm tra 4 lựa chọn: ③ không có suối nước nóng; ⑤ có suối nước nóng và giá 7.200 yên nhưng không nhắc đến ẩm thực; ⑦ có suối nước nóng và món cá sông ngon nhưng giá từ 11.000 yên trở lên; chỉ có ⑩ 杉屋敷旅館 vừa có suối nước nóng (○), giá từ 8.500 yên (≤10.000 yên), vừa có 「旬の料理が自慢」. Đáp án 4 đúng.',
          options: [
            { key: '1', text: 'パークロッジ', meaningVi: 'Park Lodge (③)', noteVi: 'Sai: Không có suối nước nóng tự nhiên.' },
            { key: '2', text: 'スパビレッジやすらぎ', meaningVi: 'Spa Village Yasuragi (⑤)', noteVi: 'Sai: Không có thông tin về 料理が自慢.' },
            { key: '3', text: '{湖畔|こはん}の{宿杉ノ湖|やどすぎのこ}', meaningVi: 'Kohan no Yado Suginoko (⑦)', noteVi: 'Sai: Giá tối thiểu 11.000 yên (>10.000 yên).' },
            { key: '4', text: '{杉屋敷旅館|すぎやしきりょかん}', meaningVi: 'Sugiyashiki Ryokan (⑩)', noteVi: 'Đúng: Đáp ứng đủ cả 3 điều kiện.' },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 66
    // =========================================================================
    {
      id: 'dokkai-p3-info-p66',
      badge: '練習 66 · 利用案内',
      titleVi: 'Hướng dẫn sử dụng hệ thống đặt cơ sở công cộng "Yamayuri Net"',
      strategyTipJp:
        '{問|と}い1は「{市内|しない}に{住|す}んではいない（＝{在住|ざいじゅう}ではない）が{勤|つと}めている（＝{在勤|ざいきん}）」。{括弧書|かっこが}き「{名刺|めいし}は{使用|しよう}できません」に{注意|ちゅうい}しよう。{問|と}い2は「2009{年|ねん}6{月|がつ}1{日|にち}に{登録|とうろく}→{有効期間|ゆうこうきかん}3{年|ねん}（2012{年|ねん}5{月|がつ}31{日|にち}まで）」と《{注意|ちゅうい}》(4)の{更新方法|こうしんほうほう}・＊印（{再登録料|さいとうろくりょう}500{円|えん}）を{確認|かくにん}しよう。',
      strategyTipVi:
        'Câu 1 kiểm tra giấy tờ cho người "không cư trú nhưng làm việc tại thành phố" (在勤) để được hưởng giá công dân — chú ý dòng mở ngoặc cấm dùng danh thiếp (名刺). Câu 2 yêu cầu tính hạn 3 năm từ 1/6/2009 (= 31/5/2012) và đọc kỹ mục 《注意》(4) về thủ tục gia hạn tại quầy.',
      keywordsJp: ['{在住|ざいじゅう}・{在勤|ざいきん}', '{名刺|めいし}', '{有効期間|ゆうこうきかん}3{年間|ねんかん}', '{受付窓口|うけつけまどぐち}', '{再登録|さいとうろく}500{円|えん}'],
      themeVi: 'Quy định đăng ký mới và gia hạn thẻ thành viên hệ thống đặt cơ sở công cộng thành phố Yamayuri',
      paragraphs: [
        {
          id: 'p3info-p66-p1',
          sentences: [
            {
              id: 'p3info-p66-p1-s1',
              jp: 'やまゆりネット{利用案内|りようあんない} ／ 「やまゆりネット」はやまゆり{市公共施設予約|しこうきょうしせつよやく}システムです。{利用者登録|りようしゃとうろく}をすることで、{施設|しせつ}の{抽選申|ちゅうせんもう}し{込|こ}みや、{空|あ}き{施設|しせつ}の{予約等|よやくとう}がインターネットでできるようになります。',
              vi: 'Hướng dẫn sử dụng Yamayuri Net / "Yamayuri Net" là hệ thống đặt cơ sở công cộng thành phố Yamayuri. Bằng việc đăng ký người dùng, bạn có thể đăng ký bốc thăm hoặc đặt chỗ cơ sở còn trống qua Internet.',
              roleTag: 'Giới thiệu hệ thống',
            },
          ],
        },
        {
          id: 'p3info-p66-p2',
          sentences: [
            {
              id: 'p3info-p66-p2-s1',
              jp: '【{利用者登録|りようしゃとうろく}について】・{利用者登録|りようしゃとうろく}は、{市役所|しやくしょ}や{市|し}の{施設|しせつ}にあるやまゆりネット{受付窓口|うけつけまどぐち}で{行|おこな}っています。',
              vi: '【Về đăng ký người dùng】・Việc đăng ký được thực hiện tại quầy tiếp nhận Yamayuri Net ở tòa thị chính hoặc các cơ sở của thành phố.',
            },
            {
              id: 'p3info-p66-p2-s2',
              jp: '・ご{本人|ほんにん}の{運転免許証|うんてんめんきょしょう}・パスポート・{健康保険証|けんこうほけんしょう}など{住所|じゅうしょ}・{氏名|しめい}・{生年月日|せいねんがっぴ}が{確認|かくにん}できるものをお{持|も}ちください。やまゆり{市在住|しざいじゅう}である{必要|ひつよう}はありません（やまゆり{市在住|しざいじゅう}・{在勤|ざいきん}・{在学|ざいがく}でない{場合|ばあい}、{施設利用料金|しせつりようりょうきん}は{市民料金|しみんりょうきん}の1.2{倍|ばい}となります）。',
              vi: '・Vui lòng mang theo giấy tờ của chính bạn xác nhận được địa chỉ, họ tên, ngày sinh (bằng lái xe, hộ chiếu, thẻ bảo hiểm y tế...). Không bắt buộc phải cư trú tại thành phố Yamayuri (nếu không cư trú/làm việc/học tập tại thành phố Yamayuri, phí sử dụng sẽ gấp 1,2 lần phí công dân).',
              roleTag: 'Giấy tờ nhân thân',
            },
            {
              id: 'p3info-p66-p2-s3',
              jp: '・やまゆり{市在勤|しざいきん}・{在学|ざいがく}の{方|かた}は、{社員証|しゃいんしょう}・{在勤証明書|ざいきんしょうめいしょ}・{学生証|がくせいしょう}など{通勤|つうきん}・{通学先|つうがくさき}の{確認|かくにん}ができるものもお{持|も}ちください。やまゆり{市民料金|しみんりょうきん}で{施設|しせつ}がご{利用|りよう}いただけます。（{名刺|めいし}は{通勤先|つうきんさき}を{確認|かくにん}するものとして{使用|しよう}できません。）',
              vi: '・Người đang làm việc hoặc học tập tại thành phố Yamayuri vui lòng mang thêm giấy tờ xác nhận nơi làm việc/học tập như thẻ nhân viên, giấy chứng nhận làm việc, thẻ sinh viên... Bạn sẽ được sử dụng với mức phí công dân Yamayuri. (Không thể dùng danh thiếp để xác nhận nơi làm việc.)',
              roleTag: 'Điều kiện người đi làm (在勤)',
            },
            {
              id: 'p3info-p66-p2-s4',
              jp: '・{登録|とうろく}の{有効期間|ゆうこうきかん}は3{年間|ねんかん}です。{登録料|とうろくりょう}は500{円|えん}です。',
              vi: '・Thời hạn hiệu lực của đăng ký là 3 năm. Phí đăng ký là 500 yên.',
            },
          ],
        },
        {
          id: 'p3info-p66-p3',
          sentences: [
            {
              id: 'p3info-p66-p3-s1',
              jp: '《{注意|ちゅうい}》(1) {利用者登録|りようしゃとうろく}は{本人申請|ほんにんしんせい}です。（16{歳以上|さいいじょう}） ／ (2) インターネット、{携帯|けいたい}サイトでの{登録|とうろく}はできません。 ／ (3) {利用者登録|りようしゃとうろく}カードを{他人|たにん}に{貸|か}すことはできません。',
              vi: '《Lưu ý》(1) Phải do chính bản thân đăng ký (từ 16 tuổi trở lên) / (2) Không thể đăng ký qua Internet hay trang web điện thoại / (3) Không được cho người khác mượn thẻ đăng ký.',
            },
            {
              id: 'p3info-p66-p3-s2',
              jp: '(4) {有効期限|ゆうこうきげん}が{過|す}ぎると、やまゆりネットの{利用|りよう}ができません。ご{本人|ほんにん}の{住所|じゅうしょ}・{氏名|しめい}・{生年月日|せいねんがっぴ}が{確認|かくにん}できるものと{利用者登録|りようしゃとうろく}カードを{持参|じさん}し、{受付窓口|うけつけまどぐち}で{更新|こうしん}の{手続|てつづ}きをしてください。{期限切|きげんぎ}れの3か{月前|げつまえ}から{更新手続|こうしんてつづ}きの{受付|うけつけ}をします。',
              vi: '(4) Nếu quá hạn hiệu lực sẽ không thể sử dụng Yamayuri Net. Hãy mang theo giấy tờ xác nhận địa chỉ/họ tên/ngày sinh của bản thân và thẻ đăng ký người dùng đến quầy tiếp nhận để làm thủ tục gia hạn. Quầy tiếp nhận thủ tục gia hạn từ 3 tháng trước khi hết hạn.',
              roleTag: 'Thủ tục gia hạn tại quầy',
            },
            {
              id: 'p3info-p66-p3-s3',
              jp: '＊{有効期限|ゆうこうきげん}が{過|す}ぎますと、{再登録|さいとうろく}に500{円|えん}かかります。',
              vi: '* Nếu quá hạn hiệu lực, việc đăng ký lại sẽ mất phí 500 yên.',
              roleTag: 'Quá hạn mất 500 yên',
            },
            {
              id: 'p3info-p66-p3-s4',
              jp: '(5) {登録|とうろく}したパスワードは、インターネット・{携帯|けいたい}サイトから{変更|へんこう}できます。 ／ (6) {施設情報及|しせつじょうほうおよ}び{空室状況|くうしつじょうきょう}は、{利用者登録|りようしゃとうろく}をされなくてもご{覧|らん}になれます。',
              vi: '(5) Mật khẩu đã đăng ký có thể đổi qua Internet hoặc trang web điện thoại. / (6) Thông tin cơ sở và tình trạng phòng trống có thể xem mà không cần đăng ký người dùng.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問 1 (Ở ngoài TP, làm việc trong TP)',
          contentJp: '{住所|じゅうしょ}・{氏名|しめい}・{生年月日確認書類|せいねんがっぴかくにんしょるい} ＋ {社員証|しゃいんしょう}か{在勤証明書|ざいきんしょうめいしょ}（{名刺不可|めいしふか}）',
          contentVi: 'Phải mang cả giấy tờ tùy thân (địa chỉ/tên/ngày sinh) VÀ thẻ nhân viên hoặc giấy chứng nhận làm việc (không dùng danh thiếp).',
          accent: 'main',
        },
        {
          label: '問 2 (Gia hạn miễn phí)',
          contentJp: '{期限|きげん}：2012/5/31まで → {運転免許証|うんてんめんきょしょう}＋{利用者登録|りようしゃとうろく}カードを持って{受付窓口|うけつけまどぐち}へ',
          contentVi: 'Hạn hết vào 31/5/2012 (từ 10/3 đã trong vòng 3 tháng trước hạn) → mang bằng lái + thẻ đăng ký ra quầy trước 31/5.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{市内在勤者|しないざいきんしゃ}が{市民料金|しみんりょうきん}で{登録|とうろく}するには{本人確認書類|ほんにんかくにんしょるい}と{社員証|しゃいんしょう}・{在勤証明書|ざいきんしょうめいしょ}（{名刺不可|めいしふか}）が{必要|ひつよう}であり、{更新|こうしん}は{期限切|きげんぎ}れ前（5{月|がつ}31{日|にち}まで）に{受付窓口|うけつけまどぐち}で{行|おこな}えば{再登録料|さいとうろくりょう}がかからない。',
      summaryVi:
        'Người làm việc trong thành phố muốn dùng giá công dân cần mang giấy tờ tùy thân + thẻ nhân viên/giấy chứng nhận làm việc (cấm dùng danh thiếp). Gia hạn trước ngày hết hạn (31/5) tại quầy tiếp nhận sẽ không mất 500 yên phí đăng ký lại.',
      readingTipsVi: [
        'Chú ý chữ 「も」 trong 「確認ができるものもお持ちください」: nghĩa là ngoài giấy tờ tùy thân ở gạch đầu dòng trên, phải mang THÊM giấy xác nhận nơi làm việc.',
        'Đừng nhầm: mật khẩu (パスワード) thì đổi được qua Internet, còn đăng ký và gia hạn (更新) thì KHÔNG làm qua Internet được mà phải ra quầy (受付窓口).',
      ],
      vocabNotes: [
        {
          term: '在住・在勤・在学',
          reading: 'ざいじゅう・ざいきん・ざいがく',
          type: 'vocab',
          meaningVi: 'cư trú tại / làm việc tại / đang theo học tại',
        },
        {
          term: '在勤証明書',
          reading: 'ざいきんしょうめいしょ',
          type: 'vocab',
          meaningVi: 'giấy chứng nhận đang làm việc (tại cơ quan/công ty)',
        },
        {
          term: '更新',
          reading: 'こうしん',
          type: 'vocab',
          meaningVi: 'gia hạn, cập nhật mới',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-info-p66-q1',
          number: 1,
          promptJp: 'やまゆり{市|し}に{住|す}んではいないが{市内|しない}の{会社|かいしゃ}に{勤|つと}めている{人|ひと}が、やまゆり{市民|しみん}と{同|おな}じ{料金|りょうきん}で{施設|しせつ}を{利用|りよう}するには{何|なに}が{必要|ひつよう}か。',
          promptVi: 'Người không sống ở thành phố Yamayuri nhưng làm việc tại công ty trong thành phố muốn sử dụng cơ sở với giá như công dân Yamayuri thì cần gì?',
          correctKey: '4',
          evidenceSentenceIds: ['p3info-p66-p2-s2', 'p3info-p66-p2-s3'],
          explanationVi:
            'Cần giấy tờ xác nhận địa chỉ/họ tên/ngày sinh (運転免許証...) VÀ thêm thẻ nhân viên hoặc giấy chứng nhận làm việc (社員証・在勤証明書). Danh thiếp (名刺) không được chấp nhận. Đáp án 4 đúng.',
          options: [
            {
              key: '1',
              text: '{住所|じゅうしょ}・{氏名|しめい}・{生年月日|せいねんがっぴ}が{確認|かくにん}できるもの',
              meaningVi: 'Giấy tờ xác nhận được địa chỉ, họ tên, ngày sinh.',
              noteVi: 'Sai: Thiếu giấy xác nhận nơi làm việc nên không được tính giá công dân.',
            },
            {
              key: '2',
              text: '{社員証|しゃいんしょう}か{在勤証明書|ざいきんしょうめいしょ}',
              meaningVi: 'Thẻ nhân viên hoặc giấy chứng nhận làm việc.',
              noteVi: 'Sai: Thiếu giấy tờ tùy thân xác nhận địa chỉ, họ tên, ngày sinh.',
            },
            {
              key: '3',
              text: '{住所|じゅうしょ}・{氏名|しめい}・{生年月日|せいねんがっぴ}が{確認|かくにん}できるものと{社名|しゃめい}の{入|はい}った{名刺|めいし}',
              meaningVi: 'Giấy tờ tùy thân và danh thiếp có tên công ty.',
              noteVi: 'Sai: Có ghi chú rõ 「名刺は通勤先を確認するものとして使用できません」.',
            },
            {
              key: '4',
              text: '{社員証|しゃいんしょう}か{在勤証明書|ざいきんしょうめいしょ}と{住所|じゅうしょ}・{氏名|しめい}・{生年月日|せいねんがっぴ}が{確認|かくにん}できるもの',
              meaningVi: 'Thẻ nhân viên hoặc giấy chứng nhận làm việc cùng giấy tờ xác nhận địa chỉ, họ tên, ngày sinh.',
              noteVi: 'Đúng: Đầy đủ cả 2 loại giấy tờ theo quy định.',
            },
          ],
        },
        {
          id: 'dokkai-p3-info-p66-q2',
          number: 2,
          promptJp: 'ジョンさんは、2009{年|ねん}6{月|がつ}1{日|にち}にやまゆりネット{利用登録|りようとうろく}をした。もうすぐ{有効期間|ゆうこうきかん}が{終|お}わる。{登録料|とうろくりょう}なしで{更新|こうしん}するにはどうすればよいか。{今日|きょう}は2012{年|ねん}3{月|がつ}10{日|にち}である。',
          promptVi: 'Anh John đăng ký Yamayuri Net ngày 1/6/2009. Sắp hết thời hạn hiệu lực. Để gia hạn mà không mất phí đăng ký thì phải làm thế nào? Hôm nay là 10/3/2012.',
          correctKey: '3',
          evidenceSentenceIds: ['p3info-p66-p2-s4', 'p3info-p66-p3-s2', 'p3info-p66-p3-s3'],
          explanationVi:
            'Hạn hiệu lực 3 năm kể từ 1/6/2009 là đến hết 31/5/2012. Nếu sang tháng 6 (quá hạn) sẽ mất 500 yên phí đăng ký lại. Hôm nay là 10/3/2012 (đã trong khoảng 3 tháng trước khi hết hạn), nên từ nay đến 31/5 anh cần mang bằng lái xe (hoặc hộ chiếu...) và thẻ đăng ký ra quầy tiếp nhận để gia hạn. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: '{今日|きょう}から5{月|がつ}31{日|にち}までの{間|あいだ}に、インターネットで{登録|とうろく}を{更新|こうしん}する。',
              meaningVi: 'Từ nay đến 31/5, gia hạn đăng ký qua Internet.',
              noteVi: 'Sai: Thủ tục gia hạn phải làm trực tiếp tại quầy (受付窓口).',
            },
            {
              key: '2',
              text: '6{月|がつ}になったら、インターネットで{登録|とうろく}を{更新|こうしん}する。',
              meaningVi: 'Sang tháng 6 thì gia hạn qua Internet.',
              noteVi: 'Sai: Sang tháng 6 sẽ quá hạn (mất 500 yên) và không gia hạn qua Internet được.',
            },
            {
              key: '3',
              text: '{今日|きょう}から5{月|がつ}31{日|にち}までの{間|あいだ}に、{運転免許証|うんてんめんきょしょう}と{利用者登録|りようしゃとうろく}カードを{持|も}って{受付窓口|うけつけまどぐち}へ{行|い}き、{登録|とうろく}を{更新|こうしん}する。',
              meaningVi: 'Từ nay đến 31/5, mang bằng lái xe và thẻ đăng ký người dùng ra quầy tiếp nhận để gia hạn.',
              noteVi: 'Đúng: Đúng thời hạn, đúng giấy tờ và đúng địa điểm.',
            },
            {
              key: '4',
              text: '6{月|がつ}になったら、パスポートと{利用者登録|りようしゃとうろく}カードを{持|も}って{受付窓口|うけつけまどぐち}へ{行|い}き、{登録|とうろく}を{更新|こうしん}する。',
              meaningVi: 'Sang tháng 6, mang hộ chiếu và thẻ đăng ký ra quầy tiếp nhận để gia hạn.',
              noteVi: 'Sai: Sang tháng 6 đã quá hạn 31/5 nên phải đóng phí tái đăng ký 500 yên.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 67
    // =========================================================================
    {
      id: 'dokkai-p3-info-p67',
      badge: '練習 67 · お知らせ',
      titleVi: 'Thông báo tặng quà "Cây giống & Trồng cây" cho 5.000 người của Eco Taiyo',
      strategyTipJp:
        '{問|と}い1は「{応募方法|おうぼほうほう}」（官製はがき vs インターネット）、{問|と}い2は「『{苗木|なえぎ}・{植樹|しょくじゅ}』{当選券|とうせんけん}の{使|つか}い{方|かた}」（{自分|じぶん}で{植樹|しょくじゅ}する場合 vs {市民団体|しみんだんたい}への{寄附|きふ}）の{小|ちい}さい{字|じ}（＊{植樹|しょくじゅ}する{場所|ばしょ}、{木|き}の{種類|しゅるい}は「{植樹会|しょくじゅかい}」で{決|き}めさせていただきます）を{見落|みお}とさないようにしよう。',
      strategyTipVi:
        'Câu 1 hỏi cách đăng ký: đối chiếu kỹ từng chi tiết giữa cách gửi bưu thiếp và cách qua Internet (có phải tải mẫu bưu thiếp hay ghi loại cây ngay lúc đăng ký không?). Câu 2 hỏi quyền lợi khi trúng thưởng: chú ý giới hạn "chọn 1 loại trong 4 loại" và dòng chữ nhỏ dấu ＊ về việc quyên góp cho Hội trồng cây.',
      keywordsJp: ['{応募方法|おうぼほうほう}', '{官製|かんせい}はがき', '{当選券|とうせんけん}', '1つ{選|えら}んで', '＊{植樹会|しょくじゅかい}で{決|き}めさせて'],
      themeVi: 'Thể lệ tham gia bốc thăm nhận cây giống hoặc quyên góp trồng cây của công ty Eco Taiyo',
      paragraphs: [
        {
          id: 'p3info-p67-p1',
          sentences: [
            {
              id: 'p3info-p67-p1-s1',
              jp: 'みんなで{木|き}を{植|う}えよう！ 5000{名様|めいさま}に「{苗木|なえぎ}・{植樹|しょくじゅ}」プレゼント！',
              vi: 'Hãy cùng nhau trồng cây! Tặng "Cây giống & Trồng cây" cho 5.000 khách hàng!',
              roleTag: 'Tiêu đề sự kiện',
            },
            {
              id: 'p3info-p67-p1-s2',
              jp: '{弊社|へいしゃ}では、2000{年|ねん}から「{緑豊|みどりゆた}かな、すみやすい{町|まち}づくり」を{目指|めざ}し、{植樹活動|しょくじゅかつどう}を{行|おこな}っています。{今年|ことし}は、{抽選|ちゅうせん}で5000{名|めい}さまに、「{苗木|なえぎ}・{植樹|しょくじゅ}」をプレゼントいたします。お{送|おく}りする{苗木|なえぎ}をお{好|す}きなところに{植樹|しょくじゅ}していただくこともできますし、{植樹活動|しょくじゅかつどう}に{寄附|きふ}していただくこともできます。',
              vi: 'Từ năm 2000, công ty chúng tôi thực hiện hoạt động trồng cây hướng tới "xây dựng thị trấn xanh tươi, đáng sống". Năm nay chúng tôi sẽ bốc thăm tặng "Cây giống & Trồng cây" cho 5.000 người. Quý khách có thể trồng cây giống được gửi tới ở nơi mình thích, hoặc quyên góp cho hoạt động trồng cây.',
            },
            {
              id: 'p3info-p67-p1-s3',
              jp: 'お{問|と}い{合|あ}わせ{先|さき}：エコ{太陽|たいよう}（{株|かぶ}）{広報部|こうほうぶ} ecotai_koho@taiyo.co.jp',
              vi: 'Liên hệ giải đáp thắc mắc: Phòng Truyền thông Công ty CP Eco Taiyo — ecotai_koho@taiyo.co.jp.',
            },
          ],
        },
        {
          id: 'p3info-p67-p2',
          sentences: [
            {
              id: 'p3info-p67-p2-s1',
              jp: '【{応募方法|おうぼほうほう}】(1) {官製|かんせい}はがきの{場合|ばあい}：①{住所|じゅうしょ} ②お{名前|なまえ} ③{年齢|ねんれい} ④{電話番号|でんわばんごう}を{明記|めいき}の{上|うえ}、ご{応募|おうぼ}ください。（{応募先|おうぼさき}：〒333-9999 エコ{太陽|たいよう}（{株|かぶ}）「{苗木|なえぎ}・{植樹|しょくじゅ}」プレゼント{係|がかり}）',
              vi: '【Cách thức đăng ký】(1) Trường hợp dùng bưu thiếp bưu chính: Ghi rõ ① Địa chỉ ② Họ tên ③ Tuổi ④ Số điện thoại rồi gửi về Ban quà tặng "Cây giống & Trồng cây", Công ty CP Eco Taiyo.',
              roleTag: 'Cách 1: Bưu thiếp (không ghi loại cây)',
            },
            {
              id: 'p3info-p67-p2-s2',
              jp: '(2) インターネットの{場合|ばあい}：{弊社|へいしゃ}ホームページの{画面指示|がめんしじ}に{従|したが}って{必要事項|ひつようじこう}を{入力|にゅうりょく}・{送信|そうしん}してください。（【URL】http://www.ecoxxxtaiyoo.co.jp/event/xxxxx.html）',
              vi: '(2) Trường hợp qua Internet: Làm theo hướng dẫn trên màn hình trang chủ công ty chúng tôi để nhập các thông tin cần thiết và gửi đi.',
              roleTag: 'Cách 2: Qua website',
            },
            {
              id: 'p3info-p67-p2-s3',
              jp: '{応募締|おうぼし}め{切|き}り：2010{年|ねん}12{月|がつ}17{日|にち}（{金|きん}）23:59（はがきの{場合|ばあい}は{当日消印有効|とうじつけしいんゆうこう}） ／ {当選発表|とうせんはっぴょう}：1{月下旬|がつげじゅん}「{苗木|なえぎ}・{植樹|しょくじゅ}」{当選券|とうせんけん}の{発送|はっそう}をもって{発表|はっぴょう}にかえさせていただきます。',
              vi: 'Hạn chót đăng ký: 23:59 thứ Sáu 17/12/2010 (bưu thiếp tính theo dấu bưu điện trong ngày) / Công bố trúng thưởng: Cuối tháng 1 gửi phiếu trúng thưởng thay cho thông báo.',
            },
          ],
        },
        {
          id: 'p3info-p67-p3',
          sentences: [
            {
              id: 'p3info-p67-p3-s1',
              jp: '【「{苗木|なえぎ}・{植樹|しょくじゅ}」{当選券|とうせんけん}の{使|つか}い{方|かた}】(1) お{客様自身|きゃくさまじしん}で{植樹|しょくじゅ}なさる{場合|ばあい}：{木|き}の{種類|しゅるい}を{以下|いか}の4つの{中|なか}から1つ{選|えら}んで、{当選券|とうせんけん}にご{記入|きにゅう}の{上|うえ}、{弊社|へいしゃ}までご{返送|へんそう}ください。ご{希望|きぼう}の{苗木|なえぎ}をお{客様|きゃくさま}の{指定|してい}された{日|ひ}、{指定|してい}された{場所|ばしょ}にお{届|とど}けいたします。（レモン・オリーブ・さるすべり・モミジ）',
              vi: '【Cách sử dụng phiếu trúng thưởng】(1) Trường hợp quý khách tự trồng cây: Chọn 1 trong 4 loại cây dưới đây, điền vào phiếu trúng thưởng rồi gửi trả lại cho công ty. Chúng tôi sẽ giao cây giống theo ngày và địa điểm quý khách chỉ định (Chanh, Ô liu, Bằng lăng, Phong).',
              roleTag: 'Tự trồng: chọn 1 trong 4 loại',
            },
            {
              id: 'p3info-p67-p3-s2',
              jp: '(2) {市民団体|しみんだんたい}の{植樹活動|しょくじゅかつどう}への{寄附|きふ}：NPO{法人|ほうじん}「{植樹会|しょくじゅかい}」へ{寄附|きふ}できます。{当選券|とうせんけん}を「{植樹会|しょくじゅかい}」に{送|おく}ると{苗木|なえぎ}1{本分|ぽんぶん}の{寄附|きふ}になります。{記念|きねん}に、{植樹|しょくじゅ}した{木|き}の{写真|しゃしん}にお{名前|なまえ}を{入|い}れて{送|おく}らせていただきます。',
              vi: '(2) Quyên góp cho hoạt động trồng cây của tổ chức dân sự: Có thể quyên góp cho tổ chức NPO "Shokujukai". Gửi phiếu trúng thưởng tới "Shokujukai" sẽ tương đương quyên góp 1 cây giống. Để kỷ niệm, chúng tôi sẽ gửi ảnh cây đã trồng có ghi tên quý khách.',
            },
            {
              id: 'p3info-p67-p3-s3',
              jp: '＊{植樹|しょくじゅ}する{場所|ばしょ}、{木|き}の{種類|しゅるい}は「{植樹会|しょくじゅかい}」で{決|き}めさせていただきます（ブナ・ナラ・サクラなどです）。',
              vi: '* Địa điểm trồng cây và loại cây sẽ do "Shokujukai" quyết định (cây sồi, cây dẻ, hoa anh đào...).',
              roleTag: '＊Lưu ý nhỏ khi quyên góp',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問 1 (Cách đăng ký)',
          contentJp: 'ホームページの{画面指示|がめんしじ}に{従|したが}って{必要事項|ひつようじこう}を{入力|にゅうりょく}・{送信|そうしん}する（メール・はがきDL・{木|き}の{種類記入|しゅるいきにゅう}は×）',
          contentVi: 'Truy cập màn hình đăng ký trên trang chủ, nhập thông tin cần thiết và gửi đi.',
          accent: 'main',
        },
        {
          label: '問 2 (Dùng phiếu trúng thưởng)',
          contentJp: '{自分|じぶん}で{植樹|しょくじゅ}：4{種|しゅ}から1つ{選|えら}ぶ（オリーブ可）／ {寄附|きふ}：{場所|ばしょ}・{種類|しゅるい}は{選|えら}べない',
          contentVi: 'Chỉ có thể chọn 1 loại cây (như ô liu) để tự trồng tại nơi chỉ định (như vườn nhà). Không thể chọn 2 loại hay chọn nơi/cây khi quyên góp.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{応募|おうぼ}は{官製|かんせい}はがきかホームページの{応募画面|おうぼがめん}から{行|おこな}う。{当選後|とうせんご}は4{種類|しゅるい}から1つ{選|えら}んで{指定場所|していばしょ}（{自宅|じたく}の{庭|にわ}など）で{植|う}えるか、「{植樹会|しょくじゅかい}」へ{寄附|きふ}（{場所|ばしょ}・{種類|しゅるい}は{選択不可|せんたくふか}）できる。',
      summaryVi:
        'Đăng ký bằng bưu thiếp hoặc qua màn hình trang chủ. Khi trúng thưởng có thể chọn 1 trong 4 loại cây để tự trồng ở nơi chỉ định, hoặc quyên góp cho Hội trồng cây (không được tự chọn địa điểm và loại cây).',
      readingTipsVi: [
        'Địa chỉ email ở đầu bài là nơi nhận thắc mắc (お問い合わせ先), KHÔNG phải nơi gửi đơn đăng ký.',
        'Khi đăng ký bằng bưu thiếp chỉ ghi 4 mục (địa chỉ, tên, tuổi, SĐT) — việc chọn loại cây là bước sau khi đã nhận phiếu trúng thưởng (当選券).',
      ],
      vocabNotes: [
        {
          term: '官製はがき',
          reading: 'かんせいはがき',
          type: 'vocab',
          meaningVi: 'bưu thiếp do bưu điện phát hành sẵn tem',
        },
        {
          term: '当日消印有効',
          reading: 'とうじつけしいんゆうこう',
          type: 'expression',
          meaningVi: 'hợp lệ theo dấu bưu điện đóng trong ngày hết hạn',
        },
        {
          term: '寄附',
          reading: 'きふ',
          type: 'vocab',
          meaningVi: 'sự quyên góp, đóng góp',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-info-p67-q1',
          number: 1,
          promptJp: 'サムさんは、「{苗木|なえぎ}・{植樹|しょくじゅ}」プレゼントに{応募|おうぼ}したいと{思|おも}っている。どうすればいいか。',
          promptVi: 'Anh Sam muốn đăng ký tham gia chương trình tặng "Cây giống & Trồng cây". Anh ấy phải làm thế nào?',
          correctKey: '2',
          evidenceSentenceIds: ['p3info-p67-p2-s1', 'p3info-p67-p2-s2'],
          explanationVi:
            'Theo mục (2) インターネットの場合: truy cập trang chủ Eco Taiyo, nhập các thông tin cần thiết theo hướng dẫn trên màn hình rồi gửi. Đáp án 2 đúng.',
          options: [
            {
              key: '1',
              text: '{応募用|おうぼよう}のはがきをエコ{太陽|たいよう}のホームページからダウンロードし、{自分|じぶん}の{住所|じゅうしょ}、{氏名|しめい}、{年齢|ねんれい}、{電話番号|でんわばんごう}を{書|か}き{込|こ}んで{郵送|ゆうそう}する。',
              meaningVi: 'Tải bưu thiếp từ trang chủ Eco Taiyo, điền thông tin rồi gửi bưu điện.',
              noteVi: 'Sai: Không có chỗ nào nói tải bưu thiếp từ trang chủ.',
            },
            {
              key: '2',
              text: 'エコ{太陽|たいよう}のホームページから{応募画面|おうぼがめん}にアクセスし、{応募|おうぼ}に{必要|ひつよう}な{情報|じょうほう}を{入力|にゅうりょく}して{送信|そうしん}する。',
              meaningVi: 'Truy cập màn hình đăng ký trên trang chủ Eco Taiyo, nhập thông tin cần thiết và gửi đi.',
              noteVi: 'Đúng: Khớp chính xác với hướng dẫn mục (2).',
            },
            {
              key: '3',
              text: 'はがきを{買|か}ってきて、{自分|じぶん}の{住所|じゅうしょ}、{氏名|しめい}、{年齢|ねんれい}、{電話番号|でんわばんごう}と{希望|きぼう}する{木|き}の{種類|しゅるい}を{書|か}いてエコ{太陽|たいよう}に{送|おく}る。',
              meaningVi: 'Mua bưu thiếp, ghi thông tin cá nhân và loại cây mong muốn gửi Eco Taiyo.',
              noteVi: 'Sai: Lúc đăng ký qua bưu thiếp không ghi loại cây mong muốn.',
            },
            {
              key: '4',
              text: 'インターネットの{応募画面|おうぼがめん}を{見|み}て、そこに{指示|しじ}されている{情報|じょうほう}をエコ{太陽|たいよう}の{問|と}い{合|あ}わせ{先|さき}にメールする。',
              meaningVi: 'Xem màn hình đăng ký rồi gửi email thông tin tới địa chỉ liên hệ thắc mắc.',
              noteVi: 'Sai: Email liên hệ không phải nơi nhận đơn đăng ký.',
            },
          ],
        },
        {
          id: 'dokkai-p3-info-p67-q2',
          number: 2,
          promptJp: 'マリアさんはプレゼントに{当|あ}たった。{当選券|とうせんけん}を{使|つか}ってできるのはどれか。',
          promptVi: 'Chị Maria đã trúng quà. Điều nào sau đây có thể làm bằng phiếu trúng thưởng?',
          correctKey: '1',
          evidenceSentenceIds: ['p3info-p67-p3-s1', 'p3info-p67-p3-s3'],
          explanationVi:
            'Theo mục (1) trường hợp tự trồng: chọn 1 trong 4 loại cây (trong đó có オリーブ - ô liu) và công ty giao tới địa điểm chỉ định (như vườn nhà). Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{自宅|じたく}の{庭|にわ}にオリーブの{苗木|なえぎ}を{植|う}える。',
              meaningVi: 'Trồng cây giống ô liu ở sân vườn nhà mình.',
              noteVi: 'Đúng: Ô liu là 1 trong 4 loại được chọn và được giao tới địa điểm chỉ định.',
            },
            {
              key: '2',
              text: '{友達|ともだち}の{家|いえ}にレモンとオリーブの{苗木|なえぎ}を{送|おく}る。',
              meaningVi: 'Gửi cây giống chanh và ô liu tới nhà bạn.',
              noteVi: 'Sai: Chỉ được chọn 1 loại cây (1つ選んで), không được chọn cả 2.',
            },
            {
              key: '3',
              text: '「{植樹会|しょくじゅかい}」に{寄附|きふ}をして、{自分|じぶん}の{好|す}きな{山|やま}に{木|き}を{植|う}えてもらう。',
              meaningVi: 'Quyên góp cho "Shokujukai" và nhờ trồng ở ngọn núi mình thích.',
              noteVi: 'Sai: Dòng ＊ ghi rõ địa điểm trồng do Shokujukai quyết định.',
            },
            {
              key: '4',
              text: '「{植樹会|しょくじゅかい}」に{寄附|きふ}をして、{自分|じぶん}の{好|す}きな{木|き}を{植|う}えてもらう。',
              meaningVi: 'Quyên góp cho "Shokujukai" và nhờ trồng loại cây mình thích.',
              noteVi: 'Sai: Dòng ＊ ghi rõ loại cây cũng do Shokujukai quyết định.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 68
    // =========================================================================
    {
      id: 'dokkai-p3-info-p68',
      badge: '練習 68 · 説明書',
      titleVi: 'Hướng dẫn cách trồng hoa bìm bìm (アサガオの育て方)',
      strategyTipJp:
        '{問|と}い1は「{水|みず}やり」を{段階別|だんかいべつ}（{種|たね}まき→つぼみがつくまで→つぼみがふくらんでから→{花|はな}が{咲|さ}いている{間|あいだ}）に{整理|せいり}しよう。{問|と}い2は「{芽|め}が{出|で}たら」の{手順|てじゅん}（{肥料|ひりょう}→{土|つち}を{少|すこ}し→{根|ね}に{付|つ}いた{土|つち}を{落|お}とさずに{移|うつ}す）を{正確|せいかく}に追おう。',
      strategyTipVi:
        'Câu 1 hỏi cách tưới nước theo 4 giai đoạn sinh trưởng — đọc lướt tìm từ khóa 「水やり」「水」 ở các đề mục. Câu 2 hỏi thứ tự sang chậu khi nảy mầm — chú ý 2 bẫy: thứ tự cho phân bón trước hay đất trước, và có rũ đất ở rễ hay không.',
      keywordsJp: ['{水|みず}やり', '{土|つち}が{乾|かわ}いてから', 'つぼみがふくらんでから', '{肥料|ひりょう}', '{根|ね}に{付|つ}いた{土|つち}'],
      themeVi: 'Hướng dẫn kỹ thuật tưới nước và sang chậu khi trồng hoa bìm bìm (Asagao)',
      paragraphs: [
        {
          id: 'p3info-p68-p1',
          sentences: [
            {
              id: 'p3info-p68-p1-s1',
              jp: 'アサガオの{育|そだ}て{方|かた} ／ アサガオは、7{月|がつ}から10{月|がつ}に{花|はな}が{咲|さ}きます。その{名|な}の{通|とお}り、{朝咲|あささ}く{花|はな}です。',
              vi: 'Cách trồng hoa bìm bìm / Hoa bìm bìm nở từ tháng 7 đến tháng 10. Đúng như tên gọi, đây là loài hoa nở vào buổi sáng.',
              roleTag: 'Giới thiệu',
            },
            {
              id: 'p3info-p68-p1-s2',
              jp: '【{種|たね}まき〜{芽|め}が{出|で}るまで】5{月|がつ}が{最適|さいてき}です。アサガオの{種|たね}は{皮|かわ}が{固|かた}いので、{表面|ひょうめん}に{少|すこ}し{傷|きず}をつけ、{一晩水|ひとばんみず}につけてからまくと{芽|め}が{出|で}やすくなります。{植木鉢|うえきばち}などに{土|つち}を{入|い}れて{湿|しめ}らせ、{種|たね}が{重|かさ}ならないようにばらばらにまきます。1センチくらい{土|つち}をかぶせて、{乾|かわ}かさないように{毎日水|まいにちみず}やりをします。{種|たね}は{一週間程度|いっしゅうかんていど}で{芽|め}が{出|で}ます。',
              vi: '【Từ lúc gieo hạt đến khi nảy mầm】Tháng 5 là thích hợp nhất. ... Phủ khoảng 1cm đất lên và tưới nước mỗi ngày để không bị khô. Hạt sẽ nảy mầm sau khoảng 1 tuần.',
              roleTag: 'Giai đoạn 1: Gieo hạt (tưới mỗi ngày)',
            },
          ],
        },
        {
          id: 'p3info-p68-p2',
          sentences: [
            {
              id: 'p3info-p68-p2-s1',
              jp: '【{芽|め}が{出|で}たら】{芽|め}が{出|で}た{後|あと}、{葉|は}が3〜4{枚程度|まいていど}になったら、{少|すこ}し{大|おお}きい{植木鉢|うえきばち}に{植|う}えかえます。',
              vi: '【Khi nảy mầm】Sau khi nảy mầm, khi có khoảng 3–4 lá thì sang chậu sang chậu hoa lớn hơn một chút.',
              roleTag: 'Giai đoạn 2: Sang chậu',
            },
            {
              id: 'p3info-p68-p2-s2',
              jp: '{新|あたら}しい{植木鉢|うえきばち}の{底|そこ}に{肥料|ひりょう}を{入|い}れておきます。{土|つち}を{少|すこ}し{入|い}れたところで、アサガオを{移|うつ}します。',
              vi: 'Đặt sẵn phân bón ở đáy chậu mới. Sau khi cho một ít đất vào thì chuyển cây hoa bìm bìm sang.',
              roleTag: 'Thứ tự: Phân bón → Đất ít',
            },
            {
              id: 'p3info-p68-p2-s3',
              jp: 'アサガオを{鉢|はち}から{抜|ぬ}くとき、{根|ね}に{付|つ}いた{土|つち}を{落|お}とさないように{注意|ちゅうい}しましょう。{土|つち}が{付|つ}いたまま{新|あたら}しい{鉢|はち}に{植|う}えかえます。',
              vi: 'Khi nhổ hoa bìm bìm khỏi chậu, hãy chú ý đừng làm rơi đất bám ở rễ. Sang chậu mới trong tình trạng vẫn còn đất bám.',
              roleTag: 'Giữ nguyên đất bám ở rễ',
            },
          ],
        },
        {
          id: 'p3info-p68-p3',
          sentences: [
            {
              id: 'p3info-p68-p3-s1',
              jp: '【{花|はな}が{咲|さ}くまで】{鉢|はち}は{日当|ひあ}たりの{良|よ}い{場所|ばしょ}に{置|お}きますが、{夜|よる}は{光|ひかり}の{当|あ}たらない{場所|ばしょ}に{置|お}きましょう。ツルが{伸|の}びてきたら、{棒|ぼう}などを{立|た}てます。',
              vi: '【Đến khi hoa nở】Đặt chậu ở nơi có nắng tốt, nhưng ban đêm đặt ở nơi không có ánh sáng chiếu vào. Khi dây leo dài ra thì cắm cọc.',
            },
            {
              id: 'p3info-p68-p3-s2',
              jp: 'つぼみがつくまでは、{土|つち}が{乾|かわ}いてから、{水|みず}をたっぷりやるようにします。つぼみがふくらんできたら、{毎日水|まいにちみず}やりをしましょう。',
              vi: 'Cho đến khi ra nụ, hãy tưới thật nhiều nước sau khi đất đã khô. Khi nụ đã phồng lên, hãy tưới nước mỗi ngày.',
              roleTag: 'Giai đoạn 3: Nụ (khô mới tưới → phồng tưới mỗi ngày)',
            },
            {
              id: 'p3info-p68-p3-s3',
              jp: '【{花|はな}が{咲|さ}いたら】{花|はな}が{咲|さ}いている{間|あいだ}は、{水|みず}を{毎日与|まいにちあた}えます。{肥料|ひりょう}はやらないようにしましょう。',
              vi: '【Khi hoa nở】Trong thời gian hoa đang nở, hãy tưới nước mỗi ngày. Đừng bón phân.',
              roleTag: 'Giai đoạn 4: Hoa nở (tưới mỗi ngày)',
            },
            {
              id: 'p3info-p68-p3-s4',
              jp: '【{種|たね}を{取|と}る】{花|はな}が{咲|さ}き{終|お}わると、{種|たね}ができます。{種|たね}が{茶色|ちゃいろ}になったら{取|と}って、{日|ひ}の{当|あ}たらない{場所|ばしょ}で{乾|かわ}かします。{来年|らいねん}まけば、また{美|うつく}しい{花|はな}が{楽|たの}しめます。',
              vi: '【Thu hoạch hạt】Khi hoa tàn sẽ kết hạt. Khi hạt chuyển sang màu nâu thì hái xuống và phơi khô ở nơi không có ánh nắng. Sang năm gieo lại sẽ lại được ngắm hoa đẹp.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問 1 (Lịch tưới nước)',
          contentJp: '{種|たね}まき後：{毎日|まいにち} ／ つぼみまで：{土|つち}が{乾|かわ}いてから ／ つぼみふくらむ〜{開花|かいか}：{毎日|まいにち}',
          contentVi: 'Gieo hạt: mỗi ngày → Đến khi có nụ: đất khô mới tưới → Nụ phồng & khi hoa nở: mỗi ngày.',
          accent: 'main',
        },
        {
          label: '問 2 (Thứ tự sang chậu)',
          contentJp: '①{底|そこ}に{肥料|ひりょう} → ②{土|つち}を{少|すこ}し → ③{根|ね}の{土|つち}を{落|お}とさず{抜|ぬ}いて{植|う}える',
          contentVi: 'Phân bón dưới đáy → cho ít đất → nhổ cây không làm rơi đất ở rễ rồi trồng vào.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{水|みず}やりは{種|たね}まき{後|ご}とつぼみがふくらんでから・{開花中|かいかちゅう}は{毎日|まいにち}、つぼみがつくまでは{土|つち}が{乾|かわ}いてから行う。{植|う}えかえは{鉢|はち}の{底|そこ}に{肥料|ひりょう}、その{上|うえ}に{土|つち}を{少|すこ}し{入|い}れ、{根|ね}の{土|つち}を{落|お}とさずに{移|うつ}す。',
      summaryVi:
        'Tưới nước mỗi ngày sau khi gieo hạt, khi nụ phồng và khi hoa nở; còn giai đoạn trước khi có nụ thì đợi đất khô mới tưới. Khi sang chậu: bỏ phân bón xuống đáy, thêm ít đất rồi chuyển cây mà không làm rơi đất bám rễ.',
      readingTipsVi: [
        'Câu 1 có nhiều mốc thời gian dễ rối: hãy dùng bút gạch nối trực tiếp các cụm từ 「毎日水やり」 và 「土が乾いてから」.',
        'Câu 2 bẫy ở thứ tự mũi tên (→) và từ phủ định 「落とさないように」 vs 「落として」.',
      ],
      vocabNotes: [
        {
          term: 'つぼみ',
          type: 'vocab',
          meaningVi: 'nụ hoa',
        },
        {
          term: 'ふくらむ',
          type: 'vocab',
          meaningVi: 'phồng lên, căng ra (nụ hoa sắp nở)',
        },
        {
          term: '植えかえる',
          reading: 'うえかえる',
          type: 'vocab',
          meaningVi: 'sang chậu, trồng lại sang chỗ khác',
        },
        {
          term: '肥料',
          reading: 'ひりょう',
          type: 'vocab',
          meaningVi: 'phân bón',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-info-p68-q1',
          number: 1,
          promptJp: 'アサガオの{種|たね}をまこうと{思|おも}っている。{水|みず}のやり{方|かた}として{最|もっと}も{適切|てきせつ}な{方法|ほうほう}はどれか。',
          promptVi: 'Bạn đang định gieo hạt hoa bìm bìm. Phương pháp tưới nước nào sau đây phù hợp nhất?',
          correctKey: '3',
          evidenceSentenceIds: ['p3info-p68-p1-s2', 'p3info-p68-p3-s2', 'p3info-p68-p3-s3'],
          explanationVi:
            'Sau khi gieo hạt: tưới mỗi ngày. Sau khi sang chậu đến khi ra nụ: đợi đất khô mới tưới. Khi nụ phồng lên (và khi hoa nở): tưới mỗi ngày. Đáp án 3 khớp hoàn toàn.',
          options: [
            {
              key: '1',
              text: '{種|たね}をまいた{後毎日水|あとまいにちみず}をやる。{植|う}えかえた{後|あと}、つぼみがつくまでは{毎日水|まいにちみず}をやるが、{花|はな}が{咲|さ}いてからはあまりやらない。',
              meaningVi: 'Sau gieo tưới mỗi ngày. Đến khi ra nụ tưới mỗi ngày, hoa nở thì ít tưới.',
              noteVi: 'Sai cả hai vế sau (đến khi ra nụ: đất khô mới tưới; hoa nở: tưới mỗi ngày).',
            },
            {
              key: '2',
              text: '{種|たね}をまいた{後|あと}あまり{水|みず}をやらない。{植|う}えかえた{後|あと}、つぼみがつくまで{毎日|まいにち}たっぷり{水|みず}をやり、{花|はな}が{咲|さ}いてからも、{毎日水|まいにちみず}をやる。',
              meaningVi: 'Sau gieo ít tưới. Đến khi ra nụ tưới nhiều mỗi ngày...',
              noteVi: 'Sai ở giai đoạn gieo hạt và giai đoạn trước khi ra nụ.',
            },
            {
              key: '3',
              text: '{種|たね}をまいた{後毎日水|あとまいにちみず}をやる。{植|う}えかえた{後|あと}、つぼみがつくまでは{土|つち}が{乾|かわ}いてから{水|みず}をやり、つぼみがふくらんでからは{毎日水|まいにちみず}をやる。',
              meaningVi: 'Sau gieo tưới mỗi ngày. Sau sang chậu, trước khi có nụ thì đất khô mới tưới, nụ phồng lên thì tưới mỗi ngày.',
              noteVi: 'Đúng: Khớp chính xác hướng dẫn từng giai đoạn.',
            },
            {
              key: '4',
              text: '{種|たね}をまいた{後|あと}あまり{水|みず}をやらない。{植|う}えかえた{後|あと}は、{花|はな}が{終|お}わるまでずっと、{土|つち}が{乾|かわ}いてからたっぷり{水|みず}をやる。',
              meaningVi: 'Sau gieo ít tưới. Sau sang chậu suốt tới khi tàn chỉ tưới khi đất khô.',
              noteVi: 'Sai ở cả giai đoạn gieo hạt và giai đoạn nụ phồng / nở hoa.',
            },
          ],
        },
        {
          id: 'dokkai-p3-info-p68-q2',
          number: 2,
          promptJp: '{芽|め}が{出|で}たので{植|う}えかえようと{思|おも}っている。{次|つぎ}のうち{最|もっと}も{適切|てきせつ}なやり{方|かた}はどれか。',
          promptVi: 'Vì cây đã nảy mầm nên định sang chậu. Cách làm nào sau đây phù hợp nhất?',
          correctKey: '1',
          evidenceSentenceIds: ['p3info-p68-p2-s2', 'p3info-p68-p2-s3'],
          explanationVi:
            'Hướng dẫn ghi rõ: Cho phân bón vào đáy chậu mới → cho một ít đất → nhổ cây sao cho không làm rơi đất bám ở rễ rồi trồng. Đáp án 1 đúng.',
          options: [
            {
              key: '1',
              text: '{新|あたら}しい{鉢|はち}の{底|そこ}に{肥料|ひりょう}を{入|い}れる→{少|すこ}し{土|つち}を{入|い}れる→{根|ね}に{付|つ}いた{土|つち}を{落|お}とさないように{前|まえ}の{鉢|はち}からアサガオを{抜|ぬ}いて{植|う}える',
              meaningVi: 'Bỏ phân bón vào đáy chậu mới → cho ít đất → nhổ cây không làm rơi đất bám ở rễ rồi trồng.',
              noteVi: 'Đúng: Đúng thứ tự và giữ nguyên đất ở rễ.',
            },
            {
              key: '2',
              text: '{新|あたら}しい{鉢|はち}の{底|そこ}に{土|つち}を{少|すこ}し{入|い}れる→{肥料|ひりょう}を{入|い}れる→{前|まえ}の{鉢|はち}からアサガオを{抜|ぬ}いて、{根|ね}に{付|つ}いた{土|つち}を{落|お}として{植|う}える',
              meaningVi: 'Cho đất trước rồi mới bỏ phân → làm rơi đất ở rễ rồi trồng.',
              noteVi: 'Sai cả thứ tự phân/đất lẫn việc làm rơi đất ở rễ.',
            },
            {
              key: '3',
              text: '{新|あたら}しい{鉢|はち}に{土|つち}を{少|すこ}し{入|い}れる→{根|ね}に{付|つ}いた{土|つち}を{落|お}とさないように{鉢|はち}からアサガオを{抜|ぬ}く→アサガオを{植|う}えてから{肥料|ひりょう}を{入|い}れる',
              meaningVi: 'Cho ít đất → nhổ cây giữ đất → trồng xong mới bón phân.',
              noteVi: 'Sai: Phân bón phải bỏ xuống đáy chậu trước.',
            },
            {
              key: '4',
              text: '{新|あたら}しい{鉢|はち}の{底|そこ}に{肥料|ひりょう}を{入|い}れる→{少|すこ}し{土|つち}を{入|い}れる→{前|まえ}の{鉢|はち}からアサガオを{抜|ぬ}いて、{根|ね}に{付|つ}いた{土|つち}を{落|お}として{植|う}える',
              meaningVi: 'Bỏ phân → ít đất → nhổ cây làm rơi đất ở rễ rồi trồng.',
              noteVi: 'Sai: Không được làm rơi đất bám ở rễ.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 69
    // =========================================================================
    {
      id: 'dokkai-p3-info-p69',
      badge: '練習 69 · 日程表',
      titleVi: 'Lịch Open Campus các trường đại học khu vực Tokyo (10 trường)',
      strategyTipJp:
        '{問|と}い1は「{経済学部|けいざいがくぶ}」「{選択肢|せんたくし}の4つの{日付|ひづけ}（7/31, 8/21, 8/22, 8/28）」で{数|かぞ}えよう。{問|と}い2は「8{月|がつ}20{日以降|にちいこう}」「{工学部|こうがくぶ}」かつ{選択肢|せんたくし}の4{大学|だいがく}（ひがし・にしき・{一本木|いっぽんぎ}・{早田|そうだ}）だけを{確認|かくにん}しよう！',
      strategyTipVi:
        'Câu 1: chỉ cần kiểm tra những trường có khoa Kinh tế (経済学部) vào 4 ngày trong đáp án (7/31, 8/21, 8/22, 8/28). Câu 2: Chris xem bảng ngày 20/8 và muốn đi khoa Kỹ thuật (工学部) — chú ý lọc những ngày đã trôi qua (trước 20/8) và kiểm tra đúng khoa + yêu cầu đăng ký/đặt trước.',
      keywordsJp: ['{経済学部|けいざいがくぶ}', '{工学部|こうがくぶ}', '8{月|がつ}20{日以降|にちいこう}', '{予約不要|よやくふよう}', '{申込|もうしこみ}'],
      themeVi: 'Tra cứu lịch ngày hội Open Campus của 10 trường đại học khu vực Tokyo',
      paragraphs: [
        {
          id: 'p3info-p69-p1',
          sentences: [
            {
              id: 'p3info-p69-p1-s1',
              jp: '{東京地区|とうきょうちく} オープンキャンパス{実施校|じっしこう}と{日程|にってい}（1〜5）\n・みやこ{経済大学|けいざいだいがく}（{経済|けいざい}）：①7/31（{土|土}）②8/21（{土|土}）③8/28（{土|土}）｜キャンパスツアー{実施|じっし}（①②③11:00〜 ③13:00〜）{自由参加|じゆうさんか}',
              vi: '・ĐH Kinh tế Miyako (Kinh tế): ① 31/7 (T7), ② 21/8 (T7), ③ 28/8 (T7) | Tham quan campus (①②③ 11:00~, ③ 13:00~), tham gia tự do.',
              roleTag: 'Trường 1–5',
            },
            {
              id: 'p3info-p69-p1-s2',
              jp: '・ひがし{大学|だいがく}（{経済|けいざい}・{経営|けいえい}・{工|こう}）：①7/17（{土|土}）②8/1（{日|にち}）③8/22（{日|にち}）｜{入試問題解説実施|にゅうしもんだいかいせつじっし}（①②のみ）。{希望者|きぼうしゃ}は{大学|だいがく}ホームページから{申込|もうしこみ}',
              vi: '・ĐH Higashi (Kinh tế, Quản trị, Kỹ thuật): ① 17/7 (T7), ② 1/8 (CN), ③ 22/8 (CN) | Giải đề thi tuyển sinh (chỉ ①②). Người có nguyện vọng đăng ký qua trang chủ trường.',
              roleTag: 'Higashi: Giải đề chỉ ①② (đã qua)',
            },
            {
              id: 'p3info-p69-p1-s3',
              jp: '・{野口工科大学|のぐちこうかだいがく}（{工|こう}）：①8/22（{日|にち}）②8/29（{日|にち}）③9/5（{日|にち}）｜{入試説明会|にゅうしせつめいかい}（②③11:00〜）{予約不要|よやくふよう}・{入退場自由|にゅうたいじょうじゆう}',
              vi: '・ĐH Kỹ thuật Noguchi (Kỹ thuật): ① 22/8 (CN), ② 29/8 (CN), ③ 5/9 (CN) | Tư vấn tuyển sinh (②③ 11:00~), không cần đặt trước, ra vào tự do.',
            },
            {
              id: 'p3info-p69-p1-s4',
              jp: '・にしき{大学|だいがく}（{経営|けいえい}・{農|のう}）：①8/14（{土|土}）②8/28（{土|土}）③8/29（{日|にち}）｜{模擬授業実施|もぎじゅぎょうじっし}（②10:00〜）{予約|よやく}は{大学|だいがく}ホームページへ',
              vi: '・ĐH Nishiki (Quản trị, Nông nghiệp): ① 14/8 (T7), ② 28/8 (T7), ③ 29/8 (CN) | Giờ học mô phỏng (② 10:00~), đặt lịch qua trang chủ trường.',
              roleTag: 'Nishiki: Không có khoa Kỹ thuật',
            },
            {
              id: 'p3info-p69-p1-s5',
              jp: '・{一本木大学|いっぽんぎだいがく}（{工|こう}・{経済|けいざい}）：①7/24（{土|土}）②8/21（{土|土}）③8/28（{土|土}）｜{入試説明会|にゅうしせつめいかい}（②③{各午前|かくごぜん}・{午後|ごご}）。{希望者|きぼうしゃ}は{大学|だいがく}ホームページから{申込|もうしこみ}',
              vi: '・ĐH Ippongi (Kỹ thuật, Kinh tế): ① 24/7 (T7), ② 21/8 (T7), ③ 28/8 (T7) | Tư vấn tuyển sinh (②③ sáng & chiều). Người có nguyện vọng đăng ký qua trang chủ trường.',
              roleTag: 'Ippongi: Có Kỹ thuật & Kinh tế (21/8, 28/8)',
            },
          ],
        },
        {
          id: 'p3info-p69-p2',
          sentences: [
            {
              id: 'p3info-p69-p2-s1',
              jp: '{東京地区|とうきょうちく} オープンキャンパス{実施校|じっしこう}と{日程|にってい}（6〜10）\n・{目黒大学|めぐろだいがく}（{文学|ぶんがく}・{教育|きょういく}）：①7/17（{土|土}）②7/18（{日|にち}）③8/22（{日|にち}）｜{各日入試相談会|かくにちにゅうしそうだんかい}あり、{予約不要|よやくふよう}',
              vi: '・ĐH Meguro (Văn học, Giáo dục): ① 17/7, ② 18/7, ③ 22/8 | Có tư vấn tuyển sinh mỗi ngày, không cần đặt trước.',
              roleTag: 'Trường 6–10',
            },
            {
              id: 'p3info-p69-p2-s2',
              jp: '・{白山大学|はくさんだいがく}（{経済|けいざい}・{経営|けいえい}）：①8/21（{土|土}）②10/10（{日|にち}）｜②は{大学祭期間中|だいがくさいきかんちゅう}',
              vi: '・ĐH Hakusan (Kinh tế, Quản trị): ① 21/8 (T7), ② 10/10 (CN) | ② diễn ra trong kỳ lễ hội trường.',
              roleTag: 'Hakusan: Có Kinh tế ngày 21/8',
            },
            {
              id: 'p3info-p69-p2-s3',
              jp: '・{早田大学|そうだだいがく}（{理|り}・{工|こう}・{農|のう}）：①8/7（{土|土}）②8/28（{土|土}）｜{入試相談会実施|にゅうしそうだんかいじっし}（10:00〜16:00）{両日|りょうじつ} {予約不要|よやくふよう}・{入退場自由|にゅうたいじょうじゆう}',
              vi: '・ĐH Soda (Khoa học tự nhiên, Kỹ thuật, Nông nghiệp): ① 7/8 (T7), ② 28/8 (T7) | Tư vấn tuyển sinh (10:00–16:00), cả 2 ngày không cần đặt trước, ra vào tự do.',
              roleTag: 'Soda: Không cần đặt trước',
            },
            {
              id: 'p3info-p69-p2-s4',
              jp: '・すみだ{大学|だいがく}（{工|こう}）：①8/1（{日|にち}）②8/29（{日|にち}）｜{模擬授業実施|もぎじゅぎょうじっし}（①のみ）{希望者|きぼうしゃ}は{大学|だいがく}ホームページから{予約申込|よやくもうしこみ}',
              vi: '・ĐH Sumida (Kỹ thuật): ① 1/8 (CN), ② 29/8 (CN) | Giờ học mô phỏng (chỉ ①), đăng ký đặt trước qua trang chủ.',
            },
            {
              id: 'p3info-p69-p2-s5',
              jp: '・{茶|ちゃ}の{木大学|きだいがく}（{文学|ぶんがく}・{教育|きょういく}・{理|り}）：8/29（{日|にち}）｜{模擬授業実施|もぎじゅぎょうじっし}、{予約不要|よやくふよう}・{入退場自由|にゅうたいじょうじゆう}',
              vi: '・ĐH Chanoki (Văn học, Giáo dục, Khoa học tự nhiên): 29/8 (CN) | Giờ học mô phỏng, không cần đặt trước.',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問 1 (Khoa Kinh tế, nhiều trường nhất)',
          contentJp: '7/31：1{校|こう}（みやこ）／ 8/21：3{校|こう}（みやこ・{一本木|いっぽんぎ}・{白山|はくさん}）／ 8/22：1{校|こう}（ひがし）／ 8/28：2{校|こう}（みやこ・{一本木|いっぽんぎ}）',
          contentVi: 'Ngày 21/8 có tới 3 trường có khoa Kinh tế (Miyako, Ippongi, Hakusan) — nhiều nhất trong 4 ngày.',
          accent: 'main',
        },
        {
          label: '問 2 (Sau 20/8, khoa Kỹ thuật)',
          contentJp: 'ひがし①②は終了 ／ にしきは{工学部|こうがくぶ}なし ／ {早田|そうだ}は{予約不要|よやくふよう} → {一本木大学|いっぽんぎだいがく}（②8/21・③8/28、{申込必要|もうしこみひつよう}）',
          contentVi: 'Chỉ có ĐH Ippongi có khoa Kỹ thuật, lịch ②③ sau 20/8, và cần đăng ký qua trang chủ nếu muốn tham dự tư vấn tuyển sinh.',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{経済学部|けいざいがくぶ}のオープンキャンパスが{最|もっと}も{多|おお}いのは8{月|がつ}21{日|にち}（みやこ・{一本木|いっぽんぎ}・{白山|はくさん}の3{校|こう}）。また8{月|がつ}20{日以降|にちいこう}に{工学部|こうがくぶ}の{行事|ぎょうじ}へ{参加|さんか}するために{申込|もうしこみ}が{必要|ひつよう}なのは{一本木大学|いっぽんぎだいがく}である。',
      summaryVi:
        'Ngày có nhiều Open Campus khoa Kinh tế nhất là 21/8 (3 trường: Miyako, Ippongi, Hakusan). Sau 20/8, với khoa Kỹ thuật thì ĐH Ippongi có buổi tư vấn tuyển sinh cần đăng ký trước qua trang chủ.',
      readingTipsVi: [
        'Luôn kiểm tra cột 学部 (Khoa) song song với cột 日時 (Ngày giờ) và 備考 (Ghi chú: ①②のみ, 予約不要...).',
        'Trong câu 2, ngày xem bảng là 20/8 nên mọi sự kiện có ký hiệu ① (17/7, 1/8...) đều đã trôi qua.',
      ],
      vocabNotes: [
        {
          term: '模擬授業',
          reading: 'もぎじゅぎょう',
          type: 'vocab',
          meaningVi: 'tiết học thử / giờ học mô phỏng (cho học sinh trải nghiệm)',
        },
        {
          term: '入退場自由',
          reading: 'にゅうたいじょうじゆう',
          type: 'expression',
          meaningVi: 'ra vào tự do (không cần ở lại suốt buổi)',
        },
        {
          term: '入試相談会',
          reading: 'にゅうしそうだんかい',
          type: 'vocab',
          meaningVi: 'buổi tư vấn tuyển sinh',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-info-p69-q1',
          number: 1,
          promptJp: 'ヤンさんは、{経済学部|けいざいがくぶ}のオープンキャンパスに{参加|さんか}したいと{考|かんが}えている。{一日|いちにち}でできるだけたくさん{回|まわ}りたいが、いちばんたくさん{回|まわ}れるのは{何月何日|なんがつなんにち}か。',
          promptVi: 'Anh Yang muốn tham gia Open Campus của khoa Kinh tế. Trong một ngày muốn đi được nhiều trường nhất có thể, ngày nào đi được nhiều nhất?',
          correctKey: '2',
          evidenceSentenceIds: ['p3info-p69-p1-s1', 'p3info-p69-p1-s5', 'p3info-p69-p2-s2'],
          explanationVi:
            'Đếm số trường có 経済学部 ở từng ngày: 7/31 (1 trường: みやこ経済), 8/21 (3 trường: みやこ経済, 一本木, 白山), 8/22 (1 trường: ひがし), 8/28 (2 trường: みやこ経済, 一本木). Vậy 8/21（土） nhiều nhất. Đáp án 2 đúng.',
          options: [
            { key: '1', text: '7/31（{土|土}）', meaningVi: 'Thứ Bảy 31/7', noteVi: 'Sai: Chỉ có 1 trường (みやこ経済大学).' },
            { key: '2', text: '8/21（{土|土}）', meaningVi: 'Thứ Bảy 21/8', noteVi: 'Đúng: Có tới 3 trường (みやこ経済・一本木・白山).' },
            { key: '3', text: '8/22（{日|にち}）', meaningVi: 'Chủ Nhật 22/8', noteVi: 'Sai: Chỉ có 1 trường (ひがし大学).' },
            { key: '4', text: '8/28（{土|土}）', meaningVi: 'Thứ Bảy 28/8', noteVi: 'Sai: Có 2 trường (みやこ経済・一本木).' },
          ],
        },
        {
          id: 'dokkai-p3-info-p69-q2',
          number: 2,
          promptJp: 'クリスさんは、8{月|がつ}20{日|にち}にこの{表|ひょう}を{見|み}た。{工学部|こうがくぶ}のオープンキャンパスへ{行|い}こうと{考|かんが}えているが、クリスさんがしたほうがいいことはどれか。',
          promptVi: 'Anh Chris xem bảng này vào ngày 20/8. Anh ấy định đi Open Campus của khoa Kỹ thuật, việc nào sau đây Chris nên làm?',
          correctKey: '3',
          evidenceSentenceIds: ['p3info-p69-p1-s2', 'p3info-p69-p1-s4', 'p3info-p69-p1-s5', 'p3info-p69-p2-s3'],
          explanationVi:
            'Xét 4 trường trong đáp án sau ngày 20/8: ひがし大学 có giải đề thi nhưng chỉ vào ①② (17/7, 1/8 — đã qua); にしき大学 không có 工学部; 早田大学 tư vấn tuyển sinh không cần đặt trước (予約不要); chỉ có 一本木大学 (có 工学部, lịch ②③ 21/8 & 28/8) yêu cầu đăng ký qua trang chủ. Đáp án 3 đúng.',
          options: [
            {
              key: '1',
              text: 'ひがし{大学|だいがく}の{入試問題解説|にゅうしもんだいかいせつ}に{申|もう}し{込|こ}む。',
              meaningVi: 'Đăng ký buổi giải đề thi tuyển sinh của ĐH Higashi.',
              noteVi: 'Sai: Lịch giải đề chỉ tổ chức vào ① (17/7) và ② (1/8) — đều đã qua trước 20/8.',
            },
            {
              key: '2',
              text: 'にしき{大学|だいがく}の{模擬授業|もぎじゅぎょう}を{予約|よやく}する。',
              meaningVi: 'Đặt lịch giờ học mô phỏng của ĐH Nishiki.',
              noteVi: 'Sai: ĐH Nishiki chỉ có khoa Quản trị & Nông nghiệp, không có khoa Kỹ thuật.',
            },
            {
              key: '3',
              text: '{一本木大学|いっぽんぎだいがく}の{入試説明会|にゅうしせつめいかい}に{申|もう}し{込|こ}む。',
              meaningVi: 'Đăng ký buổi tư vấn tuyển sinh của ĐH Ippongi.',
              noteVi: 'Đúng: Có khoa Kỹ thuật, tổ chức vào 21/8 và 28/8, cần đăng ký qua trang chủ.',
            },
            {
              key: '4',
              text: '{早田大学|そうだだいがく}の{入試相談会|にゅうしそうだんかい}を{予約|よやく}する。',
              meaningVi: 'Đặt lịch buổi tư vấn tuyển sinh của ĐH Soda.',
              noteVi: 'Sai: Ghi chú rõ 「両日 予約不要」 (cả 2 ngày không cần đặt trước).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 練習 70
    // =========================================================================
    {
      id: 'dokkai-p3-info-p70',
      badge: '練習 70 · 一覧表',
      titleVi: 'Danh sách ký túc xá sinh viên Đại học Sakura (学生寮一覧)',
      strategyTipJp:
        '{表|ひょう}の{下|した}にある2つの◆{注記|ちゅうき}（「{学部|がくぶ}5・6{年次|ねんじ}は{医学部|いがくぶ}等」「{在寮年限|ざいりょうねんげん}の（ ）は{医学部等|いがくぶとう}」）を{絶対|ぜったい}に{見落|みお}とさないこと！{問|と}い1は「{経済学部|けいざいがくぶ}1{年男子|ねんだんし}・4{年間|ねんかん}」、{問|と}い2は「{医学部|いがくぶ}2{年男子|ねんだんし}が{来年度|らいねんど}（3{年|ねん}〜6{年|ねん}）までいられる{一人部屋|ひとりべや}で{最安|さいやす}」を{探|さが}そう。',
      strategyTipVi:
        'Bài kinh điển hay bẫy ở 2 dòng chú thích ◆ cuối bảng! Câu 1: sinh viên nam năm nhất khoa Kinh tế (chỉ ở 4 năm, không tính ngoặc đơn). Câu 2: sinh viên nam năm 2 khoa Y muốn ở từ năm sau (năm 3 đến năm 6 = 4 năm), phòng đơn, rẻ nhất — lúc này phải nhìn vào số trong ngoặc đơn ( ) ở cột 在寮年限!',
      keywordsJp: ['{入寮対象学生|にゅうりょうたいしょうがくせい}', '{在寮年限|ざいりょうねんげん}', '（ ）{医学部|いがくぶ}', '{一人部屋|ひとりべや}', '{料金|りょうきん}'],
      themeVi: 'Tra cứu bảng 9 ký túc xá của Đại học Sakura theo khoa, giới tính, thời hạn ở và loại phòng',
      paragraphs: [
        {
          id: 'p3info-p70-p1',
          sentences: [
            {
              id: 'p3info-p70-p1-s1',
              jp: '{学生寮一覧|がくせいりょういちらん}（1〜5）\n・レジデンス{桜|さくら}（{鉄筋|てっきん}5{階|かい}・2000{年|ねん}）：{学部|がくぶ}（1・2{年生|ねんせい}）の{男子学生|だんしがくせい}｜{在寮年限|ざいりょうねんげん}：2{年|ねん}｜{一人部屋|ひとりべや}・エアコン{付|つ}き｜50{名|めい}｜6,800{円|えん}',
              vi: '・Residence Sakura (5 tầng, 2000): Nam SV ĐH năm 1–2 | Tối đa: 2 năm | Phòng đơn có điều hòa | 50 người | 6.800 yên/tháng.',
              roleTag: 'Ký túc xá 1–5',
            },
            {
              id: 'p3info-p70-p1-s2',
              jp: '・レジデンス{緑|みどり}（{鉄筋|てっきん}5{階|かい}・1999{年|ねん}）：{学部|がくぶ}（1・2{年生|ねんせい}）の{女子学生|じょしがくせい}｜2{年|ねん}｜{一人部屋|ひとりべや}・エアコン{付|つ}き｜50{名|めい}｜6,800{円|えん}',
              vi: '・Residence Midori (5 tầng, 1999): Nữ SV ĐH năm 1–2 | Tối đa: 2 năm | Phòng đơn có điều hòa | 50 người | 6.800 yên/tháng.',
            },
            {
              id: 'p3info-p70-p1-s3',
              jp: '・あさひ{寮|りょう}（{鉄筋|てっきん}5{階|かい}・1982{年|ねん}）：{学部|がくぶ}（1・2{年生|ねんせい}）の{男子学生|だんしがくせい}｜2{年|ねん}｜{一人部屋|ひとりべや}｜100{名|めい}｜4,000{円|えん}',
              vi: '・Asahi-ryo (5 tầng, 1982): Nam SV ĐH năm 1–2 | Tối đa: 2 năm | Phòng đơn | 100 người | 4.000 yên/tháng.',
            },
            {
              id: 'p3info-p70-p1-s4',
              jp: '・ゆうやけ{寮|りょう}（{鉄筋|てっきん}5{階|かい}・1981{年|ねん}）：{学部|がくぶ}（3〜6{年生|ねんせい}）・{大学院|だいがくいん}の{男子学生|だんしがくせい}｜2{年|ねん}｜{一人部屋|ひとりべや}・エアコン{付|つ}き（60{名|めい}・5,000{円|えん}）／ {二人部屋|ふたりべや}・エアコン{付|つ}き（70{名|めい}・4,800{円|えん}）',
              vi: '・Yuyake-ryo (5 tầng, 1981): Nam SV ĐH năm 3–6 & Cao học | Tối đa: 2 năm | Phòng đơn có ĐH (5.000 yên) / Phòng đôi có ĐH (4.800 yên).',
            },
            {
              id: 'p3info-p70-p1-s5',
              jp: '・かえで{寮|りょう}（{鉄筋|てっきん}4{階|かい}・1981{年|ねん}）：{学部|がくぶ}（1〜6{年生|ねんせい}）・{大学院|だいがくいん}の{女子学生|じょしがくせい}｜4{年|ねん}（6{年|ねん}）｜{一人部屋|ひとりべや}・エアコン{付|つ}き｜64{名|めい}｜4,800{円|えん}',
              vi: '・Kaede-ryo (4 tầng, 1981): Nữ SV ĐH năm 1–6 & Cao học | Tối đa: 4 năm (6 năm) | Phòng đơn có điều hòa | 64 người | 4.800 yên/tháng.',
            },
          ],
        },
        {
          id: 'p3info-p70-p2',
          sentences: [
            {
              id: 'p3info-p70-p2-s1',
              jp: '{学生寮一覧|がくせいりょういちらん}（6〜9）\n・{白波寮|しらなみりょう}（{鉄筋|てっきん}2{階|かい}・1975{年|ねん}）：{学部|がくぶ}（1〜6{年生|ねんせい}）・{大学院|だいがくいん}の{男子学生|だんしがくせい}｜{在寮年限|ざいりょうねんげん}：2{年|ねん}（4{年|ねん}）｜{一人部屋|ひとりべや}（22{名|めい}・4,000{円|えん}）／ {二人部屋|ふたりべや}（60{名|めい}・3,500{円|えん}）',
              vi: '・Shiranami-ryo (2 tầng, 1975): Nam SV ĐH năm 1–6 & Cao học | Tối đa: 2 năm (4 năm) | Phòng đơn (22 người, 4.000 yên) / Phòng đôi (60 người, 3.500 yên).',
              roleTag: '白波寮：Đáp án 問2',
            },
            {
              id: 'p3info-p70-p2-s2',
              jp: '・{清風寮|せいふうりょう}（{鉄筋|てっきん}4{階|かい}・1975{年|ねん}）：{学部|がくぶ}（3〜6{年生|ねんせい}）・{大学院|だいがくいん}の{男子学生|だんしがくせい}｜4{年|ねん}（6{年|ねん}）｜{一人部屋|ひとりべや}｜96{名|めい}｜4,500{円|えん}',
              vi: '・Seifu-ryo (4 tầng, 1975): Nam SV ĐH năm 3–6 & Cao học | Tối đa: 4 năm (6 năm) | Phòng đơn | 96 người | 4.500 yên/tháng.',
            },
            {
              id: 'p3info-p70-p2-s3',
              jp: '・{大空寮|おおぞらりょう}（{鉄筋|てっきん}4{階|かい}・1970{年|ねん}）：{学部|がくぶ}（1〜6{年生|ねんせい}）・{大学院|だいがくいん}の{男子学生|だんしがくせい}｜4{年|ねん}（6{年|ねん}）｜{四人部屋|よにんべや}｜160{名|めい}｜700{円|えん}',
              vi: '・Ozora-ryo (4 tầng, 1970): Nam SV ĐH năm 1–6 & Cao học | Tối đa: 4 năm (6 năm) | Phòng 4 người | 160 người | 700 yên/tháng.',
              roleTag: '大空寮：Đáp án 問1',
            },
            {
              id: 'p3info-p70-p2-s4',
              jp: '・{青梅寮|おうめりょう}（{鉄筋|てっきん}4{階|かい}・1970{年|ねん}）：{学部|がくぶ}（1〜6{年生|ねんせい}）・{大学院|だいがくいん}の{女子学生|じょしがくせい}｜4{年|ねん}（6{年|ねん}）｜{四人部屋|よにんべや}｜160{名|めい}｜700{円|えん}',
              vi: '・Ome-ryo (4 tầng, 1970): Nữ SV ĐH năm 1–6 & Cao học | Tối đa: 4 năm (6 năm) | Phòng 4 người | 160 người | 700 yên/tháng.',
            },
            {
              id: 'p3info-p70-p2-s5',
              jp: '◆{入寮対象者学生欄|にゅうりょうたいしょうしゃがくせいらん}の{学部|がくぶ}5・6{年次|ねんじ}は、{医学部|いがくぶ}・{歯学部|しがくぶ}・{薬学部薬学科|やくがくぶやくがっか}の{学生|がくせい}を{示|しめ}します。 ／ ◆{在寮年限欄|ざいりょうねんげんらん}の（ ）は、{医学部|いがくぶ}・{歯学部|しがくぶ}・{薬学部薬学科学生|やくがくぶやくがっかがくせい}の{在寮年限|ざいりょうねんげん}を{示|しめ}します。',
              vi: '◆ Năm 5–6 ở cột đối tượng chỉ sinh viên khoa Y, Nha, Dược. / ◆ Số trong ngoặc đơn ( ) ở cột thời hạn ở KTX chỉ thời hạn tối đa dành cho sinh viên khoa Y, Nha, Dược.',
              roleTag: '◆ Chú thích quan trọng',
            },
          ],
        },
      ],
      structureNodes: [
        {
          label: '問 1 (Kinh tế năm 1, nam, ở 4 năm)',
          contentJp: '{在寮年限|ざいりょうねんげん}4{年|ねん}：かえで・{清風|せいふう}・{大空|おおぞら}・{青梅|おうめ} → 1{年男子|ねんだんし}：{大空寮|おおぞらりょう}（1つ）',
          contentVi: '4 KTX có hạn 4 năm: Kaede (nữ), Ome (nữ), Seifu (chỉ từ năm 3), Ozora (nam 1–6) → chỉ có 1 nơi là Ozora-ryo.',
          accent: 'main',
        },
        {
          label: '問 2 (Y năm 3→6, nam, phòng đơn, rẻ nhất)',
          contentJp: '3〜6{年|ねん}（4{年間|ねんかん}）：{白波寮|しらなみりょう}（4{年|ねん}・{一人部屋|ひとりべや}4,000{円|えん}） vs {清風寮|せいふうりょう}（6{年|ねん}・{一人部屋|ひとりべや}4,500{円|えん}）→ {白波寮|しらなみりょう}',
          contentVi: 'Shiranami-ryo cho phép SV Y ở 4 năm (năm 3→6), phòng đơn giá 4.000 yên — rẻ hơn Seifu-ryo (4.500 yên).',
          accent: 'contrast',
        },
      ],
      summaryJp:
        '{経済学部|けいざいがくぶ}1{年男子|ねんだんし}が4{年間|ねんかん}いられるのは{大空寮|おおぞらりょう}の1つのみ。{医学部|いがくぶ}3〜6{年生|ねんせい}の{男子|だんし}が{一人部屋|ひとりべや}で4{年間|ねんかん}いられるうち{最安|さいやす}なのは{白波寮|しらなみりょう}（4,000{円|えん}）である。',
      summaryVi:
        'Nam sinh năm nhất khoa Kinh tế chỉ có duy nhất 1 KTX ở được suốt 4 năm là Ozora-ryo. Nam sinh khoa Y từ năm 3 đến năm 6 muốn ở phòng đơn rẻ nhất là Shiranami-ryo (4.000 yên/tháng, hạn cho khoa Y là 4 năm).',
      readingTipsVi: [
        'Luôn kiểm tra giới tính (男子 vs 女子) và năm học (1・2年生 vs 3〜6年生 vs 1〜6年生)!',
        'Trong câu 2, sinh viên năm 2 muốn vào từ "năm sau" (来年度 = năm 3) đến năm 6 tức là cần ở 4 năm (năm 3, 4, 5, 6), nên 白波寮 với hạn (4年) hoàn toàn đáp ứng được.',
      ],
      vocabNotes: [
        {
          term: '在寮年限',
          reading: 'ざいりょうねんげん',
          type: 'vocab',
          meaningVi: 'thời hạn tối đa được phép ở ký túc xá',
        },
        {
          term: '来年度',
          reading: 'らいねんど',
          type: 'vocab',
          meaningVi: 'năm học tới',
        },
        {
          term: '定員',
          reading: 'ていいん',
          type: 'vocab',
          meaningVi: 'chỉ tiêu, số lượng tiếp nhận tối đa',
        },
      ],
      questions: [
        {
          id: 'dokkai-p3-info-p70-q1',
          number: 1,
          promptJp: 'マイクさんは、さくら{大学経済学部|だいがくけいざいがくぶ}に{合格|ごうかく}した{男子学生|だんしがくせい}である。{入学|にゅうがく}してから{卒業|そつぎょう}するまで4{年間|ねんかん}、ずっと{住|す}んでいられる{寮|りょう}に{入|はい}りたいと{思|おも}っている。いくつあるか。',
          promptVi: 'Anh Mike là nam sinh viên đỗ khoa Kinh tế ĐH Sakura. Anh ấy muốn vào KTX có thể ở liên tục 4 năm từ khi nhập học đến khi tốt nghiệp. Có mấy nơi?',
          correctKey: '1',
          evidenceSentenceIds: ['p3info-p70-p2-s3'],
          explanationVi:
            'Các KTX có hạn 4 năm là かえで寮 (nữ), 青梅寮 (nữ), 清風寮 (nam nhưng chỉ từ năm 3–6), và 大空寮 (nam năm 1–6). Vậy chỉ có duy nhất 1 KTX là 大空寮. Đáp án 1 (1つ) đúng.',
          options: [
            { key: '1', text: '1つ', meaningVi: '1 nơi', noteVi: 'Đúng: Chỉ có 大空寮.' },
            { key: '2', text: '2つ', meaningVi: '2 nơi', noteVi: 'Sai: 清風寮 chỉ nhận từ năm 3.' },
            { key: '3', text: '3つ', meaningVi: '3 nơi', noteVi: 'Sai: かえで・青梅 dành cho nữ.' },
            { key: '4', text: '4つ', meaningVi: '4 nơi', noteVi: 'Sai.' },
          ],
        },
        {
          id: 'dokkai-p3-info-p70-q2',
          number: 2,
          promptJp: 'ファンさんは、さくら{大学医学部|だいがくいがくぶ}2{年生|ねんせい}の{男子学生|だんしがくせい}である。{来年度|らいねんど}から{寮|りょう}に{入|はい}りたいと{考|かんが}えている。{一人部屋|ひとりべや}で、6{年生|ねんせい}までいることができるいちばん{安|やす}い{寮|りょう}はどれか。',
          promptVi: 'Anh Phan là nam sinh viên năm 2 khoa Y ĐH Sakura, muốn vào KTX từ năm học tới (năm 3). KTX nào rẻ nhất có phòng đơn và ở được đến năm 6?',
          correctKey: '2',
          evidenceSentenceIds: ['p3info-p70-p2-s1', 'p3info-p70-p2-s5'],
          explanationVi:
            'Xét 4 lựa chọn cho nam sinh năm 3→6 khoa Y (cần ở 4 năm): ① あさひ寮 chỉ nhận năm 1–2 và tối đa 2 năm; ② 白波寮 nhận năm 1–6, hạn cho khoa Y là (4年), phòng đơn giá 4.000 yên; ③ 清風寮 hạn (6年), phòng đơn giá 4.500 yên (đắt hơn); ④ 大空寮 là phòng 4 người (không phải phòng đơn). Vậy 白波寮 rẻ nhất. Đáp án 2 đúng.',
          options: [
            { key: '1', text: 'あさひ{寮|りょう}', meaningVi: 'Asahi-ryo', noteVi: 'Sai: Chỉ nhận năm 1–2 và ở tối đa 2 năm.' },
            { key: '2', text: '{白波寮|しらなみりょう}', meaningVi: 'Shiranami-ryo', noteVi: 'Đúng: Phòng đơn 4.000 yên, hạn cho khoa Y là 4 năm (năm 3→6).' },
            { key: '3', text: '{清風寮|せいふうりょう}', meaningVi: 'Seifu-ryo', noteVi: 'Sai: Phòng đơn 4.500 yên (đắt hơn 白波寮).' },
            { key: '4', text: '{大空寮|おおぞらりょう}', meaningVi: 'Ozora-ryo', noteVi: 'Sai: Là phòng 4 người (四人部屋), không phải phòng đơn.' },
          ],
        },
      ],
    },
  ],
};
