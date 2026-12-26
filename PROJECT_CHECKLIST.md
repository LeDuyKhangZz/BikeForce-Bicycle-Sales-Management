# BikeForce Project Checklist

## 2026-12-26 — Đổi người phụ trách sàn TMĐT (DEC-137)

- [x] Ảnh, trang Sàn TMĐT, Xem trước và danh sách n8n dùng Trịnh Vũ Phương Uyên, `VP-VHSTM-002`; URL tên cũ vẫn chạy.
- [x] Typecheck, lint file sửa, build pass; đã xem PNG mẫu.
- [ ] Chạy E2E và kiểm ảnh production sau deploy.

## 2026-12-25 — ISSUE-075: Cuộc gọi CRM và Report 26 bị 401

- [x] Gọi cụm `g2`, dự phòng `g1`; chỉ báo hết phiên khi cả hai từ chối.
- [x] Python 7/7, typecheck, lint file sửa, build pass; chạy thật hai nguồn thành công.
- [ ] Unit toàn repo: 7 test fail ở 4 file khác; lint toàn repo còn 8 lỗi/2 cảnh báo ở file khác.
- [ ] Kiểm Anh Thy và Bảo Trân thiếu số MISA.

## 2026-12-20 — ISSUE-074: Ảnh Hạt Dẻ dùng 10 chi nhánh

- [x] Danh mục POST đủ 10 mã, bỏ `157_duong_so_1`, thêm hai tên CUKCUK mới.
- [x] Kiểm tra đủ 10 mã, không trùng/thiếu; ảnh 1080×1810 có khung tổng dưới hàng thứ 10.
- [x] 24/24 test liên quan, typecheck và lint file sửa pass.
- [ ] Build toàn repo: môi trường chưa tải được font Inter từ Google; lint toàn repo còn 8 lỗi/2 cảnh báo ở file khác.


## 2026-12-12 — Đồng bộ ảnh Vy

- [x] Đồng bộ AMIS tháng: 15 dòng, mốc Vy 18:20:20 giờ VN.
- [x] Đồng bộ SaleWork ngày: 13 tài khoản lúc 18:26; CRM: 2 nhân viên, có `VP-TLS-005`.
- [x] Đọc lại báo cáo Vy từ Supabase: 45 hội thoại, 545 gửi, 183 nhận, 23 gọi đi, 3 gọi đến, 24.44 phút.
- [ ] Kiểm tra ảnh mới sau khi tải lại trang và xuất lại; ảnh 11:02 là bản cũ.

## 2026-12-11 — ISSUE-072: Tin Telegram lỗi đồng bộ

- [x] Thay log kỹ thuật trong tin bằng giờ, nguyên nhân, hướng dẫn và lưu ý số liệu có thể cũ.
- [x] Giữ log chi tiết trên máy, không gửi secret/stdout/stderr/exit code vào Telegram.
- [x] Smoke test HTTP giả: 3 trường hợp PASS; không gửi cảnh báo giả qua Telegram thật.
- [x] Trước khi push: test MISA/JWT 3/3 và typecheck pass; full lint còn 8 lỗi/2 cảnh báo cũ, build lỗi tải Google Inter.
- [ ] Xác nhận tin hiển thị thực tế khi có lỗi đồng bộ mới.

## 2026-12-09 — Triển khai DEC-134

- [x] Push commit `601cc06` lên `main`; GitHub báo Vercel deploy thành công.
- [x] Người dùng xác nhận đã áp SQL migration trên Supabase production.
- [ ] Xác minh số TikTok/Shopee `/T12` trên ảnh báo cáo production sau đăng nhập và đối chiếu với giao dịch tháng.
- [ ] Đối chiếu lịch sử migration cloud khi Supabase CLI được đăng nhập lại; CLI hiện trả 401.

## 2026-12-09 — Tiền nạp Ads theo tháng trên báo cáo Triết (DEC-134)

- [x] Giữ nhãn “Tiền nạp Ads”; view model ảnh/Admin hiển thị số nạp tháng dạng `10.000.000/T12`, sang tháng 1 `/T1`.
- [x] Migration cộng toàn bộ `DEPOSIT` trong tháng Việt Nam, loại `OPENING_BALANCE`; giữ tổng lũy kế và số dư.
- [x] Unit 2/2, typecheck, lint file sửa, production build chạy thành công.
- [x] SQL migration mới đã áp trực tiếp vào database local để kiểm thử; RLS mới 2/2 pass (Admin/service role đọc, Sales/anon bị chặn).
- [ ] Registry migration local chưa đồng bộ: chuỗi cũ xung đột version `20261105100000` và `customers.phone_raw` đã tồn tại.
- [ ] Áp migration cloud, commit/push và kiểm tra preview production: CLI linked hiện trả 401 `Invalid access token`.

## 2026-12-06 — ISSUE-069 — Ảnh Hạt Dẻ dùng 9 chi nhánh

- [x] Bỏ `tong_hop_lotte`; danh mục POST còn đúng 9 mã, thông báo số lượng lấy từ cấu hình.
- [x] Test hồi quy fail trước sửa; sau sửa 19/19 test liên quan, typecheck, lint file sửa và build pass.
- [x] `next start` POST 9 mã trả 200 PNG 1080×1690, đã xem đủ 9 hàng và tổng; mã cũ trả 400.
- [ ] Push `main`, đợi Vercel triển khai và kiểm POST production bằng payload 9 mã.

## 2026-12-06 — ISSUE-068 — Số hạng ảnh Hạt Dẻ

- [x] Hạng 1–3 dùng số đặt giữa vòng tròn vàng/bạc/đồng, không chồng huy chương.
- [x] Test hồi quy tái hiện lỗi trước sửa; canvas 5/5 pass và đã xem PNG 10 hàng.
- [x] Typecheck, lint file sửa, build pass; lint toàn repo còn 8 lỗi/2 cảnh báo cũ.
- [x] Commit `8abf146` đã push; POST production trả 200 PNG và ảnh kiểm tra có hạng 1–3 rõ, đủ 10 hàng.

## 2026-12-05 — Cộng ba cột CRM cho telesale Vy/Hằng (DEC-129)

- [x] Hội thoại + `QuantityOfCall`, cuộc gọi đã gọi + `QuantityOfCalled`, thời gian + `TotalCallTime` đúng mã/ngày.
- [x] Tin nhắn gửi/nhận và cuộc gọi đến giữ nguyên SaleWork; snapshot cũ không được hiểu nhầm thời gian gọi đi.
- [x] 13/13 unit TS, 4/4 unittest Python, typecheck, ESLint file sửa và build pass; lint toàn repo còn 8 lỗi/2 cảnh báo ngoài phạm vi.
- [x] Kiểm ảnh production sau lượt tự đồng bộ 11:12: Vy 26 hội thoại/15 gọi đi/13.47 phút, Hằng 36/20/16.19 phút; khớp từng phép cộng và giữ ba dòng SaleWork.

## 2026-12-05 — Mẫu Noel cho Vy, Hằng và Triết (DEC-128)

- [x] Dùng `noel.png` đã tải làm asset trong repo; chỉ Vy/Hằng/Triết nhận nền Noel.
- [x] Đổi dải tiêu đề, bảng ngày, thanh mục, màu và họa tiết Noel; giữ chữ/số động theo dữ liệu từng báo cáo.
- [x] Dựng/xem ba fixture 1080×1920 và bản thu 375px; tên Vy/Hằng và khối sàn Triết đọc được, không bị đồ trang trí che.
- [x] 18/18 unit liên quan, typecheck, ESLint file sửa và build production pass; lint toàn repo còn 8 lỗi/2 cảnh báo ngoài phạm vi.
- [x] Xác nhận ba ảnh thật qua API production sau deploy: HTTP 200, PNG 1080×1920, đúng tên/mã và ngày; đã sửa lỗi ngày dài ở ảnh Triết.


## 2026-12-05 — Ghép telesale Nguyễn Thị Thúy Hằng (DEC-127)

- [x] Chọn `Hằng Telesale`, lưu khóa `Thúy Hằng Abraham Bike`; hiển thị Nguyễn Thị Thúy Hằng / `VP-TLS-006`.
- [x] Ghép SaleWork + CRM đúng mã/ngày, AMIS đúng nhân viên; giữ báo cáo Vy độc lập.
- [x] 62/62 unit liên quan, typecheck, ESLint file sửa và build production pass.
- [x] Lượt lịch 08:53 ghi 13 tài khoản SaleWork lên Supabase, snapshot cục bộ có Hằng; CRM trả `VP-TLS-006`.
- [x] Push `ad7c413`, Vercel success; API production có Hằng và ảnh 1080×1920 hiển thị đúng tên/mã, 14 hội thoại, 2 cuộc gọi đi.
- [ ] Kiểm tra hiển thị ảnh trong viewport/trình duyệt thật ở 375px.
- [ ] Theo dõi riêng AMIS tháng: nguồn hiện chưa có dòng Hằng.

## 2026-12-05 — Ghép telesale Huỳnh Tố Vy (DEC-126)

- [x] Chọn `Vy Telesale`, giữ khóa SaleWork cũ; nhãn/AMIS Huỳnh Tố Vy, CRM/mã ảnh `VP-TLS-005`.
- [x] Test ghép đúng một báo cáo, không cộng số chị Hương/hôm trước, không cộng lặp; renderer đúng tên/mã.
- [x] 10 regression đỏ trước sửa; 114/114 pass sau sửa, typecheck/ESLint riêng file/build production pass.
- [x] Kiểm tra ảnh fixture 1080×1920 và 375px; cập nhật quyết định/nghiệp vụ/data flow/UI/testing.
- [x] Làm mới phiên CRM và chạy lấy dữ liệu hôm nay: HTTP 200, 1 dòng, chưa có mã Vy.
- [x] Lượt lịch 08:41–08:42 ghi đủ 12 tài khoản SaleWork và 2 dòng CRM, có đúng mã Vy hôm nay.
- [x] Push `f78fcd4`, Vercel deployment success; API ảnh production 200/image/png, đã xem ảnh thật đúng tên/mã/số ghép.
- [ ] Theo dõi độ ổn định nguồn và xử lý riêng AMIS/công nợ; số tháng của Vy đang thiếu (`—`).

## 2026-12-05 — Kiểm tra vận hành SaleWork (ISSUE-065)

- [x] Xác minh task chính vẫn bật, lặp 10 phút và tự chạy sáng 05/12.
- [x] Quan sát lượt 08:16–08:20: SaleWork timeout bảng, chưa ghi số hôm nay; snapshot gần nhất 23:12:57 ngày 04/12 với 11 tài khoản.
- [x] Phân biệt thiếu tài khoản Chị Hương, lỗi SaleWork và lỗi AMIS/CRM độc lập; ghi rõ giới hạn kiểm tra bằng log/snapshot.
- [x] Chạy quality gate: typecheck pass; unit 89 passed/1 failed, lint 8 errors/2 warnings, build lỗi tải font; không ghi PASS toàn bộ.
- [ ] Xác nhận một lượt lịch ngày 05/12 ghi thành công và số liệu production đúng ngày qua phiên chịu RLS.
- [ ] Kiểm tra tên/quyền của Chị Hương và nguyên nhân bảng SaleWork không xuất hiện sau Tổng hợp.

## 2026-11-20 — Thêm chi nhánh Hạt Dẻ 77 OIK Q11

- [x] Tái hiện lỗi RPC/validation trước sửa; chỉ rõ allowlist và CHECK thiếu mã.
- [x] Migration mới nhận Bếp trung tâm/77 OIK Q11, giữ mã cũ, từ 1–8 chi nhánh; không nới quyền.
- [x] Mapping Zod/view model và SQL inspect/test rollback hoàn chỉnh.
- [x] Áp riêng migration local; test đúng payload lưu sáu dòng/tổng 0 rồi rollback.
- [x] 16/16 integration/RLS và 42/42 unit liên quan; build/typecheck/lint riêng file thay đổi exit 0.
- [x] Xác nhận Production `130c7f0` thiếu mapping; thêm regression route ảnh/view model thật với mã `77_oik_q11`.
- [x] Generate types local và đối chiếu hai bảng/RPC: không đổi kiểu public.
- [x] Commit bản sửa `969727f`; đã thử push và ghi nhận lỗi credential GitHub.
- [ ] Đăng nhập GitHub, `git push origin main`, đợi Production triển khai mapping rồi kiểm tra ảnh n8n.
- [ ] Đối chiếu schema production/trạng thái SQL người dùng đã áp; generate types linked sau khi xác nhận DB.
- [ ] Lint toàn repo: còn 8 lỗi/2 cảnh báo hiện hữu ngoài task.

## 2026-11-19 — Chẩn đoán SaleWork ngày 19/11

- [x] Xác nhận mapping Nguyễn Nhật Chỉnh và quy tắc thiếu snapshot đúng ngày hiển thị `—` (ISSUE-056).
- [x] Xác định lượt 00:01 timeout chờ bảng sau Tổng hợp; lần ghi trước đó là 23:52 ngày 18/11.
- [x] Quan sát lượt Scheduled Task 19:00 tự phục hồi SaleWork: log ghi đủ 12 tài khoản, snapshot Nguyễn Nhật Chỉnh có số liệu mới lúc 19:02.
- [x] Unit liên quan 248/248 và typecheck pass; ghi rõ lint 8 lỗi/2 cảnh báo hiện hữu, build thất bại do tải Google Fonts.
- [ ] Xác nhận ảnh production sau khi xuất lại; chưa đọc lại DB bằng phiên chịu RLS.
- [ ] AMIS/CRM còn lỗi phiên và tham số Kế toán; cần kiểm tra đăng nhập riêng.
- [ ] Nếu tái diễn, kiểm tra trạng thái bảng SaleWork đầu ngày và khoảng trống lịch; chưa kết luận nguyên nhân sâu hơn từ timeout.

## 2026-11-16 — Chẩn đoán MISA Account

- [x] Thêm log metadata an toàn, có test không ghi secret/token; 8 test liên quan pass và typecheck pass.
- [ ] Xác định nguyên nhân từ log Production `[misa-account-diagnostic]` sau deploy.
- [ ] Lint toàn repo: còn 10 lỗi và 2 cảnh báo ngoài phần thay đổi.

## 2026-11-06 — Hiệu chỉnh số dư gốc TikTok Ads

- [x] Thêm migration đặt lại số dư/mốc mở đầu TikTok thành 84.700.000 VND, không tạo khoản nạp giả.
- [ ] Áp tuần tự migration `20261106120000_marketplace_ad_top_up_history.sql` rồi `20261106180000_correct_tiktok_ad_opening_balance.sql`.

## 2026-11-06 — Biểu đồ mục tiêu doanh thu theo tháng

- [x] Thêm biểu đồ đường tại `/admin/targets`: tổng chỉ tiêu doanh thu và tổng thực hiện theo 12 tháng của năm đang xem.
- [x] Tổng hợp bằng RPC Admin-only, chỉ dùng báo cáo `COMPLETED`; có phương án xem dữ liệu dạng bảng.
- [x] `npm.cmd run typecheck`, unit test model biểu đồ và `git diff --check` đã chạy sạch.
- [ ] Áp migration `supabase/migrations/20261106160000_admin_monthly_sales_target_trend.sql`, rồi tái sinh `types/database.types.ts` từ schema đã áp dụng.

## 2026-11-06 — Nhóm thao tác nhập theo Nhân viên

- [x] Added the three entry buttons on `/admin/sales`; salary and travel expenses accept only the preceding month.

## 2026-11-06 — Money-input normalization

- [x] Normalize VND thousands separators in Travel expenses, Salaries, and Targets on blur; unit 60/60, typecheck, and lint passed.

## 05/11/2026 — Hiển thị danh bạ AMIS CRM trong Admin

- [x] Thêm `/admin/customers` đọc bảng canonical `customers` bằng session Admin/RLS.
- [x] Tìm kiếm tên/mã server-side, phân trang exact-count 50 dòng, hiển thị `phone_raw`.
- [x] Thêm mục “Danh bạ CRM” vào điều hướng Admin; giữ trang Sales Report 119 hiện tại.
- [x] Typecheck, ESLint các file liên quan và `git diff --check` pass.
- [ ] Mở `/admin/customers` bằng phiên Admin đã đăng nhập để kiểm tra dữ liệu thật trên giao diện.

## 05/11/2026 — Danh bạ AMIS CRM “Tất cả khách hàng” (DEC-120)

- [x] Bắt request thật từ trang CRM và xác nhận phân trang `PageSize=100`, trường điện thoại `OfficeTel`.
- [x] Thêm script riêng, lệnh `amis:customers:sync` và `amis:customers:dry-run`; giữ nguyên Report 119.
- [x] Dry-run đọc đủ 3.423/3.423 khách, 3.227 có điện thoại, 0 ID/mã trùng; không ghi Supabase.
- [x] Typecheck và lint liên quan pass.
- [x] Thêm migration RPC worker-only để upsert `customers` theo khóa MISA hiện hữu.
- [x] Thêm `phone_raw` và cập nhật worker/RPC để giữ nguyên 198 `OfficeTel` vượt constraint; chỉ đưa số hợp lệ vào `phone`.
- [x] Áp migration CRM và migration `phone_raw` trong SQL Editor của project `rnmywhwanpxmipqducqu` theo xác nhận của người dùng.
- [x] Chạy `npm run amis:customers:sync`: đọc đủ 3.423/3.423, 0 ID/mã trùng; RPC báo 3.307 dòng thêm/cập nhật.

## 03/11/2026 — Đồng bộ số dư quảng cáo Shopee

- [x] Tạo bảng snapshot Shopee force-RLS và index thời điểm mới nhất.
- [x] Tạo RPC ghi worker-only; `service_role` không có DML trực tiếp trên bảng.
- [x] Tạo Edge Function `shopee-balance-sync` với token/header riêng.
- [x] Nối số dư Shopee mới nhất vào RPC tổng hợp tài chính sàn.
- [x] Generate database types; parser 7/7, RLS 3/3 và typecheck pass.
- [x] Áp migration cloud, đặt secret và deploy Edge Function.
- [x] Smoke production: endpoint, snapshot và báo cáo tổng hợp cùng trả `4.748.231 VND`.
- [x] Unit 7/7, RLS 3/3, typecheck, lint và production build 37/37 trang pass.
- [ ] Cấu hình action HTTP trong Power Automate và gọi subflow Shopee từ Main.

## 03/11/2026 — SaleWork v2

- [x] Chuyển luồng sang `/v2/statistical` và tab Tin nhắn.
- [x] Chọn đủ 11 tài khoản trong đúng dropdown; request Tổng hợp đủ 11 `accountIds`.
- [x] Đọc bảng v2 và lưu đủ 11 snapshot ngày lên Supabase.
- [x] Production pipeline exit 0; Polymind 2/2 HTTP 200; AMIS 0 dòng.
- [x] Typecheck và 15/15 test SaleWork liên quan pass.

## 2026-10-19 — TikTok Shop Singapore

- [x] Migration tách `VN/VND` và `SG/SGD`, giữ nguyên RLS/GRANT.
- [x] Worker hai shop độc lập; Singapore lấy Shopee/TikTok theo UTC+8.
- [x] Báo cáo tách Nguồn Việt Nam/Nguồn Singapore, SGD không quy đổi.
- [x] Unit liên quan 65/65 pass và Edge Function đã deploy.
- [x] Đặt `PANCAKE_SG_API_KEY` trong Edge Function Secrets và chạy sync production thật.
- [x] RLS local 5/5, production build 37 route và smoke ảnh snapshot thật đạt.
## 19/10/2026 — Bàn giao SaleWork kế toán cho Nguyễn Thị Kim Hương

- [x] Giữ nguyên account `Abraham Kế Toán Bánhàng` và tập đồng bộ SaleWork.
- [x] Đổi tên hiển thị thành Nguyễn Thị Kim Hương và mã hiển thị thành `CT-QL-003`.
- [x] Đổi nguồn tháng AMIS sang Nguyễn Thị Kim Hương và CRM Report 70 sang `CT-QL-003`.
- [x] Unit liên quan 34/34 pass.
- [x] Typecheck, lint và production build exit 0; build sinh đủ 37/37 trang.
- [ ] Chạy lượt sync thật rồi kiểm tra PNG với snapshot ngày hiện tại.

## 09/10/2026 — Nối Nguyễn Thị Kim Hương với MISA/CRM

- [x] Xác nhận tên MISA `Nguyễn Thị Kim Hương` và mã CRM Report 70 `CT-QL-003`.
- [x] Thêm migration fail-safe gán `amis_employee_name` và `employee_code` cho đúng một hồ sơ Sales cùng tên.
- [x] Không thêm ánh xạ hoặc dữ liệu SaleWork.
- [ ] Áp migration production và chạy lại worker CRM để có snapshot ngày hiện tại.

## 08/10/2026 — Đưa Nguyễn Ngọc Triết vào luồng ảnh n8n

- [x] Danh sách `/api/salework/report-image` có Nguyễn Ngọc Triết và tái sử dụng helper URL/key.
- [x] Nhánh Triết không gọi SaleWork; dùng snapshot Pancake và view model chung với trang Sàn TMĐT.
- [x] Renderer PNG giữ kích thước 1080×1920, content type và no-store như ảnh hiện có.
- [x] RPC ảnh chỉ cho service role execute; không cấp SELECT bảng hoặc mở RLS cho anon/Sales.
- [x] Unit 2/2, RLS Pancake 5/5, typecheck và lint pass.
- [ ] Full unit 915/916: còn đúng lỗi có sẵn `Khách hàng` dài 10 ký tự so với giới hạn 9; không phát sinh từ thay đổi này.
- [ ] Áp migration `20261008180000_pancake_report_image_rpc.sql` lên production trước khi thử URL Vercel.
- [x] Production build 31 static pages/route exit 0; route ảnh được build thành dynamic route.
- [ ] Smoke URL Vercel chưa chạy vì production cần migration RPC trước.

## 08/10/2026 — Nối Pancake vào Sàn TMĐT

- [x] Thêm hai bảng force-RLS và RPC upsert nguyên tử chỉ dành cho worker.
- [x] Workflow đồng bộ CSV vào Supabase mà không log secret/request.
- [x] Trang Sàn TMĐT đọc snapshot mới nhất qua service typed và hiển thị Trần Minh Triết/Shopee/Tiktok.
- [x] Regenerate `types/database.types.ts` từ Supabase local.
- [x] RLS Pancake 4/4, typecheck và lint pass.
- [x] Production build 31 route pass, gồm `/admin/ecommerce`.
- [ ] CLI production dry-run bị HTTP 403 do tài khoản Supabase không có quyền project; cần chạy migration trong SQL Editor.
- [x] Áp migration production qua SQL Editor, push code và chạy lại workflow để seed dữ liệu thật.
- [x] Workflow run `37751078189` success sau khi nhận diện PowerShell request là worker; RPC production upsert hai nguồn.
- [x] Khởi động web local và xác nhận `GET /admin/ecommerce` trả 200.
- [ ] Người dùng xác nhận trực quan số liệu trên trang bằng phiên Admin.

## 08/10/2026 — Automation báo cáo Pancake

- [x] Thêm script PowerShell hỗ trợ ngày, nhiều ngày, khoảng ngày, retry, UTC+7 và CSV BOM.
- [x] Thêm workflow hai lịch, manual input, artifact 30 ngày và Telegram tùy chọn.
- [x] API key chỉ đọc từ `PANCAKE_API_KEY`; không log URL chứa key.
- [x] Bổ sung hướng dẫn secrets, chạy thử, Task Scheduler và `.gitignore`.
- [x] PowerShell 5.1 parse sạch; smoke test thiếu key/ngày sai/khoảng đảo exit 1 và không rò secret giả.
- [x] YAML parse sạch; typecheck, lint và production build exit 0.
- [ ] Chưa chạy runtime PowerShell 7 tại local vì máy kiểm tra không cài `pwsh`; GitHub `ubuntu-latest` sẽ là lượt xác minh đầu tiên.
- [ ] Chạy API thật và kiểm tra trường timestamp sau khi repository có secret Pancake.

## 08/10/2026 — Khung Sàn TMĐT

- [x] Thêm nút Sàn TMĐT và route Admin riêng.
- [x] Tạo khung báo cáo Trần Minh Triết với trạng thái chờ kết nối Pancake.
- [x] Không tạo dữ liệu giả hoặc tự giả định API Pancake.
- [x] Typecheck, lint và production build exit 0; build nhận route `/admin/ecommerce`.
- [ ] Unit điều hướng: 40/41 pass; case cũ về nhãn Sales `Khách hàng` (10 ký tự) đang vi phạm ngưỡng test 9 ký tự, không phát sinh từ module này.
- [ ] Nhận hướng dẫn nguồn/API Pancake để triển khai truy vấn thật.

## DEC-105 — 07/10/2026

- [x] Thêm Cô Thy vào đồng bộ SaleWork ngày; không thêm snapshot tháng.
- [x] Thẻ Cô Thy chỉ có sáu chỉ số SaleWork, không có khối MISA AMIS/CRM.
- [x] Test liên quan 33/33, typecheck/lint/build exit 0.
- [ ] Đồng bộ dữ liệu thật chưa chạy: script npm hiện ghép bước AMIS; cần một lượt SaleWork-only được người dùng cho phép hoặc tách command trong task sau.
- [ ] Full unit còn 1 lỗi cũ ngoài phạm vi: giới hạn nhãn `Khách hàng` trong `nav-items.test.ts`.

- [x] ISSUE-054: không đảo checkbox Chọn tất cả AMIS đang bật; chờ số lượng cảhai bộlọc >0 sau tải.
- [x] Hồi quy fail trướcfix/pass3/3 saufix; fullunit826/826, typecheck/lint/build exit0.
- [x] Wrapper sau sửa exit 0 lúc 13:06:28, stderr rỗng; harvest AMIS lượt mở lại tiếp theo exit 0, đúng tháng 09 và 9 dòng tổng công nợ; ISSUE-054 CLOSED.

- [x] DEC-090: script đóng tab AMIS sau thao tác; installer mặc định10 phút; task Windows đã xác minh PT10M, backup XML và giữ launcher ẩn.
- [x] Unit 823/823, typecheck sạch.
- [x] Wrapper -NoTelegram exit0 lúc12:00:22, stderr rỗng; Chrome endpoint đóng. CRM lượt kế tiếp tự mở/cótoken/đóng thành công; lint/build exit0.

- [x] 2026-09-14 ISSUE-053 bổ sung: chờ Tổng hợp tải hoàn tất + hai lượt bảng ổn định, đọc lại từ trang đầu; session WebSocket sẵn sàng.
- [x] SaleWork thật exit 0, đủ 8 tài khoản lưu Supabase; unit 823/823, typecheck/lint/build exit 0.
- [x] Wrapper toàn chuỗi -NoTelegram 11:52:54–11:53:25 exit 0, stderr rỗng; ISSUE-053 CLOSED.
- [ ] Theo dõi lượt Scheduled Task tự chạy kế tiếp.

- [x] 2026-09-14 ISSUE-053: SaleWork chờ tải/reload một lần, ACT harvest ngày tạo cache đúng tháng VN.
- [x] Unit 818/818, Python công nợ 2/2, typecheck/lint/build; ACT tháng 09 và push thật exit 0.
- [ ] ISSUE-053: SaleWork nguồn HTTP 500/403/e.reduce vẫn kẹt; cần xác minh phục hồi và task lịch exit 0.

## DEC-089 — 12/09/2026

- [x] Công tác phí Admin ba người → báo cáo tháng cùng key/kỳ, giữ UUID Sales thật.
- [x] Migration local forced RLS Admin-only/RPC nguyên tử; unit 813/813, RLS 10/10, typecheck/lint.
- [x] HTTP E2E 1/1, build test 29 route, linked migration/types.
- [ ] Website chưa xác nhận deployment; push main chờ quyền trực tiếp.
- [ ] Chưa kiểm tra trực quan 375px; không Chrome test, không đổi quyền bảng cũ.

## DEC-088 — 12/09/2026

- [x] Admin nhập lương ba nhân viên và báo cáo lấy cùng key/tháng; không thêm menu lương Sales.
- [x] Migration local/linked; forced RLS Admin-only, RPC nguyên tử; DB types regenerate.
- [x] Unit 807/807, RLS lương 8/8, HTTP E2E Server Action + PNG 1/1; typecheck/lint/build.
- [ ] Xác nhận website sau deployment; push main cần quyền trực tiếp do chặn auto-review.
- [ ] Browser 375px chưa kiểm chứng; full DB còn ISSUE-052 ngoài phạm vi.

- [x] 2026-09-12 ảnh tháng: thêm nhãn Chỉ tiêu / Thực đạt / % hoàn thành, cột tên để trống; giữ số liệu/logic. Unit 802/802 và render Satori kiểm tra bố cục, không Chrome test.
- [x] Nhãn cột: typecheck/lint sạch, production build 29 route thành công.
- [ ] Bản nhãn cột cần triển khai website sau khi có quyền push main; chưa xác minh ảnh production.

- [x] DEC-087: thêm Nguyễn Thị Kim Hương vào Tổng kết tháng, AMIS như sale khác; không SaleWork/account giả/profile giả, không trùng dòng; unit 800/800.
- [x] DEC-087 kiểm chứng typecheck/lint/build 29 route, source Report119 group bổ sung riêng Kim Hương và Python 3/3; API tháng 8 xác minh số liệu như sale khác.
- [ ] DEC-087 triển khai website còn cần quyền push main; E2E/RLS local chưa xác minh (offline, không Chrome test).

- [x] DEC-086: Abraham tháng 08/2026 lấy doanh thu Kế toán từ Nguyễn Thị Như Quỳnh (37) = 391.973.996 đ; browser/API/source sync xác minh đúng tiền. Giữ tháng 9/CRM/người khác, không Chrome test.
- [x] DEC-086 kiểm chứng: unit 797/797, typecheck/lint sạch, build 29 route thành công.
- [ ] DEC-086 triển khai website: cần quyền trực tiếp push main sau auto-review chặn trước đó; chưa có xác nhận deployment/ảnh production.

- [x] DEC-085/ISSUE-051: chỉ Abraham tháng 08/2026 dùng Report 119 Phòng kế toán > Kế Toán Bán Hàng; API và đồng bộ một snapshot xác nhận 477.633.500 doanh số, 30 khách, 35 đơn, 18.972.500 trả hàng. Công nợ giữ logic Kế toán cũ; tháng 9/người khác/dòng AMIS thường/SaleWork không đổi.
- [x] Unit hồi quy 796/796, Python 3/3, typecheck/lint sạch; không mở Chrome test. Snapshot kỹ thuật không xuất hiện thành nhân viên ở đối chiếu Admin.
- [ ] DB/RLS local chưa xác minh: chạy thật bị ECONNREFUSED 127.0.0.1:54322; không nới policy hoặc test production.

> Status: ACTIVE | Phase: 18 — Thanh tiến độ + ngọn lửa vượt chỉ tiêu (DEC-069) | Last updated: 2026-08-15
> Nguồn sự thật cấp trên: BIKEFORCE_MASTER_SPEC.md → docs/11-decisions.md → tài liệu này

---

## QUY TẮC TICK — đọc trước khi đánh dấu bất cứ ô nào

**Chỉ được tick `[x]` khi hội đủ CẢ NĂM điều kiện:**

1. **Code xong** — tính năng hoạt động thật, không phải TODO, không phải stub, không phải mock.
2. **Build pass** — `next build` chạy hết, exit code 0.
3. **Typecheck pass** — `tsc --noEmit` không còn lỗi, không dùng `any` để lách (NFR-012).
4. **Lint pass** — `next lint` / `eslint` không còn error.
5. **Test liên quan pass** — unit / integration / RLS / E2E tương ứng với mục đó đã chạy và xanh.

Hệ quả bắt buộc:

- Làm xong 4/5 điều kiện thì **vẫn để `[ ]`**. Không có ô "gần xong".
- **Không bao giờ** tick trước rồi sửa sau. Không bao giờ tick vì "code trông có vẻ đúng".
- Mỗi lần tick phải kèm một entry tương ứng trong `WORKLOG.md` ghi rõ lệnh test đã chạy và kết quả.
- Nếu một mục bị regression (test hỏng, build vỡ), **bỏ tick về `[ ]`** ngay và ghi vào
  `docs/12-known-issues.md`.
- Phase chỉ được coi là đóng khi **toàn bộ** mục của phase đó `[x]` và qua quality gate
  Master Spec §42.

**Tình trạng hôm nay (2026-08-10, sau Phase 11):** repository đã có **toàn bộ 18 route của v1 chạy thật** — luồng
báo cáo ngày hai nửa, KPI engine, ảnh chia sẻ 9:16, lịch sử báo cáo, và **toàn bộ khu vực Admin** (dashboard 12 chỉ
số, danh sách + 7 chiều lọc, phân tích tháng + biểu đồ trend, quản lý tài khoản Sales, xuất CSV). Schema chạy thật
trên Supabase local với **7 migration**; cloud mới có 5 — xem `docs/09 §12`. Bộ test **729 case** cộng **99 bài E2E**
trên 3 project. Kết quả thật của lần chạy cuối:

| Lệnh | Kết quả |
|---|---|
| `npm run build` | ✅ exit 0 (Next.js 16.3.0, Turbopack, **18 route** — thêm `ƒ /api/admin/reports/export`) |
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` | ✅ exit 0 — 0 error, 0 warning |
| `npm test` | ✅ **729 passed / 729** — 29 test file, 3 project (`unit` **542** · `integration` **54** · `rls` **133**), 23,8 giây |
| `npx vitest run --project unit --coverage` | ✅ `lib/**` → stmt **99%** · branch **98,69%** · func **100%** · lines **99,4%** |
| `npx playwright test` | ✅ **99 passed / 99** trên 3 project (`mobile-375`, `desktop-1440`, `zalo-like`), 4,4 phút |
| — trong đó a11y `@axe-core/playwright` | ✅ **10 màn hình × 3 project = 30 lượt quét, 0 vi phạm serious/critical** (NFR-007) |
| — trong đó bảo mật | ✅ IDOR · 401/403 JSON cho `/api/*` · CSV Sales→403 Admin→200 · PNG 1080×1920 · **service role key không rò rỉ ra HTML** |
| `EXPLAIN ANALYZE` (`tests/integration/indexes.test.ts`) | ✅ **14 bài** — `is_admin()` được nâng thành **InitPlan** (ISSUE-005 → CLOSED); mọi truy vấn list đều đi qua index, không `Seq Scan` |
| Xem tận mắt biểu đồ trend ở 375px và 1440px | ✅ đã chụp và xem — nhãn trục đúng type scale sau khi đưa chữ ra khỏi SVG (DEC-044) |
| Kiểm chứng các phase trước (Chromium, script dùng-một-lần) | ✅ Phase 2 **32/32** · Phase 3 **57/58** *(mục lệch NFR-008 nay ĐẠT theo DEC-043)* · Phase 4 **62/62** + hồi quy **11/11** · Phase 5 **36/36** · Phase 6 **44/44** |


**Playwright E2E nay ĐÃ CHẠY THẬT** — `playwright.config.ts` cộng 5 file trong `e2e/` đều đã commit, chạy bằng
`npm run e2e`. Đây là bộ hồi quy thật, khác hẳn các script dùng-một-lần của Phase 2–6 (đã xoá, không commit).
**Hai hạng mục vẫn `N/A` và không được diễn giải thành pass:** Lighthouse (chưa chạy) và kiểm ảnh 9:16 trong
Zalo trên **thiết bị thật** (ISSUE-003 — cần điện thoại + link công khai, phải chờ sau khi deploy Vercel).

> ⚠ **Sửa số liệu ở Phase 5 (2026-08-07):** bảng này trước đây ghi `unit 189 · integration 47`.
> Tổng `269` là **đúng**, nhưng cách chia giữa hai project thì **sai** — đo lại bằng
> `npx vitest run --project <tên>` cho `unit 196 · integration 40 · rls 33`. Nguồn lệch:
> `lib/currency.test.ts` có **36** test chứ không phải 29 (file này chưa từng bị sửa từ Phase 3).
> Sau khi thêm 46 test của `lib/kpi.test.ts`, con số hiện tại là **242 · 40 · 33 = 315**.

---

## Phase 0 — Discovery & Business Analysis

- [x] Đọc toàn bộ `BIKEFORCE_MASTER_SPEC.md` (69 mục)
- [x] Khảo sát repository và toolchain: repo rỗng (3 file markdown, không phải git repo); Node v22.20.0, npm 10.9.3, git 2.48.1, Python 3.13.2
- [x] Clone và **chạy thật** skill `ui-ux-pro-max`: 9 lệnh `search.py` + đọc đầy đủ `references/pro-rules.md` và `references/quick-reference.md`
- [x] Xác minh phiên bản latest stable trên npm tại 2026-08-07 cho toàn bộ dependency dự kiến (next, react, typescript, tailwindcss, supabase, zod, playwright, vitest, eslint, lucide-react)
- [x] Đo contrast bằng script cho toàn bộ color token (sáng + dark card 9:16), loại bỏ 4 màu fail, chốt bảng thay thế — DEC-014
- [x] Chốt 21 use case UC-01..UC-21 và 6 actor
- [x] Chốt 37 functional requirement FR-001..FR-037 kèm priority M/S/L và mapping về UC
- [x] Chốt 15 non-functional requirement NFR-001..NFR-015 kèm cách đo
- [x] Chốt 25 business rule BR-001..BR-025 kèm nơi enforce — **toàn bộ đã APPROVED** sau khi người dùng trả lời 17/17 OQ
- [x] Đề xuất database schema, RLS deny-by-default, index và trigger — `docs/02-database-design.md`
- [x] Đề xuất system architecture, page map 16 route, navigation, chiến lược xuất ảnh 9:16 (DEC-010), testing strategy, deployment
- [x] Đề xuất 15 tính năng Admin AF-01..AF-15 theo đúng format Master Spec §69 (Feature / Business Value / Complexity / MVP / Reason)
- [x] Ghi DEC-001..DEC-030 vào `docs/11-decisions.md` và ISSUE-001..ISSUE-007 vào `docs/12-known-issues.md`
- [x] Tạo đủ **17 tài liệu kiểm soát dự án** theo Master Spec §44 và gom 17 OPEN QUESTION OQ-01..OQ-17 vào một danh sách duy nhất
- [x] **Toàn bộ 17 OPEN QUESTION đã được người dùng trả lời** (2026-08-07) — OQ-01…OQ-17, không còn câu nào chờ. DEC-025/026/029/030 chuyển PROPOSED → APPROVED

---

## Phase 1 — Foundation

- [x] Khởi tạo project bằng `create-next-app` (App Router, TypeScript, Tailwind, ESLint, không dùng `src/`) — DEC-001
- [x] `git init` + `.gitignore` chuẩn Next.js chặn `.env*` (đã kiểm chứng thực nghiệm) + remote GitHub — DEC-027, DEC-028 (hoàn thành ở Phase 0)
- [x] Smoke test tương thích TypeScript 7.0.2 + ESLint 10.8.0 với Next 16.3; nếu vỡ thì lùi TypeScript 5.x LTS và ghi lại kết quả — DEC-002, ISSUE-004
      → **CẢ HAI ĐỀU VỠ THẬT.** Đã pin `typescript@6.0.3` + `eslint@9.39.5`. Chi tiết: `docs/11 § DEC-002 — KẾT LUẬN SMOKE TEST`, ISSUE-004 nay `CLOSED`
- [x] Bật TypeScript `strict`, cấm `any` bằng lint rule — NFR-012
      → `strict: true` + `noUncheckedIndexedAccess: true`; `@typescript-eslint/no-explicit-any` mức `error`
- [x] Cài runtime dependencies: `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `lucide-react`
      → thêm `server-only` (bắt buộc cho `lib/supabase/admin.ts`)
- [x] Cài dev dependencies: `vitest`, `@playwright/test`, `@axe-core/playwright`, `supabase` (CLI)
      → đã cài + `npx playwright install chromium`. **Chưa có `vitest.config.ts` và chưa có file test nào** — thuộc Phase 11
- [x] Dựng cấu trúc thư mục `app/ components/ features/ lib/ services/ types/ supabase/ docs/` — DEC-023
- [x] Tạo 3 Supabase client tách vai trò: `lib/supabase/client.ts`, `lib/supabase/server.ts`, `lib/supabase/admin.ts` (`import 'server-only'`) — DEC-005
- [x] Tạo `.env.example` chỉ có tên biến + placeholder (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`); `.env.local` nằm trong `.gitignore` — NFR-005
      → kiểm chứng lại bằng `git check-ignore`: `.env.local` bị chặn, `.env.example` được track
- [x] Khai báo design token đã đo vào Tailwind v4 `@theme` trong `globals.css` — DEC-014
      → kiểm chứng trên trình duyệt thật: `body` = `rgb(248,250,252)` (#F8FAFC), `h1` = `rgb(30,58,138)` (#1E3A8A)
- [x] Cấu hình font Inter Variable qua `next/font/google`, `display: swap`, subsets `['latin','vietnamese']`, `tabular-nums` cho số — DEC-013
      → kiểm chứng: `font-family` computed = `Inter, "Inter Fallback", …`; dấu tiếng Việt hiển thị đúng trên ảnh chụp 375px
- [x] Tạo khung `lib/kpi.ts`, `lib/currency.ts`, `lib/date.ts` với đúng signature Master Spec §9 (chưa cần logic đầy đủ)
      → thân hàm `throw` có chủ đích; logic + unit test là Phase 5. Phát hiện ISSUE-008 khi viết khung
- [x] Dựng primitive UI không biết nghiệp vụ trong `components/ui/`: Button, Input, Label, Card, Badge, Skeleton
      → kiểm chứng mobile 375px + desktop 1440px: **không cuộn ngang**, **không touch target < 44px**
- [x] Chạy được `next build`, `tsc --noEmit`, `eslint` lần đầu và ghi kết quả baseline vào `WORKLOG.md`
      → cả 3 exit 0; lint 0 error 0 warning. Nguyên văn ở `WORKLOG.md` Entry 003

## Phase 2 — Database & Auth

> **Trạng thái 2026-08-07: PHASE 2 ĐÃ ĐÓNG — 14/14 mục `[x]`.**
> Schema đã chạy thật trên **cả hai** môi trường: Supabase local (Postgres 17.6.1.156) và Supabase
> cloud `rnmywhwanpxmipqducqu` region `ap-southeast-1` (Postgres 17.6.1.155). Bộ test khoá lại:
> `npm test` → **80/80 PASS**.

- [x] Tạo Supabase project region Singapore; bật email/password provider; **tắt** signup công khai — FR-006, BR-012
      → Project `rnmywhwanpxmipqducqu` ("BikeForce_Bicycle Sales Management"), region **`ap-southeast-1`**, `ACTIVE_HEALTHY`. **Kiểm chứng thật bằng HTTP:** `POST /auth/v1/signup` → `422 signup_disabled "Signups not allowed for this instance"`; `GET /auth/v1/health` → 200 (GoTrue v2.195.0). 5 migration đã `db push` thành công, **seed KHÔNG được đẩy** (`seeds: []`)
- [x] Migration `0001_init_enums_profiles.sql`: enum `user_role`, `report_status`, bảng `public.profiles` đầy đủ CHECK và UNIQUE — BR-025
      → `citext` cài vào schema `extensions`; RLS `enable` + `force` bật ngay trong file này; `service_role` cố ý không được cấp DML (DEC-031)
- [x] Migration `0002_daily_reports.sql`: bảng `public.daily_reports` + `uq_daily_reports_sales_date`, `ck_report_not_future`, `ck_completed_requires_actuals`, `ck_morning_has_no_evening_ts` — BR-001, BR-006, BR-007, BR-016, BR-017, BR-018
      → 20 cột, 16 constraint. `ck_report_not_future` dùng `now()` (STABLE) trong CHECK — **đã kiểm chứng Postgres chấp nhận**
- [x] Migration `0003_functions_triggers.sql`: `set_updated_at`, `handle_new_user`, `guard_profile_self_update`, `guard_report_transition`, `vn_today`, `is_admin`, `is_active_sales` — BR-005, BR-008, DEC-006
      → 7/7 function + 6 trigger. `is_admin`/`is_active_sales` đã kiểm chứng `stable` + `security definer` + `search_path` cố định
- [x] Migration `0004_rls_policies.sql`: `enable row level security` + `force row level security` trên cả 2 bảng, deny-by-default, không cấp DELETE — NFR-004, BR-003, BR-013, BR-019, BR-020, BR-021
      → 6 policy. `enable`/`force` nằm ở `0001`/`0002` (không có cửa sổ nào bảng chưa bật RLS); file này chỉ chứa policy vì policy phụ thuộc hàm của `0003`
- [x] Migration `0005_indexes.sql`: `idx_daily_reports_date_status`, `idx_daily_reports_sales_date_desc`, `idx_profiles_role_active` — NFR-002, NFR-015
      → **Chưa** chạy `EXPLAIN ANALYZE` — việc đó là Phase 11, không được coi là đã đo
- [x] `supabase/seed.sql` chỉ dùng local (1 admin + 3 sales + ~20 report mẫu), không seed production
      → 4 tài khoản + **22 báo cáo**, phủ EXCEEDED/NEAR/MISSED/PENDING, `target=0`, ghi chú 1000 ký tự, tên 42 ký tự có dấu
- [x] Sinh `types/database.types.ts` bằng `supabase gen types typescript --linked` và commit
      → ✅ Đã chạy `--linked` thật sau khi `supabase link`. So với bản `--local`, khác **đúng một khối metadata** `__InternalSupabase.PostgrestVersion: "14.15"` — **schema hai bên giống hệt nhau**, đúng như mong đợi vì cùng 5 migration
- [x] Trang `/login` + Server Action đăng nhập bằng email + mật khẩu — FR-001, UC-01
      → Kiểm chứng trên Chromium: chống user enumeration (sai mật khẩu và email không tồn tại cho **cùng một câu**), validate on blur bằng chính Zod schema của server, chống open redirect ở `?next=`
- [x] `middleware.ts` refresh session cookie và chặn route theo role — FR-002, FR-004
      → Kiểm chứng: chưa đăng nhập → `/login?next=`; Sales vào `/admin` → về `/sales/today`; Admin vào `/sales/today` → về `/admin`; đã có phiên mà vào `/login` hoặc `/` → về dashboard đúng vai. ⚠ ISSUE-009: Next 16.3 deprecate tên `middleware.ts`
- [x] Đăng xuất và xoá session cookie — FR-003, UC-02
      → Có bước xác nhận inline; sau khi đăng xuất, mở lại `/sales/today` bị chặn ⇒ cookie đã mất thật
- [x] Tài khoản `is_active = false` không đăng nhập được và hiển thị thông báo rõ ràng — FR-005, BR-009
      → **6/6 PASS**, gồm cả tình huống bị vô hiệu hoá **giữa phiên** → `/login?reason=deactivated` kèm đúng câu của `docs/06 §8.3`
- [x] `layout.tsx` server-side kiểm tra role cho `(sales)` và `(admin)` (defense in depth cùng middleware) — DEC-004
      → `requireRole()` ở `features/auth/queries.ts`; mỗi group có đủ `loading.tsx` / `error.tsx` / `not-found.tsx`
- [x] RLS test suite chạy bằng JWT thật của `salesA` / `salesB` / `admin`, xác nhận cross-user đọc/ghi đều bị chặn
      → **26 test RLS** bằng JWT thật + `anon`, gọi thẳng PostgREST không qua UI. Phủ đủ 4/7 kịch bản IDOR của `docs/06 §10` (kịch bản 3, 4, 5, 6); kịch bản 1, 2, 7 thuộc Phase 6/11 vì cần route ảnh và E2E

## Phase 3 — Morning Report

> **Trạng thái 2026-08-10: ✅ 14/14 mục `[x]` — PHASE 3 ĐÃ ĐÓNG.** Mục cuối (walkthrough NFR-008) mở được
> sau khi người dùng trả lời OQ-18 bằng phương án (a): NFR-008 nới thành **≤ 8 lần chạm** (**DEC-043**), nên
> con số đo được **7 chạm / 1,8 giây** đạt cả hai vế. ISSUE-013 → **CLOSED**. Không sửa một dòng code nào.
> Bốn cổng chất lượng đã chạy thật: `npm run build` · `npm run typecheck` · `npm run lint` đều exit 0;
> `npm test` → **213/213**. Kiểm chứng Chromium 375px + 1440px: **57/58**.

- [x] `/sales/today` hiển thị tên, ngày VN, trạng thái báo cáo hôm nay và **đúng 1 CTA chính** theo trạng thái — FR-007, UC-03
      → Quyết định CTA nằm ở `lib/reports/today-cta.ts` (**hàm thuần**, 17 unit test), không nằm trong JSX. Đủ 3 trạng thái của `docs/03 §3.2`. ⚠ CTA `Xem báo cáo hôm nay` render **disabled** vì `/sales/reports/[id]` là Phase 7 — có hằng số `CTA_ROUTES_NOT_READY` đánh dấu rõ chỗ phải xoá
- [x] `/sales/today/morning` form đầu ngày: tuyến, mục tiêu viếng thăm, mục tiêu doanh số, mục tiêu doanh thu, SL khách hàng dự kiến — FR-008, UC-04
      → 6 ô (5 bắt buộc + `visit_purpose` tuỳ chọn theo DEC-029). Ô doanh thu có 3 chip cộng nhanh `+1tr/+5tr/+10tr`
- [x] Họ tên lấy từ `profiles`, hiển thị read-only, không cho nhập lại — FR-009
      → Kiểm chứng thật: **không tồn tại** `input[name="full_name"]` trong DOM
- [x] `report_date` mặc định `getVietnamToday()` theo `Asia/Ho_Chi_Minh` — FR-010, BR-005
      → `lib/date.ts` triển khai thật ở phase này (DEC-032), 33 unit test gồm biên 16:59Z/17:00Z/17:01Z và 4 timezone tiến trình
- [x] Zod schema cho form sáng: integer ≥ 0, revenue `bigint` ≤ 100.000.000.000, từ chối NaN/Infinity/chuỗi rác — BR-006, BR-017
      → `lib/validation/report.ts`, **47 test**. Schema **strip** `sales_id`/`report_date`/`status` do client gửi — có test khoá lại
- [x] Chặn tạo trùng báo cáo cùng ngày ở **cả ba tầng**: UI, Server Action, và `UNIQUE(sales_id, report_date)` — FR-011, BR-001
      → Lớp 1: RSC của `/morning` luôn query trước rồi mở chế độ SỬA (kiểm chứng thật với `sales.a`). Lớp 2: action map `23505` → `CONFLICT`. Lớp 3: constraint, đã có integration test từ Phase 2
- [x] Server Action tự kiểm tra auth → role → Zod trước khi ghi, log lỗi ở server và chỉ trả message an toàn về client — NFR-006, NFR-014
      → Đủ 7 bước của `docs/07 §1.3`. `services/reports.ts` dịch mã lỗi Postgres sang từ vựng nghiệp vụ nên `PostgrestError` thô không bao giờ lên tới UI
- [x] Sửa được báo cáo sáng khi `status = 'MORNING_SUBMITTED'` — FR-012, BR-019, UC-05
      → Kiểm chứng thật: sửa doanh số 5 → 7 xe, hiện đúng banner "Đã cập nhật cam kết sáng"
- [x] Chặn tạo báo cáo cho ngày tương lai và chặn nhập bù ngày cũ — BR-016, BR-021
      → `reportDateSchema` (unit test cho quá khứ/tương lai/ngày không tồn tại) + RLS `reports_insert_own_today` + CHECK `ck_report_not_future`
- [x] UX form: label hiển thị (không placeholder-only), `inputMode="numeric"`, `min-h-[48px] text-base`, validate on blur, error `role="alert"` ngay dưới field, autofocus field lỗi đầu tiên
      → Kiểm chứng thật trên Chromium: **mọi** input có `<label for>`, cao ≥ 48px, font ≥ 16px; validate on blur dùng **chính** schema của server
- [x] Draft localStorage khôi phục khi mất mạng hoặc đóng tab, kèm cảnh báo `beforeunload` khi form dirty — FR-035
      → `useReportDraft` dùng `useSyncExternalStore` (không `setState` trong effect). Khoá gắn với **ngày nghiệp vụ** để draft hôm qua không lọt vào form hôm nay. Kiểm chứng thật: reload trang → khôi phục + có nút "Bỏ nội dung nhập dở"
- [x] Sticky action bar full-width `h-12`, disable + spinner khi đang gửi, có `env(safe-area-inset-bottom)`
      → `min-h-12` full-width, `pb-[calc(0.75rem+env(safe-area-inset-bottom))]`, khoá cả trong lúc chờ điều hướng để chống double submit
- [x] Trạng thái loading (skeleton >300ms), empty state và error state có nút "Thử lại"
      → Dùng lại `loading.tsx`/`error.tsx` của route group `(sales)` (Phase 2); empty state có icon + hướng dẫn + đúng 1 CTA
- [x] Walkthrough xác nhận hoàn tất báo cáo sáng ≤ 60 giây và **≤ 8 lần chạm** — NFR-008
      → Đo thật ở 375px: **7 chạm / 1,8 giây ⇒ ĐẠT cả hai vế**. Ngưỡng được nới từ “≤ 6” sang “≤ 8” ngày 2026-08-10 theo **DEC-043** (người dùng chọn phương án (a) của OQ-18). **Không có thay đổi code nào** — form giữ nguyên 5 trường bắt buộc. ISSUE-013 → CLOSED
      → **ĐÃ ĐO THẬT: 1,8 giây (đạt) · 7 lần chạm (KHÔNG đạt).** Sàn lý thuyết là 7 vì FR-008 có 5 trường bắt buộc. **Không tick** cho tới khi người dùng chọn phương án ở **OQ-18 / ISSUE-013**

## Phase 4 — Evening Report

> **Trạng thái 2026-08-07: 9/10 mục `[x]`.** Mục còn lại là **E2E Playwright** — `playwright.config.ts` và
> `e2e/*.spec.ts` **chưa tồn tại** (thuộc Phase 11), nên không được ghi PASS dưới bất kỳ hình thức nào.
> Bốn cổng chất lượng đã chạy thật: `npm run typecheck` · `npm run build` · `npm run lint` đều exit 0;
> `npm test` → **269/269**. Kiểm chứng Chromium 375px + 1440px: **62/62** (luồng cuối ngày) và
> **11/11** (hồi quy luồng đầu ngày sau refactor).

- [x] `/sales/today/evening` hiển thị lại **toàn bộ cam kết sáng** để đối chiếu trực tiếp — FR-013, UC-06
      → Dùng lại `CommitmentSummary` (đủ 4 chỉ tiêu + tuyến + mục đích). Thêm một lớp đối chiếu thứ hai: **mỗi ô nhập mang theo con số đã cam kết trong helper text** (`Cam kết sáng: 8 xe.`) để không phải cuộn lên. Kiểm chứng thật E08–E10, E16
- [x] Nhập thực đạt: đã viếng thăm, doanh số, doanh thu, SL khách hàng, ghi chú optional — FR-014
      → 6 ô (4 bắt buộc + `actual_route` + `evening_note` tuỳ chọn theo DEC-029/OQ-02). Ô doanh thu dùng lại `CurrencyField` với 3 chip cộng nhanh. Kiểm chứng thật E11–E15, E27
- [x] Zod schema cho form tối, ghi chú tối đa 1000 ký tự — BR-006, BR-017, BR-018
      → `eveningReportSchema` trong `lib/validation/report.ts`, **49 unit test mới**. Có case `'ừ'.repeat(1000)` hợp lệ và 1001 ký tự bị từ chối (đo theo **ký tự**, không theo byte). Schema **strip** `sales_id`/`report_date`/`status`/`evening_submitted_at` **và cả `target_*`** — có test khoá lại
- [x] Lưu thành công → `status = 'COMPLETED'` và ghi `evening_submitted_at` — FR-015, BR-008
      → `completeEveningReport()` ghi 4 cột `actual_*` + `evening_note` + `evening_submitted_at` + `status` trong **MỘT** câu lệnh. Kiểm chứng thật: dữ liệu persist đúng, dấu tiếng Việt nguyên vẹn, cột `target_*` **không** bị đụng tới
- [x] Chặn nhập báo cáo cuối ngày khi chưa có báo cáo đầu ngày cùng ngày (server + CHECK) — BR-007
      → Lớp 1: RSC redirect sang `/sales/today/morning` (E01). Lớp 2: Server Action trả `NO_MORNING_REPORT`. Lớp 3: `ck_completed_requires_actuals` — có test RLS bỏ qua Zod để chứng minh DB tự đứng được
- [x] Khoá báo cáo sau khi `COMPLETED` theo phương án mặc định của OQ-04; nếu người dùng chọn khác thì sửa RLS policy và trigger tương ứng — BR-019
      → OQ-04 đã chốt **KHÔNG cho sửa**, nên **không** đụng vào policy/trigger. Kiểm chứng thật E02, E33, E34 + test RLS "hoàn tất lần thứ hai bị từ chối, dữ liệu không bị ghi đè"
- [x] `guard_report_transition` chặn `COMPLETED → MORNING_SUBMITTED` và chặn đổi `sales_id` / `report_date`
      → Đã có **6 integration test từ Phase 2** và vẫn xanh. Phase 4 xác nhận thêm bằng tay: `update ... set status='MORNING_SUBMITTED'` chạy bằng role `postgres` (có `rolbypassrls`) **vẫn bị trigger từ chối**
- [x] Draft localStorage cho form tối — FR-035
      → Dùng lại `useReportDraft` sau khi nâng lên `lib/hooks/` (DEC-035); khoá gắn với ngày nghiệp vụ. Kiểm chứng thật E23–E26, E31. ⚠ Việc **xoá draft sau khi lưu** phải chuyển sang `DiscardEveningDraft` trên `/sales/today` — xem ISSUE-014 / DEC-037
- [x] Save thất bại không mất dữ liệu form, có nút retry — NFR-010
      → Kiểm chứng thật E20–E22: submit thiếu ô → ở lại trang, dữ liệu đã gõ còn nguyên, có error summary + lỗi inline `role="alert"`, nút Lưu bấm lại được ngay
- [x] E2E luồng đầy đủ Morning → Save → Reopen → Evening → Save chạy xanh trên project `mobile-375`
      → ✅ **ĐÓNG 2026-08-10 ở Phase 11.** `e2e/sales-flow.spec.ts` phủ đúng chuỗi này và xanh trên **cả ba** project (`mobile-375`, `desktop-1440`, `zalo-like`), kèm BR-019 khoá vĩnh viễn và BR-002. Đây là bộ E2E có commit, không phải script dùng-một-lần
      → **KHÔNG tick.** Luồng này **đã chạy thật đầu-cuối trên Chromium** (62/62 + 11/11), nhưng bằng **script dùng-một-lần đã xoá, không commit** — đó **không phải** bộ E2E hồi quy. `playwright.config.ts` và project `mobile-375` thuộc **Phase 11** và chưa tồn tại

## Phase 5 — KPI Engine

> **Trạng thái 2026-08-07: PHASE 5 ĐÃ ĐÓNG — 11/11 mục `[x]`.**
> Hai chốt chặn đã được người dùng trả lời và ghi thành **DEC-038**: ISSUE-008 (`percent = null`
> đúng cho **cả hai** ca, phân biệt bằng `status`) và cách `AchievementResult` mang số vượt tuyệt
> đối (`calculateAchievement` nhận thêm `metric`, trả cả `display` lẫn `surplus`).
> Bộ test khoá lại: `npm test` → **315/315 PASS** (242 unit · 40 integration · 33 RLS).
> Kiểm chứng trình duyệt thật Chromium 375px + 1440px: **36/36 PASS**.

- [x] `lib/kpi.ts` → `calculateAchievement(target, actual, metric): AchievementResult` theo công thức `actual / target × 100` — FR-016, BR-014
      → Tham số thứ ba `metric` chốt ở **DEC-038**; nó chỉ dùng để dựng chuỗi số vượt tuyệt đối, không tham gia phép tính. `percent` giữ giá trị THÔ, làm tròn 1 chữ số thập phân **chỉ** ở `display`
- [x] `getAchievementStatus(pct): 'EXCEEDED' | 'NEAR' | 'MISSED' | 'PENDING'` với ranh giới ≥100 / 80–99.99 / <80 / chưa có actual — BR-023
      → Ngưỡng xét trên số **chưa làm tròn**. `NaN` / `Infinity` cũng trả `'PENDING'` thay vì rơi vào một ngưỡng nào
- [x] Cho phép achievement > 100%, **không clamp** — BR-004
      → Kiểm chứng bằng case `(1, 125)` → `12.500,0%` hiển thị đủ, không cắt
- [x] Xử lý `target = 0` theo BR-015: `actual = 0` → `100,0%`; `actual > 0` → `percent: null` + **số vượt tuyệt đối có dấu cộng và đơn vị** (`+3 xe`, `+3.000.000 ₫`) kèm nhãn "Vượt kế hoạch". Không bao giờ ra `NaN` / `Infinity` / `∞` — OQ-11, DEC-025, DEC-038
      → ⚠ Dòng này trước đây ghi "`actual > 0` → hiển thị `—`" — đó là **đề xuất mặc định trước khi OQ-11 được trả lời**, đã lỗi thời so với BR-015 `APPROVED`. Sửa ngày 2026-08-07. Có một bài test quét **288 tổ hợp** (8 target × 9 actual × 4 metric, gồm cả `NaN`/`±Infinity`/số âm) khẳng định bất biến này
- [x] Achievement **không persist** vào DB, luôn tính runtime — BR-011, DEC-007
      → Không có cột `%` nào trong schema; có test khẳng định `calculateAchievement` là hàm pure, không phụ thuộc đồng hồ
- [x] `lib/currency.ts` → `formatCurrencyVND` bằng `Intl.NumberFormat('vi-VN')` và `parseCurrencyInput`; tiền lưu `bigint` VND nguyên — BR-010, DEC-008
      → ✅ **ĐÃ XONG SỚM ở Phase 3** (DEC-032): cả hai hàm + `formatThousands`, **36 unit test** gồm khứ hồi format→parse *(con số này từng bị ghi nhầm là 29 ở nhiều nơi — đã đo lại và sửa ở Phase 5)*
- [x] `lib/date.ts` → `getVietnamToday`, `formatVietnamDate`, `getVietnamMonthRange` bằng `Intl.DateTimeFormat`, không thêm dependency timezone — DEC-009, NFR-011
      → ✅ `getVietnamToday` + `formatVietnamDate` + `isValidVietnamDate` **đã xong ở Phase 3** (DEC-032), **33 unit test**. ⏳ **`getVietnamMonthRange` vẫn cố ý là khung ném lỗi** — nó chỉ phục vụ filter tháng của FR-021/FR-028 nên thuộc Phase 7/Phase 9. Ô này tick vì phần thuộc Phase 5 đã đủ, **không phải** vì hàm tháng đã xong
- [x] Không component nào cài lại công thức KPI hoặc format tiền — logic chỉ tồn tại một nơi — NFR-012
      → Bảng ánh xạ chỉ tiêu → đơn vị (`xe` / `điểm` / `khách` / VND) nằm **duy nhất** trong `formatMetricValue()` của `lib/kpi.ts`; nhãn badge nằm duy nhất trong `achievementLabel()`. Component chỉ ánh xạ status → màu/icon (trình bày)
- [x] Bảng đối chiếu 4 chỉ tiêu: 4 card ở mobile, `<table>` thật từ 768px, cấm cuộn ngang — DEC-019
      → `features/report-comparison/achievement-table.tsx`, gắn ở `/sales/today`. Kiểm chứng thật: 375px hiện 4 card và `<table>` bị ẩn; 1440px hiện `<table>` có `<caption>` + 4 `<th scope="row">` và card bị ẩn; số liệu hai chế độ khớp nhau; **không cuộn ngang ở cả hai**
- [x] Badge trạng thái luôn có **icon + text**, không dùng màu đơn thuần (Lucide `TrendingUp` / `Minus` / `TrendingDown` / `Clock`)
      → `features/report-comparison/achievement-badge.tsx`. Ở trạng thái `PENDING` badge cố ý **chỉ** hiện chữ "Chờ số liệu" (cột "Thực đạt" đã mang dấu `—`)
- [x] Unit test đầy đủ các biên: `target=0 & actual=0`, `target=0 & actual>0`, `actual>target`, `actual<target`, `actual=target`, `actual=null`, 79.99 / 80 / 99.99 / 100, tiền 0 / 1000 / 125000000 / 99999999999, `getVietnamToday` tại 16:59Z và 17:01Z — coverage `lib/**` ≥ 90%
      → `lib/kpi.test.ts` **46 test PASS**, phủ đủ bảng biên của `docs/08 §3.1` + `§3.2`, cộng `formatMetricValue` / `achievementLabel` / `isKpiAchievedDay` (BR-024). Các case tiền và ngày đã có sẵn từ Phase 3 (`lib/currency.test.ts` 36, `lib/date.test.ts` 33). ✅ **Coverage ĐÃ ĐO THẬT** bằng `npm run test:coverage` (v8): `lib/**` → **stmt 98,57% · branch 99,01% · func 96,43% · lines 99,11%**, đều vượt ngưỡng 90%. `lib/kpi.ts` đạt **100% cả bốn cột**. ⚠ Con số này tính trên các module `lib/` mà bộ unit **thực sự import** (`auth/routes`, `currency`, `date`, `kpi`, `reports/today-cta`, `validation/report`); `lib/hooks/`, `lib/supabase/`, `lib/env.ts`, `lib/utils.ts` không nằm trong đó vì tầng unit không với tới được chúng

## Phase 6 — 9:16 Image Export

- [x] Route Handler `GET /api/reports/[id]/share-image` sinh PNG **1080×1920** bằng `ImageResponse` (Satori), không screenshot cả trang — FR-018, DEC-010
      → `app/api/reports/[id]/share-image/route.tsx` (**`.tsx`** vì chứa JSX), `runtime = 'nodejs'`, `dynamic = 'force-dynamic'`. Kích thước đo trên chunk `IHDR` của chính response: **1080×1920 ở cả 6 lần đo**
- [x] Route handler xác thực session, đọc report dưới RLS, và **kiểm tra `status = 'COMPLETED'`** trước khi render — BR-002
      → dùng `lib/supabase/server.ts` (anon + cookie), **không** dùng `admin.ts`. Chính chủ gọi ảnh cho báo cáo `MORNING_SUBMITTED` → **403 `NOT_COMPLETED`**; salesA gọi id của salesB → **404 `REPORT_NOT_FOUND`**, không phân biệt với id không tồn tại (chống dò ID)
- [x] Admin cũng gọi được đúng route này cho báo cáo của Sales — BR-022
      → đo thật: Admin → **200**, ảnh đúng kích thước. `getReportForShare()` **cố ý không nhận `salesId`**; lọc thêm sẽ chặn nhầm Admin
- [x] Nhúng file font `.ttf`/`.woff` có **đầy đủ dấu tiếng Việt** (subset latin + vietnamese), đọc bằng `fs` ở Node runtime
      → 3 file Inter `.ttf` (400/600/700) trong `public/fonts/`, parse bảng `cmap` xác nhận **2849 glyph**, đủ `ừ ẫ ợ ỹ đ Đ Ệ Ỡ` và `₫`. Đọc một lần mỗi tiến trình, ghim bundle bằng `outputFileTracingIncludes`
- [x] `features/report-share/daily-report-share-card.tsx` dùng chung view model với UI để số liệu không lệch, layout dark `#0B1220` với bảng token đã đo
      → tên file `kebab-case` theo `AGENTS.md §3`. Dùng chung **`lib/reports/metric-rows.ts`** với `AchievementTable` nên hai nơi không thể lệch nhau; mọi con số đi qua `lib/kpi.ts`
- [x] Header `Content-Disposition: attachment; filename="Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png"` / `Bao_Cao_Ngay_<YYYY-MM-DD>.png` và `Cache-Control: private, no-store` — FR-019
      → tên file gọn để Zalo không hiện họ tên dài dưới ảnh; ví dụ `Bao_Cao_Cuoi_Ngay_2026-08-08.png`
- [x] Nút "Xuất ảnh" chỉ enable khi báo cáo đã persist với `status = 'COMPLETED'` — FR-017, UC-08
      → mạnh hơn yêu cầu: chưa `COMPLETED` thì **không render** khối nút. `EXPORT_IMAGE_NOT_READY` đã xoá
- [x] Chia sẻ qua Web Share API khi `navigator.canShare({files})`, fallback `<a download>` — FR-020, DEC-011
      → ba đường ra: share sheet → `<a download>` → mở tab mới kèm hướng dẫn "nhấn giữ để lưu" (ISSUE-003 biện pháp 2). Huỷ share sheet (`AbortError`) **không** bị coi là lỗi. Kiểm chứng được đường 2 trên Chromium (desktop không hỗ trợ chia sẻ file)
- [x] Thư viện sinh ảnh không nằm trong initial bundle client — NFR-003
      → `ImageResponse` chỉ import trong Route Handler chạy Node runtime; client không thêm dependency nào
- [x] Test edge case: tên 40+ ký tự, tuyến 300 ký tự, ghi chú 1000 ký tự, doanh thu 12 chữ số, achievement 4 chữ số (`1.250,0%`), `target=0`, dấu tiếng Việt đầy đủ (ừ ẫ ợ ỹ đ)
      → **43 unit test** ở `lib/reports/share-card.test.ts` + một tấm ảnh chứa **tất cả** các case, đã xem bằng mắt. ⚠ Đính chính mô tả cũ: `target = 0 && actual > 0` hiện `+3 điểm` (**DEC-038**), không phải `—`
- [ ] Kiểm chứng tay trên thiết bị thật trong **Zalo in-app webview**: mở app, tải ảnh, chia sẻ — ISSUE-003, NFR-009
      → **CHƯA LÀM ĐƯỢC** từ môi trường này: cần một điện thoại thật và một link công khai. Chờ sau khi deploy Vercel. Không tick bằng bất kỳ bằng chứng thay thế nào — `zalo-like` chỉ là Chromium đội `userAgent` khác
- [x] Nếu Satori không dựng nổi layout: chuyển fallback `html-to-image` … và **ghi thành DEC mới**, không sửa lén — ISSUE-002
      → **KHÔNG cần fallback.** Satori dựng đủ bố cục `docs/05 §14` ngay từ prototype đầu tiên. DEC-010 giữ nguyên, ISSUE-002 → **CLOSED**

**Ngoài kế hoạch, phát sinh khi kiểm chứng — đã xử lý trong cùng phase:**

- [x] **ISSUE-015 (P1) — middleware redirect route `/api/*` về `/login`**, khiến `fetch()` nhận HTML kèm `status 200` và lưu thành file `.png` hỏng. Sửa bằng **DEC-039**: `isApiPath()` + trả **401/403 JSON**, cộng một lớp kiểm `content-type` ở client
- [x] `CommitmentSummary` còn tự ghép chuỗi `` `${n} điểm` `` từ Phase 3 — vi phạm NFR-012, đã chuyển sang `formatMetricValue()`
- [x] Gộp bản sao thứ hai của danh sách 4 chỉ tiêu về **`lib/reports/metric-rows.ts`**, dùng chung cho `AchievementTable` và thẻ ảnh (`docs/07 §5`: hai nơi không bao giờ ra hai con số khác nhau)

## Phase 7 — Sales History

- [x] `/sales/history` liệt kê báo cáo của chính mình — FR-021, UC-09
- [x] Filter theo tháng dùng `getVietnamMonthRange(yyyyMM)`
- [x] Phân trang **server-side**, không tải toàn bộ rồi lọc ở client — NFR-002
- [x] Truy vấn dùng `idx_daily_reports_sales_date_desc`, xác nhận bằng `EXPLAIN ANALYZE`, không `select *` toàn bảng
- [x] `/sales/reports/[id]` chi tiết báo cáo của chính mình kèm bảng đối chiếu và nút xuất ảnh — FR-022, UC-10
- [x] RLS chặn Sales đọc báo cáo của Sales khác — BR-003
- [x] Empty state có icon + hướng dẫn + CTA khi tháng chưa có báo cáo nào
- [x] `/sales/account`: hồ sơ, đổi mật khẩu, đăng xuất — FR-023, UC-11
- [x] Bottom nav Sales 3 mục (Hôm nay / Lịch sử / Tài khoản) có icon **và** label, active state rõ, sidebar từ 1024px — DEC-018
- [x] Nút Back thật ở trang con, không phá back stack; giữ state filter khi quay lại
- [x] E2E bảo mật: đăng nhập `salesA` rồi mở trực tiếp `/sales/reports/<id-của-salesB>` → 404/redirect

## Phase 8 — Admin Dashboard

- [x] `/admin` hiển thị đủ **12 chỉ số bắt buộc** theo Master Spec §16 — FR-024, UC-12, AF-01
- [x] Các chỉ số tính bằng aggregate SQL server-side, không kéo toàn bộ row về client — NFR-002
- [x] Cảnh báo Sales **chưa báo cáo sáng** và Sales **đã sáng nhưng chưa hoàn tất cuối ngày** — FR-033, UC-20, AF-02
- [x] Trình bày theo Executive Dashboard: 4–6 KPI card lớn, traffic-light status, một màn hình, mobile rút gọn
- [x] `layout.tsx` của group `(admin)` chặn non-admin server-side — FR-004
- [x] Bottom nav Admin 4 mục (Tổng quan / Báo cáo / Sales / Tài khoản), sidebar cố định từ 1024px, không hiển thị đồng thời — DEC-018
- [x] Truy vấn dùng `idx_daily_reports_date_status`, xác nhận bằng `EXPLAIN ANALYZE`
- [x] Skeleton cho phần tải >300ms và empty state khi chưa Sales nào báo cáo
- [x] Kiểm tra `is_admin()` được gọi dạng `(select public.is_admin())` để Postgres nâng thành InitPlan — DEC-006, ISSUE-005

## Phase 9 — Admin Reports & Filters

- [x] `/admin/reports` danh sách toàn bộ báo cáo — FR-025, UC-13, AF-03
- [x] Filter ngày / khoảng ngày / tháng / Sales / status, và search theo tên Sales — FR-025
- [x] Filter và phân trang thực hiện **server-side** toàn bộ — FR-026, NFR-002
- [x] Search theo tên dùng `ilike` ở v1; chỉ thêm `pg_trgm` GIN khi vượt 200 Sales (ghi vào roadmap)
- [x] Mobile hiển thị card, từ 768px hiển thị `<table>` có `aria-sort`; cấm cuộn ngang — DEC-019
- [x] `/admin/reports/[id]` xem chi tiết báo cáo của Sales bất kỳ — FR-027, UC-14, AF-04
- [x] `/admin/analytics` tổng target vs actual cho **cả 4 chỉ tiêu** theo tháng, kèm % — FR-028, UC-15, AF-05
- [x] Export CSV đúng tập dữ liệu đang filter, không phải toàn bảng — FR-034, UC-21, AF-09
- [x] Biểu đồ trend theo ngày trong tháng (SHOULD, chỉ làm nếu không phát sinh dependency nặng) — FR-037, AF-08
- [x] Mọi bảng/biểu đồ có phương án `data-table` thay thế; gridline mảnh; không lạm dụng pie chart
- [x] `EXPLAIN ANALYZE` cho mọi truy vấn list mới, xác nhận đều dùng index

## Phase 10 — Sales Management

- [x] `/admin/sales` danh sách Sales kèm bảng hiệu suất: tổng doanh số, doanh thu, viếng thăm, achievement trung bình, số ngày đạt KPI — FR-029, UC-16, AF-06
- [x] "Ngày đạt KPI" tính theo BR-024 (cả 4 chỉ tiêu ≥ 100%), tính bằng aggregate SQL — OQ-17
- [x] `/admin/sales/new` tạo tài khoản Sales: email, mật khẩu tạm, họ tên, phone, mã NV — FR-030, UC-17
- [x] Việc tạo/sửa tài khoản dùng `lib/supabase/admin.ts` (service role, `import 'server-only'`) và **chỉ** gọi `auth.admin.*`; không bao giờ dùng service role để đọc/ghi `daily_reports` — DEC-005
- [x] `/admin/sales/[id]` xem hồ sơ + hiệu suất + lịch sử báo cáo, và sửa hồ sơ Sales — FR-031, UC-18
- [x] Bật/tắt `is_active`; tài khoản inactive lập tức không đăng nhập và không thao tác được — FR-032, UC-19, BR-009
- [x] Trigger `guard_profile_self_update` chặn non-admin tự đổi `role`, `is_active`, `email`, `id`
- [x] Admin **không** có quyền UPDATE lên các cột số liệu của `daily_reports` — BR-020, OQ-05
- [x] Email profile khớp `auth.users.email` và unique toàn hệ thống — BR-025
- [x] Runbook tạo Admin đầu tiên (tạo user trên Supabase Dashboard rồi `update profiles set role='ADMIN'` một lần bằng SQL editor) đã viết trong `docs/09-deployment.md`, không code UI cho việc này
- [x] Không có self-registration ở bất kỳ đâu trong app — FR-006, BR-012

## Phase 11 — Testing & Security

- [x] Vitest unit cho `lib/kpi`, `lib/currency`, `lib/date` và toàn bộ Zod schema; coverage `lib/**` ≥ 90%
- [x] Integration test DB: persist sáng → tối; vi phạm `UNIQUE(sales_id, report_date)` ném lỗi; `ck_completed_requires_actuals` chặn đúng
- [x] Integration test trigger: chặn `COMPLETED → MORNING_SUBMITTED`; chặn Sales tự đổi `role`
- [x] RLS test bằng **JWT thật** của `salesA` / `salesB` / `admin`: salesA select report của salesB → 0 rows; update → 0 rows affected; insert với `sales_id` của người khác → bị từ chối; delete → bị từ chối; admin select → có dữ liệu; user inactive → bị chặn — NFR-004
- [x] Playwright cấu hình 3 project: `mobile-375`, `desktop-1440`, `zalo-like` (userAgent webview)
- [x] E2E luồng Sales đầy đủ: Login → Today → Morning → Save → Reopen → Evening → Save → Comparison → Export
- [x] E2E luồng Admin: Login → Dashboard → Reports → Filter tháng → Filter Sales → Detail
- [x] E2E bảo mật: `GET /api/reports/<id-của-salesB>/share-image` bằng session salesA → 403/404
- [x] `@axe-core/playwright` trên `/login`, `/sales/today`, `/sales/today/morning`, `/admin`: **0 violation** mức serious/critical — NFR-007
- [x] Bước CI grep bundle client xác nhận `SUPABASE_SERVICE_ROLE_KEY` không rò rỉ — NFR-005
- [ ] Lighthouse mobile ≥ 90 và LCP < 2.5s trên 4G — NFR-001
- [x] Unit test biên múi giờ: 23:30 VN và 00:30 VN ra đúng 2 ngày nghiệp vụ khác nhau — NFR-011
- [ ] Ma trận thử tay: Chrome mobile, Safari mobile (2 phiên bản gần nhất) và **Zalo in-app browser** — NFR-009
- [x] Coverage tổng thể ≥ 60% (không đặt mục tiêu 100% để tránh test rác)

## Phase 12 — Deployment Preparation

- [x] Tạo Supabase project production region Singapore; bật email/password; **tắt** "Enable email signups"; tắt email confirmation cho tài khoản do Admin tạo — BR-012
      → `rnmywhwanpxmipqducqu`, region **`ap-southeast-1`** (Singapore). **Đo lại 2026-08-10:** `POST /auth/v1/signup` → **`422`**. Email confirmation cho tài khoản Admin tạo được bỏ qua bằng `email_confirm: true` trong `auth.admin.createUser`
- [x] Đẩy toàn bộ migration bằng `supabase db push`; **không** sửa schema bằng tay trên dashboard
      → **2026-08-10:** `npx supabase db push --linked --yes` đẩy `0006` + `0007`. `migration list --linked` cho **7/7 khớp cả hai bên**. `"seeds":[]` — seed **không** bị đẩy, đúng thiết kế. Kiểm chứng bằng đường thật: 5 RPC trả `42501 permission denied for function` cho `anon` ⇒ hàm **tồn tại** và `anon` **không execute được**
- [x] `types/database.types.ts` được regenerate và commit khớp với schema production
      → **2026-08-10:** `gen types --linked` so với bản đã commit (generate từ local) khác **đúng một khối metadata** `__InternalSupabase.PostgrestVersion` ⇒ **schema hai bên khớp**. Giữ bản local đã commit, không thay bằng bản cloud
- [x] Đặt biến môi trường trên Vercel cho cả Production / Preview / Development; `SUPABASE_SERVICE_ROLE_KEY` **chỉ** server-side, không có prefix `NEXT_PUBLIC_`
      → **2026-08-10, đã đo:** HTML `/login` trên production **không chứa** service role key, cũng không chứa chuỗi `SUPABASE_SERVICE_ROLE_KEY` (NFR-005)
- [ ] Vercel: framework preset Next.js, region `sin1`, build `next build`, Node 22
      → deploy **THÀNH CÔNG**, nhưng **region SAI**: `x-vercel-id` cho `hkg1::iad1::…` ⇒ function đang ở **Mỹ**. Đo được **~230 ms phụ trội mỗi lượt gọi DB**. **ISSUE-019** — đổi Region → `sin1` rồi **Redeploy**
- [x] Bật "Protect Preview Deployments" vì đây là app nội bộ
      → **2026-08-10:** ban đầu bảo vệ **cả Production** — mọi đường dẫn kể cả `/manifest.webmanifest` trả **302 sang `vercel.com/sso-api`**, Sales không thể dùng. Đã sửa: Preview được bảo vệ, Production công khai (bảo mật của Production là `/login` + RLS)
- [x] Chạy runbook tạo Admin đầu tiên trên production (một lần duy nhất)
      → **2026-08-10, agent tự chạy được.** `datathongdat@gmail.com` role `ADMIN`. Người dùng đã đăng nhập thật lúc 07:32, **đổi mật khẩu** lúc 07:33, và **tạo tài khoản Sales qua UC-17** lúc 07:34 — cả ba đều là bằng chứng luồng chạy thật trên production
- [x] PWA manifest + icon + `display: standalone`, Add to Home Screen hoạt động; **không** service worker offline ở v1 — FR-036, DEC-024
      → **2026-08-10 (DEC-047):** `lib/pwa/manifest.ts` (13 unit test) + `app/manifest.ts` → `/manifest.webmanifest`; 4 PNG (`any` 192/512 + `maskable` 192/512) + `app/apple-icon.png` 180 + `app/icon.svg` + `app/favicon.ico`; `theme_color` = `background_color` = **trắng**; thêm `webmanifest` vào `PUBLIC_FILE` của middleware (nếu không, manifest bị trả về HTML `/login` kèm 200 và Add to Home Screen **im lặng biến mất**). 6 bài E2E khoá lại: manifest 200 khi chưa đăng nhập · **đọc `IHDR` xác minh kích thước thật** của cả 4 icon · thẻ `<link>` trên `/login`. ⏳ Còn nợ **thao tác "Thêm vào màn hình chính" trên máy thật** — thuộc Phase 13
- [x] Xác nhận hệ thống nằm trong hạn mức Vercel Free + Supabase Free: không cron, không queue, không dùng Supabase Storage cho ảnh — NFR-013, DEC-021
      → không cron, không queue, không Realtime, không Edge Function, không Storage. Ghi ở `docs/09 §13`
- [x] Ghi rõ chính sách rollback: migration chỉ tiến tới, muốn lùi phải viết migration mới
      → `docs/09 §13 § Chính sách rollback`: code lùi bằng **Promote to Production**; schema **không có** rollback; secret thì rotate rồi cập nhật cả Vercel lẫn `.env.local`
- [ ] Smoke test trên production: đăng nhập Sales, tạo báo cáo sáng, hoàn tất cuối ngày, xuất ảnh, đăng nhập Admin xem dashboard
      → **Phần Admin: XONG 16/16** (2026-08-10). Agent dựng một tài khoản ADMIN tạm, chạy Playwright ở **375px và 1440px**: đăng nhập → `/admin` · 5 màn hình Admin đều 200 · **không cuộn ngang ở cả hai bề rộng** · không `NaN`/`undefined` · không lỗi console · Admin mở `/sales/today` bị đưa về `/admin` (FR-004). Tài khoản tạm đã xoá, `auth.users` trở lại đúng 2 user thật
      → **CÒN LẠI: luồng Sales** — tạo báo cáo sáng + hoàn tất cuối ngày + xuất ảnh. **Cố ý chưa làm:** BR-013 cấm xoá báo cáo, nên một báo cáo thử sẽ nằm lại production **vĩnh viễn**. Việc này người dùng tự làm bằng tài khoản Sales thật
- [ ] Cập nhật `WORKLOG.md`, `SESSION_CHECKPOINT.md`, `PROJECT_CHECKLIST.md` và toàn bộ `docs/` khớp với hệ thống đã deploy

---

## Phase 13 — Nhận diện thương hiệu & soát UI/UX (MỞ 2026-08-10)

> **Vì sao có phase này:** ngày 2026-08-10 người dùng cung cấp **logo chính thức** (xe đạp cam,
> chữ hiệu xanh, nền trắng) và yêu cầu đưa tone màu trang web về đúng logo, rồi soát lại toàn bộ
> thiết kế bằng skill `ui-ux-pro-max` — **ưu tiên cực cao cho điện thoại và laptop**. Phần *đổi màu*
> đã làm xong ngay trong phiên; phần *soát toàn hệ thống* được cất lại đây để **deploy đi trước**.
>
> Skill `ui-ux-pro-max` đã được **tải thật** về `~/.claude/skills/ui-ux-pro-max`
> (github.com/nextlevelbuilder/ui-ux-pro-max-skill, v2.13.0). Hai file cần đọc khi làm phase này:
> `.claude/skills/ui-ux-pro-max/references/quick-reference.md` (98 guideline, §1–§3 là CRITICAL/HIGH)
> và `references/pro-rules.md` (Pre-Delivery Checklist chuẩn).
> ⚠ **`--design-system` của skill khớp NHẦM cho sản phẩm này** — nó trả về pattern
> "Newsletter / Content First" kèm bảng màu **đỏ** và font Atkinson Hyperlegible. Đừng dùng phần đó:
> màu đã do người dùng chốt (DEC-046), font đã chốt từ DEC-013. **Chỉ dùng phần checklist.**

### 13a. Đã XONG trong phiên 2026-08-10

- [x] Đo contrast thật cho hai màu logo → phát hiện cam `#E9A04F` chỉ **2,19:1** và xanh `#197DC3`
      thiếu **0,09** so với AA → chốt quy tắc "giữ sắc, chỉnh độ sáng" — **DEC-046**
- [x] Thay 12 token trong `app/globals.css`; toàn bộ cặp màu **đạt AA/AAA khi đo**
- [x] `components/ui/brand-mark.tsx` — logo SVG inline (`BrandMark` + `BrandLockup`), toạ độ sinh
      cùng nguồn với bộ icon nên **không thể lệch hình**
- [x] Gắn logo vào 3 chỗ: `/login` (lockup lớn) · header hai route group (ẩn từ 1024px) · sidebar
- [x] Bộ icon PWA vẽ lại theo hình xe của logo (cam trên trắng)
- [x] `docs/05 §4.1–§4.4` và `§15` viết lại theo bảng màu mới

### 13b. Soát UI/UX — ✅ ĐÃ LÀM 2026-08-10 (trừ mục cần thiết bị thật)

> **Cách làm:** dựng một bộ soát Playwright **dùng-một-lần** (`e2e/zz-ui-audit.spec.ts`, đã xoá,
> không commit — đúng thông lệ Phase 2–6) đo bằng MÁY trên **20 URL × 2 bề rộng**, gồm cả các URL
> mang `?month=` để rơi vào nhánh CÓ dữ liệu. Bốn nhóm luật CRITICAL/HIGH được đo trực tiếp trên DOM
> đã render, không phải đọc code đoán.

- [x] **Quét MỌI cặp nền × chữ thực tế chồng nhau trong DOM** — bài học ISSUE-018
      → **ĐẠT.** Đo `getComputedStyle` của từng phần tử CÓ text node riêng, nền lấy bằng cách **leo
      cây tổ tiên** tới màu đầu tiên không trong suốt — tức đúng cặp mắt người nhìn thấy, không phải
      cặp token trên giấy. **Tổng ~2.400 cặp**, **0 cặp dưới ngưỡng**; tỉ lệ thấp nhất toàn hệ thống
      là **4,68:1** (ngưỡng AA là 4,5). Bảng màu DEC-046 giữ nguyên, không phải sửa token nào
- [x] **Soát guideline của skill trên toàn bộ route** ở `mobile-375` và `desktop-1440` — bảng
      ĐẠT/KHÔNG ĐẠT ở `WORKLOG.md` Entry 016. **Bắt được 1 lỗi THẬT**: `horizontal-scroll`
- [x] Đọc `references/quick-reference.md` (10 nhóm) + `references/pro-rules.md` trước khi soát
- [x] **`horizontal-scroll` (CRITICAL) — TÌM RA LỖI THẬT, đã sửa.** Bảng số liệu trong `<details>`
      của biểu đồ trend **tràn ngang 116px ở 375px** sau khi DEC-050 đổi doanh số sang tiền. Sửa
      bằng **DEC-052** (thẻ ở mobile, `<table>` từ 768px — đúng pattern DEC-019).
      ⚠ **Bài học:** lượt soát ĐẦU TIÊN báo "0 phát hiện" vì `<details>` đang **đóng** — nội dung
      gập lại không tham gia layout. **Soát bố cục phải mở mọi `<details>` trước khi đo**
- [x] **`touch-target-size` (CRITICAL)** → **ĐẠT.** 9–60 phần tử tương tác mỗi trang, **0** phần tử
      dưới 44px chiều cao
- [x] **`readable-font-size`** → **ĐẠT.** Không `<input>` nào dưới 16px (iOS sẽ tự phóng to), không
      chữ nào dưới 12px
- [x] **Chứng minh phép đo có chạy, không "xanh oan".** Mỗi trang xuất kèm bộ đếm
      (`interactive=… contrastPairs=… minRatio=…`). "0 phát hiện" chỉ có nghĩa khi biết mẫu số —
      một selector gõ sai cũng cho 0 phát hiện
- [x] **Đo cả FORM NHẬP.** Lượt đầu bỏ sót: tài khoản dùng để soát đã `COMPLETED` nên BR-019 đá nó
      khỏi cả hai form, và hai route cho ra **cùng một con số đếm** — chính dấu hiệu đó làm lộ ra
      chuyện này. Đã soát lại bằng tài khoản chưa báo cáo: form sáng **20**, form tối **21** phần
      tử tương tác, **0 vi phạm**
- [x] Kiểm `prefers-reduced-motion` và **`dynamic-type`**
      → `prefers-reduced-motion` đã có sẵn quy tắc toàn cục trong `app/globals.css`; spinner mới
      thêm `motion-reduce:animate-none`. `dynamic-type`: phóng `font-size` gốc lên **150%** rồi đo
      lại — **bố cục không vỡ, không tràn ngang**
- [x] Quyết định về cam logo trong thẻ ảnh 9:16 → **GIỮ `#FBBF24`.** Trên nền `#0B1220` cả hai đều
      AAA nên không phải lỗi; đổi sang `#E9A04F` chỉ để "đồng bộ" sẽ buộc kiểm lại toàn bộ biên của
      thẻ ảnh mà không được gì đo được
- [x] Quyết định về biến thể nút `accent` → **KHÔNG thêm.** Luật `primary-action` chỉ cho **một** CTA
      chính mỗi màn hình; thêm một biến thể nút nổi bật thứ hai là mời gọi vi phạm chính luật đó.
      Cam vẫn giữ đúng vai trò logo + nền
- [x] **Xem tận mắt** ở 375px — ✅ **2026-08-10.** Chụp toàn bộ 10 màn hình rồi **mở ra nhìn**, và
      kết luận thẳng: giao diện lúc đó **phẳng, không có nhịp thị giác, màu cam thương hiệu gần như
      không xuất hiện**. Đó là điều mà 4 nhóm luật đo được (tương phản/cỡ chạm/tràn ngang/cỡ chữ)
      **không thể phát hiện** — chúng trả lời "có vi phạm không", không trả lời "có đẹp không"

### 13d. THIẾT KẾ LẠI GIAO DIỆN — DEC-053 (2026-08-10)

> **Vì sao có mục này:** sau khi 13b báo "0 vi phạm", người dùng phản hồi *"tôi chẳng thấy giao diện
> thay đổi gì hết, vẫn xấu i chang"*. Phản hồi đó **đúng**. 13b chỉ **đo tuân thủ** chứ chưa **thiết
> kế**; báo cáo kết quả đo như thể đã trả lời câu hỏi thẩm mỹ là một lỗi thật của phiên trước.
>
> Hướng đi tra từ skill, không tự nghĩ: product type *CRM & Client Management* →
> **Flat + Minimalism** (nền, đã có) + **Soft UI Evolution + Micro-interactions** (lớp còn thiếu).
> Style đó ghi rõ *WCAG AA+, bo 8–12px, chuyển động 200–300ms* ⇒ **cộng thêm** vào DEC-012/DEC-046,
> không thay thế. **Bảng màu logo giữ nguyên tuyệt đối.**

- [x] **Ba nhóm token MỚI** trong `app/globals.css`: chiều sâu (`--shadow-*`, mỗi bậc **hai lớp**,
      cộng `--shadow-brand` mang màu thương hiệu) · bo góc (`--radius-*`, 10/14/18/24px + pill) ·
      chuyển động (`--ease-out-soft`, `rise-in`, `shimmer`). **Không đụng một token màu nào**
- [x] **`Card`** tách lớp bằng **bóng mềm** thay vì viền mảnh — viền cũ chỉ **1,22:1** so với nền,
      ngoài nắng gần như không thấy, và đó là nguyên nhân gốc của cảm giác "một mảng trắng phẳng"
- [x] **`Button`**: chuyển sắc nhẹ + bóng thương hiệu, bóng **xẹp** khi nhấn · biến thể **`accent`**
      (cam logo, chữ TỐI 8,17:1) dùng **đúng một chỗ**: nút "Xuất ảnh báo cáo"
- [x] **`Input`/`Textarea`**: cao **52px** (từ 48px), nền **chìm**, **bật trắng + vòng sáng** khi
      focus. Ô nhập trắng-trên-trắng cũ trông như khối chữ chỉ đọc, không "mời gõ"
- [x] **`ProgressBar` (MỚI)** — thanh đọc-nhanh cho từng chỉ tiêu. **Thay đổi có ích nhất cho người
      dùng thật**: Sales không còn phải tự so `90.000.000 ₫` với `100.000.000 ₫` trong đầu
- [x] **`Skeleton`** đổi sang shimmer quét ngang — nhấp nháy độ mờ đọc ra như "hỏng"
- [x] **Header dính trên + kính mờ** · **bottom nav kính mờ + gạch chỉ báo** ở tab đang mở
- [x] **Ô chỉ số Admin**: con số **lên trước và to hẳn**, traffic-light thành **vạch màu bên trái**
      thay vì bọc con số trong mảng màu
- [x] **`/login`** — form vào thẻ nổi trên nền chuyển sắc thương hiệu
- [x] **`e2e/ui-quality.spec.ts` — hàng rào tự động, ĐƯỢC COMMIT.** Khác mọi bộ soát dùng-một-lần
      của Phase 2–6, vì `bg-card/85` trông y hệt `bg-card` cho tới khi đo. Chạy ở **mobile-375 và
      desktop-1440**, mang theo **bốn cái bẫy đã sập một lần** (mở `<details>` · đi vào nhánh có dữ
      liệu · dùng tài khoản vào được form · xuất **bộ đếm** để "0 vi phạm" có mẫu số)
- [x] **Kiểm chứng lại sau khi đổi**: quét lại toàn bộ ở hai bề rộng — **0 vi phạm** cả bốn nhóm luật
- [ ] Thao tác **"Thêm vào màn hình chính" trên máy thật** (Chrome Android + Safari iOS): icon đúng,
      mở ra **không có thanh địa chỉ**, splash trắng liền mạch — nợ từ Phase 12. **Cần thiết bị thật**

### 13e. `/login` CHIA ĐÔI · ĐĂNG XUẤT THÀNH POPOVER — DEC-054 (2026-08-10)

> **Vì sao có mục này:** sau 13d, người dùng gửi **hai ảnh chụp bản deploy** kèm yêu cầu *"trang đăng
> nhập và chỗ hiện nút đăng xuất quá xấu, thiết kế lại giao diện cho đẹp hơn, ưu tiên điện thoại và
> laptop"*. Cả hai màn hình đó đều **đã xanh** ở mọi phép đo của 13b/13d — lại một lần nữa xác nhận
> *"không vi phạm" ≠ "đẹp"*.

- [x] **`/login` chia đôi từ `lg`**: cột trái là mặt thương hiệu (nền `heading`, headline, **ba** gạch
      đầu dòng soi được về chức năng v1), cột phải là form. Dưới `lg` cột trái **biến mất hoàn toàn**
      — không thu nhỏ, không xếp chồng, để 375px không phải cuộn qua gì trước khi thấy ô Email
- [x] **Sửa lỗi chữ hiệu logo 1:1** — `BrandLockup` có `tone='inverse'`. Bản đầu để `text-heading`
      #0B4A76 trên nền #0B4A76 ⇒ **chữ biến mất hoàn toàn**; không phép đo nào bắt được vì WCAG miễn
      trừ logotype. **Chỉ lộ ra khi chụp ảnh ra nhìn**
- [x] **Thẻ form có vạch màu `h-1.5`** ở mép trên (`primary → secondary → accent`), bo `rounded-xl`,
      `shadow-lg`
- [x] **Nút hiện/ẩn mật khẩu** — `type="button"`, `aria-label` đổi theo trạng thái, `aria-pressed`,
      vùng chạm **52×52px**, mặc định luôn ẩn
- [x] **Banner lỗi/lý do có ICON**, không chỉ có màu (rule `color-only`)
- [x] **Đăng xuất ở header: dải ngang toàn màn hình ⇒ popover `w-72` neo vào nút**, có mũi nhọn.
      Kèm **Esc đóng · chạm ra ngoài đóng · focus vào Huỷ khi mở, trả về nút khi đóng**
- [x] **Hai nút của popover xếp DỌC** — bản `grid-cols-2` làm chữ "Đăng xuất" **gãy hai dòng**, và
      nới bề rộng không cứu được vì nhãn lúc gửi còn dài hơn ("Đang đăng xuất…")
- [x] **`SignOutSubmit` (MỚI)** — nút gửi dùng chung, chấm dứt việc bản header có `useFormStatus()`
      còn bản `/…/account` thì không
- [x] **Khối xác nhận ở `/…/account`** thành khối có viền + nền cảnh báo nhạt, thay hàng trần ba mảnh
      rời (câu hỏi · nút đỏ · chữ "Huỷ" trông như liên kết)
- [x] **Logo header vào ô bo góc `bg-accent/15`** ở cả hai route group
- [x] **`agentRules: false`** trong `next.config.ts` — Next 16 tự chèn khối `nextjs-agent-rules` vào
      cuối `AGENTS.md` mỗi lần `next dev` chạy, mà `AGENTS.md` là **tài liệu điều khiển**
- [x] **Kiểm chứng bằng MẮT**: chụp **7 màn hình × 2 bề rộng** (375 / 1440) trên bản `next build` +
      `next start`, nhìn từng ảnh. **Bắt được 2 lỗi thật** mà không phép đo nào thấy: chữ hiệu 1:1 và
      nút gãy hai dòng
- [x] **Quality gate**: typecheck ✅ · lint ✅ (0 error 0 warning) · build ✅ · `npm test` **745/745** ·
      `npm run e2e` **121 passed / 5 skipped / 0 failed** (gồm quét axe `/login` và hàng rào DEC-053
      ở cả `mobile-375` lẫn `desktop-1440`). ⚠ Lượt E2E **đầu** bị huỷ vì Docker chết giữa chừng
      (ISSUE-024 tái diễn); lượt chạy lại trên **đúng cây mã ấy** xanh đủ

### 13c. YÊU CẦU MỚI CỦA NGƯỜI DÙNG — ghi ngày 2026-08-10, kèm 4 ảnh chú thích tay

> ⚠ **ĐỌC MỤC NÀY TRƯỚC KHI SỬA BẤT KỲ DÒNG NÀO.** Sáu yêu cầu dưới đây **không cùng hạng**:
> hai cái là giao diện thuần, một cái là đổi nhãn, còn **ba cái đụng thẳng vào business rule đã
> `APPROVED` và vào schema database** — chúng cần **migration `0008`** và **DEC mới**, không được
> sửa lén (CLAUDE.md §6, §11).
>
> ⚠ **Bốn ảnh chú thích tay KHÔNG lưu được thành file** — agent không có công cụ ghi ảnh từ hội
> thoại ra đĩa. Vì vậy mỗi ảnh được **mô tả lại nguyên văn** dưới đây; đó là bản ghi chính thức.

#### Ảnh 1 — form báo cáo đầu ngày (`/sales/today/morning`)

Thấy trong ảnh, theo thứ tự từ trên xuống: dòng gợi ý *"Ví dụ: Quận 1 → Quận 3 → Bình Thạnh."* ·
ô **"Mục đích chuyến đi"** với helper *"Không bắt buộc. Tối đa 300 ký tự."* · ô **"Mục tiêu điểm
viếng thăm \*"** helper *"Số điểm dự kiến ghé trong ngày. Tối đa 1.000."* · ô **"Mục tiêu doanh số \*"**
helper *"Số xe dự kiến bán trong ngày. Tối đa 10.000."*

**Chú thích tay:** một gạch đỏ ngang **xuyên qua ô "Mục đích chuyến đi"** ⇒ **BỎ HẲN trường này**.

#### Ảnh 2 — cận cảnh ô "Mục tiêu điểm viếng thăm"

Helper hiện tại: *"Số điểm dự kiến ghé trong ngày. Tối đa 1.000."*
**Chú thích tay:** gạch bỏ cụm *"Tối đa 1.000."*, viết đè bằng mực đỏ: **"Tối thiểu 10"**.

#### Ảnh 3 — `/sales/today` sau khi đã cam kết sáng

Thứ tự khối **hiện tại**: card trạng thái ("Lê Duy Khang" · badge "Đã cam kết") → **"Cam kết và thực
đạt"** (bảng 4 chỉ tiêu: Viếng thăm 10 điểm · Doanh số 50 xe · Doanh thu 5.000.000 ₫ · Khách hàng
10 khách, cột "Thực đạt" đều là `—`, badge "Chờ số liệu") → **"Tuyến và ghi chú"** (Tuyến kế hoạch:
*Bến Tre* · Mục đích chuyến đi: *test*).

**Chú thích tay:** một mũi tên đỏ dài khoanh tròn khối **"Tuyến và ghi chú"** và kéo nó **LÊN TRÊN**,
đặt **trước** khối "Cam kết và thực đạt".

#### Ảnh 4 — `/admin/sales/[id]`, khối "Hiệu suất Tháng 08/2026"

Bốn dòng: Viếng thăm 9/10 điểm (90,0% Gần đạt) · Doanh số 10/50 xe (20,0% Chưa đạt) · Doanh thu
5.000.000 ₫ / 5.000.000 ₫ (100,0% Vượt mục tiêu) · **Khách hàng** 10 khách / 10 khách (100,0%).

**Chú thích tay:** viết thêm mực đỏ chữ **"đã gặp"** ngay sau chữ "Khách hàng" ⇒ nhãn phải thành
**"Khách hàng đã gặp"**.

---

#### Nhóm A — ✅ XONG 2026-08-10 (DEC-051)

- [x] **Thêm hiệu ứng loading cho thao tác của người dùng.**
      → **`components/ui/link-spinner.tsx` (MỚI)** dùng `useLinkStatus()` của Next, đặt **bên trong**
      `<Link>`. `loading.tsx` chỉ hiện **sau khi** Next bắt đầu render trang đích; quãng từ lúc chạm
      tới đó trên 4G là khoảng lặng khiến Sales bấm lại lần hai (`tap-feedback-speed` < 100 ms).
      Nút Đăng xuất dùng `useFormStatus()` → khoá + "Đang đăng xuất…" (`loading-buttons`).
      Hai form báo cáo **đã có sẵn** `isBusy` + `aria-busy` từ Phase 3/4 — kiểm lại, không sửa
- [x] **Nút Đăng xuất ở góc trên bên phải.**
      → Có ở **cả hai** route group. Vấn đề 375px nêu dưới đây được giải chứ không bỏ qua: dưới
      640px nút **chỉ có icon** + `aria-label` (44px thay vì ~120px), `shrink-0`; khối tên có
      `min-w-0` + `truncate`. Panel xác nhận rơi xuống **dưới** thanh header nên không vỡ hàng
      ngang. Ghi chú cũ trong hai layout đã được **xoá và thay bằng lý do mới** để tài liệu không
      mâu thuẫn code. Bản ở `/sales/account` + `/admin/account` **giữ nguyên**
      ⚠ Hiện tại **cố ý không có** — Phase 7 và Phase 8 đã chuyển Đăng xuất vào `/sales/account` và
      `/admin/account`, lý do ghi ngay trong `app/(sales)/layout.tsx`: *"giờ đã có tab Tài khoản thì
      để thêm một nút đăng xuất ở header là hai đường tới cùng một hành động, và nó chiếm mất chỗ
      của tên người dùng trên màn hình 375px"*. Người dùng nay yêu cầu ngược lại ⇒ **được**, nhưng
      phải **giải quyết đúng vấn đề bề rộng 375px** đã nêu (đừng đẩy tên người dùng bị cắt), và
      **xoá ghi chú cũ** trong hai layout để tài liệu không mâu thuẫn code.
- [x] **Ảnh 3 — đưa "Tuyến và ghi chú" lên TRƯỚC "Cam kết và thực đạt"** ở `/sales/today`.
      → Đã đổi, và **đồng bộ luôn `/sales/reports/[id]` và `/admin/reports/[id]`** để ba màn hình
      cùng trình bày một báo cáo không bắt người dùng học ba bố cục

#### Nhóm B — ✅ XONG 2026-08-10

- [x] **Ảnh 4 — "Khách hàng" → "Khách hàng đã gặp".**
      → Sửa **đúng một chỗ**: `lib/reports/metric-rows.ts`. Đổi đồng loạt bảng đối chiếu web, phân
      tích tháng, biểu đồ trend và cột CSV. Phát sinh thêm: `KpiMetricRow` có thêm **`shortLabel`**
      cho thẻ ảnh 9:16 (cột nhãn bề rộng cố định, Satori không tự thu nhỏ chữ được) — nhãn rút gọn
      vẫn nằm trong **cùng một nguồn duy nhất**, không phải component tự cắt chuỗi.
      ⚠ Cũng phát hiện `commitment-summary.tsx` **viết cứng** bốn nhãn thay vì đọc `KPI_METRIC_ROWS`
      — đã sửa; nếu không, màn hình đó sẽ âm thầm nói khác ba màn hình còn lại
      Sửa ở **`lib/reports/metric-rows.ts`** — nguồn DUY NHẤT của "4 chỉ tiêu là gì". Sửa một chỗ là
      đổi đồng loạt: bảng đối chiếu web, thẻ ảnh 9:16, phân tích tháng, biểu đồ trend, cột CSV.
      **Đừng sửa rải rác trong component.** Có unit test khoá nhãn — cập nhật test cùng lúc.
      Cân nhắc đơn vị hiển thị: hiện là `10 khách`; "khách hàng đã gặp" thì `10 khách` vẫn đọc được.

#### Nhóm C — ✅ XONG 2026-08-10 (DEC-048 · DEC-049 · DEC-050 · migration `0008`)

> Ba mục dưới đây **mâu thuẫn với quyết định đã `APPROVED`**. Người dùng đã yêu cầu trực tiếp nên
> chúng hợp lệ, **nhưng quy trình bắt buộc là**: viết `DEC-048`/`DEC-049`/`DEC-050` nêu rõ thay thế
> điều gì → cập nhật `docs/01` (FR/BR) và `docs/02` (schema) → viết migration `0008_*.sql` → sửa
> code → sửa test. **Migration chỉ tiến tới** (AGENTS.md §13); không sửa file `0001`–`0007`.

- [x] **Ảnh 1 — BỎ trường "Mục đích chuyến đi" (`visit_purpose`).** → **DEC-048.** Người dùng chọn **GIỮ CỘT, bỏ khỏi form và khỏi mọi chỗ hiển thị** (BR-013 cấm xoá dữ liệu). `0008` chỉ thêm `comment on column` đánh dấu DI SẢN, KHÔNG `drop column`.
      **Mâu thuẫn:** OQ-01/OQ-02 → **DEC-029 (APPROVED)** chốt *"giữ **cả hai**: cột số bắt buộc +
      cột text tuỳ chọn"*. Bỏ `visit_purpose` là lật đúng nửa sau của DEC-029.
      **Đụng tới:** cột `visit_purpose` trên `daily_reports` · `morningReportSchema` ·
      `morning-report-form.tsx` · `report-notes.tsx` · thẻ ảnh 9:16 · CSV xuất của Admin ·
      `/sales/reports/[id]` · `/admin/reports/[id]` · test của cả 4 tầng.
      **Quyết định phải chốt trước khi code:** xoá cột hẳn, hay giữ cột và chỉ bỏ khỏi giao diện?
      Dữ liệu cũ đã nhập (production đang có một báo cáo ghi `test`) sẽ mất nếu drop cột — mà
      **BR-013 cấm xoá dữ liệu báo cáo**. Nghiêng về **giữ cột, bỏ khỏi form và khỏi mọi chỗ hiển
      thị**, ghi rõ lý do trong DEC.
- [x] **Ảnh 2 — "Mục tiêu điểm viếng thăm": TỐI THIỂU 10.** → **BR-026 + DEC-049.** Chốt **giữ trần, thêm sàn** = `[10, 1000]`, và sàn **chỉ áp cho `target`** — `actual` vẫn từ 0 vì đi được ít hơn cam kết là kết quả thật.
      **Đụng tới:** CHECK constraint trên `daily_reports` · hằng số miền giá trị trong
      `lib/validation/report.ts` · helper text · unit test biên (bảng biên `docs/08 §3.1`).
      **Phải hỏi lại người dùng:** *"tối thiểu 10"* là **thay** giới hạn trên hay **thêm** giới hạn
      dưới? Nếu bỏ hẳn trần thì một lỗi gõ phím (`10000`) sẽ vào thẳng database và làm hỏng mọi phép
      tổng hợp của Admin. **Đề xuất: giữ trần, thêm sàn** — `>= 10 và <= 1.000`, helper ghi
      *"Tối thiểu 10 điểm."*
- [x] **Ảnh 1 — ĐỔI NGHĨA "Doanh số" và "Doanh thu", cả hai thành TIỀN.** → **OQ-19 đã được trả lời đủ 3/3 và triển khai bằng DEC-050.** 19a: **bỏ hẳn** đếm xe, giữ đúng 4 chỉ tiêu · 19b: **tiền THU HỒI được**, BR-014 giữ nguyên · 19c: **`null`** cho dòng trước `0008`, bằng cách thêm **cặp cột MỚI** `*_sales_amount` chứ không đổi kiểu cột cũ.
      Yêu cầu nguyên văn: *"Doanh số là doanh số bán hàng trong ngày (cho nhập số tiền), doanh thu là
      doanh thu công nợ khách hàng (cho nhập số tiền)"*.
      **Đây là thay đổi NẶNG NHẤT trong ba mục.** Mâu thuẫn:
      **OQ-03 + BR-006 (APPROVED)** — *"Doanh số = **số lượng xe** (integer)"*;
      **OQ-14 (APPROVED)** — *"Doanh thu = giá trị đơn hàng chốt trong ngày"* (nay đổi thành **thu
      hồi công nợ**, một khái niệm hoàn toàn khác).
      **Đụng tới:** kiểu cột `target_sales_quantity` / `actual_sales_quantity` **`integer` → `bigint`
      VND** (migration + chuyển đổi dữ liệu cũ) · `lib/kpi.ts` bảng đơn vị (`xe` → tiền) ·
      `formatMetricValue` · `formatCompactVND` trên thẻ ảnh · `CurrencyField` thay ô số thường ·
      chip cộng nhanh · CSV · 5 hàm SQL aggregate của `0006`/`0007` (cộng tiền chứ không cộng cái) ·
      **toàn bộ bài test có số liệu mẫu**.
      **Ba câu phải hỏi người dùng TRƯỚC khi động vào code — ghi thành `OQ-19`:**
      1. **Số lượng xe bán ra có còn được theo dõi nữa không?** Nếu còn thì thành chỉ tiêu **thứ 5**
         (phá "4 chỉ tiêu" của BR-024 và của `metric-rows.ts`); nếu bỏ hẳn thì đội Sales xe đạp
         không còn số liệu nào đếm xe.
      2. **"Doanh thu công nợ" là tiền THU HỒI được trong ngày, hay là công nợ CÒN LẠI?** Hai cái
         ngược nhau về ý nghĩa "đạt/không đạt": thu hồi càng nhiều càng tốt, công nợ còn lại càng ít
         càng tốt — và BR-014 (`actual/target × 100`) chỉ đúng với vế thứ nhất.
      3. **Dữ liệu cũ trên production xử lý sao?** Đang có một báo cáo với `sales_quantity = 50 xe`.
         Đọc nó thành `50 ₫` là sai; migration phải quyết định rõ (đặt `NULL`, hay giữ nguyên và ghi
         chú, hay chuyển đổi theo một quy tắc do người dùng chốt).
---

---

## Phase 14 — Gỡ sửa cam kết sáng · Thẻ ảnh 9:16 đổi nội dung, đổi màu, tách hai biến thể (MỞ 2026-08-11)

**Nguồn:** 4 lượt yêu cầu trực tiếp của người dùng trong phiên 2026-08-11 (kèm 3 ảnh chú thích tay).
**Quyết định:** DEC-055 · DEC-056 · DEC-057 · DEC-058 · DEC-059 · DEC-060 · **DEC-061 · DEC-062 · DEC-063 · DEC-064**. **BR-002 được NỚI** (DEC-058).

### 14a. Gỡ hẳn "Sửa cam kết sáng" — DEC-055

- [x] `lib/reports/today-cta.ts` — `secondaryCta: null` ở `MORNING_SUBMITTED`; xoá khoá `EDIT_MORNING`
- [x] `canOpenMorningForm()` rút về `report === null`; `/sales/today/morning` `redirect()` khi đã có báo cáo
- [x] Xoá Server Action `updateMorningReport` (`features/report-morning/actions.ts`)
- [x] Xoá hàm service `updateMorningReport()` (`services/reports.ts`)
- [x] Xoá chế độ `edit` của form sáng (`mode`, `reportId`, input ẩn `report_id`, nhãn "Lưu thay đổi")
- [x] Xoá thông báo `MORNING_UPDATED` khỏi `lib/reports/messages.ts`
- [x] Cập nhật `lib/reports/today-cta.test.ts` — thêm bất biến "mở form ⇔ chưa có báo cáo"
- [x] Cập nhật `e2e/sales-flow.spec.ts` — kiểm **không còn** link "Sửa cam kết sáng" và URL bị đá về
- [x] Giữ nguyên policy `reports_update_own_open` *(nó phục vụ luồng cuối ngày — đừng gỡ)*

### 14b. Nội dung thẻ ảnh — DEC-056

- [x] `shortLabel` của `REVENUE`: `'Công nợ'` → `'Doanh thu'` (đổi ở **đúng một nơi**: `metric-rows.ts`)
- [x] `lib/kpi.calculateCustomerWorkRate()` — hàm thuần + 9 unit test (gồm lưới 64 tổ hợp chống `NaN`/`∞`)
- [x] Khối "DOANH THU THỰC ĐẠT" → **"SỐ KHÁCH LÀM VIỆC"** + dòng phụ `'5 khách / 10 điểm'`
- [x] `'—'` khi `actual_visit_points = 0` hoặc chưa có số liệu — không bao giờ `∞`

### 14c. Bảng màu sáng cho thẻ ảnh — DEC-057

- [x] Dùng skill `ui-ux-pro-max` (phần checklist accessibility/color), **không** dùng `--design-system`
- [x] Đo contrast **21 cặp màu** bằng công thức WCAG 2.x trước khi viết code — cặp thấp nhất **5,04:1**
- [x] Viết lại `daily-report-share-card.tsx` với bảng màu DEC-046 (nền trắng, xanh `#0B4A76`, cam `#E9A04F`)
- [x] Sọc nền chẵn/lẻ `#F4F7FA` thay đường kẻ 1px (chịu được nén ảnh của Zalo)
- [x] Cập nhật ghi chú đầu `app/globals.css` — không còn "bảng hex dark cố định"

### 14d. Hai tấm ảnh mỗi ngày — DEC-058

- [x] `ShareCardVariant` + `shareCardVariantForStatus()` + `SHARE_IMAGE_LABEL` ở `lib/reports/share-card.ts`
- [x] Bản `MORNING`: bảng 2 cột, nhịp dòng lớn, không có khối tỉ lệ, có câu nhắc "kết quả gửi cuối ngày"
- [x] `shareImageFileName()` nhận `variant` **bắt buộc** — hai tấm cùng ngày không được trùng tên file
- [x] `TodayView.canExportImage` → `shareImageVariant`; hai trang gọi `ShareImageButton` cập nhật theo
- [x] Route ảnh bỏ nhánh `403 NOT_COMPLETED`; biến thể do `status` **đã persist** quyết định
- [x] Nhãn nút: "Lưu hình báo cáo đầu ngày" (sáng) · "Xuất ảnh báo cáo" (chiều)

### 14e. Nhãn ô nhập

- [x] "Mục tiêu số lượng khách hàng" → **"Mục tiêu số lượng khách hàng sẽ gặp"** (form + thông báo lỗi Zod)

### 14f. Quality gate

- [x] `npm run typecheck` — exit 0
- [x] `npm run lint` — 0 error, 0 warning
- [x] `npx next build` — 18 route
- [x] `npm test` đủ 3 project — **765/765** (unit 575 · integration 57 · rls 133)
- [x] `npm run e2e` — **121 passed / 5 skipped / 0 failed**, 4,9 phút
- [x] **Nhìn tận mắt**: render PNG thật cả hai biến thể, phát hiện bản sáng rỗng đáy, sửa, render lại
- [ ] Kiểm ảnh trong Zalo trên điện thoại thật — ISSUE-003, cần thiết bị thật

### 14g. Sửa hồi quy do DEC-055 gây ra — DEC-059 (E2E bắt được)

- [x] Lượt E2E đầu: **3/3 project đỏ** ở `expect(getByText('Đã lưu báo cáo đầu ngày'))`
- [x] Chẩn: RSC của `/sales/today/morning` render lại sau Server Action → `redirect()` **không kèm `?saved=`** → đè mất `router.replace()` của client
- [x] `saveMorningReport` chuyển sang **tự `redirect()`** (đúng khuôn DEC-037)
- [x] `MorningReportState` rút về **chỉ nhánh lỗi**; `isBusy` rút về `isPending`
- [x] **`DiscardMorningDraft`** — component mới, dọn draft trên `/sales/today`
- [x] Bỏ `revalidatePath(MORNING_REPORT_PATH)` — chính trang đang mở, không còn gì để làm mới
- [x] Chạy lại đủ 4 cổng: typecheck · lint · build · test 765 · e2e 121

### 14h. Sửa hai lỗi người dùng báo trên production — DEC-060 (ISSUE-027, ISSUE-028)

- [x] **ISSUE-027 (P1)** — nút xuất ảnh **im lặng trên điện thoại**: đường dự phòng nằm trong `catch` của `anchor.click()`, mà hàm đó không bao giờ ném lỗi
- [x] **ISSUE-027 (P1)** — **share sheet vô dụng trên máy tính**: `canShare` trả `true` trên Windows nhưng không có Zalo
- [x] Viết lại `share-image-button.tsx` theo 3 nguyên tắc: share chỉ cho `pointer: coarse` · không nhánh nào im lặng · luôn có lối không-cần-JS
- [x] Thiết bị cảm ứng: share hỏng → **điều hướng thật** (`Content-Disposition: attachment`), không dùng `<a download>`
- [x] Thêm link "Mở ảnh trực tiếp" — chạy được cả khi webview chặn hết automation (ISSUE-003)
- [x] **`e2e/share-image.spec.ts` (MỚI)** — 4 bài **bấm thật**, bắt sự kiện `download`
- [x] **ISSUE-028 (P3)** — a11y `/login` đỏ-rồi-xanh do đua với `animate-rise-in`; sửa bằng `contextOptions.reducedMotion = 'reduce'`
- [x] Chạy lại đủ: typecheck · lint · build · `npm test` **765/765** · `npm run e2e` **130 passed / 8 skipped / 0 failed**

### 14i. Ảnh phải tới được THƯ VIỆN, không chỉ tới thư mục Tải xuống — DEC-061 + DEC-062 (ISSUE-029)

**Nguồn:** người dùng báo trên production ngày 2026-08-11, **ngay sau khi DEC-060 đóng ISSUE-027**:
*"nút lưu hình ảnh báo cáo không lưu về thư viện ở android hay ứng dụng ảnh ở ios mà thấy nó tải về
xong nó tự động lưu ở đâu đó giờ tôi kiếm không ra"*. Cộng hai yêu cầu tiếp theo trong cùng phiên:
*"triển khai thêm nút gửi qua zalo ở giao diện điện thoại"* và *"áp dụng được cho cả android và ios"*.

- [x] **Xác định đúng gốc:** trang web **không có API nào** ghi vào Thư viện ảnh Android/iOS — giới
      hạn hệ điều hành, không phải thiếu sót sản phẩm. Chỉ còn 2 đường, đều cần thao tác tay
- [x] Route ảnh nhận **`?view=1`** → `Content-Disposition: inline` (mặc định vẫn `attachment`)
- [x] `shareImageViewPath()` + `SHARE_IMAGE_VIEW_PARAM` ở `lib/reports/share-card.ts`
- [x] Nhánh dự phòng của điện thoại: **hiện ảnh trong trang** (`<img …?view=1>`) + câu "nhấn giữ để
      lưu" — **không** còn `window.location.href`, không sinh file lạc
- [x] Link lối-thoát đổi sang `?view=1` và đổi nhãn thành "Mở ảnh ở tab mới" (tránh trùng nghĩa với
      nút mới)
- [x] **Nút "Gửi cam kết/kết quả qua Zalo"** (`accent`) — `navigator.share({ files })`, hỏng thì hướng dẫn 3 bước. Nhãn **chia theo biến thể** để giữ thông tin DEC-058 đã đặt vào nhãn cũ
- [x] **Nút "Lưu vào thư viện ảnh"** (`secondary`) — hiện ảnh ngay, **không chờ mạng**
- [x] Tách điện thoại/máy tính bằng **CSS `pointer-coarse:`**, không bằng JS → không nhấp nháy nhãn
      khi hydrate; hai class đặt lên **thẻ bọc** vì `cn()` không có `tailwind-merge`
- [x] **Nạp trước ảnh trên thiết bị cảm ứng** (`useEffect` + `ref`) — điều kiện sống còn của **iOS**:
      Safari đòi quyền hạn từ cú chạm còn hiệu lực khi gọi `navigator.share()`
- [x] Nhãn nút ở `lib/` (`SEND_TO_ZALO_LABEL`, `SAVE_TO_GALLERY_LABEL`), không rải trong component
- [x] `e2e/share-image.spec.ts`: **+4 bài** — bố cục nút theo thiết bị · nút thư viện hiện ảnh ·
      nhánh không-share-sheet phải HIỆN ảnh và **không rời trang** · route `inline` vs `attachment`
- [x] `e2e/sales-flow.spec.ts` cập nhật theo nhãn nút mới (`exportButtonFor()`)
- [x] **Nhìn tận mắt** ảnh chụp 375px: hai nút + trạng thái đã hiện ảnh xem trước
- [ ] Nhấn giữ → "Lưu ảnh" trên **điện thoại thật** (Android + iOS) — gộp với ISSUE-003, cần thiết bị

### 14j. Admin sửa được hồ sơ của chính mình — DEC-063

**Nguồn:** người dùng yêu cầu trực tiếp: *"tài khoản admin chỗ tài khoản, hồ sơ của bạn có thể thay
đổi được họ và tên, số điện thoại, mã nhân viên"*.

- [x] Phát hiện mâu thuẫn thật: `/admin/account` bảo Admin "hãy liên hệ Admin", mà UC-18 lọc
      `role = 'SALES'` nên **không màn hình nào** sửa được hồ sơ Admin
- [x] `lib/validation/profile-fields.ts` **(MỚI)** — ba trường hồ sơ dùng chung với form UC-18, tránh
      hai bản ràng buộc trôi khỏi nhau (và tránh vòng import `account.ts` ↔ `sales-account.ts`)
- [x] `updateOwnProfileSchema` ở `lib/validation/account.ts` — **chỉ** 3 trường, cố ý không có
      `email` / `role` / `is_active`
- [x] `services/profiles.updateOwnProfile()` — tách khỏi `updateSalesProfile()` vì đi qua **policy
      khác** (`profiles_update_self`) và không có bộ lọc `role = 'SALES'`
- [x] `features/account/actions.updateOwnProfileAction` — thứ tự AGENTS.md §8, chặn `role !== 'ADMIN'`
      **ở Server Action** (RLS không phân biệt vai), `revalidatePath('/admin', 'layout')` vì tên hiển
      thị nằm ở header của layout
- [x] `features/account/own-profile-form.tsx` **(MỚI)** — khuôn theo `EditSalesForm`; email + vai trò
      để dạng `<dl>` chứ **không** `<input disabled>` (rule `read-only-distinction`)
- [x] `/sales/account` **giữ nguyên `ProfileCard` chỉ đọc** — hồ sơ Sales do Admin quản lý
- [x] `OWN_PROFILE_MESSAGES` ở `lib/account/messages.ts` (KHÔNG đặt trong file `'use server'` —
      ISSUE-016)
- [x] **Không cần migration**: `profiles_update_self` + `guard_profile_self_update()` đã có từ Phase 2
- [x] `lib/validation/account.test.ts` **(MỚI)** — 13 unit test, gồm bài khoá **bề mặt tấn công**:
      schema bỏ qua `role` / `is_active` / `email` dù client gửi lên
- [x] `tests/rls/profiles.rls.test.ts` **+4 bài** — trong đó có bài ghi rõ **tầng DB vẫn cho Sales tự
      sửa họ tên**, để không ai bỏ dòng kiểm vai với lý do "RLS lo rồi"
- [x] `e2e/admin-flow.spec.ts` **+3 bài** — sửa & tải lại thấy đổi thật · không có ô nhập cho
      email/role · SĐT sai định dạng bị chặn
- [x] `e2e/a11y.spec.ts` **+1 bài** — quét axe `/admin/account`: trang này **đổi bản chất** (chỉ đọc →
      form + khối `<dl>` chỉ đọc trong cùng thẻ `<form>`), đúng kiểu bố cục dễ sinh nhãn mồ côi
- [x] **Nhìn tận mắt** `/admin/account` ở 375px

### 14k. Quality gate của 14i + 14j

- [x] `npm run typecheck` — exit 0
- [x] `npm run lint` — 0 error, 0 warning
- [x] `npx next build` — 18 route
- [x] `npm test` đủ 3 project — **784/784** (unit 590 · integration 57 · rls 137)
- [x] `npm run e2e` — **150 passed / 12 skipped / 0 failed**, 5,1 phút *(162 bài, có 8 bài MỚI của DEC-061/062/063)*

### 14l. Logo bị cắt mất đáy hai bánh xe — ISSUE-030

- [x] Đo được nguyên nhân thật, không đoán: `getBBox()` + nửa bề rộng nét ⇒ hình ở `y ∈ [13,07 · 87,93]`, `viewBox` cũ dừng ở `75`
- [x] Xác nhận `app/icon.svg` và bốn `public/icons/*.png` **KHÔNG** dính lỗi (khung 512×512 có đệm) — không phải sinh lại bộ icon
- [x] `viewBox="0 13.07 101 74.86"` trong `components/ui/brand-mark.tsx`, **giữ nguyên toàn bộ `d=`**
- [x] Luật E2E thứ năm `logo-clipped` + thuộc tính mốc `data-brand-mark` + bộ đếm `marks > 0`
- [x] `docs/12` (ISSUE-030) · `docs/05` (§15 bộ icon, §14.6 hàng rào) · `docs/08` (§13.3 danh sách luật)
- [x] `npm run typecheck` — exit 0
- [x] `npm run lint` — 0 error, 0 warning
- [x] `npm run build` — 21 route
- [x] `npx vitest run --project unit` — **590/590**, 1,96 giây
- [x] Luật `logo-clipped` chạy thật trên DOM `/login` ở `375px` và `1440px` — **3/3 logo trọn hình**
- [x] **Nhìn tận mắt** ảnh chụp `/login` ở `375px` và `1440px` — hai bánh xe tròn đủ
- [ ] `npm run e2e` đủ 3 project với luật mới — *cần Supabase local + tài khoản seed, chưa chạy trong phiên này*

### 14l. Bỏ thao tác ẩn: ảnh luôn hiện, mọi việc bằng NÚT — DEC-064 (+ ISSUE-003)

**Nguồn:** hai phản hồi liên tiếp của người dùng sau khi DEC-061/062 lên production:
*"tôi không thích cách phải giữ ảnh mới tải xuống hay chuyển ảnh đi được, vì nếu làm vậy những người
'mù công nghệ' sẽ không biết làm"* · *"cách hiển thị ảnh trước khi gửi cho người dùng coi trước tôi
rất thích nhưng tôi cần nút tải ảnh (bấm vào là tải được ảnh) và nút gửi ảnh zalo bấm vào là cho
mình chọn nơi chuyển"* · *"mở link ngay trong zalo sẽ không thể tải ảnh hay chuyển ảnh qua zalo"*.

- [x] **Ảnh xem trước LUÔN hiện** ngay khi mở trang, mọi thiết bị — không còn nấp sau một cú bấm
- [x] Nút "Lưu vào thư viện ảnh" → **"Tải ảnh về máy"**, bấm một cái là **tải thật** (`<a download>`
      + `blob:` chạy trên Chrome Android và Safari iOS 13+)
- [x] Nút tải ảnh nay có ở **cả hai** thiết bị, cùng một nhãn; máy tính bỏ nhãn theo biến thể
- [x] **Xoá sạch mọi câu dạy "nhấn giữ vào ảnh"** — kể cả trong dòng trạng thái của nhánh dự phòng
- [x] Nhãn nút quay về mô tả **hành động**; việc "đang cầm tấm nào" do ảnh xem trước gánh
- [x] **ISSUE-003** — webview của Zalo: nhận ra bằng **capability** (`typeof navigator.share !==
      'function'` trên máy cảm ứng), KHÔNG sniff `userAgent`
- [x] Đường vòng 1: **"Sao chép ảnh để dán vào Zalo"** (`ClipboardItem` `image/png`) — giữ người
      dùng ở trong Zalo; nút chỉ render khi trình duyệt thật sự hỗ trợ
- [x] Đường vòng 2: hướng dẫn bấm `⋮` / `•••` → **"Mở trong trình duyệt" / "Mở trong Safari"**
- [x] `<img onError>` — webview chặn cả hiển thị thì nói ra, không để người dùng nhìn ô vỡ
- [x] Sau khi bấm tải trong webview bị khoá: **mở sẵn khối đường vòng** vì `anchor.click()` không
      bao giờ ném lỗi nên KHÔNG thể biết lệnh tải có chạy không (bài học DEC-060)
- [x] `e2e/share-image.spec.ts` viết lại: ảnh hiện sẵn · **không còn chữ "nhấn giữ"** · nút tải bấm
      là tải thật trên điện thoại · khối đường vòng hiện khi thiếu Web Share
- [x] `e2e/sales-flow.spec.ts` cập nhật theo nhãn nút mới
- [x] **Nhìn tận mắt** ở 375px: trạng thái bình thường **và** trạng thái webview bị khoá; kiểm bằng
      DOM chứ không chỉ bằng ảnh (ảnh `fullPage` ghép sticky header gây hiểu nhầm)
- [ ] Thử hai đường vòng trên **Zalo thật** (Android + iOS) — ISSUE-003, cần thiết bị

### 14m. Quality gate của 14l

- [x] `npm run typecheck` — exit 0
- [x] `npm run lint` — 0 error, 0 warning
- [x] `npx next build` — 18 route
- [x] `npm test` — **784/784**
- [x] `npm run e2e` — **153 passed / 12 skipped / 0 failed**, 4,6 phút *(165 bài, có 3 bài MỚI của DEC-064)*

## Phase 15 — Hệ phản hồi loading thống nhất (ĐÓNG 2026-08-11, DEC-065)

- [x] Dùng `ui-ux-pro-max`: chạy query loading/accessibility/z-index + guideline Next.js
- [x] `Button loading/loadingText`: spinner · disabled · `aria-busy` · `role=status`
- [x] `RouteLoading` dùng chung cho `(sales)` và `(admin)`, skeleton không làm nhảy bố cục
- [x] Điều hướng chính, CTA, quay lại, đổi tháng, phân trang, bảng chi tiết có pending tức thì
- [x] Tất cả Server Action/form chính có loading đúng hành động
- [x] Khối xuất ảnh phân biệt `share/download/copy`, không để cả ba nút nói cùng một việc
- [x] Form lọc dùng `next/form` + `useFormStatus`, URL GET vẫn deep-link được
- [x] Unit render loading primitives — **592/592 unit test PASS**
- [x] Full Vitest unit + integration + RLS — **786/786 PASS**
- [x] `npm run typecheck` — exit 0
- [x] `npm run lint` — 0 error, 0 warning
- [x] `npm run build` — 20 route
- [x] E2E loading mới — **6/6 PASS** trên 3 project; full regression — **159 passed / 12 skipped / 0 failed**
- [x] Nhìn tận mắt 375px + 1440px, gồm pending link và route skeleton; không tràn ngang
- [x] Commit tính năng **`668835d`** + push `origin/main`

## Phase 16 — Báo cáo Admin cho dữ liệu lớn (DEC-066)

- [x] URL không có bộ lọc thời gian mặc định tháng hiện tại theo giờ Việt Nam
- [x] `period=all` là lựa chọn tất cả thời gian tường minh; ưu tiên ngày → khoảng → tháng → all → hiện tại
- [x] Tìm Sales và điều hướng tháng luôn hiện; bộ lọc nâng cao đóng mặc định; có chip bỏ riêng điều kiện
- [x] Mobile một cột; desktop dạng hàng/lưới; không dùng client fetch, infinite scroll hay virtualization
- [x] Phân trang hiện phạm vi, đầu/trước/cụm trang/sau/cuối và ô nhảy trang; link giữ nguyên filter
- [x] Service giữ 20 dòng/trang, `report_date DESC, id DESC`, lọc PostgreSQL và CSV tối đa 5.000 dòng
- [x] Helper/filter/pagination unit liên quan — **102/102 passed**
- [x] Integration + RLS liên quan — **38/38 passed**, fixture **100.002 báo cáo** + `EXPLAIN ANALYZE`
- [x] Full Vitest — **802/802 passed** (32 file)
- [x] `npm run typecheck` và `npm run lint` — exit 0
- [x] `npm run build` — exit 0, 20 route
- [x] Kiểm trực quan 375×812 và 1440×900 — không thấy tràn ngang, advanced đóng mặc định
- [x] E2E Admin — **36/36 passed** trên `mobile-375`, `desktop-1440`, `zalo-like`
- [x] DEC-066 + docs UI/data flow/testing + checklist/worklog/checkpoint đã cập nhật

## Bảo trì UI — ISSUE-031

- [x] Xác định `md:items-end` trên hai cột khác số hàng là nguyên nhân ô tìm kiếm bị tụt
- [x] Cân lại lưới desktop, control tìm kiếm và tháng cùng vị trí/cùng chiều cao
- [x] Giữ mobile một cột, touch target ≥ 44px và không cuộn ngang
- [x] Thêm E2E `desktop-1440` đo bounding box; bài tái hiện đỏ 2px rồi xanh **1/1**; mobile xanh **1/1**
- [x] Kiểm trực quan production build ở 1440×900 và 375×812; preview tạm đã xoá
- [x] `npm run typecheck`, full `npm run lint` và `npm run build` — exit 0
- [x] `docs/05`, `docs/08`, `docs/12`, checklist, worklog và checkpoint đã cập nhật

## Bảo trì FR-019 — tên file ảnh Zalo

- [x] Ghi nhận giới hạn nền tảng: Zalo tự hiện `File.name`; web không có API đáng tin cậy để ẩn dòng này
- [x] `shareImageFileName()` đổi sang `Bao_Cao_Ngay_<YYYY-MM-DD>.png` và `Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png`
- [x] Tên file không chứa họ tên Sales, tránh dòng dài dưới ảnh Zalo và giảm lộ thông tin cá nhân
- [x] Unit/E2E và docs FR-019/DEC-067 đã cập nhật theo tên mới
- [x] Header bảng chỉ tiêu trong ảnh xuất tăng lên 30px/700, không wrap trên bản chiều

## Phase 17 — Lũy kế tháng trên thẻ ảnh (ĐÓNG 2026-08-14, DEC-068)

- [x] Hỏi và nhận đủ **ba** câu trả lời nghiệp vụ trước khi code: đếm **ngày ĐẠT KPI**, cộng **thực đạt**, mốc từ đầu tháng đến ngày báo cáo
- [x] Bỏ khối "SỐ KHÁCH LÀM VIỆC" khỏi bản cuối ngày theo yêu cầu trực tiếp của người dùng
- [x] Cụm lũy kế có ở **CẢ HAI** biến thể, đặt ngay dưới dòng "Khách hàng"
- [x] Bản chiều cộng tới hết ngày báo cáo; bản sáng cộng tới **hết ngày hôm trước** (hôm đó chưa có thực đạt)
- [x] Ảnh sáng của ngày 01 cho khoảng rỗng, hiện ba số 0 + "Chưa có ngày nào trong tháng", **không** tụt sang tháng trước
- [x] "Ngày đạt KPI" đi qua `calculateAchievement()` + `isKpiAchievedDay()` — không chép công thức KPI sang SQL (NFR-012, BR-011)
- [x] Hai tổng tiền hiển thị **số đầy đủ**, không rút gọn; ngày đạt KPI có đơn vị "ngày"
- [x] Truy vấn lũy kế hỏng → bỏ hẳn cụm, không in `0 ₫` sai sự thật
- [x] Truy vấn mới đi qua **cùng** client chịu RLS; `sales_id` là tham số chứ không phải lớp bảo mật
- [x] Test RLS chứng minh salesA không cộng được dữ liệu của salesB; Admin cộng hộ được (BR-022)
- [x] **ISSUE-032** — chồng chữ khi nội dung vượt 1920px đã đóng bằng `flexShrink: 0` + ghi chú co được
- [x] `MAX_SHARE_NOTE_CHARS` 232 → 174 và `ROW_METRICS.MORNING.paddingY` 70 → 44
- [x] `npm run typecheck`, `npm run lint`, `npm run build` — exit 0, 20 route
- [x] Full Vitest — **841/841 passed** (33 file)
- [x] E2E `share-image.spec.ts` — **20 passed / 7 skipped / 0 failed** trên 3 project
- [x] **Nhìn tận mắt 4 tấm PNG 1080×1920 thật** — sáng/chiều × (ca thường, ca xấu nhất)
- [x] DEC-068 + ISSUE-032 + `docs/05`, `docs/07`, `docs/08`, checklist, worklog, checkpoint đã cập nhật
- [ ] E2E khoá riêng cụm lũy kế (cần seed nhiều ngày trong tháng) — **chưa làm**, không phải "gần đạt"
- [ ] Kiểm tay trong Zalo trên thiết bị thật (ISSUE-003) — nợ cũ, cần điện thoại + link công khai

## Phase 18 — Thanh tiến độ + ngọn lửa vượt chỉ tiêu (ĐÓNG 2026-08-15, DEC-069)

- [x] Dùng skill `ui-ux-pro-max` (domain `chart` + `ux`) trước khi vẽ; chọn bullet chart thu gọn, không gauge
- [x] Thanh nhỏ (200×14) đặt dưới nhãn trạng thái của ô "Hoàn thành", chỉ ở bản CHIỀU
- [x] Viền pill theo màu `status` để thấy được phần chưa đạt, chịu được nén ảnh Zalo
- [x] **`> 100%` mới cháy; đúng `100,0%` KHÔNG cháy** — người dùng chốt trực tiếp
- [x] `99,99%` hiển thị `100,0%` nhưng không cháy (ngưỡng xét trên số chưa làm tròn — BR-023)
- [x] BR-015 nhánh 2 (`target = 0 && actual > 0`) → thanh đầy VÀ cháy
- [x] `fill` clamp `[0,1]` chỉ để vẽ; con số `%` không clamp (BR-004)
- [x] Ngọn lửa vẽ bằng **SVG path**, KHÔNG emoji (Inter không có glyph emoji)
- [x] Màu lửa lấy tone logo `#E9A04F`/`#C2410C`; thanh vẫn xanh khi đạt — không đảo tín hiệu màu
- [x] Ô lửa 30px **luôn chiếm chỗ** ⇒ bốn thanh thẳng hàng dù dòng nào cháy
- [x] `EVENING.paddingY` 30 → 20 bù chiều cao thanh, không tái diễn ISSUE-032
- [x] `PENDING` không vẽ thanh; bản SÁNG không đổi gì
- [x] 10 unit test mới cho `buildProgress()`; full Vitest **851/851**
- [x] `npm run typecheck`, `npm run lint`, `npm run build` — exit 0, 20 route
- [x] **Nhìn tận mắt**: tấm 4 trạng thái, tấm ca xấu nhất, tấm phóng to ngọn lửa
- [x] DEC-069 + `docs/05` + checklist/worklog/checkpoint/CLAUDE.md đã cập nhật
- [x] **Bản 2:** dải lửa 13 lưỡi SVG bọc dọc thanh — người dùng xem rồi bác *"xấu quá"*
- [x] **Bản 3 (hiện hành):** dải lửa là **ẢNH PNG** do người dùng gửi, `public/images/flame-strip.png`
- [x] Tách nền bằng hiệu `R − B` (ảnh gốc **không** thực sự trong suốt — hoa văn bàn cờ là pixel thật)
- [x] **Bỏ quầng hào quang** theo yêu cầu người dùng — ngưỡng tách nền nâng lên 28
- [x] **Giữ trọn đỉnh lửa** — crop chừa 8px trên ngọn cao nhất; lượt đầu tôi cắt mất 73px đỉnh
- [x] Cắt bỏ thanh xanh trong ảnh; thanh thật vẫn đổi chiều dài theo `%` và màu theo `status`
- [x] Nhúng bằng **data URI**; thêm `./public/images/**` vào `outputFileTracingIncludes` (chống `ENOENT` trên Vercel)
- [x] `flameSrc = null` (thiếu file) ⇒ vẫn vẽ thanh, chỉ mất lửa — không làm hỏng cả tấm ảnh
- [x] Lửa **không chạm nhãn chữ** — khối thanh chừa sẵn chiều cao ở mọi dòng
- [x] `shareNoteBudget()` — ngân sách ghi chú **động** theo độ dài tên/tuyến; hết chỗ thì bỏ hẳn ghi chú
- [x] Ca xấu nhất không còn **chém ngang** khối ghi chú; full Vitest **858/858**
- [ ] E2E khoá riêng thanh/lửa — **chưa làm**, cùng nhóm nợ với cụm lũy kế

## Phase 19 — Cụm "Tình trạng thực hiện" từ MISA AMIS (DEC-070, nhánh `feat/amis-auto-token`)

> ✅ **ĐÃ MERGE LÊN `main` VÀ DEPLOY 2026-08-16** (`d431d4f`). Phase vẫn **chưa đóng** — còn `docs/02`,
> E2E hai màn hình đối chiếu, và **đồng bộ MISA chưa chạy lần nào** nên `amis_employee_metrics` đang rỗng.
> Code tích hợp AMIS do cộng tác viên `NguyenPhust9` viết (`251fa19`); phiên 2026-08-16 gộp `main` vào
> nhánh, ghi DEC-070 và đưa nhánh từ đỏ về xanh. **Giữ nguyên mọi thứ cộng tác viên đã sửa** — người
> dùng yêu cầu trực tiếp hai lần.

- [x] Gộp `main` vào nhánh (`ddfecdf`); hai xung đột `.gitignore` + `daily-report-share-card.tsx` giữ **cả hai vế**
- [x] `ProgressBar` nhận cả `flameSrc` (ảnh PNG của DEC-069) lẫn `withFlame` (công tắc của DEC-070)
- [x] Xác minh nhánh **đã đỏ từ trước khi gộp** — `251fa19` gỡ `model.monthly` mà không sửa file test
- [x] Hỏi người dùng trước khi đảo DEC-068; nhận chốt **"AMIS thay hẳn"** kèm ảnh mockup
- [x] Ghi **DEC-070** vào `docs/11` — mã nguồn nhắc DEC-070 hơn 15 chỗ nhưng chưa có bản ghi nào
- [x] `docs/05 §14` cập nhật: sơ đồ thẻ, ba bảng "đã hết hiệu lực", ràng buộc của cụm mới
- [x] 12 unit test cho cụm mới thay 7 test cụm cũ (thứ tự dòng · nguồn chỉ tiêu · mốc đồng bộ · ca lỗi)
- [x] `nav-items.test.ts` — Sales 3 → 4, Admin 4 → **5, chạm đúng trần DEC-018**
- [x] `amis-recon.ts` — bỏ `any[]`; kiểu mới lộ ra `split('?')[0]` là `string | undefined`
- [x] **Áp 3 migration `20260815*` lần đầu ở local** — trước phiên này chúng chưa từng chạy
- [x] **Bịt lỗ RLS:** `amis_employee_metrics` thiếu `force row level security`; thêm migration MỚI `20260816000000`
- [x] Soát view `amis_reconciliation` — có `security_invoker=on`, RLS bảng gốc vẫn áp (BR-003 an toàn)
- [x] Soát `GRANT` — `anon` **không** có `SELECT` trên bảng mới
- [x] `npm run build` exit 0 — **22 route**; `typecheck` exit 0; `lint` 0 error / 0 warning
- [x] `npm test` — **863/863 · 33/33 file · 0 skip** (Supabase local chạy thật, không skip test DB/RLS)
- [x] **Render PNG thật rồi NHÌN** cụm 4 cột — bắt được lỗi tràn khung mà 863 test không thấy
- [x] Đẩy **4** migration lên Supabase cloud — **12/12**, `db diff --linked` sạch
- [x] `shareNameFontSize()` — tên ép về **một dòng**, chỉ thu khi quá 22 ký tự (người dùng dặn thẳng)
- [x] `shareRouteFontSize()` — tuyến ép tối đa **hai dòng**; 104 ký tự trước đây rơi xuống 3 dòng
- [x] Thanh tiến độ trong cụm AMIS **giữ nguyên** — người dùng chốt, đừng bỏ để lấy chỗ
- [x] `shareNoteBudget()` trả 0 khi có cụm AMIS — chống mẩu nhãn "GHI CHÚ" thò ra rồi bị chém
- [x] 11 unit test mới cho hai hàm cỡ chữ; full Vitest **872/872**
- [ ] `docs/02-database-design.md` cho `amis_employee_metrics` + `profiles.amis_employee_name` + view
- [ ] E2E cho `/admin/reconciliation` và `/sales/reconciliation` — hai route mới, chưa bài nào chạm
- [ ] E2E khoá riêng thanh/lửa — nợ cũ từ Phase 18, chưa trả

---

## Phase 20 — Chỉ tiêu THÁNG do Admin giao (DEC-071)

> Lỗi khởi nguồn: thẻ ảnh in chỉ tiêu doanh thu **200tr** trong khi bảng KPI công ty ghi **640tr** —
> vì DEC-070 cộng cam kết NGÀY của Sales thay vì đọc chỉ tiêu THÁNG, mà chỉ tiêu tháng khi đó **chưa
> tồn tại ở đâu trong database**.

### 20a. Chỗ chứa chỉ tiêu + sửa thẻ ảnh (2026-08-17)

- [x] Migration `20260817120000_sales_monthly_targets.sql` — bảng, CHECK ngày 01, RLS, trigger, index
- [x] RLS: đọc own-or-admin; **ba** policy ghi chỉ cho `is_admin()`; GRANT deny-by-default
- [x] Đẩy cloud — `migration list` **14/14**
- [x] Nạp chỉ tiêu kỳ `2026-08-01` cho **9/9** Sales có trong cả bảng KPI lẫn `profiles`
- [x] `services/monthly-targets.ts` + thẻ ảnh dùng `?? đường lùi` cho **cả hai** dòng tiền
- [x] `types/database.types.ts` sinh lại bằng `supabase gen types --linked` — diff chỉ thêm
- [x] typecheck · lint · build (20 route) · unit **680/680**; render PNG thật và **nhìn**: `800tr` / `640tr`
- [ ] Integration + RLS test cho bảng mới — **nợ**, cần Docker + Supabase local

### 20b. Màn hình `/admin/targets` (2026-08-18)

- [x] `app/(admin)/admin/targets/page.tsx` — 3 truy vấn song song, `key={month}` reset state khi đổi tháng
- [x] `features/admin-targets/monthly-targets-form.tsx` — lưới thẻ, dòng Tổng, nút chép tháng trước
- [x] `features/admin-targets/actions.ts` — **đọc lại `listSalesOptions()` ở server**, không duyệt key FormData
- [x] `lib/validation/monthly-targets.ts` + **9 unit test**: ô trống ⇒ `null` (chưa giao), `0` là hợp lệ
- [x] Cửa vào là nút trên `/admin/sales` — **không** thêm tab thứ 6, DEC-018 vẫn trần 5 mục
- [x] Gỡ `UC-22` mà phiên này lỡ tự cấp — dãy `UC` là dãy đóng (CLAUDE.md §12)
- [x] `docs/05` · `docs/06` · `docs/07` · `docs/11` đã ghi
- [x] build (21 route) · typecheck · lint · unit **689/689** · **E2E 7/7** `mobile-375` · nhìn 375px + 1440px

## Admin module switcher - SaleWork (2026-08-28)

- [x] SaleWork nằm trong sidebar trái ở desktop; mobile vào từ màn **Xem trước**; không thêm tab bottom nav
- [x] Route mẫu `/admin/salework` tự kiểm tra `requireRole('ADMIN')`
- [x] Không thêm mục mới vào bottom nav Admin
- [x] Ảnh xuất SaleWork tách cột `NỘI DUNG` và cột số `CHỈ TIÊU`; doanh số hiện đúng `target_amount`
- [x] Bản thử style Trung Thu 9:16 chỉ đổi canvas/nền; giữ nguyên dữ liệu, mapping và công thức Telesale
- [x] Nền không chứa chữ/số; route API và nút xuất Admin dùng chung đúng một lớp vẽ
- [x] PNG mẫu 1080×1920 đã render và nhìn thật; hai card, sáu dòng, footer không chồng/cắt
- [x] Dashboard doanh số lấy `THỐNG ĐẠT GROUP`, nhận tháng/năm và gửi đúng `Period=13/14/0`
- [x] Abraham nối đúng dòng AMIS `Kế Toán Bán Hàng`; giá trị không áp dụng giữ là `—`
- [x] Script Report 70 lấy thống kê cuộc gọi theo nhân viên đúng một ngày Việt Nam và lưu JSON chuẩn hóa
- [x] JSON/bảng terminal có tổng số lượng, đã gọi, chưa gọi và gọi đến thành công
- [x] `amis-harvest.ts --crm-only` làm mới token cho script CRM mà không chờ hệ Kế toán
- [x] `fetch_call_statistics.bat` cho phép bấm đúp, giữ cửa sổ kết quả bằng `pause`
- [x] Script Report 70 tự UPSERT snapshot CRM vào Supabase sau mỗi lần lấy thành công
- [x] Snapshot CRM dùng khóa ngày; service chỉ cộng AMIS đúng hôm nay vào SaleWork hôm nay (DEC-079)
- [x] Gọi thật 10/09/2026: `VP-TLS-003` nghỉ không còn dòng; số lũy kế 114 cuộc gọi bị loại
- [x] Abraham Kế Toán Bánhàng nối `VP-SA-001`: 16 cuộc gọi SaleWork + 11 AMIS ngày = 27
- [x] Ảnh Sales có khối SaleWork vẫn hiện đủ công tác phí + lương ở cả đầu ngày và cuối ngày (ISSUE-038)
- [x] `npm run salework:sync` chạy SaleWork rồi CRM trong cùng một luồng
- [x] Bảng SaleWork cuộn ảo được đọc đủ tám người; thiếu một người thì dừng trước khi ghi, không tự tạo số 0 (ISSUE-039)
- [x] Cộng CRM + SaleWork cho hội thoại, gọi đi, gọi đến thành công và thời lượng gọi đi
- [x] Snapshot CRM dùng khóa kỹ thuật theo tháng/mã nhân viên, chạy lại không cộng trùng và không hiện trên UI
- [x] Báo cáo `Giao - Kế Toán bán hàng` hiển thị mã telesale `VP-TLS-003`
- [x] `push_amis.py` cập nhật `synced_at` trong mọi lần UPSERT, không giữ ngày cũ
- [x] Có `reports:sync`, batch tổng và script cài Windows Task Scheduler theo chu kỳ

## Repair sau merge cộng tác viên — ISSUE-033 (2026-08-21)

- [x] Fetch và fast-forward `main` từ `eff5621` lên `dbcbde8` (3 commit mới của `NguyenPhust9`)
- [x] Xác nhận 3 commit mới không có Vercel status; commit cũ `eff5621` có deployment success
- [x] Tái hiện `next build` lỗi vì `ORDER_COUNT` làm `KpiMetric` không còn đúng bốn KPI ngày
- [x] Tách số đơn khỏi `KpiMetric`; giữ `no_of_orders`, `return_sales` và giá trị trung bình một đơn
- [x] Khôi phục DEC-070/071/072 cùng `.gitignore`, định dạng giờ VN và flame PNG bị merge ghi đè
- [x] Unit test: mẫu số 0/thiếu/NaN/Infinity không lọt ra UI; ba số liệu phụ không có target/% giả
- [x] Render PNG thật 1080×1920: dải ngang ba số liệu phụ và footer đều còn nguyên
- [x] `npm run typecheck` · `npm run lint` · `npm run test:unit` (**695/695**) · `npm run build` (23 route)
- [ ] Integration/RLS — chưa chạy vì Supabase local `127.0.0.1:54322` đang tắt

## Bố cục ba số liệu thực đạt — ISSUE-034 (2026-08-21)

- [x] Dùng đúng ba nhãn đầy đủ theo yêu cầu người dùng
- [x] Mỗi số liệu một dòng canh giữa, chỉ có tên + giá trị thực đạt
- [x] Không render chỉ tiêu/% không áp dụng; không thêm target/% giả
- [x] `Giá trị hàng hóa trả hàng` nằm đúng một hàng ở cỡ 22px
- [x] `MORNING.paddingY` 44 → 32 để giữ câu nhắc và footer trong ảnh 1080×1920
- [x] Typecheck · lint · unit **695/695** · production build **23 route** đều sạch
- [x] Render và nhìn PNG thật 1080×1920: không chồng/cắt chữ, footer còn nguyên

## Admin xem trước báo cáo theo nhân viên (2026-09-04)

- [x] Nút **Xem trước** trong header Admin mở `/admin/report-previews`
- [x] Nút chuyển module **SaleWork** nằm ở sidebar trái desktop; link trong trang preview chỉ hiện mobile
- [x] Danh sách Sales hiện tên, mã, báo cáo gần nhất và đủ hai nút **Đầu ngày / Cuối ngày**
- [x] Báo cáo mới có cam kết sáng vẫn preview cuối ngày; số thực đạt còn thiếu hiện `—`/chờ số liệu
- [x] Thứ tự hiển thị: Sales báo cáo hôm nay → telesale/SaleWork → Sales ngày trước/chưa có báo cáo
- [x] Ngày ưu tiên lấy từ `getVietnamToday()`; component không tự tính ngày
- [x] Danh sách telesale SaleWork hiện tên tài khoản và nút preview bên cạnh
- [x] Preview dùng ảnh thật hiện hữu; không sao chép công thức KPI hoặc logic dựng ảnh
- [x] Preview có nút **Xem toàn màn hình**; ảnh co vừa viewport và hiện trọn khổ, khóa nền, đóng bằng nút hoặc `Escape`
- [x] Focus vào nút Đóng khi mở và trở lại nút mở khi đóng; không cuộn ngang ở 375px
- [x] Route ảnh SaleWork chấp nhận phiên Admin hoạt động nhưng không lộ API key n8n
- [x] Nhân viên chưa có dữ liệu vẫn hiện trong danh sách với trạng thái không khả dụng
- [x] Typecheck · lint · full unit **715/715** · production build **26 route**
- [ ] E2E và kiểm trực quan 375px/1440px — chưa chạy vì Supabase local/Docker đang tắt và in-app Browser không khả dụng
- [x] E2E riêng cho toàn màn hình đã hoàn thành assertion **3/3** ở mobile 375, desktop 1440 và Zalo-like

## Sáu chỉ số SaleWork trong báo cáo Sales (2026-09-04)

- [x] Ánh xạ đủ 6 hồ sơ Sales sang đúng tài khoản SaleWork do người dùng cung cấp
- [x] Bổ sung `Nguyễn Minh Khải` → `Abraham Khải Hcm` vào nguồn chuẩn dùng chung
- [x] Script đồng bộ chọn thêm 6 tài khoản; không chỉ ánh xạ ở màn hình
- [x] Script gõ từng tên, chọn đúng tab **Tin nhắn**, đọc mọi trang và kiểm đủ 8 tên trước khi ghi
- [x] Chạy đồng bộ thật: **7/7 tài khoản** đã ghi Supabase; Bà Rịa có dữ liệu thật, không dùng số 0 giả
- [x] Chạy lại đồng bộ thật: đủ **8/8 tài khoản** đã ghi Supabase, gồm `Abraham Khải Hcm`
- [x] Script đọc đủ các trang của bảng SaleWork 5 dòng/trang và luôn đóng browser context khi lỗi
- [x] Tên SaleWork có/không có tiền tố `(OFF)` được chuẩn hóa chung; bộ chọn nhận đúng checkbox con và không tự bỏ chọn tài khoản
- [x] Unit ánh xạ 9/9 · toàn bộ unit 734/734 · typecheck · lint · production build 27 route
- [x] Tiêu đề sáu chỉ số trên báo cáo Sales là **HOẠT ĐỘNG ONLINE TRONG NGÀY**
- [x] Bản đầu ngày và cuối ngày hiển thị đủ 6 dòng Zalo/cuộc gọi, dữ liệu thiếu hiện `—`
- [x] Không thêm input và không lưu trùng dữ liệu SaleWork vào `daily_reports`
- [x] Typecheck · lint · full unit **724/724**
- [x] Render và nhìn PNG thật MORNING + EVENING 1080×1920: đủ KPI, SaleWork, MISA và footer
- [x] Production build sạch, **26 route**

## OPEN QUESTIONS

Các OQ có thể làm **thay đổi nội dung checklist** này (danh sách đầy đủ:
`docs/01-business-analysis.md § OPEN QUESTIONS`):

| ID | Câu hỏi rút gọn | Đề xuất mặc định | Mục checklist bị ảnh hưởng |
|---|---|---|---|
| OQ-01 | "Mục tiêu viếng thăm" = số điểm hay mục đích chuyến đi? | Cả hai: `target_visit_points` + `visit_purpose` | Phase 2, Phase 3, Phase 6 |
| OQ-02 | "Đã viếng thăm" = con số hay tuyến thực tế? | Cả hai: `actual_visit_points` + `actual_route` | Phase 2, Phase 4, Phase 5 |
| OQ-03 | Doanh số = số lượng xe, Doanh thu = tiền VND? | Đúng như hiểu hiện tại | Phase 2, Phase 3, Phase 4 |
| OQ-04 | Sửa được sau khi `COMPLETED` không? | Khoá ngay khi `COMPLETED` | Phase 2, Phase 4 |
| OQ-05 | Admin sửa báo cáo của Sales? | Không trong v1 | Phase 2, Phase 10 |
| OQ-08 | Có ngày nghỉ / không đi thị trường? | v1 không có | Phase 8 |
| OQ-09 | Sales tự cam kết hay Admin giao KPI? | Sales tự cam kết | Phase 2, Phase 3, Phase 10 |
| OQ-11 | `target = 0` thì % hiển thị ra sao? | `actual=0` → 100%; `actual>0` → `—` | Phase 5, Phase 6, Phase 9 |
| OQ-12 | Nhập trễ / nhập bù / cut-off? | Chỉ đúng ngày hôm nay theo giờ VN | Phase 2, Phase 3, Phase 8 |
| OQ-13 | Xoá báo cáo? | v1 không xoá | Phase 2 |
| OQ-17 | "Ngày đạt KPI" = cả 4 chỉ tiêu hay chỉ doanh thu? | Cả 4 chỉ tiêu ≥ 100% | Phase 10 |

✅ **Đã hết blocker** — 17/17 OPEN QUESTION được trả lời ngày 2026-08-07, Phase 2 đã viết được
(ISSUE-001).
## Công tác phí theo nhân viên/tháng — BR-027 / DEC-073 (2026-09-07)

- [x] Mục “Công tác phí” nằm ở sidebar trái Admin, không làm chật bottom nav mobile
- [x] Admin chọn tháng, nhập tiền từng Sales, xem tổng và sửa lại được
- [x] Danh sách nhân viên luôn một người mỗi hàng, không chia hai cột trên desktop
- [x] Bảng riêng có unique theo tháng/nhân viên, bigint VND, RLS force; ghi Admin-only, Sales đọc own
- [x] Server Action dùng Zod, tự kiểm auth/active/role và đọc lại danh sách Sales ở server
- [x] Full unit 732/732, RLS 6/6, typecheck, lint và build sạch
- [x] E2E 6/6 ở 375px + 1440px: vị trí sidebar, lưu/tải lại, chặn Sales, không cuộn ngang
- [x] Báo cáo Sales có dòng cuối “Công tác phí tháng trước”, đọc động từ kỳ trước theo giờ VN
- [x] Sales chỉ đọc khoản của mình; số VND/0/null có unit test, RLS own-or-admin có test
- [x] Render PNG thật 1080×1920: hiện `3.500.000 ₫`, dòng mới và footer đều nằm trọn
## Lương theo nhân viên/tháng — BR-029 / DEC-075 (2026-09-10)

- [x] Nút “Lương” nằm ngay dưới “Công tác phí” trong sidebar Admin
- [x] Route `/admin/salaries` cho chọn tháng và nhập VND theo từng Sales
- [x] Dữ liệu lưu độc lập bằng khoá `(period_month, sales_id)` và cho phép sửa/để trống
- [x] Force RLS: Admin đọc/ghi; Sales chỉ đọc own để dựng ảnh; anon không đọc; không cấp xoá
- [x] Zod → auth → active → role → danh sách Sales server → service → revalidate
- [x] Unit validation và navigation đã thêm
- [x] RLS và E2E đã thêm; chờ môi trường local Supabase/app để chạy
- [x] Ảnh báo cáo Sales từng có dòng “Lương”; tạm ngừng hiển thị theo DEC-080
- [x] Policy own-read hiện hữu được giữ tạm; route ảnh ngày không còn dùng quyền này (DEC-080)
- [x] Ảnh báo cáo hằng ngày từng lấy lương tháng liền trước; đã tạm ngừng bởi DEC-080
- [x] Gỡ dòng lương và truy vấn lương khỏi cả ảnh đầu ngày/cuối ngày; giữ nguyên module Admin và tổng kết tháng (DEC-080)

## Cảnh báo Telegram cho đồng bộ AMIS — DEC-081 (2026-09-10)

- [x] Có lệnh `npm run telegram:setup` tự lấy private `chat_id` từ tin `/start`
- [x] Bot Token và chat ID chỉ lưu trong `scripts/amis-sync/.env`, không commit
- [x] Thiếu token/cookie CRM hoặc token/device/context/session key ACT gửi cảnh báo Telegram
- [x] Cùng một lỗi giới hạn một tin mỗi 6 giờ; Telegram lỗi không chặn pipeline
- [x] Chạy setup với Bot Token thật và nhận tin nhắn thử trên điện thoại
- [x] Listener ACT tiếp tục gom nhiều request tới khi đủ token/device/context/session key (ISSUE-040)

## Đồng bộ Tổng kết tháng theo yêu cầu — BR-032 / DEC-082 (2026-09-11)

- [x] Script SaleWork tháng riêng dùng `MONTH_ONLY` và namespace tháng; luồng ngày không còn chứa nhánh tháng
- [x] Nút Admin tạo job đúng tháng, khóa double-submit và tự cập nhật trạng thái
- [x] Worker local đồng bộ AMIS + SaleWork độc lập và trả `COMPLETED/FAILED`
- [x] Migration force RLS, partial unique chống job trùng, service role chỉ select/update
- [x] Unit namespace 2/2, full unit 755/755 và RLS hàng đợi 3/3
- [x] Typecheck, lint và production build 29 route sạch
- [ ] E2E mobile hoàn tất 3/3 assertion nhưng runner treo teardown; chưa kiểm trực quan desktop 1440
- [x] Push migration `20260911090000` lên Supabase đích và cài Task `BikeForce - Monthly Sync Worker`; đã xác minh task `Ready` và bảng production truy cập được
- [x] Job production tháng 09/2026 đi qua worker thật; AMIS ghi kỳ tháng, SaleWork ghi đủ 8 snapshot và job kết thúc `COMPLETED`
- [x] Chỉ ghi snapshot tháng khi hai lượt đọc đầy đủ liên tiếp giống hệt nhau; không ghép số tạm từ các lượt cuộn ảo khác nhau (ISSUE-042)
- [x] Chuyển tháng lịch sử hoạt động: chờ bảng ảo tải ổn định và retry khi lịch ngày đang giữ Chrome profile; tháng 08/2026 đã `COMPLETED` đủ 8 dòng (ISSUE-043)
- [x] Preview Tổng kết tháng có nút “Sao chép hình ảnh”; loading/success/error rõ ràng, giữ user activation cho Safari/iOS và E2E bấm thật ở 375px + 1440px
- [x] Nhãn MISA trên ảnh tháng ghi riêng kỳ dữ liệu và ngày đồng bộ; đã đối chiếu production của Dương Văn Thịnh tháng 08/09 và có unit hồi quy (ISSUE-044)
- [x] Harvester tháng mở đúng kỳ MISA Kế toán bằng `--month YYYY-MM`, bắt session và bộ lọc chi nhánh từ request của kỳ đã chọn (ISSUE-045)
- [x] Công nợ đọc đủ mọi trang chi tiết; tháng 08/2026 có 207 dòng/11 nhân viên, Dương Văn Thịnh `360.356.200` (ISSUE-045)
- [x] Harvester chỉ dùng một profile, tái sử dụng JWT/cookie CRM còn hạn và không bắt đăng nhập lại vì trang không phát request mới (ISSUE-046)
- [x] Tổng kết tháng ánh xạ Dương Văn Thịnh sang SaleWork, đồng bộ tháng đủ 9 tài khoản; tập 8 tài khoản và khóa báo cáo ngày không đổi (ISSUE-047)
- [x] Công nợ Tổng kết tháng scrape trực tiếp 11 dòng tổng nhân viên qua 3 trang MISA; file bàn giao khóa đúng kỳ và luồng báo cáo ngày không đổi (ISSUE-048)
- [x] Tổng kết tháng ánh xạ Nguyễn Trần Đăng Khoa sang SaleWork `Tàu - MT`; AMIS tiếp tục lấy bằng `amis_employee_name`, tập và khóa báo cáo ngày không đổi (ISSUE-049)
- [x] Chạy sync thật tháng 08/2026 đủ 10 snapshot; service đọc Khoa → `Tàu - MT` trả 244 hội thoại / 2.778 tin gửi / 3.674 tin nhận, không chạy lại AMIS
- [x] Script AMIS gắn CDP vào một Google Chrome thường đang chạy, một profile/context/tab chung, khóa PID chống song song và giữ Chrome mở khi xong (DEC-083, ISSUE-050)
- [x] Chạy thật `amis-harvest.ts --login` ghi đủ 8 biến, exit 0; chạy tiếp `--crm-only` tái sử dụng cùng endpoint/token không cần đăng nhập
- [x] Thêm `Abraham Kế Toán Bánhàng` vào danh sách/ảnh Tổng kết tháng, mapping AMIS cũ và SaleWork đúng kỳ; không tạo user Sales giả (DEC-084)
- [x] Unit participant/query và security route ảnh kế toán; render/nhìn ảnh 1080×1920 từ snapshot SaleWork tháng 08 thật
- [ ] E2E kế toán 375/1440 đã thêm nhưng chưa chạy: Docker local đang tắt, không dùng production thay thế

### 2026-09-13 — Scheduled Task ẩn

- [x] Task thật dùng wscript.exe, giữ lịch/tài khoản và batch cũ; backup XML trước khi sửa.
- [x] Log stdout/stderr, giữ exit code, Telegram chỉ khi lỗi, che token và ngăn cảnh báo lồng.
- [x] Smoke success/error/exception bằng HTTP giả lập; build/typecheck/lint exit 0.
- [ ] Xác nhận trực quan không lóe CMD trên desktop người dùng; kiểm tra nhận Telegram trong lỗi thật.

**Kiểm chứng thật 2026-09-13 21:39:** đã chạy task qua launcher mới. push_amis.py gặp ConnectionResetError/WinError 10054 tại upsert; wrapper giữ exit 1, lưu traceback đầy đủ, Telegram API xác nhận gửi thành công lúc 21:39:50. Đồng bộ lượt này chưa hoàn tất vì kết nối bị reset; không phải lỗi launcher. Chưa xác nhận trực quan desktop. Push commit bị auto-review chặn vì quyền chia sẻ lên remote chưa xác minh; chờ người dùng cho phép.

### 2026-09-13 — Fix retry UPSERT Supabase (ISSUE-052)

Đã thêm tối đa 3 lần thử ConnectionError/Timeout hoặc HTTP 429/500/502/503/504, chờ 2 rồi 5 giây; cùng payload và synced_at, giữ cột nguồn thất bại ngoài payload. HTTP khác hoặc hết retry trả lỗi thay vì thoát 0. Lỗi chứng chỉ không retry, TLS giữ nguyên. Hồi quy tái hiện trước fix; Python 12/12 pass sau fix, build/typecheck/lint exit 0. Task thật chạy 21:44:15–21:45:10 exit 0, stderr rỗng, không Telegram. Lượt thật không cần retry; nhánh retry được xác minh bằng mock. DB/RLS đã chạy nhưng 18 suite fail/218 test skipped do Supabase local ECONNREFUSED 127.0.0.1:54322, không đổi schema/quyền/policy. Push vẫn chờ cấp phép sau auto-review chặn trước đó.

- [x] Retry và lỗi HTTP UPSERT đã fix; 12/12 hồi quy và task thật exit 0.
- [ ] Chạy lại test:db khi Supabase local hoạt động.
## Hạ sàn cam kết điểm viếng thăm — BR-026 / DEC-091 (2026-09-18)

- [x] Màn cam kết đầu ngày hiển thị “Tối thiểu 5” và validation chấp nhận đúng 5
- [x] Database CHECK đổi thành `[5, 1000]`; `actual_visit_points` vẫn `[0, 1000]`
- [x] Unit và integration test biên đổi sang 4 bị từ chối, 5 được chấp nhận
- [x] Business analysis, database design, workflow, UI, API/data flow, testing strategy và decision log đã đồng bộ

## Nhân viên MISA (2026-09-22)

- [x] DEC-093: báo cáo kế toán hiển thị/đọc AMIS bằng Nguyễn Thị Như Quỳnh, giữ account SaleWork cũ và ID tích hợp.

- [x] DEC-092: schema snapshot lưu nhân viên và toàn bộ khách hàng Report 119 theo tháng; RPC thay nguyên tử sau khi cào đủ.
- [x] `fetch_report119.py`, `reports:sync` và monthly worker đã nối bước cào + ghi snapshot.
- [x] Migration đã chạy trên Supabase; lượt sync thật tháng 09/2026 exit 0, RPC ghi 11 nhân viên và 2.337 khách hàng.

- [x] Mục sidebar “Nhân viên MISA” và trang danh sách Report 119 theo tháng.
- [x] Service đọc thật 21 tên tháng 09/2026; typecheck, lint, build đạt.
- [ ] Tự động làm mới token CRM cho môi trường triển khai; hiện dùng phiên server-only trong `.env.local`.

- [x] Bấm nhân viên MISA mở khách hàng thuộc `QuantityAccountInChargeIDs`, phân trang 20 và hiển thị các trường trong ảnh.
- [x] API thật Ngô Thế San: 241 khách hàng, trang đầu 20 dòng, mã đầu BDI0005.

- [x] Danh sách khách hàng MISA hiển thị dạng bảng desktop, danh sách dòng trên mobile; không còn card chi tiết.
- [x] Bảng khách hàng dùng đúng 9 cột MISA đã chốt; API thật BDI0005 khớp tỉnh Bình Định, công nợ 154.797.600 và doanh số đơn hàng 669.313.850.

- [x] Bộ lọc 9 tiêu chí bằng checkbox trên danh sách khách hàng; request lọc và phân trang chạy tại CRM, có nút áp dụng/bỏ lọc. Unit 3/3, typecheck, lint và build đạt.
- [ ] Kiểm tra trực quan thao tác bộ lọc ở 375px và 1440px bằng tài khoản ADMIN.
- [x] Thu khung lọc desktop còn 240px; vùng tiêu chí cuộn dọc độc lập, nút thao tác luôn ngoài vùng cuộn.
- [x] Thay điều kiện cố định bằng menu toán tử theo kiểu chữ/số/ngày; các điều kiện không cần giá trị ẩn ô nhập. Unit 5/5, typecheck/lint/build đạt.

- [x] Trang Nhân viên MISA đã đổi sang bố cục theo ảnh mẫu: hero, thanh tháng/tìm kiếm/tổng số, danh sách hai cột với số KH và liên kết chi tiết.
- [x] Trang khách hàng nhân viên MISA đã đổi theo ảnh mẫu: tóm tắt, bảng 10 dòng/trang có số thứ tự, tìm kiếm CRM, xuất CSV trang hiện tại, phân trang số và bộ lọc bên phải.
- [x] Sales có mục **Khách hàng**, chỉ xem snapshot Report 119 khớp `profiles.amis_employee_name`; có RLS chống truy cập chéo (2026-09-23)
- [x] Trang Khách hàng dùng hết vùng desktop và hiển thị dạng card không cuộn ngang trên điện thoại (2026-09-23)
- [x] Gỡ phần Đối chiếu khỏi giao diện và route của nhân viên; giữ nguyên Đối chiếu Admin (2026-09-23)
- [x] Phân nhóm A/B/C/D theo doanh số đơn hàng trên danh sách khách hàng Admin, Sales, mobile và CSV (DEC-093)
- [x] Đổi màu số ngày chưa mua hàng theo mốc 15/16/30/31, dùng chung Admin và Sales (DEC-094)
- [x] Tối ưu CSS bảng khách hàng desktop/mobile: badge compact, cột cân đối, không lặp Chủ sở hữu (2026-09-23)
- [x] Kế hoạch khách hàng theo tháng tách snapshot: tần suất mặc định theo nhóm, cam kết Sales nhập, Admin xem (DEC-095)
- [x] Mobile Khách hàng theo mockup: group summary toàn danh sách, metric card hai cột, editor kế hoạch (2026-09-23)
- [x] Hiển thị số khách chưa cam kết, đã cam kết/tổng và tiến độ toàn tháng cho Admin/Sales (2026-09-23)
- [x] Chỉ Admin nhập/sửa kế hoạch; Sales chỉ xem, được khóa cả UI lẫn RLS (DEC-096)
- [x] Admin tải CSV mẫu toàn bộ khách của nhân viên/tháng, xem trước lỗi và nhập kế hoạch hàng loạt bằng một UPSERT (DEC-097)
- [x] Sales nhập kế hoạch khách của mình trực tiếp trong bảng hàng/cột, áp dụng theo khoảng dòng và lưu toàn bộ; RLS và Server Action chặn truy cập chéo (DEC-098)
- [x] CSV dùng MISA customer ID, kiểm tra trùng/số ngoài giới hạn/khách ngoài nhân viên; không nhận sales ID từ client
- [x] Unit liên quan 7/7, typecheck/lint/build sạch; full unit còn 1 lỗi nav có sẵn ngoài phạm vi (863/864)
- [ ] Smoke test nhập CSV thực tế bằng phiên Admin sau deploy; kiểm tra 375px và 1440px
- [x] Chi tiết nhân viên MISA ghép AMIS, chỉ tiêu tháng và SaleWork theo `profiles.amis_employee_name`; không ghép tên gần đúng (2026-09-28)
- [x] Danh sách nhân viên có nút Xem chi tiết cạnh số lượng KH; chỉ tải/mở dữ liệu hoạt động của nhân viên được chọn (2026-09-28)
- [x] Icon mắt mở trang hoạt động riêng của nhân viên; không bung dữ liệu trong trang danh sách (2026-09-28)
- [ ] Smoke test khối hoạt động của Ngô Thế San tại `/admin/misa-employees/59?month=2026-09` ở 375px và 1440px
- [x] ISSUE-055: worker Tổng kết tháng ưu tiên token AMIS mới; đã đồng bộ thật đủ AMIS và 10 tài khoản SaleWork cho 09/2026 (2026-10-01)
- [x] ISSUE-056: ảnh trong ngày từ chối snapshot SaleWork cũ khác ngày Việt Nam; không còn gắn số hôm qua lên ảnh hôm nay (2026-10-01)
- [x] ISSUE-057: AMIS lỗi không còn chặn SaleWork/CRM cuộc gọi trong `reports:sync` (2026-10-01)
- [x] ISSUE-058: SaleWork đổi `Abraham Khải Khánh Hoà` thành `Abraham Khải Miền Trung`; script chọn tên mới nhưng giữ khóa lịch sử, sync thật đủ 8 tài khoản (2026-10-01)
- [x] ISSUE-059: trang Admin Nhân viên MISA luôn có điều hướng tháng, kể cả khi tháng hiện tại chưa có dữ liệu; không cho đi tới tháng tương lai (2026-10-01)


## 2026-10-01 — Danh sách Nhân viên MISA

Theo yêu cầu người dùng, ẩn Trần Minh Hải và Võ Trí Tính tại `/admin/misa-employees` cho mọi tháng. Lọc phía server trước khi truyền danh sách vào component; tổng số, tìm kiếm và số thứ tự dùng danh sách đã lọc. Giữ nguyên dữ liệu và quyền. Không đổi DB/RLS hay bố cục.

Kiểm chứng: build, typecheck, lint exit 0; test điều hướng tháng 2/2 pass; kiểm tra trực tiếp helper loại đúng hai tên và giữ người khác exit 0. Chưa kiểm chứng giao diện bằng phiên Admin tại 375px.

Next Exact Steps: tải lại `/admin/misa-employees` bằng phiên Admin, xác nhận hai tên biến mất và tổng giảm từ 11 xuống 9 với dữ liệu trong ảnh.


## 2026-10-01 — Cảnh báo khách hàng (DEC-102)

Đã triển khai hai ô cảnh báo mua hàng >=30 ngày và chăm sóc >=30 ngày/ngày ghé thăm trống cho Admin/Sales; click mở danh sách phân trang, search/filter giữ nhóm cảnh báo. Không làm cảnh báo 40% theo chỉ đạo người dùng. Bộ đếm toàn tập theo nhân viên/tháng, badge và ngày ghé thăm có icon/chữ. Không đổi DB/RLS.

Kiểm chứng: 23/23 unit liên quan pass; build/typecheck/lint đạt trong phiên. UI headless fixture Admin/Sales 375px/1440px đã kiểm tra lại sau chỉnh một cột mobile, cả 4 trường hợp đạt: không tràn ngang, target ≥44px, focus ring và liên kết đúng. RLS đã thử nhưng bị chặn vì thiếu env local và Docker daemon chưa chạy; chưa E2E đăng nhập thật.

Next Exact Steps: tải lại danh sách khách hàng, bấm từng ô để xem danh sách; khi Supabase local sẵn sàng, cấu hình `.env.test.local` rồi chạy `npm run test:db -- tests/rls/misa-customer-alerts.rls.test.ts`. Chưa push/deploy.


## 2026-10-01 — Nút lọc nhóm khách hàng A/B/C/D

Theo yêu cầu người dùng, bốn ô nhóm doanh số trở thành liên kết xem danh sách, hiển thị cả mobile và desktop. Bấm nhóm mở trang 1, bỏ tìm kiếm/cảnh báo trước đó để danh sách khớp số đếm toàn tập; nhóm đang chọn có viền và nhãn, có nút xem tất cả. Tìm kiếm, bộ lọc, phân trang giữ `group`. Query server-side trước range dùng điều kiện chung với số đếm. Nhóm D bao gồm null/<=0, thống nhất helper phân loại có sẵn; không đổi ngưỡng A/B/C. Không đổi DB/RLS.

Kiểm chứng: build/lint/typecheck đạt; 32/32 unit liên quan pass; headless fixture Admin/Sales tại 375px/1440px đạt, các nhóm hiện, link đúng, target >=44px, không cuộn ngang. Chưa E2E phiên đăng nhập thật. Test RLS bổ sung nhóm D nhưng chưa chạy được do Docker/local test env chưa sẵn sàng như phiên trước.

Next Exact Steps: tải lại trang khách hàng, chọn nhóm A/B/C/D và dùng Xem tất cả; khi môi trường local sẵn sàng chạy `npm run test:db -- tests/rls/misa-customer-alerts.rls.test.ts`. Chưa push/deploy.


## 2026-10-01 — Hoàn tác doanh số tháng trước

Theo yêu cầu người dùng, hoàn tác toàn bộ commit `9e1cae8` bằng `6dcadc3`. Đã kiểm tra cây file sau revert khớp chính xác `16e831a` (git diff exit 0). Giữ cảnh báo khách hàng và nút nhóm A/B/C/D. Không chạy lại build/test vì khôi phục nguyên trạng bản đã kiểm thử; không ghi nhận kết quả mới.

Next Exact Steps: chờ người dùng hướng dẫn lại yêu cầu doanh số tháng trước, không tự triển khai tiếp. Chưa push.

## 2026-10-05 — AMIS report 44 theo tháng

- [x] Lưu report 44 theo `(period_month, customer_code)` và ghép vào khách hàng Sales.
- [x] Thêm bộ chọn `salesMonth`, giữ cảnh báo và bộ lọc A/B/C/D trên `origin/main`.
- [x] Thêm RLS chỉ cho Sales xem mã khách thuộc mình.
- [x] Thu gọn thẻ cảnh báo và A/B/C/D trên mobile; bỏ icon mũi tên trong nút.
- [x] Hiển thị kết quả cảnh báo/A–D trong popup cuộn độc lập thay vì đẩy danh sách xuống dưới.
- [x] Popup tải tối đa 100 khách/lần; bỏ header tên tài khoản/Đăng xuất khỏi layout Sales.
- [x] Bottom sheet mobile cao `92dvh`, nằm trên bottom nav và không còn lệch xuống khoảng 1/3 màn hình.
- [x] Giữ bố cục cảnh báo hai hàng và nhóm doanh số 2×2; thu các thẻ mobile còn khoảng 56px, desktop không đổi.
- [x] Thu thẻ mobile tới giới hạn vùng chạm 44px; icon/chữ thu nhỏ thêm, không đặt nút 15px vì không thể thao tác an toàn.
- [x] Xếp hai nút cảnh báo cạnh nhau trên cùng một hàng mobile.
- [x] Theo xác nhận trực tiếp của người dùng, đặt chiều cao thực tế hai nút cảnh báo mobile đúng 30px.
- [x] Nâng popup mobile sát mép trên viewport, chỉ chừa 8px.
- [x] Đưa popup vào body bằng portal và neo trên viewport để tránh animation của main và bottom nav che phủ.
- [x] Sắp nội dung popup theo ảnh tham chiếu: search riêng, tháng/xuất một hàng, thẻ khách gọn và details thông tin bổ sung.
- [x] Sửa icon lịch chồng chữ tháng; đặt nút tìm kiếm submit sang bên phải ô nhập.
- [x] Thiết kế lại danh sách ngoài popup riêng trên mobile theo ảnh; desktop giữ nguyên.
- [x] Bộ chọn report 44 mở đến tháng hiện tại dù chưa đồng bộ; lấy thêm dữ liệu tháng 9–10/2026.
- [x] Thu bốn nút A/B/C/D trên mobile về một hàng 4 cột.
- [x] Sửa breakpoint sm=375px gây kiểu desktop trên điện thoại; cảnh báo căn nhãn và số đếm ngay ngắn.
- [x] Hai cảnh báo mobile cùng chiều cao 44px với nút nhóm A/B/C/D theo yêu cầu cuối.
- [x] Đồng nhất toolbar mobile ngoài popup 44px và đổi nút Tìm sang pastel.
- [x] Bấm Chưa/Đã cam kết mở popup danh sách Sales, giữ trạng thái khi tìm/chọn tháng/phân trang.
- [x] Sửa allowedDevOrigins cho IP LAN 192.168.1.7; xác minh CSS/JS trả 200 và khởi động lại server.
- [x] Doanh số Report 44 theo khách hiển thị % tăng/giảm so với tháng liền trước; xử lý tháng trước bằng 0 và thiếu dữ liệu không sinh `NaN`/`Infinity` (2026-10-06)
## 2026-10-07 — Nhân viên Võ Thanh Nhâm

- [x] Xác minh Võ Thanh Nhâm có trên API AMIS Report 119 tháng 10/2026.
- [x] Chạy luồng đồng bộ tổng và ghi KPI AMIS cùng snapshot 12 nhân viên/2.693 khách hàng lên Supabase.
- [x] Giữ nguyên cơ chế lấy nhân viên động; không thêm danh sách hardcode hoặc số liệu giả cho nguồn SaleWork/CRM cuộc gọi chưa có ánh xạ.
- [x] Ánh xạ `Võ Thanh Nhâm → Abraham Nhâm Miền Trung` cho SaleWork ngày, tháng và ghép KPI AMIS (2026-10-07).
- [x] Đồng bộ thật: ngày 9 tài khoản; tháng 10/2026 có Nhâm 12 hội thoại/31 tin gửi/77 tin nhận.
- [x] Thêm migration fail-safe nối hồ sơ Sales Võ Thanh Nhâm với AMIS cùng tên; không đổi schema/RLS.
- [x] Áp câu SQL fail-safe production qua SQL Editor để nối hồ sơ Võ Thanh Nhâm; Supabase CLI hiện bị HTTP 403.
- [ ] Tải lại và xác nhận ảnh cuối ngày hiện tại có cả MISA lẫn SaleWork.

## 2026-10-07 — Thay nhân sự telesale Giao bằng Hải

- [x] Tập đồng bộ ngày/tháng dùng `Hải TeleSale`, không còn yêu cầu tài khoản Giao đã nghỉ.
- [x] Ghép `Hải TeleSale → Đặng Thanh Hải → VP-TLS-004` cho MISA, CRM và ảnh telesale.
- [x] Giữ snapshot lịch sử của Giao nguyên trạng, không nhập chung khóa với Hải.
- [x] Thêm unit test khóa mapping mới và việc mapping Giao không còn hiệu lực.
- [x] Chạy đồng bộ thật: SaleWork ghi đủ 9 tài khoản; CRM trả `VP-TLS-004 · Đặng Thanh Hải · 4/4 cuộc gọi`.
- [x] Đọc lại qua service: Hải có 5 hội thoại, 1 tin gửi, 1 tin nhận, 4 cuộc gọi đi, 3,23 phút; MISA tháng 10 ghép đúng tên.
- [ ] Tải lại preview production và xác nhận ảnh hiển thị đúng số vừa đồng bộ.
- [x] Bỏ giao diện Trung Thu khỏi ảnh SaleWork và chuyển toàn bộ sang nền/palette 20/10.
- [x] Render ảnh thật Hải TeleSale và Nguyễn Thị Như Quỳnh, sửa nhãn MISA chạm thanh tiêu đề.

## 2026-10-09 — Minh chứng chăm sóc (DEC-108)

- [x] Tạo schema phiếu/evidence, force RLS và generated types.
- [x] Sales chỉ gửi cho khách MISA thuộc mình; file giới hạn 1–5 ảnh, 10 MB/ảnh.
- [x] Cloudinary chỉ dùng server-side và delivery type authenticated.
- [x] Admin có trang duyệt/từ chối và lối vào sidebar.
- [x] Phiếu APPROVED loại khỏi count và danh sách cần chăm sóc trong 30 ngày.
- [x] Test chứng minh MISA sync không reset phiếu đã duyệt.
- [x] Targeted RLS 5/5, typecheck, lint và production build pass.
- [ ] Smoke thật trên Vercel: Sales upload → Admin duyệt → count giảm.
- [x] Header Admin có nút chuông và badge số phiếu chăm sóc đang chờ duyệt.
- [x] Form Sales dùng copy “Gửi ảnh đã chăm sóc” và hiển thị status box sau khi gửi thành công.
- [x] Admin xem thumbnail và phóng lớn ảnh trong lightbox; chuông header không còn nhãn chữ.
- [x] Hiển thị nhãn phiếu chăm sóc mới nhất ngay dưới tên khách, không thêm cột.
- [x] Chuông Admin mở danh sách phiếu pending mới nhất tại header; chọn mục đi tới đúng thẻ phê duyệt.
- [x] Nhãn approved trên card mobile rộng hết hàng, màu vàng và ngày ngắn một dòng.

## 2026-10-09 — Thu hồi phê duyệt (DEC-109)

- [x] Enum `REVOKED`, lý do/người/thời điểm thu hồi, RLS và trigger chuyển trạng thái.
- [x] Admin thấy phiếu đã duyệt phân trang và thu hồi với lý do bắt buộc.
- [x] Sales thấy nhãn/lý do thu hồi; phiếu không còn hiệu lực approved.
- [x] RLS test: Sales không thu hồi, Admin thu hồi một lần, không khôi phục phiếu đã thu hồi.
- [ ] Chạy hai migration trên production theo thứ tự và smoke trên Vercel.
## 2026-10-09 — Admin mobile (DEC-110)

- [x] Header Admin không chen tên với ba thao tác ở điện thoại.
- [x] Bottom nav Admin còn tối đa năm mục, Chỉ tiêu vẫn trực tiếp, các mục khác mở trong Thêm.
- [x] Typecheck, lint và production build pass.
- [ ] Smoke giao diện và thao tác ở 375px trên điện thoại thật sau deploy.
## 2026-10-09 — Preview Nguyễn Ngọc Triết

- [x] Trang Xem trước Admin có mục Sàn TMĐT · Pancake và nút riêng cho Nguyễn Ngọc Triết.
- [x] Ảnh dùng lại endpoint đã có, không đưa API key vào client.
- [x] E2E mobile-375 2/2 pass, không cuộn ngang.
- [ ] Smoke ảnh thật trên Vercel sau deploy.
## 2026-10-09 — Lịch Pancake trong ngày (DEC-111)

- [x] Workflow chạy 09:00 và 17:00 giờ Việt Nam, đều lấy ngày hiện tại.
- [x] Unit khóa cron và chọn ngày: 2/2 pass.
- [ ] Xác nhận GitHub Actions chạy lịch mới và số liệu ngày hiện tại xuất hiện trên Admin.

## 2026-10-09 — Dự phòng lịch Pancake (DEC-112, ISSUE-060)

- [x] Thêm lượt dự phòng 09:10 và 17:10, dùng cùng ngày hiện tại và UPSERT không cộng trùng.
- [x] Thêm cảnh báo Telegram khi workflow đã bắt đầu nhưng thất bại.
- [x] Unit khóa đủ bốn cron, chọn ngày và cảnh báo lỗi: 3/3 pass.
- [x] Typecheck, lint và production build 33 route exit 0.
- [ ] Commit/push lên `main`, sau đó quan sát ít nhất một khung lịch chính+dự phòng thực tế và kiểm tra `synced_at`.

## 2026-10-10 — Supabase Cron Pancake (DEC-113)

- [x] Deploy `pancake-sync` Edge Function và giữ `PANCAKE_API_KEY` trong Supabase Secrets.
- [x] Lưu URL/service credential trong Vault, không hardcode secret vào source hoặc migration.
- [x] Cài hai cron production 09:00/17:00 và xác nhận đều active.
- [x] Gọi thử qua `pg_net` + Vault trả HTTP 200; snapshot ngày 10/10 có 14 đơn.
- [x] Gỡ GitHub schedule, giữ `workflow_dispatch` chạy tay.
- [x] Unit liên quan 9/9, typecheck, lint và production build 33 route exit 0.
- [ ] Xoay Pancake API key vì CLI cũ đã in giá trị khi kiểm tra secret; cập nhật lại Supabase secret sau khi xoay.

## 2026-10-11 — Hạt Dẻ Ông Lý (DEC-114)

### 2026-10-12 — Sửa webhook n8n bị middleware chặn (ISSUE-061)

- [x] Allowlist chính xác `/api/n8n/hatde-snapshot`, không mở toàn bộ `/api/n8n/*`.
- [x] Giữ xác thực timing-safe bằng `x-gustino-token` và quyền ghi chỉ qua RPC service-role-only.
- [x] Targeted test 26/26, typecheck, lint và production build 36 route pass.
- [x] Commit `292a667` đã push lên `origin/main`; production trả lỗi token của đúng webhook thay vì `UNAUTHENTICATED`, xác nhận middleware mới đã deploy.
- [ ] Chạy một execution n8n thật; response phải là `200` với `created: true|false`, sau đó xác nhận `/admin/hatde` có mốc mới.

### 2026-10-12 — Chọn đúng snapshot Hạt Dẻ mới nhận (ISSUE-062)

- [x] SQL production xác nhận snapshot `11:08` có `created_at` mới hơn snapshot `22:33` nhưng UI chọn sai do sort theo `report_time`.
- [x] Đổi truy vấn snapshot mới nhất sang `created_at desc`; giữ nguyên filter ngày/giờ.
- [x] Thêm test hồi quy cho thứ tự truy vấn.
- [x] Targeted test 27/27, typecheck, lint và production build 36 route pass.
- [ ] Deploy và xác nhận dashboard hiển thị `11:08` hoặc lượt mới hơn.

- [x] Migration hai bảng, CHECK/unique/index, force RLS và RPC upsert quyền hẹp.
- [x] Webhook n8n timing-safe, validation, lọc 0/0, tổng server-side và phản hồi `created`.
- [x] Trang Admin, menu riêng, snapshot mới nhất, lọc ngày/giờ, responsive/loading/empty/error.
- [x] Typecheck, lint, production build 35 route và 24/24 test mới pass bằng mock, không chạm database thật.
- [x] Người dùng chạy migration cloud; `types/database.types.ts` đã regenerate và chứa hai bảng/RPC Hạt Dẻ.
- [ ] Chạy RLS test trên Supabase local sau khi migration tồn tại; smoke n8n và UI Admin.

## 2026-10-11 — Giữ chi nhánh Hạt Dẻ 0 đồng (DEC-115)

- [x] Ảnh PNG Hạt Dẻ dùng SVG `Path2D` cho toàn bộ icon động và font Noto Sans đóng gói; fixture thực tế không còn ô vuông.
- [x] Poster web và ảnh PNG hiển thị thanh tổng doanh thu cùng tổng giao dịch từ `HatdeSnapshotViewModel`.

- [x] Xác định RPC cũ và filter webhook là hai chỗ loại dòng 0/0; CHECK và Zod đã cho phép số 0.
- [x] Tạo migration tiến tới mới bằng `CREATE OR REPLACE FUNCTION`, không sửa migration cũ.
- [x] Giữ kiểm tra 1–6 chi nhánh, allowlist, chống trùng, số không âm và tổng khớp.
- [x] Thêm test validation, webhook, migration tĩnh, view model và UI cho `0 VND`/`0 giao dịch`.
- [x] Typecheck/lint exit 0; targeted test 26/26 pass với payload và UI đủ sáu chi nhánh.
- [ ] Người dùng tự chạy migration `20261011130000_allow_zero_hatde_branches.sql` trên Supabase.
- [x] Giữ dashboard `/admin/hatde`; thêm bảng thi đua poster riêng tại `/admin/hatde/board`, dùng số liệu động và vẫn hiển thị chi nhánh 0 đồng.
- [x] Dùng `public/images/nenhatde.png` làm nền thương hiệu cho poster và phủ sáu hàng số liệu động lên vùng giữa.
- [x] Thêm `GET /api/hatde/board/image` trả PNG 1080×1320 cho n8n, tự xác thực bằng API key riêng và không bị middleware Admin chặn.
- [ ] Áp migration `20261011140000_hatde_image_automation_read.sql` và đặt `HATDE_BOARD_IMAGE_API_KEY` trên Vercel trước khi smoke production.

## 2026-10-12 — Dashboard công tác phí

- [x] `/admin/travel-expenses` hiển thị dashboard theo tháng với số đã nhập/chưa nhập, tỷ lệ, tổng tiền và danh sách thiếu.
- [x] Thêm CTA **Công tác phí** mở `/admin/travel-expenses/entries` và giữ nguyên tháng đang xem.
- [x] Màn nhập liệu cũ được giữ nguyên tại route con; action revalidate cả hai trang.
- [x] Typecheck, lint, targeted unit 5/5 và production build 37 route pass.
- [ ] Kiểm tra trực quan dashboard và màn nhập ở 375px/1440px trên trình duyệt local.
<!-- 2026-10-21: Polymind SaleWork -->
Kiểm chứng production 21/10/2026: npm run salework:sync hoàn tất exit 0, lưu 11 tài khoản ngày; Polymind xác nhận HTTP 200 và ok=true cho co-le và co-thy. Gửi lại snapshot cùng ngày cũng thành công. Script scripts/polymind-resend.ts cho phép gửi lại data/salework-report.json trong ngày Việt Nam hiện tại bằng key từ .env.local; kiểm tra schema, không lấy lại dữ liệu nguồn, không log key. Lệnh: npx tsx scripts/polymind-resend.ts. Chưa kiểm chứng giao diện/DB Polymind từ phía BikeForce.
Kiểm chứng hoàn tất: 7/7 test HTTP giả lập, typecheck, lint toàn repo và production build đạt. BIKEFORCE_API_KEY chưa có trong .env.local nên chưa gửi request production.
Đồng bộ Polymind: sau khi sync ngày lưu Supabase và đóng trình duyệt, gửi riêng snapshot Cô Lê/co-le và Cô Thy/co-thy tới POST https://www.polymind.vn/api/integrations/bikeforce/salework. Dùng BIKEFORCE_API_KEY trong .env.local của máy chạy sync (cùng key phía Polymind), header x-api-key; không log key. Thiếu key thì log bỏ qua. Không gửi luồng MONTH_ONLY. Payload gồm person, date Việt Nam, snapshot conversations/sentMessages/receivedMessages/incomingCalls/outgoingCalls/missedCalls/callDurationSeconds/syncedAt UTC. Không có mã Telesale, không ghép AMIS/CRM. Gửi lại mỗi lượt theo person+date để thay snapshot; timeout 15s/request, tối đa 3 lần khi lỗi mạng/timeout/5xx, không retry 4xx. HTTP 200 phải có ok=true. Thử cả hai người trước khi báo lỗi; Supabase đã lưu vẫn giữ nguyên. Lượt sync ngày kế tiếp gửi lại, chưa có hàng đợi lưu lịch sử qua ngày.

Kiểm chứng ban đầu: 7/7 test tích hợp HTTP giả lập đạt. Chưa xác nhận production. Next Exact Steps: đặt BIKEFORCE_API_KEY thật vào .env.local bằng kênh bí mật, triển khai API Polymind, chạy npm run salework:sync và xác nhận hai log HTTP 200 cùng dữ liệu phía nhận. Không gửi key trong chat.
## 26/10/2026 — Tài chính Pancake theo sàn (DEC-117)

- [x] Xác minh `analytics/sale` bằng API key trên `pos.pages.fm`: HTTP 200, đủ Shopee/TikTok.
- [x] Thêm bảng force-RLS và RPC upsert chỉ cho service role execute; migration production do người dùng áp dụng.
- [x] Edge Function đồng bộ tài chính ngày UTC+7 và đã deploy production.
- [x] Trang Admin hiển thị doanh số, phí sàn, tiền sàn trả, tiền nạp quảng cáo và chi tiết từng sàn.
- [x] Unit 13/13, RLS 6/6, typecheck, lint và build 37/37 route pass.
- [ ] Xác nhận snapshot production sau lượt cron hoặc lượt gọi bù đầu tiên.
- [x] Ảnh 9:16 có khối Doanh số thành công, Tổng phí sàn, Tiền sàn trả và Tiền nạp quảng cáo; bỏ hai ô Ads cũ.
- [x] RPC ảnh trả financials; unit/RLS liên quan pass và fixture PNG 1080×1920 đã được kiểm tra trực quan.
- [ ] Áp migration `20261026100000_pancake_image_financials.sql` trên production trước khi kiểm tra ảnh mới.

## 26/10/2026 — Nền Halloween cho ba báo cáo (DEC-118)

- [x] Dùng ảnh mới nhất trong Downloads làm asset 9:16.
- [x] Áp nền cho Nguyễn Ngọc Triết, Hải TeleSale và Nguyễn Thị Kim Hương.
- [x] Giữ nền cũ cho các tài khoản khác; unit 12/12, typecheck, lint và build 37/37 route pass.
- [x] ISSUE-063: đồng bộ footer Halloween cho cả ba tài khoản, không còn lời chúc Phụ nữ Việt Nam 20/10; targeted unit 14/14, typecheck, lint và build 37/37 route pass.

## 27/10/2026 — Bố cục bảng thi đua Hạt Dẻ

- [x] Thêm header cột và căn thẳng dữ liệu bảy chi nhánh theo mẫu tham chiếu.
- [x] Thu gọn pill so sánh còn icon + phần trăm; đưa nhãn lên header.
- [x] Mở rộng thanh tổng toàn chiều ngang và giữ layout mobile không cuộn ngang.
- [x] Render fixture 1080×1450 và kiểm tra trực quan; targeted unit 5/5, typecheck, lint và production build 37/37 route pass.

### 2026-11-05 — Popup kết quả đồng bộ tồn kho
- Thay thông báo dưới nút bằng hộp thoại khi đồng bộ kết thúc, gồm kết quả thành công hoặc lỗi; đóng bằng nút Đóng hoặc Escape.
- Kiểm tra: ESLint file thay đổi và npm run typecheck hoàn tất thành công. Chưa chạy đồng bộ thật để kiểm tra giao diện.

## 2026-11-05 — Danh bạ khách hàng SaleWork Zalo
- [x] Đồng bộ đủ 1.244 liên hệ lên `customers` với nguồn `SALEWORK_ZALO` qua RPC giới hạn quyền.
- [x] Thêm trang Admin `/admin/salework/customers`: tổng số theo nhóm, tìm kiếm tên/số điện thoại và phân trang.
- [x] Đưa mục Khách SaleWork vào sidebar Admin; typecheck thành công.

## 2026-11-05 — Khung nội dung full width
- [x] Admin và Sales dùng hết chiều ngang khả dụng bên cạnh sidebar trên desktop.
- [x] Header Admin cùng chiều rộng với nội dung.
- [x] Giữ giới hạn riêng cho form/hộp thoại vốn cần chiều rộng dễ đọc.
- [x] Gỡ giới hạn max-width còn lại ở trang danh sách nhân viên Admin, chi tiết nhân viên, hoạt động nhân viên và khách hàng Sales.

## 2026-11-05 — Biểu đồ công tác phí
- [x] Thêm biểu đồ so sánh số tiền công tác phí theo từng nhân viên trong tháng được chọn.
- [x] Thể hiện nhân viên chưa nhập bằng nhãn trạng thái, kèm nhãn văn bản dễ đọc; không thêm dependency.
- [x] TypeScript kiểm tra thành công.
- [x] Cập nhật theo mẫu tham chiếu: biểu đồ donut cho tình trạng nhập và biểu đồ cột chi phí theo nhân viên; có bảng dữ liệu chi tiết.
- [x] Theo yêu cầu làm rõ: biểu đồ thể hiện số tiền công tác phí theo từng tháng; donut so sánh tháng đang chọn với phần còn lại trong năm, cột biểu diễn tổng tiền từng tháng.
- [x] Tooltip từng tháng hiển thị tháng/năm và số tiền khi rê chuột hoặc focus bàn phím.

## 2026-11-05 — Trang tài khoản Admin
- [x] Sắp xếp hồ sơ, chỉnh sửa, đổi mật khẩu và phiên hiện tại theo bố cục tham chiếu.
- [x] Giữ nguyên các hành động hồ sơ/mật khẩu; ghi rõ hệ thống chưa lưu lịch sử đăng nhập thiết bị/IP.
- [x] Đặt email và hành động đăng xuất trong dropdown tên tài khoản; bỏ nút đăng xuất khỏi header Admin dùng chung.
- [x] Typecheck thành công.
- [x] Tách điều hướng thành hồ sơ Admin cá nhân và danh sách phân trang tất cả tài khoản Admin/Sales.
- [x] Thêm thao tác vô hiệu hóa/mở lại có xác nhận; chặn tự vô hiệu hóa tài khoản đang đăng nhập.
- [x] Bấm vào dòng tài khoản mở popup xác nhận; bỏ nút thao tác riêng khỏi danh sách.

## 2026-11-05 — Đồng bộ khách SaleWork
- [x] Thêm nút chạy đồng bộ SaleWork Zalo trên trang khách hàng.
- [x] Chỉ Admin đang hoạt động được gọi; hiển thị loading/kết quả và làm mới dữ liệu khi hoàn tất.
- [x] Typecheck thành công.
- [x] Làm mới dashboard theo mẫu; bộ lọc nhóm/tháng hoạt động và bảng phân trang 8 dòng.
- [x] Bổ sung donut phân bổ nguồn, biểu đồ cột/đường theo các mốc cập nhật gần nhất và cột nguồn.
- [x] Thẻ số liệu mở popup danh sách nhóm tương ứng; popup có tìm kiếm, phân trang và API Admin-only.
- [x] Lỗi truy vấn biểu đồ phụ không còn làm hỏng bảng và phân trang danh bạ.

## 2026-11-05 — Dashboard Sàn TMĐT
- [x] Làm lại bố cục trang theo dashboard tham chiếu, giữ dữ liệu báo cáo Pancake hiện hữu.
- [x] Thêm biểu đồ doanh thu 7 ngày, tỷ trọng doanh thu Shopee/TikTok và số đơn thành công theo sàn.
- [x] Biểu đồ có tooltip; thiếu dữ liệu thì hiển thị trạng thái rỗng, không bịa số.
- [x] TypeScript kiểm tra thành công.
- [x] Cài `@icons-pack/react-simple-icons`; gắn logo TikTok/Shopee vào biểu đồ, tài chính và form tiền Ads.
- [x] Trục ngày biểu đồ doanh thu hiển thị ngày/tháng thay vì tên thứ.

## 2026-11-05 — Trạng thái đồng bộ trên Tổng quan
- [x] Hiển thị nguồn đã/chưa đồng bộ trong ngày theo `synced_at` và ngày Việt Nam.
- [x] Theo dõi MISA tồn kho/đơn hàng, AMIS, Pancake, SaleWork Zalo và số dư Ads Shopee/TikTok.
- [x] Nguồn định kỳ tháng được ghi lịch riêng, không tính là chưa đồng bộ hôm nay.
- [x] TypeScript kiểm tra thành công.
- [x] Đưa khối trạng thái đồng bộ lên đầu trang và bố trí phần cam kết/thực đạt ở dưới.
- [x] Thêm thẻ tổng trạng thái, nguồn cần kiểm tra, donut, nhóm hệ thống, danh sách và bộ lọc trạng thái.

## 2026-11-06 — Lịch sử tiền nạp Ads TikTok/Shopee
- [x] Đổi form tiền Ads thành khoản nạp thêm, giữ tổng lũy kế và ghi số trước/nạp/sau.
- [x] Lưu lịch sử mỗi lần nạp, hiển thị tối đa 20 dòng gần nhất mỗi sàn; tổng cũ được giữ làm mốc mở đầu.
- [ ] Áp migration supabase/migrations/20261106120000_marketplace_ad_top_up_history.sql lên Supabase production trước khi dùng form mới.
## 06/11/2026 — Chuẩn hóa định danh khách hàng/sản phẩm (DEC-122)

- [x] Thêm migration liên kết khách SaleWork/Zalo → MISA chỉ khi số chuẩn hóa khớp; lưu audit và giữ nguyên source ID/FK.
- [x] Thêm mapping alias sản phẩm ngoài MISA → biến thể MISA cùng màu/size.
- [x] Thêm trang Admin `/admin/master-data`, RPC qua session Admin và điều hướng.
- [x] Typecheck: `npm.cmd run typecheck` exit 0.
- [ ] Áp migration `20261106130000_master_data_identity_links.sql` lên Supabase trước khi mở trang; sau đó kiểm tra dữ liệu thật.

## 06/11/2026 — Rà soát toàn bộ khách chưa khớp (DEC-123)
- [x] Thêm danh sách phân trang cho toàn bộ khách SaleWork/Zalo chưa liên kết và chưa có exact MISA match đủ điều kiện.
- [x] Hiển thị gợi ý theo 7 số cuối/tên để đối chiếu thủ công; giữ nguyên xác nhận exact-phone trong RPC ghi.
- [ ] Áp migration `20261106140000_customer_identity_review_candidates.sql` lên Supabase rồi tải lại `/admin/master-data`.

## 2026-11-16 ? T?nh tr?ng ??ng b? Pancake

- [x] B? d?ng ?Pancake ? T?i ch?nh s?n? c?ng truy v?n tr?ng th?i kh?i T?ng quan theo y?u c?u ng??i d?ng.
- [x] Typecheck exit 0; unit tr?ng th?i ??ng b? 3/3 pass.

## 2026-11-16 ? Bi?u ?? S?n TM?T

- [x] B? bi?u ?? t? tr?ng doanh thu v? bi?u ?? ??n h?ng theo ngu?n theo y?u c?u ng??i d?ng.
- [x] Bi?u ?? doanh thu theo ng?y d?ng m?t h?ng ri?ng.

## 2026-11-16 ? Kh?o s?t ??ng b? ch?m s?c SaleWork

- [x] Ki?m tra tr?c ti?p API t?i kho?n, h?i tho?i v? l?ch s? tin nh?n ri?ng b?ng phi?n SaleWork hi?n c?; l?ch s? tr? HTTP 200 v?i 30 timestamp h?p l?.
- [ ] X?c minh chi?u g?i/nh?n, ??ng b? ph?n trang v? gh?p ??ng sale/kh?ch v?o care_logs.
- [ ] N?i d? li?u ch?m s?c v? ??i so?t ch? s? ??t ?t nh?t 95%.

## 2026-11-16 — Worker chăm sóc SaleWork (DEC-124 / ISSUE-055)

- [x] Đọc API hội thoại/tin nhắn hiện có, xác minh uidFrom=0 là phía tài khoản gửi.
- [x] Phân trang có chặn cursor lặp; ngày Việt Nam; mã tin chống trùng; không lưu nội dung chat/token.
- [x] RPC ghi hẹp, kiểm tra định danh và profile; canonical link theo DEC-122; không cấp quyền bảng cho service role.
- [x] Ngày chăm sóc hiệu lực dùng chung trong filter/count/UI và giữ ngày MISA gốc.
- [x] Unit liên quan 60/60, RLS/integration 13/13, E2E 3/3, build và typecheck pass; lint riêng file thay đổi.
- [x] Dry-run worker thật: 2 hội thoại / 8 tin / 3 sự kiện gửi đi.
- [x] Dry-run production chỉ đúng một migration mới; không áp thay đổi cũ.
- [ ] Xác nhận và áp migration production (automatic approval review đã từ chối lần triển khai chưa được xác nhận rõ).
- [ ] Generate types --linked sau rollout; backfill/đối soát định danh và mức khớp từ 95%.
- [ ] Push web sau migration và bật lịch khi đủ điều kiện; hiện chưa bật.

## 2026-11-16 — Push code chăm sóc có chốt tương thích

- [x] Mặc định dùng schema cũ khi chưa bật SALEWORK_CARE_SYNC_ENABLED; không làm trang khách phụ thuộc migration chưa áp.
- [x] Thêm hai regression test cho nhánh chưa bật; unit liên quan 62/62, RLS 13/13 và typecheck/lint file thay đổi pass.
- [ ] Migration, backfill và bật chăm sóc production vẫn chờ xác nhận riêng.

- [x] Build bản có chốt tương thích: `npm run build -- --webpack` exit 0.

- [ ] Push origin/main: đã thử thực tế, đang chặn bởi GitHub credential; remote vẫn edcd638.

## 2026-12-05 — Khôi phục khối MISA trên ảnh Tô Kim Sang (ISSUE-066 / DEC-130)

- [x] Xác định ảnh 05/12 thiếu khối vì không có dòng `amis_employee_metrics` tháng 12; log harvester đã đọc 8 dòng công nợ nhưng lỗi tuổi nợ 0 cột trước khi `push_amis.py` chạy.
- [x] Cô lập lỗi tuổi nợ và đưa bước đẩy số nhân viên lên trước Dashboard Report 26; không thay số liệu, schema hoặc quyền.
- [x] Unit hồi quy 2/2, typecheck, ESLint file sửa và build production pass.
- [x] Lượt lịch 20:51–20:53 ghi AMIS kỳ 12/2026 thành công, có Tô Kim Sang; tác vụ exit 0.
- [ ] Xuất lại ảnh 05/12 và kiểm tra trực quan khối MISA trên ảnh production.
- [ ] Xử lý riêng parser/selector báo cáo tuổi nợ khi có DOM nguồn chính xác.

## 2026-12-06 — POST ảnh bảng thi đua Hạt Dẻ 10 chi nhánh (ISSUE-067 / DEC-131)

- [x] Tách mapping 10 `branch_code` n8n khỏi danh mục snapshot DB; GET cũ vẫn hoạt động.
- [x] POST validate đủ/không trùng 10 mã, không đọc/ghi DB, giữ tổng và tỷ lệ n8n, trả PNG.
- [x] Canvas 1080×1810 cho 10 hàng; đã xem ảnh local đủ hàng, khung tổng, huy chương và màu tăng/giảm/không đổi.
- [x] 19/19 test liên quan, typecheck, ESLint file sửa và production build pass; HTTP local trả 200 PNG.
- [ ] Push GitHub: Git Credential Manager chưa có phiên xác thực cho remote này.
- [x] n8n thực tế đã trả ảnh 10 chi nhánh/tổng 905.000 VND/17 giao dịch; POST production sau deploy `8abf146` trả 200 PNG và tổng đúng.

## 2026-12-09 — ISSUE-070 — Trang trắng khi mở

- [x] Tái hiện màn hình trắng trên Playwright trước sửa, xác định `animate-rise-in` có opacity 0.
- [x] Bỏ opacity khỏi animation; kiểm tra trang đăng nhập 375px/1440px hiện ngay sau tải.
- [ ] Chạy E2E hồi quy chính thức trên ba project sau khi môi trường E2E sẵn sàng.
# 2026-12-11 — ISSUE-071: đồng bộ AMIS/CRM

- [x] Xác định hai lỗi độc lập từ log: khảo sát MISA chặn click; CRM JWT hết hạn.
- [x] Sửa thao tác khảo sát và kiểm tra hạn JWT; test Chromium/JWT 3/3, typecheck, ESLint file sửa pass.
- [x] Làm mới CRM/ACT token từ Chrome profile chung; lượt lịch 19:11–19:12 ghi AMIS 15 dòng, SaleWork 13 tài khoản, CRM 2 nhân viên, `exit=0`.
- [ ] Build production; lượt hiện tại thất bại vì không tải được Google Inter.

## 2026-12-16 — ISSUE-073: POST ảnh Hạt Dẻ đổi Vinhomes Q9

- [x] Xác định 400 do enum POST còn `405_pham_van_dong`; payload một dòng cũng thiếu tám mã.
- [x] Đổi danh mục và tên trên ảnh sang `vinhomes_q9` / `Vinhomes Q9`; giữ GET và dữ liệu snapshot lịch sử.
- [x] JSON 400 chỉ rõ `details[].path`; thêm path `body` khi JSON không parse được.
- [x] Test POST đủ chín mã với revenue/transactions bằng 0, tỷ lệ âm; 17/17 test liên quan và typecheck pass.
- [x] Render và xem PNG thật 1080×1690 đủ chín hàng.
- [x] HTTP local POST đủ chín mã trả 200 PNG 1080×1690; body một mã trả 400 với danh sách mã thiếu.
- [ ] Build production: môi trường hiện không tải được Google Inter; chạy lại khi có kết nối.
- [ ] Smoke production với key n8n sau khi deploy bản sửa.
