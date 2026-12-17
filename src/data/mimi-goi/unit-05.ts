import type { QuizUnit } from '../../types/content';
import { mimiVocabU05 } from './vocab/vocab-u05';

export const mimiGoiUnit05: QuizUnit = {
  id: 'mimi-goi-unit-05',
  bookId: 'mimi-goi',
  kind: 'quiz',
  titleJp: 'Unit 05 カタカナ A — {練習問題|れんしゅうもんだい} I',
  titleVi: 'Unit 05: Từ ngoại lai Katakana A (Từ 461 ~ 510) — Bài tập luyện tập I',
  subtitle: '52 câu luyện tập Katakana N2 (Trợ từ, Động từ する, Từ ghép, Đồng nghĩa Hán-Nhật, Collocation, Điền từ)',
  sourcePages: 'Sách tr. 106–107 (PDF tr. 107–108) · Đáp án tr. 278–279 (解答 6–7)',
  vocabEntries: mimiVocabU05,
  sections: [
    {
      id: 'mimi-u05-s1',
      code: 'I',
      instructionJp: '(___)に{入|い}る{助詞|じょし}として{最|もっと}もよいものを、a・b・c・dから{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn trợ từ phù hợp nhất để điền vào chỗ trống.',
      focusTag: 'Trợ từ đi với từ Katakana (助詞)',
      questions: [
        {
          id: 'mimi-u05-1-1',
          number: 1,
          prompt: '{試験|しけん}(___)パスした。',
          translationVi: 'Tôi đã vượt qua (đỗ) kỳ thi.',
          correctKey: 'b',
          grammarPoint: '試験にパスする: đỗ kỳ thi (= 試験に合格する)',
          explanationVi:
            '「パスする」 (vượt qua, đỗ) khi dùng với nghĩa đỗ kỳ thi/vòng tuyển chọn đi với trợ từ 「に」 giống như 「試験に合格する」.',
          options: [
            { key: 'a', text: 'が', meaningVi: 'trợ từ が', noteVi: 'Không dùng 試験がパスした.' },
            {
              key: 'b',
              text: 'に',
              meaningVi: 'trợ từ に',
              noteVi: 'Đúng: 試験にパスする = đỗ kỳ thi (tương đương 試験に合格する).',
            },
            { key: 'c', text: 'で', meaningVi: 'trợ từ で', noteVi: 'Không dùng で trước パスする.' },
            { key: 'd', text: 'から', meaningVi: 'trợ từ から', noteVi: 'Sai trợ từ.' },
          ],
        },
        {
          id: 'mimi-u05-1-2',
          number: 2,
          prompt: 'お{客様|きゃくさま}(___)サービスする。',
          translationVi: 'Phục vụ (hoặc tặng thêm/giảm giá cho) khách hàng.',
          correctKey: 'b',
          grammarPoint: '〜にサービスする: phục vụ / tặng thêm cho ~',
          explanationVi:
            'Đối tượng nhận dịch vụ hoặc ưu đãi (お客様) được đánh dấu bằng trợ từ 「に」 → 「お客様にサービスする」.',
          options: [
            { key: 'a', text: 'を', meaningVi: 'trợ từ を', noteVi: 'を đi với thứ được tặng thêm (コーヒーをサービスする), còn người nhận phải dùng に.' },
            {
              key: 'b',
              text: 'に',
              meaningVi: 'trợ từ に',
              noteVi: 'Đúng: お客様にサービスする = phục vụ / ưu đãi cho khách hàng.',
            },
            { key: 'c', text: 'が', meaningVi: 'trợ từ が', noteVi: 'が sẽ biến khách hàng thành chủ ngữ làm dịch vụ.' },
            { key: 'd', text: 'で', meaningVi: 'trợ từ で', noteVi: 'Không dùng お客様でサービスする.' },
          ],
        },
        {
          id: 'mimi-u05-1-3',
          number: 3,
          prompt: '{父|ちち}はアルコール(___){弱|よわ}い。',
          translationVi: 'Bố tôi uống rượu bia kém (yếu với đồ uống có cồn).',
          correctKey: 'a',
          grammarPoint: '〜に弱い／強い: yếu / khỏe (chịu kém / chịu giỏi) với ~',
          explanationVi:
            'Cấu trúc cố định 「〜に弱い」 (kém chịu đựng / yếu về ~) và 「〜に強い」 (giỏi / chịu tốt về ~) luôn dùng trợ từ 「に」.',
          options: [
            {
              key: 'a',
              text: 'に',
              meaningVi: 'trợ từ に',
              noteVi: 'Đúng: アルコールに弱い = tửu lượng kém, yếu với đồ có cồn.',
            },
            { key: 'b', text: 'が', meaningVi: 'trợ từ が', noteVi: 'Không dùng アルコールが弱い (nếu nói nồng độ cồn yếu thì chủ ngữ là đồ uống, không phải 父).' },
            { key: 'c', text: 'を', meaningVi: 'trợ từ を', noteVi: '弱い là tính từ, không đi với を.' },
            { key: 'd', text: 'で', meaningVi: 'trợ từ で', noteVi: 'Sai trợ từ.' },
          ],
        },
        {
          id: 'mimi-u05-1-4',
          number: 4,
          prompt: '{大事|だいじ}な{部分|ぶぶん}(___)マークをした。',
          translationVi: 'Tôi đã đánh dấu vào phần quan trọng.',
          correctKey: 'c',
          grammarPoint: '〜にマークをする: đánh dấu vào ~',
          explanationVi:
            'Khi chỉ vị trí/chỗ được đánh dấu (大事な部分), ta dùng trợ từ 「に」 → 「大事な部分にマークをする」.',
          options: [
            { key: 'a', text: 'を', meaningVi: 'trợ từ を', noteVi: 'Câu đã có tân ngữ マークを nên chỗ đánh dấu phải dùng に.' },
            { key: 'b', text: 'が', meaningVi: 'trợ từ が', noteVi: 'Không dùng 大事な部分がマークをした.' },
            {
              key: 'c',
              text: 'に',
              meaningVi: 'trợ từ に',
              noteVi: 'Đúng: 大事な部分にマークをした = đã đánh dấu vào phần quan trọng.',
            },
            { key: 'd', text: 'へ', meaningVi: 'trợ từ へ', noteVi: 'へ chỉ phương hướng di chuyển, không dùng với マークをする.' },
          ],
        },
        {
          id: 'mimi-u05-1-5',
          number: 5,
          prompt: '{申|もう}し{込|こ}みが{定員|ていいん}(___)オーバーした。',
          translationVi: 'Số lượng đăng ký đã vượt quá chỉ tiêu (số người quy định).',
          correctKey: 'd',
          grammarPoint: '〜をオーバーする: vượt quá mức ~ (= 〜を超える)',
          explanationVi:
            '「オーバーする」 (vượt quá giới hạn) đi với trợ từ 「を」 giống như 「定員を超える（こえる）」.',
          options: [
            { key: 'a', text: 'に', meaningVi: 'trợ từ に', noteVi: 'Không dùng 定員にオーバーした.' },
            { key: 'b', text: 'が', meaningVi: 'trợ từ が', noteVi: '申し込みが đã là chủ ngữ; mức giới hạn bị vượt qua phải đi với を.' },
            { key: 'c', text: 'で', meaningVi: 'trợ từ で', noteVi: 'Sai trợ từ.' },
            {
              key: 'd',
              text: 'を',
              meaningVi: 'trợ từ を',
              noteVi: 'Đúng: 定員をオーバーする = vượt quá số lượng quy định.',
            },
          ],
        },
        {
          id: 'mimi-u05-1-6',
          number: 6,
          prompt: '{女子|じょし}(___){男子|だんし}がペアになって{踊|おど}った。',
          translationVi: 'Nữ và nam ghép thành từng cặp để khiêu vũ.',
          correctKey: 'a',
          grammarPoint: 'AとBがペアになる: A và B ghép đôi với nhau',
          explanationVi:
            'Trợ từ 「と」 dùng để liệt kê hai đối tượng cùng kết hợp thành cặp đôi (女子と男子がペアになる).',
          options: [
            {
              key: 'a',
              text: 'と',
              meaningVi: 'và / cùng với',
              noteVi: 'Đúng: 女子と男子がペアになって = nữ và nam ghép cặp với nhau.',
            },
            { key: 'b', text: 'に', meaningVi: 'trợ từ に', noteVi: 'Không dùng 女子に男子がペアになる.' },
            { key: 'c', text: 'を', meaningVi: 'trợ từ を', noteVi: 'Sai ngữ pháp.' },
            { key: 'd', text: 'で', meaningVi: 'trợ từ で', noteVi: 'Không nối hai danh từ ngang hàng bằng で.' },
          ],
        },
        {
          id: 'mimi-u05-1-7',
          number: 7,
          prompt: 'AチームがBチーム(___)5{点|てん}リードしている。',
          translationVi: 'Đội A đang dẫn trước đội B 5 điểm.',
          correctKey: 'c',
          grammarPoint: 'Bを〜点リードする: dẫn trước đội B ~ điểm',
          explanationVi:
            'Trong thể thao/thi đấu, động từ 「リードする」 (dẫn trước, dẫn đầu) lấy đối thủ bị dẫn trước làm tân ngữ trực tiếp với 「を」 → 「Bチームを5点リードしている」.',
          options: [
            { key: 'a', text: 'に', meaningVi: 'trợ từ に', noteVi: 'Aにリードされる (bị A dẫn trước) thì dùng に, còn chủ động dẫn trước ai phải dùng を.' },
            { key: 'b', text: 'から', meaningVi: 'trợ từ から', noteVi: 'Không dùng Bチームからリードする.' },
            {
              key: 'c',
              text: 'を',
              meaningVi: 'trợ từ を',
              noteVi: 'Đúng: Bチームを5点リードしている = đang dẫn trước đội B 5 điểm.',
            },
            { key: 'd', text: 'で', meaningVi: 'trợ từ で', noteVi: 'Sai trợ từ.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u05-s2',
      code: 'II',
      instructionJp: '「する」が{付|つ}く{言葉|ことば}（◯）か、{付|つ}かない{言葉|ことば}（×）かを{選|えら}びなさい。',
      instructionVi: 'Xác định từng từ Katakana có thể kết hợp với 「する」 thành động từ hay không (◯: Có thể dùng với する / ×: Không dùng với する).',
      focusTag: 'Danh động từ Katakana (〜する)',
      questions: [
        {
          id: 'mimi-u05-2-1',
          number: 1,
          prompt: '「ゴール」は「〜する」の{形|かたち}で{使|つか}えますか？',
          translationVi: 'Từ 「ゴール」 (đích đến / ghi bàn) có dùng ở dạng 「ゴールする」 được không?',
          correctKey: 'a',
          grammarPoint: 'ゴールする: về đích / ghi bàn',
          explanationVi:
            '「ゴールする」 dùng rất phổ biến với nghĩa "về đích" (trong chạy đua, marathon) hoặc "ghi bàn" (trong bóng đá).',
          options: [
            {
              key: 'a',
              text: '◯（ゴールする：{使|つか}える）',
              meaningVi: 'Dùng được với する',
              noteVi: 'Đúng: ゴールする = về đích / ghi bàn (ví dụ: 1位でゴールした).',
            },
            { key: 'b', text: '×（{使|つか}えない）', meaningVi: 'Không dùng với する', noteVi: 'Sai — ゴール có thể gắn する.' },
          ],
        },
        {
          id: 'mimi-u05-2-2',
          number: 2,
          prompt: '「モデル」は「〜する」の{形|かたち}で{使|つか}えますか？',
          translationVi: 'Từ 「モデル」 (người mẫu / mô hình) có dùng ở dạng 「モデルする」 được không?',
          correctKey: 'b',
          grammarPoint: 'モデル (danh từ thuần): không ghép thành モデルする',
          explanationVi:
            '「モデル」 là danh từ chỉ người mẫu hoặc hình mẫu (nói 「モデルをする」「モデルになる」), KHÔNG ghép trực tiếp thành động từ 「モデルする」.',
          options: [
            { key: 'a', text: '◯（モデルする：{使|つか}える）', meaningVi: 'Dùng được với する', noteVi: 'Sai — phải nói モデルをする (làm người mẫu), không nói モデルする.' },
            {
              key: 'b',
              text: '×（{使|つか}えない）',
              meaningVi: 'Không dùng với する',
              noteVi: 'Đúng: モデル chỉ là danh từ, không có động từ モデルする.',
            },
          ],
        },
        {
          id: 'mimi-u05-2-3',
          number: 3,
          prompt: '「モニター」は「〜する」の{形|かたち}で{使|つか}えますか？',
          translationVi: 'Từ 「モニター」 (màn hình / người dùng thử / giám sát) có dùng ở dạng 「モニターする」 được không?',
          correctKey: 'a',
          grammarPoint: 'モニターする: giám sát, theo dõi, kiểm tra',
          explanationVi:
            'Ngoài nghĩa danh từ (màn hình, người dùng thử sản phẩm), 「モニターする」 còn là động từ mang nghĩa "theo dõi, giám sát" (ví dụ: 状態をモニターする).',
          options: [
            {
              key: 'a',
              text: '◯（モニターする：{使|つか}える）',
              meaningVi: 'Dùng được với する',
              noteVi: 'Đúng: モニターする = giám sát, theo dõi (đáp án sách: ◯).',
            },
            { key: 'b', text: '×（{使|つか}えない）', meaningVi: 'Không dùng với する', noteVi: 'Sai — モニター đi được với する.' },
          ],
        },
        {
          id: 'mimi-u05-2-4',
          number: 4,
          prompt: '「イラスト」は「〜する」の{形|かたち}で{使|つか}えますか？',
          translationVi: 'Từ 「イラスト」 (tranh minh họa) có dùng ở dạng 「イラストする」 được không?',
          correctKey: 'b',
          grammarPoint: 'イラスト (danh từ thuần): イラストを描く（かく）',
          explanationVi:
            '「イラスト」 (tranh minh họa) là danh từ, dùng với động từ 「イラストを描く」 (vẽ tranh minh họa), KHÔNG dùng 「イラストする」.',
          options: [
            { key: 'a', text: '◯（イラストする：{使|つか}える）', meaningVi: 'Dùng được với する', noteVi: 'Sai — không có động từ イラストする.' },
            {
              key: 'b',
              text: '×（{使|つか}えない）',
              meaningVi: 'Không dùng với する',
              noteVi: 'Đúng: イラスト là danh từ thuần (dùng イラストを描く).',
            },
          ],
        },
        {
          id: 'mimi-u05-2-5',
          number: 5,
          prompt: '「キャプテン」は「〜する」の{形|かたち}で{使|つか}えますか？',
          translationVi: 'Từ 「キャプテン」 (đội trưởng / thuyền trưởng) có dùng ở dạng 「キャプテンする」 được không?',
          correctKey: 'b',
          grammarPoint: 'キャプテン (danh từ chỉ chức vụ): キャプテンを務める／をする',
          explanationVi:
            '「キャプテン」 là danh từ chỉ vai trò/chức vụ (đội trưởng, thuyền trưởng), nói 「キャプテンをする／務める」 chứ KHÔNG nói 「キャプテンする」.',
          options: [
            { key: 'a', text: '◯（キャプテンする：{使|つか}える）', meaningVi: 'Dùng được với する', noteVi: 'Sai — không có động từ キャプテンする.' },
            {
              key: 'b',
              text: '×（{使|つか}えない）',
              meaningVi: 'Không dùng với する',
              noteVi: 'Đúng: キャプテン không ghép trực tiếp với する.',
            },
          ],
        },
        {
          id: 'mimi-u05-2-6',
          number: 6,
          prompt: '「コントロール」は「〜する」の{形|かたち}で{使|つか}えますか？',
          translationVi: 'Từ 「コントロール」 (điều khiển / kiểm soát) có dùng ở dạng 「コントロールする」 được không?',
          correctKey: 'a',
          grammarPoint: 'コントロールする: điều khiển, kiểm soát',
          explanationVi:
            '「コントロールする」 là động từ nhóm 3 cực kỳ thông dụng mang nghĩa điều khiển, kiểm soát (ví dụ: 感情をコントロールする、ロボットをコントロールする).',
          options: [
            {
              key: 'a',
              text: '◯（コントロールする：{使|つか}える）',
              meaningVi: 'Dùng được với する',
              noteVi: 'Đúng: コントロールする = điều khiển, kiểm soát.',
            },
            { key: 'b', text: '×（{使|つか}えない）', meaningVi: 'Không dùng với する', noteVi: 'Sai — コントロール dùng rất phổ biến với する.' },
          ],
        },
        {
          id: 'mimi-u05-2-7',
          number: 7,
          prompt: '「デコレーション」は「〜する」の{形|かたち}で{使|つか}えますか？',
          translationVi: 'Từ 「デコレーション」 (trang trí) có dùng ở dạng 「デコレーションする」 được không?',
          correctKey: 'a',
          grammarPoint: 'デコレーションする: trang trí (bánh kem, phòng ốc...)',
          explanationVi:
            '「デコレーションする」 có thể dùng như động từ nhóm 3 với nghĩa "trang trí" (ví dụ: ケーキをデコレーションする).',
          options: [
            {
              key: 'a',
              text: '◯（デコレーションする：{使|つか}える）',
              meaningVi: 'Dùng được với する',
              noteVi: 'Đúng: デコレーションする = trang trí (đáp án sách: ◯).',
            },
            { key: 'b', text: '×（{使|つか}えない）', meaningVi: 'Không dùng với する', noteVi: 'Sai — デコレーション đi được với する.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u05-s3',
      code: 'III',
      instructionJp: '(___)の{中|なか}に{語|ご}を{入|い}れて、{一|ひと}つの{言葉|ことば}にしなさい。',
      instructionVi: 'Chọn chữ Hán hoặc từ ghép thích hợp điền vào chỗ trống để tạo thành một từ hoàn chỉnh.',
      focusTag: 'Cấu tạo từ ghép Katakana + Kanji (複合語)',
      questions: [
        {
          id: 'mimi-u05-3-1',
          number: 1,
          prompt: '〈A〉リズム(___)',
          translationVi: 'Cảm giác về nhịp điệu (cảm âm / khiếu nhịp điệu).',
          correctKey: 'a',
          grammarPoint: 'リズム感（リズムかん）: cảm giác nhịp điệu',
          explanationVi:
            '「リズム感（かん）」 nghĩa là cảm giác/năng khiếu về nhịp điệu trong âm nhạc hoặc khiêu vũ (ví dụ: リズム感がいい).',
          options: [
            {
              key: 'a',
              text: '{感|かん}',
              meaningVi: 'cảm giác',
              noteVi: 'Đúng: リズム感 = cảm giác nhịp điệu.',
            },
            { key: 'b', text: '{曲|きょく}', meaningVi: 'bài hát, bản nhạc', noteVi: 'Không ghép thành リズム曲.' },
            { key: 'c', text: '{順|じゅん}', meaningVi: 'thứ tự', noteVi: 'Không ghép thành リズム順.' },
            { key: 'd', text: '{帳|ちょう}', meaningVi: 'sổ tay', noteVi: 'Không ghép thành リズム帳.' },
          ],
        },
        {
          id: 'mimi-u05-3-2',
          number: 2,
          prompt: '〈A〉アドレス(___)',
          translationVi: 'Sổ địa chỉ / danh bạ liên lạc.',
          correctKey: 'd',
          grammarPoint: 'アドレス帳（アドレスちょう）: sổ địa chỉ / danh bạ',
          explanationVi:
            'Hậu tố 「〜帳（ちょう）」 chỉ cuốn sổ ghi chép (日記帳、連絡帳). 「アドレス帳」 là sổ địa chỉ / danh bạ điện thoại, email.',
          options: [
            { key: 'a', text: '{順|じゅん}', meaningVi: 'thứ tự', noteVi: 'Không phải từ ghép cố định phổ biến ở đây (順 đi với アルファベット順).' },
            { key: 'b', text: '{業|ぎょう}', meaningVi: 'ngành nghề', noteVi: 'Không có từ アドレス業.' },
            { key: 'c', text: '{感|かん}', meaningVi: 'cảm giác', noteVi: 'Không có từ アドレス感.' },
            {
              key: 'd',
              text: '{帳|ちょう}',
              meaningVi: 'sổ, danh bạ',
              noteVi: 'Đúng: アドレス帳 = sổ địa chỉ / danh bạ.',
            },
          ],
        },
        {
          id: 'mimi-u05-3-3',
          number: 3,
          prompt: '〈A〉サービス(___)',
          translationVi: 'Ngành dịch vụ.',
          correctKey: 'b',
          grammarPoint: 'サービス業（サービスぎょう）: ngành dịch vụ',
          explanationVi:
            'Hậu tố 「〜業（ぎょう）」 chỉ ngành nghề kinh doanh (製造業、農業). 「サービス業」 là ngành dịch vụ.',
          options: [
            { key: 'a', text: '{帳|ちょう}', meaningVi: 'sổ', noteVi: 'Không có từ サービス帳.' },
            {
              key: 'b',
              text: '{業|ぎょう}',
              meaningVi: 'ngành nghề',
              noteVi: 'Đúng: サービス業 = ngành dịch vụ.',
            },
            { key: 'c', text: '{感|かん}', meaningVi: 'cảm giác', noteVi: 'Không có từ サービス感.' },
            { key: 'd', text: '{曲|きょく}', meaningVi: 'bản nhạc', noteVi: 'Không có từ サービス曲.' },
          ],
        },
        {
          id: 'mimi-u05-3-4',
          number: 4,
          prompt: '〈A〉(___)カーブ',
          translationVi: 'Khúc cua gấp (cua gắt).',
          correctKey: 'c',
          grammarPoint: '急カーブ（きゅうカーブ）: khúc cua gấp',
          explanationVi:
            '「急カーブ（きゅうカーブ）」 là từ ghép rất quen thuộc trên biển báo giao thông Nhật Bản, chỉ khúc cua gắt/gấp.',
          options: [
            { key: 'a', text: '{順|じゅん}', meaningVi: 'thứ tự', noteVi: 'Không ghép 順カーブ.' },
            { key: 'b', text: '{業|ぎょう}', meaningVi: 'ngành nghề', noteVi: 'Không ghép 業カーブ.' },
            {
              key: 'c',
              text: '{急|きゅう}',
              meaningVi: 'gấp, gắt',
              noteVi: 'Đúng: 急カーブ = khúc cua gắt.',
            },
            { key: 'd', text: '{感|かん}', meaningVi: 'cảm giác', noteVi: 'Không ghép 感カーブ.' },
          ],
        },
        {
          id: 'mimi-u05-3-5',
          number: 5,
          prompt: '〈A〉アンコール(___)',
          translationVi: 'Bản nhạc hát thêm (theo yêu cầu khán giả cuối buổi diễn).',
          correctKey: 'b',
          grammarPoint: 'アンコール曲（アンコールきょく）: ca khúc diễn thêm (encore)',
          explanationVi:
            '「アンコール曲」 là bài hát/bản nhạc được nghệ sĩ trình diễn thêm theo tiếng gọi "encore" của khán giả sau khi kết thúc chương trình.',
          options: [
            { key: 'a', text: '{感|かん}', meaningVi: 'cảm giác', noteVi: 'Không có từ アンコール感.' },
            {
              key: 'b',
              text: '{曲|きょく}',
              meaningVi: 'bản nhạc, ca khúc',
              noteVi: 'Đúng: アンコール曲 = bài hát diễn thêm.',
            },
            { key: 'c', text: '{順|じゅん}', meaningVi: 'thứ tự', noteVi: 'Không có từ アンコール順.' },
            { key: 'd', text: '{帳|ちょう}', meaningVi: 'sổ', noteVi: 'Không có từ アンコール帳.' },
          ],
        },
        {
          id: 'mimi-u05-3-6',
          number: 6,
          prompt: '〈A〉アルファベット(___)',
          translationVi: 'Theo thứ tự bảng chữ cái (A–Z).',
          correctKey: 'd',
          grammarPoint: 'アルファベット順（アルファベットじゅん）: theo thứ tự bảng chữ cái',
          explanationVi:
            'Hậu tố 「〜順（じゅん）」 nghĩa là "theo thứ tự ~" (あいうえお順、年齢順). 「アルファベット順」 là theo thứ tự bảng chữ cái Latinh.',
          options: [
            { key: 'a', text: '{帳|ちょう}', meaningVi: 'sổ', noteVi: 'Không dùng アルファベット帳.' },
            { key: 'b', text: '{業|ぎょう}', meaningVi: 'ngành nghề', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: '{曲|きょく}', meaningVi: 'bản nhạc', noteVi: 'Sai nghĩa.' },
            {
              key: 'd',
              text: '{順|じゅん}',
              meaningVi: 'thứ tự',
              noteVi: 'Đúng: アルファベット順 = theo thứ tự bảng chữ cái A–Z.',
            },
          ],
        },
        {
          id: 'mimi-u05-3-7',
          number: 7,
          prompt: '〈B〉(___)メモ',
          translationVi: 'Giấy ghi chú lời nhắn (nhắn tin lại khi người kia vắng mặt).',
          correctKey: 'a',
          grammarPoint: '伝言メモ（でんごんメモ）: giấy nhắn lời / tin nhắn ghi chú',
          explanationVi:
            '「伝言（でんごん）」 nghĩa là lời nhắn gửi. 「伝言メモ」 là mẩu giấy ghi chú lời nhắn để lại trên bàn làm việc hoặc điện thoại.',
          options: [
            {
              key: 'a',
              text: '{伝言|でんごん}',
              meaningVi: 'lời nhắn gửi',
              noteVi: 'Đúng: 伝言メモ = giấy ghi lời nhắn.',
            },
            { key: 'b', text: '{観光|かんこう}', meaningVi: 'du lịch', noteVi: 'Không phải từ ghép chuẩn (観光 đi với ガイド).' },
            { key: 'c', text: '{延長|えんちょう}', meaningVi: 'kéo dài', noteVi: 'Không có từ 延長メモ.' },
            { key: 'd', text: '{臨時|りんじ}', meaningVi: 'đột xuất, tạm thời', noteVi: '臨時 đi với ダイヤ.' },
          ],
        },
        {
          id: 'mimi-u05-3-8',
          number: 8,
          prompt: '〈B〉(___)ガイド',
          translationVi: 'Hướng dẫn viên du lịch / sách hướng dẫn du lịch.',
          correctKey: 'c',
          grammarPoint: '観光ガイド（かんこうガイド）: hướng dẫn viên / cẩm nang du lịch',
          explanationVi:
            '「観光ガイド」 dùng để chỉ hướng dẫn viên du lịch hoặc cuốn cẩm nang du lịch (ガイドブック).',
          options: [
            { key: 'a', text: '{人気|にんき}', meaningVi: 'nổi tiếng', noteVi: '人気 đi với スター.' },
            { key: 'b', text: '{受験|じゅけん}', meaningVi: 'thi cử', noteVi: '受験 trong bài này ghép với レース.' },
            {
              key: 'c',
              text: '{観光|かんこう}',
              meaningVi: 'du lịch, tham quan',
              noteVi: 'Đúng: 観光ガイド = hướng dẫn viên / cẩm nang du lịch.',
            },
            { key: 'd', text: '{延長|えんちょう}', meaningVi: 'kéo dài', noteVi: 'Không có từ 延長ガイド.' },
          ],
        },
        {
          id: 'mimi-u05-3-9',
          number: 9,
          prompt: '〈B〉(___)コード',
          translationVi: 'Dây điện nối dài (ổ cắm nối dài).',
          correctKey: 'b',
          grammarPoint: '延長コード（えんちょうコード）: dây điện nối dài',
          explanationVi:
            '「延長コード（えんちょうコード）」 là từ cực kỳ thông dụng trong đời sống Nhật Bản chỉ dây điện / ổ cắm nối dài.',
          options: [
            { key: 'a', text: '{臨時|りんじ}', meaningVi: 'tạm thời', noteVi: 'Không có từ 臨時コード.' },
            {
              key: 'b',
              text: '{延長|えんちょう}',
              meaningVi: 'kéo dài, nối dài',
              noteVi: 'Đúng: 延長コード = dây điện nối dài.',
            },
            { key: 'c', text: '{伝言|でんごん}', meaningVi: 'lời nhắn', noteVi: 'Không có từ 伝言コード.' },
            { key: 'd', text: '{観光|かんこう}', meaningVi: 'du lịch', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u05-3-10',
          number: 10,
          prompt: '〈B〉(___)スター',
          translationVi: 'Ngôi sao nổi tiếng (được yêu thích).',
          correctKey: 'd',
          grammarPoint: '人気スター（にんきスター）: ngôi sao nổi tiếng',
          explanationVi:
            '「人気スター」 nghĩa là ngôi sao (ca sĩ, diễn viên, vận động viên) rất được công chúng yêu thích.',
          options: [
            { key: 'a', text: '{観光|かんこう}', meaningVi: 'du lịch', noteVi: 'Không có từ 観光スター.' },
            { key: 'b', text: '{臨時|りんじ}', meaningVi: 'tạm thời', noteVi: 'Không có từ 臨時スター.' },
            { key: 'c', text: '{伝言|でんごん}', meaningVi: 'lời nhắn', noteVi: 'Không có từ 伝言スター.' },
            {
              key: 'd',
              text: '{人気|にんき}',
              meaningVi: 'nổi tiếng, được yêu thích',
              noteVi: 'Đúng: 人気スター = ngôi sao nổi tiếng.',
            },
          ],
        },
        {
          id: 'mimi-u05-3-11',
          number: 11,
          prompt: '〈B〉(___)ダイヤ',
          translationVi: 'Lịch chạy tàu (biểu đồ chạy tàu) tạm thời / đặc biệt.',
          correctKey: 'a',
          grammarPoint: '臨時ダイヤ（りんじダイヤ）: lịch chạy tàu tạm thời / đột xuất',
          explanationVi:
            '「ダイヤ」 (viết tắt của ダイヤグラム) là lịch trình/biểu đồ chạy tàu điện. Khi có lễ hội, sự cố hoặc ngày lễ, nhà ga áp dụng 「臨時ダイヤ」 (lịch chạy tàu tạm thời/đặc biệt).',
          options: [
            {
              key: 'a',
              text: '{臨時|りんじ}',
              meaningVi: 'tạm thời, đột xuất',
              noteVi: 'Đúng: 臨時ダイヤ = lịch chạy tàu đặc biệt / tạm thời.',
            },
            { key: 'b', text: '{延長|えんちょう}', meaningVi: 'kéo dài', noteVi: 'Không phải từ ghép chuẩn.' },
            { key: 'c', text: '{受験|じゅけん}', meaningVi: 'thi cử', noteVi: 'Không có từ 受験ダイヤ.' },
            { key: 'd', text: '{人気|にんき}', meaningVi: 'nổi tiếng', noteVi: 'Không có từ 人気ダイヤ.' },
          ],
        },
        {
          id: 'mimi-u05-3-12',
          number: 12,
          prompt: '〈B〉(___)レース',
          translationVi: 'Cuộc đua thi cử (kỳ thi tuyển sinh khốc liệt).',
          correctKey: 'c',
          grammarPoint: '受験レース（じゅけんレース）: cuộc đua thi cử',
          explanationVi:
            '「レース」 (race: cuộc đua) kết hợp với 「受験」 (thi tuyển sinh) tạo thành 「受験レース」 — cách ví von cuộc cạnh tranh khốc liệt trong thi cử.',
          options: [
            { key: 'a', text: '{観光|かんこう}', meaningVi: 'du lịch', noteVi: 'Không có từ 観光レース.' },
            { key: 'b', text: '{伝言|でんごん}', meaningVi: 'lời nhắn', noteVi: 'Không có từ 伝言レース.' },
            {
              key: 'c',
              text: '{受験|じゅけん}',
              meaningVi: 'dự thi, thi cử',
              noteVi: 'Đúng: 受験レース = cuộc đua thi cử.',
            },
            { key: 'd', text: '{延長|えんちょう}', meaningVi: 'kéo dài', noteVi: 'Không có từ 延長レース.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u05-s4',
      code: 'IV',
      instructionJp: '{意味|いみ}が{近|ちか}い{言葉|ことば}を{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ thuần Nhật / từ Hán Nhật có nghĩa gần nhất với từ Katakana đã cho.',
      focusTag: 'Quy đổi Katakana ⇔ Kanji (類義語)',
      questions: [
        {
          id: 'mimi-u05-4-1',
          number: 1,
          prompt: 'ペア (___)',
          translationVi: 'Pair (cặp, đôi) ≒ 組.',
          correctKey: 'a',
          grammarPoint: 'ペア ≒ 組（くみ）: cặp, đôi',
          explanationVi:
            '「ペア」 (pair) nghĩa là cặp, đôi (hai người hoặc hai vật đi liền nhau), tương đương với 「組（くみ）」.',
          options: [
            {
              key: 'a',
              text: '{組|くみ}',
              meaningVi: 'cặp, đôi, nhóm',
              noteVi: 'Đúng: ペア ≒ 組 (ví dụ: ペアを組む).',
            },
            { key: 'b', text: '{見本|みほん}', meaningVi: 'hàng mẫu', noteVi: 'Đồng nghĩa với サンプル.' },
            { key: 'c', text: '{最高|さいこう}', meaningVi: 'tốt nhất', noteVi: 'Đồng nghĩa với ベスト.' },
            { key: 'd', text: '{平日|へいじつ}', meaningVi: 'ngày thường', noteVi: 'Đồng nghĩa với ウイークデー.' },
          ],
        },
        {
          id: 'mimi-u05-4-2',
          number: 2,
          prompt: 'サイン (___)',
          translationVi: 'Sign (chữ ký) ≒ 署名.',
          correctKey: 'c',
          grammarPoint: 'サイン ≒ 署名（しょめい）: chữ ký',
          explanationVi:
            '「サイン」 (sign) ngoài nghĩa dấu hiệu/ra hiệu còn mang nghĩa ký tên, tương đương với 「署名（しょめい）」.',
          options: [
            { key: 'a', text: '{季節|きせつ}', meaningVi: 'mùa', noteVi: 'Đồng nghĩa với シーズン.' },
            { key: 'b', text: '{組|くみ}', meaningVi: 'cặp, đôi', noteVi: 'Đồng nghĩa với ペア.' },
            {
              key: 'c',
              text: '{署名|しょめい}',
              meaningVi: 'chữ ký, ký tên',
              noteVi: 'Đúng: サイン ≒ 署名.',
            },
            { key: 'd', text: '{見本|みほん}', meaningVi: 'mẫu thử', noteVi: 'Đồng nghĩa với サンプル.' },
          ],
        },
        {
          id: 'mimi-u05-4-3',
          number: 3,
          prompt: 'ベスト (___)',
          translationVi: 'Best (tốt nhất, cao nhất) ≒ 最高.',
          correctKey: 'b',
          grammarPoint: 'ベスト ≒ 最高（さいこう）: tốt nhất, tuyệt nhất',
          explanationVi:
            '「ベスト」 (best) mang nghĩa tốt nhất, hoàn hảo nhất, tương đương với 「最高（さいこう）」 (ví dụ: ベストコンディション = trạng thái tốt nhất).',
          options: [
            { key: 'a', text: '{平日|へいじつ}', meaningVi: 'ngày thường', noteVi: 'Đồng nghĩa với ウイークデー.' },
            {
              key: 'b',
              text: '{最高|さいこう}',
              meaningVi: 'cao nhất, tốt nhất',
              noteVi: 'Đúng: ベスト ≒ 最高.',
            },
            { key: 'c', text: '{署名|しょめい}', meaningVi: 'chữ ký', noteVi: 'Đồng nghĩa với サイン.' },
            { key: 'd', text: '{季節|きせつ}', meaningVi: 'mùa', noteVi: 'Đồng nghĩa với シーズン.' },
          ],
        },
        {
          id: 'mimi-u05-4-4',
          number: 4,
          prompt: 'シーズン (___)',
          translationVi: 'Season (mùa) ≒ 季節.',
          correctKey: 'd',
          grammarPoint: 'シーズン ≒ 季節（きせつ）: mùa, mùa vụ',
          explanationVi:
            '「シーズン」 (season) nghĩa là mùa (mùa du lịch, mùa trượt tuyết, mùa giải...), tương đương với 「季節（きせつ）」.',
          options: [
            { key: 'a', text: '{組|くみ}', meaningVi: 'cặp, đôi', noteVi: 'Đồng nghĩa với ペア.' },
            { key: 'b', text: '{最高|さいこう}', meaningVi: 'tốt nhất', noteVi: 'Đồng nghĩa với ベスト.' },
            { key: 'c', text: '{平日|へいじつ}', meaningVi: 'ngày thường', noteVi: 'Đồng nghĩa với ウイークデー.' },
            {
              key: 'd',
              text: '{季節|きせつ}',
              meaningVi: 'mùa, thời vụ',
              noteVi: 'Đúng: シーズン ≒ 季節.',
            },
          ],
        },
        {
          id: 'mimi-u05-4-5',
          number: 5,
          prompt: 'サンプル (___)',
          translationVi: 'Sample (hàng mẫu, vật mẫu) ≒ 見本.',
          correctKey: 'b',
          grammarPoint: 'サンプル ≒ 見本（みほん）: hàng mẫu, bản mẫu',
          explanationVi:
            '「サンプル」 (sample) là sản phẩm mẫu dùng thử hoặc trưng bày (ví dụ: 食品サンプル), tương đương với 「見本（みほん）」.',
          options: [
            { key: 'a', text: '{署名|しょめい}', meaningVi: 'chữ ký', noteVi: 'Đồng nghĩa với サイン.' },
            {
              key: 'b',
              text: '{見本|みほん}',
              meaningVi: 'vật mẫu, hàng mẫu',
              noteVi: 'Đúng: サンプル ≒ 見本.',
            },
            { key: 'c', text: '{組|くみ}', meaningVi: 'cặp, đôi', noteVi: 'Đồng nghĩa với ペア.' },
            { key: 'd', text: '{最高|さいこう}', meaningVi: 'tốt nhất', noteVi: 'Đồng nghĩa với ベスト.' },
          ],
        },
        {
          id: 'mimi-u05-4-6',
          number: 6,
          prompt: 'ウイークデー (___)',
          translationVi: 'Weekday (ngày trong tuần, thứ 2 – thứ 6) ≒ 平日.',
          correctKey: 'c',
          grammarPoint: 'ウイークデー ≒ 平日（へいじつ）: ngày thường trong tuần',
          explanationVi:
            '「ウイークデー」 (weekday) chỉ các ngày làm việc trong tuần (không tính cuối tuần), tương đương với 「平日（へいじつ）」.',
          options: [
            { key: 'a', text: '{季節|きせつ}', meaningVi: 'mùa', noteVi: 'Đồng nghĩa với シーズン.' },
            { key: 'b', text: '{見本|みほん}', meaningVi: 'hàng mẫu', noteVi: 'Đồng nghĩa với サンプル.' },
            {
              key: 'c',
              text: '{平日|へいじつ}',
              meaningVi: 'ngày thường trong tuần',
              noteVi: 'Đúng: ウイークデー ≒ 平日.',
            },
            { key: 'd', text: '{署名|しょめい}', meaningVi: 'chữ ký', noteVi: 'Đồng nghĩa với サイン.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u05-s5',
      code: 'V',
      instructionJp: '{正|ただ}しい{言葉|ことば}を{一|ひと}つ{選|えら}びなさい。',
      instructionVi: 'Chọn từ kết hợp (collocation) hoặc từ Katakana đúng nhất cho câu.',
      focusTag: 'Collocation & phân biệt từ Katakana (連語・使い分け)',
      questions: [
        {
          id: 'mimi-u05-5-1',
          number: 1,
          prompt: '〈A〉カロリーが(___)。',
          translationVi: 'Lượng calo cao.',
          correctKey: 'b',
          grammarPoint: 'カロリーが高い／低い: lượng calo cao / thấp',
          explanationVi:
            'Chỉ số năng lượng (カロリー) trong tiếng Nhật luôn dùng 「高い／低い」 (cao / thấp), không dùng いい hay 大きい.',
          options: [
            { key: 'a', text: 'いい', meaningVi: 'tốt', noteVi: 'Không dùng カロリーがいい.' },
            {
              key: 'b',
              text: '{高|たか}い',
              meaningVi: 'cao',
              noteVi: 'Đúng: カロリーが高い = lượng calo cao (dễ béo).',
            },
            { key: 'c', text: '{強|つよ}い', meaningVi: 'mạnh', noteVi: 'Không dùng カロリーが強い.' },
            { key: 'd', text: '{大|おお}きい', meaningVi: 'lớn', noteVi: 'Không dùng カロリーが大きい.' },
          ],
        },
        {
          id: 'mimi-u05-5-2',
          number: 2,
          prompt: '〈A〉スタイルが(___)。',
          translationVi: 'Dáng người đẹp (chuẩn).',
          correctKey: 'a',
          grammarPoint: 'スタイルがいい: dáng người đẹp, cân đối',
          explanationVi:
            'Trong tiếng Nhật, 「スタイル」 (Wasei-eigo) thường chỉ vóc dáng cơ thể; dáng đẹp nói là 「スタイルがいい」.',
          options: [
            {
              key: 'a',
              text: 'いい',
              meaningVi: 'tốt, đẹp',
              noteVi: 'Đúng: スタイルがいい = vóc dáng đẹp, cân đối.',
            },
            { key: 'b', text: '{高|たか}い', meaningVi: 'cao', noteVi: 'Chiều cao dùng 背が高い, không dùng スタイルが高い.' },
            { key: 'c', text: '{強|つよ}い', meaningVi: 'mạnh', noteVi: 'Không dùng スタイルが強い.' },
            { key: 'd', text: '{大|おお}きい', meaningVi: 'lớn', noteVi: 'Không dùng スタイルが大きい.' },
          ],
        },
        {
          id: 'mimi-u05-5-3',
          number: 3,
          prompt: '〈A〉アクセントが(___)。',
          translationVi: 'Trọng âm / giọng địa phương nặng (rõ mạnh).',
          correctKey: 'c',
          grammarPoint: 'アクセントが強い: trọng âm mạnh / giọng địa phương nặng',
          explanationVi:
            'Khi nói về trọng âm nhấn mạnh hoặc giọng vùng miền đậm nét, tiếng Nhật dùng 「アクセントが強い」.',
          options: [
            { key: 'a', text: 'いい', meaningVi: 'tốt', noteVi: 'Không phải collocation mục tiêu ở nhóm này (いい đi với スタイル).' },
            { key: 'b', text: '{高|たか}い', meaningVi: 'cao', noteVi: 'Không nói アクセントが高い cho trọng âm mạnh.' },
            {
              key: 'c',
              text: '{強|つよ}い',
              meaningVi: 'mạnh, rõ nét',
              noteVi: 'Đúng: アクセントが強い = trọng âm mạnh / giọng vùng miền đậm.',
            },
            { key: 'd', text: '{大|おお}きい', meaningVi: 'lớn', noteVi: 'Không dùng アクセントが大きい.' },
          ],
        },
        {
          id: 'mimi-u05-5-4',
          number: 4,
          prompt: '〈B〉メモを(___)。',
          translationVi: 'Ghi chép lại (ghi chú).',
          correctKey: 'a',
          grammarPoint: 'メモをとる: ghi chép, ghi chú (= メモする)',
          explanationVi:
            'Cụm cố định trong tiếng Nhật là 「メモをとる（取る）」 (ghi chú lại, giống tiếng Anh "take notes"), không dùng 「メモをつくる」.',
          options: [
            {
              key: 'a',
              text: 'とる',
              meaningVi: 'ghi lại (メモをとる)',
              noteVi: 'Đúng: メモをとる = ghi chép, ghi chú.',
            },
            { key: 'b', text: 'つくる', meaningVi: 'tạo ra', noteVi: 'Không dùng メモをつくる cho hành động ghi chép.' },
          ],
        },
        {
          id: 'mimi-u05-5-5',
          number: 5,
          prompt: '〈B〉サイレンが(___)。',
          translationVi: 'Còi báo động (còi xe cứu thương/cảnh sát) vang lên.',
          correctKey: 'b',
          grammarPoint: 'サイレンが鳴る（なる）: còi hụ vang lên',
          explanationVi:
            'Âm thanh phát ra từ còi báo động (サイレン), chuông (ベル), điện thoại luôn đi với tự động từ 「鳴る（なる）」.',
          options: [
            { key: 'a', text: 'でる', meaningVi: 'ra', noteVi: 'Không dùng サイレンがでる.' },
            {
              key: 'b',
              text: 'なる',
              meaningVi: 'vang lên, kêu (鳴る)',
              noteVi: 'Đúng: サイレンがなる = còi hụ vang lên.',
            },
            { key: 'c', text: 'ひろがる', meaningVi: 'lan rộng', noteVi: 'Không phải động từ chuẩn cho tiếng còi hú.' },
          ],
        },
        {
          id: 'mimi-u05-5-6',
          number: 6,
          prompt: '〈B〉レッスンを(___)。',
          translationVi: 'Tham gia buổi học (học một khóa/buổi hướng dẫn).',
          correctKey: 'b',
          grammarPoint: 'レッスンを受ける（うける）: tham gia buổi học',
          explanationVi:
            'Giống như 「授業を受ける」 (học tiết học) hay 「試験を受ける」, khi học các lớp năng khiếu (piano, tennis, tiếng Anh...) dùng 「レッスンを受ける」.',
          options: [
            { key: 'a', text: 'かける', meaningVi: 'treo, gọi', noteVi: 'Không dùng レッスンをかける.' },
            {
              key: 'b',
              text: 'うける',
              meaningVi: 'nhận, tham gia học (受ける)',
              noteVi: 'Đúng: レッスンを受ける = tham gia buổi học.',
            },
          ],
        },
        {
          id: 'mimi-u05-5-7',
          number: 7,
          prompt: '〈B〉ベストを(___)。',
          translationVi: 'Cố gắng hết sức mình (làm hết khả năng).',
          correctKey: 'b',
          grammarPoint: 'ベストを尽くす（つくす）: cố gắng hết sức mình',
          explanationVi:
            'Thành ngữ N2 rất hay gặp: 「ベストを尽くす（つくす）」 = dốc hết sức mình, cố gắng hết khả năng (tương đương 「全力を尽くす」).',
          options: [
            { key: 'a', text: 'のこす', meaningVi: 'để lại', noteVi: 'Không nói ベストをのこす (có thể nói 記録を残す).' },
            {
              key: 'b',
              text: 'つくす',
              meaningVi: 'dốc hết sức (尽くす)',
              noteVi: 'Đúng: ベストを尽くす = cố gắng hết sức mình.',
            },
            { key: 'c', text: 'とおす', meaningVi: 'cho qua, xuyên suốt', noteVi: 'Không dùng ベストをとおす.' },
          ],
        },
        {
          id: 'mimi-u05-5-8',
          number: 8,
          prompt: '〈B〉コースから(___)。',
          translationVi: 'Đi chệch khỏi lộ trình / đường đua.',
          correctKey: 'b',
          grammarPoint: 'コースから外れる（はずれる）: chệch khỏi tuyến đường / quỹ đạo',
          explanationVi:
            '「外れる（はずれる）」 nghĩa là trật, chệch khỏi vị trí/quỹ đạo dự kiến (コースから外れる、予想が外れる).',
          options: [
            { key: 'a', text: 'とれる', meaningVi: 'tuột ra, bong ra', noteVi: 'とれる dùng cho cúc áo bị đứt (ボタンがとれる), không dùng cho コース.' },
            {
              key: 'b',
              text: 'はずれる',
              meaningVi: 'chệch khỏi, trật khỏi (外れる)',
              noteVi: 'Đúng: コースからはずれる = đi chệch khỏi đường đua / lộ trình.',
            },
          ],
        },
        {
          id: 'mimi-u05-5-9',
          number: 9,
          prompt: '〈B〉{列車|れっしゃ}のダイヤが(___)。',
          translationVi: 'Lịch trình chạy tàu bị xáo trộn (rối loạn).',
          correctKey: 'c',
          grammarPoint: 'ダイヤが乱れる（みだれる）: lịch chạy tàu bị rối loạn / trễ chuyến',
          explanationVi:
            'Cụm collocation kinh điển nghe hàng ngày ở nhà ga Nhật Bản: 「ダイヤが乱れる（みだれる）」 (lịch tàu bị xáo trộn do sự cố hoặc thời tiết).',
          options: [
            { key: 'a', text: 'こわれる', meaningVi: 'bị hỏng (đồ vật)', noteVi: 'Chỉ dùng cho máy móc, vật thể bị vỡ hỏng.' },
            { key: 'b', text: 'くずれる', meaningVi: 'sụp đổ, hỏng (thời tiết, dáng)', noteVi: 'Dùng cho 天気が崩れる、体調を崩す; không dùng cho ダイヤ.' },
            {
              key: 'c',
              text: 'みだれる',
              meaningVi: 'bị xáo trộn, rối loạn (乱れる)',
              noteVi: 'Đúng: 列車のダイヤが乱れる = lịch chạy tàu bị xáo trộn.',
            },
          ],
        },
        {
          id: 'mimi-u05-5-10',
          number: 10,
          prompt: '〈C〉これからは(___){産業|さんぎょう}が{発展|はってん}するだろう。',
          translationVi: 'Từ nay về sau, ngành công nghiệp giải trí (du lịch nghỉ dưỡng) có lẽ sẽ phát triển.',
          correctKey: 'a',
          grammarPoint: 'レジャー産業（レジャーさんぎょう）: ngành công nghiệp giải trí / nghỉ dưỡng',
          explanationVi:
            '「レジャー」 (leisure) chỉ hoạt động vui chơi giải trí, nghỉ dưỡng lúc rảnh rỗi → 「レジャー産業」. 「サークル」 là câu lạc bộ sinh viên/hội nhóm sở thích.',
          options: [
            {
              key: 'a',
              text: 'レジャー',
              meaningVi: 'giải trí, nghỉ dưỡng (leisure)',
              noteVi: 'Đúng: レジャー産業 = ngành công nghiệp giải trí/du lịch nghỉ dưỡng.',
            },
            { key: 'b', text: 'サークル', meaningVi: 'câu lạc bộ, hội nhóm (circle)', noteVi: 'Không ghép thành サークル産業.' },
          ],
        },
        {
          id: 'mimi-u05-5-11',
          number: 11,
          prompt: '〈C〉{授業|じゅぎょう}は(___)に{従|したが}って{行|おこな}われる。',
          translationVi: 'Các tiết học được tiến hành tuân theo chương trình giảng dạy (giáo trình đào tạo).',
          correctKey: 'b',
          grammarPoint: 'カリキュラム: chương trình giảng dạy / khung chương trình học',
          explanationVi:
            '「カリキュラム」 (curriculum) là chương trình đào tạo, khung môn học của trường lớp (授業はカリキュラムに従って行われる). 「プログラム」 là chương trình sự kiện hoặc phần mềm máy tính.',
          options: [
            { key: 'a', text: 'プログラム', meaningVi: 'chương trình (sự kiện / máy tính)', noteVi: 'Không chuyên biệt cho khung chương trình giảng dạy trường học như カリキュラム.' },
            {
              key: 'b',
              text: 'カリキュラム',
              meaningVi: 'chương trình giảng dạy (curriculum)',
              noteVi: 'Đúng: 授業はカリキュラムに従って行われる = tiết học diễn ra theo chương trình giảng dạy.',
            },
          ],
        },
        {
          id: 'mimi-u05-5-12',
          number: 12,
          prompt: '〈C〉{電車|でんしゃ}の{中|なか}で(___)をして{音楽|おんがく}を{聞|き}く。',
          translationVi: 'Đeo tai nghe để nghe nhạc trên tàu điện.',
          correctKey: 'a',
          grammarPoint: 'イヤホンをする: đeo tai nghe',
          explanationVi:
            '「イヤホン」 (earphone: tai nghe) dùng với động từ 「する」 → 「イヤホンをして音楽を聞く」. 「アンテナ」 là ăng-ten thu phát sóng.',
          options: [
            {
              key: 'a',
              text: 'イヤホン',
              meaningVi: 'tai nghe (earphone)',
              noteVi: 'Đúng: イヤホンをして音楽を聞く = đeo tai nghe để nghe nhạc.',
            },
            { key: 'b', text: 'アンテナ', meaningVi: 'ăng-ten (antenna)', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u05-5-13',
          number: 13,
          prompt: '〈C〉{少年|しょうねん}サッカーチームの(___)をしている。',
          translationVi: 'Tôi đang làm huấn luyện viên cho một đội bóng đá thiếu niên.',
          correctKey: 'b',
          grammarPoint: 'コーチをする: làm huấn luyện viên',
          explanationVi:
            '「コーチ」 (coach) là huấn luyện viên hướng dẫn thể thao (サッカーチームのコーチをしている). 「リード」 là sự dẫn trước hoặc dây dắt chó.',
          options: [
            { key: 'a', text: 'リード', meaningVi: 'dẫn trước (lead)', noteVi: 'Không dùng チームのリードをしている với nghĩa huấn luyện viên.' },
            {
              key: 'b',
              text: 'コーチ',
              meaningVi: 'huấn luyện viên (coach)',
              noteVi: 'Đúng: サッカーチームのコーチをしている = đang làm HLV đội bóng đá.',
            },
          ],
        },
        {
          id: 'mimi-u05-5-14',
          number: 14,
          prompt: '〈C〉{入学前|にゅうがくまえ}の(___)で{説明|せつめい}を{聞|き}いた。',
          translationVi: 'Tôi đã nghe giải thích tại buổi định hướng trước khi nhập học.',
          correctKey: 'a',
          grammarPoint: 'オリエンテーション: buổi định hướng (cho tân sinh viên / nhân viên mới)',
          explanationVi:
            '「オリエンテーション」 (orientation) là buổi hướng dẫn, phổ biến quy định trước khi nhập học hoặc vào công ty. 「レクリエーション」 (recreation) là hoạt động vui chơi giải trí tập thể.',
          options: [
            {
              key: 'a',
              text: 'オリエンテーション',
              meaningVi: 'buổi định hướng (orientation)',
              noteVi: 'Đúng: 入学前のオリエンテーション = buổi định hướng trước khi nhập học.',
            },
            { key: 'b', text: 'レクリエーション', meaningVi: 'hoạt động giải trí tập thể', noteVi: 'Không phải buổi phổ biến/giải thích quy định nhập học.' },
          ],
        },
      ],
    },
    {
      id: 'mimi-u05-s6',
      code: 'VI',
      instructionJp: '(___)に{入|い}る{言葉|ことば}を{選|えら}びなさい。',
      instructionVi: 'Chọn từ Katakana phù hợp nhất để điền vào chỗ trống.',
      focusTag: 'Điền từ Katakana theo ngữ cảnh (文脈規定)',
      questions: [
        {
          id: 'mimi-u05-6-1',
          number: 1,
          prompt: 'ガスの(___)で{使用量|しようりょう}を{確認|かくにん}した。',
          translationVi: 'Tôi đã kiểm tra lượng tiêu thụ trên đồng hồ đo gas.',
          correctKey: 'c',
          grammarPoint: 'メーター: đồng hồ đo (gas, điện, nước, taxi...)',
          explanationVi:
            '「メーター」 (meter) là đồng hồ đo chỉ số (ガスのメーター、水道メーター、タクシーのメーター).',
          options: [
            { key: 'a', text: 'トップ', meaningVi: 'đứng đầu', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'コントロール', meaningVi: 'điều khiển', noteVi: 'Không dùng để đọc chỉ số tiêu thụ.' },
            {
              key: 'c',
              text: 'メーター',
              meaningVi: 'đồng hồ đo (meter)',
              noteVi: 'Đúng: ガスのメーターで使用量を確認した = kiểm tra lượng dùng trên đồng hồ gas.',
            },
            { key: 'd', text: 'レギュラー', meaningVi: 'chính thức, thường lệ', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u05-6-2',
          number: 2,
          prompt: 'この{大学|だいがく}は(___)が{広|ひろ}くて{美|うつく}しい。',
          translationVi: 'Trường đại học này có khuôn viên rộng rãi và xinh đẹp.',
          correctKey: 'a',
          grammarPoint: 'キャンパス: khuôn viên trường đại học (campus)',
          explanationVi:
            '「キャンパス」 (campus) là khuôn viên trường đại học (tránh nhầm với 「キャンバス」 = vải vẽ tranh canvas!).',
          options: [
            {
              key: 'a',
              text: 'キャンパス',
              meaningVi: 'khuôn viên đại học (campus)',
              noteVi: 'Đúng: 大学はキャンパスが広くて美しい = trường đại học có khuôn viên rộng đẹp.',
            },
            { key: 'b', text: 'ウエスト', meaningVi: 'vòng eo', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'メーター', meaningVi: 'đồng hồ đo', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'レギュラー', meaningVi: 'thành viên chính thức', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u05-6-3',
          number: 3,
          prompt: 'チームの(___)になって{試合|しあい}に{出|で}た。',
          translationVi: 'Tôi đã trở thành cầu thủ chính thức của đội và ra sân thi đấu.',
          correctKey: 'd',
          grammarPoint: 'レギュラー: thành viên / cầu thủ chính thức (đội hình chính)',
          explanationVi:
            'Trong thể thao (và truyền hình), 「レギュラー」 (regular) chỉ thành viên chính thức trong đội hình ra sân (trái với dự bị 補欠).',
          options: [
            { key: 'a', text: 'キャンパス', meaningVi: 'khuôn viên đại học', noteVi: 'Sai nghĩa.' },
            { key: 'b', text: 'メーター', meaningVi: 'đồng hồ đo', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'ウエスト', meaningVi: 'vòng eo', noteVi: 'Sai nghĩa.' },
            {
              key: 'd',
              text: 'レギュラー',
              meaningVi: 'cầu thủ chính thức (regular)',
              noteVi: 'Đúng: チームのレギュラーになって試合に出た = trở thành thành viên chính thức của đội và ra sân.',
            },
          ],
        },
        {
          id: 'mimi-u05-6-4',
          number: 4,
          prompt: 'テストでクラス(___)の{成績|せいせき}をとった。',
          translationVi: 'Tôi đã đạt thành tích đứng đầu lớp trong bài kiểm tra.',
          correctKey: 'b',
          grammarPoint: 'クラストップ: đứng nhất lớp / dẫn đầu lớp',
          explanationVi:
            '「トップ」 (top) nghĩa là vị trí đứng đầu, hạng nhất (クラストップの成績をとる = đạt điểm đứng nhất lớp).',
          options: [
            { key: 'a', text: 'レギュラー', meaningVi: 'chính thức, thường lệ', noteVi: 'Không dùng クラスレギュラーの成績.' },
            {
              key: 'b',
              text: 'トップ',
              meaningVi: 'đứng đầu, hạng nhất (top)',
              noteVi: 'Đúng: クラストップの成績 = thành tích đứng nhất lớp.',
            },
            { key: 'c', text: 'コントロール', meaningVi: 'điều khiển', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'メーター', meaningVi: 'đồng hồ đo', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u05-6-5',
          number: 5,
          prompt: '(___)がきつくてスカートが{入|はい}らない。',
          translationVi: 'Vòng eo bị chật quá nên tôi không mặc vừa chiếc váy.',
          correctKey: 'a',
          grammarPoint: 'ウエストがきつい: phần eo bị chật',
          explanationVi:
            '「ウエスト」 (waist) là vòng eo / cạp quần váy. Cụm 「ウエストがきつくてスカートが入らない」 diễn tả phần eo chật nên không kéo vừa váy.',
          options: [
            {
              key: 'a',
              text: 'ウエスト',
              meaningVi: 'vòng eo, cạp quần/váy (waist)',
              noteVi: 'Đúng: ウエストがきつくて = vòng eo chật quá nên...',
            },
            { key: 'b', text: 'キャンパス', meaningVi: 'khuôn viên', noteVi: 'Sai nghĩa.' },
            { key: 'c', text: 'トップ', meaningVi: 'đứng đầu', noteVi: 'Sai nghĩa.' },
            { key: 'd', text: 'メーター', meaningVi: 'đồng hồ đo', noteVi: 'Sai nghĩa.' },
          ],
        },
        {
          id: 'mimi-u05-6-6',
          number: 6,
          prompt: 'ロボットはコンピューターで(___)されている。',
          translationVi: 'Robot được điều khiển bằng máy tính.',
          correctKey: 'c',
          grammarPoint: 'コントロールされる: được điều khiển / kiểm soát',
          explanationVi:
            '「コントロールする」 (điều khiển) ở thể bị động là 「コントロールされている」 (đang được điều khiển bằng máy tính).',
          options: [
            { key: 'a', text: 'レギュラー', meaningVi: 'chính thức', noteVi: 'Không chia dạng レギュラーされる.' },
            { key: 'b', text: 'トップ', meaningVi: 'đứng đầu', noteVi: 'Không chia dạng トップされる.' },
            {
              key: 'c',
              text: 'コントロール',
              meaningVi: 'điều khiển, kiểm soát (control)',
              noteVi: 'Đúng: コンピューターでコントロールされている = được điều khiển bởi máy tính.',
            },
            { key: 'd', text: 'ウエスト', meaningVi: 'vòng eo', noteVi: 'Sai nghĩa.' },
          ],
        },
      ],
    },
  ],
};
