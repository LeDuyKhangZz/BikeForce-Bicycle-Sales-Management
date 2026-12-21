# Chạy Scheduled Task đồng bộ ẩn

## Kiểm chứng 12/12/2026 lúc 18:26 — ảnh Vy

Theo yêu cầu đồng bộ ngay, AMIS ghi 15 dòng và CRM ghi 2 nhân viên lúc 18:20; SaleWork của lượt tổng gặp 500/403. Thử lại riêng `npm run salework:sync` thành công lúc 18:26, ghi 13 tài khoản ngày và cập nhật lại CRM. Đọc trực tiếp báo cáo Vy trong Supabase cho 45 hội thoại, 545 tin gửi, 183 tin nhận, 23 gọi đi, 3 gọi đến, 24.44 phút. AMIS tháng có `current_amount=34.299.000`, `receive_amount=439.000`, `no_of_orders=4`, mốc 18:20:20 giờ Việt Nam. Ảnh cũ có mốc 11:02 cần tải lại/xuất lại để thấy dữ liệu mới. Lượt thủ công tắt Telegram; không thay lịch hoặc code.

## Chẩn đoán 05/12/2026 sau đổi telesale Vy (DEC-126)

Theo ảnh/xác nhận người dùng, chọn biệt danh `Vy Telesale` và giữ khóa `Abraham Kế Toán Bánhàng`; báo cáo đọc CRM `VP-TLS-005`, hiển thị Huỳnh Tố Vy. Script lịch dùng source trong workspace nên nhận mapping mới từ lượt khởi động tiếp theo, web cần deploy riêng. Refresh CRM-only thành công; worker cuộc gọi trả HTTP 200/ghi 1 nhân viên ngày 05/12, chưa có mã Vy. Lượt thử SaleWork có quyền mạng gặp HTTP 403 và `boot-verify-failed-after-3-attempts`, rồi timeout 90 giây chờ Tổng quan; đây là lỗi phiên/nguồn, chưa tới bước chọn tài khoản. Không tuyên bố số liệu Vy đã đầy đủ. Không thay lịch hoặc cấu hình cảnh báo; lượt thử thủ công tắt Telegram.

**Cập nhật sau lượt lịch 08:41–08:42:** SaleWork ghi đủ 12 tài khoản, CRM ghi 2 nhân viên có `VP-TLS-005`; lỗi tổng còn lại chỉ ở AMIS/công nợ. Commit `f78fcd4` đã push/deploy thành công và API ảnh production đã trả ảnh thật đúng Huỳnh Tố Vy/mã CRM/số ngày ghép hai nguồn. Không cần đăng nhập lại chỉ dựa trên lỗi lượt thử trước đó. Phần AMIS tháng vẫn thiếu, tiếp tục theo dõi riêng.

## Chẩn đoán 05/12/2026 lúc 08:20 (ISSUE-065)

Task chính vẫn bật và lặp `PT10M`; task `SaleWork Daily Sync` cũ tắt, SaleWork hiện được gọi từ `reports:sync`. Lượt tự chạy 08:16:22–08:20:07 đã bấm Tổng hợp nhưng timeout 60 giây chờ `table tbody tr`, không có xác nhận ghi Supabase. Log thành công gần nhất là lượt 23:11–23:13 ngày 04/12: 11 tài khoản và Polymind 2/2 HTTP 200, snapshot cục bộ cập nhật 23:12:57. Chị Hương không có trong dropdown nên bị bỏ qua. AMIS lỗi Chọn tham số, CRM báo phiên hết hạn. Chưa có cơ sở xác nhận dữ liệu hôm nay đã cập nhật.

Ngày 04/12 có 27/32 lượt log ghi thành công SaleWork; các lượt còn lại có timeout hoặc lỗi tiến trình. Wrapper chỉ ghi stdout/stderr sau khi process kết thúc, nên một dòng START chưa kèm END không chứng minh riêng SaleWork bị treo. Đọc snapshot cục bộ cần đối chiếu log ghi Supabase vì file được tạo trước lệnh upsert. Chưa đọc lại production DB/ảnh; không khởi chạy thêm sync hoặc thay đổi cấu hình trong lượt kiểm tra này. Lượt lịch kế tiếp theo Scheduler là 08:21:26 ngày 05/12; đối chiếu log kết thúc trước khi xác nhận phục hồi.

## Chẩn đoán 19/11/2026: tác vụ báo lỗi nhưng SaleWork đã ghi

Lượt 00:01 ngày 19/11 mở SaleWork v2 và bấm Tổng hợp nhưng timeout chờ hàng bảng trong 60 giây. Lần ghi trước đó là 23:52 ngày 18/11; ảnh ngày mới hiện `—` theo hàng rào ngày của ISSUE-056. Mapping Nguyễn Nhật Chỉnh đã có. Chưa xác định nguyên nhân nguồn không hiện bảng hoặc vì sao log không có lượt mới giữa 00:05 và 19:00.

Lượt Scheduled Task tự chạy lúc 19:00 ghi thành công 12 tài khoản SaleWork khoảng 19:02; tác vụ tổng kết thúc 19:03 với exit 1 vì AMIS/CRM còn lỗi. Vì `runIndependentSyncGroups` tiếp tục nguồn sau khi một nguồn lỗi, cần đối chiếu dòng `Đã lưu ... tài khoản ngày vào Supabase` và lỗi từng nhóm, không suy ra mọi nguồn đều thất bại từ exit code tổng. Không thay snapshot khác ngày thành dữ liệu hôm nay. Chưa xác nhận lại ảnh production sau lượt phục hồi.

**DEC-090 kiểm chứng thật:** TaskPT10M đã áp dụng. Wrapper -NoTelegram kết thúc12:00:22 exit0/stderr rỗng, Chrome AMIS đóng; harvestCRM lượt tiếp theo tựmở cùngprofile và đóng lại sau exit0. Không cần deploywebsite.

**Kiểm chứng cuối 2026-09-14:** Wrapper -NoTelegram 11:52:54–11:53:25 exit 0, stderr rỗng; AMIS và SaleWork hoàn tất. Lượt Scheduled Task tự chạy kế tiếp chưa quan sát.

**Cập nhật ISSUE-053:** SaleWork đã chạy thật exit 0, ghi đủ 8 tài khoản sau khi chờ Tổng hợp tải hoàn tất (tối đa 180s) và hai lượt bảng đầy đủ/ổn định. Giữ thao tác cũ; script chờ session WebSocket trước mở thống kê. Kiểm tra wrapper dùng -NoTelegram; lượt lịch cần theo dõi riêng.

**2026-09-14 — ISSUE-053:** Script SaleWork chờ loading và reload một lần nếu kẹt trước chọn tài khoản; không force click. AMIS tự tạo cache công nợ tháng hiện tại VN trong harvest ngày. Kiểm tra thật: ACT tháng 09 + push thành công, SaleWork vẫn lỗi nguồn HTTP 500/403/e.reduce sau retry; task toàn chuỗi chưa xác nhận thành công.

Task `BikeForce - Auto Sync Reports` chạy mỗi 10 phút (DEC-090) với logic trong
`scripts/sync-all-reports.bat` → `npm.cmd run reports:sync`.

## Action mới

- Program: `C:\Windows\System32\wscript.exe`
- Arguments: `//B //NoLogo "<PROJECT_ROOT>\scripts\sync-all-reports-hidden.vbs"`
- Start in: `<PROJECT_ROOT>`
- Settings → If the task is already running: **Do not start a new instance**.

VBScript chạy PowerShell ẩn và chờ hoàn tất để truyền exit code về Task Scheduler.
PowerShell khởi động CMD với `CreateNoWindow`, chờ toàn bộ batch, đọc stdout/stderr
đồng thời để tránh kẹt pipe. Wrapper không thay đổi thứ tự hoặc dữ liệu đồng bộ.
Khóa file ngăn hai wrapper chạy chồng nhau, kể cả khi chạy thủ công.

## Cập nhật lại tự động

Mở PowerShell có quyền quản lý task, chuyển vào thư mục dự án rồi chạy:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/install-hidden-report-sync.ps1
```

Installer thay action, `MultipleInstances` và interval lặp (mặc định 10 phút), giữ các thiết lập còn lại.
XML dự phòng được lưu trong `logs/auto-sync-task-<timestamp>.xml` trước khi sửa.
Không cần thay task bằng chế độ chạy dưới tài khoản khác: profile Chrome AMIS hiện tại
vẫn cần được dùng bởi tài khoản Windows đã đăng nhập AMIS.

## Telegram và log

Wrapper đọc `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` từ environment hoặc cấu hình
hiện có trong `.env.local`, `scripts/amis-sync/.env`. Không đưa token vào action.
Nếu chưa cấu hình, thêm hai tên biến trên vào file `.env` bằng giá trị riêng của bạn.
Bot phải được người nhận mở hội thoại trước khi gửi tin.

Exit code khác 0 hoặc exception: gửi một tin tiếng Việt ngắn cho mỗi lượt lỗi, gồm giờ xảy ra,
nguyên nhân dễ hiểu và việc cần làm. Tin không kèm stack trace, exit code hoặc phần cuối log;
những chi tiết đó chỉ nằm trong `logs/auto-sync.log`. Tin cũng nhắc số liệu trên ảnh có thể chưa mới.
Phiên MISA hết hạn được hướng dẫn đăng nhập lại; lỗi widget MISA được hướng dẫn chờ lượt thử lại;
những lỗi khác có hướng dẫn gửi lại tin nhắn để kiểm tra. Thành công: không gửi tin. Wrapper tắt thông báo
AMIS lồng bên trong bằng environment riêng để tránh hai tin cho cùng một lỗi.
Các lượt chạy lỗi liên tiếp vẫn gửi tin; không áp dụng cooldown làm mất cảnh báo.

Toàn bộ stdout/stderr và trạng thái wrapper lưu nối tiếp vào `logs/auto-sync.log`;
log cũ của batch vẫn giữ nguyên. Secret đã biết và Bearer/JWT được che trước khi ghi
log; log file giữ đầy đủ.
Telegram thất bại được ghi vào log và không thay đổi exit code của đồng bộ.

Chỉ cửa sổ console của chuỗi launcher/CMD được ẩn. Chrome AMIS mở tab tương tác cho mỗi lượt;
tab được đóng sau thao tác, lượt kế tiếp tái sử dụng cùng hồ sơ đăng nhập.

## Kiểm chứng

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/test-hidden-sync.ps1
```

Smoke test dùng batch giả và HTTP Telegram giả, với log/lock kiểm thử riêng: thành công không gửi,
lỗi exit 7 giữ đúng exit và gửi hướng dẫn đăng nhập lại, exception trả 1 và gửi thông báo.
Tin không chứa secret, stdout/stderr hoặc exit code.
Không gửi tin Telegram thật trong kiểm thử. Xem Last Run Result của Task Scheduler
và `logs/auto-sync.log` sau lượt lịch tiếp theo để kiểm tra đồng bộ thật.

API Telegram: [sendMessage](https://core.telegram.org/bots/api#sendmessage).

**Kiểm chứng thật 2026-09-13 21:39:** đã chạy task qua launcher mới. push_amis.py gặp ConnectionResetError/WinError 10054 tại upsert; wrapper giữ exit 1, lưu traceback đầy đủ, Telegram API xác nhận gửi thành công lúc 21:39:50. Đồng bộ lượt này chưa hoàn tất vì kết nối bị reset; không phải lỗi launcher. Chưa xác nhận trực quan desktop. Push commit bị auto-review chặn vì quyền chia sẻ lên remote chưa xác minh; chờ người dùng cho phép.
