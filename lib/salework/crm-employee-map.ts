const CRM_CALL_EMPLOYEE_CODE_BY_ACCOUNT: Readonly<Record<string, string>> = {
  'Abraham Kế Toán Bánhàng': 'VP-TLS-005',
  'Thúy Hằng Abraham Bike': 'VP-TLS-006',
  'Hải TeleSale': 'VP-TLS-004',
  'Nguyễn Nhật Chỉnh': 'KD-MT4-003',
};

/** Nối chính xác tài khoản SaleWork với mã nhân viên của AMIS CRM Report 70. */
export function getCrmCallEmployeeCode(accountName: string): string | null {
  return CRM_CALL_EMPLOYEE_CODE_BY_ACCOUNT[accountName] ?? null;
}
