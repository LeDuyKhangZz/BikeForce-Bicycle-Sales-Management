/**
 * Ánh xạ tên hồ sơ Sales của BikeForce sang tên tài khoản Zalo trên SaleWork.
 *
 * Hai hệ thống không dùng cùng một tên hiển thị nên không được suy đoán bằng
 * cách tách họ tên hoặc tìm gần đúng. Tên chưa có trong danh sách trả về `null`.
 */
const SALES_SALEWORK_ACCOUNT_MAP: Readonly<Record<string, string>> = {
  'Ngô Thế San': 'Abraham San Miền Trung',
  'Nguyễn Minh Khải': 'Abraham Khải Hcm',
  'Nguyễn Trần Đăng Khoa': 'Tàu - MT',
  'Nguyễn Trần Hoàn Thiện': 'Abraham Nguyễn Thiện',
  'Phan Thành Khải': 'Abraham Khải Khánh Hoà',
  'Tô Kim Sang': 'Abraham Sang Miền Tây',
  'Võ Thanh Nhâm': 'Abraham Nhâm Miền Trung',
  'Võ Trí Tính': 'Abraham Bà Rịa - Vũng Tàu',
  'Dương Văn Thịnh': 'Abraham Thịnh Miền Trung',
  // SaleWork dùng đúng tên nhân viên, không có tiền tố Abraham.
  'Nguyễn Nhật Chỉnh': 'Nguyễn Nhật Chỉnh',
};

const SALEWORK_DISPLAY_NAME_MAP: Readonly<Record<string, string>> = {
  // Giữ nguyên tài khoản SaleWork lịch sử; chỉ đổi người đang sử dụng luồng này.
  'Abraham Kế Toán Bánhàng': 'Huỳnh Tố Vy',
  'Thúy Hằng Abraham Bike': 'Nguyễn Thị Thúy Hằng',
};

/** Các tài khoản TeleSale cần xuất báo cáo cuối ngày từ SaleWork. */
export const TELESALE_SALEWORK_ACCOUNT_NAMES: readonly string[] = [
  'Abraham Kế Toán Bánhàng',
  'Thúy Hằng Abraham Bike',
  'Cô Lê',
  'Cô Thy',
];

/** Tập TeleSale cần snapshot tháng; Cô Lê và Cô Thy chỉ có báo cáo cuối ngày. */
export const MONTHLY_TELESALE_SALEWORK_ACCOUNT_NAMES: readonly string[] = [
  'Abraham Kế Toán Bánhàng',
  'Thúy Hằng Abraham Bike',
];

/** Tài khoản chỉ dùng số liệu SaleWork, không ghép CRM MISA AMIS. */
const SALEWORK_ONLY_REPORT_ACCOUNT_NAMES: ReadonlySet<string> = new Set(['Cô Lê', 'Cô Thy']);

const SALEWORK_ACCOUNT_SELECTION_NAME_MAP: Readonly<Record<string, string>> = {
  // SaleWork đã đổi nhãn tài khoản; giữ khóa snapshot cũ để không tách lịch sử.
  'Abraham Kế Toán Bánhàng': 'Vy Telesale',
  'Thúy Hằng Abraham Bike': 'Hằng Telesale',
  'Abraham Khải Khánh Hoà': 'Khải MT',
};

const SALEWORK_ACCOUNT_CANONICAL_NAME_MAP: Readonly<Record<string, string>> = {
  'Vy Telesale': 'Abraham Kế Toán Bánhàng',
  'Hằng Telesale': 'Thúy Hằng Abraham Bike',
  'Abraham Khải Miền Trung': 'Abraham Khải Khánh Hoà',
  'Khải MT': 'Abraham Khải Khánh Hoà',
};

const SALEWORK_MERGED_ACCOUNT_NAMES: Readonly<Record<string, readonly string[]>> = {
  // Khải MT hiện phụ trách đồng thời hai tài khoản; giữ khóa lịch sử làm khóa báo cáo chính.
  'Abraham Khải Khánh Hoà': ['Abraham Khải Khánh Hoà', 'Abraham Nhân Đồng Nai'],
};

/**
 * SaleWork thêm tiền tố `(OFF)` vào tên hiển thị khi tài khoản đang nghỉ.
 * Đây chỉ là trạng thái tức thời, không phải một tài khoản khác, nên phải bỏ
 * tiền tố trước khi đối chiếu và lưu snapshot để không tạo hai dòng cho một người.
 */
export function normalizeSaleWorkAccountName(accountName: string): string {
  const normalized = accountName.trim().replace(/^\(OFF\)\s*/i, '').trim();
  return SALEWORK_ACCOUNT_CANONICAL_NAME_MAP[normalized] ?? normalized;
}

export function getSaleWorkAccountSelectionName(accountName: string): string {
  return SALEWORK_ACCOUNT_SELECTION_NAME_MAP[accountName] ?? accountName;
}

/** Danh sách tài khoản phải được script SaleWork chọn để dữ liệu luôn được đồng bộ. */
// Giữ nguyên tập đồng bộ NGÀY đã vận hành; Dương và Khoa chỉ được thêm vào
// snapshot THÁNG theo yêu cầu, tránh thay đổi điều kiện đủ và dữ liệu báo cáo hằng ngày.
export const SALES_SALEWORK_ACCOUNT_NAMES: readonly string[] = [
  'Abraham San Miền Trung',
  'Abraham Khải Hcm',
  'Abraham Nguyễn Thiện',
  'Abraham Khải Khánh Hoà',
  'Abraham Nhân Đồng Nai',
  'Abraham Sang Miền Tây',
  'Abraham Nhâm Miền Trung',
  'Abraham Bà Rịa - Vũng Tàu',
  'Nguyễn Nhật Chỉnh',
];

/** Tập Sales cần snapshot tháng cho màn Tổng kết tháng. */
export const MONTHLY_SALEWORK_ACCOUNT_NAMES: readonly string[] = Object.values(
  SALES_SALEWORK_ACCOUNT_MAP,
).concat('Abraham Nhân Đồng Nai');

export function getSaleWorkAccountName(salesFullName: string): string | null {
  return SALES_SALEWORK_ACCOUNT_MAP[salesFullName.trim()] ?? null;
}

/** Chỉ ánh xạ ngược các tên đã cấu hình; không đoán nhân viên theo tên gần giống. */
export function getSalesNameForSaleWorkAccount(names: readonly string[]): string | null {
  const normalized = new Set(names.map(normalizeSaleWorkAccountName));
  const matches = Object.entries(SALES_SALEWORK_ACCOUNT_MAP).filter(([, account]) =>
    getMergedSaleWorkAccountNames(account).some((name) => normalized.has(normalizeSaleWorkAccountName(name))),
  );
  return matches.length === 1 ? matches[0]?.[0] ?? null : null;
}

/** Các tài khoản nguồn được cộng vào cùng một báo cáo SaleWork. */
export function getMergedSaleWorkAccountNames(accountName: string): readonly string[] {
  return SALEWORK_MERGED_ACCOUNT_NAMES[accountName] ?? [accountName];
}

/** Đổi nhãn giao diện nhưng giữ nguyên account name làm khóa truy vấn SaleWork. */
export function getSaleWorkDisplayName(accountName: string): string {
  return SALEWORK_DISPLAY_NAME_MAP[accountName] ?? accountName;
}

export function isSaleWorkOnlyReportAccount(accountName: string): boolean {
  return SALEWORK_ONLY_REPORT_ACCOUNT_NAMES.has(accountName);
}
