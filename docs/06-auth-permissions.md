# 06 — Xác thực & Phân quyền (Auth & Permissions)

## Bổ sung 12/09/2026 — DEC-089

Bảng participant công tác phí forced RLS, policies SELECT/INSERT/UPDATE chỉ `(select public.is_admin())`; không cấp DELETE/service_role. RPC invoker kiểm tra Admin active và người nhận hợp lệ. Trang/Server Action Admin guard độc lập, ảnh báo cáo Admin active/no-store; quyền bảng Sales cũ giữ nguyên.

## Bổ sung 12/09/2026 — DEC-088

Lương mới chỉ Admin active đọc/ghi bằng session anon key chịu RLS; bảng forced RLS, chính sách riêng SELECT/INSERT/UPDATE dùng `(select public.is_admin())`; không cấp DELETE/service_role. RPC SECURITY INVOKER kiểm tra Admin và người nhận từ danh sách server. Trang `/admin/salaries` requireRole ADMIN; menu Sales không có mục lương; ảnh tổng kết tháng kiểm tra Admin active/no-store. Quyền bảng lương Sales cũ không thay đổi.

DEC-087: allowlist ảnh tháng thêm đúng `amis-kim-huong` cho participant tích hợp, vẫn kiểm auth + Admin active trước đọc nguồn. Không cấp user/role cho nhân viên AMIS-only; không nới policy. AMIS đọc bằng session client, khoản theo Sales UUID bỏ qua khi chưa có profile; không fake UUID.

> Bổ sung DEC-084: ID tích hợp `salework-accounting-sales` chỉ dùng trong module Tổng kết tháng. Route ảnh vẫn kiểm auth → Admin đang hoạt động trước khi đọc cả hai nguồn; Sales nhận 403, anon 401, ID tích hợp không nằm trong allowlist nhận 400. Không tạo tài khoản đăng nhập, thay role, migration hoặc nới RLS.
> Status: ACTIVE | Phase: 2 (đã triển khai và kiểm chứng) | Last updated: 2026-08-07
> Nguồn sự thật cấp trên: BIKEFORCE_MASTER_SPEC.md → docs/11-decisions.md → tài liệu này

---

## 0. Phạm vi tài liệu

Tài liệu này trả lời đúng 6 yêu cầu của Master Spec §50: **permission matrix**, **auth flow**, **route protection**, **server protection**, **RLS**, **inactive account**, **session expiration** — cộng thêm mô hình 4 lớp phòng thủ, danh sách kịch bản tấn công IDOR và cách kiểm thử.

**Trạng thái thực tế (cập nhật Phase 2, 2026-08-07):** phần lớn tài liệu này **đã được triển khai và kiểm chứng thật**.

| Hạng mục | Trạng thái | Nơi triển khai |
|---|---|---|
| Lớp 1 — middleware refresh cookie + guard route/role | ✅ Đã có | `middleware.ts` |
| Lớp 2 — layout guard theo route group | ✅ Đã có | `app/(sales)/layout.tsx`, `app/(admin)/layout.tsx`, `features/auth/queries.ts` |
| Lớp 3 — Server Action tự validate Zod + auth | ✅ Đã có cho auth | `features/auth/actions.ts`, `lib/validation/auth.ts` |
| Lớp 4 — RLS policy | ✅ **Đã chạy thật** | `supabase/migrations/0004_rls_policies.sql` |
| §3.1 Đăng nhập (UC-01) | ✅ Đã có + kiểm chứng trên trình duyệt | `app/(auth)/login/page.tsx`, `features/auth/login-form.tsx` |
| §3.2 Đăng xuất (UC-02) | ✅ Đã có, có bước xác nhận | `features/auth/sign-out-button.tsx` |
| §3.3 Tạo tài khoản Sales (UC-17) | ⏳ **Phase 10** — chỉ trigger `handle_new_user()` đã sẵn sàng và đã test | — |
| §8 Tài khoản bị vô hiệu hoá | ✅ Đã có cả 3 thời điểm, đã kiểm chứng 6/6 | `signInAction`, `middleware.ts`, RLS |
| §10 Kịch bản IDOR 1–7 | ✅ Kịch bản 3, 4, 5, 6 đã có test tự động | `tests/rls/**` |

**Đã chạy thật:** `npm run build` exit 0 · `npm run typecheck` exit 0 · `npm run lint` exit 0 · `npm test` **80/80 PASS** (14 unit + 52 integration/DB + 14 RLS) · kiểm chứng luồng auth trên Chromium **32/32 PASS** ở 375px và 1440px · kiểm chứng tài khoản inactive **6/6 PASS**.

**Chưa triển khai:** §3.3 luồng Admin tạo tài khoản (Phase 10), §11.1 chính sách mật khẩu trên dashboard (Phase 12), và cơ chế buộc đổi mật khẩu lần đầu (vẫn **chưa chốt** — xem §3.3 ghi chú 6).

Liên quan trực tiếp:
- FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-023, FR-030, FR-031, FR-032
- BR-003, BR-009, BR-012, BR-013, BR-019, BR-020, BR-021, BR-022, BR-025
- NFR-004, NFR-005, NFR-006, NFR-010, NFR-014
- UC-01, UC-02, UC-11, UC-17, UC-18, UC-19
- DEC-004, DEC-005, DEC-006
- OQ-04, OQ-05, OQ-13, OQ-16 — xem §12

---

## 1. Nguyên tắc nền tảng (đọc trước khi code)

> **Master Spec §5:** *"Không coi việc ẩn nút/menu phía frontend là security."*
> **DEC-004:** *"RLS là biên giới bảo mật thật; middleware/layout chỉ là defense-in-depth và UX."*

1. **Ẩn nút KHÔNG phải là bảo mật.** Nếu một hành động chỉ bị chặn bằng cách không render nút, coi như hành động đó **không được bảo vệ**.
2. **Mọi quyền phải quy được về một policy RLS hoặc một guard server-side có thể chỉ tên.** Nếu không chỉ được, quyền đó chưa được thiết kế xong.
3. **Deny by default.** Bảng bật `enable row level security` **và** `force row level security`; không có policy nào ⇒ không ai làm gì được (NFR-004).
4. **Server không tin client.** Mọi Server Action tự kiểm tra `auth` + `role` + `ownership` + validate Zod, kể cả khi middleware đã chặn (NFR-006).
5. **`sales_id` không bao giờ lấy từ payload của client** — luôn lấy từ `auth.uid()` phía server.
6. **Service role key không bao giờ chạm tới client** (NFR-005, DEC-005) — xem §11.
7. **Lỗi trả về client phải là message an toàn**, chi tiết kỹ thuật chỉ ghi log server (NFR-014).

---

## 2. Actor, role và định danh

| Actor | Role trong DB | Nguồn định danh | Ghi chú |
|---|---|---|---|
| Sales | `user_role = 'SALES'` | `auth.users.id` → `profiles.id` | Người dùng chính, dùng điện thoại ngoài thị trường |
| Admin | `user_role = 'ADMIN'` | `auth.users.id` → `profiles.id` | Quản lý kinh doanh, quản lý tài khoản |
| Supabase Auth (GoTrue) | — | — | Identity provider: session, JWT, password |
| Supabase Postgres + RLS | — | — | **Biên giới bảo mật thật sự** |

- Enum: `create type public.user_role as enum ('ADMIN','SALES');`
- **Không có role thứ ba trong v1** — OQ-16 đã được trả lời: **chỉ 2 role** `ADMIN` và `SALES` (DEC-030).
- **Không có self-registration** (BR-012, FR-006). "Enable email signups" phải **tắt** trong Supabase Auth settings.
- Quan hệ 1-1 bắt buộc: mỗi `auth.users` row phải có đúng một `profiles` row, tạo bởi trigger `handle_new_user()`.
- `profiles.email` phải khớp `auth.users.email` và unique toàn hệ thống (BR-025).

**Admin đầu tiên** (bootstrap, không có UI — theo brief §17): tạo user bằng Supabase Dashboard, sau đó chạy đúng một lần trong SQL Editor: `update public.profiles set role = 'ADMIN' where email = '<admin-email-placeholder>';`. Ghi thành runbook trong `docs/09-deployment.md`, **không** code màn hình cho việc này.

---

## 3. Auth flow

### 3.1 Đăng nhập — UC-01, FR-001, FR-002, FR-004, FR-005

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant C as Trang /login
    participant SA as Server Action signInAction
    participant GT as Supabase Auth GoTrue
    participant MW as middleware.ts
    participant LY as Layout route group
    participant DB as Postgres profiles + RLS

    U->>C: Nhập email và mật khẩu
    C->>C: Validate Zod phía client, chỉ để UX
    C->>SA: submit form
    SA->>SA: Validate Zod phía server, bắt buộc
    SA->>GT: signInWithPassword email và password
    alt Sai email hoặc mật khẩu
        GT-->>SA: AuthApiError invalid_credentials
        SA-->>C: Email hoặc mật khẩu không đúng
        Note over SA,C: Không tiết lộ email có tồn tại hay không
    else Xác thực thành công
        GT-->>SA: access_token và refresh_token
        SA->>SA: Thư viện supabase-ssr ghi cookie httpOnly qua cookies API
        SA->>DB: select role, is_active from profiles where id = auth.uid
        DB-->>SA: role và is_active
        alt is_active = false
            SA->>GT: signOut và xoá cookie phiên
            SA-->>C: Tài khoản đã bị vô hiệu hoá, liên hệ Admin
            Note over SA,C: BR-009, FR-005
        else is_active = true
            SA-->>C: redirect theo role
            Note over SA,C: ADMIN đi /admin, SALES đi /sales/today
        end
    end

    C->>MW: Request tới route đã bảo vệ
    MW->>GT: getUser, xác minh chữ ký và refresh nếu sắp hết hạn
    GT-->>MW: user hợp lệ và cookie mới nếu vừa refresh
    MW->>DB: select role, is_active from profiles
    DB-->>MW: role và is_active
    MW-->>C: Cho đi tiếp kèm Set-Cookie nếu vừa refresh
    C->>LY: Render layout của route group
    LY->>DB: getUser và đọc lại role lần nữa
    DB-->>LY: role khớp với group
    LY-->>U: Render dashboard đúng role
```

**Các điểm bắt buộc trong triển khai:**

| # | Quy tắc | Lý do |
|---|---|---|
| 1 | Cookie phiên do `@supabase/ssr` quản lý, **httpOnly + Secure + SameSite=Lax**, không đọc được bằng JavaScript | Chống XSS lấy token |
| 2 | Ở server luôn dùng `supabase.auth.getUser()`, **không dùng** `getSession()` | `getSession()` chỉ đọc cookie, **không xác minh chữ ký** — có thể bị giả mạo |
| 3 | Thông báo lỗi đăng nhập là **một câu duy nhất** cho cả sai email lẫn sai mật khẩu | Chống user enumeration |
| 4 | `/login` là public nhưng nếu đã có phiên hợp lệ thì redirect ngay theo role | Brief §12 |
| 5 | Sau khi đăng nhập, redirect về `next` param nếu có và nếu là **đường dẫn nội bộ bắt đầu bằng `/`** | Chống open redirect |
| 6 | Cookie phiên **có thể bị chunk** thành nhiều mảnh khi vượt giới hạn ~4096 byte của trình duyệt; thư viện tự xử lý — không tự viết logic cookie | Tránh mất phiên trên Zalo webview (NFR-009) |

### 3.2 Đăng xuất — UC-02, FR-003

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant C as Trang tài khoản
    participant SA as Server Action signOutAction
    participant GT as Supabase Auth GoTrue
    participant MW as middleware.ts

    U->>C: Bấm Đăng xuất
    C->>U: Hiện hộp thoại xác nhận
    U->>C: Xác nhận
    C->>SA: submit form đăng xuất
    SA->>GT: signOut
    GT-->>SA: Phiên bị thu hồi phía server
    SA->>SA: Xoá toàn bộ cookie phiên qua cookies API
    SA->>SA: revalidatePath / để xoá cache RSC
    SA-->>C: redirect /login
    C->>MW: Request /login
    MW->>MW: Không còn phiên hợp lệ nhưng /login là public
    MW-->>U: Hiển thị màn hình đăng nhập
```

**Bắt buộc:** `signOut()` phải chạy trong Server Action (không phải client-only) để cookie httpOnly thực sự bị xoá ở phía server; kèm `revalidatePath('/')` để không còn RSC cache chứa dữ liệu của người vừa đăng xuất. Có `confirmation-dialogs` theo quy tắc UX ở `docs/05-ui-ux-design.md`.

### 3.3 Tạo tài khoản Sales — UC-17, FR-030, BR-012

```mermaid
sequenceDiagram
    autonumber
    actor A as Admin
    participant UI as Trang /admin/sales/new
    participant SA as Server Action createSalesAccount
    participant G as Guard requireAdmin
    participant ADM as lib/supabase/admin.ts service role
    participant GT as Supabase Auth GoTrue
    participant TR as Trigger handle_new_user
    participant P as Bảng public.profiles
    actor S as Sales mới

    A->>UI: Nhập email, mật khẩu tạm, họ tên, phone, mã NV
    UI->>SA: submit form
    SA->>SA: Validate Zod createSalesAccountSchema
    SA->>G: Kiểm tra có phiên, role = ADMIN, is_active = true
    G-->>SA: Đạt
    SA->>ADM: auth.admin.createUser
    ADM->>GT: Tạo user với email_confirm true và user_metadata
    Note over ADM,GT: user_metadata gồm full_name, phone, employee_code, role SALES
    GT->>GT: Insert vào auth.users
    GT->>TR: AFTER INSERT ON auth.users
    TR->>P: Insert profiles từ raw_user_meta_data
    Note over TR,P: SECURITY DEFINER, bỏ qua RLS một cách có chủ đích
    P-->>TR: OK
    GT-->>ADM: Trả về user id
    ADM-->>SA: user id
    SA->>SA: revalidatePath /admin/sales
    SA-->>UI: Thành công, hiển thị mật khẩu tạm đúng một lần
    A-->>S: Bàn giao email và mật khẩu tạm ngoài hệ thống
    S->>GT: Đăng nhập lần đầu bằng mật khẩu tạm
    GT-->>S: Phiên hợp lệ
    S->>S: Bị điều hướng sang màn hình đổi mật khẩu bắt buộc
```

**Ghi chú bắt buộc:**

1. **Self-signup bị tắt ở tầng cấu hình Supabase** (BR-012, FR-006): trong Auth settings phải **tắt "Enable email signups"**. Đây là cấu hình dashboard, không phải code — phải ghi vào checklist `docs/09-deployment.md`. Chỉ tắt UI đăng ký ở frontend là **không đủ**, vì endpoint `/auth/v1/signup` vẫn mở với anon key.
2. **Không cấp INSERT policy trên `profiles` cho role `authenticated`.** Dòng `profiles` chỉ sinh ra bởi trigger `handle_new_user()` chạy `SECURITY DEFINER`. Đây là lý do bảng vẫn an toàn dù không có INSERT policy nào.
3. **`auth.admin.createUser` là con đường duy nhất dùng service role key**, chạy trong `lib/supabase/admin.ts` có `import 'server-only'` (DEC-005). Client admin **không bao giờ** được dùng để đọc/ghi `daily_reports`.
4. **`email_confirm: true`** để tài khoản do Admin tạo không cần bấm link xác nhận email (brief §17 — tắt email confirmation cho tài khoản do Admin tạo).
5. **Mật khẩu tạm hiển thị đúng một lần** trên màn hình sau khi tạo, không lưu lại, không gửi email, không ghi log. Admin bàn giao ngoài hệ thống.
6. **Buộc đổi mật khẩu ở lần đăng nhập đầu — ĐỀ XUẤT, CHƯA TRIỂN KHAI.** Schema ở `docs/02-database-design.md` hiện **không có** cột đánh dấu trạng thái này. Hai phương án khả dĩ: (a) cờ trong `auth.users.user_metadata` do Server Action tự quản lý; (b) thêm một cột boolean vào `profiles`. **Chưa chốt** — phải quyết trước khi viết migration Phase 2 và ghi thành một DEC mới trong `docs/11-decisions.md`. Liên quan ISSUE-001. Không được tự ý thêm cột khi viết migration mà không có DEC.

---

## 4. Permission matrix

Ký hiệu: **Có** = được phép · **Không** = bị từ chối · **Có\*** = được phép nhưng có điều kiện, xem cột ghi chú · **N/A** = không áp dụng cho role đó trong v1.

Cột **"Chặn ở đâu (thật sự)"** phải chỉ đúng tên policy RLS hoặc tên guard server-side. Nếu một dòng không chỉ được tên, dòng đó chưa được thiết kế xong.

| # | Capability | UC / FR / BR | ADMIN | SALES | Chặn ở đâu (thật sự) | Status |
|---|---|---|---|---|---|---|
| 1 | View own report | UC-10, FR-022 | N/A | **Có** | RLS `reports_select_own_or_admin` — `sales_id = auth.uid()` | APPROVED |
| 2 | View all reports | UC-13/UC-14, FR-025/FR-027, BR-003 | **Có** | **Không** | RLS `reports_select_own_or_admin` — nhánh `(select public.is_admin())` | APPROVED |
| 3 | Create morning report | UC-04, FR-008, BR-021 | **Không** | **Có\*** | RLS `reports_insert_own_today` + guard `requireActiveSales` trong `saveMorningReport` | **APPROVED** (Admin), **OQ-12** (chỉ ngày hôm nay) |
| 4 | Edit morning report | UC-05, FR-012, BR-019 | **Không** | **Có\*** | RLS `reports_update_own_open` — `USING status = 'MORNING_SUBMITTED'` + trigger `guard_report_transition` | **APPROVED** |
| 5 | Complete evening report | UC-06, FR-014/FR-015, BR-007/BR-008 | **Không** | **Có\*** | RLS `reports_update_own_open` + CHECK `ck_completed_requires_actuals` | **APPROVED** |
| 6 | Edit after `COMPLETED` | UC-06, BR-019 | **Không** | **Không** | Không policy nào khớp: `reports_update_own_open` có `USING ... status = 'MORNING_SUBMITTED'` ⇒ báo cáo tự khoá sau khi hoàn tất | **APPROVED** (OQ-04) |
| 7 | Delete report | BR-013 | **Không** | **Không** | **Không cấp DELETE policy** trên `daily_reports` cho `authenticated` | **APPROVED** (OQ-13) |
| 8 | Export own image 9:16 | UC-08, FR-017/FR-018, BR-002 | N/A | **Có\*** | Route Handler `GET /api/reports/[id]/share-image`: đọc qua RLS + kiểm tra `status = 'COMPLETED'` | APPROVED |
| 9 | Export any image 9:16 | BR-022 | **Có** | **Không** | Cùng route handler; quyền đọc do RLS quyết định, Sales khác chủ ⇒ 0 rows ⇒ 404 | APPROVED |
| 10 | View own history | UC-09, FR-021 | N/A | **Có** | RLS `reports_select_own_or_admin` + filter `sales_id = auth.uid()` ở service layer | APPROVED |
| 11 | View team dashboard | UC-12, FR-024, AF-01/AF-02 | **Có** | **Không** | Middleware chặn `/admin/*` + layout `(admin)` + RLS `is_admin()` trên mọi truy vấn tổng hợp | APPROVED |
| 12 | Filter / search reports | UC-13, FR-025/FR-026 | **Có** | **Có\*** | ADMIN: `is_admin()` ⇒ toàn đội. SALES: chỉ filter tháng trên dữ liệu của chính mình (FR-021); RLS lọc trước, filter chỉ thu hẹp thêm | APPROVED |
| 13 | View analytics tháng | UC-15, FR-028, AF-05 | **Có** | **Không** | Middleware + layout `(admin)` + RLS `is_admin()` | APPROVED |
| 14 | View sales performance | UC-16, FR-029, AF-06 | **Có** | **Không** | Middleware + layout `(admin)` + RLS `is_admin()` (đọc cả `profiles` lẫn `daily_reports`) | APPROVED |
| 15 | Create sales account | UC-17, FR-030, BR-012 | **Có** | **Không** | Guard `requireAdmin` trong `createSalesAccount` + service role client `server-only`; **không có INSERT policy** cho `authenticated` trên `profiles` | APPROVED |
| 16 | Edit sales profile (người khác) | UC-18, FR-031 | **Có** | **Không** | RLS `profiles_update_admin` — `(select public.is_admin())` ở cả USING và WITH CHECK | APPROVED |
| 17 | Activate / deactivate account | UC-19, FR-032, BR-009 | **Có** | **Không** | RLS `profiles_update_admin` + trigger `guard_profile_self_update` chặn non-admin đổi `is_active` | APPROVED |
| 18 | Change own password | UC-11, FR-023 | **Có** | **Có** | Supabase Auth `updateUser`, chỉ tác động lên chính `auth.uid()` của phiên hiện tại — không đi qua RLS bảng `public` | APPROVED |
| 19 | Change own name / phone / employee_code | UC-11, **DEC-063** | **KHÔNG** (không có UI, chặn ở Server Action) | **CÓ** — `/admin/account` | RLS `profiles_update_self` + trigger `guard_profile_self_update` chặn `role`, `is_active`, `email`, `id`. Ràng buộc **chỉ-Admin** ép ở `updateOwnProfileAction`, KHÔNG ở RLS | **APPROVED — PHASE 14** (DEC-063), xem ghi chú (b) |
| 20 | Change role | UC-18, OQ-16 | **Có\*** | **Không** | ADMIN: về mặt DB `profiles_update_admin` cho phép. SALES: trigger `guard_profile_self_update` chặn tuyệt đối | **APPROVED**; v1 UI không expose đổi role |

**Ghi chú:**

- **(a)** Dòng 3/4/5 ghi ADMIN = **Không** theo BR-020 (*"Admin không tạo/sửa nội dung số liệu báo cáo của Sales trong v1"*). Master Spec §50 nêu ví dụ "Optional" cho Admin ở hai dòng này — brief chốt là **Không** cho v1 và treo ở **OQ-05**. Nếu OQ-05 trả lời "Có", phải bổ sung policy UPDATE cho admin **và** audit log AF-12 trước khi bật (ISSUE-007).
- **(b)** Dòng 19 — **ĐÃ ĐỔI Ở PHASE 14 (DEC-063), đọc kỹ vì hai vai nay khác nhau:**
  - **Admin CÓ form sửa** tại `/admin/account` (`OwnProfileForm`): `full_name`, `phone`,
    `employee_code`. Lý do: không màn hình nào khác sửa được hồ sơ Admin — UC-18 lọc
    `role = 'SALES'` — nên câu "hãy liên hệ Admin" của bản cũ là bảo Admin liên hệ chính mình.
  - **Sales KHÔNG có form sửa.** `/sales/account` giữ nguyên `ProfileCard` chỉ đọc: hồ sơ Sales do
    Admin quản lý (UC-18, FR-031), và họ tên / mã NV đi thẳng vào ảnh báo cáo gửi khách.
  - ⚠ **Luật "chỉ Admin" KHÔNG nằm ở RLS.** `profiles_update_self` có từ Phase 2 và cho **mọi vai**
    sửa dòng của chính mình. Ràng buộc vai được ép ở Server Action `updateOwnProfileAction`
    (`profile.role !== 'ADMIN'` → `FORBIDDEN`). Có bài test trong `tests/rls/profiles.rls.test.ts`
    khoá đúng sự thật này lại — đừng bỏ dòng kiểm vai với lý do "RLS lo rồi".
  - **Hệ quả còn lại, đã biết và chấp nhận:** Sales gọi thẳng PostgREST bằng token của mình vẫn đổi
    được `full_name` của chính họ. Đây là lệch luật nghiệp vụ, **không** phải leo thang quyền — nhóm
    cột nguy hiểm (`role`, `is_active`, `email`, `id`) vẫn bị trigger chặn. Muốn bịt nốt thì siết
    `profiles_update_self` xuống chỉ còn Admin bằng migration `0009`; **chưa làm**, và phải là một
    DEC riêng vì siết RLS là thay đổi biên giới bảo mật.
- **(c)** Dòng 1 và 8/10 ghi ADMIN = **N/A** vì Admin không tạo báo cáo trong v1 (BR-020) nên không có "báo cáo của chính mình". Về mặt policy, `reports_select_own_or_admin` vẫn khớp nhánh `is_admin()` nên không có lỗi kỹ thuật.
- **(d)** Mọi dòng "Không" đều phải có test tương ứng ở §10 — quyền bị từ chối mà không có test thì coi như chưa được bảo vệ.

---

## 5. Bốn lớp enforcement

```mermaid
flowchart TD
    REQ["Request từ trình duyệt kèm cookie phiên"] --> L1
    L1["Lớp 1 — middleware.ts<br/>refresh token và chặn route theo role"]
    L1 -->|"Không đạt"| R1["Redirect /login hoặc về dashboard đúng role"]
    L1 -->|"Đạt"| L2["Lớp 2 — layout.tsx của route group<br/>getUser và đọc lại role phía server"]
    L2 -->|"Không đạt"| R2["redirect hoặc notFound"]
    L2 -->|"Đạt"| L3["Lớp 3 — Server Action / Route Handler<br/>Zod, requireUser, requireRole, ownership"]
    L3 -->|"Không đạt"| R3["Trả message an toàn cho client, log chi tiết ở server"]
    L3 -->|"Đạt"| L4["Lớp 4 — Postgres RLS<br/>policy USING và WITH CHECK"]
    L4 -->|"Không khớp policy"| R4["0 rows hoặc lỗi 42501 new row violates row-level security"]
    L4 -->|"Khớp policy"| OK["Dữ liệu được đọc hoặc ghi"]
```

### 5.1 Vì sao chỉ lớp 4 là biên giới thật

```mermaid
flowchart LR
    UIX["Người dùng bình thường đi qua UI"] --> L1["Lớp 1 middleware"]
    L1 --> L2["Lớp 2 layout"]
    L2 --> L3["Lớp 3 Server Action"]
    L3 --> L4["Lớp 4 RLS — biên giới bảo mật thật"]
    ATK["Kẻ tấn công gọi supabase-js trực tiếp từ DevTools bằng anon key"] --> L4
    CURL["Kẻ tấn công gọi thẳng PostgREST bằng curl kèm cookie"] --> L4
    L4 --> DATA[("daily_reports và profiles")]
```

**Lớp 1, 2, 3 có thể bị đi vòng.** `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY` **nằm trong bundle client** — đó là thiết kế đúng, không phải rò rỉ. Bất kỳ ai mở DevTools đều có thể tạo một `createClient` mới và gọi thẳng vào Supabase, **không đi qua Next.js**. Lúc đó middleware, layout và Server Action đều **không tồn tại** trong đường đi. **Chỉ RLS còn đứng đó.**

Vì vậy: **ẩn nút KHÔNG phải là bảo mật** (Master Spec §5). Lớp 1–3 tồn tại để (a) trải nghiệm tốt — không cho người dùng đi vào trang trống rồi mới báo lỗi, (b) phòng thủ nhiều lớp — nếu một policy bị viết sai, các lớp trên vẫn giảm thiệt hại.

### 5.2 Lớp 1 — middleware route guard

**File:** `middleware.ts` ở gốc dự án — **đã triển khai ở Phase 2**, cập nhật ở Phase 6 (DEC-039).

Nhiệm vụ, đúng thứ tự:
1. Tạo Supabase server client từ `request.cookies` bằng `@supabase/ssr`.
2. Gọi `supabase.auth.getUser()` — **đây chính là bước silent refresh** (§9).
3. Nếu **không có user** và route không public ⇒ redirect `/login?next=<pathname>` — **trừ route API**, xem khung bên dưới.
4. Nếu **có user** ⇒ đọc `role` và `is_active` từ `profiles`.
5. `is_active = false` ⇒ `signOut()` + redirect `/login` kèm thông báo (§8) — **trừ route API**.
6. Sai role so với prefix route ⇒ redirect về dashboard đúng role (**không** hiện 403 để tránh lộ cấu trúc route).
7. Trả về **đúng đối tượng response** mà thư viện đã gắn cookie vào.

> ⚠ **Route API trả MÃ TRẠNG THÁI, không trả redirect — DEC-039, ISSUE-015 (Phase 6).**
>
> `isApiPath(pathname)` (ở `lib/auth/routes.ts`) tách hai nhánh này. Với đường dẫn dưới `/api/`:
>
> | Tình huống | Trang thường | Route API |
> |---|---|---|
> | Chưa đăng nhập | `307` → `/login?next=…` | **`401`** + `{ code: 'UNAUTHENTICATED', message }` |
> | Hồ sơ mất / `is_active = false` (BR-009) | `307` → `/login?reason=deactivated` | **`403`** + `{ code: 'ACCOUNT_DISABLED', message }` |
>
> Lý do là một lỗi đã xảy ra thật: `fetch()` **tự đi theo redirect**, nên client nhận HTML trang đăng nhập kèm `status = 200` và lưu nó thành một file `.png` hỏng mà không báo lỗi gì. Chi tiết đầy đủ ở `docs/12 § ISSUE-015`.
>
> Cả hai nhánh đều đi qua `jsonPreservingCookies()` để **giữ cookie vừa refresh**, đúng như nhánh redirect — bỏ bước đó là làm hỏng silent refresh.

**Ba lỗi kinh điển phải tránh** (ghi lại để không phải debug lại ở Phase 2):

| Lỗi | Hậu quả | Cách đúng |
|---|---|---|
| Chèn code giữa `createServerClient` và `getUser()` | Phiên bị mất ngẫu nhiên, người dùng bị đăng xuất bất chợt | Không chèn gì vào giữa hai lời gọi này |
| Tạo `NextResponse` mới rồi trả về, bỏ response gốc | Cookie vừa refresh bị mất ⇒ vòng lặp refresh vô hạn | Trả đúng response mà thư viện đã ghi cookie, hoặc copy toàn bộ cookie sang response mới |
| Dùng `getSession()` thay cho `getUser()` | Chỉ đọc cookie, **không xác minh chữ ký** ⇒ có thể bị giả mạo | Ở phía server luôn dùng `getUser()` |

**Bảng route protection** (nguồn: brief §12 Page Map):

| Route | Ai được vào | Middleware làm gì | Layout kiểm tra thêm |
|---|---|---|---|
| `/` | Bất kỳ ai đã đăng nhập | Chưa đăng nhập ⇒ `/login`; đã đăng nhập ⇒ redirect theo role | — |
| `/login` | Public | Đã có phiên hợp lệ ⇒ redirect theo role | — |
| `/sales/today` | SALES | Cần phiên + `role = 'SALES'` | `app/(sales)/layout.tsx` |
| `/sales/today/morning` | SALES | Như trên | `app/(sales)/layout.tsx` |
| `/sales/today/evening` | SALES | Như trên | `app/(sales)/layout.tsx` |
| `/sales/history` | SALES | Như trên | `app/(sales)/layout.tsx` |
| `/sales/reports/[id]` | SALES (chủ report) | Như trên; **quyền trên từng `id` do RLS quyết định**, không phải middleware | `app/(sales)/layout.tsx` + `notFound()` khi query trả 0 rows |
| `/sales/account` | SALES | Như trên | `app/(sales)/layout.tsx` |
| `/admin` | ADMIN | Cần phiên + `role = 'ADMIN'` | `app/(admin)/layout.tsx` |
| `/admin/reports` | ADMIN | Như trên | `app/(admin)/layout.tsx` |
| `/admin/reports/[id]` | ADMIN | Như trên | `app/(admin)/layout.tsx` |
| `/admin/analytics` | ADMIN | Như trên | `app/(admin)/layout.tsx` |
| `/admin/sales` | ADMIN | Như trên | `app/(admin)/layout.tsx` |
| `/admin/sales/new` | ADMIN | Như trên | `app/(admin)/layout.tsx` |
| `/admin/sales/[id]` | ADMIN | Như trên | `app/(admin)/layout.tsx` |
| `/admin/account` | ADMIN | Như trên | `app/(admin)/layout.tsx` |
| `/api/reports/[id]/share-image` | SALES chủ report + ADMIN | Cần phiên; **không** phân biệt role ở middleware. Thiếu phiên ⇒ **401 JSON**, không redirect (DEC-039) | Route handler tự kiểm tra: RLS đọc + `status = 'COMPLETED'` |

> **Quan trọng:** `middleware` **không** kiểm tra được quyền trên từng `[id]` — nó không biết report đó của ai. Quyền cấp dòng **chỉ** do RLS quyết định. Matcher của middleware phải **bao gồm** `/api/*` (trừ static assets `_next/static`, `_next/image`, `favicon.ico`, file ảnh) để route handler xuất ảnh cũng được refresh cookie.
>
> `requiredRoleForPath('/api/…')` trả `null` — và đó là câu trả lời **đúng**, không phải thiếu sót: cả Sales chủ báo cáo lẫn Admin đều được gọi route này (BR-022), nên middleware không có căn cứ nào để chặn theo vai. Đã kiểm chứng thật ngày 2026-08-08: Admin gọi route với `id` báo cáo của Sales → **200**, ảnh đúng `1080×1920`.

### 5.3 Lớp 2 — kiểm tra role trong layout của route group

Mỗi route group có `layout.tsx` là **Server Component** tự kiểm tra lại, không tin middleware:

```ts
// app/(admin)/layout.tsx — ĐỀ XUẤT, CHƯA TRIỂN KHAI
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await requireRole('ADMIN'); // redirect('/login') hoặc redirect('/sales/today')
  return <AdminShell profile={profile}>{children}</AdminShell>;
}
```

Lý do phải lặp lại kiểm tra dù middleware đã làm:
- Middleware chạy ở edge, có thể bị bỏ qua nếu `matcher` cấu hình sai hoặc bị sửa nhầm sau này.
- Layout là nơi **đọc dữ liệu** cho toàn bộ group; nếu role sai mà layout vẫn render thì đã lộ dữ liệu trước khi RLS kịp chặn ở query con.
- Đây là chỗ đặt `notFound()`/`redirect()` cho trải nghiệm đúng, thay vì màn hình lỗi thô.

Mỗi group cũng phải có `loading.tsx`, `error.tsx`, `not-found.tsx` (brief §12, Master Spec §33).

### 5.4 Lớp 3 — kiểm tra tường minh trong Server Action / Route Handler

**Mọi** Server Action bắt đầu bằng đúng thứ tự này (NFR-006):

```ts
// features/<X>/actions.ts — ĐỀ XUẤT, CHƯA TRIỂN KHAI
'use server';

export async function saveMorningReport(_prev: ActionState, formData: FormData): Promise<ActionState> {
  // 1) AUTH — phiên hợp lệ, đã xác minh chữ ký
  const user = await requireUser();                 // không có phiên ⇒ { ok:false, code:'AUTH_EXPIRED' }

  // 2) ROLE — đúng vai
  const profile = await requireRole('SALES');       // sai vai ⇒ { ok:false, code:'FORBIDDEN' }

  // 3) ACTIVE — BR-009
  if (!profile.is_active) return fail('ACCOUNT_DISABLED');

  // 4) VALIDATE — Zod phía server, luôn luôn
  const parsed = morningReportSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return failValidation(parsed.error);

  // 5) OWNERSHIP — sales_id LẤY TỪ SESSION, KHÔNG LẤY TỪ FORM
  const payload = { ...parsed.data, sales_id: user.id, report_date: getVietnamToday() };

  // 6) GHI — qua supabase server client (anon key), CHỊU RLS
  const { error } = await supabase.from('daily_reports').insert(payload);

  // 7) LỖI — log chi tiết ở server, trả message an toàn cho client (NFR-014)
  if (error) { console.error('[saveMorningReport]', error); return mapDbError(error); }

  revalidatePath('/sales/today');
  return { ok: true };
}
```

Quy tắc cứng của lớp 3:

1. **`sales_id` luôn `= user.id` lấy từ session.** Nếu form có gửi `sales_id`, **bỏ qua nó** — Zod schema không được khai báo trường này (xem §10, kịch bản 3).
2. **Server Action luôn dùng `lib/supabase/server.ts` (anon key)** để mọi thao tác vẫn chịu RLS. **Không** dùng `lib/supabase/admin.ts` cho `daily_reports` (DEC-005).
3. Chỉ 3 action được phép dùng admin client: `createSalesAccount` (UC-17), `updateSalesProfile` khi phải đổi email trong `auth.users` (UC-18), `resetSalesPassword` nếu triển khai (UC-19 phạm vi liên quan) — tất cả đều đứng sau `requireAdmin`.
4. **Route Handler `GET /api/reports/[id]/share-image`** kiểm tra tuần tự: có phiên ⇒ đọc report **qua RLS** ⇒ 0 rows thì trả **404** (không phải 403, để không xác nhận là report có tồn tại) ⇒ `status !== 'COMPLETED'` thì trả **403** kèm message theo BR-002 ⇒ mới render `ImageResponse`. Header `Cache-Control: private, no-store`.
5. **Không bao giờ trả nguyên `error.message` của Postgres cho client** — có thể lộ tên bảng/cột/constraint (NFR-014).

---

## 6. RLS — chi tiết từng policy

**Thiết lập chung cho cả hai bảng:**

```sql
alter table public.profiles       enable row level security;
alter table public.profiles       force  row level security;
alter table public.daily_reports  enable row level security;
alter table public.daily_reports  force  row level security;
```

`force row level security` bắt buộc vì nó áp policy **cả với owner của bảng** — không cho một migration hay một job chạy bằng owner vô tình đi vòng qua policy.

### 6.1 Hàm hỗ trợ

```sql
create or replace function public.vn_today()
returns date language sql stable as $$
  select (now() at time zone 'Asia/Ho_Chi_Minh')::date
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer
set search_path = public, pg_temp as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'ADMIN' and is_active
  )
$$;

create or replace function public.is_active_sales()
returns boolean language sql stable security definer
set search_path = public, pg_temp as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'SALES' and is_active
  )
$$;
```

**Hai điều bắt buộc (DEC-006):**

1. **`SECURITY DEFINER`.** Policy trên `profiles` mà gọi một hàm truy vấn chính `profiles` **sẽ đệ quy vô hạn** nếu hàm chạy `SECURITY INVOKER`. `SECURITY DEFINER` khiến truy vấn bên trong hàm không bị áp lại policy ⇒ cắt đệ quy.
2. **`set search_path = public, pg_temp`.** Không đặt thì hàm `SECURITY DEFINER` có thể bị chiếm quyền bằng cách tạo schema/hàm trùng tên trong `search_path`.
3. Trong policy phải viết **`(select public.is_admin())`** chứ không phải `public.is_admin()`. Bọc trong `select` khiến Postgres nâng thành **InitPlan**, đánh giá **một lần cho cả câu lệnh** thay vì một lần cho **mỗi dòng** — đây là khác biệt hiệu năng lớn khi Admin quét cả tháng (ISSUE-005).

### 6.2 Policy trên `public.profiles`

| Op | Policy | Biểu thức | Ngữ nghĩa tiếng Việt | Chặn được đòn nào |
|---|---|---|---|---|
| SELECT | `profiles_select_self_or_admin` | USING: `id = (select auth.uid()) OR (select public.is_admin())` | "Bạn chỉ đọc được hồ sơ của chính bạn, trừ khi bạn là Admin đang hoạt động." | Sales liệt kê toàn bộ nhân sự: email, phone, mã NV của đồng nghiệp — rò rỉ dữ liệu cá nhân |
| INSERT | *không cấp* | — | "Không ai tự tạo được hồ sơ. Hồ sơ chỉ sinh ra từ trigger `handle_new_user()` khi Admin tạo user." | Tự tạo hồ sơ role ADMIN; tự đăng ký vòng qua BR-012 |
| UPDATE | `profiles_update_self` | USING: `id = (select auth.uid())` · WITH CHECK: `id = (select auth.uid())` | "Bạn chỉ sửa được hồ sơ của chính bạn, và sau khi sửa nó vẫn phải là hồ sơ của bạn." | Sửa hồ sơ người khác; và WITH CHECK chặn thủ thuật "sửa dòng của mình thành `id` của người khác" |
| UPDATE | `profiles_update_admin` | USING + WITH CHECK: `(select public.is_admin())` | "Admin đang hoạt động sửa được mọi hồ sơ." | (Đây là policy cấp quyền, không phải chặn — nhưng `is_admin()` yêu cầu `is_active` nên Admin bị vô hiệu hoá mất quyền ngay lập tức) |
| DELETE | *không cấp* | — | "Không ai xoá được hồ sơ qua API." | Xoá tài khoản để phá dữ liệu; xoá hồ sơ khiến `daily_reports` mồ côi (đã có `ON DELETE RESTRICT` chặn thêm một lớp) |

**Trigger đi kèm — `guard_profile_self_update()` BEFORE UPDATE ON `profiles`:** chặn người không phải Admin đổi `role`, `is_active`, `email`, `id`.

> **Vì sao cần trigger dù đã có policy:** `profiles_update_self` cho phép Sales `UPDATE` **dòng của chính mình** — nhưng RLS không phân biệt **cột**. Không có trigger, Sales hoàn toàn có thể chạy `update profiles set role='ADMIN' where id = auth.uid()` và **policy sẽ cho qua** vì `id` vẫn là của họ. Trigger là thứ duy nhất chặn leo thang đặc quyền ở đây (§10, kịch bản 5).

### 6.3 Policy trên `public.daily_reports`

| Op | Policy | Biểu thức | Ngữ nghĩa tiếng Việt | Chặn được đòn nào |
|---|---|---|---|---|
| SELECT | `reports_select_own_or_admin` | USING: `sales_id = (select auth.uid()) OR (select public.is_admin())` | "Bạn chỉ đọc được báo cáo do chính bạn tạo, trừ khi bạn là Admin đang hoạt động." | **BR-003 / IDOR đọc**: Sales A đoán/nhặt `id` báo cáo của Sales B — trả **0 rows**, không phải lỗi quyền, nên không lộ cả sự tồn tại của bản ghi |
| INSERT | `reports_insert_own_today` | WITH CHECK: `sales_id = (select auth.uid()) AND (select public.is_active_sales()) AND report_date = public.vn_today() AND status = 'MORNING_SUBMITTED'` | "Bạn chỉ tạo được báo cáo mang tên chính bạn, khi tài khoản còn hoạt động, đúng ngày hôm nay theo giờ Việt Nam, và luôn bắt đầu ở trạng thái đầu ngày." | 4 đòn cùng lúc: (1) ghi báo cáo hộ/đổ vấy cho người khác; (2) tài khoản đã bị vô hiệu hoá vẫn ghi được — BR-009; (3) nhập bù ngày cũ hoặc ngày tương lai — BR-021/BR-016; (4) tạo thẳng bản ghi `COMPLETED` bỏ qua vòng đời — BR-008 |
| UPDATE | `reports_update_own_open` | USING: `sales_id = (select auth.uid()) AND (select public.is_active_sales()) AND status = 'MORNING_SUBMITTED'` · WITH CHECK: `sales_id = (select auth.uid())` | "Bạn chỉ sửa được báo cáo của chính bạn, khi tài khoản còn hoạt động, và **chỉ khi nó chưa hoàn tất**. Sau khi sửa, nó vẫn phải mang tên bạn." | Sửa báo cáo người khác; sửa số liệu **sau khi đã hoàn tất và đã gửi ảnh lên Zalo** — BR-019; đổi chủ sở hữu bản ghi bằng cách set `sales_id` mới |
| DELETE | *không cấp* | — | "Không ai xoá được báo cáo. Dữ liệu chỉ tiến tới." | Xoá báo cáo kém để làm đẹp số liệu — BR-013 |

**Cơ chế tự khoá (quan trọng, phải hiểu đúng):** `reports_update_own_open` cho phép cập nhật khi `USING` khớp — tức khi bản ghi **đang** ở `MORNING_SUBMITTED`. `WITH CHECK` **không** ràng buộc `status`, nên bản cập nhật được phép **chuyển sang `COMPLETED`**. Nhưng ngay sau đó, mọi lần `UPDATE` tiếp theo đều thất bại `USING` vì `status` đã là `COMPLETED` ⇒ **báo cáo tự khoá vĩnh viễn sau một lần hoàn tất**. Đây chính là phương án mặc định của BR-019/OQ-04(a). **Nếu OQ-04 trả lời khác thì policy này phải viết lại** — ví dụ phương án (b) cần thêm `AND report_date = public.vn_today()` vào `USING` và bỏ điều kiện `status`.

**Trigger đi kèm — `guard_report_transition()` BEFORE UPDATE ON `daily_reports`:** chặn đổi `sales_id`, chặn đổi `report_date`, chặn `COMPLETED → MORNING_SUBMITTED`.

> **Vì sao cần trigger dù đã có policy:** RLS `WITH CHECK` chỉ nhìn **giá trị sau khi sửa**, không so sánh với **giá trị trước khi sửa**. Chỉ trigger mới đọc được cả `OLD` lẫn `NEW` để phát hiện "dòng này vừa bị đổi ngày báo cáo" hoặc "vừa bị quay ngược trạng thái".

### 6.4 Bảng tóm tắt "policy nào chặn được gì"

| Rủi ro | Policy / cơ chế chặn | Business rule |
|---|---|---|
| Đọc báo cáo người khác | `reports_select_own_or_admin` | BR-003 |
| Ghi báo cáo hộ người khác | `reports_insert_own_today` WITH CHECK `sales_id = auth.uid()` | BR-003 |
| Trùng báo cáo trong một ngày | `uq_daily_reports_sales_date` UNIQUE | BR-001 |
| Nhập bù ngày cũ / ngày tương lai | `reports_insert_own_today` + CHECK `ck_report_not_future` | BR-021, BR-016 |
| Hoàn tất mà thiếu số liệu thực đạt | CHECK `ck_completed_requires_actuals` | BR-007, BR-008 |
| Quay ngược trạng thái | `guard_report_transition()` | BR-008 |
| Sửa sau khi đã hoàn tất | `reports_update_own_open` USING `status = 'MORNING_SUBMITTED'` | BR-019 |
| Xoá báo cáo | Không có DELETE policy | BR-013 |
| Tài khoản bị vô hiệu hoá vẫn ghi | `is_active_sales()` trong INSERT/UPDATE policy | BR-009 |
| Sales tự nâng quyền lên ADMIN | `guard_profile_self_update()` | Master Spec §5 |
| Xuất ảnh khi chưa `COMPLETED` | Kiểm tra trong route handler | BR-002 |

---

## 7. Bộ ba Supabase client — dùng đúng chỗ

| Client | File | Key | Chịu RLS | Dùng cho |
|---|---|---|---|---|
| Browser | `lib/supabase/client.ts` | anon | **Có** | Chỉ auth UI phía client; realtime không dùng ở v1 |
| Server | `lib/supabase/server.ts` | anon + `cookies()` | **Có** | **Đường dữ liệu chính**: RSC đọc, Server Action ghi, Route Handler xuất ảnh |
| Admin | `lib/supabase/admin.ts` | **service role** | **KHÔNG** | **Chỉ** `auth.admin.createUser` / `auth.admin.updateUserById` trong UC-17/18/19 |

**Quy tắc tuyệt đối (DEC-005):** admin client **không bao giờ** được dùng để đọc/ghi `daily_reports`. Nó bỏ qua RLS hoàn toàn — mọi bug logic trong Server Action sẽ trở thành lỗ hổng dữ liệu toàn hệ thống. File `lib/supabase/admin.ts` mở đầu bằng `import 'server-only';` để build **thất bại ngay** nếu có ai đó import nhầm vào Client Component.

---

## 8. Tài khoản bị vô hiệu hoá (`is_active = false`) — BR-009, FR-005, UC-19

### 8.1 Ba thời điểm khác nhau, ba cơ chế khác nhau

| Thời điểm | Cơ chế | Người dùng thấy gì |
|---|---|---|
| **Đang đăng nhập** | `signInAction` sau khi `signInWithPassword` thành công thì đọc `profiles.is_active`; nếu `false` ⇒ gọi ngay `signOut()`, xoá cookie, không redirect vào app | Ở lại `/login`, thấy thông báo: **"Tài khoản của bạn đã bị vô hiệu hoá. Vui lòng liên hệ Admin."** — không phải "sai mật khẩu", vì họ nhập đúng và cần biết đúng lý do |
| **Giữa phiên** (đang dùng thì bị Admin tắt) | Middleware đọc `is_active` ở **mỗi request** ⇒ phát hiện `false` ⇒ `signOut()` + `redirect('/login?reason=deactivated')` | Ở thao tác điều hướng kế tiếp bị đưa về `/login` kèm đúng thông báo trên. **Không** hiện màn hình trắng, **không** hiện lỗi kỹ thuật |
| **Khi ghi dữ liệu** | RLS: `reports_insert_own_today` và `reports_update_own_open` đều gọi `(select public.is_active_sales())` ⇒ trả `false` ⇒ INSERT bị từ chối, UPDATE khớp 0 dòng | Server Action nhận lỗi và trả message an toàn: **"Tài khoản của bạn đã bị vô hiệu hoá, không thể lưu báo cáo."** Form **không bị reset** (§9.4) |

### 8.2 Ba điểm phải hiểu đúng, không được tô hồng

1. **Supabase Auth không biết `is_active`.** Cờ này nằm ở `public.profiles`, là khái niệm của ứng dụng. GoTrue vẫn coi access token đã cấp là hợp lệ **cho tới khi hết hạn**. Nghĩa là ngay sau khi Admin bấm "Vô hiệu hoá", người đó **vẫn còn một access token hợp lệ trong tay** đến hết vòng đời token.
2. **Trong khoảng đó, người bị vô hiệu hoá vẫn ĐỌC được dữ liệu của chính mình ở tầng DB.** `reports_select_own_or_admin` và `profiles_select_self_or_admin` **không** kiểm tra `is_active` — có chủ đích, để tránh làm phức tạp policy đọc. Cái bị chặn tức thì là **ghi** (qua `is_active_sales()`) và **truy cập UI** (qua middleware ở request kế tiếp). Đây là đánh đổi có ý thức, phải ghi rõ chứ không được lờ đi.
3. **Admin bị vô hiệu hoá mất quyền Admin NGAY LẬP TỨC ở tầng DB**, vì `is_admin()` có điều kiện `and is_active`. Đây là bất đối xứng có lợi: quyền cao thì thu hồi ngay.

**Đề xuất gia cố (CHƯA CHỐT, cần một DEC mới trước khi triển khai):** khi Admin tắt `is_active`, gọi thêm `auth.admin.updateUserById` để thu hồi phiên hiện có, khiến access token mất hiệu lực ngay thay vì chờ hết hạn. Điều này mở rộng phạm vi dùng service role key so với DEC-005 nên **không được tự ý làm** — phải ghi vào `docs/11-decisions.md` trước.

### 8.3 Chuỗi thông báo bắt buộc

Chỉ dùng **một** câu duy nhất cho trạng thái này ở mọi nơi: **"Tài khoản của bạn đã bị vô hiệu hoá. Vui lòng liên hệ Admin."** Không tự chế biến thể. Không kèm mã lỗi kỹ thuật (NFR-014).

---

## 9. Hết hạn phiên (session expiration) — FR-002

### 9.1 Vòng đời token

| Thành phần | Giá trị | Ghi chú |
|---|---|---|
| Access token (JWT) | **Mặc định của Supabase** — brief §17 chốt "đặt JWT expiry mặc định", không tuỳ chỉnh | Giá trị chính xác phải **đọc lại trên dashboard khi tạo project ở Phase 12** và ghi vào `docs/09-deployment.md`. Không đoán, không hard-code trong tài liệu |
| Refresh token | Xoay vòng (rotating), dùng một lần | Mỗi lần refresh sinh refresh token mới; token cũ bị vô hiệu |
| Nơi lưu | Cookie **httpOnly + Secure + SameSite=Lax**, do `@supabase/ssr` quản lý | JavaScript **không** đọc được ⇒ XSS không lấy được token |
| Chunking | Thư viện có thể tách cookie thành nhiều mảnh nếu vượt ~4096 byte | **Không tự viết logic cookie.** Phải kiểm chứng trên Zalo in-app webview ở Phase 6 (NFR-009, ISSUE-003) |

### 9.2 Silent refresh trong middleware

`supabase.auth.getUser()` trong middleware chính là cơ chế refresh **im lặng**: nếu access token sắp hết hạn, thư viện tự đổi refresh token lấy cặp token mới và **ghi lại cookie vào response**. Người dùng không thấy gì.

Điều kiện để nó thực sự hoạt động — **cả ba phải đúng, thiếu một là hỏng**:
1. Middleware `matcher` bao phủ mọi route thật (loại trừ static assets).
2. **Không có code nào chen giữa** `createServerClient` và `getUser()`.
3. Response trả về là **đúng đối tượng** đã được thư viện gắn cookie — hoặc đã copy đủ cookie sang.

Sai điều kiện 3 sẽ dẫn tới triệu chứng khó chịu điển hình: **người dùng bị đăng xuất ngẫu nhiên sau khoảng thời gian bằng vòng đời token**, và log không có lỗi gì.

### 9.3 Khi refresh thất bại giữa lúc đang gửi form

Đây là kịch bản đau nhất với Sales đang đứng ngoài đường, mạng 4G chập chờn, vừa gõ xong báo cáo cuối ngày.

```mermaid
sequenceDiagram
    autonumber
    actor S as Sales
    participant F as Form cuối ngày
    participant LS as localStorage draft
    participant SA as Server Action completeEveningReport
    participant GT as Supabase Auth GoTrue

    S->>F: Điền số liệu thực đạt
    F->>LS: Autosave draft theo FR-035
    S->>F: Bấm Lưu báo cáo
    F->>F: Disable nút và hiện spinner
    F->>SA: submit
    SA->>GT: getUser
    GT-->>SA: Refresh token hết hạn hoặc đã bị thu hồi
    SA-->>F: ok false, code AUTH_EXPIRED
    F->>F: Bật lại nút, GIỮ NGUYÊN toàn bộ dữ liệu form
    F->>S: Toast Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại
    S->>F: Bấm Đăng nhập lại
    F->>F: Điều hướng /login kèm next là đường dẫn hiện tại
    S->>GT: Đăng nhập lại
    GT-->>S: Phiên mới
    S->>F: Quay lại đúng form cũ
    F->>LS: Đọc draft và khôi phục toàn bộ giá trị
    S->>F: Bấm Lưu lại và thành công
```

### 9.4 Quy tắc bất di bất dịch: **dữ liệu form phải sống sót**

Nguồn: Master Spec §12 (*"Nếu save thất bại: không cho export; giữ form data; hiển thị lỗi rõ; không reset form"*), Master Spec §30, NFR-010, FR-035.

| Tình huống | Bắt buộc | Cấm |
|---|---|---|
| Phiên hết hạn khi submit | Giữ nguyên mọi giá trị đã nhập; bật lại nút; hiện toast rõ ràng; có nút "Đăng nhập lại" | **Cấm** reset form. **Cấm** redirect thẳng sang `/login` làm mất dữ liệu đang gõ |
| Mất mạng khi submit | Giữ form + nút "Thử lại"; draft đã nằm sẵn trong `localStorage` | **Cấm** báo "Lưu thành công" khi chưa có phản hồi thành công từ Supabase |
| Đăng nhập lại xong | Quay về đúng route cũ qua `?next=`; khôi phục draft từ `localStorage` | **Cấm** đưa về dashboard rồi bỏ mặc người dùng gõ lại |
| Save thất bại vì bất kỳ lý do gì | Nút **"Xuất ảnh" vẫn disabled** | **Cấm** enable export khi form "trông có vẻ đầy đủ" — BR-002, Master Spec §12 |

Draft `localStorage` phải được **xoá ngay sau khi lưu thành công**, và phải gắn khoá theo `sales_id` + `report_date` để không lẫn dữ liệu giữa hai tài khoản dùng chung một máy.

### 9.5 Trạng thái "auth expired" phải có trong UI

Master Spec §33 liệt kê `auth expired` là một trạng thái bắt buộc. Thể hiện: toast/banner **không chặn màn hình**, có nút hành động, không phải màn hình lỗi toàn trang — vì màn hình lỗi toàn trang sẽ phá form đang gõ dở.

---

## 10. Kịch bản tấn công IDOR và cách kiểm thử

Master Spec §24 (*"Phải test IDOR/RLS trực tiếp, không chỉ test UI"*) và §70 (*"Sales A không thể truy cập report Sales B bằng: UI; URL; direct request; Supabase query"*).

| # | Hành vi kẻ tấn công | Kết quả mong đợi | Lớp thật sự chặn | Cách kiểm thử |
|---|---|---|---|---|
| 1 | Sales A mở `GET /sales/reports/<id-của-Sales-B>` bằng URL trực tiếp | **404 Not Found** (dùng `notFound()`), **không** phải 403 — không xác nhận bản ghi có tồn tại | **Lớp 4 — RLS** `reports_select_own_or_admin` trả 0 rows; lớp 2/3 chỉ dịch 0 rows thành `notFound()` | **E2E Playwright**: đăng nhập Sales A, điều hướng trực tiếp tới URL báo cáo của Sales B, assert 404/redirect (brief §16) |
| 2 | Sales A gọi `GET /api/reports/<id-của-Sales-B>/share-image` | **403 hoặc 404**, không trả PNG. Không lộ tên, số liệu, hay việc bản ghi tồn tại | **Lớp 4 — RLS** trong route handler; lớp 3 chuyển 0 rows thành 404 | **E2E Playwright**: `request.get()` với cookie của Sales A, assert status ∈ {403, 404} và `content-type` không phải `image/png` |
| 3 | Sales A submit Server Action `saveMorningReport` với `sales_id` giả mạo là của Sales B (sửa payload trong DevTools) | Báo cáo được ghi **cho Sales A** (vì server bỏ qua `sales_id` từ payload) — hoặc bị RLS từ chối nếu code có bug và vẫn truyền `sales_id` giả | **Lớp 3** (`sales_id` lấy từ `auth.uid()`, Zod schema không khai báo trường này) + **Lớp 4** `reports_insert_own_today` WITH CHECK | **Integration test**: gọi trực tiếp Server Action với payload thừa trường `sales_id`, assert dòng ghi ra có `sales_id = A`. **RLS test**: insert bằng JWT của A với `sales_id = B` ⇒ bị từ chối |
| 4 | Sales A mở DevTools, tạo `createClient` bằng `NEXT_PUBLIC_SUPABASE_ANON_KEY` rồi `select * from daily_reports` | Trả về **chỉ các dòng của chính Sales A**, không có dòng nào của B. `select * from profiles` chỉ trả hồ sơ của A | **Lớp 4 — RLS, duy nhất.** Lớp 1/2/3 hoàn toàn không nằm trong đường đi | **RLS test bằng JWT thật** (brief §16): dùng client Supabase với JWT của salesA, `select` toàn bảng, assert **0 dòng** thuộc salesB. **Không test qua UI** |
| 5 | Sales A chạy `update profiles set role = 'ADMIN' where id = auth.uid()` | Bị **trigger từ chối**. Sau đó `select role` vẫn là `SALES` | **Trigger `guard_profile_self_update()`** — RLS `profiles_update_self` **cho qua** vì `id` đúng là của A; trigger là thứ duy nhất chặn | **Integration/DB test** (brief §16): "trigger chặn Sales tự đổi `role`" — chạy update bằng JWT của salesA, assert lỗi và assert `role` không đổi |
| 6 | Người dùng vừa bị `is_active = false` phát lại cookie cũ vẫn còn hạn | Điều hướng UI: bị đá về `/login` ở request kế tiếp. Ghi dữ liệu: **bị từ chối**. Đọc dữ liệu của chính mình: **vẫn còn tới khi token hết hạn** — hạn chế đã biết, xem §8.2 | Ghi: **Lớp 4** `is_active_sales()`. UI: **Lớp 1** middleware | **RLS test**: đặt `is_active=false` cho salesA rồi dùng JWT cũ để `insert`/`update` ⇒ bị từ chối. **E2E**: đăng nhập, Admin tắt tài khoản, điều hướng tiếp ⇒ về `/login` kèm đúng thông báo |
| 7 | Yêu cầu xuất ảnh cho báo cáo đang ở `MORNING_SUBMITTED` (gọi thẳng route, bỏ qua nút disabled) | **403** kèm message theo BR-002; **không** sinh PNG | **Lớp 3** — route handler kiểm tra `status = 'COMPLETED'` sau khi đọc được bản ghi | **Integration/E2E**: tạo báo cáo sáng, gọi `GET /api/reports/<id>/share-image` bằng cookie của chính chủ, assert 403 và assert không có body PNG |

**Ba nguyên tắc rút ra từ bảng trên:**

1. **404 thay vì 403 cho tài nguyên không thuộc về mình.** 403 xác nhận "bản ghi này tồn tại nhưng bạn không được xem" — đó là rò rỉ thông tin. Chỉ dùng 403 khi người dùng **có quyền đọc bản ghi** nhưng hành động bị nghiệp vụ chặn (kịch bản 7).
2. **Kịch bản 4 là bài kiểm tra thật sự.** Nếu chỉ test qua UI thì mọi thứ đều "xanh" kể cả khi không có RLS. Bộ test RLS phải chạy **bằng JWT thật của 3 user** (`salesA`, `salesB`, `admin`) trên **Supabase local qua Supabase CLI** (DEC-022), không chạy trên project production.
3. **Kịch bản 3 và 5 chứng minh policy không đủ.** Policy quản dòng, không quản cột và không so sánh `OLD/NEW` — trigger mới làm được. Bỏ trigger là mở đường leo thang đặc quyền.

---

## 11. Mật khẩu và bí mật

### 11.1 Chính sách mật khẩu — **ĐỀ XUẤT, CHƯA CHỐT**

Brief và Master Spec **không quy định** độ mạnh mật khẩu. Đề xuất dưới đây phải được xác nhận khi tạo Supabase project (Phase 12) và ghi thành DEC trước khi code:

| Quy tắc đề xuất | Áp ở đâu | Lý do |
|---|---|---|
| Tối thiểu 8 ký tự | Zod schema **và** Supabase Auth setting — **hai nơi phải khớp nhau** | Nếu chỉ đặt ở Zod, đổi mật khẩu qua API vẫn lọt. Nếu chỉ đặt ở Supabase, người dùng nhận lỗi tiếng Anh thô |
| Không đặt yêu cầu ký tự đặc biệt bắt buộc | Zod | Sales gõ trên bàn phím điện thoại ngoài trời; quy tắc phức tạp làm tăng nguy cơ ghi mật khẩu ra giấy |
| Không giới hạn độ dài trên dưới 72 ký tự | Zod | Cho phép passphrase |
| Đổi mật khẩu yêu cầu nhập lại mật khẩu mới lần 2 | Form | Chống gõ nhầm rồi mất quyền truy cập |
| Mật khẩu tạm do Admin đặt: hiển thị **một lần**, không lưu, không gửi email, không ghi log | `createSalesAccount` | Giảm bề mặt rò rỉ |
| Buộc đổi mật khẩu ở lần đăng nhập đầu | **Chưa có cột lưu trạng thái** — xem §3.3 ghi chú 6 | Phải chốt cơ chế trước Phase 2 |
| Rate limit đăng nhập | Mặc định của Supabase Auth | Không tự xây; kiểm tra lại cấu hình ở Phase 12 |

Hashing mật khẩu do **Supabase Auth (GoTrue)** đảm nhiệm hoàn toàn. **Ứng dụng không bao giờ tự hash, tự lưu, hay tự so sánh mật khẩu.** Không có cột mật khẩu nào trong `public.profiles`.

### 11.2 Service role key không bao giờ chạm tới client — NFR-005, DEC-005, Master Spec §6/§34

| Biện pháp | Chi tiết |
|---|---|
| Đặt tên biến | `SUPABASE_SERVICE_ROLE_KEY` — **tuyệt đối không** có tiền tố `NEXT_PUBLIC_`. Next.js chỉ inline vào bundle client những biến có tiền tố đó; bỏ tiền tố là hàng rào đầu tiên |
| Cô lập bằng code | `lib/supabase/admin.ts` mở đầu bằng `import 'server-only';` ⇒ **build thất bại** nếu bị import vào Client Component |
| Giới hạn phạm vi dùng | Chỉ `auth.admin.*` trong UC-17/18/19. **Không bao giờ** đọc/ghi `daily_reports` bằng key này (DEC-005) |
| Không commit | `.env.local` nằm trong `.gitignore` (DEC-027). `.env.example` chỉ có **tên biến + placeholder**, không có giá trị thật |
| Không ghi vào tài liệu | Tài liệu chỉ dùng placeholder dạng `<your-service-role-key>` — Master Spec §6 |
| Cấu hình Vercel | Đặt cho cả Production/Preview/Development, đánh dấu **server-side only**; bật "Protect Preview Deployments" vì đây là app nội bộ |
| Chốt chặn CI | Bước CI **grep bundle client** (`.next/static`) tìm dấu vết service role key; phát hiện ⇒ **fail build** (NFR-005) |
| Không log | Không `console.log` object cấu hình Supabase; log lỗi phải lọc bỏ header/khoá |
| **Không để IDE đồng bộ** | **Bổ sung sau ISSUE-011 (đã xảy ra thật 2026-08-07).** Khi điền secret vào `.env.local`: **đóng file trong IDE trước**, hoặc điền bằng terminal. Tính năng "chia sẻ file đang mở vào ngữ cảnh" của IDE/AI assistant sẽ đưa nguyên nội dung file vào transcript — bảy biện pháp phía trên **không chặn được kênh này** |

**Được phép public (không phải rò rỉ):** `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Anon key **được thiết kế để nằm trong client** — nó không cấp quyền gì ngoài những gì RLS cho phép. Đây chính xác là lý do RLS phải đúng: **anon key + RLS sai = toàn bộ dữ liệu bị lộ.**

---

## 12. OPEN QUESTIONS

Danh sách đầy đủ ở `docs/01-business-analysis.md §OPEN QUESTIONS`. Dưới đây chỉ là các câu **ảnh hưởng trực tiếp** tới phân quyền và RLS.

| ID | Câu hỏi (rút gọn) | Mức | Đề xuất mặc định | Ảnh hưởng lên tài liệu này |
|---|---|---|---|---|
| **OQ-04** | Sales hoàn tất báo cáo cuối ngày rồi có được sửa không? (a) không bao giờ (b) sửa trong ngày (c) sửa đến khi Admin khoá | ✅ **ĐÃ TRẢ LỜI** | (a) Khoá ngay khi `COMPLETED` | Quyết định biểu thức `USING` của `reports_update_own_open`, dòng 4 và 6 của permission matrix, và nhu cầu audit log AF-12 (ISSUE-007) |
| **OQ-05** | Admin có được sửa báo cáo của Sales không? | ✅ **ĐÃ TRẢ LỜI** | Không trong v1 | Quyết định có thêm policy UPDATE cho admin trên `daily_reports` hay không; dòng 3/4/5 của permission matrix (Master Spec §50 nêu "Optional" cho Admin, brief chốt "Không") |
| **OQ-13** | Xoá báo cáo: Admin có được xoá không? Soft hay hard delete? | ✅ **ĐÃ TRẢ LỜI** | v1 không xoá; nếu cần thì soft delete `deleted_at` + chỉ Admin | Quyết định có DELETE policy hay không (dòng 7); nếu soft delete thì **mọi** policy SELECT phải thêm điều kiện lọc `deleted_at is null` |
| **OQ-16** | Có cần role thứ ba, ví dụ Trưởng nhóm chỉ xem team mình? | ✅ **ĐÃ TRẢ LỜI** | Không trong v1 | Nếu có: phải sửa enum `user_role`, thêm hàm kiểu `is_team_lead()`, viết lại toàn bộ policy SELECT theo phạm vi team, và thêm cột `team` vào `profiles` (liên quan OQ-15); dòng 20 của permission matrix |

**Câu hỏi liên đới (không thuộc phạm vi trực tiếp nhưng chạm vào RLS):**
- **OQ-12** — nhập bù ngày cũ. Đang được hiện thực bằng `report_date = public.vn_today()` trong `reports_insert_own_today`. Nếu đổi, policy này phải viết lại (BR-021).
- **OQ-06** — xác nhận không có self-registration. Đang được hiện thực bằng cách tắt signup ở Supabase settings **và** không cấp INSERT policy trên `profiles` (BR-012).

> ✅ **Đã hết blocker (2026-08-07):** cả ba câu trên đã được người dùng trả lời (đều là "Không"), nên `0004_rls_policies.sql` đã viết được. ISSUE-001 đã CLOSED. Ghi chú cũ giữ lại làm ngữ cảnh: mọi policy trong §6 đang ở trạng thái đề xuất và có thể thay đổi.

---

## 13. Truy vết (traceability)

| Mục tài liệu này | FR / BR / NFR | UC | DEC | ISSUE | Master Spec |
|---|---|---|---|---|---|
| §3.1 Đăng nhập | FR-001, FR-002, FR-005 | UC-01 | — | — | §6 |
| §3.2 Đăng xuất | FR-003 | UC-02 | — | — | §6 |
| §3.3 Tạo tài khoản | FR-006, FR-030, BR-012, BR-025 | UC-17 | DEC-005 | ISSUE-001 | §6, §20 |
| §4 Permission matrix | BR-003, BR-013, BR-019, BR-020, BR-021, BR-022 | UC-01..UC-21 | DEC-026 | ISSUE-007 | §5, §50 |
| §5 Bốn lớp | FR-004, NFR-006 | — | DEC-004 | — | §5, §34 |
| §5.2 Route protection | FR-004 | — | DEC-017 | — | §50 |
| §5.4 Server protection | NFR-006, NFR-014 | — | DEC-003 | — | §34, §51 |
| §6 RLS | BR-001..BR-003, BR-007..BR-009, BR-013, BR-016, BR-019, BR-021, NFR-004 | — | DEC-004, DEC-006 | ISSUE-005 | §23, §24 |
| §7 Ba client | NFR-005 | — | DEC-005 | — | §6 |
| §8 Inactive account | FR-005, BR-009 | UC-01, UC-19 | — | — | §6 |
| §9 Session expiration | FR-002, FR-035, NFR-010 | UC-01 | — | ISSUE-003 | §12, §30, §33 |
| §10 IDOR | BR-002, BR-003, NFR-004 | UC-08, UC-10 | DEC-022 | — | §24, §34, §70 |
| §11 Bí mật | NFR-005 | — | DEC-005, DEC-027 | — | §6, §34 |

---

## 14. Việc phải làm ở các Phase sau (không làm ở Phase 0)

| Phase | Việc |
|---|---|
| Phase 1 | Tạo `lib/supabase/{client,server,admin}.ts`, `middleware.ts` khung, `.env.example` với placeholder |
| Phase 2 | Viết `0003_functions_triggers.sql` và `0004_rls_policies.sql` **sau khi** OQ-04/OQ-05/OQ-13 được trả lời; chốt cơ chế buộc đổi mật khẩu lần đầu; dựng `requireUser` / `requireRole` / `requireAdmin` |
| Phase 10 | UC-17/18/19 với admin client; màn hình hiển thị mật khẩu tạm một lần |
| Phase 11 | Bộ test RLS bằng JWT thật của `salesA` / `salesB` / `admin`; 7 kịch bản ở §10; bước CI grep bundle client |
| Phase 12 | Tắt "Enable email signups"; xác nhận JWT expiry và chính sách mật khẩu trên dashboard; bootstrap Admin đầu tiên bằng SQL một lần |

---

## CẬP NHẬT PHASE 7–11 (2026-08-10) — chính sách mật khẩu và quyền của khu vực Admin

### A. §11.1 — Chính sách mật khẩu: từ ĐỀ XUẤT thành ĐÃ CHỐT (DEC-041)

Bảng ở §11.1 để trạng thái **đề xuất** từ Phase 0. Người dùng đã chốt ngày **2026-08-10**, đúng theo phương án đề xuất:

| Quy tắc | Giá trị đã chốt | Nơi enforce |
|---|---|---|
| Độ dài tối thiểu | **8 ký tự** | `PASSWORD_MIN_LENGTH` ở `lib/validation/account.ts` **và** Supabase Dashboard → Authentication → Password |
| Độ dài tối đa | **72 ký tự** | `PASSWORD_MAX_LENGTH` ở `lib/validation/auth.ts` — giới hạn **thật** của bcrypt mà GoTrue dùng |
| Chữ hoa / chữ số / ký tự đặc biệt | **KHÔNG bắt buộc** | — |
| Nhập lại lần 2 | **Bắt buộc**, lỗi gắn vào **ô nhập lại** | `changePasswordSchema.superRefine()` |
| Mật khẩu tạm do Admin đặt | **Cùng chính sách**, không nới lỏng | `createSalesSchema` |
| Ép đổi ở lần đăng nhập đầu | **KHÔNG ở v1** | — (xem §B) |

⚠ **Con số 8 phải khớp ở CẢ HAI nơi.** Chỉ đặt ở Zod thì đổi mật khẩu qua API vẫn lọt; chỉ đặt ở Supabase thì người dùng nhận thông báo lỗi tiếng Anh thô. Bước bấm cụ thể: `docs/09 §12.4`.

Lý do không bắt quy tắc thành phần: Sales gõ mật khẩu trên bàn phím điện thoại, ngoài trời. Quy tắc phức tạp đẩy họ tới chỗ ghi ra giấy hoặc đặt một chuỗi đoán được — tức làm hệ thống **kém** an toàn hơn. Cùng hướng với NIST SP 800-63B.

### B. §3.3 ghi chú 6 — "buộc đổi mật khẩu lần đầu": ĐÃ ĐÓNG, chọn KHÔNG làm ở v1

Ghi chú 6 nêu hai phương án và để ngỏ. **DEC-041 đóng lại theo hướng: không làm cả hai.**

- Cờ trong `user_metadata` — **không phải hàng rào thật**, vì client sửa được bằng `auth.updateUser()`.
- Thêm cột vào `profiles` — cần migration mới cộng sửa trigger `handle_new_user()`.

Với một đội nội bộ nơi Admin bàn giao mật khẩu **trực tiếp**, lợi ích không bù được chi phí ở v1. Đã ghi vào `docs/10-future-roadmap.md`. Schema hiện **không có** cột nào cho việc này, và đó là trạng thái đúng.

Bù lại, hai lớp sau vẫn còn nguyên: màn hình `/sales/account` cho Sales tự đổi mật khẩu bất cứ lúc nào (UC-11), và Admin có thể vô hiệu hoá tài khoản ngay lập tức (UC-19, BR-009).

### C. Guard của Server Action ghi hồ sơ — `authorizeAdminWrite()`

Ba action của UC-17/18/19 dùng chung một guard 3 bước ở `features/admin-sales-management/actions.ts`: `getUser()` → `getSessionProfile()` → `is_active` **và** `role === 'ADMIN'`.

**Cố ý KHÔNG dùng `requireAdmin()`** — hàm đó `redirect()`, mà `redirect()` trong một Server Action gọi từ `useActionState` khiến client không bao giờ nhận `ActionResult`, và form treo mãi ở trạng thái "đang lưu". Cùng lý do đã sinh ra `authorizeSalesWrite()` ở Phase 4 (DEC-036).

**Cố ý KHÔNG nâng lên `features/auth/`**: `authorizeSalesWrite()` phục vụ ba feature ghi báo cáo nên đáng gom; guard này chỉ có một chỗ dùng. Gom khi có chỗ thứ hai, không gom trước.

### D. Service role: vẫn đúng MỘT lời gọi trong toàn dự án

| Việc | Client dùng | Vì sao |
|---|---|---|
| UC-17 tạo tài khoản | **service role** — `auth.admin.createUser` | Cách duy nhất tạo được `auth.users` |
| UC-18 sửa hồ sơ | **anon chịu RLS** | Policy `profiles_update_admin` đã cho phép |
| UC-19 bật/tắt `is_active` | **anon chịu RLS** | như trên |
| UC-11 đổi mật khẩu | **anon chịu RLS** — `auth.updateUser()` | Hàm này không nhận `userId`, nó luôn sửa **người đang đăng nhập**. Dùng service role ở đây sẽ mở ra khả năng đổi mật khẩu người khác |
| Toàn bộ dashboard / danh sách / analytics / CSV | **anon chịu RLS** | DEC-004 |

`email_confirm: true` khi tạo user là bắt buộc — v1 **không có luồng xác nhận email** (BR-012, FR-006), thiếu cờ này thì Sales không đăng nhập được cho tới khi bấm link trong email mà hệ thống chưa từng gửi.

`role` **không** được truyền qua `user_metadata`: `handle_new_user()` cố ý bỏ qua nó và luôn tạo `SALES`. Đọc role từ metadata là mở đường tự nâng quyền, vì client sửa được metadata.

**Chốt do database ép (DEC-031):** `service_role` **không có DML** trên `profiles` và `daily_reports`. Nếu ai đó lỡ tay dùng admin client để ghi hồ sơ, câu lệnh hỏng bằng `42501` chứ không âm thầm chạy được.

### E. Ba lớp bảo vệ của hai Route Handler

Không lớp nào thay được lớp nào:

1. **`middleware.ts`** — chưa đăng nhập → **401 JSON**; hồ sơ mất hoặc `is_active = false` → **403 JSON**. **Không redirect** (DEC-039, ISSUE-015).
2. **Chính route** — tự kiểm `role === 'ADMIN'` cho route CSV, trả **403 JSON**. Route ảnh tự kiểm `status = 'COMPLETED'` (BR-002), trả **403**.
3. **RLS** — `reports_select_own_or_admin` đứng dưới cùng. Kể cả khi hai lớp trên bị viết sai, một Sales cũng chỉ xuất được báo cáo của chính mình.

**404 cho "không tồn tại" và cho "không có quyền" là CỐ Ý giống hệt nhau** — phân biệt hai ca là biến endpoint thành kênh dò ID.

⚠ Xem thêm **ISSUE-017**: với **trang** (không phải route API), `notFound()` cho **200** kèm giao diện "Không tìm thấy" chứ không phải 404, vì response đã stream. Tính chất "không phân biệt được" của BR-003 **vẫn đúng** và có E2E khoá lại; chỗ mã trạng thái thực sự quan trọng — route API — vẫn trả mã thật.

### F. Kiểm chứng bảo mật đã chạy thật (2026-08-10)

| Phép kiểm | Kết quả |
|---|---|
| `salesA` mở `/sales/reports/<id-của-salesB>` | "Không tìm thấy", **giống hệt** id không tồn tại |
| `anon` gọi `/api/reports/<id>/share-image` | **401 JSON**, `content-type: application/json` |
| `anon` gọi `/api/admin/reports/export` | **401 JSON** |
| Sales gọi `/api/admin/reports/export` | **403**, body không chứa một dòng dữ liệu nào |
| Admin gọi `/api/admin/reports/export` | **200**, `text/csv`, `attachment`, `no-store` |
| Admin gọi route ảnh của báo cáo `COMPLETED` | **200**, PNG **1080×1920** (đọc từ khối `IHDR`) |
| Admin mở `/sales/*` | bị guard đưa về `/admin` |
| HTML của `/admin`, `/admin/sales`, `/admin/sales/new`, `/admin/reports` | **không** chứa service role key, **không** chứa chuỗi `SUPABASE_SERVICE_ROLE_KEY` |
| Sales / inactive / anon gọi thẳng 5 RPC Admin | **0 dòng / toàn số 0** — 31 bài RLS |

Toàn bộ chạy ở cả ba project Playwright (`mobile-375`, `desktop-1440`, `zalo-like`).

---

## `sales_monthly_targets` — chỉ tiêu tháng (DEC-071)

| Hành động | ADMIN | SALES | anon |
|---|---|---|---|
| Xem chỉ tiêu của **chính mình** | ✅ | ✅ | ❌ |
| Xem chỉ tiêu của **người khác** | ✅ | ❌ | ❌ |
| Thêm / sửa / xoá | ✅ | ❌ | ❌ |

Ép ở **ba** lớp, theo thứ tự từ ngoài vào: `requireRole('ADMIN')` ở `/admin/targets` (chuyển hướng) →
kiểm `profile.role !== 'ADMIN'` trong `saveMonthlyTargetsAction` (trả `ActionResult`, **không**
`redirect()` vì form dùng `useActionState`) → **RLS** `monthly_targets_{insert,update,delete}_admin`,
biên giới thật.

⚠ Sales **đọc được** chỉ tiêu của mình là chủ ý, không phải nới lỏng: route ảnh 9:16 chạy bằng phiên của
chính Sales đó, nên không có quyền đọc thì thẻ ảnh mất cụm "Tình trạng thực hiện".

⚠ Đường ghi **không** dùng service role. `monthly_targets_*_admin` đã cho phép Admin làm đúng việc cần
làm; dùng `lib/supabase/admin.ts` ở đây là tắt mô hình bảo mật cho tiện (DEC-005).

---

## Quyền xem trước báo cáo Admin (2026-09-04)

| Tài nguyên | ADMIN đang hoạt động | SALES | anon / inactive |
|---|---:|---:|---:|
| `/admin/report-previews` | ✅ | ❌ chuyển về trang Sales | ❌ |
| Ảnh báo cáo ngày của Sales khác | ✅ qua RLS | ❌ qua RLS | ❌ |
| Chọn mẫu preview đầu ngày/cuối ngày | ✅ | ❌ | ❌ |
| Ảnh SaleWork bằng phiên trình duyệt | ✅ | ❌ | ❌ |
| Ảnh SaleWork bằng API key n8n | ✅ máy tích hợp | — | — |

Route ảnh SaleWork vẫn giữ đường API key cho n8n, đồng thời chấp nhận cookie phiên khi và chỉ khi
`getUser()` hợp lệ, hồ sơ `is_active = true` và `role = 'ADMIN'`. URL preview phía Admin không chứa
`SALEWORK_REPORT_API_KEY`.

Tham số `variant=MORNING|EVENING` trên route ảnh ngày là ngoại lệ chỉ dành cho preview Admin. Route
gọi `getUser()` rồi kiểm lại hồ sơ active/role trước khi đọc báo cáo; Sales cố truyền tham số nhận 403.

Sáu chỉ số SaleWork chỉ được ghép sau khi route đã đọc thành công báo cáo theo quyền hiện tại. Vì vậy Sales
chỉ nhận số gắn với ảnh của chính mình, còn Admin nhận số khi xem báo cáo được RLS cho phép; route không trả
danh sách tài khoản SaleWork hay dữ liệu thô bổ sung cho client.
## Quyền trên công tác phí tháng (DEC-073)

| Vai | Đọc | Tạo/sửa | Xoá |
|---|---|---|---|
| Admin đang hoạt động | Tất cả nhân viên/tháng | Có, qua Server Action và RLS | Không cấp |
| Sales | Chỉ dòng của chính mình, phục vụ ảnh báo cáo | Không | Không |
| Anon | Không | Không | Không |

Middleware/layout chỉ hỗ trợ UX. Policy select là `sales_id = auth.uid() OR is_admin()`; ba policy ghi
vẫn Admin-only. Server Action vẫn tự kiểm lại auth → active → role.
## Quyền trên lương tháng (DEC-075, DEC-076)

`sales_monthly_salaries` là dữ liệu Admin quản lý. Admin active được đọc/thêm/sửa; Sales chỉ đọc dòng của chính mình để route dựng ảnh báo cáo, không được đọc người khác hoặc ghi; anon không có quyền; không vai trò ứng dụng nào được xoá. Policy select là `sales_id = auth.uid() OR is_admin()`; các policy ghi vẫn Admin-only. `service_role` bị thu hồi DML theo DEC-031.

## Quyền hàng đợi đồng bộ tháng (DEC-082)

| Vai | Đọc | Tạo | Cập nhật | Xoá |
|---|---|---|---|---|
| Admin active | Tất cả job | Có, `requested_by = auth.uid()` | Không | Không |
| Sales / anon | Không | Không | Không | Không |
| Worker service role | Có | Không | Có, chỉ để claim/trả trạng thái | Không |

Server Action vẫn kiểm tra tháng → auth → active → role trước khi insert. Service role chỉ được cấp trên bảng vận hành `monthly_sync_jobs`, không nới quyền trên `profiles`, `daily_reports` hoặc các bảng nghiệp vụ đã khóa bởi DEC-031.
## Quyền xem khách hàng MISA của Sales (2026-09-23)

Route `/sales/customers` yêu cầu vai `SALES`. RLS chỉ trả nhân viên và khách hàng Report 119 khớp `profiles.amis_employee_name` của chính `auth.uid()`; tài khoản chưa ánh xạ không nhận dữ liệu.

### Quyền nhập kế hoạch khách hàng của Sales (2026-09-25 — DEC-098)

Sales được SELECT/INSERT/UPDATE `misa_customer_monthly_plans` khi `sales_id = auth.uid()` và khách hàng thuộc đúng `misa_employee_id` được ánh xạ qua `profiles.amis_employee_name` của tài khoản Sales đang active. Sales không thể ghi kế hoạch của nhân viên khác; Admin vẫn dùng policy riêng để quản lý toàn bộ. Server Action lặp lại kiểm tra ownership trước khi gọi service.

Sales chỉ được `SELECT` kế hoạch có `sales_id = auth.uid()`. Admin được `SELECT/INSERT/UPDATE`; Server Action tự xác thực lại vai Admin và tự tìm `sales_id` từ ánh xạ tên MISA, không nhận chủ sở hữu từ client.

### Quyền xem doanh số khách hàng report 44 (2026-10-03 — DEC-102)

Admin active được xem toàn bộ `misa_report44_customer_monthly_sales` qua policy dùng `(select public.is_admin())`. Sales active chỉ được xem dòng có `customer_code` thuộc danh sách report 119 của chính mình; policy ánh xạ qua `profiles.amis_employee_name` và khóa mã khách hàng. `anon` không có quyền. `service_role` không có DML trực tiếp; worker chỉ ghi qua RPC security-definer `replace_misa_report44_customer_sales`, function chỉ cấp EXECUTE cho `service_role`.
> **2026-10-07 — Võ Thanh Nhâm:** chỉ bổ sung dữ liệu cầu nối `profiles.amis_employee_name` bằng migration có kiểm tra duy nhất. Quyền đọc MISA/SaleWork trên ảnh vẫn đi qua auth Admin/Sales và các policy hiện hữu; không cấp thêm quyền hoặc dùng service role để sửa hồ sơ.
## 08/10/2026 — Quyền báo cáo Pancake

| Chủ thể | Đọc bảng | Ghi bảng trực tiếp | Gọi RPC đồng bộ |
|---|---:|---:|---:|
| Anon | Không | Không | Không |
| Sales | Không | Không | Không |
| Admin đã đăng nhập | Có | Không | Không |
| Worker `service_role` | Không | Không | Có |

Workflow chỉ được gọi `upsert_pancake_daily_report`; key không được chuyển vào web client. RPC kiểm tra payload và chạy nguyên tử, còn UI đọc bằng anon server client chịu RLS.

Route `/api/salework/report-image` tiếp tục xác thực `SALEWORK_REPORT_API_KEY` hoặc phiên Admin trước khi xử lý. Riêng account `Nguyễn Ngọc Triết`, server gọi `get_latest_pancake_report_image()` bằng service role. RPC này chỉ được cấp cho `service_role`; `anon` và `authenticated` không được execute, còn service role vẫn không có SELECT/DML trực tiếp trên hai bảng Pancake (DEC-107).

### Quyền phiếu chăm sóc (DEC-108)

Sales active chỉ tạo/nhìn phiếu do chính mình gửi và chỉ khi khách được RLS snapshot xác nhận thuộc nhân viên đó. Sales không được review. Admin active xem tất cả và chỉ có thể chuyển phiếu pending sang APPROVED/REJECTED. Không role nào có DELETE qua API.

DEC-109: Admin active được thu hồi duy nhất phiếu APPROVED với lý do bắt buộc. RLS vẫn chặn Sales UPDATE; trigger DB chặn chuyển trạng thái ngoài hai hướng hợp lệ. `reviewed_by`/`reviewed_at` không bị thay khi thu hồi.

## Quyền module Hạt Dẻ (DEC-114)

| Chủ thể | Xem trang/dữ liệu | Ghi snapshot |
|---|---|---|
| Admin active | Có, qua session + RLS | Không ghi trực tiếp |
| Sales / inactive / anon | Không | Không |
| n8n có token hợp lệ | Không có quyền SELECT bảng | Chỉ gọi RPC `upsert_hatde_snapshot` |

Route `/admin/hatde` được bảo vệ bởi middleware, Admin layout, `requireRole('ADMIN')` và RLS. Webhook fail-closed khi thiếu/sai token hoặc env chưa cấu hình.

`POST /api/n8n/hatde-snapshot` là API máy-máy tự xác thực: middleware chỉ cho đúng pathname đi tiếp mà không cần cookie; Route Handler bắt buộc `x-gustino-token` khớp `N8N_REPORT_WEBHOOK_TOKEN`. Quyền ghi không mở trực tiếp trên bảng mà chỉ qua RPC `upsert_hatde_snapshot` đã cấp riêng cho `service_role` (ISSUE-061).
### API ảnh Hạt Dẻ cho n8n

Route `GET /api/hatde/board/image` không dùng cookie Admin. Middleware chỉ miễn session đúng pathname này qua `isSelfAuthenticatedApiPath`; các `/api/admin/*` khác không thay đổi. Caller phải gửi `x-api-key` khớp `HATDE_BOARD_IMAGE_API_KEY`; so sánh constant-time. Key không được nhận qua query string. Sau khi xác thực, route dùng service-role server-only với quyền `SELECT` hẹp do migration DEC-116 cấp.
## 26/10/2026 — Quyền tài chính Pancake

`pancake_marketplace_financial_reports` chỉ cấp SELECT cho `authenticated` và policy yêu cầu `(select public.is_admin())`. `service_role` bị revoke mọi quyền bảng, chỉ được EXECUTE `upsert_pancake_marketplace_financials`; anon và Sales không đọc được. API key Pancake chỉ tồn tại trong Edge Function Secrets.
## 03/11/2026 — Quyền snapshot số dư Shopee

`shopee_ad_balance_snapshots` chỉ cấp `SELECT` cho `authenticated`, đồng thời policy yêu cầu `(select public.is_admin())`; vì vậy Sales nhận 0 dòng và anon bị từ chối. `service_role` bị revoke mọi quyền bảng, chỉ được execute `insert_shopee_ad_balance_snapshot`. Power Automate chỉ giữ `SHOPEE_BALANCE_SYNC_TOKEN`, tuyệt đối không giữ Supabase service-role key.

## 05/11/2026 — Quyền xem danh bạ CRM

`/admin/customers` xác thực `requireRole('ADMIN')` ở server và đọc `public.customers` qua session client chịu RLS. Policy `customers_admin_all` hiện hữu cho Admin đọc; Sales chỉ đọc khách được gán qua `customers_sales_select`. Không cấp thêm quyền Sales để hiển thị danh bạ toàn CRM. Worker đồng bộ vẫn chỉ gọi RPC bằng `service_role`, không đọc trực tiếp bảng.

`/admin/master-data` xác thực Admin ở Server Component và Server Action. RPC tra cứu/duyệt kiểm tra lại `public.is_admin()`; bảng liên kết bật + force RLS, chỉ policy Admin SELECT và không có DML grant trực tiếp. RPC khách giới hạn nguồn `SALEWORK_ZALO` → `MISA` và số đã chuẩn hóa phải khớp; RPC sản phẩm giới hạn đích MISA và màu/size phải khớp. Ghi nhận mọi lần duyệt/đổi liên kết vào `audit_log`. RPC rà soát bổ sung chỉ đọc, phân trang và trả gợi ý gần khớp để Admin kiểm tra; nó không thể ghi liên kết hoặc thay đổi điều kiện duyệt chính xác.

## 16/11/2026 — Quyền chăm sóc SaleWork

RPC ghi mới chỉ cấp EXECUTE cho service_role; anon/authenticated, kể cả Admin, không gọi được. Service role vẫn không SELECT/DML care_logs trực tiếp. Helper đọc security-definer kiểm tra Admin hoặc Sales active có log của mình/khách canonical được giao; Sales khác và inactive không nhận ngày chăm. View security-invoker giữ RLS snapshot gốc. Không nới policy bảng và không cấp Sales quyền đọc toàn bộ identity links. RLS local bằng JWT thật đã kiểm các ranh giới này.

## 2026-12-06 — Xác thực POST ảnh Hạt Dẻ (DEC-131)

POST dùng cùng `HATDE_BOARD_IMAGE_API_KEY` qua header `x-api-key` và so sánh timing-safe như GET. Thiếu cấu hình trả 503; key thiếu/sai trả 401 trước khi parse JSON. POST không tạo Supabase client, không truy vấn/ghi bảng và không thay đổi middleware, RLS hoặc quyền database. Không đưa key vào URL hoặc client bundle.
