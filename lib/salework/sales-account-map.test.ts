import { describe, expect, it } from 'vitest';

import {
  getSaleWorkAccountName,
  getSaleWorkAccountSelectionName,
  getSaleWorkDisplayName,
  getMergedSaleWorkAccountNames,
  isSaleWorkOnlyReportAccount,
  MONTHLY_TELESALE_SALEWORK_ACCOUNT_NAMES,
  MONTHLY_SALEWORK_ACCOUNT_NAMES,
  normalizeSaleWorkAccountName,
  SALES_SALEWORK_ACCOUNT_NAMES,
  TELESALE_SALEWORK_ACCOUNT_NAMES,
} from '@/lib/salework/sales-account-map';
import { getCrmCallEmployeeCode } from '@/lib/salework/crm-employee-map';
import { AMIS_EMPLOYEE_MAP } from '@/services/salework';

describe('getSaleWorkAccountName', () => {
  it.each([
    ['Ngô Thế San', 'Abraham San Miền Trung'],
    ['Nguyễn Minh Khải', 'Abraham Khải Hcm'],
    ['Nguyễn Trần Đăng Khoa', 'Tàu - MT'],
    ['Nguyễn Trần Hoàn Thiện', 'Abraham Nguyễn Thiện'],
    ['Phan Thành Khải', 'Abraham Khải Khánh Hoà'],
    ['Tô Kim Sang', 'Abraham Sang Miền Tây'],
    ['Võ Thanh Nhâm', 'Abraham Nhâm Miền Trung'],
    ['Võ Trí Tính', 'Abraham Bà Rịa - Vũng Tàu'],
    ['Dương Văn Thịnh', 'Abraham Thịnh Miền Trung'],
    ['Nguyễn Nhật Chỉnh', 'Nguyễn Nhật Chỉnh'],
  ])('ánh xạ %s sang %s', (salesName, accountName) => {
    expect(getSaleWorkAccountName(salesName)).toBe(accountName);
  });

  it('chấp nhận khoảng trắng thừa quanh tên hồ sơ', () => {
    expect(getSaleWorkAccountName('  Ngô Thế San  ')).toBe('Abraham San Miền Trung');
  });

  it('trả null khi Sales chưa được ánh xạ', () => {
    expect(getSaleWorkAccountName('Nhân viên chưa ánh xạ')).toBeNull();
  });

  it('đưa tài khoản của Nguyễn Minh Khải và Võ Thanh Nhâm vào tập đồng bộ ngày', () => {
    expect(SALES_SALEWORK_ACCOUNT_NAMES).toHaveLength(9);
    expect(SALES_SALEWORK_ACCOUNT_NAMES).toContain('Abraham Khải Hcm');
    expect(SALES_SALEWORK_ACCOUNT_NAMES).toContain('Abraham Nhâm Miền Trung');
    expect(SALES_SALEWORK_ACCOUNT_NAMES).toContain('Abraham Nhân Đồng Nai');
    expect(SALES_SALEWORK_ACCOUNT_NAMES).toContain('Nguyễn Nhật Chỉnh');
  });

  it('đưa Dương Văn Thịnh, Nguyễn Trần Đăng Khoa và Nguyễn Nhật Chỉnh vào tập tháng', () => {
    expect(SALES_SALEWORK_ACCOUNT_NAMES).not.toContain('Abraham Thịnh Miền Trung');
    expect(SALES_SALEWORK_ACCOUNT_NAMES).not.toContain('Tàu - MT');
    expect(MONTHLY_SALEWORK_ACCOUNT_NAMES).toHaveLength(11);
    expect(MONTHLY_SALEWORK_ACCOUNT_NAMES).toContain('Abraham Thịnh Miền Trung');
    expect(MONTHLY_SALEWORK_ACCOUNT_NAMES).toContain('Tàu - MT');
    expect(MONTHLY_SALEWORK_ACCOUNT_NAMES).toContain('Abraham Nhâm Miền Trung');
    expect(MONTHLY_SALEWORK_ACCOUNT_NAMES).toContain('Abraham Nhân Đồng Nai');
    expect(MONTHLY_SALEWORK_ACCOUNT_NAMES).toContain('Nguyễn Nhật Chỉnh');
  });

  it('gộp Khải MT với tài khoản Abraham Nhân Đồng Nai', () => {
    expect(getMergedSaleWorkAccountNames('Abraham Khải Khánh Hoà')).toEqual([
      'Abraham Khải Khánh Hoà',
      'Abraham Nhân Đồng Nai',
    ]);
    expect(getMergedSaleWorkAccountNames('Abraham San Miền Trung')).toEqual([
      'Abraham San Miền Trung',
    ]);
  });
});

describe('normalizeSaleWorkAccountName', () => {
  it.each([
    ['Hải TeleSale', 'Hải TeleSale'],
    ['(OFF)Hải TeleSale', 'Hải TeleSale'],
    ['(off) Abraham San Miền Trung ', 'Abraham San Miền Trung'],
    ['  (OFF)   Abraham Khải Hcm  ', 'Abraham Khải Hcm'],
    ['Vy Telesale', 'Abraham Kế Toán Bánhàng'],
    ['(OFF) Vy Telesale', 'Abraham Kế Toán Bánhàng'],
    ['Hằng Telesale', 'Thúy Hằng Abraham Bike'],
    ['(OFF) Hằng Telesale', 'Thúy Hằng Abraham Bike'],
    ['Chị Hương', 'Chị Hương'],
    ['Abraham Khải Miền Trung', 'Abraham Khải Khánh Hoà'],
    ['(OFF) Abraham Khải Miền Trung', 'Abraham Khải Khánh Hoà'],
    ['Khải MT', 'Abraham Khải Khánh Hoà'],
  ])('chuẩn hoá %s thành %s', (source, expected) => {
    expect(normalizeSaleWorkAccountName(source)).toBe(expected);
  });
});

describe('getSaleWorkAccountSelectionName', () => {
  it('chọn Vy Telesale nhưng giữ khóa snapshot kế toán cũ', () => {
    expect(getSaleWorkAccountSelectionName('Abraham Kế Toán Bánhàng')).toBe(
      'Vy Telesale',
    );
  });

  it('chọn Hằng Telesale nhưng lưu theo tên tài khoản SaleWork ổn định', () => {
    expect(getSaleWorkAccountSelectionName('Thúy Hằng Abraham Bike')).toBe('Hằng Telesale');
  });

  it('chọn nhãn mới của tài khoản Phan Thành Khải', () => {
    expect(getSaleWorkAccountSelectionName('Abraham Khải Khánh Hoà')).toBe(
      'Khải MT',
    );
  });

  it('giữ nguyên tài khoản không đổi nhãn', () => {
    expect(getSaleWorkAccountSelectionName('Abraham San Miền Trung')).toBe(
      'Abraham San Miền Trung',
    );
  });
});

describe('getSaleWorkDisplayName', () => {
  it('đổi nhãn báo cáo telesale sang Huỳnh Tố Vy nhưng giữ nguyên khóa SaleWork', () => {
    expect(getSaleWorkDisplayName('Abraham Kế Toán Bánhàng')).toBe('Huỳnh Tố Vy');
    expect(getSaleWorkDisplayName('Thúy Hằng Abraham Bike')).toBe('Nguyễn Thị Thúy Hằng');
    expect(getSaleWorkDisplayName('Abraham Khải Hcm')).toBe('Abraham Khải Hcm');
  });
});

describe('tài khoản báo cáo TeleSale', () => {
  it('giữ nguyên tài khoản SaleWork kế toán trong tập đồng bộ', () => {
    expect(TELESALE_SALEWORK_ACCOUNT_NAMES).toEqual([
      'Abraham Kế Toán Bánhàng',
      'Thúy Hằng Abraham Bike',
      'Cô Lê',
      'Cô Thy',
    ]);
    expect(TELESALE_SALEWORK_ACCOUNT_NAMES).not.toContain('Hải TeleSale');
  });

  it('đánh dấu Cô Lê và Cô Thy là báo cáo SaleWork-only', () => {
    expect(isSaleWorkOnlyReportAccount('Cô Lê')).toBe(true);
    expect(isSaleWorkOnlyReportAccount('Cô Thy')).toBe(true);
    expect(isSaleWorkOnlyReportAccount('Hải TeleSale')).toBe(false);
    expect(isSaleWorkOnlyReportAccount('Abraham Kế Toán Bánhàng')).toBe(false);
    expect(isSaleWorkOnlyReportAccount('Thúy Hằng Abraham Bike')).toBe(false);
  });

  it('không đưa Cô Lê và Cô Thy vào snapshot tháng', () => {
    expect(MONTHLY_TELESALE_SALEWORK_ACCOUNT_NAMES).toEqual([
      'Abraham Kế Toán Bánhàng',
      'Thúy Hằng Abraham Bike',
    ]);
    expect(MONTHLY_TELESALE_SALEWORK_ACCOUNT_NAMES).not.toContain('Hải TeleSale');
    expect(MONTHLY_TELESALE_SALEWORK_ACCOUNT_NAMES).not.toContain('Cô Lê');
    expect(MONTHLY_TELESALE_SALEWORK_ACCOUNT_NAMES).not.toContain('Cô Thy');
  });

  it('không ánh xạ Cô Lê và Cô Thy sang dữ liệu AMIS hoặc CRM', () => {
    expect(AMIS_EMPLOYEE_MAP['Cô Lê']).toBeUndefined();
    expect(getCrmCallEmployeeCode('Cô Lê')).toBeNull();
    expect(AMIS_EMPLOYEE_MAP['Cô Thy']).toBeUndefined();
    expect(getCrmCallEmployeeCode('Cô Thy')).toBeNull();
  });
});

describe('AMIS_EMPLOYEE_MAP', () => {
  it('ghép luồng SaleWork kế toán với số liệu AMIS và CRM của Huỳnh Tố Vy', () => {
    expect(AMIS_EMPLOYEE_MAP['Abraham Kế Toán Bánhàng']).toBe('Huỳnh Tố Vy');
    expect(getCrmCallEmployeeCode('Abraham Kế Toán Bánhàng')).toBe('VP-TLS-005');
  });

  it('ghép Hằng Telesale với đúng nhân viên AMIS và CRM VP-TLS-006', () => {
    expect(AMIS_EMPLOYEE_MAP['Thúy Hằng Abraham Bike']).toBe('Nguyễn Thị Thúy Hằng');
    expect(getCrmCallEmployeeCode('Thúy Hằng Abraham Bike')).toBe('VP-TLS-006');
  });

  it('ghép Hải TeleSale với đúng nhân viên AMIS mới và bỏ nhân viên đã nghỉ', () => {
    expect(AMIS_EMPLOYEE_MAP['Hải TeleSale']).toBe('Đặng Thanh Hải');
    expect(AMIS_EMPLOYEE_MAP['Giao - Kế Toán bán hàng']).toBeUndefined();
  });

  it('ghép tài khoản SaleWork của Võ Thanh Nhâm với đúng tên AMIS', () => {
    expect(AMIS_EMPLOYEE_MAP['Abraham Nhâm Miền Trung']).toBe('Võ Thanh Nhâm');
  });

  it('ghép Nguyễn Nhật Chỉnh với đúng nguồn SaleWork, AMIS và CRM', () => {
    expect(AMIS_EMPLOYEE_MAP['Nguyễn Nhật Chỉnh']).toBe('Nguyễn Nhật Chỉnh');
    expect(getCrmCallEmployeeCode('Nguyễn Nhật Chỉnh')).toBe('KD-MT4-003');
  });
});
