# Quy tắc thiết kế portfolio .NET Developer

Áp dụng cho mọi thay đổi về giao diện và nội dung của trang này.

**Người xem chính:** nhà tuyển dụng (lướt rất nhanh) và tech lead (đọc kỹ dự án, xem code).

**Mục tiêu:** trong khoảng 10 giây đầu, người xem biết được bạn là ai, làm mạnh về gì, và xem dự án, CV hay liên hệ ở đâu.

Khi các quy tắc mâu thuẫn nhau, ưu tiên theo thứ tự: **dễ đọc → dễ tìm thông tin → tải nhanh → đẹp mắt**.

## 1. Đơn giản

- Mỗi section chỉ truyền tải một ý chính. Phần nào không giúp người xem đánh giá năng lực thì bỏ.
- Mỗi màn hình chỉ có một nút chính (nền màu nhấn). Các nút còn lại dùng kiểu viền hoặc link.
- Dùng khoảng trắng để phân tách nội dung trước khi nghĩ đến đường kẻ, khung hay đổ bóng.
- Không dùng: nhạc nền, video tự phát, popup, con trỏ chuột tùy biến, nhiều hiệu ứng cùng lúc.

## 2. Màu sắc

Một màu nhấn trên nền trung tính. Không thêm màu nhấn thứ hai.

| Vai trò | Mã màu | Dùng cho |
|---|---|---|
| Nền chính | `#ffffff` | Nền trang, card |
| Nền phụ | `#f5f5f5` | Section xen kẽ, khối code |
| Chữ chính | `#1e1e1e` | Tiêu đề, nội dung |
| Chữ phụ | `#4e4e4e` | Mô tả, ngày tháng, chú thích |
| Viền | `#e0e0e0` | Viền card, đường phân cách |
| Màu nhấn | `#0062d3` | Nút chính, link, menu đang chọn |

- Khai báo màu bằng CSS variable ở `:root`, không viết mã màu trực tiếp trong từng component.
- Màu nhấn chỉ chiếm khoảng 10% diện tích, dành cho những thứ bấm được.
- Đỏ và xanh lá chỉ dùng cho thông báo lỗi và thành công.
- Không dùng màu neon hay gradient nhiều màu. Không đặt chữ lên ảnh nếu thiếu lớp phủ tối.
- Tương phản tối thiểu 4.5:1 với chữ thường, 3:1 với chữ lớn (từ 24px).
- Dark mode là tùy chọn. Nếu làm, phải kiểm tra lại tương phản của toàn bộ bảng màu.

## 3. Chữ

- Tối đa 2 font: một font cho nội dung, một font monospace cho code. Font phải hiển thị đúng dấu tiếng Việt.
- Ưu tiên font hệ thống để khỏi tải thêm file. Font monospace: `Consolas, "Cascadia Code", monospace`.
- Nội dung từ 16px trở lên, `line-height` 1.5–1.7, mỗi dòng không quá khoảng 75 ký tự.
- Thang cỡ chữ: 14 / 16 / 20 / 28 / 40px. Không đặt cỡ ngoài thang này.
- Căn trái đoạn văn. Chỉ căn giữa tiêu đề hoặc câu ngắn.
- Không viết hoa toàn bộ câu dài.

## 4. Bố cục

- Thứ tự section: **Hero → Dự án → Kỹ năng → Kinh nghiệm → Giới thiệu → Liên hệ**.
- Nếu kinh nghiệm đi làm mạnh hơn dự án cá nhân, đưa Kinh nghiệm lên trước Dự án.
- Dùng grid của Bootstrap, nội dung rộng tối đa khoảng 1140px.
- Khoảng cách là bội số của 8px. Giữa các section: 80px trên desktop, 48px trên mobile.
- Các card cùng loại phải giống nhau về bo góc, viền, khoảng đệm và tỉ lệ ảnh.

## 5. Điều hướng

- Menu cố định trên đầu, tối đa 6 mục, tên mục ngắn và đúng với tiêu đề section.
- Menu đánh dấu section đang xem. Tiêu đề section không bị header che khi nhảy tới.
- CV, GitHub và liên hệ phải thấy được ngay ở Hero và có lại ở phần Liên hệ.
- Link ra ngoài mở tab mới, kèm `rel="noopener"`.
- Không để link rỗng (`href=""`) hoặc link hỏng. Chưa có link thì ẩn icon đi.

## 6. Nội dung dành riêng cho .NET Developer

### Hero

- Gồm: tên, vị trí, một câu nêu thế mạnh, nút "Xem dự án" và nút "Request CV" (mở email, không đăng file CV vì có số điện thoại).
- Ghi rõ vị trí, ví dụ: *".NET Backend Developer – xây dựng Web API với ASP.NET Core và SQL Server"*.
- Không liệt kê nhiều vai trò không liên quan như Designer, Photographer, Traveler.

### Dự án

Chọn 3–5 dự án tốt nhất, dự án mạnh nhất đứng đầu. Mỗi dự án gồm:

1. Tên và một câu mô tả: làm gì, cho ai.
2. Vấn đề cần giải quyết.
3. Vai trò của bạn, nhất là khi làm nhóm.
4. Công nghệ, kèm phiên bản .NET.
5. Một quyết định kỹ thuật đáng chú ý và lý do chọn.
6. Kết quả, có số liệu thật nếu có.
7. Link GitHub và demo. Với API, dẫn tới Swagger hoặc ảnh chụp Swagger.

Dự án backend ít giao diện thì dùng sơ đồ kiến trúc, sơ đồ database hoặc ảnh Swagger thay cho ảnh màn hình.

### Kỹ năng

Nhóm theo mảng và chỉ ghi những gì bạn trả lời được khi phỏng vấn:

| Nhóm | Ví dụ |
|---|---|
| Backend | C#, ASP.NET Core, Web API, EF Core |
| Database | SQL Server, PostgreSQL, Redis |
| Frontend | Blazor, React, JavaScript |
| Testing | xUnit, Moq |
| DevOps / Cloud | Docker, Azure, GitHub Actions |

- Không dùng thanh phần trăm ("C# 85%") vì con số này không đo được gì. Thay bằng "Dùng chính" / "Đã dùng", hoặc số năm kinh nghiệm.
- Kỹ năng "Dùng chính" phải xuất hiện trong ít nhất một dự án hoặc công việc.

### Cách viết

- Câu ngắn, bắt đầu bằng động từ: *"Xây dựng API..."*, *"Tối ưu truy vấn..."*.
- Không để lại Lorem ipsum hay nội dung mẫu. Không bịa số liệu.
- Trang có hai ngôn ngữ, mặc định là tiếng Anh. Mỗi bản dùng một ngôn ngữ xuyên suốt, trừ thuật ngữ kỹ thuật. Sửa nội dung thì cập nhật cả hai bản. Thuộc tính `lang` của thẻ `<html>` phải khớp.
- Không công khai địa chỉ nhà, mã số sinh viên, hay mã nguồn và dữ liệu nội bộ của công ty cũ.

## 7. Hình ảnh và hiệu ứng

- Ảnh dùng định dạng WebP, có `width` và `height`. Ảnh nằm dưới màn hình đầu thêm `loading="lazy"`.
- Dung lượng: ảnh hero dưới 200KB, ảnh khác dưới 100KB.
- Ảnh chân dung rõ mặt, nền gọn. Không dùng ảnh stock cho phần dự án.
- Chỉ dùng một bộ icon: Bootstrap Icons.
- Hiệu ứng dài 150–300ms, chỉ để phản hồi thao tác như hover, focus, mở menu.
- Tắt hiệu ứng khi người dùng bật `prefers-reduced-motion`.
- Không dùng preloader. Nội dung phải hiện ra ngay.

## 8. Responsive và khả năng tiếp cận

- Thiết kế cho mobile trước. Kiểm tra ở các độ rộng 360, 768, 1024 và 1440px.
- Không có thanh cuộn ngang ở bất kỳ kích thước nào.
- Vùng bấm trên mobile tối thiểu 44×44px.
- Dùng được toàn bộ trang bằng bàn phím, luôn thấy viền focus.
- Ảnh có nội dung phải có `alt`. Nút chỉ có icon phải có `aria-label`.
- Mỗi trang có một thẻ `<h1>`, không nhảy cấp tiêu đề.
- Ô nhập trong form phải có `<label>`, không chỉ dùng placeholder.
- Không truyền đạt thông tin chỉ bằng màu sắc.

## 9. Hiệu năng và SEO

- Lighthouse trên mobile: Performance từ 90, Accessibility từ 95, SEO từ 90.
- LCP dưới 2.5 giây, CLS dưới 0.1.
- Chỉ tải thư viện thực sự dùng. Script đặt cuối trang hoặc thêm `defer`.
- `<title>` theo mẫu: *"Họ Tên – .NET Developer"*. Có `meta description` và thẻ Open Graph để hiển thị đẹp khi chia sẻ lên LinkedIn.

## 10. Checklist trước khi publish

- [ ] Người lạ xem 10 giây nói được bạn làm gì
- [ ] Từ trang đầu, tới được dự án, CV và liên hệ chỉ với một lần bấm
- [ ] Không còn nội dung mẫu, link rỗng hay link hỏng
- [ ] Nội dung trang khớp với bản CV mới nhất, file CV không nằm trong repo
- [ ] Form liên hệ gửi được thật, có thông báo thành công và lỗi
- [ ] Màu, font và khoảng cách đúng mục 2, 3, 4
- [ ] Đã xem trên điện thoại thật và ít nhất 2 trình duyệt
- [ ] Đạt các mốc Lighthouse ở mục 9
