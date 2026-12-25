# 07 — API & Data Flow

## 11/12/2026 — Nhận diện phiên MISA hết hạn khi đồng bộ (ISSUE-071)

Harvester tự động bỏ qua Bearer JWT CRM đã hết hạn thay vì báo `token=OK` chỉ vì request có header. Nút “Chọn tham số” Kế toán được kích hoạt sau khi hiển thị/bật bằng DOM click để các widget nổi của MISA không chặn thao tác. SaleWork vẫn đồng bộ độc lập; CRM/AMIS cần phiên đăng nhập MISA còn hiệu lực để lấy dữ liệu mới.

## 09/12/2026 — Dữ liệu Ads theo tháng (DEC-134)

`getAdFinanceRows()` gọi RPC `get_marketplace_ad_finance_summary()`. Bên cạnh dòng tổng lũy kế và lịch sử, RPC trả `TIKTOK_MONTH`/`SHOPEE_MONTH` từ toàn bộ giao dịch `DEPOSIT` trong tháng Việt Nam hiện tại. `buildAdFinanceViewModel()` dùng hai dòng này cho thẻ báo cáo Triết, ghép hậu tố `/T<n>` theo `getVietnamCurrentMonth()`. Endpoint ảnh n8n và trang preview Admin dùng chung view model; form nhập Ads vẫn lấy dòng tổng lũy kế.

## 05/12/2026 — Ba phép cộng CRM của Vy/Hằng (DEC-129)

`fetch_call_statistics.py` ghi khóa `__CRM70__:<ngày VN>:<mã>` với `conversations = QuantityOfCall`, `outgoing_calls = QuantityOfCalled`, `call_duration = CRM_TOTAL:<TotalCallTime> giây`. `getSaleWorkReport()` nối đúng khóa `VP-TLS-005`/`VP-TLS-006` vào snapshot SaleWork ngày; chỉ cộng ba trường đó. `sent_messages`, `received_messages`, `incoming_calls` vẫn từ SaleWork. Dấu `CRM_TOTAL:` ngăn snapshot cũ lưu `TotalCallAwayTime` bị hiểu thành tổng thời gian; cần sync lại để có tổng thời gian CRM.

## 05/12/2026 — Chọn nền ảnh Noel (DEC-128)

`getSaleWorkReportBackgroundPath()` chọn `/images/christmas-report-background.png` đúng ba khóa SaleWork Vy, Hằng và account sàn TMĐT Triết. Route `/api/salework/report-image` và nút xuất ảnh trên web cùng dùng selector này. Renderer telesale và renderer Triết vẽ dữ liệu động trên nền Noel, không đọc số từ ảnh mẫu; các nguồn SaleWork/CRM/AMIS/Pancake/Ads và cơ chế xác thực giữ nguyên.

## 05/12/2026 — Luồng báo cáo telesale Hằng (DEC-127)

Worker chọn `Hằng Telesale`, chuẩn hóa thành khóa snapshot `Thúy Hằng Abraham Bike` cho đồng bộ ngày/tháng. `getSaleWorkReport()` đọc snapshot ngày và cộng CRM `__CRM70__:<ngày VN>:VP-TLS-006` đúng một lần; AMIS tháng lọc `employee_name = Nguyễn Thị Thúy Hằng`. Trang, bản xem trước và ảnh `/api/salework/report-image?account=Th%C3%BAy%20H%E1%BA%B1ng%20Abraham%20Bike` hiển thị tên/mã Hằng; báo cáo Vy giữ khóa và số riêng.

## 05/12/2026 — Ghép telesale Huỳnh Tố Vy (DEC-126)

Worker chọn `Vy Telesale`, chuẩn hóa về `Abraham Kế Toán Bánhàng` và ghi snapshot như cũ. Khi dựng báo cáo, service nối snapshot CRM `__CRM70__:<ngày VN>:VP-TLS-005`, cộng chỉ số bằng `combineCallMetrics` đúng một lần; phần AMIS dùng `Huỳnh Tố Vy` và tháng hiện tại. Trang SaleWork, danh sách xem trước telesale và renderer dùng nhãn `Huỳnh Tố Vy` / `VP-TLS-005`. URL ảnh vẫn `/api/salework/report-image?account=Abraham%20K%E1%BA%BF%20To%C3%A1n%20B%C3%A1nh%C3%A0ng`; cơ chế xác thực không đổi. Không dùng snapshot CRM hôm trước hoặc mã `CT-QL-003` làm dữ liệu thay thế.

## 19/10/2026 — Luồng Pancake Việt Nam và Singapore

Supabase Cron gọi `pancake-sync`; worker chạy hai shop độc lập bằng `Promise.allSettled`. Shop Việt Nam đọc mọi nguồn theo ngày UTC+7, shop Singapore đọc ngày UTC+8 và nhận hai nguồn Shopee/TikTok. Mỗi shop gọi cùng RPC upsert theo khóa `(report_date, shop_id)`. UI/route ảnh đọc collection hai snapshot; tổng quan lấy Việt Nam, phần nguồn hiển thị riêng Singapore bằng SGD.
> 2026-10-19 — Bàn giao tài khoản telesale kế toán: báo cáo ngày tiếp tục đọc snapshot SaleWork bằng khóa `Abraham Kế Toán Bánhàng`, nhưng tên hiển thị đổi thành `Nguyễn Thị Kim Hương`, mã hiển thị và khóa ghép CRM Report 70 đổi thành `CT-QL-003`, còn số liệu tháng ghép từ `amis_employee_metrics.employee_name = Nguyễn Thị Kim Hương`. Không đổi tập tài khoản hoặc luồng đồng bộ SaleWork, không sửa schema/RLS.

> 2026-10-05 — Lọc cam kết Sales: parse `commitment=committed|uncommitted`; service đọc ID plan có committed_sales non-null theo employee/tháng với range 500/count exact, rồi áp in/not.in vào query khách trước count/sort/range. Không tải toàn bộ khách để lọc JS, không thay schema/RLS. PK plans `(period_month,misa_employee_id,misa_customer_id)` phục vụ truy vấn. Popup phân trang 100 khách/lần, giữ commitment trong search/chọn tháng/page.

> 2026-10-05 — Report 44: bộ chọn doanh số Sales sinh dải tháng từ 08/2025 (hoặc kỳ lưu cũ hơn) đến tháng hiện tại theo Asia/Ho_Chi_Minh, không phụ thuộc kỳ đã đồng bộ; mặc định tháng hiện tại. Query ghép theo mã khách và tháng vẫn giữ RLS. Chưa có bản ghi → `—`, bản ghi 0 → `0 ₫`. Đã đồng bộ kỳ 10/2025–10/2026 với 950 mã/12.350 dòng; kỳ 08–09/2025 đã lưu trước đó không bị xóa.

> Cập nhật 2026-10-01: dữ liệu SaleWork ngày chỉ được ghép vào ảnh chia sẻ khi `salework_reports.updated_at` quy đổi sang `Asia/Ho_Chi_Minh` trùng ngày nghiệp vụ hiện tại. Snapshot cũ phải hiển thị `—`, không fallback sang ngày trước (ISSUE-056).
>
> `reports:sync` chạy AMIS, SaleWork và CRM cuộc gọi thành ba nhóm độc lập. Nhóm trước thất bại không chặn nhóm sau; tác vụ chỉ tổng hợp exit thất bại sau khi đã thử cả ba nguồn (ISSUE-057).

**DEC-092 (2026-09-23):** `fetch_report119.py` cào đủ nhân viên và mọi trang `Account/Grid`, đối chiếu số khách từng nhân viên rồi gọi RPC thay snapshot tháng nguyên tử. Lỗi token/phân trang/số lượng/ghi DB trả exit khác 0 và giữ snapshot cũ. `reports:sync` và monthly worker đều chạy bước này.

Trang `/admin/misa-employees` và route chi tiết đọc hai bảng snapshot bằng Supabase session client chịu RLS; không gọi API MISA trong request web. Tìm kiếm, bộ lọc và phân trang chạy server-side trên snapshot, nên Vercel không cần `AMIS_BEARER_TOKEN` để hiển thị dữ liệu đã đồng bộ.

**2026-09-23 — Telesale kế toán:** riêng view model ảnh SaleWork, dòng “Doanh thu đã ghi” lấy `amis_employee_metrics.receive_amount` làm THỰC ĐẠT; không dùng `net_sales`. Thay đổi này không chạm view model Tổng kết tháng.

**ISSUE-054 (2026-09-14):** selectActMonth kiểm tra input.checked của từng Chọn tất cả, chỉclick nếu chưa chọn; chờ counterNV/khách>0 và cảhai checkboxchecked trước Xem báo cáo (60s). MISA restorechecked và tảicount saupopup, không giảđịnh danh sách chưachọn. Khôngđổi request/API/schema.

**DEC-090 (2026-09-14):** disconnect AMIS đóng tab trong finally trước ngắt transport CDP; khóa PID luôn giải phóng. Lượt kế tiếp dùng lại profile, mở tab mới hoặc Chrome nếu endpoint chưa chạy. Trigger Windows PT10M; thứ tự nguồn sync giữ nguyên.

**ISSUE-053 cập nhật 2026-09-14:** SaleWork chờ đăng ký kênh `/session/` WebSocket trước mở thống kê. Nút Tổng hợp gửi `/api/statistic/overview` với statisticType conversation; HTTP trả số tác vụ, kết quả tới sau qua WebSocket. Chờ tiến độ tải biến mất tối đa 180s rồi lấy hai lượt bảng đủ tài khoản, ổn định mới ghi. Lượt đọc lại bắt đầu trang 1 để không mất các trang trước. Không sửa response phía nguồn/force click/ghi dữ liệu thiếu.

### Cập nhật 2026-09-14 — ISSUE-053

`reports:sync` giữ thứ tự harvest → push AMIS → SaleWork → Report70. Harvest tự chọn tháng hiện tại theo giờ VN khi không truyền --month, tạo cache tổng công nợ cùng kỳ trước push; login không scrape trừ khi yêu cầu --month. Cache khác kỳ tiếp tục bị từ chối. SaleWork chờ mọi loading mask và tải lại tối đa một lần trong bước mở bộ lọc trước chọn tài khoản/ghi; lỗi tải cuối cùng trả exit 1.

## Bổ sung 12/09/2026 — DEC-089

Form công tác phí → Zod tháng → auth/Admin active → danh sách người nhận server + Zod tiền → RPC nguyên tử → revalidate công tác phí/tổng kết tháng. Ảnh tháng gọi getMonthlyTravelExpense theo `profileId ?? id`, đúng period; null/0 phân biệt, không gán kỳ khác. Không thêm CRUD REST.

## Bổ sung 12/09/2026 — DEC-088

Admin chọn tháng → form ba nhân viên → Server Action validate tháng/auth/Admin active/người nhận server/tiền → service RPC lưu nguyên tử → revalidate lương và tổng kết tháng. Ảnh tháng lấy lương theo `profileId ?? participant.id` và đúng period; null là chưa nhập, 0 là số tiền đã nhập. Không thêm CRUD REST.

DEC-087 source: Report 119 scope cũ chưa chứa Kim Hương, `push_amis.pull_nvkd` chỉ bổ sung đúng tên + ID 23 từ THỐNG ĐẠT GROUP (1), không đổi scope/dòng của người khác. Nếu scope cũ đã có tên thì không override. Dashboard/Kế toán như sale khác, không hardcode tiền. API tháng 8 xác minh doanh số 168.805.000, công nợ 163.821.200, KH mua trong kỳ 7, đơn 10; trả hàng 369.000. Sync tháng 8 chỉ UPSERT dòng Kim Hương và đối chiếu response sau ghi.

DEC-087: Tổng kết tháng `amis-kim-huong` → AMIS `Nguyễn Thị Kim Hương` + period_month của tháng chọn, dùng current_amount/receive_amount/các cột thống kê như sale khác. SaleWork account null nên không gọi getter SaleWork; không mở browser hoặc sửa worker/tập sync SaleWork. Chỉ tiêu/lương/công tác phí chưa liên kết Sales profile để null.

### Ngoại lệ August accounting (DEC-085)

DEC-086: Feature đọc thêm `getAmisMetricsForShare(sessionClient, 'Nguyễn Thị Như Quỳnh', '2026-08-01')`, chỉ ghép `receive_amount` vào Abraham tháng 8. Target lấy dòng CRM gốc, các số còn lại snapshot Report 119. Không hardcode số tiền, nguồn thiếu trả null; tháng khác không đọc thêm dòng này. Cột nguồn receive_amount tháng 8 đã đồng bộ riêng và so sánh response thành công: 391.973.996.

`python scripts/amis-sync/sync_monthly_accounting_august.py --write` đọc Report 119 kỳ tùy chọn `Period=0`, 01–31/08/2026, đơn vị 10, nhân viên 60; ghi một snapshot `amis_employee_metrics` khóa `__MONTHLY119__:2026-08:10:60`. Số lượng chuẩn hóa integer, thiếu cột/nhân viên trùng phải lỗi, sau ghi so sánh response với payload. `current_amount` snapshot này lấy `Sales`, không đổi nghĩa cột ở dòng AMIS thường. Feature tháng chỉ dùng snapshot cho đúng participant/tháng, giữ target/công nợ từ AMIS thường; thiếu snapshot không lấy scope sai. Admin đối chiếu loại snapshot kỹ thuật, view SQL thô vẫn chứa nó. Không mở browser, không sửa snapshot SaleWork/dòng AMIS thường/tháng 9.

> Bổ sung DEC-084: `/admin/monthly-summaries?month=YYYY-MM&sales=salework-accounting-sales` mở ảnh theo route tháng hiện hữu. Feature query ánh xạ participant sang SaleWork `Abraham Kế Toán Bánhàng` và AMIS `Kế Toán Bán Hàng` từ `AMIS_EMPLOYEE_MAP`; cả hai cùng lọc kỳ đang chọn. Participant không có `profileId`, vì vậy bỏ qua query chỉ tiêu/lương/công tác phí theo UUID và trả các khoản chưa liên kết là null. Route vẫn `private, no-store`.

> Status: ACTIVE | Phase: 16 | Last updated: 2026-08-11
> Nguồn sự thật cấp trên: BIKEFORCE_MASTER_SPEC.md → docs/11-decisions.md → tài liệu này
> Đáp ứng Master Spec §51.

---

## 1. Phạm vi và nguyên tắc

BikeForce **không có REST API riêng cho CRUD báo cáo** (DEC-003). Toàn bộ đường dữ liệu gồm đúng ba loại:

| Loại | Số lượng | Chạy ở đâu | Chịu RLS? | Dùng khi |
|---|---:|---|---|---|
| **Server Action** | 10 | Vercel Node runtime | Có (dùng server client) | Mọi thao tác **ghi** |
| **Route Handler** | 1 | Vercel Node runtime | Có | Chỉ khi phải trả **binary** (ảnh PNG) |
| **Query function** (`services/`) | 9 | Gọi từ Server Component | Có | Mọi thao tác **đọc** |

### 1.1 Bốn quy tắc bất di bất dịch

> **QUY TẮC 1 — Mọi hàm ghi tự kiểm tra auth + role + quyền sở hữu.**
> Không hàm nào được giả định "layout đã chặn rồi nên chắc là đúng role". Server Action là **endpoint công khai** — bất kỳ ai cũng gọi được bằng một HTTP request thủ công. Đây là guideline `Validate Server Action input` mà skill ui-ux-pro-max trả về cho stack `nextjs` ở mức `Severity: High`, và là NFR-006.

> **QUY TẮC 2 — Không bao giờ tin `sales_id` từ client.**
> `sales_id` **luôn** lấy từ `auth.uid()` phía server. Không có Server Action nào nhận `sales_id` làm tham số. Điều này chặn hoàn toàn lớp tấn công "sửa payload để ghi vào báo cáo người khác" ngay cả khi RLS có sai sót.

> **QUY TẮC 3 — Không bao giờ tin `report_date` từ client.**
> Ngày nghiệp vụ do server tính bằng `getVietnamToday()` (BR-005, DEC-009). Đồng hồ máy client có thể sai hoặc bị cố tình đổi để tạo báo cáo cho ngày khác.

> **QUY TẮC 4 — Không ném lỗi Postgres thô ra client.**
> Server Action bắt lỗi, ghi log chi tiết ở server, và trả về `ActionResult` với một mã lỗi ứng dụng cùng thông báo tiếng Việt an toàn (NFR-014). Thông báo lỗi database có thể lộ tên bảng, tên constraint và cấu trúc schema.

### 1.2 Hợp đồng trả về dùng chung

```ts
// lib/types/action-result.ts — ĐỀ XUẤT, chưa triển khai
export type ActionResult<T = void> =
  | { ok: true;  data: T }
  | { ok: false; code: ErrorCode; message: string; fieldErrors?: Record<string, string> }
```

Discriminated union, không phải `{ success, error, data }` lỏng lẻo — TypeScript bắt buộc kiểm tra `ok` trước khi chạm vào `data`, nên không thể quên xử lý nhánh lỗi.

`fieldErrors` chỉ có khi `code === 'VALIDATION_FAILED'`, khoá là tên field để UI gắn lỗi ngay dưới đúng ô (`error-placement`) và focus ô lỗi đầu tiên (`focus-management`).

### 1.3 Khung xử lý chung của mọi Server Action

```ts
// ĐỀ XUẤT, chưa triển khai — mọi Server Action đi đúng 7 bước này
'use server'

export async function someAction(input: unknown): Promise<ActionResult<T>> {
  // 1. Xác thực — chưa đăng nhập thì dừng ngay
  const supabase = await createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return fail('UNAUTHENTICATED')

  // 2. Lấy profile: role + is_active (BR-009)
  const profile = await getMyProfile(supabase)
  if (!profile?.is_active) return fail('INACTIVE_ACCOUNT')

  // 3. Kiểm tra role
  if (profile.role !== 'SALES') return fail('FORBIDDEN')

  // 4. Validate bằng CÙNG Zod schema mà client dùng
  const parsed = someSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  // 5. Dữ liệu do server quyết định — không nhận từ client
  const reportDate = getVietnamToday()

  // 6. Ghi qua services/, dưới RLS
  try { ... } catch (e) { logServer(e); return mapDbError(e) }

  // 7. revalidatePath + trả kết quả
  revalidatePath('/sales/today')
  return { ok: true, data }
}
```

**Bước 1–3 là thừa về mặt lý thuyết** vì RLS đã chặn ở database. Chúng vẫn tồn tại vì: (a) cho ra thông báo lỗi tử tế thay vì "0 rows affected" khó hiểu; (b) là lớp phòng thủ nếu một policy bị viết sai; (c) tránh một round-trip database vô ích.

---

## 2. Sơ đồ luồng dữ liệu

### 2.1 Kiểu tóm tắt của Master Spec §51

```text
MorningReportForm
→ Zod (morningReportSchema, client)
→ saveMorningReport()
→ Zod (cùng schema, server)
→ auth + role + is_active
→ services/reports.insertMorningReport()
→ Supabase (RLS: reports_insert_own_today)
→ daily_reports
→ revalidatePath('/sales/today')
```

```text
EveningReportForm
→ Zod (eveningReportSchema)
→ saveEveningReport()
→ authorizeSalesWrite()  (auth + is_active + role SALES — DEC-036)
→ kiểm tra status hiện tại = MORNING_SUBMITTED (BR-007, BR-008)
→ services/reports.completeEveningReport()
→ Supabase (RLS: reports_update_own_open)
→ daily_reports.status = COMPLETED
→ revalidatePath('/sales/today')
→ redirect('/sales/today?saved=evening')            (DEC-037)
→ /sales/today đọc lại status ĐÃ PERSIST → nút ảnh đổi sang bản KẾT QUẢ (BR-002, DEC-058)
```

> Tên hàm service là **`completeEveningReport`**, không phải `completeReport` như bản phác thảo đầu tiên của mục này — khớp ví dụ đặt tên Server Action ở `AGENTS.md §3` và `SESSION_CHECKPOINT.md`.

```text
ShareButton
→ fetch('/api/reports/[id]/share-image')
→ Route Handler: auth → RLS đọc report → kiểm tra status = COMPLETED
→ ImageResponse 1080×1920 (Satori)
→ blob
→ navigator.share({ files }) hoặc <a download>
```

### 2.2 Danh sách Admin — lọc và phân trang phía server

```mermaid
flowchart TD
    U["Admin đổi bộ lọc"] --> URL["Cập nhật searchParams<br/>?month=2026-08&salesId=…&status=…&page=2"]
    URL --> RSC["Server Component đọc searchParams"]
    RSC --> SVC["services/reports.getAdminReports"]
    SVC --> Q["Supabase query:<br/>select cột cụ thể<br/>+ eq/gte/lte theo filter<br/>+ range phân trang<br/>+ count exact"]
    Q --> IDX["Index idx_daily_reports_date_status"]
    IDX --> DB[("daily_reports<br/>dưới RLS")]
    DB --> RSC2["Trả đúng 1 trang dữ liệu"]
    RSC2 --> UI["Render bảng + Pagination"]
```

**Vì sao lọc luôn ở server, không bao giờ ở client** (NFR-002): tải toàn bộ báo cáo về trình duyệt rồi lọc bằng JavaScript nghĩa là (a) truyền dữ liệu của **mọi** Sales về máy một người — dữ liệu vẫn nằm trong bộ nhớ trình duyệt kể cả khi UI không hiển thị; (b) tốn băng thông trên mạng di động; (c) không dùng được index; (d) chậm dần theo thời gian một cách âm thầm. Bộ lọc nằm trong URL để `state-preservation` hoạt động — quay lại là khôi phục đúng bộ lọc.

---

## 3. Catalogue — Server Actions

> Trạng thái triển khai tính tới **2026-08-07 (hết Phase 3)**:
>
> | Action | Trạng thái | File thật |
> |---|---|---|
> | `signIn` · `signOut` | ✅ **ĐÃ TRIỂN KHAI** (Phase 2) | `features/auth/actions.ts` |
> | `saveMorningReport` · `updateMorningReport` | ✅ **ĐÃ TRIỂN KHAI** (Phase 3) | `features/report-morning/actions.ts` |
> | `saveEveningReport` | ✅ **ĐÃ TRIỂN KHAI** (Phase 4) | `features/report-evening/actions.ts` |
> | `changePassword` · `updateOwnProfile` | ⏳ đề xuất — Phase 7 (UC-11) | — |
> | `createSalesAccount` · `updateSalesProfile` · `setSalesActiveStatus` | ⏳ đề xuất — Phase 10 | — |
>
> **Hai điểm bản triển khai đi khác tài liệu này — đã ghi thành DEC-034, đọc trước khi sửa:**
>
> 1. **Payload dùng `snake_case` trùng tên cột** (`planned_route`, `target_revenue`, …), **không** `camelCase` như ví dụ ở §3.5 bên dưới. Nhờ vậy output của Zod gắn thẳng vào `TablesInsert<'daily_reports'>` mà không cần tầng ánh xạ, và `fieldErrors` khớp thẳng `name` của input. `docs/08 §3.6` vốn đã viết theo `snake_case`.
> 2. **`ActionResult` thành công của luồng báo cáo mang thêm `data.notice`** — **server** quyết định câu xác nhận nào hiện ở `/sales/today`, client không suy ra từ `mode` của form. Lý do là một lỗi thật đã gặp: `revalidatePath` khiến trang form render lại ở chế độ SỬA ngay sau khi TẠO thành công.
>
> Ngoài hai điểm đó, bản triển khai bám đúng bảng bên dưới, kể cả thứ tự 7 bước của §1.3.

### 3.1 `signIn`

| Mục | Nội dung |
|---|---|
| **Loại** | Server Action |
| **File** | `features/auth/actions.ts` |
| **Input** | `{ email: string; password: string }` |
| **Zod** | `z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1) })` |
| **Validation** | Định dạng email; mật khẩu không rỗng. **Không** tiết lộ email có tồn tại hay không |
| **Permission** | Public |
| **Database** | `supabase.auth.signInWithPassword()`; sau đó đọc `profiles` lấy `role` + `is_active` |
| **Output** | `ActionResult<{ role: 'ADMIN' \| 'SALES' }>` → UI redirect `/admin` hoặc `/sales/today` |
| **Errors** | `INVALID_CREDENTIALS` → "Email hoặc mật khẩu không đúng." (dùng chung cho cả sai email lẫn sai mật khẩu, chống dò tài khoản) · `INACTIVE_ACCOUNT` → "Tài khoản đã bị vô hiệu hoá. Vui lòng liên hệ quản lý." **và phải `signOut()` ngay** (BR-009) · `VALIDATION_FAILED` |
| **Revalidate** | — (redirect) |

### 3.2 `signOut`

| Mục | Nội dung |
|---|---|
| **File** | `features/auth/actions.ts` |
| **Input** | — |
| **Permission** | Đã đăng nhập |
| **Database** | `supabase.auth.signOut()` → xoá cookie phiên |
| **Output** | `ActionResult<void>` → redirect `/login` |
| **Errors** | Kể cả lỗi vẫn xoá cookie và redirect — không để người dùng mắc kẹt |

### 3.3 `changePassword`

| Mục | Nội dung |
|---|---|
| **File** | `features/auth/actions.ts` |
| **Input** | `{ currentPassword: string; newPassword: string; confirmPassword: string }` |
| **Zod** | `newPassword` ≥ 8 ký tự, có chữ và số; `confirmPassword` phải khớp (`.refine`) |
| **Permission** | Đã đăng nhập + `is_active` |
| **Database** | Xác minh mật khẩu cũ bằng `signInWithPassword` (Supabase không có API verify riêng), rồi `supabase.auth.updateUser({ password })` |
| **Output** | `ActionResult<void>` + toast "Đã đổi mật khẩu" |
| **Errors** | `INVALID_CREDENTIALS` → "Mật khẩu hiện tại không đúng." · `VALIDATION_FAILED` với `fieldErrors` |
| **Revalidate** | — |

### 3.4 `updateOwnProfile`

| Mục | Nội dung |
|---|---|
| **File** | `features/auth/actions.ts` |
| **Input** | `{ fullName: string; phone?: string }` |
| **Zod** | `fullName` trim 1–100; `phone` khớp `/^[0-9+ ]{8,15}$/` hoặc bỏ trống |
| **Permission** | Đã đăng nhập + `is_active`. Chỉ sửa được **chính mình** |
| **Database** | `update profiles set full_name, phone where id = auth.uid()` — RLS `profiles_update_self` |
| **Output** | `ActionResult<Profile>` |
| **Errors** | `VALIDATION_FAILED` · `FORBIDDEN` nếu payload cố chèn `role`/`is_active`/`email` — trigger `guard_profile_self_update()` chặn ở DB, action cũng chỉ chọn đúng 2 field để ghi |
| **Revalidate** | `/sales/account`, `/admin/account` |

### 3.5 `saveMorningReport` — UC-04

| Mục | Nội dung |
|---|---|
| **File** | `features/report-morning/actions.ts` |
| **Input** | `{ plannedRoute, visitPurpose?, targetVisitPoints, targetSalesQuantity, targetRevenue, targetCustomerVisits }` — **không có** `salesId`, **không có** `reportDate` (QUY TẮC 2, 3) |
| **Zod** | `morningReportSchema` trong `lib/validation/` — dùng chung client + server. Ràng buộc khớp đúng bảng ở `docs/04 §7` |
| **Validation** | Số nguyên ≥ 0, trong trần (BR-006, BR-017); `plannedRoute` 1–300 ký tự; từ chối `NaN`/`Infinity`/số âm/chuỗi rác |
| **Permission** | Đã đăng nhập + `role = 'SALES'` + `is_active` |
| **Database** | `insert into daily_reports (sales_id = auth.uid(), report_date = vn_today(), status = 'MORNING_SUBMITTED', …)` — RLS `reports_insert_own_today` |
| **Output** | ⚠ **Không trả về gì khi thành công — action tự `redirect('/sales/today?saved=morning')`** (PHASE 14, **DEC-059**). Kiểu trả về chỉ còn nhánh lỗi: `Exclude<ActionResult<never>, { ok: true }> \| null`, giống hệt `saveEveningReport` |
| **Errors** | `DUPLICATE_REPORT` (Postgres `23505`) → "Hôm nay bạn đã có báo cáo rồi. Hãy mở báo cáo hiện có." + link (BR-001) · `VALIDATION_FAILED` · `FORBIDDEN` · `INACTIVE_ACCOUNT` · `NETWORK` |
| **Revalidate** | `/sales/today` và `/sales/today/evening`. ⚠ **Cố ý KHÔNG revalidate `/sales/today/morning`** — chính trang đang mở, và từ DEC-055 nó không còn nội dung nào để làm mới |
| **Ghi chú** | Lỗi `23505` là đường phòng thủ **thật sự** cho tình huống hai tab bấm Lưu cùng lúc — không thể chặn ở tầng ứng dụng |

### 3.6 ~~`updateMorningReport` — UC-05~~ — ĐÃ XOÁ (PHASE 14, DEC-055)

Server Action này **không còn tồn tại**, cùng với hàm service `updateMorningReport()` và toàn bộ
chế độ `edit` của form sáng. Cam kết đầu ngày khoá ngay khi gửi.

⚠ **Đừng viết lại nó.** Nếu một ngày nghiệp vụ đổi ý, phải có DEC mới, và khi đó **bắt buộc** kèm
audit log (AF-12, ISSUE-007) — đúng điều DEC-026 đã ghi từ đầu.

⚠ **Policy `reports_update_own_open` KHÔNG bị gỡ** — nó vẫn phục vụ `saveEveningReport` ở §3.7,
nay là **đường UPDATE duy nhất** của ứng dụng trên `daily_reports`.

### 3.7 `saveEveningReport` — UC-06

> ✅ **ĐÃ TRIỂN KHAI (Phase 4, 2026-08-07).** Bảng dưới đây đã được cập nhật theo bản chạy thật; hai điểm đi khác bản đề xuất ban đầu được đánh dấu ⚠ và có DEC riêng.

| Mục | Nội dung |
|---|---|
| **File** | `features/report-evening/actions.ts` |
| **Input** | `report_id` + `{ actual_route?, actual_visit_points, actual_sales_quantity, actual_revenue, actual_customer_visits, evening_note? }` — ⚠ **`snake_case`** trùng tên cột, đúng như DEC-034 đã chốt cho luồng sáng |
| **Zod** | `eveningReportSchema` trong `lib/validation/report.ts`; 4 chỉ số `actual_*` **bắt buộc** (khớp `ck_completed_requires_actuals`), `actual_route` ≤ 300, `evening_note` ≤ 1000 ký tự (BR-018) |
| **Permission** | Chủ báo cáo + `is_active` + `role = 'SALES'` + `status = 'MORNING_SUBMITTED'` (BR-007) — guard dùng chung `authorizeSalesWrite()` của `features/auth/queries.ts` (DEC-036) |
| **Database** | `services/reports.completeEveningReport()` → `update daily_reports set actual_*, evening_note, evening_submitted_at, status = 'COMPLETED' where id = $1 and sales_id = $2` — **một câu lệnh duy nhất**, vì `ck_completed_requires_actuals` đánh giá trên dòng sau khi lệnh chạy xong |
| **Output** | ⚠ **Không trả về gì khi thành công — action tự `redirect('/sales/today?saved=evening')`** (DEC-037, ISSUE-014). Kiểu trả về chỉ còn nhánh lỗi: `Exclude<ActionResult<never>, { ok: true }> \| null` |
| **Errors** | `NOT_FOUND` → "Không tìm thấy báo cáo." · `NOT_FOUND` → "Chưa có báo cáo đầu ngày cho hôm nay." (BR-007) · `CONFLICT` → "Báo cáo hôm nay đã hoàn tất rồi." (BR-019) · `VALIDATION` với `fieldErrors` · `UNKNOWN` → "Không lưu được. Kiểm tra kết nối rồi thử lại." — **form giữ nguyên dữ liệu** (NFR-010, đã kiểm chứng trên Chromium) |
| **Revalidate** | `/sales/today` và `/sales/today/morning`. ⚠ **Cố ý KHÔNG revalidate `/sales/today/evening`** — xem ISSUE-014 |
| **Ba lớp chặn `report_id`** | (1) action đối chiếu `report_id` với báo cáo của `getVietnamToday()` — chặn hoàn tất một báo cáo NGÀY CŨ còn mở (BR-021, RLS **không** chặn việc này); (2) `.eq('sales_id')` trong service; (3) RLS `reports_update_own_open` |

> **Điểm quan trọng nhất của cả tài liệu này:** nút xuất ảnh — cả **có hiện không** lẫn **hiện bản nào** — **phải** bắt nguồn từ `status` đã persist, không được suy ra từ "form đã điền đủ" hay từ state phía client. Master Spec §12 nói thẳng: *"Nút Export không được enable chỉ vì form 'trông có vẻ đầy đủ'."* DEC-058 nới điều kiện *khi nào xuất được*, **không** nới điều kiện *lấy sự thật từ đâu*.
>
> ⚠ **Bản triển khai đi CHẶT HƠN bản đề xuất, không lỏng hơn.** Đề xuất ban đầu là "UI bật nút khi nhận `status: 'COMPLETED'` từ action". Thực tế nút Xuất ảnh nằm ở `/sales/today`, và điều kiện bật của nó là `getTodayView(report).canExportImage` — tức đọc `status` **đã persist trong database** ở lần render kế tiếp. Không có đường nào cho giá trị trả về của action, hay trạng thái form, tham gia vào quyết định đó.

### 3.8 `createSalesAccount` — UC-17

| Mục | Nội dung |
|---|---|
| **File** | `features/admin-sales-management/actions.ts` — **nơi duy nhất** được import `lib/supabase/admin.ts` (DEC-005) |
| **Input** | `{ email, fullName, phone?, employeeCode?, temporaryPassword }` |
| **Zod** | email hợp lệ; `fullName` 1–100; `temporaryPassword` ≥ 8 |
| **Permission** | `role = 'ADMIN'` + `is_active` — **kiểm tra bằng server client trước**, rồi mới chạm tới admin client |
| **Database** | `adminClient.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name, phone, employee_code, role: 'SALES' } })` → trigger `handle_new_user()` tạo dòng `profiles` |
| **Output** | `ActionResult<{ userId: string }>` |
| **Errors** | `EMAIL_EXISTS` → "Email này đã được sử dụng." · `EMPLOYEE_CODE_EXISTS` (`23505` trên `employee_code`) → "Mã nhân viên đã tồn tại." · `FORBIDDEN` |
| **Revalidate** | `/admin/sales` |
| **Bảo mật** | Mật khẩu tạm **không bao giờ** được ghi log. Nếu `createUser` thành công nhưng trigger lỗi thì phải xoá user vừa tạo để không còn `auth.users` mồ côi không có `profiles` |

### 3.9 `updateSalesProfile` — UC-18

| Mục | Nội dung |
|---|---|
| **File** | `features/admin-sales-management/actions.ts` |
| **Input** | `{ profileId, fullName, phone?, employeeCode? }` |
| **Permission** | `role = 'ADMIN'` + `is_active` |
| **Database** | `update profiles … where id = $1` — RLS `profiles_update_admin` |
| **Output** | `ActionResult<Profile>` |
| **Errors** | `EMPLOYEE_CODE_EXISTS` · `PROFILE_NOT_FOUND` · `FORBIDDEN` |
| **Revalidate** | `/admin/sales`, `/admin/sales/[id]` |
| **Ghi chú** | Đổi `email` phải đi qua `auth.admin.updateUserById` **và** cập nhật `profiles.email` trong cùng một thao tác, nếu không hai nơi lệch nhau (BR-025). Cân nhắc **không** cho đổi email ở v1 |

### 3.10 `setSalesActiveStatus` — UC-19

| Mục | Nội dung |
|---|---|
| **File** | `features/admin-sales-management/actions.ts` |
| **Input** | `{ profileId: string; isActive: boolean }` |
| **Permission** | `role = 'ADMIN'` + `is_active` |
| **Validation** | **Admin không được tự vô hiệu hoá chính mình** — chặn khoá hệ thống. Cân nhắc chặn luôn việc vô hiệu hoá Admin cuối cùng còn active |
| **Database** | `update profiles set is_active = $2 where id = $1` |
| **Output** | `ActionResult<void>` |
| **Errors** | `FORBIDDEN` · `CANNOT_DEACTIVATE_SELF` → "Bạn không thể tự vô hiệu hoá tài khoản của mình." |
| **Revalidate** | `/admin/sales`, `/admin/sales/[id]`, `/admin` |
| **Ghi chú** | Vô hiệu hoá **không** xoá dữ liệu. Báo cáo cũ vẫn còn và vẫn tính vào thống kê lịch sử. Phiên đang hoạt động của người bị khoá sẽ bị middleware phát hiện ở request tiếp theo và ép đăng xuất |

---

## 4. Catalogue — Route Handler

### 4.1 `GET /api/reports/[id]/share-image` — UC-08, FR-018

> ✅ **ĐÃ TRIỂN KHAI — Phase 6, 2026-08-08.** Bảng dưới đây là hợp đồng thật, đã kiểm chứng 44/44 phép kiểm. Bốn điểm cần biết trước khi sửa route này:
> 1. **Tên file là `route.tsx`**, không phải `.ts` — nó chứa JSX của thẻ ảnh.
> 2. **Chưa đăng nhập trả 401 từ `middleware.ts`**, không phải từ route handler — xem **DEC-039**/**ISSUE-015**. Route handler vẫn giữ nhánh 401 của riêng nó làm lớp thứ hai; hai nơi trả cùng một hình dạng `{ code, message }`.
> 3. Ngoài 401, middleware còn trả **403 `ACCOUNT_DISABLED`** cho tài khoản bị vô hiệu hoá giữa phiên (BR-009), trước khi route chạy.
> 4. Route đọc dữ liệu bằng **`services/reports.getReportForShare()`** và dựng chuỗi bằng **`lib/reports/share-card.ts`** — nó không tự truy vấn và không tự format gì cả.

| Mục | Nội dung |
|---|---|
| **File** | `app/api/reports/[id]/share-image/route.tsx` |
| **Runtime** | Node (cần đọc file font bằng `fs` cho Satori) |
| **Input** | Path param `id` (uuid) + query param tuỳ chọn **`?view=1`** (PHASE 14 — **DEC-061**). ⚠ `view` **không** ảnh hưởng nội dung ảnh, chỉ đổi `Content-Disposition` từ `attachment` sang `inline`. **Biến thể ảnh vẫn suy ra từ `status` đọc trong database**, client không chọn được (DEC-058) |
| **Validation** | `id` phải là uuid hợp lệ — nếu không, trả 404 luôn, không truy vấn database |
| **Permission** | 1) Có phiên đăng nhập, nếu không → **401**. 2) Đọc report qua **server client** — RLS `reports_select_own_or_admin` tự chặn: Sales chỉ thấy của mình, Admin thấy tất cả (BR-003, BR-022). 3) Nếu 0 row → **404**. ⚠ **PHASE 14 (DEC-058): bước 4 cũ — `status !== 'COMPLETED'` → 403 — ĐÃ BỊ XOÁ.** `status` nay chọn **biến thể** ảnh chứ không chặn |
| **Database** | **BỐN** truy vấn, cùng đi qua server client chịu RLS (DEC-070/071):<br>1. `getReportForShare()` — báo cáo và hồ sơ Sales.<br>2. `listMonthToDateMetrics()` — tối đa 31 dòng để dựng đường lùi doanh thu tháng.<br>3. `getAmisMetricsForShare()` — số AMIS, gồm `no_of_orders` và `return_sales` bổ sung ngày 2026-08-21.<br>4. `getMonthlyTargets()` — chỉ tiêu doanh số/doanh thu tháng do Admin giao.<br>Hai truy vấn (3) và (4) chạy song song. Chọn đúng cột cần, không `select *` |
| **Số liệu AMIS bổ sung** | `no_of_orders`, `current_amount / no_of_orders` và `return_sales` nối tiếp bảng thành ba dòng canh giữa **SL ĐH đã ghi · Giá trị trung bình 1 đơn · Giá trị hàng hóa trả hàng**. Mỗi dòng chỉ render tên + giá trị thực đạt; không render cột chỉ tiêu/% không áp dụng. Chúng không vào `KpiMetric`, không tính `%` và không tham gia BR-024. Mẫu số 0 hoặc dữ liệu không dùng được → `—`, tuyệt đối không `NaN`/`Infinity` |
| **Lũy kế tháng** | Mốc dừng do `shareMonthRange(report_date, variant)` chọn: bản **chiều** cộng tới hết ngày báo cáo; bản **sáng** cộng tới **hết ngày hôm trước** (hôm đó chưa có thực đạt). Ba con số dựng bằng `summarizeMonthToDate()` — hàm thuần ở `lib/reports/month-summary.ts`; **không** có `sum()` hay hàm SQL nào, vì "ngày đạt KPI" là BR-024 áp lên `calculateAchievement()` và BR-011 cấm persist `%`. Truy vấn hỏng → `monthly = null` → thẻ **bỏ hẳn cụm** thay vì in `0 ₫` sai sự thật |
| **Output** | `ImageResponse` PNG 1080×1920, **hai biến thể** (DEC-058). Header: `Content-Type: image/png`, `Cache-Control: private, no-store`, và `Content-Disposition: **attachment**; filename="Bao_Cao_Cuoi_Ngay_2026-08-07.png"` cho bản chiều / `"Bao_Cao_Ngay_2026-08-07.png"` cho bản sáng (FR-019, tên ngắn để Zalo không hiện họ tên dài dưới ảnh).<br>⚠ **PHASE 14 (DEC-061):** có `?view=1` thì chữ `attachment` đổi thành **`inline`** — **tên file giữ nguyên** ở cả hai chế độ. `inline` là điều kiện để trình duyệt HIỆN ảnh.<br>Từ **DEC-064**, chế độ này được gọi ở **mọi lượt xem trang** vì ảnh xem trước luôn hiện ⇒ mỗi lượt xem tốn **hai** lượt dựng ảnh (một cho `<img>`, một cho blob nạp trước của nút Zalo). Cái giá đã cân nhắc, xem DEC-064 |
| **Errors** | `401` chưa đăng nhập · `404` không tồn tại **hoặc** không có quyền (**cố tình không phân biệt** để chống dò ID) · `500` lỗi render — log chi tiết ở server, client chỉ nhận JSON `{ code, message }`. ⚠ Nhánh `403 NOT_COMPLETED` đã bị xoá (DEC-058) |
| **Ghi chú bảo mật** | Đây là bề mặt tấn công IDOR rõ ràng nhất của hệ thống. Sau DEC-058, lớp bảo vệ là **RLS** — biên giới thật (DEC-004) — cộng với việc đầu vào từ client chỉ gồm `id` và một cờ hiển thị. ⚠ `?view=1` **không** mở bề mặt mới: nó không chạm quyền, không chọn dữ liệu, không chọn biến thể; mọi lớp kiểm tra chạy y hệt ở cả hai chế độ. Test bảo mật bắt buộc, KHÔNG đổi: Sales A gọi route với `id` của báo cáo Sales B → phải nhận **404**, không phải ảnh |

---

## 5. Catalogue — Query functions (`services/`)

> **Đã triển khai tính tới hết Phase 3:**
>
> | Hàm | File thật | Ghi chú lệch với bảng bên dưới |
> |---|---|---|
> | `getSessionProfile(supabase, userId)` | `services/profiles.ts` | Vai trò của `getMyProfile`; nhận `userId` tường minh thay vì đọc `auth.uid()` bên trong, để chạy được dưới cả ba ngữ cảnh client |
> | `getTodayReport(supabase, salesId, today)` | `services/reports.ts` | Vai trò của `getMyTodayReport`. **Không `select('*')`** — 18 cột nghiệp vụ liệt kê tường minh, bỏ `created_at`/`updated_at` |
> | `insertMorningReport` · `updateMorningReport` | `services/reports.ts` | Hàm **ghi**, không có trong bảng đọc bên dưới. Trả `ReportWriteResult` đã dịch mã lỗi Postgres sang từ vựng nghiệp vụ (`DUPLICATE` / `REJECTED` / `UNKNOWN`) nên tầng trên không bao giờ thấy `PostgrestError` thô |
> | `completeEveningReport` | `services/reports.ts` | Hàm **ghi** (Phase 4) — sáu cột đi chung MỘT câu `update` |
> | **`getReportForShare(supabase, reportId)`** | `services/reports.ts` | **Phase 6.** Vai trò của `getReportById` cho riêng thẻ ảnh: 15 cột (thêm `sales_id` ở PHASE 17 — DEC-068) + embedded `sales:profiles!inner(full_name, employee_code)`. **Cố ý KHÔNG nhận `salesId`** — lọc thêm `.eq('sales_id')` sẽ chặn nhầm Admin (BR-022); quyền do RLS quyết định hoàn toàn |
> | **`listMonthToDateMetrics(supabase, salesId, range)`** | `services/reports.ts` | **PHASE 17 (DEC-068).** 8 cột số của các ngày trong `[from, to]` của **một** Sales, tối đa 31 dòng nên không phân trang. ⚠ `salesId` ở đây **không** phải lớp bảo mật — nó chỉ nói cộng cho ai; RLS `reports_select_own_or_admin` mới là thứ chặn (có test ở `tests/rls/share-image.rls.test.ts`). Trả **`null` khi truy vấn hỏng**, khác hẳn `[]` = tháng chưa có ngày nào |
>
> Các hàm còn lại trong bảng vẫn là **đề xuất**, thuộc Phase 7 → Phase 10.

Nguyên tắc chung cho mọi hàm dưới đây: **nhận `supabase` client làm tham số** (không tự tạo — để test được và để không bao giờ lỡ tay dùng service-role client), **chọn đúng cột cần** (không `select *`), **luôn phân trang** với danh sách, và **không quyết định quyền** (quyền là việc của RLS + Server Action).

| Hàm | Input | Truy vấn | Index dùng | Output | Lỗi |
|---|---|---|---|---|---|
| `getMyProfile` | `supabase` | `select id, full_name, email, phone, employee_code, role, is_active from profiles where id = auth.uid()` | PK | `Profile \| null` | `null` nếu chưa có profile (trigger lỗi) |
| `getMyTodayReport` | `supabase` | `select * from daily_reports where sales_id = auth.uid() and report_date = <vn_today>` | `uq_daily_reports_sales_date` | `Report \| null` | — |
| `getMyReports` | `supabase, month: 'YYYY-MM', page` | `where sales_id = auth.uid() and report_date between from and to`, `order by report_date desc`, `range(offset, offset+19)`, `count: 'exact'` | `idx_daily_reports_sales_date_desc` | `{ rows: Report[]; total: number }` | — |
| `getReportById` | `supabase, id` | `select …, profiles(full_name, employee_code) where id = $1` | PK | `ReportWithSales \| null` | `null` = không tồn tại **hoặc** không có quyền (RLS) — gọi `notFound()` |
| `getAdminTodayOverview` | `supabase, date` | Ba truy vấn gộp: (a) `count profiles where role='SALES' and is_active`; (b) `count daily_reports where report_date = $1 group by status`; (c) `sum` 8 cột target/actual cùng ngày | `idx_profiles_role_active`, `idx_daily_reports_date_status` | 12 chỉ số của FR-024 | — |
| `getAdminReports` | `supabase, filters, page` | `where` động theo `date` / `dateFrom+dateTo` / `month` / `salesId` / `status` / `search` (ilike trên `profiles.full_name`), `order by report_date desc, full_name`, `range`, `count: 'exact'` | `idx_daily_reports_date_status` | `{ rows; total }` | — |
| `getAdminMonthlyAnalytics` | `supabase, month` | `sum` 8 cột target/actual trong khoảng tháng, `count` báo cáo, `count distinct sales_id`; tuỳ chọn `group by report_date` cho biểu đồ trend (FR-037) | `idx_daily_reports_date_status` | Tổng hợp tháng | — |
| `getSalesPerformance` | `supabase, from, to` | `group by sales_id` với `sum` các cột, `count` ngày đạt KPI (BR-024), join `profiles` | `idx_daily_reports_date_status` | `SalesPerformanceRow[]` | — |
| `getSalesList` | `supabase, filters, page` | `select … from profiles where role='SALES'` + lọc `is_active` + `ilike` tên/email/mã NV, phân trang | `idx_profiles_role_active` | `{ rows; total }` | — |
| `getMissingReportAlerts` | `supabase, date` | Anti-join: Sales active **chưa có** dòng `daily_reports` ngày đó; và Sales có dòng nhưng `status = 'MORNING_SUBMITTED'` | `idx_profiles_role_active`, `idx_daily_reports_date_status` | `{ noReport: Profile[]; notCompleted: Profile[] }` | — |

**Về `%` hoàn thành:** không có hàm nào trong bảng trên trả về phần trăm. Mọi truy vấn chỉ trả **số thô**; phần trăm được tính ở tầng trình bày bằng `lib/kpi.ts` (BR-011, DEC-007). Điều này đảm bảo màn hình đối chiếu và thẻ ảnh 9:16 không bao giờ ra hai con số khác nhau.

---

## 6. Bảng ánh xạ mã lỗi

### 6.1 Lỗi từ Postgres / Supabase

| Mã | Nghĩa | Xảy ra khi | Mã ứng dụng | Thông báo cho người dùng |
|---|---|---|---|---|
| `23505` | unique violation | Trùng `(sales_id, report_date)`; trùng `employee_code`; trùng `email` | `DUPLICATE_REPORT` / `EMPLOYEE_CODE_EXISTS` / `EMAIL_EXISTS` | "Hôm nay bạn đã có báo cáo rồi." / "Mã nhân viên đã tồn tại." / "Email này đã được sử dụng." |
| `23514` | check violation | Số âm, vượt trần, `report_date` tương lai, `COMPLETED` mà thiếu actual | `VALIDATION_FAILED` | "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại các ô đã nhập." — **kèm log server để tìm ra lỗ thủng ở Zod**, vì lẽ ra lớp 2 đã phải bắt được |
| `23503` | foreign key violation | `sales_id` không tồn tại trong `profiles` | `FORBIDDEN` | "Không thực hiện được thao tác này." |
| `42501` | insufficient privilege | Thiếu `GRANT` | `FORBIDDEN` | "Bạn không có quyền thực hiện thao tác này." |
| `PGRST116` | 0 rows với `.single()` | RLS chặn, hoặc bản ghi không tồn tại | `REPORT_NOT_FOUND` / `PROFILE_NOT_FOUND` | "Không tìm thấy báo cáo." |
| *(0 rows affected trên UPDATE)* | RLS `USING` không khớp | Không phải chủ, hoặc đã `COMPLETED` | `REPORT_LOCKED` | "Báo cáo đã hoàn tất nên không sửa được." |

> **Lưu ý về `23514`:** nếu constraint của database bắt được lỗi mà Zod không bắt được, đó là **bug của lớp validation**, phải ghi vào `docs/12-known-issues.md`. Người dùng lẽ ra không bao giờ nên thấy lỗi này.

### 6.2 Mã lỗi ứng dụng

| Mã | HTTP tương đương | Thông báo tiếng Việt | Form có reset không? |
|---|---|---|---|
| `UNAUTHENTICATED` | 401 | "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." | **Không** — giữ nguyên dữ liệu |
| `FORBIDDEN` | 403 | "Bạn không có quyền thực hiện thao tác này." | **Không** |
| `INACTIVE_ACCOUNT` | 403 | "Tài khoản đã bị vô hiệu hoá. Vui lòng liên hệ quản lý." | **Không** |
| `INVALID_CREDENTIALS` | 401 | "Email hoặc mật khẩu không đúng." | Giữ email, xoá mật khẩu |
| `VALIDATION_FAILED` | 422 | *(dùng `fieldErrors`, hiện dưới từng ô)* | **Không** |
| `DUPLICATE_REPORT` | 409 | "Hôm nay bạn đã có báo cáo rồi. Hãy mở báo cáo hiện có." | **Không** — kèm link tới báo cáo đó |
| `REPORT_NOT_FOUND` | 404 | "Không tìm thấy báo cáo." | — |
| `REPORT_LOCKED` | 409 | "Báo cáo đã hoàn tất nên không sửa được." | **Không** |
| `NO_MORNING_REPORT` | 409 | "Chưa có báo cáo đầu ngày cho hôm nay." | **Không** |
| `NOT_COMPLETED` | 403 | "Chỉ xuất ảnh được sau khi hoàn tất báo cáo cuối ngày." | — |
| `EMAIL_EXISTS` | 409 | "Email này đã được sử dụng." | **Không** |
| `EMPLOYEE_CODE_EXISTS` | 409 | "Mã nhân viên đã tồn tại." | **Không** |
| `CANNOT_DEACTIVATE_SELF` | 400 | "Bạn không thể tự vô hiệu hoá tài khoản của mình." | — |
| `NETWORK` | — | "Không lưu được. Kiểm tra kết nối rồi thử lại." | **Không** |
| `UNKNOWN` | 500 | "Đã có lỗi xảy ra. Vui lòng thử lại." | **Không** |

> **Quy tắc chung, không có ngoại lệ:** với mọi lỗi trong bảng trên, form **giữ nguyên toàn bộ dữ liệu người dùng đã nhập** (Master Spec §12, §30). Bắt Sales gõ lại 6 con số sau một lần mất sóng là cách nhanh nhất để họ bỏ dùng hệ thống.

---

## 7. Chống double-submit và race condition

| Tình huống | Cơ chế chặn | Tầng |
|---|---|---|
| Người dùng bấm Lưu hai lần liên tiếp | Nút `disabled` khi đang gửi (`loading-buttons`) | Client (UX) |
| Hai tab cùng bấm Lưu báo cáo sáng | `UNIQUE(sales_id, report_date)` → tab thứ hai nhận `23505` | **Database** |
| Hai tab cùng bấm Lưu báo cáo cuối ngày | RLS `USING status = 'MORNING_SUBMITTED'` → tab thứ hai khớp 0 row | **Database** |
| Cố quay lui `COMPLETED → MORNING_SUBMITTED` | Trigger `guard_report_transition()` | **Database** |
| Đổi ngày lúc 00:00 khi form đang mở | Server tự tính `report_date` khi submit, không dùng ngày lúc mở form | Server |

Ba dòng đánh dấu **Database** là những dòng duy nhất thật sự chặn được — cơ chế phía client chỉ giảm tần suất.

---

## OPEN QUESTIONS

Danh sách đầy đủ ở `docs/01-business-analysis.md` §OPEN QUESTIONS. Những câu ảnh hưởng trực tiếp tới tài liệu này:

| ID | Câu hỏi (rút gọn) | Đề xuất mặc định | Đổi gì ở đây |
|---|---|---|---|
| **OQ-04** | Sửa được báo cáo sau khi `COMPLETED` không? | Không | Nếu "có" → sinh thêm action `updateEveningReport`, và §3.6 bỏ điều kiện `status`; bắt buộc thêm audit log |
| **OQ-05** | Admin sửa báo cáo Sales không? | Không | Nếu "có" → sinh thêm action `adminUpdateReport` (hiện **không tồn tại**), thêm policy UPDATE cho admin, bắt buộc audit log |
| **OQ-12** | Nhập bù ngày cũ / có cut-off giờ không? | Chỉ đúng ngày hôm nay | Nếu cho nhập bù → `saveMorningReport` phải **nhận** `reportDate`, phá vỡ QUY TẮC 3 và cần một cơ chế xác thực ngày khác |
| **OQ-13** | Có xoá báo cáo không? | Không | Nếu "có" → sinh thêm action `deleteReport`/`softDeleteReport` và **mọi** query function ở §5 phải thêm điều kiện `deleted_at is null` |
| **OQ-01/02** | Viếng thăm là số hay text? | Cả hai | Đổi trực tiếp Zod schema và payload của §3.5 và §3.7 |
| OQ-09 | KPI do ai đặt? | Sales tự cam kết | Nếu Admin giao → `saveMorningReport` **biến mất** khỏi phía Sales, thay bằng một action mới của Admin ghi vào bảng `targets` |

---

## Tài liệu liên quan

| Nội dung | Tài liệu chủ |
|---|---|
| Định nghĩa cột, CHECK, index, nội dung RLS policy | `docs/02-database-design.md` |
| Sequence diagram end-to-end + luồng lỗi đầy đủ | `docs/03-workflow.md` |
| Ba Supabase client, ba lớp validation, xử lý secret | `docs/04-system-architecture.md` |
| Thông báo lỗi hiển thị ra sao trên giao diện | `docs/05-ui-ux-design.md` §12 |
| Ma trận quyền và kịch bản tấn công | `docs/06-auth-permissions.md` |
| Test case cho từng mã lỗi | `docs/08-testing-strategy.md` |

---

## CẬP NHẬT PHASE 7–11 (2026-08-10) — data flow của Sales History và toàn bộ khu vực Admin

### A. Kiểm kê đầy đủ mọi đường ghi/đọc của v1

**Server Actions (đường GHI duy nhất — DEC-003):**

| Action | File | UC / FR | Ghi chú |
|---|---|---|---|
| `saveMorningReport` | `features/report-morning/actions.ts` | UC-04, FR-008 | trả `ActionResult` kèm `data.notice` (DEC-034) |
| `saveEveningReport` | `features/report-evening/actions.ts` | UC-06, FR-013/014 | **tự `redirect()`**, chỉ trả về khi lỗi (DEC-037) |
| `signInAction` / `signOutAction` | `features/auth/actions.ts` | UC-01, UC-02 | |
| `changePasswordAction` | `features/account/actions.ts` | UC-11, FR-023 | không `redirect`, không `revalidatePath` — không có RSC nào đổi |
| `createSalesAccount` | `features/admin-sales-management/actions.ts` | UC-17, FR-030 | **nơi DUY NHẤT dùng service role**, và chỉ cho `auth.admin.createUser` |
| `updateSalesAccount` | `features/admin-sales-management/actions.ts` | UC-18, FR-031 | client **anon chịu RLS** — `profiles_update_admin` là thứ cho phép |
| `toggleSalesActive` | `features/admin-sales-management/actions.ts` | UC-19, FR-032, BR-009 | như trên |

**Route Handlers (đúng HAI cái, cả hai chỉ để TẢI FILE):**

| Route | UC / FR | Trả về | Quyết định |
|---|---|---|---|
| `GET /api/reports/[id]/share-image` | UC-08, FR-018 | `image/png` 1080×1920 | Phase 6 |
| `GET /api/admin/reports/export` | UC-21, FR-034, AF-09 | `text/csv` + `Content-Disposition` | **DEC-042** |

Cả hai bắt buộc `Cache-Control: private, no-store`, và cả hai đứng sau **ba lớp**: middleware trả 401/403 **JSON** cho `/api/*` (DEC-039) → route tự kiểm role → RLS.

**RPC đọc (Server Component gọi qua `services/admin.ts`):** năm hàm của migration 0006 + 0007 — xem `docs/02 § CẬP NHẬT PHASE 8–11`.

Trang `/admin/targets` gọi `admin_monthly_sales_target_trend(p_year)` qua `services/monthly-targets.ts` để vẽ 12 tháng chỉ tiêu doanh số/thực hiện. RPC gom tổng ngay trong PostgreSQL, chỉ lấy `daily_reports` đã `COMPLETED`, không truyền báo cáo ngày xuống UI để tự cộng.

### B. Quy tắc mới rút ra ở Phase 11 — hằng số KHÔNG nằm trong file `'use server'`

Một file `'use server'` chỉ được export **async function** và `export type`. Export một object hằng số làm module ném lỗi **lúc chạy** trong khi build/typecheck/lint/unit test đều xanh (ISSUE-016, DEC-045).

Vì vậy chuỗi thông báo của mọi feature đều nằm ở `lib/`:

| File | Dùng bởi |
|---|---|
| `lib/auth/messages.ts` | `features/auth/` |
| `lib/reports/messages.ts` | `features/report-morning/`, `features/report-evening/` |
| `lib/account/messages.ts` | `features/account/` |
| `lib/admin/messages.ts` | `features/admin-sales-management/` |

### C. Chuẩn hoá `searchParams` — mọi bộ lọc đi qua một hàm thuần

`searchParams` là **chuỗi bất kỳ người dùng gõ được vào URL**, nên không tầng nào được tin nó. Ba hàm thuần chịu trách nhiệm, tất cả đều có unit test và **không bao giờ ném lỗi**:

| Hàm | File | Đầu vào rác cho ra |
|---|---|---|
| `parseAdminReportFilters()` | `lib/reports/admin-filters.ts` | bộ lọc rỗng / khoảng ngày mặc định; `?salesId=abc` bị chặn trước khi tới Postgres; ô tìm kiếm bị cắt ở trần độ dài |
| `parsePageParam()` | `lib/reports/pagination.ts` | trang `1` |
| `parseTrendMetric()` | `lib/reports/trend-chart.ts` | `REVENUE` |
| `getVietnamMonthRange()` | `lib/date.ts` | **`null`** — DEC-040, buộc caller xử lý |

Thứ tự ưu tiên khoảng ngày của Admin: `date` (một ngày) → `from`+`to` → `month`. Chọn ngày mới thì **bỏ** `month` cũ, nếu không người dùng nhận một kết quả rộng hơn thứ họ vừa chọn. Tên tham số thật: `date`, `from`, `to`, `month`, `salesId`, `status`, **`q`** (tìm theo tên Sales), `page`.

### D. Phân trang — luôn server-side

`REPORTS_PAGE_SIZE = 20`. Truy vấn dùng `.range(offset, offset + 19)` + `count: 'exact'`, **không** `select('*')`, và không bao giờ tải cả tập rồi cắt ở client (NFR-002). Số học phân trang tách ra `lib/reports/pagination.ts` vì lệch `±1` ở biên trang là loại lỗi không ném lỗi — nó chỉ âm thầm mất hoặc lặp một dòng.

Ba màn hình dùng chung đúng phép tính đó: `/sales/history`, `/admin/reports`, `/admin/sales`.

### E. Tìm kiếm theo tên Sales

`ilike` trên bảng nhúng (`.ilike('sales.full_name', …)`), có escape ký tự `%` và `_` của người dùng, và có trần độ dài chuỗi. Chưa dùng `pg_trgm` GIN — với ≤ 200 Sales thì `ilike` trên vài trăm dòng rẻ hơn chi phí bảo trì index (đã ghi ở `docs/10-future-roadmap.md`).

### F. Xuất CSV — ba điều bắt buộc

1. **Xuất đúng tập đang filter**, không phải toàn bảng — cùng `parseAdminReportFilters()` với màn hình danh sách, nên hai bên không thể lệch nhau.
2. **Có trần `CSV_EXPORT_MAX_ROWS`** — một Admin bấm xuất khi chưa lọc gì không được kéo cả năm dữ liệu vào bộ nhớ hàm serverless.
3. **Escape đúng chuẩn CSV** (`lib/reports/csv.ts`, có unit test): trường chứa `,`, `"`, xuống dòng đều được bọc nháy kép và nhân đôi nháy bên trong. Tên cột chỉ tiêu đọc từ `lib/reports/metric-rows.ts` — cùng nguồn với bảng đối chiếu và thẻ ảnh.

---

## CẬP NHẬT PHASE 13 (2026-08-10) — hợp đồng dữ liệu sau DEC-048/049/050

### 13.1 `morningReportSchema` — còn **5** khoá

```
planned_route · target_visit_points · target_sales_amount · target_revenue · target_customer_visits
```

- **`visit_purpose` đã bị GỠ** (DEC-048). Hai lớp chặn chồng nhau: `readMorningFormData()` không đọc
  khoá đó khỏi `FormData`, **và** `z.object` strip nó nếu ai đó gửi tay — cùng cơ chế đang chặn
  `sales_id` / `report_date` / `status` (QUY TẮC 2 & 3).
- **`target_sales_amount` thay `target_sales_quantity`**, trần **100 tỷ VND** (dùng chung
  `MAX_REVENUE_VND`), không còn trần 10.000.
- **`target_visit_points` có SÀN 5** (BR-026, DEC-091). `integerField()` nhận tham số `min` (mặc định 0)
  và đổi thông điệp theo ca: `min = 0` → *"không được là số âm"*, `min > 0` → *"tối thiểu 5"*.
  Thông điệp thứ hai hữu ích hơn hẳn khi người dùng gõ `5`.
- `docs/08 §3.6` nay khẳng định issue path là **`['target_sales_amount']`**.

### 13.2 `eveningReportSchema`

`actual_sales_amount` thay `actual_sales_quantity`, cùng trần tiền. **Cận dưới của cả bốn ô `actual_*`
vẫn là 0** — kể cả điểm viếng thăm: BR-026 đặt sàn cho **MỤC TIÊU**, không cho **KẾT QUẢ**. Một ngày
mưa chỉ ghé được 3 điểm là số liệu thật và phải nhập được, nếu không Sales sẽ buộc phải khai khống.

### 13.3 Năm hàm RPC của Admin — tên cột trả về đã ĐỔI

`admin_today_overview` · `admin_monthly_summary` · `admin_sales_performance` · `admin_daily_trend`
nay trả `target_sales_amount` / `actual_sales_amount` thay cho cặp `*_sales_quantity`.
`admin_missing_report_alerts` **không đổi** — nó không chạm cột nào bị ảnh hưởng.

⚠ **Bắt buộc `drop function` rồi `create`, không `create or replace`:** Postgres từ chối đổi **tên
cột** trong `returns table (...)` của một hàm đang tồn tại. Và `drop function` **cuốn theo mọi
`GRANT`** — thiếu bước cấp lại thì `authenticated` mất quyền execute và toàn bộ khu vực Admin chết
lặng lẽ (RLS vẫn đúng, chỉ là không gọi được hàm nào).

### 13.4 Dữ liệu cũ đi qua tầng này thế nào

`calculateAchievement()` nay nhận `target: number | null` và trả `PENDING` + `'—'` khi `null` — vì
các báo cáo có **trước** migration `0008` mang `null` ở `target_sales_amount` (OQ-19c). Cùng triết lý
với DEC-033: một ô "Hoàn thành" trống thì đọc được, còn một trang lỗi thì không.

Hệ quả đã lường trước ở tầng SQL: những dòng đó **không** được đếm vào `kpi_achieved_days`, vì phép
so sánh với `null` cho `null`. Đúng chủ ý — một ngày cũ chấm theo bộ chỉ tiêu cũ thì không thể tuyên
bố là đạt theo bộ chỉ tiêu mới.

---

## 14. CẬP NHẬT PHASE 16 — Data flow danh sách báo cáo Admin (DEC-066)

`parseAdminReportFilters(searchParams)` là điểm chuẩn hoá duy nhất. `AdminReportSearchParams` nhận thêm
`period?: 'all'`; tham số khác bị bỏ qua. Thứ tự thời gian là `date` hợp lệ → `from/to` hợp lệ → `month`
hợp lệ → `period=all` → tháng hiện tại theo `Asia/Ho_Chi_Minh`. Vì vậy URL trống vẫn tạo `dateFrom/dateTo`
cho tháng hiện tại trước khi gọi service, còn URL tất cả thời gian phải ghi tường minh `period=all`.

Luồng đọc không đổi tầng: Server Component → `features/admin-reports/queries.ts` → `services/reports.ts` →
Supabase server client chịu RLS. PostgreSQL thực hiện toàn bộ filter, count và sort
`report_date DESC, id DESC`; `.range()` chỉ trả tối đa 20 dòng. Helper thuần dựng URL chuyển tháng, bỏ từng
filter và cụm số trang; thay filter bỏ `page`, còn mọi liên kết phân trang giữ nguyên filter.

CSV vẫn dùng cùng bộ lọc đã chuẩn hoá và giữ trần 5.000 dòng. Không đổi schema. `EXPLAIN ANALYZE` với
100.002 báo cáo mô phỏng xác nhận truy vấn tháng/mới nhất dùng index hiện hữu và không cần full sort.

---

## `saveMonthlyTargetsAction` — lưu chỉ tiêu tháng (DEC-071)

`features/admin-targets/actions.ts` · gọi từ `MonthlyTargetsForm` qua `useActionState`.

| Bước | Chi tiết |
|---|---|
| Input | `month` (`YYYY-MM`) + `target_sales_amount__<salesId>` / `target_revenue__<salesId>` cho từng Sales |
| Validate tháng | `getVietnamMonthRange()` trả `null` ⇒ `VALIDATION`. Không viết regex tháng thứ hai (DEC-040) |
| Permission | `getUser()` → `getSessionProfile()` → `is_active` (BR-009) → `role === 'ADMIN'` |
| Nguồn danh sách | **`listSalesOptions()` ở server**, KHÔNG duyệt key của `FormData` — xem cảnh báo dưới |
| Validate ô | `parseMonthlyTargetInput()`; `''` ⇒ `null` (chưa giao), **không** phải `0` |
| Ghi | Một `upsert` `onConflict: 'period_month,sales_id'` cho cả tháng, client anon chịu RLS |
| Output | `ActionResult<{ notice, month }>`; lỗi ô trả `fieldErrors` khoá bằng đúng tên field |

⚠ **Dòng có ô hỏng bị loại khỏi lượt ghi**, và toàn bộ action trả `VALIDATION` — không ghi một nửa dòng,
vì đó là để lại chỉ tiêu lệch cho đúng người đang bị báo lỗi.

⚠ **Không duyệt key của `FormData`.** Làm vậy là để client quyết định ghi cho ai. Admin vốn có quyền ghi
mọi dòng nên đây không phải leo thang quyền, nhưng nó cho phép tạo chỉ tiêu cho một `profile` **không
phải Sales** — khoá ngoại chỉ đòi `profiles(id)` tồn tại nên không chặn được.

⚠ **Một `upsert`, không phải N lần `insert`/`update`.** 12 Sales là 12 round-trip, và lỗi ở dòng thứ 7
để lại một tháng ghi dở.

---

## 15. Đồng bộ dashboard doanh số cho SaleWork

Luồng chạy cục bộ: `amis-harvest.ts` lấy token/cookie → `push_amis.py` gọi
`test_amis_revenue.py` → ghi `target_amount` và `current_amount` vào
`amis_employee_metrics`. Dashboard dùng **Cơ cấu tổ chức = THỐNG ĐẠT GROUP** (`OrganizationUnitID=1`).

Mọi lần UPSERT thành công phải gửi tường minh `synced_at=now()` theo UTC. Default database chỉ chạy
khi INSERT lần đầu; không gửi cột này trong UPDATE sẽ làm ảnh giữ mốc đồng bộ cũ dù số liệu đã đổi.

Script thử hỗ trợ `python test_amis_revenue.py [NAM THANG]`. Mã `Period` phải khớp kỳ: `13` cho tháng
hiện tại, `14` cho tháng trước và `0` cho kỳ tùy chọn; cùng mã phải xuất hiện ở cả `Param.Period` và
`Param.DateData.Period`. Không được cố định `13`, vì AMIS có thể ưu tiên mã kỳ và trả dữ liệu tháng
hiện tại dù `FromDate`/`ToDate` đang chỉ sang tháng khác.

Tài khoản SaleWork `Abraham Kế Toán Bánhàng` nối với dòng AMIS `Kế Toán Bán Hàng`. Khi AMIS không
giao `TargetAmount`, pipeline lưu `null` và ảnh hiển thị `—`, không đổi thành mục tiêu `0`.

---

## 16. API báo cáo cuộc gọi AMIS — Report 70

`scripts/amis-sync/fetch_call_statistics.py` gọi endpoint nội bộ đã bắt từ trình duyệt:
`POST /crm/g2/api/report/Report/reportPaging`, bị 401/403 thì thử lại ở cụm `g1` (ISSUE-075). Body dùng `ID=70`, `ReportDynamicID=0`,
`AnalysisType=2`, `OrganizationUnitID=1`, `IsViewEmployee=true` và danh sách cột được mã hóa Base64
đúng như trang `/crm/report/view/70/0`.

Script nhận `python fetch_call_statistics.py [YYYY-MM-DD]`, mặc định hôm nay theo giờ Việt Nam.
Request luôn gửi `Period=0` và đặt `FromDate`/`ToDate` thành đầu/cuối của đúng một ngày Việt Nam;
không dùng `Period=13` vì mã đó buộc AMIS trả lũy kế từ đầu tháng (DEC-079). Xác thực đọc từ
`scripts/amis-sync/.env`; có thể làm mới riêng CRM bằng `amis-harvest.ts --crm-only`, không cần mở
luồng AMIS Kế toán.

Kết quả chuẩn hóa gồm mã/tên nhân viên, cuộc gọi đi thành công/không thành công/tổng, thời lượng gọi
đi, cuộc gọi đến và tổng thời lượng. Bốn trường được đưa ra trực tiếp theo yêu cầu SaleWork là
`total_quantity` (`QuantityOfCall`), `called_quantity` (`QuantityOfCalled`),
`not_called_quantity` (`QuantityOfNotCalledYet`) và `incoming_successful`
(`QuantityOfCallIncomingSuccessful`). Hai file cục bộ `call_statistics_raw.json` và
`call_statistics.json` bị `.gitignore` chặn, không chứa token/cookie.

### 16.1. Tự cập nhật và cộng với SaleWork

Sau khi lấy thành công, script tự UPSERT một snapshot kỹ thuật vào `salework_reports` với khóa
`__CRM70__:{report_date}:{employee_code}`. Snapshot nằm riêng với dòng SaleWork thật, bị service lọc
khỏi danh sách tài khoản, và được ghi đè khi chạy lại nên không thể cộng lặp. Không cần migration mới
cho database tích hợp hiện tại.

`npm run salework:sync` chạy tuần tự hai nguồn: đồng bộ SaleWork trước, sau đó gọi Report 70 và cập
nhật snapshot CRM. `services/salework.ts` chỉ cộng snapshot có khóa đúng `getVietnamToday()` tại lúc
đọc báo cáo theo ánh xạ mã nhân viên; snapshot tháng cũ không còn khớp và bị bỏ qua:

| Dòng trên báo cáo | SaleWork | CRM Report 70 |
|---|---|---|
| Số lượng hội thoại tương tác | `conversations` | `QuantityOfCall` |
| Số lượng cuộc gọi đã gọi | `outgoing_calls` | `QuantityOfCalled` |
| Số lượng cuộc gọi đến đã nghe | `incoming_calls` | `QuantityOfCallIncomingSuccessful` |
| Tổng thời gian đã nghe máy | `call_duration` | `TotalCallAwayTime` |

`QuantityOfNotCalledYet` được giữ trong `missed_calls` của dòng snapshot để đối soát nhưng chưa có
dòng hiển thị riêng. Ánh xạ CRM tường minh: `Abraham Kế Toán Bánhàng` → `VP-SA-001` (`Kế Toán Bán
Hàng` trên AMIS); `Hải TeleSale` → `VP-TLS-004` (`Đặng Thanh Hải`). Không nối hai
tài khoản này bằng tên gần đúng.

### 16.2. Luồng preview dành cho Admin

`GET /admin/report-previews` gọi song song hai nguồn. Nguồn Sales truy vấn `profiles` kèm quan hệ
`daily_reports(id, report_date, status)`, sắp báo cáo giảm dần và giới hạn một dòng trên mỗi hồ sơ;
mọi dữ liệu đi qua anon client chịu RLS. Nguồn telesale dùng `getSaleWorkReport()` hiện hữu.

Khi chọn Sales, Admin chọn `variant=MORNING` hoặc `variant=EVENING` trên cùng route ảnh. Route chỉ nhận
override này khi phiên hiện tại là Admin active; báo cáo chưa hoàn tất vẫn dùng được mẫu cuối ngày và các
giá trị `actual_* = null` hiện `—`/chờ số liệu. Đường xuất ảnh bình thường của Sales không đổi và vẫn
để `status` quyết định biến thể. Khi chọn telesale, trình duyệt tải
`/api/salework/report-image?account=...` bằng cookie Admin, không đưa API key vào HTML hoặc URL.

`groupSalesPreviewsByToday()` chạy trong Server Component sau khi hai nguồn hoàn tất. Nó chỉ so sánh
chuỗi ngày chuẩn `YYYY-MM-DD` với `getVietnamToday()`, giữ nguyên thứ tự tên trong mỗi nhóm và không
đưa phép tính ngày vào component.

### 16.3. Sáu chỉ số SaleWork trên ảnh Sales

`scripts/salework-sync.ts` chọn thêm sáu tài khoản được ánh xạ và UPSERT cùng tám cột snapshot hiện hữu.
Script mở đúng tab **Tin nhắn**, gõ từng tên vào ô tìm kiếm trước khi chọn để không phụ thuộc danh sách
ảo hóa, rồi sau khi bấm **Tổng hợp** phải cuộn hết vùng bảng ảo và đọc tuần tự mọi trang nếu có. Script
chỉ UPSERT khi tập đã gom chứa đủ cả tám tài khoản; “chưa thấy trong DOM” không được suy thành số 0.
Browser context luôn được đóng cả khi thành công lẫn khi có lỗi. Lệnh ngày không chạy snapshot tháng;
luồng tháng dùng script riêng `npm run salework:sync:month -- YYYY-MM` hoặc worker của DEC-082.
Tên hiển thị có thể được SaleWork thêm tiền tố trạng thái `(OFF)` khi nhân viên nghỉ. Script bỏ tiền tố
này cho **mọi** tài khoản trước khi đối chiếu và UPSERT; trạng thái online/offline không được tạo hai khoá
`account_name` cho cùng một người. Khi kiểm lựa chọn, script đọc cả trạng thái checkbox con của option để
không click lại và vô tình bỏ chọn tài khoản đã có từ phiên trước.
Khi dựng ảnh, route lấy tên tài khoản bằng `getSaleWorkAccountName(full_name)`, gọi
`getSaleWorkReportByAccountName()`, rồi chỉ chuyển sáu trường cần thiết vào `buildShareCardModel()`.
Không có snapshot thì truyền sáu giá trị null để view-model hiển thị `—`; không ghi ngược vào báo cáo ngày.
Snapshot SaleWork hiện chỉ lưu số của ngày đồng bộ gần nhất, nên báo cáo khác ngày Việt Nam hôm nay không
được ghép số hiện tại vào quá khứ; sáu dòng của nhân viên đã ánh xạ sẽ hiển thị `—`.

Ánh xạ bổ sung là `Nguyễn Minh Khải` (hồ sơ BikeForce/CRM) → `Abraham Khải Hcm` (SaleWork). Việc ghép
dữ liệu vẫn dùng tên hồ sơ làm đầu vào và tên SaleWork làm khoá đọc snapshot, không đổi schema.

## `saveTravelExpensesAction` — lưu công tác phí tháng (DEC-073)

`FormData` → Zod kiểm `month` và từng `amount__<salesId>` → lấy session/profile → đòi Admin active →
`listSalesOptions()` đọc lại tập người hợp lệ ở server → `saveMonthlyTravelExpenses()` upsert một câu
theo `(period_month, sales_id)` → `revalidatePath('/admin/travel-expenses')` → trả `ActionResult`.
Client không được quyết định `updated_by`, role hay danh sách người sẽ ghi.

### Đọc công tác phí vào ảnh báo cáo (BR-028)

`GET /api/reports/[id]/share-image` xác thực và đọc report dưới RLS → lấy tháng hiện tại giờ VN → lùi
một tháng → `getMonthlyTravelExpense(supabase, report.sales_id, YYYY-MM-01)` → truyền số vào
`buildShareCardModel()` → format bằng `formatCurrencyVND()` → `DailyReportShareCard` render dòng cuối.
Sales chỉ đọc được dòng của mình; Admin preview báo cáo Sales bất kỳ vẫn đọc được theo policy.
## `saveSalariesAction` — lưu lương tháng (DEC-075)

FormData → parse `month` và từng `amount__<salesId>` bằng Zod → auth → active → Admin → lấy danh sách Sales phía server → `saveMonthlySalaries()` upsert theo `(period_month, sales_id)` → `revalidatePath('/admin/salaries')` → trả `ActionResult`. Dữ liệu đọc qua `listMonthlySalaries()` với danh sách cột tường minh và giới hạn 200 dòng.

### Lương và ảnh báo cáo (BR-030)

Route ảnh báo cáo ngày không gọi `getMonthlySalary()` và view-model ngày không chứa trường lương
(DEC-080). Route ảnh tổng kết tháng tiếp tục đọc và hiển thị lương đúng kỳ tháng Admin chọn. Module nhập
lương, dữ liệu và policy hiện hữu không bị xoá.

## Cảnh báo Telegram cho đồng bộ AMIS (DEC-081)

`npm run telegram:setup` nhận Bot Token qua prompt cục bộ → gọi Telegram `getUpdates` → chọn private
chat mới nhất đã gửi `/start` → ghi token/chat ID vào `scripts/amis-sync/.env` → gọi `sendMessage` để
xác nhận. Token không đi qua tham số dòng lệnh và không được commit.

Trong chạy lịch, `amis-harvest.ts` phát hiện thiếu thông tin xác thực CRM hoặc một trong bốn trường ACT
(`token`, `device`, `context`, `sessionKey`) → ghi `alert.log` → gọi Telegram `sendMessage`. Trạng thái
cục bộ giới hạn cùng một khóa cảnh báo tối đa một lần mỗi 6 giờ. Lỗi Telegram chỉ được ghi ra stderr,
không che lỗi gốc và không làm gián đoạn nhánh đồng bộ còn chạy được.

Harvester dùng duy nhất `.playwright-amis-profile` cho cả CRM và Kế toán. Trước khi chờ đăng nhập, nó
tái sử dụng JWT CRM đã lưu nếu còn ít nhất 15 phút và giữ cookie profile hiện hữu; request dashboard mới
nếu xuất hiện vẫn được quyền thay bằng token mới hơn. Vì vậy trang không phát lại request do cache không
còn bị hiểu nhầm là hết phiên và không gửi cảnh báo Telegram oan.

## Yêu cầu đồng bộ tháng từ Admin (DEC-082)

`MonthlySyncButton` → `requestMonthlySyncAction(FormData)` → validate `YYYY-MM` → auth/active/Admin → `createMonthlySyncJob()` bằng anon client chịu RLS. Worker local đọc job `PENDING`, chuyển atomically sang `RUNNING`, gọi `amis-harvest.ts --month YYYY-MM`; Playwright nhập ngày kết thúc trước rồi ngày bắt đầu, chọn toàn bộ nhân viên/khách hàng, bấm “Xem báo cáo” và chỉ tiếp tục khi popup tham số đóng. Scraper đặt `pageSize=100`, chỉ parse dòng nhóm `tr-level-1` theo `Tên nhân viên: <tên> (<mã>) <tiền>`, lặp tới nút next disabled và khử trùng nhóm lặp ở biên trang. Kết quả `{ tenNhanVien, maSo, soTienThanhToan }[]` được lưu kèm kỳ; `push_amis.py` từ chối file khác tháng rồi đưa `soTienThanhToan` vào `receive_amount` bằng logic UPSERT cũ. Sau đó worker chạy SaleWork `MONTH_ONLY` và cập nhật kết quả. Nút không gọi API chạy script trên Vercel và không truyền secret xuống trình duyệt.

ACT cần cửa sổ thật vì giao diện giữ lớp chặn click vô hạn ở headless. Từ DEC-083, mọi nhánh AMIS đều
dùng Google Chrome chung; nhánh không có `--month` vẫn không đọc file tổng tháng hoặc đổi logic dữ liệu ngày.

Từ DEC-083, `amis-harvest.ts` và `amis-recon.ts` cùng gọi `connectToSharedAmisBrowser()` vào CDP
`http://127.0.0.1:9223`. Helper chỉ mở Chrome hệ thống nếu endpoint chưa chạy, dùng duy nhất
`.playwright-amis-profile` và không bật cờ Chrome test. `getSingleBrowserPage()` giữ một tab; CRM rồi Kế
toán dùng cùng page. Khóa PID chặn chạy song song. Kết thúc chỉ ngắt CDP, không tắt Chrome. Worker tháng
và task ngày tái sử dụng browser này. CDP chỉ bind loopback, tuyệt đối không expose ra LAN/Internet.

SaleWork giữ hai tập tài khoản độc lập: tập ngày hiện hữu gồm 8 tài khoản và không đổi; tập tháng thêm
`Abraham Thịnh Miền Trung` cho `Dương Văn Thịnh` và `Tàu - MT` cho `Nguyễn Trần Đăng Khoa`.
`MONTH_ONLY` kiểm đủ 10 tài khoản rồi chỉ UPSERT khóa `__SALEWORK_MONTH__:YYYY-MM-01:*`. Route Tổng kết
tháng ánh xạ hai hồ sơ sang khóa tháng tương ứng; route và script ngày vẫn dùng tập/khóa cũ, không đọc
snapshot tháng và không ghi thêm dòng ngày. AMIS vẫn truy vấn bằng `profiles.amis_employee_name` như cũ.

Nút **Sao chép hình ảnh** trong preview tháng gọi `fetch()` tới chính URL `GET /api/admin/monthly-summaries/[salesId]/image?month=YYYY-MM` bằng cookie cùng origin, yêu cầu response `image/png`, rồi truyền Promise của blob vào `ClipboardItem` trước khi user activation hết hiệu lực. Không tạo endpoint mới, không đưa service-role key xuống client và vẫn giữ `Cache-Control: private, no-store` của route ảnh.

### 2026-09-13 — Cảnh báo task đồng bộ

Wrapper chạy nguyên sync-all-reports.bat, thu stdout/stderr vào logs/auto-sync.log. Exit khác 0/exception gọi Telegram sendMessage, thành công không gửi; BIKEFORCE_TASK_ALERT_OWNER=wrapper tắt cảnh báo AMIS lồng trong lượt này. Không thay đổi luồng dữ liệu hay RLS. Chi tiết: docs/hidden-report-sync.md.
### 2026-09-13 — Retry UPSERT AMIS

`push_amis.py` thử ghi cùng payload/synced_at vào `amis_employee_metrics` tối đa
3 lần khi ConnectionError/Timeout hoặc HTTP 429/500/502/503/504; chờ 2 rồi 5 giây.
Giữ khóa `(period_month, employee_name)` và tập cột theo nguồn, không kéo lại nguồn
trong vòng retry. Lỗi TLS/chứng chỉ hoặc HTTP khác thất bại ngay; hết retry ném lỗi
để batch trả exit khác 0 và wrapper gửi Telegram. Không thay đổi schema/policy.

### Trang danh sách nhân viên MISA (2026-09-22)

`/admin/misa-employees` yêu cầu ADMIN, gọi server-side `services/misa-report119.ts` tới CRM Report 119 với THỐNG ĐẠT GROUP (ID 1), xem chi tiết theo nhân viên và kỳ tháng Việt Nam. Request chọn Name, QuantityAccountInCharge và NetSales; UI danh sách hiển thị tên và số khách hàng phụ trách. `AMIS_BEARER_TOKEN` và `AMIS_COMPANY_CODE` là cấu hình server-only trong `.env.local`. Không ghi Supabase. Phiên CRM hết hạn thì trang báo lỗi và cần làm mới token. Trang dừng nếu response chạm giới hạn 200 dòng để tránh xuất thiếu.

### Drilldown SL KH phụ trách (2026-09-22)

Khi Admin bấm nhân viên, server đọc lại Report 119 cùng tháng và tìm ID nhân viên trong phản hồi MISA. `QuantityAccountInChargeIDs` của đúng dòng là bộ lọc ID cho `POST /crm/g2/api/business/Account/Grid`; request dùng trang 10 dòng và các cột `ID, AccountNumber, AccountName, BillingProvinceID, BillingProvinceIDText, Debt, OrderSales, PurchaseDateRecent, NumberDaysWithoutPurchase, LastVisitDate, OwnerID, OwnerIDText, FormLayoutID, FormLayoutIDText`. UI hiển thị đúng 9 trường người dùng yêu cầu; tiền/ngày format ở `lib/`. Không nhận danh sách ID từ client. Kiểm tra số ID khớp `QuantityAccountInCharge`; lỗi thì dừng thay vì hiển thị danh sách thiếu. Chỉ ADMIN xem được; token ở server.

Các tham số lọc trong URL được whitelist và kiểm tra kiểu/độ dài ở `lib/amis/customer-filters.ts`, rồi ghép với bộ lọc ID nhân viên trong request `Account/Grid`. Chuỗi dùng điều kiện chứa (`Operator: 1`), số dùng bằng (`Operator: 0`), ngày dùng đúng ngày (`Operator: 11`, mốc nửa đêm Việt Nam ở ISO UTC). Phân trang dùng `Total` của phản hồi sau lọc; đổi trang giữ nguyên điều kiện. Mỗi lượt mở trang đọc lại CRM nên dữ liệu phản ánh nguồn tại thời điểm tải, không tự cập nhật khi trang đang mở.

Menu điều kiện gửi `op_<field>` trong URL; server chỉ chấp nhận mã có trong danh sách toán tử của đúng kiểu trường. Đã đối chiếu từ giao diện CRM: chữ `1/8/11/12/13/14`, số `0/9/3/5/2/4/13/14`, ngày cụ thể `11`, trước/sau `17/18` và các mốc tương đối. Điều kiện không cần giá trị gửi `Value: ''` theo phản hồi thử API CRM; URL phân trang giữ cả toán tử lẫn giá trị.

Giao diện chi tiết mới dùng `PageSize: 10` cho `Account/Grid`. Ô tìm kiếm gửi `q` đã giới hạn 120 ký tự vào `AISearchKeyword`, kết hợp với bộ lọc ID nhân viên và các tiêu chí đang áp dụng; chuyển trang giữ `q`. Nút xuất dữ liệu tạo CSV ngay từ 10 dòng đã được server trả về, không thêm endpoint và không dùng token CRM ở client.
## Danh sách khách hàng MISA cho Sales (2026-09-23)

`/sales/customers` lấy tên AMIS từ hồ sơ phiên server-side, tìm nhân viên trong snapshot tháng rồi đọc danh sách khách hàng có phân trang và lọc tại database. Client không gửi tên hoặc ID nhân viên để quyết định quyền truy cập; RLS kiểm tra lại ánh xạ.

## Danh bạ “Tất cả khách hàng” AMIS CRM — DEC-120

`npm run amis:customers:sync` đọc riêng trang `https://amisapp.misa.vn/crm/account/list` bằng Chrome/profile dùng chung đã đăng nhập, bắt request thật `POST /crm/g1/api/business/Account/Grid`, rồi đi qua các trang bằng điều khiển phân trang của giao diện (100 dòng/trang). Không dùng AMIS Kế toán hoặc Report 119 cho danh bạ này. Request quan sát được có `LayoutCode=Account`, `Filters=[]`, `AISearchKeyword=""`; cột điện thoại CRM trả là `OfficeTel`.

CRM trả `Total=0` trong response dù footer giao diện hiển thị tổng. Worker dùng `.total-count` từ footer làm tổng nguồn, kiểm tra tổng này không đổi, đủ số dòng từng trang, Page/Start đúng, ID không trùng và mã khách không xung đột trước khi gọi RPC. Bất kỳ HTTP/lỗi cấu trúc/thiếu trang/không khớp tổng nào đều dừng mà không ghi. `npm run amis:customers:dry-run` thực hiện toàn bộ lượt đọc/đối chiếu và chỉ in tổng khách, số khách có `OfficeTel`; không gọi Supabase.

Khi đồng bộ thật, `sync_operational_customers_from_amis_crm` upsert nguyên tử vào `customers` theo `(source_system='MISA', source_id=ID CRM)`, lưu tên/mã/điện thoại và giữ nguyên mapping Sales do Report 119 quản lý. RPC chỉ cấp EXECUTE cho service role. Không xóa các customer không còn xuất hiện trong danh sách nguồn.

### Hiển thị danh bạ CRM trong BikeForce

Admin mở `/admin/customers` (điều hướng “Danh bạ CRM”). Server Component xác thực Admin rồi gọi `services/operational-customers.ts` bằng session client chịu RLS, truy vấn `public.customers` theo trang 50 dòng và tìm tên/mã ở database. Trang hiển thị `phone_raw` để giữ đúng dữ liệu nguồn, kể cả số chưa chuẩn hóa. Route này không thay thế `/sales/customers`, vốn tiếp tục dùng snapshot Report 119 và quyền truy cập Sales hiện hữu.

Sau khi đọc một trang khách hàng, service đọc kế hoạch của đúng các customer ID trên trang rồi ghép vào view model. Server Action xác thực Zod, xác thực Sales server-side và upsert bảng kế hoạch dưới client chịu RLS. Worker MISA chỉ thay hai bảng snapshot, không ghi bảng kế hoạch.

### Nhập hàng loạt kế hoạch khách hàng (DEC-097)

**Cập nhật DEC-101 (2026-09-25):** endpoint mẫu trả workbook OpenXML `.xlsx` thật thay cho CSV. File có đúng 5 cột `MISA customer ID`, `Mã khách hàng`, `Tên khách hàng`, `Tần suất/tháng`, `Doanh số cam kết (VND)` và giữ giá trị hiện tại. Client đọc worksheet đầu tiên bằng ExcelJS, chuyển năm cột sang parser/validation hiện hữu rồi mới gọi Server Action; file khác `.xlsx` bị từ chối.

**Cập nhật DEC-098 (2026-09-25):** Sales nhập hàng loạt ngay trên bảng web. Bảng gửi danh sách đã validate vào Server Action dùng chung; action resolve tài khoản Sales từ nhân viên MISA phía server rồi từ chối nếu ID đó khác `auth.uid()`. Payload không nhận `sales_id`; service chỉ UPSERT các customer ID đã được đối chiếu với snapshot đúng nhân viên/tháng. Endpoint tải CSV tiếp tục chỉ dành cho Admin.

`GET /api/admin/misa-employees/[id]/plans/template?month=YYYY-MM` kiểm tra phiên Admin, đọc tối đa 2.000 khách của đúng nhân viên/tháng và kế hoạch hiện có, rồi trả CSV UTF-8 BOM với `Cache-Control: private, no-store`. Client chỉ phân tích để xem trước; khi xác nhận, `importMisaCustomerPlans` Zod-validate toàn bộ payload, kiểm tra lại auth/active/Admin, resolve `sales_id` từ mapping MISA phía server, đọc tập customer ID hợp lệ và từ chối nếu có ID ngoài tập. Toàn bộ dòng hợp lệ được UPSERT trong một statement theo khóa `(period_month, misa_employee_id, misa_customer_id)`. Không tin tên khách, mã hiển thị, role hoặc sales ID từ file/client.


### Luồng cảnh báo khách hàng — DEC-102

RSC đọc `alert=purchase|care` qua allowlist, tính cutoff server-side từ ngày Việt Nam và tháng. `getMisaCustomerAlertCounts` gửi hai HEAD count exact, scope `period_month` và `misa_employee_id`. `getCachedMisaEmployeeCustomers` dùng cùng `customerAlertCondition`, lọc trước range 10 dòng và count exact. Search/filter kết hợp AND với nhóm cảnh báo; URL phân trang và form giữ alert. Dùng Supabase client session hiện hữu, giữ RLS và ánh xạ Sales server-side. Index `misa_report119_customers_employee_idx` phục vụ prefix tháng/nhân viên. Không tải toàn bộ khách về để cộng, không thêm API/RPC hoặc migration.


## 2026-10-01 — Nút lọc nhóm khách hàng A/B/C/D

Theo yêu cầu người dùng, bốn ô nhóm doanh số trở thành liên kết xem danh sách, hiển thị cả mobile và desktop. Bấm nhóm mở trang 1, bỏ tìm kiếm/cảnh báo trước đó để danh sách khớp số đếm toàn tập; nhóm đang chọn có viền và nhãn, có nút xem tất cả. Tìm kiếm, bộ lọc, phân trang giữ `group`. Query server-side trước range dùng điều kiện chung với số đếm. Nhóm D bao gồm null/<=0, thống nhất helper phân loại có sẵn; không đổi ngưỡng A/B/C. Không đổi DB/RLS.

Kiểm chứng: build/lint/typecheck đạt; 32/32 unit liên quan pass; headless fixture Admin/Sales tại 375px/1440px đạt, các nhóm hiện, link đúng, target >=44px, không cuộn ngang. Chưa E2E phiên đăng nhập thật. Test RLS bổ sung nhóm D nhưng chưa chạy được do Docker/local test env chưa sẵn sàng như phiên trước.

Next Exact Steps: tải lại trang khách hàng, chọn nhóm A/B/C/D và dùng Xem tất cả; khi môi trường local sẵn sàng chạy `npm run test:db -- tests/rls/misa-customer-alerts.rls.test.ts`. Chưa push/deploy.
## Bổ sung 07/10/2026 — SaleWork Võ Thanh Nhâm

Luồng ngày chọn và lưu `Abraham Nhâm Miền Trung`; luồng tháng lưu khóa `__SALEWORK_MONTH__:YYYY-MM-01:Abraham Nhâm Miền Trung`. Khi dựng báo cáo, tên tài khoản này ghép chính xác với `amis_employee_metrics.employee_name = Võ Thanh Nhâm`. API thật tháng 10/2026 đã trả 12 hội thoại, 31 tin gửi và 77 tin nhận.
Hồ sơ BikeForce `Võ Thanh Nhâm` được nối tường minh với AMIS cùng tên qua `profiles.amis_employee_name`. Route ảnh ngày vì vậy đọc KPI AMIS theo đúng kỳ; ánh xạ SaleWork tiếp tục dùng `Abraham Nhâm Miền Trung` và chỉ lấy snapshot ngày khi `report_date` là ngày Việt Nam hiện tại.
Route `/api/salework/report-image` tiếp tục đọc đúng dữ liệu SaleWork/AMIS hiện hữu nhưng tải nền `background2010.png` cho toàn bộ ảnh. Việc đổi theme không đổi endpoint, xác thực API key/Admin, cache `no-store`, công thức hay nguồn số liệu.
## Bổ sung 07/10/2026 — Báo cáo SaleWork-only của Cô Thy (DEC-105)

`Cô Thy` nằm trong tập tài khoản đồng bộ **ngày** của `scripts/salework-sync.ts`, nhưng không nằm trong tập snapshot tháng. Dòng `salework_reports.account_name = 'Cô Thy'` được đọc như các tài khoản TeleSale khác.

Khi `getSaleWorkReport()` dựng dữ liệu, Cô Thy không có khóa trong `AMIS_EMPLOYEE_MAP` và `CRM_CALL_EMPLOYEE_CODE_BY_ACCOUNT`; vì vậy sáu số hoạt động giữ nguyên từ SaleWork, không truy vấn/ghép nhân viên AMIS và không cộng Report 70 CRM. `drawReportCard()` nhận diện tài khoản SaleWork-only để bỏ toàn bộ khối tháng và đơn hàng MISA, chỉ dựng khối hoạt động trong ngày. Endpoint `/api/salework/report-image?account=C%C3%B4%20Thy` và cơ chế xác thực API key/Admin, `Cache-Control: no-store` giữ nguyên.
## 08/10/2026 — Báo cáo Pancake POS

`Get-PancakeReport.ps1` gọi `GET /api/v1/shops/1022081353/orders` bằng key từ môi trường, phân trang qua `response.data`, chuẩn hóa mốc ngày theo UTC+7 và tính báo cáo tại runner. Dữ liệu chỉ được ghi vào CSV artifact; chưa ghi Supabase và chưa nối vào UI Sàn TMĐT. Workflow không log URL chứa `api_key`.

Cập nhật sau kiểm chứng API thật: workflow đọc hai CSV vừa sinh và POST một payload/ngày tới RPC Supabase `upsert_pancake_daily_report`. RPC thay tổng ngày và chi tiết nguồn trong cùng transaction. `/admin/ecommerce` dùng server client chịu RLS → `services/pancake-reports.ts` → view model format tại `features/admin-ecommerce/queries.ts`; component không truy vấn hay tự format tiền/ngày.

`GET /api/salework/report-image` không có `account` trả thêm `Nguyễn Ngọc Triết` trong cùng mảng accounts và dùng cùng helper sinh URL/key. Khi account là Triết, route không gọi `getSaleWorkReport()` mà đi qua RPC chỉ-đọc `get_latest_pancake_report_image` → service typed → view model dùng chung với `/admin/ecommerce` → renderer canvas Sàn TMĐT. Các account khác giữ nguyên luồng SaleWork. Cả hai nhánh trả PNG 1080×1920, `image/png` và `Cache-Control: no-store` (DEC-107).

### Server Actions chăm sóc (DEC-108)

`submitCustomerCare`: Zod + kiểm file/ngày → auth/role → ownership snapshot → Cloudinary authenticated → insert phiếu/evidence → revalidate. `reviewCustomerCare`: Zod → auth/Admin → update chỉ phiếu `PENDING` → revalidate. Danh sách cảnh báo lọc server-side các `misa_customer_id` có phiếu APPROVED từ cutoff 30 ngày.

Admin layout gọi `countPendingCareSubmissions()` bằng session client chịu RLS và truy vấn `head: true, count: exact`; chỉ số đếm được truyền vào nút chuông, không tải danh sách phiếu trong layout.

Admin layout cũng lấy tối đa 5 phiếu `PENDING` mới nhất bằng session client chịu RLS để hiển thị trong panel chuông. Mỗi mục dẫn tới `/admin/customer-care#care-<id>`; thẻ phê duyệt có anchor tương ứng.

Sau khi truy vấn trang khách, service lấy phiếu mới nhất cho các `misa_customer_id` của đúng nhân viên/kỳ, qua session client chịu RLS, rồi ghép `careReview` vào row. UI chỉ render nhãn cạnh tên; không thêm cột và không sửa `last_visit_date` của MISA.

DEC-109: `revokeCustomerCare` parse Zod lý do 1–1000 ký tự trước khi xác thực; kiểm tra role Admin; service UPDATE phiếu `APPROVED` thành `REVOKED`, ghi người/thời điểm/lý do; revalidate trang Admin và Sales. Mục approved phân trang server-side 20 phiếu.
## Xem trước ảnh Sàn TMĐT trong Admin

`/admin/report-previews?ecommerce=1` hiển thị ảnh qua `/api/salework/report-image?account=<Nguyễn Ngọc Triết>`. Route ảnh xác thực session Admin khi không có `key`, sau đó đọc snapshot Pancake bằng RPC đã giới hạn quyền theo DEC-107. Cùng endpoint này vẫn chấp nhận API key phía n8n; trang Admin không nhúng key vào HTML.
## Lịch Pancake 09:00/17:00 trên Supabase (DEC-111–DEC-113)

Hai Supabase Cron `0 2 * * *` và `0 10 * * *` gọi `pancake-sync` qua `pg_net`; URL và `apikey` được đọc từ Vault. Edge Function đọc `PANCAKE_API_KEY` từ Secrets, phân trang API, lọc ngày UTC+7, tổng hợp và POST RPC `upsert_pancake_daily_report`. Cùng khóa `(report_date, shop_id)` nên lượt lặp thay snapshot thay vì cộng trùng. GitHub `workflow_dispatch` vẫn phục vụ ngày đối soát thủ công.

## `POST /api/n8n/hatde-snapshot`

- Middleware miễn kiểm tra cookie đúng pathname này để request máy-máy đi tới Route Handler; không miễn cả prefix `/api/n8n`. Route Handler vẫn fail-closed bằng token riêng (ISSUE-061).
- Auth: `x-gustino-token` so timing-safe với `N8N_REPORT_WEBHOOK_TOKEN`.
- Validate: ngày `YYYY-MM-DD`, giờ `HH:mm`, 1–6 mã chi nhánh allowlist, không trùng, số nguyên/finite phù hợp.
- Giữ nguyên cả chi nhánh có doanh thu và giao dịch bằng 0; server tự cộng tổng từ toàn bộ 1–6 chi nhánh. RPC kiểm tra allowlist, không trùng, số không âm và tổng khớp (DEC-115).
- **Cập nhật DEC-125:** danh mục mở rộng thành tám mã, gồm `bep_trung_tam` và `77_oik_q11`; payload cho phép 1–8 mã hợp lệ khác nhau. Webhook Zod và view model cùng nhận tên `77 OIK Q11`. n8n gọi trực tiếp RPC vẫn phải gửi `p_total_revenue`/`p_total_transactions` bằng tổng các dòng; mã lạ, trùng mã, thiếu số bắt buộc hoặc tổng sai đều bị từ chối trước khi ghi.
- Triển khai bằng SQL Editor theo yêu cầu người dùng: đối chiếu `scripts/inspect-hatde-schema.sql`, chạy toàn bộ migration `20261120030000_hatde_oik_q11_branch.sql`, rồi chạy `scripts/test-hatde-oik-snapshot.sql` (kết thúc bằng `ROLLBACK`, không giữ dữ liệu thử). Deploy ứng dụng có mapping mới trước khi n8n ghi chi nhánh mới để view model production không từ chối mã. Không áp lại migration cũ. UUID nguồn `269e5c36-a095-4905-ac6e-c46e96a9b80a` không phải khóa mà RPC hiện nhận; payload dùng `branch_code`.
- RPC upsert theo `(report_date, report_time)`, thay toàn bộ chi tiết của snapshot trong cùng transaction.
- Dashboard và ảnh tự động chọn snapshot có `created_at` mới nhất trong phạm vi ngày/giờ được lọc. Không dùng riêng `report_time` để suy ra lượt nhận mới nhất vì lượt buổi sáng có thể được đồng bộ sau snapshot tối hôm trước (ISSUE-062).
- Response thành công: `{ "id": "<uuid>", "created": true|false }`; auth sai `401`, payload sai `400`, lỗi lưu `500`.
## `GET /api/hatde/board/image`

- Auth: header `x-api-key: <HATDE_BOARD_IMAGE_API_KEY>`.
- Dữ liệu: snapshot Hạt Dẻ mới nhất và tối đa sáu chi nhánh xếp theo doanh thu.
- Thành công: `200`, `Content-Type: image/png`, ảnh 1080×1320, `Cache-Control: private, no-store`.
- Chưa cấu hình key: `503`; key sai/thiếu: `401`; chưa có snapshot: `404` JSON an toàn.
- Không nhận service-role key hoặc API key qua URL.

## Đọc dashboard công tác phí (2026-10-12)

`/admin/travel-expenses?month=YYYY-MM` → auth Admin → `getTravelExpensePageData` → hai service query hiện hữu chạy song song → `buildTravelExpenseDashboard` dựng các tổng và danh sách thiếu. Nút **Công tác phí** chuyển sang `/admin/travel-expenses/entries?month=YYYY-MM`; Server Action và RPC lưu hiện hữu không đổi.

## Dashboard Admin phân biệt dữ liệu rỗng và lỗi RPC (2026-11-05)

`/admin` chỉ hiển thị trạng thái “Chưa có Sales nào đang hoạt động” khi RPC `admin_today_overview` chạy thành công và trả về 0 dòng. RPC lỗi hoặc Supabase không kết nối được thì service ghi log server và ném lỗi để route error boundary hiển thị nút **Thử lại**; không chuyển lỗi mạng thành số liệu 0.

## Bổ sung 21/10/2026 — Báo cáo SaleWork-only của Cô Lê

`Cô Lê` và `Cô Thy` cùng nằm trong tập tài khoản đồng bộ ngày, không tham gia snapshot tháng. Hai tài khoản không có mã Telesale, chỉ lấy sáu số hoạt động trực tiếp từ SaleWork, không ghép AMIS hoặc CRM Report 70; ảnh báo cáo vì vậy không dựng dòng mã Telesale. Trang Admin và endpoint ảnh dùng chung luồng hiện hữu; ảnh của Cô Lê có URL `/api/salework/report-image?account=C%C3%B4%20L%C3%AA`.
<!-- 2026-10-21: Polymind SaleWork -->
Kiểm chứng production 21/10/2026: npm run salework:sync hoàn tất exit 0, lưu 11 tài khoản ngày; Polymind xác nhận HTTP 200 và ok=true cho co-le và co-thy. Gửi lại snapshot cùng ngày cũng thành công. Script scripts/polymind-resend.ts cho phép gửi lại data/salework-report.json trong ngày Việt Nam hiện tại bằng key từ .env.local; kiểm tra schema, không lấy lại dữ liệu nguồn, không log key. Lệnh: npx tsx scripts/polymind-resend.ts. Chưa kiểm chứng giao diện/DB Polymind từ phía BikeForce.
Đồng bộ Polymind: sau khi sync ngày lưu Supabase và đóng trình duyệt, gửi riêng snapshot Cô Lê/co-le và Cô Thy/co-thy tới POST https://www.polymind.vn/api/integrations/bikeforce/salework. Dùng BIKEFORCE_API_KEY trong .env.local của máy chạy sync (cùng key phía Polymind), header x-api-key; không log key. Thiếu key thì log bỏ qua. Không gửi luồng MONTH_ONLY. Payload gồm person, date Việt Nam, snapshot conversations/sentMessages/receivedMessages/incomingCalls/outgoingCalls/missedCalls/callDurationSeconds/syncedAt UTC. Không có mã Telesale, không ghép AMIS/CRM. Gửi lại mỗi lượt theo person+date để thay snapshot; timeout 15s/request, tối đa 3 lần khi lỗi mạng/timeout/5xx, không retry 4xx. HTTP 200 phải có ok=true. Thử cả hai người trước khi báo lỗi; Supabase đã lưu vẫn giữ nguyên. Lượt sync ngày kế tiếp gửi lại, chưa có hàng đợi lưu lịch sử qua ngày.

Kiểm chứng ban đầu: 7/7 test tích hợp HTTP giả lập đạt. Chưa xác nhận production. Next Exact Steps: đặt BIKEFORCE_API_KEY thật vào .env.local bằng kênh bí mật, triển khai API Polymind, chạy npm run salework:sync và xác nhận hai log HTTP 200 cùng dữ liệu phía nhận. Không gửi key trong chat.
## 26/10/2026 — Luồng Pancake analytics/sale

Edge Function gọi `POST https://pos.pages.fm/api/v1/shops/1022081353/analytics/sale?api_key=...` với body chọn các trường tài chính, filter trạng thái `3/16`, split theo `Order.marketplace_id` và biên ngày UTC+7. Parser chỉ nhận `-3` (Shopee), `-9` (TikTok), kiểm tra số nguyên an toàn và tính `platform_receivable = price - discount + marketplace_voucher - fee_marketplace`. Worker POST mảng typed tới RPC; UI đọc bảng bằng session Admin chịu RLS.

RPC ảnh `get_latest_pancake_report_image` trả thêm mảng `financials` cùng snapshot đơn hàng mới nhất. Service parse bằng Zod, view model tổng hợp bốn chỉ số tài chính và renderer dùng chung dữ liệu đó; route ảnh không tự truy vấn bảng hoặc tự tính tiền.
## 03/11/2026 — Luồng số dư quảng cáo Shopee

`Power Automate Desktop` → `POST /functions/v1/shopee-balance-sync` với header `x-shopee-balance-token` → validate số nguyên VND → RPC `insert_shopee_ad_balance_snapshot` → `shopee_ad_balance_snapshots`. `get_marketplace_ad_finance_summary()` chọn snapshot Shopee mới nhất để trả `available_balance` và `balance_captured_at` cho `/admin/ecommerce`. Endpoint cũng nhận query parameter `available_cash_balance` hoặc body JSON/plain text để Power Automate Desktop cấu hình ổn định.

## 06/11/2026 — Duyệt liên kết định danh

Admin mở `/admin/master-data`. Trang gọi RPC phân trang bằng session bearer token và anon key, không dùng service role. Khách được chia thành danh sách khớp `normalized_phone` chính xác và danh sách tất cả khách SaleWork/Zalo chưa liên kết/chưa có MISA đủ điều kiện. Danh sách rà soát gợi ý tối đa ba MISA theo 7 số điện thoại cuối hoặc tên chuẩn hóa; gợi ý chỉ đọc. `approve_customer_identity_link` vẫn kiểm tra số điện thoại chính xác ở DB trước khi ghi liên kết/audit. Với sản phẩm, Admin chọn một biến thể MISA có màu/size khớp rồi `approve_product_alias_mapping` kiểm tra lại và lưu alias/audit. Bản ghi nguồn, khóa nguồn và đơn/lịch sử hiện tại không bị sửa.

RPC rà soát qualify cột sort theo migration `20261106150000_fix_customer_identity_review_order.sql` để tránh xung đột tên với tham số output của function.

## 16/11/2026 — Luồng chăm sóc SaleWork

`GET /api/account/getAll` → `POST /api/conversation` theo account/cursor → `POST /api/message/filter` theo conversation/timestamp. Worker chỉ gọi ba endpoint đọc, không gửi tin và không gọi đánh dấu đã đọc. Sau khi đọc đủ phạm vi, gửi batch tối đa 500 sự kiện metadata vào RPC ghi; không lưu nội dung chat. API giao diện là phụ thuộc chưa có hợp đồng công khai: schema/cursor lỗi thì dừng, không nhận định lượt đồng bộ đã đủ. View mới phục vụ chung count/filter/danh sách.

## 2026-12-05 — Phụ thuộc đồng bộ AMIS tháng (DEC-130)

`scripts/amis-sync/amis-harvest.ts` lấy dữ liệu công nợ nhân viên vào cache `receivable-employee-summary.json`. `syncDebtAgeDashboard` dùng báo cáo tuổi nợ riêng; lỗi bước này trả cảnh báo, không làm mất cache hoặc chặn làm mới phiên AMIS. `scripts/reports-sync.ts` gọi `push_amis.py` để cập nhật `amis_employee_metrics` trước khi gọi Dashboard Report 26. Ảnh `/api/reports/[id]/share-image` chỉ hiện khối MISA khi đọc được dòng `amis_employee_metrics` khớp `profiles.amis_employee_name` và `period_month`; không dùng snapshot kỳ cũ để lấp chỗ trống.

## `POST /api/hatde/board/image` — payload ảnh n8n (DEC-131)

**DEC-136 (20/12/2026):** POST yêu cầu 10 mã: `lotte_2310`, `lotte_gold_coast`, `lotte_vung_tau`, `vinhomes_q9`, `passio_dong_den`, `333_nguyen_thi_thap`, `77_oik_q11`, `38_bo_bao_tan_thang`, `36_duong_so_17a`, `bep_trung_tam`. Mã `157_duong_so_1` bị loại. Đây là danh mục ảnh POST, không phải constraint của snapshot GET.

Auth: `x-api-key: <HATDE_BOARD_IMAGE_API_KEY>`. Body JSON gồm `p_report_date` (YYYY-MM-DD), `p_report_time` (HH:mm), `p_total_revenue`, `p_total_transactions`, `p_branches` đúng 10 mã trong `lib/hatde/board-branches.ts`; mỗi dòng có `branch_code`, `revenue`, `transactions`, `vs_yesterday`, `vs_last_week`. `tong_hop_lotte` không còn hợp lệ (DEC-133). Số lượng và thông báo thiếu hàng lấy từ danh mục cấu hình; thiếu/trùng/mã lạ/giá trị sai trả HTTP 400 JSON `error`, `fieldErrors`, `details` theo path; key sai trả 401, thiếu key server trả 503. Thành công trả HTTP 200 `image/png`, `Cache-Control: private, no-store`; ảnh sắp xếp doanh thu giảm dần, giữ tổng/tỷ lệ n8n, không gọi DB. GET cùng path tiếp tục đọc snapshot mới nhất như trước.

**DEC-135 (16/12/2026, danh mục lịch sử):** chín mã POST tại thời điểm đó là `lotte_2310`, `lotte_gold_coast`, `lotte_vung_tau`, `vinhomes_q9`, `passio_dong_den`, `333_nguyen_thi_thap`, `77_oik_q11`, `157_duong_so_1`, `bep_trung_tam`. `405_pham_van_dong` đã bị loại cho POST; dữ liệu lịch sử trong luồng snapshot GET không đổi. `revenue`, `transactions` được bằng 0; `vs_yesterday`, `vs_last_week` được âm. Mỗi lỗi 400 có `details[].path`, ví dụ `p_branches.3.branch_code`; JSON hỏng có path `body`.
