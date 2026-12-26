# 11 — Decision Log

## DEC-137 — Báo cáo sàn TMĐT chuyển sang VP-VHSTM-002 Trịnh Vũ Phương Uyên

- **Date:** 2026-12-26.
- **Decision:** Người phụ trách báo cáo sàn TMĐT là Trịnh Vũ Phương Uyên, mã `VP-VHSTM-002`, thay Nguyễn Ngọc Triết. Ảnh, trang Sàn TMĐT, trang Xem trước và danh sách account cho n8n dùng tên mới; ảnh và hai trang Admin hiện thêm mã. Tên và mã khai báo ở `lib/reports/salework-image-accounts.ts`. URL ảnh theo tên cũ vẫn trả báo cáo của người mới.
- **Reason:** Người dùng yêu cầu đổi người phụ trách.
- **Alternatives:** Sửa `employee_name`, constraint và RPC trong DB như lần sửa tên trước sẽ gán các ngày cũ cho người mới và buộc deploy phải chờ migration.
- **Impact:** Không đổi schema, RPC, RLS hay số liệu. Cột `pancake_daily_reports.employee_name` vẫn ghi tên cũ, không dùng để hiển thị.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng ngày 26/12/2026.

## DEC-136 — Cập nhật ảnh bảng thi đua Hạt Dẻ lên 10 chi nhánh

- **Date:** 2026-12-20.
- **Decision:** POST `/api/hatde/board/image` nhận đúng 10 mã trong `HATDE_BOARD_BRANCH_CODES`: thay `157_duong_so_1` bằng `38_bo_bao_tan_thang` và thêm `36_duong_so_17a`. Tên hiển thị là “38 Bờ Bao Tân Thắng” và “36 Đường số 17A”. Giữ kiểm tra số lượng, trùng và thiếu mã; ảnh cao 1810px cho 10 dòng.
- **Reason:** Tên cửa hàng CUKCUK thay đổi và có chi nhánh mới; danh mục 9 mã khiến POST trả 400.
- **Alternatives:** Mở rộng whitelist snapshot DB/RPC sẽ ảnh hưởng luồng GET lịch sử dù POST dựng ảnh trực tiếp từ JSON; không cần thiết.
- **Impact:** Chỉ thay đổi danh mục POST, tên ảnh, test và tài liệu. Format payload, GET, bảng snapshot, RPC và RLS giữ nguyên.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng ngày 20/12/2026.


## DEC-135 — Đổi chi nhánh trên ảnh POST Hạt Dẻ sang Vinhomes Q9

- **Date:** 2026-12-16.
- **Decision:** Danh mục chín mã bắt buộc của POST `/api/hatde/board/image` thay `405_pham_van_dong` bằng `vinhomes_q9`, tên ảnh `Vinhomes Q9`. Tiếp tục nhận doanh thu và giao dịch bằng 0, tỷ lệ so sánh âm. Trả path trường sai trong JSON 400, kể cả body không phải JSON hợp lệ.
- **Reason:** n8n đã đổi chi nhánh; enum POST cũ từ chối mã mới dù đủ chín dòng.
- **Alternatives:** Đổi danh mục snapshot DB cùng lúc sẽ ảnh hưởng luồng GET và dữ liệu lịch sử, trong khi POST dựng ảnh trực tiếp không dùng DB.
- **Impact:** Chỉ đổi hợp đồng POST, mapping ảnh và test. GET, bảng snapshot, constraint và RPC giữ nguyên; không xoá dữ liệu lịch sử, không cần migration.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng ngày 16/12/2026.

## DEC-134 — Tiền nạp Ads trên báo cáo Triết theo tháng Việt Nam

- **Date:** 2026-12-09.
- **Decision:** Giữ nhãn “Tiền nạp Ads” của TikTok và Shopee. Giá trị trên ảnh báo cáo Sàn TMĐT và thẻ tài chính Admin là tổng các giao dịch `DEPOSIT` phát sinh trong tháng hiện tại theo `Asia/Ho_Chi_Minh`, hiển thị dạng `10.000.000/T12`; sang tháng 1 tự bắt đầu từ 0 và hiển thị `/T1`. Tổng lũy kế và lịch sử trong form nhập Ads vẫn giữ để đối soát.
- **Reason:** Người dùng muốn biết số tiền nạp trong từng tháng, không phải tổng lũy kế từ trước tới nay.
- **Alternatives:** Cộng 20 dòng lịch sử gần nhất ở Node có thể thiếu giao dịch; lấy chênh lệch số dư sai vì có chi tiêu Ads; giữ tổng lũy kế không phản ánh tháng.
- **Impact:** RPC `get_marketplace_ad_finance_summary()` trả thêm dòng `*_MONTH`, cộng trên toàn bộ lịch sử với ranh giới tháng Việt Nam. Không đổi chữ ký RPC, bảng, RLS hoặc số dư Ads. Dữ liệu trước khi có lịch sử giao dịch được giữ là `OPENING_BALANCE`, không suy đoán tháng nạp cũ.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng ngày 09/12/2026.

## DEC-129 — Ba chỉ số cộng CRM Report 70 vào báo cáo telesale

- **Date:** 2026-12-05.
- **Decision:** Với Vy `VP-TLS-005` và Hằng `VP-TLS-006`, lấy SaleWork làm gốc. Cộng CRM `QuantityOfCall` vào hội thoại, `QuantityOfCalled` vào cuộc gọi đã gọi, `TotalCallTime` vào thời gian đã nghe máy. Tin nhắn gửi/nhận và cuộc gọi đến đã nghe giữ nguyên SaleWork. Ghép CRM đúng mã/ngày một lần.
- **Reason:** Người dùng xác định rõ ba cột CRM cần cộng theo ảnh Report 70; bản cũ cộng thêm cuộc gọi đến và lấy `TotalCallAwayTime` nên không đúng yêu cầu.
- **Alternatives:** Cộng toàn bộ cột CRM sẽ đổi cả chỉ số không yêu cầu; dùng thời gian gọi đi bỏ qua `TotalCallTime`. Chọn ba phép cộng tường minh.
- **Impact:** Snapshot CRM mới đánh dấu `CRM_TOTAL:` trong `call_duration` để phân biệt bản cũ lưu thời gian gọi đi. Bản cũ không được cộng vào thời gian cho đến khi sync lại; số hội thoại/cuộc gọi đã gọi vẫn cộng đúng. Không đổi schema, nguồn SaleWork, quyền hay giao diện.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng ngày 05/12/2026.

## DEC-128 — Mẫu ảnh Noel cho Vy, Hằng và sàn TMĐT Triết

- **Date:** 2026-12-05.
- **Decision:** Dùng ảnh `noel.png` do người dùng vừa tải làm nền 9:16 cho đúng ba báo cáo: SaleWork `Abraham Kế Toán Bánhàng` (Vy), `Thúy Hằng Abraham Bike` (Hằng) và sàn TMĐT `Nguyễn Ngọc Triết`. Vẽ các khối chữ, ngày và số liệu động theo phong cách ảnh tham chiếu: đỏ/xanh Noel, dải tiêu đề, tuyết, mũ, bảng ngày, biểu tượng tất và footer phù hợp. Các account khác giữ nền/nhãn cũ.
- **Reason:** Nền 20/11 và lời chúc cũ không phù hợp báo cáo tháng 12; ảnh mẫu người dùng cung cấp chỉ rõ ba người cần áp dụng.
- **Alternatives:** Dùng nguyên ảnh tham chiếu làm báo cáo tĩnh sẽ khóa tên/số liệu; đổi nền cho mọi tài khoản sẽ vượt phạm vi. Giữ renderer động và chọn nền theo ba khóa tường minh.
- **Impact:** Ảnh API và ảnh xuất trên web dùng cùng đường chọn nền. Báo cáo Triết vẫn giữ các khối số liệu sàn; Vy/Hằng vẫn đọc dữ liệu SaleWork/CRM/AMIS hiện hữu. Không đổi schema/quyền/nguồn đồng bộ.
- **Status:** APPROVED — yêu cầu trực tiếp và ảnh tham chiếu của người dùng ngày 05/12/2026.

## DEC-127 — Ghép SaleWork Hằng Telesale với CRM VP-TLS-006

- **Date:** 2026-12-05.
- **Decision:** Thêm tài khoản SaleWork `Thúy Hằng Abraham Bike` (biệt danh chọn `Hằng Telesale`) thành một báo cáo telesale riêng, hiển thị `Nguyễn Thị Thúy Hằng` và mã `VP-TLS-006`. CRM Report 70 ghép đúng mã/ngày; khối AMIS đọc đúng tên nhân viên Hằng khi có dữ liệu tháng. Đồng bộ snapshot ngày và tháng cho tài khoản này.
- **Reason:** Người dùng xác nhận hai danh tính trên SaleWork và CRM là cùng một nhân viên. Chưa có ánh xạ khiến nguồn Hằng không thành báo cáo hợp nhất.
- **Alternatives:** Ghép chung vào báo cáo Vy sẽ trộn hai người; suy tên gần đúng có thể ghép sai. Dùng ánh xạ tường minh và giữ hai khóa SaleWork độc lập.
- **Impact:** Thêm một hàng trong danh sách/ảnh báo cáo telesale. Giữ nguyên báo cáo Vy, schema, quyền và quy tắc cộng số. Dữ liệu thật chỉ xuất hiện sau lượt đồng bộ nguồn thành công.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng ngày 05/12/2026.

## DEC-126 — Báo cáo telesale Huỳnh Tố Vy thay luồng Chị Hương

- **Date:** 2026-12-05.
- **Decision:** Theo xác nhận và ảnh tài khoản của người dùng, chọn biệt danh SaleWork `Vy Telesale`, chuẩn hóa về khóa hiện hữu `Abraham Kế Toán Bánhàng`. Báo cáo telesale hiện tại hiển thị `Huỳnh Tố Vy`, mã CRM/mã trên ảnh `VP-TLS-005`; khối AMIS trong báo cáo này đọc đúng nhân viên `Huỳnh Tố Vy`. Bỏ alias chọn `Chị Hương` và không ghép mã `CT-QL-003` vào luồng này.
- **Reason:** Tài khoản nguồn đã đổi người phụ trách/biệt danh, khiến worker bỏ qua tài khoản và báo cáo vẫn ghép số của người trước.
- **Alternatives:** Tạo khóa SaleWork mới sẽ làm đứt URL/snapshot; chỉ đổi tên hiển thị vẫn ghép nhầm dữ liệu CRM/AMIS; tìm gần đúng tên có thể chọn sai tài khoản. Giữ khóa cũ và đổi ánh xạ tường minh.
- **Impact:** Đồng bộ chọn Vy Telesale; bảng, danh sách telesale và ảnh dùng cùng nhãn/mã mới. CRM chỉ cộng snapshot đúng ngày và đúng mã một lần, không nhân bản hàng. Không đổi schema/quyền/thuật toán cộng; các participant lương/tổng kết tháng lịch sử của Nguyễn Thị Như Quỳnh và Nguyễn Thị Kim Hương không bị đổi danh tính. Dữ liệu thật phải được nguồn cập nhật thành công trước khi nghiệm thu đầy đủ.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng ngày 05/12/2026.

## DEC-089 — Công tác phí ba participant báo cáo tháng

- Date: 2026-09-12.
- Decision: Admin nhập công tác phí cho Khoa, Abraham, Kim Hương; báo cáo tháng đọc cùng key/kỳ như lương. Giữ UUID Sales thật nếu có; thêm bảng participant riêng và RPC SECURITY INVOKER nguyên tử.
- Reason: hai participant không có Sales profile, không thể lưu vào FK bảng cũ.
- Alternatives: tạo profile giả hoặc sửa khóa bảng cũ (loại để giữ dữ liệu/quyền hiện có).
- Impact: bảng mới forced RLS Admin-only SELECT/INSERT/UPDATE, không DELETE/service_role; feature query riêng, form cũ giữ nguyên. Không thêm mục công tác phí vào menu Sales, không đổi nguồn AMIS/lương.
- Status: APPROVED — yêu cầu trực tiếp người dùng.

## DEC-088 — Lương Admin cho participant tổng kết tháng

- Date: 2026-09-12.
- Decision: Admin nhập lương theo tháng cho Khoa, Abraham, Kim Hương; dùng Sales UUID thật nếu có, bảng participant riêng nếu không. Báo cáo tháng Admin đọc cùng key/tháng; không hiện mục lương trên tài khoản nhân viên.
- Reason: Abraham/Kim Hương chưa có Sales UUID, form cũ không lưu được; không cần tạo tài khoản giả.
- Alternatives: tạo Sales profile giả (loại); thay khóa bảng lương cũ (loại để bảo toàn dữ liệu).
- Impact: thêm bảng forced RLS Admin-only và RPC SECURITY INVOKER lưu nguyên tử; types generate; danh sách/form/report dùng chung participant. Không đổi AMIS/SaleWork hoặc tháng 8 đặc biệt.
- Status: APPROVED — người dùng xác nhận yêu cầu nhập và hiển thị; migration đã push linked, website chưa xác nhận deployment.

> Status: ACTIVE | Phase: 0 | Last updated: 2026-08-07
> Nguồn sự thật cấp trên: BIKEFORCE_MASTER_SPEC.md → docs/11-decisions.md → tài liệu này
> Đây là **sổ quyết định** của dự án. Theo Master Spec §66, file này đứng ngay sau Master Spec trong thứ tự ưu tiên sự thật.

---

## Quy tắc sử dụng file này

1. Mọi quyết định ảnh hưởng tới kiến trúc, database, permission, workflow hoặc business rule phải có một entry `DEC-xxx` ở đây.
2. Format bắt buộc (Master Spec §55): `Date` / `Decision` / `Reason` / `Alternatives` / `Impact` / `Status`.
3. `Status` chỉ nhận một trong: `APPROVED` (đã chốt, được phép code theo), `PROPOSED` (đề xuất kỹ thuật, chờ người dùng xác nhận hoặc chờ OPEN QUESTION), `SUPERSEDED` (bị thay bởi DEC khác — ghi rõ thay bởi DEC nào), `REJECTED`.
4. **Không được tự ý sửa một quyết định đang `APPROVED`.** Nếu cần đổi: tạo `DEC` mới, đặt DEC cũ thành `SUPERSEDED`, và nếu là business decision thì phải hỏi người dùng trước.
5. Không xoá entry. Lịch sử quyết định là tài sản của dự án.
6. Khi một `OQ-xx` trong `docs/01-business-analysis.md` được trả lời, DEC tương ứng chuyển từ `PROPOSED` → `APPROVED` và phải cập nhật đồng thời các tài liệu bị ảnh hưởng theo ma trận Master Spec §62.

### Phân loại quyết định

| Loại | Ai được quyết | Ghi chú |
|---|---|---|
| **Technical** | Claude Code tự quyết bằng best practice | Vẫn phải ghi vào đây để có vết |
| **Business** | Chỉ người dùng | Không được tự đoán rồi code (Master Spec §7, §71) |
| **Technical có ảnh hưởng nghiệp vụ** | Claude đề xuất, người dùng có quyền veto | Ghi `APPROVED (technical, có thể veto)` |

### Bảng tra nhanh trạng thái

| Status | Số lượng | DEC |
|---|---:|---|
| APPROVED | **38** | DEC-001…DEC-038 — **toàn bộ**. DEC-001…DEC-030 chốt ngày 2026-08-07 sau khi người dùng trả lời đủ 17 OPEN QUESTION; DEC-031 thêm ở Phase 2; DEC-032…DEC-034 ở Phase 3; DEC-035…DEC-037 ở Phase 4; **DEC-038 ở Phase 5** |
| PROPOSED | 0 | — |
| SUPERSEDED | 0 | — |
| REJECTED | 0 | — |
| **Tổng** | **38** | DEC-001…DEC-038 |

> Bảng này từng dừng ở `31` trong khi DEC-032…DEC-037 đã tồn tại bên dưới — lệch phát hiện và sửa ở Phase 5 (2026-08-07). Khi thêm DEC mới, **cập nhật cả bảng này**.

---

## DEC-001

**Date:** 2026-08-07
**Decision:** Tech stack: Next.js 16 App Router + React 19 + TypeScript (strict) + Tailwind CSS v4 + Supabase (PostgreSQL, Auth, Row Level Security), deploy trên Vercel Free.
**Reason:** Đúng yêu cầu bắt buộc của Master Spec §2. Stack một-người-maintain-được, không cần hạ tầng riêng, chi phí 0đ ở quy mô một đội Sales. Supabase gộp cả database + auth + authorization (RLS) nên không phải tự xây tầng phân quyền.
**Alternatives:** (a) Remix/Nuxt + Supabase — không có lợi thế rõ, lệch Master Spec. (b) Next.js + Prisma + Postgres tự host — mất RLS làm biên giới bảo mật, phải tự quản server, tốn tiền. (c) Firebase — model dữ liệu không phù hợp với aggregate/report SQL, và không có SQL cho analytics tháng.
**Impact:** Toàn bộ kiến trúc, deployment, testing.
**Status:** APPROVED (Master Spec đã ấn định)

---

## DEC-002

**Date:** 2026-08-07
**Decision:** Chốt phiên bản chính xác của dependency ở **đầu Phase 1** sau một smoke test, không pin ngay ở Phase 0. Phiên bản stable mới nhất đã kiểm tra trên npm ngày 2026-08-07: `next@16.3.0`, `react@19.2.8`, `typescript@7.0.2`, `tailwindcss@4.3.3`, `@supabase/supabase-js@2.112.2`, `@supabase/ssr@0.12.4`, `zod@4.4.3`, `@playwright/test@1.62.1`, `vitest@4.1.10`, `eslint@10.8.0`, `lucide-react@1.29.0`.
**Reason:** TypeScript 7 và ESLint 10 đều là bản **major** mới. Pin mù rồi phát hiện vỡ giữa Phase 3 thì tốn hơn nhiều so với 15 phút smoke test. Master Spec §2 nói "phiên bản stable phù hợp **tại thời điểm triển khai**", không nói phải là mới nhất bằng mọi giá.
**Alternatives:** (a) Pin ngay hôm nay — rủi ro không tương thích chưa được kiểm chứng. (b) Dùng bản LTS cũ cho chắc — bỏ lỡ cải tiến, và Next 16 vốn đã yêu cầu React 19.
**Impact:** `package.json`, CI, thời lượng Phase 1.
**Status:** APPROVED
**Follow-up bắt buộc:** Phase 1 phải chạy `tsc --noEmit`, `next build`, `next lint` với TypeScript 7. Nếu vỡ → lùi về TypeScript 5.x LTS và ghi kết quả vào chính entry này.

### DEC-002 — KẾT LUẬN SMOKE TEST (2026-08-07, Phase 1)

**Smoke test đã CHẠY THẬT.** Kết quả: **TypeScript 7.0.2 và ESLint 10.8.0 đều KHÔNG dùng được** với Next 16.3.0. Đây là lần đầu ISSUE-004 được kiểm chứng bằng lệnh thật thay vì giả thuyết.

**Phát hiện 0 — `create-next-app@16.3.0` không hề cài TS 7 / ESLint 10.** Template chính thức của Next 16.3 pin `"typescript": "^5"` và `"eslint": "^9"`. Giả định trong `SESSION_CHECKPOINT.md` ("typescript 7.0.2 — do create-next-app cài") là **sai**.

**Phát hiện 1 — TypeScript 7.0.2 làm vỡ lint.** `npx tsc --version` → 7.0.2. `next build` **pass**, `tsc --noEmit` **pass**, nhưng `eslint` **fail exit 2**:

```
typescript-eslint does not support TS 7.0.
Please see .../announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0
See also https://github.com/typescript-eslint/typescript-eslint/issues/10940
```

Nguyên nhân gốc: `typescript-eslint@8.66.0` (do `eslint-config-next@16.3.0` kéo vào) khai báo peer `typescript: ">=4.8.4 <6.1.0"`. TS 7 nằm ngoài range và bị chặn cứng ngay lúc load module, không phải lỗi cấu hình.

**Phát hiện 2 — ESLint 10.8.0 làm vỡ lint, độc lập với TypeScript.** Sau khi hạ TypeScript xuống 6.0.3, `eslint` vẫn **fail exit 2**:

```
TypeError: Error while loading rule 'react/display-name':
contextOrFilename.getFilename is not a function
  at .../eslint-plugin-react/lib/util/version.js:31
```

Nguyên nhân gốc: `eslint-plugin-react@7.37.5` khai báo peer `eslint: "^3 || ... || ^9.7"` và **7.37.5 là bản MỚI NHẤT đang tồn tại trên npm** — chưa có bản nào hỗ trợ ESLint 10. Vì vậy **không** override/resolution nào cứu được; đây là chặn cứng ở thượng nguồn.

**Phiên bản được PIN (đã kiểm chứng cả 3 lệnh xanh):**

| Package | Pin | Ghi chú |
|---|---|---|
| `typescript` | **6.0.3** | Không phải 5.x LTS như phương án dự phòng ban đầu — xem lý do bên dưới |
| `eslint` | **9.39.5** | Bản 9.x mới nhất; đúng dải mà `eslint-config-next@16.3.0` hỗ trợ |
| `next` | 16.3.0 | |
| `react` / `react-dom` | 19.2.8 | |
| `tailwindcss` / `@tailwindcss/postcss` | 4.3.3 | |

**Vì sao TypeScript 6.0.3 chứ không phải 5.x LTS như DEC-002 dự phòng:** `6.0.3` là bản **stable** (không phải beta) và nằm **trong** peer range `<6.1.0` của `typescript-eslint@8.66.0`, nên nó thoả mãn ràng buộc thật sự đang chặn ta. Chính thông báo lỗi của typescript-eslint cũng chỉ sang "TypeScript 6.0 API". Lùi tận 5.x sẽ bỏ đi hai major mà không thu được lợi ích tương thích nào. Đây là **sai lệch có chủ ý** so với câu chữ "TypeScript 5.x LTS" trong DEC-002 gốc, và được ghi lại ở đây đúng theo yêu cầu "không im lặng downgrade".

**Bằng chứng baseline (chạy trên project đã có code Phase 1, không phải project rỗng):**

```
npm run typecheck  → exit 0
npm run lint       → exit 0   (0 error, 0 warning)
npm run build      → exit 0   (Next.js 16.3.0, Turbopack, 3/3 static pages)
```

**Ghi chú thêm — Turbopack:** `create-next-app@16.3.0` **không còn hỏi** về Turbopack và không còn cờ `--turbopack`; Next 16 dùng Turbopack làm bundler mặc định (`▲ Next.js 16.3.0 (Turbopack)`). Chỉ dẫn "trả lời No cho Turbopack" trong checkpoint cũ đã lỗi thời, không áp dụng được.

**Điều KHÔNG bị đánh đổi:** `strict: true` vẫn bật (kèm `noUncheckedIndexedAccess`), và `@typescript-eslint/no-explicit-any` được đặt mức **`error`**. Không rule nào bị tắt để lint chạy được — đúng yêu cầu số 5 của ISSUE-004 § Fix.

**Khi nào xét lại:** khi `eslint-plugin-react` phát hành bản hỗ trợ ESLint 10, **và** `typescript-eslint` hỗ trợ TS ≥ 7.1 (theo dõi typescript-eslint#10940). Lúc đó nâng cấp bằng một DEC mới, không sửa đè entry này.

---

## DEC-003

**Date:** 2026-08-07
**Decision:** Đọc dữ liệu bằng **Server Components**, ghi dữ liệu bằng **Server Actions**. **Không** xây tầng REST API riêng cho CRUD báo cáo. Ngoại lệ duy nhất là một Route Handler `GET /api/reports/[id]/share-image` vì nó phải trả về binary PNG.
**Reason:** Ít tầng hơn = ít chỗ quên kiểm tra quyền hơn. Server Action chạy trên server, dùng đúng session cookie của user nên RLS tự áp dụng. Một REST API riêng chỉ tạo thêm một bề mặt tấn công phải bảo vệ lại từ đầu. Đây cũng là guideline mà ui-ux-pro-max trả về cho stack `nextjs` ("Use Server Actions for mutations", "Fetch data in Server Components").
**Alternatives:** (a) Route Handlers cho mọi mutation — nhiều boilerplate, phải tự parse/validate/authorize lặp lại. (b) Gọi thẳng `supabase-js` từ client component — mất khả năng giữ logic nghiệp vụ ở server, và phải tin client hoàn toàn.
**Impact:** `docs/07-api-data-flow.md`, cấu trúc `features/*/actions.ts`, chiến lược test.
**Status:** APPROVED

---

## DEC-004

**Date:** 2026-08-07
**Decision:** **Row Level Security là biên giới bảo mật thật sự.** Middleware, layout guard và kiểm tra trong Server Action chỉ là *defense in depth* và trải nghiệm người dùng.
**Reason:** Master Spec §5 nói thẳng: "Không coi việc ẩn nút/menu phía frontend là security". Nếu chỉ chặn ở tầng ứng dụng thì bất kỳ lỗi logic nào, hoặc bất kỳ ai cầm anon key gọi thẳng PostgREST, đều đọc được dữ liệu người khác. RLS chặn tại tầng database nên không có đường vòng.
**Alternatives:** (a) Chỉ kiểm tra ở tầng app, tắt RLS cho nhanh — bị Master Spec §71 cấm và là lỗ hổng thật. (b) Chỉ RLS, bỏ hết guard ở app — người dùng sẽ thấy trang trắng/lỗi thay vì thông báo tử tế, UX kém.
**Impact:** Mọi migration, mọi bảng mới, `docs/06-auth-permissions.md`, bộ test RLS.
**Status:** APPROVED

---

## DEC-005

**Date:** 2026-08-07
**Decision:** `SUPABASE_SERVICE_ROLE_KEY` **chỉ** được dùng cho các thao tác quản trị tài khoản (`auth.admin.createUser`, `auth.admin.updateUserById`). **Tuyệt đối không** dùng service role client để đọc/ghi `daily_reports` hay `profiles`.
**Reason:** Service role bỏ qua toàn bộ RLS. Mỗi lần dùng nó là một lần tự tay tháo biên giới bảo mật. Việc tạo user bắt buộc phải có nó (Supabase Auth Admin API), còn mọi việc khác thì server client dưới session của user đã đủ.
**Alternatives:** Dùng service role cho các truy vấn admin cho "tiện" — sẽ khiến RLS không còn được kiểm chứng ở đường dữ liệu admin, và một lỗi thiếu điều kiện `where` là lộ toàn bộ dữ liệu.
**Impact:** `lib/supabase/admin.ts` (có `import 'server-only'`), code review checklist, NFR-005.
**Status:** APPROVED

---

## DEC-006

**Date:** 2026-08-07
**Decision:** Hàm `public.is_admin()` được khai báo `STABLE SECURITY DEFINER SET search_path = public, pg_temp`, và trong policy luôn được gọi dưới dạng `(select public.is_admin())`.
**Reason:** Hai lý do kỹ thuật cụ thể:
1. **Chống đệ quy vô hạn** — policy trên `profiles` cần biết user có phải admin không, mà thông tin đó nằm trong chính `profiles`. Nếu hàm không `SECURITY DEFINER`, việc đọc `profiles` lại kích hoạt policy đó, gây đệ quy và Postgres báo lỗi.
2. **Hiệu năng** — bọc trong `(select ...)` khiến Postgres nâng biểu thức thành InitPlan, đánh giá **một lần cho cả câu lệnh** thay vì một lần cho **mỗi dòng**.
`SET search_path` là bắt buộc với hàm `SECURITY DEFINER` để chống tấn công chiếm quyền qua schema giả.
**Alternatives:** (a) Nhét `role` vào custom JWT claim qua Auth Hook — nhanh hơn nữa nhưng thêm cấu hình, và claim bị "cũ" cho tới khi token refresh (nguy hiểm khi vừa deactivate một tài khoản). (b) Không có hàm, viết subquery trực tiếp trong từng policy — lặp code, vẫn đệ quy.
**Impact:** `supabase/migrations/0003_functions_triggers.sql`, `0004_rls_policies.sql`, ISSUE-005.
**Status:** APPROVED

### DEC-006 — KẾT LUẬN PHASE 2 (đã chạy thật, 2026-08-07)

`docs/02 §11 CẢNH BÁO 2` đặt ra một rủi ro chưa được kiểm chứng: `force row level security` áp policy cho **cả chủ sở hữu bảng**, nên có thể (1) làm đệ quy `42P17` quay lại dù đã `SECURITY DEFINER`, và (2) làm `handle_new_user()` **không INSERT được** vào `profiles` (bảng cố ý không có INSERT policy) ⇒ `auth.admin.createUser` hỏng ⇒ UC-17 vỡ. Tài liệu yêu cầu chạy thật hai kịch bản trước khi quyết chọn lối thoát (A) hay (B).

**Đã chạy thật trên Supabase local (Postgres 17.6.1.156). Rủi ro KHÔNG xảy ra. Không cần lối thoát nào.**

```text
select rolname, rolsuper, rolbypassrls from pg_roles where rolname in (...);

    rolname        | rolsuper | rolbypassrls
-------------------+----------+--------------
 anon              | f        | f
 authenticated     | f        | f
 postgres          | f        | t      ← owner của bảng và của hàm
 service_role      | f        | t
 supabase_admin    | t        | t
 supabase_auth_admin | f      | f
```

Vì `postgres` — chủ sở hữu của `public.profiles` và của cả 7 function/trigger — **có `rolbypassrls`**, `FORCE ROW LEVEL SECURITY` không áp lên nó. Do đó:

- `is_admin()` chạy `SECURITY DEFINER` dưới quyền `postgres` ⇒ truy vấn `profiles` bên trong không bị áp lại policy ⇒ **không đệ quy**. Khoá bằng test `db-functions.test.ts › DEC-006 — SECURITY DEFINER nên KHÔNG gây đệ quy 42P17`.
- `handle_new_user()` **INSERT được** vào `profiles` dù bảng không có INSERT policy nào. Khoá bằng test `daily-reports.constraints.test.ts › handle_new_user() › sinh được profiles dưới FORCE RLS`, và mọi `createTestUser()` trong bộ test đều đi qua `auth.admin.createUser` thật.

**Kết luận:** giữ nguyên `enable` + `force row level security` trên cả hai bảng, đúng thiết kế gốc. Lối thoát (A) *(bỏ `force` trên `profiles`)* và (B) *(đưa `role` vào custom JWT claim)* **không được dùng** và vẫn nằm nguyên trong `docs/02 §11` như phương án dự phòng nếu Supabase đổi quyền của role `postgres` trong tương lai.

Cách khai báo hàm cũng được khoá bằng test: `provolatile = 's'`, `prosecdef = true`, và `proconfig` chứa `search_path=` cho cả `is_admin()` lẫn `is_active_sales()`.

---

## DEC-007

**Date:** 2026-08-07
**Decision:** Phần trăm hoàn thành (achievement) **không bao giờ được lưu vào database**. Luôn tính tại runtime từ `target_*` và `actual_*` bằng `lib/kpi.ts`.
**Reason:** Master Spec §23 yêu cầu. Giá trị dẫn xuất mà đem lưu thì sẽ có ngày lệch với dữ liệu gốc (sửa actual mà quên tính lại). Ngoài ra công thức còn đang chờ chốt trường hợp `target = 0` (OQ-11) — lưu sẵn nghĩa là phải backfill toàn bộ khi đổi quy tắc.
**Alternatives:** (a) Lưu cột `achievement_pct` — rủi ro lệch dữ liệu, phải backfill. (b) Dùng generated column trong Postgres — không xử lý được nhánh `target=0 → hiển thị "—"` vì đó là quy tắc hiển thị, không phải số.
**Impact:** `docs/02-database-design.md` (mục Persisted vs Derived), `lib/kpi.ts`, BR-011.
**Status:** APPROVED

---

## DEC-008

**Date:** 2026-08-07
**Decision:** Tiền lưu dưới dạng **`bigint` số nguyên VND**. Không dùng `numeric`, không dùng `float`, không lưu chuỗi đã format. Định dạng chỉ diễn ra ở tầng hiển thị bằng `Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 })`.
**Reason:** Master Spec §26 yêu cầu không lưu chuỗi đã format. VND không có đơn vị nhỏ hơn đồng nên số nguyên là biểu diễn tự nhiên, không có sai số dấu phẩy động. `bigint` chứa thoải mái doanh thu 12 chữ số (trần BR-017 là 100 tỷ). `Intl` có sẵn trong runtime, không thêm dependency.
**Alternatives:** (a) `numeric(15,0)` — đúng nhưng chậm hơn và không cần phần thập phân. (b) `float8` — sai số, tuyệt đối không dùng cho tiền. (c) Lưu `"125.000.000 ₫"` — không cộng/so sánh/aggregate được.
**Impact:** Schema, `lib/currency.ts`, mọi form nhập tiền, export CSV.
**Status:** APPROVED

---

## DEC-009

**Date:** 2026-08-07
**Decision:** Ngày nghiệp vụ tính bằng `Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())` (trả thẳng chuỗi `YYYY-MM-DD`) ở tầng ứng dụng, và bằng `(now() at time zone 'Asia/Ho_Chi_Minh')::date` ở tầng database. **Không thêm thư viện timezone.**
**Reason:** Master Spec §27 bắt buộc ngày nghiệp vụ là ngày tại Việt Nam. `Intl` có sẵn trong Node 22 và mọi trình duyệt hiện đại với đầy đủ dữ liệu IANA; locale `en-CA` cho ra đúng định dạng ISO. Thêm `date-fns-tz` hoặc `luxon` chỉ để làm một việc này là ~20KB thừa cho một app dùng trên mạng di động (NFR-001, NFR-003).
**Alternatives:** (a) `date-fns-tz` / `luxon` / `dayjs+utc+timezone` — chính xác tương đương, nặng hơn. (b) Cộng thủ công `+7h` vào UTC — sai về nguyên tắc và dễ hỏng, dù VN hiện không có DST.
**Impact:** `lib/date.ts`, `public.vn_today()`, NFR-011, bộ unit test biên 23:00–01:00.
**Status:** APPROVED

---

## DEC-010

**Date:** 2026-08-07
**Decision:** Ảnh báo cáo 9:16 (1080×1920 PNG) được sinh **ở phía server** bằng `ImageResponse` của `next/og` (Satori), phục vụ qua Route Handler `GET /api/reports/[id]/share-image`. **Không** chụp màn hình DOM.
**Reason:** Đây là quyết định kỹ thuật quan trọng nhất của tính năng và cần nêu rõ vì sao đi khác gợi ý trong Master Spec §13:
1. **Zalo in-app webview.** Sales sẽ mở app từ link trong Zalo. Kỹ thuật `foreignObject` + canvas mà `html-to-image`/`html2canvas` dùng là chỗ vỡ kinh điển trên webview nhúng và Safari iOS. Server-side render không phụ thuộc trình duyệt.
2. **Tailwind v4 sinh màu `oklch()`.** Các thư viện capture DOM xử lý color space này không ổn định.
3. **Font tiếng Việt.** Chụp DOM đòi web font phải load xong trước khi chụp, nếu không chữ bị fallback và **mất dấu**. Server nhúng file font là tất định.
4. **Kích thước tất định.** Luôn đúng 1080×1920 bất kể devicePixelRatio của máy.
5. **Bundle client.** Không thêm ~50KB JS vào app mà Sales tải qua mạng di động (NFR-003).
**Alternatives:** (a) `html-to-image` client-side — đúng gợi ý Master Spec, nhưng 5 rủi ro trên đều hiện hữu. (b) `html2canvas` — cũ hơn, xử lý CSS hiện đại kém hơn `html-to-image`. (c) Puppeteer/Playwright server-side — vượt giới hạn Vercel Free về kích thước function và thời gian chạy.
**Impact:** `app/api/reports/[id]/share-image/route.ts`, `features/report-share/DailyReportShareCard.tsx`, Phase 6, ISSUE-002.
**Ràng buộc đã ghi nhận:** Satori chỉ hỗ trợ tập con CSS (flexbox, **không có grid**; phần tử có nhiều con phải khai báo `display:flex`), và phải commit một file font có bộ dấu tiếng Việt (Inter hoặc Be Vietnam Pro, subset `latin` + `vietnamese`) để đọc bằng `fs` ở Node runtime.
**Fallback đã ghi nhận:** Nếu đầu Phase 6 chứng minh Satori không dựng nổi layout cần thiết → chuyển sang `html-to-image` với `next/dynamic({ ssr: false })`, chờ `document.fonts.ready` trước khi chụp, và một bảng màu hex thuần (không `oklch`) riêng cho thẻ share. Khi đó phải tạo `DEC` mới, **không sửa lén entry này**.
**Status:** APPROVED (technical, người dùng có quyền veto)

---

## DEC-011

**Date:** 2026-08-07
**Decision:** Phân phối ảnh bằng **Web Share API** (`navigator.share({ files: [...] })`) khi trình duyệt hỗ trợ, fallback sang `<a download>` khi không.
**Reason:** Mục tiêu thật của tính năng là "gửi lên Zalo". Web Share API mở thẳng share sheet của hệ điều hành, trong đó có Zalo — một chạm là xong. Nếu chỉ cho tải file, Sales phải: tải → mở Zalo → chọn ảnh → tìm trong thư viện. Fallback `<a download>` với `Content-Disposition: attachment` đảm bảo vẫn dùng được trên desktop và trên webview không hỗ trợ.
**Alternatives:** (a) Chỉ download — UX kém hơn hẳn trên đúng thiết bị mục tiêu. (b) Deep link `zalo://` — không có API công khai ổn định để đính kèm file.
**Impact:** `features/report-share/`, FR-020, checklist kiểm thử thiết bị thật, ISSUE-003.
**Status:** APPROVED

---

## DEC-012

**Date:** 2026-08-07
**Decision:** Design system: **Swiss Modernism 2.0** làm nền + **Executive Dashboard** cho phần KPI + **Flat Design** cho cảm giác tương tác. **Bác bỏ** kết quả tự động "Exaggerated Minimalism" mà công cụ `ui-ux-pro-max --design-system` trả về.
**Reason:** Công cụ đã được **chạy thật** hai lần với hai bộ từ khoá khác nhau và cả hai lần đều trả về style "Exaggerated Minimalism", mà chính dữ liệu của công cụ ghi `Best For: Fashion, architecture, portfolios, agency landing pages, luxury brands, editorial` và effects `font-size: clamp(3rem, 10vw, 12rem); font-weight: 900; massive whitespace`. Đó là ngôn ngữ thị giác cho trang giới thiệu thương hiệu, không phải cho công cụ nhập liệu một tay ngoài thị trường. Chính skill có quy tắc `style-match` ("Match style to product type") và hướng dẫn "Can't decide on style/color → re-run with different keywords", nên đã tra lại bằng `--domain style` và lấy kết quả xếp hạng 1: Swiss Modernism 2.0 (`Accessibility: WCAG AAA`, `Performance: Excellent`, `Tailwind 10/10`, `Complexity: Low`).
**Alternatives:** (a) Dùng nguyên "Exaggerated Minimalism" — sai loại sản phẩm. (b) **Bento Box Grid** (xếp hạng 2) — card kích thước lệch nhau làm khó quét mắt một bảng 4 chỉ tiêu cố định. (c) **Glassmorphism** (xếp hạng 6) — chính công cụ gắn cờ `Performance ⚠ Good` và `Accessibility ⚠ Ensure 4.5:1`, lại không đọc được ngoài nắng, tức là hỏng đúng bối cảnh sử dụng thật.
**Impact:** `docs/05-ui-ux-design.md`, toàn bộ component UI.
**Status:** APPROVED

---

## DEC-013

**Date:** 2026-08-07
**Decision:** Chỉ dùng **một** font: **Inter** (variable, subset `latin` + `vietnamese`, nạp qua `next/font/google` với `display: swap`). Căn cột số bằng `font-variant-numeric: tabular-nums` thay vì thêm một font mono.
**Reason:** Đi khác kết quả xếp hạng 1 của công cụ (cặp "Dashboard Data" = Fira Code + Fira Sans), vì ba lý do:
1. Một họ font thay vì hai ≈ giảm một nửa payload font — Sales dùng mạng di động ngoài thị trường (quy tắc `font-loading`/`font-preload` mục §3 Performance của skill).
2. Inter có bộ dấu tiếng Việt đầy đủ và đã được kiểm chứng rộng rãi.
3. Mục đích của cặp Mono+Sans là căn thẳng cột số — `tabular-nums` đạt đúng mục đích đó mà không tốn thêm font (quy tắc `number-tabular` mục §6 của skill).
Kết quả xếp hạng 4 của chính công cụ ("Minimal Swiss" = Inter, `Best For: Dashboards, admin panels, enterprise apps`) mô tả đúng sản phẩm này hơn.
**Alternatives:** (a) Fira Code + Fira Sans như công cụ đề xuất — nặng gấp đôi, lợi ích trùng với `tabular-nums`. (b) Be Vietnam Pro — thiết kế riêng cho tiếng Việt, nhưng ít bộ trọng lượng biến thiên hơn và không có lợi thế rõ cho giao diện số liệu. Vẫn giữ làm lựa chọn thay thế nếu Inter gặp vấn đề hiển thị dấu ở font nhúng của thẻ share.
**Impact:** `app/layout.tsx`, `tailwind.config`, file font nhúng cho DEC-010.
**Status:** APPROVED

---

## DEC-014

**Date:** 2026-08-07
**Decision:** Bảng màu lấy từ palette "Analytics Dashboard" của skill nhưng **sửa lại những giá trị đo contrast không đạt**. Cụ thể: chữ amber trên nền trắng dùng `#B45309` (không dùng `#D97706`); nền success có chữ trắng dùng `#15803D` (không dùng `#16A34A`); nền destructive có chữ trắng dùng `#B91C1C`; viền của **control tương tác** dùng `#64748B` (không dùng `#DBEAFE` hay `#94A3B8`).
**Reason:** Toàn bộ tỉ lệ contrast đã được **tính bằng công thức WCAG relative luminance**, không ước lượng bằng mắt. Kết quả đo:

| Cặp màu | Tỉ lệ | Kết luận |
|---|---:|---|
| `#D97706` trên `#FFFFFF` | 3.19:1 | **Trượt** AA cho chữ thường → chỉ dùng làm nền/đồ hoạ |
| `#B45309` trên `#FFFFFF` | 5.02:1 | Đạt AA → dùng làm **chữ** amber |
| Trắng trên `#16A34A` | 3.30:1 | **Trượt** AA cho chữ thường |
| Trắng trên `#15803D` | 5.02:1 | Đạt AA |
| Trắng trên `#B91C1C` | 6.47:1 | Đạt AA |
| `#DBEAFE` trên `#FFFFFF` | 1.22:1 | **Trượt** WCAG 1.4.11 (cần ≥3:1) cho viền control |
| `#94A3B8` trên `#FFFFFF` | 2.56:1 | **Trượt** |
| `#64748B` trên `#FFFFFF` | 4.76:1 | Đạt |
| `#0F172A` trên `#F8FAFC` | 17.06:1 | AAA |
| Trắng trên `#1E40AF` | 8.72:1 | AAA |

Palette do công cụ sinh ra là điểm khởi đầu tốt nhưng không phải bản kiểm định — NFR-007 yêu cầu WCAG 2.2 AA thật.
**Alternatives:** Dùng nguyên palette gốc — sẽ trượt kiểm định a11y ở Phase 11 và phải sửa lại toàn bộ token khi UI đã dựng xong, đắt hơn nhiều.
**Impact:** `app/globals.css` (CSS custom properties), `docs/05-ui-ux-design.md`, kiểm thử axe.
**Status:** APPROVED

---

## DEC-015

**Date:** 2026-08-07
**Decision:** **Không dùng GSAP** hay bất kỳ thư viện animation nào. Chuyển động chỉ bằng CSS `transition` trên `transform` và `opacity`, thời lượng 150–200ms, và luôn tôn trọng `prefers-reduced-motion`.
**Reason:** Công cụ ui-ux-pro-max có gợi ý một snippet GSAP ScrollTrigger kèm design system. Nhưng dial motion đặt ở mức 2/10 và Master Spec §4 nói rõ "Không animation dư thừa". Toàn bộ nhu cầu chuyển động của app này (nút nhấn, toast, mở/đóng) nằm gọn trong CSS. Thêm GSAP là thêm ~70KB JS cho một app dùng trên mạng di động, đổi lấy đúng con số 0 giá trị nghiệp vụ.
**Alternatives:** (a) GSAP như gợi ý — không tương xứng. (b) Framer Motion — nhẹ hơn GSAP nhưng vẫn thừa cho nhu cầu này.
**Impact:** `package.json`, `docs/05-ui-ux-design.md`, NFR-003.
**Status:** APPROVED

---

## DEC-016

**Date:** 2026-08-07
**Decision:** **Không làm dark mode ở v1.** App chỉ có light theme. Ngoại lệ duy nhất: thẻ ảnh chia sẻ 9:16 vốn là nền tối cố định (`#0B1220`) vì lý do thiết kế, không phải theme.
**Reason:** Dark mode nhân đôi số cặp màu phải kiểm định contrast, nhân đôi khối lượng QA thị giác, và không giải quyết vấn đề nào của người dùng ngay lúc này. Sales dùng ngoài trời ban ngày — light theme độ tương phản cao là đúng bối cảnh. Nói rõ ở đây để đây là **quyết định**, không phải nợ kỹ thuật bị bỏ quên.
**Alternatives:** Làm dark mode ngay — tăng phạm vi MVP mà không có yêu cầu.
**Impact:** `docs/05-ui-ux-design.md`, `docs/10-future-roadmap.md`.
**Status:** APPROVED

---

## DEC-017

**Date:** 2026-08-07
**Decision:** Đường dẫn đăng nhập là `/login`, dùng route group `app/(auth)/login/`. Master Spec §49 nêu ví dụ `/auth/login`.
**Reason:** Master Spec ghi rõ đó là "Ví dụ routes". Route group `(auth)` không xuất hiện trong URL nên vẫn tổ chức được code theo nhóm mà URL ngắn gọn. Hệ thống chỉ có đúng một trang auth (không có register/forgot public) nên tiền tố `/auth/` không mang thêm thông tin.
**Alternatives:** Dùng `/auth/login` đúng chữ trong ví dụ — dài hơn mà không lợi ích.
**Impact:** `app/(auth)/login/page.tsx`, middleware matcher, mọi redirect, test E2E.
**Status:** APPROVED

---

## DEC-018

**Date:** 2026-08-07
**Decision:** Điều hướng: bottom tab bar trên mobile (Sales 3 mục, Admin 4 mục — mỗi mục có **cả icon và nhãn chữ**), chuyển sang sidebar trái cố định từ breakpoint 1024px. **Không bao giờ** hiển thị đồng thời hai kiểu.
**Reason:** Áp dụng trực tiếp các quy tắc của skill: `bottom-nav-limit` (tối đa 5 mục, có nhãn), `nav-label-icon` (icon-only làm giảm khả năng khám phá), `adaptive-navigation` (màn ≥1024px nên dùng sidebar), `avoid-mixed-patterns` (không trộn Tab + Sidebar + Bottom Nav cùng một cấp). Admin chủ yếu làm việc trên desktop, Sales chủ yếu trên điện thoại — một hệ điều hướng phục vụ đúng cả hai.
**Alternatives:** (a) Hamburger menu trên mobile — giấu điều hướng, thêm một chạm cho tác vụ hằng ngày. (b) Chỉ top nav — khó với tới bằng ngón cái trên điện thoại lớn.
**Impact:** `components/layout/`, `docs/05-ui-ux-design.md`.
**Ràng buộc kèm theo:** bottom bar phải có `padding-bottom: env(safe-area-inset-bottom)` và nội dung trang phải có `padding-bottom` bù chiều cao bar (quy tắc `safe-area-awareness`, `fixed-element-offset`).
**Status:** APPROVED

---

## DEC-019

**Date:** 2026-08-07
**Decision:** Bảng đối chiếu Cam kết / Thực đạt / % hiển thị dạng **4 thẻ xếp dọc** trên mobile, và chỉ chuyển sang `<table>` thật từ breakpoint 768px.
**Reason:** Bảng 4 cột (Chỉ tiêu | Cam kết | Thực đạt | Hoàn thành) chứa số tiền VND dài không vừa màn 375px. Quy tắc `horizontal-scroll` của skill cấm cuộn ngang trên mobile, và Master Spec §4 cấm "thiết kế như desktop dashboard rồi thu nhỏ". Đây chính là màn hình mà Sales nhìn nhiều nhất nên không được thoả hiệp.
**Alternatives:** (a) `<table>` cuộn ngang — vi phạm quy tắc, khó đọc. (b) Thu nhỏ chữ cho vừa — vi phạm `readable-font-size` (tối thiểu 16px trên mobile).
**Impact:** `features/report/ComparisonTable.tsx`, `docs/05-ui-ux-design.md`.
**Status:** APPROVED

---

## DEC-020

**Date:** 2026-08-07
**Decision:** Enum `report_status` chỉ có **hai** giá trị: `MORNING_SUBMITTED` và `COMPLETED`. Không thêm `DRAFT`, không thêm `LOCKED`.
**Reason:** Master Spec §10 cho phép thêm nhưng nhấn mạnh "chỉ khi thật sự cần" và "Không làm workflow phức tạp vô ích". `DRAFT` không cần vì bản nháp được giữ ở localStorage phía client (FR-035), server chỉ nhận bản đã gửi. `LOCKED` không cần vì ở phương án mặc định, chính điều kiện `status = 'MORNING_SUBMITTED'` trong RLS policy đã tự khoá báo cáo ngay khi nó chuyển sang `COMPLETED` — trạng thái khoá là *dẫn xuất*, không cần lưu.
**Alternatives:** Thêm cả 4 trạng thái ngay từ đầu — thêm nhánh xử lý, thêm test, thêm chỗ sai, chưa có nhu cầu thật.
**Impact:** Schema, `guard_report_transition()`, UI dashboard.
**Lưu ý:** Nếu OQ-04 trả lời là "Admin được quyền khoá/mở khoá", sẽ cần `LOCKED` hoặc một cột `locked_at` — khi đó tạo DEC mới và đặt entry này thành `SUPERSEDED`.
**Status:** APPROVED

---

## DEC-021

**Date:** 2026-08-07
**Decision:** **Không dùng Supabase Storage** để lưu ảnh báo cáo. Ảnh được sinh và stream trực tiếp về client, không lưu lại ở đâu.
**Reason:** Master Spec §13 nói "Không bắt buộc lưu ảnh lên Supabase". Ảnh là hàm thuần của dữ liệu báo cáo — có thể tạo lại bất cứ lúc nào. Lưu ảnh sẽ tốn quota Storage của gói Free, tạo thêm một nguồn sự thật có thể lệch với dữ liệu (sửa báo cáo mà ảnh cũ vẫn còn), và phát sinh nhu cầu bảo mật cho bucket.
**Alternatives:** Lưu ảnh và trả link — chỉ có ý nghĩa nếu cần chia sẻ link công khai, mà đây là app nội bộ.
**Impact:** Kiến trúc, NFR-013.
**Status:** APPROVED

---

## DEC-022

**Date:** 2026-08-07
**Decision:** Test database và test RLS chạy trên **Supabase local** (khởi động bằng Supabase CLI), **không bao giờ** chạy trên project staging/production.
**Reason:** Test RLS phải tạo user thật, đăng nhập thật, và cố tình thực hiện các thao tác trái phép. Chạy những việc đó trên dữ liệu thật là không chấp nhận được. Supabase local dựng đúng cùng bộ migration nên kết quả có giá trị tương đương.
**Alternatives:** Test trên một project Supabase riêng trên cloud — tốn thêm project, chậm hơn, vẫn có rủi ro cấu hình sai trỏ nhầm.
**Impact:** `docs/08-testing-strategy.md`, cấu hình CI.
**Status:** APPROVED

---

## DEC-023

**Date:** 2026-08-07
**Decision:** Cấu trúc thư mục:
```
app/          route, layout, page — không chứa business logic
components/   ui/ (primitive không biết nghiệp vụ) + layout/
features/     <tên nghiệp vụ>/ — component + actions + queries của một nghiệp vụ
lib/          kpi, currency, date, validation (Zod), supabase clients, auth helpers
services/     truy cập dữ liệu thuần — nhận supabase client làm tham số, trả typed data
types/        database.types.ts (generate) + domain types
supabase/     migrations/ + seed.sql + config.toml
docs/         tài liệu kiểm soát dự án
```
Hai quy tắc cứng: **business logic không nằm trong component**, **data access không nằm trong component**.
**Reason:** Bám sát gợi ý Master Spec §36 và yêu cầu tách UI / data access / validation / business logic / permission / formatting / image export. `services/` nhận client làm tham số (thay vì tự tạo) để cùng một hàm chạy được dưới cả server client lẫn test client, và để không có chỗ nào lỡ tay dùng service-role client.
**Alternatives:** (a) Cấu trúc phẳng theo loại (`components/`, `hooks/`, `utils/`) — file liên quan nằm rải rác khi tính năng lớn dần. (b) Feature-sliced nghiêm ngặt — thừa tầng cho quy mô MVP này.
**Impact:** Toàn bộ codebase, `AGENTS.md`.
**Status:** APPROVED

---

## DEC-024

**Date:** 2026-08-07
**Decision:** PWA chỉ ở mức **manifest + icon + `display: standalone`** để Sales "Add to Home Screen". **Không** service worker, **không** offline sync ở v1.
**Reason:** Master Spec §29 nói "Không bắt buộc offline sync trong MVP". Offline sync cho dữ liệu có ràng buộc `UNIQUE(sales_id, report_date)` kéo theo bài toán giải quyết xung đột — đắt và dễ sai. Add to Home Screen đã mang lại phần lớn giá trị (mở nhanh như app, không có thanh địa chỉ) với chi phí gần bằng không.
**Alternatives:** PWA đầy đủ có offline queue — phức tạp gấp bội, rủi ro mất/nhân bản dữ liệu.
**Impact:** `app/manifest.ts`, `docs/10-future-roadmap.md`.
**Ghi chú:** Rủi ro mất dữ liệu khi mạng chập chờn đã được xử lý ở mức nhẹ hơn bằng draft localStorage (FR-035) — server vẫn là nguồn sự thật duy nhất (Master Spec §30).
**Status:** APPROVED

---

## DEC-025

**Date:** 2026-08-07
**Decision:** Khi `target = 0`:
- `actual = 0` → hiển thị **`100,0%`**, status `EXCEEDED` (đã làm đúng cam kết).
- `actual > 0` → **hiển thị số vượt tuyệt đối có dấu cộng và đơn vị**, ví dụ `+3 xe`, `+2 điểm`, `+5 khách`, `+3.000.000 ₫`; nhãn "Vượt kế hoạch"; `percent = null`.
- **Tuyệt đối không** hiển thị `NaN` hay `∞` ở bất kỳ đâu.
- Trong mọi phép **tổng hợp của Admin** (achievement trung bình, ngày đạt KPI), dòng có `target = 0 && actual > 0` bị **loại khỏi mẫu số**, không được quy thành 0% hay 100%.

**Reason:** Master Spec §9 bắt buộc "Trường hợp target = 0 phải có business rule rõ ràng trước khi chốt" và cấm `NaN`/`Infinity`. `x/0` không xác định về mặt toán học nên bắt buộc phải là một quy ước nghiệp vụ. Người dùng đã chọn phương án này (2026-08-07) vì nó **vừa trung thực vừa còn thông tin**: không bịa ra một con số phần trăm vô nghĩa, đồng thời vẫn cho người đọc biết đã vượt **bao nhiêu**. Phương án hiển thị `—` tuy trung thực nhưng làm mất thông tin; phương án quy về `100%` che mất việc cam kết quá thấp.
**Alternatives:** (a) Hiển thị `—` + nhãn "Vượt kế hoạch" — trung thực nhưng cụt thông tin. (b) Quy cả hai trường hợp về `100%` — đơn giản nhất nhưng che việc cam kết 0 mà vẫn được tính "đạt" mỗi ngày. (c) Cấm `target = 0` ở validation (bắt tối thiểu 1) — không bao giờ gặp chia-cho-0, nhưng ngày đi bảo hành/chăm sóc khách thật sự không có mục tiêu bán xe thì Sales buộc phải khai số giả, làm nhiễu số liệu.
**Impact:** `lib/kpi.ts` (`AchievementResult` phải mang thêm trường hiển thị số vượt và đơn vị), bảng đối chiếu ở `docs/05 §7.3`, thẻ ảnh 9:16, aggregate của Admin, bộ unit test cho `calculateAchievement`.
**Ràng buộc kèm theo:** đơn vị hiển thị khác nhau theo chỉ tiêu — `xe` (doanh số), `điểm` (viếng thăm), `khách` (khách hàng), và **định dạng tiền VND đầy đủ** cho doanh thu (dùng `formatCurrencyVND`, không rút gọn). Vì vậy `calculateAchievement()` phải nhận thêm tham số đơn vị, hoặc trả về số vượt thô để tầng hiển thị tự format — chốt cách cài đặt ở Phase 5.
**Status:** **APPROVED** (người dùng xác nhận 2026-08-07 — OQ-11 đã trả lời)

---

## DEC-026

**Date:** 2026-08-07
**Decision:** Bộ quy tắc sửa/xoá, **đã được người dùng xác nhận toàn bộ**:
- **BR-019 / OQ-04** — Sales chỉ sửa được báo cáo của chính mình khi `status = 'MORNING_SUBMITTED'`. Khi đã `COMPLETED` thì **khoá vĩnh viễn**, kể cả trong cùng ngày.
- **BR-020 / OQ-05** — Admin **không** sửa số liệu báo cáo của Sales. Không có policy `UPDATE` nào cho Admin trên `daily_reports`.
- **BR-021 / OQ-12** — Báo cáo chỉ được tạo/sửa cho **đúng ngày hôm nay** theo giờ Việt Nam. Không nhập bù ngày cũ, không giới hạn giờ trong ngày.
- **BR-013 / OQ-13** — **Không xoá báo cáo.** Không cấp `DELETE` policy, không `GRANT DELETE` cho `authenticated`. Không có cột `deleted_at` (không soft delete).
**Reason:** Cả bốn nằm trong nhóm Master Spec §31 và §32 yêu cầu **phải hỏi**; người dùng đã trả lời ngày 2026-08-07 và chọn đúng phương án chặt nhất. Khoá sau khi `COMPLETED` bảo vệ đúng điểm nhạy cảm — Sales đã xuất ảnh gửi Zalo rồi thì số liệu trên hệ thống không được khác ảnh đã gửi. Không cho Admin sửa nghĩa là **chưa cần audit log** (AF-12) trong v1, giữ hệ thống gọn.
**Alternatives:** (a) Cho sửa trong ngày — tiện cho Sales nhưng số liệu Admin đang xem có thể đổi dưới chân. (b) Cho Admin sửa — bắt buộc phải có audit log trước, nếu không không ai chứng minh được số liệu gốc.
**Impact:** RLS policy `reports_update_own_open` (điều kiện `status = 'MORNING_SUBMITTED'` giữ nguyên và **chính nó** là cơ chế khoá), `guard_report_transition()`, không tồn tại action `adminUpdateReport` / `deleteReport`, UI ẩn nút Sửa khi `COMPLETED`.
**Hệ quả vận hành cần lưu ý:** vì **không ai** sửa được sau khi hoàn tất, Sales nhập sai số thì cách xử lý duy nhất là ghi nhận ngoài hệ thống. Nếu thực tế vận hành thấy việc này gây khó, hãy mở lại OQ-04/OQ-05 bằng một `DEC` mới — **và phải làm audit log (AF-12) trước khi bật quyền sửa**.
**Status:** **APPROVED** (người dùng xác nhận 2026-08-07 — OQ-04, OQ-05, OQ-12, OQ-13 đã trả lời)

---

## DEC-027

**Date:** 2026-08-07
**Decision:** Khởi tạo git repository kèm `.gitignore` chuẩn Next.js chặn `.env*` (trừ `.env.example`), `node_modules/`, `.next/`, `test-results/`, `playwright-report/`. *(Mốc thời gian đã được **DEC-028** điều chỉnh: git được init ngay ở Phase 0 thay vì Phase 1, vì remote GitHub đã có sẵn. Yêu cầu `.gitignore` phải tồn tại trước commit đầu tiên vẫn giữ nguyên và **đã được kiểm chứng thực nghiệm** bằng cách thử `git add` một file `.env.local` giả — nó không được stage.)*
**Reason:** Không có version control thì không có đường lùi. Cần đặt `.gitignore` **trước** commit đầu tiên để không bao giờ có nguy cơ một file `.env.local` lọt vào lịch sử git — đã lọt rồi thì gỡ ra rất phiền và secret coi như đã lộ.
**Alternatives:** Init ngay ở Phase 0 — cũng được, nhưng Phase 0 chỉ có tài liệu; xem DEC-028 đã điều chỉnh việc này.
**Impact:** Phase 1, `docs/09-deployment.md`.
**Status:** APPROVED

---

## DEC-028

**Date:** 2026-08-07
**Decision:** Remote GitHub của dự án là `https://github.com/LeDuyKhangZz/BikeForce-Bicycle-Sales-Management.git`. Người dùng đã cấp **quyền đứng (standing authorization)**: push lên remote này sau mỗi lần hoàn tất code, **không cần hỏi lại**. Vì có remote rồi nên git được khởi tạo **ngay ở Phase 0** để đẩy bộ tài liệu lên (điều chỉnh mốc thời gian của DEC-027, nhưng giữ nguyên yêu cầu `.gitignore` phải có trước commit đầu tiên).
**Reason:** Người dùng yêu cầu trực tiếp ngày 2026-08-07 và nói rõ là lưu lại để lần sau khỏi phải hỏi. Đẩy bộ tài liệu Phase 0 lên ngay giúp công sức phân tích không nằm duy nhất trên một máy.
**Alternatives:** Chờ tới Phase 1 mới init — trì hoãn vô ích khi remote đã có sẵn.
**Impact:** Quy trình làm việc mỗi phase, `AGENTS.md` (mục Git rules), `CLAUDE.md`.
**Ràng buộc bắt buộc:** (a) `.gitignore` phải chặn `.env*` **trước** commit đầu tiên; (b) quyền push **không** bao gồm quyền đẩy secret lên — service role key và `.env.local` tuyệt đối không được commit; (c) không dùng `--force` lên nhánh chính nếu người dùng không yêu cầu riêng.
**Status:** APPROVED

---

## DEC-029

**Date:** 2026-08-07
**Decision:** "Mục tiêu viếng thăm" và "Đã viếng thăm" được mô hình hoá thành **cả hai**: một cột số đếm được bắt buộc (`target_visit_points` / `actual_visit_points`) **và** một cột văn bản tuỳ chọn (`visit_purpose` / `actual_route`).
**Reason:** Bảng đối chiếu mà Master Spec §9 quy định có dòng "Viếng thăm" kèm cột "Hoàn thành %". Muốn tính được phần trăm thì bắt buộc phải có một con số — nếu "Mục tiêu viếng thăm" chỉ là văn bản mô tả mục đích chuyến đi thì dòng đó không thể có %, và bảng đối chiếu trong Master Spec sẽ không thực hiện được đúng như mô tả. Giữ thêm cột văn bản để không mất thông tin định tính mà Sales muốn ghi (mục đích chuyến đi, tuyến thực tế đã đi khác kế hoạch).
Lưu ý phân biệt: **điểm viếng thăm** là địa điểm/đại lý, còn **khách hàng** (`target_customer_visits` / `actual_customer_visits`) là người gặp — đây là hai chỉ tiêu riêng, đúng như Master Spec §7 và §8 liệt kê tách rời.
**Alternatives:** (a) Chỉ văn bản — mất dòng "Viếng thăm" trong bảng đối chiếu. (b) Chỉ số — mất thông tin định tính, và Sales sẽ nhét mục đích chuyến đi vào ô "Tuyến ghé thăm".
**Impact:** Schema `daily_reports`, form đầu ngày và cuối ngày, bảng đối chiếu, thẻ ảnh 9:16, `lib/kpi.ts`.
**Status:** **APPROVED** (người dùng xác nhận 2026-08-07 — OQ-01 và OQ-02 đều trả lời "cả hai")

---

## DEC-030

**Date:** 2026-08-07
**Decision:** v1 **không** có khái niệm ngày nghỉ/nghỉ phép (OQ-08), **không** có khu vực/team (OQ-15), **không** có role thứ ba (OQ-16), **không** có SKU/model xe/đại lý/đơn hàng (OQ-10), và KPI do **Sales tự cam kết buổi sáng** chứ không phải Admin giao trước (OQ-09).
**Reason:** Master Spec §39 liệt kê tất cả những thứ này vào nhóm LATER và §71 yêu cầu "Ưu tiên MVP thực sự sử dụng được". Riêng OQ-09 là quan trọng nhất: nếu Admin giao chỉ tiêu trước thì toàn bộ workflow đảo chiều — cần một bảng `targets` riêng, cần quyền ghi mới cho Admin, và "báo cáo đầu ngày" không còn là hành vi cam kết nữa. Master Spec §7 mô tả rõ Sales là người nhập mục tiêu, nên mặc định giữ nguyên như vậy.
**Alternatives:** Đưa team/region vào ngay — thêm cột `team` nullable sau này rất rẻ, chưa cần bây giờ. Đưa quản lý ngày nghỉ vào ngay — người dùng đã xác nhận không cần ở v1.
**Impact:** Schema, danh sách cảnh báo Admin, `docs/01-business-analysis.md`, `docs/10-future-roadmap.md` (AF-11, AF-14, AF-15).
**Status:** **APPROVED** (người dùng xác nhận 2026-08-07 — OQ-08, OQ-09, OQ-10, OQ-15, OQ-16 đã trả lời)

---

## DEC-031

**Date:** 2026-08-07 (Phase 2)
**Loại:** Technical
**Decision:** `service_role` **không được cấp bất kỳ quyền DML nào** (`select` / `insert` / `update` / `delete`) trên `public.profiles` và `public.daily_reports`. Hệ quả kéo theo: tầng test Integration và RLS **không dùng service-role client để dựng fixture** như `docs/08 §2.2` dự kiến ban đầu, mà dùng **kết nối Postgres trực tiếp** bằng role `postgres` qua biến `SUPABASE_DB_URL` — một kênh chỉ tồn tại trên máy local (DEC-022). Thêm devDependency `pg@8.22.0` + `@types/pg@8.20.4` cho việc này.

**Reason:** Phát hiện khi chạy thật ở Phase 2, và nó sửa một hiểu nhầm nằm trong chính tài liệu của dự án:

> **`rolbypassrls` KHÔNG vượt qua `GRANT`.** Hai cơ chế này độc lập. `service_role` có `rolbypassrls = true` nên nó bỏ qua *policy*, nhưng nếu không được `GRANT` thì nó vẫn nhận `42501 permission denied for table`.

`docs/02 §11 CẢNH BÁO 4` viết *"service_role vẫn đi vòng qua RLS… không có cơ chế database nào cứu được nếu kỷ luật này bị phá — chỉ có code review và bước grep bundle trong CI"*. Câu đó **đúng một nửa**: RLS thì không cứu được, nhưng **GRANT thì cứu được**. Vì migration `0001`/`0002` chỉ cấp DML cho `authenticated`, `service_role` mặc nhiên không chạm được hai bảng nghiệp vụ. Điều đó biến **DEC-005** từ một kỷ luật code thành một hàng rào do chính database ép — đúng tinh thần "mọi quyền phải quy được về một policy hoặc một guard có thể chỉ tên" (`docs/06 §1`).

Giữ trạng thái này thay vì "sửa cho tiện test" là lựa chọn có chủ đích: đánh đổi một chút phiền phức ở tầng test để lấy một lớp phòng thủ thật ở production.

**Đã kiểm chứng thật** trên Supabase local (Postgres 17.6.1.156), bằng `information_schema.role_table_grants`:

| grantee | `profiles` | `daily_reports` |
|---|---|---|
| `anon` | *(không có DML)* | *(không có DML)* |
| `authenticated` | `SELECT, UPDATE` | `SELECT, INSERT, UPDATE` |
| `service_role` | *(không có DML)* | *(không có DML)* |

Ba khẳng định này được **khoá lại bằng test tự động** trong `tests/integration/db-functions.test.ts` để không ai vô tình cấp thêm quyền mà không bị đỏ.

**Không ảnh hưởng tới UC-17 / UC-18 / UC-19:**
- `auth.admin.createUser` / `updateUserById` đi qua **GoTrue** và schema `auth`, không qua PostgREST của schema `public`.
- Admin sửa hồ sơ Sales và bật/tắt `is_active` bằng client `authenticated` dưới policy `profiles_update_admin` — đúng thiết kế của `docs/06 §4` dòng 16–17.

**Alternatives:**
(a) **Cấp DML cho `service_role`** để giữ nguyên `docs/08 §2.2`. Bị loại: đánh mất một lớp phòng thủ thật chỉ để tiện dựng fixture, và làm DEC-005 quay lại phụ thuộc kỷ luật con người.
(b) **Chạy fixture bằng `docker exec … psql`.** Bị loại: gắn bộ test vào Docker CLI và cách đặt tên container, vốn không ổn định khi máy chạy nhiều stack Supabase local cùng lúc (đã gặp thật ở Phase 2 — xem WORKLOG Entry 004).
(c) **Bỏ hẳn fixture, chỉ test qua UI.** Bị loại thẳng: `docs/06 §10` nguyên tắc 2 nói rõ test qua UI không chứng minh được RLS.

**Impact:** `supabase/migrations/0001`, `0002` (comment giải thích); `docs/02 §11 CẢNH BÁO 4`; `docs/08 §2.2` và `§2.4`; `tests/integration/setup.ts`; `.env.example` và `.env.local` (thêm `SUPABASE_DB_URL`); `package.json` (thêm `pg`, `@types/pg`).
**Status:** **APPROVED** (technical, có thể veto)

---

## DEC-032

**Date:** 2026-08-07 (Phase 3)
**Loại:** Technical
**Decision:** Triển khai **sớm** `getVietnamToday()`, `formatVietnamDate()` (`lib/date.ts`) và `formatCurrencyVND()`, `parseCurrencyInput()`, `formatThousands()` (`lib/currency.ts`) **ngay trong Phase 3**, thay vì chờ Phase 5 như kế hoạch ban đầu. Kèm luôn bộ unit test đầy đủ của `docs/08 §3.3, §3.4, §3.5`. **`getVietnamMonthRange()` KHÔNG được kéo lên** — vẫn là khung ném lỗi, thuộc Phase 7 (FR-021) / Phase 9 (FR-028).

**Reason:** Phase 3 không chạy được nếu thiếu chúng, và đây là ràng buộc vật lý chứ không phải sở thích:

- **FR-010 / BR-005** yêu cầu `report_date = getVietnamToday()`. Không có hàm này thì Server Action không có ngày nghiệp vụ để ghi, và RLS `reports_insert_own_today` (`report_date = vn_today()`) sẽ từ chối mọi INSERT.
- **FR-007** yêu cầu `/sales/today` hiển thị ngày VN → cần `formatVietnamDate()`.
- **FR-008 + `docs/05 §6.2`** yêu cầu CurrencyInput phân nhóm nghìn khi blur và gửi lên **số nguyên** → cần `parseCurrencyInput()` + `formatThousands()`; và `/sales/today` hiển thị mục tiêu doanh thu → cần `formatCurrencyVND()`.

**Quan trọng — điều này KHÔNG kéo `lib/kpi.ts` lên theo.** `calculateAchievement()` và `getAchievementStatus()` vẫn là khung ném lỗi, vì chúng bị chặn thật bởi **ISSUE-008** (`percent = null` trong những trường hợp nào) và **DEC-025** (cách mang số vượt tuyệt đối). Phase 3 chỉ hiển thị **cột cam kết**, không hiển thị `%` nào, nên không chạm tới `lib/kpi.ts`. Ranh giới này là cố ý và phải giữ: hiển thị một phần trăm tính sai còn tệ hơn không hiển thị gì.

**Alternatives:**
(a) **Viết một hàm ngày/tiền cục bộ trong `features/report-morning/`** cho tạm đủ dùng, để Phase 5 viết bản thật. Bị loại thẳng: vi phạm AGENTS.md §9 (công thức chỉ tồn tại một nơi) và tạo ra đúng loại nhân bản mà NFR-012 cấm.
(b) **Hoãn Phase 3, làm Phase 5 trước.** Bị loại: Phase 5 đang bị ISSUE-008 chặn thật, nên đổi thứ tự chỉ dời chỗ chờ chứ không giải quyết gì.
(c) **Dùng `new Date().toISOString().slice(0,10)`** cho nhanh. Bị loại tuyệt đối: đó chính là bug múi giờ mà BR-005 và DEC-009 sinh ra để chặn.

**Impact:** `lib/date.ts`, `lib/currency.ts`, `lib/date.test.ts` (33 case), `lib/currency.test.ts` (29 case); `PROJECT_CHECKLIST.md` Phase 5 (hai gạch đầu dòng về `lib/currency` và `lib/date` nay đã có code + test, nhưng **chưa được tick** vì mục Phase 5 còn bao cả `lib/kpi.ts`).
**Status:** **APPROVED** (technical, có thể veto)

---

## DEC-033

**Date:** 2026-08-07 (Phase 3)
**Loại:** Technical
**Decision:** Hàm **hiển thị** trong `lib/` nhận đầu vào không hợp lệ thì **trả chuỗi thay thế, không ném lỗi**:

| Hàm | Đầu vào không hợp lệ | Trả về |
|---|---|---|
| `formatVietnamDate(date)` | không đúng `YYYY-MM-DD`, hoặc ngày không tồn tại trên lịch (`2026-02-30`) | `'—'` |
| `formatCurrencyVND(value)` | `NaN`, `Infinity`, `-Infinity` | `'—'` |
| `formatThousands(value)` | `NaN`, `Infinity`, `-Infinity` | `''` (chuỗi rỗng — nó ghi thẳng vào ô nhập) |
| `parseCurrencyInput(raw)` | mọi thứ không phải số nguyên VND hợp lệ | `null` *(đã có từ trước, ghi lại cho đủ bảng)* |

Đi kèm: `lib/date.ts` xuất thêm `isValidVietnamDate(value)` — hàm thuần kiểm một chuỗi có phải ngày CÓ THẬT trên lịch không, dùng chung bởi `formatVietnamDate` và `reportDateSchema`.

**Reason:** `docs/08 §3.5.2` để ngỏ điểm này (*"Không throw; trả chuỗi rỗng hoặc `—`. Hành vi chính xác chốt ở Phase 5"*), và Phase 3 phải chốt vì `/sales/today` gọi `formatVietnamDate` ở mọi request. Chọn `'—'` vì ba lý do:

1. **Trùng với `display` của `AchievementResult`** khi không có số liệu (`docs/08 §3.1`) — một ký tự duy nhất cho "không có giá trị" trên toàn giao diện.
2. **Ném lỗi từ một hàm format là sai tầng.** Một dòng dữ liệu lạ trong DB không được phép làm sập cả trang; việc chặn dữ liệu sai là của Zod và CHECK constraint.
3. **Master Spec §9 và §25 cấm `NaN` / `Infinity` lọt ra UI.** Nếu formatter im lặng đi qua, `Intl` sẽ in ra `"NaN ₫"` — đúng thứ bị cấm.

`isValidVietnamDate` tồn tại vì `new Date('2026-02-30')` **không ném lỗi** — JavaScript cuộn sang `2026-03-02`. Muốn từ chối ngày không tồn tại (case của `docs/08 §3.6`) thì buộc phải so ngược từng thành phần sau khi parse.

**Alternatives:**
(a) **Ném lỗi và để `error.tsx` bắt.** Bị loại: một ngày rác làm hỏng cả màn hình "Hôm nay", trong khi phần còn lại vẫn đọc được.
(b) **Trả chuỗi rỗng ở mọi hàm.** Bị loại cho `formatVietnamDate`: một ô trống trên giao diện trông như lỗi render, còn `'—'` nói rõ "không có giá trị".

**Impact:** `lib/date.ts`, `lib/currency.ts`, `lib/date.test.ts`, `lib/currency.test.ts`, `docs/08 §3.5.2` (điểm để ngỏ nay đã chốt).
**Status:** **APPROVED** (technical, có thể veto)

---

## DEC-034

**Date:** 2026-08-07 (Phase 3)
**Loại:** Technical
**Decision:** Zod schema của báo cáo dùng **khoá `snake_case` trùng đúng tên cột** của `public.daily_reports` (`planned_route`, `target_revenue`, …), **không** dùng `camelCase` như ví dụ minh hoạ ở `docs/07 §3.5`. Tên field trên form, khoá của `fieldErrors`, và khoá của payload gửi xuống `services/` đều là cùng một chuỗi đó.

Kèm theo: Server Action trả về `data.notice` — **server** quyết định câu xác nhận nào hiện ở `/sales/today`, client không tự suy ra.

**Reason:**

- `docs/08 §3.6` — tài liệu test, cụ thể hơn ví dụ minh hoạ của `docs/07` — đã ghi issue path là `['target_sales_quantity']`.
- Trùng tên cột nghĩa là output của `safeParse` gắn thẳng vào `TablesInsert<'daily_reports'>` **không cần tầng ánh xạ**. Tầng ánh xạ đó là nơi rất dễ gõ nhầm một cột mà TypeScript không bắt được, vì cả hai bên đều là `string`.
- `fieldErrors` từ server khớp thẳng `name` của input ⇒ gắn lỗi đúng ô và autofocus ô lỗi đầu tiên không cần bảng tra.

Về `data.notice`: đã xảy ra **lỗi thật** khi kiểm chứng trên Chromium. Sau khi tạo báo cáo thành công, `revalidatePath('/sales/today/morning')` khiến RSC của chính trang form render lại; lúc đó đã có báo cáo nên `mode` chuyển từ `'create'` sang `'edit'`. Client suy ra thông báo từ `mode` hiện tại nên hiện nhầm *"Đã cập nhật cam kết sáng"* cho một lần TẠO MỚI. Chỉ server mới biết chắc nó vừa `insert` hay vừa `update`.

**Alternatives:**
(a) **Dùng `camelCase` đúng chữ của `docs/07 §3.5`.** Bị loại: thêm một tầng ánh xạ không ai kiểm được, và mâu thuẫn với bảng test đã viết ở `docs/08 §3.6`.
(b) **Client nhớ `mode` bằng `useRef` tại thời điểm submit.** Bị loại: vẫn là suy đoán ở phía client, chỉ khó sai hơn một chút. Server biết sự thật thì để server nói.

**Impact:** `lib/validation/report.ts`, `features/report-morning/*`, `services/reports.ts`, `lib/reports/messages.ts`, `docs/07 §3.5`, `docs/07 §3.6`.
**Status:** **APPROVED** (technical, có thể veto)

---

## DEC-035

**Date:** 2026-08-07 (Phase 4)
**Loại:** Technical
**Decision:** Ba thứ ra đời ở `features/report-morning/` tại Phase 3 được **nâng lên tầng dùng chung** khi Phase 4 cần đúng chúng:

| Thứ | Từ | Sang | Vì sao ở đó |
|---|---|---|---|
| `useReportDraft` | `features/report-morning/use-report-draft.ts` | **`lib/hooks/use-report-draft.ts`** | Hook thuần, không biết một chữ nào về báo cáo — chỉ nhận một khoá chuỗi và `Record<string, string>` |
| `CurrencyField` | `features/report-morning/currency-field.tsx` | **`components/ui/currency-field.tsx`** | Primitive nhận props nguyên thuỷ, không biết mình đang nhập "mục tiêu" hay "thực đạt" |
| Khoá localStorage của draft | chuỗi gõ tay trong mỗi form | **`lib/reports/draft-keys.ts`** | Ba nơi cần đúng chuỗi này; nơi thứ ba (`DiscardEveningDraft`) không có form để mà gõ theo |

`lib/hooks/` là **thư mục mới** so với bảng cấu trúc của DEC-023. Nó chỉ chứa hook React **thuần**: không `services/`, không `lib/supabase/*`, không nghiệp vụ.

**Reason:** AGENTS.md §1.2 cấm `features/X` import `features/Y`, và bảng đó nói rõ cách xử lý: *"dùng chung thì nâng lên `lib/` hoặc `components/ui/`"*. Phương án còn lại là nhân bản — mà `useReportDraft` có `useSyncExternalStore` + xử lý quota localStorage + khoá theo ngày nghiệp vụ (BR-021); hai bản sao của thứ đó sẽ lệch nhau ở lần sửa đầu tiên.

**Alternatives:**
(a) **Copy sang `features/report-evening/`.** Bị loại: nhân bản ~200 dòng logic tinh vi, vi phạm CLAUDE.md §11.
(b) **Để `features/report-evening/` import `features/report-morning/`.** Bị loại: form cuối ngày không phụ thuộc nghiệp vụ vào form đầu ngày; phụ thuộc đó chỉ là tai nạn lịch sử của thứ tự phase.
(c) **Đặt `useReportDraft` vào `components/ui/`.** Bị loại: nó không phải component.

**Impact:** `lib/hooks/use-report-draft.ts`, `components/ui/currency-field.tsx`, `lib/reports/draft-keys.ts`, `features/report-morning/morning-report-form.tsx`, `features/report-evening/*`, `CLAUDE.md §6`, `AGENTS.md §1`.
**Status:** **APPROVED** (technical, có thể veto)

---

## DEC-036

**Date:** 2026-08-07 (Phase 4)
**Loại:** Architecture
**Decision:** `features/auth/` là **ngoại lệ duy nhất** của luật "`features/X` không import `features/Y`" (AGENTS.md §1.2). Mọi feature khác được phép import `features/auth/queries.ts`.

Đi kèm: guard ba bước của Server Action ghi báo cáo (auth → profile → `is_active` + `role = 'SALES'`) chuyển từ `features/report-morning/actions.ts` sang **`features/auth/queries.ts` dưới tên `authorizeSalesWrite()`**, trả về `SalesWriteAuthorization` (kèm luôn `supabase` client để tầng gọi không tạo client lần hai).

**Reason:** Guard này phải chạm `services/profiles`, mà AGENTS.md §1.2 cấm `lib/` import `services/` — nên nó **không thể** ở `lib/`, đúng như `docs/06 §5.3` đã ghi khi đặt `requireProfile`/`requireRole` vào `features/auth/`. Phase 3 để một bản trong `features/report-morning/actions.ts`; Phase 4 cần **đúng** nó. Nhân bản 40 dòng kiểm quyền ra hai chỗ là cách chắc chắn nhất để một ngày nào đó chỉ một trong hai chỗ được vá — và chỗ không được vá là một lỗ hổng phân quyền, không phải một lỗi hiển thị.

Không dùng `requireRole('SALES')` có sẵn được: hàm đó **redirect** khi không đạt, mà redirect trong một Server Action gọi từ `useActionState` làm client không bao giờ nhận `ActionResult` — form treo ở "đang lưu". AGENTS.md §2 cấm throw xuyên biên giới Server Action để báo lỗi nghiệp vụ.

**Alternatives:**
(a) **Đưa guard vào `services/`.** Bị loại: AGENTS.md §5 nói service **không quyết định quyền**.
(b) **Mỗi feature giữ một bản riêng.** Bị loại — xem Reason.
(c) **Tách phần thuần sang `lib/auth/` rồi mỗi feature tự gọi `getCurrentProfile()`.** Bị loại: vẫn là `features/X` import `features/Y`, chỉ nhiều bước hơn.

**Impact:** `AGENTS.md §1.2`, `docs/04 §layering`, `features/auth/queries.ts`, `features/report-morning/actions.ts`, `features/report-evening/actions.ts`.
**Status:** **APPROVED** (architecture — cần người dùng biết, có thể veto)

---

## DEC-037

**Date:** 2026-08-07 (Phase 4)
**Loại:** Technical
**Decision:** `saveEveningReport` **tự `redirect()`** tới `/sales/today?saved=evening` sau khi ghi thành công, thay vì trả `ok: true` cho client tự điều hướng như `saveMorningReport`. Kiểu trả về vì thế chỉ còn nhánh thất bại:

```ts
export type EveningReportState = Exclude<ActionResult<never>, { ok: true }> | null;
```

Việc dọn draft localStorage chuyển sang `features/report-evening/discard-evening-draft.tsx` — một client component **không render gì**, gắn trên `/sales/today` khi `view.state === 'COMPLETED'`.

**Reason:** Đã **đo thật trên Chromium** ở Phase 4 và thấy hỏng: sau mỗi Server Action, Next render lại RSC của route hiện tại. Lần render lại đó của `/sales/today/evening` thấy `status` vừa thành `'COMPLETED'` nên chạy `redirect(SALES_TODAY_PATH)` — một điều hướng **phía server**, không mang `?saved=`. Nó làm form unmount **trước khi** `useEffect` bắt `state.ok` kịp commit, nên `router.replace()` và `clearDraft()` không bao giờ chạy.

Hậu quả đo được: **mất banner "Đã hoàn tất báo cáo hôm nay"**, và **draft còn nguyên trong localStorage** sau khi lưu thành công (3/62 mục của kịch bản kiểm chứng đỏ). Đã thử bỏ `revalidatePath('/sales/today/evening')` — **không cứu được**: Next re-render route hiện tại dù có revalidate hay không. Đây là **cùng họ với DEC-034**: `revalidate`/re-render của route hiện tại phá vỡ giả định "client được chạy nốt sau khi action thành công".

Vì sao dọn draft ở `/sales/today` là chỗ đúng, không phải chỗ chữa cháy: **báo cáo hôm nay đã hoàn tất ⇒ không còn bản nháp cuối ngày nào của hôm nay còn ý nghĩa.** Nó đúng cả khi người dùng hoàn tất ở tab khác, hoặc hoàn tất trên điện thoại rồi mở lại trên máy tính.

⚠ **Hệ quả cho BR-002 — chặt hơn chứ không lỏng hơn.** `docs/07 §3.7` viết rằng UI bật nút "Xuất ảnh" khi nhận `status: 'COMPLETED'` **từ action**. Bản triển khai không nhận gì từ action cả: nút nằm ở `/sales/today` và điều kiện bật là `getTodayView(report).canExportImage`, tức đọc `status` **đã persist** từ database. Không có đường nào cho trạng thái form phía client tham gia — đúng tinh thần Master Spec §12.

**Alternatives:**
(a) **Bỏ `redirect()` ở nhánh `COMPLETED` của trang, render một thẻ "đã hoàn tất".** Bị loại: form vẫn bị thay thế bởi cây RSC mới ⇒ effect vẫn không chạy. Không giải quyết gốc.
(b) **Xoá draft ngay khi bấm Lưu.** Bị loại: `values` của form được suy ra TỪ draft, nên ô nhập sẽ trống ngay lập tức, và nếu lưu hỏng thì mất trắng dữ liệu — vi phạm NFR-010.
(c) **Bọc server action bằng một reducer client rồi dọn sau `await`.** Bị loại: `redirect()` ném `NEXT_REDIRECT` nên code sau `await` không chạy; mà nếu không redirect thì lại rơi vào chính cuộc đua trên.

**Impact:** `features/report-evening/actions.ts`, `features/report-evening/evening-report-form.tsx`, `features/report-evening/discard-evening-draft.tsx`, `app/(sales)/sales/today/page.tsx`, `lib/reports/draft-keys.ts`, `docs/07 §3.7`, `docs/03 §5.2`, ISSUE-014.
**Status:** **APPROVED** (technical, có thể veto)

---

## DEC-038

**Date:** 2026-08-07
**Decision:** Hai chốt chặn của Phase 5 — **ISSUE-008** và phần cài đặt còn để ngỏ của **DEC-025** — đã được người dùng trả lời. Đây là quyết định **làm rõ cách cài đặt**, **không** thay đổi bản chất BR-004, BR-011, BR-014, BR-015, BR-023, BR-024 (Master Spec §71).

**(1) ISSUE-008 — `AchievementResult.percent = null` xảy ra khi nào.**
`percent: null` mang đúng một nghĩa: **không tồn tại một con số phần trăm có ý nghĩa**. Nó đúng cho **cả hai** trường hợp:

| Trường hợp | `percent` | `status` | Ý nghĩa |
|---|---|---|---|
| `target = 0 && actual > 0` | `null` | `EXCEEDED` | Vượt kế hoạch — không có mẫu số để chia |
| chưa có `actual` | `null` | `PENDING` | Chờ số liệu cuối ngày |

Hai ca phân biệt nhau bằng **`status`**, không bằng `percent`. Hệ quả cụ thể: bỏ chữ "**chỉ**" ở đoạn mô tả `AchievementResult` trong `docs/01`; `getAchievementStatus(null)` trả `'PENDING'` và `calculateAchievement()` **không** ủy quyền cho nó ở nhánh `target = 0 && actual > 0` mà gán thẳng `EXCEEDED` (đúng cảnh báo `docs/08 §3.1.1`).

**(2) DEC-025 — `AchievementResult` mang số vượt tuyệt đối bằng cách nào.**
`calculateAchievement()` **nhận thêm tham số thứ ba** `metric: KpiMetric` và trả về **cả hai** dạng:

```ts
type KpiMetric = 'VISIT_POINTS' | 'SALES_QUANTITY' | 'REVENUE' | 'CUSTOMER_VISITS';

calculateAchievement(target: number, actual: number | null, metric: KpiMetric): {
  percent: number | null;
  status: AchievementStatus;
  display: string;          // '83,3%' | '100,0%' | '+3 xe' | '+3.000.000 ₫' | '—'
  surplus: number | null;   // số vượt THÔ, chỉ khác null khi target = 0 && actual > 0
}
```

Kèm theo, `lib/kpi.ts` xuất thêm ba hàm thuần: `formatMetricValue(value, metric)` (nơi DUY NHẤT biết chỉ tiêu nào đi với đơn vị nào), `achievementLabel(result)` (phân biệt nhãn "Vượt mục tiêu" với "Vượt kế hoạch" — BR-015 × BR-023), và `isKpiAchievedDay(results)` (BR-024). Tên bốn hàm đã chốt từ Master Spec §9 — `calculateAchievement`, `getAchievementStatus` — **giữ nguyên**.

**Reason:**
*(1)* Cách đọc này là cách duy nhất khiến hai phát biểu mâu thuẫn trong `docs/01` cùng đúng mà không phải đổi một BR nào, và nó khớp với case `actual = null` mà `PROJECT_CHECKLIST.md § Phase 5` **bắt buộc** phải có unit test. Nếu chọn ngược lại (`percent` chỉ `null` ở một ca), `calculateAchievement` sẽ không nhận `actual = null` nữa và mỗi nơi hiển thị — bảng đối chiếu, thẻ ảnh 9:16, dashboard Admin — phải tự viết lấy nhánh "chờ số liệu", tức là ba bản sao của cùng một luật.
*(2)* Đơn vị hiển thị khác nhau theo chỉ tiêu (`xe` / `điểm` / `khách` / VND đầy đủ). Nếu trả số vượt thô rồi để tầng hiển thị tự ghép, cùng một luật format sẽ nằm ở ba nơi và chắc chắn lệch nhau — đúng thứ NFR-012 cấm. Trả **cả** `display` **lẫn** `surplus` giữ được một nguồn duy nhất mà vẫn không ép nơi cần con số phải parse ngược chuỗi.

**Alternatives:**
*(1a)* Giữ chữ "chỉ", đổi chữ ký thành `actual: number` — bị loại vì đẩy nhánh PENDING ra ba component. *(1b)* Thêm trường `reason: 'NO_TARGET' | 'NO_ACTUAL' | null` — an toàn nhưng trùng thông tin với `status`, kiểu trả về phình ra mà không thêm khả năng nào.
*(2a)* Trả `surplus` thô, tầng hiển thị tự format — bị loại theo lý do trên. *(2b)* Tách `formatSurplus(surplus, metric)` thành hàm riêng phải gọi ở bước hai — bị loại vì quên bước hai thì ô "Hoàn thành" ra số trần không đơn vị mà **không có lỗi nào báo**.

**Impact:** `lib/kpi.ts` (thân thật), `lib/kpi.test.ts` (46 test **MỚI**), `features/report-comparison/` (thư mục feature **MỚI**: `achievement-table.tsx`, `achievement-badge.tsx`, `report-notes.tsx`), `app/(sales)/sales/today/page.tsx`, `features/report-morning/commitment-summary.tsx` (chú thích), `docs/01 §8.1` + §"Hệ quả cho việc cài đặt", `docs/05 §7`, `docs/08 §3.1` + §3.2, ISSUE-008 (→ CLOSED).

**Ghi chú kèm theo — một hệ quả cố ý, đã khoá bằng test:** BR-014 làm tròn 1 chữ số thập phân ở tầng hiển thị, còn BR-023 xét ngưỡng trên số **chưa** làm tròn. Vì vậy `percent = 99.99` cho `display = '100,0%'` nhưng `status = 'NEAR'` ("Gần đạt"). Cả hai rule đều đang `APPROVED` và chính `PROJECT_CHECKLIST.md § Phase 5` liệt kê `99.99` là case biên bắt buộc. **Đừng "sửa" bằng cách xét ngưỡng trên số đã làm tròn** — đó là thay đổi BR-023 và phải có DEC mới.

**Status:** **APPROVED** (người dùng xác nhận 2026-08-07)

---

## DEC-039

**Date:** 2026-08-08
**Decision:** `middleware.ts` trả **mã trạng thái + JSON `{ code, message }`** cho request vào route dưới `/api/`, thay vì `307` redirect về `/login` như với trang. Cụ thể: chưa đăng nhập → **401 `UNAUTHENTICATED`**; hồ sơ mất hoặc `is_active = false` → **403 `ACCOUNT_DISABLED`**. Hàm nhận biết là `isApiPath()` ở `lib/auth/routes.ts`.

**Reason:** Phát hiện khi kiểm chứng Phase 6 (**ISSUE-015**) — không phải suy đoán. Middleware cố ý phủ cả `/api/*` để refresh cookie phiên, nhưng nhánh "chưa đăng nhập" của nó redirect **mọi** đường dẫn. Hậu quả với đúng client của tính năng này:

1. `fetch('/api/reports/<id>/share-image')` **tự đi theo redirect** — đó là hành vi mặc định của Fetch API, không tắt được từ phía server.
2. Client vì vậy nhận HTML của trang đăng nhập kèm `status = 200`, và `response.ok === true`.
3. Nút "Xuất ảnh" đi tiếp vào nhánh thành công và lưu trang HTML đó thành một file `.png` hỏng — người dùng gửi lên Zalo một tấm ảnh không mở được, **không có lỗi nào hiện ra**.

Một endpoint trả dữ liệu phải trả lời bằng mã trạng thái để client phân nhánh được. `docs/07 §4.1` vốn đã ghi "401 chưa đăng nhập" — quyết định này làm cho code khớp lại với hợp đồng đã viết, chứ không mở rộng nó.

**Alternatives:**
*(a)* Loại `/api/*` khỏi `matcher` của middleware — bị loại: mất luôn việc refresh cookie phiên cho route đó, và bỏ hẳn một lớp phòng thủ trong khi vấn đề chỉ nằm ở **hình dạng câu trả lời**.
*(b)* Để client tự phát hiện bằng cách kiểm `content-type` — **vẫn làm**, nhưng như lớp phòng thủ thứ hai chứ không phải cách sửa: nó không giúp gì cho một client khác (curl, ứng dụng khác) gọi cùng endpoint.
*(c)* Trả 401 kèm body rỗng — bị loại: `docs/07 §4.1` quy định body JSON `{ code, message }`, và nút chia sẻ hiển thị thẳng `message` do server quyết định (cùng tinh thần DEC-034).

**Impact:** `middleware.ts` (thêm `jsonPreservingCookies()`), `lib/auth/routes.ts` (`isApiPath()` + 2 unit test), `features/report-share/share-image-button.tsx` (kiểm `content-type`), `docs/06 §5.2`, `docs/07 §4.1`, ISSUE-015 (→ CLOSED).

**Ghi chú:** quyết định này **không** đổi biên giới bảo mật. RLS vẫn là thứ chặn thật (DEC-004), route handler vẫn tự kiểm `auth` và `status` một lần nữa. Nó chỉ đổi **cách nói** với client khi bị từ chối.

**Status:** APPROVED (technical, người dùng có quyền veto)

---

## DEC-040 — `getVietnamMonthRange()` trả `null` khi chuỗi tháng sai định dạng, không ném lỗi

**Date:** 2026-08-10 · **Phase:** 7 · **Loại:** technical

**Decision:** `getVietnamMonthRange(yyyyMM)` trả `{ from, to } | null`. Chuỗi không khớp `^\d{4}-(0[1-9]|1[0-2])$` cho `null`. Hàm **không** tự lùi về tháng hiện tại — việc chọn tháng thay thế là của tầng gọi (`/sales/history` và `/admin/*` dùng `getVietnamCurrentMonth()`).

**Reason:** `docs/08 §3.5.3` để ngỏ hành vi này từ Phase 0, và đề xuất cũ là "ném lỗi có kiểu rồi để caller fallback". Đầu vào thật của hàm là `searchParams.month` — **một chuỗi bất kỳ người dùng gõ được vào URL**. Ném lỗi biến `?month=abc` thành một trang 500, và một `try/catch` mà caller có thể quên là thứ compiler không nhắc được. `null` thì ngược lại: TypeScript **bắt** mọi nơi gọi phải xử lý, và không có đường nào làm sập trang. Cùng tinh thần DEC-033 (hàm hiển thị trả `'—'` thay vì throw), nhưng giữ kiểu an toàn vì kết quả đi vào truy vấn chứ không đi thẳng ra màn hình.

Hàm cố ý **không** tự fallback về tháng hiện tại: làm vậy buộc nó phải đọc đồng hồ, và một hàm thuần biến thành hàm phụ thuộc thời gian — không test được nếu không giả lập giờ hệ thống.

**Alternatives:**
*(a)* Ném `RangeError` — bị loại, lý do ở trên.
*(b)* Trả về tháng hiện tại khi đầu vào sai — bị loại: mất tính thuần, và che mất lỗi thật (một link hỏng vẫn hiện dữ liệu, không ai biết link sai).
*(c)* Nhận `Date` thay vì chuỗi — bị loại: `searchParams` là chuỗi, và `new Date('2026-02-30')` không ném lỗi mà cuộn sang `2026-03-02` (đúng cái bẫy DEC-033 đã ghi).

**Impact:** `lib/date.ts` (`getVietnamMonthRange` + nhóm hàm tháng `getVietnamCurrentMonth` / `formatVietnamMonth` / `shiftVietnamMonth` / `resolveVietnamMonth`), `lib/date.test.ts`, `lib/reports/admin-filters.ts`, `services/reports.ts`, `app/(sales)/sales/history/page.tsx`, `app/(admin)/admin/analytics/page.tsx`, `docs/08 §3.5.3`. Có bài E2E khoá lại (`?month=abc&page=-5` không làm sập trang).

**Status:** APPROVED (technical)

---

## DEC-041 — Chính sách mật khẩu: tối thiểu 8 ký tự, không ép đổi ở lần đăng nhập đầu

**Date:** 2026-08-10 · **Phase:** 10 · **Loại:** business (người dùng đã xác nhận)

**Decision:**

1. Mật khẩu tối thiểu **8 ký tự**, tối đa **72** (giới hạn thật của bcrypt mà GoTrue dùng). **Không** bắt buộc chữ hoa / chữ số / ký tự đặc biệt.
2. Form đổi mật khẩu bắt **nhập lại lần 2**; lỗi không khớp gắn vào **ô nhập lại**, không đặt ở cấp form.
3. Mật khẩu tạm do Admin đặt khi tạo tài khoản (UC-17) dùng **cùng chính sách** — không nới lỏng hơn, vì nó là mật khẩu thật cho tới khi Sales tự đổi.
4. **v1 KHÔNG ép đổi mật khẩu ở lần đăng nhập đầu.** Điểm treo số 3 ở `SESSION_CHECKPOINT.md § OPEN QUESTIONS` (`docs/06 §3.3` ghi chú 6 — cờ trong `user_metadata` vs thêm cột vào `profiles`) **đóng lại theo hướng: không làm cả hai.**

**Reason:** Sales gõ mật khẩu trên bàn phím điện thoại, ngoài trời, giữa lúc đi tuyến. Quy tắc phức tạp đẩy họ tới chỗ ghi mật khẩu ra giấy hoặc đặt một chuỗi kiểu `Abc@1234` — tức là làm hệ thống **kém** an toàn hơn chứ không hơn. Đây cũng là khuyến nghị của NIST SP 800-63B: ưu tiên độ dài, bỏ quy tắc thành phần bắt buộc.

Về mục 4: ép đổi lần đầu cần **một trong hai** thay đổi có chi phí thật — thêm cột vào `profiles` (migration mới + sửa trigger `handle_new_user`), hoặc một cờ trong `user_metadata` mà client sửa được bằng `auth.updateUser()` nên **không** phải hàng rào thật. Với một đội nội bộ nơi Admin bàn giao mật khẩu trực tiếp, lợi ích không bù được chi phí ở v1. Đã ghi vào `docs/10-future-roadmap.md`.

**Alternatives:**
*(a)* Tối thiểu 12 ký tự — bị loại: cùng lý do trên, và không có yêu cầu tuân thủ nào bắt buộc con số đó.
*(b)* Bắt nhập mật khẩu **hiện tại** khi đổi — bị loại: lớp bảo vệ tương đương nằm ở tầng nền tảng (bật **Secure password change** trên Supabase Dashboard để GoTrue tự đòi phiên đăng nhập gần đây, `docs/09 §11`). Thêm một ô ở form **không** thay thế được lớp đó, chỉ thêm thao tác.
*(c)* Ép đổi lần đầu bằng cột trong `profiles` — hoãn sang v2, xem lý do ở trên.

**Impact:** `lib/validation/account.ts` (`PASSWORD_MIN_LENGTH = 8`), `lib/validation/sales-account.ts`, `features/account/`, `features/admin-sales-management/`, `docs/06 §11.1`, `docs/09 §11`, `docs/10-future-roadmap.md`.

⚠ **Con số 8 phải khớp cả ở Supabase Dashboard → Authentication → Password.** Chỉ đặt ở Zod thì đổi mật khẩu qua API vẫn lọt; chỉ đặt ở Supabase thì người dùng nhận thông báo lỗi tiếng Anh thô.

**Status:** APPROVED (người dùng xác nhận 2026-08-10)

---

## DEC-042 — Route Handler thứ hai: `GET /api/admin/reports/export` cho CSV

**Date:** 2026-08-10 · **Phase:** 9 · **Loại:** technical

**Decision:** FR-034 (xuất CSV) triển khai bằng **Route Handler** `GET /api/admin/reports/export`, không bằng Server Action. Đây là route API thứ hai và **cuối cùng** của v1, bên cạnh `GET /api/reports/[id]/share-image` của Phase 6.

**Reason:** DEC-003 nói "không REST API riêng cho **CRUD báo cáo**", và điều đó vẫn đúng — đây không phải CRUD, nó là **một file tải về**. Cùng lý do đã cho phép route ảnh tồn tại: Server Action không đặt được `Content-Disposition`, không trả được nội dung khác HTML, và không cho trình duyệt biết "đây là file, hãy lưu lại".

**Alternatives:**
*(a)* Server Action trả chuỗi CSV rồi client dựng `Blob` — bị loại: đẩy toàn bộ nội dung qua payload của action (giới hạn 1 MB mặc định của Next), và tải file vốn là đúng việc của một `GET` có thể bookmark.
*(b)* Sinh file rồi lưu vào Supabase Storage — bị loại: DEC-021 đã loại Storage khỏi v1, và file này chứa doanh thu toàn đội nên không nên tồn tại ở đâu ngoài lần tải đó.

**Impact:** `app/api/admin/reports/export/route.ts`, `lib/reports/csv.ts` (+ unit test), `services/reports.getAdminReportsForExport()` (có trần `CSV_EXPORT_MAX_ROWS`), `docs/04 §4`, `docs/07`. Ba lớp bảo vệ: middleware trả **401 JSON** cho `/api/*` (DEC-039) · route tự kiểm `role === 'ADMIN'` trả **403** · RLS `reports_select_own_or_admin` đứng dưới cùng. Header bắt buộc `Cache-Control: private, no-store`. Có 3 bài E2E khoá cả ba lớp.

**Status:** APPROVED (technical, người dùng có quyền veto)

---

## DEC-043 — NFR-008 nới thành "≤ 8 lần chạm" (trả lời OQ-18)

**Date:** 2026-08-10 · **Phase:** 3 (đóng nợ) · **Loại:** business (người dùng đã chọn)

**Decision:** NFR-008 sửa từ "hoàn tất báo cáo sáng ≤ 60 giây và **≤ 6 lần chạm**" thành "≤ 60 giây và **≤ 8 lần chạm**". **Giữ nguyên 5 trường bắt buộc của FR-008.** Đây là phương án **(a)** trong ba phương án ghi ở `docs/01 § OQ-18`.

**Reason:** Hai requirement mâu thuẫn nhau về mặt số học, không phải chỗ tối ưu được bằng code. FR-008 quy định 5 trường bắt buộc ⇒ sàn lý thuyết của luồng là `1 (mở form) + 5 (chạm từng ô) + 1 (lưu) = 7`. Đo thật ở 375px cho **7 chạm / 1,8 giây** — đạt vế thời gian, không đạt vế số chạm, và **không có cách nào đạt được** nếu vẫn giữ 5 trường.

Người dùng chọn (a) vì hai phương án còn lại đều tệ hơn: (b) định nghĩa lại "chạm" là sửa cách đo cho khớp con số — một kiểu tự chấm điểm; (c) bỏ bớt trường bắt buộc là **thay đổi nghiệp vụ thật**, làm báo cáo mất một chỉ tiêu và kéo theo migration mới cộng sửa bốn tài liệu, chỉ để làm đẹp một con số.

Ngưỡng mới là **8** chứ không phải 7 để còn một chạm dự phòng cho bước phát sinh trên thiết bị thật (ví dụ đóng bàn phím trước khi bấm Lưu), mà vẫn giữ được ý nghĩa gốc của NFR-008: luồng phải **ngắn và không có bước thừa**.

**Alternatives:** (b) và (c) — xem trên. Cả hai đều được trình bày cho người dùng trước khi chốt.

**Impact:** `docs/01 § NFR-008` và `§ OQ-18` (OQ-18 → ĐÃ TRẢ LỜI), `docs/08` (bảng đo), `docs/12 § ISSUE-013` (→ CLOSED), `PROJECT_CHECKLIST.md § Phase 3` (mục walkthrough NFR-008 nay tick được — đo thật **7 ≤ 8**). **Không có thay đổi code nào** — form giữ nguyên 5 trường, ba biện pháp giảm thao tác đã có (chip cộng nhanh, `inputMode="numeric"`, `enterKeyHint="next"`) giữ nguyên.

**Status:** APPROVED (người dùng chọn phương án (a) ngày 2026-08-10)

---

## DEC-044 — FR-037 vẽ biểu đồ bằng SVG viết tay, không thêm thư viện biểu đồ

**Date:** 2026-08-10 · **Phase:** 9 · **Loại:** technical

**Decision:** Biểu đồ trend theo ngày (FR-037, AF-08) render bằng **SVG viết tay trong Server Component**. Không thêm dependency nào. Toàn bộ phép tính toạ độ nằm ở `lib/reports/trend-chart.ts` (hàm thuần, 17 unit test); component chỉ đổ số vào thuộc tính SVG.

**Reason:** `PROJECT_CHECKLIST.md § Phase 9` ràng buộc FR-037 là **SHOULD, chỉ làm nếu không phát sinh dependency nặng**. Recharts kéo theo toàn bộ D3 (~90 kB gzip) và **buộc component phải là client component** — tức đẩy cả dữ liệu doanh thu của đội qua payload RSC cho một thứ chỉ để nhìn. Một biểu đồ cột tĩnh là khoảng 40 dòng SVG, không cần một byte JavaScript nào chạy trên máy khách.

**Hai ràng buộc thiết kế đã đo bằng mắt, không phải suy đoán:**

1. **Chữ KHÔNG được nằm trong SVG.** Bản đầu đặt nhãn ngày vào `<text>` với viewBox cố định cộng `width: 100%`; ảnh chụp thật ở 1440px cho thấy SVG phóng to **2,7 lần**, chữ `font-size: 11` render thành khoảng 30px và biểu đồ cao 540px — phá vỡ type scale của `docs/05 §3.3`. Sửa bằng cách đưa nhãn ra HTML và cho SVG `preserveAspectRatio="none"` cộng chiều cao cố định bằng CSS. Hệ quả bắt buộc: vùng vẽ phải trải kín bề rộng viewBox (`PLOT_LEFT = 0`) để nhãn HTML khớp cột, và có unit test khoá lại điều đó.
2. **Chỉ vẽ ngày CÓ báo cáo hoàn tất**, không `generate_series` cả tháng. v1 không có khái niệm ngày nghỉ (DEC-030), nên một cột 0 cho Chủ nhật là **số liệu bịa** — biểu đồ sẽ nói dối rằng cả đội thất bại hôm đó.

**Alternatives:**
*(a)* Recharts / Chart.js / visx — bị loại, lý do ở trên.
*(b)* Không làm FR-037, chỉ giữ bảng số — phương án cũ của session trước; bị thay khi thấy chi phí thật bằng 0 dependency.
*(c)* Vẽ bằng `<canvas>` — bị loại: cần client component cộng JavaScript, và không có gì cho trình đọc màn hình.

**Impact:** `supabase/migrations/0007_admin_daily_trend.sql` (RPC `admin_daily_trend`), `services/admin.getAdminDailyTrend()`, `lib/reports/trend-chart.ts` cộng test, `features/admin-analytics/daily-trend-chart.tsx`, `app/(admin)/admin/analytics/page.tsx`, `types/database.types.ts`, `docs/02`, `docs/05 §15`, `docs/07`. Biểu đồ có `role="img"` cộng `aria-label` tóm tắt **và** một `<table>` thật trong `<details>` — đúng yêu cầu "mọi bảng/biểu đồ có phương án `data-table` thay thế" của Phase 9.

**Status:** APPROVED (technical, người dùng đã chọn "có làm, vẽ bằng inline SVG" ngày 2026-08-10)

---

## DEC-045 — Hằng số dùng chung KHÔNG được nằm trong file `'use server'`

**Date:** 2026-08-10 · **Phase:** 11 · **Loại:** technical

**Decision:** Mọi bảng hằng số và chuỗi thông báo dùng chung phải nằm ở `lib/`. File `'use server'` (`features/*/actions.ts`) chỉ được chứa **async function** và `export type`.

**Reason:** Next.js ép luật này ở **runtime**: `A "use server" file can only export async functions, found object.` Điều nguy hiểm là `next build`, `tsc --noEmit` và `eslint` đều **xanh** — lỗi chỉ nổ khi người dùng mở đúng trang đó. Ở đây nó làm `/admin/sales/new` và `/admin/account` hiện "Đã có lỗi xảy ra", và **chỉ bộ E2E của Phase 11 mới bắt được** (ISSUE-016). Dự án vốn đã có sẵn khuôn đúng từ Phase 2/3 — `lib/auth/messages.ts` và `lib/reports/messages.ts` — nên đây là việc quay lại đúng khuôn, không phải phát minh quy ước mới.

**Alternatives:**
*(a)* Bọc hằng số trong một async function `getMessages()` — bị loại: biến một hằng số thành lời gọi bất đồng bộ ở mọi nơi dùng, chỉ để lách quy định của framework.
*(b)* Tách thành `actions.ts` cộng `constants.ts` **trong cùng thư mục feature** — chấp nhận được, nhưng đặt ở `lib/` đúng hơn: chuỗi thông báo là thứ cả server lẫn client đọc, và `lib/` là nơi dự án đã quy ước cho "một nguồn duy nhất" (AGENTS.md §9).

**Impact:** `lib/account/messages.ts` (MỚI), `lib/admin/messages.ts` (MỚI), `features/account/actions.ts`, `features/admin-sales-management/actions.ts`, `AGENTS.md`, `docs/12 § ISSUE-016`.

**Status:** APPROVED (technical)

---

## DEC-046 — Bảng màu lấy từ LOGO CHÍNH THỨC (thay bảng màu của DEC-014)

**Date:** 2026-08-10
**Decision:** Bảng màu của ứng dụng được dựng lại từ **logo chính thức** do người dùng cung cấp
(xe đạp **cam** trên nền **trắng**, chữ hiệu **xanh dương**): **trắng chủ đạo, cam và xanh dương là
màu phụ**. Cụ thể:

| Token | Trước (DEC-014) | Sau (DEC-046) | Đo được |
|---|---|---|---|
| `--color-background` | `#F8FAFC` | `#F4F7FA` | card trên nó **1,08:1** — đủ tách lớp để hover của nút `secondary`/`ghost` nhìn thấy được |
| `--color-heading` | `#1E3A8A` (chàm) | `#0B4A76` (xanh logo đậm) | nền **8,66:1** · card **9,31:1** · AAA |
| `--color-primary` | `#1E40AF` (chàm) | `#1273B8` | chữ trắng trên nó **5,04:1** · AA |
| `--color-primary-hover` | `#1D4ED8` | `#0F5F98` | chữ trắng trên nó **6,75:1** · AA |
| `--color-secondary` | `#3B82F6` | `#2E93D0` | trên card **3,39:1** — đủ WCAG 1.4.11 cho đồ hoạ |
| `--color-accent` | `#D97706` | **`#E9A04F`** (cam logo nguyên bản) | `foreground` trên nó **8,17:1** · AAA |
| `--color-accent-hover` | *(chưa có)* | `#D98324` | `foreground` trên nó **6,14:1** · AA |
| `--color-accent-text` | `#B45309` | `#97580B` | nền **5,26:1** · card **5,65:1** · AA |
| `--color-muted-foreground` | `#64748B` | `#566A7B` | nền **5,22:1** · card **5,61:1** · AA |
| `--color-ring` | `#1D4ED8` | `#0F5F98` | card **6,75:1** · nền **6,28:1** |
| `--color-border` | `#E2E8F0` | `#E3E9F0` | **1,22:1** — vẫn CHỈ trang trí |
| `--color-status-info-bg/fg` | `#DBEAFE` / `#1E40AF` | `#E0F0FB` / `#0B4A76` | **7,99:1** · AAA |

**Hai màu của logo KHÔNG dùng được nguyên bản, và đây là lý do đo được:**

| Cặp màu | Tỉ lệ | Kết luận |
|---|---:|---|
| cam logo `#E9A04F` trên trắng | **2,19:1** | **Trượt** cả AA (4,5) lẫn ngưỡng đồ hoạ (3,0) ⇒ **cấm** làm chữ và làm đồ hoạ mang nghĩa. Chỉ được làm **nền** (chữ tối trên nó) và làm **chính hình logo** — WCAG 1.4.3/1.4.11 miễn trừ logotype |
| xanh logo `#197DC3` trên trắng | **4,41:1** | Thiếu đúng **0,09** so với ngưỡng AA ⇒ `--color-primary` là bản tối hơn 4% (`#1273B8`, **5,04:1**). Chênh lệch mắt thường không phân biệt được |
| trắng trên cam logo | 2,19:1 | **Cấm tuyệt đối** — CTA cam phải dùng chữ tối `#0F172A` (8,17:1) |

**Reason:** Người dùng yêu cầu tone màu trang web khớp logo. Nhưng NFR-007 (WCAG 2.2 AA) là ràng
buộc cứng và **không** được nới để chiều màu thương hiệu — nên nguyên tắc áp dụng là: **giữ đúng
sắc (hue) của logo, chỉ chỉnh độ sáng vừa đủ để đạt ngưỡng**, và tách vai trò "màu nền" khỏi "màu
chữ" đúng như DEC-014 đã làm với amber. Toàn bộ số liệu ở hai bảng trên được tính bằng công thức
relative luminance của WCAG 2.x, không ước lượng bằng mắt.

**Kèm theo quyết định này:** logo được dựng thành **SVG inline** (`components/ui/brand-mark.tsx`),
không phải file ảnh. Toạ độ SVG được **sinh ra từ cùng bộ hằng số** dựng `app/icon.svg` và bốn file
`public/icons/*.png`, nên logo trên web và icon màn hình chính không thể lệch hình. Logo xuất hiện ở
ba chỗ: màn hình `/login` (lockup lớn), header của cả hai route group (chỉ dưới 1024px), và sidebar
từ 1024px.

**Alternatives:**
*(a)* Dùng nguyên hai màu logo — **bị loại**: chữ 2,19:1 là không đọc được ngoài nắng, đúng bối cảnh
Sales dùng điện thoại ngoài thị trường, và sẽ làm đỏ 30 lượt quét axe của Phase 11.
*(b)* Giữ DEC-014, chỉ thêm logo — **bị loại**: chàm `#1E40AF` cạnh cam logo là hai sắc lệch nhau,
người dùng đã nêu rõ đây là điều cần sửa.
*(c)* Nhúng file ảnh logo gốc (PNG) — **bị loại**: nét vỡ khi phóng to, không đổi màu theo ngữ cảnh
được, và tốn thêm một request mạng trên 4G (NFR-001).

**Impact:** `app/globals.css`, `components/ui/brand-mark.tsx` (MỚI), `app/(auth)/login/page.tsx`,
`app/(sales)/layout.tsx`, `app/(admin)/layout.tsx`, `features/navigation/main-nav.tsx`,
`app/icon.svg` + `app/apple-icon.png` + `app/favicon.ico` + `public/icons/*` (MỚI),
`lib/pwa/manifest.ts`, `docs/05-ui-ux-design.md §4` và `§15`.

**Hệ quả với DEC-014:** DEC-014 **KHÔNG bị xoá** — phương pháp của nó (đo contrast thật, tách màu
nền khỏi màu chữ) vẫn là luật. Chỉ **bảng giá trị** của nó bị thay. Đọc DEC-014 để hiểu *vì sao* làm
như vậy, đọc DEC-046 để biết *giá trị hiện hành*.

**Status:** APPROVED (do người dùng yêu cầu trực tiếp ngày 2026-08-10)

---

## DEC-047 — PWA: `app/manifest.ts` là metadata route, KHÔNG phải Route Handler thứ ba

**Date:** 2026-08-10
**Decision:** FR-036 được triển khai bằng **file quy ước metadata của Next**, không phải bằng Route
Handler:

| File | Vai trò |
|---|---|
| `app/manifest.ts` | phục vụ tại `/manifest.webmanifest`; nội dung nằm ở `lib/pwa/manifest.ts` |
| `app/favicon.ico` · `app/icon.svg` · `app/apple-icon.png` | ba icon theo quy ước — Next tự chèn thẻ `<link>` |
| `public/icons/icon-{192,512}.png` | `purpose: 'any'` |
| `public/icons/icon-maskable-{192,512}.png` | `purpose: 'maskable'` |

Bốn điểm được chốt kèm:

1. **`theme_color` và `background_color` đều là TRẮNG** (`#FFFFFF`), không phải xanh thương hiệu —
   thanh trạng thái nối liền header trắng của app, và màn hình chờ trùng nền trắng của icon nên icon
   không hiện ra như một ô vuông dán lên nền khác màu.
2. **Bản `maskable` là FILE RIÊNG, không dùng chung với bản `any`.** Vùng an toàn 80% của maskable
   buộc nét vẽ nhỏ hơn hẳn; khai một file `"any maskable"` thì hoặc Android cắt mất bánh xe, hoặc
   trình duyệt hiện icon thừa lề.
3. **`apple-icon.png` là bắt buộc, không phải cho đủ bộ.** iOS **bỏ qua manifest** khi "Thêm vào màn
   hình chính" — thiếu file này thì iPhone lấy ảnh chụp màn hình trang làm icon.
4. **`/manifest.webmanifest` phải đọc được khi CHƯA đăng nhập.** Trình duyệt tải nó bằng request
   **không kèm cookie**, nên nếu để nó đi qua nhánh xác thực thì middleware luôn thấy "chưa đăng
   nhập" và trả HTML của `/login` kèm `status = 200`; trình duyệt không báo lỗi gì, chỉ lặng lẽ
   **không** hiện "Thêm vào màn hình chính". Vì vậy `webmanifest` được thêm vào `PUBLIC_FILE` của
   `middleware.ts`.

**Reason:** DEC-042 chốt rằng v1 chỉ có **hai** Route Handler. Ba route mới xuất hiện trong bảng
`next build` (`/manifest.webmanifest`, `/icon.svg`, `/apple-icon.png`) **không** phá quyết định đó:
chúng là metadata tĩnh, không chạm database, không chạm phiên, không trả dữ liệu nghiệp vụ. Ghi
thành DEC riêng để session sau không đọc bảng route rồi kết luận DEC-042 đã bị vi phạm.

Điểm 4 là họ hàng trực tiếp của **ISSUE-015** (middleware redirect route `/api/*`) — cùng một kiểu
hỏng: một request máy-gọi-máy bị trả về HTML kèm mã 200. Vì vậy nó được khoá bằng bài E2E chứ không
chỉ bằng unit test.

**Alternatives:**
*(a)* File tĩnh `public/manifest.webmanifest` + thẻ `<link>` viết tay — bỏ được một route, nhưng mất
kiểm tra kiểu và tách nội dung manifest ra khỏi `lib/` nơi unit test với tới được.
*(b)* Một file `"any maskable"` duy nhất — xem điểm 2.
*(c)* `theme_color` xanh thương hiệu — xem điểm 1.

**Impact:** `lib/pwa/manifest.ts` (MỚI) + `lib/pwa/manifest.test.ts` (MỚI, 13 test), `app/manifest.ts`
(MỚI), `app/layout.tsx`, `middleware.ts`, `e2e/pwa.spec.ts` (MỚI), `docs/05 §15`, `docs/09`.

**Status:** APPROVED (technical)

---

## DEC-048 — Bỏ trường "Mục đích chuyến đi" khỏi giao diện, GIỮ cột trong database

**Date:** 2026-08-10
**Decision:** Trường `visit_purpose` **không còn được nhập và không còn được hiển thị ở bất kỳ màn
hình nào**. Cột `daily_reports.visit_purpose` **ở lại nguyên vẹn** cùng toàn bộ dữ liệu đã nhập.

Cụ thể đã làm:

| Nơi | Thay đổi |
|---|---|
| `morningReportSchema` | gỡ khoá `visit_purpose` ⇒ Zod **strip** nếu client cố gửi |
| `readMorningFormData()` | không đọc khoá đó khỏi `FormData` nữa (lớp chặn thứ hai) |
| `morning-report-form.tsx` | gỡ hẳn ô nhập — form còn **5 trường** |
| `report-notes.tsx` · `commitment-summary.tsx` | gỡ dòng hiển thị |
| `supabase/migrations/0008` | chỉ thêm `comment on column` đánh dấu **DI SẢN**, **không** `drop column` |

**Reason:** Người dùng gạch đỏ trường này trên ảnh chú thích tay (ảnh 1, `PROJECT_CHECKLIST.md §13c`).
Đây là **lật nửa sau của DEC-029** (đang `APPROVED`: "giữ **cả hai** — cột số bắt buộc + cột text tuỳ
chọn"), nên bắt buộc phải có DEC mới chứ không được sửa lén (CLAUDE.md §6).

Vì sao **giữ cột** thay vì `drop column`: **BR-013 cấm xoá dữ liệu báo cáo dưới mọi hình thức**, và
production đang có dữ liệu thật trong cột này. `drop column` là xoá vĩnh viễn, mà migration chỉ tiến
tới (AGENTS.md §13) nên không có đường lùi. Giữ cột tốn đúng một cột `text` nullable — rẻ hơn nhiều
so với mất dữ liệu.

**Alternatives:**
*(a)* `drop column visit_purpose` — bị loại: xung đột thẳng với BR-013, và không hoàn tác được.
*(b)* Giữ ô nhập nhưng ẩn bằng CSS — bị loại: dữ liệu vẫn bị ghi tiếp, và đó không phải điều người
dùng yêu cầu.

**Impact:** `lib/validation/report.ts`, `features/report-morning/{actions,morning-report-form,commitment-summary}`,
`features/report-comparison/report-notes.tsx`, `supabase/migrations/0008`, `supabase/seed.sql`,
`lib/validation/report.test.ts`, `e2e/sales-flow.spec.ts`, `docs/01`, `docs/02`, `docs/05`, `docs/07`.

**Status:** APPROVED

---

## DEC-049 — BR-026: mục tiêu điểm viếng thăm có SÀN 10, giữ nguyên trần 1.000

**Date:** 2026-08-10
**Decision:** Sinh **BR-026** — `target_visit_points` phải nằm trong **[10, 1000]**. Sàn chỉ áp cho
**MỤC TIÊU**; `actual_visit_points` giữ nguyên dải **[0, 1000]**.

Enforce ở ba tầng, đúng thứ tự dự án vẫn làm:
`ck_target_visit_points` (migration `0008`, dạng `not valid`) → `MIN_TARGET_VISIT_POINTS` trong
`lib/validation/report.ts` → helper text *"Số điểm dự kiến ghé trong ngày. Tối thiểu 10."*

**Reason:** Người dùng gạch cụm *"Tối đa 1.000."* và viết đè *"Tối thiểu 10"* (ảnh 2, `§13c`).

Câu hỏi thật sự nằm ở chỗ khác: *"tối thiểu 10"* là **THAY** trần hay **THÊM** sàn? Chọn **thêm sàn,
giữ trần**, vì bỏ trần nghĩa là một lần gõ thừa số 0 (`10000`) đi thẳng vào database và làm lệch mọi
phép tổng hợp tháng của Admin — mà BR-013 thì cấm xoá báo cáo để sửa lại.

Vì sao sàn **không** áp cho `actual`: đi được ít điểm hơn cam kết là **kết quả thật**, không phải dữ
liệu sai. Một ngày mưa chỉ ghé được 3 điểm vẫn phải nhập được, nếu không Sales sẽ buộc phải khai
khống cho đủ 10.

**Alternatives:**
*(a)* Thay trần bằng sàn (bỏ trần) — bị loại, lý do ở trên.
*(b)* Áp sàn cho cả `actual` — bị loại: biến một kết quả xấu thành một lỗi nhập liệu.

**Impact:** `supabase/migrations/0008`, `lib/validation/report.ts`,
`features/report-morning/morning-report-form.tsx`, `supabase/seed.sql`, `tests/integration/*`,
`tests/rls/*`, `e2e/*`, `docs/01` (BR-026), `docs/02`, `docs/05`, `docs/08`.

**Status:** APPROVED

---

## DEC-050 — "Doanh số" thành TIỀN; "Doanh thu" thành công nợ THU HỒI (trả lời OQ-19)

**Date:** 2026-08-10
**Decision:** Hai chỉ tiêu đổi nghĩa, và bộ chỉ tiêu **vẫn đúng bốn** (BR-024 không đổi):

| Chỉ tiêu | Nghĩa CŨ | Nghĩa MỚI | Cột đọc |
|---|---|---|---|
| Doanh số | **số lượng xe** (`integer`) | **số tiền bán hàng trong ngày** (VND) | `*_sales_amount` (**MỚI**) |
| Doanh thu công nợ | giá trị đơn hàng chốt trong ngày | **tiền công nợ THU HỒI ĐƯỢC trong ngày** | `*_revenue` (giữ) |
| Khách hàng đã gặp | nhãn "Khách hàng" | nhãn **"Khách hàng đã gặp"** | `*_customer_visits` (giữ) |

Ba câu của OQ-19, người dùng đã trả lời ngày 2026-08-10:

- **19a — số lượng xe:** **BỎ HẲN.** Không thành chỉ tiêu thứ 5. `BR-024` ("đạt cả **4**") và cấu
  trúc `lib/reports/metric-rows.ts` vì vậy **không đổi**.
- **19b — "doanh thu công nợ":** là **tiền THU HỒI ĐƯỢC**, càng nhiều càng tốt ⇒ **BR-014 giữ
  nguyên** (`achievement = actual / target × 100`). Không cần công thức đảo, không cần BR mới.
- **19c — dữ liệu cũ:** các dòng có **trước** migration `0008` mang **`null`** ở cột doanh số mới.

Cách cài đặt và vì sao:

1. **Thêm CẶP CỘT MỚI `target_sales_amount` / `actual_sales_amount` (bigint)** thay vì đổi kiểu cột
   cũ. Nếu `alter column ... type bigint` trên `target_sales_quantity` thì con số `50` (nghĩa cũ: 50
   **xe**) lập tức bị mọi màn hình đọc thành `50 ₫` — sai dữ liệu, mà lại **không phân biệt được**
   với một báo cáo mới ghi đúng 50 ₫. Cột cũ ở lại làm **di sản** (BR-013), có `comment on column`.
2. **`KpiMetric.SALES_QUANTITY` → `SALES_AMOUNT`**, và `lib/kpi.ts` có `isMoneyMetric()` — hai chỉ
   tiêu tiền đi đường `formatCurrencyVND`, hai chỉ tiêu đếm giữ `điểm` / `khách`. Đơn vị `xe` **biến
   mất khỏi toàn dự án**.
3. **`KpiMetricRow` thêm `shortLabel`** cho thẻ ảnh 9:16: cột nhãn ở đó có bề rộng **cố định** và
   Satori không đo được chữ để tự thu nhỏ, nên "Doanh thu công nợ" / "Khách hàng đã gặp" phải rút
   thành "Công nợ" / "Khách hàng". Nhãn đầy đủ vẫn dùng ở mọi nơi khác.
4. **Ba constraint của `0008` dùng `not valid`.** Dòng cũ không thể thoả điều kiện mới (chúng mang
   `null` ở cột mới). `not valid` là cơ chế chuẩn của Postgres cho đúng việc này: **không** kiểm dòng
   cũ, nhưng **ép đủ với mọi `insert`/`update` từ nay**. Đây **không** phải constraint bị tắt, và cố
   ý **không** chạy `validate constraint` sau đó.
5. **Hệ quả đã lường trước:** báo cáo có trước `0008` **không** được đếm vào `kpi_achieved_days`, vì
   phép so sánh với `null` cho `null`. Đúng chủ ý — một ngày cũ chấm theo bộ chỉ tiêu cũ thì không
   thể tuyên bố là đạt theo bộ chỉ tiêu mới.

**Reason:** Yêu cầu trực tiếp của người dùng: *"Doanh số là doanh số bán hàng trong ngày (cho nhập số
tiền), doanh thu là doanh thu công nợ khách hàng (cho nhập số tiền)"*. Việc này lật **OQ-03/BR-006**
(doanh số = số lượng xe) và **OQ-14** (doanh thu = giá trị đơn hàng), cả hai đang `APPROVED`.

**Alternatives:**
*(a)* Giữ đếm xe thành chỉ tiêu thứ 5 — người dùng đã loại (19a). Nó sẽ kéo theo sửa BR-024, thẻ ảnh
9:16 (đang vừa khít 4 dòng), 5 hàm SQL aggregate và toàn bộ CSV.
*(b)* "Công nợ còn lại" thay vì "thu hồi được" — người dùng đã loại (19b). Nó cần công thức đảo, tức
một BR mới, cộng đảo ngưỡng màu của BR-023.
*(c)* Đổi kiểu cột cũ tại chỗ + quy đổi theo đơn giá trung bình — bị loại (19c): kết quả là số **ước
lượng** nằm lẫn với số thật mà không cách nào phân biệt về sau.

**⚠ Một điểm KHÔNG được suy rộng:** phương án "`null` cho dòng cũ" chỉ áp cho **doanh số**, là chỗ
kiểu dữ liệu thật sự đổi (đếm → tiền). Cột `*_revenue` **giữ nguyên giá trị cũ** vì nó vẫn là một số
tiền hợp lệ; điều đổi là *cách gọi tên*. Các dòng trước 2026-08-10 vì vậy mang nghĩa cũ "giá trị đơn
hàng chốt trong ngày" — đã ghi vào `comment on column` để không ai đọc nhầm sau này.

**Impact:** `supabase/migrations/0008` (4 hàm aggregate dựng lại), `supabase/seed.sql`,
`types/database.types.ts`, `lib/kpi.ts`, `lib/reports/metric-rows.ts`, `lib/reports/share-card.ts`,
`lib/validation/report.ts`, `services/{admin,reports}.ts`, `features/report-{morning,evening}/*`,
`features/admin-*`, `app/(sales)/*`, toàn bộ `tests/`, `e2e/`, `docs/01`, `docs/02`, `docs/05`,
`docs/07`, `docs/08`.

**Status:** APPROVED

---

## DEC-051 — Đăng xuất quay lại header; phản hồi khi chạm cho điều hướng

**Date:** 2026-08-10
**Decision:** Ba thay đổi giao diện của Phase 13 nhóm A:

1. **Nút Đăng xuất trở lại góc trên bên phải** của cả hai route group. Bản ở `/sales/account` và
   `/admin/account` **giữ nguyên**. Vấn đề bề rộng 375px từng là lý do gỡ nó đi (Phase 7/8) được giải
   bằng: dưới 640px nút **chỉ có icon** + `aria-label`, `shrink-0`; khối tên có `min-w-0` + `truncate`
   nên tên dài cắt bằng "…" thay vì đẩy nút ra khỏi màn hình. Panel xác nhận rơi xuống **dưới** thanh
   header (`absolute top-full`) nên không bao giờ làm vỡ hàng ngang.
2. **`components/ui/link-spinner.tsx`** — vòng xoay dựa trên `useLinkStatus()` của Next, đặt **bên
   trong** `<Link>`. Dự án đã có `loading.tsx`, nhưng nó chỉ hiện **sau khi** Next bắt đầu render
   trang đích; quãng từ lúc chạm tới đó trên 4G là khoảng lặng khiến Sales bấm lại lần hai. Luật
   `tap-feedback-speed` đòi phản hồi < 100 ms.
3. **`/sales/today` đảo thứ tự**: "Tuyến và ghi chú" đứng **trước** "Cam kết và thực đạt"; hai trang
   chi tiết báo cáo đồng bộ theo.

**Reason:** Yêu cầu trực tiếp của người dùng (ảnh 3 + hai gạch đầu dòng ở `§13c`). Điểm 3 cũng đúng
thứ tự công việc thật: buổi sáng Sales cần thấy mình định đi đâu, bảng số chỉ có nghĩa sau khi đã ra
thị trường.

**Alternatives:**
*(a)* Nút Đăng xuất có chữ ở mọi bề rộng — bị loại: chiếm ~120px của 375px, đúng vấn đề cũ.
*(b)* Thanh tiến trình toàn trang thay cho spinner theo từng link — bị loại: cần một provider client
bọc toàn app, trong khi `useLinkStatus` cho đúng tín hiệu cần mà không thêm state toàn cục nào.

**Impact:** `app/(sales)/layout.tsx`, `app/(admin)/layout.tsx`, `features/auth/header-sign-out.tsx`
(MỚI), `components/ui/link-spinner.tsx` (MỚI), `app/(sales)/sales/today/page.tsx`,
`app/(sales)/sales/reports/[id]/page.tsx`, `app/(admin)/admin/reports/[id]/page.tsx`, `docs/05`.

**Status:** APPROVED (technical)

---

## DEC-052 — Bảng số liệu của biểu đồ trend đổi sang thẻ ở mobile (theo DEC-019)

**Date:** 2026-08-10
**Decision:** Bảng trong `<details>` "Xem số liệu dạng bảng" của `DailyTrendChart` nay render **hai
nhánh** đúng như DEC-019: danh sách thẻ ở `< 768px`, `<table>` thật từ `768px`.

**Reason:** **Đo được thật**, không phải phòng xa: sau khi DEC-050 đổi doanh số sang tiền, bảng này
**tràn ngang 116px ở 375px**. Bốn cột — ngày kiểu "Chủ Nhật, 02/08/2026" cộng ba cột số kiểu
`100.000.000.000 ₫` — không có cách kê chữ nào vừa được 375px. Đây là vi phạm thẳng CLAUDE.md §11
("không dùng `<table>` cuộn ngang trên mobile") và luật `horizontal-scroll` (CRITICAL).

Lỗi này **bài E2E bắt được trước**, rồi bộ soát giao diện của Phase 13 chỉ đích danh từng phần tử gây
tràn. Nó **không thể** lộ ra ở lượt soát đầu tiên vì `<details>` đang đóng — nội dung gập lại không
tham gia layout. Bài học ghi lại: **soát bố cục phải mở mọi `<details>` trước khi đo.**

Phương án data-table bắt buộc của FR-037 (yêu cầu a11y cho biểu đồ) **không mất đi** ở bất kỳ bề rộng
nào — chỉ đổi hình thức trình bày ở mobile.

**Alternatives:**
*(a)* `overflow-x: auto` quanh bảng — bị loại: CLAUDE.md §11 cấm đúng điều đó.
*(b)* Rút gọn ngày và dùng `formatCompactVND` trong bảng — bị loại: `formatCompactVND` cố ý **chỉ**
dành cho thẻ ảnh 9:16, và bảng này tồn tại để cho **con số chính xác**.

**Impact:** `features/admin-analytics/daily-trend-chart.tsx`, `e2e/admin-flow.spec.ts`, `docs/05`.

**Status:** APPROVED (technical)

---

## DEC-053 — Soft UI Evolution: thêm CHIỀU SÂU, BO GÓC, CHUYỂN ĐỘNG (giữ nguyên bảng màu DEC-046)

**Date:** 2026-08-10
**Decision:** Áp một lớp ngôn ngữ thị giác lên toàn bộ sản phẩm. **Không đụng một token MÀU nào của
DEC-046** — chỉ thêm ba nhóm token mà bản cũ hoàn toàn không có, và đó chính là lý do giao diện đọc
ra "phẳng".

| Nhóm token mới | Nội dung |
|---|---|
| Chiều sâu | `--shadow-xs/sm/md/lg` (mỗi bậc **hai lớp**) + `--shadow-brand`/`--shadow-brand-sm` mang màu thương hiệu |
| Bo góc | `--radius-sm/md/lg/xl/pill` — 10/14/18/24px |
| Chuyển động | `--ease-out-soft`, `--ease-spring`, `--animate-rise-in`, `--animate-shimmer` |

Thay đổi trên từng lớp:

1. **`Card`** — tách lớp bằng **bóng mềm** thay vì viền mảnh. Viền cũ `#E3E9F0` chỉ **1,22:1** so với
   nền, nghĩa là ngoài nắng ranh giới card gần như không nhìn thấy và cả trang đọc ra một mảng trắng.
2. **`Button`** — chuyển sắc nhẹ + **bóng mang màu thương hiệu**, bóng **xẹp xuống** khi nhấn. Thêm
   biến thể **`accent`** (cam logo, chữ TỐI 8,17:1).
3. **`Input`/`Textarea`** — cao **52px** (từ 48px), nền **chìm** một bậc, **bật trắng + vòng sáng**
   khi focus. Ô nhập cũ trắng-trên-trắng trông như khối chữ chỉ đọc.
4. **`ProgressBar` (MỚI)** — thanh đọc-nhanh cho từng chỉ tiêu.
5. **`Skeleton`** — shimmer quét ngang thay cho nhấp nháy độ mờ.
6. **Header** — dính trên + kính mờ. **Bottom nav** — kính mờ + **gạch chỉ báo** ở tab đang mở.
7. **`/login`** — form vào trong thẻ nổi trên nền chuyển sắc thương hiệu.
8. **Ô chỉ số Admin** — **con số lên trước và to hẳn**, traffic-light chuyển thành **vạch màu bên
   trái ô** thay vì bọc con số trong một mảng màu.

**Reason:** Người dùng nói thẳng sau Phase 13: *"tôi chẳng thấy giao diện thay đổi gì hết, vẫn xấu i
chang"*. Phản hồi đó **đúng**. Phase 13b trước đó chỉ **ĐO TUÂN THỦ** (tương phản, cỡ chạm, tràn
ngang) và kết luận "0 vi phạm" — nhưng *"không vi phạm"* và *"đẹp"* là hai câu hỏi khác nhau, và
việc đo cái thứ nhất rồi báo cáo như thể đã trả lời cái thứ hai là một lỗi thật của phiên trước.

Hướng đi **không tự nghĩ ra**: tra `ui-ux-pro-max` cho product type gần nhất — *CRM & Client
Management* → **Flat + Minimalism** (nền, đã có sẵn) + **Soft UI Evolution + Micro-interactions**
(lớp còn thiếu). Bản thân style đó ghi rõ *"WCAG AA+, bóng mềm hơn flat nhưng rõ hơn neumorphism,
bo 8–12px, chuyển động 200–300ms"* — tức nó **cộng thêm** vào DEC-012/DEC-046 chứ không thay thế.

Vì sao bóng pha **xanh** (`rgba(15,23,42,…)`, chính là `--color-foreground`) chứ không đen thuần: nền
trang `#F4F7FA` đã ngả xanh, nên bóng đen thuần cho ra viền xám bẩn.

**Alternatives:**
*(a)* Đổi bảng màu cho "tươi hơn" — **bị loại thẳng**: người dùng chốt *"đúng theo tone màu tôi đã
yêu cầu"*, và DEC-046 đã đo contrast cho từng cặp. Vấn đề chưa bao giờ nằm ở màu.
*(b)* Glassmorphism / Dark Mode như skill gợi cho "IoT Dashboard" — bị loại: DEC-016 chốt v1 không
dark mode, và kính mờ toàn trang làm tụt tương phản đúng thứ NFR-007 cấm. Kính mờ vì vậy **chỉ** dùng
cho header và bottom nav, nơi không có nội dung đọc lâu.
*(c)* Thêm thư viện animation — bị loại: DEC-015 cấm, và toàn bộ chuyển động ở đây là hai
`@keyframes` chỉ chạm `transform`/`opacity`.

**Kiểm chứng — bắt buộc, vì thay đổi này đụng độ mờ và chuyển sắc trên gần như mọi bề mặt:**
`e2e/ui-quality.spec.ts` (**MỚI, ĐƯỢC COMMIT**) đo trên DOM đã render ở cả `mobile-375` lẫn
`desktop-1440`: `color-contrast` trên **cặp thực tế chồng nhau** · `touch-target-size` ·
`readable-font-size` · `horizontal-scroll` · `dynamic-type` ở 150%.

⚠ Bài test đó **cố ý được commit**, khác mọi bộ soát dùng-một-lần của Phase 2–6: `bg-card/85` trông y
hệt `bg-card` cho tới khi đo, nên đây đúng loại thay đổi làm tỉ lệ tương phản trôi đi mà không ai
nhận ra. Nó cũng mang theo **bốn cái bẫy đã sập một lần** (mở `<details>`, đi vào nhánh có dữ liệu,
dùng tài khoản vào được form, xuất bộ đếm để chống "xanh oan") — gỡ bất kỳ điều nào là mù lại.

**Impact:** `app/globals.css` · `components/ui/{card,button,input,textarea,badge,skeleton}.tsx` ·
`components/ui/progress-bar.tsx` (MỚI) · `features/report-comparison/{achievement-table,achievement-badge}.tsx` ·
`features/admin-dashboard/overview-tiles.tsx` · `features/navigation/main-nav.tsx` ·
`features/report-share/share-image-button.tsx` · `app/(sales)/layout.tsx` · `app/(admin)/layout.tsx` ·
`app/(sales)/sales/today/page.tsx` · `app/(auth)/login/page.tsx` · `e2e/ui-quality.spec.ts` (MỚI) ·
`e2e/accounts.ts` + `e2e/fixtures.ts` (thêm `uiSalesEmail`) · `docs/05 §14` · `docs/08 §13.5`.

⚠ **Một hệ quả không lường trước, đáng ghi lại:** bài `ui-quality` ban đầu dùng chung tài khoản Sales
với `sales-flow.spec.ts` và **xanh khi chạy riêng, đỏ ở cả ba project khi chạy `npm run e2e` đầy
đủ** — spec kia chạy trước, đưa tài khoản lên `COMPLETED`, rồi BR-019 khoá vĩnh viễn. Bài học mở
rộng quy tắc cũ của Phase 11: **mỗi spec CÓ GHI báo cáo phải có Sales riêng, không chỉ mỗi project**,
vì BR-001 + BR-019 biến một tài khoản Sales thành **tài nguyên dùng một lần trong ngày**
(`docs/08 §13.5`).

**Status:** APPROVED (technical)

---

## DEC-054 — `/login` bố cục chia đôi từ 1024px · Đăng xuất thành popover neo vào nút

**Date:** 2026-08-10
**Trigger:** Người dùng xem bản deploy và nói thẳng: *"trang đăng nhập và chỗ hiện nút đăng xuất quá
xấu, thiết kế lại giao diện cho đẹp hơn, ưu tiên điện thoại và laptop."* Đây là **đánh giá bằng mắt**,
không phải một phép đo trượt ngưỡng — và đó chính là loại tín hiệu mà bốn nhóm luật đo được của
DEC-053 **không thể** phát hiện (bài học đã ghi ở cuối DEC-053: *"không vi phạm" ≠ "đẹp"*).

**Decision:** Sáu thay đổi, tất cả nằm ở tầng trình bày. **Không đụng** một business rule, một token
màu (DEC-046), hay một luồng dữ liệu nào.

### 1. `/login` — một cột ở mọi bề rộng ⇒ **chia đôi từ `lg`**

| Bề rộng | Bố cục |
|---|---|
| < 1024px | **Một cột `max-w-md` canh giữa** — y như cũ, chỉ đẹp hơn. Cột thương hiệu **không tồn tại**, không thu nhỏ, không xếp chồng |
| ≥ 1024px | **Hai cột**: trái là mặt thương hiệu nền `heading`, phải là form |

Vì sao phải sửa: ở 1440px bản cũ để **~1.100px khoảng trắng chết** hai bên một thẻ 448px. Mắt đọc ra
"biểu mẫu bị bỏ quên giữa trang", không phải "màn hình mở đầu của một sản phẩm".

Vì sao cột trái **biến mất hẳn** dưới 1024px chứ không xếp chồng lên trên form: bắt Sales cuộn qua
một khối giới thiệu trước khi thấy ô Email là phản tác dụng trực tiếp với mobile-first
(CLAUDE.md §3 điều 9). Nội dung ba gạch đầu dòng ở cột trái phải soi được về **chức năng đã có
trong v1** — không được hứa thứ sản phẩm không giao (Master Spec §71).

### 2. Chữ hiệu logo có tone **`inverse`**

`BrandLockup` nhận `tone: 'brand' | 'inverse'`. Nền đậm dùng `inverse` (chữ **trắng**); hình xe
**giữ nguyên màu cam** ở cả hai tone vì đó là bản sắc logo gốc, và cam #E9A04F trên #0B4A76 đo được
**4,30:1** — vượt ngưỡng 3:1 của WCAG 1.4.11 cho đồ hoạ.

> ⚠ **Đây là một lỗi ĐÃ XẢY RA THẬT ở bản đầu của chính DEC này.** Cột trái ban đầu gọi
> `<BrandLockup className="text-white" />`, nhưng `class` bên trong là `text-heading` nên nó thắng:
> chữ **#0B4A76 trên nền #0B4A76 — tỉ lệ 1:1, chữ biến mất hoàn toàn**. Không một phép đo tự động
> nào của dự án bắt được, vì WCAG **miễn trừ logotype** khỏi ngưỡng tương phản nên bộ đo cũng bỏ
> qua nó. Nó chỉ lộ ra khi **chụp ảnh ra và nhìn**. Đây là lần thứ hai bài học đó phải trả giá.

### 3. Nút **hiện/ẩn mật khẩu**

Sales gõ mật khẩu một ngón, ngoài nắng, trên bàn phím ảo 375px. Không có nút hiện thì cách duy nhất
để sửa một ký tự gõ nhầm là xoá sạch gõ lại. Ràng buộc: `type="button"`, `aria-label` đổi theo trạng
thái + `aria-pressed`, vùng chạm **52×52px**, mặc định **luôn ẩn** và không nhớ trạng thái.

### 4. Xác nhận Đăng xuất ở header: **dải ngang toàn màn hình ⇒ thẻ neo vào nút**

Bản cũ là `absolute inset-x-0` chạy hết bề rộng. Ở 1440px câu hỏi nằm mãi bên trái còn hai nút nằm
mãi bên phải, cách nhau cả nghìn pixel — mắt không nối chúng thành một câu hỏi, và nó che mất dòng
đầu của nội dung như một thanh lỗi hệ thống.

Nay là popover `w-72` neo dưới đúng cái nút vừa bấm, có mũi nhọn chỉ lên nút. Kèm ba thứ một popover
buộc phải có mà bản cũ không có: **Esc đóng**, **chạm ra ngoài đóng**, **focus vào panel khi mở và
trả về nút khi đóng**. Focus đặt ở nút **Huỷ** — mở panel rồi gõ Enter theo quán tính thì kết quả
phải là "không có gì xảy ra".

**Hai nút xếp DỌC, không phải hai cột.** Bản đầu xếp `grid-cols-2`; chụp ảnh ra thì chữ "Đăng xuất"
**gãy làm hai dòng** trong ô 128px, và nới bề rộng panel cũng không cứu được vì nhãn lúc đang gửi
còn dài hơn ("Đang đăng xuất…"). Xếp dọc thì không nhãn nào gãy, ở bất kỳ độ dài nào.

### 5. `SignOutSubmit` — một nút gửi dùng chung cho **cả hai** chỗ xác nhận

Trước đây bản ở header có trạng thái `useFormStatus()`, bản ở `/…/account` **không có**. Gộp về
`features/auth/sign-out-submit.tsx` để hai chỗ không bao giờ lệch nhau nữa.

Ở `/…/account` khối xác nhận vẫn là **khối tại chỗ**, KHÔNG phải popover: nút ở đó nằm trong dòng
chảy của trang nên đẩy nội dung xuống là hành vi đúng và rẻ nhất — không có lớp nổi nào phải quản lý
focus, phím Esc hay bấm-ra-ngoài.

### 6. Logo trong header ngồi trong một ô bo góc `bg-accent/15`

Cân được khối lượng thị giác của nút Đăng xuất ở đầu kia hàng. Nền chỉ 15% nên không sinh cặp
nền×chữ mới nào phải đo (bài học ISSUE-018).

**Alternatives rejected:**
- *Đổi bảng màu cho "tươi hơn"* — cấm tuyệt đối, DEC-046 do người dùng chốt theo logo.
- *Xếp chồng cột thương hiệu lên trên form ở mobile* — xem lý do ở mục 1.
- *Dùng `window.confirm()` cho đăng xuất* — đã bác từ Phase 2 (NFR-009, webview Zalo).
- *Ẩn nhãn nút thành icon-only ở mọi bề rộng để tránh gãy chữ* — mất chữ là mất nghĩa; xếp dọc giải
  quyết triệt để hơn mà không mất gì.

**Impact:** `app/(auth)/login/page.tsx` · `features/auth/login-form.tsx` ·
`features/auth/header-sign-out.tsx` · `features/auth/sign-out-button.tsx` ·
**`features/auth/sign-out-submit.tsx` (MỚI)** · `components/ui/brand-mark.tsx` ·
`app/globals.css` (`@utility auth-brand-aura`) · `app/(sales)/layout.tsx` · `app/(admin)/layout.tsx` ·
`docs/05 §13.4 + §17` · `next.config.ts` (ISSUE-025).

**Tương phản đã ĐO trên cột thương hiệu** (không ước lượng): chữ trắng trên `heading` #0B4A76 =
**8,66:1**; chỗ sáng nhất của vệt sáng xanh (alpha 0,55 chồng lên `heading` ⇒ #1E72A7) =
**5,21:1**. Vì vậy cột trái dùng `text-white` **đặc** ở mọi dòng chữ và phân cấp bằng cỡ/độ đậm —
`text-white/85` đo được chỉ **4,21:1**, trượt AA. **Đừng đưa opacity vào chữ trên nền đó.**

**Status:** APPROVED (design, theo yêu cầu trực tiếp của người dùng)

---

## DEC-055 — Gỡ hẳn "Sửa cam kết sáng" (UC-05 / FR-012 ra khỏi v1)

**Date:** 2026-08-11
**Decision:** Sales **không còn sửa được cam kết đầu ngày** sau khi đã gửi. Cụ thể, năm thứ bị xoá
cùng lúc chứ không chỉ ẩn nút đi:

| Thứ bị xoá | Ở đâu |
|---|---|
| CTA phụ "Sửa cam kết sáng" | `lib/reports/today-cta.ts` — nhánh `MORNING_SUBMITTED` nay `secondaryCta: null`, khoá `EDIT_MORNING` biến mất khỏi `TodayCtaKey` |
| Chế độ `edit` của form sáng | `features/report-morning/morning-report-form.tsx` — hết `mode`, hết `reportId`, hết input ẩn `report_id` |
| Server Action `updateMorningReport` | `features/report-morning/actions.ts` |
| Hàm service `updateMorningReport()` | `services/reports.ts` |
| Thông báo `MORNING_UPDATED` | `lib/reports/messages.ts` |

`canOpenMorningForm()` rút về đúng một vế: **`report === null`**. Vào thẳng
`/sales/today/morning` khi hôm nay đã có báo cáo thì bị `redirect()` về `/sales/today`.

**Reason:** Người dùng yêu cầu trực tiếp ("bỏ hẳn nút sửa cam kết sáng"), và khi được hỏi rõ phạm
vi thì chọn **bỏ hẳn khả năng sửa**, không phải chỉ ẩn nút. Lý do nghiệp vụ đứng vững: cam kết sáng
là một **lời hứa đã gửi đi**. Sửa được nó trong ngày — sau khi đã biết mình đang thắng hay thua —
làm rỗng ý nghĩa của cả bản đối chiếu cuối ngày, thứ mà toàn bộ sản phẩm này tồn tại để tạo ra.

**Ba điều KHÔNG đổi, ghi lại để không ai "dọn dẹp" nhầm:**

1. **Policy `reports_update_own_open` ở lại nguyên vẹn.** Nó vẫn là đường ghi hợp lệ duy nhất của
   `completeEveningReport()` (UC-06). Bỏ nó là làm sập luồng cuối ngày.
2. **BR-019 không đổi** — nó nói về khoá vĩnh viễn sau `COMPLETED`. DEC này khoá **sớm hơn một
   bước**, ngay ở `MORNING_SUBMITTED`.
3. **BR-001 không đổi** — vẫn đúng một báo cáo mỗi ngày; nay nó cũng có nghĩa là **đúng một lần
   nhập** cam kết sáng.

**Alternatives:**
*(a)* Chỉ ẩn nút, giữ route sửa được bằng URL — **bị loại**: người dùng đã chọn phương án bỏ hẳn, và
để lại một màn hình không có lối vào là nợ kỹ thuật thuần tuý.
*(b)* Cho sửa trong N phút đầu — **bị loại**: thêm một chiều thời gian vào nghiệp vụ mà không ai yêu
cầu, và phải có audit log đi kèm (AF-12).

**Impact:** `lib/reports/today-cta.ts` + test · `lib/reports/messages.ts` ·
`features/report-morning/{actions,morning-report-form}.tsx` · `services/reports.ts` ·
`app/(sales)/sales/today/morning/page.tsx` · `e2e/sales-flow.spec.ts` · `docs/01`, `docs/02`,
`docs/03`, `docs/07`.

**Status:** APPROVED (theo yêu cầu trực tiếp của người dùng, 2026-08-11)

---

## DEC-056 — Thẻ ảnh: "Công nợ" thành "Doanh thu"; "Doanh thu thực đạt" thành "Số khách làm việc"

**Date:** 2026-08-11
**Decision:** Hai sửa đổi **nội dung** trên tấm ảnh 9:16:

1. **Nhãn rút gọn của chỉ tiêu `REVENUE` đổi từ `'Công nợ'` thành `'Doanh thu'`**
   (`lib/reports/metric-rows.ts`). Nhãn đầy đủ trên web giữ nguyên "Doanh thu công nợ".
2. **Khối nhấn mạnh dưới bảng đổi hẳn nội dung**: từ "DOANH THU THỰC ĐẠT" (số tiền đầy đủ) thành
   **"SỐ KHÁCH LÀM VIỆC"** — một tỉ lệ phần trăm:

   ```text
   Số khách làm việc = actual_customer_visits / actual_visit_points × 100
   ```

   Kèm một dòng phụ giải thích (`'5 khách / 10 điểm'`). Công thức nằm ở
   **`lib/kpi.calculateCustomerWorkRate()`**, không ở component và không ở `share-card.ts`.

**Reason:** Cả hai đều do người dùng nêu khi nhìn tấm ảnh thật.
*Nhãn:* từ DEC-050, cột này là **tiền đã THU HỒI ĐƯỢC**, nên chữ "Công nợ" nói ngược nghĩa với người
đọc tấm ảnh (thường là cấp trên trên Zalo).
*Khối nhấn mạnh:* "Doanh thu thực đạt" lặp lại đúng con số đã có ở dòng thứ ba của bảng ngay bên
trên — tấm ảnh nói một thông tin hai lần. "Số khách làm việc" thì không xuất hiện ở đâu khác.

**Bốn ràng buộc đã chốt kèm công thức:**

| Tình huống | Kết quả | Vì sao |
|---|---|---|
| `actual_visit_points = 0` | **`'—'`** | Chia cho 0 không xác định. Tinh thần BR-015: thà một ô trống đọc được còn hơn một `∞` lọt ra ảnh gửi cho khách |
| Chưa có số liệu cuối ngày | **`'—'`**, không có dòng phụ | `'— / —'` không giải thích được gì |
| Tỉ lệ > 100% | **KHÔNG clamp** | Một điểm viếng thăm gặp nhiều khách là kết quả thật, cùng lý do với BR-004 |
| Làm tròn | 1 chữ số thập phân ở `display`, `percent` giữ số thô | Cùng quy ước BR-014 |

**Đây KHÔNG phải chỉ tiêu thứ năm.** Nó không có cột `target_*`, không vào bảng bốn dòng, không đi
qua ngưỡng BR-023, và **không tham gia `isKpiAchievedDay()`** — BR-024 vẫn là "cả 4 chỉ tiêu ≥ 100%".
Vì vậy nó là một **DEC**, không phải một `BR` mới (dãy `BR` vẫn đóng ở BR-026).

**Alternatives:**
*(a)* Giữ khối doanh thu và thêm khối mới bên dưới — **bị loại**: thẻ đã dài, và người dùng nói rõ
là **đổi**, không phải thêm.
*(b)* Tính tỉ lệ trong component thẻ ảnh — **bị loại**: vi phạm AGENTS.md §1.3 và NFR-012; mọi phép
chia phần trăm của dự án nằm ở `lib/kpi.ts`.
*(c)* Mẫu số là `target_visit_points` — **bị loại**: người dùng nói "điểm **đã** viếng thăm", và khi
được hỏi lại đã xác nhận lấy số **thực đạt**.

**Impact:** `lib/kpi.ts` (+ 9 test mới) · `lib/reports/metric-rows.ts` · `lib/reports/share-card.ts`
(+ test) · `features/report-share/daily-report-share-card.tsx` · `docs/05 §14`.

**Status:** APPROVED (theo yêu cầu trực tiếp của người dùng, 2026-08-11)

---

## DEC-057 — Thẻ ảnh 9:16 đổi sang NỀN SÁNG tone logo (thay bảng hex tối của Phase 6)

**Date:** 2026-08-11
**Decision:** Thẻ ảnh bỏ bảng màu tối `#0B1220` + vàng `#FBBF24` của Phase 6, chuyển sang **nền
trắng, chữ xanh logo, nhấn cam logo** — lấy nguyên các token đã đo của **DEC-046**:

| Vai trò | Giá trị | Trên trắng | Trên sọc `#F4F7FA` |
|---|---|---:|---:|
| Nền thẻ | `#FFFFFF` | — | — |
| Sọc bảng (chẵn/lẻ) | `#F4F7FA` | 1,08:1 *(tách lớp, không mang chữ)* | — |
| Tên, tiêu đề, số cam kết | `#0B4A76` | **9,31:1** | **8,66:1** |
| Chữ thân | `#0F172A` | **17,85:1** | **16,60:1** |
| Nhãn phụ | `#566A7B` | **5,61:1** | **5,22:1** |
| Chữ cam | `#97580B` | **5,65:1** | — |
| Vượt mục tiêu | `#166534` | **7,13:1** | **6,63:1** |
| Gần đạt | `#92400E` | **7,09:1** | **6,59:1** |
| Chưa đạt | `#991B1B` | **8,31:1** | **7,73:1** |
| Nền khối nhấn mạnh | `#FDF1E3` | — | `body` 16,04 · `accentText` 5,08 · `muted` 5,04 |
| Cam logo (vạch + viền) | `#E9A04F` | *chỉ đồ hoạ* | — |

**Cặp thấp nhất của cả tấm ảnh là 5,04:1** — vẫn dư ngưỡng AA 4,5:1.

**Reason:** Người dùng nói thẳng: *"hiện tại đang bị tối quá, sử dụng tone màu logo"*. Bảng tối của
Phase 6 ra đời **trước** DEC-046 (bảng màu logo) nên nó là mảnh **duy nhất** của sản phẩm còn nói
một thứ tiếng màu khác với phần còn lại.

**Ba quyết định trình bày đi kèm, đều có lý do đo được:**

1. **Sọc nền chẵn/lẻ thay đường kẻ ngang.** Ảnh gửi Zalo bị nén; một đường kẻ 1px ở 1,25:1 là thứ
   đầu tiên biến mất sau khi nén, một mảng nền rộng thì không.
2. **Cam logo chỉ làm vạch trang trí và nền khối nhấn mạnh**, không bao giờ làm chữ — chữ trắng trên
   cam đo được **2,19:1**, đúng điều DEC-046 cấm tuyệt đối.
3. **Kích thước chữ khác nhau giữa hai biến thể** (xem DEC-058). Bản đầu dùng chung một cỡ và **mắt
   bắt được lỗi mà không phép đo nào bắt được**: bản sáng chỉ có 4 con số nên nội dung kết thúc ở
   khoảng 1030/1920 — gần nửa tấm ảnh là khoảng trắng. Đã render PNG thật ra nhìn, sửa, rồi nhìn
   lại. Đây là lần thứ ba bài học DEC-053 phải học lại.

**Alternatives:**
*(a)* Giữ nền tối nhưng đổi sang xanh logo `#0B4A76` → `#1273B8` — **bị loại**: người dùng chọn
phương án nền trắng khi được hỏi.
*(b)* Đầu ảnh là mảng cam đặc — **bị loại**: cùng lý do, và nó ăn mất 1/6 chiều cao cho trang trí.

**Impact:** `features/report-share/daily-report-share-card.tsx` (viết lại), `app/globals.css` (ghi
chú đầu file), `docs/05 §4.5` và `§14`.

**Status:** APPROVED (design, theo yêu cầu trực tiếp của người dùng, 2026-08-11)

---

## DEC-058 — Mỗi ngày HAI tấm ảnh: bản CAM KẾT (sáng) và bản KẾT QUẢ (chiều) — nới BR-002

**Date:** 2026-08-11
**Decision:** Sales xuất ảnh **hai lần một ngày**. Thẻ ảnh có hai biến thể, do `status` **đã
persist** quyết định:

| | `MORNING` | `EVENING` |
|---|---|---|
| Điều kiện | `status = 'MORNING_SUBMITTED'` | `status = 'COMPLETED'` |
| Chữ trên đầu thẻ | `CAM KẾT ĐẦU NGÀY` | `KẾT QUẢ CUỐI NGÀY` |
| Bảng | **2 cột** — chỉ tiêu · cam kết | **4 cột** — thêm thực đạt · % hoàn thành |
| Khối "Số khách làm việc" | *(không có)* | có |
| Ghi chú cuối ngày | *(chưa tồn tại)* | có nếu Sales nhập |
| Nhãn nút | **"Lưu hình báo cáo đầu ngày"** | "Xuất ảnh báo cáo" |
| Tên file | `Bao_Cao_Ngay_<YYYY-MM-DD>.png` | `Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png` |

Nút buổi sáng đứng **đúng chỗ** nút "Sửa cam kết sáng" vừa bị DEC-055 gỡ.

**Reason:** Yêu cầu trực tiếp của người dùng: *"chỗ sửa cam kết sáng này đổi thành lưu hình báo cáo
đầu ngày, để sáng gửi 1 lần chiều gửi 1 lần"*, và xác nhận lại: *"miễn sáng và chiều đều có thể
xuất ảnh báo cáo là được"*. Đây là cách đội Sales thật sự dùng Zalo — báo cam kết đầu ca, báo kết
quả cuối ca.

**BR-002 được NỚI, không bị bỏ.** Nguyên văn cũ: *"Chỉ xuất ảnh sau khi báo cáo persist thành công
và `status = 'COMPLETED'`"*. Nay:

> Chỉ xuất ảnh từ một báo cáo **đã persist**; `status` quyết định **biến thể** ảnh.
> Điều kiện KHÔNG BAO GIỜ được suy ra từ trạng thái form phía client.

Phần cốt lõi — thứ BR-002 sinh ra để chặn — **giữ nguyên**: không có đường nào dựng ảnh từ dữ liệu
client gửi lên, và client **không chọn được biến thể**. Route handler đọc `status` từ database.
Hệ quả kỹ thuật: nhánh `403 NOT_COMPLETED` trong route ảnh và chuỗi `REPORT_MESSAGES.NOT_COMPLETED`
đã bị xoá vì không còn đường nào tới được.

**Hai điểm ghi lại để không mắc lại:**

1. **Tham số `variant` của `shareImageFileName()` là BẮT BUỘC, cố ý không có giá trị mặc định.** Hai
   tấm ảnh cùng ngày mà trùng tên file thì tấm chiều **ghi đè** tấm sáng trong thư mục Tải về của
   điện thoại — lỗi chỉ lộ ra sau khi đã gửi nhầm.
2. **Trường `canExportImage: boolean` của `TodayView` bị thay bằng `shareImageVariant`.** Một
   boolean không diễn tả nổi "xuất được, nhưng là tấm nào".

**Alternatives:**
*(a)* Một tấm ảnh duy nhất, buổi sáng để cột "Thực đạt" là `—` — **bị loại**: bảng 4 cột với nửa số
ô là dấu gạch trông như dữ liệu lỗi, không như một bản cam kết.
*(b)* Client gửi `?variant=` lên route — **bị loại**: mở đúng bề mặt mà BR-002 sinh ra để đóng.

**Impact:** `lib/reports/share-card.ts` (+ test) · `lib/reports/today-cta.ts` (+ test) ·
`lib/reports/messages.ts` · `features/report-share/{daily-report-share-card,share-image-button}.tsx` ·
`app/api/reports/[id]/share-image/route.tsx` · `app/(sales)/sales/today/page.tsx` ·
`app/(sales)/sales/reports/[id]/page.tsx` · `e2e/sales-flow.spec.ts` · `docs/01`, `docs/03`,
`docs/05`, `docs/07`.

**Status:** APPROVED (theo yêu cầu trực tiếp của người dùng, 2026-08-11)

---

## DEC-059 — `saveMorningReport` cũng tự `redirect()` — DEC-037 nay áp cho CẢ HAI luồng

**Date:** 2026-08-11
**Decision:** Server Action `saveMorningReport` **không còn trả `ok: true`**. Khi lưu thành công nó
tự `redirect('/sales/today?saved=morning')`. Kiểu trả về rút về đúng nhánh lỗi:

```ts
export type MorningReportState = Exclude<ActionResult<never>, { ok: true }> | null;
```

Ba thay đổi đi kèm:

| Thay đổi | Ở đâu |
|---|---|
| Bỏ `useEffect` bắt `state.ok` để `clearDraft()` + `router.replace()` | `morning-report-form.tsx` |
| `isBusy` rút về `isPending` *(không còn giai đoạn "đã xong, chờ điều hướng")* | `morning-report-form.tsx` |
| **`DiscardMorningDraft` — component MỚI**, không render gì, dọn draft trên `/sales/today` khi hôm nay đã có báo cáo | `features/report-morning/discard-morning-draft.tsx` |
| Bỏ `revalidatePath(MORNING_REPORT_PATH)` | `features/report-morning/actions.ts` |

**Reason:** **DEC-055 làm cách cũ vỡ, và bộ E2E bắt được ngay ở lượt chạy đầu** — 3/3 project đỏ
cùng một dòng: `expect(page.getByText('Đã lưu báo cáo đầu ngày')).toBeVisible()` không tìm thấy
banner.

Cơ chế đã được chính dự án ghi lại từ Phase 4 (ISSUE-014, DEC-037): sau mỗi Server Action, Next
render lại RSC của **route hiện tại**. Từ DEC-055, lần render lại đó của `/sales/today/morning`
thấy hôm nay **đã có** báo cáo nên chạy `redirect(SALES_TODAY_PATH)` — một điều hướng **phía
server, không mang theo `?saved=`**. Nó thắng trước `useEffect` của form, nên:

- banner xác nhận biến mất, và
- `clearDraft()` không bao giờ chạy ⇒ draft còn sót trong localStorage.

**Bỏ `revalidatePath` của chính route đó KHÔNG cứu được** — Next re-render route hiện tại dù có
revalidate hay không. Điều này đã được đo thật ở Phase 4 và ghi ngay trong chú thích của
`features/report-evening/actions.ts`; phiên này chỉ việc đọc lại thay vì thử lại.

**Điều đáng nói nhất:** DEC-037 (Phase 4) đã viết sẵn quy tắc rút ra —

> *"nếu route hiện tại có thể tự `redirect()` sau khi dữ liệu đổi, hãy để Server Action tự
> `redirect()` — đừng trông chờ `useEffect` của client được chạy nốt."*

DEC-055 vừa biến `/sales/today/morning` thành đúng loại route đó. Vậy nên đây **không phải một
quyết định mới**, mà là quy tắc cũ nay áp đủ cho cả hai luồng. Câu trong DEC-037 mô tả luồng sáng
như một **ngoại lệ** ("form đầu ngày nhận `ok: true` rồi tự `router.replace()`") **hết hiệu lực từ
đây** — không còn ngoại lệ nào.

**Hai thứ KHÔNG đổi:**

1. **DEC-034 vẫn nguyên vẹn** — câu xác nhận do **server** quyết định, client không suy ra. Nay
   server còn quyết định luôn cả việc điều hướng, tức là đi xa hơn theo cùng một hướng.
2. **Ba lớp chống trùng của FR-011** vẫn đủ ba: RSC guard → Server Action → `UNIQUE(sales_id, report_date)`.

**Alternatives:**
*(a)* Bỏ `revalidatePath(MORNING_REPORT_PATH)` và giữ nguyên `ok: true` — **bị loại**: đã có bằng
chứng đo được từ Phase 4 rằng nó không đủ.
*(b)* Cho `/sales/today/morning` render một trang "đã cam kết rồi" thay vì `redirect()` — **bị
loại**: nó dựng lại đúng màn hình mà DEC-055 vừa gỡ, chỉ khác cái tên.
*(c)* Dọn draft bằng `useEffect` trong form với `cleanup` — **bị loại**: cleanup của một component
bị unmount vì điều hướng server không có gì bảo đảm chạy trước khi trang mới mount.

**Impact:** `features/report-morning/actions.ts` · `features/report-morning/morning-report-form.tsx` ·
`features/report-morning/discard-morning-draft.tsx` (**MỚI**) · `app/(sales)/sales/today/page.tsx` ·
`docs/03 §4.2` · `docs/07 §3.5`.

**Status:** APPROVED (technical — bắt buộc để E2E xanh, 2026-08-11)

---

## DEC-060 — Nút xuất ảnh: share sheet CHỈ cho thiết bị cảm ứng; mọi nhánh phải để lại dấu vết

**Date:** 2026-08-11
**Decision:** `features/report-share/share-image-button.tsx` được viết lại theo **ba nguyên tắc**:

**(a) Share sheet chỉ dùng khi `pointer: coarse`.** Máy tính có chuột đi thẳng đường tải về.

**(b) Không nhánh nào được kết thúc trong im lặng.** Mỗi đường ra để lại một thứ nhìn thấy được:
share sheet mở ra, hoặc dòng "Đã tải ảnh về máy…", hoặc một điều hướng thật, hoặc câu lỗi.

**(c) Luôn có một lối lấy ảnh KHÔNG cần JavaScript** — link `<a>` "Mở ảnh trực tiếp" trỏ thẳng vào
route ảnh, luôn hiện dưới nút.

Bảng đường đi sau khi sửa:

| Ngữ cảnh | Đường đi |
|---|---|
| `pointer: coarse` (điện thoại) | `navigator.share({files})` → nếu hỏng (kể cả `NotAllowedError`) thì **`window.location.href = shareImagePath(id)`** |
| `pointer: fine` (máy tính) | `fetch` → blob → `<a download>` → dòng xác nhận |
| Mọi ngữ cảnh | link "Mở ảnh trực tiếp", không cần JS |
| Người dùng huỷ share sheet | im lặng — huỷ **không** phải lỗi |

**Reason:** Người dùng báo hai lỗi thật trên production (**ISSUE-027**):
*(1)* trên điện thoại bấm nút **không có gì xảy ra**; *(2)* trên máy tính hiện share sheet của
Windows, trong đó **không có Zalo**.

Gốc của vế (1) là một cái bẫy đáng ghi lại: bản cũ đặt đường dự phòng trong `catch` của
`anchor.click()` — nhưng **`click()` không bao giờ ném lỗi**. Khi trình duyệt lặng lẽ **bỏ qua**
thuộc tính `download` (iOS Safari với `blob:`, webview Zalo), lệnh vẫn "thành công" nên nhánh dự
phòng không chạy. Và ca này **không phát hiện được bằng feature detection**: `'download' in anchor`
vẫn trả `true` trên iOS Safari. Vì vậy trên thiết bị cảm ứng ta **không dùng `<a download>` nữa** mà
điều hướng thật — server đã đặt `Content-Disposition: attachment` nên trình duyệt buộc phải tải file
hoặc hiện bảng chọn của nó. Một điều hướng thật **không thể im lặng**.

Gốc của vế (2): `navigator.canShare({files})` trả `true` trên Chrome Windows. Điều kiện
`pointer: coarse` vẫn là **feature detection** — nó hỏi đúng câu cần hỏi ("máy này có phải cái người
dùng cầm trên tay không"), khác hẳn việc đọc `userAgent` mà DEC-011 đã cấm.

**Điều đáng giá nhất của quyết định này nằm ở bộ test, không nằm ở code.** Bộ E2E chỉ kiểm nút
`toBeVisible()` và gọi route bằng `page.request.get()`; **không bài nào bấm nút**, nên
`handleExport()` chưa từng chạy một lần trong CI. 121 bài xanh trong khi nhánh quan trọng nhất của
tính năng chưa được chạm tới.

> **Luật mới, áp cho mọi nút về sau:** `toBeVisible()` chỉ chứng minh nút **tồn tại**, không chứng
> minh nút **làm được việc**. Nút nào gọi Web API của trình duyệt (`navigator.share`, `download`,
> clipboard, camera, notification) **bắt buộc** phải có một bài E2E **bấm thật**.

**Hàng rào:** `e2e/share-image.spec.ts` (MỚI) — 4 bài × 3 project: bấm thật và bắt sự kiện
`download`; khoá "máy tính KHÔNG mở share sheet"; khoá "thiết bị cảm ứng gửi đúng file PNG > 1KB";
khoá sự tồn tại của link không-cần-JS.

**Alternatives:**
*(a)* Giữ `<a download>` cho cả điện thoại và chỉ thêm thông báo — **bị loại**: thông báo sẽ **nói
dối** ("đã tải") ở đúng ca file không hề được tải.
*(b)* Đọc `userAgent` để nhận diện iOS/webview — **bị loại**: DEC-011 đã cấm, và danh sách webview
thì không bao giờ đầy đủ.
*(c)* Bỏ hẳn Web Share, chỉ tải về — **bị loại**: mục tiêu thật của tính năng là **gửi Zalo bằng
một chạm**, và trên điện thoại share sheet làm được đúng việc đó.
*(d)* Hai nút riêng ("Lưu ảnh" và "Chia sẻ") — **bị loại**: luật `primary-action` chỉ cho một hành
động chính mỗi màn hình, và người dùng ngoài thị trường không nên phải chọn.

**Impact:** `features/report-share/share-image-button.tsx` (viết lại) · `e2e/share-image.spec.ts`
(MỚI) · `playwright.config.ts` (ISSUE-028) · `docs/07 §4.1` · `docs/08` · `docs/12` (ISSUE-027,
ISSUE-028).

**Status:** APPROVED (bug fix, do người dùng báo trên production, 2026-08-11)

---

## Trạng thái: không còn quyết định nào bị chặn

Ngày **2026-08-07**, người dùng đã trả lời **đủ 17/17 OPEN QUESTION**. Bốn quyết định trước đó ở trạng thái `PROPOSED` đã chuyển sang `APPROVED`:

| DEC | Trước | Sau | OQ đã trả lời | Nội dung chốt |
|---|---|---|---|---|
| DEC-025 | PROPOSED | **APPROVED** | OQ-11 | `target=0 & actual=0` → `100,0%`. `target=0 & actual>0` → **số vượt tuyệt đối** (`+3 xe`, `+3.000.000 ₫`), `percent = null`, loại khỏi mẫu số khi tổng hợp |
| DEC-026 | PROPOSED | **APPROVED** | OQ-04, OQ-05, OQ-12, OQ-13 | Khoá vĩnh viễn khi `COMPLETED`; Admin không sửa; chỉ nhập đúng ngày hôm nay; không xoá (kể cả soft delete) |
| DEC-029 | PROPOSED | **APPROVED** | OQ-01, OQ-02 | Giữ **cả hai**: cột số bắt buộc + cột text tuỳ chọn, cho cả target lẫn actual |
| DEC-030 | PROPOSED | **APPROVED** | OQ-08, OQ-09, OQ-10, OQ-15, OQ-16 | Không ngày nghỉ, không team/vùng, chỉ 2 role, không SKU/đại lý/đơn hàng, KPI do Sales tự cam kết |

**Hệ quả:** Phase 2 (migrations + RLS) **đã hết blocker**, có thể viết được ngay sau khi Phase 1 dựng xong nền.

Hai điểm cần theo dõi tiếp, **không chặn tiến độ** nhưng đã ghi nhận:
- **AF-12 (audit log)** — chưa cần vì không ai được sửa sau khi hoàn tất. Nếu sau này mở quyền sửa (OQ-04/OQ-05), **phải làm audit log trước**.

Danh sách câu hỏi và câu trả lời đầy đủ nằm ở `docs/01-business-analysis.md` mục OPEN QUESTIONS.

---

## DEC-061 — "Tải về" không phải "lưu vào thư viện": route ảnh có thêm chế độ XEM

**Date:** 2026-08-11
**Status:** APPROVED (người dùng báo lỗi trực tiếp — ISSUE-029)
**Bối cảnh:** ngay sau khi DEC-060 sửa xong ISSUE-027, người dùng báo tiếp: trên điện thoại, ảnh
"tải về xong tự động lưu ở đâu đó", không vào Thư viện ảnh, và họ **không tìm ra file**.

**Sự thật kỹ thuật phải nhớ trước khi đọc quyết định:**

> **Trang web không có bất kỳ API nào ghi vào Thư viện ảnh của Android hay app Ảnh của iOS.**
> Không có `navigator.saveToGallery`, và `Content-Disposition` dù đặt thế nào cũng chỉ điều khiển
> được *thư mục tải xuống*. Đây là giới hạn của hệ điều hành, không phải thiếu sót của sản phẩm.

Từ đó chỉ còn **hai** đường vào thư viện, **cả hai đều cần một thao tác tay của con người**:

| # | Đường | Cơ chế | Có trên |
|---|---|---|---|
| 1 | Bảng chia sẻ của hệ điều hành → "Lưu ảnh" | `navigator.share({ files })` | Android + iOS |
| 2 | **Nhấn giữ vào ảnh đang hiển thị** → "Lưu ảnh" / "Tải ảnh xuống" | ảnh phải được HIỆN | Android + iOS |

**Decision:**

1. `GET /api/reports/[id]/share-image` nhận thêm tham số **`?view=1`** → trả
   `Content-Disposition: **inline**` thay vì `attachment`. Mặc định **không đổi**: không có tham số
   thì vẫn là `attachment`.
   Tham số này **không** chạm quyền, **không** chọn dữ liệu, **không** chọn biến thể ảnh — mọi lớp
   kiểm tra chạy y hệt ở cả hai chế độ, nên không mở ra bề mặt tấn công mới.
2. Khi bảng chia sẻ không dùng được, nút **hiện thẳng tấm ảnh ra trong trang** bằng
   `<img src="…?view=1">`, kèm câu "Nhấn giữ vào ảnh bên dưới rồi chọn *Lưu ảnh*…". **Không** điều
   hướng, **không** sinh file lạc.
3. Link "lối thoát không cần JavaScript" (nguyên tắc (c) của DEC-060) trỏ vào `?view=1` — trước đây
   nó trỏ vào chế độ tải nên chỉ mở ra một tab trắng rồi tải thêm một file.
4. Ảnh xem trước dùng **URL http thật**, không dùng `blob:` của lượt `fetch`: thao tác "Lưu ảnh" khi
   nhấn giữ chạy ổn định với URL thật trên cả Chrome Android lẫn Safari iOS, còn với `blob:` thì tuỳ
   phiên bản.

**Phương án đã cân nhắc và loại:**

| Phương án | Vì sao loại |
|---|---|
| Đổi tên file / đổi thư mục tải về | Không giải quyết gì: vấn đề không phải tên file mà là **file không nằm trong thư viện**, và web không chọn được thư mục đích |
| Ghi thẳng vào thư viện | **Không tồn tại API nào.** Đây là điều kiện biên, không phải lựa chọn |
| Bỏ hẳn `attachment`, luôn trả `inline` | Máy tính không có "thư viện ảnh"; người dùng máy tính cần **file**, và DEC-060 vừa chốt điều đó |
| Chỉ thêm một câu hướng dẫn "vào thư mục Tải xuống mà tìm" | Đúng nhưng vô dụng: người dùng muốn ảnh **trong thư viện** để gửi lại, không muốn học đường đi của file |

**Hệ quả bắt buộc nhớ:**
- **Không** đặt giá trị mặc định `inline` cho route ảnh.
- **Không** đưa nhánh dự phòng của điện thoại về `window.location.href` — đó chính là ISSUE-029.
- Mọi câu chữ trong giao diện phải phân biệt rạch ròi **"đã tải về"** với **"đã lưu vào thư viện"**.

---

## DEC-062 — Giao diện điện thoại tách hai nút: "Gửi qua Zalo" và "Lưu vào thư viện ảnh"

**Date:** 2026-08-11
**Status:** APPROVED (người dùng yêu cầu trực tiếp: *"triển khai thêm nút gửi qua zalo ở giao diện
điện thoại"*, và *"áp dụng được cho cả android và ios nhé"*)

**Decision:** trên thiết bị cảm ứng, khối xuất ảnh có **hai** nút thay vì một:

| Nút | Biến thể | Hành vi |
|---|---|---|
| **Gửi cam kết qua Zalo** (sáng) / **Gửi kết quả qua Zalo** (chiều) | `accent` (cam logo) | `navigator.share({ files })` → **bảng chia sẻ của hệ điều hành**, nơi Zalo là một mục. Hỏng thì hiện ảnh ra kèm hướng dẫn 3 bước: lưu ảnh ⇢ mở Zalo ⇢ gửi |
| **Lưu vào thư viện ảnh** | `secondary` | Hiện `<img …?view=1>` ngay trong trang + câu "nhấn giữ để lưu". **Không chờ mạng**, không dựng blob |

Máy tính **giữ nguyên một nút tải file** ("Xuất ảnh báo cáo") — không có Zalo trong bảng chia sẻ của
Windows (DEC-060), và cũng không có "thư viện ảnh".

**Ba điểm kỹ thuật là phần cốt lõi của quyết định này, không phải chi tiết cài đặt:**

1. **Tách bằng CSS (`pointer-coarse:` của Tailwind v4), không bằng JavaScript.** Một hook đọc
   `matchMedia` chỉ biết kết quả *sau khi hydrate*, nên HTML của server luôn là bản máy tính và điện
   thoại sẽ thấy nhãn "Xuất ảnh báo cáo" nhấp nháy một nhịp. CSS đúng ngay từ khung hình đầu tiên.
   Vẫn là **feature detection** (kiểu con trỏ), không sniff `userAgent`, và `pointer: coarse` đúng
   trên **cả Android lẫn iOS**.
   ⚠ Hai class ẩn/hiện đặt lên **thẻ bọc**, không đặt lên `<Button>`: `cn()` của dự án cố ý không có
   `tailwind-merge`, nên `hidden` gặp `inline-flex` sẵn có trong class nền là một xung đột do thứ tự
   CSS quyết định.
2. **Nạp trước tấm ảnh trên thiết bị cảm ứng** (`useEffect` + `ref`, không `setState`). Đây là điều
   kiện sống còn của **iOS**: Safari chỉ cho gọi `navigator.share()` khi quyền hạn từ cú chạm còn
   hiệu lực, mà dựng ảnh 1080×1920 mất vài trăm ms tới vài giây thì quyền đó đã hết hạn —
   `NotAllowedError`, và nút "không làm gì cả" đúng như ISSUE-027. Nạp trước ⇒ lúc chạm chỉ còn một
   microtask. Máy tính **không** nạp trước: `<a download>` không đòi quyền hạn đó, và không đáng bắt
   mỗi lượt xem trang trả giá một lượt dựng ảnh.
3. **Không có deep link Zalo nào nhận file.** `zalo://`, `sharer.zalo.me`, `intent://` chỉ chia sẻ
   được **đường dẫn**, mà đường dẫn ảnh của BikeForce đòi đăng nhập nên người nhận chỉ thấy màn hình
   đăng nhập. Nhãn "Gửi qua Zalo" mô tả **ý định**; bảng chia sẻ là con đường duy nhất tồn tại. Giao
   diện **không được hứa hơn thế** trong bất kỳ chữ nào.

**Nhãn nút Zalo chia theo biến thể ảnh (DEC-058), nhãn nút thư viện thì không.** Người dùng phải
biết mình đang gửi *cam kết đầu ngày* hay *kết quả cuối ngày* — đó chính là thông tin mà DEC-058 cố
ý đặt vào nhãn cũ, và gộp thành một chữ "Gửi qua Zalo" là làm mất nó ở đúng màn hình mà cả hai tấm
đều xuất hiện được. Ngược lại, "cất ảnh vào máy" là **cùng một việc** với cả hai tấm nên nút thư
viện giữ một nhãn.

**Hệ quả:** nhãn nút nằm ở `lib/reports/share-card.ts` (`SEND_TO_ZALO_LABEL` — một `Record` theo
biến thể, `SAVE_TO_GALLERY_LABEL` — một chuỗi) — từ vựng nghiệp vụ, không để rải trong component
(AGENTS.md §9).

---

## DEC-063 — Admin sửa được hồ sơ của chính mình; Sales vẫn không

**Date:** 2026-08-11
**Status:** APPROVED (người dùng yêu cầu trực tiếp: *"tài khoản admin chỗ tài khoản, hồ sơ của bạn
có thể thay đổi được họ và tên, số điện thoại, mã nhân viên"*)

**Bối cảnh — một mâu thuẫn có thật trong sản phẩm:** `/admin/account` dùng chung `ProfileCard` chỉ
đọc với `/sales/account`, và kết thúc bằng câu *"Cần sửa thông tin hồ sơ? Hãy liên hệ Admin — chỉ
Admin mới đổi được các trường này."* Với Sales thì câu đó đúng. Với **Admin** thì nó bảo họ đi liên
hệ chính mình — và không có màn hình nào trong sản phẩm sửa được hồ sơ Admin, vì UC-18 lọc
`role = 'SALES'`. Kết quả: họ tên của Admin bị khoá vĩnh viễn ở giá trị lúc tạo tài khoản.

**Decision:**

1. `/admin/account` thay `ProfileCard` bằng **`OwnProfileForm`** — sửa được **ba** trường:
   `full_name`, `phone`, `employee_code`.
2. `/sales/account` **giữ nguyên `ProfileCard` chỉ đọc.** Hồ sơ Sales do Admin quản lý (UC-18,
   FR-031): mã nhân viên và họ tên đi thẳng vào ảnh báo cáo gửi khách.
3. **`email`, `role`, `is_active` không sửa được ở đây**, mỗi cái một lý do khác nhau: email là định
   danh đăng nhập và phải đồng bộ với `auth.users` (BR-025); `role` là đường tự nâng quyền kinh điển
   (BR-012); `is_active` là UC-19, một hành động riêng trên tài khoản **người khác** (BR-009).
   Email và vai trò vẫn **hiển thị** dạng `<dl>`, **không** phải `<input disabled>` — một ô nhập mờ
   đi đọc ra "tạm thời chưa sửa được", trong khi sự thật là không bao giờ.
4. **Không cần migration.** Policy `profiles_update_self` đã có từ Phase 2, và trigger
   `guard_profile_self_update()` đã chặn sẵn nhóm cột nhạy cảm.

**⚠ Điểm phải nhớ về nơi luật được ép:**

`profiles_update_self` cho **mọi vai** sửa dòng của chính mình — nó không phân biệt ADMIN với SALES.
Vì vậy luật nghiệp vụ *"Sales không tự sửa hồ sơ"* được ép ở **Server Action**
(`updateOwnProfileAction` kiểm `profile.role !== 'ADMIN'`), **không** ở RLS. Có một bài test trong
`tests/rls/profiles.rls.test.ts` khoá đúng sự thật này lại, để không ai bỏ dòng kiểm đó với lý do
"RLS lo rồi".

Hệ quả còn lại, **đã biết và chấp nhận**: một Sales gọi thẳng PostgREST bằng token của mình vẫn đổi
được `full_name` của chính họ. Đây là lệch luật nghiệp vụ, **không** phải leo thang quyền — nhóm cột
nguy hiểm vẫn bị trigger chặn. Muốn bịt nốt thì phải siết `profiles_update_self` xuống chỉ còn Admin
bằng một migration `0009` + đẩy lên cloud; việc đó **chưa làm** vì nằm ngoài phạm vi người dùng yêu
cầu, và siết RLS là thay đổi cần được quyết định riêng.

**Hệ quả kỹ thuật:** ba trường hồ sơ dọn sang `lib/validation/profile-fields.ts` để form UC-18 và
form DEC-063 dùng **chung một định nghĩa** — ràng buộc đến từ CHECK constraint của
`0001_init_enums_profiles.sql`, chép ra hai bản là mở đường cho hai bản trôi khỏi nhau.

---

## DEC-064 — Ảnh xem trước luôn hiện; mọi việc làm bằng NÚT, không bằng thao tác ẩn

**Date:** 2026-08-11
**Status:** APPROVED (người dùng yêu cầu trực tiếp, bác thẳng thiết kế của DEC-061)

**Nguyên văn hai câu quyết định:**

> *"nhưng tôi không thích cách phải giữ ảnh mới tải xuống hay chuyển ảnh đi được, vì nếu làm vậy
> những người 'mù công nghệ' sẽ không biết làm."*
>
> *"cách hiển thị ảnh trước khi gửi cho người dùng coi trước tôi rất thích nhưng tôi cần nút tải ảnh
> (bấm vào là tải được ảnh) và nút gửi ảnh zalo bấm vào là cho mình chọn nơi chuyển (có thể chuyển
> mes zalo tele máy của người dùng cho chuyển đến đâu)."*

**Vì sao DEC-061 sai ở chỗ này, dù kỹ thuật thì đúng:** DEC-061 xác định đúng rằng trang web không
ghi được vào Thư viện ảnh, và kết luận rằng lối duy nhất còn lại là **nhấn giữ vào ảnh**. Kết luận
đó đúng về mặt kỹ thuật nhưng sai về mặt sản phẩm: nó biến một giới hạn của nền tảng thành **một
bước bắt buộc trong hướng dẫn sử dụng**, và người dùng của BikeForce là đội Sales ngoài thị trường,
không phải người quen mò máy. Một thao tác ẩn mà phải dạy thì coi như tính năng chưa chạy.

**Decision:**

| | Trước (DEC-061/062) | Sau (DEC-064) |
|---|---|---|
| Ảnh xem trước | Hiện **sau khi bấm** một nút | **Luôn hiện**, ngay khi mở trang |
| Nút 1 (điện thoại) | "Gửi cam kết/kết quả qua Zalo" → bảng chia sẻ | *(giữ nguyên)* |
| Nút 2 (điện thoại) | "Lưu vào thư viện ảnh" → hiện ảnh + bảo nhấn giữ | **"Tải ảnh về máy" → tải THẬT bằng một cú bấm** |
| Nút máy tính | "Xuất ảnh báo cáo" / "Lưu hình báo cáo đầu ngày" | **"Tải ảnh về máy"** — cùng nhãn với điện thoại |
| Chữ hướng dẫn | "nhấn giữ vào ảnh rồi chọn Lưu ảnh" | **Không còn câu nào dạy thao tác ẩn** |

**Ba hệ quả đáng ghi:**

1. **`<a download>` với `blob:` chạy thật trên cả Chrome Android lẫn Safari iOS 13+.** Không cần
   nhấn giữ. Cái nó **không** làm được vẫn là ghi vào Thư viện ảnh — file vào thư mục Tải xuống, và
   dòng xác nhận nói đúng chỗ đó thay vì để người dùng đi tìm (bài học ISSUE-029 giữ nguyên).
   Muốn ảnh nằm trong Thư viện thì đi đường nút Zalo → "Lưu ảnh" **trong bảng chia sẻ** — đó là một
   mục bấm được của hệ điều hành, không phải một cử chỉ ẩn.
2. **Nhãn nút quay về mô tả HÀNH ĐỘNG.** DEC-058 từng bắt nhãn gánh việc "cho biết đang cầm tấm
   nào" ("Lưu hình báo cáo đầu ngày" / "Xuất ảnh báo cáo"). Nay **tấm ảnh tự nói điều đó** vì nó
   luôn nằm ngay trên nút. Nhãn nút Zalo vẫn giữ biến thể vì nó mô tả *gửi cái gì*; nhãn nút tải là
   một chuỗi duy nhất vì tải là cùng một việc.
3. **Cái giá đã cân nhắc: hai lượt dựng ảnh mỗi lượt xem trang** — một cho thẻ `<img>` (URL `?view=1`)
   và một cho blob nạp trước của nút Zalo. Cố ý không gộp: dùng `blob:` cho `<img>` thì khối ảnh chỉ
   xuất hiện sau khi `fetch` xong, tức nhảy vào giữa trang; còn bỏ nạp trước thì iOS Safari lại từ
   chối `navigator.share()` (DEC-062). Với quy mô một đội Sales vài người, hai lượt dựng mỗi lượt
   xem là chấp nhận được; nếu sau này thành vấn đề thì phải là một DEC mới, đừng lặng lẽ bỏ một vế.

**ISSUE-003 — trình duyệt TRONG Zalo, xử lý trong cùng quyết định này.** Người dùng báo: *"các trình
duyệt khác thì bình thường nhưng nếu mở link ngay trong zalo sẽ không thể tải ảnh hay chuyển ảnh qua
zalo"*. Đúng, và **không có API web nào sửa được**: trình duyệt trong Zalo là một WebView nhúng, app
chủ quyết định nó được làm gì, và nó cắt cùng lúc cả ba thứ ta dựa vào —

| Cơ chế | Vì sao chết trong WebView |
|---|---|
| `navigator.share()` | WKWebView (iOS) không phơi Web Share; Android WebView cũng vậy trừ khi app chủ bật |
| Tải file (`attachment`, `<a download>`) | Android WebView **bỏ qua hoàn toàn** nếu app chủ không cài `DownloadListener` |
| Nhấn giữ ảnh → "Lưu ảnh" | Menu ngữ cảnh là của app chủ; nhiều in-app browser tắt hẳn |

Cách xử lý là mở **hai đường vòng có thật**, hiện ra đúng lúc và chỉ khi cần:

1. **"Sao chép ảnh để dán vào Zalo"** — `navigator.clipboard.write()` với `ClipboardItem` kiểu
   `image/png`. Người dùng dán thẳng vào khung chat. Đường này **giữ họ ở trong Zalo**, nên nó đứng
   trước. Nút chỉ render khi trình duyệt thật sự có `ClipboardItem` (kiểm ngay tại chỗ render — khối
   này không tồn tại trong HTML của server nên không lệch hydrate).
2. **"Mở trong trình duyệt" / "Mở trong Safari"** — hướng dẫn bấm `⋮` hoặc `•••`. Chắc chắn chạy,
   đúng như người dùng đã xác nhận ("các trình duyệt khác thì bình thường").

**Phát hiện webview bằng CAPABILITY, không bằng `userAgent`:** điều kiện là `typeof navigator.share
!== 'function'` trên một máy cảm ứng. Chrome Android và Safari iOS đều **có** `navigator.share`;
thiếu nó gần như chắc chắn là in-app browser. Sniff UA sẽ hỏng theo hai chiều — Zalo đổi UA là ta
mù, còn Facebook / Instagram / TikTok cũng khoá y hệt mà ta không nhận ra.

⚠ **Không thể phát hiện "tải file có chạy không".** `anchor.click()` **không bao giờ** ném lỗi kể cả
khi webview bỏ qua thuộc tính `download` (bài học DEC-060). Vì vậy sau khi bấm tải trong một webview
bị khoá, khối đường vòng **mở sẵn** kèm câu "nếu không thấy ảnh tải về…" thay vì đoán bừa hoặc im
lặng.

**Hệ quả bắt buộc nhớ:**
- **Không** thêm lại bất kỳ câu nào dạy người dùng "nhấn giữ vào ảnh". Nhấn giữ vẫn chạy trên trình
  duyệt thật, nhưng đó là thứ có sẵn của trình duyệt, **không phải một bước trong hướng dẫn**.
- **Không** gỡ ảnh xem trước xuống sau một cú bấm nào đó. Nó luôn hiện — người dùng yêu cầu thẳng.
- **Không** đổi nút tải ảnh thành nút "lưu vào thư viện": nhãn đó **hứa sai**, web không làm được.

---

## DEC-065 — Ba lớp phản hồi loading thống nhất cho điều hướng, route và thao tác

**Date:** 2026-08-11
**Status:** APPROVED (người dùng yêu cầu trực tiếp: mọi thao tác có thời gian chờ phải cho biết trang
không bị đứng, thiết kế hiện đại và cùng style/tone với hệ thống hiện tại)

**Decision:** BikeForce dùng đúng ba lớp phản hồi, mỗi lớp trả lời một quãng chờ khác nhau:

1. **Ngay tại điểm vừa chạm:** link điều hướng đổi icon thành spinner bằng `useLinkStatus()`; áp cho
   bottom nav/sidebar, CTA, quay lại, đổi tháng, phân trang và link mở chi tiết. Đây là tín hiệu
   dưới 100ms, trước khi trang đích bắt đầu render.
2. **Trong lúc route lấy dữ liệu:** `loading.tsx` của hai route group dùng chung `RouteLoading` —
   status card + skeleton giữ trước hình học của heading, KPI và danh sách. Không overlay che toàn
   trang, không màn hình trắng, không làm mất header/navigation hiện tại.
3. **Trong lúc thao tác:** `Button` nhận `loading` + `loadingText`, tự `disabled`, đặt
   `aria-busy`, thay icon bằng spinner và công bố nhãn qua `role="status"`. Áp cho đăng nhập/đăng
   xuất, hai form báo cáo, hồ sơ, mật khẩu, tạo/bật-tắt Sales, xuất ảnh, retry và form lọc.

**Reason:** `loading.tsx` chỉ xuất hiện sau khi Next bắt đầu điều hướng; trên mạng chậm vẫn có một
quãng im lặng sau cú chạm. Ngược lại, chỉ gắn spinner vào link không giữ được bố cục khi dữ liệu
đang stream. Một primitive nút chung còn ngăn các feature tự viết nhiều phiên bản `isPending` lệch
icon, nhãn và ngữ nghĩa trợ năng.

**Style và motion:** giữ nguyên toàn bộ bảng màu DEC-046 và lớp Soft UI DEC-053. Spinner dùng xanh
semantic hiện có; skeleton dùng shimmer hiện có; animation chỉ là `rotate`/`transform`, vô hạn chỉ
trong trạng thái loading. `prefers-reduced-motion` toàn cục rút chuyển động về `0.01ms`. Không thêm
dependency, không GSAP, không progress giả theo phần trăm và không overlay có `z-index` tuỳ tiện.

**Hai chi tiết kỹ thuật đã chốt:**

- Form lọc báo cáo dùng `next/form` với `action` dạng chuỗi: vẫn là GET, URL vẫn bookmark/chia sẻ
  được và progressive enhancement vẫn còn, nhưng `useFormStatus()` nay nhận được pending thật.
- Khối xuất ảnh dùng `BusyAction = 'share' | 'download' | 'copy' | null` thay boolean chung, để chỉ
  đúng nút vừa bấm có spinner/nhãn tương ứng; các nút còn lại chỉ bị khoá, không nói sai hành động.

**Alternatives rejected:** overlay toàn màn hình (che ngữ cảnh và bottom nav); progress bar giả
không biết phần trăm thật; chỉ dùng spinner cho mọi trang (gây CLS); chỉ dùng skeleton (không phản
hồi ngay tại cú chạm); thư viện animation mới (trái DEC-015 và không tạo thêm giá trị).

**Impact:** không đổi business rule, schema, RLS, service hay Server Action. Thêm primitive UI,
hai bài unit render server và E2E giữ request bằng cổng xác định để nhìn thấy pending thật.

**Verification:** commit tính năng `668835d`; build/typecheck/lint exit 0; Vitest **786/786**; E2E
loading **6/6** và full regression **159 passed / 12 skipped / 0 failed**; nhìn trực tiếp route skeleton
ở 375px + 1440px. Commit đã push `origin/main` ngày 2026-08-11.

---

## DEC-066 — Danh sách báo cáo Admin ưu tiên tháng hiện tại và điều hướng trực tiếp

**Date:** 2026-08-11

**Decision:** `/admin/reports` tiếp tục phân trang server-side 20 dòng, lọc hoàn toàn trong PostgreSQL và
sắp xếp ổn định `report_date DESC, id DESC`. URL không có bộ lọc thời gian được hiểu là **tháng hiện tại
theo giờ Việt Nam**; `period=all` là lựa chọn tường minh để xem toàn bộ lịch sử. Thứ tự ưu tiên là một ngày
→ khoảng ngày → tháng → tất cả thời gian → tháng hiện tại.

Thanh lọc dùng progressive disclosure: tìm tên Sales và điều hướng tháng luôn hiện; nhân viên, trạng thái,
một ngày, khoảng ngày và tất cả thời gian nằm trong vùng “Bộ lọc nâng cao” đóng mặc định. Chip tóm tắt luôn
cho biết điều kiện đang áp dụng và cho phép bỏ riêng từng điều kiện. Phân trang desktop có đầu/trước/cụm số
trang/sau/cuối; mobile giữ trước/sau và ô “Đi tới trang”. Mọi liên kết giữ nguyên bộ lọc, còn thay đổi bộ lọc
luôn quay về trang 1.

**Reason:** dữ liệu có thể tăng tới hàng trăm nghìn báo cáo, nhưng nhu cầu điều tra luôn bắt đầu từ khoảng
thời gian gần hoặc một điều kiện cụ thể. Chỉ render 20 dòng mỗi trang nên infinite scroll và virtualization
không đem lại lợi ích thực tế; chúng còn làm mất khả năng bookmark, quay lại đúng trang và nhảy thẳng tới
lịch sử xa.

**Alternatives:** giữ mặc định tất cả thời gian bị loại vì đẩy Admin vào một lịch sử quá rộng; infinite scroll
bị loại vì điều hướng tuần tự; virtualization bị loại vì DOM tối đa chỉ 20 dòng; cursor/keyset pagination được
hoãn vì sản phẩm cần tổng số trang và nhảy trang trực tiếp, trong khi `EXPLAIN ANALYZE` trên 100.002 dòng mô
phỏng đã xác nhận truy vấn hiện tại dùng index và không có full sort.

**Impact:** không đổi schema, RLS, trần CSV 5.000 hay Server Component/GET query string. Thay đổi nằm ở helper
lọc/phân trang thuần, UI `/admin/reports`, integration/E2E liên quan và tài liệu UI/data flow/testing.

**Status:** APPROVED (người dùng yêu cầu trực tiếp ngày 2026-08-11)

**Verification:** build/typecheck/lint exit 0; full Vitest **802/802**; integration + RLS liên quan
**38/38** với fixture 100.002 báo cáo; E2E Admin **36/36** trên ba project; kiểm trực quan 375×812 và
1440×900 không thấy tràn ngang.

---

## DEC-067 — Tên file ảnh Zalo ngắn, không chứa họ tên Sales

**Date:** 2026-08-12

**Decision:** FR-019 đổi khuôn tên file PNG của ảnh báo cáo từ dạng chứa thương hiệu + họ tên Sales sang hai tên ngắn theo biến thể:
`Bao_Cao_Ngay_<YYYY-MM-DD>.png` cho bản cam kết đầu ngày và `Bao_Cao_Cuoi_Ngay_<YYYY-MM-DD>.png` cho bản kết quả cuối ngày. Route ảnh, `new File(...)` của Web Share API, `download` fallback và `alt` ảnh xem trước đều dùng chung `shareImageFileName()`.

**Reason:** Zalo tự hiển thị `File.name` dưới ảnh khi nhận file qua bảng chia sẻ của hệ điều hành. Trang web không có API đáng tin cậy để bắt Zalo ẩn dòng này, nên cách kiểm soát được là đặt tên file ngắn, dễ hiểu và không chứa họ tên Sales. Bỏ họ tên cũng giảm rò rỉ thông tin cá nhân trong giao diện chat, trong khi ngày và biến thể vẫn đủ để phân biệt hai ảnh cùng ngày.

**Alternatives:** bỏ hoàn toàn tên file bị loại vì Web Share API luôn cần một `File.name`; giữ `BikeForce_<variant>_<Ho-Ten>_<date>.png` bị loại vì quá dài và hiện xấu trong Zalo; dùng tên có dấu tiếng Việt bị loại vì `Content-Disposition` và một số thiết bị Android dễ mã hoá/hiển thị không ổn định.

**Impact:** không đổi nội dung ảnh, RLS, route, storage hay quyền truy cập. Chỉ đổi tên file ở helper `lib/reports/share-card.ts`, test unit/E2E và các tài liệu mô tả FR-019.

**Status:** APPROVED (người dùng yêu cầu trực tiếp ngày 2026-08-12)

**Verification:** unit helper `shareImageFileName()` và E2E share/download được cập nhật để khóa mẫu tên mới. Kiểm tra thực tế trong Zalo thật vẫn thuộc ISSUE-003 vì Playwright không điều khiển được app Zalo.

---

## DEC-068 — Thẻ ảnh 9:16 bỏ khối "Số khách làm việc", thêm cụm lũy kế tháng

**Date:** 2026-08-14

**Decision:** Thẻ ảnh chia sẻ đổi hai việc cùng lúc, ở **cả hai** biến thể `MORNING` và `EVENING`:

1. **Gỡ khối "Số khách làm việc"** (khối nền cam nhạt của DEC-056) khỏi bản cuối ngày.
2. **Thêm cụm lũy kế tháng** vào đúng vị trí đó — ngay dưới dòng "Khách hàng" của bảng bốn chỉ tiêu —
   gồm ba con số của **chính Sales đang xuất ảnh**, trong **tháng của báo cáo đang xuất**:

   | Dòng | Nguồn | Ghi chú |
   |---|---|---|
   | Doanh số tháng | tổng `actual_sales_amount` | tiền THỰC ĐẠT, hiển thị số đầy đủ |
   | Doanh thu tháng | tổng `actual_revenue` | tiền THỰC ĐẠT, hiển thị số đầy đủ |
   | Ngày đạt KPI | đếm ngày đạt **cả 4** chỉ tiêu ≥ 100% (BR-024) | KHÔNG phải số ngày đã báo cáo |

**Mốc cộng — người dùng chốt trực tiếp:** từ **ngày 01 của tháng chứa báo cáo** đến:
- **ngày của báo cáo** với bản `EVENING` ("chiều ngày 21 tháng 9 thì lấy từ ngày 1 đến 21, bao gồm cả
  thực đạt của 21");
- **hết ngày hôm trước** với bản `MORNING` ("sáng ngày 21 thì chỉ cộng đến thực đạt của 20 vì ngày 21
  chưa có thực đạt").

Mốc này KHÔNG đọc đồng hồ: xuất lại ảnh của một ngày cũ phải ra đúng con số của ngày đó.

**Reason:** cấp trên của người dùng cần thấy thành tích **cả tháng** ngay trên tấm ảnh gửi Zalo, không
chỉ kết quả một ngày. Khối "Số khách làm việc" nhường chỗ vì nó là tỉ lệ của riêng ngày hôm đó và
không nằm trong ba con số được yêu cầu.

**Alternatives:**
- *Đếm bằng `sum()`/hàm SQL:* bị loại. "Ngày đạt KPI" là BR-024 áp lên bốn kết quả
  `calculateAchievement()`, và BR-011 cấm persist `%`; làm bằng SQL nghĩa là chép công thức KPI (kèm cả
  hai nhánh `target = 0` của BR-015) sang Postgres — đúng thứ NFR-012 và AGENTS.md §9 cấm. Trần 31 dòng
  do `uq_daily_reports_sales_date` khiến chi phí cộng ở tầng ứng dụng bằng không.
- *Hiển thị số tiền dạng rút gọn (`330tr`) như trong bảng:* bị loại. Đây là con số cấp trên đọc kỹ nhất;
  cụm chỉ có hai cột trên bề rộng 968px nên không có sức ép chỗ.
- *Giữ cả khối "Số khách làm việc" lẫn cụm mới:* bị loại — người dùng yêu cầu bỏ, và giữ cả hai thì thẻ
  tràn quá 1920px.
- *Đếm "số ngày đã đặt KPI" (số báo cáo trong tháng):* đã hỏi và bị người dùng bác; con số cần là **số
  ngày ĐẠT**.

**Impact:**
- **Không** đổi schema, migration, RLS policy hay quyền. Không thêm dependency.
- `services/reports.ts` thêm `listMonthToDateMetrics()` và thêm `sales_id` vào `SHARE_REPORT_COLUMNS`.
- `lib/reports/month-summary.ts` (mới) giữ phép cộng/đếm thuần; `lib/date.ts` thêm
  `formatVietnamShortDate()`, `shiftVietnamDate()`, `getVietnamMonthToDateRange()`.
- `lib/kpi.ts` giữ nguyên `calculateCustomerWorkRate()` cùng test của nó, nhưng **không tầng trình bày
  nào còn gọi tới** — không xoá, vì lịch sử quyết định là tài sản dự án.
- Route ảnh chạy **thêm một truy vấn** đọc tối đa 31 dòng × 8 cột, qua cùng client chịu RLS.
- Kéo theo **ISSUE-032** (chồng chữ khi nội dung vượt 1920px) và các mốc layout ở `docs/05 §14`.

**Status:** APPROVED (người dùng yêu cầu trực tiếp ngày 2026-08-14, trả lời đủ ba câu hỏi nghiệp vụ)

**Verification:** 641 unit test xanh, trong đó bộ mới `lib/reports/month-summary.test.ts` khoá BR-024 và
cả hai nhánh BR-015; `lib/reports/share-card.test.ts` khoá ba dòng, tiêu đề, dòng mốc và ca khoảng rỗng;
`lib/date.test.ts` khoá lùi ngày qua tháng/năm nhuận; `tests/rls/share-image.rls.test.ts` chứng minh
`listMonthToDateMetrics()` bị RLS chặn khi Sales truyền `sales_id` của người khác. Đã **render bốn tấm
PNG thật và nhìn tận mắt** (thường + xấu nhất, cho cả hai biến thể).

---

## DEC-069 — Thanh tiến độ dưới ô "Hoàn thành", có ngọn lửa khi vượt chỉ tiêu

**Date:** 2026-08-15

**Decision:** Mỗi dòng chỉ tiêu của thẻ ảnh bản **CHIỀU** có thêm một **thanh tiến độ nhỏ** ngay dưới
nhãn trạng thái, dạng **bullet chart thu gọn**:

| Thành phần | Quy cách |
|---|---|
| Pill | 200 × 14px, bo tròn hoàn toàn, viền 2px **màu theo `status`** |
| Phần đã đạt | tô đặc cùng màu `status`, dài `fill × 196px` |
| Ngọn lửa | SVG 22 × 28px, hai lớp `#E9A04F` / `#C2410C`, ở ô dành sẵn 30px bên phải |
| `PENDING` | **không vẽ gì** — pill rỗng dưới chữ `'—'` chỉ thêm nhiễu |

**Ngưỡng cháy — người dùng chốt trực tiếp:** ngọn lửa chỉ xuất hiện khi **`percent > 100` nghiêm ngặt**.
*"vượt chỉ tiêu là lớn 100% mới được, = 100% thì không được nhé"*. Ca BR-015 nhánh 2 (`target = 0 &&
actual > 0`, `percent = null` nhưng có `surplus`) **cũng cháy** — làm được trong khi không đặt mục tiêu
thì đúng là vượt kế hoạch.

**Reason:** sếp của người dùng muốn đọc lướt được mức hoàn thành mà không phải đọc từng con số, và muốn
thấy ngay ai vượt chỉ tiêu. Con số `%` một mình không cho cảm giác "còn bao xa tới đích".

**Alternatives:**
- *Gauge / dial:* bị loại — bốn KPI xếp dọc trong cột rộng 320px thì gauge quá lớn; khuyến nghị của
  `ui-ux-pro-max` cho ca "nhiều KPI, chỗ hẹp" là **bullet chart**.
- *Emoji 🔥:* bị loại vì hai lý do độc lập — `docs/05` cấm emoji làm icon, và font Inter nhúng trong
  `public/fonts/` **không có glyph emoji** nên Satori sẽ vẽ ô vuông rỗng lên tấm ảnh gửi khách.
- *Đổi màu thanh sang đỏ/cam khi vượt:* bị loại. Xanh `#166534` = đạt là quy ước dùng khắp thẻ và web;
  đổi sang đỏ ngay cạnh chữ xanh là đảo ngược tín hiệu trong cùng một ô. Thanh **vẫn xanh và đầy**,
  ngọn lửa là lớp phủ thêm.
- *Thanh dài theo `%` thật (250% → tràn khung):* bị loại — BR-004 cấm clamp **con số**, không cấm clamp
  **chiều dài hình vẽ**. Phần vượt được kể bằng ngọn lửa.
- *Lửa đẩy thanh (không có ô dành sẵn):* đã thử và **bị loại sau khi nhìn ảnh** — dòng cháy có thanh
  lệch 28px so với ba dòng còn lại. Nay ô lửa 30px **luôn chiếm chỗ**, kể cả khi không cháy.

**Impact:**
- Không đổi schema, RLS, truy vấn hay quyền. Không thêm dependency.
- `lib/reports/share-card.ts` thêm `ShareCardProgress` + `buildProgress()`; `ShareCardMetricRow` có
  thêm trường `progress`.
- `ROW_METRICS.EVENING.paddingY` hạ **30 → 20** để bù đúng 24px chiều cao thanh mỗi dòng — nếu không thì
  tái diễn ISSUE-032 (chồng chữ).
- Bản **SÁNG** không đổi gì: nó không có cột "Hoàn thành".
- Thanh **không mang thông tin duy nhất** — `%` và nhãn chữ vẫn ở nguyên trên nó, giữ luật
  `color-not-only` của `docs/05 §4.4`.

**Status:** APPROVED (người dùng yêu cầu trực tiếp ngày 2026-08-15, chốt ngưỡng cháy trong cùng phiên)

**Verification:** 10 unit test mới khoá `buildProgress()` — clamp `[0,1]`, ngưỡng `> 100` nghiêm ngặt,
`99,99%` hiển thị `100,0%` mà **không** cháy, cả hai nhánh BR-015, và lưới quét mọi tổ hợp target/actual
khó. Vitest **851/851**. Đã **render PNG thật và nhìn tận mắt**: bốn trạng thái thanh trong cùng một tấm
(250% cháy · đúng 100% không cháy · 85% · 30%), tấm ca xấu nhất, và một tấm phóng to ngọn lửa 220×280 để
kiểm hình dạng path.

### DEC-069 — BỔ SUNG cùng ngày: dải lửa bọc thanh, và ngân sách ghi chú ĐỘNG

Người dùng xem bản đầu (một ngọn lửa nhỏ ở mút phải), đưa ảnh mẫu và nói rõ ý muốn: lửa phải **cháy bọc
cả thanh**, *"nhưng đừng để lửa che chữ"*. Hai thay đổi kéo theo:

**1. Dải lửa.** Ghép **13 lưỡi lửa** cao thấp so le (20→34px), mỗi lưỡi là một `<svg><path>` hai lớp
(viền `#C2410C`/`#E9A04F`, lõi `#FCD34D`), xếp bằng flexbox dọc theo đúng 200px bề ngang thanh. Lửa nằm
**trước pill trong DOM** nên thanh vẽ đè lên chân lửa — dải trông như đang liếm lên từ dưới thanh. Khối
thanh cao `34 + 14 = 48px` ở **mọi** dòng kể cả không cháy, nên bốn thanh vẫn thẳng hàng và lửa không
bao giờ chạm nhãn chữ.

*Hai giới hạn của Satori đã va phải:* nó **không** hỗ trợ `transform` trên phần tử SVG đáng tin (nên
không nhân bản được một ngọn bằng `<g transform>`, phải ghép bằng flexbox), và **không** có
`filter: blur()` (nên **quầng sáng mờ** quanh lửa như ảnh mẫu là thứ không thể dựng — đã nói rõ với
người dùng). Lượt đầu dùng path icon lửa "mập" cho cả dải và kết quả nhìn ra **răng cưa** chứ không ra
lửa; path nay mảnh gấp đôi (tỉ lệ 12/24 thay vì 22/28).

**2. Ngân sách ghi chú động — `shareNoteBudget()`.** Dải lửa ăn thêm ~56px mỗi dòng, và ở ca xấu nhất
khối ghi chú bị **chém ngang giữa dòng chữ**. Đã hạ hằng số `MAX_SHARE_NOTE_CHARS` hai lần (232 → 174 →
130) mà vẫn chém — vì thứ thiếu là **chỗ**, và chỗ thì phụ thuộc dữ liệu: tên Sales 2 dòng ăn ~77px,
tuyến 2 dòng ăn ~48px.

Nay ngân sách tính từ chính dữ liệu: mỗi dòng phát sinh ở phần đầu thẻ trừ đi một dòng ghi chú; hết
ngân sách thì **bỏ hẳn khối ghi chú**. Ghi chú là thông tin ít quan trọng nhất trên thẻ, và không có nó
vẫn tốt hơn hẳn một khối bị chém ngang trông như ảnh lỗi. Tuyến thì **giữ nguyên** — nó là thông tin của
chuyến đi, không phải phần phụ.

**Verification bổ sung:** 7 unit test mới cho `shareNoteBudget()` (đủ 4 tổ hợp dài/ngắn của tên × tuyến,
ca không có tuyến, ca ngân sách 0 và ràng buộc không bao giờ âm). Vitest **858/858**. Đã render và nhìn
lại **ba** tấm: bốn dòng cùng cháy, ca hỗn hợp (chỉ một dòng cháy — kiểm thẳng hàng), và ca xấu nhất
(ghi chú tự ẩn, footer nguyên vẹn).

### DEC-069 — BẢN CUỐI: dải lửa là một ẢNH PNG do người dùng cung cấp

Người dùng xem bản ghép 13 lưỡi lửa SVG và nói thẳng **"xấu quá"**, rồi tự gửi một ảnh lửa để dùng thay.

**Vì sao hình vẽ tay không thể đẹp bằng:** Satori **không có `filter: blur()`**, nên mọi thứ nó vẽ đều
là mảng màu sắc nét — không quầng sáng, không chuyển sắc mềm, tức thiếu đúng hai thứ làm nên hình ảnh
lửa. Một tấm PNG mang sẵn cả hai trong pixel của nó. Đây là ranh giới nên nhớ: **hiệu ứng quang học thì
dùng ảnh, hình khối và số liệu thì vẽ.**

**Xử lý ảnh nguồn (2528×1686):**

| Bước | Cách làm |
|---|---|
| Tách nền | Ảnh **không** thực sự trong suốt — hoa văn bàn cờ là pixel xám thật (alpha toàn 255). Tách bằng hiệu **`R − B`**: nền xám luôn có `R = B` nên hiệu triệt tiêu hoàn toàn hoa văn, còn lửa thì `R ≫ B`. `α = clamp((R−B)/170, 0, 1)` |
| Khử vệt bàn cờ ở quầng | Nền gốc lệch ±2 mức do nén ⇒ quầng còn vệt rất mờ. Làm mượt Gaussian bán kính 26 **chỉ ở vùng quầng** (`α < 0,9`); lõi lửa giữ nguyên nên mép không nhoè |
| Bỏ thanh xanh | Mask `G > R+18 && G > B+18`. Thanh thật phải đổi chiều dài theo `%` và đổi màu theo `status` nên không thể là ảnh tĩnh |
| Cắt | `(396, 560) → (2108, 1014)` — ngang bằng đúng mép thanh trong ảnh gốc; dọc dừng ở **giữa** thanh để chân lửa chìm vào thanh thật |
| Xuất | `public/images/flame-strip.png`, **400×106** (2× cỡ hiển thị 200×53), 47 KB |

**Nhúng:** Route Handler đọc file bằng `fs`, mã hoá **data URI**, truyền xuống component qua prop
`flameSrc` — Satori không tải ảnh qua mạng lúc render, cùng lý do với font ở ISSUE-002. Đã thêm
`./public/images/**` vào `outputFileTracingIncludes`; thiếu dòng đó thì build vẫn xanh mà hàm trên
Vercel ném `ENOENT`. `flameSrc = null` (không đọc được file) ⇒ **vẫn vẽ thanh**, chỉ mất lửa.

`FLAME_STRIP_HEIGHT` từ 34 lên **53px**, vẫn chừa sẵn ở mọi dòng nên bốn thanh thẳng hàng và lửa không
chạm nhãn chữ. Ảnh gốc đã được dời khỏi repo (6,7 MB) — thông số cắt ở trên đủ để tái lập.

**Verification:** typecheck/lint/build exit 0; Vitest **858/858**; đã render và **nhìn tận mắt** hai tấm
(một dòng cháy — kiểm thẳng hàng; bốn dòng cùng cháy), cộng một tấm ghép riêng dải lửa trên nền trắng để
soi vết bàn cờ trước khi nhúng.

### DEC-069 — ẢNH LỬA bản 2: bỏ quầng hào quang, giữ trọn đỉnh lửa

Người dùng xuất ảnh thật rồi báo hai lỗi của bản ảnh đầu, và **tự gửi ảnh nguồn mới đã hạ bớt chiều cao
ngọn lửa**:

| Lỗi | Nguyên nhân | Sửa |
|---|---|---|
| *"cái ngọn cao nhất của lửa bị cắt đi"* | **Lỗi của tôi:** crop từ `y = 560` trong khi lửa bắt đầu ở `y = 487` — tự tay cắt mất **73px đỉnh** để tiết kiệm chiều cao thẻ | Crop chừa **8px phía trên** ngọn cao nhất (`y = 592`, lửa bắt đầu `600`) |
| *"vầng hào quang nhìn xấu quá"* | Ngưỡng tách nền quá thấp (`warm − 12`) nên giữ lại cả vùng sáng mờ quanh lửa | Ngưỡng nay **`warm − 28`**, loại sạch phần mờ. Mép lửa vẫn mượt vì ở đó `R − B` nhảy 0→200 trong một hai pixel, không chuyển dần như quầng |

Không còn cần bước làm mượt Gaussian: quầng đã bị loại ở ngưỡng nên không còn gì để lộ vệt bàn cờ.

**Thông số bản hiện hành:** nguồn `2528×1686`, lửa `y 600…`, thanh xanh `y 954–1075`; crop
`(395, 592) → (2108, 1014)`; xuất `public/images/flame-strip.png` **400×99** (28 KB), hiển thị
**200×50**. `FLAME_STRIP.height` = 50.

**Bài học chung:** khi cắt một ảnh có chủ thể chạm mép, phải **đo bounding box của chủ thể trước** rồi
chừa biên — đừng chọn khung cắt theo ngân sách bố cục. Ngân sách nên được điều chỉnh cho vừa chủ thể,
không phải ngược lại.

---

## DEC-070 — Cụm "TÌNH TRẠNG THỰC HIỆN" lấy số từ MISA AMIS, thay cụm lũy kế tháng của DEC-068

**Status:** APPROVED · **Ngày:** 2026-08-16 · **Phase:** 19 · **Nhánh:** `feat/amis-auto-token`

### Bối cảnh

Commit `251fa19` do cộng tác viên `NguyenPhust9` đẩy lên nhánh `feat/amis-auto-token` ngày
2026-08-15 dựng toàn bộ tích hợp MISA AMIS: 3 migration, bảng `amis_employee_metrics`, cột
`profiles.amis_employee_name`, hai màn hình đối chiếu, bộ script Python/Playwright hút số từ AMIS,
và **thay cụm lũy kế tháng trên thẻ ảnh 9:16 bằng một cụm mới lấy số từ AMIS**.

Commit đó **không kèm một `DEC` nào** dù mã nguồn nhắc `DEC-070` hơn 15 chỗ. Tài liệu này là bản ghi
bổ sung, viết sau khi người dùng xác nhận, để mã nguồn thôi trỏ vào một quyết định không tồn tại.

### Vấn đề

DEC-068 (2026-08-14) đặt cụm **lũy kế tháng** dưới bảng 4 chỉ tiêu: doanh số tháng · doanh thu tháng ·
số ngày đạt KPI, cộng từ chính bảng `daily_reports`. Cụm đó cũng do người dùng yêu cầu trực tiếp.

Điểm yếu của nó: **cả ba con số đều là số Sales tự khai.** Tấm ảnh gửi cấp trên vì thế chỉ chứng minh
được "Sales nói mình làm được bao nhiêu", không chứng minh được "hệ thống ghi nhận được bao nhiêu".

### Quyết định

Cụm lũy kế tháng của DEC-068 **bị thay** bằng cụm **"TÌNH TRẠNG THỰC HIỆN"**, có ở **cả hai** biến thể
thẻ. Bốn dòng, mỗi dòng bốn cột (nhãn · chỉ tiêu · thực đạt · % hoàn thành + thanh tiến độ):

| Dòng | Chỉ tiêu | Thực đạt |
|---|---|---|
| Doanh số đã ghi | AMIS `TargetAmount` | AMIS `CurrentAmount` |
| Doanh thu đã ghi | **`sum(target_revenue)` của tháng — nguồn DUY NHẤT không từ AMIS** | AMIS Kế toán `receive_amount` |
| SL KH đã ghé thăm | AMIS `QuantityAccountInCharge` | AMIS `QuantityAccountInteractive` |
| SL KH đã mua hàng | AMIS `QuantityAccountInteractive` | AMIS `QuantityAccountSoldThisPeriod` |

Người dùng chốt ngày 2026-08-16 kèm ảnh mockup, nguyên văn: *"những gì liên quan đến AMIS thì phải để
tại vì đó là những gì bạn tôi sửa trong code"*. Mockup không còn cụm lũy kế tháng ⇒ đây là **thay**,
không phải thêm.

### Vì sao chỉ tiêu doanh thu không đến từ AMIS

AMIS biết đã **thu** được bao nhiêu nhưng không lưu **mục tiêu** thu là bao nhiêu. Con số đó vì vậy
vẫn cộng từ `target_revenue` của chính các báo cáo trong tháng. Đây là chỗ dễ sửa nhầm nhất của cụm:
kéo nốt nó sang AMIS là mất luôn chỉ tiêu.

### Vì sao khoá là TÊN NGƯỜI

AMIS là hệ thống của MISA, nó không biết gì về `auth.users` của BikeForce và sẽ không bao giờ biết.
Thứ duy nhất hai bên cùng có là **tên nhân viên**, nên cầu nối là cột `profiles.amis_employee_name` do
Admin điền tay. Sales chưa được map thì **bỏ hẳn cụm** thay vì in bốn dấu `—`: một khối trống trên tấm
ảnh gửi cấp trên trông như lỗi hệ thống, còn ghép nhầm số của người khác thì tệ hơn nữa.

### Vì sao phải in mốc đồng bộ

Ba trong bốn nguồn AMIS dùng cookie phiên trình duyệt hết hạn sau ~24h nên **không tự động hoá được
trên Vercel** — bảng do script `scripts/amis-sync/push_amis.py` chạy tay đẩy lên. Không ai chạy ba
ngày thì tấm ảnh in số của ba ngày trước. Vì vậy `synced_at` **bắt buộc** hiện ra thành dòng
`Số liệu MISA tính đến dd/mm/yyyy`; chưa đồng bộ lần nào thì nói thẳng `Chưa rõ mốc đồng bộ từ MISA`.

Mốc này đổi sang giờ VN bằng phép cộng 7 giờ **trước khi** cắt chuỗi, không cắt thẳng 10 ký tự đầu của
chuỗi ISO: một lần đồng bộ lúc 2h sáng giờ VN được lưu là 19h UTC **hôm trước**, cắt thô sẽ in lùi một
ngày và người đọc tưởng số cũ hơn thực tế.

### Hệ quả

1. `ShareCardMonthlySource`, `ShareCardMonthly`, `model.monthly` **bị gỡ** khỏi `lib/reports/share-card.ts`.
   7 unit test của cụm cũ được thay bằng 12 test của cụm mới.
2. `shareMonthRange()` và `lib/reports/month-summary.ts` **giữ nguyên** — vẫn cần để xác định kỳ tháng.
3. Nav thêm mục "Đối chiếu" cho **cả hai** vai: Sales 3 → 4 mục, Admin 4 → **5 mục, chạm đúng trần 5
   mục của DEC-018**. Thêm mục thứ sáu là vỡ DEC-018.
4. `%` của cụm đi qua **đúng** `calculateAchievement()` mà bảng chính dùng — NFR-012 cấm công thức KPI
   thứ hai. Cụm gọi `ProgressBar` với `withFlame={false}`: chừa `FLAME_STRIP_HEIGHT` (50px) trên mỗi
   thanh × 4 dòng = 200px mà thẻ 1920px không có để tiêu (ISSUE-032).
5. Khối "SỐ KHÁCH LÀM VIỆC" (DEC-056) và cụm lũy kế tháng (DEC-068) **đều đã rời thẻ**. Chỗ đó đã đổi
   chủ ba lần — đừng khôi phục khối nào cũ.

### Một lỗ RLS đã tìm ra và bịt khi đối soát nhánh (2026-08-16)

Ba migration `20260815*` được áp lần đầu lên DB local ngày 2026-08-16 và làm đỏ phép kiểm quét
`relforcerowsecurity` của `tests/rls/`. Nguyên nhân: `amis_employee_metrics` có `enable row level
security` và đủ hai policy SELECT, nhưng **thiếu `force`**.

`enable` miễn trừ **chủ sở hữu bảng**, mà bảng do migration tạo thì chủ sở hữu là `postgres`. Hai bảng
nghiệp vụ cũ đều có `force` từ `0001`. Đã bịt bằng migration mới
`20260816000000_amis_metrics_force_rls.sql` — **không** sửa thẳng file cũ, vì migration đó đã áp trên
máy người viết nó.

Đã soát luôn hai điểm còn lại của schema mới, **cả hai đều đúng**, đừng "sửa" lại:

| Điểm | Kết quả |
|---|---|
| View `amis_reconciliation` | có `security_invoker=on` ⇒ chạy bằng quyền NGƯỜI GỌI, RLS của `daily_reports` vẫn áp. Thiếu cờ này thì mọi Sales đọc được báo cáo của nhau — vỡ BR-003 |
| `GRANT` cho `anon` | **không** có `SELECT` trên `amis_employee_metrics`. `authenticated` có SELECT, `service_role` có đủ DML để script ngoài ghi vào |

### ⚠ Nợ chưa trả — KHÔNG được merge vào `main` khi chưa xong

| Việc | Vì sao chặn |
|---|---|
| Đẩy **4** migration (`20260815*` ×3 + `20260816000000`) lên Supabase cloud | `services/reports.ts` thêm `profiles.amis_employee_name` vào truy vấn của route xuất ảnh. Thiếu cột trên cloud ⇒ **nút xuất ảnh chết cho toàn đội Sales**, không riêng cụm mới |
| Render PNG thật rồi **nhìn** | Cụm mới có 4 cột thay vì 3 dòng của DEC-068. Chưa ai xem tấm ảnh thật — đây là lần thứ tư dự án phải học bài này (DEC-053, DEC-054, ISSUE-032) |
| Viết `docs/02` cho bảng `amis_employee_metrics` | 3 migration đã áp thật ở local nhưng chưa có bản ghi thiết kế nào |
| E2E cho hai màn hình `/admin/reconciliation` và `/sales/reconciliation` | Hai route mới, chưa có bài nào chạm |

### DEC-070 — BỔ SUNG: cỡ chữ CO THEO ĐỘ DÀI, và cụm AMIS loại trừ ghi chú

**Ngày:** 2026-08-16 · **Nguồn:** người dùng xem ảnh render thật rồi chốt

#### Lỗi phát hiện được nhờ RENDER RA VÀ NHÌN

Bốn migration lên cloud xong, tôi render 8 tấm PNG thật để người dùng xem. **863 unit test vẫn xanh
trong khi tấm ảnh đang gãy** — đúng bài học DEC-053/DEC-054/ISSUE-032, lần thứ tư.

Cụm "Tình trạng thực hiện" có 4 dòng kèm thanh tiến độ, cao hơn cụm lũy kế cũ của DEC-068 khoảng
**200px**, mà thẻ thì cao **cố định 1920px**. Đo được bằng cách dựng thang dữ liệu tăng dần:

| Phần đầu thẻ | Ghi chú | Chân thẻ | Cụm AMIS |
|---|---|---|---|
| tên 1 dòng · tuyến 1 dòng | mất | còn | đủ |
| tên 1 dòng · tuyến 2 dòng | mất | **cắt nửa** | đủ |
| tên 2 dòng · tuyến 1 dòng | mất | **mất** | đủ |
| tên 2 dòng · tuyến 2 dòng | mất | mất | **chém dòng 4** |
| tên 2 dòng · tuyến 3 dòng | mất | mất | **chém sâu** |

Ngưỡng gãy nằm ở **tên Sales quá 22 ký tự** — `NGUYỄN THỊ HOÀNG PHƯƠNG THẢO` là họ tên tiếng Việt
hoàn toàn bình thường, không phải ca hiếm.

#### Quyết định của người dùng

Nguyên văn: *"làm sao để tên của sales chỉ xuất hiện trên 1 dòng thôi, ví dụ tên người đó quá dài thì
giảm size chữ xuống để tên xuất hiện 1 dòng thôi, còn việc thanh tiến độ % hoàn thành cứ để nguyên như
hiện tại"*, và ngay sau đó: *"lưu ý chỉ giảm cỡ chữ khi tên quá dài khiến tên bị xuống dòng"*.

⇒ **Giữ nguyên thanh tiến độ.** Lấy lại chỗ bằng cách **thu cỡ chữ**, không bằng cách bỏ nội dung.

#### Đã làm

1. `shareNameFontSize()` — tên về đúng **một dòng**. Từ 64px, sàn 30px.
2. `shareRouteFontSize()` — tuyến không quá **hai dòng**. Từ 34px, sàn 24px. Cùng nguyên tắc, vì tuyến
   104 ký tự (đúng `MAX_SHARE_ROUTE_CHARS`) thực tế rơi xuống **3 dòng**.
3. `shareNoteBudget()` bỏ vế `nameLines` — tên không còn là khoản chi, nên trừ tiếp là trừ hai lần.
4. `shareNoteBudget(..., hasPerformance)` trả **0** khi có cụm AMIS.

#### ⚠ HAI NGƯỠNG, CỐ Ý KHÁC NHAU — đừng gộp

| Hằng | Giá trị | Trả lời câu hỏi |
|---|---|---|
| `NAME_CHARS_PER_LINE` | 22 | *"có cần thu không"* |
| `NAME_FIT_CHARS` | 20 | *"thu bao nhiêu thì CHẮC CHẮN vừa"* |

Gộp làm một thì hoặc **thu oan** tên vẫn vừa (vi phạm câu dặn của người dùng), hoặc **thu chưa đủ** và
tên vẫn xuống dòng. Đã dính đúng cả hai lỗi đó trong một buổi: ngưỡng 24 thu chưa đủ, ngưỡng 20 thu oan.

Đếm ký tự chỉ là xấp xỉ — `NGUYỄN THỊ HOÀNG PHƯƠNG THẢO` (28 ký tự) ở **54px vẫn xuống dòng**, tức sức
chứa thật của chuỗi đó chỉ ~20 ký tự quy về 64px, trong khi chuỗi khác cùng độ dài lại vừa. Lấy mức hẹp
nhất từng đo được. **Muốn đổi thì render ra và đếm, đừng tính lại bằng em-width.**

#### ⚠ Vì sao ghi chú bị bỏ HẲN khi có cụm AMIS

Không phải để tiết kiệm chỗ cho vui. Ghi chú là khối duy nhất **co được** (ISSUE-032), nên khi thiếu chỗ
Yoga nén nó — và ở mức nén dở dang thì **mẩu nhãn "GHI CHÚ" thò ra rồi bị chém ngang**, đã render ra và
thấy. Trả `0` biến chuyện đó thành **tất-hoặc-không**, xác định được, kiểm được bằng unit test.

Thẻ **không có** cụm AMIS (Sales chưa map tên) vẫn giữ đủ ghi chú 2 dòng như cũ.

#### Kiểm chứng

8 tấm PNG render lại sau khi sửa, nhìn từng tấm: tên một dòng ở mọi ca, tuyến tối đa hai dòng, cụm AMIS
đủ bốn dòng, chân thẻ còn nguyên, không còn mẩu chữ thò ra. Vitest **872/872**.

---

## DEC-071 — Chỉ tiêu THÁNG do Admin giao, tách khỏi cam kết ngày của Sales

**Ngày:** 2026-08-17 · **Status:** APPROVED · **Người chốt:** người dùng (yêu cầu trực tiếp, kèm ảnh
bảng "TỔNG HỢP DOANH THU & DOANH SỐ THEO NHÂN VIÊN" tháng 8/2026)

### Vấn đề

Cụm "Tình trạng thực hiện" trên thẻ ảnh in **sai chỉ tiêu**. Ngô Thế San có chỉ tiêu doanh thu tháng
**640.000.000 ₫** theo bảng KPI công ty, nhưng ảnh in **200tr** — vì DEC-070 lấy chỉ tiêu bằng cách
**cộng `daily_reports.target_revenue`** của các ngày trong tháng. Con số đó là tổng **cam kết NGÀY** do
Sales tự gõ (DEC-030), không phải chỉ tiêu THÁNG công ty giao. Hai thứ khác nhau về bản chất.

Chỉ tiêu doanh số thì AMIS có sẵn (`amis_employee_metrics.target_amount`) và trùng bảng KPI, nhưng đó
là **trùng may mắn**: AMIS là hệ của MISA, không ai cam kết nó sẽ luôn khớp bảng KPI của công ty.

### Quyết định

Thêm bảng `public.sales_monthly_targets` — **chỉ tiêu THÁNG do Admin giao**, khoá `(period_month,
sales_id)`, hai cột `target_sales_amount` / `target_revenue` (bigint VND, BR-010).

Trên thẻ ảnh, **cả hai** dòng tiền của cụm lấy chỉ tiêu từ bảng này trước:

| Dòng | Chỉ tiêu (mới) | Đường lùi khi chưa giao |
|---|---|---|
| Doanh số đã ghi | `sales_monthly_targets.target_sales_amount` | `amis_employee_metrics.target_amount` |
| Doanh thu đã ghi | `sales_monthly_targets.target_revenue` | tổng `daily_reports.target_revenue` (DEC-070) |

Hai dòng khách **không đổi** — chỉ tiêu của chúng vẫn là số khách phụ trách / đã tương tác của AMIS.

### Ba điểm phải nhớ

1. **`??` chứ không `||`.** Chỉ tiêu `0` là con số hợp lệ — BR-015 có hẳn nhánh cho `target = 0`. Dùng
   `||` là biến "giao chỉ tiêu 0" thành "chưa giao".
2. **Thiếu chỉ tiêu tháng KHÔNG bỏ cụm.** Khác `amis`/`summary`: thiếu một trong hai cái đó thì cụm mất
   nghĩa nên bỏ hẳn (DEC-070), còn thiếu chỉ tiêu tháng thì cụm vẫn đủ nghĩa với đường lùi.
3. **Sales không tự đặt chỉ tiêu tháng.** Policy ghi chỉ cho `is_admin()`; Sales chỉ `select` dòng của
   mình để thẻ ảnh dựng được. Cam kết NGÀY vẫn do Sales tự đặt như DEC-030.

### Dữ liệu đã nạp

Kỳ **2026-08-01**, đúng 9 Sales có trong bảng KPI **và** có tài khoản BikeForce. Hai dòng "Quỳnh hỗ trợ
+ văn phòng" của bảng KPI **chưa nạp được** — `Nguyễn Thị Như Quỳnh` có trên AMIS nhưng **chưa có hồ sơ
BikeForce**. `Lê Duy Khang (test)` không có trong bảng KPI nên để trống, và vì vậy vẫn chạy đường lùi —
đó là ca kiểm chứng sống cho nhánh fallback.

### Màn hình `/admin/targets` — làm ngay sau đó, cùng ngày 2026-08-17

Người dùng yêu cầu tiếp: *"tạo 1 module KPI để Admin có thể set KPI cho từng sale trong 1 tháng của
doanh số và doanh thu. có nút giữ nguyên kpi khi chuyển sang tháng mới"*. Đã dựng, dùng đúng bảng và ba
policy ghi mà migration trên đã chuẩn bị sẵn — **không sửa schema thêm lần nào**.

| Thành phần | Vai trò |
|---|---|
| `app/(admin)/admin/targets/page.tsx` | Server Component, đọc 3 truy vấn song song (danh sách Sales · chỉ tiêu tháng đang xem · chỉ tiêu tháng liền trước) |
| `features/admin-targets/monthly-targets-form.tsx` | Client Component: lưới thẻ, nút "chép tháng trước", dòng Tổng |
| `features/admin-targets/actions.ts` | Server Action `saveMonthlyTargetsAction` — một `upsert` cho cả tháng |
| `lib/validation/monthly-targets.ts` | Hàm thuần kiểm ô + đặt tên field, có unit test |
| `services/monthly-targets.ts` | Data access DUY NHẤT của bảng; `getMonthlyTargets` chuyển từ `services/reports.ts` sang đây |

#### Bốn quyết định thiết kế, và lý do

1. **Nút "giữ nguyên chỉ tiêu tháng trước" chỉ ĐIỀN Ô, không tự lưu.** Bảng không có lịch sử phiên bản,
   nên một cú bấm nhầm mà tự ghi sẽ đè chỉ tiêu vừa gõ tay mà không có đường lùi. Điền-rồi-xem-lại thì
   lỡ tay vẫn cứu được bằng cách rời trang.
2. **Server Action đọc lại danh sách Sales, không duyệt key của `FormData`.** Duyệt key cho client chọn
   **ghi cho ai**; Admin vốn có quyền ghi mọi dòng nên đây không phải leo thang quyền, nhưng nó cho phép
   tạo chỉ tiêu cho một `profile` **không phải Sales** — khoá ngoại không chặn được vì nó chỉ đòi
   `profiles(id)` tồn tại.
3. **Ô trống ghi thành `null`, không bị bỏ qua.** Đó là cách Admin **thu hồi** một chỉ tiêu giao nhầm.
   Bỏ qua ô trống thì con số cũ nằm lại database mãi mà giao diện không còn hiện nó.
4. **Trang này CHO phép mở tháng sau**, khác `/admin/analytics`. Trang kia xem số liệu đã xảy ra nên
   chặn tương lai theo BR-021; trang này **đặt kế hoạch**, giao chỉ tiêu trước khi tháng tới là bình thường.

#### ⚠ Không có tab riêng ở bottom nav — CỐ Ý

Nav Admin đã **chạm trần 5 mục của DEC-018**. Thêm mục thứ sáu là sửa một quyết định đang `APPROVED`
mà không có xác nhận của người dùng. Cửa vào là nút **"Chỉ tiêu tháng"** trên `/admin/sales`, và
`/admin/targets` được thêm vào `matchPrefixes` của mục `ADMIN_SALES` để tab Sales vẫn sáng khi đang ở đó.

#### ⚠ KHÔNG cấp `UC-22` cho màn hình này

Dãy `UC` là **dãy đóng** (CLAUDE.md §12). Phiên này đã lỡ viết `UC-22` vào 5 file rồi tự gỡ ngay trong
phiên. Muốn có ID use case cho nó thì phải hỏi người dùng trước.
## DEC-072 — “Chỉ tiêu” là module điều hướng riêng của Admin

**Date:** 2026-08-18
**Decision:** “Chỉ tiêu” nằm thành mục riêng trong điều hướng Admin; bottom nav Admin được nới lên sáu
mục. Module phụ SaleWork chỉ nằm trong sidebar desktop.
**Reason:** Người dùng yêu cầu trực tiếp không đặt chỉ tiêu như nút phụ trong trang Nhân viên.
**Alternatives:** Nút trên `/admin/sales` — đã bị người dùng bác.
**Impact:** `ADMIN_NAV_ITEMS` có sáu mục; test khóa trần 375px.
**Status:** APPROVED

## DEC-082 — Nút đồng bộ tháng dùng hàng đợi và worker local tách khỏi báo cáo ngày

**Date:** 2026-09-11
**Decision:** Nút tại `/admin/monthly-summaries` chỉ tạo job theo tháng trong Supabase. Worker trên máy Windows giữ phiên AMIS/SaleWork nhận job và chạy script tháng riêng; SaleWork dùng chế độ `MONTH_ONLY` và namespace `__SALEWORK_MONTH__`, không chạy hoặc ghi snapshot ngày.
**Reason:** Vercel không giữ profile trình duyệt và không phù hợp với tác vụ Playwright dài. Người dùng cần chủ động đồng bộ khi xem Tổng kết tháng nhưng không được làm hỏng pipeline báo cáo ngày.
**Alternatives:** Chạy `child_process` trực tiếp trong Server Action bị loại vì không hoạt động ổn định trên Vercel; ghép tháng vào task ngày bị loại vì tái tạo ISSUE-037 và làm hai luồng ảnh hưởng nhau; gọi localhost từ trình duyệt bị loại vì HTTPS/private-network và máy người dùng không ổn định.
**Impact:** BR-032; thêm `monthly_sync_jobs`, service/action/button, worker và Scheduled Task riêng, unit/RLS/E2E. Cần push migration lên Supabase đích trước khi deploy UI.
**Status:** APPROVED

## DEC-081 — Cảnh báo hết phiên AMIS qua Telegram

**Date:** 2026-09-10
**Decision:** Task đồng bộ gửi Telegram khi không lấy đủ thông tin xác thực CRM hoặc AMIS Kế toán.
Bot Token/chat ID chỉ nằm trong `scripts/amis-sync/.env`; lệnh setup tự lấy private chat mới nhất sau
tin `/start` và gửi tin xác nhận. Cùng một lỗi chỉ gửi lại sau 6 giờ; lỗi Telegram không chặn pipeline.
**Reason:** Cảnh báo trước đây chỉ in CMD và ghi `alert.log`, nên người vận hành phải chủ động mở máy
kiểm tra và có thể không biết phiên MISA đã hết hạn.
**Alternatives:** Windows toast — không đáng tin khi Task Scheduler chạy nền; email — cần thêm SMTP và
credential; gửi Telegram mỗi giờ — gây spam khi lỗi chưa được xử lý.
**Impact:** Thêm Telegram Bot API `getUpdates`/`sendMessage`, lệnh setup cục bộ, hai biến secret và file
trạng thái chống spam bị Git bỏ qua. Không đổi database, RLS hoặc dữ liệu báo cáo.
**Status:** APPROVED

**Cập nhật 2026-12-11:** Wrapper của lịch đồng bộ gửi mỗi lần chạy thất bại một tin ngắn bằng tiếng Việt:
giờ, nguyên nhân dễ hiểu, hành động cần làm và cảnh báo ảnh có thể dùng số liệu cũ. Không đính kèm
stdout/stderr, stack trace hay exit code; các chi tiết này vẫn ở log cục bộ. Cảnh báo Telegram
trong harvester độc lập vẫn giữ cơ chế chống lặp của DEC-081.

## DEC-077 — Tổng kết tháng dùng dữ liệu nguồn đã lọc theo tháng, không dùng báo cáo ngày tự nhập

**Date:** 2026-09-10
**Decision:** Thêm module Admin `/admin/monthly-summaries`, ưu tiên Sales đang hoạt động và cho xem ảnh từng người. AMIS đọc đúng `period_month`; SaleWork được sync/lưu snapshot riêng theo tháng. Ảnh bỏ toàn bộ tuyến, cam kết, thực đạt và ghi chú từ `daily_reports`; công tác phí và lương lấy đúng tháng đang chọn.
**Reason:** Người dùng yêu cầu bản cộng dồn đầu-tháng đến cuối-tháng và xác nhận cả SaleWork lẫn AMIS đều có bộ lọc tháng. Dùng snapshot hiện tại hoặc cộng báo cáo ngày sẽ sai kỳ và đưa lại phần tự nhập đã bị yêu cầu bỏ.
**Alternatives:** Dùng snapshot SaleWork mới nhất; cộng `daily_reports`; giữ nguyên mẫu báo cáo ngày — đều bị loại vì không đảm bảo đúng tháng hoặc sai nội dung.
**Impact:** BR-031; thêm route trang, route ảnh, view-model/card, điều hướng, snapshot SaleWork theo tháng và test liên quan; không mở quyền ghi mới.
**Status:** APPROVED

## DEC-073 — Công tác phí là module Admin theo nhân viên/tháng

**Date:** 2026-09-07
**Decision:** Thêm bảng `sales_monthly_travel_expenses`, route `/admin/travel-expenses` và mục “Công
tác phí” ở sidebar trái. Mỗi `(period_month, sales_id)` có một `amount` nguyên VND; ô trống là `NULL`.
Ban đầu chỉ Admin được đọc/ghi, không cấp xoá; DEC-074 sau đó mở SELECT tối thiểu cho Sales đọc dòng
của chính mình để dựng ảnh báo cáo.
**Reason:** Người dùng yêu cầu Admin nhập công tác phí gắn với mỗi nhân viên theo từng tháng. Bảng
riêng giữ khái niệm chi phí tách khỏi chỉ tiêu KPI và cho phép mở rộng báo cáo chi phí sau này.
**Alternatives:** (a) thêm cột vào `sales_monthly_targets` — trộn chi phí với KPI; (b) lưu JSON trong
profile — mất lịch sử theo tháng và ràng buộc duy nhất.
**Impact:** BR-027; thêm migration, service, validation, Server Action, form, route, nav, unit/RLS/E2E.
Bottom nav mobile không đổi vì đã có sáu mục.
**Status:** APPROVED

## DEC-074 — Dòng cuối báo cáo là công tác phí tháng trước

**Date:** 2026-09-07
**Decision:** Cả hai ảnh báo cáo Sales thêm dòng cuối “Công tác phí tháng trước”, ngay trên footer.
Kỳ dữ liệu là tháng liền trước **tháng hiện tại theo giờ Việt Nam**, không phải tháng của report đang
xem lại. Thiếu dữ liệu hiện `—`; `0` là giá trị thật. Policy đọc công tác phí đổi từ Admin-only thành
own-or-admin, còn mọi quyền ghi giữ Admin-only.
**Reason:** Người dùng yêu cầu trực tiếp: ngày 07/09/2026 phải lấy công tác phí kỳ tháng 08/2026 từ
module vừa tạo.
**Alternatives:** Lấy tháng trước ngày report — không khớp cách người dùng mô tả “bây giờ”; copy số
sang `daily_reports` — trùng dữ liệu và có thể lệch khi Admin sửa.
**Impact:** BR-028; thêm một truy vấn select hẹp trong share-image, trường view-model, dòng Satori,
policy RLS và test unit/RLS/render.
**Status:** APPROVED
## DEC-075 — Lương là module Admin theo nhân viên/tháng

**Date:** 2026-09-10
**Decision:** Thêm bảng `sales_monthly_salaries`, route `/admin/salaries` và mục “Lương” ngay dưới “Công tác phí” ở sidebar trái. Mỗi `(period_month, sales_id)` có một `amount` nguyên VND; ô trống là `NULL`. Ban đầu chỉ Admin được đọc/ghi và không cấp xoá; DEC-076 sau đó mở SELECT tối thiểu cho Sales đọc dòng của chính mình để dựng ảnh báo cáo.
**Reason:** Người dùng yêu cầu trực tiếp một nút “Lương” và cách nhập giống Công tác phí.
**Alternatives:** Thêm cột lương vào bảng công tác phí — bị loại vì trộn hai khái niệm nghiệp vụ và quyền đọc khác nhau; tái sử dụng một route với loại khoản — bị loại vì làm phức tạp quyền và giao diện cho yêu cầu hiện tại.
**Impact:** BR-029; thêm migration, generated database type, service, validation, Server Action, form, route, nav và unit/RLS/E2E. Bottom nav mobile không đổi.
**Status:** APPROVED

## DEC-076 — Dòng lương trên ảnh báo cáo Sales

**Date:** 2026-09-10
**Decision:** Cả hai biến thể ảnh báo cáo Sales thêm dòng “Lương”, lấy `sales_monthly_salaries.amount` của chính Sales trong tháng chứa `report_date`. Thiếu dữ liệu hiển thị đúng dấu `-`; `0` là giá trị thật. Policy đọc lương đổi từ Admin-only thành own-or-admin, mọi quyền ghi vẫn Admin-only.
**Reason:** Người dùng yêu cầu trực tiếp bổ sung lương vào báo cáo của Sales và quy định cách hiển thị khi chưa có số liệu.
**Alternatives:** Dùng tháng trước như công tác phí — không được chọn vì người dùng không yêu cầu độ trễ này và lương đã gắn kỳ tháng rõ ràng; mở đọc toàn bảng cho Sales — bị loại vì làm lộ dữ liệu nhạy cảm của người khác.
**Impact:** BR-030; thêm migration policy, service getter, truy vấn trong share-image, trường view-model, dòng Satori và unit/RLS/E2E.
**Status:** APPROVED

## DEC-078 — Ảnh báo cáo hằng ngày lấy lương tháng liền trước

**Date:** 2026-09-10
**Decision:** Chỉ dòng “Lương” trên hai biến thể ảnh báo cáo hằng ngày đổi sang đọc kỳ tháng liền trước tháng chứa `report_date`. Ví dụ ảnh ngày 10/09/2026 đọc lương kỳ 08/2026; ảnh tháng 01 đọc tháng 12 năm trước. Màn nhập lương và ảnh tổng kết tháng vẫn dùng đúng tháng được chọn.
**Reason:** Người dùng xác nhận trực tiếp lương được hiển thị trễ một tháng và làm rõ phạm vi là dòng cuối của báo cáo hằng ngày.
**Alternatives:** Ghi lại số tháng 08 dưới kỳ tháng 09 — bị loại vì làm sai kỳ dữ liệu; đổi cả tổng kết tháng — bị loại vì ngoài phạm vi người dùng yêu cầu.
**Impact:** Sửa BR-030 và kỳ truyền vào `getMonthlySalary()` trong route ảnh ngày; thêm helper ngày thuần, unit test biên năm và cập nhật E2E ảnh. Không đổi schema hay RLS.
**Status:** APPROVED

## DEC-079 — Số cuộc gọi AMIS trong báo cáo Telesale phải lọc đúng ngày

**Date:** 2026-09-10
**Decision:** Khối “Tình trạng thực hiện trong ngày” tiếp tục cộng hai nguồn SaleWork + AMIS CRM Report 70, nhưng Report 70 bắt buộc dùng `Period=0` với `FromDate`/`ToDate` là đầu/cuối đúng ngày Việt Nam. Snapshot CRM đổi khóa từ tháng sang `__CRM70__:YYYY-MM-DD:<employee_code>` và service chỉ ghép khóa của `getVietnamToday()`. Khối doanh số/doanh thu “trong tháng” không đổi.
**Reason:** Người dùng phát hiện Trần Thị Quỳnh Giao nghỉ ngày 10/09/2026 nhưng ảnh vẫn hiện 114 cuộc gọi và hơn 2 giờ 31 phút. Đối soát xác nhận đó là số AMIS từ đầu tháng tới hiện tại, trái nghĩa nhãn “trong ngày”.
**Alternatives:** Chỉ dùng SaleWork và bỏ AMIS — bị loại vì người dùng yêu cầu giữ cả hai nguồn; lấy hiệu hai snapshot lũy kế — bị loại vì dễ sai khi AMIS cập nhật muộn và không cần thiết khi API hỗ trợ khoảng ngày tùy chọn.
**Impact:** Sửa script Report 70, khóa snapshot và lookup trong service; không đổi schema, RLS, mapping chỉ số hoặc khối số liệu tháng.
**Status:** APPROVED

## DEC-080 — Tạm ẩn lương khỏi ảnh báo cáo ngày của Sales

**Date:** 2026-09-10
**Decision:** Cả hai biến thể `MORNING` và `EVENING` của ảnh báo cáo ngày không hiển thị dòng “Lương” và
route ngày không truy vấn `sales_monthly_salaries`. Module Admin `/admin/salaries`, dữ liệu đã nhập và
dòng lương trên ảnh tổng kết tháng vẫn giữ nguyên.
**Reason:** Người dùng yêu cầu trực tiếp tạm thời chưa đưa lương vào báo cáo ngày của Sales.
**Alternatives:** Chỉ ẩn bằng CSS nhưng vẫn truy vấn lương — bị loại vì đọc dữ liệu nhạy cảm không cần
thiết; xoá module/bảng lương — bị loại vì người dùng chỉ yêu cầu tạm ẩn khỏi báo cáo ngày.
**Impact:** Tạm thay DEC-076 và DEC-078 trong phạm vi ảnh ngày; BR-030 chuyển `SUSPENDED`. Không đổi
schema hoặc RLS để có thể bật lại mà không mất dữ liệu. Tổng kết tháng không đổi.
**Status:** APPROVED

## DEC-090 — Đóng tab AMIS sau thao tác, sync mỗi 10 phút

**Date:** 2026-09-14
**Decision:** Theo yêu cầu trực tiếp người dùng, helper AMIS đóng tab đang thao tác trong disconnect, sau đó ngắt CDP và giải phóng khóa kể cả khi cleanup lỗi. Lượt kế tiếp mở tab/Chrome bằng cùng profile đăng nhập. Scheduled Task Auto Sync Reports lặp PT10M; installer mặc định 10 phút, giữ launcher ẩn và IgnoreNew, backup XML trước cập nhật.
**Reason:** Không để trang công nợ nằm mở sau sync; giảm tần suất chạy theo yêu cầu người vận hành.
**Alternatives:** Giữ tab/cửa sổ mở hoặc chỉ thu nhỏ — không đáp ứng yêu cầu; dùng profile mới mỗi lượt — làm mất tái sử dụng phiên.
**Impact:** Điều chỉnh vòng đời tab của DEC-083, không đổi nguồn/báo cáo/RLS/nghiệp vụ. Không cần deploy website; thay script và Scheduled Task trên Windows.
**Status:** APPROVED — người dùng yêu cầu 2026-09-14.

## DEC-083 — Mọi script AMIS dùng một trình duyệt, profile và tab chung

**Cập nhật 2026-09-14:** DEC-090 thay phần giữ tab mở sau lượt thao tác: nay đóng tab và ngắt CDP, lượt kế tiếp dùng lại cùng profile; quy tắc một profile/context/tab và khóa PID giữ nguyên.

**Date:** 2026-09-12
**Decision:** `amis-harvest.ts` và `amis-recon.ts` kết nối CDP vào một Google Chrome thường tại `127.0.0.1:9223`, dùng `.playwright-amis-profile`, context mặc định và một tab. Helper chỉ khởi động Chrome hệ thống khi chưa có endpoint, không dùng `--enable-automation` hoặc Chromium Playwright. CRM và Kế toán chạy tuần tự; khóa PID ngăn script chạy đồng thời. Khi xong chỉ ngắt CDP, Chrome giữ mở cho mọi lượt sau.
**Reason:** MISA có thể vô hiệu phiên ở trình duyệt khác khi người vận hành đăng nhập nhiều phiên; nhiều tab/context AMIS đồng thời khiến đăng nhập được hệ này thì hệ kia bị đăng xuất.
**Alternatives:** chỉ dùng chung profile nhưng mở/đóng browser theo từng script — chưa tái sử dụng một browser đang chạy; dùng hai profile CRM/ACT — làm tăng số phiên MISA; chiếm profile Chrome cá nhân đang mở — Chrome không cho phép và có rủi ro tác động dữ liệu duyệt web cá nhân.
**Impact:** thêm helper CDP, khóa PID, cấu hình browser chung và test hồi quy. AMIS ngày không còn chạy Chromium headless riêng; không đổi nguồn dữ liệu, token lưu, RLS hoặc công thức AMIS. CDP chỉ bind loopback; profile/cookie vẫn bị Git ignore.
**Status:** APPROVED

## DEC-085 — Ngoại lệ lịch sử Report 119 riêng tháng 08/2026 Abraham

### DEC-087 — Nhân viên tháng AMIS-only Nguyễn Thị Kim Hương

**Date:** 2026-09-12
**Decision:** Bổ sung Nguyễn Thị Kim Hương vào danh sách/ảnh Tổng kết tháng bằng ID tích hợp `amis-kim-huong`, AMIS đọc theo tên Nguyễn Thị Kim Hương cùng kỳ như sale khác. Không có SaleWork nên account null, không truy vấn/sync tài khoản giả hoặc hiển thị online 0. Không tạo auth/profile giả; mã nhân viên chưa biết để null. Nếu danh sách Sales đã có cùng tên/ID thì không thêm dòng trùng.
**Reason:** Người dùng yêu cầu báo cáo tháng cho nhân viên có AMIS nhưng không có SaleWork.
**Alternatives:** Tạo user Sales giả ảnh hưởng auth; thêm mapping SaleWork giả sai nguồn; chỉ thêm tên mà không mở allowlist route ảnh vẫn lỗi. Dùng participant tích hợp như kế toán, nguồn AMIS thông thường, không áp dụng ngoại lệ Abraham tháng 8.
**Impact:** Helper danh sách/query feature/allowlist route và test; khoản/chỉ tiêu Sales chưa có profile để null, auth Admin active/no-store giữ nguyên. Không schema/RLS/mapping ngày hoặc SaleWork mới. Ngoại lệ Abraham và mọi sale cũ giữ nguyên.
**Status:** APPROVED — yêu cầu trực tiếp của người dùng.

**Kiểm chứng DEC-087:** API tháng 08/2026 trả Kim Hương dashboard 168.805.000, công nợ Kế toán 163.821.200. Scope Report 119 cũ không có Kim Hương, group ID 1 có employee ID 23: phụ trách 2, tương tác 8, mua trong kỳ 7, 10 đơn, trả hàng 369.000. `pull_nvkd` giữ scope/dòng mọi sale cũ, chỉ bổ sung Kim Hương từ group nếu chưa có tên trong scope cũ; thiếu/trùng nguồn mới phải báo lỗi thay vì tự tạo số 0. Không đổi công thức doanh số (vẫn dashboard current_amount như sale khác). Đồng bộ một dòng Kim Hương tháng 8, không gọi sync SaleWork.

**Bổ sung DEC-086 (2026-09-12, APPROVED):** Người dùng xác nhận tên Kế toán của Abraham là `Nguyễn Thị Như Quỳnh (37)`, số tiền đúng `391.973.996` (đính chính số gõ nhầm `391.973.966`). Riêng khoản `receive_amount` tháng 08/2026 đọc dòng nguồn tên này, không dùng tên CRM `Kế Toán Bán Hàng`. Các quy tắc Report 119/tháng khác của DEC-085 giữ nguyên.

### DEC-086 — Mapping công nợ Kế toán riêng Abraham tháng 08/2026

**Date:** 2026-09-12
**Decision:** Query feature chọn `receive_amount` của `Nguyễn Thị Như Quỳnh` cùng `period_month=2026-08-01` chỉ khi participant Abraham và kỳ tháng 8. Giữ mapping CRM và toàn bộ số Report 119, không đổi tháng 9 trở đi/người khác. Nguồn thiếu hiển thị thiếu, không fallback sang tên CRM hoặc tự tạo 0.
**Reason:** Người vận hành tìm và xác nhận dòng trên Kế toán; browser chung và API đủ 207 dòng/3 trang cùng trả 391.973.996 cho nhân viên 37. Tên CRM không trùng tên Kế toán.
**Alternatives:** Đổi mapping CRM chung sẽ làm hỏng doanh số/khách/đơn; hardcode tiền không theo nguồn; áp dụng toàn bộ tháng trái giới hạn đã chốt. Tách mapping khoản công nợ trong ngoại lệ tháng 8.
**Impact:** Một lần đọc service bổ sung bằng session client chịu RLS, không schema/policy mới. Đồng bộ riêng cột công nợ của dòng nguồn Nguyễn Thị Như Quỳnh tháng 8 và kiểm tra response sau ghi; không sửa cột CRM/SaleWork/kỳ khác. Unit khóa tên nguồn/kỳ, tiền đúng, nguồn thiếu và 0 thật.
**Status:** APPROVED — người dùng xác nhận tên và tiền.

**Date:** 2026-09-12
**Decision:** Chỉ `salework-accounting-sales` tháng `2026-08` dùng Report 119, THỐNG ĐẠT GROUP > Phòng kế toán (ID 10) > Kế Toán Bán Hàng (ID 60). Doanh số thực đạt lấy `Sales` (không `NetSales`/dashboard); khách mua lấy `QuantityAccountSoldThisPeriod`; đơn hàng `NoOfOrders`; trả hàng `ReturnSales`. Công nợ giữ `receive_amount` dòng AMIS hiện hữu theo logic Kế toán. Tháng 09/2026 trở đi và nhân viên khác giữ nguyên.
**Reason:** Mapping tên cũ vẫn lấy nhầm thống kê scope Phòng kinh doanh và doanh số thuần dashboard; người dùng chỉ rõ nguồn và giới hạn riêng tháng 8.
**Alternatives:** Ghi đè dòng AMIS thường ảnh hưởng ảnh khác; đổi toàn bộ tháng trái yêu cầu; hardcode số chụp màn hình không lấy nguồn. Chọn snapshot tích hợp riêng trong bảng AMIS hiện hữu, khóa `__MONTHLY119__:2026-08:10:60`.
**Impact:** Script kỳ/scope/nhân viên cố định, mặc định dry-run, `--write` UPSERT một khóa và đối chiếu response sau ghi. Công nợ không ghi trong snapshot, feature ghép dòng cũ. Thiếu snapshot không fallback về scope sai. Không schema/RLS/mapping mới. Helper loại đúng khóa kỹ thuật khỏi danh sách đối chiếu Admin vì view FULL JOIN trả cả dòng tích hợp; giữ mọi dòng khác/NULL. Raw view SQL vẫn chứa snapshot kỹ thuật. Báo cáo Sales và SaleWork giữ nguyên.
**Status:** APPROVED — người dùng chốt rõ chỉ tháng 08/2026.

## DEC-084 — Tổng kết tháng có participant kế toán tích hợp không cần user Sales

**Date:** 2026-09-12
**Decision:** Thêm `Abraham Kế Toán Bánhàng` vào danh sách/ảnh tháng bằng ID ổn định `salework-accounting-sales`; SaleWork dùng tên tài khoản, AMIS dùng mapping `Kế Toán Bán Hàng` hiện hữu. Participant không có profile UUID nên chưa đọc khoản lương/công tác phí/chỉ tiêu Sales, hiển thị khoản thiếu là `-`.
**Reason:** Người dùng yêu cầu Tổng kết tháng cho tài khoản kế toán đã có snapshot nguồn nhưng bị bỏ qua vì danh sách chỉ lấy role SALES.
**Alternatives:** Tạo user Sales giả hoặc sửa role — không cần thiết, ảnh hưởng auth; chỉ thêm tên ở danh sách — route ảnh vẫn từ chối ID và không có dữ liệu; thêm route riêng — lặp auth và render tháng.
**Impact:** Mở rộng BR-031 trong phạm vi tài khoản được yêu cầu; thêm participant/helper/query feature, mở allowlist đúng một ID ở route ảnh, test unit/security/E2E. Không schema/migration/RLS mới và không đổi báo cáo ngày.
**Status:** APPROVED
## DEC-093 — Đổi tên participant kế toán theo tên MISA hiện tại

**Date:** 2026-09-23
**Decision:** Participant `salework-accounting-sales` hiển thị và đọc AMIS bằng tên `Nguyễn Thị Như Quỳnh`; vẫn đọc telesale bằng tài khoản SaleWork lịch sử `Abraham Kế Toán Bánhàng`. Giữ nguyên ID participant để lương, công tác phí và URL cũ không bị đứt.
**Reason:** MISA đã đổi tên nhân viên; mapping cũ đọc `Kế Toán Bán Hàng` nên báo cáo tháng 09 không lấy dòng `receive_amount` đúng.
**Alternatives:** Đổi tên tài khoản SaleWork sẽ mất snapshot telesale cũ; tạo participant mới sẽ tách lịch sử khoản; sửa số thủ công sẽ sai ở lần sync tiếp theo.
**Impact:** Đổi tên hiển thị và nguồn AMIS, giữ account SaleWork/ID ổn định. Ngoại lệ Report 119 tháng 08 vẫn dùng snapshot kỹ thuật và tái sử dụng công nợ Như Quỳnh đã đọc.
**Status:** APPROVED — người dùng xác nhận MISA đã đổi tên.

## DEC-092 — Lưu snapshot đầy đủ danh bạ Report 119

**Date:** 2026-09-23
**Decision:** Sau khi cào đủ Report 119 và toàn bộ `Account/Grid` của từng nhân viên, worker thay nguyên tử snapshot tháng trong `misa_report119_employees` và `misa_report119_customers`. Chỉ Admin được đọc qua RLS; `service_role` không có DML trực tiếp và chỉ được thực thi RPC thay snapshot.
**Reason:** Dữ liệu chi tiết trước đây chỉ tồn tại trong response MISA nên không có bản lưu khi phiên CRM hết hạn. Người dùng chọn lưu cả nhân viên và toàn bộ khách hàng.
**Alternatives:** Chỉ lưu tổng theo nhân viên không đủ chi tiết; upsert từng trang có thể tạo snapshot nửa vời; xóa trước khi cào xong có thể làm mất bản tốt.
**Impact:** Thêm hai bảng, RPC transaction, mở rộng `fetch_report119.py`, `reports:sync` và worker tháng. Không lưu token/cookie MISA vào database.
**Status:** APPROVED — người dùng chọn phương án 2.

## DEC-091 — Hạ sàn mục tiêu điểm viếng thăm đầu ngày từ 10 xuống 5

**Date:** 2026-09-18
**Decision:** Sửa BR-026: `target_visit_points` phải nằm trong **[5, 1000]**. Sàn mới chỉ áp cho mục tiêu đầu ngày; `actual_visit_points` tiếp tục nhận **[0, 1000]**. Helper và lỗi validation hiển thị “Tối thiểu 5”.
**Reason:** Người dùng yêu cầu trực tiếp đổi cam kết đầu ngày của Sales từ tối thiểu 10 xuống tối thiểu 5.
**Alternatives:** Chỉ đổi nội dung UI nhưng giữ validation/database ở 10 — bị loại vì tạo thông báo sai và khiến giá trị 5 vẫn không lưu được; bỏ hẳn sàn — bị loại vì vượt phạm vi yêu cầu.
**Impact:** Thay thế phần sàn 10 của DEC-049; cập nhật Zod, UI helper, CHECK `ck_target_visit_points`, unit/integration test và tài liệu liên quan. Không đổi trần 1.000, actual, RLS hay dữ liệu hiện hữu.
**Status:** APPROVED — yêu cầu trực tiếp của người dùng.
## DEC-093 — Một nguồn phân nhóm khách hàng Report 119

- **Date:** 2026-09-23
- **Decision:** Cả Admin và Sales gọi chung `getCustomerRevenueGroup(orderSales)`: A ≥ 150 triệu; B ≥ 50 và < 150 triệu; C > 0 và < 50 triệu; D bằng 0 hoặc chưa có doanh số.
- **Reason:** Hai vai đang hiển thị cùng snapshot và không được phép lệch nhóm ở các giá trị biên.
- **Alternatives:** Tính riêng trong từng component; bị loại vì nhân bản business logic.
- **Impact:** Bảng, thẻ mobile và CSV đều hiển thị cùng nhóm; có unit test cho các biên.
- **Status:** APPROVED
## DEC-094 — Mốc màu số ngày chưa mua hàng

- **Date:** 2026-09-23
- **Decision:** Dùng chung `getCustomerDormancyLevel()`: 0–15 ngày bình thường; 16–30 ngày cảnh báo vàng; trên 30 ngày cảnh báo đỏ; `null` là chưa có dữ liệu.
- **Reason:** Giúp Admin và Sales nhận ra khách lâu chưa mua, với kết quả giống nhau trên desktop và mobile.
- **Alternatives:** Tô màu trực tiếp riêng trong từng component; bị loại vì nhân bản ngưỡng nghiệp vụ.
- **Impact:** Trạng thái vàng/đỏ có thêm icon cảnh báo, không truyền đạt chỉ bằng màu.
- **Status:** APPROVED

## DEC-095 — Kế hoạch khách hàng tách khỏi snapshot MISA

- **Date:** 2026-09-23
- **Decision:** Lưu tần suất và doanh số cam kết trong `misa_customer_monthly_plans`, độc lập với bảng snapshot. Tần suất mặc định A/B/C/D lần lượt là 4/2/1/1; cam kết chưa nhập là `null`.
- **Reason:** Có hàng trăm khách hàng nên tần suất cần tự gợi ý; dữ liệu người dùng nhập không được mất khi worker thay snapshot.
- **Alternatives:** Thêm cột trực tiếp vào snapshot; bị loại vì mỗi sync delete/insert sẽ xóa dữ liệu thủ công.
- **Impact:** Sales sửa kế hoạch của mình, Admin xem; dữ liệu lưu theo tháng và không có FK cascade tới snapshot.
- **Status:** APPROVED

## DEC-096 — Chỉ Admin nhập kế hoạch khách hàng

- **Date:** 2026-09-23
- **Decision:** Admin nhập/sửa tần suất và doanh số cam kết; Sales chỉ xem.
- **Reason:** Số khách hàng lớn khiến việc yêu cầu từng nhân viên nhập kế hoạch không khả thi; Admin quản lý tập trung.
- **Alternatives:** Sales tự nhập từng khách hoặc nhập hàng loạt; không chọn ở luồng hiện tại.
- **Impact:** Gỡ quyền INSERT/UPDATE của Sales ở RLS, chuyển editor sang trang Admin; dữ liệu cũ giữ nguyên.
- **Status:** APPROVED

## DEC-097 — Admin nhập hàng loạt kế hoạch khách hàng bằng CSV

- **Date:** 2026-09-24
- **Decision:** Trang chi tiết nhân viên MISA cho phép Admin tải file mẫu CSV chứa toàn bộ khách hàng của đúng nhân viên/tháng, chỉnh `Tần suất/tháng` và `Doanh số cam kết (VND)`, xem trước lỗi rồi xác nhận cập nhật hàng loạt. `MISA customer ID` là khóa đối chiếu; tối đa 2.000 dòng mỗi lần.
- **Reason:** Mỗi nhân viên có hàng trăm khách hàng nên lưu từng dòng không khả thi. CSV có BOM mở trực tiếp bằng Excel, không cần thêm dependency xử lý workbook.
- **Alternatives:** Nhập từng dòng; bị loại vì quá nhiều thao tác. Nhận file `.xlsx`; chưa chọn vì tăng bề mặt parser/dependency trong khi CSV đáp ứng luồng Excel. Cho client gửi tên/mã nhân viên làm quyền; bị loại vì không an toàn.
- **Impact:** Thêm endpoint Admin tải mẫu, parser/preview phía client, Zod + auth/role phía Server Action và một UPSERT mảng sau khi xác minh mọi customer ID thuộc nhân viên/tháng. Không đổi schema, GRANT hay RLS; Sales tiếp tục chỉ đọc theo DEC-096.

## DEC-098 — Sales tự nhập kế hoạch khách hàng

- **Date:** 2026-09-25
- **Decision:** Thay DEC-096: Sales được nhập/sửa `Tần suất/tháng` và `Doanh số cam kết` cho đúng khách hàng MISA mình phụ trách. Sales thao tác trực tiếp trong bảng hàng/cột trên web, có thể áp dụng giá trị cho một khoảng dòng rồi lưu toàn bộ. Admin vẫn có quyền quản lý toàn bộ.
- **Reason:** Người vận hành yêu cầu nhân viên tự phân bổ kế hoạch cho khoảng 200 khách, ví dụ điền một lần rồi kéo xuống các nhóm 100/50/50 dòng.
- **Alternatives:** Giữ Admin nhập tập trung; hoặc chỉ cho Sales sửa từng dòng. Hai phương án bị loại vì tạo nút thắt vận hành hoặc không phù hợp khối lượng hàng trăm khách.
- **Impact:** Thêm policy INSERT/UPDATE Sales-own và bảng nhập hàng loạt trực tiếp trên `/sales/customers`; Server Action kiểm tra Sales chỉ thao tác `misa_employee_id` ánh xạ với chính `auth.uid()`. DEC-096 bị thay thế; CSV của DEC-097 vẫn dành cho Admin.
- **Status:** APPROVED

## DEC-099 — Gỡ tab nhập chỉ tiêu khỏi giao diện Sales

- **Date:** 2026-09-25
- **Decision:** `/sales/customers` chỉ hiển thị danh sách card; gỡ toàn bộ tab `Nhập chỉ tiêu`, bảng kéo-fill và CTA sửa khỏi giao diện Sales. Tần suất và doanh số cam kết vẫn hiển thị chỉ đọc.
- **Reason:** Yêu cầu trực tiếp của người dùng sau khi xem giao diện thực tế.
- **Alternatives:** Giữ hai tab; hoặc nhúng editor vào từng card. Cả hai bị loại theo yêu cầu bỏ nguyên tab nhập chỉ tiêu.
- **Impact:** Không thay đổi schema hay policy đã triển khai; chỉ gỡ entry point UI của Sales. Admin và dữ liệu kế hoạch hiện hữu không đổi.
- **Status:** APPROVED

## DEC-100 — Admin chỉ nhập kế hoạch khách hàng bằng Excel

- **Date:** 2026-09-25
- **Decision:** Gỡ editor từng dòng khỏi bảng khách hàng MISA Admin. Hai cột kế hoạch chỉ hiển thị; mọi cập nhật dùng file mẫu CSV tương thích Excel và luồng nhập hàng loạt DEC-097.
- **Reason:** Editor gộp hai cột làm lệch layout bảng và nhập từng khách quá chậm.
- **Alternatives:** Giữ editor từng dòng và chỉnh CSS; bị loại vì người dùng chỉ muốn nhập qua Excel.
- **Impact:** Bảng trở lại một cell cho mỗi cột theo colgroup; Server Action lưu một dòng vẫn còn nội bộ nhưng không có entry point UI. Luồng CSV Admin không đổi.
- **Status:** APPROVED

## DEC-101 — File mẫu kế hoạch là XLSX thật

- **Date:** 2026-09-25
- **Decision:** Thay định dạng CSV trong DEC-097 bằng workbook `.xlsx` thật cho cả tải mẫu và nhập lại. Workbook giữ đúng 5 cột, toàn bộ khách hàng và giá trị kế hoạch hiện có; hàng đầu được cố định, có AutoFilter và định dạng số VND.
- **Reason:** Người dùng thao tác trực tiếp trong Excel và lưu workbook; upload cũ chỉ đọc CSV nên từ chối file `.xlsx` dù dữ liệu/hàng cột đúng.
- **Alternatives:** Yêu cầu Save As CSV; bị loại vì không đúng quy trình người dùng mong muốn và dễ làm sai định dạng/dấu tiếng Việt.
- **Impact:** Thêm `exceljs`; endpoint mẫu trả MIME OpenXML và tên `.xlsx`; client chỉ nhận `.xlsx`, đọc năm cột rồi tiếp tục validation/ownership/UPSERT hiện hữu. Giá trị `null` vẫn là ô trống, không đổi thành 0.
- **Status:** APPROVED
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng.

## DEC-102 — Lấy doanh số khách hàng theo tháng từ AMIS CRM report 44/0

- **Date:** 2026-10-05
- **Decision:** Lưu report 44 trong `misa_report44_customer_monthly_sales`, khóa `(period_month, customer_code)`; Sales chọn `salesMonth` và chỉ xem mã khách thuộc danh sách của mình qua RLS.
- **Reason:** Report 44 là nguồn doanh số lịch sử theo tháng, trong khi report 119 là danh bạ phụ trách.
- **Alternatives:** Ghép theo tên hoặc ghi đè `order_sales` report 119 bị loại vì không bền vững và lệch kỳ.
- **Impact:** Thêm migration, script đồng bộ, service report 44, bộ chọn tháng và policy ownership.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng.


## DEC-102 — Cảnh báo khách hàng chưa mua hàng hoặc chưa được chăm sóc

- **Date:** 2026-10-01
- **Decision:** Theo yêu cầu người dùng, thêm hai ô đếm độc lập ở đầu danh sách khách hàng Admin/Sales: `days_without_purchase >= 30`; `last_visit_date` từ 30 ngày trở lên hoặc chưa có ngày ghé thăm. Người dùng xác nhận tính ngày ghé thăm trống, hoãn cảnh báo cam kết dưới 40%.
- **Reason:** Giúp nhận biết và mở danh sách khách cần liên hệ ngay, không dò từng trang.
- **Alternatives:** Đếm trên trang hiện tại bị loại vì thiếu khách; yêu cầu đồng thời cả hai điều kiện bị loại vì hai ô thể hiện hai nhóm riêng. Một khách có thể nằm trong cả hai nhóm.
- **Impact:** Đếm HEAD exact trên toàn bộ nhân viên/tháng, danh sách lọc server-side trước phân trang; cùng điều kiện SQL cho count và danh sách. Ngày chăm sóc lấy hôm nay Việt Nam cho tháng hiện tại, cuối tháng cho tháng lịch sử. Số ngày chưa mua dùng snapshot MISA đang xem. Không đổi schema/RLS, không ghi dữ liệu, không đổi cam kết. Badge mua hàng đỏ từ đúng 30 ngày (thay ngưỡng cũ >30).
- **Status:** APPROVED — yêu cầu và xác nhận của người dùng trong phiên.


## DEC-103 — Mở danh sách từ ô nhóm doanh số khách hàng

- **Date:** 2026-10-01
- **Decision:** A/B/C/D là liên kết lọc danh sách server-side cho Admin và Sales, trên mọi kích thước màn hình. URL `group` chỉ chấp nhận A/B/C/D. Click nhóm reset trang/tìm kiếm/cảnh báo; thao tác tìm kiếm và phân trang sau đó giữ nhóm. Có quay về tất cả.
- **Reason:** Người dùng muốn xem cụ thể khách nào thuộc từng nhóm.
- **Alternatives:** Lọc trên 10 dòng hiện tại bị loại vì không khớp số đếm; modal riêng bị loại vì không tái sử dụng tìm kiếm/phân trang.
- **Impact:** Dùng một điều kiện chung cho count và rows. D gồm null/<=0 đúng helper phân nhóm hiện có. Index prefix tháng/nhân viên hiện hữu phục vụ truy vấn; không đổi schema/quyền/ngưỡng nhóm.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng.

## DEC-104 — Thay nhân sự telesale Giao bằng Hải

- **Date:** 2026-10-07
- **Decision:** Thay ánh xạ vận hành `Giao - Kế Toán bán hàng → Trần Thị Quỳnh Giao → VP-TLS-003` bằng `Hải TeleSale → Đặng Thanh Hải → VP-TLS-004` trong tập đồng bộ SaleWork ngày/tháng, ghép KPI AMIS, ghép CRM Report 70 và mã trên ảnh telesale.
- **Reason:** Người dùng xác nhận Trần Thị Quỳnh Giao đã nghỉ việc và vị trí hiện tại do Đặng Thanh Hải tiếp quản với tài khoản/mã nguồn mới.
- **Alternatives:** Chuẩn hóa `Hải TeleSale` về khóa snapshot cũ của Giao bị loại vì đây là hai nhân sự khác nhau và sẽ làm sai lịch sử; giữ đồng thời hai người trong tập hiện tại bị loại vì job sẽ tiếp tục yêu cầu tài khoản đã nghỉ.
- **Impact:** Lượt đồng bộ mới chỉ yêu cầu và ghi `Hải TeleSale`; số tháng lấy từ dòng AMIS `Đặng Thanh Hải`; số cuộc gọi CRM lấy mã `VP-TLS-004`. Snapshot cũ của Giao không bị sửa hoặc xóa nhưng không tham gia báo cáo hiện tại.
- **Status:** APPROVED — yêu cầu và thông tin nguồn do người dùng xác nhận trực tiếp.
## DEC-105 — Báo cáo Cô Thy chỉ dùng dữ liệu SaleWork

- **Date:** 2026-10-07
- **Decision:** Thêm tài khoản `Cô Thy` vào tập đồng bộ SaleWork hằng ngày và xuất ảnh cuối ngày cùng Hải TeleSale, Nguyễn Thị Như Quỳnh. Báo cáo Cô Thy chỉ hiển thị sáu chỉ số SaleWork; không ánh xạ nhân viên AMIS, không cộng snapshot cuộc gọi CRM và không dựng các khối doanh số/doanh thu/đơn hàng MISA. Không thêm Cô Thy vào snapshot SaleWork tháng.
- **Reason:** Người dùng yêu cầu báo cáo cuối ngày cho Cô Thy nhưng dữ liệu nghiệp vụ của nhân sự này chỉ đến từ SaleWork.
- **Alternatives:** Ghép AMIS như Hải/Quỳnh bị loại vì sai nguồn; hiển thị các ô AMIS bằng dấu gạch bị loại vì tạo nội dung không cần thiết trên ảnh.
- **Impact:** Tập đồng bộ ngày tăng từ 9 lên 10 tài khoản; API và trang Admin tự nhận thêm báo cáo sau lượt sync SaleWork thành công. Không đổi schema, RLS hay API contract.
- **Status:** APPROVED
## DEC-106 — Snapshot Pancake chỉ ghi qua RPC worker và chỉ Admin đọc

- **Date:** 2026-10-08
- **Decision:** Lưu tổng ngày và chi tiết nguồn Pancake trong hai bảng force-RLS. Admin đọc bằng server client chịu RLS. GitHub Actions service role không có quyền bảng trực tiếp, chỉ execute RPC `upsert_pancake_daily_report` kiểm tra tổng nguồn và thay snapshot nguyên tử.
- **Reason:** Website cần nguồn bền vững thay cho artifact GitHub; đồng thời API key Pancake và service-role key không được đi vào client hoặc trở thành đường đọc dữ liệu bỏ qua RLS.
- **Alternatives:** Đọc artifact GitHub từ website bị loại vì không phải datastore và cần thêm GitHub credential; cấp DML bảng cho service role bị loại vì mở quyền rộng; gọi Pancake trực tiếp khi render bị loại vì chậm, lộ bề mặt secret và không giữ lịch sử.
- **Impact:** Thêm migration, RPC, workflow sync, service/query/UI và RLS test. Đơn hoàn ngày cũ được cập nhật khi lịch 08:00 chạy lại hôm qua.
- **Status:** APPROVED — người dùng yêu cầu nối dữ liệu Pancake thật vào module Sàn TMĐT.

## DEC-107 — Ảnh Sàn TMĐT dùng RPC chỉ-đọc cho automation

- **Date:** 2026-10-08
- **Decision:** Thêm `Nguyễn Ngọc Triết` vào danh sách account của `/api/salework/report-image`. Sau khi route xác thực `SALEWORK_REPORT_API_KEY`, nhánh này gọi RPC security-definer `get_latest_pancake_report_image` bằng service role để đọc đúng snapshot Pancake mới nhất; RPC chỉ trả báo cáo tổng và nguồn, chỉ cấp EXECUTE cho `service_role`. Nhánh này không gọi logic SaleWork.
- **Reason:** n8n không có cookie/JWT Admin nên server client chịu RLS không thể đọc snapshot Admin-only. Cần một đường đọc tối thiểu, được khóa bởi API key ở route và quyền EXECUTE ở database, mà không cấp SELECT bảng hay mở policy cho anon.
- **Alternatives:** Cấp SELECT cho `service_role` hoặc anon bị loại vì mở quyền bảng; gọi Pancake trực tiếp khi render bị loại vì chậm và phụ thuộc secret nguồn; tạo luồng n8n riêng bị loại theo yêu cầu người dùng.
- **Impact:** `lib/supabase/admin.ts` có thêm factory hẹp cho đúng route automation; hai bảng Pancake vẫn force-RLS và `service_role` vẫn không có SELECT/DML trực tiếp. Ảnh dùng cùng kích thước PNG 1080×1920, header và `Cache-Control: no-store` như ảnh SaleWork.
- **Status:** APPROVED — yêu cầu trực tiếp của người dùng trong phiên.

## DEC-108 — Phiếu minh chứng chăm sóc tách khỏi snapshot MISA

- **Date:** 2026-10-09
- **Decision:** Lưu phiếu chăm sóc và metadata ảnh trong hai bảng force-RLS riêng; ảnh private lưu Cloudinary. Sales chỉ tạo phiếu cho khách MISA thuộc mình, Admin duyệt hoặc từ chối. Phiếu APPROVED có `care_date` trong cửa sổ 30 ngày sẽ loại khách khỏi cảnh báo cần chăm sóc.
- **Reason:** Snapshot report 119 bị thay thế mỗi lần đồng bộ; ghi trạng thái duyệt vào snapshot sẽ làm mất kết quả. Bảng nghiệp vụ riêng giữ lịch sử qua các lần sync.
- **Alternatives:** Sửa `last_visit_date` trong snapshot bị loại vì làm sai dữ liệu MISA và bị sync ghi đè; chỉ ẩn trên client bị loại vì count/phân trang sai; lưu ảnh base64 trong Postgres bị loại vì phình database.
- **Impact:** Thêm migration, generated types, Cloudinary server-only, Server Actions, hai route Sales/Admin, menu Admin, CTA trên danh sách khách và RLS test. Ba biến Cloudinary không mang prefix `NEXT_PUBLIC_`.
- **Status:** APPROVED — người dùng yêu cầu triển khai trong phiên.

## DEC-109 — Admin thu hồi phê duyệt chăm sóc

- **Date:** 2026-10-09
- **Decision:** Cho Admin chuyển phiếu `APPROVED → REVOKED` khi nhập lý do. Giữ `reviewed_by`/`reviewed_at` và ảnh, ghi thêm `revoked_by`/`revoked_at`/`revocation_reason`. Không cho thu hồi lần hai hoặc khôi phục phiếu đã thu hồi.
- **Reason:** Có thể duyệt nhầm minh chứng; xóa hoặc ghi đè lần duyệt làm mất dấu vết xử lý. Trạng thái `REVOKED` loại phiếu khỏi tập đã duyệt và hiển thị rõ cho Sales.
- **Alternatives:** Xóa phiếu bị loại vì mất lịch sử/ảnh; chuyển về `PENDING` bị loại vì che giấu lần duyệt và khiến Admin phải xử lý lại cùng minh chứng.
- **Impact:** Hai migration tiến tới, ràng buộc chuyển trạng thái tại DB, Server Action/Admin UI và RLS test. Phải áp migration trước khi deploy code.
- **Status:** APPROVED — người dùng yêu cầu trực tiếp.

## DEC-110 — Điều hướng Admin gọn trên điện thoại

- **Date:** 2026-10-09
- **Decision:** Header Admin tách tên người dùng và nhóm thao tác thành hai hàng dưới 640px. Bottom nav Admin chỉ hiển thị bốn mục chính (Tổng quan, Báo cáo, Sales, Chỉ tiêu) và nút Thêm; Đối chiếu, Tài khoản cùng các module phụ nằm trong panel Thêm. Sidebar desktop giữ nguyên.
- **Reason:** Sáu tab và ba nút header chen chúc ở màn hình điện thoại, khiến tên bị che và tab khó chạm.
- **Alternatives:** Giảm cỡ chữ hoặc để sáu tab bị loại vì vùng chạm quá hẹp; ẩn module Chỉ tiêu bị loại vì yêu cầu trước đó phải có lối vào trực tiếp.
- **Impact:** Chỉ thay đổi layout/navigation, không đổi quyền hay dữ liệu. Panel thông báo dùng chiều ngang màn hình nhỏ để không tràn mép.
- **Status:** APPROVED — đáp ứng phản hồi trực tiếp kèm ảnh chụp của người dùng.

## DEC-111 — Đồng bộ Pancake trong giờ làm việc

- **Date:** 2026-10-09
- **Decision:** Chạy workflow Pancake lúc 09:00 và 17:00 giờ Việt Nam; cả hai lượt lấy ngày hiện tại theo UTC+7. Bỏ lịch 23:50 và lượt 08:00 chạy lại hôm qua.
- **Reason:** Admin cần xem số liệu trong giờ làm việc, không phải chờ tới gần nửa đêm.
- **Alternatives:** Giữ lượt 08:00 cập nhật ngày hôm qua bị loại vì không đáp ứng nhu cầu xem ngày hiện tại; thêm lượt thứ ba bị loại vì người dùng yêu cầu đúng hai mốc 09:00 và 17:00.
- **Impact:** Số liệu 09:00/17:00 là snapshot trong ngày, chưa phải chốt cuối ngày. Hoàn/hủy muộn của ngày cũ cần chạy lại thủ công theo ngày khi đối soát. Không đổi schema, API hay quyền.
- **Status:** APPROVED — người dùng yêu cầu trực tiếp.

## DEC-112 — Lượt dự phòng và cảnh báo lỗi cho lịch Pancake

- **Date:** 2026-10-09
- **Decision:** Giữ hai mốc chính 09:00 và 17:00, thêm lượt dự phòng 09:10 và 17:10. Bốn lượt đều lấy ngày hiện tại theo UTC+7 và UPSERT cùng khóa `(report_date, shop_id)`. Khi một workflow đã được tạo nhưng thất bại, gửi cảnh báo Telegram kèm liên kết run nếu hai secret Telegram đã được cấu hình.
- **Reason:** Lượt 17:00 ngày 09/10/2026 không được GitHub Actions enqueue dù workflow active trên nhánh mặc định; chỉ đặt cron chính không đủ khả năng tự phục hồi hoặc báo động.
- **Alternatives:** Tiếp tục chỉ hai cron bị loại vì không có dự phòng; Windows Task Scheduler bị loại làm cơ chế chính vì phụ thuộc máy người dùng luôn bật; cron/server chuyên dụng được hoãn vì cần thêm hạ tầng và chi phí vận hành.
- **Impact:** Có thể đồng bộ hai lần trong mỗi khung giờ, nhưng RPC hiện hữu là UPSERT snapshot nên không cộng trùng. GitHub Actions vẫn là best-effort; lượt dự phòng giảm rủi ro chứ không tạo bảo đảm tuyệt đối. Không đổi schema, RLS, API hay dữ liệu nghiệp vụ.
- **Status:** APPROVED — người dùng yêu cầu triển khai trực tiếp sau khi xác nhận lượt 17:00 bị bỏ.

## DEC-113 — Supabase Cron là scheduler chính cho Pancake

- **Date:** 2026-10-10
- **Decision:** Chuyển lịch 09:00/17:00 Việt Nam sang Supabase Cron (`0 2 * * *`, `0 10 * * *`) gọi Edge Function `pancake-sync`. API key nằm trong Edge Function Secrets; URL và service credential của lời gọi Cron nằm trong Supabase Vault. GitHub Actions chỉ giữ `workflow_dispatch` để chạy tay, không còn `schedule`.
- **Reason:** GitHub đã bỏ cả lượt 09:00/09:10 ngày 10/10 và trì hoãn lượt 17:10 ngày trước tới 23:38. Thêm cron dự phòng trên cùng scheduler không tạo độc lập lỗi. Supabase Cron có lịch sử job trong database và chạy hoàn toàn trên cloud.
- **Alternatives:** Windows Task Scheduler bị loại vì phụ thuộc máy cá nhân; tiếp tục GitHub cron bị loại sau bằng chứng production; Vercel Hobby bị loại vì chỉ chạy một lần/ngày và có thể chạy bất kỳ lúc nào trong giờ.
- **Impact:** Thêm Edge Function TypeScript, `pg_cron`, `pg_net`, hai Vault secret và hai cron job. Function chỉ nhận service key, gọi RPC UPSERT hiện hữu và không cấp DML bảng cho service role. GitHub workflow vẫn dùng được khi cần đối soát thủ công.
- **Status:** APPROVED — người dùng yêu cầu giải pháp cloud không phụ thuộc máy cá nhân.

## DEC-114 — Hạt Dẻ nhận snapshot CUKCUK qua webhook n8n

- **Date:** 2026-10-11
- **Decision:** Lưu snapshot thương hiệu Hạt Dẻ Ông Lý trong hai bảng `hatde_snapshots` và `hatde_branch_snapshots`. n8n gọi `POST /api/n8n/hatde-snapshot` bằng header `x-gustino-token`; route so sánh timing-safe với `N8N_REPORT_WEBHOOK_TOKEN`, validate Zod, tự tính tổng và gọi duy nhất RPC `upsert_hatde_snapshot`. Chỉ Admin đọc dữ liệu qua session client chịu RLS tại `/admin/hatde`.
- **Reason:** Workflow ngoài không có session trình duyệt nhưng vẫn cần ghi idempotent; quyền RPC hẹp giữ service role không có DML trực tiếp trên bảng. Dữ liệu Hạt Dẻ độc lập với báo cáo BikeForce hiện hữu.
- **Alternatives:** Cấp INSERT/UPDATE trực tiếp cho service role bị loại vì mở quyền quá rộng; cho n8n dùng tài khoản Admin bị loại vì khó vận hành và trộn session người dùng với machine-to-machine; tạo thư viện mới bị loại vì stack hiện tại đã đủ.
- **Impact:** Thêm một migration, một biến môi trường server-only, route n8n, service/query, trang Admin và mục sidebar/menu Thêm. Migration phải được người dùng tự chạy trước; sau đó regenerate `types/database.types.ts`. Không có chức năng tạo ảnh/poster.
- **Status:** APPROVED — người dùng yêu cầu trực tiếp.

## DEC-115 — Hạt Dẻ giữ đủ chi nhánh có doanh thu và giao dịch bằng 0

- **Date:** 2026-10-11
- **Decision:** `upsert_hatde_snapshot` chấp nhận 1–6 chi nhánh có `revenue >= 0` và `transactions >= 0`, bao gồm trường hợp cả hai bằng 0. Webhook giữ nguyên các dòng này khi tự tính tổng và lưu; trang Admin hiển thị `0 VND` và `0 giao dịch`.
- **Reason:** Snapshot phải phản ánh đủ sáu chi nhánh, kể cả chi nhánh chưa phát sinh. Điều kiện RPC cũ loại 0/0 làm `branch_count` lệch độ dài JSON và gây lỗi dù tổng đúng.
- **Alternatives:** Tiếp tục bỏ dòng 0/0 bị loại vì làm mất chi nhánh; lưu giá trị giả bị loại vì sai dữ liệu nguồn; sửa migration cũ bị loại vì migration đã áp dụng.
- **Impact:** Thêm migration tiến tới `20261011130000_allow_zero_hatde_branches.sql` dùng `CREATE OR REPLACE FUNCTION`; không đổi bảng, CHECK, RLS hay quyền. Giữ allowlist, chống trùng, biên 1–6, số không âm và tổng khớp.
- **Status:** APPROVED — người dùng yêu cầu trực tiếp.
## DEC-116 — Xuất PNG bảng thi đua Hạt Dẻ bằng canvas server-side

- **Date:** 2026-10-11
- **Decision:** Thêm `GET /api/hatde/board/image`, render trực tiếp ảnh 1080×1320 bằng `@napi-rs/canvas` và nền `nenhatde.png`; middleware miễn session đúng pathname này, route tự xác thực header `x-api-key` với secret `HATDE_BOARD_IMAGE_API_KEY`. Cấp `SELECT` hẹp cho `service_role` trên hai bảng Hạt Dẻ để route automation đọc snapshot mới nhất.
- **Reason:** n8n cần binary PNG hoàn chỉnh, không phụ thuộc viewport, cookie Admin hoặc browser screenshot.
- **Alternatives:** Chụp trang bằng Playwright bị loại vì nặng và dễ dính navigation; `next/og` bị loại vì khó tái sử dụng ảnh nền và bố cục canvas hiện có.
- **Impact:** Cần áp migration `20261011140000_hatde_image_automation_read.sql`, đặt secret mới và redeploy Vercel.
- **Status:** APPROVED

## DEC-117 — Tài chính sàn lấy từ Pancake analytics bằng API key

- **Date:** 2026-10-26
- **Decision:** Gọi `POST /api/v1/shops/{shop_id}/analytics/sale` trên `pos.pages.fm` bằng API key server-only, theo ngày Việt Nam và tách `Order.marketplace_id` thành Shopee/TikTok. Lưu snapshot tài chính riêng theo `(report_date, shop_id, marketplace_code)`. “Tiền sàn trả” dùng công thức khớp giao diện Pancake: `price - discount + marketplace_voucher - fee_marketplace`; giữ `cod` và `prepaid` riêng để đối soát.
- **Reason:** API đơn hàng chỉ có `total_price`, không đủ phí sàn/thực nhận/quảng cáo; endpoint analytics đã được kiểm chứng HTTP 200 bằng chính API key hiện hữu và trả đủ hai sàn.
- **Alternatives:** Dùng cookie `pos_jwt` bị loại vì ngắn hạn và đã lộ trong hội thoại; lấy trực tiếp API Shopee/TikTok bị hoãn vì Pancake đã tổng hợp đủ; suy ra phí từ đơn hàng bị loại vì sai quyết toán.
- **Impact:** Thêm bảng force-RLS, RPC upsert service-role-only, mở rộng Edge Function 09:00/17:00, service/view model/UI Admin và test. `ads_top_up` hiển thị đúng là “Tiền nạp quảng cáo”, không khẳng định là chi phí quảng cáo thực tiêu. Không cấp SELECT/DML bảng cho service role; Sales/anon không đọc được.
- **Image impact:** RPC ảnh trả thêm `financials`; ảnh 9:16 thêm khối bốn chỉ số tài chính và bỏ hai ô Ads cũ để nhãn trên ảnh khớp nguồn dữ liệu đã xác minh.

### DEC-121 — Ghi lịch sử từng lần nạp Ads TikTok/Shopee
- **Date:** 2026-11-06
- **Decision:** Form Admin nhận khoản tiền nạp thêm; giữ tổng lũy kế và ghi atomically số trước, khoản nạp, số sau, thời điểm và người ghi vào lịch sử. Tổng đang có trở thành mốc mở đầu, không giả lập các lần nạp cũ.
- **Reason:** Người dùng cần đối chiếu mỗi lần tăng tiền nạp thay vì ghi đè một con số tổng.
- **Alternatives:** Tiếp tục sửa tổng thủ công; dựng lịch sử quá khứ từ tổng hiện tại.
- **Impact:** Thêm bảng force-RLS, cập nhật RPC, service/view model và UI Admin `/admin/ecommerce`.
- **Status:** APPROVED
- **Status:** APPROVED — người dùng yêu cầu triển khai trực tiếp.

## DEC-118 — Nền Halloween cho ba báo cáo được chọn

- **Date:** 2026-10-26
- **Decision:** Dùng `halloween-report-background.png` cho Nguyễn Ngọc Triết, Hải TeleSale và Nguyễn Thị Kim Hương; giữ nền hiện tại cho mọi tài khoản khác. Ánh xạ theo khóa account phía server/client để ảnh xem trước, n8n và nút xuất trực tiếp luôn giống nhau.
- **Reason:** Người dùng cung cấp ảnh nền mới và chỉ định đúng ba người cần thay.
- **Alternatives:** Thay nền toàn bộ báo cáo bị loại vì vượt phạm vi; so khớp tên hiển thị trong component bị loại vì dễ lệch khóa SaleWork.
- **Impact:** Thêm một asset 9:16 và helper chọn nền có unit test; không đổi dữ liệu, quyền hay API.
- **Status:** APPROVED — yêu cầu trực tiếp ngày 26/10/2026.

## DEC-119 — Số dư quảng cáo Shopee dùng snapshot và token riêng

- **Date:** 2026-11-03
- **Decision:** Power Automate Desktop đọc số dư tại Shopee Seller Center rồi gửi số nguyên VND tới Edge Function `shopee-balance-sync`. Function xác thực bằng `SHOPEE_BALANCE_SYNC_TOKEN`, ghi qua RPC `insert_shopee_ad_balance_snapshot`; báo cáo lấy snapshot Shopee mới nhất độc lập với TikTok.
- **Reason:** Endpoint hiện hữu chỉ dành cho TikTok. Dùng lại endpoint/token/bảng TikTok sẽ gắn sai nguồn dữ liệu; Power Automate hiện chỉ quản lý một tài khoản Shopee nên không cần tạo mã tài khoản giả.
- **Alternatives:** Gửi số Shopee vào `tiktok-balance-sync` bị loại vì sai nguồn; lưu trực tiếp từ client bằng service-role key bị loại vì làm lộ secret; ghép hai sàn vào một payload không định kiểu bị loại vì tăng nguy cơ ghi nhầm.
- **Impact:** Thêm bảng force-RLS Admin-only, RPC chỉ `service_role` được execute, Edge Function/token riêng, cập nhật RPC tổng hợp tài chính và test parser/RLS. Không cấp DML trực tiếp trên bảng cho `service_role`.
- **Status:** APPROVED — người dùng yêu cầu triển khai trực tiếp ngày 03/11/2026.

## DEC-120 — Danh bạ khách hàng lấy từ AMIS CRM “Tất cả khách hàng”

- **Date:** 2026-11-05.
- **Decision:** Tách script `amis:customers:sync` khỏi luồng báo cáo. Script dùng Chrome/profile AMIS đã đăng nhập, bắt request thực từ trang `/crm/account/list`, lấy mọi trang qua UI và xác minh số dòng khớp tổng footer cùng ID duy nhất trước khi ghi. Điện thoại lấy từ trường response `OfficeTel`. Ghi qua RPC atomic vào `customers` bằng khóa hiện hữu `('MISA', ID)`; `--dry-run` chỉ đọc.
- **Reason:** Danh bạ cần lấy từ AMIS CRM “Tất cả khách hàng”; Report 119 là luồng báo cáo doanh thu/nhân viên và không đại diện cho toàn bộ CRM.
- **Alternatives:** Dùng Report 119 làm danh bạ hoặc đoán body/field của API — không đạt nguồn/phạm vi đã xác nhận; gọi API bằng token riêng — bỏ qua request/filter thật của giao diện.
- **Impact:** Thêm RPC `sync_operational_customers_from_amis_crm` chỉ `service_role` được EXECUTE. Không đổi luồng Report 119, không xóa bản ghi vắng nguồn. CRM response `Total` thực tế là 0 trong khi footer giao diện báo 3.423; worker đối chiếu số hàng gom với tổng footer, dừng nếu không khớp.
- **Status:** APPROVED.

## DEC-121 — Giữ nguyên điện thoại AMIS CRM không hợp lệ ở cột thô

- **Date:** 2026-11-05.
- **Decision:** Thêm `customers.phone_raw` để giữ nguyên nội dung `OfficeTel`. Chỉ ghi `customers.phone` khi giá trị chuẩn hóa có 9–15 chữ số; các giá trị khác không bị cắt hoặc bỏ mà được lưu ở `phone_raw`.
- **Reason:** Snapshot CRM có 198 giá trị vượt constraint độ dài hiện tại. Cần bảo toàn nguồn mà không làm hỏng `normalized_phone` và các truy vấn đang dựa trên số điện thoại hợp lệ.
- **Alternatives:** Cắt số/đoán cách tách nhiều số; bỏ các giá trị lỗi; nới constraint hiện hữu. Các phương án này làm mất hoặc thay đổi dữ liệu, hoặc làm suy yếu quy tắc dữ liệu đang dùng.
- **Impact:** Migration bổ sung cột và thay thế thân RPC CRM; worker gửi cả `phone` hợp lệ lẫn `phone_raw`. Migration phải được áp dụng trước khi chạy sync. Report 119 không đổi.
- **Status:** APPROVED theo lựa chọn của người dùng ngày 2026-11-05.
## DEC-122 — Chuẩn định danh khách hàng và mã alias sản phẩm

- **Date:** 2026-11-06.
- **Decision:** Mã khách MISA là khóa định danh chuẩn; khách SaleWork/Zalo chỉ được đề xuất khi `normalized_phone` trùng chính xác và Admin phải duyệt liên kết từng bản ghi. Không tự gộp khách. Mã sản phẩm MISA là mã chuẩn; màu và size xác định biến thể. Mã khác nguồn là alias được Admin gán vào biến thể MISA cùng màu/size.
- **Reason:** Cần đối chiếu chéo nguồn mà vẫn bảo toàn ID nguồn, đơn hàng, công nợ và lịch sử chăm sóc hiện có.
- **Alternatives:** Gộp/xóa record trùng hoặc tự ghép gần đúng theo tên/số điện thoại một phần bị loại vì có thể làm mất lịch sử hoặc nối nhầm người/sản phẩm.
- **Impact:** Migration thêm hai bảng force-RLS, RPC Admin-only có kiểm tra lại điều kiện và audit; `/admin/master-data` cung cấp danh sách duyệt. Không thay đổi luồng đồng bộ nguồn hiện tại.
- **Status:** APPROVED — người dùng yêu cầu triển khai ngày 2026-11-06.

## DEC-123 — Hiển thị toàn bộ khách cần rà soát định danh

- **Date:** 2026-11-06.
- **Decision:** Bên dưới danh sách khớp chính xác, hiển thị toàn bộ khách SaleWork/Zalo chưa liên kết và chưa có khách MISA đủ điều kiện khớp số chính xác. Cho phép gợi ý MISA theo cùng 7 số điện thoại cuối hoặc tên sau chuẩn hóa để Admin đối chiếu thủ công; không tự liên kết và không cho duyệt gợi ý gần khớp. Điều kiện ghi của DEC-122 giữ nguyên.
- **Reason:** Danh sách chỉ có exact match chưa cho thấy những bản ghi thiếu số, số chưa đồng nhất hoặc có thể cần rà soát.
- **Alternatives:** Tự nối theo số/tên gần giống bị loại vì có thể gắn nhầm người và làm sai các luồng sau này.
- **Impact:** Thêm RPC đọc Admin-only có phân trang, hiển thị cả điện thoại nguồn và gợi ý giới hạn; không sửa dữ liệu nguồn, RLS hay điều kiện RPC duyệt.
- **Status:** APPROVED theo yêu cầu người dùng ngày 2026-11-06.

## DEC-124 — Đồng bộ chăm sóc qua API giao diện SaleWork hiện có

- **Date:** 2026-11-16.
- **Decision:** Worker dùng phiên SaleWork hiện hữu, đọc API tài khoản/hội thoại/lịch sử đã quan sát trực tiếp. Tin phía tài khoản gửi (`uidFrom=0`) trong hội thoại riêng được ghi idempotent vào `care_logs` bằng RPC service-role-only. Ánh xạ sale dùng cấu hình chính xác; khách MISA dùng liên kết Admin đã duyệt theo DEC-122. View chịu RLS cung cấp ngày chăm sóc hiệu lực dùng chung cho count/filter/UI, giữ ngày ghé thăm MISA gốc.
- **Reason:** Báo cáo tổng hội thoại và danh bạ không có ngày chăm sóc từng khách; API giao diện đang hoạt động và đọc được tin nhắn riêng, không cần chờ hỗ trợ Open API.
- **Alternatives:** Chỉ dùng thời gian tin cuối sẽ tính nhầm tin khách gửi đến; tự ghép theo tên hoặc số điện thoại gần giống bị loại theo DEC-122; webhook mới cần quyền riêng và không tự cung cấp lịch sử.
- **Impact:** Thêm migration `20261116100000_salework_care_sync.sql`, worker có dry-run và bước lịch opt-in `SALEWORK_CARE_SYNC_ENABLED`. Không cấp DML bảng cho service role. Chưa tính cuộc gọi hoặc chứng minh người thao tác cụ thể trong tài khoản dùng chung. Mức khớp 95% phải được đối soát thực tế, chưa được tuyên bố đạt từ mẫu.
- **Status:** APPROVED về triển khai theo xác nhận tiếp tục của người dùng ngày 16/11/2026; nghiệm thu dữ liệu thực tế còn mở.

## DEC-125 — Hạt Dẻ nhận 77 OIK Q11 và đồng bộ danh mục chi nhánh

- **Date:** 2026-11-20.
- **Decision:** Bổ sung `77_oik_q11` và `bep_trung_tam` vào CHECK/RPC, giữ sáu mã SQL cũ; cho phép tập con 1–8 mã khác nhau. Thêm tên `77 OIK Q11` vào mapping ứng dụng. Giữ validation tổng, số không âm, dòng 0/0, atomic upsert và quyền hiện hữu.
- **Reason:** Payload sáu chi nhánh bị loại bởi allowlist SQL; Bếp trung tâm đã có trong ứng dụng nhưng chưa có migration SQL tương ứng trong repository. Code ứng dụng cũng chưa nhận mã 77 OIK Q11.
- **Alternatives:** Chỉ sửa RPC sẽ vẫn vướng CHECK bảng; bỏ allowlist làm mất kiểm soát mã. Bảng danh mục `hatde_branches` với FK và lookup động được đề xuất cho bước sau, chưa triển khai trong bản sửa này.
- **Impact:** Migration tiến tới `20261120030000_hatde_oik_q11_branch.sql`; đổi giới hạn DEC-115 từ sáu lên tám mã hợp lệ, không yêu cầu đủ tám dòng. Không đổi cột/chữ ký RPC/RLS/quyền. Cần deploy mapping website trước khi workflow ghi mã mới. Định nghĩa cloud cần đối chiếu vì người dùng cho biết Bếp trung tâm đã chạy được.
- **Status:** APPROVED về bản sửa theo yêu cầu người dùng; đã kiểm thử local, chưa áp production.

## DEC-130 — Đồng bộ AMIS theo nhân viên không phụ thuộc báo cáo Dashboard phụ

- **Date:** 2026-12-05.
- **Decision:** Sau khi đọc dữ liệu CRM/Kế toán, lỗi báo cáo tuổi nợ chỉ ghi cảnh báo và không làm `amis-harvest.ts` thất bại. Luồng ngày chạy `push_amis.py` trước Dashboard Report 26; lỗi Dashboard Report 26 được báo riêng và không hủy số nhân viên đã cập nhật.
- **Reason:** ngày 05/12 đã có 8 dòng công nợ tháng 12 nhưng bước tuổi nợ lỗi DOM 0 cột khiến harvester thoát mã 1, ảnh Sales không có toàn bộ khối MISA.
- **Alternatives:** để tuổi nợ chặn mọi dữ liệu AMIS bị loại vì làm mất số báo cáo chính; điền số tháng 11 vào ảnh tháng 12 bị loại vì sai kỳ; bỏ kiểm tra cấu trúc tuổi nợ bị loại vì có thể ghi số sai.
- **Impact:** chỉ đổi thứ tự/cách xử lý lỗi của worker local; không đổi schema, RLS, công thức KPI hoặc API ảnh. Lỗi phụ vẫn được ghi log để xử lý riêng (ISSUE-066).
- **Status:** APPROVED — yêu cầu khôi phục chỉ số ảnh ngày 05/12; chờ xác nhận số liệu tháng 12 sau lượt đồng bộ thực tế.

## DEC-131 — Ảnh bảng thi đua Hạt Dẻ nhận trực tiếp 10 chi nhánh từ n8n

- **Date:** 2026-12-06.
- **Decision:** Bổ sung POST `/api/hatde/board/image` dùng `x-api-key` hiện hữu, validate payload `p_*` đúng 10 `branch_code` nghiệp vụ và render PNG trực tiếp. Sắp xếp doanh thu giảm dần, giữ tổng doanh thu/tổng giao dịch/ngày giờ/tỷ lệ do n8n cung cấp; không đọc hoặc ghi DB. Mapping ảnh tách khỏi danh mục snapshot/RPC cũ. GET giữ để tương thích.
- **Reason:** n8n mới tổng hợp 7 chi nhánh CUKCUK và 3 Website Gustino, trong khi snapshot lưu DB/ảnh GET cũ chỉ có danh mục tối đa tám mã và thường hiển thị sáu hàng. Mã B001/B002 của CUKCUK không phải tên chi nhánh cần in.
- **Alternatives:** mở rộng bảng/RPC bị loại vì yêu cầu ảnh không cần lưu dữ liệu; tiếp tục GET snapshot cũ bị loại vì không bảo đảm đủ 10 chi nhánh mới; tính lại tổng/tỷ lệ bị loại vì n8n đã là nguồn số liệu của ảnh.
- **Impact:** thêm schema/view model riêng cho POST và chiều cao canvas 1810px với 10 hàng; không đổi schema, migration, webhook ghi snapshot, RLS hoặc module Website khác. Điều chỉnh badge trung tính và huy chương top 3 trên canvas dùng chung với GET.
- **Status:** APPROVED theo yêu cầu người dùng; chờ deploy và kiểm ảnh Production.

## DEC-132 — Hạng 1–3 của ảnh Hạt Dẻ hiển thị bằng số rõ ràng

- **Date:** 2026-12-06.
- **Decision:** Trên ảnh bảng thi đua, hạng 1, 2, 3 dùng số thường đặt giữa vòng tròn màu vàng, bạc, đồng. Bỏ nét huy chương và vương miện chồng lên ô thứ hạng; giữ màu phân biệt và xếp hạng tự động. Quyết định này cập nhật phần huy chương trong DEC-131 theo phản hồi trực tiếp của người dùng.
- **Reason:** Ảnh production cho thấy nét huy chương giống số 8 và chồng với hạng thật, gây hiểu sai thứ tự.
- **Alternatives:** sửa hình huy chương để giữ cả biểu tượng và số bị loại vì diện tích ô hạng nhỏ trên ảnh thu trong n8n; chỉ dùng màu và số rõ ràng dễ đọc hơn.
- **Impact:** chỉ đổi phần vẽ ô thứ hạng trên canvas dùng chung GET/POST; không đổi dữ liệu, API, kích thước ảnh, nguồn doanh thu hoặc module khác.
- **Status:** APPROVED theo phản hồi người dùng ngày 06/12/2026.

## DEC-133 — Ảnh bảng thi đua Hạt Dẻ nhận đúng 9 chi nhánh

- **Date:** 2026-12-06.
- **Decision:** Danh mục POST `/api/hatde/board/image` gồm 9 `branch_code` chính thức; bỏ `tong_hop_lotte` khỏi mapping, enum và mã bắt buộc. Số lượng yêu cầu và thông báo validation lấy từ `HATDE_BOARD_BRANCH_CODES.length`. Giữ nguyên JSON `p_*`, xác thực, ảnh, GET và nguyên tắc POST dựng trực tiếp từ n8n.
- **Reason:** n8n hiện gửi đúng 9 chi nhánh, nhưng hợp đồng 10 mã của DEC-131 trả HTTP 400 vì thiếu `tong_hop_lotte`; mã tổng hợp này không phải chi nhánh cần xếp hạng.
- **Alternatives:** tạo thêm dòng `tong_hop_lotte` giả trong n8n bị loại vì làm sai danh sách bảng thi đua; bỏ validation số lượng bị loại vì dễ xuất ảnh thiếu chi nhánh mà không báo lỗi.
- **Impact:** cập nhật phần số lượng/danh mục của DEC-131; ảnh POST 9 hàng cao 1080×1690, giữ thứ tự doanh thu và cả hàng 0 VND. Không đổi database, migration, RPC, webhook snapshot hoặc các module Website khác.
- **Status:** APPROVED theo yêu cầu trực tiếp của người dùng; chờ kiểm chứng production.
