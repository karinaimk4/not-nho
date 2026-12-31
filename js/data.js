// Giáo trình. Mỗi bài: t = tên, s = các bước [tiêu đề, giải thích, khuông nhạc], q = nguồn câu hỏi.
// Câu hỏi tự sinh: ['n',khóa,thấp,cao,tỉ_lệ_dấu_hóa] tên nốt | ['p',...] bấm phím | ['i',tối_đa] quãng | ['c',[loại],đảo] hợp âm | ['k'] hóa biểu
// Câu viết tay: X(câu hỏi, đáp án đúng, [đáp án sai], giải thích, khuông nhạc)
const X = (q, a, w, why, st) => ['x', q, a, w, why, st];
const COURSE = [
{ t: 'Làm quen khuông nhạc', d: 'Khóa Son và các nốt tay phải', l: [
  { t: 'Khuông nhạc là gì', s: [
    ['5 dòng và 4 khe', 'Nhạc được viết trên 5 dòng kẻ. Giữa các dòng là 4 khe. Luôn đếm từ dưới lên: dòng 1 ở dưới cùng, dòng 5 ở trên cùng.', { s: 'E4/1 F5/1' }],
    ['Càng cao thì tiếng càng cao', 'Nốt nằm càng cao trên khuông thì âm càng cao, trên đàn là đi về bên phải. Đọc từ trái sang phải như đọc chữ.', { s: 'E4/4 G4/4 B4/4 D5/4 F5/4', kb: 1 }],
    ['Bước và nhảy', 'Từ dòng sang khe sát bên là đi một bước, tức là phím trắng liền kề. Từ dòng sang dòng là nhảy qua một phím.', { s: 'E4/4 F4/4 G4/4 | E4/4 G4/4 B4/4', kb: 1 }]],
    q: [X('Khuông nhạc có mấy dòng kẻ?', '5', ['4', '6', '7'], '5 dòng, 4 khe.'), X('Đếm dòng bắt đầu từ đâu?', 'Từ dưới lên', ['Từ trên xuống', 'Từ giữa ra'], 'Dòng 1 luôn là dòng dưới cùng.'), X('Nốt cao hơn trên khuông thì nằm ở đâu trên đàn?', 'Bên phải', ['Bên trái', 'Phím đen'], 'Càng sang phải tiếng càng cao.'), X('Nốt thứ hai so với nốt thứ nhất thì sao?', 'Cao hơn', ['Thấp hơn', 'Bằng nhau'], 'Nó nằm cao hơn trên khuông.', { s: 'G4/4 D5/4' }), X('Hai nốt này là bước hay nhảy?', 'Bước, hai phím trắng kề nhau', ['Nhảy qua một phím', 'Cùng một phím'], 'Từ dòng sang khe sát bên là một bước.', { s: 'G4/4 A4/4' })] },
  { t: 'Khóa Son và 7 tên nốt', s: [
    ['7 tên lặp đi lặp lại', 'Chỉ có 7 tên: Đồ Rê Mi Pha Son La Si, rồi quay lại Đồ. Bản nhạc quốc tế ghi bằng chữ: C D E F G A B.', { s: 'C4/4 D4/4 E4/4 F4/4 G4/4 A4/4 B4/4 C5/4', kb: 1 }],
    ['Khóa Son chỉ chỗ nốt Son', 'Ký hiệu to ở đầu khuông là khóa Son. Vòng xoắn của nó ôm lấy dòng 2, nên nốt ở dòng 2 là Son. Từ đó đếm ra mọi nốt khác. Khóa Son thường dành cho tay phải.', { s: 'G4/1', kb: 1 }]],
    q: [X('Sau nốt Si là nốt gì?', 'Đồ', ['Rê', 'La', 'Son'], 'Hết 7 nốt thì quay lại Đồ.'), X('Chữ G là nốt gì?', 'Son', ['Đồ', 'Mi', 'La'], 'C Đồ, D Rê, E Mi, F Pha, G Son, A La, B Si.'), X('Chữ A là nốt gì?', 'La', ['Đồ', 'Si', 'Pha'], 'A là La, B là Si, C mới là Đồ.'), X('Khóa Son ôm dòng mấy?', 'Dòng 2', ['Dòng 1', 'Dòng 3', 'Dòng 4'], 'Dòng 2 là nốt Son.', { s: 'G4/1' }), X('Khóa Son thường cho tay nào?', 'Tay phải', ['Tay trái'], 'Tay phải chơi vùng cao.')] },
  { t: 'Nốt nằm trên dòng', s: [['Mi Son Si Rê Pha', 'Từ dòng 1 lên dòng 5: Mi, Son, Si, Rê, Pha. Mẹo nhớ: Mèo Sợ Sấm Rúc Phòng.', { s: 'E4/4 G4/4 B4/4 D5/4 F5/4', kb: 1 }]], q: [['nl', 't', 30, 38]] },
  { t: 'Nốt nằm trong khe', s: [['Pha La Đồ Mi', 'Từ khe 1 lên khe 4: Pha, La, Đồ, Mi. Mẹo nhớ: Phở Là Đỉnh Mà.', { s: 'F4/4 A4/4 C5/4 E5/4', kb: 1 }]], q: [['ns', 't', 31, 37], ['n', 't', 30, 38]] },
  { t: 'Đồ giữa và phím đàn', s: [
    ['Tìm Đồ trên đàn', 'Phím đen đi theo cụm 2 và cụm 3. Đồ là phím trắng ngay bên trái cụm 2 phím đen. Đồ gần giữa đàn nhất gọi là Đồ giữa (C4).', { s: 'C4/1', kb: 1 }],
    ['Đồ giữa có dòng kẻ phụ', 'Đồ giữa thấp hơn khuông khóa Son nên có thêm một vạch ngắn riêng. Rê thì nằm ngay dưới dòng 1.', { s: 'C4/4 D4/4 E4/4', kb: 1 }]], q: [['p', 't', 28, 38], ['n', 't', 28, 32]] },
  { t: 'Đọc bằng mốc, không đếm', s: [
    ['3 cột mốc', 'Đừng đếm từng dòng, chậm lắm. Thuộc lòng 3 mốc: Đồ giữa, Son ở dòng 2, Đồ ở khe 3. Nốt nào cũng chỉ cách một mốc vài bước.', { s: 'C4/1 G4/1 C5/1', kb: 1 }],
    ['Đọc theo hình', 'Khi các nốt đi liền nhau thì chỉ cần đọc tên nốt đầu rồi nhìn hướng: lên, xuống, bước hay nhảy. Người đọc nhanh đọc hình chứ không đọc từng tên.', { s: 'G4/4 A4/4 B4/4 C5/4 | C5/4 A4/4 F4/4 D4/4', kb: 1 }]], q: [['n', 't', 28, 40], ['p', 't', 28, 40]] }] },
{ t: 'Nhịp cơ bản', d: 'Nốt dài ngắn, dấu lặng, số chỉ nhịp', l: [
  { t: 'Nốt tròn, trắng, đen', s: [
    ['Hình dáng cho biết độ dài', 'Trong nhịp 4/4: nốt tròn 4 phách, nốt trắng 2 phách, nốt đen 1 phách. Phách là tiếng đập đều như nhịp chân.', { s: 'C5/1 | C5/2 C5/2 | C5/4 C5/4 C5/4 C5/4' }],
    ['Đếm thành tiếng', 'Vỗ tay đều và đếm 1 2 3 4. Nốt trắng thì đánh ở 1, giữ hết 2. Bấm nghe để thấy độ dài.', { s: 'G4/4 G4/4 G4/2 | A4/2 G4/2 | C5/1' }]],
    q: [X('Nốt này mấy phách?', '2', ['1', '4', '½'], 'Đầu rỗng có đuôi là nốt trắng, 2 phách.', { s: 'B4/2' }), X('Nốt này mấy phách?', '4', ['2', '1', '3'], 'Đầu rỗng không đuôi là nốt tròn, 4 phách.', { s: 'B4/1' }), X('Nốt này mấy phách?', '1', ['2', '4', '½'], 'Đầu đặc có đuôi là nốt đen.', { s: 'B4/4' }), X('Một nốt tròn bằng mấy nốt trắng?', '2', ['1', '3', '4'], '4 phách chia 2 bằng 2.'), X('Tổng cộng mấy phách?', '4', ['3', '5', '2'], '2 + 1 + 1 = 4.', { s: 'G4/2 A4/4 B4/4' })] },
  { t: 'Móc đơn, móc kép', s: [
    ['Chia đôi phách', 'Nốt móc đơn dài nửa phách. Hai nốt đứng cạnh nhau thì nối bằng một xà ngang. Đếm: 1 và 2 và.', { s: 'C5/8 r/8 | C5/8 C5/8_ D5/8 D5/8_' }],
    ['Chia tư phách', 'Móc kép có 2 móc hoặc 2 xà ngang, dài một phần tư phách. Bốn móc kép vừa một phách. Đếm đều 4 tiếng: tá ca ti ca.', { s: 'C5/16 D5/16_ E5/16_ F5/16_ G5/4' }],
    ['Các cụm hay gặp', 'Đọc cả cụm một lần thay vì từng nốt. Đây là: hai móc kép với một móc đơn, và một móc đơn với hai móc kép. Mỗi cụm đúng một phách.', { s: 'G4/16 G4/16_ A4/8_ G4/8 A4/16_ B4/16_' }]],
    q: [X('Mấy nốt móc đơn thì vừa một phách?', '2', ['1', '3', '4'], 'Mỗi nốt nửa phách.'), X('Mấy nốt móc kép thì vừa một phách?', '4', ['2', '3', '8'], 'Mỗi nốt một phần tư phách.'), X('Cụm này dài mấy phách?', '1', ['2', '½', '4'], '¼ + ¼ + ½ = 1.', { s: 'G4/16 A4/16_ B4/8_' }), X('Tổng cộng mấy phách?', '3', ['2', '4', '5'], 'Hai cặp móc đơn là 2 phách, thêm nốt đen là 3.', { s: 'G4/8 A4/8_ B4/8 A4/8_ G4/4' }), X('Hai xà ngang nghĩa là nốt gì?', 'Móc kép', ['Móc đơn', 'Nốt đen', 'Nốt trắng'], 'Một xà là móc đơn, hai xà là móc kép.')] },
  { t: 'Dấu lặng', s: [
    ['Im lặng cũng có độ dài', 'Mỗi loại nốt có một dấu lặng tương ứng. Lần lượt: lặng tròn 4 phách, lặng trắng 2, lặng đen 1, lặng đơn ½, lặng kép ¼.', { s: 'r/1 r/2 r/4 r/8 r/16' }],
    ['Phân biệt tròn và trắng', 'Lặng tròn treo dưới dòng 4, lặng trắng ngồi trên dòng 3. Lặng tròn còn dùng để nghỉ nguyên một ô nhịp bất kể nhịp gì.', { s: 'r/1 | r/2 r/2' }]],
    q: [X('Dấu lặng này mấy phách?', '1', ['2', '½', '4'], 'Hình ngoằn ngoèo là lặng đen.', { s: 'r/4' }), X('Dấu lặng này mấy phách?', '2', ['4', '1', '½'], 'Ngồi trên dòng 3 là lặng trắng.', { s: 'r/2' }), X('Dấu lặng này mấy phách?', '4', ['2', '1', '½'], 'Treo dưới dòng 4 là lặng tròn.', { s: 'r/1' }), X('Dấu lặng này mấy phách?', '½', ['1', '¼', '2'], 'Một móc là lặng đơn.', { s: 'r/8' }), X('Tổng cộng mấy phách?', '4', ['3', '2', '5'], '1 + 1 + 2 = 4, phần lặng vẫn tính.', { s: 'G4/4 r/4 G4/2' })] },
  { t: 'Ô nhịp và số chỉ nhịp', s: [
    ['Số trên, số dưới', 'Vạch dọc chia nhạc thành các ô nhịp. Số trên là mấy phách mỗi ô, số dưới là loại nốt tính một phách: số 4 là nốt đen. 4/4 là 4 phách đen mỗi ô.', { s: 'C4/4 E4/4 G4/4 E4/4 | C4/2 C4/2', m: '4/4' }],
    ['Nhịp 3/4', '3 phách mỗi ô, phách 1 mạnh, 2 và 3 nhẹ. Đây là nhịp của điệu valse. Gặp chữ C to ở chỗ số chỉ nhịp thì đó là 4/4.', { s: 'C4/4!ac E4/4 G4/4 | C5/4!ac G4/4 E4/4', m: '3/4' }]],
    q: [X('Bản này mỗi ô có mấy phách?', '3', ['4', '2', '6'], 'Số trên cho biết số phách.', { s: 'C5/4 C5/4 C5/4', m: '3/4' }), X('Số dưới là 4 nghĩa là gì?', 'Nốt đen tính 1 phách', ['Mỗi ô 4 phách', 'Chơi 4 lần', 'Nốt tròn tính 1 phách'], 'Số dưới là loại nốt.'), X('Ô nhịp 4/4 này còn thiếu mấy phách?', '1', ['2', '3', '½'], '2 + 1 = 3, thiếu 1.', { s: 'G4/2 A4/4', m: '4/4' }), X('Trong 4/4, phách nào mạnh nhất?', 'Phách 1', ['Phách 2', 'Phách 3', 'Phách 4'], 'Phách đầu ô luôn mạnh nhất.'), X('Ô 2/4 chứa được mấy nốt móc đơn?', '4', ['2', '6', '8'], '2 phách, mỗi phách 2 móc đơn.')] },
  { t: 'Dấu chấm và dấu nối', s: [
    ['Dấu chấm: thêm một nửa', 'Chấm sau nốt làm nốt dài thêm một nửa. Trắng chấm: 2 + 1 = 3. Đen chấm: 1 + ½ = 1½.', { s: 'G4/2. A4/4 | G4/4. A4/8 G4/2' }],
    ['Dấu nối: cộng lại', 'Vòng cung nối hai nốt cùng cao độ: chỉ đánh nốt đầu, giữ luôn sang nốt sau. Hay dùng khi nốt kéo qua vạch nhịp.', { s: 'G4/2 C5/2~ | C5/4 G4/2.' }]],
    q: [X('Nốt này mấy phách?', '3', ['2', '2½', '4'], '2 + 1 = 3.', { s: 'G4/2.' }), X('Nốt này mấy phách?', '1½', ['1', '2', '3'], '1 + ½.', { s: 'G4/4.' }), X('Đánh mấy lần?', '1 lần, giữ 3 phách', ['2 lần', '1 lần, giữ 2 phách'], 'Dấu nối cộng độ dài: 2 + 1.', { s: 'C5/2~ C5/4' }), X('Sau nốt đen chấm thường gặp nốt gì để đủ 2 phách?', 'Móc đơn', ['Nốt đen', 'Nốt trắng', 'Móc kép'], '1½ + ½ = 2.'), X('Tổng cộng mấy phách?', '4', ['3', '3½', '5'], '1½ + ½ + 2.', { s: 'G4/4. A4/8 B4/2' })] }] },
{ t: 'Khóa Fa và hai tay', d: 'Tay trái, khuông đôi, dòng kẻ phụ', l: [
  { t: 'Khóa Fa', s: [
    ['Hai chấm ôm dòng Pha', 'Khóa Fa dành cho vùng trầm, thường là tay trái. Hai chấm kẹp dòng 4, dòng đó là Pha.', { s: 'F3/1', c: 'b', kb: 1 }],
    ['5 nốt trên dòng', 'Từ dưới lên: Son, Si, Rê, Pha, La. Mẹo nhớ: Sáng Sớm Rán Phồng Lên.', { s: 'G2/4 B2/4 D3/4 F3/4 A3/4', c: 'b', kb: 1 }],
    ['4 nốt trong khe', 'Từ dưới lên: La, Đồ, Mi, Son. Mẹo nhớ: Lấy Đũa Múc Súp.', { s: 'A2/4 C3/4 E3/4 G3/4', c: 'b', kb: 1 }]], q: [['nl', 'b', 18, 26], ['ns', 'b', 19, 25], ['n', 'b', 18, 26]] },
  { t: 'Mốc của tay trái', s: [['Đồ, Pha, Đồ giữa', 'Ba mốc: Đồ ở khe 2, Pha ở dòng 4, Đồ giữa ở dòng kẻ phụ phía trên. Đừng đọc khóa Fa bằng cách quy từ khóa Son, sẽ chậm mãi. Tập nhận mặt trực tiếp.', { s: 'C3/1 F3/1 C4/1', c: 'b', kb: 1 }]], q: [['n', 'b', 18, 28], ['p', 'b', 16, 28]] },
  { t: 'Khuông đôi', s: [
    ['Hai tay cùng lúc', 'Piano dùng hai khuông nối bằng dấu ngoặc: trên cho tay phải, dưới cho tay trái. Nốt thẳng hàng dọc thì đánh cùng lúc.', { s: 'E5/4&C3/2 D5/4& C5/2&G3/2', c: 'g', kb: 1, m: '4/4' }],
    ['Đọc từ dưới lên', 'Ở mỗi thời điểm, nhìn nốt trầm nhất trước rồi quét lên. Nốt trầm cho biết hợp âm và chỗ đặt tay trái.', { s: 'C5+E5/2&C3+G3/2 B4+D5/2&G2+G3/2', c: 'g', kb: 1 }]],
    q: [X('Khuông dưới thường cho tay nào?', 'Tay trái', ['Tay phải'], 'Khuông dưới, khóa Fa, tay trái.'), X('Hai nốt thẳng hàng dọc thì sao?', 'Đánh cùng lúc', ['Trên trước dưới sau', 'Dưới trước trên sau'], 'Trục dọc là cùng thời điểm.', { s: 'G4/4&C3/4', c: 'g' }), X('Tay trái đánh nốt gì?', 'Son', ['Mi', 'Đồ', 'Si'], 'Khe 4 khóa Fa là Son.', { s: 'E5/1&G3/1', c: 'g' }), X('Đọc cột dọc nên bắt đầu từ đâu?', 'Nốt trầm nhất', ['Nốt cao nhất', 'Nốt giữa'], 'Nốt trầm là nền của hợp âm.'), ['n', 'b', 18, 28], ['n', 't', 28, 38]] },
  { t: 'Dòng kẻ phụ', s: [
    ['Vươn ra ngoài khuông', 'Nốt quá cao hoặc quá thấp có thêm vạch ngắn. Trên khóa Son: dòng phụ 1 là La, dòng phụ 2 là Đồ cao, dòng phụ 3 là Mi.', { s: 'A5/4 C6/4 E6/4', kb: 1 }],
    ['Phía dưới khóa Fa', 'Dòng phụ 1 bên dưới là Mi, dòng phụ 2 là Đồ trầm. Học thuộc các mốc Đồ để không phải đếm.', { s: 'E2/4 C2/4', c: 'b', kb: 1 }]], q: [['n', 't', 39, 44], ['n', 'b', 14, 18], ['n', 't', 25, 29], ['p', 't', 38, 42]] }] },
{ t: 'Thăng, giáng, hóa biểu', d: 'Phím đen và giọng của bản nhạc', l: [
  { t: 'Nửa cung và nguyên cung', s: [['Khoảng cách nhỏ nhất', 'Hai phím sát nhau, tính cả phím đen, cách nhau nửa cung. Hai nửa cung là một cung. Mi với Pha và Si với Đồ không có phím đen ở giữa nên chỉ cách nửa cung.', { s: 'E4/4 F4/4 | B4/4 C5/4 | C4/4 D4/4', kb: 1 }]],
    q: [X('Mi tới Pha cách bao nhiêu?', 'Nửa cung', ['Một cung', 'Một cung rưỡi'], 'Không có phím đen ở giữa.'), X('Đồ tới Rê cách bao nhiêu?', 'Một cung', ['Nửa cung', 'Hai cung'], 'Có một phím đen ở giữa.'), X('Cặp nào cách nửa cung?', 'Si và Đồ', ['La và Si', 'Pha và Son', 'Rê và Mi'], 'Si Đồ và Mi Pha là hai cặp đặc biệt.'), X('Một cung bằng mấy nửa cung?', '2', ['1', '3', '4'], 'Hai nửa là một.')] },
  { t: 'Dấu thăng, giáng, bình', s: [
    ['Lên hoặc xuống nửa cung', '♯ thăng: lên phím sát bên phải. ♭ giáng: xuống phím sát bên trái. ♮ bình: hủy thăng giáng, về phím trắng.', { s: 'F4/4 F#4/4 | B4/4 Bb4/4 | F#4/4 Fn4/4', kb: 1 }],
    ['Có hiệu lực hết ô nhịp', 'Dấu hóa đặt trước nốt nào thì giữ cho nốt đó ở đúng độ cao đó đến hết ô nhịp. Qua vạch nhịp là hết. Ở đây cả hai nốt Pha trong ô đầu đều thăng.', { s: 'F#4/4 G4/4 F4/4 G4/4 | F4/1', kb: 1 }],
    ['Một phím, hai tên', 'Đồ thăng và Rê giáng là cùng một phím. Bản khó còn có thăng kép (dấu x) và giáng kép: đi hai nửa cung.', { s: 'C#5/2 Db5/2 | F##4/2 Bbb4/2', kb: 1 }]], q: [['n', 't', 28, 38, 1], ['p', 't', 28, 38, 1], X('Nốt cuối trong ô là gì?', 'Pha thăng', ['Pha', 'Pha giáng'], 'Dấu hóa còn hiệu lực đến hết ô nhịp.', { s: 'F#4/4 A4/4 G4/4 F4/4' }), X('Nốt cuối là gì?', 'Si', ['Si giáng', 'Si thăng'], 'Qua vạch nhịp thì dấu hóa hết hiệu lực.', { s: 'Bb4/2 A4/2 | B4/2' }), X('Rê giáng cùng phím với nốt nào?', 'Đồ thăng', ['Rê thăng', 'Mi giáng', 'Si'], 'Hai tên của một phím đen.')] },
  { t: 'Hóa biểu', s: [
    ['Dấu hóa ở đầu khuông', 'Các dấu ngay sau khóa nhạc áp dụng cho mọi nốt cùng tên, ở mọi quãng tám, tới khi đổi hóa biểu. Một dấu thăng ở Pha: thấy Pha là đánh Pha thăng.', { s: 'G4/4 A4/4 B4/4 C5/4 | D5/4 E5/4 F5/4 G5/4', k: 1, kb: 1 }],
    ['Thứ tự luôn cố định', 'Thăng: Pha Đồ Son Rê La Mi Si. Giáng thì ngược lại: Si Mi La Rê Son Đồ Pha. Có 3 thăng thì chắc chắn là Pha, Đồ, Son.', { s: 'A4/1', k: 3 }]],
    q: [X('Hóa biểu này thì nốt nào thăng?', 'Pha', ['Đồ', 'Son', 'Si'], 'Thăng đầu tiên luôn là Pha.', { s: 'r/1', k: 1 }), X('Hóa biểu 2 giáng là những nốt nào?', 'Si và Mi', ['Pha và Đồ', 'Si và La', 'Mi và La'], 'Giáng theo thứ tự Si Mi La Rê.', { s: 'r/1', k: -2 }), X('Nốt này đánh phím gì?', 'Pha thăng', ['Pha', 'Mi'], 'Hóa biểu có Pha thăng.', { s: 'F4/1', k: 2 }), X('Nốt này đánh phím gì?', 'Mi giáng', ['Mi', 'Rê'], 'Hóa biểu 3 giáng: Si, Mi, La.', { s: 'E5/1', k: -3 }), X('Dấu thăng thứ 4 là nốt nào?', 'Rê', ['La', 'Son', 'Mi'], 'Pha Đồ Son Rê.', { s: 'r/1', k: 4 })] },
  { t: 'Đoán giọng từ hóa biểu', s: [
    ['Có dấu thăng', 'Lấy dấu thăng cuối, lên nửa cung là tên giọng trưởng. 2 thăng: cuối là Đồ thăng, lên nửa cung là Rê trưởng.', { s: 'D4+F4+A4/1', k: 2, kb: 1 }],
    ['Có dấu giáng', 'Giọng trưởng là tên của dấu giáng áp chót. 3 giáng: Si Mi La, áp chót là Mi giáng, nên là Mi giáng trưởng. Riêng 1 giáng là Pha trưởng. Không dấu là Đô trưởng.', { s: 'E4+G4+B4/1', k: -3, kb: 1 }],
    ['Giọng thứ song song', 'Mỗi hóa biểu còn dùng cho một giọng thứ, thấp hơn một cung rưỡi: Đô trưởng đi với La thứ. Nốt trầm cuối bản thường cho biết là giọng nào.', { s: 'A3+C4+E4/1 C4+E4+G4/1', kb: 1 }]], q: [['k']] }] },
{ t: 'Quãng', d: 'Đọc bằng khoảng cách thay vì từng nốt', l: [
  { t: 'Quãng 2 và 3', s: [['Đếm cả hai đầu', 'Quãng là khoảng cách giữa hai nốt, tính cả hai đầu. Đồ tới Rê là quãng 2, Đồ tới Mi là quãng 3. Quãng 3: hai dòng liền nhau hoặc hai khe liền nhau.', { s: 'G4/4 A4/4 G4+A4/2 | G4/4 B4/4 G4+B4/2', kb: 1 }]], q: [['i', 3], ['i', 4]] },
  { t: 'Quãng 4 và 5', s: [['Nhìn dòng với khe', 'Quãng lẻ (3, 5, 7): dòng với dòng hoặc khe với khe. Quãng chẵn (2, 4, 6, 8): dòng với khe. Quãng 5 cách một dòng hoặc một khe ở giữa.', { s: 'C4+F4/2 C4+G4/2 | F4+B4/2 F4+C5/2', kb: 1 }]], q: [['i', 5]] },
  { t: 'Quãng 6, 7, 8', s: [['Quãng tám là bàn tay mở', 'Quãng 8 là cùng tên nốt, tay mở rộng. Quãng 7 cách hai dòng hoặc hai khe ở giữa, quãng 6 hẹp hơn một bước.', { s: 'D4+B4/2 D4+C5/2 D4+D5/1', kb: 1 }]], q: [['i', 8], ['i', 8]] },
  { t: 'Trưởng, thứ, đúng', s: [
    ['Cùng số nhưng khác màu', 'Quãng 3 trưởng: 4 nửa cung, nghe sáng. Quãng 3 thứ: 3 nửa cung, nghe buồn. Quãng 5 đúng: 7 nửa cung. Quãng 4 đúng: 5 nửa cung.', { s: 'C4+E4/2 C4+Eb4/2 | C4+G4/2 C4+F4/2', kb: 1 }],
    ['Quãng căng', '6 nửa cung là quãng 4 tăng hoặc 5 giảm, nghe chói và muốn đi tiếp. Nó tạo ra lực kéo của hợp âm bảy.', { s: 'F4+B4/2 E4+C5/2', kb: 1 }]],
    q: [X('Quãng 3 trưởng có mấy nửa cung?', '4', ['3', '5', '2'], 'Đồ tới Mi.'), X('Quãng 3 thứ có mấy nửa cung?', '3', ['4', '2', '5'], 'La tới Đồ.'), X('Đây là quãng gì?', 'Quãng 3 thứ', ['Quãng 3 trưởng', 'Quãng 4 đúng'], 'Rê tới Pha là 3 nửa cung.', { s: 'D4+F4/1' }), X('Đây là quãng gì?', 'Quãng 3 trưởng', ['Quãng 3 thứ', 'Quãng 5 đúng'], 'Son tới Si là 4 nửa cung.', { s: 'G4+B4/1' }), X('Quãng 5 đúng có mấy nửa cung?', '7', ['5', '6', '8'], 'Đồ tới Son.')] }] },
{ t: 'Gam', d: 'Trưởng, thứ và các bậc', l: [
  { t: 'Gam trưởng', s: [
    ['Công thức', 'Một, một, nửa, một, một, một, nửa (cung). Áp vào Đồ thì toàn phím trắng. Áp vào Son thì phải thăng Pha, đó là lý do hóa biểu tồn tại.', { s: 'C4/8 D4/8_ E4/8 F4/8_ G4/8 A4/8_ B4/8 C5/8_', kb: 1 }],
    ['Nhận ra gam trong bản nhạc', 'Một dãy nốt đi liền nhau thường chỉ là gam. Nhìn nốt đầu, nốt cuối, hóa biểu rồi để tay tự chạy với ngón quen.', { s: 'D4/16 E4/16_ F4/16_ G4/16_ A4/16 B4/16_ C5/16_ D5/16_', k: 2, kb: 1 }]],
    q: [X('Công thức gam trưởng?', '1 1 ½ 1 1 1 ½', ['1 ½ 1 1 ½ 1 1', '1 1 1 ½ 1 1 ½', '½ 1 1 1 ½ 1 1'], 'Nửa cung ở giữa bậc 3-4 và 7-8.'), X('Gam Son trưởng thăng nốt nào?', 'Pha', ['Đồ', 'Son', 'Không nốt nào'], '1 thăng là Pha.'), X('Gam Pha trưởng giáng nốt nào?', 'Si', ['Mi', 'La', 'Pha'], '1 giáng là Si.'), X('Đoạn này là gam gì?', 'Rê trưởng', ['Son trưởng', 'Đô trưởng'], 'Hai thăng, chạy từ Rê tới Rê.', { s: 'D4/8 E4/8_ F4/8_ G4/8_ A4/8 B4/8_ C5/8_ D5/8_', k: 2 })] },
  { t: 'Gam thứ', s: [
    ['Thứ tự nhiên', 'Công thức: một, nửa, một, một, nửa, một, một. La thứ toàn phím trắng.', { s: 'A3/8 B3/8_ C4/8 D4/8_ E4/8 F4/8_ G4/8 A4/8_', kb: 1 }],
    ['Thứ hòa thanh', 'Bậc 7 được nâng nửa cung để kéo về nốt chủ. Vì vậy bản giọng thứ hay có một dấu hóa lặp đi lặp lại. La thứ thì đó là Son thăng.', { s: 'A3/8 B3/8_ C4/8 D4/8_ E4/8 F4/8_ G#4/8 A4/8_', kb: 1 }],
    ['Thứ giai điệu', 'Đi lên nâng cả bậc 6 và 7, đi xuống trả về như cũ. Gặp dấu hóa kiểu này thì không phải đổi giọng.', { s: 'E4/8 F#4/8_ G#4/8_ A4/8_ Gn4/8 Fn4/8_ E4/8_', kb: 1 }]],
    q: [X('La thứ hòa thanh nâng nốt nào?', 'Son', ['Pha', 'Đồ', 'Rê'], 'Bậc 7 của La là Son.'), X('La thứ có chung hóa biểu với giọng nào?', 'Đô trưởng', ['La trưởng', 'Son trưởng', 'Pha trưởng'], 'Hai giọng song song.'), X('Mi thứ có chung hóa biểu với giọng nào?', 'Son trưởng', ['Mi trưởng', 'Đô trưởng', 'Rê trưởng'], 'Từ Son xuống một cung rưỡi là Mi.'), X('Thứ hòa thanh nâng bậc mấy?', 'Bậc 7', ['Bậc 6', 'Bậc 3', 'Bậc 5'], 'Nâng bậc 7 để kéo về chủ âm.')] },
  { t: 'Bậc trong gam', s: [['Số La Mã', 'Các bậc ghi I tới VII. Ba bậc quan trọng nhất: I là nhà, V kéo về nhà, IV là đi chơi. Trong Đô trưởng: I là Đồ, IV là Pha, V là Son. Rất nhiều bài chỉ xoay quanh các bậc này.', { s: 'C4+E4+G4/2!b:I F4+A4+C5/2!b:IV G4+B4+D5/2!b:V C4+E4+G4/2!b:I', kb: 1 }]],
    q: [X('Trong Đô trưởng, bậc V là gì?', 'Son', ['Pha', 'La', 'Mi'], 'Đồ Rê Mi Pha Son.'), X('Trong Son trưởng, bậc IV là gì?', 'Đồ', ['Rê', 'Si', 'La'], 'Son La Si Đồ.'), X('Trong Pha trưởng, bậc V là gì?', 'Đồ', ['Si giáng', 'Son', 'Rê'], 'Pha Son La Si♭ Đồ.'), X('Bậc nào kéo mạnh về I?', 'V', ['II', 'III', 'VI'], 'V về I là cách kết phổ biến nhất.')] }] },
{ t: 'Hợp âm', d: 'Nhìn chồng nốt là biết tên', l: [
  { t: 'Hợp âm ba nốt', s: [
    ['Chồng quãng 3', 'Hợp âm là nhiều nốt đánh cùng lúc. Dạng gốc trông như người tuyết: ba nốt đều trên dòng hoặc đều trong khe. Nốt dưới cùng là tên hợp âm.', { s: 'C4+E4+G4/2 D4+F4+A4/2 | E4+G4+B4/2 F4+A4+C5/2', kb: 1 }],
    ['Trưởng và thứ', 'Trưởng: 4 rồi 3 nửa cung, ghi C. Thứ: 3 rồi 4 nửa cung, ghi Cm. Chỉ khác nốt giữa.', { s: 'C4+E4+G4/2 C4+Eb4+G4/2', kb: 1 }]], q: [['c', ['M', 'm']]] },
  { t: 'Thể đảo', s: [
    ['Xếp lại thứ tự', 'Đưa nốt gốc lên trên thì thành đảo 1, đưa tiếp nốt 3 lên thì thành đảo 2. Tên hợp âm không đổi, tay di chuyển ít hơn.', { s: 'C4+E4+G4/2!b:gốc E4+G4+C5/2!b:đảo_1 G4+C5+E5/2!b:đảo_2', kb: 1 }],
    ['Tìm nốt gốc nhanh', 'Hợp âm ba nốt bị đảo sẽ có một quãng 4. Nốt phía trên của quãng 4 chính là nốt gốc.', { s: 'E4+G4+C5/2 G4+C5+E5/2', kb: 1 }]], q: [['c', ['M', 'm'], 1]] },
  { t: 'Hợp âm bảy', s: [
    ['Thêm một quãng 3', 'Bốn nốt chồng nhau. G7 là Son Si Rê Pha, rất hay đứng trước C. Cmaj7 mơ màng, Dm7 dịu.', { s: 'G4+B4+D5+F5/2 C4+E4+G4+B4/2 D4+F4+A4+C5/2', kb: 1 }],
    ['Khi bị đảo', 'Hợp âm bảy bị đảo sẽ có hai nốt dính sát nhau (quãng 2). Nốt phía trên của cặp dính đó là nốt gốc.', { s: 'B3+D4+F4+G4/2 D4+F4+G4+B4/2', kb: 1 }]], q: [['c', ['7', 'M7', 'm7']]] },
  { t: 'Giảm, tăng, treo', s: [['Ba màu đặc biệt', 'Giảm (dim): 3 + 3 nửa cung, căng. Tăng (aug): 4 + 4, lơ lửng. Treo (sus4): thay nốt 3 bằng nốt 4, thường mở về hợp âm trưởng.', { s: 'B3+D4+F4/2 C4+E4+G#4/2 C4+F4+G4/2 C4+E4+G4/2', kb: 1 }]], q: [['c', ['M', 'm', 'dim', 'aug', 'sus4']]] },
  { t: 'Hợp âm rải và kiểu đệm', s: [
    ['Rải là hợp âm tách ra', 'Một chuỗi nốt nhảy quãng 3 và 4 thường là hợp âm rải. Gộp lại trong đầu, đặt sẵn cả bàn tay rồi mới chơi.', { s: 'C4/8 E4/8_ G4/8_ C5/8_ | C4+E4+G4+C5/2', kb: 1 }],
    ['Alberti và bass nhảy', 'Tay trái hay lặp mẫu: thấp, cao, giữa, cao (Alberti), hoặc nốt trầm rồi hợp âm. Nhận ra mẫu là chỉ cần đọc hợp âm mỗi ô.', { s: 'C3/8 G3/8_ E3/8_ G3/8_ B2/8 G3/8_ D3/8_ G3/8_', c: 'b', kb: 1 }]],
    q: [X('Chuỗi này là hợp âm gì?', 'F (Pha trưởng)', ['C (Đô trưởng)', 'Am (La thứ)', 'Dm (Rê thứ)'], 'Gộp lại: Pha La Đồ.', { s: 'F4/8 A4/8_ C5/8_ A4/8_' }), X('Chuỗi này là hợp âm gì?', 'G (Son trưởng)', ['Em (Mi thứ)', 'C (Đô trưởng)', 'D (Rê trưởng)'], 'Gộp lại: Son Si Rê.', { s: 'G2/8 D3/8_ B2/8_ D3/8_', c: 'b' }), X('Kiểu thấp, cao, giữa, cao tên là gì?', 'Bass Alberti', ['Glissando', 'Trill', 'Staccato'], 'Rất hay gặp ở Mozart.'), X('Chuỗi này là hợp âm gì?', 'Am (La thứ)', ['C (Đô trưởng)', 'F (Pha trưởng)', 'Em (Mi thứ)'], 'La Đồ Mi.', { s: 'A3/8 C4/8_ E4/8_ A4/8_' })] }] },
{ t: 'Nhịp khó', d: 'Liên ba, 6/8, đảo phách, chọi nhịp', l: [
  { t: 'Liên ba', s: [['Ba nốt trong một phách', 'Số 3 trên cụm nốt: chơi 3 nốt đều nhau trong thời gian của 2. Đếm: một-la-li hai-la-li. Số 5, 6, 7 cũng là chia đều kiểu đó.', { s: 'C5/4 C5/8!x3 D5/8_!t:3 E5/8_!x3 D5/8 C5/8_ C5/4' }]], q: [X('Ba nốt có số 3 này dài mấy phách?', '1', ['1½', '2', '3'], 'Ba móc đơn liên ba vừa đúng một phách.', { s: 'G4/8!x3 A4/8_!t:3 B4/8_!x3' }), X('Không có số 3 thì ba móc đơn dài mấy phách?', '1½', ['1', '2', '3'], '3 × ½.'), X('Số 6 trên cụm móc kép nghĩa là?', '6 nốt đều nhau trong thời gian của 4', ['Chơi 6 lần', 'Dùng 6 ngón', 'Nghỉ 6 phách'], 'Cùng ý với liên ba.')] },
  { t: 'Nhịp 6/8', s: [
    ['Hai phách lớn', '6/8 có 6 móc đơn nhưng cảm nhận là 2 phách lớn, mỗi phách 3 móc đơn. Đếm: MỘT hai ba BỐN năm sáu. Nghe đung đưa.', { s: 'C4/8!ac E4/8_ G4/8_ C5/8!ac G4/8_ E4/8_', m: '6/8' }],
    ['9/8 và 12/8', 'Cùng họ: 9/8 là 3 phách lớn, 12/8 là 4 phách lớn. Mỗi phách lớn bằng một nốt đen chấm.', { s: 'G4/4. A4/8 B4/8_ C5/8_ G4/4.', m: '9/8' }]], q: [X('6/8 cảm nhận mấy phách lớn?', '2', ['6', '3', '4'], 'Hai nhóm ba móc đơn.'), X('Một phách lớn trong 6/8 bằng nốt gì?', 'Đen chấm', ['Đen', 'Trắng', 'Móc đơn'], '3 móc đơn bằng một đen chấm.'), X('12/8 có mấy phách lớn?', '4', ['12', '3', '6'], '12 chia 3.'), X('Ô 6/8 này còn thiếu gì?', 'Một nốt đen chấm', ['Một nốt đen', 'Một nốt trắng'], 'Mới có 3 móc đơn, còn thiếu 3.', { s: 'C4/8 E4/8_ G4/8_', m: '6/8' })] },
  { t: 'Đảo phách', s: [['Nhấn vào chỗ yếu', 'Nốt rơi vào giữa phách rồi kéo qua phách sau. Đếm "1 và 2 và", đánh dấu tiếng nào có nốt. Nhạc pop dùng liên tục.', { s: 'G4/8 C5/4 G4/8 A4/8 C5/4 A4/8', m: '4/4' }]], q: [X('Nốt thứ hai rơi vào đâu?', 'Chữ "và" sau phách 1', ['Phách 2', 'Phách 1', 'Chữ "và" sau phách 2'], 'Nốt đầu chiếm nửa phách.', { s: 'G4/8 C5/4 G4/8', m: '2/4' }), X('Đảo phách là gì?', 'Nhấn vào chỗ vốn nhẹ', ['Chơi nhanh dần', 'Đổi tay', 'Nghỉ một ô'], 'Trọng âm bị dời đi.'), X('Muốn chơi đảo phách chắc thì đếm thế nào?', 'Đếm cả "và" giữa các phách', ['Chỉ đếm phách 1', 'Không đếm'], 'Chia nhỏ thì mới đặt đúng chỗ.')] },
  { t: 'Hai tay khác nhịp', s: [
    ['Chia theo đơn vị nhỏ nhất', 'Khi hai tay khác tiết tấu, tìm nốt ngắn nhất làm đơn vị đếm. Viết số đếm dưới khuông, đánh dấu tay nào vào tiếng nào.', { s: 'E5/4&C3/8 &G3/8_ D5/8&E3/8 C5/8_&G3/8_', c: 'g', kb: 1 }],
    ['3 chọi 2', 'Tay phải 3 nốt, tay trái 2 nốt trong một phách. Thứ tự: cùng, phải, trái, phải. Gõ lên bàn thật chậm theo thứ tự đó cho tới khi tự chạy.', { s: 'G4/8!x3 A4/8_!t:3 B4/8_!x3' }]], q: [X('Một tay 3 nốt, một tay 2 nốt: sau nốt đánh cùng lúc là tay nào?', 'Tay chơi 3 nốt', ['Tay chơi 2 nốt', 'Cả hai tay'], 'Nốt 2 của cụm ba tới ở ⅓, nốt 2 của cụm hai tới ở ½.'), X('Hai tay khác nhịp, nên lấy gì làm đơn vị đếm?', 'Nốt ngắn nhất', ['Nốt dài nhất', 'Nốt cao nhất'], 'Mọi nốt đều quy về đơn vị nhỏ.'), X('3 chọi 2 thì hai tay trùng nhau mấy lần mỗi phách?', '1', ['2', '3', '0'], 'Chỉ trùng ở đầu phách.')] }] },
{ t: 'Ký hiệu trên bản nhạc', d: 'Sắc thái, pedal, lặp lại, hoa mỹ', l: [
  { t: 'To nhỏ', s: [['Từ pp tới ff', 'p là nhỏ, f là to, m là vừa. pp rất nhỏ, mp hơi nhỏ, mf hơi to, ff rất to. Hình < là to dần (cresc.), > kéo dài là nhỏ dần (dim.). sfz là nhấn mạnh đột ngột.', { s: 'G4/4!b:pp G4/4!b:p G4/4!b:mp G4/4!b:mf G4/4!b:f G4/4!b:ff' }]], q: [X('mf nghĩa là gì?', 'Hơi to', ['Rất to', 'Hơi nhỏ', 'Nhanh'], 'm là vừa, f là to.'), X('Cái nào nhỏ nhất?', 'pp', ['p', 'mp', 'mf'], 'Càng nhiều p càng nhỏ.'), X('cresc. nghĩa là gì?', 'To dần', ['Nhỏ dần', 'Chậm dần', 'Nhanh dần'], 'crescendo, hình dấu <.'), X('dim. nghĩa là gì?', 'Nhỏ dần', ['To dần', 'Tắt pedal', 'Chậm lại'], 'diminuendo, hình dấu >.')] },
  { t: 'Nối, ngắt, nhấn', s: [
    ['Dấu quanh nốt', 'Chấm trên hoặc dưới đầu nốt: ngắt gọn (staccato). Dấu >: nhấn. Gạch ngang: giữ đủ và hơi nhấn (tenuto). Đừng nhầm chấm staccato với chấm dôi nằm bên phải nốt.', { s: 'G4/4!st G4/4!ac G4/4!tn G4/4.' }],
    ['Luyến và fermata', 'Vòng cung qua các nốt khác nhau là luyến (legato): chơi liền không hở. Hình con mắt là fermata: ngân lâu tùy ý.', { s: 'E4/4!s F4/4 G4/4 A4/4!e G4/1!fm' }]], q: [X('Dấu chấm này nghĩa là gì?', 'Chơi ngắt', ['Dài thêm một nửa', 'Nhấn mạnh', 'Ngân dài'], 'Chấm ở trên hoặc dưới đầu nốt là staccato.', { s: 'G4/4!st' }), X('Dấu chấm bên phải nốt nghĩa là gì?', 'Dài thêm một nửa', ['Chơi ngắt', 'Nhấn mạnh'], 'Chấm bên phải là chấm dôi.', { s: 'G4/4.' }), X('Vòng cung này là gì?', 'Luyến, chơi liền', ['Nối, chỉ đánh một lần', 'Ngân tự do'], 'Các nốt khác cao độ nên là luyến.', { s: 'G4/4!s A4/4 B4/4!e' }), X('Ký hiệu trên nốt là gì?', 'Fermata, ngân lâu', ['Trill', 'Nhấn', 'Lặp lại'], 'Hình con mắt.', { s: 'G4/1!fm' })] },
  { t: 'Pedal và 8va', s: [
    ['Pedal', 'Ped. là đạp, dấu * là nhả. Bản mới dùng đường ngang, chỗ gấp hình ^ là nhả rồi đạp lại. Thường thay pedal mỗi khi đổi hợp âm.', { s: 'C3+G3/2!b:Ped. E3+C4/2 G2+G3/2!b:*_Ped. D3+B3/2!b:*', c: 'b' }],
    ['8va và 8vb', '8va: chơi cao hơn một quãng tám so với nốt viết. 8vb: thấp hơn một quãng tám. 15ma: cao hơn hai quãng tám. loco là trở lại bình thường.', { s: 'C5/4!t:8va E5/4 G5/4 E5/4!t:loco' }]], q: [X('8va nghĩa là gì?', 'Cao hơn một quãng tám', ['Thấp hơn một quãng tám', 'Lặp 8 lần', 'Nhịp 8'], 'Viết thấp cho dễ đọc, chơi cao.'), X('Dấu * sau Ped. là gì?', 'Nhả pedal', ['Đạp mạnh', 'Lặp lại', 'Nhấn nốt'], 'Ped. đạp, * nhả.'), X('Thường thay pedal khi nào?', 'Khi đổi hợp âm', ['Mỗi nốt', 'Cuối bản', 'Khi chơi to'], 'Để âm của hai hợp âm không lẫn.'), X('loco nghĩa là gì?', 'Trở lại đúng quãng tám đã viết', ['Chơi điên cuồng', 'Chơi nhỏ'], 'Hủy 8va hoặc 8vb.')] },
  { t: 'Dấu lặp lại và đường đi', s: [
    ['Dấu nhắc lại', 'Đoạn giữa hai vạch có chấm thì chơi hai lần. Ngoặc 1. chơi lần đầu, lần sau bỏ qua và vào ngoặc 2.', { s: '|: C4/4 E4/4 G4/4 E4/4 | F4/4 D4/4 C4/2 :|' }],
    ['D.C. và D.S.', 'D.C.: quay về đầu bản. D.S.: quay về dấu segno 𝄋. al Fine: chơi tới chữ Fine. al Coda: chơi tới dấu coda 𝄌 rồi nhảy xuống đoạn Coda. Hãy dò đường đi trước khi chơi.', { s: 'C4/2 G4/2!t:Fine || E4/4 F4/4 G4/2!t:D.C._al_Fine' }]], q: [X('Đoạn này chơi mấy lần?', '2', ['1', '3', '4'], 'Hai vạch có chấm.', { s: '|: C4/4 E4/4 G4/2 :|' }), X('D.C. nghĩa là gì?', 'Quay về đầu bản', ['Quay về dấu segno', 'Kết thúc', 'Chậm lại'], 'Da Capo, từ đầu.'), X('D.S. al Coda thì làm gì?', 'Về segno, tới dấu coda thì nhảy xuống Coda', ['Về đầu, chơi tới hết', 'Bỏ qua Coda'], 'Dal Segno al Coda.'), X('Lần chơi thứ hai thì vào ngoặc nào?', 'Ngoặc 2, bỏ qua ngoặc 1', ['Ngoặc 1 rồi 2', 'Chỉ ngoặc 1'], 'Mỗi lần một kết khác nhau.')] },
  { t: 'Tốc độ', s: [['Chữ Ý và số BPM', 'Từ chậm tới nhanh: Largo, Adagio, Andante, Moderato, Allegro, Presto. ♩ = 90 là 90 nốt đen mỗi phút. rit. là chậm dần, accel. là nhanh dần, a tempo là về tốc độ cũ, rubato là co giãn tự do.', { s: 'C4/4!t:Allegro E4/4 G4/4 E4/4 | C4/2 G4/2!t:rit.' }]], q: [X('Cái nào nhanh nhất?', 'Presto', ['Andante', 'Allegro', 'Adagio'], 'Presto nhanh hơn Allegro.'), X('rit. nghĩa là gì?', 'Chậm dần', ['Nhanh dần', 'To dần', 'Lặp lại'], 'ritardando.'), X('♩ = 60 thì mỗi nốt đen dài bao lâu?', '1 giây', ['½ giây', '2 giây', '60 giây'], '60 nốt mỗi phút.'), X('a tempo nghĩa là gì?', 'Về lại tốc độ cũ', ['Chơi tự do', 'Nhanh hết cỡ'], 'Hay đứng sau rit.')] },
  { t: 'Hoa mỹ và số ngón', s: [
    ['Trill, nốt láy, rải', 'tr: luân phiên thật nhanh nốt viết với nốt liền trên. Nốt nhỏ xíu đứng trước là nốt láy, lướt rất nhanh vào nốt chính. Đường lượn sóng trước hợp âm: rải nhanh từ dưới lên.', { s: 'G4/2!t:tr C4+E4+G4+C5/2!ar' }],
    ['Số ngón 1 tới 5', 'Cả hai tay ngón cái đều là 1, út là 5. Theo số ngón của bản nhạc thì tay sẽ sẵn chỗ cho nốt sau.', { s: 'C4/4!t:1 D4/4!t:2 E4/4!t:3 F4/4!t:1 G4/4!t:2 A4/4!t:3 B4/4!t:4 C5/4!t:5', kb: 1 }]], q: [X('Đường lượn sóng này nghĩa là gì?', 'Rải hợp âm từ dưới lên', ['Rung một nốt', 'Chơi ngắt', 'Nhấn pedal'], 'Arpeggiato.', { s: 'C4+E4+G4/1!ar' }), X('tr là gì?', 'Luân phiên nhanh với nốt trên', ['Chơi bằng tay trái', 'Lặp cả ô'], 'Trill.', { s: 'G4/1!t:tr' }), X('Ngón 1 của tay trái là ngón nào?', 'Ngón cái', ['Ngón út', 'Ngón trỏ'], 'Hai tay đều tính ngón cái là 1.'), X('Ngón 5 là ngón nào?', 'Ngón út', ['Ngón cái', 'Ngón giữa'], 'Đếm từ ngón cái ra.')] }] },
{ t: 'Đọc bản phức tạp', d: 'Ghép tất cả lại thành thói quen đọc', l: [
  { t: 'Soi bản trong 60 giây', s: [
    ['Nhìn toàn cảnh trước', 'Trước khi chạm đàn, lần lượt xem: 1. khóa và hóa biểu, 2. số chỉ nhịp, 3. tốc độ, 4. chỗ đổi khóa, đổi giọng, lặp lại, 5. chỗ dày nốt nhất.', { s: 'D5/4&D3+A3/2 E5/4& F5/2&A2+A3/2', c: 'g', k: 2, m: '4/4', kb: 1 }],
    ['Chọn tốc độ theo chỗ khó nhất', 'Lấy tốc độ mà chỗ khó nhất chơi được, áp cho cả bản. Tìm các ô giống nhau: bản dài thường chỉ có vài mẫu lặp lại.', { s: 'C5/8 E5/8_ G5/8 E5/8_ | D5/8 F5/8_ A5/8 F5/8_', kb: 1 }]], q: [X('Việc đầu tiên khi mở bản mới?', 'Xem khóa và hóa biểu', ['Chơi luôn nốt đầu', 'Học thuộc trang 1'], 'Sai hóa biểu là sai cả bản.'), X('Chọn tốc độ tập theo đâu?', 'Chỗ khó nhất', ['Chỗ dễ nhất', 'Bản thu của nghệ sĩ'], 'Như vậy nhịp mới đều.'), X('Bản này giọng gì?', 'Rê trưởng', ['Son trưởng', 'La trưởng'], '2 thăng, bass vào ở Rê.', { s: 'D5/2&D3+A3/2', c: 'g', k: 2 })] },
  { t: 'Chồng nốt dày', s: [
    ['Neo dưới, neo trên', 'Gặp chồng 4, 5 nốt: đọc nốt trầm nhất, nốt cao nhất, rồi nhìn hình ở giữa là quãng 3 đều hay có chỗ hở. Sau đó gọi tên hợp âm.', { s: 'E4+G4+C5+E5/2&C2+C3/2 F4+B4+D5+F5/2&G2+G3/2', c: 'g', kb: 1 }],
    ['Nhiều dấu hóa', 'Dấu hóa xếp thành nhiều cột nhưng vẫn đánh cùng lúc. Áp hóa biểu trước, rồi mới áp dấu lẻ. Đọc thành tên hợp âm thì hết rối.', { s: 'Eb4+Gb4+Bb4+Eb5/2 | E4+G#4+B4+E5/2', kb: 1 }]], q: [['c', ['M', 'm'], 1], ['c', ['7', 'M7', 'm7', 'dim'], 1], X('Đọc chồng nốt dày nên bắt đầu từ đâu?', 'Nốt trầm nhất', ['Nốt giữa', 'Dấu hóa'], 'Neo dưới, neo trên, rồi hình ở giữa.')] },
  { t: 'Nhiều bè', s: [['Nhìn hướng đuôi nốt', 'Khi một khuông có nốt đuôi lên và nốt đuôi xuống cùng lúc, đó là hai bè. Bè đuôi lên thường là giai điệu, cần chơi rõ hơn. Bè đuôi xuống giữ nền. Tập từng bè riêng rồi ghép.', { s: 'E5/4&C4/2 F5/4& G5/2&B3/2', c: 'g', kb: 1 }], ['Giai điệu nằm đâu', 'Trong chồng nốt tay phải, giai điệu thường là nốt trên cùng. Dồn sức vào ngón ngoài, các nốt trong chơi nhẹ.', { s: 'G4+C5+E5/4 A4+C5+F5/4 B4+D5+G5/2', kb: 1 }]], q: [X('Hai bè trên một khuông phân biệt nhờ gì?', 'Hướng đuôi nốt', ['Màu nốt', 'Số ngón'], 'Bè trên đuôi lên, bè dưới đuôi xuống.'), X('Giai điệu trong chồng nốt tay phải thường ở đâu?', 'Trên cùng', ['Dưới cùng', 'Ở giữa'], 'Tai người bắt nốt cao trước.'), X('Tập hai bè một tay thế nào?', 'Từng bè riêng rồi ghép', ['Ghép luôn cho nhanh', 'Bỏ bè dưới'], 'Mỗi bè phải tự hát được.')] },
  { t: 'Mắt đi trước tay', s: [
    ['Nhìn trước một ô', 'Khi tay đang chơi ô này thì mắt đã ở ô sau. Tập bằng cách che ô đang chơi. Đừng nhìn xuống tay, và lỡ sai thì đi tiếp, không quay lại.', { s: 'C4/8 D4/8_ E4/8 F4/8_ | G4/8 E4/8_ C4/4 | D4/8 E4/8_ F4/8 G4/8_ | C4/2', kb: 1 }],
    ['Đọc theo cụm', 'Gom nốt thành gam, hợp âm rải, chồng nốt, nốt lặp. 8 nốt móc kép ở đây chỉ là 2 cụm: một đoạn gam và một hợp âm rải.', { s: 'C4/16 D4/16_ E4/16_ F4/16_ G4/16 E4/16_ C4/16_ G4/16_ C5/4', kb: 1 }]], q: [X('Tập đọc nốt mà lỡ sai thì nên?', 'Đi tiếp, giữ nhịp', ['Quay lại sửa ngay', 'Chơi lại từ đầu'], 'Giữ nhịp quan trọng hơn.'), X('Mắt nên nhìn ở đâu?', 'Trước tay khoảng một ô', ['Đúng nốt đang chơi', 'Xuống bàn phím'], 'Để não kịp chuẩn bị.'), X('Cụm này là gì?', 'Hợp âm rải Đô trưởng', ['Gam Đô trưởng', 'Hợp âm rải La thứ'], 'Đồ Mi Son Đồ.', { s: 'C4/16 E4/16_ G4/16_ C5/16_' })] },
  { t: 'Kế hoạch tập một bản khó', s: [['6 bước', '1. Soi toàn cảnh. 2. Chia đoạn 2 tới 4 ô. 3. Vỗ tiết tấu hai tay. 4. Từng tay thật chậm. 5. Ghép tay ở nửa tốc độ. 6. Tăng 5 BPM mỗi khi sạch lỗi 3 lần liền. Bắt đầu từ đoạn khó nhất.', { s: 'E5+G5/8&C3/8 D5+F5/8_&G3/8_ C5+E5/4&E3+C4/4 B4+D5/2&G2+G3/2', c: 'g', kb: 1 }], ['Tập đọc mỗi ngày', 'Đọc nhanh đến từ việc gặp nhiều. Mỗi ngày 5 phút ở mục Luyện đọc nốt, đúng trên 90% thì lên mức. Song song đó, tập đọc bản thật dễ hơn trình độ chơi của bạn một chút.', { s: 'C4+E4+G4+C5/1&C2+C3/1', c: 'g', kb: 1 }]], q: [X('Khi nào thì tăng tốc?', 'Sạch lỗi vài lần liền', ['Mỗi ngày', 'Khi thấy chán'], 'Nhanh mà sai là tập cái sai.'), X('Nên tập đoạn nào trước?', 'Đoạn khó nhất', ['Đoạn mở đầu', 'Đoạn đã thuộc'], 'Đoạn khó cần nhiều thời gian nhất.'), X('Ghép tay ở tốc độ nào?', 'Khoảng nửa tốc độ', ['Đúng tốc độ', 'Nhanh hơn'], 'Chậm để não kịp đọc cả hai khuông.'), ['c', ['M', 'm', '7'], 1], ['n', 'b', 14, 28], ['n', 't', 28, 44, 0.4]] }] }];

// ---- Sinh câu hỏi ----
const R = n => Math.floor(Math.random() * n), pick = a => a[R(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const KEYNAMES = { 0: 'Đô trưởng', 1: 'Son trưởng', 2: 'Rê trưởng', 3: 'La trưởng', 4: 'Mi trưởng', 5: 'Si trưởng', '-1': 'Pha trưởng', '-2': 'Si giáng trưởng', '-3': 'Mi giáng trưởng', '-4': 'La giáng trưởng', '-5': 'Rê giáng trưởng' };
const CH = { M: [[0, 4, 7], '', 'trưởng'], m: [[0, 3, 7], 'm', 'thứ'], dim: [[0, 3, 6], 'dim', 'giảm'], aug: [[0, 4, 8], 'aug', 'tăng'], sus4: [[0, 5, 7], 'sus4', 'treo 4'], 7: [[0, 4, 7, 10], '7', 'bảy'], M7: [[0, 4, 7, 11], 'maj7', 'trưởng bảy'], m7: [[0, 3, 7, 10], 'm7', 'thứ bảy'] };
const chName = (r, t) => `${AB[r]}${CH[t][1]} (${r === 0 ? 'Đô' : DO[r]} ${CH[t][2]})`;
function chordSpec(root, type, inv = 0) {
  const deg = type === 'sus4' ? [0, 3, 4] : [0, 2, 4, 6], base = midiOf(root, 0);
  const ns = CH[type][0].map((s, i) => { const d = root + deg[i]; return { d, alt: base + s - midiOf(d, 0) }; });
  for (let i = 0; i < inv; i++) { const n = ns.shift(); n.d += 7; ns.push(n); }
  const g = { 0: '', 1: '#', '-1': 'b', 2: '##', '-2': 'bb' };
  return ns.map(n => AB[n.d % 7] + g[n.alt] + Math.floor(n.d / 7)).join('+');
}
function makeQ(src) {
  const [k, a, b, c, e] = src;
  const mk = (q, right, wrong, why, st) => ({ q, right, choices: shuffle([right, ...wrong]), why, st });
  if (k === 'x') return mk(a, b, c, e, src[5]);
  if (['n', 'nl', 'ns', 'p'].includes(k)) {
    let d; do { d = b + R(c - b + 1); } while ((k === 'nl' || k === 'ns') && d % 2 !== b % 2);
    let acc = Math.random() < (e || 0) ? pick(['#', 'b']) : '';
    if ([2, 6].includes(d % 7) && acc === '#') acc = 'b'; else if ([0, 3].includes(d % 7) && acc === 'b') acc = '#';
    const nm = DO[d % 7] + (acc === '#' ? ' thăng' : acc === 'b' ? ' giáng' : ''), st = { s: `${AB[d % 7]}${acc}${Math.floor(d / 7)}/1`, c: a };
    if (k === 'p') return { q: 'Bấm phím của nốt này', press: midiOf(d, ACC[acc] || 0), right: nm, why: `Đây là ${nm}.`, st };
    const near = shuffle([-3, -2, -1, 1, 2, 3].map(x => DO[(d + x) % 7])).slice(0, 3);
    const w = acc ? [DO[d % 7], DO[d % 7] + (acc === '#' ? ' giáng' : ' thăng'), near[0]] : near;
    return mk('Nốt này tên gì?', nm, w, `Đây là ${nm} (${AB[d % 7]}${acc === '#' ? '♯' : acc === 'b' ? '♭' : ''}).`, st);
  }
  if (k === 'i') {
    const n = 2 + R(a - 1), cl = pick(['t', 'b']), lo = (cl === 't' ? 29 : 17) + R(4), hi = lo + n - 1;
    return mk('Đây là quãng mấy?', 'Quãng ' + n, shuffle([2, 3, 4, 5, 6, 7, 8].filter(x => x !== n && x <= Math.max(5, a))).slice(0, 3).map(x => 'Quãng ' + x), `${DO[lo % 7]} tới ${DO[hi % 7]}, đếm cả hai đầu là ${n}.`, { s: `${dName(lo)}+${dName(hi)}/1`, c: cl });
  }
  if (k === 'c') {
    const t = pick(a), root = 28 + R(7), n = CH[t][0].length, inv = b ? R(n) : 0, right = chName(root % 7, t), opts = new Set();
    while (opts.size < 3) { const o = chName(Math.random() < 0.5 ? root % 7 : (root + pick([2, 3, 4, 5])) % 7, pick(a)); if (o !== right) opts.add(o); }
    return mk('Đây là hợp âm gì?', right, [...opts], `${right}${inv ? ', thể đảo ' + inv : ', dạng gốc'}. Nốt gốc là ${DO[root % 7]}.`, { s: chordSpec(root, t, inv) + '/1' });
  }
  const n = R(11) - 5; // 'k'
  return mk('Hóa biểu này là giọng trưởng nào?', KEYNAMES[n], shuffle(Object.values(KEYNAMES).filter(x => x !== KEYNAMES[n])).slice(0, 3), n === 0 ? 'Không dấu là Đô trưởng.' : n > 0 ? 'Lấy dấu thăng cuối, lên nửa cung.' : n === -1 ? '1 giáng là Pha trưởng, trường hợp riêng cần nhớ.' : 'Lấy tên dấu giáng áp chót.', { s: 'r/1', k: n });
}
function makeTest(srcs, n) {
  const xs = shuffle(srcs.filter(s => s[0] === 'x')), gs = shuffle(srcs.filter(s => s[0] !== 'x'));
  const nx = gs.length ? Math.min(xs.length, Math.ceil(n * xs.length / (xs.length + gs.length * 1.5))) : n;
  const out = xs.slice(0, nx).map(makeQ);
  for (let i = 0; gs.length && out.length < n && i < 200; i++) {
    const q = makeQ(gs[i % gs.length]);
    if (i > 60 || !out.some(o => JSON.stringify(o.st) === JSON.stringify(q.st))) out.push(q);
  }
  return shuffle(out);
}

// ---- Đoạn luyện đọc theo mức ----
const LEVELS = [
  { t: 'Dễ', d: 'Từng nốt một, nằm trong khuông' },
  { t: 'Trung bình', d: 'Chuỗi nốt, dấu hóa, dòng kẻ phụ' },
  { t: 'Khó', d: 'Hai tay, hóa biểu, nốt đôi' },
  { t: 'Siêu khó', d: 'Hợp âm dày, chuỗi móc kép, nhiều dấu hóa' }];
const TONIC = { 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B', '-1': 'F', '-2': 'B', '-3': 'E', '-4': 'A', '-5': 'D' };
function makePassage(lv, clefPref) {
  const c1 = clefPref === 'g' ? pick(['t', 'b']) : clefPref, off = c1 === 'b' ? -12 : 0, clamp = (d, a, b) => Math.max(a, Math.min(b, d));
  const s = [];
  if (lv === 0) {
    let last = -1;
    for (let i = 0; i < 8; i++) { let d; do { d = 29 + R(10); } while (d === last); last = d; s.push(dName(d + off) + '/4'); if (i === 3) s.push('|'); }
    return { s: s.join(' '), c: c1, k: 0, m: '4/4' };
  }
  if (lv === 1) {
    let d = 30 + R(8);
    for (let i = 0; i < 12; i++) {
      d = clamp(d + pick([-4, -3, -2, -1, -1, 1, 1, 2, 3, 4]), 26, 43);
      let a = Math.random() < 0.22 ? pick(['#', 'b']) : ''; const n = (d + off + 14) % 7;
      if (a === '#' && (n === 2 || n === 6)) a = 'b'; else if (a === 'b' && (n === 0 || n === 3)) a = '#';
      const nm = dName(d + off); s.push(`${nm[0]}${a}${nm[1]}/${i % 6 < 4 ? '8' + (i % 6 % 2 ? '_' : '') : '4'}`);
      if (i === 5) s.push('|');
    }
    return { s: s.join(' '), c: c1, k: 0, m: '4/4' };
  }
  const k = lv === 2 ? pick([-3, -2, -1, 1, 2, 3]) : pick([-5, -4, -3, -2, 2, 3, 4, 5]), tonic = AB.indexOf(TONIC[k]);
  const prog = pick([[0, 3, 4, 0], [0, 5, 3, 4], [5, 3, 0, 4], [1, 4, 0, 5], [0, 4, 5, 3]]);
  const deg = (r, d) => ((d - tonic - r) % 7 + 14) % 7, inCh = (r, d) => [0, 2, 4].includes(deg(r, d));
  const near = (r, d) => { for (let i = 0; i < 4; i++) { if (inCh(r, d + i)) return d + i; if (inCh(r, d - i)) return d - i; } return d; };
  const stack = (r, top, n, seven) => { const o = [top]; let d = top; while (o.length < n) { d--; if (inCh(r, d) || (seven && deg(r, d) === 6)) o.push(d); } return o.reverse(); };
  const J = a => a.map(dName).join('+');
  let top = 34 + R(4);
  prog.forEach((r, i) => {
    let root = tonic + r; while (root > 21) root -= 7; while (root < 15) root += 7;
    top = clamp(top + pick([-3, -2, -1, 1, 2, 3]), 33, lv === 2 ? 39 : 43);
    const a = near(r, top);
    if (lv === 2) {
      const L = pick([[[root], [root + 4]], [[root, root + 4], [root + 2, root + 7]], [[root], [root + 2, root + 4]]]);
      s.push(`${J(Math.random() < 0.5 ? [a - 2, a] : [a])}/8&${J(L[0])}/4`, `${J([a + 1])}/8_&`, `${J([near(r, a + 2)])}/8&${J(L[1])}/4`, `${J([a + pick([-1, 1])])}/8_&`);
    } else {
      const low = root > 18 ? root - 7 : root, seven = r === 4 || Math.random() < 0.3;
      if (i % 2 === 0) {
        s.push(`${J(stack(r, a, pick([3, 4]), seven))}/8&${J([low, low + 7])}/8`, `${J(stack(r, near(r, a + 2), pick([3, 4]), false))}/8_&${J([low + 7, low + 9, low + 11])}/8_`, `${J([a - 7, near(r, a - 4), a])}/4&${J([low + 4, low + 7, low + 9])}/4`);
      } else {
        const up = Math.random() < 0.5, arp = stack(r, a + 2 > 43 ? a : near(r, a + 2), 4), run = Math.random() < 0.5 ? [a - 3, a - 2, a - 1, a] : arp;
        (up ? run : [...run].reverse()).forEach((d, j) => {
          let nm = dName(d);
          if (j === 1 && Math.random() < 0.5) nm = nm[0] + (keyAlt(k, d % 7) ? 'n' : [2, 6].includes(d % 7) ? 'b' : '#') + nm[1];
          s.push(`${nm}/16${j ? '_' : ''}&${j ? '' : J([low, low + 4, low + 7]) + '/4'}`);
        });
        s.push(`${J(stack(r, a, 4, seven))}/4&${J([low, low + 7])}/4`);
      }
    }
    if (i < 3) s.push('|');
  });
  return { s: s.join(' '), c: 'g', k, m: '2/4' };
}
