import type { QuizUnit } from '../../types/content';

export const shinkanzenBunpouLesson08: QuizUnit = {
  id: 'shinkanzen-bunpou-lesson-08',
  bookId: 'shinkanzen-bunpou',
  kind: 'quiz',
  titleJp: '{第|だい}8{課|か} ～を{基準|きじゅん}にして — {練習|れんしゅう}',
  titleVi: 'Bài 8: Lấy ~ làm tiêu chuẩn / cơ sở (Bài tập thực hành)',
  subtitle: '22 câu luyện tập 5 mẫu ngữ pháp cốt lõi: ～をもとに（して）, ～に基づいて, ～に沿って, ～のもとで・～のもとに, ～向けに',
  sourcePages: 'Sách tr. 40–41 (PDF tr. 50–51) · Đáp án tr. 222',
  sections: [
    {
      id: 'skb-l08-s1',
      code: '1',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～をもとに（して）」 (Lấy ~ làm chất liệu/nguyên mẫu/cơ sở sáng tạo ra cái mới).',
      focusTag: '① ～をもとに（して）',
      questions: [
        {
          id: 'skb-l08-1-1',
          number: 1,
          prompt: 'あのアメリカ{映画|えいが}は(___)をもとにして{作|つく}られたものだそうだ。',
          translationVi: 'Nghe nói bộ phim Mỹ đó được làm dựa trên một câu chuyện có thật của Nhật Bản.',
          correctKey: 'a',
          grammarPoint: 'N（nguyên mẫu/chất liệu nội dung）＋をもとにして＋作る',
          explanationVi:
            '「～をもとにして」 đi với danh từ là **chất liệu nội dung, nguyên mẫu, trải nghiệm, câu chuyện có thật** (日本の実話) để sáng tạo tác phẩm. Không dùng cho công cụ kỹ thuật (コンピューター技術 — dùng を使って) hay con người thực hiện (有名な監督 — dùng によって).',
          options: [
            { key: 'a', text: '{日本|にほん}の{実話|じつわ}', noteVi: 'Đúng: Câu chuyện có thật là nguyên liệu cốt truyện để làm phim.' },
            { key: 'b', text: 'コンピューター{技術|ぎじゅつ}', noteVi: 'Sai: Đây là công cụ/phương tiện kỹ thuật, không phải nguyên mẫu.' },
            { key: 'c', text: '{有名|ゆうめい}な{監督|かんとく}', noteVi: 'Sai: Chỉ người thực hiện (đạo diễn), không phải chất liệu.' },
          ],
        },
        {
          id: 'skb-l08-1-2',
          number: 2,
          prompt: '(___)をもとにして(___)ができた。',
          translationVi: 'Hiragana và Katakana đã được hình thành dựa trên chữ Hán.',
          correctKey: 'c',
          grammarPoint: 'Không dùng ～をもとにして cho nguyên liệu vật lý trực tiếp',
          explanationVi:
            'Quy tắc quan trọng: 「～をもとにして」 dùng cho **cơ sở trừu tượng, ý tưởng, hệ thống văn tự** (漢字 → ひらがなとカタカナ), KHÔNG dùng cho nguyên liệu vật lý trực tiếp để chế biến/đan lát như thịt bò làm hamburg (a) hay len đan áo (b — những trường hợp đó dùng 「から」 hoặc 「で」).',
          options: [
            { key: 'a', text: '{牛肉|ぎゅうにく}／ハンバーグ', noteVi: 'Sai: Nguyên liệu vật lý trực tiếp (dùng で／から).' },
            { key: 'b', text: '{毛糸|けいと}／セーター', noteVi: 'Sai: Chất liệu vật lý trực tiếp (dùng で).' },
            { key: 'c', text: '{漢字|かんじ}／ひらがなとカタカナ', noteVi: 'Đúng: Lấy chữ Hán làm cơ sở hình thành hệ chữ mới.' },
          ],
        },
        {
          id: 'skb-l08-1-3',
          number: 3,
          prompt: '(___)をもとにロボットを{作|つく}る{計画|けいかく}を{立|た}てた。',
          translationVi: 'Tôi đã lập kế hoạch chế tạo robot dựa trên hình ảnh tưởng tượng trong đầu.',
          correctKey: 'c',
          grammarPoint: '頭の中にあるイメージをもとに (dựa trên ý tưởng/hình ảnh làm gốc)',
          explanationVi:
            '「頭の中にあるイメージ」 (hình ảnh/ý tưởng trong đầu) là cơ sở sáng tạo điển hình của 「をもとに」. 「実験」 (nếu có thì phải là 実験結果 — kết quả thí nghiệm) và 「山中先生の指導」 (sự hướng dẫn — phải dùng のもとで) đều không hợp.',
          options: [
            { key: 'a', text: '{実験|じっけん}', noteVi: 'Sai: Bản thân hành động thí nghiệm không phải nguyên mẫu (nếu là 実験の結果 thì mới hợp).' },
            { key: 'b', text: '{山中先生|やまなかせんせい}の{指導|しどう}', noteVi: 'Sai: Sự hướng dẫn đi với 「のもとで」.' },
            { key: 'c', text: '{頭|あたま}の{中|なか}にあるイメージ', noteVi: 'Đúng: Ý tưởng/hình ảnh trong đầu làm cơ sở lập kế hoạch.' },
          ],
        },
        {
          id: 'skb-l08-1-4',
          number: 4,
          prompt: 'この{町|まち}の{中学生|ちゅうがくせい}が{出|だ}したアイディアをもとに(___)。',
          translationVi: 'Dựa trên ý tưởng mà học sinh cấp 2 thị trấn này đưa ra, người ta đã thay đổi thiết kế quảng trường trước ga.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～をもとに phải là hành động có chủ ý (tạo ra, thay đổi, lập kế hoạch)',
          explanationVi:
            'Sau 「～をもとに」 phải là **động từ biểu thị hành động có chủ đích** tạo dựng hoặc thay đổi cái gì đó (駅前広場のデザインを変えた). Câu b và c chỉ là tự động từ mô tả kết quả tự nhiên (きれいになった, 多くなった), không khớp với sắc thái sáng tạo có chủ ý.',
          options: [
            { key: 'a', text: '{駅前広場|えきまえひろば}のデザインを{変|か}えた', noteVi: 'Đúng: Hành động có chủ đích thay đổi thiết kế dựa trên ý tưởng.' },
            { key: 'b', text: '{駅前広場|えきまえひろば}がきれいになった', noteVi: 'Sai: Tự động từ chỉ trạng thái kết quả.' },
            { key: 'c', text: '{駅前|えきまえ}からのバスの{本数|ほんすう}が{多|おお}くなった', noteVi: 'Sai: Tự động từ chỉ sự biến đổi số lượng.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l08-s2',
      code: '2',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に基づいて」 (Dựa trên căn cứ khách quan: dữ liệu, điều tra, luật lệ, nguyên tắc...).',
      focusTag: '② ～に基づいて',
      questions: [
        {
          id: 'skb-l08-2-1',
          number: 1,
          prompt: '(___)に{基|もと}づいて{市役所|しやくしょ}を{建|た}て{直|なお}す{計画|けいかく}が{立|た}てられた。',
          translationVi: 'Kế hoạch xây dựng lại tòa thị chính đã được lập ra dựa trên kết quả khảo sát.',
          correctKey: 'a',
          grammarPoint: 'N（dữ liệu, kết quả khảo sát, quy định, sự thật）＋に基づいて',
          explanationVi:
            'Trước 「に基づいて」 phải là **căn cứ, dữ liệu, tiêu chuẩn hoặc quy tắc** (アンケート結果 — kết quả khảo sát). Không dùng với con người (市民たち) hay tiền bạc/nguồn vốn (税金 — dùng を使って).',
          options: [
            { key: 'a', text: 'アンケート{結果|けっか}', noteVi: 'Đúng: Dữ liệu khảo sát là căn cứ khách quan để lập kế hoạch.' },
            { key: 'b', text: '{市民|しみん}たち', noteVi: 'Sai: Con người không đứng trước 「に基づいて」.' },
            { key: 'c', text: '{税金|ぜいきん}', noteVi: 'Sai: Tiền bạc/ngân sách là phương tiện tài chính, không phải căn cứ.' },
          ],
        },
        {
          id: 'skb-l08-2-2',
          number: 2,
          prompt: 'わたしはこの{会社|かいしゃ}の(___)に{基|もと}づいたやり{方|かた}を{守|まも}っていきたいと{思|おも}っている。',
          translationVi: 'Tôi muốn tiếp tục giữ vững cách làm việc dựa trên tinh thần doanh nghiệp của công ty này.',
          correctKey: 'a',
          grammarPoint: 'N（triết lý, tinh thần, nguyên tắc）＋に基づいた＋N',
          explanationVi:
            '「企業精神」 (tinh thần/triết lý doanh nghiệp) là nguyên tắc cốt lõi để làm căn cứ cho cách làm việc. 「社長」 (người) và 「資金」 (vốn) không thể đi với 「に基づいた」.',
          options: [
            { key: 'a', text: '{企業精神|きぎょうせいしん}', noteVi: 'Đúng: Nguyên tắc/triết lý làm nền tảng.' },
            { key: 'b', text: '{社長|しゃちょう}', noteVi: 'Sai: Con người không đi với 「に基づいて」.' },
            { key: 'c', text: '{資金|しきん}', noteVi: 'Sai: Nguồn tiền không phải căn cứ/nguyên tắc.' },
          ],
        },
        {
          id: 'skb-l08-2-3',
          number: 3,
          prompt: '{試験|しけん}の{成績|せいせき}と{面接|めんせつ}の{結果|けっか}に{基|もと}づいて(___)。',
          translationVi: 'Chúng tôi sẽ quyết định đỗ hay trượt dựa trên thành tích bài thi và kết quả phỏng vấn.',
          correctKey: 'c',
          grammarPoint: 'Vế sau của ～に基づいて là hành động đánh giá, quyết định, thực hiện có chủ ý',
          explanationVi:
            'Sau 「～に基づいて」 phải là **động từ hành động có chủ ý** (như 合格か不合格かを決めます — quyết định đỗ/trượt). Câu a (là đỗ) và câu b (khó đỗ) chỉ là câu phán đoán/trạng thái chứ không phải hành động thực hiện dựa trên căn cứ.',
          options: [
            { key: 'a', text: '{合格|ごうかく}でした', noteVi: 'Sai: Câu danh từ báo kết quả, không phải động từ hành động.' },
            { key: 'b', text: '{合格|ごうかく}は{難|むずか}しいです', noteVi: 'Sai: Câu tính từ nhận định.' },
            { key: 'c', text: '{合格|ごうかく}か{不合格|ふごうかく}かを{決|き}めます', noteVi: 'Đúng: Động từ hành động quyết định dựa trên căn cứ khách quan.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l08-s3',
      code: '3',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～に沿って」 (Theo đúng kế hoạch, chương trình, hướng dẫn, nguyện vọng...).',
      focusTag: '③ ～に沿って',
      questions: [
        {
          id: 'skb-l08-3-1',
          number: 1,
          prompt: '{本日|ほんじつ}の{運動会|うんどうかい}は(___)に{沿|そ}って{順番|じゅんばん}に{進|すす}めていきます。',
          translationVi: 'Hội thao hôm nay sẽ được tiến hành lần lượt theo đúng chương trình.',
          correctKey: 'a',
          grammarPoint: 'N（chương trình, kế hoạch, chính sách, quy trình）＋に沿って',
          explanationVi:
            'Trước 「に沿って」 phải là **kế hoạch, chương trình, quy trình, phương châm hoặc nguyện vọng** (プログラム — chương trình). 「いつもの年」 (mọi năm — dùng のように/どおりに) và 「学年」 (khối lớp — dùng ごとに/順に) không đi với 「に沿って」.',
          options: [
            { key: 'a', text: 'プログラム', noteVi: 'Đúng: Tiến hành theo đúng lịch trình/chương trình đã định.' },
            { key: 'b', text: 'いつもの{年|とし}', noteVi: 'Sai: Không phải kế hoạch hay hướng dẫn.' },
            { key: 'c', text: '{学年|がくねん}', noteVi: 'Sai: Thứ tự khối lớp không đi với 「に沿って」.' },
          ],
        },
        {
          id: 'skb-l08-3-2',
          number: 2,
          prompt: '{新人|しんじん}の{店員|てんいん}たちはマニュアルに(___)やり{方|かた}でお{客様|きゃくさま}に{応対|おうたい}している。',
          translationVi: 'Các nhân viên mới đang tiếp đón khách hàng theo cách làm tuân theo sổ tay hướng dẫn.',
          correctKey: 'b',
          grammarPoint: 'N＋に沿った＋N (dạng bổ nghĩa danh từ)',
          explanationVi:
            'Khi bổ nghĩa trực tiếp cho danh từ 「やり方」, 「に沿って」 phải chuyển sang dạng định ngữ 「に沿った」. Không dùng 「に沿って」 trực tiếp hay 「に沿っての」 ở vị trí này (「に沿っての」 là sai ngữ pháp chuẩn của sách).',
          options: [
            { key: 'a', text: '{沿|そ}って', noteVi: 'Sai kết nối: Không bổ nghĩa trực tiếp cho danh từ 「やり方」.' },
            { key: 'b', text: '{沿|そ}った', noteVi: 'Đúng: Dạng định ngữ 「マニュアルに沿ったやり方」.' },
            { key: 'c', text: '{沿|そ}っての', noteVi: 'Sai dạng: Cách bổ nghĩa chuẩn là 「に沿った＋N」.' },
          ],
        },
        {
          id: 'skb-l08-3-3',
          number: 3,
          prompt: 'この{幼稚園|ようちえん}では{親|おや}たちの{希望|きぼう}に{沿|そ}って(___)。',
          translationVi: 'Ở trường mẫu giáo này, nhà trường quyết định các sự kiện trong năm theo nguyện vọng của các bậc phụ huynh.',
          correctKey: 'b',
          grammarPoint: '親たちの希望に沿って＋hành động triển khai kế hoạch/sự kiện',
          explanationVi:
            '「希望に沿って」 (theo đúng nguyện vọng) đi với động từ hành động xây dựng/quyết định một kế hoạch hay quy chuẩn phù hợp với nguyện vọng đó: 「年間の行事を決めている」. Câu a (được phép mang đồ chơi) không tự nhiên với 「に沿って」, câu c (sáng nay mở cổng lúc 8h) chỉ là việc nhất thời đơn lẻ.',
          options: [
            { key: 'a', text: '{自分|じぶん}のおもちゃを{持|も}っていってもいい', noteVi: 'Sai: Không phải hành động triển khai kế hoạch/chính sách của nhà trường.' },
            { key: 'b', text: '{年間|ねんかん}の{行事|ぎょうじ}を{決|き}めている', noteVi: 'Đúng: Quyết định kế hoạch sự kiện phù hợp với nguyện vọng phụ huynh.' },
            { key: 'c', text: '{今朝|けさ}は8{時|じ}に{門|もん}を{開|あ}けた', noteVi: 'Sai: Sự việc nhất thời đơn lẻ, lệch mạch chủ đề 「この幼稚園では」.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l08-s4',
      code: '4',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～のもとで・～のもとに」 (Dưới sự quản lý, hướng dẫn, bảo trợ, ảnh hưởng của ~).',
      focusTag: '④ ～のもとで・～のもとに',
      questions: [
        {
          id: 'skb-l08-4-1',
          number: 1,
          prompt: 'わたしは{今|いま}、(___)のもとで{楽|たの}しく{生活|せいかつ}しています。',
          translationVi: 'Hiện tại tôi đang sống rất vui vẻ dưới sự chăm sóc/dạy dỗ của người mẹ mới.',
          correctKey: 'c',
          grammarPoint: 'N（người có vai trò nuôi dưỡng, quản lý, chỉ đạo）＋のもとで',
          explanationVi:
            'Trước 「のもとで」 phải là **người ở vị thế bảo hộ, quản lý, dẫn dắt** (như 親, 先生, 新しい母). Không thể nói sống dưới sự quản lý/ảnh hưởng của 「小学生の孫」 (cháu nhỏ học tiểu học) hay 「ペット」 (thú cưng).',
          options: [
            { key: 'a', text: '{小学生|しょうがくせい}の{孫|まご}', noteVi: 'Sai: Cháu nhỏ không ở vị thế quản lý hay bảo hộ.' },
            { key: 'b', text: 'ペット', noteVi: 'Sai: Thú cưng không thể đứng trước 「のもとで」.' },
            { key: 'c', text: '{新|あたら}しい{母|はは}', noteVi: 'Đúng: Người mẹ ở vị thế chăm sóc, nuôi dưỡng.' },
          ],
        },
        {
          id: 'skb-l08-4-2',
          number: 2,
          prompt: '{公園|こうえん}は(___)のもとに、{環境|かんきょう}が{守|まも}られている。',
          translationVi: 'Môi trường của công viên được bảo vệ dưới sự bảo hộ của nhà nước.',
          correctKey: 'a',
          grammarPoint: 'N（điều kiện, sự bảo hộ, pháp luật）＋のもとに',
          explanationVi:
            '「国の保護のもとに」 (dưới sự bảo hộ của quốc gia) là cách dùng chuẩn mực cho điều kiện/cơ chế bảo vệ. 「観光客」 và 「村の人々」 không phù hợp làm danh từ chỉ cơ chế/quyền lực bảo trợ trước 「のもとに」.',
          options: [
            { key: 'a', text: '{国|くに}の{保護|ほご}', noteVi: 'Đúng: Cơ chế/sự bảo hộ của nhà nước.' },
            { key: 'b', text: '{観光客|かんこうきゃく}', noteVi: 'Sai: Du khách không phải bên bảo hộ hay quản lý công viên.' },
            { key: 'c', text: '{村|むら}の{人々|ひとびと}', noteVi: 'Sai: Nếu dùng thì phải là 「村の人々の協力のもとに」 chứ không dùng trực tiếp.' },
          ],
        },
        {
          id: 'skb-l08-4-3',
          number: 3,
          prompt: '{弟|おとうと}はある{有名|ゆうめい}な{音楽家|おんがくか}のもとで(___)。',
          translationVi: 'Em trai tôi đang học piano dưới sự chỉ dạy của một nhạc sĩ nổi tiếng.',
          correctKey: 'a',
          grammarPoint: 'Vế sau của ～のもとで là hành động liên tục/chủ động chịu ảnh hưởng',
          explanationVi:
            'Sau 「～のもとで」 thường là **động từ biểu thị hành động/quá trình diễn ra trong môi trường đó** (ピアノを習っている — đang theo học piano). Câu b (giỏi lên) và câu c (trở nên thích) là kết quả biến đổi tự nhiên, không phù hợp bằng động từ hành động 「習っている」.',
          options: [
            { key: 'a', text: 'ピアノを{習|なら}っている', noteVi: 'Đúng: Hành động theo học dưới sự dẫn dắt của thầy.' },
            { key: 'b', text: 'ピアノが{上手|じょうず}になった', noteVi: 'Sai: Biến đổi kết quả tự nhiên, không hợp bằng hành động.' },
            { key: 'c', text: 'ピアノが{好|す}きになった', noteVi: 'Sai: Thay đổi cảm xúc, không phải hành động dưới sự chỉ dạy.' },
          ],
        },
        {
          id: 'skb-l08-4-4',
          number: 4,
          prompt: 'わたしたちのチームは{新|あたら}しいコーチの{指導|しどう}のもとで(___)。',
          translationVi: 'Đội của chúng tôi đang cố gắng mỗi ngày dưới sự hướng dẫn của huấn luyện viên mới.',
          correctKey: 'b',
          grammarPoint: '指導のもとで＋động từ hành động có chủ ý (毎日頑張っている)',
          explanationVi:
            'Tương tự câu 3, vế sau của 「指導のもとで」 cần động từ hành động có chủ ý đang diễn ra dưới sự dẫn dắt đó: 「毎日頑張っている」. Câu a (có thực lực) là kết quả, câu c (yên tâm) là trạng thái tâm lý.',
          options: [
            { key: 'a', text: '{実力|じつりょく}がついた', noteVi: 'Sai: Chỉ kết quả đạt được, không phải hành động dưới sự chỉ đạo.' },
            { key: 'b', text: '{毎日頑張|まいにちがんば}っている', noteVi: 'Đúng: Hành động nỗ lực luyện tập dưới sự hướng dẫn.' },
            { key: 'c', text: '{安心|あんしん}している', noteVi: 'Sai: Trạng thái tâm lý, không phải hành động.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l08-s5',
      code: '5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Luyện tập mẫu 「～向けに」 (Dành riêng cho đối tượng khách hàng/người dùng ~).',
      focusTag: '⑤ ～向けに',
      questions: [
        {
          id: 'skb-l08-5-1',
          number: 1,
          prompt: 'この{部屋|へや}は(___){向|む}けに{作|つく}られている。',
          translationVi: 'Căn phòng này được thiết kế dành riêng cho người cao tuổi.',
          correctKey: 'b',
          grammarPoint: 'N（nhóm đối tượng người dùng chung）＋向けに',
          explanationVi:
            'Trước 「向けに」 là **nhóm đối tượng người/khách hàng nói chung** (高齢者 — người cao tuổi). Không dùng cho 1 cá nhân cụ thể như 「わたし」 (khi đó dùng わたしのために), cũng không dùng cho phương hướng 「南」 (khi đó dùng 南向きに).',
          options: [
            { key: 'a', text: 'わたし', noteVi: 'Sai: Cá nhân đơn lẻ không dùng 「向けに」.' },
            { key: 'b', text: '{高齢者|こうれいしゃ}', noteVi: 'Đúng: Nhóm đối tượng mục tiêu (người cao tuổi).' },
            { key: 'c', text: '{南|みなみ}', noteVi: 'Sai: Phương hướng phải dùng 「南向き」 chứ không phải 「向けに」.' },
          ],
        },
        {
          id: 'skb-l08-5-2',
          number: 2,
          prompt: '(___){向|む}けに{書|か}いてある{着物|きもの}の{着方|きかた}の{説明書|せつめいしょ}が{欲|ほ}しい。',
          translationVi: 'Tôi muốn một cuốn hướng dẫn cách mặc kimono được viết dành cho người mới bắt đầu.',
          correctKey: 'a',
          grammarPoint: '初めての人向けに (nhóm đối tượng người đọc/người dùng)',
          explanationVi:
            'Đối tượng của sách hướng dẫn phải là con người/nhóm người: 「初めての人」 (người lần đầu mặc). 「着物教室の使用」 là mục đích sử dụng, còn 「外国」 là địa điểm chứ không phải nhóm người.',
          options: [
            { key: 'a', text: '{初|はじ}めての{人|ひと}', noteVi: 'Đúng: Nhóm đối tượng người mới bắt đầu.' },
            { key: 'b', text: '{着物教室|きものきょうしつ}の{使用|しよう}', noteVi: 'Sai: Không phải nhóm đối tượng người.' },
            { key: 'c', text: '{外国|がいこく}', noteVi: 'Sai: Chỉ địa điểm, không phải đối tượng người (phải là 外国人).' },
          ],
        },
        {
          id: 'skb-l08-5-3',
          number: 3,
          prompt: 'このお{土産|みやげ}は{外国人観光客|がいこくじんかんこうきゃく}{向|む}けに(___)ね。',
          translationVi: 'Món quà lưu niệm này được làm ra dành riêng cho khách du lịch nước ngoài nhỉ.',
          correctKey: 'c',
          grammarPoint: '～向けに＋động từ chế tạo/thiết kế/bán (作られた・書かれた・売られている)',
          explanationVi:
            'Sau 「～向けに」 phải là **động từ thể hiện ý đồ tạo ra, thiết kế, phát hành cho đối tượng đó** (作られたものです). Không đi với tính từ/trạng thái đánh giá tự phát như 「人気があります」 hay 「おもしろいです」 (những câu đó dùng 「に人気がある」).',
          options: [
            { key: 'a', text: '{人気|にんき}があります', noteVi: 'Sai: Không đi với trạng thái được yêu thích.' },
            { key: 'b', text: 'おもしろいです', noteVi: 'Sai: Tính từ mô tả cảm nhận.' },
            { key: 'c', text: '{作|つく}られたものです', noteVi: 'Đúng: Động từ chế tạo có chủ đích hướng tới đối tượng mục tiêu.' },
          ],
        },
      ],
    },
    {
      id: 'skb-l08-s6',
      code: '1~5',
      instructionJp: '(___)に{入|い}れるのに{最|もっと}もよいものを、a・b・cから{選|えら}びなさい。',
      instructionVi: 'Bài tập tổng hợp phân biệt cả 5 mẫu ngữ pháp của Bài 8.',
      focusTag: 'Tổng hợp phân biệt 1~5',
      questions: [
        {
          id: 'skb-l08-6-1',
          number: 1,
          prompt: '{合宿中|がっしゅくちゅう}は、{決|き}められたスケジュール(___){行動|こうどう}しなければならなかった。',
          translationVi: 'Trong thời gian trại huấn luyện, chúng tôi đã phải hành động theo đúng lịch trình đã được định sẵn.',
          correctKey: 'c',
          grammarPoint: 'スケジュールに沿って行動する',
          explanationVi:
            'Hành động tuân theo đúng một lịch trình/kế hoạch đã định sẵn (決められたスケジュール) → chọn 「に沿って」.',
          options: [
            { key: 'a', text: 'をもとにして', noteVi: 'Sai: Mang nghĩa lấy làm nguyên liệu sáng tạo cái mới.' },
            { key: 'b', text: '{向|む}けに', noteVi: 'Sai: Mang nghĩa dành cho nhóm đối tượng.' },
            { key: 'c', text: 'に{沿|そ}って', noteVi: 'Đúng: Tuân theo đúng lịch trình đã định.' },
          ],
        },
        {
          id: 'skb-l08-6-2',
          number: 2,
          prompt: 'この{流行歌|りゅうこうか}は{古|ふる}い{民謡|みんよう}(___){作|つく}られている。',
          translationVi: 'Bài hát thịnh hành này được sáng tác dựa trên một bài dân ca cổ.',
          correctKey: 'a',
          grammarPoint: '古い民謡をもとにして作られている',
          explanationVi:
            'Lấy một bài dân ca cổ làm nguyên mẫu/chất liệu để sáng tác bài hát mới → chọn 「をもとにして」.',
          options: [
            { key: 'a', text: 'をもとにして', noteVi: 'Đúng: Lấy nguyên mẫu cũ để sáng tạo tác phẩm mới.' },
            { key: 'b', text: 'のもとで', noteVi: 'Sai: Mang nghĩa dưới sự chỉ đạo/điều kiện.' },
            { key: 'c', text: '{向|む}けに', noteVi: 'Sai: Mang nghĩa dành cho đối tượng nào đó.' },
          ],
        },
        {
          id: 'skb-l08-6-3',
          number: 3,
          prompt: '{歴史的事実|れきしてきじじつ}(___){書|か}かれた{小説|しょうせつ}はとてもおもしろい。',
          translationVi: 'Những cuốn tiểu thuyết được viết dựa trên sự thật lịch sử thì rất thú vị.',
          correctKey: 'b',
          grammarPoint: '歴史的事実に基づいて書かれた',
          explanationVi:
            'Viết tiểu thuyết dựa trên **căn cứ sự thật lịch sử** (歴史的事実) → chuẩn cụm 「に基づいて」. 「について」 là viết "về" chủ đề đó (thường dùng cho sách nghiên cứu/báo cáo hơn là tiểu thuyết lấy làm căn cứ), còn 「のもとで」 sai nghĩa.',
          options: [
            { key: 'a', text: 'について', noteVi: 'Không sát nghĩa bằng b: Tiểu thuyết viết dựa trên căn cứ lịch sử dùng 「に基づいて」.' },
            { key: 'b', text: 'に{基|もと}づいて', noteVi: 'Đúng: Dựa trên căn cứ là sự thật lịch sử.' },
            { key: 'c', text: 'のもとで', noteVi: 'Sai nghĩa: Không phải dưới sự quản lý/hướng dẫn.' },
          ],
        },
        {
          id: 'skb-l08-6-4',
          number: 4,
          prompt: 'このパソコン{入門|にゅうもん}コースは{中高年|ちゅうこうねん}(___){開|ひら}かれるものです。',
          translationVi: 'Khóa học nhập môn máy tính này được mở ra dành cho lứa tuổi trung niên và cao tuổi.',
          correctKey: 'c',
          grammarPoint: '中高年向けに開かれる (khóa học dành cho nhóm đối tượng)',
          explanationVi:
            'Khóa học được thiết kế và mở ra nhằm phục vụ nhóm đối tượng 「中高年」 (người trung cao niên) → chọn 「向けに」.',
          options: [
            { key: 'a', text: 'に{沿|そ}って', noteVi: 'Sai: Không đi với nhóm đối tượng người.' },
            { key: 'b', text: 'をもとにして', noteVi: 'Sai: Không phải lấy làm chất liệu sáng tạo.' },
            { key: 'c', text: '{向|む}けに', noteVi: 'Đúng: Mở khóa học dành riêng cho nhóm đối tượng trung cao niên.' },
          ],
        },
        {
          id: 'skb-l08-6-5',
          number: 5,
          prompt: 'すべての{国民|こくみん}は、{日本国憲法|にほんこくけんぽう}(___){平等|びょうどう}である。',
          translationVi: 'Mọi công dân đều bình đẳng dưới Hiến pháp Nhật Bản.',
          correctKey: 'a',
          grammarPoint: '法・憲法のもとに平等である (cụm cố định: dưới sự quy định của pháp luật)',
          explanationVi:
            '「法律／憲法のもとに平等である」 (bình đẳng dưới pháp luật/hiến pháp) là cách diễn đạt cố định cực kỳ quen thuộc của 「のもとに」 (trong khuôn khổ/điều kiện quy định bởi luật pháp).',
          options: [
            { key: 'a', text: 'のもとに', noteVi: 'Đúng: Trong khuôn khổ/dưới sự chi phối của Hiến pháp.' },
            { key: 'b', text: 'に{沿|そ}って', noteVi: 'Sai: Không đi với tính từ trạng thái 「平等である」.' },
            { key: 'c', text: 'をもとにして', noteVi: 'Sai: Không phải sáng tạo ra cái mới.' },
          ],
        },
      ],
    },
  ],
};
