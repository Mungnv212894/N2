import type { VocabEntry } from '../../../types/content';

export const mimiVocabU02: VocabEntry[] = [
  {
    number: 101,
    word: 'ヲ好む',
    reading: 'このむ',
    meaningVi: 'thích, ưa chuộng, ưa thích',
    examples: [
      {
        jp: '{一般|いっぱん}にお{年寄|としよ}りはあっさりした{味|あじ}を{好|この}む。',
        vi: 'Nói chung người lớn tuổi ưa thích hương vị thanh đạm.',
      },
      {
        jp: '{納豆|なっとう}は{嫌|きら}いではありませんが、{好|この}んでは{食|た}べません。',
        vi: 'Tôi không ghét natto, nhưng cũng không thích ăn lắm.',
      },
      {
        jp: 'この{薬|くすり}には、{虫|むし}の{好|この}まない{成分|せいぶん}が{含|ふく}まれている。',
        vi: 'Trong loại thuốc này có chứa thành phần mà côn trùng không thích.',
      },
    ],
    antonyms: ['ヲ嫌う（きらう）'],
    synonyms: ['ヲ好く（すく）※thường dùng ở thể bị động (vd: 彼女はだれからも好かれている)'],
    related: ['好きな', '(名) 好み（このみ）(vd: 人の好みはそれぞれ違う)'],
  },
  {
    number: 102,
    word: 'ヲ嫌う',
    reading: 'きらう',
    meaningVi: '① ghét, chán ghét ② kỵ, tránh (môi trường, điều kiện)',
    examples: [
      {
        jp: '① {彼女|かのじょ}は{彼|かれ}を{嫌|きら}っているようだ。',
        vi: 'Có vẻ như cô ấy đang ghét anh ta.',
      },
      {
        jp: '「そんなことをしたら、{恋人|こいびと}に{嫌|きら}われるよ」',
        vi: '«Làm chuyện như vậy thì sẽ bị người yêu ghét đấy.»',
      },
      {
        jp: '② この{植物|しょくぶつ}は{乾燥|かんそう}を{嫌|きら}う。',
        vi: 'Loài thực vật này kỵ khô hạn.',
      },
    ],
    antonyms: ['① ヲ好く（すく）', '② ヲ好む（このむ）'],
    related: ['①② 嫌いな'],
  },
  {
    number: 103,
    word: 'ヲ願う',
    reading: 'ねがう',
    meaningVi: '① cầu nguyện, mong ước ② nhờ vả, xin (lịch sự)',
    examples: [
      {
        jp: '① {世界平和|せかいへいわ}を{願|ねが}う。',
        vi: 'Cầu nguyện cho hòa bình thế giới.',
      },
      {
        jp: '「あなたの{健康|けんこう}と{成功|せいこう}を{願|ねが}っています」',
        vi: '«Tôi chúc/cầu mong cho sức khỏe và thành công của bạn.»',
      },
      {
        jp: '② 「もう{一度|いちど}お{願|ねが}いします」',
        vi: '«Xin vui lòng làm lại một lần nữa.»',
      },
      {
        jp: '「{間違|まちが}いのないよう、お{願|ねが}いします」',
        vi: '«Xin hãy lưu ý để không có sai sót.»',
      },
    ],
    related: ['① (名) 願い（ねがい）', '② (名) お願い（おねがい）'],
  },
  {
    number: 104,
    word: 'ガ甘える',
    reading: 'あまえる',
    meaningVi: '① làm nũng, nũng nịu ② dựa dẫm, xin nhận lòng tốt',
    examples: [
      {
        jp: '① {子|こ}どもが{母親|ははおや}にあまえる。',
        vi: 'Đứa trẻ làm nũng với mẹ.',
      },
      {
        jp: '② 「どうぞ、このかさをお{使|つか}いください」「では、お{言葉|ことば}に{甘|あま}えまして……」',
        vi: '«Xin mời dùng chiếc ô này ạ.» «Vậy tôi xin phép nhận lòng tốt của anh/chị...»',
      },
    ],
    related: ['① ヲ甘やかす（あまやかす）', '① (名) 甘え（あまえ）'],
  },
  {
    number: 105,
    word: 'ヲかわいがる',
    reading: 'かわいがる',
    meaningVi: 'yêu thương, cưng chiều, quý mến',
    examples: [
      {
        jp: '{息子|むすこ}は{妹|いもうと}をとてもかわいがっている。',
        vi: 'Con trai tôi rất yêu thương em gái.',
      },
      {
        jp: '{彼|かれ}は{上司|じょうし}にかわいがられている。',
        vi: 'Anh ấy được cấp trên quý mến.',
      },
    ],
  },
  {
    number: 106,
    word: 'ガ気付く＜気が付く',
    reading: 'きづく',
    meaningVi: '① nhận ra, phát hiện ra ② tỉnh lại, hồi tỉnh',
    examples: [
      {
        jp: '① {犯人|はんにん}は{刑事|けいじ}に{気付|きづ}いて{逃|に}げてしまった。',
        vi: 'Hung thủ nhận ra cảnh sát hình sự nên đã bỏ chạy mất.',
      },
      {
        jp: 'ゲームに{夢中|むちゅう}だったので、{父|ちち}が{帰|かえ}って{来|き}たことにも{気付|きづ}かなかった。',
        vi: 'Vì mải mê chơi game nên tôi thậm chí không nhận ra bố đã về.',
      },
      {
        jp: '② {車|くるま}にはねられ、{気付|きづ}いたときは{病院|びょういん}のベッドの{上|うえ}だった。',
        vi: 'Bị xe tông, lúc tỉnh lại tôi đã nằm trên giường bệnh.',
      },
    ],
    related: ['② 気を失う（きをうしなう）', '② 意識を取り戻す（いしきをとりもどす）'],
  },
  {
    number: 107,
    word: 'ヲ疑う',
    reading: 'うたがう',
    meaningVi: '① nghi ngờ (có tội) ② ngờ vực, nghi vấn',
    examples: [
      {
        jp: '① {警察|けいさつ}は{私|わたし}を{犯人|はんにん}ではないかと{疑|うたが}っているらしい。',
        vi: 'Hình như cảnh sát đang nghi ngờ tôi là thủ phạm.',
      },
      {
        jp: '② {小|ちい}さな{子|こ}どもは{人|ひと}を{疑|うたが}うことを{知|し}らない。',
        vi: 'Trẻ nhỏ không biết nghi ngờ người khác.',
      },
      {
        jp: '{私|わたし}は{彼|かれ}の{成功|せいこう}を{疑|うたが}ったことはない。',
        vi: 'Tôi chưa bao giờ nghi ngờ sự thành công của anh ấy.',
      },
    ],
    collocations: ['良識（りょうしき）を＿'],
    antonyms: ['ヲ信じる（しんじる）'],
    idioms: ['目（め）を＿ (vd: あり得ない光景を見て、自分の目を疑った)'],
    related: ['(名) ①② 疑い（うたがい）→ ＿を持つ、〜がある⇔ない (vd: ガンの疑いがある)'],
  },
  {
    number: 108,
    word: 'ガ苦しむ',
    reading: 'くるしむ',
    meaningVi: 'đau khổ, khổ sở, chịu đựng (bệnh tật, khó khăn)',
    examples: [
      {
        jp: '{学校|がっこう}でいじめられて{苦|くる}しんでいる{子|こ}どもが{大勢|おおぜい}いる。',
        vi: 'Có rất nhiều trẻ em đang đau khổ vì bị bắt nạt ở trường.',
      },
      {
        jp: '{私|わたし}は{長年|ながねん}{腰痛|ようつう}〔に／で〕{苦|くる}しんできた。',
        vi: 'Nhiều năm nay tôi đã phải chịu đựng chứng đau lưng.',
      },
    ],
    collocations: ['理解（りかい）に＿'],
    related: [
      '(名) 苦しみ（くるしみ）',
      '〈他〉ヲ苦しめる（くるしめる）(vd: 父は家族を大切にせず、母を苦しめた)',
    ],
  },
  {
    number: 109,
    word: 'ヲ悲しむ',
    reading: 'かなしむ',
    meaningVi: 'đau buồn, thương tiếc, buồn bã',
    examples: [
      {
        jp: '{娘|むすめ}はペットの{死|し}を{悲|かな}しんで、1{日中|にちじゅう}{泣|な}いていた。',
        vi: 'Con gái tôi đau buồn vì cái chết của thú cưng, khóc suốt cả ngày.',
      },
    ],
    antonyms: ['ヲ喜ぶ（よろこぶ）'],
    related: ['(名) 悲しみ（かなしみ）'],
  },
  {
    number: 110,
    word: 'ガがっかりする',
    reading: 'がっかりする',
    meaningVi: 'thất vọng, chán nản',
    examples: [
      {
        jp: '{試験|しけん}に{落|お}ちて、がっかりした。',
        vi: 'Tôi thất vọng vì trượt kỳ thi.',
      },
      {
        jp: 'この{結果|けっか}には〔がっかりしている／がっかりだ〕。',
        vi: 'Tôi thật thất vọng với kết quả này.',
      },
    ],
  },
  {
    number: 111,
    word: 'ヲ励ます',
    reading: 'はげます',
    meaningVi: 'động viên, khích lệ, cổ vũ',
    examples: [
      {
        jp: '{受験|じゅけん}に{失敗|しっぱい}した{友人|ゆうじん}を{励|はげ}ました。',
        vi: 'Tôi đã động viên người bạn bị trượt kỳ thi.',
      },
      {
        jp: '「{皆|みな}さんの{応援|おうえん}に{励|はげ}まされました」',
        vi: '«Tôi đã được tiếp thêm động lực nhờ sự cổ vũ của mọi người.»',
      },
    ],
    related: ['ヲ激励する（げきれいする）', '(名) 励まし（はげまし）'],
  },
  {
    number: 112,
    word: 'ガうなずく',
    reading: 'うなずく',
    meaningVi: '① gật đầu ② gật đầu đồng ý, chấp thuận',
    examples: [
      {
        jp: '① {祖父|そふ}は{何|なに}も{言|い}わずにうなずいた。',
        vi: 'Ông tôi không nói gì mà chỉ gật đầu.',
      },
      {
        jp: '② {何度|なんど}{頼|たの}んでも、{父|ちち}はうなずいてくれない。',
        vi: 'Dù có nài nỉ bao nhiêu lần, bố tôi vẫn không chịu gật đầu đồng ý.',
      },
    ],
  },
  {
    number: 113,
    word: 'ガ張り切る',
    reading: 'はりきる',
    meaningVi: 'hăng hái, phấn chấn, đầy nhiệt huyết',
    examples: [
      {
        jp: '{入社|にゅうしゃ}{第一日目|だいいちにちめ}、{娘|むすめ}は{張|は}り{切|き}って{出勤|しゅっきん}した。',
        vi: 'Ngày đầu tiên vào công ty, con gái tôi hăng hái đi làm.',
      },
      {
        jp: '{今年|ことし}も{運動会|うんどうかい}で{優勝|ゆうしょう}しようと、クラス{全員|ぜんいん}{張|は}り{切|き}っている。',
        vi: 'Cả lớp đều đang rất hăng hái với quyết tâm vô địch hội thao năm nay nữa.',
      },
    ],
  },
  {
    number: 114,
    word: 'ガ威張る',
    reading: 'いばる',
    meaningVi: 'lên mặt, kiêu ngạo, hống hách',
    examples: [
      {
        jp: '{自分|じぶん}ができるからといって、すぐにいばる{人|ひと}は{嫌|きら}われる。',
        vi: 'Người mới làm được chút việc đã lập tức lên mặt kiêu ngạo sẽ bị ghét.',
      },
    ],
  },
  {
    number: 115,
    word: 'ガ怒鳴る',
    reading: 'どなる',
    meaningVi: 'quát tháo, gào thét, mắng xối xả',
    examples: [
      {
        jp: '「そんなに{大声|おおごえ}でどならなくても{聞|き}こえますよ」',
        vi: '«Không cần quát to như vậy tôi cũng nghe thấy mà.»',
      },
      {
        jp: '{父親|ちちおや}に「{出|で}て{行|い}け！」とどなられた。',
        vi: 'Tôi bị bố quát «Cút ra ngoài!».',
      },
    ],
    compounds: ['ヲ怒鳴りつける（どなりつける）', '怒鳴り声（どなりごえ）'],
  },
  {
    number: 116,
    word: 'ガ暴れる',
    reading: 'あばれる',
    meaningVi: 'quậy phá, làm loạn, nổi điên',
    examples: [
      {
        jp: '{弟|おとうと}は{気|き}が{短|みじか}く、{子|こ}どものころはすぐに{暴|あば}れて、よく{物|もの}を{壊|こわ}したものだ。',
        vi: 'Em trai tôi nóng tính, hồi nhỏ hễ chút là quậy phá, thường xuyên đập hỏng đồ đạc.',
      },
      {
        jp: '{酒|さけ}に{酔|よ}って{暴|あば}れるなんて{最低|さいてい}だと{思|おも}う。',
        vi: 'Tôi thấy say rượu rồi làm loạn thật là tệ hại.',
      },
    ],
    compounds: ['ガ大暴れスル（おおあばれする）'],
  },
  {
    number: 117,
    word: 'ガしゃがむ',
    reading: 'しゃがむ',
    meaningVi: 'ngồi xổm',
    examples: [
      {
        jp: '{子|こ}どもが{道|みち}にしゃがんで{地面|じめん}の{虫|むし}を{見|み}ている。',
        vi: 'Đứa trẻ ngồi xổm trên đường nhìn con côn trùng dưới đất.',
      },
    ],
    compounds: ['ガしゃがみ込む（しゃがみこむ）'],
  },
  {
    number: 118,
    word: 'ガどく',
    reading: 'どく',
    meaningVi: 'tránh ra, né sang một bên, nhường đường',
    examples: [
      {
        jp: '「ちょっとそこをどいてください」',
        vi: '«Xin vui lòng tránh ra khỏi chỗ đó một chút.»',
      },
    ],
  },
  {
    number: 119,
    word: 'ヲどける',
    reading: 'どける',
    meaningVi: 'dời đi, gạt sang một bên, dọn ra chỗ khác',
    examples: [
      {
        jp: '「{通行|つうこう}のじゃまになるので、{自転車|じてんしゃ}を{歩道|ほどう}からどけてください」',
        vi: '«Vì gây cản trở giao thông nên hãy dời xe đạp khỏi vỉa hè đi.»',
      },
      {
        jp: '{机|つくえ}の{上|うえ}に{積|つ}んだ{本|ほん}をわきにどけて{仕事|しごと}をした。',
        vi: 'Tôi gạt chồng sách chất trên bàn sang một bên rồi làm việc.',
      },
    ],
  },
  {
    number: 120,
    word: 'ヲかぶる',
    reading: 'かぶる',
    meaningVi: '① đội (mũ) ② bị tạt/dội (nước) ③ gánh chịu, nhận thay (tội lỗi)',
    examples: [
      {
        jp: '① {帽子|ぼうし}をかぶる。',
        vi: 'Đội mũ.',
      },
      {
        jp: '② {頭|あたま}から{水|みず}をかぶる。',
        vi: 'Dội nước từ trên đầu xuống.',
      },
      {
        jp: '③ {父親|ちちおや}は{子|こ}どもの{罪|つみ}をかぶって{刑務所|けいむしょ}に{入|はい}った。',
        vi: 'Người cha nhận tội thay con rồi vào tù.',
      },
    ],
  },
  {
    number: 121,
    word: 'ヲかぶせる',
    reading: 'かぶせる',
    meaningVi: '① phủ lên, đậy lên, chụp lên ② đổ tội, gán tội lên người khác',
    examples: [
      {
        jp: '① ぬれないように、{自転車|じてんしゃ}にシートをかぶせておいた。',
        vi: 'Để không bị ướt, tôi đã phủ sẵn tấm bạt lên xe đạp.',
      },
      {
        jp: '② {人|ひと}に{罪|つみ}をかぶせるなんて、ひどい{人間|にんげん}だ。',
        vi: 'Đổ tội cho người khác, thật là kẻ tồi tệ.',
      },
    ],
    related: ['② ニぬれぎぬを着せる（きせる）'],
  },
  {
    number: 122,
    word: 'ヲかじる',
    reading: 'かじる',
    meaningVi: '① gặm, cắn ② học lõm, biết sơ qua',
    examples: [
      {
        jp: '① りんごを{丸|まる}ごとかじる。',
        vi: 'Cắn/gặm nguyên cả quả táo.',
      },
      {
        jp: 'ねずみが{柱|はしら}をかじって{困|こま}る。',
        vi: 'Chuột gặm cột nhà thật phiền phức.',
      },
      {
        jp: '② {若|わか}いころ、フランス{語|ご}をかじったことがある。',
        vi: 'Hồi trẻ tôi từng học sơ qua tiếng Pháp.',
      },
    ],
  },
  {
    number: 123,
    word: 'ヲ撃つ',
    reading: 'うつ',
    meaningVi: 'bắn (súng, đại bác)',
    examples: [
      {
        jp: '{警官|けいかん}が{犯人|はんにん}をピストルで{撃|う}った。',
        vi: 'Cảnh sát đã bắn tên tội phạm bằng súng lục.',
      },
      {
        jp: '〔{銃|じゅう}／{大砲|たいほう}…〕を{撃|う}つ。',
        vi: 'Bắn [súng / đại bác...].',
      },
    ],
  },
  {
    number: 124,
    word: 'ヲ漕ぐ',
    reading: 'こぐ',
    meaningVi: 'đạp (xe đạp), chèo (thuyền), đu (xích đu)',
    examples: [
      {
        jp: '{自転車|じてんしゃ}（のペダル）をこぐ。',
        vi: 'Đạp (bàn đạp) xe đạp.',
      },
      {
        jp: '〔{舟|ふね}／ブランコ…〕をこぐ。',
        vi: 'Chèo thuyền / đu xích đu...',
      },
    ],
  },
  {
    number: 125,
    word: 'ヲ敷く',
    reading: 'しく',
    meaningVi: '① trải (chăn đệm, bạt) ② xây dựng, đặt (đường ray) ③ thiết lập, thi hành (chính sách, chế độ)',
    examples: [
      {
        jp: '① {床|ゆか}にふとんを{敷|し}く。',
        vi: 'Trải đệm futon ra sàn.',
      },
      {
        jp: '{桜|さくら}の{下|した}にビニールシートを{敷|し}いて{花見|はなみ}をした。',
        vi: 'Trải tấm bạt nilon dưới gốc hoa anh đào để ngắm hoa.',
      },
      {
        jp: '② {国中|くにじゅう}に{鉄道|てつどう}が{敷|し}かれている。',
        vi: 'Đường sắt được xây dựng khắp cả nước.',
      },
      {
        jp: '③ この{国|くに}は{軍政|ぐんせい}を{敷|し}いている。',
        vi: 'Đất nước này đang thi hành chế độ quân quản.',
      },
    ],
    compounds: ['① 敷きぶとん（しきぶとん）', '① 敷きもの（しきもの）', '① ふろ敷（ふろしき）'],
  },
  {
    number: 126,
    word: 'ヲつぐ',
    reading: 'つぐ',
    meaningVi: 'rót (nước, trà), xới (cơm)',
    examples: [
      {
        jp: '{水|みず}をコップにつぐ。',
        vi: 'Rót nước vào cốc.',
      },
      {
        jp: '{茶|ちゃ}わんにご{飯|はん}をつぐ。',
        vi: 'Xới cơm vào bát.',
      },
    ],
    compounds: ['ヲつぎ足す（つぎたす）'],
    related: ['ヲ注ぐ（そそぐ）'],
  },
  {
    number: 127,
    word: 'ヲ配る',
    reading: 'くばる',
    meaningVi: '① phát, phân phát ② để ý, chú ý, quan tâm (đến mọi phía)',
    examples: [
      {
        jp: '① {先生|せんせい}が{生徒|せいと}にプリントを{配|くば}った。',
        vi: 'Giáo viên đã phát tài liệu cho học sinh.',
      },
      {
        jp: '{駅前|えきまえ}で{新|あたら}しい{店|みせ}のチラシを{配|くば}っている。',
        vi: 'Họ đang phát tờ rơi của cửa hàng mới ở trước nhà ga.',
      },
      {
        jp: '② {服装|ふくそう}に{気|き}を{配|くば}る。',
        vi: 'Chú ý/chăm chút đến trang phục.',
      },
      {
        jp: '{教師|きょうし}は、{教室|きょうしつ}のすべての{学生|がくせい}に{目|め}を{配|くば}ることが{必要|ひつよう}だ。',
        vi: 'Giáo viên cần phải để mắt quan tâm đến tất cả học sinh trong lớp.',
      },
    ],
    synonyms: ['① ヲ配布する（はいふする）', '① ヲ配付する（はいふする）'],
    compounds: ['② 気配り（きくばり）→ ニ＿をする、＿がある⇔ない (vd: あの人は気配りのある人だ)'],
  },
  {
    number: 128,
    word: 'ヲ放る',
    reading: 'ほうる',
    meaningVi: '① ném, quăng ② bỏ dở, bỏ mặc ③ mặc kệ, để yên',
    examples: [
      {
        jp: '① ボールをほうる。',
        vi: 'Ném quả bóng.',
      },
      {
        jp: 'ゴミ{箱|ばこ}にごみをほうり{投|な}げた。',
        vi: 'Quăng rác vào thùng rác.',
      },
      {
        jp: '② {日記|にっき}をつける{習慣|しゅうかん}が{続|つづ}かず、{途中|とちゅう}で{放|ほう}り{出|だ}してしまった。',
        vi: 'Không duy trì được thói quen viết nhật ký nên tôi đã bỏ dở giữa chừng.',
      },
      {
        jp: '③ 「{私|わたし}のことにかまわないで。ほっといて（＜ほうっておいて）」',
        vi: '«Đừng bận tâm đến tôi. Cứ để mặc tôi đi.»',
      },
    ],
    compounds: ['①② ヲ放り出す（ほうりだす）', 'ヲ放り投げる（ほうりなげる）'],
    related: ['ヲ投げる（なげる）', 'ヲ投げ出す（なげだす）'],
  },
  {
    number: 129,
    word: 'ヲ掘る',
    reading: 'ほる',
    meaningVi: '① đào (hố, giếng, đường hầm) ② đào lên, khai thác (khoai, tài nguyên)',
    examples: [
      {
        jp: '① {地面|じめん}に{穴|あな}を{掘|ほ}る。',
        vi: 'Đào hố trên mặt đất.',
      },
      {
        jp: '{井戸|いど}を{掘|ほ}る。／トンネルを{掘|ほ}る。',
        vi: 'Đào giếng. / Đào đường hầm.',
      },
      {
        jp: '② {畑|はたけ}で{芋|いも}を{掘|ほ}る。',
        vi: 'Đào khoai ngoài ruộng.',
      },
      {
        jp: '{化石燃料|かせきねんりょう}が{掘|ほ}りつくされる{日|ひ}がいずれ{来|く}るだろう。',
        vi: 'Chắc chắn rồi sẽ đến ngày nhiên liệu hóa thạch bị khai thác cạn kiệt.',
      },
    ],
  },
  {
    number: 130,
    word: 'ヲまく',
    reading: 'まく',
    meaningVi: '① gieo (hạt), tưới (nước), rải ② phát (tờ rơi) ③ cắt đuôi (người theo dõi)',
    examples: [
      {
        jp: '① {畑|はたけ}に{野菜|やさい}の{種|たね}をまく。',
        vi: 'Gieo hạt rau ngoài ruộng.',
      },
      {
        jp: '{庭|にわ}に{水|みず}をまく。／{節分|せつぶん}の{日|ひ}に{豆|まめ}をまいた。',
        vi: 'Tưới nước trong vườn. / Rải đậu vào ngày Setsubun.',
      },
      {
        jp: '② {駅前|えきまえ}でビラをまいていた。',
        vi: 'Họ đang phát tờ rơi ở trước nhà ga.',
      },
      {
        jp: '③ {容疑者|ようぎしゃ}は{刑事|けいじ}の{尾行|びこう}をうまくまいて{逃|に}げ{去|さ}った。',
        vi: 'Nghi phạm đã khéo léo cắt đuôi sự theo dõi của cảnh sát và tẩu thoát.',
      },
    ],
    idioms: ['① 自分でまいた種（たね）(vd: このけんかは自分でまいた種だから自分で刈るしかない)'],
    compounds: ['①② ヲばらまく'],
  },
  {
    number: 131,
    word: 'ヲ計る／測る／量る',
    reading: 'はかる',
    meaningVi: 'đo (thời gian, nhiệt độ [計] / độ cao, độ sâu [測] / cân nặng, dung lượng [量])',
    examples: [
      {
        jp: '[計] {時間|じかん}を{計|はか}る。／お{湯|ゆ}を{入|い}れて3{分|ふん}{計|はか}る。／{体温|たいおん}を{計|はか}る。',
        vi: 'Đo thời gian. / Chế nước sôi rồi canh 3 phút. / Đo thân nhiệt.',
      },
      {
        jp: '[測] {山|やま}の{高|たか}さを{測|はか}る。／{地熱|ちねつ}を{測|はか}る。／{水深|すいしん}を{測|はか}る。',
        vi: 'Đo độ cao của núi. / Đo địa nhiệt. / Đo độ sâu của nước.',
      },
      {
        jp: '[量] {荷物|にもつ}の{重|おも}さを{量|はか}る。／ダムの{貯水量|ちょすいりょう}を{量|はか}る。',
        vi: 'Cân trọng lượng hành lý. / Đo lượng nước trữ của đập.',
      },
    ],
    synonyms: [
      '[計] ヲ計測する（けいそくする）',
      '[測] ヲ測定する（そくていする）',
      '[量] ヲ測量する（そくりょうする）',
    ],
  },
  {
    number: 132,
    word: 'ヲ占う',
    reading: 'うらなう',
    meaningVi: 'xem bói, dự đoán (xu hướng, tương lai)',
    examples: [
      {
        jp: '{来年|らいねん}の{運勢|うんせい}を{占|うらな}ってもらった。',
        vi: 'Tôi đã nhờ xem bói vận mệnh năm tới.',
      },
      {
        jp: '{経済|けいざい}の{動向|どうこう}を{占|うらな}うのは{専門家|せんもんか}にも{難|むずか}しい。',
        vi: 'Dự đoán xu hướng kinh tế ngay cả với chuyên gia cũng rất khó.',
      },
    ],
    related: ['(名) 占い（うらない）→ [名詞]＋占い (vd: 星占い、血液型占い)'],
  },
  {
    number: 133,
    word: 'ヲ引っ張る',
    reading: 'ひっぱる',
    meaningVi: '① kéo, giật, lôi ② lôi kéo, rủ rê (vào nhóm, câu lạc bộ)',
    examples: [
      {
        jp: '① このひもを{引|ひ}っ{張|ぱ}ると{電気|でんき}がつく。',
        vi: 'Kéo sợi dây này thì đèn sẽ bật sáng.',
      },
      {
        jp: 'おもちゃ{売|う}り{場|ば}から{離|はな}れない{子|こ}どもの{手|て}を{引|ひ}っ{張|ぱ}って、{外|そと}に{出|で}た。',
        vi: 'Tôi nắm tay kéo đứa trẻ không chịu rời quầy đồ chơi đi ra ngoài.',
      },
      {
        jp: '② 「{新入生|しんにゅうせい}をたくさん、うちのクラブに{引|ひ}っ{張|ぱ}ってこよう」',
        vi: '«Hãy lôi kéo thật nhiều sinh viên năm nhất vào câu lạc bộ của chúng ta nào.»',
      },
    ],
  },
  {
    number: 134,
    word: 'ヲ突く',
    reading: 'つく',
    meaningVi: '① chọc, đâm ② chống (tay, gậy), đóng (dấu) ③ đánh trúng (trọng tâm, sơ hở) ④ xộc vào (mũi), chạm mạnh vào (tim)',
    examples: [
      {
        jp: '① けんかして{相手|あいて}の{胸|むね}を{手|て}で{突|つ}いた。／フォークで{肉|にく}を{突|つ}く。／{針|はり}で{指|ゆび}を{突|つ}いてしまった。',
        vi: 'Cãi nhau rồi lấy tay đẩy/chọc vào ngực đối phương. / Dùng nĩa xiên thịt. / Lỡ để kim đâm vào ngón tay.',
      },
      {
        jp: '② {転|ころ}んでとっさに{地面|じめん}に{手|て}を{突|つ}いた。／つえをついて{歩|ある}く。／{書類|しょるい}に{判|はん}をつく。',
        vi: 'Bị ngã nên theo phản xạ chống tay xuống đất. / Chống gậy đi bộ. / Đóng dấu vào giấy tờ.',
      },
      {
        jp: '③ {話|はなし}の〔{核心|かくしん}／{矛盾|むじゅん}…〕を{突|つ}く。／{相手|あいて}の{不意|ふい}を{突|つ}く。',
        vi: 'Đánh trúng [trọng tâm / mâu thuẫn...] của câu chuyện. / Đánh úp/đánh bất ngờ đối phương.',
      },
      {
        jp: '④ {悪臭|あくしゅう}が{鼻|はな}を{突|つ}いた。／{母|はは}の{涙|なみだ}に{胸|むね}を{突|つ}かれた。',
        vi: 'Mùi hôi thối xộc thẳng vào mũi. / Lòng tôi nhói đau/xúc động mạnh trước giọt nước mắt của mẹ.',
      },
    ],
  },
  {
    number: 135,
    word: 'ガ突き当たる',
    reading: 'つきあたる',
    meaningVi: '① đi đến cuối đường (đường cụt/ngã ba) ② vấp phải, đụng phải (khó khăn, vấn đề)',
    examples: [
      {
        jp: '① 「この{道|みち}をまっすぐ{行|い}って、{突|つ}き{当|あ}たったら{左|ひだり}に{曲|ま}がってください」',
        vi: '«Đi thẳng con đường này, đến cuối đường thì hãy rẽ trái.»',
      },
      {
        jp: '② {計画|けいかく}は{予算不足|よさんぶそく}という{問題|もんだい}に{突|つ}き{当|あ}たった。',
        vi: 'Kế hoạch đã vấp phải vấn đề thiếu ngân sách.',
      },
    ],
    related: ['① (名) 突き当たり（つきあたり）'],
  },
  {
    number: 136,
    word: 'ガ立ち止まる',
    reading: 'たちどまる',
    meaningVi: 'dừng chân, đứng lại',
    examples: [
      {
        jp: '{道|みち}で{声|こえ}をかけられて{立|た}ち{止|ど}まった。',
        vi: 'Được người ta gọi trên đường nên tôi dừng chân lại.',
      },
      {
        jp: '{自分|じぶん}の{人生|じんせい}はこのままでいいのか、{少|すこ}し{立|た}ち{止|ど}まって{考|かんが}えてみたい。',
        vi: 'Tôi muốn dừng lại một chút để suy ngẫm xem cuộc đời mình cứ thế này có ổn không.',
      },
    ],
  },
  {
    number: 137,
    word: 'ガ近寄る',
    reading: 'ちかよる',
    meaningVi: 'lại gần, tiến gần, tiếp cận',
    examples: [
      {
        jp: '{物音|ものおと}がしたので{窓|まど}に{近寄|ちかよ}って{外|そと}を{見|み}た。',
        vi: 'Vì có tiếng động nên tôi lại gần cửa sổ nhìn ra ngoài.',
      },
      {
        jp: '「この{川|かわ}は{危険|きけん}なので{近寄|ちかよ}らないでください」',
        vi: '«Con sông này nguy hiểm nên xin đừng lại gần.»',
      },
    ],
    synonyms: ['ガ近づく（ちかづく）'],
    compounds: ['近寄りがたい（ちかよりがたい）(vd: あの先生は立派すぎて近寄りがたい)'],
  },
  {
    number: 138,
    word: 'ガ横切る',
    reading: 'よこぎる',
    meaningVi: 'băng qua, cắt ngang, lướt qua',
    examples: [
      {
        jp: '{道|みち}を{横切|よこぎ}って{向|む}こう{側|がわ}に{渡|わた}った。',
        vi: 'Tôi băng qua đường sang phía bên kia.',
      },
      {
        jp: '{何|なに}か{黒|くろ}いものが{視界|しかい}を{横切|よこぎ}った。',
        vi: 'Có vật gì đó màu đen vừa lướt ngang qua tầm mắt tôi.',
      },
    ],
  },
  {
    number: 139,
    word: 'ガ転ぶ',
    reading: 'ころぶ',
    meaningVi: '① ngã, vấp ngã ② chuyển biến, xoay chuyển (tình hình)',
    examples: [
      {
        jp: '① {雪道|ゆきみち}ですべって{転|ころ}んでしまった。',
        vi: 'Tôi trượt chân trên đường tuyết và bị ngã.',
      },
      {
        jp: '② {状況|じょうきょう}がどう{転|ころ}んでも、この{計画|けいかく}には{影響|えいきょう}はない。',
        vi: 'Dù tình hình có xoay chuyển thế nào đi nữa cũng không ảnh hưởng đến kế hoạch này.',
      },
    ],
    compounds: ['① 寝転ぶ（ねころぶ）(vd: ソファーに寝転んでテレビを見た)'],
  },
  {
    number: 140,
    word: 'ガつまずく',
    reading: 'つまずく',
    meaningVi: '① vấp (đá, chân) ② vấp ngã, thất bại, gặp trắc trở',
    examples: [
      {
        jp: '① {道|みち}で{石|いし}につまずいてころんでしまった。',
        vi: 'Tôi vấp phải hòn đá trên đường rồi ngã nhào.',
      },
      {
        jp: '② {映画製作|えいがせいさく}は、{資金集|しきんあつ}めの{段階|だんかい}でつまずいている。',
        vi: 'Việc sản xuất bộ phim đang gặp trắc trở ở giai đoạn huy động vốn.',
      },
    ],
    related: ['(名) つまずき'],
  },
  {
    number: 141,
    word: 'ヲひく',
    reading: 'ひく',
    meaningVi: 'cán qua, đâm phải (xe cộ)',
    examples: [
      {
        jp: '{車|くるま}にひかれて{骨折|こっせつ}した。',
        vi: 'Bị xe tông/cán qua nên bị gãy xương.',
      },
      {
        jp: '{線路内|せんろない}に{入|はい}り{込|こ}んで{遊|あそ}んでいた{子|こ}どもが{電車|でんしゃ}にひかれて{死亡|しぼう}した。',
        vi: 'Đứa trẻ lẻn vào trong đường ray chơi đã bị tàu điện đâm tử vong.',
      },
    ],
  },
  {
    number: 142,
    word: 'ガおぼれる',
    reading: 'おぼれる',
    meaningVi: '① chết đuối, đuối nước ② sa đà, đắm chìm, nghiện ngập',
    examples: [
      {
        jp: '① {川|かわ}に{落|お}ちておぼれている{子|こ}どもを{助|たす}けた。',
        vi: 'Tôi đã cứu đứa trẻ bị rơi xuống sông và đang đuối nước.',
      },
      {
        jp: '② 〔{酒|さけ}／{賭|か}け{事|ごと}…〕におぼれる。',
        vi: 'Đắm chìm/sa đà vào [rượu chè / cờ bạc...].',
      },
    ],
  },
  {
    number: 143,
    word: 'ガ痛む',
    reading: 'いたむ',
    meaningVi: 'đau, nhức, đau lòng',
    examples: [
      {
        jp: '〔{歯|は}／{頭|あたま}／{足|あし}…〕が{痛|いた}む。',
        vi: 'Đau [răng / đầu / chân...].',
      },
      {
        jp: '{苦|くる}しんでいる{友人|ゆうじん}のことを{思|おも}うと、{心|こころ}が{痛|いた}む。',
        vi: 'Nghĩ đến người bạn đang đau khổ, lòng tôi lại thấy đau nhói.',
      },
    ],
    related: ['(名) 痛み（いたみ）'],
  },
  {
    number: 144,
    word: 'ガかかる',
    reading: 'かかる',
    meaningVi: 'mắc (bệnh), nhiễm (bệnh)',
    examples: [
      {
        jp: 'インフルエンザにかかって、{学校|がっこう}を{休|やす}んだ。',
        vi: 'Vì bị cảm cúm nên tôi đã nghỉ học.',
      },
    ],
  },
  {
    number: 145,
    word: 'ガ酔う',
    reading: 'よう',
    meaningVi: '① say (rượu) ② say (tàu xe) ③ say mê, đắm say (âm nhạc, thành công)',
    examples: [
      {
        jp: '① {酒|さけ}に{酔|よ}う。／{酔|よ}った{勢|いきお}いで、{好|す}きな{人|ひと}に{告白|こくはく}した。',
        vi: 'Say rượu. / Nhờ hơi men/đà say rượu mà tôi đã tỏ tình với người mình thích.',
      },
      {
        jp: '② {車|くるま}に{酔|よ}うので、バス{旅行|りょこう}に{行|い}けないのが{残念|ざんねん}だ。／〔{船|ふね}／{飛行機|ひこうき}…〕に{酔|よ}う。',
        vi: 'Vì bị say xe nên không đi du lịch bằng xe buýt được, thật đáng tiếc. / Say [tàu thủy / máy bay...].',
      },
      {
        jp: '③ {観客|かんきゃく}はその{歌手|かしゅ}のすばらしい{歌|うた}に{酔|よ}っていた。／{彼|かれ}は{成功|せいこう}に{酔|よ}った。',
        vi: 'Khán giả say đắm giọng hát tuyệt vời của ca sĩ đó. / Anh ta say sưa trong men chiến thắng/thành công.',
      },
    ],
    related: ['① (名) 酔い（よい）→ ＿が回る（まわる）、＿が覚める（さめる）'],
    compounds: [
      '① 二日酔い（ふつかよい）',
      '① ガ酔っぱらう（よっぱらう）(vd: 夫はぐでんぐでんに酔っぱらって帰ってきた)',
      '① 酔っぱらい（よっぱらい）(vd: 駅前で酔っぱらいが騒いでいる)',
      '② 乗り物酔い（のりものよい）',
      '② 船酔い（ふなよい）',
      '② 酔い止め（の薬）（よいどめ）',
    ],
    synonyms: ['③ うっとりする'],
  },
  {
    number: 146,
    word: 'ヲ吐く',
    reading: 'はく',
    meaningVi: '① thở ra ② nôn, ói, phun ra, thốt ra',
    examples: [
      {
        jp: '① {息|いき}を{吸|す}って{吐|は}く。',
        vi: 'Hít hơi vào rồi thở ra.',
      },
      {
        jp: '② {悪|わる}いものを{食|た}べたのか、{胃|い}の{中|なか}のものを{全部|ぜんぶ}{吐|は}いてしまった。',
        vi: 'Không biết có phải do ăn phải đồ hỏng không mà tôi đã nôn sạch mọi thứ trong dạ dày.',
      },
    ],
    antonyms: ['① ヲ吸う（すう）'],
    compounds: ['①② ヲ吐き出す（はきだす）(vd: 火山が煙を吐き出している)'],
    idioms: ['弱音を吐く（よわねをはく）', '本音を吐く（ほんねをはく）'],
  },
  {
    number: 147,
    word: 'ヲ診る',
    reading: 'みる',
    meaningVi: 'khám bệnh, chẩn đoán',
    examples: [
      {
        jp: '{体|からだ}の{調子|ちょうし}が{悪|わる}いので{医者|いしゃ}に{診|み}てもらおう。',
        vi: 'Vì trong người không khỏe nên tôi sẽ đi nhờ bác sĩ khám.',
      },
      {
        jp: '{医者|いしゃ}が{患者|かんじゃ}を{診|み}る。',
        vi: 'Bác sĩ khám cho bệnh nhân.',
      },
    ],
    synonyms: ['ヲ診察する（しんさつする）'],
  },
  {
    number: 148,
    word: 'ヲ見舞う',
    reading: 'みまう',
    meaningVi: '① đi thăm (người ốm) ② ập đến, tấn công (bão, thiên tai — thường dùng ở thể bị động)',
    examples: [
      {
        jp: '① {入院中|にゅういんちゅう}の{友|とも}だちをみんなで{見舞|みま}った。',
        vi: 'Mọi người cùng nhau đi thăm người bạn đang nằm viện.',
      },
      {
        jp: '② ここはたびたび{台風|たいふう}に{見舞|みま}われる{地域|ちいき}だ。／〔{災害|さいがい}／{災難|さいなん}…〕に{見舞|みま}われる。',
        vi: 'Đây là khu vực thường xuyên hứng chịu bão. / Bị [thiên tai / tai họa...] ập đến.',
      },
    ],
    related: ['① (名) 見舞い（みまい）'],
  },
  {
    number: 149,
    word: 'ガ勤める',
    reading: 'つとめる',
    meaningVi: 'làm việc (tại công ty, cơ quan), công tác',
    examples: [
      {
        jp: '{会社|かいしゃ}に{勤|つと}める。',
        vi: 'Làm việc cho công ty.',
      },
      {
        jp: '{定年|ていねん}まで{無事|ぶじ}に{勤|つと}め{上|あ}げた。',
        vi: 'Đã hoàn thành công việc suôn sẻ cho đến tuổi nghỉ hưu.',
      },
    ],
    compounds: [
      '勤め先（つとめさき）',
      '勤め口（つとめぐち）',
      '勤め人（つとめにん）',
      '勤め上げる（つとめあげる）',
    ],
    synonyms: ['ガ勤務する（きんむする）'],
    related: ['(名) 勤め（つとめ）(vd: 「お勤めはどちらですか」) → ＿に出る、＿をやめる'],
  },
  {
    number: 150,
    word: 'ヲ稼ぐ',
    reading: 'かせぐ',
    meaningVi: '① kiếm (tiền, học phí) ② ghi/kiếm (điểm) ③ câu (giờ)',
    examples: [
      {
        jp: '① {大学時代|だいがくじだい}はアルバイトで{学費|がくひ}を{稼|かせ}いだ。／1{日|にち}1{万円|まんえん}{稼|かせ}ぐのは{大変|たいへん}だ。',
        vi: 'Thời đại học tôi đi làm thêm để kiếm tiền học phí. / Kiếm 1 vạn yên một ngày thật vất vả.',
      },
      {
        jp: '② {読解|どっかい}は{苦手|にがて}なので、{日本語能力試験|にほんごのうりょくしけん}では、{聴解|ちょうかい}で{点|てん}を{稼|かせ}ごうと{思|おも}う。',
        vi: 'Vì kém đọc hiểu nên trong kỳ thi JLPT tôi định gỡ/kiếm điểm ở phần nghe hiểu.',
      },
      {
        jp: '③ {出演者|しゅつえんしゃ}の{到着|とうちゃく}が{遅|おく}れ、その{間|かん}、{司会者|しかいしゃ}が{話|はなし}をして{時間|じかん}を{稼|かせ}いだ。',
        vi: 'Người biểu diễn đến muộn, trong lúc đó MC đã nói chuyện để câu giờ.',
      },
    ],
    related: ['① (名) 稼ぎ（かせぎ）→ ＿がいい⇔悪い'],
    compounds: ['① 出稼ぎ（でかせぎ）'],
    collocations: ['② 点を＿', '③ 時間を＿'],
  },
  {
    number: 151,
    word: 'ヲ支払う',
    reading: 'しはらう',
    meaningVi: 'chi trả, thanh toán',
    examples: [
      {
        jp: '{買|か}い{物|もの}の{代金|だいきん}をカードで{支払|しはら}う。',
        vi: 'Thanh toán tiền mua sắm bằng thẻ.',
      },
      {
        jp: '{給料|きゅうりょう}は{銀行|ぎんこう}{振|ふ}り{込|こ}みで{支払|しはら}われる。',
        vi: 'Tiền lương được chi trả qua chuyển khoản ngân hàng.',
      },
    ],
    synonyms: ['ヲ払う（はらう）'],
    related: ['(名) 支払い（しはらい）'],
  },
  {
    number: 152,
    word: 'ヲ受け取る',
    reading: 'うけとる',
    meaningVi: '① nhận (hàng, giấy báo) ② hiểu, tiếp nhận (theo cách hiểu nào đó)',
    examples: [
      {
        jp: '① {着払|ちゃくばら}いの{荷物|にもつ}を、{代金|だいきん}を{払|はら}って{受|う}け{取|と}った。／{大学|だいがく}から{合格通知|ごうかくつうち}を{受|う}け{取|と}った。',
        vi: 'Tôi đã trả tiền và nhận kiện hàng thanh toán khi nhận. / Nhận được giấy báo trúng tuyển từ trường đại học.',
      },
      {
        jp: '② {上司|じょうし}からの{注意|ちゅうい}は、{自分|じぶん}への{期待|きたい}だと{受|う}け{取|と}ることにしている。',
        vi: 'Tôi luôn coi lời nhắc nhở từ cấp trên là sự kỳ vọng dành cho mình.',
      },
    ],
    related: ['① (名) 受け取り（うけとり）'],
  },
  {
    number: 153,
    word: 'ヲ払い込む',
    reading: 'はらいこむ',
    meaningVi: 'nộp tiền vào, chuyển khoản nộp (học phí, hóa đơn)',
    examples: [
      {
        jp: '{今期|こんき}の{授業料|じゅぎょうりょう}を{銀行|ぎんこう}に{払|はら}い{込|こ}んだ。',
        vi: 'Tôi đã nộp học phí học kỳ này vào ngân hàng.',
      },
    ],
    related: ['ヲ払う（はらう）', '(名) 払い込み（はらいこみ）→ ＿用紙（ようし）'],
  },
  {
    number: 154,
    word: 'ヲ払い戻す',
    reading: 'はらいもどす',
    meaningVi: 'hoàn tiền, trả lại tiền',
    examples: [
      {
        jp: '{電話会社|でんわがいしゃ}は{過大請求額|かだいせいきゅうがく}を{利用者|りようしゃ}の{口座|こうざ}に{払|はら}い{戻|もど}した。',
        vi: 'Công ty điện thoại đã hoàn lại khoản tiền thu dư vào tài khoản của người dùng.',
      },
    ],
    related: ['(名) 払い戻し（はらいもどし）(vd: コンサートが中止になったのでチケット代の払い戻しが行われた)'],
  },
  {
    number: 155,
    word: 'ヲ引き出す',
    reading: 'ひきだす',
    meaningVi: '① rút (tiền, vốn) ② khơi gợi, kéo ra được (câu trả lời, tài năng)',
    examples: [
      {
        jp: '① {銀行|ぎんこう}から{生活費|せいかつひ}を{引|ひ}き{出|だ}した。／スポンサーから{資金|しきん}を{引|ひ}き{出|だ}すのに{成功|せいこう}した。',
        vi: 'Tôi đã rút tiền sinh hoạt từ ngân hàng. / Đã thành công trong việc huy động/rút được vốn từ nhà tài trợ.',
      },
      {
        jp: '② やっと{社長|しゃちょう}からOKの{返事|へんじ}を{引|ひ}き{出|だ}した。／コーチは{選手|せんしゅ}の{才能|さいのう}を{引|ひ}き{出|だ}した。',
        vi: 'Cuối cùng cũng lấy được câu trả lời đồng ý từ giám đốc. / Huấn luyện viên đã khơi dậy tài năng của vận động viên.',
      },
    ],
    related: ['(名) 引き出し（ひきだし）(vd: 机の引き出し)'],
  },
  {
    number: 156,
    word: 'ガもうかる',
    reading: 'もうかる',
    meaningVi: 'có lãi, sinh lời, kiếm lời được',
    examples: [
      {
        jp: '{株|かぶ}で100{万円|まんえん}もうかった。',
        vi: 'Chơi chứng khoán lãi được 1 triệu yên.',
      },
      {
        jp: 'この{商売|しょうばい}はもうかる。',
        vi: 'Công việc kinh doanh này rất có lãi.',
      },
    ],
  },
  {
    number: 157,
    word: 'ヲもうける',
    reading: 'もうける',
    meaningVi: '① kiếm lời, thu lợi ② sinh (con), có (con)',
    examples: [
      {
        jp: '① {彼|かれ}は{株|かぶ}で100{万円|まんえん}もうけた。／{事業|じぎょう}でもうけた{金|かね}を{市|し}に{寄付|きふ}した。',
        vi: 'Anh ấy kiếm lời được 1 triệu yên từ chứng khoán. / Quyên góp số tiền kiếm được từ kinh doanh cho thành phố.',
      },
      {
        jp: '② {結婚|けっこん}して{子|こ}どもを3{人|にん}もうけた。',
        vi: 'Kết hôn và sinh được 3 người con.',
      },
    ],
    related: ['① (名) もうけ'],
  },
  {
    number: 158,
    word: 'ガ落ち込む',
    reading: 'おちこむ',
    meaningVi: '① sụt giảm, suy thoái (kinh tế, thành tích) ② suy sụp, chán nản, tụt tinh thần',
    examples: [
      {
        jp: '① {景気|けいき}が{落|お}ち{込|こ}んで、{失業率|しつぎょうりつ}が{上|あ}がった。／〔{業績|ぎょうせき}／{成績|せいせき}…〕が{落|お}ち{込|こ}む。',
        vi: 'Kinh tế suy thoái khiến tỷ lệ thất nghiệp tăng cao. / [Thành tích kinh doanh / kết quả học tập...] sụt giảm.',
      },
      {
        jp: '② {仕事|しごと}でミスをして{落|お}ち{込|こ}んだ。／「そんなに{落|お}ち{込|こ}まないで」',
        vi: 'Tôi bị chán nản vì mắc lỗi trong công việc. / «Đừng suy sụp/buồn bã như thế.»',
      },
    ],
    related: ['① (名) 落ち込み（おちこみ）'],
  },
  {
    number: 159,
    word: 'ガ売れる',
    reading: 'うれる',
    meaningVi: '① bán được, bán chạy ② nổi tiếng, ăn khách',
    examples: [
      {
        jp: '① このCDは100{万枚|まんまい}{売|う}れたそうだ。／その{新商品|しんしょうひん}は{飛|と}ぶように{売|う}れた。',
        vi: 'Nghe nói đĩa CD này bán được 1 triệu bản. / Sản phẩm mới đó bán chạy như tôm tươi.',
      },
      {
        jp: '② M{氏|し}は{今|いま}{最|もっと}も{売|う}れている〔{作家|さっか}／{歌手|かしゅ}…〕の{一人|ひとり}だ。',
        vi: 'Ông M hiện là một trong những [nhà văn / ca sĩ...] nổi tiếng/ăn khách nhất.',
      },
    ],
    compounds: [
      '① 売れ行き（うれゆき）(vd: この商品は売れ行きがいい) → ＿がいい⇔悪い',
      '② 売れっ子（うれっこ）',
    ],
  },
  {
    number: 160,
    word: 'ガ売り切れる',
    reading: 'うりきれる',
    meaningVi: 'bán hết sạch, cháy hàng',
    examples: [
      {
        jp: 'そのコンサートのチケットは1{時間|じかん}で{売|う}り{切|き}れたそうだ。',
        vi: 'Nghe nói vé buổi hòa nhạc đó đã bán hết sạch trong vòng 1 tiếng.',
      },
    ],
    related: ['(名) 売り切れ（うりきれ）'],
  },
  {
    number: 161,
    word: 'ガくっ付く',
    reading: 'くっつく',
    meaningVi: 'dính chặt vào nhau, bám theo không rời',
    examples: [
      {
        jp: '{磁石|じしゃく}と{磁石|じしゃく}がくっついて{離|はな}れない。',
        vi: 'Hai thanh nam châm dính chặt vào nhau không rời.',
      },
      {
        jp: '{靴|くつ}の{底|そこ}にガムがくっついてしまった。',
        vi: 'Kẹo cao su bị dính vào đế giày mất rồi.',
      },
      {
        jp: '3{才|さい}の{娘|むすめ}はいつも{私|わたし}にくっついて{離|はな}れようとしない。',
        vi: 'Con gái 3 tuổi của tôi lúc nào cũng bám dính lấy tôi không chịu rời.',
      },
    ],
    related: ['ガ付く（つく）'],
  },
  {
    number: 162,
    word: 'ヲくっ付ける',
    reading: 'くっつける',
    meaningVi: 'dán chặt vào, đặt sát lại gần nhau',
    examples: [
      {
        jp: '{机|つくえ}と{机|つくえ}をくっつけて{並|なら}べた。',
        vi: 'Tôi kê hai chiếc bàn sát vào nhau.',
      },
      {
        jp: 'ソファーが{小|ちい}さいので{互|たが}いに{体|からだ}をくっつけて{座|すわ}った。',
        vi: 'Vì ghế sofa nhỏ nên chúng tôi ngồi sát người vào nhau.',
      },
    ],
    related: ['ヲ付ける（つける）'],
  },
  {
    number: 163,
    word: 'ガ固まる',
    reading: 'かたまる',
    meaningVi: '① đông lại, cứng lại ② tụ tập, tập trung lại một chỗ ③ được củng cố, định hình vững chắc',
    examples: [
      {
        jp: '① {液体|えきたい}にゼラチンを{入|い}れると{固|かた}まってゼリーになる。',
        vi: 'Cho gelatin vào chất lỏng thì nó sẽ đông lại thành thạch.',
      },
      {
        jp: '② この{町|まち}では、{公共施設|こうきょうしせつ}は{駅|えき}の{東側|ひがしがわ}に{固|かた}まっている。／「クラスでは{同|おな}じ{国|くに}の{人同士|ひとどうし}で{固|かた}まらず、いろいろな{国|くに}の{人|ひと}と{話|はな}すようにしましょう」',
        vi: 'Ở thị trấn này, các cơ sở công cộng tập trung ở phía đông nhà ga. / «Trong lớp đừng chỉ tụ tập với người cùng nước, hãy cố gắng nói chuyện với người từ nhiều nước khác nhau.»',
      },
      {
        jp: '③ {基礎|きそ}が{固|かた}まってから、{難|むずか}しいことに{挑戦|ちょうせん}した{方|ほう}がいい。／〔{方針|ほうしん}／{考|かんが}え／{決心|けっしん}／{結束|けっそく}／{容疑|ようぎ}…〕が{固|かた}まる。',
        vi: 'Sau khi nền tảng đã vững chắc rồi hãy thử sức với những điều khó. / [Phương châm / suy nghĩ / quyết tâm / sự đoàn kết / nghi vấn...] được củng cố/định hình.',
      },
    ],
    related: ['① (名) 固まり（かたまり）'],
  },
  {
    number: 164,
    word: 'ヲ固める',
    reading: 'かためる',
    meaningVi: '① làm đông/cứng lại ② gom lại một chỗ ③ củng cố, định rõ ④ tăng cường phòng thủ ⑤ tập hợp đội ngũ',
    examples: [
      {
        jp: '① ジュースを{固|かた}めてゼリーを{作|つく}った。',
        vi: 'Tôi làm đông nước ép trái cây để làm thạch.',
      },
      {
        jp: '② みんなの{荷物|にもつ}を{部屋|へや}の{隅|すみ}に{固|かた}めて{置|お}いておいた。',
        vi: 'Tôi gom hành lý của mọi người để gọn vào góc phòng.',
      },
      {
        jp: '③ 〔{基礎|きそ}／{決心|けっしん}／{結束|けっそく}／{方針|ほうしん}…〕を{固|かた}める。',
        vi: 'Củng cố [nền tảng / quyết tâm / sự đoàn kết / phương châm...].',
      },
      {
        jp: '④ 〔{守|まも}り／{国境|こっきょう}…〕を{固|かた}める。',
        vi: 'Tăng cường [phòng thủ / biên giới...].',
      },
      {
        jp: '⑤ チームのメンバーをベテランで{固|かた}める。',
        vi: 'Tập hợp đội hình toàn những thành viên kỳ cựu.',
      },
    ],
  },
  {
    number: 165,
    word: 'ガ縮む',
    reading: 'ちぢむ',
    meaningVi: 'co lại, ngắn lại, thu nhỏ lại',
    examples: [
      {
        jp: '{洗濯|せんたく}したらセーターが{縮|ちぢ}んでしまった。',
        vi: 'Giặt xong thì chiếc áo len bị co lại mất rồi.',
      },
      {
        jp: '{年|とし}を{取|と}ると{背|せ}が{縮|ちぢ}んでくる。',
        vi: 'Càng có tuổi thì chiều cao càng thấp/rút lại.',
      },
    ],
    compounds: ['縮み上がる（ちぢみあがる）(vd: あまりの恐さに縮み上がった)'],
    antonyms: ['ガ伸びる（のびる）'],
    related: ['(名) 縮み（ちぢみ）'],
    idioms: ['身が縮む（みがちぢむ）(vd: 人前で大失敗して身が縮む思いだった)'],
  },
  {
    number: 166,
    word: 'ガ縮まる',
    reading: 'ちぢまる',
    meaningVi: 'thu hẹp lại, rút ngắn lại (khoảng cách, kỷ lục, chênh lệch)',
    examples: [
      {
        jp: 'マラソンの{世界記録|せかいきろく}はだんだん{縮|ちぢ}まっている。',
        vi: 'Kỷ lục thế giới môn marathon đang dần được rút ngắn lại.',
      },
      {
        jp: 'トップとの{差|さ}が{縮|ちぢ}まってきた。',
        vi: 'Khoảng cách với người dẫn đầu đã thu hẹp lại.',
      },
    ],
    antonyms: ['ガ伸びる（のびる）'],
  },
  {
    number: 167,
    word: 'ヲ縮める',
    reading: 'ちぢめる',
    meaningVi: 'rút ngắn, thu hẹp, cắt ngắn (chiều dài, khoảng cách)',
    examples: [
      {
        jp: 'ズボンが{長|なが}すぎたので{少|すこ}し{丈|たけ}を{縮|ちぢ}めた。',
        vi: 'Vì chiếc quần quá dài nên tôi đã cắt ngắn gấu một chút.',
      },
      {
        jp: '2{位|い}のランナーが1{位|い}との〔{距離|きょり}／{差|さ}〕を{縮|ちぢ}めた。',
        vi: 'Vận động viên chạy thứ 2 đã rút ngắn [khoảng cách / chênh lệch] với người thứ nhất.',
      },
    ],
    antonyms: ['ヲ伸ばす（のばす）'],
    idioms: [
      '身を縮める（みをちぢめる）(vd: 寒さで身を縮める)',
      '命を縮める（いのちをちぢめる）(vd: 酒で命を縮める)',
    ],
  },
  {
    number: 168,
    word: 'ガ沈む',
    reading: 'しずむ',
    meaningVi: '① chìm ② lặn (mặt trời) ③ sụt lún (nền đất) ④ chùng xuống, u buồn (tâm trạng, nét mặt)',
    examples: [
      {
        jp: '① {台風|たいふう}で{船|ふね}が{海|うみ}に{沈|しず}んだ。／ダムの{建設|けんせつ}で{村|むら}が{水|みず}に{沈|しず}んだ。',
        vi: 'Con tàu bị chìm xuống biển do bão. / Ngôi làng chìm dưới nước do xây dựng đập.',
      },
      {
        jp: '② {太陽|たいよう}が{沈|しず}む。',
        vi: 'Mặt trời lặn.',
      },
      {
        jp: '③ {地下水|ちかすい}をくみ{上|あ}げすぎて{地盤|じばん}が{沈|しず}んだ。',
        vi: 'Do bơm hút quá nhiều nước ngầm nên nền đất bị sụt lún.',
      },
      {
        jp: '④ 〔{気持|きも}ち／{気分|きぶん}／{気|き}〕が{沈|しず}む。／{沈|しず}んだ〔{表情|ひょうじょう}／{声|こえ}／{色|いろ}…〕',
        vi: 'Tâm trạng/tinh thần chùng xuống. / [Vẻ mặt / giọng nói / màu sắc...] trầm lắng, u buồn.',
      },
    ],
    compounds: ['① 浮き沈み（うきしずみ）(vd: 浮き沈みの激しい人生)'],
    antonyms: ['① ガ浮く（うく）', '① ガ浮かぶ（うかぶ）', '② ガ昇る（のぼる）'],
    related: ['① 沈没する（ちんぼつする）'],
  },
  {
    number: 169,
    word: 'ヲ沈める',
    reading: 'しずめる',
    meaningVi: '① làm chìm, nhấn chìm ② thả mình xuống, ngả sâu vào (ghế sofa)',
    examples: [
      {
        jp: '① {台風|たいふう}が{船|ふね}を{海|うみ}に{沈|しず}めてしまった。／このガラスは、{水|みず}に{沈|しず}めると{見|み}えなくなる。',
        vi: 'Cơn bão đã nhấn chìm con tàu xuống biển. / Tấm kính này khi nhúng chìm vào nước sẽ không nhìn thấy được.',
      },
      {
        jp: '② ソファーに{深|ふか}く{体|からだ}を{沈|しず}めて{座|すわ}った。',
        vi: 'Tôi thả người ngồi lún sâu vào chiếc ghế sofa.',
      },
    ],
  },
  {
    number: 170,
    word: 'ガ下がる',
    reading: 'さがる',
    meaningVi: '① treo lơ lửng, buông xuống ② bị xệ xuống, nghiêng xuống thấp',
    examples: [
      {
        jp: '① {電灯|でんとう}からひもが{下|さ}がっている。／{店|みせ}のドアに「{営業中|えいぎょうちゅう}」の{札|ふだ}が{下|さ}がっている。',
        vi: 'Có sợi dây buông xuống từ bóng đèn. / Trên cửa quán có treo tấm biển «Đang mở cửa».',
      },
      {
        jp: '② {壁|かべ}にかけた{絵|え}の、{右|みぎ}の{方|ほう}が{少|すこ}し{下|さ}がっていた。',
        vi: 'Bức tranh treo trên tường bị xệ thấp xuống một chút ở phía bên phải.',
      },
    ],
    compounds: ['① ぶら＿ (vd: たこが木の枝にぶら下がっている)'],
  },
  {
    number: 171,
    word: 'ヲ下げる／提げる',
    reading: 'さげる',
    meaningVi: '① kéo xuống, cúi (đầu) ② treo (chuông gió, biển hiệu) ③ xách tay, đeo vai [提げる]',
    examples: [
      {
        jp: '① {日差|ひざ}しが{強|つよ}いので、ブラインドを{下|さ}げた。／「すみません」と{頭|あたま}を{下|さ}げた。',
        vi: 'Vì ánh nắng gắt nên tôi đã kéo rèm sáo xuống. / Tôi cúi đầu nói «Xin lỗi».',
      },
      {
        jp: '② {窓|まど}のそばに{風鈴|ふうりん}を{下|さ}げた。／{店|みせ}のドアに「{本日休業|ほんじつきゅうぎょう}」の{札|ふだ}を{下|さ}げた。',
        vi: 'Tôi treo chuông gió bên cạnh cửa sổ. / Treo biển «Hôm nay nghỉ» lên cửa quán.',
      },
      {
        jp: '③ {荷物|にもつ}を{手|て}に{提|さ}げて{持|も}つ。／{肩|かた}からかばんを{提|さ}げる。',
        vi: 'Xách hành lý trên tay. / Đeo túi trên vai.',
      },
    ],
    compounds: ['②③ ぶら＿'],
  },
  {
    number: 172,
    word: 'ガ転がる',
    reading: 'ころがる',
    meaningVi: '① lăn ② nằm lăn ra ③ nằm lăn lóc, có đầy khắp nơi',
    examples: [
      {
        jp: '① ボールが{転|ころ}がる。／{坂道|さかみち}を{転|ころ}がって{落|お}ちた。',
        vi: 'Quả bóng lăn. / Lăn xuống dốc rồi rơi xuống.',
      },
      {
        jp: '② ベッドに{転|ころ}がって{本|ほん}を{読|よ}んだ。',
        vi: 'Tôi nằm lăn trên giường đọc sách.',
      },
      {
        jp: '③ {山道|やまみち}に{石|いし}がたくさん{転|ころ}がっている。／そんな{話|はなし}はどこにでも{転|ころ}がっている。',
        vi: 'Trên đường núi có rất nhiều đá nằm lăn lóc. / Chuyện như thế thì ở đâu cũng đầy rẫy.',
      },
    ],
    compounds: ['① ガ転がり落ちる（ころがりおちる）', '② ガ寝転がる（ねころがる）'],
    synonyms: ['① ガ転げる（ころげる）→ 転げ落ちる、転げ回る、笑い転げる'],
  },
  {
    number: 173,
    word: 'ヲ転がす',
    reading: 'ころがす',
    meaningVi: '① lăn (bóng, xúc xắc) ② làm đổ lăn ③ vứt/để bừa đó',
    examples: [
      {
        jp: '① ボーリングの{球|たま}を{転|ころ}がしてピンを{倒|たお}す。／さいころを{転|ころ}がす。',
        vi: 'Lăn quả bóng bowling để làm đổ các chai gỗ. / Tung/lăn xúc xắc.',
      },
      {
        jp: '② {手|て}が{当|あ}たってビールびんを{転|ころ}がしてしまった。',
        vi: 'Tay tôi va phải làm đổ lăn chai bia.',
      },
      {
        jp: '③ 「{荷物|にもつ}は{適当|てきとう}にその{辺|へん}に{転|ころ}がしておいてください」',
        vi: '«Hành lý cứ để đại đâu đó quanh đây đi.»',
      },
    ],
  },
  {
    number: 174,
    word: 'ガ傾く',
    reading: 'かたむく',
    meaningVi: '① nghiêng ② xế bóng (mặt trời) ③ thiên về, ngả theo (ý kiến) ④ sa sút, suy tàn (công ty, gia thế)',
    examples: [
      {
        jp: '① {地震|じしん}で{塀|へい}が{傾|かたむ}いてしまった。',
        vi: 'Bức tường rào bị nghiêng đi do động đất.',
      },
      {
        jp: '② {日|ひ}が{傾|かたむ}くと、{気温|きおん}も{下|さ}がってきた。',
        vi: 'Khi mặt trời ngả bóng, nhiệt độ cũng bắt đầu giảm xuống.',
      },
      {
        jp: '③ {議論|ぎろん}するにつれ、{人々|ひとびと}の{意見|いけん}は{反対|はんたい}に{傾|かたむ}いてきた。',
        vi: 'Càng thảo luận, ý kiến của mọi người càng ngả về phía phản đối.',
      },
      {
        jp: '④ {経営|けいえい}の{失敗|しっぱい}により、{会社|かいしゃ}が{傾|かたむ}いた。／〔{家|いえ}／{国|くに}…〕が{傾|かたむ}く。',
        vi: 'Do thất bại trong kinh doanh nên công ty bị sa sút/nguy khốn. / [Gia thế / đất nước...] suy tàn.',
      },
    ],
    related: ['① (名) 傾き（かたむき）'],
  },
  {
    number: 175,
    word: 'ヲ傾ける',
    reading: 'かたむける',
    meaningVi: '① nghiêng (đầu, chai) ② dồn hết (nhiệt huyết, tâm sức)',
    examples: [
      {
        jp: '① あの{子|こ}はわからないことがあると、{首|くび}を{傾|かたむ}けるくせがある。／びんを{傾|かたむ}けて{中身|なかみ}を{出|だ}した。',
        vi: 'Đứa bé đó có thói quen nghiêng đầu mỗi khi có điều gì không hiểu. / Nghiêng chai để đổ thứ bên trong ra.',
      },
      {
        jp: '② {彼|かれ}は{若|わか}いころから{研究|けんきゅう}に{情熱|じょうねつ}を{傾|かたむ}けていた。',
        vi: 'Anh ấy đã dồn hết nhiệt huyết cho nghiên cứu từ khi còn trẻ.',
      },
    ],
    idioms: ['耳を傾ける（みみをかたむける）(vd: 学生たちは先生の話に耳を傾けた)'],
  },
  {
    number: 176,
    word: 'ヲ裏返す',
    reading: 'うらがえす',
    meaningVi: 'lật ngược lại, lộn trái lại',
    examples: [
      {
        jp: '「この{書類|しょるい}を{書|か}き{終|お}わったら、{裏返|うらがえ}して{机|つくえ}の{上|うえ}に{置|お}いてください」',
        vi: '«Sau khi viết xong tài liệu này, hãy úp ngược nó xuống mặt bàn.»',
      },
    ],
    synonyms: ['ひっくり返す（ひっくりかえす）'],
    related: [
      '(名) 裏返し（うらがえし）(vd: セーターを裏返しに着て外出してしまった)',
      '〈自〉ガ裏返る（うらがえる）(vd: 机に置いた紙が風で裏返った)',
    ],
  },
  {
    number: 177,
    word: 'ガ散らかる',
    reading: 'ちらかる',
    meaningVi: 'bừa bộn, lộn xộn, vương vãi',
    examples: [
      {
        jp: '{兄|あに}の{部屋|へや}はいつも{散|ち}らかっている。',
        vi: 'Phòng của anh trai tôi lúc nào cũng bừa bộn.',
      },
      {
        jp: '{部屋|へや}に{雑誌|ざっし}が{散|ち}らかっている。',
        vi: 'Tạp chí vứt bừa bãi trong phòng.',
      },
    ],
  },
  {
    number: 178,
    word: 'ヲ散らかす',
    reading: 'ちらかす',
    meaningVi: 'bày bừa, làm lộn xộn',
    examples: [
      {
        jp: 'うちの{子|こ}はすぐに{部屋|へや}を{散|ち}らかしてしまう。',
        vi: 'Con nhà tôi cứ loáng một cái là bày bừa khắp phòng.',
      },
      {
        jp: '{部屋|へや}に{雑誌|ざっし}が{散|ち}らかしてある。',
        vi: 'Tạp chí bị bày bừa trong phòng.',
      },
    ],
  },
  {
    number: 179,
    word: 'ガ散らばる',
    reading: 'ちらばる',
    meaningVi: '① rải rác, vương vãi khắp nơi ② phân tán, tản mát khắp nơi',
    examples: [
      {
        jp: '① {路上|ろじょう}にごみが{散|ち}らばっている。／{夜空|よぞら}に{星|ほし}が{散|ち}らばっている。',
        vi: 'Rác vương vãi trên đường. / Các vì sao trải rải rác trên bầu trời đêm.',
      },
      {
        jp: '② {彼|かれ}の{子孫|しそん}は{日本中|にほんじゅう}に{散|ち}らばっている。',
        vi: 'Con cháu của ông ấy sống rải rác khắp nước Nhật.',
      },
    ],
    synonyms: ['① ガ散乱する（さんらんする）', '① ガ点在する（てんざいする）'],
  },
  {
    number: 180,
    word: 'ヲ刻む',
    reading: 'きざむ',
    meaningVi: '① thái nhỏ, băm nhỏ ② tích tắc (đồng hồ chạy) ③ khắc, tạc ④ khắc sâu (vào tâm trí, nếp nhăn)',
    examples: [
      {
        jp: '① キャベツを{刻|きざ}んでいためる。',
        vi: 'Thái nhỏ bắp cải rồi xào.',
      },
      {
        jp: '② {時計|とけい}が{時|とき}を{刻|きざ}む。',
        vi: 'Đồng hồ tích tắc điểm từng nhịp thời gian.',
      },
      {
        jp: '③ {石|いし}に{文字|もじ}を{刻|きざ}む。／{大|おお}きな{岩|いわ}を{刻|きざ}んで{仏像|ぶつぞう}を{彫|ほ}る。',
        vi: 'Khắc chữ lên đá. / Đẽo tảng đá lớn để tạc tượng Phật.',
      },
      {
        jp: '④ {父|ちち}の{言葉|ことば}を{胸|むね}に{刻|きざ}む。／{祖母|そぼ}の{顔|かお}には{深|ふか}いしわが{刻|きざ}まれていた。',
        vi: 'Khắc ghi lời cha dạy trong lòng. / Trên gương mặt bà hằn sâu những nếp nhăn.',
      },
    ],
    related: ['③ ヲ彫刻(ヲ)する（ちょうこくする）'],
  },
  {
    number: 181,
    word: 'ガ挟まる',
    reading: 'はさまる',
    meaningVi: '① bị kẹt giữa ② bị kẹt ở giữa (tình thế khó xử giữa hai bên)',
    examples: [
      {
        jp: '① コートが{電車|でんしゃ}のドアに{挟|はさ}まって{抜|ぬ}けない。',
        vi: 'Áo khoác bị kẹt vào cửa tàu điện không rút ra được.',
      },
      {
        jp: '② {会社|かいしゃ}で{上司|じょうし}と{部下|ぶか}の{間|あいだ}に{挟|はさ}まって、{彼女|かのじょ}は{苦労|くろう}しているようだ。',
        vi: 'Ở công ty, có vẻ cô ấy rất vất vả vì bị kẹt ở giữa cấp trên và cấp dưới.',
      },
    ],
  },
  {
    number: 182,
    word: 'ヲ挟む',
    reading: 'はさむ',
    meaningVi: '① kẹp vào giữa ② xen ngang, chõ miệng vào (câu chuyện)',
    examples: [
      {
        jp: '① 「{電車|でんしゃ}のドアにはさまれないようご{注意|ちゅうい}ください」／パンにハムと{卵|たまご}をはさむ。',
        vi: '«Xin cẩn thận kẻo bị kẹt vào cửa tàu điện.» / Kẹp giăm bông và trứng vào bánh mì.',
      },
      {
        jp: '② {彼|かれ}はすぐ{人|ひと}の{話|はなし}に{横|よこ}から{口|くち}をはさむので{困|こま}る。',
        vi: 'Anh ta cứ hay xen ngang vào chuyện của người khác nên thật phiền phức.',
      },
    ],
    idioms: ['② ニ口を挟む（くちをはさむ）'],
  },
  {
    number: 183,
    word: 'ガつぶれる',
    reading: 'つぶれる',
    meaningVi: '① bị bẹp, bị nát ② bị phá sản, đổ bể (kế hoạch, cơ hội) ③ phá sản (công ty) ④ mất tiêu (thời gian)',
    examples: [
      {
        jp: '① {箱|はこ}が{落|お}ちて、{中|なか}のケーキがつぶれてしまった。',
        vi: 'Chiếc hộp bị rơi khiến cái bánh kem bên trong bị bẹp nát mất rồi.',
      },
      {
        jp: '② {資金不足|しきんぶそく}で{計画|けいかく}がつぶれてしまった。／せっかくのチャンスがつぶれてしまった。',
        vi: 'Kế hoạch đã đổ bể vì thiếu vốn. / Cơ hội hiếm có đã tan thành mây khói.',
      },
      {
        jp: '③ {会社|かいしゃ}がつぶれた。',
        vi: 'Công ty bị phá sản.',
      },
      {
        jp: '④ {会議|かいぎ}で{半日|はんにち}つぶれてしまった。',
        vi: 'Mất toi nửa ngày vì cuộc họp.',
      },
    ],
    synonyms: ['③ ガ倒産する（とうさんする）'],
    idioms: ['〔顔／面子（めんつ）〕がつぶれる'],
  },
  {
    number: 184,
    word: 'ヲつぶす',
    reading: 'つぶす',
    meaningVi: '① nghiền nát, ép bẹp ② làm hỏng/đánh mất (cơ hội) ③ làm phá sản (công ty) ④ giết (thời gian)',
    examples: [
      {
        jp: '① ゆでたじゃがいもをつぶしてサラダを{作|つく}った。／{空|あ}き{缶|かん}やペットボトルは、つぶしてからゴミに{出|だ}すとよい。',
        vi: 'Nghiền khoai tây luộc để làm salad. / Lon rỗng và chai nhựa nên ép bẹp rồi hãy bỏ rác.',
      },
      {
        jp: '② せっかくのチャンスをつぶしてしまった。',
        vi: 'Tôi đã lỡ làm hỏng mất cơ hội quý giá.',
      },
      {
        jp: '③ {彼|かれ}は、{経営力|けいえいりょく}のなさから{会社|かいしゃ}をつぶしてしまった。',
        vi: 'Anh ta đã làm công ty phá sản vì thiếu năng lực quản trị.',
      },
      {
        jp: '④ {友|とも}だちを{待|ま}っている{間|あいだ}、{本屋|ほんや}で{時間|じかん}をつぶした。',
        vi: 'Trong lúc chờ bạn, tôi giết thời gian ở hiệu sách.',
      },
    ],
    compounds: ['① 踏み＿（ふみつぶす）', '① 握り＿（にぎりつぶす）', '① 押し＿（おしつぶす）'],
    collocations: ['② チャンスを＿', '④ 時間を＿'],
    idioms: ['〔顔／面子（めんつ）〕をつぶす'],
  },
  {
    number: 185,
    word: 'ガへこむ',
    reading: 'へこむ',
    meaningVi: '① bị móp, bị lõm ② suy sụp, chán nản, nản lòng',
    examples: [
      {
        jp: '① {木|き}にぶつかって{車|くるま}がへこんだ。',
        vi: 'Xe đâm vào cây nên bị móp.',
      },
      {
        jp: '② {試験|しけん}を{受|う}けても{次々|つぎつぎ}に{落|お}ちるのでへこんでしまった。',
        vi: 'Thi cử cứ trượt liên tiếp nên tôi nản lòng quá.',
      },
    ],
    related: ['① (名) へこみ'],
  },
  {
    number: 186,
    word: 'ガほどける',
    reading: 'ほどける',
    meaningVi: '① bị tuột, bị bung ra (dây buộc) ② được giải tỏa, dịu đi (căng thẳng)',
    examples: [
      {
        jp: '① {靴|くつ}のひもがほどけた。',
        vi: 'Dây giày bị tuột ra.',
      },
      {
        jp: '② {彼女|かのじょ}の{冗談|じょうだん}で、みんなの{緊張|きんちょう}がほどけた。',
        vi: 'Nhờ câu nói đùa của cô ấy, sự căng thẳng của mọi người đã tan biến.',
      },
    ],
    synonyms: ['ガとける'],
  },
  {
    number: 187,
    word: 'ヲほどく',
    reading: 'ほどく',
    meaningVi: '① cởi, tháo, gỡ (dây buộc, tóc, khúc mắc) ② tháo chỉ (quần áo để may lại)',
    examples: [
      {
        jp: '① {荷物|にもつ}のひもをほどいて{中|なか}のものを{出|だ}す。／{彼女|かのじょ}は{結|むす}んであった{髪|かみ}をパラリとほどいた。／{両国間|りょうこくかん}のからまった{糸|いと}をほどいて、{友好関係|ゆうこうかんけい}を{築|きず}く。',
        vi: 'Tháo dây buộc hành lý để lấy đồ bên trong ra. / Cô ấy xõa mái tóc đang buộc ra. / Tháo gỡ những khúc mắc giữa hai nước để xây dựng quan hệ hữu nghị.',
      },
      {
        jp: '② {古|ふる}い{服|ふく}をほどいて{縫|ぬ}い{直|なお}す。',
        vi: 'Tháo chỉ bộ quần áo cũ ra để may lại.',
      },
    ],
    synonyms: ['① ヲとく'],
  },
  {
    number: 188,
    word: 'ガ枯れる',
    reading: 'かれる',
    meaningVi: 'héo úa, khô héo, chết khô (cây cối)',
    examples: [
      {
        jp: '{害虫|がいちゅう}のせいで、{木|き}が{枯|か}れてしまった。',
        vi: 'Vì sâu hại mà cái cây đã bị chết khô mất rồi.',
      },
    ],
  },
  {
    number: 189,
    word: 'ヲ枯らす',
    reading: 'からす',
    meaningVi: 'làm héo, làm chết khô (cây cối)',
    examples: [
      {
        jp: '{病気|びょうき}が{発生|はっせい}し、{多|おお}くの{木|き}を{枯|か}らしてしまった。',
        vi: 'Dịch bệnh bùng phát đã làm chết khô rất nhiều cây.',
      },
    ],
  },
  {
    number: 190,
    word: 'ガ傷む',
    reading: 'いたむ',
    meaningVi: 'bị ôi thiu, bị hỏng (thực phẩm), bị hư hại',
    examples: [
      {
        jp: '{生魚|なまざかな}は{傷|いた}みやすいから、{早|はや}く{食|た}べた{方|ほう}がいい。',
        vi: 'Cá sống rất dễ bị ôi hỏng nên tốt nhất là ăn sớm.',
      },
    ],
    related: ['(名) 傷み（いたみ）→ ＿が早い、＿が激しい（はげしい）'],
  },
  {
    number: 191,
    word: 'ガ湿る',
    reading: 'しめる',
    meaningVi: 'ẩm ướt, bị ẩm',
    examples: [
      {
        jp: '{朝|あさ}{干|ほ}した{洗濯物|せんたくもの}がまだ{湿|しめ}っている。',
        vi: 'Quần áo phơi từ sáng vẫn còn ẩm.',
      },
      {
        jp: '〔{空気|くうき}／{部屋|へや}／{服|ふく}／{髪|かみ}…〕が{湿|しめ}る。',
        vi: '[Không khí / phòng / quần áo / tóc...] bị ẩm.',
      },
    ],
    compounds: ['湿り気（しめりけ）', '湿っぽい（しめっぽい）'],
    related: [
      '湿気（しっけ）',
      '湿度（しつど）',
      'ガ乾燥する（かんそうする）',
      '(名) 湿り（しめり）',
    ],
  },
  {
    number: 192,
    word: 'ガ凍る',
    reading: 'こおる',
    meaningVi: 'đóng băng, đông cứng',
    examples: [
      {
        jp: '{水|みず}が{凍|こお}る。／{水道|すいどう}（{管|かん}）が{凍|こお}る。',
        vi: 'Nước đóng băng. / Ống dẫn nước bị đóng băng.',
      },
      {
        jp: '{冷凍庫|れいとうこ}の{中|なか}でパンがかちかちに{凍|こお}っている。',
        vi: 'Bánh mì trong tủ đông đã đông cứng ngắc.',
      },
    ],
    related: ['氷（こおり）'],
  },
  {
    number: 193,
    word: 'ガ震える',
    reading: 'ふるえる',
    meaningVi: '① run rẩy (vì lạnh, sợ hãi, cảm động, căng thẳng) ② rung lắc (kính cửa sổ)',
    examples: [
      {
        jp: '① {寒|さむ}さ〔に／で〕{手足|てあし}がぶるぶる{震|ふる}えた。／〔{恐怖|きょうふ}／{怒|いか}り…〕に{体|からだ}が{震|ふる}える。',
        vi: 'Tay chân run lập cập vì lạnh. / Cơ thể run lên vì [sợ hãi / giận dữ...].',
      },
      {
        jp: '〔{喜|よろこ}び／{期待|きたい}／{感動|かんどう}…〕で{胸|むね}が{震|ふる}える。／{緊張|きんちょう}で〔{声|こえ}／{手|て}…〕が{震|ふる}える。',
        vi: 'Lòng rung động vì [niềm vui / kỳ vọng / xúc động...]. / [Giọng nói / tay...] run lên vì căng thẳng.',
      },
      {
        jp: '② {道路工事|どうろこうじ}の{振動|しんどう}で{窓|まど}ガラスががたがた{震|ふる}えた。',
        vi: 'Cửa kính rung lắc lạch cạch do chấn động từ công trường làm đường.',
      },
    ],
    compounds: ['① ガ震え上がる（ふるえあがる）'],
    related: ['① (名) 震え（ふるえ）'],
  },
  {
    number: 194,
    word: 'ガ輝く',
    reading: 'かがやく',
    meaningVi: '① tỏa sáng, lấp lánh ② rạng ngời, rạng rỡ (niềm vui)',
    examples: [
      {
        jp: '① {空|そら}に{太陽|たいよう}が{輝|かがや}いている。／{彼女|かのじょ}の{指|ゆび}には{大|おお}きなダイヤモンドが{輝|かがや}いていた。',
        vi: 'Mặt trời đang tỏa sáng trên bầu trời. / Trên ngón tay cô ấy lấp lánh một viên kim cương lớn.',
      },
      {
        jp: '② {優勝|ゆうしょう}した{選手|せんしゅ}の{顔|かお}は{喜|よろこ}びに{輝|かがや}いていた。',
        vi: 'Khuôn mặt của vận động viên đoạt chức vô địch rạng ngời niềm vui.',
      },
    ],
    related: ['(名) ①② 輝き（かがやき）'],
  },
  {
    number: 195,
    word: 'ガあふれる',
    reading: 'あふれる',
    meaningVi: '① tràn ra, dâng tràn ② đông nghẹt, tràn ngập ③ tràn đầy (tự tin)',
    examples: [
      {
        jp: '① {大雨|おおあめ}で{川|かわ}の{水|みず}があふれた。／{悲|かな}しくて、{目|め}から{涙|なみだ}があふれそうになった。',
        vi: 'Nước sông tràn bờ vì mưa lớn. / Buồn quá khiến nước mắt tôi chực trào ra.',
      },
      {
        jp: '② {祭|まつ}りの{前|まえ}なので、{町|まち}には{観光客|かんこうきゃく}があふれている。',
        vi: 'Vì sắp đến lễ hội nên thị trấn đông nghẹt khách du lịch.',
      },
      {
        jp: '③ {大統領|だいとうりょう}は{自信|じしん}にあふれた{態度|たいど}でスピーチをした。',
        vi: 'Tổng thống đã phát biểu với thái độ tràn đầy tự tin.',
      },
    ],
  },
  {
    number: 196,
    word: 'ガ余る',
    reading: 'あまる',
    meaningVi: 'thừa ra, dư ra, còn dư',
    examples: [
      {
        jp: '{作|つく}り{過|す}ぎて{料理|りょうり}が{余|あま}ってしまった。',
        vi: 'Nấu nhiều quá nên thức ăn bị thừa.',
      },
      {
        jp: '10を3で{割|わ}ると1{余|あま}る。／{時間|じかん}が{余|あま}る。',
        vi: '10 chia cho 3 dư 1. / Còn dư thời gian.',
      },
    ],
    related: ['(名) 余り（あまり）'],
  },
  {
    number: 197,
    word: 'ガ目立つ',
    reading: 'めだつ',
    meaningVi: '① nổi bật, dễ thấy, đập vào mắt ② rõ rệt, đáng kể (dạng 目立って dùng như phó từ)',
    examples: [
      {
        jp: '① {彼女|かのじょ}は{背|せ}が{高|たか}いので{目立|めだ}つ。／この{洋服|ようふく}は{白|しろ}いので{汚|よご}れが{目立|めだ}ちやすい。',
        vi: 'Cô ấy cao nên rất nổi bật. / Bộ đồ này màu trắng nên vết bẩn rất dễ bị lộ/thấy rõ.',
      },
      {
        jp: '{彼|かれ}は{教室|きょうしつ}では{目立|めだ}たない{存在|そんざい}だった。',
        vi: 'Anh ấy là một sự tồn tại mờ nhạt/không nổi bật trong lớp học.',
      },
      {
        jp: '② {最近|さいきん}{彼女|かのじょ}は{目立|めだ}って{日本語|にほんご}が{上達|じょうたつ}した。',
        vi: 'Gần đây tiếng Nhật của cô ấy tiến bộ rõ rệt.',
      },
    ],
  },
  {
    number: 198,
    word: 'ヲ見下ろす',
    reading: 'みおろす',
    meaningVi: 'nhìn xuống dưới, bao quát từ trên cao',
    examples: [
      {
        jp: 'このビルの{屋上|おくじょう}から{町|まち}が{見下|みお}ろせる。',
        vi: 'Từ sân thượng tòa nhà này có thể nhìn bao quát xuống toàn thị trấn.',
      },
      {
        jp: '{木|き}の{上|うえ}からカラスが{私|わたし}を{見下|みお}ろしていた。',
        vi: 'Từ trên cây, con quạ đang nhìn xuống tôi.',
      },
    ],
    antonyms: ['ヲ見上げる（みあげる）'],
  },
  {
    number: 199,
    word: 'ガ戦う／闘う',
    reading: 'たたかう',
    meaningVi: '① chiến đấu (chiến tranh) ② thi đấu, tranh cử ③ đấu tranh (trước tòa, tranh chấp) ④ chống chọi, đấu tranh với (bệnh tật, khó khăn)',
    examples: [
      {
        jp: '① {国|くに}と{国|くに}とが{領土|りょうど}をめぐって{戦|たたか}う。',
        vi: 'Hai quốc gia giao chiến với nhau vì lãnh thổ.',
      },
      {
        jp: '② オリンピックでは{各国|かっこく}が{正々堂々|せいせいどうどう}と{戦|たたか}った。／{選挙|せんきょ}で10{人|にん}の{候補|こうほ}が{戦|たたか}った。',
        vi: 'Tại Olympic, các quốc gia đã thi đấu quang minh chính đại. / 10 ứng cử viên đã tranh cử trong cuộc bầu cử.',
      },
      {
        jp: '③ {賃金|ちんぎん}をめぐって{労働側|ろうどうがわ}と{会社側|かいしゃがわ}が{闘|たたか}った。／{裁判|さいばん}で{闘|たたか}って{勝|か}った。',
        vi: 'Phía người lao động và phía công ty đã đấu tranh xoay quanh vấn đề tiền lương. / Đấu tranh tại tòa án và giành chiến thắng.',
      },
      {
        jp: '④ 〔{悪|あく}／{不正|ふせい}／{困難|こんなん}／{偏見|へんけん}／{病気|びょうき}／{眠気|ねむけ}…〕と{闘|たたか}う。',
        vi: 'Đấu tranh/chống chọi với [cái ác / sự bất công / khó khăn / định kiến / bệnh tật / cơn buồn ngủ...].',
      },
    ],
    synonyms: [
      '① ガ争う（あらそう）、ガ戦争する（せんそうする）',
      '② ガ争う（あらそう）',
      '③ ガ争う（あらそう）、ガ闘争する（とうそうする）',
    ],
    related: [
      '① 武力（ぶりょく）、武器（ぶき）',
      '①② [名詞]＋戦（せん）(vd: 決勝戦、優勝戦、選挙戦、地上戦)',
      '(名) ①〜④ 戦い／闘い（たたかい）',
    ],
  },
  {
    number: 200,
    word: 'ガ敗れる',
    reading: 'やぶれる',
    meaningVi: 'thua cuộc, thất bại, bị đánh bại',
    examples: [
      {
        jp: '{試合|しあい}に{敗|やぶ}れる。',
        vi: 'Thua trận đấu.',
      },
      {
        jp: '{選挙|せんきょ}で{現職|げんしょく}が{新人|しんじん}に{敗|やぶ}れた。',
        vi: 'Trong cuộc bầu cử, người đương nhiệm đã thất bại trước gương mặt mới.',
      },
    ],
    synonyms: ['ガ負ける（まける）', 'ガ敗北する（はいぼくする）'],
    related: ['〈他〉ヲ破る（やぶる）(vd: 強敵を破って2回戦に進んだ)'],
  },
  {
    number: 201,
    word: 'ガ逃げる',
    reading: 'にげる',
    meaningVi: '① chạy trốn, tẩu thoát ② né tránh, lẩn tránh',
    examples: [
      {
        jp: '① {犯人|はんにん}は{海外|かいがい}に{逃|に}げたらしい。／（ことわざ）{逃|に}げるが{勝|か}ち',
        vi: 'Hình như hung thủ đã trốn ra nước ngoài. / (Tục ngữ) Tẩu vi thượng sách (chạy là thắng).',
      },
      {
        jp: '② {社長|しゃちょう}に{給料|きゅうりょう}{値上|ねあ}げを{交渉|こうしょう}したが、うまく{逃|に}げられた。',
        vi: 'Tôi đã thương lượng tăng lương với giám đốc nhưng bị ông ấy khéo léo né tránh.',
      },
      {
        jp: '「つらいことから{逃|に}げずに、{立|た}ち{向|む}かっていこう」',
        vi: '«Đừng trốn chạy khỏi những điều cay đắng, hãy đối mặt với nó.»',
      },
    ],
    synonyms: ['① ガ逃亡する（とうぼうする）'],
  },
  {
    number: 202,
    word: 'ヲ逃がす',
    reading: 'にがす',
    meaningVi: '① thả ra, phóng sinh ② để sổng, bỏ lỡ (cơ hội, tội phạm)',
    examples: [
      {
        jp: '① {魚|さかな}を{釣|つ}ったが、{小|ちい}さいので{逃|に}がしてやった。',
        vi: 'Tôi câu được cá nhưng vì nó nhỏ quá nên đã thả đi.',
      },
      {
        jp: '② {犯人|はんにん}を{追|お}いかけたが、{混雑|こんざつ}の{中|なか}で{逃|に}がしてしまった。',
        vi: 'Tôi đuổi theo tên tội phạm nhưng lại để sổng mất trong đám đông hỗn loạn.',
      },
      {
        jp: 'せっかくのチャンスを{逃|に}がしてしまった。',
        vi: 'Tôi đã lỡ bỏ mất cơ hội hiếm có.',
      },
    ],
    related: ['ヲ逃す（のがす）', 'ヲ見逃す（みのがす）'],
  },
  {
    number: 203,
    word: 'ガ戻る',
    reading: 'もどる',
    meaningVi: '① quay lại (vì quên đồ) ② trở về, quay về ③ hồi phục, trở lại (trạng thái ban đầu)',
    examples: [
      {
        jp: '① {忘|わす}れ{物|もの}をしたのに{気付|きづ}いて、{家|いえ}に{戻|もど}った。',
        vi: 'Nhận ra mình để quên đồ nên tôi đã quay lại nhà.',
      },
      {
        jp: '② 「{席|せき}に{戻|もど}ってください」／サケは{生|う}まれた{川|かわ}に{戻|もど}る。／〔{旅行|りょこう}／{買|か}い{物|もの}／{会社|かいしゃ}／{学校|がっこう}／{出先|でさき}…〕から{戻|もど}る。',
        vi: '«Xin hãy trở về chỗ ngồi.» / Cá hồi quay về con sông nơi nó sinh ra. / Trở về từ [chuyến du lịch / đi mua sắm / công ty / trường học / nơi công tác...].',
      },
      {
        jp: '③ {記憶|きおく}が{戻|もど}る。／{意識|いしき}が{戻|もど}る。／{事故|じこ}で{乱|みだ}れていたダイヤが{平常|へいじょう}に{戻|もど}った。',
        vi: 'Trí nhớ hồi phục. / Tỉnh lại (hồi phục ý thức). / Lịch chạy tàu bị rối loạn do tai nạn đã trở lại bình thường.',
      },
    ],
    synonyms: ['① ガ引き返す（ひきかえす）', '①② ガ帰る（かえる）'],
  },
  {
    number: 204,
    word: 'ヲ戻す',
    reading: 'もどす',
    meaningVi: '① trả về chỗ cũ, đưa về ban đầu, ngâm nở ② vặn ngược (kim đồng hồ) ③ nôn, ói',
    examples: [
      {
        jp: '① 「{物|もの}は{元|もと}にあった{場所|ばしょ}に{戻|もど}しなさい」／「{話|はなし}を{元|もと}に{戻|もど}すと、……」／{計画|けいかく}を{白紙|はくし}に{戻|もど}す。／〔わかめ／しいたけ…〕を{水|みず}で{戻|もど}す。',
        vi: '«Hãy trả đồ vật về đúng chỗ cũ.» / «Quay lại câu chuyện ban đầu thì...» / Hủy bỏ kế hoạch về lại trang giấy trắng. / Ngâm [rong biển wakame / nấm hương khô...] trong nước cho nở lại.',
      },
      {
        jp: '② {時計|とけい}の{針|はり}を{戻|もど}せるものなら{戻|もど}したい。',
        vi: 'Nếu có thể quay ngược kim đồng hồ, tôi muốn quay ngược lại.',
      },
      {
        jp: '③ {車酔|くるまよ}いで{食|た}べたものを{全部|ぜんぶ}{戻|もど}してしまった。',
        vi: 'Vì say xe nên tôi đã nôn hết tất cả những gì vừa ăn.',
      },
    ],
    collocations: ['① 白紙（はくし）に＿'],
    synonyms: ['③ ヲ吐く（はく）'],
  },
  {
    number: 205,
    word: 'ガはまる',
    reading: 'はまる',
    meaningVi: '① khớp vào, vừa vặn ② mắc kẹt, rơi xuống (rãnh, hố) ③ sập (bẫy) ④ mê mẩn, nghiện',
    examples: [
      {
        jp: '① {彼|かれ}の{薬指|くすりゆび}には{指輪|ゆびわ}がはまっていた。／〔ボタン／{手袋|てぶくろ}…〕がはまらない。／〔{型|かた}／{枠|わく}／{条件|じょうけん}…〕にはまる。',
        vi: 'Trên ngón áp út của anh ấy có đeo nhẫn. / [Cúc áo / găng tay...] không cài/đeo vừa. / Khớp vào [khuôn / khung / điều kiện...].',
      },
      {
        jp: '② {車|くるま}のタイヤが{溝|みぞ}にはまって{動|うご}けなくなった。／〔{池|いけ}／{水|みず}たまり／{穴|あな}…〕にはまる。',
        vi: 'Lốp xe bị sa xuống rãnh không di chuyển được. / Rơi xuống [ao / vũng nước / hố...].',
      },
      {
        jp: '③ わなにはまる。',
        vi: 'Sập bẫy.',
      },
      {
        jp: '④ {最近|さいきん}ゲームにはまっている。',
        vi: 'Gần đây tôi đang mê mẩn chơi game.',
      },
    ],
    compounds: ['ガ当てはまる（あてはまる）'],
  },
  {
    number: 206,
    word: 'ヲはめる',
    reading: 'はめる',
    meaningVi: '① cài (cúc), đeo (găng tay, nhẫn), đậy (nắp) ② lắp vào (kính vào khung) ③ gài bẫy, lừa',
    examples: [
      {
        jp: '① {寒|さむ}いので、{上着|うわぎ}のボタンを{全部|ぜんぶ}はめた。／〔{手袋|てぶくろ}／{指輪|ゆびわ}／キャップ…〕をはめる。',
        vi: 'Vì lạnh nên tôi cài hết toàn bộ cúc áo khoác. / Đeo [găng tay / nhẫn] / đậy [nắp...].',
      },
      {
        jp: '② {窓枠|まどわく}にガラスをはめる。',
        vi: 'Lắp kính vào khung cửa sổ.',
      },
      {
        jp: '③ {相手|あいて}をわなにはめる。',
        vi: 'Gài bẫy đối phương.',
      },
    ],
    compounds: ['ヲ当てはめる（あてはめる）'],
  },
  {
    number: 207,
    word: 'ヲ扱う',
    reading: 'あつかう',
    meaningVi: '① sử dụng, xử lý (đồ vật) ② kinh doanh/bán (mặt hàng), đề cập (chủ đề) ③ đối xử ④ coi như, tính như',
    examples: [
      {
        jp: '① 「{壊|こわ}れやすいものですから、ていねいに{扱|あつか}ってください」',
        vi: '«Vì là đồ dễ vỡ nên xin hãy nhẹ tay/cẩn thận.»',
      },
      {
        jp: '② （{商店|しょうてん}で）「○○、ありますか」「すみません、{当店|とうてん}では{扱|あつか}っておりません」／この{雑誌|ざっし}で{芸能|げいのう}ニュースを{扱|あつか}うことはめったにない。',
        vi: '(Ở cửa hàng) «Có bán ○○ không?» «Xin lỗi, cửa hàng chúng tôi không kinh doanh mặt hàng đó.» / Tạp chí này hiếm khi đề cập đến tin tức giải trí.',
      },
      {
        jp: '③ {教師|きょうし}は{学生|がくせい}たちを{公平|こうへい}に{扱|あつか}わなければならない。',
        vi: 'Giáo viên phải đối xử công bằng với các học sinh.',
      },
      {
        jp: '④ {交通費|こうつうひ}の{面|めん}では、{中学生|ちゅうがくせい}は{大人|おとな}として{扱|あつか}われる。／{受験|じゅけん}のために{欠席|けっせき}した{場合|ばあい}は、{出席|しゅっせき}として{扱|あつか}われるのがふつうだ。',
        vi: 'Về mặt chi phí đi lại, học sinh cấp 2 được tính như người lớn. / Trường hợp vắng mặt để đi thi, thông thường sẽ được tính là có mặt.',
      },
    ],
    synonyms: ['①② 取り扱う（とりあつかう）'],
    related: ['(名) ①〜④ 扱い（あつかい）→ ④ [人]＋扱い (vd: 子ども扱い、老人扱い、病人扱い)'],
  },
  {
    number: 208,
    word: 'ガ関わる',
    reading: 'かかわる',
    meaningVi: '① liên quan, dính líu, tham gia vào ② ảnh hưởng nghiêm trọng đến (tính mạng)',
    examples: [
      {
        jp: '① {将来|しょうらい}は{子|こ}どもの{教育|きょういく}に{関|かか}わる{仕事|しごと}がしたい。／もうあの{人|ひと}とは{関|かか}わりたくない。',
        vi: 'Tương lai tôi muốn làm công việc liên quan đến giáo dục trẻ em. / Tôi không muốn dính líu gì đến người đó nữa.',
      },
      {
        jp: '② {検査|けんさ}の{結果|けっか}、{命|いのち}に{関|かか}わる{病気|びょうき}ではないことがわかった。',
        vi: 'Kết quả xét nghiệm cho thấy đó không phải là căn bệnh nguy hiểm đến tính mạng.',
      },
    ],
    synonyms: ['① ガ関係する（かんけいする）', '① 関係がある'],
    related: ['① (名) 関わり（かかわり）→ ＿がある⇔ない'],
  },
  {
    number: 209,
    word: 'ヲ目指す',
    reading: 'めざす',
    meaningVi: '① hướng tới (đích đến) ② đặt mục tiêu, nhắm tới',
    examples: [
      {
        jp: '① {選手|せんしゅ}たちはゴールを{目指|めざ}して{走|はし}り{出|だ}した。',
        vi: 'Các vận động viên bắt đầu chạy hướng về đích.',
      },
      {
        jp: '② {彼|かれ}はT{大学|だいがく}を{目指|めざ}している。／{彼|かれ}が{目指|めざ}しているのは{首相|しゅしょう}の{座|ざ}だ。',
        vi: 'Anh ấy đang đặt mục tiêu thi đỗ đại học T. / Thứ mà ông ấy nhắm tới là chiếc ghế thủ tướng.',
      },
    ],
    synonyms: ['ヲねらう'],
    related: ['目標（もくひょう）'],
  },
  {
    number: 210,
    word: 'ガ立つ（発つ）',
    reading: 'たつ',
    meaningVi: 'khởi hành, lên đường',
    examples: [
      {
        jp: '8{月末|まつ}に{海外赴任|かいがいふにん}でヨーロッパへ{立|た}つ{予定|よてい}だ。',
        vi: 'Cuối tháng 8 tôi dự định lên đường sang châu Âu nhận công tác nước ngoài.',
      },
      {
        jp: '10{時|じ}30{分|ふん}の{便|びん}で{成田空港|なりたくうこう}を{発|た}った。',
        vi: 'Tôi đã khởi hành từ sân bay Narita trên chuyến bay lúc 10 giờ 30 phút.',
      },
    ],
    synonyms: ['ガ出発する（しゅっぱつする）'],
  },
  {
    number: 211,
    word: 'ヲ迎える',
    reading: 'むかえる',
    meaningVi: '① chào đón ② đón nhận (vợ, học sinh mới) ③ mời về làm (chức vụ) ④ đón, bước sang (năm mới, sinh nhật, tuổi già)',
    examples: [
      {
        jp: '① あの{店|みせ}はいつも{客|きゃく}を{笑顔|えがお}で{迎|むか}える。／{優勝|ゆうしょう}チームは{拍手|はくしゅ}で{迎|むか}えられた。',
        vi: 'Cửa hàng đó luôn chào đón khách bằng nụ cười. / Đội vô địch được chào đón bằng những tràng pháo tay.',
      },
      {
        jp: '② {彼|かれ}は{妻|つま}を{迎|むか}えた。／{転校生|てんこうせい}を{温|あたた}かく{迎|むか}えよう。',
        vi: 'Anh ấy đã cưới vợ. / Hãy đón chào bạn học sinh chuyển trường thật nồng ấm.',
      },
      {
        jp: '③ {田中氏|たなかし}を〔{学長|がくちょう}／{理事長|りじちょう}／{会長|かいちょう}…〕に{迎|むか}える。',
        vi: 'Mời ông Tanaka về làm [hiệu trưởng / chủ tịch hội đồng quản trị / hội trưởng...].',
      },
      {
        jp: '④ 〔{新年|しんねん}／{春|はる}／{誕生日|たんじょうび}／{老|お}い／{死|し}…〕を{迎|むか}える。',
        vi: 'Đón [năm mới / mùa xuân / sinh nhật / tuổi già / cái chết...].',
      },
    ],
    related: ['① (名) 迎え（むかえ）(vd: 迎えの車が来た)'],
  },
  {
    number: 212,
    word: 'ガ持てる',
    reading: 'もてる',
    meaningVi: '① sẵn có (năng lực, sức lực) ② được yêu thích, đào hoa (viết bằng hiragana もてる)',
    examples: [
      {
        jp: '① 「{持|も}てる{力|ちから}を{十分|じゅうぶん}に{発揮|はっき}してください」',
        vi: '«Hãy phát huy hết sức lực vốn có của mình.»',
      },
      {
        jp: '② {彼|かれ}は{女性|じょせい}にもてる。',
        vi: 'Anh ấy rất được phụ nữ yêu thích/đào hoa.',
      },
    ],
  },
  {
    number: 213,
    word: 'ヲたとえる',
    reading: 'たとえる',
    meaningVi: 'ví von, so sánh như là',
    examples: [
      {
        jp: '{人生|じんせい}はよく{旅|たび}にたとえられる。',
        vi: 'Cuộc đời thường được ví như một chuyến hành trình.',
      },
      {
        jp: '{恋人|こいびと}を{太陽|たいよう}にたとえる。',
        vi: 'Ví người yêu như mặt trời.',
      },
    ],
    related: ['(名) たとえ'],
  },
  {
    number: 214,
    word: 'ガ努める',
    reading: 'つとめる',
    meaningVi: '① nỗ lực, cố gắng hết sức ② cố gắng (phó từ 努めて)',
    examples: [
      {
        jp: '① できるかぎり{問題|もんだい}の{解決|かいけつ}に{努|つと}めたい。',
        vi: 'Tôi muốn nỗ lực hết sức có thể để giải quyết vấn đề.',
      },
      {
        jp: '② [(副) {努|つと}めて] {心配|しんぱい}ごとがあっても、{努|つと}めて{明|あか}るくふるまった。',
        vi: 'Dù có chuyện lo lắng, tôi vẫn cố gắng tỏ ra vui vẻ.',
      },
    ],
  },
  {
    number: 215,
    word: 'ガ務まる',
    reading: 'つとまる',
    meaningVi: 'đảm đương nổi, gánh vác được (vai trò, chức vụ)',
    examples: [
      {
        jp: 'こんな{難|むずか}しい{役|やく}が{私|わたし}に{務|つと}まるだろうか。',
        vi: 'Liệu tôi có đảm đương nổi vai trò khó khăn như thế này không?',
      },
      {
        jp: '〔{役職|やくしょく}／{仕事|しごと}…〕が{務|つと}まる。',
        vi: 'Đảm nhiệm được [chức vụ / công việc...].',
      },
    ],
  },
  {
    number: 216,
    word: 'ヲ務める',
    reading: 'つとめる',
    meaningVi: 'đảm nhiệm, giữ chức vụ, đóng vai trò',
    examples: [
      {
        jp: '{会議|かいぎ}で{議長|ぎちょう}を{務|つと}めた。',
        vi: 'Tôi đã đảm nhiệm vai trò chủ tọa trong cuộc họp.',
      },
      {
        jp: '4{年間|ねんかん}{首相|しゅしょう}を{務|つと}めた。',
        vi: 'Ông ấy đã giữ chức thủ tướng trong suốt 4 năm.',
      },
    ],
    related: ['(名) 務め（つとめ）(vd: 子どもの教育は親の務めだ) → ＿を果たす（はたす）'],
  },
  {
    number: 217,
    word: 'ヲ取り消す',
    reading: 'とりけす',
    meaningVi: '① hủy bỏ (đặt chỗ, lịch hẹn) ② rút lại (lời nói, phát ngôn)',
    examples: [
      {
        jp: '① {仕事|しごと}が{忙|いそが}しくなり、{飛行機|ひこうき}の{予約|よやく}を{取|と}り{消|け}した。',
        vi: 'Vì công việc trở nên bận rộn nên tôi đã hủy vé máy bay đã đặt.',
      },
      {
        jp: '② 「ただ{今|いま}{申|もう}し{上|あ}げたことは{取|と}り{消|け}します」',
        vi: '«Tôi xin rút lại những lời vừa phát biểu.»',
      },
    ],
    synonyms: ['① ヲキャンセルする'],
    related: ['(名) ①② 取り消し（とりけし）'],
  },
  {
    number: 218,
    word: 'ヲ終える',
    reading: 'おえる',
    meaningVi: 'kết thúc, hoàn thành (công việc, khóa học, cuộc đời)',
    examples: [
      {
        jp: '{今日|きょう}は6{時|じ}までに{仕事|しごと}を{終|お}えて{退社|たいしゃ}するつもりだ。',
        vi: 'Hôm nay tôi dự định làm xong việc trước 6 giờ rồi tan làm.',
      },
      {
        jp: '{新入社員|しんにゅうしゃいん}たちは{研修|けんしゅう}を{終|お}えると、{各地|かくち}の{支店|してん}に{配属|はいぞく}された。',
        vi: 'Sau khi hoàn thành khóa đào tạo, các nhân viên mới được phân công về các chi nhánh ở nhiều nơi.',
      },
      {
        jp: '{祖父|そふ}は{家族|かぞく}に{見守|みまも}られて90{年|ねん}の{生涯|しょうがい}を{終|お}えた。',
        vi: 'Ông tôi đã khép lại cuộc đời 90 năm trong vòng tay dõi theo của gia đình.',
      },
    ],
    related: ['〈自・他〉終わる（おわる）'],
    antonyms: ['ヲ始める（はじめる）'],
  },
  {
    number: 219,
    word: 'ガ／ヲ呼びかける',
    reading: 'よびかける',
    meaningVi: '① gọi (ai đó) ② kêu gọi, vận động',
    examples: [
      {
        jp: '① {意識不明|いしきふめい}の{母|はは}に{呼|よ}びかけた。',
        vi: 'Tôi cất tiếng gọi người mẹ đang bất tỉnh.',
      },
      {
        jp: '② {仲間|なかま}に{呼|よ}びかけて、{寄付金|きふきん}を{集|あつ}めた。／{平和|へいわ}の{大切|たいせつ}さを{世界|せかい}に{呼|よ}びかけよう。',
        vi: 'Kêu gọi bạn bè để quyên góp tiền từ thiện. / Hãy kêu gọi thế giới về tầm quan trọng của hòa bình.',
      },
    ],
    related: ['(名) ①② 呼びかけ（よびかけ）'],
  },
  {
    number: 220,
    word: 'ヲ呼び出す',
    reading: 'よびだす',
    meaningVi: '① triệu tập, gọi lên ② gọi ra ngoài, nhắn ra gặp',
    examples: [
      {
        jp: '① {学費|がくひ}を{払|はら}っていなかったので、{事務局|じむきょく}に{呼|よ}び{出|だ}された。',
        vi: 'Vì chưa đóng học phí nên tôi bị văn phòng nhà trường gọi lên.',
      },
      {
        jp: '② {急|いそ}ぎの{用事|ようじ}だったので、{学校|がっこう}に{電話|でんわ}をして{子|こ}どもを{呼|よ}び{出|だ}してもらった。',
        vi: 'Vì có việc gấp nên tôi đã gọi điện đến trường nhờ gọi con ra nghe máy/gặp.',
      },
    ],
    related: ['(名) ①② 呼び出し（よびだし）(vd: 「お客様のお呼び出しを申し上げます」・学校から呼び出しを受けた)'],
  },
];
