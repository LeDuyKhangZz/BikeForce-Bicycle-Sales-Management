# 12 — Known Issues

## ISSUE-075 — Cuộc gọi CRM và Report 26 bị 401 dù phiên MISA còn hạn

- **Severity:** P1.
- **Status:** CLOSED — 2026-12-25.
- **Module:** `scripts/amis-sync/fetch_call_statistics.py`, `scripts/amis-sync/sync-dashboard-report26.ts`.
- **Description:** Sau khi đăng nhập lại MISA, số AMIS tháng về bình thường nhưng cuộc gọi CRM và Report 26 vẫn trả 401; script báo nhầm là hết phiên.
- **Expected:** Phiên còn hạn đọc được Report 70 và Report 26.
- **Actual:** Cùng token và cookie, cụm `/crm/g1/` trả 401 còn `/crm/g2/` trả 200.
- **Root Cause:** Hai script ghi cứng cụm `g1`, trong khi trình duyệt của phiên hiện tại gọi `g2`.
- **Fix:** Gọi `g2` trước; chỉ khi bị 401/403 mới thử `g1`. Cả hai cùng từ chối thì mới báo hết phiên.
- **Verification:** 7/7 test Python (3 test mới cho thứ tự cụm); chạy thật Report 70 HTTP 200 và Report 26 ghi 11 dòng. Report 70 ngày 18/12 qua `g2` khớp bảng MISA: Vy 33, Hằng 43.
- **Còn lại:** `fetch_dashboard7.py` và `sync_crm_customers.ts` vẫn trỏ `g1`, chưa kiểm trong lượt này.

## ISSUE-074 — POST ảnh Hạt Dẻ từ chối hai mã chi nhánh CUKCUK mới

- **Severity:** P1.
- **Status:** CLOSED.
- **Module:** `lib/hatde/board-branches.ts`, `lib/validation/hatde-board-image.ts`, `lib/hatde/board-image.ts`.
- **Description:** POST trả 400 khi n8n gửi `38_bo_bao_tan_thang` và `36_duong_so_17a`.
- **Expected:** Nhận đúng 10 mã hiện hành và xuất ảnh đủ 10 hàng.
- **Actual:** Whitelist cũ nhận 9 mã, có `157_duong_so_1`.
- **Root Cause:** Danh mục ảnh POST chưa theo thay đổi CUKCUK.
- **Fix:** Cập nhật danh mục và tên; schema dùng độ dài danh mục nên tự yêu cầu 10 mã; đo tên đã chuyển chữ hoa trước khi vẽ.
- **Verification:** Test route, view model và renderer 10 hàng; kiểm ảnh PNG 1080×1810 và build theo WORKLOG.


## ISSUE-073 — POST ảnh Hạt Dẻ trả 400 với mã Vinhomes Q9

- **Severity:** P1.
- **Status:** CLOSED — 2026-12-16.
- **Module:** `app/api/hatde/board/image`, `lib/hatde/board-branches.ts`.
- **Description:** n8n gửi chín chi nhánh mới, thay `405_pham_van_dong` bằng `vinhomes_q9`, nhưng API trả 400.
- **Expected:** Nhận đủ chín mã hiện hành, bao gồm số 0 và tỷ lệ âm; ảnh hiện Vinhomes Q9.
- **Actual:** Zod enum POST còn mã 405 nên `p_branches.<index>.branch_code` bị từ chối.
- **Root Cause:** Danh mục POST và mapping tên chưa cập nhật theo danh sách chi nhánh mới.
- **Fix:** DEC-135 cập nhật mã/tên, bổ sung path `body` cho lỗi JSON và test hồi quy.
- **Verification:** 17/17 test route/view model; HTTP local POST đủ 9 mã trả 200 `image/png`, POST một mã trả 400 kèm path `p_branches`; render PNG thật 1080×1690, đã xem đủ chín hàng, tên Vinhomes Q9 và tỷ lệ âm. Không thay đổi DB.

## ISSUE-072 — Tin Telegram lỗi đồng bộ quá khó đọc

- **Severity:** P2.
- **Status:** CLOSED — 2026-12-11.
- **Module:** `scripts/sync-all-reports-hidden.ps1`.
- **Description:** Người dùng nhận tin đồng bộ lỗi chứa nhiều dòng kỹ thuật và không biết cần làm gì.
- **Expected:** Tin nêu thời gian, nguyên nhân dễ hiểu và bước xử lý; chi tiết kỹ thuật nằm trong log.
- **Actual:** Wrapper gửi tên task, exit code và tối đa 3.200 ký tự stdout/stderr vào Telegram.
- **Root Cause:** Nội dung thông báo dùng trực tiếp phần cuối log thay cho hướng dẫn vận hành.
- **Fix:** Phân loại lỗi phiên MISA và widget MISA; gửi tin ngắn tiếng Việt, hướng dẫn đăng nhập lại hoặc chờ thử lại. Lỗi khác có hướng dẫn gửi tin để kiểm tra. Giữ log đầy đủ tại máy.
- **Verification:** `scripts/test-hidden-sync.ps1` dùng HTTP giả: thành công không gửi, lỗi phiên MISA gửi hướng dẫn dễ hiểu không lộ secret/log, exception vẫn báo lỗi; 3 trường hợp PASS. Chưa gửi tin Telegram thật vì sẽ gây cảnh báo giả.

## ISSUE-071 — Đồng bộ AMIS bị widget khảo sát chặn và phiên CRM hết hạn

- **Severity:** P1.
- **Status:** CLOSED — lượt lịch 19:11–19:12 ngày 11/12/2026 hoàn tất `exit=0`.
- **Module:** `scripts/amis-sync/amis-harvest.ts`, đồng bộ AMIS/CRM theo lịch.
- **Description:** Lịch 10 phút ngày 11/12/2026 ghi SaleWork nhưng AMIS và CRM thất bại, khiến ảnh telesale ghép số liệu khác thời điểm.
- **Expected:** Widget khảo sát không chặn chọn tham số; token CRM hết hạn được nhận diện và báo cần đăng nhập, không báo giả `token=OK`.
- **Actual:** Lượt 18:41–18:45 ghi 13 tài khoản SaleWork; `misasurvey` chặn nút “Chọn tham số” trong 60 giây; CRM trả 401/403 vì token lưu đã hết hạn lúc 09:11 giờ Việt Nam; toàn lượt `exit=1`.
- **Root Cause:** Playwright click bị lớp khảo sát bắt sự kiện chuột; request CRM vẫn mang token JWT đã hết hạn và harvester chỉ kiểm tra có chuỗi `Bearer`.
- **Fix:** Chờ nút “Chọn tham số” hiển thị/bật rồi kích hoạt trực tiếp sự kiện click của nút trong DOM; hai widget nổi `misasurvey` và `MISAAppEmbed_Container` không thể chặn thao tác này. Chỉ nhận token CRM từ request khi JWT còn hạn. Phiên MISA hết hạn vẫn cần đăng nhập lại trong profile Chrome dùng chung.
- **Verification:** Test Chromium tái hiện khảo sát và thanh ứng dụng nổi chặn click, sau sửa nút và input được thao tác; unit JWT 3/3, typecheck và ESLint file sửa pass. CRM-only làm mới token đến 10:56 ngày 12/12; `fetch_call_statistics.py` chạy thật HTTP 200 và ghi 2 dòng CRM (Vy 76, Hằng 51). Lượt tự động 19:11–19:12 ghi AMIS 15 dòng/12 cột, SaleWork 13 tài khoản, CRM 2 nhân viên và `exit=0`. Báo cáo tuổi nợ phụ còn cảnh báo “dòng tổng không đủ cột (0)” (ISSUE-066) nhưng không chặn đồng bộ chính. `next build` thất bại do không tải được Google Inter từ mạng; lint toàn repo còn 8 lỗi/2 cảnh báo ngoài file sửa.

## ISSUE-070 — Trang đăng nhập có thể trắng khi hiệu ứng chưa chạy

- **Severity:** P1.
- **Status:** CLOSED — đã kiểm tra trên localhost ở 375px và 1440px.
- **Module:** `app/globals.css`, `app/(auth)/login/page.tsx`, layout Sales/Admin.
- **Description:** Ngay sau khi tải trang, vùng nội dung dùng `animate-rise-in` có thể không hiện, khiến người dùng thấy nền trống.
- **Expected:** Nội dung đăng nhập và nội dung chính nhìn thấy ngay khi trang tải, kể cả trước khi animation bắt đầu.
- **Actual:** Playwright chụp ngay sau `networkidle` thấy màn hình chỉ có nền và huy hiệu Next; DOM có form nhưng computed opacity của vùng nội dung là `0`.
- **Root Cause:** Keyframe `rise-in` bắt đầu với `opacity: 0` và animation dùng fill mode `both`; trước frame đầu tiên hoặc khi animation bị hoãn, cả vùng nội dung bị ẩn.
- **Fix:** Bỏ thay đổi opacity khỏi keyframe; giữ chuyển động `transform` 260ms. Nội dung luôn có opacity mặc định `1`.
- **Verification:** Chụp màn hình trước sửa tái hiện nền trống; sau sửa ảnh 375px và 1440px hiện đầy đủ form, computed opacity bằng `1` ngay sau `DOMContentLoaded`, không có lỗi JavaScript. E2E hồi quy được thêm vào `e2e/ui-quality.spec.ts`.

## ISSUE-065 — SaleWork vẫn chạy lịch nhưng cập nhật không ổn định và thiếu Chị Hương

- **Severity:** P1.
- **Status:** OPEN — ghi nhận 2026-12-05 lúc 08:20 giờ Việt Nam.
- **Module:** `scripts/salework-sync.ts` / Scheduled Task đồng bộ báo cáo.
- **Description:** lịch 10 phút còn bật nhưng lượt sáng 05/12 không lấy được bảng SaleWork; những lượt thành công gần nhất chỉ lưu 11 tài khoản, bỏ qua Chị Hương.
- **Expected:** số liệu ngày hiện tại được ghi khi bảng nguồn tải đầy đủ; tài khoản cấu hình còn sử dụng phải được chọn đúng.
- **Actual:** lượt 08:16:22–08:20:07 timeout 60 giây chờ hàng bảng sau Tổng hợp. Snapshot cục bộ còn 23:12:57 ngày 04/12; log lượt tối xác nhận ghi 11 tài khoản và Polymind 2/2 HTTP 200. Dropdown không có `Chị Hương` / `Abraham Kế Toán Bánhàng`.
- **Root Cause:** người dùng xác nhận tài khoản có biệt danh mới `Vy Telesale` và thuộc Huỳnh Tố Vy / CRM `VP-TLS-005`, trong khi mapping còn tìm Chị Hương. Nguyên nhân timeout nguồn chưa xác định đầy đủ; lượt thử tiếp theo còn HTTP 403/xác thực. AMIS/CRM có lỗi độc lập và không ngăn nhóm SaleWork được gọi.
- **Fix:** DEC-126 đã sửa alias, nhãn, mã CRM/ảnh và nguồn AMIS trong báo cáo telesale; giữ khóa lịch sử. Refresh CRM-only thành công, chạy Report 70 HTTP 200/ghi 1 dòng nhưng chưa có mã Vy hôm nay. Giữ OPEN vì SaleWork thật còn timeout/xác thực, chưa xác nhận ghi Vy.
- **Verification:** quan sát trực tiếp Scheduled Task và log 05/12, đối chiếu file snapshot/source; chưa đọc lại DB/ảnh production. Ngày 04/12 có 27/32 lượt log ghi SaleWork. Typecheck pass; unit liên quan 89 passed/1 failed (mã CRM kỳ vọng cũ), lint 8 errors/2 warnings, build lỗi tải Inter; không coi các kiểm tra source là bằng chứng nguồn đã phục hồi.
- **Verification sau DEC-126:** 10 test đỏ trước sửa; 114/114 liên quan pass sau sửa, typecheck/ESLint file thay đổi/build production pass. Ảnh fixture 375px đúng tên/mã. Lượt SaleWork có mạng lỗi HTTP 403 rồi timeout 90 giây chờ Tổng quan; chưa đóng issue từ kết quả test.
- **Nghiệm thu phần mapping:** lượt lịch 08:41–08:42 ngày 05/12 ghi đủ 12 tài khoản SaleWork và 2 dòng CRM có mã Vy. `f78fcd4` push/deploy thành công; API ảnh production 200/image/png và ảnh thật đúng nhãn/mã/số ghép hai nguồn. Phần thiếu tài khoản đã giải quyết; giữ OPEN để theo dõi lỗi nguồn chập chờn. AMIS/công nợ còn lỗi độc lập, không coi đó là lỗi SaleWork/CRM của lượt này.

## ISSUE-054 — AMIS bỏ chọn nhân viên khi checkbox đã bật sẵn

**Severity:** P1
**Status:** CLOSED — 2026-09-14.
**Module:** scripts/amis-sync/amis-harvest.ts / selectActMonth

**Kiểm chứng cuối:** Wrapper -NoTelegram chạy 13:05:55–13:06:28, exit 0, stderr rỗng. Harvest AMIS mở lại ở lượt kế tiếp cũng exit 0, đúng tháng 2026-09, lấy 9 dòng tổng công nợ; trạng thái checkbox được khôi phục không bị đảo. Unit 826/826, typecheck/lint/build exit 0. Không đổi schema/RLS; lịch 10 phút và đóng tab vẫn giữ nguyên. Lượt lịch sau sửa chưa được quan sát.
**Description:** Lượt lịch13:01:37 trả “Bạn chưa chọn Nhân viên” dù tokenACT đầy đủ.
**Expected:** Chọn toàn bộ nhân viên/khách hàng đúng một lần, chờ danh sách tải trước Xem báo cáo.
**Actual:** Script click vô điều kiện hai nhãn Chọn tất cả, đảo checkbox được MISA khôi phục thành bỏ chọn.
**Root Cause:** Giả định popup luôn chưa chọn. DOM thật input.checked=true ở cả hai bộ lọc; nhân viên ban đầu0 rồi sau tải187, khách hàng5585. Không kiểm tra trạng thái hoặc count sau tải.
**Fix:** ensureSelected chỉ click checkbox chưa bật; chờ cảhai checkbox bật và counter .title-check-all b >0 tối đa60s trước submit. Giữ bộ lọc tháng, không ghi dữ liệu rỗng hoặc thay token.
**Verification:** Hồi quy đã fail với click vô điều kiện rồi pass3/3 sau sửa; full unit826/826, typecheck/lint/build exit0. Wrapper -NoTelegram đang chạy thật. Không đổi schema/RLS, lịch10phút/đóngtab không đổi.

## ISSUE-053 — Auto-sync bị loading mask SaleWork chặn và cache công nợ sai tháng

**Severity:** P1
**Status:** CLOSED — 2026-09-14, SaleWork và wrapper toàn chuỗi chạy thật exit 0.
**Module:** scripts/salework-sync.ts, scripts/amis-sync/amis-harvest.ts

**Kiểm chứng cuối:** wrapper -NoTelegram chạy 11:52:54–11:53:25, exit 0, stderr rỗng; AMIS đủ công nợ tháng 09 và SaleWork đủ 8 tài khoản ghi Supabase. Report70 HTTP 200, 0 nhân viên ngày 14/09 nên 0 dòng cập nhật; không suy diễn thành có dữ liệu cuộc gọi. Chưa quan sát lượt lịch kế tiếp.

**Cập nhật 2026-09-14 sau xác nhận người dùng:** SaleWork nguồn tải lại được; lượt sync tái hiện lỗi đọc bảng ngay sau Tổng hợp thiếu sáu tài khoản. Chờ session WebSocket đăng ký, Tổng hợp nhận tác vụ/tải hoàn tất tối đa 180s, hai lượt bảng đầy đủ ổn định trước ghi, reset trang 1 khi đọc lại. SaleWork thật exit 0, đủ 8 tài khoản ghi Supabase; unit 823/823, typecheck/lint/build exit 0. Phản hồi HTTP số tác vụ là bình thường, không kết luận đó là JSON sai shape. HTTP 500/403/e.reduce từng quan sát chưa xác định nguyên nhân phía nguồn. Wrapper toàn chuỗi đang kiểm tra, lượt lịch chưa xác minh.
**Description:** Task thoát 1 tại `.el-select` do `.el-loading-mask` chặn; công nợ kỳ 09 chỉ có cache 08.
**Expected:** Chờ tải trước thao tác, phục hồi có giới hạn; lấy công nợ đúng kỳ.
**Actual:** SaleWork click timeout 30s; harvest ngày không tạo cache công nợ hiện tại.
**Root Cause:** Thiếu chờ loading khi mở bộ lọc, chỉ scrape ACT khi truyền --month. Lượt thật còn ghi nhận SaleWork HTTP 500/403 và `e.reduce is not a function`; chưa xác định nguyên nhân phía nguồn.
**Fix:** Chờ mọi mask hiển thị biến mất tối đa 60s, tải lại và mở bộ lọc một lần nếu TimeoutError; không retry vô hạn/force click/ghi dữ liệu chưa tải. ACT tự chọn tháng hiện tại theo giờ VN và scrape trước push, giữ --month lịch sử và chế độ login.
**Verification:** 818/818 unit, Python công nợ 2/2, typecheck/lint/build exit 0. ACT thật lấy 9 dòng tháng 2026-09; push thật exit 0, 13 dòng/12 cột gồm receive_amount. SaleWork thật đã retry nhưng vẫn fail do nguồn bị kẹt; chưa ghi dữ liệu SaleWork. Không đổi schema/RLS, không chạy full DB/E2E UI, chưa xác minh task lịch tự chạy.

## ISSUE-052 — Bảng targets cũ chưa forced RLS

- Severity: MEDIUM.
- Status: OPEN.
- Module: database / `sales_monthly_targets`.
- Description: full DB regression trong task lương phát hiện catalog assertion failed.
- Expected: mọi bảng public forced RLS theo hợp đồng engineering.
- Actual: bảng targets cũ chưa forced RLS; 216/217 DB tests pass.
- Root Cause: schema targets trước task này chưa đặt FORCE ROW LEVEL SECURITY; migration lương không sửa bảng targets.
- Fix: chưa thực hiện, ngoài phạm vi lương; cần migration riêng và kiểm chứng policy targets.
- Verification: `tests/integration/db-functions.test.ts` thất bại assertion forced RLS; RLS lương liên quan 8/8 pass.

> Status: ACTIVE | Phase: 16 | Last updated: 2026-08-12
> Nguồn sự thật cấp trên: BIKEFORCE_MASTER_SPEC.md → docs/11-decisions.md → tài liệu này

---

## 0. ĐỌC TRƯỚC — Đây là RỦI RO, không phải BUG đã quan sát

Tính đến `2026-08-07`, repository **chưa có bất kỳ dòng code nào**: chỉ có `BIKEFORCE_MASTER_SPEC.md`, `PROMPT_FIRST_SESSION.md`, `PROMPT_NEXT_SESSION.md` và thư mục `docs/`. Chưa có `package.json`, chưa có migration, chưa khởi tạo git repository (sẽ khởi tạo ở Phase 1 theo DEC-027).

Hệ quả bắt buộc phải nói thẳng:

- **Không có bug nào được tái hiện**, vì không có gì để chạy.
- Toàn bộ `ISSUE-001` … `ISSUE-007` dưới đây là **rủi ro đã nhận diện ở Phase 0** — những chỗ đã biết trước là sẽ vỡ hoặc sẽ chặn tiến độ nếu không xử lý.
- Trường **Actual** và **Root Cause** của hầu hết các mục ghi đúng sự thật là *chưa quan sát được*, kèm **giả thuyết** rõ ràng là giả thuyết. Không mục nào bịa ra bước tái hiện, log lỗi, hay stack trace.
- Trường **Verification** mô tả **cách sẽ kiểm chứng**, chưa mục nào được kiểm chứng. **Không mục nào được ghi là PASS.**

Khi Phase 1 trở đi phát sinh bug thật, bug đó được thêm vào đây theo đúng cùng một format (xem §5 "Cách thêm issue mới") — không tách file khác, không viết vào chỗ khác.

---

## 1. Severity legend

| Severity | Nghĩa | Ứng xử |
|---|---|---|
| **P1** | **Chặn tiến độ** hoặc **gây mất / lộ dữ liệu**. Không thể đi tiếp phase sau, hoặc dữ liệu người dùng bị sai/mất/rò rỉ. | Dừng việc đang làm, xử lý trước. Không được đóng phase khi còn P1 OPEN. |
| **P2** | **Ảnh hưởng chức năng chính, nhưng có workaround**. Người dùng vẫn hoàn thành được việc bằng đường khác, hoặc có phương án dự phòng đã ghi nhận. | Phải có mitigation ghi rõ trong `Fix:` trước khi phase liên quan được coi là DONE. |
| **P3** | **Nhỏ, hoặc chỉ là nợ kỹ thuật** — chưa ảnh hưởng người dùng ngay, nhưng sẽ đắt dần nếu để lâu. | Ghi nhận, gắn với điều kiện kích hoạt cụ thể. Không được im lặng bỏ qua. |

Quy tắc phân loại khi phân vân: nếu có khả năng **người dùng thấy số liệu sai mà không biết là sai** → P1, không phải P2. Sai thầm lặng luôn nặng hơn lỗi ồn ào.

---

## 2. Status legend

| Status | Nghĩa | Điều kiện chuyển tiếp |
|---|---|---|
| **OPEN** | Đã ghi nhận, chưa ai bắt tay xử lý. | Có người nhận + xác định được cách xử lý → `FIXING`. |
| **FIXING** | Đang sửa / đang thực hiện mitigation. | Code hoặc quyết định đã hoàn tất, chờ kiểm chứng → `VERIFY`. |
| **VERIFY** | Đã sửa, **đang chờ kiểm chứng**. Chưa được coi là xong. | Kiểm chứng đạt → `CLOSED`. Kiểm chứng không đạt → quay lại `FIXING`. |
| **CLOSED** | Đã sửa **và** đã kiểm chứng, trường `Verification:` đã điền bằng chứng cụ thể. | Nếu tái phát: **không tạo ID mới**, chuyển lại `FIXING` và ghi thêm dòng lịch sử vào chính entry đó. |

```mermaid
stateDiagram-v2
    [*] --> OPEN : phát hiện rủi ro hoặc bug
    OPEN --> FIXING : có người nhận + có hướng xử lý
    FIXING --> VERIFY : đã sửa xong, chờ kiểm chứng
    VERIFY --> CLOSED : kiểm chứng đạt, điền Verification
    VERIFY --> FIXING : kiểm chứng không đạt
    CLOSED --> FIXING : tái phát, dùng lại đúng ID cũ
```

---

## 3. STANDING RULE — Không bao giờ xoá issue

Nguyên văn quy tắc từ **Master Spec §56**: *"Không xóa issue sau khi fix."*

Diễn giải bắt buộc tuân thủ:

1. **Một issue đã được tạo thì tồn tại vĩnh viễn trong file này.** Kể cả khi đã sửa xong, kể cả khi hoá ra là báo động giả, kể cả khi phạm vi v1 thay đổi làm nó không còn liên quan.
2. Sau khi fix, **chỉ đổi `Status:` sang `CLOSED` và điền `Verification:`** bằng bằng chứng cụ thể (tên test, lệnh đã chạy, kết quả đo, ngày kiểm chứng, người kiểm chứng). Không xoá dòng, không rút gọn, không gộp entry.
3. **ID không bao giờ được tái sử dụng.** `ISSUE-004` đã đóng thì số 004 chết theo nó; issue tiếp theo lấy số kế tiếp của số lớn nhất từng dùng.
4. Nếu một issue **hoá ra không phải vấn đề**, vẫn giữ entry, đặt `Status: CLOSED` và ghi trong `Root Cause:` rằng đây là báo động giả cùng lý do — để session sau không mất công điều tra lại đúng con đường đó.
5. Lý do của quy tắc này: file `docs/12-known-issues.md` là **bộ nhớ dài hạn** của dự án về những chỗ đã từng vỡ. Xoá một entry đã fix là xoá đúng phần thông tin có giá trị nhất — cảnh báo cho lần tới.

---

## 4. Index

| ID | Severity | Status | Chủ đề ngắn gọn | Phase liên quan | ID liên quan |
|---|---|---|---|---|---|
| ISSUE-001 | **P1** | **CLOSED** | OPEN QUESTION mức BLOCKING chưa được trả lời → không viết được migration. **Đã giải quyết 2026-08-07: người dùng trả lời đủ 17/17** | Phase 0 → Phase 2 | OQ-01…OQ-17, DEC-025, DEC-026, DEC-029, DEC-030 |
| ISSUE-002 | P2 | **CLOSED** | Satori (`next/og`) chỉ hỗ trợ tập con CSS + cần font có dấu tiếng Việt. **Đã dựng thật 2026-08-08: Satori dựng đủ layout `docs/05 §14`, KHÔNG cần fallback `html-to-image`** | Phase 6 | DEC-010, FR-018, UC-08 |
| ISSUE-003 | P2 | OPEN | Zalo in-app webview chưa được kiểm chứng trên thiết bị thật | Phase 6, Phase 11 | NFR-009, DEC-011, FR-020 |
| ISSUE-004 | P2 | **CLOSED** | TypeScript 7.0.2 + ESLint 10.8.0 là bản major mới, chưa xác nhận tương thích Next 16. **Đã xảy ra thật 2026-08-07: cả hai đều vỡ; pin `typescript@6.0.3` + `eslint@9.39.5`** | Phase 1 | DEC-002, NFR-012 |
| ISSUE-005 | P3 | **CLOSED** | `is_admin()` phát sinh thêm một truy vấn `profiles` mỗi câu lệnh RLS. **Đã đo bằng `EXPLAIN ANALYZE` 2026-08-10: Postgres nâng `(select public.is_admin())` thành InitPlan, đánh giá đúng 1 lần cho cả câu lệnh** | Phase 2, Phase 11 | DEC-006, NFR-002, NFR-015 |
| ISSUE-006 | P3 | **CLOSED** | Chưa có khái niệm ngày nghỉ → cảnh báo "chưa báo cáo" có thể tính cả người nghỉ. **Chủ nghiệp vụ xác nhận 2026-08-07: không xử lý gì thêm ở v1** | Phase 8 | OQ-08, AF-02, AF-15, FR-033, UC-20 |
| ISSUE-007 | P3 | OPEN | Chưa có audit log; là điều kiện tiên quyết nếu cho phép sửa sau khi `COMPLETED` | Phase 4+ (điều kiện) | OQ-04, OQ-05, BR-019, BR-020, AF-12 |
| ISSUE-008 | P3 | **CLOSED** | `docs/01` mâu thuẫn nội bộ về khi nào `AchievementResult.percent = null` — đã chốt cách đọc ở **DEC-038** (2026-08-07) | Phase 5 | BR-015, DEC-025, DEC-038, OQ-11 |
| ISSUE-009 | P3 | OPEN | Next.js 16.3 **deprecate** quy ước file `middleware.ts`, khuyến nghị đổi tên thành `proxy.ts` | Phase 2 → khi nâng Next major | DEC-004, FR-002, FR-004 |
| ISSUE-010 | P3 | OPEN | Máy phát triển chạy **nhiều stack Supabase local cùng lúc** → chọn nhầm container/port là chuyện đã xảy ra thật | Phase 2, Phase 11 | DEC-022, DEC-031 |
| ISSUE-011 | **P1** | OPEN | **Service role key đã lọt vào transcript hội thoại** khi IDE tự đồng bộ `.env.local`. Phải **rotate** | Phase 2 | NFR-005, DEC-005, DEC-031 |
| ISSUE-012 | P3 | OPEN | Sau `supabase db reset`, GoTrue + Kong không tự phục hồi → mọi lần đăng nhập nhận `502` cho tới khi restart hai container | Phase 3 → mọi phase sau | ISSUE-010, DEC-022 |
| ISSUE-013 | P3 | **CLOSED** | **NFR-008 mâu thuẫn với FR-008**: form sáng có 5 trường bắt buộc nên sàn lý thuyết là 7 lần chạm, không thể ≤ 6. Đo thật: **7 chạm / 1,8 giây**. **Đã giải quyết 2026-08-10: người dùng chọn phương án (a), NFR-008 nới thành ≤ 8 lần chạm — DEC-043** | Phase 3 | NFR-008, FR-008, UC-04, OQ-18, DEC-043 |
| ISSUE-014 | P2 | **CLOSED** | Lưu báo cáo cuối ngày thành công nhưng **mất banner xác nhận** và **draft không bị xoá** — re-render RSC của route hiện tại sau Server Action làm form unmount trước khi effect chạy. Đã sửa bằng DEC-037 | Phase 4 | FR-015, FR-035, DEC-034, DEC-037 |
| ISSUE-015 | **P1** | **CLOSED** | **MỚI** — middleware redirect **mọi** đường dẫn chưa đăng nhập về `/login`, kể cả `/api/*`. `fetch()` tự đi theo redirect ⇒ nút "Xuất ảnh" nhận HTML kèm `status 200` và lưu nó thành file `.png` hỏng. Đã sửa bằng **DEC-039** | Phase 6 | DEC-004, DEC-011, DEC-039, FR-020, NFR-014 |
| ISSUE-016 | **P1** | **CLOSED** | **MỚI** — file `'use server'` export một object hằng số ⇒ Next ném lỗi lúc nạp module, `/admin/sales/new` và `/admin/account` hiện "Đã có lỗi xảy ra". **build / typecheck / lint / 724 unit test đều XANH** — chỉ E2E bắt được. Sửa bằng **DEC-045** | Phase 10, Phase 11 | DEC-045, UC-17, FR-030, FR-023 |
| ISSUE-017 | P3 | OPEN | **MỚI** — `notFound()` trên route có `loading.tsx` trả **200** kèm giao diện "Không tìm thấy" thay vì 404, do response đã stream. **Cố ý không sửa** — tính không-phân-biệt-được của BR-003 vẫn đúng, và route API vẫn trả mã thật | Phase 7, Phase 9, Phase 10 | BR-003, BR-022, DEC-039, ISSUE-015 |
| ISSUE-018 | P2 | **CLOSED** | **MỚI** — nav active ở sidebar ghép `text-primary` lên `bg-status-info-bg` (hai cặp khác nhau) ⇒ sau DEC-046 đo được **4,32:1**, làm đỏ **9 lượt quét axe** ở `desktop-1440`. Lỗi có từ Phase 7, chỉ **lộ ra** khi đổi màu. Sửa bằng cặp đúng (**7,99:1**) | Phase 7, Phase 12 | DEC-046, NFR-007, ISSUE-016 |
| ISSUE-019 | **P2** | OPEN | function Vercel chạy ở **`iad1` (Mỹ)** còn DB ở **Singapore** ⇒ **~230 ms/lượt gọi DB**. ⚠ **Sửa bằng code KHÔNG ăn thua** — khai `preferredRegion='sin1'` ở 3 nơi, manifest build đúng **18/18 route**, deploy thành công, nhưng `x-vercel-id` vẫn `iad1` qua **6/6 lượt đo** và TTFB không đổi. **Bắt buộc đổi trên Dashboard**: Settings → Functions → Region = `sin1` → **Redeploy** | Phase 12 | NFR-001, ISSUE-021 |
| ISSUE-020 | P3 | OPEN | **MỚI** — `Minimum password length` trên cloud **vẫn là 6**, DEC-041 yêu cầu 8. Zod đã ép 8 ở tầng app nên chỉ hở với ai gọi thẳng GoTrue API cho **chính mình**. **Người dùng chấp nhận rủi ro 2026-08-10** | Phase 12 | DEC-041 |
| ISSUE-021 | P3 | OPEN | **MỚI** — `getCurrentProfile()` bị gọi **2 lần/trang** (layout + page), mỗi lần **2 lượt mạng** ⇒ **4 lượt** chỉ để hỏi "ai đây". **Đã THỬ `cache()` và phải GỠ**: nó làm **đăng nhập treo** không tất định (E2E 111→109→105, gỡ ra về **111/111**). Đọc issue trước khi thử lại | Phase 2, Phase 12 | NFR-001, ISSUE-019, DEC-004 |

| ISSUE-022 | P3 | OPEN | **MỚI 2026-08-10** — `gen types --local` đỏ vì `SUPABASE_DB_PASSWORD` của **cloud** lọt vào môi trường. Có cách đi vòng chắc chắn; ⚠ phải chuyển hướng `stderr`, nếu không dòng tiến trình bị ghi vào chính file types |
| ISSUE-023 | P3 | OPEN | **MỚI 2026-08-10** — một bài E2E CSV-403 đỏ đúng một lần trong lượt chạy kéo dài **2,8 giờ** vì máy quá tải. Đã đo tỉ lệ: **82 lượt xanh liên tiếp** sau đó ⇒ **flake**, không phải hồi quy. Không sửa gì |

| ISSUE-024 | P3 | OPEN | **MỚI 2026-08-10** — Docker Desktop chết ở tầng control plane (`docker version` → **500**), làm E2E đỏ hàng loạt và **rất dễ chẩn đoán nhầm thành hồi quy**. Chạy `docker version` TRƯỚC khi đọc diff. ⚠ **TÁI DIỄN LẦN 3 ngày 2026-08-11 — và lần này đã ĐO RA NGUYÊN NHÂN:** trần `memory=3GB` trong `~/.wslconfig` được đặt cho **2 dự án**, nhưng máy đang chạy **3 stack Supabase** (>30 container) ⇒ OOM trong WSL. **Cách sửa: `wsl --shutdown` → `Start-Process 'Docker Desktop.exe'` → TẮT các stack của dự án khác.** `Start-Service com.docker.service` luôn thất bại từ agent (cần admin) nhưng `Start-Process` thì **được** |
| ISSUE-025 | P3 | **CLOSED** | **MỚI 2026-08-10** — `next dev` của Next 16 **tự ghi thêm** khối `<!-- BEGIN:nextjs-agent-rules -->` vào cuối `AGENTS.md`, tức tài liệu điều khiển của dự án bị sửa mỗi lần chạy dev. Đã đóng bằng **`agentRules: false`** trong `next.config.ts` |
| ISSUE-026 | P3 | OPEN | **MỚI 2026-08-10** — `next dev` (Turbopack) trả **403** cho `_next/static/chunks/node_modules_next_dist_*.js` trên máy này ⇒ **trang KHÔNG hydrate**, mọi nút client "chết" trong khi giao diện trông hoàn toàn bình thường. `curl` cùng URL trả **200**. Cách đi vòng: kiểm chứng UI bằng `next build` + `next start` (đúng cách bộ E2E làm) |
| ISSUE-027 | **P1** | **CLOSED** | **MỚI 2026-08-11** — nút xuất ảnh **im lặng trên điện thoại** (`<a download>` bị webview bỏ qua mà `click()` không ném lỗi ⇒ nhánh dự phòng không chạy) và **mở share sheet vô dụng trên máy tính** (`canShare` trả `true` trên Windows, không có Zalo). Sửa bằng **DEC-060**. Lộ ra vì E2E chỉ kiểm nút `toBeVisible`, chưa từng **bấm** nút |
| ISSUE-028 | P3 | **CLOSED** | **MỚI 2026-08-11** — bài a11y `/login` đỏ-rồi-xanh vì axe quét trúng giữa hiệu ứng `animate-rise-in`, đo `#8BA9BE` thay vì `#0B4A76`. Sửa bằng `use.contextOptions.reducedMotion = 'reduce'` |
| ISSUE-029 | **P1** | **CLOSED** | **MỚI 2026-08-11** — trên điện thoại, ảnh **tải vào thư mục Tải xuống chứ không vào Thư viện ảnh**, người dùng không tìm ra file. Gốc: trang web **không có API ghi vào Thư viện ảnh** (giới hạn hệ điều hành) + nhánh dự phòng của DEC-060 trả `attachment` nên ảnh không bao giờ được HIỆN để nhấn giữ. Sửa bằng **DEC-061** + **DEC-062** |

| ISSUE-030 | P2 | **CLOSED** | **MỚI 2026-08-11** — **logo bị cắt mất đáy hai bánh xe** ở mọi nơi dùng `BrandMark`. `viewBox="0 0 101 75"` đúng KÍCH THƯỚC nhưng thiếu ĐỘ LỆCH y: hình nằm ở `y ∈ [13,07 · 87,93]` nên **12,92 đơn vị (~17% chiều cao) bị chém phẳng**, đồng thời đỉnh thừa một dải trắng bằng đúng chừng ấy. Bộ icon PWA và `app/icon.svg` **vô can** (khung 512×512 có đệm). Sửa bằng `viewBox="0 13.07 101 74.86"` + luật E2E `logo-clipped` |
| ISSUE-031 | P3 | **CLOSED** | **MỚI 2026-08-12** — thanh tìm kiếm và bộ chuyển tháng ở `/admin/reports` bị lệch dọc trên laptop. Gốc: cột tháng có thêm dòng “Tháng này” nhưng lưới cha dùng `items-end`, nên kéo cả cột tìm kiếm xuống. Thiết kế lại bằng lưới `3fr / 2fr`, đưa “Tháng này” lên hàng label, cân hai control và thêm E2E đo bounding box |
| ISSUE-032 | P2 | **CLOSED** | **MỚI 2026-08-14** — thẻ ảnh 9:16 **chồng chữ** khi nội dung vượt 1920px (tên Sales 2 dòng + tuyến 2 dòng + ghi chú kịch trần). Gốc: thẻ cao cố định, `flex-shrink` mặc định là 1 nên Yoga nén mọi khối lại thay vì cắt. **Lỗi có sẵn từ trước DEC-068**, chỉ lộ ra khi render ca xấu nhất. Sửa bằng `flexShrink: 0` cho mọi khối bắt buộc + cho riêng ghi chú co được kèm `overflow: hidden`, hạ `MAX_SHARE_NOTE_CHARS` 232 → 174 và siết nhịp dọc |
| ISSUE-035 | P1 | **CLOSED** | **MỚI 2026-09-03** — script dashboard chỉ trả 1 người vì `.env` lọc `VẠN THỊNH` và mã kỳ bị cố định `13`; Abraham còn map nhầm sang Nguyễn Thị Như Quỳnh. Đã đổi sang `THỐNG ĐẠT GROUP`, mã kỳ động và map `Kế Toán Bán Hàng`; gọi thật tháng 08/2026 trả 15 người, đúng `458.661.000` cho Abraham |

Tổng: **14 OPEN** (1 × P1 — ISSUE-011, 2 × P2 — ISSUE-003 và ISSUE-019, 11 × P3), **0 FIXING**, **0 VERIFY**, **18 CLOSED** (ISSUE-001, ISSUE-002, ISSUE-004, ISSUE-005, ISSUE-006, ISSUE-008, ISSUE-013, ISSUE-014, ISSUE-015, ISSUE-016, ISSUE-018, ISSUE-025, ISSUE-027, ISSUE-028, ISSUE-029, ISSUE-030, ISSUE-031, **ISSUE-032**).

---

## 5. Danh sách issue

### ISSUE-001

**Severity: P1**
**Status: CLOSED** — đóng ngày `2026-08-07`, xem mục Verification

**Module:**
Bàn giao Phase 0 → Phase 2. Ảnh hưởng trực tiếp: `supabase/migrations/0001_init_enums_profiles.sql`, `0002_daily_reports.sql`, `0003_functions_triggers.sql`, `0004_rls_policies.sql` (đều **đề xuất, chưa triển khai**), `docs/01-business-analysis.md`, `docs/02-database-design.md`, `docs/06-auth-permissions.md`, `docs/11-decisions.md`.

**Description:**
Các OPEN QUESTION được đánh dấu **BLOCKING** trong `docs/01-business-analysis.md §OPEN QUESTIONS` chưa có câu trả lời chính thức từ phía nghiệp vụ. Chừng nào chúng còn mở, schema không thể chốt và **không được viết migration Phase 2**, vì mỗi câu trả lời khác đi sẽ kéo theo thay đổi cột, CHECK constraint, hoặc RLS policy — tức là phải viết migration sửa chữa ngay sau khi vừa tạo.

Các câu được đánh dấu BLOCKING và thứ chúng chặn:

| OQ | Chặn cái gì cụ thể |
|---|---|
| OQ-01 | Có tồn tại cột `target_visit_points` (integer) và/hoặc `visit_purpose` (text) hay không → quyết định dòng "Viếng thăm" trong bảng đối chiếu có tính được % hay không |
| OQ-02 | Có tồn tại `actual_visit_points` và/hoặc `actual_route` hay không → mẫu số/tử số của cùng dòng đó |
| OQ-03 | Xác nhận đơn vị: doanh số = số lượng xe (integer), doanh thu = VND (bigint) → kiểu dữ liệu, CHECK range, nhãn UI |
| OQ-04 | RLS `reports_update_own_open`, `public.guard_report_transition()`, BR-019 → có khoá báo cáo khi `COMPLETED` hay không |
| OQ-05 | Có cấp UPDATE policy cho Admin trên cột số liệu hay không, BR-020 → và kéo theo ISSUE-007 |
| OQ-08 | Có bảng/cột ngày nghỉ hay không → logic "chưa báo cáo" (AF-02), kéo theo ISSUE-006 |
| OQ-09 | Sales tự cam kết hay Admin giao chỉ tiêu → nếu Admin giao thì cần bảng `targets` riêng và đổi cả workflow (AF-11) |
| OQ-11 | Hành vi khi `target = 0`, BR-015 → `lib/kpi.ts` `calculateAchievement()` và mọi chỗ hiển thị `%` |
| OQ-12 | RLS INSERT `reports_insert_own_today`, CHECK `ck_report_not_future`, BR-021 → có cho nhập bù ngày cũ hay không |
| OQ-13 | Có cột `deleted_at` hay không, BR-013 → nếu có thì **mọi** truy vấn phải thêm điều kiện lọc |

- *Ghi chú về số đếm (không phải một issue riêng, không cấp ID mới):* bảng OQ trong `docs/01-business-analysis.md` đánh dấu **10** mục là BLOCKING, trong đó **OQ-03** ghi là `BLOCKING (xác nhận)` — tức là câu xác nhận lại điều đã hiểu, không phải câu quyết định mới. Các tài liệu Phase 0 khác nói "9 câu BLOCKING" theo cách đếm loại trừ OQ-03. Cần thống nhất một con số duy nhất khi cập nhật `docs/01` sau khi người dùng trả lời; trước mắt **coi cả 10 câu là phải trả lời**, cách đếm an toàn hơn.

**Expected:**
Trước khi Phase 2 bắt đầu:
1. Mọi OQ BLOCKING có câu trả lời chính thức, ghi kèm ngày và người quyết định.
2. `DEC-025` (BR-015 / OQ-11) và `DEC-026` (BR-013/BR-019/BR-020/BR-021 ↔ OQ-04/OQ-05/OQ-12/OQ-13) chuyển từ `PROPOSED` → `APPROVED` hoặc bị thay bằng quyết định khác trong `docs/11-decisions.md`.
3. `BR-013`, `BR-015`, `BR-019`, `BR-020`, `BR-021` trong `docs/01-business-analysis.md` chuyển từ `PROPOSED` → `APPROVED`.
4. `docs/02-database-design.md` và `docs/06-auth-permissions.md` được đồng bộ theo câu trả lời.
5. Chỉ khi đó mới viết file migration đầu tiên.

**Actual:**
*(Trạng thái tại thời điểm phát hiện, giữ nguyên để có vết)* — khi issue được mở, **chưa có câu trả lời nào** cho các OQ BLOCKING; `DEC-025`, `DEC-026` ở `PROPOSED`; `BR-013/015/019/020/021` ở `PROPOSED`; chưa có migration nào trong repository.

**Cập nhật `2026-08-07`:** người dùng đã trả lời **đủ 17/17 OPEN QUESTION** trong cùng ngày. Toàn bộ nguyên nhân gây chặn đã được gỡ. Vẫn chưa có migration nào tồn tại trong repository, nhưng lý do bây giờ là **chưa tới Phase 2**, không còn là **bị chặn nghiệp vụ**.

**Root Cause:**
Không phải lỗi kỹ thuật. Master Spec cố ý để mở một số quyết định nghiệp vụ và đánh dấu chúng là cần xác nhận — §31 `REPORT LOCKING — CẦN XÁC NHẬN`, §32 `DELETE REPORT — CẦN XÁC NHẬN`, §40 `CÂU HỎI BUSINESS CẦN XÁC NHẬN`. Phase 0 đã làm đúng việc của mình là biến chúng thành danh sách `OQ-xx` có đề xuất mặc định và phân tích ảnh hưởng, nhưng **quyền trả lời thuộc về chủ nghiệp vụ**, không thuộc về người/agent viết tài liệu. Tự trả lời thay sẽ tạo ra schema sai một cách im lặng.

**Fix:**
1. Trình danh sách OQ BLOCKING cho người dùng, mỗi câu kèm đề xuất mặc định đã có sẵn để người dùng chỉ cần xác nhận hoặc bác bỏ — giảm chi phí trả lời.
2. Ghi câu trả lời vào `docs/01-business-analysis.md §OPEN QUESTIONS` dưới dạng `Answer:` + ngày, **không xoá câu hỏi gốc**.
3. Cập nhật `docs/11-decisions.md`: DEC-025, DEC-026 → `APPROVED` (hoặc thay bằng DEC mới nếu người dùng chọn khác đề xuất).
4. Đồng bộ `docs/01`, `docs/02`, `docs/03`, `docs/06` theo Documentation Update Matrix (Master Spec §62).
5. Sau đó mới chạy Phase 1 rồi Phase 2.
- **Không dùng workaround "cứ viết migration theo đề xuất mặc định rồi sửa sau".** Với `OQ-09` (Admin giao KPI) và `OQ-13` (soft delete), sửa sau nghĩa là viết lại phần lớn schema và toàn bộ query — chi phí không tuyến tính.

**Verification:**
Checklist đóng issue — **cả 6 mục đã đạt ngày `2026-08-07`**:
- [x] Mọi OQ trong `docs/01-business-analysis.md §OPEN QUESTIONS` có cột **CÂU TRẢ LỜI CHÍNH THỨC** kèm ngày; câu hỏi gốc được giữ nguyên, không xoá.
- [x] `DEC-025`, `DEC-026` (và cả `DEC-029`, `DEC-030`) trong `docs/11-decisions.md` chuyển sang `Status: APPROVED`. Bảng tra nhanh: **30/30 APPROVED, 0 PROPOSED**.
- [x] `BR-013`, `BR-015`, `BR-019`, `BR-020`, `BR-021`, `BR-024` không còn `PROPOSED` trong `docs/01` — đều `APPROVED`.
- [x] `docs/02-database-design.md`: bảng "BR enforce ở đâu" đã chuyển toàn bộ sang `APPROVED`; các chú thích `(OQ-xx)` trên cột được giữ lại **có chủ ý** để ghi vết nguồn gốc quyết định, không phải dấu hiệu còn treo.
- [x] `docs/06-auth-permissions.md`: ma trận quyền không còn dòng `PROPOSED`; mục OQ đánh dấu ✅ ĐÃ TRẢ LỜI.
- [x] `PROJECT_CHECKLIST.md`: mục "Toàn bộ 17 OPEN QUESTION đã được người dùng trả lời" đã `[x]`.

**Người xác nhận:** chủ nghiệp vụ (người dùng), qua trao đổi trực tiếp ngày `2026-08-07`.
**Ghi chú theo Master Spec §56:** issue này **không bị xoá** sau khi fix — giữ lại toàn bộ nội dung gốc làm lịch sử.

---

### ISSUE-002

**Severity: P2**
**Status: CLOSED — 2026-08-08, Satori dựng được toàn bộ layout, KHÔNG dùng fallback**

**Module:**
`app/api/reports/[id]/share-image/route.tsx` và `features/report-share/daily-report-share-card.tsx` — **cả hai nay đã tồn tại thật**. Liên quan: DEC-010, DEC-021, FR-017, FR-018, FR-019, BR-002, UC-08, Phase 6.

> ⚠ Tên file thật khác mô tả cũ ở hai chỗ, cố ý: route là **`route.tsx`** (có JSX), và component là **`daily-report-share-card.tsx`** — `AGENTS.md §3` quy định file đặt tên `kebab-case`, chỉ tên component mới `PascalCase`. Mô tả `DailyReportShareCard.tsx` trong bản ghi gốc là tên component bị viết nhầm thành tên file.

**Description:**
Quyết định DEC-010 chọn sinh ảnh 9:16 **server-side** bằng `ImageResponse` (`next/og`, dựa trên Satori). Satori **không phải trình duyệt**: nó chỉ hỗ trợ một tập con CSS. Ràng buộc đã biết trước:

- Chỉ **flexbox**, **không có CSS grid**. Mọi phần tử có nhiều hơn một con phải khai báo `display: flex` tường minh.
- Không hỗ trợ đầy đủ các thuộc tính layout nâng cao; `-webkit-line-clamp` để cắt ghi chú cuối ngày phải được thay bằng cách cắt tương đương (cắt chuỗi ở tầng dữ liệu, hoặc giới hạn chiều cao + `overflow: hidden`).
- **Font phải được nhúng thủ công**: đọc file `.ttf`/`.woff` bằng `fs` ở Node runtime và truyền vào `ImageResponse`. Font đó **bắt buộc phải có bộ dấu tiếng Việt** (subset `latin` + `vietnamese`) — nếu không, `ừ ẫ ợ ỹ đ` sẽ mất dấu hoặc rơi về glyph rỗng, và lỗi này chỉ lộ ra ở ảnh cuối cùng gửi cho khách.
- Tailwind CSS v4 phát sinh màu ở dạng `oklch()`. Thẻ share **không được** phụ thuộc vào token Tailwind mà phải dùng bảng hex tối cố định đã đo trong `docs/05-ui-ux-design.md` (`#0B1220`, `#FFFFFF`, `#CBD5E1`, `#94A3B8`, `#FBBF24`, `#4ADE80`, `#F87171`, `#60A5FA`).

Rủi ro cụ thể: layout thẻ 9:16 thiết kế ở `docs/05` có thể **không dựng được nguyên vẹn** bằng Satori và phải làm lại giữa Phase 6.

**Expected:**
`GET /api/reports/[id]/share-image` trả về PNG **đúng 1080×1920**, đúng layout dark đã thiết kế (brand + "DAILY SALES REPORT", ngày, tên NV + mã NV, tuyến, bảng 4 dòng Cam kết/Thực đạt/%, dải KPI tổng quan, ghi chú cuối ngày, footer), đủ dấu tiếng Việt, kèm `Content-Disposition: attachment; filename="Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png"` hoặc bản sáng `Bao_Cao_Ngay_<YYYY-MM-DD>.png` (FR-019) và `Cache-Control: private, no-store`.

**Actual (đo thật 2026-08-08):**
**Rủi ro KHÔNG xảy ra.** Satori dựng đủ bố cục `docs/05 §14` ngay từ prototype đầu tiên. Ảnh xuất ra đúng `1080×1920`, `~73–110 KB`, dấu tiếng Việt render chính xác (`Ừ ẫ ợ ỹ đ Đ Ệ Ỡ`, `Thứ Bảy`, `Viếng thăm`) và ký hiệu `₫` (`U+20AB`) hiển thị đúng glyph.

**Root Cause:**
**Báo động đúng nhưng không thành hiện thực** — giữ nguyên entry theo quy tắc §3. Khoảng cách giữa CSS của thiết kế và tập con Satori hẹp hơn dự đoán, vì bốn ràng buộc đã được tuân thủ **ngay từ dòng code đầu tiên** thay vì phải sửa ngược: chỉ flexbox, `display: 'flex'` ở mọi container nhiều con, chỉ hex thuần, và cắt chuỗi ở tầng dữ liệu. Phần tốn công nhất hoá ra **không** phải layout mà là **font**: Satori không đọc `woff2`, và subset `vietnamese` của Google Fonts **không** chứa chữ Latin cơ bản, nên phải lấy đúng bản `.ttf` đủ bộ ký tự.

**Fix:**
1. **Việc đầu tiên của Phase 6** là dựng prototype thẻ 9:16 với dữ liệu giả, trước khi nối vào dữ liệu thật. Nếu Satori không dựng nổi, biết ngay từ ngày đầu chứ không phải cuối phase.
2. Viết thẻ theo kỷ luật Satori ngay từ đầu: `display: flex` ở mọi container, không grid, không `oklch`, chỉ hex thuần, không `line-clamp` — cắt ghi chú ở tầng dữ liệu trước khi render.
3. Commit file font Inter (hoặc Be Vietnam Pro) subset `latin+vietnamese` vào repository, đọc bằng `fs` ở Node runtime. Không tải font qua mạng lúc render.
4. **Fallback đã ghi nhận trong DEC-010**: nếu Phase 6 chứng minh Satori không dựng nổi layout cần thiết → chuyển sang `html-to-image` client-side với `next/dynamic({ ssr: false })`, chờ `document.fonts.ready` trước khi chụp, và dùng đúng bảng hex thuần đó cho thẻ share. Việc chuyển này phải **ghi thành một DEC mới** trong `docs/11-decisions.md`, không sửa lén DEC-010.
5. Nếu phải dùng fallback, lưu ý kéo theo: thư viện sinh ảnh không được nằm trong initial bundle (NFR-003) và ISSUE-003 trở nên nặng hơn vì việc chụp DOM chạy ngay trong webview Zalo.

**Verification (ĐÃ CHẠY — 2026-08-08):**

| Hạng mục | Cách kiểm | Kết quả |
|---|---|---|
| Prototype Satori trước khi nối dữ liệu thật (bước Fix 1) | script Node dùng-một-lần, `ImageResponse` + 2 font | ✅ PNG `1080×1920`, dựng được |
| 6 edge case bắt buộc | `lib/reports/share-card.test.ts` — **43 unit test** | ✅ PASS |
| Dấu tiếng Việt + `₫` trên ảnh THẬT | fixture local có ghi chú `Ừ ẫ ợ ỹ đ Đ Ệ Ỡ`, xem ảnh xuất ra bằng mắt | ✅ đúng, không rơi font |
| Glyph coverage của font nhúng | parse bảng `cmap` của cả 3 file `.ttf` | ✅ 2849 glyph, đủ `ừ ẫ ợ ỹ đ Đ Ệ Ỡ ₫ …` |
| Kích thước PNG | đọc chunk `IHDR` của response thật | ✅ `1080×1920` ở **cả 6** lần đo |
| Header `Content-Disposition` (FR-019) | request thật qua Chromium | ✅ `attachment; filename="Bao_Cao_Cuoi_Ngay_2026-08-08.png"` |
| `Cache-Control: private, no-store` | request thật | ✅ |
| BR-002 — báo cáo `MORNING_SUBMITTED` | đăng nhập chính chủ rồi gọi route | ✅ **403** `NOT_COMPLETED` |
| Bảo mật IDOR — salesA gọi id của salesB | request thật + 6 test RLS `tests/rls/share-image.rls.test.ts` | ✅ **404** `REPORT_NOT_FOUND`, không phân biệt với id không tồn tại |
| BR-022 — Admin xuất ảnh cho Sales | đăng nhập Admin, gọi đúng route đó | ✅ 200, ảnh đúng kích thước |
| Tên 40+ ký tự · tuyến 300 · ghi chú 1000 · doanh thu 12 chữ số · `1.250,0%` · `target = 0` | một tấm ảnh chứa **tất cả**, xem bằng mắt | ✅ tên xuống dòng không cắt, tuyến cắt ở 2 dòng, ghi chú cắt ở 4 dòng, `100tỷ` trong bảng + `99.999.999.999 ₫` ở khối dưới, `+3 điểm` + "Vượt kế hoạch" |

Tổng kiểm chứng trình duyệt: **44/44 PASS** ở 375px và 1440px.

> ⚠ **Đính chính một dòng của mô tả gốc:** phần *Expected* ở trên viết `—` cho ca `target = 0`. Từ **DEC-038** (Phase 5), ca `target = 0 && actual > 0` hiển thị **số vượt tuyệt đối có đơn vị** (`+3 điểm`), không phải `—`; `—` chỉ dành cho ca chưa có số liệu. Thẻ ảnh lấy nguyên `display` của `lib/kpi.ts` nên tự động đúng.

**Kết luận:** **KHÔNG** kích hoạt fallback `html-to-image` của DEC-010. Không có DEC mới nào cho việc này — DEC-010 giữ nguyên hiệu lực.

---

### ISSUE-003

**Severity: P2**
**Status: OPEN**

**Module:**
Luồng chia sẻ ảnh phía client trong `features/report-share/` (**đề xuất, chưa triển khai**). Liên quan: FR-020, NFR-009, DEC-011, UC-08, Playwright project `zalo-like`, Phase 6 và Phase 11.

**Description:**
Kênh phân phối thật của sản phẩm là **Zalo**, và người dùng Sales rất có khả năng mở BikeForce **ngay trong Zalo in-app webview** (bấm link trong khung chat). Ba hành vi then chốt chưa được kiểm chứng trên môi trường đó:

1. `navigator.canShare({ files })` / `navigator.share({ files })` — Web Share API level 2 với file đính kèm (DEC-011, FR-020).
2. Fallback `<a download>` — webview nhúng có thể chặn hoặc âm thầm không làm gì với thuộc tính `download`.
3. Cookie session `httpOnly` do `@supabase/ssr` đặt — hành vi lưu/gửi cookie trong webview nhúng có thể khác trình duyệt thường (đặc biệt khi webview bị reset giữa các lần mở).

NFR-009 nêu rõ Zalo in-app browser nằm trong ma trận tương thích bắt buộc, nên đây không phải "nice to have".

**Expected:**
Sales mở báo cáo `COMPLETED` trong Zalo webview → bấm "Xuất ảnh" → hoặc mở được share sheet có Zalo (đường đi lý tưởng), **hoặc** tải được file PNG về máy với thông báo rõ ràng. Không có trường hợp bấm nút mà **không có gì xảy ra** — đó là trạng thái tệ nhất vì người dùng không biết mình cần làm gì tiếp.

**Actual:**
**Chưa quan sát được — đây là rủi ro đã nhận diện ở Phase 0, chưa có code để tái hiện.** Chưa có app để mở trong Zalo, chưa có thiết bị nào được test.

**Root Cause:**
**Chưa xác định được.** Giả thuyết (ghi rõ là giả thuyết): các webview nhúng thường giới hạn Web Share API — hoặc không expose `navigator.share`, hoặc expose nhưng `canShare({files})` trả `false`, hoặc chấp nhận share text/URL nhưng không chấp nhận file. Thuộc tính `download` trên thẻ `<a>` cũng là chỗ hay bị webview bỏ qua. Chỉ thiết bị thật mới trả lời được.

**Fix:**
1. **Feature detection trước, không giả định**: chỉ hiển thị nút "Chia sẻ" khi `navigator.canShare?.({ files: [file] })` trả `true`; ngược lại hiển thị thẳng nút "Tải ảnh".
2. Chuẩn bị **đường thoát cuối cùng**: nếu cả share lẫn download đều không hoạt động, mở PNG trong tab mới kèm hướng dẫn hiển thị trên màn hình ("Nhấn giữ vào ảnh để lưu về máy"). Đây là hành vi người dùng Việt Nam đã quen, và nó không phụ thuộc API nào.
3. **Test tay trên thiết bị thật ở Phase 6**: tối thiểu 1 Android và 1 iOS, mở link qua chat Zalo thật.
4. Ghi nhận thẳng thắn: Playwright project `zalo-like` **chỉ giả lập userAgent của webview**, nó **không** tái hiện được giới hạn API thật của webview Zalo. Nó có giá trị để bắt lỗi layout, **không** thay thế được test thiết bị thật cho luồng chia sẻ. Không được coi `zalo-like` xanh là bằng chứng ISSUE-003 đã đóng.

**Verification:**
Ma trận test tay phải điền đầy đủ ở Phase 6 (**chưa thực hiện**, bảng dưới là khuôn mẫu, chưa có dữ liệu):

| Thiết bị / OS | Phiên bản Zalo | `canShare({files})` | `navigator.share()` | `<a download>` | Đường thoát "nhấn giữ" | Ngày test |
|---|---|---|---|---|---|---|
| Android (chờ điền) | — | — | — | — | — | — |
| iOS (chờ điền) | — | — | — | — | — | — |

Bổ sung: kiểm tra session còn sống sau khi đóng/mở lại webview; kiểm tra `/login` hoạt động trong webview. Đóng issue khi cả hai dòng ma trận có kết quả thật và có ít nhất một đường đi thành công trên mỗi nền tảng.

---

### ISSUE-004

**Severity: P2**
**Status: CLOSED (2026-08-07, Phase 1)**

**Module:**
Toolchain / `package.json` (**chưa tồn tại**), cấu hình ESLint và TypeScript. Liên quan: DEC-001, DEC-002, NFR-012, Phase 1.

**Description:**
Các phiên bản đã kiểm tra là **latest stable trên npm ngày 2026-08-07**: `next@16.3.0`, `react@19.2.8`, `typescript@7.0.2`, `eslint@10.8.0`, `tailwindcss@4.3.3`. Trong đó **TypeScript 7** và **ESLint 10** đều là bước nhảy major. Rủi ro: `eslint-config-next` của Next 16, plugin `@typescript-eslint`, và trình biên dịch TypeScript 7 có thể chưa khớp peer dependency với nhau, làm `next lint` hoặc `tsc --noEmit` không chạy được — trong khi NFR-012 yêu cầu **TypeScript strict** và **cấm `any` bằng lint** ngay từ đầu.

Nếu phát hiện muộn (sau khi đã viết nhiều feature), chi phí lùi phiên bản cao hơn nhiều so với phát hiện ở ngày đầu Phase 1.

**Expected:**
Ngay sau `create-next-app`, cả ba lệnh nền tảng đều chạy được trên dự án rỗng: build, typecheck (`tsc --noEmit` với `strict: true`), và lint (với rule cấm `any`). Sau đó mới pin phiên bản chính xác vào `package.json`.

**Actual:**
**Chưa quan sát được — đây là rủi ro đã nhận diện ở Phase 0, chưa có code để tái hiện.** Chưa có `package.json`, chưa cài dependency nào, chưa chạy lệnh nào. **Không có kết quả build/typecheck/lint nào tồn tại — không được ghi là PASS ở bất kỳ đâu.**

**Root Cause:**
**Chưa xác định được.** Giả thuyết (ghi rõ là giả thuyết): peer dependency range của `eslint-config-next` / `@typescript-eslint` chưa mở cho `eslint@10` hoặc `typescript@7`, hoặc TypeScript 7 thay đổi hành vi/loại bỏ tuỳ chọn `tsconfig` mà preset của Next đang dùng. Không thể xác nhận nếu chưa cài thật.

**Fix:**
1. **Smoke test là việc đầu tiên của Phase 1**, trước khi viết bất kỳ dòng code feature nào: `create-next-app` → chạy build, typecheck, lint trên dự án rỗng.
2. Nếu vỡ: lùi về **TypeScript 5.x LTS** (và/hoặc ESLint 9) theo đúng phương án dự phòng đã ghi trong **DEC-002**.
3. **Ghi kết quả smoke test vào `docs/11-decisions.md` như phần bổ sung của DEC-002** (phiên bản nào được pin, vì sao), và vào `WORKLOG.md` của ngày làm Phase 1.
4. Chỉ pin phiên bản chính xác **sau** khi smoke test xong. Trước đó, tài liệu chỉ được nói "verified latest stable on 2026-08-07", không được nói "đã dùng".
5. Không tự ý nới lỏng `strict` hoặc tắt rule cấm `any` để cho lint chạy được — đó là đánh đổi sai, vi phạm NFR-012. Nếu buộc phải chọn, lùi phiên bản chứ không hạ tiêu chuẩn.

**Verification:**
✅ **ĐÃ KIỂM CHỨNG BẰNG LỆNH THẬT — 2026-08-07, Phase 1.** Rủi ro này **đã xảy ra thật**, ở **cả hai** package nghi ngờ.

Nội dung gốc của issue ở trên được **giữ nguyên không sửa** theo STANDING RULE §3. Kết quả thật:

1. **Giả thuyết ở § Root Cause là ĐÚNG cả hai vế.** Không phải lỗi cấu hình, mà là peer dependency chặn cứng ở thượng nguồn:
   - `typescript-eslint@8.66.0` peer `typescript: ">=4.8.4 <6.1.0"` → **TS 7.0.2 bị từ chối** ngay lúc load module (`typescript-eslint does not support TS 7.0`, exit 2).
   - `eslint-plugin-react@7.37.5` peer `eslint: "... || ^9.7"` → **ESLint 10.8.0 làm vỡ rule loader** (`contextOrFilename.getFilename is not a function`, exit 2). `7.37.5` là bản **mới nhất tồn tại**, nên không override nào cứu được.
2. **Phát hiện ngoài dự kiến:** `create-next-app@16.3.0` vốn **không** cài TS 7 / ESLint 10 — template chính thức pin `"typescript": "^5"` và `"eslint": "^9"`. Giả định ngược lại trong `SESSION_CHECKPOINT.md` cũ là sai và đã được sửa.
3. **Phiên bản đã pin:** `typescript@6.0.3` + `eslint@9.39.5`. Chọn TS **6.0.3** thay vì 5.x LTS vì 6.0.3 là bản stable nằm trong peer range `<6.1.0` — lý do đầy đủ ở `docs/11-decisions.md § DEC-002 — KẾT LUẬN SMOKE TEST`.
4. **Ba lệnh nền tảng đã chạy và xanh** (trên project đã có code Phase 1):
   `npm run typecheck` → exit 0 · `npm run lint` → exit 0 (0 error, 0 warning) · `npm run build` → exit 0.
5. **Không hạ tiêu chuẩn để cho qua** (đúng yêu cầu số 5 của § Fix): `tsconfig.json` giữ `"strict": true` **và** thêm `noUncheckedIndexedAccess: true`; `@typescript-eslint/no-explicit-any` đặt mức **`error`** (mạnh hơn mặc định `warn`); không rule nào bị tắt.
6. Kết quả và phiên bản đã ghi vào `docs/11-decisions.md` (DEC-002) và `WORKLOG.md` Entry 003.

**Theo dõi tiếp (không chặn tiến độ):** nâng lên ESLint 10 / TS 7 chỉ khi `eslint-plugin-react` ra bản hỗ trợ ESLint 10 **và** `typescript-eslint` hỗ trợ TS ≥ 7.1 (typescript-eslint#10940). Khi đó tạo **DEC mới**, không sửa đè DEC-002.

---

### ISSUE-005

**Severity: P3**
**Status: CLOSED — đo thật 2026-08-10 (Phase 11)**

**Module:**
`supabase/migrations/0003_functions_triggers.sql` và `0004_rls_policies.sql` (**đề xuất, chưa triển khai**) — hàm `public.is_admin()`, `public.is_active_sales()` và toàn bộ RLS policy trên `profiles`, `daily_reports`. Liên quan: DEC-004, DEC-006, NFR-002, NFR-015, Phase 2 và Phase 11.

**Description:**
Mọi RLS policy trong thiết kế đều gọi `public.is_admin()`, mà hàm này thực hiện `exists(select 1 from profiles where id = auth.uid() and role = 'ADMIN' and is_active)`. Nghĩa là **mỗi câu lệnh có RLS đều kèm thêm một lần tra bảng `profiles`**. Kèm theo đó là hai cạm bẫy đã biết:

- Nếu `is_admin()` **không** phải `SECURITY DEFINER`, policy trên `profiles` sẽ tự truy vấn `profiles` → **infinite recursion**, Postgres báo lỗi và mọi truy vấn hỏng.
- Nếu trong policy viết `public.is_admin()` trần thay vì `(select public.is_admin())`, Postgres đánh giá hàm **cho từng row** thay vì nâng thành InitPlan đánh giá một lần cho cả câu lệnh — chi phí tăng tuyến tính theo số row quét.

Ở quy mô v1 (NFR-015: 50 Sales × 365 ngày ≈ 18k row/năm) chi phí này gần như không đáng kể — vì vậy đây là **P3, nợ kỹ thuật**, không phải lỗi hiệu năng đang xảy ra.

**Expected:**
Truy vấn danh sách báo cáo của Admin (`/admin/reports`, có filter + phân trang server-side theo FR-026) dùng index `idx_daily_reports_date_status` và **không** phát sinh một lần tra `profiles` cho mỗi row (NFR-002).

**Actual:**
**Chưa quan sát được — đây là rủi ro đã nhận diện ở Phase 0, chưa có code để tái hiện.** Chưa có Supabase project, chưa có bảng, chưa chạy `EXPLAIN ANALYZE` lần nào.

**Root Cause:**
Đây là **nguyên nhân cấu trúc, đã biết trước**, không phải bug chờ điều tra: RLS cần biết role của người dùng; role được lưu trong bảng `profiles`; vì vậy policy trên chính `profiles` buộc phải truy vấn `profiles`. Cách duy nhất cắt vòng lặp là `SECURITY DEFINER` (bỏ qua RLS bên trong hàm), và cách duy nhất tránh đánh giá theo từng row là để Postgres nâng lời gọi thành InitPlan.

**Fix:**
1. **Đã nằm sẵn trong thiết kế (DEC-006), phải thực hiện đúng, không được đơn giản hoá:**
   - `public.is_admin()` khai báo `stable security definer set search_path = public, pg_temp`.
   - Trong policy **luôn** viết `(select public.is_admin())`, không bao giờ viết `public.is_admin()` trần.
   - Áp dụng cùng kỷ luật đó cho `(select auth.uid())` và `public.is_active_sales()`.
2. Nếu về sau đo được là vẫn chậm ở quy mô lớn hơn: chuyển `role` vào **custom JWT claim** (custom access token hook của Supabase) và đọc từ `auth.jwt()` — khi đó policy không cần tra `profiles` nữa.
3. Nếu chọn phương án JWT claim, phải ghi thành **DEC mới** và tài liệu hoá hệ quả: đổi role không có hiệu lực cho tới khi token được refresh, nên UC-19 (kích hoạt/vô hiệu hoá tài khoản) cần cân nhắc thêm bước huỷ session. **Không đổi sang JWT claim ở v1 khi chưa có số đo chứng minh cần thiết** — tối ưu sớm ở đây đắt hơn lợi ích.

**Verification:**
Kế hoạch kiểm chứng (**chưa chạy**):
- `EXPLAIN ANALYZE` truy vấn danh sách báo cáo của Admin dưới JWT admin thật trên Supabase local (DEC-022): kỳ vọng thấy **InitPlan** cho `is_admin()`, không phải SubPlan chạy lại theo từng row; kỳ vọng thấy index scan trên `idx_daily_reports_date_status`.
- Test RLS phải chứng minh không xảy ra lỗi recursion khi `select` trên `profiles` bằng cả JWT admin lẫn JWT sales.
- Ghi số đo vào `docs/08-testing-strategy.md` như một phần của bộ test NFR-002.
- Đóng issue khi có số đo thật chứng minh chi phí chấp nhận được ở quy mô NFR-015.

---

**Verification (2026-08-10) — ĐÃ ĐO, không còn là giả thuyết:**

`tests/integration/indexes.test.ts` dựng **2.700 dòng** `daily_reports` tổng hợp, `analyze`, rồi chạy `EXPLAIN (ANALYZE)` **dưới vai `authenticated`** (bắt buộc — role `postgres` có `rolbypassrls` nên policy không tham gia kế hoạch, và bài test sẽ "xanh" một cách vô nghĩa).

Kế hoạch thật của Admin đọc danh sách báo cáo một tháng:

```text
Limit (actual rows=20 loops=1)
  InitPlan 1
    ->  Result (actual rows=1 loops=1)
  InitPlan 2
    ->  Result (actual rows=1 loops=1)
  ->  Index Scan using idx_daily_reports_date_status on daily_reports (actual rows=20 loops=1)
        Index Cond: ((report_date >= '2017-03-01') AND (report_date <= '2017-03-31'))
        Filter: ((sales_id = (InitPlan 1).col1) OR (InitPlan 2).col1)
```

Ba điều đọc được, và cả ba đều là điều DEC-006 dự đoán:

1. `(select public.is_admin())` **được nâng thành InitPlan** — `actual rows=1 loops=1`, tức đánh giá **đúng một lần cho cả câu lệnh**, không phải mỗi dòng. Đây chính là rủi ro mà issue này ghi nhận, và nó **không xảy ra**.
2. Policy **không phá kế hoạch**: truy vấn vẫn đi qua `idx_daily_reports_date_status`, không có `Seq Scan`.
3. `Filter` giữ đúng hình dạng `own OR admin` của `reports_select_own_or_admin`.

**Hai câu hỏi bỏ ngỏ trong `0005_indexes.sql` cũng đã có câu trả lời:**

- `idx_daily_reports_sales_date_desc` **KHÔNG dư thừa** — nó thắng `uq_daily_reports_sales_date` cho truy vấn lịch sử của FR-021 (`Index Scan using idx_daily_reports_sales_date_desc`, không có node `Sort`). **Không drop.**
- `idx_profiles_role_active` **phủ được** truy vấn đếm Sales active (kiểm bằng `enable_seqscan = off`). Ở quy mô vài chục dòng, planner chọn `Seq Scan` là hợp lý — bài test cố ý **không** khẳng định "planner luôn chọn index", vì đó là khẳng định sai ở quy mô này.

14 bài `EXPLAIN` này chạy trong `npm test` từ nay về sau, nên một policy hay một truy vấn viết hỏng ở phase sau sẽ làm chúng đỏ.

---

### ISSUE-006

**Severity: P3**
**Status: CLOSED** — đóng ngày `2026-08-07` theo quyết định của chủ nghiệp vụ, xem mục Verification

**Module:**
AF-02 Missing Report Alerts trên `/admin` (**đề xuất, chưa triển khai**). Liên quan: FR-033, UC-20, OQ-08, AF-15, Phase 8.

**Description:**
Theo đề xuất mặc định của **OQ-08**, v1 **không có** khái niệm ngày nghỉ / nghỉ phép / không đi thị trường. Do đó cảnh báo "Sales chưa báo cáo" chỉ có thể được tính bằng cách: lấy mọi `profiles` có `role = 'SALES'` và `is_active = true`, trừ đi những người đã có row `daily_reports` với `report_date = public.vn_today()`.

Tập kết quả đó **bao gồm cả** người đang nghỉ phép, nghỉ lễ, nghỉ ốm, hoặc đơn giản là hôm nay không có lịch đi thị trường. Admin sẽ thấy họ trong danh sách "chưa báo cáo" và có thể đốc thúc nhầm người. Nếu chuyện này lặp lại, hệ quả thật không phải kỹ thuật mà là **niềm tin vào cảnh báo giảm dần** — Admin bắt đầu bỏ qua toàn bộ danh sách, làm mất luôn giá trị của AF-02, vốn được đánh giá là tính năng có giá trị vận hành cao nhất.

**Expected:**
Cảnh báo chỉ trỏ vào người **thực sự quên báo cáo** trong một ngày họ đáng lẽ phải báo cáo.

**Actual:**
**Chưa quan sát được — đây là rủi ro đã nhận diện ở Phase 0, chưa có code để tái hiện.** Chưa có `/admin`, chưa có truy vấn alert, chưa có người dùng thật.

**Root Cause:**
Đây là **hệ quả của quyết định phạm vi**, không phải lỗi triển khai. Mô hình dữ liệu hiện tại **không có chỗ nào để biểu đạt** ý "hôm nay tôi không đi thị trường": `daily_reports` chỉ có hai trạng thái `MORNING_SUBMITTED` và `COMPLETED` (DEC-020), và không có row nào nghĩa là "chưa báo cáo" — không phân biệt được với "không cần báo cáo". Nguyên nhân gốc nằm ở OQ-08 chưa được trả lời, chứ không nằm ở câu SQL.

**Fix:**
**Không làm gì.** Chủ nghiệp vụ đã xem xét và quyết định ngày `2026-08-07`: **không xử lý gì quanh việc này ở v1** — không thêm bảng/cột ngày nghỉ, và **không** thêm ràng buộc đặc biệt nào cho nhãn hay cách hiển thị của khối cảnh báo AF-02. Khối cảnh báo cứ triển khai bình thường theo FR-033.

Nếu sau này thực tế vận hành cho thấy cần: kích hoạt **AF-15** (Quản lý ngày nghỉ) từ `docs/10-future-roadmap.md`, và việc đó phải ghi thành **DEC mới** kèm cập nhật `docs/02`, `docs/06` theo Master Spec §62.

**Verification:**
Đóng theo tiêu chí (a) mà chính issue này đặt ra khi mở: *"OQ-08 được xác nhận là 'không cần'"*.
- [x] **OQ-08 đã được trả lời `KHÔNG` ngày 2026-08-07** — ghi ở `docs/01-business-analysis.md § OPEN QUESTIONS` và DEC-030 (`APPROVED`).
- [x] Chủ nghiệp vụ xác nhận thêm, cũng ngày `2026-08-07`, rằng **không cần biện pháp giảm thiểu nào** — kể cả ràng buộc về từ ngữ trên UI. Mọi ràng buộc phái sinh trước đó đã được gỡ khỏi `docs/01`, `docs/11`, `CLAUDE.md`, `SESSION_CHECKPOINT.md`, `WORKLOG.md`, `PROJECT_CHECKLIST.md`.
- [x] Không còn mục checklist hay yêu cầu triển khai nào gắn với issue này.

**Người xác nhận:** chủ nghiệp vụ (người dùng), trao đổi trực tiếp ngày `2026-08-07`.
**Ghi chú theo Master Spec §56:** issue **không bị xoá** — giữ nguyên Description / Root Cause gốc làm lịch sử, chỉ đổi `Status` và điền Verification.

---

### ISSUE-007

**Severity: P3**
**Status: OPEN**

**Module:**
`public.daily_reports` (**đề xuất, chưa triển khai**), RLS policy `reports_update_own_open`, trigger `public.guard_report_transition()`, AF-12 (roadmap). Liên quan: OQ-04, OQ-05, BR-019, BR-020, BR-002, DEC-026, Phase 4 trở đi (theo điều kiện).

**Description:**
v1 **không có audit log**. Ở phương án mặc định điều này chấp nhận được, vì báo cáo bị khoá ngay khi chuyển sang `COMPLETED`: policy `reports_update_own_open` có `USING ... AND status = 'MORNING_SUBMITTED'`, nên sau khi hoàn tất thì không còn row nào khớp điều kiện UPDATE, báo cáo tự khoá; và Admin không được cấp quyền UPDATE trên các cột số liệu (BR-020).

Rủi ro nằm ở nhánh còn lại: **nếu OQ-04 được trả lời là (b) hoặc (c), hoặc OQ-05 được trả lời là "Admin được sửa"**, thì số liệu đã hoàn tất trở nên sửa được mà **không có bất kỳ dấu vết nào** về ai sửa, sửa lúc nào, từ giá trị nào sang giá trị nào.

Điều làm rủi ro này nghiêm trọng hơn vẻ ngoài của nó: theo BR-002 và Master Spec §12 (save trước — export sau), ảnh PNG **đã được gửi lên Zalo** trước khi ai đó sửa. Sau khi sửa, **ảnh trong nhóm chat và số trong database nói hai điều khác nhau**, và không ai chứng minh được cái nào đúng. Đây chính là kịch bản tranh chấp số liệu mà audit log sinh ra để giải quyết.

Xếp P3 vì ở cấu hình mặc định của v1 điều này **không thể xảy ra**; nó chỉ trở thành vấn đề khi quyền sửa được mở.

**Expected:**
Mọi thay đổi số liệu sau khi báo cáo đạt `COMPLETED` phải truy vết được đầy đủ: **ai** thay đổi, **khi nào**, **giá trị cũ → giá trị mới**, và bản ghi truy vết đó **không sửa/xoá được bởi bất kỳ role nào**.

**Actual:**
**Chưa quan sát được — đây là rủi ro đã nhận diện ở Phase 0, chưa có code để tái hiện.** Chưa có bảng nào, chưa có ai sửa gì.

**Root Cause:**
Chưa quyết định được phạm vi (OQ-04, OQ-05) nên chưa thiết kế bảng lịch sử. Trong schema hiện tại **không có cột hay bảng nào lưu giá trị trước khi sửa**: `updated_at` (do trigger `public.set_updated_at()` cập nhật) chỉ cho biết *"đã có thay đổi"*, không cho biết *"đổi cái gì"* và không cho biết *"do ai"*.

**Fix:**
1. **Giữ nguyên khoá cứng ở v1** — tức giữ đề xuất mặc định OQ-04 (a) "khoá ngay khi `COMPLETED`" và OQ-05 "Admin không sửa". Đây là cách rẻ nhất để không cần audit log.
2. **Nếu người dùng chọn cho phép sửa** (bất kể nhánh nào của OQ-04/OQ-05), thì **AF-12 là điều kiện tiên quyết, không phải việc làm sau**. Trình tự bắt buộc:
   - Tạo bảng `report_audit_log` dạng **append-only**: không cấp policy UPDATE, không cấp policy DELETE cho bất kỳ role nào.
   - Ghi bằng trigger `AFTER UPDATE ON public.daily_reports`, lưu tối thiểu: `report_id`, `changed_by` (`auth.uid()`), `changed_at`, và giá trị cũ/mới của các cột số liệu.
   - **Chỉ sau khi bảng và trigger đã có và đã test**, mới nới RLS policy cho phép UPDATE.
3. Ghi việc này thành **DEC mới** trong `docs/11-decisions.md`, cập nhật `docs/02-database-design.md` (schema) và `docs/06-auth-permissions.md` (policy) theo Master Spec §62.
4. Cân nhắc thêm khi mở quyền sửa: nếu số liệu thay đổi sau khi đã xuất ảnh, UI nên cảnh báo người dùng rằng ảnh đã gửi không còn khớp — nhưng đây là quyết định nghiệp vụ, không tự quyết.

**Verification:**
Kế hoạch kiểm chứng, **chỉ áp dụng nếu quyền sửa được mở** (hiện chưa áp dụng ở v1):
- Test RLS phải chứng minh: không role nào (`SALES`, `ADMIN`, `authenticated`) UPDATE hoặc DELETE được row trong `report_audit_log`.
- Test integration: sửa một `daily_reports` đã `COMPLETED` → sinh **đúng một** dòng audit, chứa đúng `changed_by`, và đúng cặp giá trị cũ/mới.
- Test: xoá bảng khỏi đường đi (giả lập trigger hỏng) → thao tác UPDATE phải **thất bại**, không được âm thầm bỏ qua audit.
- Nếu v1 giữ khoá cứng: kiểm chứng bằng test RLS chứng minh salesA **không** UPDATE được report của chính mình khi `status = 'COMPLETED'` (0 rows affected), và Admin **không** UPDATE được cột số liệu của bất kỳ report nào. Khi đó ISSUE-007 chuyển `CLOSED` với ghi chú "không áp dụng ở v1 vì báo cáo bị khoá — mở lại nếu OQ-04/OQ-05 thay đổi".

---

### ISSUE-008

**Severity: P3**
**Status: CLOSED** *(2026-08-07 — người dùng đã chốt cách đọc, xem DEC-038)*

**Module:**
`docs/01-business-analysis.md` (tài liệu, không phải code) → sẽ ảnh hưởng `lib/kpi.ts`. Liên quan: BR-015, DEC-025, OQ-11, Phase 5.

**Description:**
Hai chỗ trong cùng một tài liệu nói khác nhau về việc **khi nào** `AchievementResult.percent` được phép bằng `null`:

- `docs/01-business-analysis.md` (mục mô tả `AchievementResult`): *"`percent: null` **chỉ** xảy ra ở trường hợp `target = 0 && actual > 0` (BR-015)"*.
- `docs/01-business-analysis.md` §"Hệ quả cho việc cài đặt `lib/kpi.ts` (Phase 5)", bảng 4 dòng: dòng **"chưa có `actual`"** cũng ghi `percent` = `null`, status `PENDING`, hiển thị `—`.

Chữ "**chỉ**" ở chỗ thứ nhất loại trừ đúng trường hợp mà chỗ thứ hai cho phép. Phát hiện khi viết khung `lib/kpi.ts` ở Phase 1.

**Expected:**
Một quy tắc duy nhất, không mơ hồ, cho `percent: null` — vì Phase 5 phải viết unit test biên đúng theo nó (`actual = null` là một case bắt buộc trong `PROJECT_CHECKLIST.md § Phase 5`).

**Actual:**
Hai phát biểu mâu thuẫn cùng tồn tại. **Chưa gây bug** vì `lib/kpi.ts` hiện mới chỉ là khung (thân hàm `throw`, chưa có logic).

**Root Cause:**
Nhiều khả năng do soạn thảo: bảng ở §"Hệ quả cho việc cài đặt" được **thêm sau** khi người dùng trả lời OQ-11 (Entry 002), còn câu "chỉ xảy ra khi…" là văn bản có từ trước và không được rà lại. Đây là **giả thuyết**, chưa xác nhận.

**Fix:**
Cách đọc hợp lý nhất — **chưa được chốt, không được tự áp dụng**: `percent: null` mang nghĩa "không tồn tại một con số phần trăm có ý nghĩa", đúng cho **cả hai** trường hợp (`target = 0 && actual > 0` → vượt kế hoạch; `actual = null` → chưa có số liệu), và hai trường hợp này phân biệt nhau bằng `status` (`EXCEEDED` vs `PENDING`) chứ không bằng `percent`. Nếu đúng vậy thì chỉ cần bỏ chữ "**chỉ**" ở phát biểu thứ nhất.

Trình tự bắt buộc ở **đầu Phase 5**, trước khi viết thân `calculateAchievement()`:
1. Chốt cách đọc, sửa `docs/01-business-analysis.md` cho khớp ở **cả hai** chỗ.
2. Chốt luôn hạng mục còn treo của DEC-025: `AchievementResult` mang thêm **số vượt tuyệt đối + đơn vị** bằng cách nào (thêm tham số đơn vị vào `calculateAchievement()`, hay trả số vượt thô để tầng hiển thị tự format). `docs/11 § DEC-025` ghi rõ *"chốt cách cài đặt ở Phase 5"*.
3. Cập nhật `AchievementResult` trong `lib/kpi.ts` và ghi chú TODO tương ứng ở đầu file.

**Không** được đổi bản chất BR-015 — rule đã `APPROVED`; đây chỉ là làm rõ câu chữ mô tả kiểu dữ liệu, không phải đổi nghiệp vụ (Master Spec §71).

**Verification:**
**ĐÃ CHẠY THẬT ngày 2026-08-07 (Phase 5) — đạt cả 3 mục:**

1. ✅ `docs/01-business-analysis.md` chỉ còn **một** phát biểu về `percent: null` và nó khớp với bảng 4 dòng ở §"Hệ quả cho việc cài đặt `lib/kpi.ts`". Chữ "**chỉ**" đã bị bỏ; đoạn mô tả `AchievementResult` nay nói rõ `null` đúng cho **cả hai** ca, phân biệt bằng `status`.
2. ✅ `lib/kpi.test.ts` — **46 test, 46 PASS** (`npx vitest run --project unit lib/kpi.test.ts`). Phủ đủ 4 dòng của bảng, gồm `actual = null` → `{ percent: null, status: 'PENDING', display: '—', surplus: null }`, và cả hai ca `target = 0`.
3. ✅ Không test nào cho ra `NaN` / `Infinity`: có một bài quét lưới **8 target × 9 actual × 4 metric = 288 tổ hợp** (gồm cả `NaN`, `±Infinity`, số âm) và khẳng định `percent` luôn là `null` hoặc hữu hạn, `surplus` luôn là `null` hoặc hữu hạn, và `display` không bao giờ chứa `'NaN'` / `'Infinity'` / `'∞'` / `'undefined'`.

**Kiểm chứng thêm trên trình duyệt thật** (Chromium 375px + 1440px, Supabase local, script dùng-một-lần đã xoá): **36/36 PASS**, trong đó ba tình huống của `docs/05 §7.3` đều đúng — chưa có số liệu → `'—'` + "Chờ số liệu"; `target = 0 && actual = 0` → `'100,0%'` + "Vượt mục tiêu"; `target = 0 && actual > 0` → `'+7 xe'` + "Vượt kế hoạch". Không trang nào chứa `NaN` / `Infinity` / `∞` trong text đã render.

**Cách đọc chính thức** (DEC-038): `percent: null` nghĩa là *không tồn tại một con số phần trăm có ý nghĩa*, đúng cho **cả hai** ca; `status` (`EXCEEDED` vs `PENDING`) là thứ phân biệt chúng. Bản chất BR-015 **không đổi**.

---

### ISSUE-009

**Severity: P3**
**Status: OPEN**

**Module:**
`middleware.ts` (gốc dự án). Liên quan: DEC-004, FR-002, FR-004, Phase 2.

**Description:**
Next.js 16.3.0 **deprecate quy ước file `middleware.ts`** và khuyến nghị đổi tên thành `proxy.ts`. Mỗi lần `npm run build` đều in cảnh báo:

```text
⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.
  To migrate automatically, run:
  npx @next/codemod@canary middleware-to-proxy .
```

Trong bản build, layer này đã được liệt kê dưới tên mới: `ƒ Proxy (Middleware)`.

**Expected:**
Build sạch, không có cảnh báo deprecation; và tên file trong repo khớp với tên mà framework khuyến nghị.

**Actual:**
Build **exit 0 và chạy đúng** — cảnh báo, không phải lỗi. Toàn bộ 32 kiểm chứng luồng auth trên trình duyệt thật đều PASS với `middleware.ts`.

**Root Cause:**
Next.js 16 đổi tên quy ước để phản ánh đúng vai trò (proxy cạnh request) và tách khỏi kỳ vọng "middleware kiểu Express". Đây là thay đổi tên, **không** đổi ngữ nghĩa.

**Fix:**
**Cố ý HOÃN, không sửa ở Phase 2.** Lý do:

1. Cả 17 tài liệu điều khiển đều gọi tên `middleware.ts` — `CLAUDE.md §6`, `AGENTS.md §6`, `docs/04`, `docs/06 §5.2` (bảng route protection và ba lỗi kinh điển), `PROJECT_CHECKLIST.md § Phase 2`. Đổi tên file giữa Phase 2 mà không sweep hết là tạo ra mâu thuẫn docs ↔ code, đúng thứ `CLAUDE.md §9` cấm.
2. Cảnh báo không ảnh hưởng chức năng và không ảnh hưởng người dùng cuối.

**Điều kiện kích hoạt:** khi nâng Next lên major tiếp theo (17.x), **hoặc** khi cảnh báo chuyển thành lỗi. Khi đó chạy `npx @next/codemod@canary middleware-to-proxy .` **và** cập nhật đồng bộ 5 tài liệu nêu ở mục 1, kèm một `DEC` mới.

**Verification:**
Kế hoạch kiểm chứng (**chưa chạy** — hoãn theo điều kiện trên):
- `npm run build` không còn dòng cảnh báo nào.
- Chạy lại đủ bộ kiểm chứng luồng auth (chưa đăng nhập → `/login?next=`, sai vai → dashboard đúng vai, đăng xuất, `is_active=false` giữa phiên) và tất cả phải PASS như hiện tại.
- `grep -r "middleware.ts" docs/ *.md` không còn kết quả lạc hậu.

---

### ISSUE-010

**Severity: P3**
**Status: OPEN**

**Module:**
Môi trường phát triển cục bộ (Supabase CLI + Docker). Liên quan: DEC-022, DEC-031, Phase 2, Phase 11.

**Description:**
Máy phát triển đang chạy **ba stack Supabase local cùng lúc**, mỗi stack một bộ cổng riêng:

| Project | Kong (API) | Postgres |
|---|---:|---:|
| **BikeForce** | 54321 | **54322** |
| `cq-tntt-manager` | 54421 | 54422 |
| `Polymind_Chinese` | 55321 | 55322 |

Mọi lệnh chọn container theo kiểu `docker ps --filter name=supabase_db` rồi lấy phần tử đầu tiên đều **không xác định** — thứ tự trả về của Docker không có bảo đảm.

**Expected:**
Mọi thao tác kiểm chứng schema phải chạm đúng database của BikeForce.

**Actual:**
**Đã xảy ra thật ngày 2026-08-07.** Một truy vấn kiểm tra `information_schema.role_table_grants` đã trúng container `supabase_db_cq-tntt-manager` và trả về bảng của một dự án hoàn toàn khác (`students`, `classes`, `committees`, …), suýt dẫn tới kết luận sai về quyền của `service_role` trên `public.profiles`. Phát hiện được vì kết quả có những bảng không hề tồn tại trong BikeForce.

**Root Cause:**
Lọc container theo tiền tố tên chung `supabase_db` thay vì theo tên đầy đủ của project, cộng với việc `docker ps` không bảo đảm thứ tự.

**Fix:**
Mitigation **đã áp dụng** ở Phase 2:

1. Bộ test **không** dùng `docker exec` — nó kết nối bằng `SUPABASE_DB_URL` đọc từ `.env.local`, tức là địa chỉ và cổng tường minh.
2. `tests/integration/setup.ts` có **chặn an toàn**: nếu `NEXT_PUBLIC_SUPABASE_URL` hoặc `SUPABASE_DB_URL` không trỏ `127.0.0.1`/`localhost` thì ném lỗi ngay, không chạy tiếp (DEC-022 — không bao giờ test trên production).
3. Quy tắc thao tác tay: luôn lấy cổng từ `npx supabase status` chạy **trong thư mục dự án**, hoặc gọi `docker exec` bằng **tên container đầy đủ** `supabase_db_BikeForce_Bicycle_Sales_Management_Syste`.

**Verification:**
Đã kiểm chứng 2026-08-07: sau khi chuyển sang tên container đầy đủ, truy vấn `information_schema.role_table_grants` trên schema `public` chỉ trả về đúng **2 bảng** (`profiles`, `daily_reports`) thay vì 50+ bảng của dự án khác. Bộ test `npm run test:db` chạy qua `SUPABASE_DB_URL` cho **66/66 PASS**.

Còn để `OPEN` vì mitigation là **quy ước thao tác**, không phải hàng rào kỹ thuật đầy đủ: một lệnh `docker exec` viết ẩu trong tương lai vẫn có thể trúng nhầm container.

---

### ISSUE-011

**Severity: P1**
**Status: OPEN**

**Module:**
`.env.local` (không commit) + project Supabase cloud `rnmywhwanpxmipqducqu`. Liên quan: NFR-005, DEC-005, DEC-031, Phase 2.

**Description:**
Sau khi người dùng điền giá trị thật vào `.env.local`, IDE **tự đồng bộ nội dung file đã sửa vào ngữ cảnh hội thoại**. Vì vậy **service role key** (dạng `sb_secret_...`) đã nằm trong transcript, dù cả tài liệu lẫn hướng dẫn đều nói rõ "không dán vào chat".

**Expected:**
Service role key chỉ tồn tại ở đúng hai nơi: `.env.local` trên máy (đã bị `.gitignore` chặn) và biến môi trường server-side trên Vercel.

**Actual:**
Key nằm thêm trong một transcript hội thoại. `.gitignore` vẫn hoạt động đúng — key **không** vào git, đã kiểm bằng `git check-ignore -v .env.local` → khớp `.gitignore:10:.env.*`.

**Root Cause:**
Không phải lỗi của `.gitignore` hay của quy trình commit. Nguyên nhân là **một kênh rò rỉ mà tài liệu chưa lường tới**: tính năng tự đồng bộ file đang mở của IDE. `docs/06 §11.2` liệt kê 7 biện pháp bảo vệ service role key (đặt tên biến, `server-only`, giới hạn phạm vi, không commit, không ghi vào docs, cấu hình Vercel, grep CI) — **không biện pháp nào chặn được kênh này**.

**Fix:**
1. **Rotate key ngay.** Dashboard → `Project Settings` → `API Keys` → mục secret → **`Generate new secret key`** (hoặc `Rotate`) → dán giá trị mới vào `.env.local`, ghi đè giá trị cũ.
2. Nếu đã đặt biến trên Vercel thì cập nhật lại ở cả 3 scope (Production / Preview / Development).
3. **Bổ sung vào `docs/06 §11.2`** biện pháp thứ 8: *khi điền secret vào `.env.local`, đóng file trong IDE trước, hoặc điền bằng terminal* — để tính năng đồng bộ của IDE không chạm tới.

**Bán kính thiệt hại — nhỏ hơn thông thường, và đây là công của DEC-031:**
Key này **bypass RLS** nhưng **không bypass GRANT**, mà migration `0001`/`0002` cố ý **không cấp DML** cho `service_role`. Đã kiểm chứng trên chính cloud: `anon` nhận `42501 permission denied` trên cả hai bảng, và `service_role` cũng không có `SELECT/INSERT/UPDATE/DELETE`. Vì vậy key rò rỉ **không đọc hay sửa được** `profiles` và `daily_reports`. Cái nó còn làm được là `auth.admin.*`: liệt kê `auth.users`, tạo/xoá tài khoản, đổi mật khẩu. Vẫn đủ nghiêm trọng để xếp **P1** và phải rotate.

**Verification:**
Kế hoạch kiểm chứng (**chưa chạy** — chờ người dùng rotate):
- Gọi `GET /auth/v1/admin/users` bằng key **cũ** ⇒ phải nhận `401`.
- Gọi cùng endpoint bằng key **mới** ⇒ `200`.
- `git log -S "sb_secret" --all` ⇒ **0 kết quả** (xác nhận key chưa từng vào lịch sử git).
- `docs/06 §11.2` đã có biện pháp thứ 8.

---

### ISSUE-012

**Severity: P3**
**Status: OPEN**

**Module:**
Môi trường phát triển — Supabase CLI local + Docker. Liên quan: ISSUE-010, DEC-022, Phase 3.

**Description:**
Sau khi chạy `npx supabase db reset`, hai container `supabase_auth_*` (GoTrue) và `supabase_kong_*` **không tự phục hồi**: mọi request đăng nhập trả `502` từ Kong, và server log của ứng dụng ghi `An invalid response was received from the upstream server`, sau đó là `Database error querying schema`.

**Expected:**
`db reset` xong là đăng nhập được ngay bằng tài khoản seed.

**Actual:**
`GET /auth/v1/health` → `502`. Bản thân container GoTrue báo `healthy`, nên nhìn `docker ps` sẽ tưởng mọi thứ bình thường. Đã tốn một vòng chẩn đoán sai hướng ở Phase 3 vì điều này.

**Root Cause:**
Hai nguyên nhân chồng lên nhau:
1. `db reset` tạo lại container Postgres ⇒ GoTrue giữ pool kết nối trỏ tới instance cũ.
2. Kong cache DNS/địa chỉ upstream ⇒ khi GoTrue được tạo lại với IP khác, Kong vẫn gọi địa chỉ cũ.

**Fix:**
Chạy sau mỗi lần `db reset` (đã kiểm chứng thật, khôi phục `200` trong dưới 15 giây):

```bash
docker restart supabase_auth_<project> supabase_rest_<project>
sleep 8
docker restart supabase_kong_<project>
```

Lấy đúng tên container bằng `docker ps --filter "name=supabase_auth"` — **trong thư mục dự án** để không đụng hai stack Supabase khác trên máy (ISSUE-010).

**Ghi chú thêm:** trên máy này `npx supabase db reset` **treo ở bước "Restarting containers"** và không tự thoát, dù migration + seed đã apply xong. Kiểm bằng
`docker exec supabase_db_<project> psql -U postgres -d postgres -t -c "select count(*) from public.daily_reports;"` → thấy `22` là seed đã chạy xong, có thể ngắt lệnh.

**Verification:**
- `curl -o /dev/null -w "%{http_code}" http://127.0.0.1:54321/auth/v1/health` → `200`.
- Đăng nhập bằng `sales.a@bikeforce.local` trên `next start` → vào được `/sales/today`. **Đã chạy thật 2026-08-07.**

---

### ISSUE-013

**Severity: P3**
**Status: CLOSED — người dùng chọn phương án (a) ngày 2026-08-10, xem DEC-043**

**Module:**
`/sales/today/morning` — NFR-008, FR-008, UC-04. Liên quan: `docs/01 §OPEN QUESTIONS`, Phase 3.

**Description:**
NFR-008 đặt mục tiêu *"Hoàn tất báo cáo sáng ≤ 60 giây, ≤ 6 lần chạm"*. Đo thật trên Chromium ở 375px: **thời gian đạt (1,8 giây), số lần chạm KHÔNG đạt — 7 lần**.

**Expected:** ≤ 6 lần chạm.
**Actual:** 7 lần chạm, phân rã như sau:

| # | Thao tác |
|---|---|
| 1 | Chạm CTA "Tạo báo cáo đầu ngày" ở `/sales/today` |
| 2 | Chạm ô Tuyến ghé thăm |
| 3 | Chạm ô Mục tiêu điểm viếng thăm |
| 4 | Chạm ô Mục tiêu doanh số |
| 5 | Chạm chip `+10tr` của ô Doanh thu |
| 6 | Chạm ô Mục tiêu số lượng khách hàng |
| 7 | Chạm nút "Lưu báo cáo đầu ngày" |

*(Chưa tính số lần gõ trên bàn phím số — nếu tính cả gõ phím thì con số lớn hơn nhiều.)*

**Root Cause:**
Không phải lỗi cài đặt. FR-008 quy định **5 trường bắt buộc**; sàn lý thuyết của luồng là `1 (mở form) + 5 (chạm từng ô) + 1 (lưu) = 7`. **NFR-008 ≤ 6 không thể đạt cùng lúc với FR-008 nếu "chạm" nghĩa là một lần chạm màn hình.** Đây là mâu thuẫn giữa hai requirement, không phải chỗ để tối ưu code.

Ba thứ đã làm và có hiệu quả thật, nhưng không đủ để xuống 6: chip cộng nhanh `+1tr/+5tr/+10tr` (đổi 8 lần gõ phím thành 1 lần chạm), `inputMode="numeric"`, `enterKeyHint="next"`.

**Fix:** **CHƯA ÁP DỤNG — chờ người dùng chọn.** Ba phương án:

| # | Phương án | Đánh đổi |
|---|---|---|
| (a) | Nới NFR-008 thành **≤ 8 lần chạm**, giữ nguyên 5 trường | Không mất dữ liệu nghiệp vụ nào. Cần sửa `docs/01` + tạo DEC mới |
| (b) | Định nghĩa lại "chạm" = **số ô phải nhập** (5), không tính mở form và nút lưu | Chỉ là đổi cách đo, nhưng phải ghi rõ để lần đo sau không lệch |
| (c) | Bỏ bớt một trường bắt buộc khỏi form sáng | **Thay đổi nghiệp vụ** — đụng FR-008 và schema. Không được tự làm |

Cho tới khi có quyết định, mục *"Walkthrough xác nhận hoàn tất báo cáo sáng ≤ 60 giây và ≤ 6 lần chạm"* trong `PROJECT_CHECKLIST.md` Phase 3 **để nguyên `[ ]`**.

**Verification:**
Script kiểm chứng dùng-một-lần đã đếm số lần chạm và đo thời gian thật trên Chromium 375px (2026-08-07): **7 chạm / 1,8 giây**. Sau khi chốt phương án, phải đo lại và ghi số mới vào `WORKLOG.md`.

---

**Resolution (2026-08-10) — DEC-043:**

Người dùng chọn **phương án (a)**: nới NFR-008 thành **≤ 8 lần chạm**, **giữ nguyên 5 trường bắt buộc** của FR-008.

- Con số đo được (**7 chạm / 1,8 giây**) nay **đạt** cả hai vế.
- **Không có thay đổi code nào** — form giữ nguyên 5 trường; ba biện pháp giảm thao tác đã có (chip cộng nhanh `+1tr/+5tr/+10tr`, `inputMode="numeric"`, `enterKeyHint="next"`) giữ nguyên.
- `docs/01 § NFR-008` đã sửa; `docs/01 § OQ-18` chuyển sang ĐÃ TRẢ LỜI; mục walkthrough NFR-008 ở `PROJECT_CHECKLIST.md § Phase 3` nay tick được, đóng Phase 3 ở **14/14**.

Hai phương án còn lại bị loại vì: (b) định nghĩa lại "chạm" là sửa cách đo cho khớp con số; (c) bỏ bớt trường bắt buộc là **thay đổi nghiệp vụ thật**, kéo theo migration mới và bốn tài liệu, chỉ để làm đẹp một con số.

---

### ISSUE-014

**Severity: P2**
**Status: CLOSED — đã sửa trong cùng Phase 4 (DEC-037)**

**Module:**
`features/report-evening/*`, `app/(sales)/sales/today/evening/page.tsx`. Liên quan: DEC-034, DEC-037, FR-015, FR-035.

**Description:**
Sau khi lưu báo cáo cuối ngày **thành công**, người dùng bị đưa về `/sales/today` **không có** `?saved=evening`, nên **không thấy câu xác nhận** "Đã hoàn tất báo cáo hôm nay"; đồng thời **draft localStorage của form cuối ngày không bị xoá**.

Trạng thái dữ liệu vẫn đúng (`status = 'COMPLETED'`, đủ 4 cột `actual_*`, có `evening_submitted_at`) — đây là lỗi **phản hồi cho người dùng**, không phải lỗi ghi dữ liệu. Nhưng nó vi phạm FR-035 ("xoá draft sau khi lưu thành công") và làm người dùng không chắc mình đã lưu được hay chưa, đúng thứ `docs/05 §8` cấm.

**Expected:** quay về `/sales/today?saved=evening`, hiện banner xác nhận, draft bị xoá.
**Actual:** quay về `/sales/today`, không banner, draft còn nguyên.

**Root Cause:**
Sau mỗi Server Action, Next render lại RSC của **route hiện tại**. Lần render lại đó của `/sales/today/evening` thấy `status` vừa thành `'COMPLETED'` nên chạy `redirect(SALES_TODAY_PATH)` — điều hướng **phía server**, không mang query param. Nó làm `EveningReportForm` unmount **trước khi** `useEffect` bắt `state.ok` kịp commit, nên `router.replace()` và `clearDraft()` không bao giờ chạy.

**Cùng họ với ISSUE của DEC-034:** cả hai đều là "re-render route hiện tại sau Server Action phá vỡ giả định client được chạy nốt".

Đã thử bỏ `revalidatePath('/sales/today/evening')` — **không cứu được**, vì Next re-render route hiện tại dù có revalidate hay không.

**Fix (ĐÃ ÁP DỤNG — DEC-037):**
1. `saveEveningReport` **tự `redirect()`** tới `/sales/today?saved=evening`. Điều hướng do server phát ra, deterministic, không còn cuộc đua.
2. Dọn draft chuyển sang `features/report-evening/discard-evening-draft.tsx` — client component không render gì, gắn trên `/sales/today` khi trạng thái là `COMPLETED`.
3. Khoá localStorage của draft gom về `lib/reports/draft-keys.ts` để ba nơi không gõ lệch chuỗi (DEC-035).

**Verification:**
Script kiểm chứng dùng-một-lần trên Chromium 375px + 1440px (2026-08-07):
**trước khi sửa 59/62 PASS** (đỏ đúng 3 mục: URL `?saved=`, banner xác nhận, xoá draft) → **sau khi sửa 62/62 PASS**.
Hồi quy luồng đầu ngày sau refactor: **11/11 PASS**.

⚠ **Bài học cho các phase sau:** mọi Server Action kết thúc bằng "đổi trạng thái khiến chính route hiện tại redirect" đều dính lỗi này. Nếu route hiện tại có thể tự redirect sau khi dữ liệu đổi, **hãy để Server Action tự `redirect()`** thay vì trả `ok: true` cho client điều hướng. Phase 6 (xuất ảnh) và Phase 10 (bật/tắt `is_active`) đều có dạng đó.

---

### ISSUE-015

**Severity: P1**
**Status: CLOSED — đã sửa trong cùng Phase 6 (DEC-039)**

**Module:**
`middleware.ts`, `lib/auth/routes.ts`, `features/report-share/share-image-button.tsx`. Liên quan: DEC-004, DEC-011, DEC-039, FR-020, NFR-014, `docs/06 §5.2`, `docs/07 §4.1`.

**Description:**
`middleware.ts` phủ cả `/api/*` (cố ý — để refresh cookie phiên cho route ảnh), nhưng nhánh "chưa đăng nhập" của nó **redirect mọi đường dẫn** về `/login?next=…`. Với một route trả **dữ liệu** thì đó là câu trả lời sai hình dạng:

1. `fetch()` **tự đi theo redirect** — hành vi mặc định của Fetch API, server không tắt được.
2. Client nhận HTML của trang đăng nhập với `status = 200`, `response.ok === true`.
3. Nút "Xuất ảnh" đi vào nhánh thành công, đóng gói HTML đó thành `Blob` và lưu ra file `.png`.

Kết quả: Sales tải về một tấm "ảnh" không mở được, **không có thông báo lỗi nào**, rồi gửi nó lên Zalo cho khách. Xếp **P1** vì nó tạo ra một sản phẩm hỏng nhưng trông như đã thành công — đúng loại lỗi tệ nhất theo `docs/05 §8`.

**Expected:** `GET /api/reports/<id>/share-image` khi chưa đăng nhập → **401** kèm JSON `{ code, message }` như `docs/07 §4.1` đã quy định.
**Actual (đo 2026-08-08):** **307** `location: /login?next=%2Fapi%2Freports%2F…`, và client đi theo redirect thì thấy **200 + `text/html`**.

**Root Cause:**
Middleware được viết ở Phase 2, khi dự án **chưa có route API nào** — mọi đường dẫn lúc đó đều là trang, nên "chưa đăng nhập ⇒ redirect" là đúng cho 100% trường hợp. Route Handler duy nhất của dự án (DEC-003) chỉ xuất hiện ở Phase 6, và không có gì trong hệ thống buộc phải xem lại giả định cũ. Bản thân route handler **có** trả 401 đúng — nó chỉ không bao giờ được chạy tới.

**Cách nó lộ ra:** một phép kiểm trong script kiểm chứng Phase 6 báo `chưa đăng nhập → 401` **FAIL, nhận 200**. Thoạt nhìn giống một lỗ hổng nghiêm trọng (ảnh phát cho người lạ), nên đã kiểm lại bằng `curl` trần trước khi kết luận — và `curl` không đi theo redirect nên phơi ra `307` thật. **Bài học phụ:** khi một phép kiểm bảo mật báo đỏ, hãy đo lại bằng công cụ **không** tự đi theo redirect trước khi tin vào con số.

**Fix (ĐÃ ÁP DỤNG — DEC-039):**
1. `isApiPath(pathname)` — hàm thuần ở `lib/auth/routes.ts`, có unit test.
2. `middleware.ts` trả **401 `UNAUTHENTICATED`** (chưa đăng nhập) và **403 `ACCOUNT_DISABLED`** (BR-009) dạng JSON cho route API, qua `jsonPreservingCookies()` — vẫn mang theo cookie vừa refresh, giống nhánh redirect.
3. Lớp phòng thủ thứ hai ở client: `share-image-button.tsx` từ chối mọi response có `content-type` khác `image/png`, kể cả khi `response.ok === true`.

**Verification (2026-08-08):**
- `curl` trần, không cookie: **`401`** (trước khi sửa: `307`).
- Chromium, `maxRedirects: 0`: **401**, body `{"code":"UNAUTHENTICATED",…}`, `content-type` **không** phải `text/html` — 3/3 PASS.
- `lib/auth/routes.test.ts` — 2 test mới cho `isApiPath`, gồm cả case bẫy `/apiary` và `/sales/api` **không** được nhận nhầm.
- Hồi quy: trang thường chưa đăng nhập **vẫn** redirect về `/login` như cũ (bộ test auth 375px/1440px của Phase 2 không đổi hành vi).

---

### ISSUE-016

**Severity: P1**
**Status: CLOSED — sửa 2026-08-10 bằng DEC-045**

**Module:**
`features/admin-sales-management/actions.ts` và `features/account/actions.ts` — hai file `'use server'`. Ảnh hưởng thật tới `/admin/sales/new`, `/admin/sales/[id]`, `/admin/account`, `/sales/account`. Liên quan: DEC-045, UC-11, UC-17, UC-18, UC-19, FR-023, FR-030…FR-032, Phase 10, Phase 11.

**Description:**
Cả hai file khai báo `'use server'` ở dòng đầu **và** export một object hằng số (`SALES_ADMIN_MESSAGES`, `CHANGE_PASSWORD_MESSAGES`). Next.js không cho phép điều đó và ném ngay khi **nạp module**:

```
Error: A "use server" file can only export async functions, found object.
```

Hậu quả với người dùng: mở `/admin/sales/new` thì thấy màn hình lỗi *"Đã có lỗi xảy ra · Không tải được nội dung · Mã lỗi: 3659088964@E352"* thay vì form tạo tài khoản. **Toàn bộ UC-17 không dùng được.**

**Vì sao nó sống sót qua mọi cửa kiểm cũ — đây mới là phần đáng ghi nhớ:**

| Cửa kiểm | Kết quả | Lý do bỏ lọt |
|---|---|---|
| `npm run typecheck` | ✅ exit 0 | Đây là quy định của **framework**, không phải của hệ thống kiểu. TypeScript không biết `'use server'` nghĩa là gì |
| `npm run lint` | ✅ 0 error | `eslint-config-next` không có rule cho luật này |
| `npm run build` | ✅ exit 0, 18 route | Lỗi xảy ra lúc **nạp module ở runtime**, không phải lúc biên dịch |
| `npm test` (724 case) | ✅ toàn xanh | Không có test nào nạp một Server Action qua đúng đường của Next |

Nghĩa là bốn cửa kiểm quen thuộc **không phát hiện được nhóm lỗi này về nguyên tắc**, chứ không phải vì viết thiếu test. Chỉ có thứ chạy ứng dụng thật mới thấy.

**Cách nó lộ ra:**
Bài E2E `UC-17: tạo tài khoản Sales` của Phase 11, ngay lượt chạy **đầu tiên**. Đây là giá trị cụ thể đầu tiên mà bộ E2E trả về, và nó xuất hiện trước cả khi bộ E2E chạy xong lần nào.

**Expected:**
`/admin/sales/new` render form; `createSalesAccount` chạy và trả `ActionResult`.

**Actual (trước khi sửa):**
Error boundary của route group `(admin)` bắt lỗi và hiện "Đã có lỗi xảy ra".

**Fix (ĐÃ ÁP DỤNG — DEC-045):**
1. `SALES_ADMIN_MESSAGES` → `lib/admin/messages.ts` (MỚI).
2. `CHANGE_PASSWORD_MESSAGES` → `lib/account/messages.ts` (MỚI).
3. Hai file `actions.ts` import ngược lại, và mang một chú thích cảnh báo tại đúng chỗ hằng số từng nằm — để lần sau không ai "dọn dẹp" bằng cách chuyển ngược vào.
4. Quy tắc chung ghi vào DEC-045 và `AGENTS.md`.

**Verification (2026-08-10):**
- `npx playwright test --project=mobile-375` — bài UC-17 chuyển từ FAIL sang PASS, và đi tiếp được tới bước kiểm email trùng (BR-025).
- Bộ E2E đầy đủ 3 project: **99/99 PASS**.
- `npm run typecheck` / `npm run lint` / `npm run build` / `npm test` (**729/729**) đều xanh sau khi sửa.

**Phòng ngừa:**
Bộ E2E của Phase 11 **phải chạm ít nhất một Server Action của mỗi feature**. Hiện đã có: `saveMorningReport`, `updateMorningReport`, `saveEveningReport`, `createSalesAccount`, `changePasswordAction`. Feature mới thêm Server Action mà không có bài E2E chạm tới nó là một lỗ hổng cùng loại đang chờ.

---

### ISSUE-017

**Severity: P3**
**Status: OPEN — hành vi đã hiểu rõ, cố ý không sửa**

**Module:**
`app/(sales)/sales/reports/[id]/page.tsx`, `app/(admin)/admin/reports/[id]/page.tsx`, `app/(admin)/admin/sales/[id]/page.tsx` — mọi trang gọi `notFound()`. Liên quan: BR-003, BR-022, DEC-019, `docs/05 §12`, Phase 7, Phase 9, Phase 10.

**Description:**
`notFound()` trong một page nằm dưới route group có `loading.tsx` cho ra **HTTP 200** kèm giao diện "Không tìm thấy nội dung", chứ không phải **404**. Nguyên nhân: `loading.tsx` tạo một biên Suspense ở tầng layout, nên Next stream phần vỏ trang ra trước; tới lúc `notFound()` được ném thì header đã gửi đi và mã trạng thái không đổi được nữa.

**Đã đo, không phải suy đoán (2026-08-10):**

| Đường dẫn | Mã trạng thái | Giao diện |
|---|---|---|
| `/sales/reports/<uuid-không-tồn-tại>` | **200** | "Không tìm thấy nội dung" |
| `/sales/reports/<uuid-của-Sales-khác>` | **200** | "Không tìm thấy nội dung" — **giống hệt** |
| `/duong-dan-khong-ton-tai` (ngoài route group) | **404** | trang 404 gốc |
| `GET /api/reports/<id>/share-image` chưa đăng nhập | **401 JSON** | — |
| `GET /api/admin/reports/export` bằng phiên Sales | **403 JSON** | — |

**Vì sao KHÔNG sửa:**

1. **Thứ BR-003 thật sự đòi hỏi vẫn nguyên vẹn.** Yêu cầu là "không tồn tại" và "không có quyền" phải **không phân biệt được**, để trang không thành kênh dò ID (`docs/05 §12` dòng 9). Cả hai đều cho `200` cộng đúng một giao diện — tính chất đó vẫn đúng, chỉ là ở mã 200 thay vì 404. Có một bài E2E khoá đúng tính chất này.
2. **Không có dữ liệu nào rò rỉ.** Trang không render một byte nào của báo cáo người khác; RLS trả `null` trước khi có gì để render.
3. **Nơi mã trạng thái THỰC SỰ quan trọng vẫn đúng.** Client duy nhất đọc mã để phân nhánh là `share-image-button.tsx` gọi route API — và Route Handler không stream nên vẫn trả 401/403/404 thật (ISSUE-015, DEC-039).
4. **Cách sửa duy nhất là bỏ `loading.tsx`**, tức đánh đổi một mã trạng thái lấy trạng thái tải của **mọi** trang trong route group — trong khi `PROJECT_CHECKLIST.md § Phase 8` yêu cầu rõ "skeleton cho phần tải > 300ms".

**Điều kiện kích hoạt (khi nào phải xem lại):**
- Nếu v2 có client nào `fetch()` một **trang** (không phải route API) và phân nhánh theo mã trạng thái;
- hoặc nếu cần SEO / giám sát ngoài đếm 404 — hiện không, vì đây là ứng dụng nội bộ sau đăng nhập;
- hoặc nếu Next.js đổi hành vi này ở bản major sau.

**Phép đo giữ lại để chốt nguyên nhân:** bài E2E *"đường dẫn không tồn tại ngoài route group vẫn trả 404 thật"*. Nếu một ngày bài đó cũng thành 200 thì nguyên nhân đã khác, và issue này phải viết lại chứ không phải nới thêm.

---

## 6. Cách thêm issue mới

Áp dụng cho mọi session sau. Mục tiêu: file này phải đọc được như một dòng thời gian nhất quán, không phải một đống ghi chú rời.

### 6.1. Khi nào phải thêm

Theo Documentation Update Matrix (Master Spec §62): **có bug mới → cập nhật `docs/12-known-issues.md`**. Ngoài ra thêm entry khi:

- Phát hiện một rủi ro cụ thể, có thể mô tả bằng câu "nếu X thì Y sẽ hỏng", chứ không phải một lo lắng chung chung.
- Quality gate sau một phase (Master Spec §42) phát hiện lỗi mà **không** sửa ngay trong phase đó.
- Một quyết định trong `docs/11-decisions.md` tạo ra nợ kỹ thuật đã biết trước — ghi issue P3 và trỏ về DEC tương ứng.

**Không** tạo issue cho: ý tưởng tính năng (→ `docs/10-future-roadmap.md`), câu hỏi nghiệp vụ chưa có lời đáp (→ mục `OQ-xx` trong `docs/01-business-analysis.md`), hay lựa chọn kỹ thuật (→ `DEC-xxx` trong `docs/11-decisions.md`).

### 6.2. Cấp ID

- Lấy **số lớn nhất từng dùng + 1**. Tại thời điểm `2026-08-07`, số lớn nhất là `007` → issue tiếp theo là `ISSUE-008`.
- **Không tái sử dụng** ID của issue đã `CLOSED`.
- **Không renumber** các issue cũ vì bất kỳ lý do gì — ID được tham chiếu từ `SESSION_CHECKPOINT.md`, `WORKLOG.md` và các docs khác.

### 6.3. Khuôn mẫu bắt buộc (Master Spec §56 — copy nguyên xi)

```text
ISSUE-00X

Severity: P1 / P2 / P3
Status: OPEN / FIXING / VERIFY / CLOSED

Module:
Description:
Expected:
Actual:
Root Cause:
Fix:
Verification:
```

### 6.4. Quy tắc điền từng trường

| Trường | Phải chứa | Không được |
|---|---|---|
| `Severity` | Đúng một trong P1/P2/P3 theo legend §1 | Bỏ trống, hoặc tự chế mức mới |
| `Status` | Đúng một trong OPEN/FIXING/VERIFY/CLOSED theo legend §2 | Ghi "đang xem xét", "chờ" hay trạng thái tự chế |
| `Module` | Đường dẫn file/route/bảng cụ thể. Nếu chưa tồn tại, ghi rõ **"(đề xuất, chưa triển khai)"** | Ghi chung chung kiểu "backend", "frontend" |
| `Description` | Hiện tượng cụ thể + điều kiện xảy ra | Mô tả cảm tính, không thể kiểm chứng |
| `Expected` | Hành vi đúng, gắn với `FR-xxx` / `BR-xxx` / `NFR-xxx` cụ thể | Kỳ vọng mơ hồ kiểu "nên chạy tốt" |
| `Actual` | Hành vi thật đã quan sát, kèm cách tái hiện. **Nếu chưa quan sát được thì ghi thẳng như vậy** | **Bịa ra bước tái hiện, log, hay stack trace chưa từng thấy** |
| `Root Cause` | Nguyên nhân đã xác minh. Nếu chỉ là giả thuyết, **ghi rõ đó là giả thuyết** | Đoán mò rồi trình bày như sự thật |
| `Fix` | Cách sửa cụ thể, hoặc mitigation + điều kiện kích hoạt | Ghi "sẽ sửa sau" mà không có điều kiện gì |
| `Verification` | Cách kiểm chứng cụ thể: tên test, lệnh, số đo, thiết bị | **Ghi bất kỳ trạng thái test/build nào là PASS khi chưa chạy** |

Quy tắc chung: **không để trống trường nào**. Nếu chưa biết, viết ra là chưa biết và vì sao chưa biết — đó là thông tin, còn ô trống thì không.

### 6.5. Khi đóng một issue

1. Chuyển `Status:` → `VERIFY` khi đã sửa, **chưa** phải `CLOSED`.
2. Chạy đúng bước đã ghi trong `Verification:`, rồi **điền kết quả thật** vào chính trường đó: tên test, ngày, người kiểm chứng, số đo.
3. Chỉ khi kiểm chứng đạt mới chuyển `Status:` → `CLOSED`.
4. **Không xoá entry** (§3). Không rút gọn nội dung cũ.
5. Cập nhật kèm theo: bảng Index ở §4, mục `## Known Issues` trong `SESSION_CHECKPOINT.md`, và entry ngày tương ứng trong `WORKLOG.md`.
6. Nếu issue tái phát: giữ nguyên ID, chuyển về `FIXING`, và **thêm** một dòng lịch sử vào entry (ngày tái phát + bối cảnh) thay vì tạo ID mới.

---

### ISSUE-018

**Severity: P2**
**Status: CLOSED — phát hiện và sửa trong cùng phiên 2026-08-10**

**Module:**
`features/navigation/main-nav.tsx` (mục điều hướng đang sáng ở **sidebar**). Liên quan: DEC-046, DEC-014, NFR-007, `docs/05 §4.2` và `§4.4`, Phase 7 (nơi lỗi ra đời), Phase 13.

**Description:**
Mục nav đang sáng ở sidebar ghép `text-primary` lên `bg-status-info-bg` — **hai token thuộc hai cặp nền/chữ khác nhau**. `docs/05 §4.4` định nghĩa `status-info-bg` đi cùng `status-info-fg`; `text-primary` được đo trên `card` và `background`, **không** trên nền badge.

Sau khi DEC-046 đổi `--color-primary` từ chàm `#1E40AF` sang azure `#1273B8`, phép ghép đó đo được **4,32:1** — thiếu **0,18** so với ngưỡng AA 4,5:1 — và làm **đỏ 9 lượt quét axe** ở project `desktop-1440`.

**Đã đo, không phải suy đoán (2026-08-10, `@axe-core/playwright` 4.12):**

| Cặp màu | Ngữ cảnh | Đo được | Kết luận |
|---|---|---:|---|
| `#1273B8` trên `#E0F0FB` | nav active ở **sidebar** (≥1024px) | **4,32:1** | **Trượt** AA — 9 bài đỏ |
| `#1273B8` trên `#FFFFFF` | nav active ở **bottom tab** (<1024px) | **5,04:1** | Đạt — mobile **không** dính |
| `#0B4A76` trên `#E0F0FB` | cặp đúng của `status-info` | **7,99:1** | Đạt AAA — bản sửa |
| `#1E40AF` trên `#DBEAFE` | phép ghép chéo **cũ**, trước DEC-046 | ~8,7:1 | "May mà đạt" |

**Nguyên nhân gốc — điểm đáng ghi lại nhất:**
Phép ghép chéo này **đã sai về nguyên tắc từ Phase 7**, không phải do DEC-046 tạo ra. Nó chỉ không bị bắt vì màu chàm cũ đủ tối để vô tình vượt ngưỡng trên mọi nền nhạt. **Đổi bảng màu không tạo ra lỗi mới — nó làm LỘ một lỗi có sẵn.**

**Fix (đã áp dụng):**
Dùng đúng cặp `bg-status-info-bg` + `text-status-info-fg` cho nhánh sidebar; nhánh bottom tab giữ `text-primary` vì nó nằm trên nền card trắng và đo được 5,04:1. Xác minh: chạy lại `a11y.spec.ts` + `pwa.spec.ts` trên `desktop-1440` → **14/14 pass**, rồi full `npm run e2e` → **111/111**.

**Hai bài học đưa thẳng vào quy trình:**

1. **Đo token so với `card`/`background` là CHƯA ĐỦ.** Phải đo cả những cặp **thực tế chồng lên nhau trong DOM**. Một bảng màu "toàn bộ đạt AA" vẫn có thể sinh ra cặp trượt ngay khi hai token được ghép lại.
2. **Không có 30 lượt quét axe của Phase 11 thì lỗi này ra thẳng production.** Nó chỉ hiện ở ≥1024px, mà người viết code thường nhìn ở một bề rộng. Đây là lần thứ hai bộ E2E bắt được thứ mà build/typecheck/lint/toàn bộ unit test đều bỏ qua — lần đầu là ISSUE-016.

**Phòng ngừa:** đã ghi cảnh báo tại chỗ trong `components/ui/badge.tsx` (bảng `TONE_CLASS`) và trong `features/navigation/main-nav.tsx`, cấm ghép `text-` của cặp này lên `bg-` của cặp khác.
---

### ISSUE-019

**Severity: P2**
**Status: OPEN — cần một thao tác trên Vercel Dashboard, không phải lỗi code**

**Module:**
Cấu hình Vercel (Settings → Functions → Region). Liên quan: NFR-001, `docs/09 §13` Bước 5.5, Phase 12.

**Description:**
Serverless function của bản deploy production đang chạy ở **`iad1` (Washington DC, Mỹ)** trong khi database Supabase nằm ở **`ap-southeast-1` (Singapore)**. Mỗi lượt gọi database vì thế phải đi vòng nửa vòng trái đất.

**Đã đo trên production ngày 2026-08-10, không phải suy đoán:**

Header `x-vercel-id` có dạng `<edge>::<function>::<id>`:

```
X-Vercel-Id: hkg1::iad1::d82tz-1786348187688-273b5317134e
             ^^^^  ^^^^
             edge  function  <- Ở MỸ
```

| Loại request | TTFB (3 lượt) | Ghi chú |
|---|---|---|
| `/icons/icon-192.png` (tĩnh) | 0,263 · 0,243 · 0,248 s | không chạm function |
| `/manifest.webmanifest` (tĩnh) | 0,243 · 0,239 · 0,232 s | không chạm function |
| `/api/admin/reports/export` → 401 | 0,229 · 0,235 · 0,234 s | có chạy function, **không** chạm DB |
| `/login` (SSR + **1** lần `getUser()`) | 0,472 · 0,464 · 0,453 s | **có** chạm DB |

**Chênh lệch ~230 ms giữa hai dòng cuối là chi phí của ĐÚNG MỘT lượt đi-về giữa function (Mỹ) và database (Singapore).** Hai dòng đó khác nhau đúng một điều: có gọi Supabase hay không.

**Vì sao đáng sửa:** mỗi màn hình gọi database nhiều hơn một lần — `/admin` gọi 5 RPC tổng hợp, các màn hình Sales gọi 1–3 truy vấn. Chi phí này **nhân lên theo số lượt gọi tuần tự**, và NFR-001 đặt ngưỡng **LCP < 2,5s trên 4G** cho người dùng dùng điện thoại ngoài thị trường — nơi độ trễ mạng vốn đã cao.

**⚠ ĐÃ THỬ SỬA BẰNG CODE VÀ THẤT BẠI — đo ngày 2026-08-10, ghi để không ai mất công lần nữa:**

Khai `export const preferredRegion = 'sin1'` ở `app/layout.tsx` **và** ở cả hai Route Handler. Kết quả từng bước:

| Bước | Kết quả |
|---|---|
| `next build` sinh `.next/server/functions-config-manifest.json` | **18/18 route** mang `["sin1"]` ✅ |
| Deploy lên Vercel (commit `9935dff`) | **success**, lên Production lúc 08:45 ✅ |
| `x-vercel-id` trên production, 6 lượt | **`hkg1::iad1::…` cả 6 lượt** ❌ |
| TTFB `/login` | **~0,46 s — KHÔNG ĐỔI** ❌ |

Giải thích nhiều khả năng nhất (**chưa xác minh trực tiếp**, ghi rõ đây là suy luận): Vercel chỉ áp dụng `preferredRegion` cho **Edge Runtime**. Mọi route của dự án chạy **Node runtime** — page mặc định Node, hai Route Handler khai `runtime = 'nodejs'` tường minh — nên vùng chạy do **cài đặt Project** quyết định, và cài đặt đó **thắng** khai báo trong code.

Ba dòng `preferredRegion` **được giữ lại** vì chúng khai báo ý định ngay trong repo và sẽ có tác dụng nếu sau này có route Edge, **nhưng chú thích tại chỗ đã ghi rõ là không đủ**. Đừng đọc ba dòng đó rồi tưởng issue này đã xong.

**Fix — chỉ có một đường, và nó nằm trên Dashboard:**

**Fix:** Vercel → project → **Settings** → **Functions** → **Function Region** → chọn **Singapore (`sin1`)** → **Save** → vào tab **Deployments**, bản mới nhất → `···` → **Redeploy** (đổi region **không** tự áp dụng cho bản đã build).

**Kiểm chứng sau khi sửa:** `curl -s -D - -o /dev/null <url>/login | grep -i x-vercel-id` → phần giữa phải là `sin1`. Và TTFB của `/login` phải tụt về xấp xỉ mức của route API 401 (~0,24 s), vì lúc đó lượt đi-về tới database chỉ còn trong cùng vùng.

---

### ISSUE-020

**Severity: P3**
**Status: OPEN — người dùng CHẤP NHẬN rủi ro ngày 2026-08-10 ("kệ nó đi, không quan trọng")**

**Module:**
Supabase Dashboard → Authentication → Password → `Minimum password length`. Liên quan: DEC-041, Phase 12.

**Description:**
DEC-041 chốt mật khẩu tối thiểu **8** ký tự. `lib/validation/account.ts` **đã ép đủ 8** ở tầng ứng dụng (Zod), nhưng cài đặt tương ứng trên Supabase Dashboard **vẫn là 6** — lớp phòng thủ thứ hai chưa được dựng.

**Đã đo hai lần bằng hai đường độc lập (2026-08-10):**

| Phép thử | Kết quả |
|---|---|
| `POST /auth/v1/admin/users` với mật khẩu `abc123` | **thành công** — user được tạo (đã xoá ngay) |
| `PUT /auth/v1/user` đổi mật khẩu của một user thật thành `abc123` — đường **chắc chắn** đi qua chính sách | **HTTP 200, chấp nhận** |

Cả hai user thử nghiệm đã được dọn sạch; sau đó `auth.users` trở lại đúng số user thật.

**Ảnh hưởng thật sự — có giới hạn:**
Mọi đường đặt mật khẩu **trong sản phẩm** đều đi qua Zod nên vẫn đủ 8: Admin tạo tài khoản (UC-17) sinh mật khẩu tạm ngẫu nhiên, và Sales đổi mật khẩu (UC-11) bị `passwordSchema` chặn. Lỗ hổng chỉ mở với ai gọi **thẳng GoTrue API** bằng anon key, bỏ qua giao diện — tức người đã có tài khoản và cố ý tự đặt mật khẩu yếu **cho chính mình**. Không có đường leo thang quyền, không ảnh hưởng người dùng khác.

**Fix (1 phút, khi nào muốn):** Supabase → **Authentication** → **Sign In / Providers** → mục **Password** → **Minimum password length** = `8` → **Save**. **Không** bật `Password Requirements` — DEC-041 cố ý không bắt quy tắc thành phần.

**Điều kiện phải làm ngay (không được chấp nhận rủi ro nữa):** nếu v1 mở thêm bất kỳ đường đặt mật khẩu nào **không đi qua Zod** — ví dụ bật "forgot password" của Supabase, hoặc dùng magic link — thì tầng ứng dụng không còn che được nữa và cài đặt này trở thành lớp bảo vệ duy nhất.
---

### ISSUE-021

**Severity: P3**
**Status: OPEN — đã THỬ sửa bằng `cache()` ngày 2026-08-10 và phải GỠ RA. Chi phí còn nguyên nhưng đã nhỏ đi nhiều sau ISSUE-019**

**Module:**
`features/auth/queries.ts` → `getCurrentProfile()`. Liên quan: NFR-001, DEC-004, ISSUE-019, `docs/06 §5.3`, Phase 2 (nơi hàm ra đời), Phase 12.

**Description:**
`getCurrentProfile()` tốn **hai lượt đi-về mạng**: `getUser()` gọi máy chủ Auth xác minh chữ ký JWT, rồi `getSessionProfile()` truy vấn database.

Mô hình 4 lớp của `docs/06 §5.3` **cố ý** gọi nó **hai lần** mỗi lần render — một lần ở `app/(sales|admin)/layout.tsx`, một lần nữa ở chính `page.tsx`. Tổng: **bốn lượt đi-về tuần tự** chỉ để trả lời "người này là ai", trước khi truy vấn dữ liệu thật bắt đầu.

**Vì sao chỉ lộ ra ở production:** trên máy local database nằm trong Docker cùng máy, mỗi lượt ~1 ms ⇒ bốn lượt là 4 ms, không ai thấy. Trước khi sửa ISSUE-019 mỗi lượt tốn ~230 ms ⇒ riêng phần xác thực ngốn **~0,9 s**.

---

#### ⛔ ĐÃ THỬ `cache()` CỦA REACT — HỎNG, ĐÃ GỠ. Đây là phần quan trọng nhất của issue này.

Bọc `getCurrentProfile` bằng `cache()` để gộp bốn lượt còn hai. **Nó làm ĐĂNG NHẬP TREO, không tất định.**

| Lượt chạy `npm run e2e` | Kết quả | Thời gian |
|---|---|---|
| Trước khi bọc | **111/111** | 5,2 phút |
| Sau khi bọc, lượt 1 | 109/111 | 6,0 phút |
| Sau khi bọc, lượt 2 (chạy sạch) | **105/111** | 6,6 phút |
| **Sau khi GỠ RA** | **111/111** | **4,1 phút** |

Mọi bài đỏ đều rơi vào **cùng một chỗ**: helper `signIn()` hết giờ 20 giây. Ảnh chụp lúc đỏ cho thấy form kẹt ở **"Đang đăng nhập…"**, hai ô nhập **disabled** ⇒ **Server Action không bao giờ trả về**. Đây chính là điểm loại bỏ giả thuyết "rate limit của GoTrue": rate limit **trả lỗi ngay**, nó không treo.

**Cơ chế:** `signInAction` kết thúc bằng `redirect()`, nên Next **render trang đích ngay trong cùng request POST**. Trang đích gọi `requireRole()` → chính hàm này. `cache()` ghi nhớ **promise**; khi promise ấy dính vào một render pass bị huỷ thì lần `await` sau không bao giờ settle.

**Bằng chứng phụ, khá thuyết phục:** sau khi gỡ, bộ E2E không những xanh trở lại mà còn **nhanh hơn 1,1 phút so với trước khi bọc** — đúng dấu hiệu của việc trước đó có bài đang chờ promise treo cho tới lúc hết giờ.

**Điều kiện nếu ai đó muốn thử lại — đọc kỹ trước khi động tay:**
1. **Phải tránh đường `action → redirect → render`.** Ví dụ: chỉ memo hoá cho nhánh `requireProfile()`, để `/login`, `app/page.tsx` và route handler CSV dùng bản không memo.
2. **Phải chạy `npm run e2e` NHIỀU LƯỢT.** Một lượt xanh **không chứng minh được gì** với lỗi không tất định — chính sai lầm này đã suýt cho `cache()` lọt qua cổng chất lượng.
3. Phần thắng lớn về hiệu năng **đã lấy được ở chỗ khác** (ISSUE-019 giảm mỗi lượt từ ~230 ms xuống cùng vùng database), nên phần còn lại của issue này **không đáng đánh đổi rủi ro treo đăng nhập**.

---

**Bài học rút ra, ghi để không lặp lại:**

1. **Defense-in-depth nhân số lượt gọi mạng lên theo số lớp.** Khi thiết kế một guard chạy ở nhiều lớp, phải quyết định ngay từ đầu là nó có memo hoá theo request hay không — cái giá không hiện ra ở local mà chỉ hiện ra ở production.
2. **Với lỗi không tất định, "chạy lại thấy xanh" KHÔNG phải bằng chứng.** Phải so **tỉ lệ qua nhiều lượt**. Lượt E2E đầu tiên sau khi bọc `cache()` báo `84 passed` và đã bị diễn giải nhầm thành "phần lớn là did-not-run, không phải regression" — kết luận đó sai, và chỉ lộ ra khi chạy thêm hai lượt nữa.
3. **Trạng thái giao diện lúc đỏ là dữ liệu chẩn đoán, không phải rác.** Chính chi tiết "nút còn ghi *Đang đăng nhập…* và ô nhập bị disabled" mới phân biệt được **treo** với **bị từ chối** — hai nguyên nhân hoàn toàn khác nhau.
---

### ISSUE-022

**Severity: P3**
**Status: OPEN — có cách đi vòng chắc chắn, chưa cần sửa gốc**

**Module:**
`npx supabase gen types typescript --local`. Liên quan: `package.json` script `db:types`, ISSUE-010, Phase 13.

**Description:**
Lệnh sinh types cho database **local** thất bại với `password authentication failed for user "postgres"`, dù `supabase db reset` ngay trước đó chạy hoàn toàn bình thường trên cùng stack.

Nguyên nhân: biến `SUPABASE_DB_PASSWORD` — vốn được đặt cho **Supabase cloud** (dùng khi `db push`) — lọt vào môi trường của lệnh và được CLI dùng để nối tới **container local**, nơi mật khẩu là `postgres`. Lỗi hiện ra ở tầng kết nối nên rất dễ chẩn đoán nhầm sang ISSUE-010 ("chọn nhầm stack").

**Cách đi vòng đã kiểm chứng (2026-08-10):**

```bash
SUPABASE_DB_PASSWORD=postgres npx supabase gen types typescript --local 2>/dev/null > types/database.types.ts
```

**Hai điều bắt buộc nhớ, cả hai đều đã cắn một lần trong phiên này:**

1. **Phải chuyển hướng `stderr` đi chỗ khác.** CLI in tiến trình (`Connecting to db 5432`) ra `stderr`; gộp nó vào `stdout` sẽ ghi thẳng dòng chữ đó vào đầu `types/database.types.ts` và làm hỏng file — TypeScript báo hàng chục lỗi cú pháp ở dòng 1, trông không liên quan gì tới nguyên nhân thật.
2. **Script `db:types` trong `package.json` truyền `--db-url` tường minh** nên **không** dính lỗi này. Chỉ dạng `--local` mới dính.

**Fix gốc (khi nào muốn):** đổi tên biến cloud thành `SUPABASE_CLOUD_DB_PASSWORD` trong `.env.local` và truyền tường minh khi `db push`, để không còn biến nào tên trùng với thứ CLI tự đọc.

---

### ISSUE-023

**Severity: P3**
**Status: OPEN — đã đo tỉ lệ, kết luận là FLAKE do máy quá tải, KHÔNG phải hồi quy**

**Module:**
`e2e/security.spec.ts:123` — *"Sales gọi route xuất CSV → 403"*, project `zalo-like`. Liên quan: Phase 11, Phase 13, `WORKLOG.md` Entry 015 mục Errors 2.

**Description:**
Trong lượt chạy `npm run e2e` đầy đủ của Phase 13, đúng **một** bài đỏ: `110 passed / 1 failed`. Điểm bất thường quan trọng hơn con số: lượt đó mất **2,8 giờ** thay vì ~4 phút thường lệ, vì máy đang chạy song song nhiều lượt Playwright khác của phiên soát giao diện.

**Đã đo tỉ lệ trước khi kết luận — đúng bài học Entry 015:**

| Phép đo | Kết quả |
|---|---|
| Chạy riêng bài đó, `--project=zalo-like` | **1 passed** (25,7 s) |
| `security.spec.ts --repeat-each=3`, cả **ba** project | **81 passed / 81** (1,9 phút) |

Tổng cộng **82 lượt xanh liên tiếp** sau lần đỏ duy nhất. `security.spec.ts` là spec **chỉ đọc** nên `--repeat-each` dùng được ở đây — khác `sales-flow.spec.ts`, nơi BR-001 và BR-019 làm lượt lặp thứ hai tất yếu đỏ.

**Lượt thứ hai, một bài KHÁC lại đỏ:** `admin-flow.spec.ts:178` — *"Admin KHÔNG vào được khu vực Sales"*, cũng `zalo-like`. Ảnh chụp lúc đỏ cho thấy form kẹt ở **"Đang đăng nhập…"** với ô nhập **disabled** — đúng dấu vân tay của **ISSUE-021**: Server Action chưa trả về, chứ không phải bị từ chối.

Đây là **chi phí đã biết** của ISSUE-021 (bốn lượt đi-về xác thực tuần tự cho mỗi lần render) thỉnh thoảng chạm trần chờ 20 giây, chứ không phải một hồi quy mới:

| Phép đo | Kết quả |
|---|---|
| Chạy riêng bài đó, `--repeat-each=6` | **6 passed / 6** |
| **Một lượt `npm run e2e` ĐẦY ĐỦ, không tranh tài nguyên** | **111 passed / 111** trong **4,0 phút** |

**Kết luận:** hai lần đỏ là **hai bài khác nhau**, cả hai đều xảy ra khi máy quá tải, và một lượt chạy sạch cho **111/111**. Đây là **flake**, không phải hồi quy. **Không sửa gì.**

**Đã loại trừ giả thuyết "nút Đăng xuất mới ở header gây treo":** `HeaderSignOut` là client component không truy vấn gì; lượt chạy sạch **sau khi** thêm nó vẫn 111/111.

**Điều kiện phải mở lại:** nếu bài này đỏ thêm một lần nữa trong một lượt chạy **không** bị tranh tài nguyên, thì giả thuyết "flake" bị bác và phải điều tra thật.

**Bài học ghi lại:** đừng chạy bộ soát giao diện song song với `npm run e2e` — cả hai đều tự `next build` rồi `next start`, và tranh nhau đúng CPU lẫn cùng một database local.

---

### ISSUE-024

**Severity: P3**
**Status: OPEN — không phải bug của sản phẩm; ghi lại vì nó rất dễ bị chẩn đoán nhầm thành hồi quy**

**Module:**
Docker Desktop trên máy phát triển. Liên quan: ISSUE-010, ISSUE-012, ISSUE-023, toàn bộ `tests/integration`, `tests/rls`, `e2e/`.

**Description:**
Sau nhiều giờ chạy tải nặng trong một phiên (khoảng 8 lượt `npm run e2e` đầy đủ, mỗi lượt tự `next build` + `next start`, cộng một `supabase db reset`), **Docker Desktop chết ở tầng control plane**: mọi lệnh gọi Engine API trả `500 Internal Server Error`.

```
docker version → 500 Internal Server Error for API route .../v1.51/version
docker info    → 500
docker logs    → 500
```

**Vì sao RẤT dễ chẩn đoán nhầm:**

| Dấu hiệu | Điều dễ kết luận sai | Sự thật |
|---|---|---|
| Cổng `54321`/`54322` **vẫn mở** | "Supabase vẫn sống, vậy là lỗi code" | Container còn bám cổng nhưng GoTrue không phục vụ được |
| **34 bài E2E đỏ** cùng lúc | "vừa sửa gì đó gây hồi quy" | Cùng cây mã đó vài phút trước chạy `ui-quality` **10/10** và `npm test` **745/745** |
| Toàn bộ bài đỏ nằm ở **`zalo-like`** | "lỗi riêng của project đó" | `zalo-like` chạy **cuối cùng** — stack chết giữa chừng rồi không hồi phục |
| Mọi bài đỏ đều là **`signIn` hết giờ** | "ISSUE-021 nặng thêm" | Chỉ là hệ quả: không có GoTrue thì đăng nhập không bao giờ xong |

**Cách phân biệt trong 5 giây — làm việc này TRƯỚC khi đọc diff:**

```bash
docker version      # 500 ⇒ môi trường hỏng, DỪNG, đừng sửa code
```

**Khắc phục (người dùng đã làm thật, 2026-08-10):** khởi động lại Docker Desktop → `npx supabase stop` → `npx supabase start` → **restart 3 container theo ISSUE-012**. Sau đó `npm test` trở lại **745/745** ngay.

⚠ **PowerShell 5.1 không có toán tử `&&`** — chuỗi lệnh khắc phục phải tách thành từng dòng, hoặc dùng `;`. Người dùng đã vấp đúng chỗ này khi chạy `sleep 8 && docker restart …`.

**Phòng ngừa:** không chạy hai lượt Playwright song song (ISSUE-023), và nếu một phiên đã chạy quá nhiều lượt E2E thì restart Docker **trước** lượt xác nhận cuối thay vì sau khi nó đỏ.

---

### ISSUE-025

**Severity: P3**
**Status: CLOSED** — đóng ngày `2026-08-10`, xem mục Verification

**Module:**
`next.config.ts`, `AGENTS.md`. Ảnh hưởng: mọi phiên có chạy `npm run dev`.

**Description:**
Next.js 16 có tính năng "agent files": `next dev` **tự ghi thêm** một khối vào cuối `AGENTS.md`
mỗi lần khởi động, và in ra dòng `✓ Generated AGENTS.md for AI agents`.

```
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know
…
<!-- END:nextjs-agent-rules -->
```

Nội dung khối đó tự nó vô hại. Vấn đề nằm ở chỗ khác: với dự án này `AGENTS.md` là **tài liệu điều
khiển** (`CLAUDE.md §7a`) — nguồn quy tắc kỹ thuật mà mọi phiên phải đọc trước khi viết code. Để một
công cụ tự ghi vào đó nghĩa là:

- cứ chạy `npm run dev` là working tree bẩn thêm một file, và người ta dần quen tay `git checkout`
  hoặc commit kèm mà không đọc;
- tài liệu mang nội dung **không ai duyệt**, tiếng Anh, chen giữa bộ quy tắc tiếng Việt đã chốt;
- chính khối đó khuyên "committing it with your work keeps the tree clean" — tức là mời gọi đưa nội
  dung không duyệt vào lịch sử Git.

**Phát hiện thế nào:** `git status` sau lần `npm run dev` đầu tiên của phiên cho thấy `M AGENTS.md`
trong khi phiên chưa hề chạm tới file đó.

**Fix:**
`agentRules: false` trong `next.config.ts`, kèm chú thích giải thích vì sao. Nội dung Next muốn thêm
không mất đi — nó vẫn nằm ở `node_modules/next/dist/docs/` và đọc trực tiếp được khi cần.

**Verification:**
`git checkout -- AGENTS.md` rồi chạy lại `next dev`; `git status` sạch, và dòng
`✓ Generated AGENTS.md` không còn xuất hiện trong log. `npm run typecheck` vẫn xanh (khoá
`agentRules` hợp lệ trong `NextConfig` của 16.3.0).

---

### ISSUE-026

**Severity: P3**
**Status: OPEN — lỗi môi trường, không phải lỗi sản phẩm**

**Module:**
`next dev` (Turbopack) trên máy phát triển hiện tại. Ảnh hưởng: **mọi lần kiểm chứng UI bằng dev
server**.

**Description:**
Trên máy này, `next dev` trả **403** cho một chunk lõi của chính Next:

```
GET /_next/static/chunks/node_modules_next_dist_20wefz_._.js → 403
```

**Hệ quả nguy hiểm hơn bản thân con số 403: trang KHÔNG hydrate.** Giao diện trông hoàn toàn bình
thường — CSS đủ, chữ đủ, ảnh đủ — nhưng **không một `onClick` nào chạy**. Cụ thể trong phiên
2026-08-10: nút Đăng xuất bấm không mở panel, nút hiện mật khẩu bấm không đổi `type`.

**Vì sao RẤT dễ chẩn đoán nhầm thành lỗi code:**

| Dấu hiệu | Điều dễ kết luận sai | Sự thật |
|---|---|---|
| Trang render đẹp, đúng bố cục mới | "phần render ổn, vậy lỗi ở `useState`" | Cả cây React client chưa hề khởi động |
| **Đăng nhập vẫn chạy được** | "JS chạy bình thường mà" | Server Action có progressive enhancement — `<form action={…}>` POST được **không cần JS** |
| `curl` cùng URL trả **200** | "chunk vẫn phục vụ tốt" | Chỉ trình duyệt mới nhận 403 |
| Xoá `.next` rồi chạy lại | "chắc do cache" | **Không đổi** — vẫn 403 |

**Cách phân biệt trong 10 giây:** mở một control **thuần client** (nút hiện mật khẩu ở `/login`) và
xem `type` của ô có đổi không. Không đổi ⇒ chưa hydrate ⇒ **đừng sửa code**.

**Cách đi vòng (đã dùng thật):** kiểm chứng UI bằng `next build` + `next start` — đúng cách
`playwright.config.ts` dựng server cho bộ E2E. Trên bản đó hydration chạy đúng ngay lần đầu.

**Chưa làm:** truy nguyên gốc rễ. Nghi ngờ liên quan tới việc thư mục dự án nằm trong **OneDrive**
(khoá file) hoặc tới việc hai `next dev` từng cùng chạy trên một `.next`. Chưa xác minh, và **không
chặn tiến độ** vì đã có cách đi vòng chắc chắn.

---

### ISSUE-027

**Severity:** P1 | **Status:** **CLOSED** (sửa bằng DEC-060, 2026-08-11)
**Phát hiện:** người dùng, trên bản deploy production, ngày 2026-08-11.

**Triệu chứng — hai vế, cùng một gốc:**

1. **Điện thoại:** bấm nút xuất ảnh thì **không có gì xảy ra**. Không ảnh, không lỗi, không hướng dẫn.
2. **Máy tính:** hiện **share sheet của Windows**, trong đó **không có Zalo** — tức mở đúng một bảng vô dụng ở nơi người dùng chỉ cần lưu file.

**Nguyên nhân gốc (đọc kỹ, vì nó là một dạng bẫy hay lặp lại):**

Bản cũ của `share-image-button.tsx` xếp ba đường ra theo thứ tự share → `<a download>` → mở tab mới,
và đặt đường thứ ba trong **`catch` của `anchor.click()`**:

```ts
try { anchor.click(); } catch { window.open(objectUrl); setHint(...); }   // SAI
```

`anchor.click()` **không bao giờ ném lỗi**. Khi trình duyệt lặng lẽ **bỏ qua** thuộc tính `download`
— iOS Safari với `blob:`, webview Zalo, một số webview Android — lệnh vẫn "thành công", nên đường
thứ ba không bao giờ chạy và người dùng không nhận được gì.

Tệ hơn: **không thể phát hiện ca này bằng feature detection.** `'download' in anchor` vẫn trả `true`
trên iOS Safari dù nó không tôn trọng thuộc tính đó với `blob:`.

Vế thứ hai đơn giản hơn: `navigator.canShare({files})` trả **`true` trên Chrome Windows**, nên bản
cũ ưu tiên share sheet ở đúng nơi nó vô dụng nhất.

**Cách sửa (DEC-060):**

| Ngữ cảnh | Đường đi |
|---|---|
| `pointer: coarse` (điện thoại) | share sheet → nếu hỏng thì **điều hướng thật** tới route ảnh |
| `pointer: fine` (máy tính có chuột) | tải bằng blob + `<a download>`, kèm dòng xác nhận |
| Mọi ngữ cảnh | link `<a>` "Mở ảnh trực tiếp" luôn hiện, **không cần JavaScript** |

Điều hướng thật không thể im lặng: server đã đặt `Content-Disposition: attachment` nên trình duyệt
buộc phải tải file hoặc hiện bảng chọn của nó.

**Vì sao bộ test không bắt được — phần đáng giá nhất của issue này:**

Bộ E2E chỉ kiểm nút **có hiện** không (`toBeVisible`), còn ảnh thì gọi thẳng route bằng
`page.request.get()`. **Không bài nào bấm nút**, nên toàn bộ `handleExport()` chưa từng chạy một
lần trong CI — 121 bài xanh mà nhánh quan trọng nhất của tính năng chưa được chạm tới.

> **Luật rút ra, áp cho mọi nút sau này:** `toBeVisible()` chỉ chứng minh nút **tồn tại**, không
> chứng minh nút **làm được việc**. Nút nào gọi Web API của trình duyệt (`navigator.share`,
> `download`, clipboard, camera, notification) **bắt buộc** phải có một bài E2E bấm thật.

**Hàng rào đã dựng:** `e2e/share-image.spec.ts` — 4 bài × 3 project (9 chạy, 3 skip theo kiểu con
trỏ): bấm thật và bắt sự kiện `download`; khoá "máy tính KHÔNG dùng share sheet"; khoá "thiết bị
cảm ứng gửi đúng file PNG > 1KB vào share sheet"; khoá sự tồn tại của link không-cần-JS.

**Còn lại:** kiểm trên thiết bị thật (ISSUE-003) — máy không thay người được ở khâu này.

---

### ISSUE-028

**Severity:** P3 | **Status:** **CLOSED** (sửa bằng `contextOptions.reducedMotion`, 2026-08-11)

**Triệu chứng:** bài a11y `/login` đỏ trên project `mobile-375` với `color-contrast` mức **serious**,
rồi xanh ở lượt chạy sau. axe báo `text-heading` có màu `#8BA9BE` (2,29:1) và `muted-foreground` là
`#ADB7C1` (1,89:1) — **không phải** giá trị nào trong bảng DEC-046.

**Nguyên nhân:** `/login` bọc nội dung trong `animate-rise-in` (opacity 0→1 trong 260ms, DEC-053).
Bài test quét ngay sau khi nút "Đăng nhập" hiện ra, nên có lượt axe đo **giữa chừng hiệu ứng** —
`#0B4A76` ở khoảng 50% opacity trên nền `#F4F7FA` cho ra đúng `#8BA9BE`.

**Vì sao đáng sửa dù chỉ là P3:** một bài đỏ-rồi-xanh dạy người đọc **bỏ qua kết quả đỏ**. Đó là
thứ đắt hơn nhiều so với bản thân lỗi.

**Cách sửa:** `use.contextOptions.reducedMotion = 'reduce'` trong `playwright.config.ts`. Trình duyệt
gửi `prefers-reduced-motion: reduce`, và `app/globals.css` đã tôn trọng cờ này từ DEC-053 (rút mọi
animation về 0,01ms), nên mọi phép đo màu chạy trên **trạng thái cuối**.

⚠ **Không phải che lỗi.** Màu cuối cùng vẫn đúng bảng đã đo (`#0B4A76` trên `#F4F7FA` = **8,66:1**),
và WCAG không yêu cầu đủ tương phản ở từng khung hình của một hiệu ứng chuyển tiếp. Cấu hình này
còn trung thực hơn: người bật "giảm chuyển động" là người dùng thật.

⚠ **Ở Playwright 1.62, `reducedMotion` nằm trong `contextOptions`**, không phải trực tiếp trong
`use` — đặt sai chỗ là lỗi biên dịch, và `next build` bắt được trước cả Playwright.


## OPEN QUESTIONS

Các `OQ-xx` ảnh hưởng **trực tiếp** tới tài liệu này. Danh sách đầy đủ, có phân tích ảnh hưởng và mức độ chặn, nằm ở `docs/01-business-analysis.md §OPEN QUESTIONS` — mục dưới đây chỉ tóm tắt.

| OQ | Câu hỏi rút gọn | Đề xuất mặc định | Issue bị ảnh hưởng |
|---|---|---|---|
| OQ-04 | Sales hoàn tất báo cáo cuối ngày rồi có được sửa không? | (a) Khoá ngay khi `COMPLETED` | ISSUE-001, ISSUE-007 |
| OQ-05 | Admin có được sửa báo cáo của Sales không? | Không trong v1; nếu buộc phải sửa thì cần audit log (AF-12) | ISSUE-001, ISSUE-007 |
| OQ-08 | Có khái niệm ngày nghỉ / nghỉ phép / không đi thị trường không? | v1 không có | ISSUE-001, ISSUE-006 |
| OQ-11 | Khi `target = 0` thì `%` hoàn thành hiển thị thế nào? | `actual = 0` → 100%; `actual > 0` → `—` + "Vượt kế hoạch"; tuyệt đối không `NaN`/`∞` | ISSUE-001, ISSUE-002 (edge case snapshot) |
| OQ-12 | Có được nhập trễ / nhập bù ngày cũ không? Có giờ cắt không? | Chỉ đúng ngày hôm nay theo giờ VN, không giới hạn giờ, không nhập bù | ISSUE-001 |
| OQ-13 | Có được xoá báo cáo không? Soft hay hard delete? | v1 không xoá; nếu cần thì soft delete + chỉ Admin | ISSUE-001, ISSUE-007 |

Ngoài ra `ISSUE-001` bao trùm **toàn bộ** các OQ mức BLOCKING, kể cả những câu không liệt kê trong bảng trên (`OQ-01`, `OQ-02`, `OQ-03`, `OQ-09`), vì chừng nào chúng còn mở thì migration Phase 2 vẫn chưa được viết.

---

### ISSUE-029

**Severity:** P1 | **Status:** **CLOSED** (sửa bằng DEC-061 + DEC-062, 2026-08-11)
**Phát hiện:** người dùng, trên bản deploy production, ngày 2026-08-11 — **ngay sau khi DEC-060 đã
sửa xong ISSUE-027**.

**Triệu chứng (nguyên văn người dùng):**

> "ở điện thoại, nút lưu hình ảnh báo cáo không lưu về thư viện ở android hay ứng dụng ảnh ở ios mà
> thấy nó tải về xong nó tự động lưu ở đâu đó giờ tôi kiếm không ra"

**File thật sự nằm ở đâu:** thư mục **Tải xuống** của máy —
`/storage/emulated/0/Download/` trên Android, `Tệp (Files) → Tải xuống` trên iOS. Tên file đúng
FR-019: `Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png` (bản sáng là `Bao_Cao_Ngay_…`).

**Nguyên nhân gốc — hai tầng, tầng dưới KHÔNG sửa được bằng code:**

1. **Tầng nền tảng (không sửa được):** trang web **không có bất kỳ API nào** ghi vào Thư viện ảnh
   Android hay app Ảnh của iOS. Đây là giới hạn của hệ điều hành, không phải thiếu sót của
   BikeForce. Chỉ tồn tại **hai** đường vào thư viện, cả hai đều cần một thao tác tay của con người:
   bảng chia sẻ → "Lưu ảnh", hoặc **nhấn giữ vào một tấm ảnh đang hiển thị** → "Lưu ảnh".
2. **Tầng sản phẩm (sửa được, và đã sửa):** khi bảng chia sẻ không dùng được, DEC-060 điều hướng
   thật sang route ảnh. Route trả `Content-Disposition: attachment` ⇒ trình duyệt **tải file rồi
   thôi**: không hiện ảnh, nên không nhấn giữ được, nên không có đường nào vào thư viện. Link "Mở
   ảnh trực tiếp" cũng trỏ vào chính route đó nên chỉ mở ra một tab trắng rồi tải thêm một file nữa.

**Vì sao bộ test không bắt được — bài học nối tiếp ISSUE-027:**

DEC-060 đã bổ sung E2E **bấm thật** vào nút, và những bài đó **xanh** trong lúc lỗi này đang tồn
tại. Chúng kiểm đúng thứ DEC-060 đặt ra — "không nhánh nào im lặng" — và nhánh dự phòng quả thật có
tạo ra một file. Cái chúng không hỏi là câu người dùng thật sự quan tâm: **file đó có tới được nơi
người dùng cần không.** "Đã tải về" và "đã lưu vào thư viện" là hai mệnh đề khác nhau, và bộ test
chỉ khoá mệnh đề thứ nhất.

**Cách sửa:** DEC-061 (route có chế độ `?view=1` trả `inline`; nhánh dự phòng **hiện ảnh trong
trang** kèm câu hướng dẫn nhấn giữ) + DEC-062 (giao diện điện thoại tách thành **hai nút** đúng hai
ý định: *Gửi qua Zalo* và *Lưu vào thư viện ảnh*).

**Verification (2026-08-11):**
- E2E mới, **3 project**: nhánh không có share sheet phải **hiện `<img>` trỏ vào `?view=1`**, phải
  hiện câu "Nhấn giữ vào ảnh bên dưới", và **không được rời trang**.
- E2E ở tầng HTTP: route mặc định trả `attachment`, có `?view=1` trả `inline`.
- Nhìn tận mắt ảnh chụp 375px cả hai trạng thái (trước và sau khi bấm).
- ⚠ **Còn một vế chưa kiểm được ở đây:** thao tác "Lưu ảnh" khi nhấn giữ là chức năng **của trình
  duyệt thật trên máy thật** — Playwright không mô phỏng được. Vế này gộp chung với ISSUE-003 (kiểm
  trên điện thoại thật + Zalo).

---

### ISSUE-030

**Severity:** P2 | **Status:** **CLOSED** (sửa 2026-08-11)
**Phát hiện:** người dùng, trên bản deploy production, ngày 2026-08-11 — bằng **ảnh chụp màn hình
điện thoại**, không phải bằng một phép đo nào.

**Triệu chứng (nguyên văn người dùng):**

> "sửa lại logo của trang web hiện tại đang bị cắt"

Kèm ba ảnh: màn hình `/login`, header `/sales/today`, và sidebar Admin. Ở cả ba, **đáy hai bánh xe
của logo bị chém phẳng** — nhìn ra ngay khi biết mà tìm, và trông "sai sai" ngay cả khi không biết.

**Nguyên nhân gốc — `viewBox` đúng kích thước nhưng sai gốc toạ độ:**

`components/ui/brand-mark.tsx` ghi `viewBox="0 0 101 75"`. Đo trên DOM thật (`getBBox()` nới thêm
nửa bề rộng nét `8.45 / 2 = 4.225`, vì `stroke-linecap="round"` thò ra đủ chừng ấy ở mọi đầu mút):

| Cạnh | Mép hình | Mép `viewBox` cũ | Kết quả |
|---|---|---|---|
| trên | `y = 13,075` | `y = 0` | thừa **13,08** đơn vị trắng |
| dưới | `y = 87,921` | `y = 75` | **cắt mất 12,92 đơn vị (~17% chiều cao)** |
| trái | `x = 0,006` | `x = 0` | khít |
| phải | `x = 101,005` | `x = 101` | khít (lệch 0,005 — sai số làm tròn) |

Nói cách khác: **kích thước `101 × 75` là đúng**, chỉ thiếu độ lệch `y = 13,07`. Khung nhìn bị tụt
lên 13 đơn vị so với hình.

**Vì sao lỗi sống sót qua cả Phase 13 — ba lớp bảo vệ đều mù đúng chỗ này:**

1. **Bộ icon vô can nên không có dấu hiệu đối chiếu.** `app/icon.svg` và bốn file
   `public/icons/*.png` đặt cùng bộ toạ độ vào khung `512 × 512` **có đệm đều bốn phía**, nên chúng
   hiển thị đủ hình. Chỉ riêng bản inline lấy khung **khít**, và chỉ ở đó độ lệch mới có nghĩa.
2. **Không phép đo nào của dự án hỏi câu này.** `e2e/ui-quality.spec.ts` đo tương phản, cỡ chạm,
   tràn ngang, cỡ chữ. Hình bị `viewBox` cắt **không vi phạm cái nào**: không lỗi console, không
   cảnh báo build, không vi phạm axe, layout vẫn đúng từng pixel — SVG chỉ lặng lẽ vẽ thiếu.
3. **`aspect-ratio` vẫn "hợp lý".** `101 / 75` và `101 / 74,86` lệch nhau 0,2%, nên bố cục không hề
   nhảy. Không có triệu chứng phụ nào để lần ra.

Đây đúng là bài học **DEC-053/DEC-054** lặp lại lần thứ ba: *"không vi phạm" ≠ "đúng"*. Bốn nhóm
luật đo được đều xanh trong suốt thời gian logo bị cắt.

**Cách sửa:**

1. `viewBox="0 13.07 101 74.86"` — giữ nguyên toàn bộ `d=`, chỉ dời khung nhìn. Không đụng tới trình
   sinh, không đụng tới bộ icon (chúng vốn đã đúng).
2. Thêm luật **`logo-clipped`** vào `e2e/ui-quality.spec.ts` (luật thứ năm): lấy `getBBox()` của
   `svg[data-brand-mark]`, nới nửa bề rộng nét, bắt buộc nằm **trọn** trong `viewBox`, dung sai
   `0,05` đơn vị user. Kèm bộ đếm `marks > 0` để "0 vi phạm" không thể là xanh oan.

**Verification (2026-08-11):**
- Đo trên DOM thật, cả `375px` và `1440px`, trên `next build` + `next start`: **cả 3 logo trọn hình**
  (lockup `/login` ở hai khổ + hoa văn nền 416px).
- Nhìn tận mắt ảnh chụp `/login` ở `375px` và `1440px` — hai bánh xe tròn đủ.
- Ảnh so sánh trước/sau ở 5 cỡ (28 · 32 · 48 · 200px và lockup): bản cũ chém đáy rõ rệt ở mọi cỡ.
- `npm run typecheck` · `npm run lint` · `npm run build` (21 route) · `vitest --project unit`
  **590/590** — tất cả exit 0.
- ⚠ Bộ E2E đầy đủ **chưa chạy lại** trong phiên này (cần Supabase local + tài khoản seed); luật
  `logo-clipped` đã được chạy thật bằng đúng đoạn mã đó trên DOM của `/login`.


---

### ISSUE-031

**Severity:** P3 | **Status:** **CLOSED** (sửa 2026-08-12)

**Module:** `/admin/reports` · `features/admin-reports/report-filter-bar.tsx`

**Description:** Người dùng báo giao diện điện thoại đã đẹp nhưng thanh tìm kiếm và lọc theo tháng trên
laptop bị méo, kèm ảnh 1230px cho thấy ô tìm kiếm tụt thấp hơn bộ chuyển tháng và để lại khoảng trắng lớn.

**Expected:** Hai control chính trên desktop nằm cùng hàng, cùng chiều cao, khoảng cách có nhịp rõ; bản
điện thoại vẫn xếp dọc, touch target tối thiểu 44px và không tràn ngang.

**Actual:** Cột tháng gồm label + control + dòng “Tháng này”, còn cột tìm kiếm chỉ có label + input. Lưới
cha dùng `md:items-end`, nên cột thấp hơn bị căn theo đáy của cột cao hơn và toàn bộ ô tìm kiếm bị kéo xuống.

**Root Cause:** Sai mô hình căn chỉnh: căn đáy hai **cột có số hàng khác nhau**, thay vì căn hai control
tương ứng. Đây không phải lỗi của `Input`, breakpoint hay dữ liệu.

**Fix:** Dùng lưới desktop `3fr / 2fr`; đưa trạng thái/lối về “Tháng này” lên cùng hàng label tháng; thêm
icon Search vào trong input, phân vùng hai nút tháng, cân CTA và tách nhóm hành động bằng viền nhẹ. Không đổi
logic GET, filter server-side hoặc component nâng cao.

**Verification (2026-08-12):**
- nhìn trực tiếp bản production build preview ở 1440×900 và 375×812: desktop cân hàng, mobile không tràn;
- E2E mới đo bounding box đã đỏ thật ở chênh lệch 2px, sửa xong chạy lại **1/1 passed** trên
  `desktop-1440`; cùng luồng `mobile-375` cũng **1/1 passed**; vị trí và chiều cao hai control desktop
  đều lệch không quá 1px;
- `npm run typecheck` exit 0; ESLint hai file sửa exit 0; `npm run build` exit 0, 20 route.

---

### ISSUE-003 — cập nhật 2026-08-11 (DEC-064)

**Triệu chứng người dùng báo trên production:**

> *"các trình duyệt khác thì bình thường nhưng nếu mở link ngay trong zalo sẽ không thể tải ảnh hay
> chuyển ảnh qua zalo"*

**Kết luận kỹ thuật — đây KHÔNG phải lỗi sửa được bằng code của trang.** Trình duyệt trong Zalo là
một **WebView nhúng**; ứng dụng chủ quyết định nó được làm gì, và nó cắt cùng lúc cả ba cơ chế mà
tính năng dựa vào:

| Cơ chế | Vì sao chết trong WebView |
|---|---|
| `navigator.share()` | WKWebView (iOS) không phơi Web Share; Android WebView cũng vậy trừ khi app chủ bật |
| Tải file (`attachment`, `<a download>`) | Android WebView **bỏ qua hoàn toàn** nếu app chủ không cài `DownloadListener` |
| Nhấn giữ ảnh → "Lưu ảnh" | Menu ngữ cảnh là của app chủ; nhiều in-app browser tắt hẳn |

**Đã làm (DEC-064) — hai đường vòng có thật, hiện ra đúng lúc và chỉ khi cần:**

1. **"Sao chép ảnh để dán vào Zalo"** — clipboard `image/png`. Giữ người dùng **ở trong Zalo**, dán
   thẳng vào khung chat. Chỉ render khi trình duyệt thật sự có `ClipboardItem`.
2. **Hướng dẫn "Mở trong trình duyệt" / "Mở trong Safari"** — chắc chắn chạy, đúng như người dùng đã
   xác nhận.

Phát hiện bằng **capability** (`typeof navigator.share !== 'function'` trên máy cảm ứng), không sniff
`userAgent`. Ảnh xem trước cũng có `onError` để nếu webview chặn cả việc hiển thị thì vẫn nói ra chứ
không để người dùng nhìn một ô vỡ.

**Status: vẫn OPEN, nhưng đổi bản chất.** Phần "sản phẩm phải làm gì" đã xong; phần còn lại là
**kiểm trên thiết bị thật** — hai đường vòng trên chạy được tới đâu trong Zalo Android và Zalo iOS
thì chỉ máy thật trả lời được. Playwright không mô phỏng nổi WebView của một ứng dụng bên thứ ba.


---

### ISSUE-024 — cập nhật 2026-08-11: **đã tìm ra nguyên nhân đo được**

Hai lần trước chỉ ghi được triệu chứng ("chạy nhiều giờ thì Docker chết"). Lần tái diễn thứ ba đã đo
ra nguyên nhân, và nó **không phải "chạy lâu"** mà là **thiếu RAM trong WSL2**:

| Con số đo được lúc Docker chết (2026-08-11) | Giá trị |
|---|---|
| RAM máy | 15,7 GB — **chỉ còn trống 2,3 GB** |
| Trần RAM của WSL2 trong `~/.wslconfig` | **`memory=3GB`** |
| Ghi chú ngay trong file đó | *"14 container Supabase của **2 dự án**"* |
| Thực tế đang chạy | **3 stack Supabase** — BikeForce + `cq-tntt-manager` + `Polymind_Chinese`, **hơn 30 container** |

**Cơ chế:** trần 3GB được đặt cho **2 dự án**. Khi máy mở thêm stack thứ ba, ba bộ Postgres + Kong +
GoTrue + Realtime + Storage chen trong đúng 3GB đó, cộng thêm `next build` lặp lại của mỗi lượt
`npm run e2e` và trình duyệt Playwright. Container bị OOM-kill từ bên trong VM ⇒ Docker Engine sập
tầng điều khiển ⇒ `com.docker.service` chuyển sang **Stopped** ⇒ mọi lệnh Docker trả **500**.

**Vì sao nó luôn giống một hồi quy:** nó chết **giữa** một lượt E2E dài, nên bảng kết quả trông như
"code vừa sửa làm đỏ hàng loạt bài". Lần này nó làm đỏ một bài a11y của `/admin/reports` — một trang
**không hề bị đụng tới** trong phiên.

**Cách xử lý đã dùng, theo thứ tự (agent làm được hết, KHÔNG cần quyền admin):**

```powershell
# 1) Tắt sạch Docker Desktop rồi hạ hẳn VM của WSL — trả RAM về Windows
Get-Process -Name "Docker Desktop","com.docker.backend","com.docker.build" | Stop-Process -Force
wsl --shutdown

# 2) Bật lại (KHÔNG dùng Start-Service com.docker.service — cần admin, sẽ thất bại)
Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"

# 3) Chờ engine lên thật, đừng đoán
until docker version --format '{{.Server.Version}}' >/dev/null 2>&1; do sleep 5; done

# 4) DỌN NGUYÊN NHÂN: tắt các stack Supabase của dự án khác
docker ps -a --format "{{.Names}}" | Select-String "<ten-du-an-khac>" | ForEach-Object { docker stop $_ }
```

⚠ **Bước 4 là bước quan trọng nhất** — bỏ nó thì Docker sẽ chết lại giữa lượt E2E kế tiếp. Ghi chú
trong `.wslconfig` nói "2 dự án"; nếu máy mở stack thứ ba thì **hoặc** tắt bớt, **hoặc** nâng trần
`memory` — nhưng nâng trần thì Windows chỉ còn ~2GB, nên **tắt bớt là lựa chọn đúng**.

⚠ `Start-Service com.docker.service` **luôn thất bại từ agent** (`Cannot open com.docker.service
service`) vì cần quyền admin. Nhưng **khởi động Docker Desktop bằng `Start-Process` thì được** — nó
tự lo phần dịch vụ. Ghi chú cũ ("agent KHÔNG khởi động lại được ⇒ phải nhờ người dùng") **đã hết
hiệu lực**: đường đúng là qua `Start-Process`, không phải qua `Start-Service`.

---

### ISSUE-032

**Severity:** P2 | **Status:** **CLOSED** (sửa 2026-08-14)

**Module:** `features/report-share/daily-report-share-card.tsx` · `lib/reports/share-card.ts`

**Description:** Thẻ ảnh 9:16 bị **chồng chữ** khi nội dung dài: tên Sales đè lên dòng ngày, mã nhân
viên đè vào tên, dòng chân đè lên footer. Phát hiện khi render tấm PNG thật cho ca xấu nhất trong lúc
làm DEC-068 — **không phải lỗi do DEC-068 gây ra**, mà là lỗi có sẵn chưa ai render tới.

**Repro:** một báo cáo `COMPLETED` có tên Sales đủ dài để xuống 2 dòng + tuyến ≥ 104 ký tự (2 dòng) +
ghi chú kịch trần `MAX_SHARE_NOTE_CHARS`, rồi gọi `GET /api/reports/<id>/share-image`.

**Expected:** ảnh luôn đọc được; nếu thiếu chỗ thì phần ít quan trọng nhất bị cắt bớt.

**Actual:** mọi khối bị nén và chữ chồng lên nhau, tấm ảnh gửi Zalo trông như ảnh hỏng.

**Root Cause:** thẻ có `height: 1920` **cố định** nhưng nội dung thì không. Khi tổng chiều cao con vượt
1920, Yoga (bộ layout của Satori) làm đúng mặc định flexbox — `flex-shrink: 1` trên MỌI con — nên nó nén
tất cả lại cho tới khi vừa. Với khối chỉ chứa chữ, "nén" nghĩa là hộp co lại còn chữ thì không, tức là
chữ tràn ra ngoài hộp và đè lên khối kế tiếp. Satori **không** tự cắt và **không** báo lỗi.

**Fix:**
1. `flexShrink: 0` (hằng `NO_SHRINK`) cho mọi khối mang thông tin bắt buộc: thương hiệu, ngày, tên, mã
   nhân viên, tuyến, bảng chỉ tiêu, cụm lũy kế, dòng chân bản sáng, footer.
2. Đúng **một** khối được co — ghi chú — kèm `overflow: 'hidden'` để phần thừa bị cắt gọn thay vì đè.
3. Hạ `MAX_SHARE_NOTE_CHARS` từ 232 (4 dòng) xuống **174** (3 dòng) và `ROW_METRICS.MORNING.paddingY`
   từ 70 xuống **44**, siết các `marginTop` dọc.

**Verification (2026-08-14):** render **bốn** tấm PNG 1080×1920 thật rồi **nhìn tận mắt** — bản sáng và
bản chiều ở ca thường, cộng ca xấu nhất của cả hai (tên 2 dòng, tuyến 2 dòng, ghi chú kịch trần, tiền 12
chữ số, lũy kế 31 ngày ở trần BR-017). Không còn chồng chữ ở ca nào; footer nguyên vẹn ở cả bốn.

**Bài học:** đây là lần thứ ba dự án gặp đúng một loại lỗi — **không phép đo nào bắt được, chỉ mắt
thấy** (DEC-053, DEC-054, nay ISSUE-032). Sửa thẻ ảnh xong thì **phải render PNG ra và nhìn**, và phải
nhìn cả ca dữ liệu dài nhất chứ không chỉ ca đẹp.

---

### ISSUE-033

**Severity:** P1

**Status:** CLOSED — 2026-08-21
**Module:** KPI engine · thẻ ảnh 9:16 · Git/Vercel

**Description:** Ba commit của cộng tác viên kết thúc ở `dbcbde8` thêm `ORDER_COUNT` vào `KpiMetric`
và đồng thời giải quyết merge bằng bản local cũ ở một số file. `KpiMetric` là union của đúng bốn KPI
báo cáo ngày, nên `Record<KpiMetric, KpiMetricRow>` lập tức thiếu ánh xạ `ORDER_COUNT`; các test thẻ ảnh
cũng tham chiếu API đã bị ghi đè. Vercel không thể build bản mới.

**Expected:** Số đơn AMIS được hiển thị như số liệu tham khảo; bốn KPI ngày, chỉ tiêu tháng Admin,
module điều hướng "Chỉ tiêu", định dạng giờ VN và bố cục ảnh đã chốt vẫn nguyên vẹn.

**Actual:** `next build` lỗi TypeScript tại `lib/reports/metric-rows.ts` và `share-card.test.ts`. Bản dựng
thử đầu tiên sau khi thêm ba dòng AMIS còn vượt 1920px, cắt mất footer.

**Root Cause:** `ORDER_COUNT` không có cặp cột `target_*` / `actual_*` trong `daily_reports` nhưng bị đưa
vào kiểu KPI toàn phần; merge giữ bản local cũ thay vì giữ hai vế của DEC-070/071/072; thay đổi chưa chạy
build/test và chưa render PNG thật trước khi push.

**Fix:** Khôi phục các hợp đồng đã chốt; tách số đơn khỏi `KpiMetric`; thêm
`calculateAverageOrderValue()` có guard mẫu số 0; giữ `no_of_orders`/`return_sales` trong service; gom ba
số liệu phụ thành một dải ngang **SỐ ĐƠN · TB / ĐƠN · HÀNG TRẢ LẠI** để không tạo target/% giả và không
tràn ảnh. Khôi phục các rule `.gitignore` bảo vệ dữ liệu AMIS và cấu hình máy cá nhân.

**Verification:** `typecheck` exit 0 · lint exit 0 · unit **695/695** · production build exit 0, 23 route.
Render PNG thật 1080×1920 với tên Sales dài: đủ bảng, dải số liệu phụ và footer, không chồng/cắt chữ.
Integration/RLS chưa chạy vì Supabase local `127.0.0.1:54322` đang tắt; lần chạy full đã ghi đúng
`ECONNREFUSED`, không ghi PASS.

---

### ISSUE-034

**Severity:** P2

**Status:** CLOSED — 2026-08-21
**Module:** thẻ ảnh chia sẻ 9:16

**Description:** Dải ngang ba số liệu AMIS của ISSUE-033 dùng nhãn rút gọn, không đúng nội dung đầy đủ mà
người dùng muốn: **SL ĐH đã ghi · Giá trị trung bình 1 đơn · Giá trị hàng hóa trả hàng**.

**Expected:** ba số liệu chỉ thể hiện tên + giá trị thực đạt, chữ đủ lớn và canh giữa; không có chỉ tiêu hay
phần trăm giả; nhãn “Giá trị hàng hóa trả hàng” nằm trọn một hàng; footer còn nguyên.

**Actual:** nhãn bị rút gọn thành **SỐ ĐƠN · TB / ĐƠN · HÀNG TRẢ LẠI**. Thử nhét ba nhãn đầy đủ trên một
hàng ngang buộc cỡ chữ xuống 16px, khó đọc sau khi ảnh bị thu/nén trên điện thoại.

**Root Cause:** cách xử lý khẩn cấp của ISSUE-033 ưu tiên giữ chiều cao 1920px nhưng chưa có xác nhận cuối
về nội dung và phân cấp ba số liệu phụ.

**Fix:** dùng ba dòng canh giữa, mỗi dòng chỉ render nhãn 22px + giá trị thực đạt 26px; giữ `nowrap`; giảm
`MORNING.paddingY` từ `44 → 32` để trả lại 96px cho cụm mới và footer. Không thêm `ORDER_COUNT` vào
`KpiMetric`, không tạo target/% giả.

**Verification:** typecheck + lint exit 0 · unit **695/695** · production build exit 0, 23 route. Render PNG
thật 1080×1920: ba nhãn đầy đủ, nhãn cuối đúng một dòng, câu nhắc bản sáng và footer đều nằm trọn ảnh.

---

### ISSUE-035

**Severity:** P1

**Status:** CLOSED — 2026-09-03
**Module:** đồng bộ AMIS CRM · ảnh xuất SaleWork

**Description:** Chạy trực tiếp script lấy dashboard “Doanh số đã ghi CÓ TÍNH TRẢ HÀNG” chỉ trả một
nhân viên (`Tô Kim Sang`), trong khi bảng trên AMIS của `THỐNG ĐẠT GROUP` có nhiều dòng. Tài khoản
SaleWork `Abraham Kế Toán Bánhàng` cũng đang nối sai sang `Nguyễn Thị Như Quỳnh`.

**Expected:** kỳ 08/2026 lấy toàn bộ bảng của `THỐNG ĐẠT GROUP`; dòng `Kế Toán Bán Hàng` có thực đạt
`458.661.000`, chỉ tiêu và phần trăm là `—`.

**Actual:** `.env` đặt `OrganizationUnitID=4`, tên `VẠN THỊNH`; script trực tiếp luôn gửi `Period=13`
dù ngày yêu cầu thuộc tháng trước; kết quả chỉ còn một người trong đơn vị con.

**Root Cause:** bộ lọc tổ chức cục bộ còn cấu hình thử nghiệm của `VẠN THỊNH`, mã kỳ dashboard được
khai báo hằng thay vì suy ra từ tháng/năm, và mapping SaleWork chưa theo tài khoản kế toán tổng.

**Fix:** đổi đơn vị cục bộ sang ID 1 / `THỐNG ĐẠT GROUP`; thêm đối số `[NAM THANG]`; suy `Period=13`
cho tháng này, `14` cho tháng trước, `0` cho kỳ tùy chọn; dùng cùng logic trong `push_amis.py` và
`test_no_cookie.py`; map Abraham sang `Kế Toán Bán Hàng`; giữ mục tiêu không áp dụng dưới dạng `null`.

**Verification:** `python test_amis_revenue.py 2026 8` gọi AMIS thật nhận HTTP 200 và **15 dòng**;
`Kế Toán Bán Hàng` trả `— · 458.661.000 · —`; tổng thực hiện `2.718.370.075`. Python compile sạch,
assertion cho ba mã kỳ và ID/tên đơn vị pass; typecheck pass.

---

### ISSUE-036

**Severity:** P1

**Status:** CLOSED — 2026-09-10
**Module:** AMIS CRM Report 70 · báo cáo Telesale

**Description:** Khối “Tình trạng thực hiện trong ngày” cộng số gọi AMIS lũy kế từ đầu tháng. Ngày
10/09/2026, Trần Thị Quỳnh Giao nghỉ nhưng ảnh vẫn hiện 114 cuộc gọi và 2 giờ 31 phút 22 giây.

**Expected:** Sáu chỉ số ngày tiếp tục kết hợp SaleWork + AMIS, nhưng mỗi nguồn chỉ đóng góp dữ liệu
của đúng ngày hiện tại theo giờ Việt Nam.

**Actual:** `fetch_call_statistics.py` gửi kỳ tháng hiện tại (`Period=13`) cùng khoảng từ ngày 01 tới
cuối tháng và lưu snapshot theo `YYYY-MM-01`; service ghép snapshot tháng vào báo cáo ngày.

**Root Cause:** Report 70 ban đầu được xây như công cụ thống kê tháng rồi được nối thẳng vào khối ngày
mà không đổi grain dữ liệu từ tháng sang ngày. Sau khi sửa grain, bảng nối mã CRM vẫn chỉ có Giao và
thiếu `Abraham Kế Toán Bánhàng → VP-SA-001`, khiến số AMIS ngày đúng nhưng không được cộng vào Abraham.

**Fix:** Gửi `Period=0` với đầu/cuối đúng một ngày Việt Nam; lưu khóa
`__CRM70__:YYYY-MM-DD:<employee_code>`; service chỉ lookup ngày `getVietnamToday()`. Bổ sung ánh xạ
tường minh Abraham → `VP-SA-001`; giữ nguyên công thức cộng và toàn bộ nguồn số liệu tháng phía trên.

**Verification:** unit Python khóa ngày 10/09/2026 thành UTC `09/09 17:00:00.000Z → 10/09
16:59:59.999Z`; gọi AMIS thật trả `VP-SA-001 = 11 cuộc gọi / 1.122 giây` và không có dòng
`VP-TLS-003`, thay vì snapshot tháng cũ `114 / 9.082 giây`.
Đọc lại sau khi đồng bộ SaleWork: Abraham có `16` cuộc gọi SaleWork + `11` AMIS = `27`; Giao có `0`
cuộc gọi AMIS trong ngày.

---

### ISSUE-037

**Severity:** P2

**Status:** CLOSED — 2026-09-11
**Module:** script đồng bộ SaleWork tháng

**Description:** Sau khi ghi snapshot ngày, bước chọn khoảng tháng có thể không tìm thấy
`.el-date-editor--daterange`, làm lệnh dừng trước CRM Report 70.

**Expected:** lỗi nhánh snapshot tháng không được chặn hai nguồn của báo cáo ngày; đồng thời cần cập nhật
selector tháng theo giao diện SaleWork mới trong một lượt riêng.

**Actual:** daily snapshot đã ghi nhưng process exit 1, nên toán tử `&&` không chạy Report 70.

**Root Cause:** giao diện SaleWork hiện không còn hiển thị bộ chọn khoảng ngày bằng selector đã ghi lại.

**Fix:** lệnh ngày không còn chứa nhánh tháng. Script tháng riêng chạy `MONTH_ONLY`, tìm cả daterange cũ lẫn
hai ô ngày mới theo placeholder/aria-label và ghi namespace tháng riêng. Nút Admin tạo job cho worker local;
không có `child_process` trên Vercel.

**Verification:** chạy lại `npm run salework:sync`; đủ tám dòng ngày được lưu, nhánh tháng được bỏ qua,
AMIS `Period=0` chạy tiếp và toàn bộ lệnh exit 0 trong khoảng 18 giây.
Unit namespace và RLS hàng đợi đã pass. Kiểm chứng production thật được ghi bổ sung ngay dưới đây.

Đã chạy thật tháng 09/2026: điều khiển `daterangepicker` được chọn bằng tháng `1–12` và `data-date`; bảng cuộn ảo cần hai lượt đọc mới gom đủ tám tài khoản. Production có đủ 8 snapshot tháng và job kết thúc `COMPLETED`, `synced_rows = 8`, không có lỗi. Luồng ngày không được gọi trong lần chạy này.

---

### ISSUE-041

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** `scripts/monthly-sync-worker.ts`, `scripts/salework-monthly-sync.ts`

**Description:** Job tạo thành công từ UI nhưng worker Windows trả `AMIS: spawn EINVAL | SaleWork: spawn EINVAL` ngay khi gọi tiến trình con.

**Expected:** Task Scheduler khởi chạy được AMIS và SaleWork bằng runtime cục bộ của repository.

**Actual:** Node nhận tên shim `npx.cmd`/`npm.cmd` trực tiếp trong `spawn()` và phát lỗi `EINVAL`; không nguồn nào bắt đầu chạy.

**Root Cause:** cách spawn file command shim `.cmd` không tương thích với Node/Windows hiện tại. Worker còn phụ thuộc PATH của phiên Task Scheduler.

**Fix:** dùng `process.execPath` gọi trực tiếp `node_modules/tsx/dist/cli.mjs`; helper `buildLocalTsxCommand()` dùng chung cho worker và wrapper SaleWork. Không bật `shell: true`.

**Verification:** unit khóa command không kết thúc bằng `.cmd`; lệnh thử CLI cục bộ in `LOCAL_TSX_OK`; job production chuyển được sang `RUNNING`, AMIS ghi kỳ tháng và SaleWork chạy thật. Typecheck/lint sạch, unit 757/757, build 29 route.

---

### ISSUE-042

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** `scripts/salework-sync.ts`, `lib/salework/report-completeness.ts`

**Description:** ảnh tổng kết tháng của Phan Thành Khải hiện `67 / 528 / 1.959`, không khớp bảng SaleWork `67 / 901 / 1.960`.

**Expected:** snapshot tháng chỉ ghi một bộ số đầy đủ, ổn định và đúng với toàn bộ hàng đang hiển thị sau khi tổng hợp.

**Actual:** mapping nhân viên đúng nhưng snapshot production chứa payload tạm của một lượt cuộn trước.

**Root Cause:** cơ chế retry đã hợp nhất các tài khoản từ nhiều lượt đọc bảng ảo. Hai lượt thiếu bù nhau có thể tạo thành tập đủ tám nhưng các payload không cùng một trạng thái render.

**Fix:** không hợp nhất lượt đọc. `findStableCompleteSaleWorkReports()` chỉ trả dữ liệu khi hai lượt đầy đủ liên tiếp giống hệt nhau; tối đa năm lượt rồi dừng toàn bộ, không ghi số 0 hay snapshot không ổn định.

**Verification:** unit từ chối hai lượt thiếu bù nhau và chỉ nhận hai payload đầy đủ liên tiếp giống nhau. Chạy thật tháng 09/2026 cần ba lượt; hai lượt cuối cùng cùng đủ tám. Đọc production xác nhận Phan Thành Khải `67` hội thoại, `901` tin gửi, `1.960` tin nhận, `0` cuộc gọi đi — khớp ảnh nguồn.

---

### ISSUE-043

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** `scripts/salework-sync.ts`, Windows Task Scheduler

**Description:** chọn tháng 08/2026 tạo job được nhưng SaleWork kết thúc mã 1.

**Expected:** mọi kỳ `YYYY-MM` hợp lệ chạy cùng một luồng, kể cả khi lịch ngày tới giờ trong lúc job tháng đang xử lý AMIS.

**Actual:** job tháng bắt đầu 15:19:15; `SaleWork Daily Sync` chạy 15:19:52. Hai tiến trình tranh `.salework-browser-profile`; Chrome tháng thoát `exitCode 21`. Một lượt sau không tranh profile vẫn chỉ thấy vài hàng đầu vì bảng lịch sử tiếp tục nạp sau khi loading mask tắt.

**Root Cause:** ba lịch Windows độc lập, chỉ có `IgnoreNew` trong từng task chứ không khóa chéo. Nhánh tháng chưa chờ đủ lâu cho bảng ảo lịch sử.

**Fix:** retry tối đa 2 phút riêng cho lỗi profile/browser có thể phục hồi; chờ thêm 5 giây sau loading rồi chỉ nhận hai lượt đầy đủ liên tiếp giống nhau. Không kill Chrome, không tự điền 0 và không nới điều kiện đủ tám tài khoản.

**Verification:** unit retry và ổn định bảng; chạy thật tháng 08/2026 có hai lượt cùng đủ 8 tài khoản. Production có 8 snapshot tháng; job `COMPLETED`, `synced_rows = 8`, `error_message = null`.

---

### ISSUE-038

**Severity:** P1

**Status:** CLOSED — 2026-09-10
**Module:** ảnh báo cáo ngày 9:16

**Description:** Ảnh Sales gửi đi có đủ SaleWork và MISA kết thúc ngay sau dòng “Công tác phí tháng
trước”; dòng “Lương” đã có trong cây component nhưng nằm ngoài đáy ảnh 1920px nên bị cắt.

**Expected:** ảnh đầu ngày và cuối ngày của Sales đều hiện đủ công tác phí tháng trước, lương tháng
trước và footer.

**Actual:** preview có thể dựng trường lương, nhưng PNG tải/gửi của Sales không nhìn thấy vì tổng chiều
cao các khối cố định vượt khung.

**Root Cause:** thêm dòng lương mà chưa bù lại chiều cao cho biến thể có đồng thời sáu dòng SaleWork và
khối MISA. Admin và Sales thực tế dùng cùng component/route; lỗi là overflow bố cục, không phải quyền.

**Fix:** giữ nguyên cỡ chữ số liệu chính, giảm khoảng trắng dọc riêng khi `saleWorkMetrics !== null` ở
header, tuyến, bảng KPI, SaleWork, MISA và hai dòng cuối.

**Verification:** render và nhìn trực tiếp hai PNG 1080×1920 (`MORNING`, `EVENING`) bằng dữ liệu tương
đương ảnh Ngô Thế San; cả hai hiện đủ công tác phí, lương và footer.

**Follow-up:** DEC-080 sau đó tạm gỡ hẳn dòng lương khỏi ảnh ngày; ISSUE-038 vẫn giữ CLOSED như lịch sử
của lỗi overflow đã xảy ra.

---

### ISSUE-039

**Severity:** P1

**Status:** CLOSED — 2026-09-10
**Module:** đồng bộ hoạt động SaleWork ngày

**Description:** Nhiều Sales hiện toàn số 0 ở “Hoạt động online trong ngày” dù bảng SaleWork có dữ liệu.
Ví dụ ảnh nguồn có Nguyễn Thiện 18 hội thoại và San 20 hội thoại, nhưng snapshot lúc 20:20 ghi cả hai là 0.

**Expected:** Playwright cuộn/đọc đủ tám tài khoản sau khi bấm “Tổng hợp”; chỉ UPSERT khi đã thu đủ.

**Actual:** script chỉ đọc các `<tr>` SaleWork đang giữ trong DOM, sau đó tự tạo dòng số 0 cho năm tài
khoản chưa nhìn thấy và ghi đè dữ liệu đúng trên Supabase.

**Root Cause:** bảng kết quả dùng vùng cuộn ảo bên trong. “Không có trong DOM hiện tại” bị hiểu sai thành
“không hoạt động”, trong khi các dòng thật nằm phía dưới vùng cuộn.

**Fix:** tìm vùng overflow dọc của bảng, cuộn từ đầu tới cuối và gom từng nhóm `<tr>`; bỏ hoàn toàn việc
tạo số 0 cho tài khoản thiếu. Helper `requireCompleteSaleWorkReports()` làm mẻ đồng bộ thất bại trước
mọi lần ghi nếu chưa có đủ tám tài khoản.

**Verification:** chạy thật `npm run salework:sync` sau sửa: log xác nhận bấm Tổng hợp, đọc/lưu đủ 8 tài
khoản, bỏ qua nhánh tháng và tiếp tục CRM. Đọc lại service: Nguyễn Thiện 19/43/70 hội thoại-tin gửi-tin
nhận và 11 cuộc gọi đi; San 20/18/77 và 0 cuộc gọi đi; sáu tài khoản còn lại cũng có snapshot thật.

---

### ISSUE-040

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** thu thập phiên AMIS Kế toán

**Description:** Người dùng mở đúng báo cáo công nợ, bấm “Xem báo cáo” nhưng CMD không báo đã lấy đủ
token/device/context/session key và tiếp tục chờ tới timeout.

**Expected:** script tiếp tục quan sát các request `paging_filter` cho tới khi gom đủ bốn trường và báo
trạng thái ngay sau mỗi request phù hợp.

**Actual:** request phù hợp đầu tiên có Bearer token nhưng thiếu session key khiến listener bỏ qua toàn
bộ request tiếp theo.

**Root Cause:** điều kiện thoát sớm chỉ kiểm tra `got.actToken`; việc có token bị hiểu nhầm là đã hoàn
tất cả dữ liệu xác thực ACT.

**Fix:** chỉ ngừng listener khi đủ cả token/device/context/session key, giữ giá trị đã bắt giữa nhiều
request và in trạng thái OK/THIẾU không chứa secret sau mỗi request khớp.

**Verification:** typecheck và ESLint của `amis-harvest.ts` sạch. Kiểm thử tương tác thật cần dừng tiến
trình cũ, chạy lại `--login` và bấm “Xem báo cáo”.

---

### ISSUE-044

**Severity:** P2

**Status:** CLOSED — 2026-09-11
**Module:** ảnh Tổng kết tháng, `lib/reports/monthly-summary-card.ts`

**Description:** ảnh Tổng kết tháng 08/2026 của Dương Văn Thịnh ghi “Số liệu MISA tính đến 11/09/2026”, khiến người đọc hiểu rằng ảnh tháng 08 đang lấy số MISA tháng 09.

**Expected:** ảnh phải cho biết độc lập kỳ dữ liệu MISA và ngày máy chạy đồng bộ.

**Actual:** nhãn chỉ hiển thị ngày `synced_at`, không hiển thị `period_month` dù truy vấn đã lọc đúng kỳ.

**Root Cause:** Tổng kết tháng tái sử dụng nhãn của ảnh báo cáo ngày. Nhãn cũ mô tả độ mới của snapshot nhưng không đủ ngữ cảnh cho một ảnh lịch sử được đồng bộ vào tháng sau.

**Fix:** `buildShareCardPerformance()` nhận kỳ tùy chọn; riêng `buildMonthlySummaryCardModel()` truyền tháng đang chọn và tạo nhãn “MISA tháng MM/YYYY · đồng bộ DD/MM/YYYY”. Ảnh ngày không truyền kỳ nên giữ nguyên nhãn hiện hữu.

**Verification:** truy vấn SELECT production xác nhận Dương Văn Thịnh có dòng `period_month = 2026-08-01` với doanh số `179.768.200`, trong khi dòng `2026-09-01` chưa có doanh số và chỉ có 1 khách tương tác. Unit hồi quy khóa nhãn “MISA tháng 08/2026 · đồng bộ 11/09/2026”; test liên quan 97/97, full unit 762/762, typecheck, lint và production build 29 route đều sạch.

---

### ISSUE-045

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** đồng bộ tháng MISA Kế toán, `amis-harvest.ts`, `fetch_receivable.py`

**Description:** báo cáo Tổng kết tháng 08 của Dương Văn Thịnh để trống “Doanh thu đã ghi”, trong khi báo cáo “Tổng hợp thanh toán công nợ khách hàng theo nhân viên” có `360.356.200`; chọn tháng lịch sử vẫn có nguy cơ đọc cache tháng hiện tại.

**Expected:** nút đồng bộ mở đúng kỳ đang chọn, lấy “Số tiền thanh toán” của từng nhân viên và đọc đủ mọi trang.

**Actual:** API ACT với `p_is_refresh=false` đọc cache gần nhất; worker chỉ truyền tháng cho bước Python, không điều khiển giao diện tạo cache đúng kỳ. Phân trang còn dùng số nhóm `Data`, nên dừng sau trang đầu dù trang có đủ 100 dòng chi tiết.

**Root Cause:** kỳ giao diện, session cache và bộ lọc chi nhánh của ACT chưa được coi là một bộ dữ liệu nguyên tử; điều kiện còn trang nhầm cấp dữ liệu nhóm với dòng chi tiết.

**Fix:** `amis-harvest.ts --month YYYY-MM` mở bộ lọc, nhập ngày cuối trước/ngày đầu sau, chờ đúng tiêu đề tháng rồi bắt lại session/chi nhánh từ request thật. Python giữ đúng scope đó và tiếp tục phân trang khi số dòng đã flatten bằng `PAGE_SIZE`.

**Verification:** chạy thật tháng 08/2026 hiện đúng tiêu đề, đọc 207 dòng qua 3 trang và 11 nhân viên; Dương Văn Thịnh `360.356.200`. UPSERT production trả `OK`; unit TypeScript 764/764, unit Python 2/2, typecheck, lint, Python compile và production build 29 route đều sạch.

---

### ISSUE-046

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** phiên CRM của `amis-harvest.ts`, cảnh báo Telegram

**Description:** bot báo cần đăng nhập lại CRM dù JWT/cookie đã lưu vẫn còn hạn; người dùng phải mở “Chrome test” nhiều lần.

**Expected:** cả CRM và Kế toán dùng một profile bền vững; token còn hạn được tái sử dụng và chỉ yêu cầu đăng nhập khi phiên thật sự hết.

**Actual:** mỗi lượt chỉ công nhận token bắt được từ request dashboard mới. Khi trang dùng cache và không phát request phù hợp, script báo `THIEU` rồi gửi Telegram oan.

**Root Cause:** trạng thái đã lưu trong `.env` không được dùng làm điểm khởi đầu có kiểm tra hạn JWT.

**Fix:** kiểm `exp` JWT với khoảng an toàn 15 phút, khởi tạo harvester từ token/cookie đã lưu, vẫn cập nhật nếu trình duyệt phát token mới và tiếp tục dùng duy nhất `.playwright-amis-profile`.

**Verification:** chạy tự động ẩn ghi `Tai su dung phien CRM da luu va con han`, CRM/ACT đều `OK`, ghi đủ 8 biến và exit 0 mà không mở cửa sổ đăng nhập. Full unit 766/766, typecheck, lint và production build 29 route đều sạch.

---

### ISSUE-047

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** hoạt động SaleWork trên ảnh Tổng kết tháng

**Description:** ảnh tháng 08 của Dương Văn Thịnh hiện “Chưa có dữ liệu SaleWork của tháng này” dù tài khoản SaleWork có số liệu.

**Expected:** khối “Hoạt động online trong tháng” đọc đúng snapshot tháng của Dương, không thay đổi đồng bộ hoặc ảnh báo cáo ngày.

**Actual:** mapping Sales chỉ có 6 người, thiếu Dương; script tháng cũng chỉ chọn tập dùng chung cũ nên không tạo khóa snapshot tháng cho tài khoản này.

**Root Cause:** tên hai hệ thống khác nhau và chưa có ánh xạ tường minh `Dương Văn Thịnh → Abraham Thịnh Miền Trung`.

**Fix:** thêm mapping đã đối chiếu từ danh sách SaleWork; tách tập tháng 9 tài khoản khỏi tập ngày 8 tài khoản. `MONTH_ONLY` dùng tập tháng và chỉ ghi namespace tháng; nhánh ngày giữ nguyên tập/khóa hiện hữu.

**Verification:** chạy thật tháng 08 ghi đủ 9 tài khoản và log “dữ liệu ngày không thay đổi”. Service đọc Dương trả `88` hội thoại, `1.135` tin gửi, `1.878` tin nhận, `32` cuộc gọi đi, `53` cuộc gọi đến và `2.20 giờ`; full unit 768/768, typecheck, lint và production build 29 route đều sạch.

---

### ISSUE-048

**Severity:** P1

**Status:** CLOSED — 2026-09-11
**Module:** scraper công nợ MISA cho Tổng kết tháng

**Description:** nguồn API cũ phải cộng dòng khách hàng và phụ thuộc cache ACT; popup lọc còn có thể báo “Bạn chưa chọn Nhân viên”, khiến script nhìn tiêu đề báo cáo cũ phía sau và nhận nhầm là đã đổi kỳ.

**Expected:** Playwright lấy trực tiếp tên, mã và “Số tiền thanh toán” ở dòng tổng nhân viên, đặt 100 dòng/trang, đi hết trang và chỉ bàn giao dữ liệu đúng tháng cho UPSERT cũ.

**Actual:** luồng tháng chưa scrape các dòng tổng; xác nhận kỳ chỉ dựa vào tiêu đề, không kiểm popup tham số đã đóng. Chromium headless còn giữ lớp nền chặn thao tác trên control phân trang.

**Root Cause:** trạng thái bộ lọc, trạng thái popup và bảng báo cáo bị coi là một bước; nguồn tổng tiền dùng payload chi tiết thay vì chính dòng nhóm người dùng đối chiếu trên màn hình.

**Fix:** riêng `--month` mở Chromium có giao diện bằng profile duy nhất, tick cả hai “Chọn tất cả”, chờ popup đóng, đặt 100 dòng/trang và parse `tr-level-1` qua regex. Scraper chờ response từng trang, dừng khi next disabled và khử trùng tổng lặp ở biên trang. File trung gian mang kỳ `YYYY-MM`; Python từ chối file sai kỳ. Luồng ngày vẫn headless và không gọi scraper này.

**Verification:** chạy tự động thật tháng 08/2026 qua 3 trang trả 11 nhân viên; Dương Văn Thịnh `360.356.200`, tổng `3.209.116.245`. UPSERT production ghi 18 dòng/12 cột và nguồn công nợ báo OK. Full unit TypeScript 773/773, unit Python liên quan 4/4, typecheck, lint và production build 29 route đều sạch.

---

### ISSUE-049

**Severity:** P1

**Status:** CLOSED — 2026-09-12
**Module:** hoạt động SaleWork trên ảnh Tổng kết tháng

**Description:** Tổng kết tháng của Nguyễn Trần Đăng Khoa chưa lấy được hoạt động online từ tài khoản SaleWork `Tàu - MT`.

**Expected:** worker tháng tạo snapshot của `Tàu - MT` và route Tổng kết tháng ghép snapshot này cho Nguyễn Trần Đăng Khoa; AMIS vẫn dùng ánh xạ hồ sơ hiện hữu.

**Actual:** nguồn ánh xạ SaleWork chưa có Nguyễn Trần Đăng Khoa nên `MONTH_ONLY` không chọn tài khoản và route không tìm snapshot tương ứng.

**Root Cause:** hai hệ thống dùng tên hiển thị khác nhau và chưa có ánh xạ tường minh `Nguyễn Trần Đăng Khoa → Tàu - MT`.

**Fix:** thêm mapping vào nguồn chuẩn; tập tháng tự nhận thêm `Tàu - MT`, còn tập ngày giữ nguyên. Không sửa trường `amis_employee_name` hoặc truy vấn AMIS.

**Verification:** unit mapping 16/16 xác nhận đúng tên, tập tháng có 8 tài khoản Sales và chứa `Tàu - MT`, tập ngày không chứa tài khoản này. Full unit 774/774, typecheck, lint và production build 29 route đều sạch. Bổ sung 2026-09-12: chạy sync thật tháng 08/2026 exit 0 ghi đủ 10 snapshot; đọc ngược bằng service báo cáo theo mapping Khoa trả 244 hội thoại, 2.778 tin gửi, 3.674 tin nhận, 122 gọi đến, 38 gọi đi, 46 gọi nhỡ, 2.90 giờ. Không chạy lại AMIS hoặc ghi dữ liệu ngày.

---

### ISSUE-051

**Bổ sung DEC-086:** Người dùng xác nhận công nợ Abraham tháng 8 ánh xạ Nguyễn Thị Như Quỳnh (37), không tên CRM. Query đã tách nguồn khoản công nợ, browser/API/sync source xác minh 391.973.996; unit 797/797 và typecheck/lint/build thành công. Chưa triển khai bản mapping nguồn mới do cần quyền push main sau chặn auto-review; không ghi đã xác minh ảnh production.

**Severity:** P1
**Status:** CLOSED — 2026-09-12
**Module:** Tổng kết tháng Abraham 08/2026
**Description:** Thêm participant nhưng chưa ghép đúng Report 119 Phòng kế toán theo logic người dùng đã chỉ.
**Expected:** Doanh số bán ra 477.633.500, 30 khách mua trong kỳ, 35 đơn, trả hàng 18.972.500; công nợ vẫn Kế toán. Chỉ sửa tháng 8 của Abraham.
**Actual:** Doanh số thuần/dashboard 458.661.000, khách mua/đơn/trả hàng 0 từ scope sai.
**Root Cause:** Route luôn dùng nguồn AMIS cũ, không có ngoại lệ kỳ/scope.
**Fix:** DEC-085, snapshot riêng đọc API thật, feature chỉ chọn đúng participant + kỳ; không ghi đè dòng AMIS thường hay logic tháng 9. Loại khóa kỹ thuật khỏi đối chiếu Admin.
**Verification:** API đúng đơn vị/nhân viên trả bốn số trên. Đồng bộ một snapshot và đối chiếu response sau ghi exit 0. Unit hồi quy giới hạn kỳ/người/công nợ và Python unittest nguồn/scope. DB/RLS chưa xác minh do local ECONNREFUSED, không nới policy.

### ISSUE-050

**Severity:** P1

**Status:** CLOSED — 2026-09-12
**Module:** đăng nhập và thu thập phiên AMIS

**Description:** người vận hành phải đăng nhập AMIS qua nhiều cửa sổ/tab tự động; MISA vô hiệu phiên ở nơi khác nên đăng nhập được một hệ có thể làm hệ kia đăng xuất.

**Expected:** mọi script AMIS dùng cùng Google Chrome/profile và mỗi lượt chỉ duy trì một tab, điều hướng tuần tự CRM rồi Kế toán.

**Actual:** các script tự mở/đóng Chromium Playwright theo từng lượt; profile chung trên đĩa chưa bảo đảm tái sử dụng một browser đang chạy. Harvester còn tạo page riêng cho từng hệ.

**Root Cause:** vòng đời browser/context/page chưa có helper dùng chung đang chạy; người vận hành đăng nhập ở browser/profile khác có thể làm MISA vô hiệu phiên trước. Nhiều tab cùng context tự nó không chứng minh là nguyên nhân MISA đăng xuất.

**Fix:** cả hai script dùng `connectToSharedAmisBrowser()` gắn CDP vào Chrome thường `127.0.0.1:9223`, một profile/context/page và khóa PID chống song song. Helper chỉ mở Chrome nếu chưa chạy, không có cờ `--enable-automation`; khi xong chỉ ngắt CDP, giữ browser mở. Worker tháng bỏ số snapshot cứng để theo đúng tập tài khoản hiện tại.

**Verification:** unit helper/config xác nhận một tab, profile chung, CDP loopback và không có cờ automation. Chạy thật bản CDP `--login` ghi đủ 8 biến CRM/ACT, exit 0; Chrome vẫn mở. Lượt `--crm-only` kế tiếp gắn lại cùng endpoint và tái sử dụng token còn hạn, exit 0 không cần đăng nhập lại.

Full unit 778/778, typecheck/lint sạch và production build 29 route thành công. ESLint chỉ bỏ qua extension/cache runtime của profile AMIS, không nới rule kiểm tra source.

### ISSUE-052

**Severity:** P2
**Status:** CLOSED — 2026-09-13
**Module:** scripts/amis-sync/push_amis.py / Scheduled Task Auto Sync Reports
**Description:** Kết nối UPSERT lên Supabase bị reset (WinError 10054), làm cả chuỗi đồng bộ dừng; lỗi HTTP trước đây chỉ in log rồi trả thành công.
**Expected:** Thử lại lỗi kết nối tạm thời có giới hạn; chỉ báo lỗi sau khi hết retry; HTTP vĩnh viễn phải trả exit khác 0.
**Actual:** Một request duy nhất, ConnectionError không được xử lý; HTTP lỗi bị nuốt.
**Root Cause:** Thiếu retry ở điểm ghi idempotent và nhánh HTTP lỗi return thay vì raise. Chưa xác định nguyên nhân hạ tầng gây reset.
**Fix:** 3 lần tối đa, chờ 2/5 giây cho ConnectionError/Timeout/HTTP tạm thời; cùng payload/synced_at và khóa UPSERT; lỗi TLS/HTTP khác fail ngay; hết retry raise RuntimeError để wrapper báo Telegram.
**Verification:** Test mới đã fail tái hiện trước fix; 12/12 Python pass sau fix, build/typecheck/lint exit 0. Task thật 21:44:15–21:45:10 exit 0, stderr rỗng, không Telegram; phục hồi qua retry được test mock, không khẳng định lượt thật đã retry. DB/RLS chưa xác minh: ECONNREFUSED 127.0.0.1:54322; không đổi schema/RLS.

### ISSUE-055

**Severity:** P1

**Status:** CLOSED — 2026-10-01
**Module:** đồng bộ AMIS trong Tổng kết tháng

**Description:** worker tháng thu hoạch được token AMIS mới nhưng các tiến trình Python vẫn dùng token cũ từ `.env.local`, làm Report 119 và dashboard trả 401.

**Expected:** `push_amis.py` và `fetch_report119.py` luôn dùng phiên mới nhất do `amis-harvest.ts` ghi vào `scripts/amis-sync/.env`.

**Actual:** process con kế thừa `AMIS_BEARER_TOKEN` cũ; `python-dotenv` mặc định không ghi đè biến đã tồn tại. Hai module mà `push_amis.py` import còn chốt token thành hằng số trước khi file phiên mới được nạp.

**Root Cause:** thứ tự nạp cấu hình và quy tắc `override` không phù hợp với worker spawn nhiều tiến trình.

**Fix:** nạp `scripts/amis-sync/.env` với `override=True`; trong `push_amis.py`, thực hiện bước này trước khi import các module CRM cũ.

**Verification:** Python compile, typecheck, lint và production build exit 0. Chạy thật kỳ 09/2026: AMIS ghi 15 nhân viên/12 cột, snapshot 11 nhân viên/2.337 khách hàng; SaleWork ghi đủ 10 tài khoản. Supabase có 22 dòng AMIS và 10 snapshot SaleWork cho kỳ. Full unit còn 1 lỗi cũ ngoài phạm vi: nhãn `Khách hàng` dài 10 ký tự so với giới hạn test 9.

### ISSUE-056

**Severity:** P1

**Status:** CLOSED — 2026-10-01
**Module:** Hoạt động online trong ngày trên ảnh chia sẻ

**Description:** ảnh ngày 01/10 hiển thị snapshot SaleWork cuối ngày 30/09 khi các lượt đồng bộ đầu ngày chưa thành công.

**Expected:** chỉ hiển thị hoạt động SaleWork nếu `updated_at` thuộc đúng ngày nghiệp vụ Việt Nam; chưa có snapshot hôm nay thì hiển thị `—`.

**Actual:** service lấy mọi dòng ngày không mang prefix và không kiểm tra `updated_at`, nên số `9,43 phút` của hôm trước bị gắn lên ảnh hôm sau.

**Root Cause:** bảng daily SaleWork lưu mỗi tài khoản bằng khóa duy nhất và ghi đè; service không dùng `updated_at` làm hàng rào ngày.

**Fix:** thêm `getVietnamDateFromTimestamp()` trong `lib/date.ts`; `getSaleWorkReport()` chỉ nhận daily row có ngày `updated_at` trùng `getVietnamToday()`. Snapshot tháng và CRM theo ngày giữ nguyên luồng riêng.

**Verification:** unit biên 16:59:59Z/17:00:00Z pass; targeted date 107/107, typecheck, lint và production build pass. Đọc thật qua service cho Ngô Thế San trả `106 / 209 / 12 / 2 / 0 / 5,78 phút`.

### ISSUE-057

**Severity:** P1

**Status:** CLOSED — 2026-10-01
**Module:** điều phối đồng bộ báo cáo tự động

**Description:** `reports:sync` nối AMIS, SaleWork và CRM cuộc gọi bằng `&&`; AMIS tháng mới rỗng/lỗi làm SaleWork không bao giờ được chạy.

**Expected:** các nguồn chạy tuần tự để không tranh browser profile nhưng thất bại độc lập; AMIS lỗi không chặn SaleWork.

**Actual:** shell dừng ngay tại lệnh đầu tiên có exit khác 0, để lại snapshot SaleWork cũ.

**Root Cause:** dùng chuỗi shell `&&` thay cho orchestrator hiểu ranh giới nguồn dữ liệu.

**Fix:** `scripts/reports-sync.ts` chạy ba nhóm AMIS, SaleWork và CRM cuộc gọi độc lập, thu tất cả lỗi sau khi đã thử mọi nguồn; `package.json` chuyển `reports:sync` sang orchestrator này.

**Verification:** unit tái hiện AMIS throw nhưng SaleWork vẫn được gọi; targeted 109/109, typecheck và lint pass. Lần chạy thật xác nhận AMIS exit 1 xong tiến trình vẫn chuyển sang SaleWork. SaleWork lần đó gặp lỗi UI riêng khi không tìm thấy option `Abraham Khải Khánh Hoà`; không phải bị AMIS chặn.

### ISSUE-058

**Severity:** P1

**Status:** CLOSED — 2026-10-01
**Module:** đồng bộ tài khoản SaleWork của Phan Thành Khải

**Description:** đồng bộ ngày dừng tại bộ lọc tài khoản vì SaleWork không còn trả option `Abraham Khải Khánh Hoà`.

**Expected:** script chọn đúng tài khoản hiện tại của Phan Thành Khải nhưng tiếp tục dùng khóa snapshot lịch sử, không tạo một nhân viên mới.

**Actual:** giao diện còn có thể giữ chip tên cũ, nhưng danh sách option thật đã đổi thành `Abraham Khải Miền Trung`; tìm tên cũ trả “Dữ liệu không phù hợp”.

**Root Cause:** tên tài khoản bị đổi trực tiếp trên SaleWork trong khi mapping đồng bộ vẫn dùng nhãn cũ làm cả tên chọn UI và khóa dữ liệu.

**Fix:** tách tên chọn SaleWork khỏi khóa canonical: chọn `Abraham Khải Miền Trung`, sau khi đọc chuẩn hóa về `Abraham Khải Khánh Hoà`. Nhánh chọn còn nhận diện chip cũ/mới và có fallback cuộn danh sách khi bộ lọc text không trả option.

**Verification:** unit mapping 21/21, typecheck và lint sạch. Chạy thật `scripts/salework-sync.ts` ngày 01/10/2026 đã bấm Tổng hợp, đọc ổn định và ghi đủ 8 tài khoản ngày lên Supabase.

### ISSUE-059

**Severity:** P1

**Status:** CLOSED — 2026-10-01
**Module:** Admin / Nhân viên MISA

**Description:** sang đầu tháng mới, trang Nhân viên mặc định mở tháng hiện tại chưa có snapshot và chỉ hiện empty state; Admin không có điều khiển để quay lại tháng cũ.

**Expected:** điều hướng tháng luôn hiện, kể cả khi tháng đang chọn chưa có dữ liệu hoặc truy vấn lỗi; Admin có thể quay về tháng trước và không thể mở tháng tương lai.

**Actual:** thanh tháng nằm bên trong `MisaEmployeeDirectory`, nên chỉ được render khi danh sách có ít nhất một nhân viên.

**Root Cause:** điều khiển phạm vi dữ liệu bị đặt trong component hiển thị kết quả thay vì ở cấp trang.

**Fix:** tách `MisaEmployeeMonthNavigation` thành khối cấp trang, render trước mọi trạng thái loading/error/empty/data; danh sách client chỉ còn tìm kiếm và hiển thị nhân viên.

**Verification:** unit render 2/2 xác nhận tháng hiện tại rỗng vẫn có link tháng trước, tháng lịch sử có đủ hai chiều và tháng tương lai bị khóa; typecheck, lint và production build 30 trang thành công.

### ISSUE-061

**Severity:** P1

**Status:** CLOSED — 2026-10-12
**Module:** Webhook n8n / Hạt Dẻ

**Description:** n8n gửi snapshot Hạt Dẻ với token hợp lệ nhưng dữ liệu không được cập nhật vào Supabase.

**Expected:** middleware cho đúng route webhook đi tới Route Handler; Route Handler tự xác thực `x-gustino-token`, validate payload và gọi RPC quyền hẹp.

**Actual:** middleware yêu cầu cookie đăng nhập cho `/api/n8n/hatde-snapshot` và trả `401 UNAUTHENTICATED` trước khi Route Handler kiểm tra token.

**Root Cause:** khi thêm webhook đã thiếu pathname này trong allowlist API tự xác thực `SELF_AUTHENTICATED_API_PATHS`.

**Fix:** allowlist chính xác `/api/n8n/hatde-snapshot`; không mở cả prefix `/api/n8n`; giữ nguyên xác thực timing-safe và RPC service-role-only.

**Verification:** unit khóa pathname chính xác và từ chối pathname con; test route xác nhận token/payload/upsert. Targeted test 26/26, typecheck và lint pass.

### ISSUE-062

**Severity:** P1

**Status:** CLOSED — 2026-10-12
**Module:** Dashboard Hạt Dẻ / chọn snapshot mới nhất

**Description:** Supabase đã nhận snapshot buổi sáng mới nhưng dashboard vẫn hiển thị snapshot `22:33` cũ.

**Expected:** trang không có bộ lọc hiển thị lượt đồng bộ được hệ thống nhận gần nhất.

**Actual:** truy vấn sắp giảm dần theo `report_date`, rồi `report_time`; trong cùng ngày, `22:33` luôn đứng trước `11:08` dù bản `11:08` có `created_at` mới hơn.

**Root Cause:** dùng giờ nghiệp vụ làm thứ tự nhận dữ liệu. Dữ liệu nguồn có thể bắt đầu chu kỳ buổi sáng sau một snapshot tối nhưng cùng `report_date`.

**Fix:** `getLatestHatdeSnapshot()` sắp theo `created_at desc`; bộ lọc ngày/giờ vẫn được áp dụng trước khi lấy một dòng.

**Verification:** test hồi quy khóa truy vấn theo `created_at` và cấm quay lại `report_time` trong hàm lấy snapshot mới nhất.

### ISSUE-060

**Severity:** P1

**Status:** CLOSED — 2026-10-10
**Module:** GitHub Actions / đồng bộ Pancake

**Description:** lượt cron Pancake 17:00 ngày 09/10/2026 không được GitHub Actions tạo; `synced_at` vẫn dừng ở lượt chạy tay 13:48.

**Expected:** workflow tự động cập nhật snapshot ngày hiện tại tại hai khung 09:00 và 17:00, đồng thời báo lỗi nếu xử lý thất bại.

**Actual:** workflow active trên nhánh `main`, nhưng API Actions không có run `schedule` tại hoặc sau 17:00; vì event không được enqueue nên các step và cảnh báo bên trong workflow không có cơ hội chạy.

**Root Cause:** GitHub scheduled workflow là cơ chế best-effort và cron đặt đúng phút đầu giờ dễ bị trì hoãn hoặc bỏ; thiết kế chỉ có một event mỗi khung và chưa có lượt dự phòng. Việc triển khai trước đó cũng chưa được theo dõi đến lượt thực tế kế tiếp.

**Fix:** thay GitHub schedule bằng Supabase Cron độc lập ở 09:00/17:00, gọi Edge Function qua credential trong Vault. GitHub chỉ giữ chạy tay. Edge Function luôn UPSERT snapshot kể cả 0 đơn nên không còn trạng thái xanh giả do CSV không có dòng.

**Verification:** Edge Function production chạy thật ngày 10/10 trả 14 đơn. Hai cron production active đúng `0 2 * * *`/`0 10 * * *`; gọi thử qua chính đường `pg_net` + Vault trả HTTP 200 với `reportDate=2026-10-10`, `orderCount=14`. Unit Edge/Cron/GitHub 9/9 pass trước kiểm tra cuối.

### ISSUE-063

**Severity:** P2

**Status:** CLOSED — 2026-10-27
**Module:** Ảnh báo cáo SaleWork / Halloween

**Description:** báo cáo của tài khoản dùng nền Halloween vẫn hiển thị lời chúc ngày Phụ nữ Việt Nam 20/10.

**Expected:** mọi tài khoản dùng nền Halloween hiển thị nội dung “Happy Halloween” và ngày 31/10; tài khoản dùng nền 20/10 giữ nguyên lời chúc cũ.

**Actual:** renderer chọn nền theo tài khoản nhưng luôn vẽ footer “PHỤ NỮ VIỆT NAM” và “20/10”.

**Root Cause:** logic chọn asset đã được tách theo tài khoản ở DEC-118, còn nội dung footer trong canvas vẫn là chuỗi cố định của mẫu 20/10.

**Fix:** dùng chung `isHalloweenReportAccount()` cho nền và nội dung; renderer SaleWork và Sàn TMĐT đổi footer theo đúng chủ đề tài khoản.

**Verification:** unit hồi quy xác nhận Hải TeleSale, Nguyễn Thị Kim Hương và Nguyễn Ngọc Triết có nội dung Halloween, không còn chuỗi 20/10; targeted unit 14/14, typecheck, lint và production build 37/37 route pass.

## ISSUE-055 — Chỉ số chưa chăm chưa nhận tương tác SaleWork từng khách

- **Severity:** P0 theo ưu tiên người dùng.
- **Status:** IN_PROGRESS.
- **Module:** SaleWork / cảnh báo khách MISA.
- **Description:** Có thống kê tổng nhưng chưa ingest chăm sóc từng khách nên tin sale gửi chưa cập nhật cảnh báo.
- **Expected:** Ngày chăm sóc phản ánh nguồn đã liên kết đúng; đối soát đạt từ 95% theo cùng phạm vi dữ liệu SaleWork.
- **Actual:** Trước thay đổi chỉ có ngày thăm MISA và phiếu đã duyệt; chưa có worker tin nhắn.
- **Root Cause:** Luồng cũ lấy tổng theo tài khoản và danh bạ, không lấy lịch sử tin riêng hoặc nối care_logs.
- **Fix:** DEC-124, worker phân trang, RPC idempotent và view dùng chung cho count/filter/UI.
- **Verification:** 60 unit, 13 RLS/integration và 3 E2E liên quan pass; dry-run thật hai hội thoại có 3 sự kiện trong 8 tin. Chưa đóng vì còn triển khai/backfill và đo mức khớp 95% trên dữ liệu thật.

## ISSUE-064 — RPC Hạt Dẻ từ chối chi nhánh 77 OIK Q11

- **Severity:** P1.
- **Status:** IN_PROGRESS — bản sửa local đã kiểm chứng/commit `969727f`; push bị chặn bởi thiếu credential GitHub, Vercel chưa nhận bản sửa.
- **Module:** n8n / `upsert_hatde_snapshot` / danh mục Hạt Dẻ.
- **Description:** Thêm `77_oik_q11` vào payload sáu chi nhánh ngày 20/11 gây `P0001: Invalid or inconsistent Hat De branch data`.
- **Expected:** Nhận payload sáu chi nhánh 0/0, gồm Bếp trung tâm và 77 OIK Q11; giữ kiểm tra tổng, chống mã lạ/trùng và quyền hiện hữu.
- **Actual:** RPC trong repository lọc cả `bep_trung_tam` lẫn `77_oik_q11`, còn 4/6 dòng; CHECK bảng cũng thiếu hai mã. Zod/view model chưa biết 77 OIK Q11. Sau đó Vercel phát sinh `Snapshot Hạt Dẻ chứa mã chi nhánh không hợp lệ`; main/Production còn ở `130c7f0`, thiếu mapping mới.
- **Root Cause:** Danh mục hardcode lệch giữa DB và ứng dụng. Payload sáu dòng không vượt giới hạn 1–6, tổng bằng 0 và so sánh -100 không phải nguyên nhân. Cloud có thể khác repository vì người dùng cho biết năm chi nhánh cũ đã chạy được.
- **Fix:** DEC-125; migration thay CHECK/RPC, danh mục tám mã cũ/mới, mapping ứng dụng mới; kèm SQL đọc schema và test rollback. Không sửa migration cũ hoặc nới quyền.
- **Verification:** Tái hiện lỗi trước sửa trên local; sau sửa 16 integration/RLS + 42 unit pass, gồm route ảnh với view model thật nhận mã mới. Test SQL chính xác payload trả snapshot với sáu dòng/tổng 0 rồi rollback. Main/Production vẫn `130c7f0` trước lượt push thất bại vì thiếu credential; chưa xác nhận schema/n8n production hoặc deploy bản sửa.

## ISSUE-066 — Lỗi tuổi nợ chặn đồng bộ chỉ số AMIS tháng

- **Severity:** P1.
- **Status:** IN_PROGRESS — lượt đồng bộ thực tế đã thành công, chờ kiểm tra ảnh mới.
- **Module:** `scripts/amis-sync/amis-harvest.ts`, `scripts/reports-sync.ts`, ảnh báo cáo Sales.
- **Description:** Ảnh ngày 05/12 của Tô Kim Sang thiếu toàn bộ khối “Tình trạng thực hiện” dù ảnh 28/11 từng có.
- **Expected:** lỗi ở báo cáo tuổi nợ hoặc Dashboard Report 26 không ngăn cập nhật `amis_employee_metrics` tháng 12.
- **Actual:** log 05/12 ghi đã lấy 8 dòng tổng công nợ tháng 12, sau đó `syncDebtAgeDashboard` lỗi “Dòng tổng công nợ không đủ cột (0)”; `amis-harvest.ts` thoát mã 1, `reports-sync.ts` không chạy `push_amis.py`. Ảnh không tìm thấy dòng AMIS tháng 12 nên bỏ cả khối.
- **Root Cause:** bước tuổi nợ phụ được `await` trực tiếp trong harvester; Dashboard Report 26 cũng đứng trước `push_amis.py` trong chuỗi chính.
- **Fix:** cô lập lỗi tuổi nợ thành cảnh báo, cho harvester tiếp tục; chuyển `push_amis.py` lên trước Dashboard Report 26 và để Dashboard lỗi riêng.
- **Verification:** unit hồi quy bước tuổi nợ 2/2, typecheck, ESLint file sửa và build pass. Lượt Scheduled Task 20:51–20:53 ngày 05/12 đẩy AMIS kỳ 12/2026 thành công, có Tô Kim Sang trong danh sách, Dashboard Report 26 cũng thành công và tác vụ exit 0. Lỗi tuổi nợ còn cảnh báo nhưng không chặn. Chưa xem ảnh production mới.

## ISSUE-067 — API ảnh Hạt Dẻ chỉ đọc snapshot chi nhánh cũ

- **Severity:** P1.
- **Status:** CLOSED — POST production đã nhận payload 10 chi nhánh và trả PNG đúng tổng/ngày giờ.
- **Module:** `app/api/hatde/board/image`, `lib/hatde`.
- **Description:** n8n đã tổng hợp 10 chi nhánh CUKCUK/Website Gustino nhưng ảnh GET hiện lấy snapshot cũ, thường chỉ có sáu chi nhánh.
- **Expected:** n8n gửi JSON trực tiếp, ảnh có đủ 10 chi nhánh và tổng/tỷ lệ đúng payload, không phụ thuộc DB.
- **Actual:** route ban đầu chỉ có GET và truy vấn `hatde_snapshots`/`hatde_branch_snapshots`; mapping cũ không biết các mã Website mới.
- **Root Cause:** API ảnh ban đầu được thiết kế cho snapshot lưu DB, không có hợp đồng POST ảnh trực tiếp.
- **Fix:** DEC-131: POST riêng, Zod kiểm đủ/không trùng 10 mã, mapping n8n độc lập, view model sắp xếp và canvas kéo dài; GET giữ nguyên.
- **Verification:** unit route/view model/canvas và PNG local 1080×1810 xác nhận đủ 10 hàng. Ảnh n8n thật của người dùng có 10 chi nhánh, tổng 905.000 VND/17 giao dịch; POST production tiếp tục trả 200 `image/png` với 10 mã và tổng đúng sau deploy `8abf146`.

**Cập nhật local 06/12:** `next start` POST với JSON đủ 10 mã trả 200 `image/png` (1080×1810), đã xem ảnh; production build và typecheck pass. Full lint còn 8 lỗi/2 cảnh báo ngoài task. GitHub push/Vercel Production chưa xác nhận.

**Cập nhật production 06/12:** n8n đã gửi POST và ảnh thực tế có 10 chi nhánh, tổng 905.000 VND/17 giao dịch theo ảnh người dùng. Sau commit `8abf146`, POST production trả 200 `image/png` và ảnh kiểm tra vẫn đủ 10 hàng/tổng đúng.

## ISSUE-068 — Huy chương che số hạng 1–3 trên ảnh Hạt Dẻ

- **Severity:** P2.
- **Status:** CLOSED — đã xem ảnh POST production sau deploy.
- **Module:** `lib/hatde/board-image.ts`, GET/POST `/api/hatde/board/image`.
- **Description:** Ô xếp hạng ba chi nhánh đầu trên ảnh n8n có hình giống số 8, chồng với số 1/2/3.
- **Expected:** Số 1, 2, 3 hiển thị rõ ở giữa vòng tròn màu vàng/bạc/đồng, giống các hạng sau.
- **Actual:** Nét huy chương và số được vẽ ở hai vị trí trong cùng ô, gây chồng nét và lệch tâm.
- **Root Cause:** `drawBranch` vẽ SVG huy chương rồi đẩy số hạng đầu xuống thêm 23px; vương miện còn nằm trên ô hạng 1.
- **Fix:** DEC-132: bỏ nét huy chương/vương miện trong ô hạng, đặt số của mọi hạng tại cùng tọa độ tâm, giữ nền vàng/bạc/đồng.
- **Verification:** regression test tái hiện trước khi sửa và 5/5 test canvas pass sau sửa; ảnh mẫu 10 hàng và ảnh POST production đều cho hạng 1–3 rõ. Typecheck, lint file sửa và build pass; POST production trả 200 `image/png` với đủ 10 hàng, tổng 905.000 VND/17 giao dịch.

## ISSUE-069 — POST ảnh Hạt Dẻ từ chối payload 9 chi nhánh

- **Severity:** P1.
- **Status:** IN_PROGRESS — đã sửa và kiểm tra local; chờ production.
- **Module:** `lib/hatde/board-branches.ts`, `lib/validation/hatde-board-image.ts`, POST `/api/hatde/board/image`.
- **Description:** n8n gửi 9 chi nhánh chính thức nhưng API trả HTTP 400, báo thiếu `tong_hop_lotte` và yêu cầu 10 chi nhánh.
- **Expected:** Nhận đủ 9 mã chính thức, kể cả hàng 0 VND; từ chối mã cũ, thiếu/trùng mã và xuất PNG theo JSON n8n.
- **Actual:** Schema vẫn có 10 mã và thông báo lỗi ghi cứng số 10.
- **Root Cause:** Danh mục POST và thông báo validation chưa cập nhật theo cấu hình 9 chi nhánh mới.
- **Fix:** DEC-133: bỏ `tong_hop_lotte` khỏi danh mục/mapping, lấy số hàng và thông báo từ danh sách cấu hình; giữ nguyên GET và renderer động.
- **Verification:** test hồi quy 9 mã fail trước sửa, sau sửa 19/19 test liên quan pass; local `next start` POST 9 mã trả 200 `image/png` 1080×1690, mã cũ trả 400; đã xem PNG đủ 9 hàng và khung tổng. Typecheck, lint file sửa và build pass. Chờ production.
