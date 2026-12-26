import { describe, expect, it } from 'vitest';

import {
  CHRISTMAS_REPORT_BACKGROUND_PATH,
  DEFAULT_REPORT_BACKGROUND_PATH,
  getSaleWorkReportBackgroundPath,
  HALLOWEEN_REPORT_BACKGROUND_PATH,
  isChristmasReportAccount,
  isHalloweenReportAccount,
  resolveReportAccountName,
} from '@/lib/reports/salework-image-accounts';

describe('nền ảnh báo cáo theo tài khoản', () => {
  it.each(['Abraham Kế Toán Bánhàng', 'Thúy Hằng Abraham Bike', 'Trịnh Vũ Phương Uyên'])(
    'dùng nền Noel cho %s',
    (accountName) => {
      expect(getSaleWorkReportBackgroundPath(accountName)).toBe(CHRISTMAS_REPORT_BACKGROUND_PATH);
      expect(isChristmasReportAccount(accountName)).toBe(true);
    },
  );

  it('đổi tên người phụ trách sàn cũ sang người mới, giữ nguyên tài khoản khác', () => {
    expect(resolveReportAccountName('Nguyễn Ngọc Triết')).toBe('Trịnh Vũ Phương Uyên');
    expect(resolveReportAccountName('Cô Lê')).toBe('Cô Lê');
    expect(resolveReportAccountName('')).toBe('');
  });

  it('giữ nền cũ cho tài khoản SaleWork-only ngoài phạm vi', () => {
    expect(getSaleWorkReportBackgroundPath('Cô Lê')).toBe(DEFAULT_REPORT_BACKGROUND_PATH);
    expect(isChristmasReportAccount('Cô Lê')).toBe(false);
  });

  it('giữ nền mặc định cho tài khoản Sales khác', () => {
    expect(getSaleWorkReportBackgroundPath('Abraham San Miền Trung')).toBe(DEFAULT_REPORT_BACKGROUND_PATH);
    expect(isChristmasReportAccount('Abraham San Miền Trung')).toBe(false);
  });

  it('giữ nền Halloween cho Hải', () => {
    expect(isHalloweenReportAccount('Hải TeleSale')).toBe(true);
    expect(HALLOWEEN_REPORT_BACKGROUND_PATH).not.toBe(CHRISTMAS_REPORT_BACKGROUND_PATH);
    expect(getSaleWorkReportBackgroundPath('Hải TeleSale')).toBe(HALLOWEEN_REPORT_BACKGROUND_PATH);
  });
});
