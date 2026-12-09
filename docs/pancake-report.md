# Báo cáo đơn hàng Pancake

Từ 09/12/2026 (DEC-134), hai ô “Tiền nạp Ads” trong ảnh báo cáo Nguyễn Ngọc Triết là tổng nạp **trong tháng hiện tại theo giờ Việt Nam** từ lịch sử `DEPOSIT`, ví dụ `10.000.000/T12`. Sang tháng 1 chỉ cộng giao dịch tháng 1 và hiển thị `/T1`. Số dư Ads và tổng lũy kế trong form Admin không đổi; các số dư mở đầu không được gán ngược vào tháng nào.

`Get-PancakeReport.ps1` lấy đơn của shop `1022081353` theo ngày Việt Nam (UTC+7), phân trang đến khi `response.data` rỗng và xuất:

- CSV tổng hợp: số đơn, doanh thu không gồm đơn hủy, hủy, hoàn, trễ, đơn Ads và GMV Ads;
- CSV phụ cùng tên với hậu tố `-by-source.csv`: số đơn và doanh thu không hủy theo nguồn Shopee/Tiktok/nguồn khác;
- bảng console và dòng `SUMMARY:` để dùng cho Telegram.
- snapshot Supabase qua RPC sau khi migration Pancake đã được áp dụng.

Supabase Cron gọi Edge Function `pancake-sync` lúc 09:00 và 17:00 giờ Việt Nam. Function lấy ngày hiện tại UTC+7, gọi Pancake và UPSERT cùng khóa ngày/cửa hàng. GitHub Actions chỉ còn dùng để chạy tay theo ngày khi đối soát. Đây là số liệu trong ngày, có thể chưa phải tổng kết cuối ngày.

## Chạy bằng PowerShell 5.1 hoặc 7

Đặt API key cho phiên hiện tại mà không ghi vào source:

```powershell
$env:PANCAKE_API_KEY = 'API_KEY_CUA_BAN'
```

Một ngày:

```powershell
./Get-PancakeReport.ps1 -Ngay 2026-10-07 -OutCsv ./artifacts/pancake-report-2026-10-07.csv
```

Nhiều ngày rời nhau:

```powershell
./Get-PancakeReport.ps1 -Ngay 2026-10-05,2026-10-07 -OutCsv ./artifacts/pancake-report-selected.csv
```

Khoảng ngày, mỗi ngày một dòng:

```powershell
./Get-PancakeReport.ps1 -TuNgay 2026-10-01 -DenNgay 2026-10-07 -OutCsv ./artifacts/pancake-report-range.csv
```

Nếu bỏ cả `-Ngay` lẫn khoảng ngày, script dùng hôm nay theo UTC+7. `-OutCsv` luôn bắt buộc. CSV được ghi UTF-8 có BOM để Excel đọc đúng tiếng Việt.

## Cấu hình GitHub Actions

1. Vào repository trên GitHub → **Settings** → **Secrets and variables** → **Actions**.
2. Chọn **New repository secret**, tạo `PANCAKE_API_KEY`; bảo đảm `BIKEFORCE_SUPABASE_URL` và `BIKEFORCE_SERVICE_ROLE_KEY` cũng đã tồn tại.
3. Nếu muốn Telegram, tạo thêm `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID`. Thiếu một trong hai thì bước Telegram tự bỏ qua và workflow vẫn thành công.
4. Push `.github/workflows/pancake-report.yml` lên nhánh mặc định.
5. Vào **Actions** → **Pancake Daily Report** → **Run workflow**. Nhập ngày `yyyy-MM-dd` hoặc để trống để dùng hôm nay theo UTC+7.
6. Mở run vừa tạo: kiểm tra bước chọn ngày, dòng `SUMMARY:` trong bước lấy báo cáo và tải artifact ở cuối trang run. Artifact được giữ 30 ngày.

Hai lịch UTC trong Supabase Cron:

- `0 2 * * *` = 09:00 giờ Việt Nam, báo cáo ngày hiện tại;
- `0 10 * * *` = 17:00 giờ Việt Nam, cập nhật lại ngày hiện tại.

Job được theo dõi tại Supabase Dashboard → Integrations → Cron → History. `PANCAKE_API_KEY` nằm trong Edge Function Secrets; URL project và service credential của lời gọi cron nằm trong Vault. Không đưa các giá trị này vào source hoặc migration.

## Task Scheduler trên Windows (tùy chọn)

Máy chạy task phải có `PANCAKE_API_KEY` ở môi trường của đúng tài khoản chạy task. Tạo **Create Task** → trigger hằng ngày → action **Start a program**:

- Program: `powershell.exe`
- Arguments: `-NoProfile -ExecutionPolicy Bypass -File "C:\duong-dan\Get-PancakeReport.ps1" -OutCsv "C:\duong-dan\artifacts\pancake-report-daily.csv"`
- Start in: thư mục repository.

Không đặt API key trực tiếp trong Arguments vì nó sẽ hiện trong Task Scheduler và danh sách process.

## TikTok Shop Singapore — 19/10/2026

Edge Function đồng bộ độc lập hai shop: Việt Nam `1022081353` dùng UTC+7 và Singapore `1943148428` dùng UTC+8. Shop Singapore giữ hai nguồn Shopee/TikTok; doanh thu Pancake dạng cent được hiển thị bằng SGD (`349` → `S$3.49`) và không cộng vào tổng VND. Ảnh báo cáo giữ tổng quan Việt Nam, đồng thời tách hai nhóm **Nguồn Việt Nam** và **Nguồn Singapore**.

Production cần hai Edge Function Secrets riêng: `PANCAKE_API_KEY` và `PANCAKE_SG_API_KEY`. Không ghi giá trị thật vào source, migration hay tài liệu.
## Tài chính Shopee/TikTok

Từ 26/10/2026, Edge Function gọi thêm Pancake `analytics/sale` cho shop Việt Nam để lưu doanh số thành công, giảm giá, voucher, phí sàn, tiền sàn trả và tiền nạp quảng cáo theo Shopee/TikTok. Endpoint dùng cùng `PANCAKE_API_KEY`; không dùng cookie đăng nhập. Tiền sàn trả khớp giao diện: `price - discount + marketplace_voucher - fee_marketplace`. `ads_top_up` là tiền nạp, không phải chi phí quảng cáo thực tiêu.

Ảnh báo cáo 9:16 dùng RPC `get_latest_pancake_report_image` để đọc cả snapshot đơn hàng và tài chính. Khối **Tài chính theo sàn** hiển thị Doanh số thành công, Tổng phí sàn, Tiền sàn trả và Tiền nạp quảng cáo. Hai chỉ số cũ **Đơn từ Ads** và **GMV Ads** không còn nằm trên ảnh để tránh hiểu nhầm với số tiền quảng cáo thực tế.
