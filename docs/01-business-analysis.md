# 01 — Business Analysis (Phân tích nghiệp vụ)

## 26/12/2026 — Người phụ trách sàn TMĐT (DEC-137)

Báo cáo sàn TMĐT thuộc Trịnh Vũ Phương Uyên, mã `VP-VHSTM-002`, thay Nguyễn Ngọc Triết. Số liệu và nguồn Pancake không đổi.

## 09/12/2026 — Tiền nạp Ads trên báo cáo Nguyễn Ngọc Triết (DEC-134)

Hai chỉ số “TikTok · Tiền nạp Ads” và “Shopee · Tiền nạp Ads” trên báo cáo Sàn TMĐT chỉ tính tổng các khoản nạp phát sinh trong **tháng hiện tại theo giờ Việt Nam**, không lấy tổng lũy kế. Giá trị hiển thị dạng `10.000.000/T12`; sang tháng 1 chỉ cộng các lần nạp tháng 1 và hiển thị `/T1`. Tiền nạp trước lúc bắt đầu lưu lịch sử chỉ có số dư mở đầu, không được gán vào tháng hiện tại. Tổng lũy kế vẫn có trong form Admin để đối chiếu.

## 05/12/2026 — Quy tắc cộng CRM cho telesale Vy/Hằng (DEC-129)

Sáu dòng hoạt động ngày của Vy và Hằng lấy SaleWork làm gốc. Chỉ cộng CRM Report 70 đúng ngày và đúng mã nhân viên vào ba dòng: “Số lượng hội thoại tương tác” + `Tổng số lượng`, “Số lượng cuộc gọi đã gọi” + `SL đã gọi`, “Tổng thời gian đã nghe máy” + `Tổng thời gian gọi`. “Số lượng tin nhắn đã gửi”, “Số lượng tin nhắn đã nhận” và “Số lượng cuộc gọi đến đã nghe” giữ nguyên SaleWork. Không có CRM đúng ngày thì giữ số SaleWork; không lấy mã/ngày của người khác.

## Bổ sung 05/12/2026 — Báo cáo telesale Nguyễn Thị Thúy Hằng (DEC-127)

Tài khoản SaleWork `Thúy Hằng Abraham Bike` / biệt danh `Hằng Telesale` và nhân viên CRM `VP-TLS-006` / `Nguyễn Thị Thúy Hằng` là một người. Tạo một báo cáo telesale riêng cho Hằng, không cộng chung với Vy. Số hoạt động ghép SaleWork với CRM đúng ngày/mã một lần; số AMIS tháng chỉ lấy nhân viên Hằng khi nguồn có dòng tương ứng.

## 05/12/2026 — Báo cáo telesale Huỳnh Tố Vy (DEC-126)

Tài khoản SaleWork `Abraham Kế Toán Bánhàng`, biệt danh `Vy Telesale`, nối với CRM `VP-TLS-005` / `Huỳnh Tố Vy` thành một báo cáo telesale hiện tại. Báo cáo hiển thị tên/mã Vy và chỉ đọc số AMIS của Vy cho khối tháng, không dùng Nguyễn Thị Kim Hương / `CT-QL-003`. Giữ khóa SaleWork/URL hiện có và quy tắc cộng CRM đúng ngày một lần; không sửa danh tính của participant lương/tổng kết tháng lịch sử.

## Cập nhật Hạt Dẻ 20/11/2026 — DEC-125

Theo yêu cầu người dùng, tiếp nhận chi nhánh `77_oik_q11` (77 OIK Q11, UUID nguồn `269e5c36-a095-4905-ac6e-c46e96a9b80a`) và giữ Bếp trung tâm trong payload hiện hành. Danh mục kỹ thuật gồm tám mã cũ/mới để bảo toàn lịch sử; báo cáo có thể gửi một tập con từ 1–8 mã khác nhau. Giữ chi nhánh doanh thu/giao dịch cùng bằng 0, so sánh âm hợp lệ và tổng toàn snapshot phải bằng tổng chi nhánh. Đây là bản mở rộng danh mục của DEC-115, không đổi nghiệp vụ báo cáo Sales.

## Bổ sung 12/09/2026 — DEC-089

Admin nhập công tác phí theo tháng cho Nguyễn Trần Đăng Khoa, Abraham Kế Toán Bánhàng, Nguyễn Thị Kim Hương; báo cáo tháng hiển thị đúng khoản đã lưu. Không tạo tài khoản Sales giả, không thêm giao diện nhập công tác phí cho nhân viên.

## Bổ sung 12/09/2026 — Lương báo cáo tháng (DEC-088)

Admin nhập lương theo tháng cho Nguyễn Trần Đăng Khoa, Abraham Kế Toán Bánhàng và Nguyễn Thị Kim Hương; báo cáo tháng Admin lấy đúng khoản đã lưu của tháng đang xem. Không thêm mục lương vào tài khoản nhân viên, không tạo tài khoản Sales giả.

DEC-087: Nguyễn Thị Kim Hương có Tổng kết tháng dùng AMIS cùng tên/kỳ như các sale; không có tài khoản SaleWork, online hiển thị trạng thái không có dữ liệu, không suy diễn thành 0. Không giới hạn chỉ tháng 8 và không dùng ngoại lệ nguồn của Abraham.

### Đính chính lịch sử 2026-09-12 — DEC-085

**Bổ sung DEC-086:** Doanh thu tháng 08/2026 của Abraham lấy cột Số tiền thanh toán của `Nguyễn Thị Như Quỳnh (37)` bên Kế toán: **391.973.996 đ**, đã được người dùng xác nhận và đối chiếu API/browser. Không lấy công nợ theo tên CRM Kế Toán Bán Hàng. Tháng 9/người khác/CRM giữ nguyên. Nhận xét thiếu tên bên dưới là tình trạng trước khi người dùng xác nhận mapping Kế toán này.

Riêng Tổng kết tháng 08/2026 `Abraham Kế Toán Bánhàng`: Report 119 > THỐNG ĐẠT GROUP > Phòng kế toán > Kế Toán Bán Hàng. Doanh số dùng Doanh số bán ra, khách mua dùng SL KH mua trong kỳ, đơn dùng SL đơn hàng, trả hàng dùng Doanh số trả lại; doanh thu công nợ vẫn AMIS Kế toán như nhân viên khác. Không thay đổi tháng 09/2026 trở đi hay người khác. API thật xác nhận `477.633.500 / 30 / 35 / 18.972.500`; tương tác 31, phụ trách 0. File công nợ tháng 8 hiện không có dòng Kế Toán Bán Hàng, không suy diễn công nợ là 0 hay lấy số nhân viên khác.

> Bổ sung 2026-09-12 (DEC-084, mở rộng BR-031 theo yêu cầu người dùng): Tổng kết tháng gồm cả tài khoản tích hợp `Abraham Kế Toán Bánhàng`, không phụ thuộc profile Sales. SaleWork lọc tháng theo tên tài khoản; AMIS dùng ánh xạ cũ `Kế Toán Bán Hàng`. Không tạo user/role mới; khoản lương/công tác phí chưa có hồ sơ liên kết hiện `-`.
> Status: DRAFT | Phase: 0 | Last updated: 2026-08-07
> Nguồn sự thật cấp trên: BIKEFORCE_MASTER_SPEC.md → docs/11-decisions.md → tài liệu này

---

## 0. CÁCH ĐỌC TÀI LIỆU NÀY

Đây là tài liệu nghiệp vụ gốc của BikeForce v1. Mọi tài liệu Phase 0 khác (`docs/02` … `docs/12`) đều dẫn chiếu về các định danh được định nghĩa ở đây.

| Tiền tố | Ý nghĩa | Định nghĩa tại |
|---|---|---|
| `UC-xx` | Use case | §5 tài liệu này |
| `FR-xxx` | Functional requirement | §6 tài liệu này |
| `NFR-xxx` | Non-functional requirement | §7 tài liệu này |
| `BR-xxx` | Business rule | §8 tài liệu này |
| `AF-xx` | Admin feature proposal | §12 tài liệu này |
| `OQ-xx` | Open question | §16 tài liệu này — **danh sách đầy đủ duy nhất** |
| `DEC-xxx` | Decision | `docs/11-decisions.md` (tóm tắt ở §15) |
| `ISSUE-xxx` | Known issue / risk | `docs/12-known-issues.md` |

**Trạng thái thực tế của repository tại thời điểm viết:** repository chỉ chứa `BIKEFORCE_MASTER_SPEC.md`, `PROMPT_FIRST_SESSION.md`, `PROMPT_NEXT_SESSION.md` và thư mục `docs/`. **Chưa có bất kỳ dòng source code nào**, chưa có `package.json`, chưa phải git repository. Vì vậy mọi tên file, tên hàm, tên bảng, tên cột trong tài liệu này đều là **đề xuất, chưa triển khai**. Không có build/typecheck/lint/test nào đã chạy — trạng thái test là `N/A`.

---

## 1. MỤC TIÊU HỆ THỐNG

BikeForce là ứng dụng nội bộ giúp đội ngũ Sales xe đạp **cam kết KPI đầu ngày**, **nhập kết quả thực tế cuối ngày**, và **tự động đối chiếu cam kết với thực đạt** thành một báo cáo ngày duy nhất. Sau khi báo cáo được lưu thành công lên Supabase, Sales xuất ảnh PNG tỷ lệ 9:16 (1080×1920) để gửi Zalo. Admin theo dõi toàn đội theo ngày/tháng, biết ai đã/chưa báo cáo, và quản lý tài khoản Sales. Phạm vi v1 chỉ là **Daily Sales Performance Reporting** — không CRM, không kho, không POS, không đơn hàng, không danh mục sản phẩm.

### 1.1 Mục tiêu nghiệp vụ chi tiết

| # | Mục tiêu | Đo bằng |
|---|---|---|
| G-1 | Chuẩn hoá việc cam kết KPI đầu ngày của từng Sales thành dữ liệu có cấu trúc, thay cho tin nhắn tự do | 1 row `daily_reports` / Sales / ngày (BR-001) |
| G-2 | Ghi nhận kết quả thực tế cuối ngày trên đúng bản ghi buổi sáng, không tách rời | `status = COMPLETED` trên cùng row (BR-007, BR-008) |
| G-3 | Tự động tính % hoàn thành cho 4 chỉ tiêu, không phụ thuộc tính tay | `lib/kpi.calculateAchievement()` (BR-004, BR-011, BR-014) |
| G-4 | Sản phẩm đầu ra là ảnh 9:16 gửi được ngay lên Zalo, **chỉ sau khi dữ liệu đã lưu** — **hai tấm mỗi ngày** từ PHASE 14: cam kết đầu ca, kết quả cuối ca (DEC-058) | BR-002, FR-017, FR-018 |
| G-5 | Admin nhìn được tình hình toàn đội trong ngày mà không cần hỏi từng người | AF-01, AF-02, FR-024, FR-033 |
| G-6 | Vận hành tài khoản Sales không cần vào Supabase Dashboard | AF-07, UC-17…UC-19 |
| G-7 | Chạy trọn trong hạn mức Vercel Free + Supabase Free | NFR-013 |

### 1.2 Success criteria (theo Master Spec §70)

- **Sales:** login trên điện thoại → tạo Morning Report → lưu Supabase → cuối ngày mở lại → nhập actual → save → tính % đúng → nút export **enable sau khi save thành công** → tạo PNG 9:16 đọc được trên Zalo → lịch sử vẫn thấy báo cáo.
- **Admin:** login → dashboard toàn đội → thấy ai đã/chưa báo cáo → tổng target/actual → filter tháng → filter Sales → report detail → sales performance.
- **Security:** Sales A không truy cập được báo cáo của Sales B qua UI, URL, direct request, hay Supabase query.

---

## 2. SCOPE

### 2.1 IN SCOPE — MUST HAVE (MVP v1)

Theo Master Spec §39 MUST HAVE, ánh xạ sang FR/UC của tài liệu này:

- Đăng nhập / đăng xuất / duy trì session bằng Supabase Auth — FR-001…FR-003, UC-01, UC-02.
- Hai role `ADMIN` / `SALES`, enforce ở UI + route + server + RLS — FR-004, §4.
- Xử lý tài khoản `is_active = false` — FR-005, BR-009.
- Không self-registration; chỉ Admin tạo tài khoản — FR-006, BR-012.
- Dashboard Sales hôm nay với đúng một CTA chính theo trạng thái — FR-007, UC-03.
- Báo cáo đầu ngày (Morning Report) — FR-008…FR-011, UC-04. *(FR-012 / UC-05 đã gỡ — DEC-055.)*
- Báo cáo cuối ngày (Evening Report) có hiển thị lại cam kết sáng — FR-013…FR-015, UC-06.
- KPI engine tính % hoàn thành 4 chỉ tiêu — FR-016, UC-07, BR-004, BR-011, BR-014.
- Save trước — Export sau — FR-017, BR-002, §11.
- Xuất ảnh PNG 9:16 (1080×1920) từ component riêng — FR-018, FR-019, UC-08.
- Lịch sử báo cáo của chính mình + filter tháng + phân trang — FR-021, FR-022, UC-09, UC-10.
- Đổi mật khẩu / hồ sơ cá nhân — FR-023, UC-11.
- Admin dashboard 12 chỉ số bắt buộc (Master Spec §16) — FR-024, AF-01, UC-12.
- Admin reports list + filter ngày/khoảng ngày/tháng/Sales/status + search, **server-side** — FR-025, FR-026, AF-03, UC-13.
- Admin report detail — FR-027, AF-04, UC-14.
- Admin monthly analytics — FR-028, AF-05, UC-15.
- Admin sales performance table — FR-029, AF-06, UC-16.
- Admin sales management: tạo / sửa / bật-tắt `is_active` — FR-030…FR-032, AF-07, UC-17…UC-19.
- Supabase RLS deny-by-default trên mọi bảng — NFR-004, BR-003.
- Mobile-first, sẵn sàng deploy Vercel — NFR-001, NFR-009.

### 2.2 IN SCOPE — SHOULD HAVE (làm nếu còn thời gian, không chặn MVP)

- FR-020 Web Share API với fallback tải file — UC-08.
- FR-033 Cảnh báo Sales chưa báo cáo — AF-02, UC-20.
- FR-034 Export CSV danh sách đang filter — AF-09, UC-21.
- FR-035 Draft cục bộ (localStorage) — UC-04, UC-06.
- FR-036 PWA manifest + Add to Home Screen — DEC-024.
- FR-037 Biểu đồ trend theo ngày trong tháng — AF-08, UC-15.

### 2.3 OUT OF SCOPE (v1) — không tự thêm vào MVP

Theo Master Spec §39 LATER, **tuyệt đối không tự triển khai** trong v1:

| Hạng mục bị loại | Ghi chú |
|---|---|
| CRM lớn (pipeline, lead, opportunity) | Ngoài phạm vi Daily Sales Performance Reporting |
| Warehouse / inventory (quản lý kho) | Không có bảng tồn kho, không trừ kho |
| POS (bán hàng tại điểm) | Không có giao dịch, không có thanh toán |
| Accounting (kế toán) | `target_revenue` / `actual_revenue` là số liệu báo cáo, **không** là bút toán |
| Delivery management (giao hàng) | Không theo dõi vận đơn |
| Product catalog phức tạp | Không có SKU / model xe — xem OQ-10 |
| GPS tracking | Không định vị Sales; "tuyến" là text do Sales tự nhập |
| Dealer CRM (quản lý đại lý) | Không có bảng `dealers`; "điểm viếng thăm" chỉ là **số đếm** — xem OQ-01 |

**Các hạng mục khác cũng nằm ngoài v1** (đã có quyết định hoặc đang chờ OQ):

| Hạng mục | Lý do / tham chiếu |
|---|---|
| Đơn hàng, danh mục sản phẩm | Brief §2 + OQ-10 (đề xuất: không) |
| Tích hợp API Zalo | Zalo chỉ là kênh nhận file PNG, không tích hợp lập trình (§3 Actors) |
| Lưu ảnh lên Supabase Storage | DEC-021 — stream trực tiếp, không lưu |
| Service worker / offline sync | DEC-024 — v1 chỉ manifest + Add to Home Screen |
| Dark mode toàn app | DEC-016 — chỉ thẻ share 9:16 là dark cố định |
| Role thứ 3 (team leader / supervisor) | OQ-16 (đề xuất: không) |
| Team / khu vực / vùng cho Sales | OQ-15 (đề xuất: không) |
| Audit log thay đổi báo cáo | AF-12 — chỉ cần nếu OQ-04/OQ-05 cho phép sửa sau khi hoàn tất |
| Nhắc nhở tự động qua Zalo/email | AF-13 — cần cron + tích hợp ngoài, vượt Vercel Free (NFR-013) |
| Bảng danh mục tuyến (`routes`) | AF-14 — phụ thuộc OQ-07 |
| Ngày nghỉ / nghỉ phép | AF-15 — phụ thuộc OQ-08 |
| Admin giao KPI trước cho Sales | AF-11 — phụ thuộc OQ-09 |
| Ranking / leaderboard | AF-10 — SHOULD, có rủi ro văn hoá đội |
| Xoá báo cáo (hard/soft delete, kể cả `deleted_at`) | BR-013 APPROVED — OQ-13 trả lời "Không" |
| i18n / đa ngôn ngữ | Ứng dụng nội bộ, chỉ tiếng Việt |

### 2.4 Ranh giới scope cần nhớ khi implement

- BikeForce **không** là nguồn sự thật về doanh thu của công ty. Số liệu do Sales tự khai; hệ thống không đối soát với ERP/kế toán. Định nghĩa "doanh thu" đang chờ OQ-14 (đề xuất: giá trị đơn hàng chốt trong ngày).
- BikeForce **không** đo thời gian làm việc, không chấm công, không định vị. "Chưa báo cáo" chỉ nghĩa là *không có row `daily_reports` cho ngày đó*, không kết luận Sales nghỉ hay không đi thị trường (OQ-08 → ISSUE-006).

---

## 3. ACTORS

| Actor | Loại | Mô tả |
|---|---|---|
| Sales | Primary human | NV kinh doanh xe đạp, dùng điện thoại ngoài thị trường. Tạo/hoàn thành báo cáo của chính mình, xem lịch sử của chính mình, xuất ảnh. |
| Admin | Primary human | Quản lý kinh doanh. Theo dõi toàn đội, quản lý tài khoản Sales. Không tạo báo cáo thay Sales (đề xuất — xem OQ-05). |
| Supabase Auth | External system | Identity provider: session, JWT, password. |
| Supabase Postgres + RLS | External system | Lưu trữ và là **biên giới bảo mật thật sự**. |
| Vercel | External system | Host Next.js, chạy Server Actions + Route Handlers. |
| Zalo | External system | Kênh phân phối ảnh báo cáo (nhận file PNG, không tích hợp API). |

Không có role Manager/Supervisor trong v1 (OQ-16). Không có self-registration (BR-012, FR-006).

**Đặc điểm ngữ cảnh sử dụng cần thiết kế theo (ảnh hưởng NFR-001, NFR-008, NFR-009):** Sales thao tác **một tay, ngoài trời, mạng 4G không ổn định, có thể trong Zalo in-app webview**. Admin thao tác chủ yếu trên desktop nhưng phải dùng được trên điện thoại.

---

## 4. ROLES

Chỉ có **2** role trong v1 (Master Spec §5), lưu ở `profiles.role` kiểu enum `public.user_role`:

| Role | Enum value | Ai tạo | Ghi chú |
|---|---|---|---|
| Admin | `ADMIN` | Admin đầu tiên tạo thủ công một lần bằng Supabase Dashboard + SQL (runbook, không code UI) | Không giới hạn số Admin, nhưng v1 không có UI đổi role |
| Sales | `SALES` | Admin tạo qua UC-17 | Mặc định `role = 'SALES'`, `is_active = true` |

### 4.1 Ma trận quyền ở mức nghiệp vụ

Ma trận kỹ thuật đầy đủ (policy, middleware, layout) nằm ở `docs/06-auth-permissions.md`. Ở mức nghiệp vụ:

| Năng lực | Admin | Sales | Ràng buộc |
|---|---|---|---|
| Xem báo cáo của chính mình | Có | Có | BR-003 |
| Xem báo cáo của người khác | Có (toàn bộ) | **Không** | BR-003, NFR-004 |
| Tạo báo cáo đầu ngày | **Không** | Có | BR-020 — APPROVED, OQ-05 |
| Hoàn thành báo cáo cuối ngày | **Không** | Có | BR-020 — APPROVED, OQ-05 |
| Sửa nội dung số liệu báo cáo của Sales | **Không** | Chỉ của mình, chỉ khi `MORNING_SUBMITTED`; khoá vĩnh viễn khi `COMPLETED` | BR-019/BR-020 — APPROVED, OQ-04/OQ-05 |
| Xoá báo cáo | **Không** | **Không** | BR-013 — APPROVED, OQ-13 |
| Xuất ảnh 9:16 | Có (báo cáo bất kỳ đã persist) | Có (báo cáo của mình đã persist — sáng: thẻ CAM KẾT, chiều: thẻ KẾT QUẢ) | BR-002 *(nới bởi DEC-058)*, BR-022 |
| Tạo / sửa hồ sơ Sales | Có | **Không** | FR-030, FR-031 |
| Bật / tắt `is_active` | Có | **Không** | FR-032, BR-009 |
| Đổi mật khẩu của chính mình | Có | Có | FR-023 |
| Đổi `role` / `email` / `id` của chính mình | **Không** | **Không** | Trigger `guard_profile_self_update()` chặn |

### 4.2 Nguyên tắc enforce (Master Spec §5)

Role phải được enforce ở **4 tầng**, và **ẩn nút/menu ở frontend không phải là security**:

1. **UI** — chỉ để UX (không hiển thị thứ người dùng không dùng được).
2. **Route** — `middleware.ts` refresh session + chặn theo role.
3. **Server** — mỗi Server Action / Route Handler tự kiểm tra auth + role + Zod (NFR-006).
4. **Supabase RLS** — biên giới bảo mật thật sự (DEC-004, NFR-004).

---

## 5. USE CASES

| ID | Use case | Actor | Ràng buộc chính |
|---|---|---|---|
| UC-01 | Đăng nhập | Sales, Admin | FR-001, FR-005, BR-009 |
| UC-02 | Đăng xuất | Sales, Admin | FR-003 |
| UC-03 | Xem dashboard hôm nay | Sales | FR-007; ngày theo BR-005 |
| UC-04 | Tạo báo cáo đầu ngày | Sales | FR-008…FR-011; BR-001, BR-005, BR-006, BR-016, BR-021 |
| ~~UC-05~~ | ~~Sửa báo cáo đầu ngày~~ — **GỠ KHỎI v1 ở PHASE 14 (DEC-055)**. Cam kết sáng khoá ngay khi gửi | — | ~~FR-012~~ |
| UC-06 | Hoàn thành báo cáo cuối ngày | Sales | FR-013…FR-015; BR-007, BR-008 |
| UC-07 | Xem đối chiếu cam kết / thực đạt | Sales, Admin | FR-016; BR-004, BR-011, BR-014, BR-015, BR-023 |
| UC-08 | Xuất ảnh báo cáo 9:16 | Sales | FR-017…FR-020; **BR-002**, BR-022 |
| UC-09 | Xem lịch sử báo cáo của chính mình | Sales | FR-021; BR-003; NFR-002 |
| UC-10 | Xem chi tiết một báo cáo của chính mình | Sales | FR-022; BR-003 |
| UC-11 | Đổi mật khẩu / xem hồ sơ cá nhân | Sales, Admin | FR-023; trigger `guard_profile_self_update()` |
| UC-12 | Xem dashboard tổng quan toàn đội (hôm nay) | Admin | FR-024; AF-01 |
| UC-13 | Xem danh sách toàn bộ báo cáo + filter/search | Admin | FR-025, FR-026; AF-03; NFR-002 |
| UC-14 | Xem chi tiết báo cáo của một Sales bất kỳ | Admin | FR-027; AF-04 |
| UC-15 | Xem analytics theo tháng | Admin | FR-028, FR-037; AF-05, AF-08 |
| UC-16 | Xem bảng hiệu suất theo từng Sales | Admin | FR-029; AF-06; BR-024 (APPROVED, OQ-17) |
| UC-17 | Tạo tài khoản Sales | Admin | FR-030; BR-012, BR-025; service role server-side |
| UC-18 | Sửa hồ sơ Sales | Admin | FR-031; BR-025 |
| UC-19 | Kích hoạt / vô hiệu hoá tài khoản Sales | Admin | FR-032; BR-009 |
| UC-20 | Xem cảnh báo Sales chưa báo cáo | Admin | FR-033; AF-02 |
| UC-21 | Export CSV danh sách báo cáo | Admin (SHOULD HAVE) | FR-034; AF-09 |

### 5.1 Vòng đời trạng thái báo cáo (BR-008)

```mermaid
stateDiagram-v2
    [*] --> NO_REPORT
    NO_REPORT --> MORNING_SUBMITTED : UC-04 insert thành công
    MORNING_SUBMITTED --> COMPLETED : UC-06 update thành công
    COMPLETED --> [*] : khoá theo BR-019 phương án mặc định
```

⚠ **PHASE 14 (DEC-055)** — vòng lặp `MORNING_SUBMITTED --> MORNING_SUBMITTED` (UC-05 sửa cam kết) đã bị **xoá khỏi máy trạng thái**: sau khi gửi cam kết sáng, đường đi duy nhất còn lại là tiến tới `COMPLETED`.

`NO_REPORT` **không** là giá trị enum trong database — nó là trạng thái "chưa có row cho `(sales_id, report_date)`". Enum `public.report_status` chỉ có đúng 2 giá trị `MORNING_SUBMITTED` và `COMPLETED` (DEC-020). Không có `DRAFT`, không có `LOCKED`.

Sơ đồ sequence đầy đủ (bao gồm failure flow) nằm ở `docs/03-workflow.md`.

---

## 6. FUNCTIONAL REQUIREMENTS

Priority: **M** = MUST (MVP), **S** = SHOULD, **L** = LATER.

| ID | Requirement | Pri | UC |
|---|---|---|---|
| FR-001 | Đăng nhập bằng email + mật khẩu qua Supabase Auth | M | UC-01 |
| FR-002 | Duy trì session qua reload/tab, tự refresh token trong middleware | M | UC-01 |
| FR-003 | Đăng xuất, xoá session cookie | M | UC-02 |
| FR-004 | Chặn truy cập route theo role ở middleware + layout server-side | M | — |
| FR-005 | Tài khoản `is_active = false` không đăng nhập/không truy cập được; hiển thị thông báo rõ | M | UC-01 |
| FR-006 | Không có self-registration; chỉ Admin tạo tài khoản | M | UC-17 |
| FR-007 | Dashboard Sales hiển thị tên, ngày VN, trạng thái báo cáo hôm nay và đúng 1 CTA chính theo trạng thái | M | UC-03 |
| FR-008 | Tạo báo cáo đầu ngày: tuyến, mục tiêu viếng thăm, mục tiêu doanh số, mục tiêu doanh thu, SL khách hàng dự kiến | M | UC-04 |
| FR-009 | Họ tên tự lấy từ profile, không cho nhập lại | M | UC-04 |
| FR-010 | `report_date` mặc định = ngày hiện tại theo `Asia/Ho_Chi_Minh` | M | UC-04 |
| FR-011 | Chặn tạo trùng báo cáo cùng ngày ở cả client, server và database | M | UC-04 |
| ~~FR-012~~ | ~~Sửa báo cáo đầu ngày khi status = `MORNING_SUBMITTED`~~ — **GỠ KHỎI v1 ở PHASE 14 (DEC-055)** theo yêu cầu trực tiếp của người dùng. Không còn nút, không còn Server Action, và route `/sales/today/morning` từ chối mở khi hôm nay đã có báo cáo | — | — |
| FR-013 | Form cuối ngày hiển thị lại cam kết sáng để đối chiếu trực tiếp | M | UC-06 |
| FR-014 | Nhập thực đạt: đã viếng thăm, doanh số, doanh thu, SL khách hàng, ghi chú (optional) | M | UC-06 |
| FR-015 | Lưu thành công → status `COMPLETED`, ghi `evening_submitted_at` | M | UC-06 |
| FR-016 | Tính % hoàn thành cho 4 chỉ tiêu, cho phép >100%, không NaN/Infinity | M | UC-07 |
| FR-017 | Nút "Xuất ảnh" chỉ enable khi báo cáo đã persist với status `COMPLETED` | M | UC-08 |
| FR-018 | Sinh PNG 1080×1920 từ component riêng, không screenshot cả trang | M | UC-08 |
| FR-019 | Tên file ngắn: `Bao_Cao_Ngay_<YYYY-MM-DD>.png` cho bản sáng, `Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png` cho bản cuối ngày | M | UC-08 |
| FR-020 | Chia sẻ trực tiếp qua Web Share API khi có, fallback tải file | S | UC-08 |
| FR-021 | Lịch sử báo cáo của chính mình, filter theo tháng, phân trang | M | UC-09 |
| FR-022 | Trang chi tiết báo cáo của chính mình | M | UC-10 |
| FR-023 | Đổi mật khẩu | M | UC-11 |
| FR-024 | Admin dashboard: 12 chỉ số bắt buộc theo Master Spec §16 | M | UC-12 |
| FR-025 | Admin xem danh sách báo cáo với filter ngày / khoảng ngày / tháng / Sales / status + search tên | M | UC-13 |
| FR-026 | Filter và phân trang thực hiện server-side | M | UC-13 |
| FR-027 | Admin xem chi tiết báo cáo bất kỳ | M | UC-14 |
| FR-028 | Admin analytics theo tháng: tổng target vs actual cho 4 chỉ tiêu + % | M | UC-15 |
| FR-029 | Bảng hiệu suất theo Sales: tổng doanh số, doanh thu, viếng thăm, achievement TB, số ngày đạt KPI | M | UC-16 |
| FR-030 | Admin tạo tài khoản Sales (email, mật khẩu tạm, họ tên, phone, mã NV) | M | UC-17 |
| FR-031 | Admin sửa hồ sơ Sales | M | UC-18 |
| FR-032 | Admin bật/tắt `is_active` | M | UC-19 |
| FR-033 | Cảnh báo: Sales chưa báo cáo sáng / đã sáng chưa hoàn tất cuối ngày | S | UC-20 |
| FR-034 | Export CSV danh sách báo cáo đang filter | S | UC-21 |
| FR-035 | Draft cục bộ (localStorage) khôi phục khi mất mạng/đóng tab | S | UC-04, UC-06 |
| FR-036 | PWA manifest + Add to Home Screen | S | — |
| FR-037 | Biểu đồ trend theo ngày trong tháng | S | UC-15 — ✅ **ĐÃ LÀM 2026-08-10** bằng SVG viết tay, không thêm dependency (**DEC-044**) |

---

## 7. NON-FUNCTIONAL REQUIREMENTS

| ID | Loại | Yêu cầu | Cách đo |
|---|---|---|---|
| NFR-001 | Performance | LCP < 2.5s trên 4G, mobile mid-range | Lighthouse mobile ≥ 90 |
| NFR-002 | Performance | Mọi truy vấn list phải dùng index và phân trang; không `select *` toàn bảng | `EXPLAIN ANALYZE` trong test |
| NFR-003 | Performance | Thư viện sinh ảnh không nằm trong initial bundle | bundle analyzer |
| NFR-004 | Security | RLS bật trên mọi bảng public; deny-by-default | RLS test suite |
| NFR-005 | Security | Service role key chỉ server-side, không có trong client bundle | grep bundle trong CI |
| NFR-006 | Security | Mọi Server Action tự kiểm tra auth + role + validate Zod | code review + test |
| NFR-007 | Accessibility | WCAG 2.2 AA toàn bộ; text ≥ 4.5:1, UI component ≥ 3:1 | axe + bảng contrast đã đo |
| NFR-008 | Usability | Hoàn tất báo cáo sáng ≤ 60 giây, **≤ 8 lần chạm** *(sửa từ “≤ 6” ngày 2026-08-10 — **DEC-043**, trả lời OQ-18)* | usability walkthrough — **ĐO THẬT: 7 chạm / 1,8 giây ⇒ ĐẠT** |
| NFR-009 | Compatibility | Chrome/Safari mobile 2 phiên bản gần nhất + **Zalo in-app browser** | manual matrix |
| NFR-010 | Reliability | Save thất bại không mất dữ liệu form; có retry | E2E offline test |
| NFR-011 | Correctness | Ngày nghiệp vụ luôn theo `Asia/Ho_Chi_Minh`, kể cả 23:00–01:00 | unit test biên |
| NFR-012 | Maintainability | TypeScript strict, `any` bị cấm bởi lint; logic KPI chỉ tồn tại 1 nơi | tsc + eslint |
| NFR-013 | Cost | Chạy được trong hạn mức Vercel Free + Supabase Free | không cron/queue/storage |
| NFR-014 | Observability | Lỗi Server Action ghi log server, client chỉ nhận message an toàn | code review |
| NFR-015 | Scale | Thiết kế đúng cho 50 Sales × 365 ngày ≈ 18k rows/năm | index plan |

> Tất cả cột "Cách đo" ở trên là **kế hoạch đo**, chưa được thực hiện. Không có kết quả Lighthouse / axe / EXPLAIN nào tồn tại ở thời điểm này.

---

## 8. BUSINESS RULES

Danh sách canonical. **Không đổi số, không tái đánh số.** Tính đến `2026-08-07`, **toàn bộ 25 business rule đều ở trạng thái `APPROVED`** — sáu rule trước đây `PROPOSED` (BR-013, BR-015, BR-019, BR-020, BR-021, BR-024) đã được chốt sau khi người dùng trả lời đủ 17 OPEN QUESTION. Theo Master Spec §71, **không được tự ý thay đổi** bất kỳ rule nào; muốn đổi phải tạo `DEC` mới và hỏi lại người dùng.

| ID | Rule | Enforced at | Status |
|---|---|---|---|
| BR-001 | Mỗi Sales có tối đa **một** báo cáo cho một ngày nghiệp vụ | DB `UNIQUE(sales_id, report_date)` + server + UI | APPROVED (Spec §11) |
| BR-002 | Chỉ được xuất ảnh từ một báo cáo **đã persist**; `status` quyết định **biến thể** ảnh (`MORNING_SUBMITTED` → thẻ CAM KẾT · `COMPLETED` → thẻ KẾT QUẢ). Điều kiện **không bao giờ** suy ra từ trạng thái form phía client | server (route handler đọc `status` từ DB) + UI | APPROVED — **NỚI ở PHASE 14, DEC-058** (trước đó: bắt buộc `COMPLETED`) |
| BR-003 | Sales không đọc được báo cáo của Sales khác | RLS + server | APPROVED (Spec §24) |
| BR-004 | Achievement được phép > 100%, **không clamp** | `lib/kpi` | APPROVED (Spec §9) |
| BR-005 | `report_date` là ngày nghiệp vụ tại `Asia/Ho_Chi_Minh`, không phải UTC | server + DB `vn_today()` | APPROVED (Spec §27) |
| BR-006 | ~~Doanh số~~ SL khách & điểm viếng thăm là **integer ≥ 0**; **doanh số VÀ doanh thu công nợ** là **bigint VND ≥ 0** | Zod + DB CHECK | **APPROVED — SỬA 2026-08-10 bởi DEC-050** (OQ-19a) |
| BR-007 | Không thể nhập báo cáo cuối ngày nếu chưa có báo cáo đầu ngày cùng ngày | server + DB CHECK trạng thái | APPROVED (suy ra từ Spec §8) |
| BR-008 | Vòng đời trạng thái: `(none) → MORNING_SUBMITTED → COMPLETED`. Không nhảy bước, không quay lui | server + DB trigger | APPROVED (Spec §10) |
| BR-009 | Tài khoản `is_active = false` không đăng nhập và không thao tác được | middleware + RLS | APPROVED (Spec §6) |
| BR-010 | Tiền lưu dạng số nguyên VND; **không** lưu chuỗi đã format | DB `bigint` | APPROVED (Spec §26) |
| BR-011 | Achievement **không được persist**, luôn tính runtime từ target/actual | architecture | APPROVED (Spec §23) |
| BR-012 | Chỉ Admin tạo tài khoản; không có self-registration | server + Supabase settings | APPROVED (Spec §6) — xác nhận lại ở OQ-06 |
| BR-013 | **Không xoá báo cáo** dưới bất kỳ hình thức nào (không hard delete, không soft delete, không cột `deleted_at`) | không cấp DELETE policy, không `GRANT DELETE` | **APPROVED** (OQ-13) |
| BR-014 | Công thức: `achievement = actual / target × 100`, làm tròn 1 chữ số thập phân khi hiển thị | `lib/kpi` | APPROVED (Spec §9) |
| BR-015 | Khi `target = 0`: `actual = 0` → **100%**; `actual > 0` → hiển thị **số vượt tuyệt đối** có dấu cộng và đơn vị (`+3 xe`, `+3.000.000 ₫`) kèm nhãn "Vượt kế hoạch", `percent = null`. **Không** `∞`/`NaN`. Khi tổng hợp của Admin, dòng này bị **loại khỏi mẫu số** | `lib/kpi` | **APPROVED** (OQ-11) |
| BR-016 | Không tạo/sửa báo cáo cho ngày trong tương lai | server + DB CHECK | APPROVED (technical safety) |
| BR-017 | Doanh thu có trần hợp lý 100.000.000.000 VND để chặn lỗi gõ phím | Zod + DB CHECK | APPROVED (technical) |
| BR-018 | Ghi chú cuối ngày là optional, tối đa 1000 ký tự | Zod + DB CHECK | APPROVED (technical) |
| BR-019 | Sales chỉ sửa được báo cáo của chính mình, và chỉ khi status = `MORNING_SUBMITTED`. Khi `COMPLETED` thì **khoá vĩnh viễn**, kể cả trong cùng ngày | RLS + server | **APPROVED** (OQ-04) |
| BR-020 | Admin **không** tạo/sửa nội dung số liệu báo cáo của Sales | không tồn tại UPDATE policy nào cho Admin trên `daily_reports` | **APPROVED** (OQ-05) |
| BR-021 | Báo cáo chỉ được tạo/sửa cho **đúng ngày hôm nay** theo giờ VN; không giới hạn giờ trong ngày; **không** nhập bù ngày cũ | server + RLS | **APPROVED** (OQ-12) |
| BR-022 | Admin cũng được xuất ảnh báo cáo của Sales (dùng lại đúng route) | route handler | APPROVED (technical, low risk) |
| BR-023 | Trạng thái hiển thị achievement: ≥100% "Vượt mục tiêu", 80–99.99% "Gần đạt", <80% "Chưa đạt", chưa có actual → "Chờ số liệu" | `lib/kpi` `getAchievementStatus()` | APPROVED (technical) |
| BR-024 | "Ngày đạt KPI" = ngày có **cả 4** chỉ tiêu ≥ 100% | `lib/kpi` | **APPROVED** (OQ-17) |
| BR-025 | Email của profile phải khớp email trong `auth.users`, unique toàn hệ thống | DB unique + trigger | APPROVED (technical) |
| **BR-026** | **Mục tiêu** điểm viếng thăm phải nằm trong **[5, 1000]**. Sàn 5 **không** áp cho `actual_visit_points` — đi được ít hơn cam kết là kết quả thật, không phải dữ liệu sai | `ck_target_visit_points` (migration `20260918090000`, `not valid`) + Zod `MIN_TARGET_VISIT_POINTS` | **APPROVED — SỬA 2026-09-18 bởi DEC-091** |
| **BR-027** | Admin nhập công tác phí nguyên VND cho từng nhân viên Sales theo từng tháng; một nhân viên chỉ có một giá trị trong một tháng, được phép sửa lại | `sales_monthly_travel_expenses` + `/admin/travel-expenses` | **APPROVED 2026-09-07** (DEC-073) |
| **BR-028** | Ảnh báo cáo Sales luôn có dòng cuối “Công tác phí tháng trước”, lấy khoản của chính Sales ở tháng liền trước tháng hiện tại theo giờ Việt Nam; chưa nhập thì hiện `—` | share-image + `sales_monthly_travel_expenses` | **APPROVED 2026-09-07** (DEC-074) |
| **BR-029** | Admin nhập lương nguyên VND cho từng nhân viên Sales theo từng tháng; một nhân viên chỉ có một giá trị trong một tháng, được phép sửa lại; Sales không được ghi dữ liệu lương | `sales_monthly_salaries` + `/admin/salaries` | **APPROVED 2026-09-10** (DEC-075, quyền đọc cập nhật bởi DEC-076) |
| **BR-030** | Tạm thời không hiển thị lương trên ảnh báo cáo ngày của Sales. Module Admin nhập lương và dòng lương trên ảnh tổng kết tháng vẫn giữ nguyên | daily share-image + `sales_monthly_salaries` | **SUSPENDED 2026-09-10** (DEC-080; thay DEC-076/078 cho ảnh ngày) |

### 8.1 Logic tập trung bắt buộc (Master Spec §9)

Công thức KPI, format tiền và ngày nghiệp vụ **chỉ tồn tại ở đúng một nơi** (NFR-012, BR-011). Không component nào được tự viết lại:

| Module (đề xuất, chưa triển khai) | Hàm | Trách nhiệm |
|---|---|---|
| `lib/kpi.ts` | `calculateAchievement(target: number, actual: number \| null, metric: KpiMetric): AchievementResult` | BR-004, BR-014, BR-015 |
| `lib/kpi.ts` | `formatMetricValue(value: number \| null, metric: KpiMetric): string` → `8` ⇒ `8 điểm`; `150000000` ⇒ `150.000.000 ₫` | BR-015, DEC-025 |
| `lib/kpi.ts` | `achievementLabel(result: AchievementResult): string` → `'Vượt mục tiêu'` / `'Vượt kế hoạch'` / `'Gần đạt'` / `'Chưa đạt'` / `'Chờ số liệu'` | BR-015, BR-023 |
| `lib/kpi.ts` | `isKpiAchievedDay(results: readonly AchievementResult[]): boolean` | BR-024 |
| `lib/kpi.ts` | `getAchievementStatus(pct: number \| null): 'EXCEEDED' \| 'NEAR' \| 'MISSED' \| 'PENDING'` | BR-023 |
| `lib/currency.ts` | `formatCurrencyVND(value: number): string` → `125000000` ⇒ `125.000.000 ₫` | BR-010 |
| `lib/currency.ts` | `parseCurrencyInput(raw: string): number \| null` | BR-006, BR-010 |
| `lib/date.ts` | `getVietnamToday(): string` → `YYYY-MM-DD` | BR-005, NFR-011 |
| `lib/date.ts` | `formatVietnamDate(date: string): string` → `Thứ Sáu, 07/08/2026` | Hiển thị |
| `lib/date.ts` | `getVietnamMonthRange(yyyyMM: string): { from: string; to: string }` | FR-021, FR-028 |

`AchievementResult = { percent: number | null; status: AchievementStatus; display: string; surplus: number | null }`.

`percent: null` mang đúng một nghĩa — **không tồn tại một con số phần trăm có ý nghĩa** — và xảy ra ở **cả hai** trường hợp: `target = 0 && actual > 0` (vượt kế hoạch) và **chưa có `actual`** (chờ số liệu). Hai trường hợp này phân biệt nhau bằng **`status`** (`EXCEEDED` vs `PENDING`), không bằng `percent`. `display` là chuỗi đã format sẵn (`'80,0%'` / `'125,0%'` / `'+3 xe'` / `'—'`); `surplus` là số vượt tuyệt đối THÔ, chỉ khác `null` ở đúng ca `target = 0 && actual > 0`.

> Câu chữ ở đoạn này trước đây nói `percent: null` "**chỉ**" xảy ra khi `target = 0 && actual > 0`, mâu thuẫn với bảng 4 dòng ở §"Hệ quả cho việc cài đặt `lib/kpi.ts`". Người dùng đã chốt cách đọc ngày `2026-08-07` — xem **DEC-038** và **ISSUE-008 (CLOSED)**. Bản chất **BR-015 không đổi**.

---

## 9. MORNING FLOW — Báo cáo đầu ngày

**Use cases:** UC-01 → UC-03 → UC-04. *(Không còn nhánh UC-05 — DEC-055.)*
**Tiền điều kiện:** Sales đã đăng nhập, `profiles.is_active = true`, `role = 'SALES'`, chưa có row `daily_reports` cho `(auth.uid(), vn_today())`.
**Hậu điều kiện thành công:** tồn tại đúng 1 row với `status = 'MORNING_SUBMITTED'`, `morning_submitted_at` đã ghi, mọi cột `actual_*` và `evening_submitted_at` là `NULL`.

### 9.1 Happy path

1. **Mở app.** `middleware.ts` refresh session cookie (FR-002). Nếu chưa đăng nhập → `/login`.
2. **Kiểm tra tài khoản.** Nếu `is_active = false` → chặn ngay, hiển thị thông báo rõ ràng, đăng xuất (FR-005, BR-009).
3. **Điều hướng theo role.** `/` redirect: `SALES` → `/sales/today`, `ADMIN` → `/admin` (FR-004).
4. **Server Component đọc báo cáo hôm nay.** Truy vấn `daily_reports` theo `sales_id = auth.uid()` và `report_date = vn_today()`, dùng index `uq_daily_reports_sales_date` (NFR-002).
5. **Render dashboard** (FR-007): họ tên từ `profiles.full_name` (FR-009), ngày hiển thị bằng `formatVietnamDate()` (BR-005), trạng thái báo cáo, và **đúng một CTA chính**:
   - chưa có row → `Tạo báo cáo đầu ngày` → `/sales/today/morning`;
   - `MORNING_SUBMITTED` → `Hoàn thành báo cáo cuối ngày` → `/sales/today/evening`;
   - `COMPLETED` → `Xem báo cáo hôm nay` + `Xuất ảnh`.
6. **Mở form đầu ngày** `/sales/today/morning`. Các field (FR-008):
   - Họ và tên — **readonly**, lấy từ profile, không cho nhập (FR-009);
   - Ngày báo cáo — **readonly**, `= getVietnamToday()` (FR-010, BR-005);
   - Tuyến ghé thăm (`planned_route`) — bắt buộc;
   - Mục đích chuyến đi (`visit_purpose`) — optional (OQ-01);
   - Mục tiêu điểm viếng thăm (`target_visit_points`) — bắt buộc (OQ-01);
   - Mục tiêu doanh số (`target_sales_quantity`) — bắt buộc, đơn vị **chiếc xe** (OQ-03);
   - Mục tiêu doanh thu (`target_revenue`) — bắt buộc, đơn vị **VND** (OQ-03);
   - Mục tiêu SL khách hàng (`target_customer_visits`) — bắt buộc.
7. **Validation phía client** chạy `on blur`, không chạy theo từng ký tự; lỗi hiện ngay dưới field với `role="alert"` (§13).
8. **Draft cục bộ.** Mỗi thay đổi ghi vào `localStorage` (FR-035); rời trang khi form dirty thì cảnh báo.
9. **Submit.** Nút chuyển `disabled` + spinner ngay lập tức để chặn double-submit (Master Spec §30).
10. **Server Action `saveMorningReport` (đề xuất, chưa triển khai)** thực hiện đúng thứ tự:
    1. lấy user từ session server-side;
    2. kiểm tra `role = 'SALES'` và `is_active = true` (NFR-006);
    3. `zod.safeParse` toàn bộ payload;
    4. **bỏ qua mọi `sales_id`, `report_date`, `status` do client gửi** — server tự gán `sales_id = auth.uid()`, `report_date = getVietnamToday()`, `status = 'MORNING_SUBMITTED'`;
    5. `insert` qua Supabase server client (chịu RLS).
11. **Database chốt chặn cuối:** RLS `reports_insert_own_today` (`sales_id = auth.uid()`, `is_active_sales()`, `report_date = vn_today()`, `status = 'MORNING_SUBMITTED'`), `UNIQUE(sales_id, report_date)` (BR-001), `ck_report_not_future` (BR-016), các CHECK biên giá trị (BR-006, BR-017).
12. **Thành công.** `revalidatePath('/sales/today')`, toast "Đã lưu báo cáo đầu ngày", xoá draft localStorage, quay về dashboard với CTA đổi thành `Hoàn thành báo cáo cuối ngày`.

### 9.2 Failure branches

| # | Tình huống | Hành vi mong đợi |
|---|---|---|
| MF-F1 | Client validation fail | Không gọi server. Hiện error summary + autofocus field lỗi đầu tiên. Giữ nguyên dữ liệu đã nhập. |
| MF-F2 | Zod server fail (client bị sửa / bypass) | Trả về field errors, HTTP không rò chi tiết nội bộ, log server (NFR-014). Form giữ nguyên. |
| MF-F3 | Trùng báo cáo — vi phạm `uq_daily_reports_sales_date` (Postgres `23505`) | Thông báo "Bạn đã có báo cáo cho hôm nay" + link tới báo cáo đó. **Không** tạo row thứ hai (BR-001, FR-011). |
| MF-F4 | RLS từ chối insert (sai `sales_id`, `report_date ≠ vn_today()`, tài khoản inactive) | Message an toàn "Không thể lưu báo cáo", chi tiết chỉ ở log server. Không tiết lộ chính sách. |
| MF-F5 | Mất mạng / timeout | Giữ nguyên toàn bộ form + draft, hiện nút "Thử lại". **Không reset form** (NFR-010, Master Spec §12). |
| MF-F6 | Session hết hạn khi submit | Redirect `/login`; draft localStorage được giữ; sau khi đăng nhập lại quay về đúng form và khôi phục draft (FR-035). |
| MF-F7 | Tài khoản bị deactivate giữa phiên | Server Action từ chối, đăng xuất, hiển thị lý do (BR-009, FR-005). |
| MF-F8 | Sales cố tạo báo cáo cho ngày khác hôm nay | Bị chặn ở server + RLS + CHECK. Đây là **phương án mặc định của BR-021, đang chờ OQ-12**. |

### 9.3 ~~Sửa báo cáo đầu ngày (UC-05)~~ — ĐÃ GỠ KHỎI v1 (PHASE 14, DEC-055)

Cam kết sáng **khoá ngay khi gửi**. Không còn nút "Sửa cam kết sáng", không còn Server Action `updateMorningReport`, và `/sales/today/morning` `redirect()` về `/sales/today` khi hôm nay đã có báo cáo.

⚠ **Policy `reports_update_own_open` KHÔNG bị gỡ** — nó vẫn là đường ghi hợp lệ duy nhất của báo cáo cuối ngày (UC-06). Xem DEC-055.

**Thay vào chỗ đó là gì:** nút **"Lưu hình báo cáo đầu ngày"** (DEC-058) — Sales gửi Zalo tấm ảnh cam kết ngay đầu ca.

---

## 10. EVENING FLOW — Báo cáo cuối ngày

**Use cases:** UC-03 → UC-06 → UC-07 (→ UC-08).
**Tiền điều kiện:** tồn tại row `daily_reports` của chính Sales cho `vn_today()` với `status = 'MORNING_SUBMITTED'` (BR-007).
**Hậu điều kiện thành công:** cùng row đó có `status = 'COMPLETED'`, đủ 4 cột `actual_*` không NULL, `evening_submitted_at` đã ghi (BR-008, `ck_completed_requires_actuals`).

### 10.1 Happy path

1. **Vào `/sales/today`.** CTA hiện `Hoàn thành báo cáo cuối ngày`.
2. **Server đọc lại báo cáo hôm nay** và kiểm tra `status = 'MORNING_SUBMITTED'`. Nếu chưa có báo cáo sáng → chặn, điều hướng về form sáng (BR-007).
3. **Mở `/sales/today/evening`.** Form **bắt buộc hiển thị lại cam kết sáng ngay cạnh ô nhập** để đối chiếu trực tiếp (FR-013) — đây là yêu cầu nghiệp vụ, không phải trang trí.
4. **Nhập thực đạt** (FR-014):
   - Tuyến thực tế đã đi (`actual_route`) — optional (OQ-02);
   - Đã viếng thăm (`actual_visit_points`) — bắt buộc (OQ-02);
   - Doanh số bán được (`actual_sales_quantity`) — bắt buộc;
   - Doanh thu thu được (`actual_revenue`) — bắt buộc, VND;
   - SL khách hàng đã ghé (`actual_customer_visits`) — bắt buộc;
   - Ghi chú cuối ngày (`evening_note`) — optional, ≤ 1000 ký tự (BR-018).
5. **Validation client** giống §9 bước 7; thêm ràng buộc biên theo BR-006/BR-017.
6. **Submit** → disable nút + spinner (chống double-submit).
7. **Server Action `completeEveningReport` (đề xuất, chưa triển khai):** auth → role/`is_active` → Zod → đọc lại row hiện tại → xác nhận `status = 'MORNING_SUBMITTED'` → `update` đặt các `actual_*`, `evening_note`, `evening_submitted_at = now()`, `status = 'COMPLETED'`.
8. **Database chốt chặn:** policy `reports_update_own_open` (`USING status = 'MORNING_SUBMITTED'`), trigger `guard_report_transition()` chặn `COMPLETED → MORNING_SUBMITTED` và chặn đổi `sales_id`/`report_date`, CHECK `ck_completed_requires_actuals`.
9. **Thành công.** Server trả về row đã persist. UI hiện bảng đối chiếu (UC-07) tính bằng `calculateAchievement()` cho 4 chỉ tiêu (FR-016) và **lúc này mới enable nút Xuất ảnh** (§11).
10. **Xuất ảnh (UC-08).** Client gọi `GET /api/reports/[id]/share-image`; nhận blob PNG 1080×1920; nếu `navigator.canShare({ files })` khả dụng thì mở share sheet (Zalo nằm trong đó), ngược lại tạo `<a download>` với tên file ngắn theo FR-019: `Bao_Cao_Ngay_<YYYY-MM-DD>.png` hoặc `Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png` (FR-020, DEC-011).

### 10.2 Failure branches

| # | Tình huống | Hành vi mong đợi |
|---|---|---|
| EF-F1 | Chưa có báo cáo sáng nhưng vào thẳng `/sales/today/evening` | Chặn ở server, điều hướng sang form sáng kèm giải thích (BR-007). |
| EF-F2 | Báo cáo đã `COMPLETED` rồi, submit lại | `USING` của `reports_update_own_open` không còn khớp → 0 rows affected. UI hiện "Báo cáo hôm nay đã hoàn tất" và chuyển sang chế độ xem (BR-008, BR-019). |
| EF-F3 | Zod fail (số âm, NaN, Infinity, vượt trần) | Trả field errors, giữ form (Master Spec §25, BR-006, BR-017). |
| EF-F4 | Vi phạm `ck_completed_requires_actuals` (thiếu 1 trong 4 actual) | Update bị DB từ chối; UI báo thiếu trường bắt buộc. Đây là lưới an toàn cuối, lỗi này lẽ ra đã bị Zod chặn trước. |
| EF-F5 | Mất mạng giữa chừng | Giữ form + draft, nút "Thử lại". **Không** enable Xuất ảnh (BR-002). |
| EF-F6 | Save thành công nhưng sinh ảnh lỗi | Dữ liệu **vẫn đã lưu**. UI báo "Đã lưu báo cáo — tạo ảnh thất bại", cho thử lại xuất ảnh độc lập. Không rollback báo cáo. |
| EF-F7 | Session hết hạn khi submit | Như MF-F6. Draft giữ nguyên. |
| EF-F8 | Tài khoản bị deactivate giữa phiên | Từ chối, đăng xuất (BR-009). |
| EF-F9 | Đổi ngày (qua nửa đêm VN) trong lúc form đang mở | Xem edge case #2 và #3 ở §14. |

---

## 11. SAVE / EXPORT RULE — BR-002 (quy tắc bắt buộc)

### 11.1 Phát biểu dạng máy trạng thái

> **Trạng thái `enabled` của nút "Xuất ảnh báo cáo" là một hàm thuần của trạng thái ĐÃ ĐƯỢC PERSIST do server trả về, và chỉ của nó.**
> Cụ thể **sau khi DEC-058 nới BR-002**: `exportVariant = persistedReport === null ? null : (persistedReport.status === 'COMPLETED' ? 'EVENING' : 'MORNING')`, trong đó `persistedReport` là bản ghi đọc từ database — hoặc do Server Component fetch, hoặc do Server Action trả về sau khi ghi thành công. *(Bản cũ là một boolean `exportEnabled` yêu cầu `status === 'COMPLETED'`; nó không diễn tả nổi "xuất được, nhưng là tấm nào".)*
> Nút **không bao giờ** được suy ra từ trạng thái form phía client: không từ `form.isValid`, không từ "đã điền đủ 4 ô", không từ `isDirty === false`, không từ cờ lạc quan (optimistic) đặt trước khi server xác nhận.

```ts
// Đề xuất, chưa triển khai. Nguồn duy nhất quyết định enable.
const exportEnabled =
  persistedReport !== null &&
  persistedReport.status === 'COMPLETED' &&
  persistedReport.evening_submitted_at !== null;

// SAI — tuyệt đối không dùng bất kỳ dạng nào dưới đây:
// const exportEnabled = form.formState.isValid;
// const exportEnabled = allFourActualsFilled(formValues);
// const exportEnabled = optimisticallySaved;
```

### 11.2 Chuỗi bắt buộc (Master Spec §12)

1. Sales nhập báo cáo cuối ngày.
2. Nhấn `Lưu báo cáo`.
3. Validate (client → server Zod).
4. Persist lên Supabase.
5. Supabase trả success **và trả về row đã ghi**.
6. UI hiển thị đã lưu thành công.
7. **Lúc này** `Xuất ảnh báo cáo` mới chuyển sang enabled.

Nếu save thất bại ở bất kỳ bước nào: **không cho export**, giữ nguyên form data, hiển thị lỗi rõ ràng, **không reset form**.

### 11.3 Enforcement 2 tầng (UI không phải security)

Việc disable nút chỉ là UX. Chốt chặn thật nằm ở **route handler** — kể cả khi người dùng gọi thẳng URL:

```mermaid
flowchart TD
    A["Client gọi GET /api/reports/[id]/share-image"] --> B{"Session cookie hợp lệ?"}
    B -->|"Không"| E1["Từ chối - redirect /login"]
    B -->|"Có"| C{"RLS cho phép đọc report này?"}
    C -->|"Không"| E2["403 hoặc 404 - không lộ sự tồn tại của report"]
    C -->|"Có"| D{"status = COMPLETED?"}
    D -->|"Không"| E3["Từ chối - báo cáo chưa hoàn tất, BR-002"]
    D -->|"Có"| F["Render ImageResponse 1080x1920 và trả PNG"]
```

- Quyền đọc do **RLS** quyết định (`reports_select_own_or_admin`), không do tham số URL — nhờ đó BR-003 và BR-022 được thoả cùng lúc: Sales chỉ lấy được ảnh của mình, Admin lấy được của bất kỳ ai.
- Response header: `Content-Disposition: attachment; filename="Bao_Cao_Cuoi_Ngay_2026-08-07.png"` và `Cache-Control: private, no-store`.
- Ảnh **không** lưu lên Supabase Storage (DEC-021) — stream trực tiếp, sinh lại mỗi lần gọi.

---

## 12. ADMIN FLOW

### 12.1 Nhịp làm việc hằng ngày của Admin

1. **Đăng nhập** (UC-01) → redirect `/admin`.
2. **Xem tổng quan hôm nay** (UC-12, AF-01, FR-024) — 12 chỉ số bắt buộc theo Master Spec §16:
   1. Tổng số Sales active
   2. Số Sales đã báo cáo sáng hôm nay
   3. Số Sales đã hoàn thành báo cáo cuối ngày
   4. Số Sales chưa báo cáo
   5. Tổng target sales quantity
   6. Tổng actual sales quantity
   7. % đạt doanh số
   8. Tổng target revenue
   9. Tổng actual revenue
   10. % đạt doanh thu
   11. Tổng target customer visits
   12. Tổng actual customer visits

   Mọi chỉ số dạng `%` đều tính runtime bằng `lib/kpi` (BR-011) và tuân BR-015 khi mẫu số bằng 0.
3. **Xem cảnh báo** (UC-20, AF-02, FR-033): nhóm "chưa báo cáo sáng" và nhóm "đã báo cáo sáng nhưng chưa hoàn tất cuối ngày". Hai truy vấn lọc trên `idx_daily_reports_date_status`. **Cảnh báo hiện tại không phân biệt người nghỉ phép** — xem OQ-08 / ISSUE-006.
4. **Đi sâu vào từng báo cáo** (UC-13 → UC-14, AF-03/AF-04, FR-025…FR-027): danh sách có filter ngày / khoảng ngày / tháng / Sales / status + search theo tên, **filter và phân trang chạy server-side** (FR-026, NFR-002). Mobile hiển thị dạng card, desktop dạng `<table>`.
5. **Xuất CSV** danh sách đang filter khi cần gửi cấp trên (UC-21, AF-09, FR-034 — SHOULD).

### 12.2 Nhịp cuối tháng

6. **Monthly analytics** (UC-15, AF-05, FR-028): chọn tháng → tổng target vs actual cho cả 4 chỉ tiêu + % đạt. Trend theo ngày (AF-08, FR-037) là SHOULD và **đã làm** — biểu đồ cột SVG viết tay, chỉ vẽ ngày **có** báo cáo hoàn tất (DEC-044).
7. **Sales performance table** (UC-16, AF-06, FR-029): theo từng Sales — tổng doanh số, tổng doanh thu, tổng viếng thăm, achievement trung bình, **số ngày đạt KPI**. Định nghĩa "ngày đạt KPI" hiện là BR-024 (cả 4 chỉ tiêu ≥ 100%) và **đang chờ OQ-17**.

### 12.3 Quản lý tài khoản Sales (AF-07)

**UC-17 — Tạo tài khoản Sales (FR-030):**

1. Admin vào `/admin/sales/new`.
2. Nhập: email, mật khẩu tạm, họ tên, phone (optional), mã nhân viên (optional).
3. Zod validate; kiểm tra trùng email / trùng `employee_code` trước khi gọi Auth.
4. Server Action dùng `lib/supabase/admin.ts` (service role key, `import 'server-only'`) gọi `auth.admin.createUser`, truyền `full_name` / `phone` / `employee_code` / `role` qua user metadata. **Service role tuyệt đối không dùng để đọc/ghi `daily_reports`** (DEC-005, NFR-005).
5. Trigger `handle_new_user()` tạo row `profiles` tương ứng (BR-025).
6. Admin bàn giao mật khẩu tạm cho Sales qua kênh nội bộ. Sales tự đổi mật khẩu ở UC-11. **Không có self-registration** (BR-012, FR-006) — signup phải được tắt ở cấu hình Supabase Auth.

**UC-18 — Sửa hồ sơ Sales (FR-031):** cập nhật `full_name`, `phone`, `employee_code` qua policy `profiles_update_admin`. Đổi email phải đi qua `auth.admin.updateUserById` để `profiles.email` và `auth.users.email` không lệch nhau (BR-025).

**UC-19 — Kích hoạt / vô hiệu hoá (FR-032):** đặt `is_active`. Khi `false`: tài khoản không đăng nhập được, mọi thao tác bị chặn ở middleware + RLS (BR-009). **Không xoá tài khoản, không xoá báo cáo cũ** — FK `daily_reports.sales_id → profiles(id)` dùng `ON DELETE RESTRICT` và v1 không cấp DELETE policy (BR-013, chờ OQ-13).

### 12.4 Bảng đề xuất tính năng Admin (format Master Spec §69)

| # | Feature | Business Value | Complexity | MVP | Reason |
|---|---|---|---|---|---|
| AF-01 | Today Overview (12 chỉ số Spec §16) | Biết ngay tình hình toàn đội trong ngày | Low | **Yes** | Bắt buộc theo Master Spec §16 |
| AF-02 | Missing Report Alerts (chưa sáng / chưa cuối ngày) | Đốc thúc đúng người, đúng lúc — giá trị vận hành cao nhất | Low | **Yes** | Chỉ là 2 truy vấn lọc trên dữ liệu đã có; Spec §21 |
| AF-03 | Reports list + filter ngày/khoảng/tháng/Sales/status + search | Điều tra và đối soát | Medium | **Yes** | Spec §17; cần server-side filter + pagination |
| AF-04 | Report detail (đối chiếu đầy đủ) | Xem xét từng ngày của từng người | Low | **Yes** | Spec §17 |
| AF-05 | Monthly Analytics (target vs actual 4 chỉ tiêu) | Đánh giá tháng | Low | **Yes** | Spec §18 |
| AF-06 | Sales Performance table (tổng + achievement TB + ngày đạt KPI) | So sánh năng lực đội | Medium | **Yes** | Spec §19; tính bằng aggregate SQL |
| AF-07 | Sales Management (list/create/edit/activate) | Vận hành tài khoản không cần vào Supabase | Medium | **Yes** | Spec §20; cần service role server-side |
| AF-08 | Trend chart theo ngày trong tháng | Nhìn xu hướng, phát hiện tuần yếu | Medium | No (SHOULD) | Cần thư viện chart; giá trị thật nhưng không chặn MVP |
| AF-09 | Export CSV danh sách đang filter | Gửi báo cáo lên cấp trên | Low | No (SHOULD) | CSV thuần không cần dependency; Excel thì cần → roadmap |
| AF-10 | Ranking / leaderboard Sales | Tạo động lực | Low | No (SHOULD) | Chỉ là sort của AF-06; rủi ro tác dụng phụ về văn hoá đội → cần Admin bật/tắt |
| AF-11 | Admin đặt KPI trước cho Sales | Chuyển từ tự cam kết sang giao chỉ tiêu | High | No | **Phụ thuộc OQ-09** — đổi cả schema và permission |
| AF-12 | Audit log thay đổi báo cáo | Truy vết khi có tranh chấp số liệu | Medium | No (LATER) | Chỉ cần khi OQ-04/OQ-05 cho phép sửa sau khi hoàn tất |
| AF-13 | Nhắc nhở qua Zalo/email tự động | Giảm việc đốc thúc thủ công | High | No (LATER) | Cần cron + tích hợp ngoài, vượt Vercel Free |
| AF-14 | Quản lý danh mục Tuyến (route master data) | Chuẩn hoá dữ liệu tuyến để thống kê | Medium | No | **Phụ thuộc OQ-07** |
| AF-15 | Quản lý ngày nghỉ / không đi thị trường | Không tính oan Sales nghỉ phép vào "chưa báo cáo" | Medium | No | **Phụ thuộc OQ-08** |

---

## 13. VALIDATION

### 13.1 Nguyên tắc (Master Spec §25)

- **Client validation** chỉ để UX: chạy `on blur` (không theo từng ký tự), lỗi hiển thị ngay dưới field, `role="alert"`, autofocus field lỗi đầu tiên, có error summary khi nhiều lỗi.
- **Server validation** là bắt buộc và độc lập: mọi Server Action tự `zod.safeParse` payload, **không tin bất cứ giá trị nào từ client** (NFR-006).
- **Database constraint** là lưới an toàn cuối cùng: CHECK, UNIQUE, FK, trigger. Một rule quan trọng phải xuất hiện ở **cả ba tầng** khi khả thi.
- Dùng **chung một Zod schema** giữa client và server (`lib/validation`) để không lệch định nghĩa (NFR-012).
- Tuyệt đối không cho lọt: số âm, `NaN`, `Infinity`, ngày không hợp lệ, doanh thu không hợp lệ, báo cáo trùng ngày.
- Các cột do server quản lý (`id`, `sales_id`, `report_date`, `status`, `*_submitted_at`, `created_at`, `updated_at`) **không nằm trong schema nhận từ client**; nếu client gửi lên thì bị bỏ qua (strip), không phải "ghi đè có kiểm tra".

### 13.2 Bảng validation — `public.daily_reports`

| Field | Type | Required | Min / Max | Client rule (Zod) | Server rule | DB constraint |
|---|---|---|---|---|---|---|
| `id` | uuid | — (server) | — | không có trong schema client | server không nhận từ client | PK, `default gen_random_uuid()` |
| `sales_id` | uuid | — (server) | — | không có trong schema client | gán `= auth.uid()` sau khi xác thực | `NOT NULL`, FK → `profiles(id)` `ON DELETE RESTRICT`; RLS `WITH CHECK sales_id = (select auth.uid())` |
| `report_date` | date | — (server) | ≤ hôm nay (VN) | hiển thị readonly, không submit | gán `= getVietnamToday()` | `NOT NULL`; `ck_report_not_future`; RLS INSERT `report_date = public.vn_today()`; `UNIQUE(sales_id, report_date)` |
| `status` | `report_status` | — (server) | enum 2 giá trị | không có trong schema client | server gán `MORNING_SUBMITTED` khi insert, `COMPLETED` khi hoàn tất | `NOT NULL DEFAULT 'MORNING_SUBMITTED'`; enum; trigger `guard_report_transition()` |
| `planned_route` | text | **Có** (sáng) | 1..300 sau `btrim` | `z.string().trim().min(1).max(300)` | parse lại cùng schema; `btrim` trước khi ghi | `NOT NULL`, CHECK length 1..300 |
| `visit_purpose` | text | Không | ≤ 300 | `z.string().trim().max(300).optional()`; chuỗi rỗng → `null` | chuỗi rỗng chuẩn hoá về `null` | `NULL` cho phép, CHECK length ≤ 300 |
| `target_visit_points` | integer | **Có** (sáng) | 0..1000 | `z.coerce.number().int().finite().min(0).max(1000)` | parse lại; từ chối `NaN`/`Infinity` | `NOT NULL`, CHECK 0..1000 |
| `target_sales_quantity` | integer | **Có** (sáng) | 0..10000 | `z.coerce.number().int().finite().min(0).max(10000)` | parse lại | `NOT NULL`, CHECK 0..10000 |
| `target_revenue` | bigint | **Có** (sáng) | 0..100000000000 | `z.coerce.number().int().finite().min(0).max(100_000_000_000)`; input đã qua `parseCurrencyInput()` | parse lại; lưu số nguyên VND, không lưu chuỗi format | `NOT NULL`, CHECK 0..100000000000 (BR-010, BR-017) |
| `target_customer_visits` | integer | **Có** (sáng) | 0..1000 | `z.coerce.number().int().finite().min(0).max(1000)` | parse lại | `NOT NULL`, CHECK 0..1000 |
| `morning_submitted_at` | timestamptz | — (server) | — | không có trong schema client | không nhận từ client | `NOT NULL DEFAULT now()` |
| `actual_route` | text | Không | ≤ 300 | `z.string().trim().max(300).optional()` | rỗng → `null` | `NULL` cho phép, CHECK length ≤ 300 |
| `actual_visit_points` | integer | **Có** (cuối ngày) | 0..1000 | `z.coerce.number().int().finite().min(0).max(1000)` | bắt buộc khi chuyển `COMPLETED` | `NULL` cho phép ở `MORNING_SUBMITTED`; CHECK 0..1000; bắt buộc bởi `ck_completed_requires_actuals` |
| `actual_sales_quantity` | integer | **Có** (cuối ngày) | 0..10000 | `z.coerce.number().int().finite().min(0).max(10000)` | như trên | như trên, CHECK 0..10000 |
| `actual_revenue` | bigint | **Có** (cuối ngày) | 0..100000000000 | `z.coerce.number().int().finite().min(0).max(100_000_000_000)` | như trên | như trên, CHECK 0..100000000000 |
| `actual_customer_visits` | integer | **Có** (cuối ngày) | 0..1000 | `z.coerce.number().int().finite().min(0).max(1000)` | như trên | như trên, CHECK 0..1000 |
| `evening_note` | text | Không | ≤ 1000 | `z.string().trim().max(1000).optional()`; đếm ký tự hiển thị realtime | rỗng → `null` | `NULL` cho phép, CHECK length ≤ 1000 (BR-018) |
| `evening_submitted_at` | timestamptz | — (server) | — | không có trong schema client | gán `now()` khi chuyển `COMPLETED` | `NULL` khi `MORNING_SUBMITTED` (`ck_morning_has_no_evening_ts`); bắt buộc khi `COMPLETED` |
| `created_at` | timestamptz | — (server) | — | — | — | `NOT NULL DEFAULT now()` |
| `updated_at` | timestamptz | — (server) | — | — | — | `NOT NULL DEFAULT now()`, trigger `set_updated_at()` |

### 13.3 Bảng validation — đăng nhập (UC-01) và hồ sơ (UC-11, UC-17, UC-18)

| Field | Type | Required | Min / Max | Client rule (Zod) | Server rule | DB constraint |
|---|---|---|---|---|---|---|
| `email` (login) | text | Có | ≤ 254 (RFC 5321) | `z.string().trim().toLowerCase().email()` | Supabase Auth xác thực; lỗi sai email/mật khẩu trả **cùng một message chung** để không dò được tài khoản | — (thuộc `auth.users`) |
| `password` (login) | text | Có | theo chính sách Supabase Auth | `z.string().min(<theo chính sách>)` | Supabase Auth | — |
| — kiểm tra `is_active` | boolean | — | — | — | sau khi Auth thành công, đọc `profiles.is_active`; `false` → đăng xuất + thông báo rõ (FR-005) | `profiles.is_active NOT NULL DEFAULT true` |
| `full_name` | text | Có | 1..100 sau `btrim` | `z.string().trim().min(1).max(100)` | parse lại; chỉ Admin sửa của người khác | `NOT NULL`, CHECK length 1..100 |
| `email` (profile) | citext | Có | ≤ 254 | `z.string().trim().toLowerCase().email()` | đổi email phải qua `auth.admin.updateUserById` để không lệch `auth.users` | `NOT NULL`, `UNIQUE`, trigger đồng bộ (BR-025) |
| `phone` | text | Không | 8..15 ký tự, chỉ `0-9`, `+`, khoảng trắng | `z.string().trim().regex(/^[0-9+ ]{8,15}$/).optional()` | rỗng → `null` | `NULL` cho phép, CHECK `~ '^[0-9+ ]{8,15}$'` khi không null |
| `employee_code` | text | Không | không rỗng khi có giá trị | `z.string().trim().min(1).optional()` | rỗng → `null`; bắt lỗi trùng (`23505`) và trả message rõ ràng | `NULL` cho phép, `UNIQUE` khi không null |
| `role` | `user_role` | — (server) | enum 2 giá trị | không có trong form self-service | chỉ Admin đặt lúc tạo tài khoản; v1 không có UI đổi role | `NOT NULL DEFAULT 'SALES'`; trigger `guard_profile_self_update()` chặn non-admin đổi |
| `is_active` | boolean | — (Admin) | — | toggle chỉ hiện với Admin | chỉ Admin, qua `profiles_update_admin` | `NOT NULL DEFAULT true`; trigger chặn non-admin đổi |
| `password` mới (UC-11) | text | Có | theo chính sách Supabase Auth | `z.string().min(<theo chính sách>)`; trường xác nhận phải khớp | gọi API đổi mật khẩu của Supabase Auth cho **chính user đang đăng nhập** | — |
| `password` tạm (UC-17) | text | Có | theo chính sách Supabase Auth | như trên | truyền vào `auth.admin.createUser`; không log, không hiển thị lại sau khi đóng dialog | — |

> **GIẢ ĐỊNH KỸ THUẬT — chưa có OQ tương ứng:** brief và Master Spec **không quy định chính sách độ mạnh mật khẩu**. Đề xuất tạm dùng chính sách mặc định của Supabase Auth và **chốt lại ở Phase 2 khi cấu hình Auth** (liên quan OQ-06 về cấu hình tài khoản), rồi ghi vào `docs/11-decisions.md`. Không tự đặt con số ở tài liệu này.
> Tương tự, **định dạng/độ dài `employee_code`** chưa được quy định — v1 chỉ ràng buộc "không rỗng và duy nhất"; nếu công ty có quy tắc mã NV thì bổ sung regex ở Phase 2.

### 13.4 Quy tắc nhập số và tiền

- Mọi ô số dùng `inputMode="numeric"` + `pattern="[0-9]*"` để gọi bàn phím số trên di động.
- Ô doanh thu: người dùng gõ số thuần; khi `blur` hiển thị dạng phân tách nghìn; **giá trị gửi lên server luôn là số nguyên** qua `parseCurrencyInput()` (BR-010).
- `parseCurrencyInput()` phải chấp nhận cả `125000000` và `125.000.000`, và trả `null` cho chuỗi rác — `null` bị Zod từ chối, không được ngầm hoá thành `0`.
- Hiển thị tiền luôn qua `formatCurrencyVND()` với `Intl.NumberFormat('vi-VN')` (Master Spec §26). Không tự nối chuỗi.

---

## 14. EDGE CASES

Danh sách hành vi mong đợi cho các tình huống biên. Đây là **đầu vào trực tiếp cho `docs/08-testing-strategy.md`**; chưa có test nào được viết hay chạy.

| # | Tình huống | Hành vi mong đợi |
|---|---|---|
| 1 | Sales lưu báo cáo lúc **23:59 giờ VN** và Sales khác lưu lúc **00:01 giờ VN** | Hai báo cáo thuộc **hai ngày nghiệp vụ khác nhau**. `report_date` lấy từ `getVietnamToday()` / `vn_today()`, không phải `new Date().toISOString().slice(0,10)` (UTC). Unit test phải mock mốc `16:59Z` và `17:01Z` → ra 2 ngày khác nhau (BR-005, NFR-011). |
| 2 | Form đang mở lúc 23:58, Sales bấm Lưu lúc 00:01 (**đổi ngày khi form đang mở**) | Server tính lại `report_date = vn_today()` tại thời điểm xử lý, **không dùng ngày mà client render lúc mở form**. Báo cáo được ghi cho ngày mới. UI phải hiển thị lại ngày thực tế đã lưu và cảnh báo "Ngày báo cáo đã chuyển sang <ngày mới>" thay vì im lặng. |
| 3 | Form **cuối ngày** đang mở lúc 23:58, submit lúc 00:01 | Báo cáo hôm qua đã chuyển sang ngày mới về mặt `vn_today()` nhưng **row cần update vẫn là row hôm qua** (định danh bằng `id`, không bằng ngày). Update vẫn phải thành công vì `reports_update_own_open` không ràng buộc `report_date = vn_today()`. Nếu OQ-12 chốt phương án chặt hơn (chỉ sửa trong ngày), hành vi này phải đổi. |
| 4 | **Hai tab** cùng mở form sáng và cùng submit | Tab thứ nhất insert thành công. Tab thứ hai vi phạm `uq_daily_reports_sales_date` → Postgres `23505` → UI hiện "Bạn đã có báo cáo cho hôm nay" + link tới báo cáo, **không** tạo row thứ hai (BR-001, FR-011). |
| 5 | **Double-submit** do bấm nhanh 2 lần / mạng chậm | Nút chuyển `disabled` + spinner ngay khi bấm (Master Spec §30). Nếu request thứ hai vẫn lọt: sáng → chặn bởi UNIQUE; cuối ngày → request thứ hai thấy `status` đã là `COMPLETED`, `USING` của policy không khớp, 0 rows affected, UI hiện trạng thái đã hoàn tất thay vì báo lỗi đỏ. |
| 6 | **Mất mạng giữa chừng** khi submit | Form **không reset**, draft localStorage giữ nguyên (FR-035), hiện lỗi rõ + nút "Thử lại". Nút Xuất ảnh vẫn disabled (BR-002, NFR-010). |
| 7 | **`target = 0` và `actual = 0`** | Hiển thị **`100,0%`**, status `EXCEEDED` (đạt cam kết). Không `NaN`, không `∞`. BR-015 — **APPROVED**. |
| 8 | **`target = 0` và `actual > 0`** | `percent = null`, hiển thị **số vượt tuyệt đối** có dấu cộng và đơn vị (`+3 xe`, `+2 điểm`, `+5 khách`, `+3.000.000 ₫`), nhãn "Vượt kế hoạch". Không `∞`. Ở tổng hợp Admin, dòng này bị **loại khỏi mẫu số**, không quy thành 0% hay 100%. BR-015 — **APPROVED**. |
| 9 | **`actual` vượt `target` nhiều lần** (target 8, actual 100 → 1250,0%) | Hiển thị đúng `1250,0%`, **không clamp về 100%** (BR-004). Thẻ ảnh 9:16 phải chứa nổi chuỗi 4 chữ số phần nguyên mà không tràn/cắt chữ. |
| 10 | **Doanh thu 12 chữ số** (ví dụ `100000000000` = trần BR-017) | Lưu đúng ở `bigint`. Hiển thị `100.000.000.000 ₫`. Trên thẻ 9:16 phải giảm cỡ chữ hoặc xuống dòng, không tràn khung. Giá trị vượt trần bị Zod + CHECK từ chối kèm message dễ hiểu, không phải lỗi DB thô. |
| 11 | **Họ tên rất dài** (40+ ký tự, tối đa 100 theo CHECK) | UI **wrap** chứ không `truncate` ở trang chi tiết. Trên thẻ 9:16 giới hạn số dòng an toàn. Tên file PNG **không chứa họ tên** để Zalo không hiện một dòng file dài dưới ảnh; chỉ giữ biến thể + ngày theo FR-019. |
| 12 | **Ghi chú đúng 1000 ký tự** | Lưu được. UI có bộ đếm ký tự; ký tự thứ 1001 bị chặn ở client, và bị Zod + CHECK từ chối nếu lọt (BR-018). Trên thẻ 9:16 ghi chú bị cắt an toàn theo số dòng, không đẩy vỡ layout. |
| 13 | **Tuyến 300 ký tự** (biên trên của `planned_route`) | Lưu được; hiển thị wrap; thẻ 9:16 cắt an toàn theo dòng. 301 ký tự bị từ chối ở cả 3 tầng. |
| 14 | **Tài khoản bị Admin deactivate giữa phiên đang đăng nhập** | Lần thao tác kế tiếp bị chặn: middleware/layout phát hiện `is_active = false` → đăng xuất + thông báo rõ lý do; RLS cũng chặn vì `is_active_sales()` trả false (BR-009, FR-005). Không được để Sales tiếp tục ghi dữ liệu chỉ vì cookie còn hạn. |
| 15 | **Session hết hạn đúng lúc bấm Lưu** | Server Action từ chối vì không có user hợp lệ. Client redirect `/login`, **giữ draft localStorage**; sau khi đăng nhập lại quay về đúng form và khôi phục dữ liệu đã nhập (FR-035, NFR-010). |
| 16 | **Sales A mở URL `/sales/reports/<id-của-Sales-B>`** | RLS `reports_select_own_or_admin` trả **0 rows** → trang render `not-found` (404). Không được trả 403 kèm thông tin xác nhận báo cáo tồn tại (BR-003, Master Spec §70). |
| 17 | **Sales gọi thẳng `GET /api/reports/<id>/share-image` với report chưa `COMPLETED`** | **PHASE 14 (DEC-058):** trả về **thẻ bản CAM KẾT** (bảng 2 cột), không còn 403. Biến thể do `status` đọc từ database quyết định — client không chọn được. Nếu `id` là của Sales khác → 403/404 như case #16. |
| 18 | **Admin xem tháng không có báo cáo nào** | Tất cả tổng = 0; **không** chia cho 0 khi tính `%` (áp BR-015). UI hiện empty state có icon + câu hướng dẫn + hành động (đổi tháng), không phải bảng trống hay `NaN%`. |
| 19 | **Sales chưa từng có báo cáo nào** (tài khoản mới) | `/sales/history` hiện empty state với CTA "Tạo báo cáo đầu ngày". `/sales/today` hiện CTA tạo mới. Không hiển thị lỗi, không hiển thị `0%` gây hiểu nhầm là chưa đạt. |
| 20 | **Trùng `employee_code` khi tạo/sửa Sales** | Kiểm tra trước khi gọi Auth; nếu vẫn lọt thì bắt `23505` trên `UNIQUE` và trả message "Mã nhân viên đã tồn tại", gắn lỗi vào đúng field. Không tạo tài khoản Auth mồ côi. |
| 21 | **Email đã tồn tại khi tạo Sales** | `auth.admin.createUser` trả lỗi trùng → message "Email đã được sử dụng", gắn vào field email. Không tạo `profiles` row. Nếu Auth user đã tạo nhưng trigger `handle_new_user()` fail thì phải phát hiện được và xử lý ở Phase 10 (không để tài khoản có Auth mà không có profile). |
| 22 | **Đồng hồ máy client sai** (lệch múi giờ hoặc lệch ngày) | **Không có ảnh hưởng nghiệp vụ.** `report_date` do server và DB quyết định (`getVietnamToday()` / `vn_today()`); giá trị ngày do client gửi bị bỏ qua. UI có thể hiển thị sai tạm thời cho tới lần fetch kế tiếp, nhưng dữ liệu ghi xuống luôn đúng (BR-005, NFR-011). |
| 23 | **Client gửi số âm / `NaN` / `Infinity` / chuỗi rác** (devtools, curl, sửa bundle) | Zod ở **server** từ chối trước khi chạm DB; nếu vẫn lọt thì CHECK constraint từ chối. Response là message an toàn, chi tiết chỉ ghi log server (NFR-006, NFR-014, BR-006). `Infinity`/`NaN` không được ngầm hoá thành `0`. |
| 24 | **Sales cố nhập bù báo cáo cho hôm qua** | Bị chặn: RLS INSERT yêu cầu `report_date = vn_today()`. Đây là phương án mặc định của BR-021, **đang chờ OQ-12**. UI không được cho chọn ngày quá khứ trước khi OQ-12 có câu trả lời. |
| 25 | **Client gửi `report_date` trong tương lai** | Bị chặn ở server (gán lại) + RLS + `ck_report_not_future` (BR-016). |
| 26 | **Sales vào thẳng `/sales/today/evening` khi chưa có báo cáo sáng** | Server kiểm tra và điều hướng sang form sáng kèm giải thích. DB cũng không cho `COMPLETED` mà thiếu bước `MORNING_SUBMITTED` (BR-007, BR-008). |
| 27 | **Sales cố sửa báo cáo đã `COMPLETED`** | `USING` của `reports_update_own_open` không khớp → 0 rows affected; trigger `guard_report_transition()` chặn `COMPLETED → MORNING_SUBMITTED`. UI chuyển sang chế độ chỉ đọc. Đây là BR-019 phương án mặc định, **chờ OQ-04**. |
| 28 | **Zalo in-app webview không hỗ trợ Web Share API hoặc chặn download** | `navigator.canShare({ files })` trả false → fallback `<a download>` (FR-020, DEC-011). Nếu webview vẫn chặn tải, hiển thị hướng dẫn mở bằng trình duyệt ngoài. Rủi ro này đã ghi nhận ở **ISSUE-003**, phải test tay trên thiết bị thật ở Phase 6. |
| 29 | **Thẻ ảnh 9:16 với dấu tiếng Việt đầy đủ** (`ừ ẫ ợ ỹ đ`) | Font nhúng phải có subset `vietnamese`; không được rơi về font fallback làm mất dấu. Nếu Satori dựng không nổi layout thì chuyển sang fallback `html-to-image` **và ghi thành DEC mới**, không sửa lén (ISSUE-002, DEC-010). |
| 30 | **Admin cố xoá Sales đang có báo cáo** | Không có UI xoá trong v1. FK `ON DELETE RESTRICT` chặn ở DB; cách vận hành đúng là `is_active = false` (UC-19, BR-009, BR-013 chờ OQ-13). |

---

## 15. APPROVED DECISIONS

Log đầy đủ (Date / Decision / Reason / Alternatives / Impact / Status theo Master Spec §55) nằm ở `docs/11-decisions.md`. Bảng dưới đây là **tóm tắt trạng thái**: tất cả `Date = 2026-08-07`.

**Tổng: 30 quyết định — toàn bộ 30 đều APPROVED** sau khi người dùng trả lời đủ 17 OPEN QUESTION ngày 2026-08-07.

| ID | Nội dung (rút gọn) | Status |
|---|---|---|
| DEC-001 | Next.js 16.3 App Router + TypeScript strict + Tailwind v4 + Supabase, deploy Vercel Free | APPROVED |
| DEC-002 | Pin phiên bản chính xác sau smoke test Phase 1; TypeScript 7 phải kiểm chứng, vỡ thì lùi TypeScript 5.x LTS | APPROVED |
| DEC-003 | Server Components để đọc + Server Actions để ghi; không xây REST API riêng cho CRUD báo cáo | APPROVED |
| DEC-004 | RLS là biên giới bảo mật thật; middleware/layout chỉ là defense-in-depth và UX | APPROVED |
| DEC-005 | Service role key chỉ dùng cho `auth.admin.*`, không bao giờ để đọc/ghi báo cáo | APPROVED |
| DEC-006 | `is_admin()` là `SECURITY DEFINER`, gọi dạng `(select public.is_admin())` trong policy | APPROVED |
| DEC-007 | Achievement không persist, tính runtime trong `lib/kpi` | APPROVED |
| DEC-008 | Tiền lưu `bigint` VND; format chỉ ở tầng hiển thị bằng `Intl.NumberFormat('vi-VN')` | APPROVED |
| DEC-009 | Ngày nghiệp vụ bằng `Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })`, không thêm dependency timezone | APPROVED |
| DEC-010 | Ảnh 9:16 sinh **server-side** bằng `ImageResponse`/Satori; fallback `html-to-image` đã ghi nhận | APPROVED (technical, có thể user veto) |
| DEC-011 | Phân phối ảnh qua Web Share API với fallback `<a download>` | APPROVED |
| DEC-012 | Design system: Swiss Modernism 2.0 + Executive Dashboard KPI + Flat interaction; override kết quả "Exaggerated Minimalism" của công cụ | APPROVED |
| DEC-013 | Font chỉ Inter (latin + vietnamese) + `tabular-nums` | APPROVED |
| DEC-014 | Bảng màu điều chỉnh theo contrast đã đo | APPROVED |
| DEC-015 | Không dùng GSAP; motion chỉ transform/opacity 150–200ms bằng CSS | APPROVED |
| DEC-016 | Không dark mode ở v1 (trừ thẻ share vốn dark cố định) | APPROVED |
| DEC-017 | Route `/login` thay vì `/auth/login` như ví dụ Master Spec §49 | APPROVED |
| DEC-018 | Bottom nav ≤5 mục ở mobile, sidebar từ 1024px; không hiển thị đồng thời | APPROVED |
| DEC-019 | Bảng so sánh ở mobile render dạng 4 card, chỉ dùng `<table>` từ 768px | APPROVED |
| DEC-020 | Chỉ 2 trạng thái `MORNING_SUBMITTED` / `COMPLETED`; không thêm `DRAFT`/`LOCKED` | APPROVED |
| DEC-021 | Không dùng Supabase Storage cho ảnh báo cáo | APPROVED |
| DEC-022 | Test DB/RLS chạy trên Supabase local qua Supabase CLI, không test trên production | APPROVED |
| DEC-023 | Cấu trúc thư mục `app/ components/ features/ lib/ services/ types/ supabase/ docs/` | APPROVED |
| DEC-024 | PWA chỉ manifest + Add to Home Screen; không service worker/offline sync ở v1 | APPROVED |
| DEC-025 | BR-015 (`target = 0`): `actual=0` → 100%; `actual>0` → số vượt tuyệt đối, loại khỏi mẫu số khi tổng hợp | APPROVED |
| DEC-026 | BR-019 / BR-020 / BR-021 / BR-013: khoá vĩnh viễn khi `COMPLETED`, Admin không sửa, chỉ nhập đúng ngày hôm nay, không xoá | APPROVED |
| DEC-027 | Khởi tạo git repository kèm `.gitignore` chuẩn Next.js chặn `.env*` | APPROVED |
| DEC-028 | Remote GitHub `LeDuyKhangZz/BikeForce-Bicycle-Sales-Management`; người dùng đã cấp **quyền push đứng** — push sau mỗi lần code xong, không hỏi lại. Git được init ngay ở Phase 0 (điều chỉnh mốc của DEC-027) | APPROVED |
| DEC-029 | "Mục tiêu / Đã viếng thăm" giữ **cả hai**: cột số bắt buộc (`target_visit_points` / `actual_visit_points`) + cột text tuỳ chọn (`visit_purpose` / `actual_route`) | APPROVED |
| DEC-030 | v1 không có ngày nghỉ, không có team/vùng, chỉ 2 role, không SKU/đại lý/đơn hàng; KPI do Sales tự cam kết | APPROVED |

**Hệ quả nghiệp vụ cần nhớ:** 6 business rule trước đây bị treo (BR-013, BR-015, BR-019, BR-020, BR-021, BR-024) **nay đã APPROVED** — được phép viết migration và policy theo chúng. Theo Master Spec §71, **không được tự ý thay đổi** chúng; muốn đổi phải tạo `DEC` mới và hỏi lại người dùng.

---

## OPEN QUESTIONS — ✅ **ĐÃ ĐÓNG ĐỦ 19/19** (OQ-01…17 ngày 2026-08-07 · OQ-18 và OQ-19 ngày 2026-08-10)

> **Đây là DANH SÁCH ĐẦY ĐỦ DUY NHẤT của toàn dự án.** Mọi tài liệu khác (`docs/02` … `docs/12`, `CLAUDE.md`, `AGENTS.md`) chỉ liệt kê các `OQ-xx` liên quan trực tiếp tới nó và **trỏ ngược về mục này**. Không được tạo `OQ` mới ở tài liệu khác.

> ✅ **Ngày 2026-08-07, người dùng đã trả lời đủ 17/17 câu hỏi ban đầu.** Phase 2 và Phase 3 đều hết blocker nghiệp vụ. Các câu trả lời dưới đây là **business decision đã được xác nhận** — theo Master Spec §66 chúng đứng ở mức ưu tiên sự thật **cao nhất**, và theo Master Spec §71 **không được tự ý thay đổi**.

> ✅ **OQ-18 đã được trả lời ngày 2026-08-10** — phương án **(a)**, ghi thành **DEC-043**. Chi tiết ở cuối mục này và ở `docs/12 § ISSUE-013` (→ CLOSED).
>
> ✅ **OQ-19 mở VÀ được trả lời cùng ngày 2026-08-10** — đủ **3/3** câu, ghi thành **DEC-050**. Nó
> **lật OQ-03 và OQ-14** (hai câu đã `APPROVED` từ 2026-08-07), nên bắt buộc phải có DEC mới chứ
> không được sửa lén. Migration `0008` và `lib/kpi.ts` đã được sửa **sau khi** có câu trả lời.
>
> **Không còn câu hỏi nghiệp vụ nào đang chờ.**

| ID | Câu hỏi | **CÂU TRẢ LỜI CHÍNH THỨC** | Ràng buộc sinh ra |
|---|---|---|---|
| OQ-01 | "Mục tiêu viếng thăm" là số điểm/đại lý hay mục đích chuyến đi? | **Cả hai.** `target_visit_points` (integer, **bắt buộc**) + `visit_purpose` (text, tuỳ chọn) | DEC-029 · giữ đủ 4 dòng trong bảng đối chiếu |
| OQ-02 | "Đã viếng thăm" là con số hay tuyến thực tế đã đi? | **Cả hai.** `actual_visit_points` (integer, **bắt buộc** khi hoàn tất) + `actual_route` (text, tuỳ chọn) | DEC-029 · `ck_completed_requires_actuals` |
| OQ-03 | Doanh số = số lượng xe? Doanh thu = tiền VND? | **Xác nhận đúng.** Doanh số là **số lượng xe** (integer, đơn vị "xe"); doanh thu là **tiền VND** (bigint) | BR-006, BR-010, DEC-008 |
| OQ-04 | Sales hoàn tất báo cáo rồi có được sửa không? | **KHÔNG.** Khoá vĩnh viễn ngay khi `status = 'COMPLETED'`, kể cả trong cùng ngày | **BR-019 APPROVED** · DEC-026 |
| OQ-05 | Admin có được sửa báo cáo của Sales không? | **KHÔNG.** Không có policy `UPDATE` nào cho Admin trên `daily_reports` | **BR-020 APPROVED** · DEC-026 · AF-12 chưa cần |
| OQ-06 | Admin tạo tài khoản, Sales không tự đăng ký? | **Xác nhận đúng.** Tắt public signup ở Supabase | BR-012, UC-17 |
| OQ-07 | Tuyến nhập tự do hay Admin cấu hình sẵn? | **Nhập tự do.** v1 dùng ô text + gợi ý 5 tuyến gần nhất của chính Sales | AF-14 đẩy sang roadmap |
| OQ-08 | Có khái niệm ngày nghỉ / không đi thị trường không? | **KHÔNG có ở v1.** Không xử lý gì thêm quanh việc này | DEC-030 · ISSUE-006 CLOSED · AF-15 roadmap |
| OQ-09 | KPI do Sales tự cam kết hay Admin giao trước? | **Sales tự cam kết buổi sáng** (đúng Master Spec §7) | DEC-030 · AF-11 roadmap · không cần bảng `targets` |
| OQ-10 | v1 có cần SKU / model xe / đại lý / đơn hàng không? | **KHÔNG.** Chỉ tổng số lượng và tổng tiền | DEC-030 · giữ đúng 2 bảng nghiệp vụ |
| OQ-11 | Khi `target = 0` thì ô "Hoàn thành" hiển thị gì? | **`actual = 0` → `100,0%`.** **`actual > 0` → số vượt tuyệt đối có dấu cộng và đơn vị**: `+3 xe`, `+2 điểm`, `+5 khách`, `+3.000.000 ₫`; nhãn "Vượt kế hoạch"; `percent = null`. **Không bao giờ `NaN` / `∞`.** Khi tổng hợp của Admin, dòng này bị **loại khỏi mẫu số** | **BR-015 APPROVED** · DEC-025 |
| OQ-12 | Có được nhập bù ngày cũ không? Có giờ cắt không? | **Chỉ đúng ngày hôm nay theo giờ Việt Nam.** Không giới hạn giờ trong ngày, **không** nhập bù ngày cũ | **BR-021 APPROVED** · DEC-026 |
| OQ-13 | Có xoá báo cáo không? Soft hay hard delete? | **KHÔNG xoá.** Không `DELETE` policy, không `GRANT DELETE`, **không** cột `deleted_at` | **BR-013 APPROVED** · DEC-026 |
| OQ-14 | "Doanh thu" là tiền đã thu hay giá trị đơn hàng? | **Giá trị đơn hàng chốt trong ngày** (không phải tiền mặt đã thu) | Nhãn + tooltip trên form và thẻ ảnh |
| OQ-15 | Sales có chia khu vực / team / vùng không? | **Chưa chia ở v1** | DEC-030 · thêm `profiles.team` sau này vẫn rẻ |
| OQ-16 | Có cần role thứ ba không? | **KHÔNG. Chỉ 2 role**: `ADMIN`, `SALES` | DEC-030 · enum `user_role` giữ 2 giá trị |
| OQ-17 | "Ngày đạt KPI" là đạt cả 4 chỉ tiêu hay chỉ doanh thu? | **Đạt cả 4 chỉ tiêu ≥ 100%** | **BR-024 APPROVED** · `lib/kpi`, AF-06 |

---

### OQ-19 — ✅ ĐÃ TRẢ LỜI (mở và trả lời cùng ngày 2026-08-10, Phase 13)

| # | Câu hỏi | **CÂU TRẢ LỜI CHÍNH THỨC** | Ràng buộc sinh ra |
|---|---|---|---|
| **19a** | Số lượng xe bán ra có còn theo dõi không? | **BỎ HẲN.** Không thành chỉ tiêu thứ 5 | **BR-006 sửa** · BR-024 giữ nguyên "cả **4** chỉ tiêu" · `metric-rows.ts` giữ 4 dòng |
| **19b** | "Doanh thu công nợ" là thu hồi được hay còn lại? | **Tiền công nợ THU HỒI ĐƯỢC trong ngày** | **BR-014 giữ nguyên** — không cần công thức đảo, không cần BR mới |
| **19c** | Dữ liệu cũ trên production xử lý sao? | **Đặt `null`** cho các dòng có trước migration `0008` | Cặp cột MỚI `*_sales_amount`; cột cũ thành **di sản**, không xoá (BR-013) |

**Đã triển khai 2026-08-10 — `DEC-050`.** Bốn chỉ tiêu nay là:
`Viếng thăm` (điểm) · `Doanh số` (**VND**) · `Doanh thu công nợ` (**VND**) · `Khách hàng đã gặp` (khách).
Đơn vị `xe` **không còn tồn tại** ở bất kỳ đâu trong dự án.

> ⚠ Một điểm KHÔNG được suy rộng: phương án "`null` cho dòng cũ" chỉ áp cho **doanh số**, chỗ kiểu dữ
> liệu thật sự đổi (đếm → tiền). Cột `*_revenue` **giữ nguyên giá trị**; các dòng trước 2026-08-10 vì
> vậy mang nghĩa cũ "giá trị đơn hàng chốt trong ngày" — đã ghi vào `comment on column`.

<details>
<summary>Bối cảnh gốc của câu hỏi (giữ lại làm bản ghi lịch sử)</summary>



**Bối cảnh.** Ngày 2026-08-10 người dùng yêu cầu, kèm ảnh chú thích tay (mô tả đầy đủ ở
`PROJECT_CHECKLIST.md § Phase 13c`):

> *"mục tiêu doanh số và mục tiêu doanh thu đang chưa đúng ý tôi. Doanh số là doanh số bán hàng
> trong ngày (cho nhập số tiền), doanh thu là doanh thu công nợ khách hàng (cho nhập số tiền)"*

**Điều này lật hai câu đã `APPROVED`:**

| Đã chốt 2026-08-07 | Nay yêu cầu |
|---|---|
| **OQ-03 / BR-006** — Doanh số = **số lượng xe** (`integer`) | Doanh số = **số tiền** bán hàng trong ngày |
| **OQ-14** — Doanh thu = **giá trị đơn hàng chốt trong ngày** | Doanh thu = **tiền công nợ khách hàng** |

**Ba câu hỏi phải trả lời trước khi viết một dòng code nào:**

| # | Câu hỏi | Vì sao không tự đoán được |
|---|---|---|
| **19a** | **Số lượng xe bán ra có còn được theo dõi không?** | Nếu **còn** thì thành chỉ tiêu **thứ 5**, phá vỡ "đạt cả **4** chỉ tiêu" của **BR-024** và cấu trúc `lib/reports/metric-rows.ts`. Nếu **bỏ** thì một đội bán xe đạp không còn số liệu nào đếm xe — đó là mất mát nghiệp vụ, phải do người dùng chấp nhận chứ không phải agent quyết |
| **19b** | **"Doanh thu công nợ" là tiền THU HỒI ĐƯỢC trong ngày, hay CÔNG NỢ CÒN LẠI?** | Hai cái **ngược chiều nhau** về ý nghĩa đạt/không đạt: thu hồi càng nhiều càng tốt, còn lại càng ít càng tốt. **BR-014** (`achievement = actual / target × 100`) chỉ đúng với vế thứ nhất; vế thứ hai cần công thức đảo, tức một BR mới |
| **19c** | **Dữ liệu đã có trên production xử lý ra sao?** | Production đang có một báo cáo `sales_quantity = 50` (nghĩa cũ: 50 **xe**). Sau khi đổi kiểu cột, đọc nó thành `50 ₫` là **sai dữ liệu**. Mà **BR-013 cấm xoá báo cáo**. Migration phải chọn: đặt `NULL`, giữ nguyên kèm ghi chú, hay quy đổi theo một quy tắc do người dùng chốt |

**Đề xuất mặc định** *(chỉ là đề xuất — cần người dùng xác nhận, không tự áp dụng)*:
19a → **bỏ** đếm xe, giữ đúng 4 chỉ tiêu · 19b → **tiền thu hồi được trong ngày**, giữ nguyên BR-014
· 19c → đặt `NULL` cho các dòng có trước migration và ghi rõ mốc thời gian trong DEC.

**Chặn cái gì:** migration `0008`, `lib/kpi.ts` (bảng đơn vị), `lib/validation/report.ts`,
5 hàm SQL aggregate của `0006`/`0007`, thẻ ảnh 9:16, CSV, và **toàn bộ bài test có số liệu mẫu**.
Hai yêu cầu còn lại của nhóm C (bỏ `visit_purpose`, sàn điểm viếng thăm; hiện là 5 theo DEC-091) **không** bị OQ-19
chặn và làm độc lập được.

</details>

**Đề xuất mặc định ở trên đã được người dùng chọn nguyên vẹn cả ba câu** — xem bảng câu trả lời đầu mục.

### OQ-18 — ✅ ĐÃ TRẢ LỜI (phát sinh 2026-08-07 ở Phase 3 · trả lời 2026-08-10)

| ID | Câu hỏi | **CÂU TRẢ LỜI CHÍNH THỨC** | Ràng buộc sinh ra |
|---|---|---|---|
| **OQ-18** | NFR-008 nói “hoàn tất báo cáo sáng ≤ 60 giây và ≤ 6 lần chạm”. Đo thật ở 375px cho **1,8 giây (đạt)** nhưng **7 lần chạm (không đạt)**. Chấp nhận con số nào? | **Phương án (a)** — nới NFR-008 thành **≤ 8 lần chạm**, **giữ nguyên 5 trường bắt buộc** của FR-008 | **DEC-043 APPROVED** · NFR-008 sửa ở § bảng NFR · ISSUE-013 → CLOSED |

**Vì sao (a) chứ không phải (b) hay (c):**

- **(b)** định nghĩa lại “chạm” = số ô phải nhập (5) — bị loại: đó là sửa **cách đo** cho khớp con số, một kiểu tự chấm điểm.
- **(c)** bỏ bớt một trường bắt buộc — bị loại: đây là **thay đổi nghiệp vụ thật**, làm báo cáo mất một chỉ tiêu, kéo theo sửa FR-008, một migration mới (migration chỉ tiến tới) và bốn tài liệu `docs/02`, `docs/03`, `docs/05`, `docs/08` — tất cả chỉ để làm đẹp một con số.

Ngưỡng mới là **8** chứ không phải 7 để còn một chạm dự phòng cho bước phát sinh trên thiết bị thật (ví dụ đóng bàn phím trước khi bấm Lưu), mà vẫn giữ ý nghĩa gốc của NFR-008: luồng phải **ngắn và không có bước thừa**.

**Đã chốt (2026-08-10):** form **giữ nguyên 5 trường** — không có thay đổi code nào. Ba biện pháp giảm thao tác đã làm và đo được (chip cộng nhanh `+1tr/+5tr/+10tr`, `inputMode="numeric"`, `enterKeyHint="next"`) giữ nguyên. Ngưỡng NFR-008 nới thành **≤ 8**, nên con số đo được **7 chạm / 1,8 giây ĐẠT cả hai vế**, và mục walkthrough NFR-008 trong `PROJECT_CHECKLIST.md` Phase 3 nay **đã tick** — Phase 3 đóng ở 14/14. Chi tiết lý do loại (b) và (c): **DEC-043**.

### Business rule chuyển từ PROPOSED sang APPROVED

Sáu business rule trước đây bị treo nay đã chốt — **được phép viết migration theo chúng**:

| BR | Nội dung đã chốt | Nơi enforce |
|---|---|---|
| **BR-013** | Không xoá báo cáo dưới bất kỳ hình thức nào | Không cấp `DELETE` policy, không `GRANT DELETE` |
| **BR-015** | `target=0 & actual=0` → 100%; `target=0 & actual>0` → số vượt tuyệt đối, `percent = null`, loại khỏi mẫu số khi tổng hợp | `lib/kpi.ts` |
| **BR-019** | Sales chỉ sửa báo cáo của chính mình khi `status = 'MORNING_SUBMITTED'` | RLS `reports_update_own_open` + server |
| **BR-020** | Admin không sửa số liệu báo cáo của Sales | Không tồn tại UPDATE policy cho Admin |
| **BR-021** | Chỉ tạo/sửa báo cáo cho đúng ngày hôm nay theo giờ VN | RLS `reports_insert_own_today` + `ck_report_not_future` |
| **BR-024** | "Ngày đạt KPI" = cả 4 chỉ tiêu ≥ 100% | `lib/kpi.ts` |

### Một điểm cần nhớ khi triển khai

1. **AF-12 (audit log) chưa cần** — vì OQ-04 và OQ-05 đều trả lời "không được sửa". Nếu sau này mở quyền sửa, **bắt buộc làm audit log trước**, và phải tạo `DEC` mới thay vì sửa DEC-026.

### Hệ quả cho việc cài đặt `lib/kpi.ts` (Phase 5 — ✅ ĐÃ TRIỂN KHAI 2026-08-07)

`AchievementResult` phải mang đủ thông tin để tầng hiển thị dựng được cả ba dạng ô "Hoàn thành", **không component nào được tự tính lại**:

| Tình huống | `percent` | `display` | `surplus` | Status |
|---|---|---|---|---|
| `target > 0` | `actual / target × 100` | `83,3%` | `null` | theo BR-023 |
| `target = 0`, `actual = 0` | `100` | `100,0%` | `null` | `EXCEEDED` |
| `target = 0`, `actual > 0` | `null` | `+3 xe` / `+3.000.000 ₫` | `actual` | `EXCEEDED`, nhãn "Vượt kế hoạch" |
| chưa có `actual` | `null` | `—` | `null` | `PENDING` |

Đơn vị hiển thị theo từng chỉ tiêu: **xe** (doanh số) · **điểm** (viếng thăm) · **khách** (khách hàng) · **định dạng VND đầy đủ** qua `formatCurrencyVND` (doanh thu — không rút gọn thành `3tr`).

**Cách cài đặt đã chốt (DEC-038):** `calculateAchievement()` nhận thêm tham số `metric: KpiMetric` (`'VISIT_POINTS' | 'SALES_QUANTITY' | 'REVENUE' | 'CUSTOMER_VISITS'`) và **tự dựng** chuỗi số vượt tuyệt đối; bảng ánh xạ chỉ tiêu → đơn vị chỉ tồn tại trong `lib/kpi.ts` (NFR-012). `surplus` giữ con số thô để thẻ ảnh 9:16 (Phase 6) và tổng hợp của Admin (Phase 9) không phải parse ngược từ chuỗi.

**Một hệ quả cố ý cần biết:** BR-014 làm tròn 1 chữ số thập phân ở tầng hiển thị, còn BR-023 xét ngưỡng trên số **chưa** làm tròn. Vì vậy `percent = 99.99` hiện `'100,0%'` nhưng badge vẫn là "Gần đạt". Đây là hành vi đúng theo cả hai rule đang `APPROVED` và đã có unit test khoá lại — muốn đổi phải sửa BR-023 bằng một DEC mới.

---

## LIÊN KẾT SANG TÀI LIỆU KHÁC

| Nội dung | Tài liệu |
|---|---|
| Schema, ERD, constraint, index, RLS policy chi tiết | `docs/02-database-design.md` |
| Sequence diagram end-to-end + failure flow đầy đủ | `docs/03-workflow.md` |
| Architecture diagram, ranh giới client/server, secret handling | `docs/04-system-architecture.md` |
| Design system, typography, màu đã đo contrast, page inventory | `docs/05-ui-ux-design.md` |
| Permission matrix kỹ thuật, auth flow, session expiration | `docs/06-auth-permissions.md` |
| Server Actions / Route Handlers: input, validation, error | `docs/07-api-data-flow.md` |
| Test case cho §14 Edge Cases | `docs/08-testing-strategy.md` |
| Supabase + Vercel setup, migrations, env vars | `docs/09-deployment.md` |
| Roadmap ngoài MVP (AF-08 … AF-15 và các mục khác) | `docs/10-future-roadmap.md` |
| Decision log đầy đủ (DEC-001 … DEC-030) | `docs/11-decisions.md` |
| Rủi ro đã biết (ISSUE-001 … ISSUE-007) | `docs/12-known-issues.md` |

---

## BỔ SUNG 2026-09-04 — Admin xem trước báo cáo theo nhân viên

Admin có một cửa vào chung để xem trước báo cáo mà không phải tìm ở ba màn hình riêng. Màn hình liệt
kê tên nhân viên Sales và tài khoản telesale; mỗi dòng có nút **Xem preview**. Với Sales, hệ thống lấy
báo cáo gần nhất và cung cấp riêng hai nút đầu ngày/cuối ngày. Mẫu cuối ngày vẫn dựng được khi số thực
đạt chưa nhập; ô thiếu hiện `—`/chờ số liệu.
Với telesale, hệ thống hiện ảnh báo cáo SaleWork đã đồng bộ. Nhân viên chưa từng báo cáo vẫn có trong
danh sách nhưng nút ở trạng thái không khả dụng. Đây là quyền **chỉ đọc**, không thêm quyền sửa dữ liệu.

Thứ tự ưu tiên của màn hình: Sales có báo cáo đúng ngày Việt Nam hôm nay → telesale/SaleWork → Sales
chỉ có báo cáo ngày trước hoặc chưa từng báo cáo. Thứ tự này giúp Admin nhìn ngay người đã làm việc hôm nay.

### Bổ sung chỉ số SaleWork vào báo cáo Sales

Bản đầu ngày và cuối ngày của Sales đã được ánh xạ hiển thị thêm sáu số tự động: hội thoại tương tác,
tin nhắn gửi, tin nhắn nhận, cuộc gọi đi, cuộc gọi đến đã nghe và tổng thời gian nghe máy. Sales không
nhập tay và các số này không được lưu vào `daily_reports`; thiếu lần đồng bộ thì hiển thị `—`.

Với báo cáo Telesale, khối “Tình trạng thực hiện trong ngày” cộng dữ liệu SaleWork của hôm nay với
CRM Report 70 cũng được lọc đúng hôm nay theo giờ Việt Nam. Tuyệt đối không dùng số AMIS lũy kế từ đầu
tháng cho khối ngày; người nghỉ hôm nay không được mang số cuộc gọi của các ngày trước sang (DEC-079).

Tên nhân viên/CRM và tài khoản SaleWork được nối bằng ánh xạ tường minh, không tìm gần đúng. Trong đó
`Nguyễn Minh Khải` dùng tài khoản SaleWork `Abraham Khải Hcm`; tài khoản này phải được chọn trong mỗi
lượt đồng bộ cùng các tài khoản hiện tại.

Từ 07/10/2026, vị trí telesale cũ của Trần Thị Quỳnh Giao được thay bởi `Đặng Thanh Hải`: tài khoản
SaleWork `Hải TeleSale`, mã CRM `VP-TLS-004`. Tên và mã cũ không còn tham gia tập đồng bộ hiện tại;
snapshot lịch sử vẫn được giữ nguyên, không đổi tên hoặc xóa khỏi database (DEC-104).

## BỔ SUNG 2026-09-10 — Tổng kết tháng

**BR-031 (APPROVED):** Admin có màn hình Tổng kết tháng liệt kê toàn bộ Sales, ưu tiên hồ sơ đang làm việc trước. Mỗi nhân viên có nút xem trước ảnh tổng hợp từ ngày đầu đến ngày cuối của tháng được chọn. Ảnh không chứa tuyến, cam kết, thực đạt, ghi chú hay bất kỳ dữ liệu nào Sales tự nhập trong báo cáo ngày. SaleWork và AMIS đều phải lọc đúng tháng; công tác phí và lương lấy đúng kỳ tháng đó, dữ liệu thiếu hiển thị `-`.

**BR-032 (APPROVED 2026-09-11):** Admin có nút đồng bộ dữ liệu tháng ngay trên màn hình Tổng kết tháng. Nút chỉ tạo yêu cầu cho kỳ đang chọn; worker trên máy đồng bộ lấy AMIS và SaleWork theo tháng, dùng namespace snapshot tháng riêng và tuyệt đối không chạy hoặc ghi đè luồng báo cáo ngày.

Ánh xạ SaleWork riêng cho Tổng kết tháng gồm `Nguyễn Trần Đăng Khoa → Tàu - MT`. Phần AMIS của Khoa vẫn lấy theo `profiles.amis_employee_name` và toàn bộ logic lọc kỳ hiện hữu; không ánh xạ tên AMIS qua tên tài khoản SaleWork.
## Phân nhóm khách hàng theo doanh số đơn hàng (2026-09-23)

Trong danh sách khách hàng Report 119 của Admin và Sales: nhóm A có doanh số đơn hàng từ 150 triệu đồng; nhóm B từ 50 triệu đến dưới 150 triệu; nhóm C lớn hơn 0 và dưới 50 triệu; nhóm D bằng 0 hoặc chưa phát sinh doanh số. Hai màn hình phải dùng chung một hàm phân loại.

Số ngày chưa mua hàng được cảnh báo theo cùng một quy tắc ở Admin và Sales: 0–15 ngày hiển thị bình thường nền trắng; 16–30 ngày cảnh báo vàng; trên 30 ngày cảnh báo đỏ; dữ liệu trống hiển thị “—”.

Mỗi khách hàng theo từng tháng có thêm **Tần suất/tháng** và **Doanh số cam kết**. Tần suất mặc định theo nhóm là A=4, B=2, C=1, D=1 lần/tháng; Sales chỉ sửa ngoại lệ và nhập cam kết cho khách trọng điểm. Chưa nhập cam kết là `null`, không đồng nghĩa 0. Hai giá trị do Sales nhập không bị tiến trình đồng bộ MISA thay đổi.

**Điều chỉnh 2026-09-25 (DEC-098, thay DEC-096):** Sales được nhập/sửa tần suất và doanh số cam kết cho đúng khách hàng mình phụ trách; Admin vẫn được quản lý toàn bộ. Sales nhập trực tiếp trong bảng hàng/cột trên web, có thể áp dụng một tần suất cho một khoảng dòng rồi lưu toàn bộ. RLS và Server Action kiểm tra ánh xạ `auth.uid() → profiles.amis_employee_name → misa_employee_id`.


### Cảnh báo khách hàng — 2026-10-01 (DEC-102)

Hai nhóm độc lập: từ 30 ngày chưa mua theo số ngày trong snapshot MISA; từ 30 ngày chưa ghé thăm hoặc chưa ghi nhận ngày ghé thăm. Một khách có thể thuộc cả hai nhóm. Ô đếm phía trên tính toàn bộ khách của nhân viên/tháng, bấm mở danh sách tương ứng. Ngày chăm sóc đối chiếu hôm nay Việt Nam hoặc cuối tháng lịch sử. Cảnh báo cam kết/doanh số dưới 40% được người dùng yêu cầu hoãn.

### Minh chứng chăm sóc — 2026-10-09 (DEC-108)

Sales chọn khách thuộc phạm vi MISA của mình, gửi 1–5 ảnh và ngày chăm sóc. Admin duyệt/từ chối. Phiếu APPROVED tính như một lần chăm sóc trong 30 ngày; dữ liệu phiếu không bị thay thế khi đồng bộ snapshot MISA.
## Bổ sung 07/10/2026 — Võ Thanh Nhâm

Võ Thanh Nhâm dùng tài khoản SaleWork `Abraham Nhâm Miền Trung`. Tài khoản này tham gia cả đồng bộ ngày và snapshot tháng; dữ liệu AMIS tiếp tục ghép bằng đúng tên `Võ Thanh Nhâm`, không tìm gần đúng và không suy diễn số liệu khi nguồn thiếu.

## 16/11/2026 — Nguồn ngày chăm sóc SaleWork (DEC-124)

Ngày chăm sóc hiệu lực kết hợp ngày ghé thăm MISA, phiếu chăm sóc đã được duyệt và thời điểm tin nhắn gửi từ tài khoản sale trong hội thoại Zalo riêng đã liên kết đúng khách. Tin khách gửi đến không tự chứng minh sale đã chăm. Giữ ngưỡng cảnh báo 30 ngày hiện hữu. Không suy đoán định danh, không coi tài khoản dùng chung là bằng chứng về người gõ tin cụ thể. Mục tiêu đối soát 95% còn chờ đo thực tế.

## 2026-12-06 — Ảnh bảng thi đua Hạt Dẻ từ n8n (DEC-131)

n8n gửi trực tiếp một thời điểm báo cáo, tổng doanh thu, tổng giao dịch và đúng 10 chi nhánh theo danh mục `HATDE_BOARD_BRANCH_CODES` (DEC-136). Không nhận `tong_hop_lotte` trong ảnh bảng thi đua. Ảnh dùng `branch_code` nghiệp vụ để đặt tên, giữ cả chi nhánh doanh thu 0, xếp theo doanh thu giảm dần và đánh số hạng theo thứ tự ảnh. Tổng và tỷ lệ so sánh là số n8n cung cấp; ảnh không tính lại hoặc ghi dữ liệu. Luồng GET đọc snapshot cũ vẫn được giữ để tương thích.
