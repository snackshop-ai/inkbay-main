# INKBAY v9.2.5
## Quy trình để trở thành Dịch giả, Người đánh giá và Người kiểm duyệt

**Phiên bản:** Bản diễn giải tiếng Việt của thiết kế chứng nhận vai trò  
**Ngày:** 09/12/2026  
**Phạm vi:** Tiểu thuyết, truyện tranh, các cặp ngôn ngữ và thị trường được INKBAY phê duyệt

> **Tình trạng:** Đây là thiết kế quy trình đề xuất, được xây dựng trên cơ chế INKBAY v9.2.5. Tài liệu không khẳng định quy trình đã được lập trình, có đủ ngân sách, được phê duyệt tại một thị trường cụ thể, hay đã sẵn sàng vận hành. Mọi ngưỡng mới được ghi rõ là đề xuất cần hiệu chuẩn và phê duyệt trước khi áp dụng.

---

## Mục lục

1. Mục tiêu và quyết định thiết kế  
2. Khung chung cho cả ba lộ trình  
3. Kiểm tra xung đột, phân quyền và thù lao  
4. Lộ trình trở thành Dịch giả  
5. Lộ trình trở thành Người đánh giá  
6. Lộ trình trở thành Người kiểm duyệt  
7. Duy trì chất lượng, xử lý vi phạm và khiếu nại  
8. Gia hạn chứng nhận và điều kiện năng lực  
9. Hồ sơ, quyền riêng tư và minh bạch  
10. Ai chịu trách nhiệm cho từng quyết định  
11. Kiểm thử nghiệm thu trước khi đưa vào ứng dụng  
12. Điều kiện phải chốt trước khi thí điểm

---

## 1. Mục tiêu và quyết định thiết kế

Tài liệu này quy định từ đầu đến cuối cách một người mới có thể đăng ký, được sàng lọc, học, thi, tập sự, nhận chứng nhận, nhận việc, được trả công, gia hạn hoặc bị tạm ngưng trong ba vai trò:

1. **Dịch giả:** chứng nhận theo chiều dịch cụ thể, ví dụ Anh→Việt.
2. **Người đánh giá:** chứng nhận riêng theo loại nhiệm vụ: chấm mẫu ứng viên, đánh giá chất lượng bản dịch đã xuất bản, hoặc nghiệm thu mốc hợp đồng.
3. **Người kiểm duyệt:** chứng nhận theo ngôn ngữ, chính sách thị trường và cấp hội đồng được phép tham gia.

Các quyết định nền tảng:

- Dùng chung quy tắc tuyển chọn, quyền riêng tư, kiểm tra xung đột, đánh giá chất lượng, thù lao, gia hạn và khiếu nại; nhưng mỗi nghề có chương trình và bài thi riêng.
- Chỉ thí điểm ở một số cặp ngôn ngữ/thị trường được lựa chọn; không mở chỉ vì có người đăng ký.
- Nhiệm vụ chính thức đều có thù lao. Học tập và mô phỏng không tạo ra công việc vận hành thì không phải nhiệm vụ trả công. Nếu đầu ra tập sự được dùng để quyết định hồ sơ thật, hợp đồng, nội dung, tiền hoặc vụ kiểm duyệt, đó là công việc chính thức và phải được trả công.
- Không tạo khoản phí chứng nhận mới. Khoản ứng tuyển dịch giả đang có trong v9.2.5 chỉ dùng trong quy trình ứng tuyển cụ thể. Nếu tổ chức kỳ đánh giá chứng nhận ngoài một đợt tuyển cụ thể, phải có nguồn tài trợ được duyệt riêng.
- Không tự đặt ngưỡng tiền công, tuổi hợp pháp, kiểm tra danh tính hay quy định thị trường khi chưa có chính sách được duyệt.
- Các rubric, mốc 80 điểm, tier/quorum kiểm duyệt, nguồn thù lao và quy tắc an toàn đã có trong v9.2.5 tiếp tục được giữ nguyên. Mọi sửa đổi phải được phê duyệt và chỉ áp dụng về sau, không hồi tố.

### 1.1. Ngoài phạm vi tài liệu

- Tài liệu này không triển khai phần mềm hoặc backend.
- Chưa chọn cặp ngôn ngữ hay quốc gia đầu tiên.
- Không tự đặt mức tiền công chưa có trong v9.2.5.
- Không thay thế tư vấn pháp lý về độ tuổi, lao động, quyền riêng tư, kiểm tra lý lịch hay an toàn trẻ em tại từng quốc gia.
- Không thay đổi các quy tắc hợp đồng, kiểm duyệt, trọng tài và thanh toán đã được đặc tả.

## 2. Khung chung cho cả ba lộ trình

Lộ trình tổng quát:

**Tìm hiểu và đăng ký → sàng lọc điều kiện → học theo vai trò → kiểm tra kiến thức và thực hành → chứng nhận tập sự có giám sát → chứng nhận đầy đủ → nhận việc có theo dõi → gia hạn, khắc phục, tạm ngưng hoặc rời chương trình.**

Không ai được bỏ qua bước bắt buộc vì là nhân vật có ảnh hưởng, nhân viên, nhà tài trợ, tác giả nổi tiếng hay người quen của quản trị viên.

### 2.1. Bước 1 — Cung cấp thông tin và nhận hồ sơ

Trước khi đăng ký, ứng viên được xem bằng ngôn ngữ dễ hiểu:

- Công việc có thể ảnh hưởng đến quyết định nào và không có quyền quyết định điều gì.
- Cặp ngôn ngữ, thị trường, loại nhiệm vụ và cấp chứng nhận đăng ký.
- Chương trình học, bài thi, thời lượng dự kiến, thời hạn công việc và kênh hỗ trợ.
- Trách nhiệm bảo mật, tuyên bố xung đột lợi ích, cách xin rút khỏi một vụ việc.
- Giai đoạn nào là học/mô phỏng, giai đoạn nào là nhiệm vụ được trả công.
- Cách tính thù lao, nguồn tiền, điều kiện thanh toán và cách tra cứu khi bị chậm.
- Thời hạn chứng nhận, tiêu chí gia hạn, nguyên nhân có thể bị tạm ngưng và quyền khiếu nại.

Ứng viên đồng ý quy tắc ứng xử và bảo mật trước khi xem tài liệu đào tạo nội bộ. Không cho xem báo cáo riêng tư hay nội dung trả phí không cần thiết cho mục tiêu học.

### 2.2. Bước 2 — Sàng lọc điều kiện và danh tính

Người sàng lọc độc lập kiểm tra:

- Ứng viên đáp ứng độ tuổi tối thiểu và quyền làm việc áp dụng tại thị trường liên quan. INKBAY không công bố một tuổi hợp pháp chung cho tất cả quốc gia.
- Việc xác minh tài khoản/danh tính cần thiết cho vai trò đã hoàn tất bằng phương thức được phê duyệt. Người đánh giá chỉ xem kết quả và dữ liệu tối thiểu cần thiết, không xem thông tin định danh thô nếu không có mục đích được ghi nhận.
- Ứng viên đã khai báo quan hệ cá nhân, lợi ích tài chính, việc từng tham gia tác phẩm/vụ việc và các hạn chế đang có.
- Ứng viên chấp nhận quy tắc bảo mật, khách quan, xung đột lợi ích và ứng xử tôn trọng.
- Ứng viên có thể đáp ứng yêu cầu ngôn ngữ, khả năng tiếp cận và thời hạn của nhiệm vụ.

Chỉ yêu cầu kiểm tra nào hợp pháp, cần thiết, tương xứng và được phê duyệt cho thị trường đó. Thiết kế này **không mặc định yêu cầu kiểm tra lý lịch tư pháp đại trà**. Nếu một thị trường bắt buộc kiểm tra đặc biệt, phải nêu căn cứ, thời gian lưu dữ liệu, người được truy cập và đường khiếu nại.

Không được tự động loại người chỉ vì khuyết tật, quốc tịch, giọng nói, không có bằng cấp, không có chứng chỉ bên ngoài hoặc không dùng được một thiết bị nhất định nếu có cách tiếp cận khác để chứng minh cùng năng lực.

### 2.3. Bước 3 — Học theo vai trò

Các nội dung chung cần có:

- Ranh giới quyền hạn và điều người giữ vai trò không được làm.
- Bảo mật, bảo vệ bằng chứng và giới hạn thu thập dữ liệu.
- Cách khai báo và xử lý xung đột lợi ích.
- Cách đọc rubric/chính sách của nhiệm vụ cụ thể.
- Thời hạn, tiêu chuẩn chất lượng, sửa sai và chuyển cấp hỗ trợ.
- Thù lao, nhận việc, hủy nhiệm vụ và theo dõi trạng thái thanh toán.
- Khả năng tiếp cận, thiên kiến và cách đánh giá công bằng.

Ví dụ học tập phải có quyền sử dụng rõ hoặc là dữ liệu mô phỏng. Vụ nhạy cảm phải được ẩn danh. Hoàn thành khóa học không tự động cấp chứng nhận.

### 2.4. Bước 4 — Thi kiến thức và thực hành

Bài thi phải gắn với phiên bản rubric/chính sách cụ thể. Trước khi thi, ứng viên được biết tiêu chí chấm, điểm đạt, hình thức hỗ trợ tiếp cận, giới hạn thi lại và cách khiếu nại.

Nguyên tắc đề xuất:

- Phải đạt ngưỡng điểm của đúng lộ trình.
- Các câu hỏi trọng yếu về an toàn, bảo mật, xung đột, làm giả bằng chứng, quyền nội dung và giới hạn tài chính phải đúng. Điểm tổng cao không thể bù cho lỗi trọng yếu.
- Người chưa đạt nhận được lý do và nội dung cần học lại; không được thi lại liên tục ngay lập tức nếu chưa khắc phục điểm yếu.
- Có thể khiếu nại điểm hoặc quy trình trong 7 ngày từ khi nhận thông báo. Người xét khiếu nại không được là người chấm ban đầu. Kết quả có thể giữ nguyên, sửa lỗi quy trình hoặc yêu cầu thi lại độc lập; không hạ chuẩn riêng cho một cá nhân.

Ngân hàng câu hỏi, khoảng sai số chấp nhận, hình thức hỗ trợ tiếp cận và thời gian giữa các lần thi phải được hiệu chuẩn, phê duyệt và công bố trước; không để một người tuyển dụng tự ý thay đổi.

#### Chuẩn lỗi trọng yếu và hiệu chuẩn

Mỗi vai trò và loại nhiệm vụ phải có danh mục lỗi trọng yếu riêng, có phiên bản, được công bố trước khi bắt đầu chấm. Danh mục nêu ví dụ quan sát được, yêu cầu bằng chứng, quyết định bị ảnh hưởng và cách sửa/khiếu nại. Chỉ được áp dụng lỗi trọng yếu khi đúng định nghĩa đã công bố; không được thêm lỗi mới sau khi biết kết quả ứng viên. Tối thiểu:

- **Dịch giả:** bỏ sót hoặc đảo ngược ý nghĩa quan trọng, bịa nội dung nguồn, đảo thuật ngữ trọng yếu hoặc dùng tác phẩm có bản quyền trái phép.
- **Người đánh giá:** bịa/không truy nguyên được bằng chứng, che giấu xung đột quan trọng, thao túng điểm hoặc chấm sai làm đổi kết quả qua ngưỡng có hệ quả.
- **Người kiểm duyệt:** hành động ngoài phạm vi chính sách, làm lộ danh tính/phiếu kín, coi thiếu năng lực hoặc số lượng báo cáo là bằng chứng vi phạm, hoặc tự ý tác động tiền/an toàn.

Đáp án chuẩn phải có quyền sử dụng, phiên bản và được chuyên gia độc lập lập. Tranh chấp về đáp án chuẩn phải được giải quyết trước khi dùng chấm ứng viên. Mỗi rubric phải công bố biên độ sai số, điều kiện đạt và quy tắc lỗi trọng yếu; không giả định một biên độ dùng chung cho mọi nghề. Các ngưỡng đề xuất 85/100 và đúng biên độ ít nhất 4/5 bài hiệu chuẩn, 90/100 cho bài thi chính sách kiểm duyệt, và QA nhiệm vụ từ 80/100 vẫn cần thí điểm có hồ sơ và phê duyệt phiên bản cụ thể. Thiếu đáp án chuẩn hoặc biên độ được duyệt thì khóa bài đánh giá/chứng nhận liên quan.

### 2.5. Bước 5 — Tập sự có chứng nhận tạm thời

Ứng viên vượt qua phần đầu được cấp quyền tập sự giới hạn, chỉ cho phép làm đúng những nhiệm vụ có giám sát được ghi trên chứng nhận.

- Có thể quan sát vụ việc đã ẩn danh hoặc làm mô phỏng mà không ra quyết định thật.
- Nếu bản nháp được dùng để xử lý ứng viên, vụ việc, hợp đồng, xuất bản hoặc tiền thật thì đó là công việc được trả công và phải có người đủ chuẩn rà soát độc lập.
- Người tập sự không được là người quyết định duy nhất trong một việc có ảnh hưởng thực tế.
- Người giám sát phải có chứng nhận còn hiệu lực, đúng phạm vi và không xung đột lợi ích.
- Phản hồi phải nêu lý do; không được âm thầm sửa sản phẩm rồi tính là ứng viên đã đạt.

### 2.6. Bước 6 — Chứng nhận đầy đủ và nhận việc

Hội đồng cấp chứng nhận độc lập xem bằng chứng sau khi ứng viên hoàn tất các bước. Chứng nhận ghi rõ vai trò, phạm vi ngôn ngữ/thị trường, loại nhiệm vụ được phép, cấp bậc, ngày cấp/hết hạn, phiên bản chính sách, hạn chế và quyền chuyên biệt.

Có chứng nhận không đảm bảo được giao việc. Trước mỗi nhiệm vụ còn phải kiểm tra chứng nhận có hiệu lực, đúng ngôn ngữ/thị trường, có năng lực, không xung đột, đủ chỗ trong hội đồng, đủ ngân sách và không vượt khối lượng cho phép.

### 2.7. Trạng thái chứng nhận

| Trạng thái | Ý nghĩa | Quyền được thực hiện |
|---|---|---|
| Đã nộp | Chưa sàng lọc hồ sơ | Không nhận việc, không xem dữ liệu riêng |
| Đang sàng lọc | Kiểm tra điều kiện và khai báo | Không nhận việc |
| Đang đào tạo | Học hoặc thi | Chỉ xem tài liệu học |
| Tập sự | Đạt vòng đầu, cần giám sát | Chỉ nhận nhiệm vụ có giám sát và có trả công |
| Đang hiệu lực | Đạt đầy đủ tiêu chuẩn | Có thể được mời việc, vẫn phải qua kiểm tra từng nhiệm vụ |
| Khắc phục | Đang học lại lỗi có thể sửa | Chỉ làm nhiệm vụ được người độc lập cho phép |
| Tạm ngưng | Hạn chế bảo vệ tạm thời hoặc đang rà soát nghiêm trọng | Không nhận việc mới; quyền truy cập bị giới hạn |
| Hết hạn | Chưa gia hạn đúng hạn | Không nhận việc mới |
| Thu hồi | Bị rút chứng nhận sau quy trình có lý do | Không làm trong phạm vi bị thu hồi |
| Tự rút | Người tham gia rời chương trình | Không nhận việc mới; nghĩa vụ tài chính/bảo mật hợp lệ vẫn còn |

Tạm ngưng để bảo vệ an toàn không đồng nghĩa đã kết luận có hành vi sai trái.

### 2.8. Hết hạn, tạm ngưng và công việc đang mở

Kiểm tra chứng nhận tại lúc mời việc, lúc nhận việc và ngay khi nộp kết quả. Việc ghi nhận kết quả và kiểm tra trạng thái chứng nhận phải được xử lý theo thứ tự trên trạng thái mới nhất; không dùng bản kiểm tra cũ đã lưu trong giao diện.

- Nếu kết quả hợp lệ được ghi nhận trước khi hết hạn/tạm ngưng có hiệu lực, giữ nguyên dấu thời gian và trạng thái “đã nộp”. Nếu sự kiện sau liên quan tính liêm chính/an toàn, kết quả có thể chuyển sang rà soát độc lập; không tự động chấp nhận, xóa hoặc coi là vi phạm.
- Nếu hết hạn/tạm ngưng có hiệu lực trước, chặn nộp kết luận cuối. Giữ bản nháp và bằng chứng cần thiết để bàn giao an toàn; chuyển cho người đủ chuẩn, độc lập hoặc xin ngoại lệ hoàn tất riêng cho nhiệm vụ đó.
- Hết hạn chặn việc mới nhưng không xóa tiền công đã kiếm được, việc đã hoàn thành, quyền khiếu nại hay nghĩa vụ hợp đồng. Không có thời gian ân hạn chung và không ai được tự gia hạn.
- Tạm ngưng khẩn cấp lập tức giới hạn phạm vi và quyền truy cập liên quan. Người độc lập với sự việc phải sớm quyết định bàn giao, cho phép hoàn tất an toàn theo ngoại lệ, hay giữ kết quả để rà soát. Không tịch thu tiền công đã phát sinh.
- Mỗi thay đổi trạng thái ghi thời điểm hiệu lực, phạm vi, nhóm lý do, người phê duyệt và nhiệm vụ liên quan. Nếu nộp kết quả và thu hồi quyền xảy ra đồng thời, thứ tự ghi nhận có thẩm quyền quyết định quy tắc áp dụng; sự kiện sau vẫn có thể yêu cầu rà soát kết quả trước đó.

## 3. Kiểm tra xung đột, phân quyền và thù lao

### 3.1. Kiểm tra trước mỗi nhiệm vụ

Đủ điều kiện và xung đột lợi ích phải được kiểm tra bốn lần:

1. Khi lập danh sách ứng viên có thể nhận việc.
2. Khi gửi lời mời.
3. Khi người đó xác nhận nhận việc.
4. Ngay trước khi gửi điểm, phiếu, kết luận hoặc xác nhận nghiệm thu.

Nếu không rõ chính sách, ngôn ngữ, xung đột hoặc tình trạng chứng nhận, không giao việc hoặc nộp kết quả cho tới khi làm rõ. Nếu xung đột xuất hiện giữa chừng, người đó phải dừng, khai báo, giữ lại phần việc đã làm và rút khỏi vụ. Không được thay người chỉ vì đã thấy điểm hay phiếu không hợp ý.

Xung đột cứng gồm: là một bên trong vụ; tác giả, đồng tác giả, dịch giả, đồng dịch giả, ứng viên, người hưởng lợi, người có lợi ích tài chính trực tiếp, người báo cáo, người bị báo cáo, nhân chứng trọng yếu hoặc người có lợi ích trực tiếp trong cùng phạm vi. Quan hệ cộng tác gần đây được xem theo chính sách hiện hành; thời hạn 90 ngày không xóa xung đột nếu còn hợp đồng, khoản phải thu, khiếu nại hay lợi ích trực tiếp chưa giải quyết.

Quan hệ đáng kể còn gồm làm cùng dự án/nhóm hiện tại hoặc gần đây, quan hệ quản lý, lợi ích tài chính chung, quan hệ cá nhân gần gũi có thể ảnh hưởng khách quan và phối hợp bên ngoài INKBAY. Ứng viên phải khai báo trước mỗi nhiệm vụ và cập nhật khi hoàn cảnh thay đổi. Không được mặc nhiên xem một tín hiệu tự động là bằng chứng quan hệ hoặc vi phạm.

Với cộng tác đã kết thúc, áp dụng thời hạn rà soát 90 ngày hiện có, trừ khi hợp đồng, khoản phải thu, khiếu nại hoặc lợi ích trực tiếp còn tiếp diễn lâu hơn. Chính sách thị trường phải đưa ví dụ quan hệ cần khai báo và người quyết định rút lui. Nếu dữ kiện chưa rõ, tạm dừng giao việc để người độc lập xem xét, không tự động cho qua hoặc loại ứng viên.

Nếu hợp pháp và tương xứng, một bộ phận xác minh hạn chế quyền có thể đối chiếu mã tài khoản bảo vệ riêng tư để nhận diện tài khoản phụ/liên kết. Người rà soát thông thường chỉ thấy cờ xung đột và lý do tối thiểu cần để rút lui, không thấy giấy tờ thô hay đồ thị tài khoản. Tín hiệu nghi vấn phải được người có thẩm quyền xem xét và cho ứng viên cơ hội phản hồi. Thiết bị, mạng hoặc hành vi đơn lẻ không đủ để kết luận sai phạm. Tài khoản có cùng một người không được tính là người độc lập khi lập quorum, phê duyệt kép, hiệu chuẩn hoặc xét khiếu nại.

### 3.2. Tách biệt trách nhiệm

- Người đào tạo không tự cấp chứng nhận cho học viên của mình.
- Người chấm không chấm ứng viên mà mình đã huấn luyện hoặc có quan hệ lợi ích đáng kể.
- Người kiểm duyệt không xét khiếu nại của vụ mình đã xử lý, điều phối hoặc đã xem phiếu kín.
- Người đánh giá không tự chứng nhận chất lượng công việc đánh giá của chính mình.
- Tài chính trả khoản đã được xác nhận hợp lệ; không quyết định nội dung đúng sai.
- Người giám sát được quyền đề xuất tiến độ nhưng không phải người phê duyệt duy nhất.
- Hai phê duyệt phải là hai tài khoản độc lập; hai chức danh của cùng một tài khoản chỉ tính là một người.

### 3.3. Nguyên tắc trả công

Trước khi nhận việc, người lao động được biết sản phẩm cần nộp, mức hoặc công thức thù lao, đơn vị tiền, nguồn chi, điều kiện thanh toán, thời hạn và cách xử lý nếu công việc bị dừng, lỗi hay tranh chấp.

Không được gọi công việc tạo ra kết quả vận hành là “đào tạo không lương”. Việc chưa làm không được tính là hoàn thành; khoản trả chậm hoặc tranh chấp phải có trạng thái rõ và kênh hỗ trợ.

Các nguồn thù lao đã có trong v9.2.5:

- Đánh giá mẫu ứng viên dùng 30 INK của đúng hồ sơ đó; tối đa 10 INK cho mỗi nhiệm vụ đánh giá hoàn thành, kèm kiểm tra chất lượng theo quy tắc hiện hành.
- Đánh giá bản dịch đã xuất bản dùng quỹ thưởng hạ tầng 1,5%, theo mức trả đã được duyệt; cùng một việc không được nhận tiền đồng thời từ quỹ ứng viên.
- Người kiểm duyệt được trả từ phần Moderator Compensation 3%, dựa vào hoàn thành công việc và chất lượng quy trình, không dựa vào hướng bỏ phiếu.
- Nghiệm thu hợp đồng và nhiệm vụ tập sự dịch giả mới cần có mức trả và nguồn tiền riêng được phê duyệt.

Nếu mức thù lao chưa được quy định, loại việc đó chưa được mở cho tới khi có bảng giá theo thị trường và đủ nguồn quỹ. Tài liệu này không tự đặt số tiền.

### 3.4. Giữ trước ngân sách và trạng thái thanh toán

Trước khi nhận việc/đơn, chủ sở hữu phải xác nhận và giữ trước khoản tối đa theo bảng giá đã duyệt cho toàn bộ quy trình được phép, gồm cả rà soát độc lập hoặc thay người nếu có thể phát sinh. Khoản giữ phải gắn với một nguồn được duyệt, đơn vị tiền, phiên bản bảng giá, phạm vi việc và quy tắc hết hạn/hủy. Thiếu tiền hoặc bảng giá hết hạn thì chặn nhận; không tạo nợ, đổi giá ngầm, vay từ ứng viên khác hoặc dùng một khoản phân bổ hai lần.

30 INK của hồ sơ đánh giá ứng viên chỉ dành cho ba nhiệm vụ chấm ban đầu, tối đa 10 INK cho mỗi nhiệm vụ hoàn thành. Trước khi nhận đơn phải có **quỹ dự phòng bảo đảm chất lượng đánh giá**, do nền tảng/tài trợ cấp riêng, đủ chi trả mức tối đa đã duyệt cho một lần rà soát bất đồng độc lập và một người thay thế nếu cả hai cùng cần. Không lấy khoản này từ ứng viên khác, 170 INK hoàn lại của chính ứng viên hay quỹ đào tạo. Thiếu dự phòng thì không nhận đơn mới; hồ sơ đã mở phải được báo tạm dừng, không kết luận bất lợi.

Trạng thái tiền công hiển thị theo dòng: **BLOCKED_NO_RATE_CARD / BLOCKED_NO_FUNDS → FUNDED_RESERVED → ACCEPTED → SUBMITTED_PENDING_QA → APPEAL_HOLD nếu có → PAYABLE → PAID**, hoặc **CANCELLED_REFUND_UNSPENT** với phần chưa sử dụng được hoàn về đúng nguồn gốc. Chỉ giữ phần tiền đang cần giải quyết tranh chấp. Công việc hợp lệ đã làm được thanh toán theo điều khoản đã hiển thị; việc chưa làm không tính là hoàn thành. Mọi lần trả, hoàn, điều chỉnh phải có lý do liên kết và không được chuyển sang ứng viên/mục đích khác.

## 4. Lộ trình trở thành Dịch giả

### 4.1. Chứng nhận dịch giả có ý nghĩa gì

Chứng nhận xác nhận năng lực dịch cho **một chiều ngôn ngữ cụ thể**, có thể kèm chuyên môn như văn học, kỹ thuật hoặc một thể loại khác. Ví dụ, chứng nhận Anh→Việt không cho phép tự động nhận việc Việt→Anh.

Chứng nhận không tự cấp quyền dịch tác phẩm, không tạo hợp đồng lao động/xuất bản, không buộc tác giả phải chọn người đó và không tự gắn nhãn chất lượng cho một ấn bản. Tác giả vẫn phải chọn ứng viên, thống nhất quyền sử dụng, phạm vi, tỷ lệ chia, lịch bàn giao và ký snapshot hợp đồng.

### 4.2. Điều kiện đầu vào

Ứng viên:

- Qua sàng lọc chung về điều kiện, tài khoản, ứng xử và xung đột.
- Khai báo ngôn ngữ nguồn, ngôn ngữ đích và chủ đề chuyên môn.
- Chứng minh khả năng hiểu ngôn ngữ nguồn và viết bằng ngôn ngữ đích qua sản phẩm trước đó hoặc bài đánh giá tương đương công bằng. Bằng cấp/chứng chỉ ngoài nền tảng chỉ là bằng chứng bổ sung, không tự chứng minh chất lượng dịch.
- Chỉ nộp mẫu có quyền chia sẻ. Không dùng tài liệu khách hàng hoặc tài liệu mật nếu chưa được cho phép.

### 4.3. Đánh giá mẫu ứng viên

Đánh giá mẫu ứng viên hiện có trong v9.2.5 là bài đánh giá tiêu chuẩn:

- Ba người đánh giá độc lập, có chứng nhận phù hợp với đúng chiều dịch.
- Dùng sáu tiêu chí: độ chính xác 35 điểm, tính đầy đủ 20, ngữ pháp 15, văn phong 10, thuật ngữ 10 và tuân thủ yêu cầu 10.
- Điểm giữa của ba tổng điểm phải từ 80/100 trở lên để đủ điều kiện vào danh sách rút gọn.
- Nếu điểm cao nhất và thấp nhất cách nhau ít nhất 20 điểm, chuyển sang rà soát bất đồng độc lập. Không tự lấy trung bình hoặc tùy tiện bỏ điểm.
- Chỉ loại phiếu khi có căn cứ ghi nhận về lỗi rubric/quy trình. Nếu phải thay, chỉ thay bằng đúng một người đánh giá đủ điều kiện; quyết định cuối vẫn dựa trên ba phiếu hợp lệ.
- Mục tiêu xử lý tối đa 7 ngày. Thiếu năng lực khiến hồ sơ chờ, không phải bị trượt và không phát sinh phí đánh giá mới.

Khoản ứng tuyển hiện hành là 200 INK: 170 INK hoàn lại và 30 INK dành riêng cho đánh giá của đúng ứng viên. Điểm 80 trở lên chỉ là đủ điều kiện vào danh sách rút gọn, không buộc tác giả phải tuyển. Nếu INKBAY mở kỳ đánh giá chứng nhận chung không gắn với một đợt tuyển cụ thể, phải có nguồn tài trợ riêng; không tự chuyển mục đích khoản ứng tuyển.

### 4.4. Chứng nhận tập sự

Ứng viên đạt ngưỡng mẫu có thể được cấp trạng thái **Dịch giả tập sự** cho đúng chiều ngôn ngữ nếu:

- Quyền và nguồn gốc của mẫu đã được kiểm tra.
- Không còn lỗi trọng yếu như làm sai nghĩa, tự thêm nội dung nguồn, đảo thuật ngữ quan trọng hoặc dùng lại nội dung trái phép.
- Hoàn tất nội dung học về thuật ngữ, bảo mật và điều khoản hợp đồng.
- Chỉ nhận nhiệm vụ nhỏ có giám sát.

Mẫu ứng tuyển được giữ làm bằng chứng năng lực và không được xuất bản nếu ứng viên cùng chủ thể quyền chưa đồng ý. Không được yêu cầu ứng viên dịch miễn phí một chương có giá trị thương mại để “chứng minh” năng lực.

### 4.5. Ba nhiệm vụ có giám sát để nhận chứng nhận đầy đủ

Ứng viên tập sự hoàn thành ba nhiệm vụ dịch quy mô nhỏ, có trả công và có người giám sát. Mỗi nhiệm vụ cần xác định giới hạn từ/chương, phiên bản bản nguồn, ngôn ngữ đích, thời hạn, mức trả và quyền sử dụng.

Nội dung có thể là mẫu được đặt hàng, có giấy phép, thuộc phạm vi công cộng hoặc là công việc hợp đồng thật đã thanh toán/được cho phép. Bản dịch được chấm cùng rubric sáu tiêu chí. Mỗi nhiệm vụ phải đạt tối thiểu 80/100 và không có lỗi trọng yếu. Có một cơ hội sửa với phản hồi cụ thể; lần sửa không xóa điểm lần đầu.

Sau ba nhiệm vụ đạt, hội đồng chứng nhận độc lập có thể cấp chứng nhận đầy đủ. Nếu chưa đạt, ứng viên được học lại phần còn yếu và có thể làm lại bằng nhiệm vụ mới. Nếu đầu ra được INKBAY sử dụng hoặc ảnh hưởng quyết định thật, nhiệm vụ phải có thù lao. Số lần thi lại và thời gian giữa các lần phải được chốt trước thí điểm, không cho thử vô hạn ngay lập tức.

Yêu cầu ba nhiệm vụ có trả công và ngân sách tập sự là đề xuất mới, chưa phải điều khoản có sẵn của v9.2.5. Không mở phần này trước khi duyệt bảng giá, ngân sách, quyền sử dụng nội dung và cách xin đồng ý.

### 4.6. Tuyển chọn và hợp đồng cụ thể

Với từng vị trí, tác giả vẫn là người chọn. Người nhận đề nghị có 7 ngày để chấp thuận đúng điều khoản. Chỉ có một đề nghị đang chờ cho mỗi vị trí. Khoản ký quỹ dịch giả 500 INK chỉ được giữ sau khi đã có đồng ý, hợp đồng snapshot và mọi điều kiện kích hoạt.

Dịch giả phải nộp chương đầu trong vòng 30 ngày từ ngày hợp đồng hoạt động, trừ thời gian tạm dừng hợp lệ. Nếu có chương nguồn đủ điều kiện mà 60 ngày chưa có chương được chấp nhận, hợp đồng có thể vào trạng thái cảnh báo và thời gian khắc phục tối đa 30 ngày. Không tự kết luận có lỗi hay tịch thu ký quỹ chỉ vì trễ hạn.

Giới hạn tác giả hủy đề nghị tối đa hai lần trong 30 ngày; hoàn 170 INK khi đề nghị kết thúc hợp lệ; snapshot bàn giao; số chương bất biến; giữ đúng phần tranh chấp và dùng hợp đồng kế nhiệm—tất cả được giữ nguyên theo v9.2.5.

### 4.7. Duy trì chất lượng dịch giả

- Rà soát mẫu công việc mới nhất theo quý khi người dịch còn hoạt động.
- Trong 10 nhiệm vụ đầu của thí điểm, rà soát toàn bộ trước khi xuất bản; sau đó kiểm tra ngẫu nhiên ít nhất 10%, tăng tỷ lệ nếu có dấu hiệu chất lượng giảm.
- Gia hạn mỗi 12 tháng, xét chính sách mới, công việc gần đây, quyền sử dụng, chất lượng và biện pháp khắc phục.
- Nhãn chất lượng luôn gắn với đúng phiên bản và rubric. Chứng nhận dịch giả không đồng nghĩa mọi bản dịch của người đó đã được xác minh chất lượng.

## 5. Lộ trình trở thành Người đánh giá

### 5.1. Ba chứng nhận riêng

Người đánh giá có thể nộp hồ sơ cho một hoặc nhiều loại chứng nhận:

1. **Đánh giá mẫu ứng viên:** chấm bài dịch tuyển dụng.
2. **Đánh giá bản dịch đã xuất bản:** xem xét một phiên bản có đủ số chương.
3. **Nghiệm thu mốc hợp đồng:** đối chiếu sản phẩm bàn giao với điều khoản đã ký.

Các chứng nhận không thay thế nhau. Người đánh giá không mặc nhiên là người kiểm duyệt, trọng tài, bên hợp đồng hay người quyết định tài chính.

### 5.2. Điều kiện và học tập

Ứng viên cần thể hiện năng lực ngôn ngữ và hiểu biết chủ đề tương ứng; học về rubric, bằng chứng, xung đột lợi ích, phản hồi có lý do, tính liêm chính của điểm số và giới hạn khiếu nại.

Ngưỡng đề xuất cho bài kiểm tra hiểu chính sách là **90/100**, đồng thời phải đúng tất cả câu hỏi trọng yếu về liêm chính và an toàn. Đây là ngưỡng thí điểm cần kiểm chứng, không thay thế ngưỡng 80 điểm trong các bài đánh giá nội dung của v9.2.5.

### 5.3. Bài hiệu chuẩn thực hành

Ứng viên chấm năm tình huống ẩn danh theo chứng nhận đăng ký:

- Đánh giá mẫu ứng viên: sáu tiêu chí có trọng số theo v9.2.5.
- Đánh giá ấn bản: bốn tiêu chí ngang nhau—độ trung thành ý nghĩa, độ tự nhiên, nhất quán thuật ngữ, trình bày/biên tập.
- Nghiệm thu mốc hợp đồng: tiêu chí trong hợp đồng; không thay bằng nhãn chất lượng công khai hoặc kết luận kiểm duyệt.

Ngưỡng đề xuất: đạt ít nhất 85/100 tổng thể, nằm trong khoảng điểm chuyên gia đã công bố ở ít nhất bốn trên năm tình huống và không mắc lỗi trọng yếu về bằng chứng, xung đột hoặc quy trình. Đáp án chuẩn nên là khoảng điểm có lập luận, không phải một con số duy nhất bất khả tranh luận. Khoảng sai số cần được kiểm thử độ nhất quán giữa người chấm và phê duyệt theo từng phiên bản rubric.

### 5.4. Tập sự có giám sát và cấp chứng nhận đầy đủ

Sau khi hiệu chuẩn, ứng viên làm ba nhiệm vụ có giám sát theo đúng loại chứng nhận. Nếu kết quả có thể ảnh hưởng ứng viên, nhãn chất lượng, nghiệm thu hợp đồng hoặc quyết định vận hành khác thì đó là nhiệm vụ thật và phải trả công.

Người đánh giá độc lập xem bằng chứng, cách chấm, lý do và thời hạn. Mỗi nhiệm vụ phải đạt QA quy trình ít nhất 80/100. Nếu QA dưới 80, gửi thông báo giải thích và cho 7 ngày kháng nghị; không trả khoản đang tranh chấp hoặc chuyển vào quỹ đào tạo khi kháng nghị hợp lệ còn mở.

Với khoản đánh giá ứng viên, giữ nguyên quy tắc: 10 INK cho một nhiệm vụ đánh giá, trả khi QA cuối cùng đạt chuẩn; nhiệm vụ chưa làm vì thiếu năng lực thì 10 INK tương ứng hoàn lại đúng ứng viên. Không chuyển suất chưa làm sang quỹ đào tạo.

Hoàn thành ba nhiệm vụ đạt chuẩn cho phép hội đồng độc lập cấp chứng nhận đầy đủ. Chứng nhận chỉ bao gồm loại nhiệm vụ và cặp ngôn ngữ đã được kiểm tra.

### 5.5. Nguyên tắc đánh giá công bằng

Người đánh giá phải chấm độc lập trước khi xem điểm người khác; dẫn rõ bằng chứng và rubric; nêu điều chưa chắc chắn thay vì đoán; sửa sai bằng ghi nhận điều chỉnh có lịch sử, không xóa điểm gốc.

Không thưởng thêm cho việc ứng viên được nhận hay bị loại, một điểm số cụ thể, nhãn tốt/xấu hoặc kết quả tranh chấp. Đánh giá ứng viên cần ba người và dùng trung vị; chênh lệch từ 20 điểm theo đường xem xét bất đồng. Đánh giá chất lượng ấn bản cần ba người; trung vị dưới 80 nghĩa là không cấp nhãn, không phải vi phạm. Nghiệm thu mốc dựa duy nhất vào snapshot hợp đồng.

### 5.6. Duy trì chứng nhận đánh giá

- Hiệu chuẩn kín ban đầu và khi rubric thay đổi lớn.
- Rà soát hàng quý về tuân thủ rubric, bằng chứng, xung đột, thời hạn và kiểm toán.
- Trong 10 nhiệm vụ đầu, kiểm tra toàn bộ; sau đó kiểm tra ngẫu nhiên tối thiểu 10%, tăng nếu có sự cố.
- Gia hạn sau 12 tháng.
- Một lỗi QA có thể sửa thường dẫn đến hướng dẫn lại và hiệu chuẩn. Hai kết quả QA cuối cùng liên tiếp dưới 80 yêu cầu tạm dừng đánh giá độc lập cho đến khi học lại và thi lại.
- Vi phạm trọng yếu về liêm chính, bảo mật hoặc che giấu xung đột có thể khiến chứng nhận bị tạm ngưng để bảo vệ hệ thống, chờ người độc lập xem xét.

Đồng ý với số đông không tự nó chứng minh người đánh giá chính xác. Chất lượng được xét qua khiếu nại độc lập, kiểm tra mù và lập luận.

## 6. Lộ trình trở thành Người kiểm duyệt

### 6.1. Quyền hạn và giới hạn

Người kiểm duyệt áp dụng chính sách cộng đồng vào vụ được giao. Họ không tự quyết tranh chấp tiền hợp đồng nếu không có chứng nhận trọng tài riêng; không sửa sổ tiền; không xem số báo cáo, đánh giá thấp, điểm chất lượng, tín hiệu thiết bị hay thiếu năng lực là bằng chứng vi phạm; không xét khiếu nại của vụ mình từng xử lý hoặc đã xem phiếu kín; không nhận thưởng theo hướng bỏ phiếu.

### 6.2. Điều kiện đầu vào

Ứng viên phải qua sàng lọc chung về danh tính, ứng xử, quyền riêng tư và xung đột; chứng minh ngôn ngữ theo tier thấp nhất phù hợp với thị trường. Theo v9.2.5, ngưỡng tham chiếu là B1 cho T3, B2 cho T2, C1 cho T1, tùy chính sách được duyệt.

Khóa học gồm chính sách, bằng chứng, chuyển cấp an toàn trẻ em, phân biệt báo cáo bản quyền/vi phạm thường, rút lui khi xung đột, viết quyết định, thông báo, kháng nghị và giới hạn giữ tiền.

Ngưỡng đề xuất: bài thi chính sách đạt 90/100 trở lên và đúng mọi câu trọng yếu về an toàn, riêng tư, xung đột, quyền hạn. Làm năm tình huống mô phỏng: không vi phạm, thiếu bằng chứng, thiếu năng lực hội đồng, chuyển báo cáo an toàn khẩn cấp và giữ tạm thời đúng phạm vi.

Ngưỡng 90 điểm là đề xuất cần hiệu chuẩn. Tình huống mô phỏng không phải quyết định thật, không cấp quyền xem hồ sơ nhạy cảm, không tạo finding hay ảnh hưởng tài chính.

### 6.3. Quan sát và tập sự

Sau khi đạt bài thi, ứng viên quan sát ít nhất năm buổi xử lý tình huống đã ẩn danh hoặc giới hạn truy cập. Ứng viên phải thể hiện đúng cách xác định xung đột, phân loại bằng chứng, chọn phạm vi xử lý và viết lý do trong cả năm bài mô phỏng.

Người tập sự được đề xuất kết quả dự thảo trong nhiệm vụ có giám sát và được trả công. Người kiểm duyệt cấp cao quyết định độc lập. Người tập sự chưa được bỏ phiếu, phê duyệt giữ tiền, liên hệ các bên với tư cách người ra quyết định hoặc xem bằng chứng không cần thiết.

Tiếp theo là ba nhiệm vụ có giám sát, trả công, QA quy trình tối thiểu 80/100 và không có vi phạm trọng yếu. Ba nhiệm vụ này không tính là số vụ độc lập để thăng tier. Người đào tạo và người QA cuối cùng nên khác nhau nếu có người đủ chuẩn; ngoại lệ phải được ghi lý do và kiểm tra xung đột.

### 6.4. Cấp T3 — cấp hội đồng đầu vào

Sau khi đạt tập sự, hội đồng độc lập có thể cấp:

- Chứng nhận ngôn ngữ kiểm duyệt cho ngôn ngữ và chính sách cụ thể.
- Tier T3 nếu đạt B1 trở lên và năng lực nội bộ được xác nhận.

T3 là cấp thấp nhất được cân nhắc tham gia hội đồng, không phải ngoại lệ về độ tin cậy. Người T3 vẫn chịu cùng tiêu chuẩn bằng chứng, xung đột, kiểm tra, khiếu nại, bảo mật và ứng xử.

Không hạ cấu hình hội đồng bảy người. Thành phần vẫn là 4 T1, 2 T2 và 1 T3 khi có pool phù hợp. Quorum ít nhất năm phiếu hợp lệ; để kết luận một hướng cần ít nhất năm trên bảy phiếu cùng hướng. Thiếu người thì chuyển cấp hoặc để trạng thái có thể mở lại, không giảm quorum.

### 6.5. Phân biệt tier, thứ hạng và năng lực ngôn ngữ

Ba khái niệm độc lập:

- **Tier T1/T2/T3:** quyết định cơ cấu hội đồng.
- **Bậc MOD_R1/MOD_R2/MOD_R3:** theo dõi tiến trình nghề nghiệp.
- **Năng lực CEFR A1–C2:** chứng minh trình độ ngôn ngữ.

Giữ nguyên tiêu chí v9.2.5:

- T3: B1 trở lên và đánh giá nội bộ.
- T2: B2 trở lên, ít nhất 20 nhiệm vụ hợp lệ đã hoàn tất.
- T1: C1 trở lên, ít nhất 50 nhiệm vụ hợp lệ.
- MOD_R1 lên MOD_R2: ít nhất 15 vụ đã giải quyết; độ chính xác chung và 15 vụ gần nhất từ 80%; đúng hạn từ 90%; không có vi phạm trong 14 ngày trước.
- MOD_R2 lên MOD_R3: ít nhất 35 vụ tổng, trong đó 15 vụ ở MOD_R2; độ chính xác chung từ 88%, 15 vụ gần nhất từ 86%, đúng hạn từ 95%, không bị hạ tier trong 30 ngày.
- Ngưỡng hạ cấp và số mẫu tối thiểu khác tiếp tục theo v9.2.5.

Độ chính xác dùng kết quả từ hội đồng khiếu nại tách biệt hoặc kiểm toán mù độc lập. Thiếu mẫu không tự thăng/hạ cấp. Người kiểm duyệt được xem cách tính và khiếu nại trong 7 ngày.

### 6.6. Quyền chuyên trách an toàn trẻ em

Chứng nhận kiểm duyệt thường không cấp quyền xem tài liệu nghi ngờ xâm hại/bóc lột tình dục trẻ em, bằng chứng nhạy cảm thô hay hồ sơ định danh hạn chế.

Quyền chuyên trách cần tuyển chọn riêng, xác minh điều kiện hợp pháp, đào tạo xử lý và chuyển cấp an toàn, giới hạn mục đích truy cập, ghi nhật ký, quy định lưu/xóa, cùng lịch trực chính và dự phòng đã kiểm tra. Không cấp quyền trước khi thị trường có lịch trực và đã diễn tập. Nếu thiếu trực, chỉ tắt phạm vi xuất bản/phục vụ cần hỗ trợ khẩn cấp; vẫn duy trì tiếp nhận báo cáo và chức năng khác.

### 6.7. Duy trì chứng nhận kiểm duyệt

- Kiểm tra xung đột trước khi giao việc và trước khi gửi phiếu.
- Mười vụ độc lập đầu được rà soát toàn bộ nếu có thể; sau đó kiểm toán mù ít nhất 10% vụ đã đóng, đúng quy tắc hiện hành.
- Giữ nguyên tiêu chí chính xác, thăng/hạ cấp, đúng hạn; thiếu mẫu không thành kết luận bất lợi.
- Gia hạn hàng năm, gồm cập nhật chính sách, phạm vi, ứng xử, riêng tư và kết quả kiểm toán.
- Lỗi viết hoặc áp dụng rubric có thể sửa thì hướng dẫn lại; lỗi lặp lại dẫn đến tạm dừng/đào tạo lại. Nguy cơ nghiêm trọng về an toàn, riêng tư hoặc liêm chính có thể dẫn đến tạm ngưng bảo vệ và xem xét độc lập.

## 7. Duy trì chất lượng, xử lý vi phạm và khiếu nại

### 7.1. Chỉ số chất lượng phù hợp

Theo dõi:

- Tuân thủ rubric và chính sách.
- Khả năng truy nguyên bằng chứng và mức đầy đủ.
- Lý do rõ ràng, có căn cứ.
- Khai báo và rút lui đúng khi có xung đột.
- Đúng hạn và thông báo kịp thời.
- Kết quả kiểm toán và quy trình khiếu nại độc lập.
- Tuân thủ riêng tư, an toàn và quy trình.
- Hoàn thành sửa lỗi/đào tạo lại.

Không xếp hạng người làm theo tỷ lệ ứng viên đậu, hướng bỏ phiếu, ý muốn tác giả, số người bị xử phạt, tỷ lệ báo cáo được chấp nhận, đánh giá công khai hoặc số tiền bị ảnh hưởng.

### 7.2. Huấn luyện lại

Với lỗi không nghiêm trọng và có thể sửa:

1. Báo rõ ví dụ, rubric và chính sách liên quan.
2. Cho người làm phản hồi hoặc yêu cầu sửa sai dữ kiện.
3. Giao nội dung học lại hoặc bài hiệu chuẩn có giám sát.
4. Chỉ giới hạn đúng kỹ năng/phạm vi bị ảnh hưởng.
5. Khôi phục quyền làm độc lập khi đạt chuẩn khắc phục.

Đào tạo lại không được dùng để lén thay kết luận cuối cùng; kết luận chỉ sửa qua thủ tục khiếu nại hoặc điều chỉnh có liên kết.

### 7.3. Tạm ngưng bảo vệ và thu hồi

Có thể tạm ngưng ngay để ngăn rủi ro khi có bằng chứng đáng tin về làm giả chứng cứ/điểm, che giấu xung đột nghiêm trọng, thông đồng, tiết lộ tài liệu trái phép, đe dọa/trả đũa, lạm quyền, làm việc ngoài phạm vi nhiều lần hoặc nguy cơ an toàn/pháp lý nghiêm trọng.

Thông báo tạm ngưng cần ghi phạm vi, nhóm lý do, ngày xem xét và cách phản hồi. Người độc lập phải sớm xem xét. Tạm ngưng không phải kết luận cuối; không tự tịch thu thù lao đã kiếm được hoặc sửa số dư người dùng. Thu hồi chứng nhận cần quy trình có lý do và quyền khiếu nại. Chỉ thu hồi ở phạm vi liên quan, trừ khi bằng chứng cho thấy cần phạm vi rộng hơn.

### 7.4. Kháng nghị

- Ứng viên khiếu nại bài thi, cấp chứng nhận hoặc từ chối gia hạn trong 7 ngày.
- Người đang giữ vai trò khiếu nại QA/kỷ luật trong 7 ngày.
- Người xét phải tách biệt với người huấn luyện, giám sát, chấm và ra quyết định ban đầu.
- Kết quả nêu rõ có giữ nguyên, đảo ngược hay yêu cầu đánh giá lại; kèm căn cứ.
- Nếu thông báo không đến hoặc không nêu hạn, thời hạn khiếu nại chỉ bắt đầu hợp lý sau thông báo sửa.
- Sửa khoản tiền bằng bút toán điều chỉnh có liên kết; không xóa lịch sử.

### 7.5. Quyền khiếu nại và đơn lặp lại

Khiếu nại bài thi, chứng nhận, QA, gia hạn, tạm ngưng hay thu hồi chứng nhận được gửi miễn phí. Khoản cọc thủ tục 100 INK trong v9.2.5 chỉ thuộc phạm vi khiếu nại kiểm duyệt được quy định ở đó; không phải phí chứng nhận và không được tự áp lên ứng viên vai trò.

Khiếu nại không thành công không đồng nghĩa lạm dụng, không làm mất cọc hay tiền công đã kiếm được. Đơn lặp lại giống hệt có thể đóng là trùng sau khi giải thích lý do, nhưng phải cho phép nộp bằng chứng mới, sửa lỗi quy trình hoặc khiếu nại quyết định mới. Gian lận, thông đồng, đe dọa hoặc cố ý phá quy trình phải được xét riêng bởi người độc lập, có thông báo, bằng chứng, quyền phản hồi và quyền khiếu nại. Cọc khiếu nại kiểm duyệt tuân theo v9.2.5: hoàn sau khi xử lý bất kể kết quả; chỉ xem xét xử lý nếu có kết luận gian lận riêng và đã hết cửa sổ khiếu nại của kết luận đó.

## 8. Gia hạn chứng nhận và điều kiện năng lực

### 8.1. Gia hạn

Mọi chứng nhận có thời hạn 12 tháng. Gia hạn cần:

- Điều kiện và khai báo xung đột còn hợp lệ.
- Hoàn thành cập nhật chính sách/đào tạo bắt buộc.
- Rà soát công việc gần đây và lịch sử kiểm toán.
- Thi hiệu chuẩn lại nếu rubric đổi hoặc độ tin cậy giảm.
- Xác nhận ngôn ngữ, thị trường, quyền sử dụng và nguồn thù lao còn phù hợp.

Chứng nhận hết hạn giữa lúc đang có việc không xóa công việc đã làm. Không giao việc mới sau ngày hết hạn. Việc đang mở phải được bàn giao hoặc hoàn tất theo ngoại lệ có văn bản và người độc lập phê duyệt; không tự gia hạn.

Kiểm tra trạng thái tại thời điểm ghi nhận kết quả phải dùng quyền hiện hành, không dùng bản lưu trước đó. Nếu kết quả được ghi nhận trước thời điểm hết hạn/tạm ngưng, giữ hồ sơ nhưng có thể đưa qua rà soát độc lập; nếu trạng thái hạn chế có hiệu lực trước, chặn kết luận cuối và chuyển giao theo mục 2.8. Không có thời gian ân hạn chung.

### 8.2. Cửa năng lực của từng dịch vụ

- **Chợ dịch giả:** tối thiểu một dịch giả còn hiệu lực, rảnh, không xung đột và đúng chiều dịch; cần danh sách dự phòng phù hợp với mức dịch vụ đã công bố.
- **Đánh giá ba người:** tối thiểu ba người đủ điều kiện cho đúng nhiệm vụ và ngôn ngữ, kèm phương án thay người giữ độc lập. Thiếu người thì trì hoãn; không giảm hội đồng hoặc thu thêm phí.
- **Kiểm duyệt P2:** cần ít nhất 20 người kiểm duyệt đủ điều kiện và đang hoạt động trong ngôn ngữ đó trước khi thu cọc hoặc bắt đầu 30 ngày gom ủng hộ. Mỗi hội đồng vẫn cần 7 người và đúng cơ cấu/quorum.
- **An toàn trẻ em P0:** cần lịch trực chuyên trách chính/dự phòng, đường chuyển cấp, kiểm tra thông báo và diễn tập đạt trước khi phục vụ phạm vi liên quan.

Danh sách chờ dịch giả không thay thế ngưỡng cố định 20/7 của kiểm duyệt. Mức dịch vụ cho chợ dịch giả cần được chọn trước thí điểm.

#### Quy trình chờ vì thiếu năng lực

Thiếu người làm dừng đồng hồ xét nội dung; không tạo kết luận trượt, vi phạm, giảm quorum, phí bổ sung hay suy đoán bất lợi. Người dùng được biết giai đoạn, lý do đang chờ, bước bị khóa và ngày cập nhật tiếp theo, nhưng không thấy danh tính hay phiếu kín.

Với hồ sơ chỉ bị chặn do thiếu năng lực, gửi cập nhật ít nhất mỗi 7 ngày. Đến ngày 30, yêu cầu người dùng chọn chờ thêm một chu kỳ 30 ngày hoặc rút. Mỗi chu kỳ sau cần một lựa chọn mới. Nếu không phản hồi, chuyển sang **PAUSED_AWAITING_USER**: không giao việc/thu thêm tiền, giữ quyền tiếp tục hoặc rút, và phần tiền chưa sử dụng vẫn được hoàn về nguồn gốc. Khi rút hoặc dừng vì thiếu năng lực, hoàn tiền chưa dùng; chỉ trả công việc hợp lệ đã hoàn thành. Im lặng không phải đồng ý, kết luận nội dung hay mất quyền lợi.

Thông báo chọn phương án ngày 30 được đưa vào hộp thư trong tài khoản và gửi qua kênh thông báo đã duyệt. Nếu không xác nhận được việc gửi, hồ sơ vẫn ở trạng thái tạm dừng; không bắt đầu đếm hạn phản hồi hoặc tịch thu tiền. Khi người dùng quay lại, giữ nguyên quyền và số dư; mọi việc mới vẫn phải qua kiểm tra năng lực và nguồn tiền.

Mục tiêu 7 ngày cho rà soát bất đồng ứng viên vẫn chỉ là mục tiêu, không phải lý do đánh trượt hay thu thêm phí. Đồng hồ gom ủng hộ P2 trong 30 ngày tách biệt với đồng hồ chờ nhân sự; chỉ bắt đầu sau khi đủ ngưỡng 20 người hoạt động. Nếu không lập được hội đồng, chuyển sang quy trình chờ trên; rút/dừng vì thiếu năng lực thì hoàn khoản cọc thủ tục theo v9.2.5.

### 8.3. Điều kiện mở thí điểm

Chỉ thí điểm theo thị trường/cặp ngôn ngữ đã chọn khi:

1. Vai trò, rubric, chính sách và thông báo ứng viên đã công bố.
2. Mọi mức thù lao và nguồn quỹ được duyệt, có tiền và hiển thị trước khi nhận việc.
3. Danh sách nhân sự đáp ứng điều kiện năng lực của từng dịch vụ.
4. Người đào tạo, chấm, giám sát, duyệt và phê duyệt đã qua kiểm tra tách biệt trách nhiệm.
5. Nội dung học/thi có quyền sử dụng và đã rà soát quyền riêng tư.
6. Đã diễn tập thi, hỗ trợ tiếp cận, thông báo, khiếu nại, kiểm toán và tạm ngưng.
7. Kiểm tra xung đột hoạt động đủ cả bốn lần.
8. Không giao nhiệm vụ ngoài chứng nhận, phạm vi hoặc nguồn tài trợ.
9. Đã giữ đủ tiền cho công việc gốc và khoản dự phòng tối đa cần cho rà soát/thay người từ nguồn được duyệt, không thể dùng chéo.
10. Đã diễn tập trạng thái hết hạn/tạm ngưng, nộp kết quả đồng thời, chờ năng lực, rút/hoàn tiền, rà soát tài khoản liên kết, thông báo riêng tư và tách dữ liệu mô phỏng/vận hành thật.

Mười nhiệm vụ đầu cho mỗi vai trò/phạm vi được kiểm tra chất lượng độc lập 100%. Sau đó tối thiểu kiểm toán ngẫu nhiên 10%; tăng tỷ lệ nếu có sự cố hay chất lượng giảm.

### 8.4. Tạm dừng và mở rộng

Chỉ tạm dừng vai trò/cặp ngôn ngữ/thị trường/loại nhiệm vụ bị ảnh hưởng khi thiếu chính sách, người giám sát, rate card, tiền, roster, trực chuyên trách; đang có sự cố nghiêm trọng chưa giải quyết; bài thi/rubric cho kết quả không đáng tin; hoặc không đáp ứng được cơ cấu/quorum an toàn.

Ngưỡng đề xuất để mở rộng sau thí điểm:

- 100% nhiệm vụ được giao đúng người có chứng nhận hiện hành, đúng phạm vi và có ghi nhận kiểm tra xung đột.
- 100% mười nhiệm vụ đầu qua kiểm tra độc lập đạt ngưỡng hoặc được sửa trước khi sử dụng.
- Sau khi chuyển sang lấy mẫu, từng việc được kiểm toán đạt QA từ 80/100 và không còn lỗi nghiêm trọng chưa xử lý.
- Hồ sơ khiếu nại, thông báo, quyền riêng tư, thù lao và đối soát đầy đủ.
- Năng lực và dự phòng ổn định trong khoảng thời gian quan sát đã được duyệt.

Đây là tiêu chí đề xuất cần xác thực qua thí điểm, không phải bằng chứng rằng hệ thống đã đạt.

## 9. Hồ sơ, quyền riêng tư và minh bạch

Chỉ lưu bằng chứng cần thiết về chứng nhận và nhiệm vụ:

- Kết quả xác minh danh tính và tham chiếu được bảo vệ; không đưa định danh thô vào hồ sơ thông thường.
- Vai trò, phạm vi ngôn ngữ/thị trường, phiên bản rubric/chính sách.
- Khóa học, lần thi và lý do kết quả.
- Người giám sát, người chấm, người duyệt, khai báo xung đột và quyết định rút lui.
- Thay đổi trạng thái chứng nhận, ngày hiệu lực/hết hạn, hạn chế và kiểm toán.
- Điều khoản nhiệm vụ, thù lao, nguồn tiền, bằng chứng hoàn tất, QA, khiếu nại và trạng thái thanh toán.
- Thông báo, phản hồi và lý do cuối cùng khi từ chối gia hạn/tạm ngưng/thu hồi.

Ứng viên xem được phạm vi chứng nhận, hạn, điểm cần học lại, phản hồi, trạng thái khiếu nại và tiền công. Không được xem dữ liệu riêng của ứng viên khác, bằng chứng kiểm duyệt, phiếu kín hoặc định danh người khác nếu không có mục đích được duyệt.

Hồ sơ công khai chỉ có thể hiển thị chứng nhận còn hiệu lực, ngôn ngữ, tier khi thích hợp và ngày hết hạn. Không được tạo ấn tượng chứng nhận bảo đảm hoàn hảo, là chứng thực pháp lý, bảo đảm có việc hoặc xác nhận chất lượng mọi nội dung.

### 9.1. Thông báo và chống suy luận danh tính

Thông báo riêng phải đủ để người nhận hiểu và phản hồi: phạm vi quyết định, nhóm lý do, phiên bản chính sách/rubric, tóm tắt bằng chứng liên quan, ngày hiệu lực, hạn phản hồi/khiếu nại và kênh hỗ trợ. Ẩn danh người báo cáo, nhân chứng, ứng viên khác và thành viên hội đồng, trừ khi pháp luật yêu cầu tiết lộ và đã được phê duyệt riêng. Không tiết lộ phiếu kín, hướng bỏ phiếu, điểm cá nhân của người khác, thành phần hội đồng chính xác hoặc chi tiết thời gian có thể nhận diện người chấm.

Cập nhật công khai/nhóm chỉ dùng trạng thái quy trình rộng; tránh số lượng quá nhỏ, thời điểm quá chính xác hoặc tổ hợp ngôn ngữ–quy mô hội đồng–thời điểm khiến suy ra danh tính. Trước thí điểm, người phụ trách quyền riêng tư phải thử các mẫu thông báo/màn hình và duyệt ngoại lệ kèm lý do.

### 9.2. Tách dữ liệu học tập, mô phỏng và vận hành thật

Hồ sơ học/mô phỏng phải được đánh dấu không phải dữ liệu vận hành, dùng dữ liệu giả lập hoặc đã khử định danh hợp lệ. Không được tạo kết luận thật, tác động thanh toán/hạn chế người dùng/nhãn chất lượng, hoặc kinh nghiệm kiểm duyệt dùng để thăng MOD_R1/R2/R3 hay T1/T2/T3. Bài thi mô phỏng chỉ được tính cho yêu cầu học/chứng nhận đã công bố; không tính là vụ thật hay nhiệm vụ vận hành.

Kết quả mô phỏng được lưu trong hồ sơ chứng nhận hạn chế truy cập cho mục đích đạt chuẩn/khiếu nại; phải tách khỏi hồ sơ vụ thật, sổ tiền công, chỉ số vận hành và hồ sơ công khai. Không tự sao chép bằng chứng vụ thật vào môi trường học. Nếu được phép tái sử dụng tài liệu đã khử dữ liệu, phải ghi nhận một chiều, giới hạn quyền truy cập và rà soát quyền riêng tư/bản quyền. Nhiệm vụ tập sự có trả công mà ảnh hưởng quyết định thật là công việc vận hành, không phải mô phỏng.

## 10. Ai chịu trách nhiệm cho từng quyết định

| Quyết định | Chủ sở hữu | Kiểm soát độc lập tối thiểu |
|---|---|---|
| Chính sách, rubric, ngưỡng | Chủ sở hữu chính sách theo thị trường | Hai phê duyệt độc lập, báo cáo tác động, test và ngày hiệu lực |
| Điều kiện ứng viên | Bộ phận tuyển chọn | Người xét tách khỏi ứng viên/người đào tạo; có khiếu nại |
| Chấm bài thực hành | Hội đồng người đánh giá đủ chuẩn | Bài ẩn danh, kiểm tra xung đột, rubric có phiên bản |
| Cấp/gia hạn chứng nhận | Hội đồng chứng nhận | Ít nhất hai người độc lập; không để người đề xuất/người đào tạo duy nhất tự duyệt |
| Giao việc/rút lui | Chủ sở hữu dịch vụ | Kiểm tra xung đột các mốc và lưu vết điều chuyển |
| Trả tiền công | Tài chính/sổ giao dịch | Xác nhận nhiệm vụ và nguồn tiền; không phán quyết nội dung |
| Tạm ngưng/thu hồi | Hội đồng năng lực/ứng xử độc lập | Thông báo, phạm vi, bằng chứng, phản hồi, khiếu nại |
| Cấp quyền chuyên trách an toàn trẻ em | Chủ sở hữu an toàn | Căn cứ thị trường, trực chính/dự phòng, truy cập tối thiểu và kiểm toán |

Người yêu cầu, người thực hiện, người đào tạo và người duyệt phải tách vai trò khi chính sách yêu cầu. Hai vai trò cùng một tài khoản không phải hai người.

## 11. Kiểm thử nghiệm thu trước khi đưa vào ứng dụng

Các trường hợp dưới đây là tiêu chí hành vi để kiểm thử hệ thống và thí điểm tương lai; chúng không chứng minh tính năng đã triển khai.

### Tuyển chọn và chứng nhận

- Thiếu điều kiện hợp pháp theo thị trường thì không được vào tập sự hay trạng thái hoạt động.
- Thiếu/hết hạn chính sách chỉ khóa đúng vai trò/phạm vi bị ảnh hưởng.
- Điểm thấp hơn ngưỡng hoặc sai câu trọng yếu không được bù bằng điểm cao ở phần khác.
- Khiếu nại do người khác nhóm chấm/đào tạo ban đầu xem xét.
- Không ai tự duyệt chứng nhận của mình hoặc tính hai quyền phê duyệt từ cùng một tài khoản.
- Chứng nhận hết hạn không nhận việc mới; không xóa việc và khoản thanh toán đã phát sinh.

### Dịch giả

- Chứng nhận A→B không dùng được cho B→A.
- Portfolio không rõ quyền chia sẻ không được dùng để chứng nhận hoặc xuất bản.
- Trung vị 79,99 không đủ; 80,00 đạt ngưỡng số nếu không có lỗi trọng yếu.
- Chênh lệch 20 điểm trở lên đi qua rà soát độc lập, không tự lấy trung bình/xóa điểm.
- Tiền người đánh giá không phụ thuộc ứng viên đậu/rớt.
- Bản dịch tập sự được dùng trong công việc thật phải có trả công và quyền xuất bản rõ.
- Kích hoạt hợp đồng, trạng thái tuyển đủ và giữ 500 INK không được ghi một phần.

### Người đánh giá

- Ba loại chứng nhận không thay thế nhau.
- Thiếu người không làm giảm hội đồng ba người khi quy tắc yêu cầu.
- QA dưới 80 còn trong cửa sổ khiếu nại thì chưa trả hoặc chuyển tiền vào quỹ đào tạo.
- Người có xung đột bị chặn ở lời mời, nhận việc và nộp kết quả.
- Tiền công không đổi theo hướng chấm, quyết định tuyển, nhãn hay kết quả hợp đồng.
- Một khoản phân bổ nhiệm vụ không dùng hai lần hoặc trả từ hai quỹ.
- Chi phí rà soát/thay người được trả từ quỹ dự phòng đã duyệt, không lấy của ứng viên khác.
- Tín hiệu tài khoản liên kết không tự loại hay xử phạt; cần người độc lập xem xét và cho phản hồi.

### Người kiểm duyệt

- Người tập sự không bỏ phiếu, kết luận cuối, duyệt giữ tiền hay xem bằng chứng nhạy cảm không cần thiết.
- Tier T1/T2/T3, CEFR và MOD_R1/R2/R3 là các khái niệm riêng.
- P2 dưới 20 người đủ chuẩn thì không thu cọc và không chạy đồng hồ.
- Hội đồng thiếu 7 người không được mở với quorum thấp hơn; cần 5 phiếu hợp lệ và 5 phiếu cùng hướng.
- Người xử lý vụ cũ không được vào hội đồng khiếu nại.
- Thiếu panel/quorum/trực không trở thành finding hay phạt tiền.
- Bằng chứng an toàn trẻ em bị chặn nếu không có chứng nhận chuyên trách và lịch trực đạt.
- Hồ sơ chờ được cập nhật mỗi 7 ngày; đến ngày 30 người dùng chọn chu kỳ tiếp hoặc rút; im lặng không tạo kết luận bất lợi hay tịch thu.

### Tiền, riêng tư và vận hành

- Không nhận việc chính thức nếu chưa có mức trả được duyệt, hiển thị và có nguồn tiền.
- Việc chưa làm không được tính là hoàn thành; không dùng tiền ứng viên này cho ứng viên khác.
- Lịch sử chứng nhận, nhiệm vụ và quyền lợi hợp lệ không bị xóa theo thao tác đóng tài khoản.
- Định danh thô, bằng chứng riêng và phiếu kín không hiện trong màn hình kiểm toán thông thường.
- Sự cố nghiêm trọng chỉ tạm dừng phạm vi liên quan, không tự khóa toàn bộ sản phẩm.
- Nộp kết quả đồng thời hết hạn/tạm ngưng phải theo thứ tự ghi nhận; kết quả hợp lệ đã nộp được giữ để rà soát, còn hạn chế có hiệu lực trước thì chặn nộp cuối.
- Dữ liệu học/mô phỏng không ảnh hưởng quyết định thật, tiền, nhãn công khai hoặc số vụ kinh nghiệm.
- Thông báo nêu đủ căn cứ khiếu nại nhưng không làm lộ danh tính, phiếu kín hay chi tiết hội đồng có thể suy luận.

## 12. Điều kiện phải chốt trước khi thí điểm

Luồng nghiệp vụ và biện pháp bảo vệ đã được quy định. Các thông số theo thị trường, thương mại và bằng chứng sau vẫn cần chủ sở hữu cụ thể phê duyệt trước khi bật phạm vi liên quan:

1. Cặp ngôn ngữ và thị trường thí điểm.
2. Tuổi hợp pháp và điều kiện làm việc có trả công theo từng thị trường.
3. Cách xác minh danh tính và thời hạn lưu dữ liệu cho mỗi vai trò.
4. Bằng chứng tương đương năng lực ngôn ngữ của dịch giả; biên độ hiệu chuẩn theo vai trò/nhiệm vụ dựa trên bằng chứng chuẩn.
5. Người sở hữu đáp án chuẩn, lịch cập nhật, cách phân xử đáp án và ngưỡng sai số của người đánh giá.
6. Ngân hàng thi kiểm duyệt, câu hỏi trọng yếu và chương trình chính sách theo thị trường.
7. Bảng giá và nguồn quỹ cho nhiệm vụ chứng nhận dịch giả và nghiệm thu hợp đồng.
8. Bảng giá cho người đánh giá ứng viên, đánh giá ấn bản và kiểm duyệt; nguồn dự phòng tối đa cho bất đồng/thay người, vẫn giữ 10 INK mỗi suất ứng viên và quỹ kiểm duyệt 3%.
9. Khoảng cách giữa các lần thi lại và số lần tối đa.
10. Hỗ trợ tiếp cận và mẫu thông báo ứng viên/khiếu nại đã rà soát quyền riêng tư.
11. Thời gian quan sát thí điểm và mức dịch vụ theo từng thị trường. Mốc chờ trong thiết kế này là cập nhật mỗi 7 ngày và yêu cầu chọn phương án mỗi 30 ngày.
12. Phương thức liên kết danh tính hợp pháp, thời hạn lưu dữ liệu và phê duyệt quyền riêng tư, pháp lý, lao động, an toàn trẻ em.

Thiếu thông tin bắt buộc thì chỉ tắt vai trò/ngôn ngữ/thị trường/nhiệm vụ bị ảnh hưởng; không tự đặt giá, quy tắc pháp lý, biên độ chuẩn hay nguồn quỹ.

---

## Tuyên bố kết thúc

Thiết kế này cung cấp đường đi có thể kiểm tra từ ứng viên mới đến người được giao nhiệm vụ chính thức, đồng thời tách rõ năng lực chuyên môn, quyền quyết định và quyền truy cập. Chất lượng được bảo vệ bằng tiêu chí công khai, bài thi có hiệu chuẩn, nhiệm vụ tập sự có giám sát, trả công minh bạch, kiểm tra định kỳ, khiếu nại độc lập và giới hạn phạm vi chứng nhận.

Đây là thiết kế vận hành. Các luồng xử lý không được để ở trạng thái mơ hồ; những con số thương mại, pháp lý, thị trường và hiệu chuẩn phải được phê duyệt trước khi bật. Chỉ mở một vai trò khi chính sách, người đào tạo/chấm độc lập, tiền công và quỹ dự phòng, bảo mật, nhân sự dự phòng, quyền khiếu nại và kết quả diễn tập đều đã được xác nhận. Không được coi một hồ sơ đạt bài thi hoặc một tài liệu hoàn chỉnh là bằng chứng rằng ứng dụng đã sẵn sàng vận hành ngoài thực tế.
