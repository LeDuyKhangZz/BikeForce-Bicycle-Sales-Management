import { describe, expect, it } from 'vitest';

import {
  drawEcommerceReportCard,
  type EcommerceCanvas2DLike,
} from '@/lib/reports/ecommerce-report-card';
import {
  buildSaleWorkReportImageUrl,
  ECOMMERCE_REPORT_ACCOUNT,
  ECOMMERCE_REPORT_EMPLOYEE_CODE,
} from '@/lib/reports/salework-image-accounts';

function recordingContext(): { context: EcommerceCanvas2DLike; texts: string[] } {
  const texts: string[] = [];
  return {
    texts,
    context: {
      fillStyle: '#000000', strokeStyle: '#000000', lineWidth: 1, font: '',
      textAlign: 'left', textBaseline: 'alphabetic',
      beginPath: () => undefined, moveTo: () => undefined, lineTo: () => undefined,
      arc: () => undefined, arcTo: () => undefined,
      closePath: () => undefined, fill: () => undefined, stroke: () => undefined,
      fillRect: () => undefined, drawImage: () => undefined,
      save: () => undefined, restore: () => undefined,
      translate: () => undefined, scale: () => undefined,
      fillText: (text) => texts.push(text),
    },
  };
}

describe('ảnh báo cáo Sàn TMĐT', () => {
  it('sinh URL n8n cho Trịnh Vũ Phương Uyên bằng cùng API key', () => {
    expect(ECOMMERCE_REPORT_ACCOUNT).toBe('Trịnh Vũ Phương Uyên');
    expect(buildSaleWorkReportImageUrl(ECOMMERCE_REPORT_ACCOUNT, 'key test')).toBe(
      '/api/salework/report-image?account=Tr%E1%BB%8Bnh%20V%C5%A9%20Ph%C6%B0%C6%A1ng%20Uy%C3%AAn&key=key%20test',
    );
  });

  it('render đủ bảy chỉ số và các nguồn đơn Pancake', () => {
    const { context, texts } = recordingContext();
    drawEcommerceReportCard(context, {
      employeeName: ECOMMERCE_REPORT_ACCOUNT,
      employeeCode: ECOMMERCE_REPORT_EMPLOYEE_CODE,
      reportDate: 'Thứ Năm, 08/10/2026',
      syncedAt: '08/10/2026, 23:50',
      metrics: [
        { label: 'Đơn hàng', display: '10' },
        { label: 'Doanh thu', display: '1.662.750 ₫' },
        { label: 'Đơn hủy', display: '0' },
        { label: 'Đơn hoàn', display: '0' },
        { label: 'Đơn trễ', display: '0' },
        { label: 'Đơn từ Ads', display: '2' },
        { label: 'GMV Ads', display: '300.000 ₫' },
      ],
      sourceGroups: [
        {
          label: 'Nguồn Việt Nam', reportDate: '08/10/2026', syncedAt: '08/10/2026 23:50',
          sources: [
            { name: 'Shopee', orderCount: 5, revenueDisplay: '1.144.875 ₫' },
            { name: 'Tiktok', orderCount: 5, revenueDisplay: '517.875 ₫' },
          ],
        },
        {
          label: 'Nguồn Singapore', reportDate: '08/10/2026', syncedAt: '08/10/2026 23:50',
          sources: [{ name: 'Tiktok', orderCount: 1, revenueDisplay: 'S$3.49' }],
        },
      ],
      financialSummary: [
        { label: 'Doanh số thành công', display: '1.900.000 ₫' },
        { label: 'Tổng phí sàn', display: '300.000 ₫' },
        { label: 'Tiền sàn trả', display: '1.600.000 ₫' },
        { label: 'Tiền nạp quảng cáo', display: '50.000 ₫' },
      ],
      marketplaceFinancials: [],
    });

    expect(texts).toEqual(expect.arrayContaining([
      'Báo cáo Sàn TMĐT', ECOMMERCE_REPORT_ACCOUNT, 'Đơn hàng', 'Doanh thu',
      'Đơn hủy', 'Đơn hoàn', 'Đơn trễ', 'Tài chính theo sàn',
      'TikTok · Tiền nạp Ads', 'TikTok · Số dư Ads',
      'Shopee · Tiền nạp Ads', 'Shopee · Số dư Ads',
      'Nguồn Việt Nam', 'Nguồn Singapore', 'Shopee', 'Tiktok', 'S$3.49',
      'Tổng giá trị đơn hàng bị hủy là 0\u00a0₫ — số tiền shop bị mất/phải trả là 0\u00a0₫.',
    ]));
    expect(texts).toContain('VP-VHSTM-002 · Dữ liệu ngày Thứ Năm, 08/10/2026');
    expect(texts).not.toContain('Đơn từ Ads');
    expect(texts).not.toContain('GMV Ads');
    expect(texts).toContain('Thứ Năm');
    expect(texts).toContain('08/10');
    expect(texts).toContain('2026');
    expect(texts).not.toContain('Thứ Năm, 08/10');
    expect(texts).toContain('BIKEFORCE · BÁO CÁO SÀN TMĐT');
    expect(texts).not.toContain('TRI ÂN THẦY CÔ');
    expect(texts).not.toContain('CHÀO MỪNG NGÀY NHÀ GIÁO VIỆT NAM 20/11');
    expect(texts).not.toContain('HAPPY HALLOWEEN · 31/10');
  });

  it('hiển thị đúng ghi chú 4.715.625 ₫ khi báo cáo có đơn hủy', () => {
    const { context, texts } = recordingContext();
    drawEcommerceReportCard(context, {
      employeeName: ECOMMERCE_REPORT_ACCOUNT,
      employeeCode: ECOMMERCE_REPORT_EMPLOYEE_CODE,
      reportDate: '27/10/2026',
      syncedAt: '27/10/2026, 17:00',
      cancelledNote:
        'Tổng giá trị đơn hàng bị hủy là 4.715.625\u00a0₫ — số tiền shop bị mất/phải trả là 0\u00a0₫.',
      metrics: [
        { label: 'Đơn hàng', display: '93' },
        { label: 'Doanh thu', display: '15.952.400 ₫' },
        { label: 'Đơn hủy', display: '16 (4.715.625\u00a0₫ · mất 0\u00a0₫)' },
        { label: 'Đơn hoàn', display: '0' },
        { label: 'Đơn trễ', display: '0' },
      ],
      sourceGroups: [],
      financialSummary: [],
      marketplaceFinancials: [],
    });

    expect(texts).toContain('16 (4.715.625\u00a0₫ · mất 0\u00a0₫)');
    expect(texts).toContain(
      'Tổng giá trị đơn hàng bị hủy là 4.715.625\u00a0₫ — số tiền shop bị mất/phải trả là 0\u00a0₫.',
    );
  });
});
