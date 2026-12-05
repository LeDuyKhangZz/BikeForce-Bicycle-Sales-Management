import { describe, expect, it } from 'vitest';

import {
  drawReportCard,
  getTelesaleCode,
  REPORT_BACKGROUND_PATH,
  type Canvas2DLike,
} from '../../app/(admin)/admin/salework/salework-report-card';

type TextCall = {
  readonly text: string;
  readonly x: number;
};

function recordingContext(): { context: Canvas2DLike; texts: TextCall[] } {
  const texts: TextCall[] = [];
  const context: Canvas2DLike = {
    fillStyle: '#000000',
    strokeStyle: '#000000',
    lineWidth: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    beginPath: () => undefined,
    moveTo: () => undefined,
    lineTo: () => undefined,
    arcTo: () => undefined,
    closePath: () => undefined,
    fill: () => undefined,
    stroke: () => undefined,
    fillRect: () => undefined,
    drawImage: () => undefined,
    fillText: (text, x) => texts.push({ text, x }),
    measureText: (text) => ({ width: text.length * 8 }),
    scale: () => undefined,
  };

  return { context, texts };
}

describe('drawReportCard — bảng tình trạng tháng của SaleWork', () => {
  it('dùng nền 20/10 và không còn nền Trung Thu', () => {
    expect(REPORT_BACKGROUND_PATH).toBe('/images/background2010.png');
    expect(REPORT_BACKGROUND_PATH).not.toContain('mid-autumn');
  });

  it('hiển thị mã mới của Hải và không tái dùng mã nhân viên đã nghỉ', () => {
    expect(getTelesaleCode('Abraham Kế Toán Bánhàng')).toBe('VP-TLS-005');
    expect(getTelesaleCode('Thúy Hằng Abraham Bike')).toBe('VP-TLS-006');
    expect(getTelesaleCode('Hải TeleSale')).toBe('VP-TLS-004');
    expect(getTelesaleCode('Giao - Kế Toán bán hàng')).toBe('—');
  });

  it('giữ lời chúc Halloween với Hải TeleSale', () => {
      const accountName = 'Hải TeleSale';
      const { context, texts } = recordingContext();

      drawReportCard(context, {
        accountName,
        conversations: 1,
        sentMessages: 2,
        receivedMessages: 3,
        incomingCalls: 4,
        outgoingCalls: 5,
        missedCalls: 0,
        callDuration: '7 phút',
        amis: null,
      });

      const renderedTexts = texts.map((call) => call.text);
      expect(renderedTexts).toContain('HAPPY HALLOWEEN');
      expect(renderedTexts).toContain('31/10');
      expect(renderedTexts).not.toContain('PHỤ NỮ VIỆT NAM');
      expect(renderedTexts).not.toContain('20/10');
  });

  it('hiển thị tên và mã telesale Huỳnh Tố Vy trên mẫu báo cáo hiện tại', () => {
    const { context, texts } = recordingContext();
    drawReportCard(context, {
      accountName: 'Abraham Kế Toán Bánhàng', conversations: 1, sentMessages: 2,
      receivedMessages: 3, incomingCalls: 4, outgoingCalls: 5, missedCalls: 0,
      callDuration: '7 phút', amis: null,
    });

    const renderedTexts = texts.map((call) => call.text);
    expect(renderedTexts).toContain('Huỳnh Tố Vy');
    expect(renderedTexts).toContain('Mã telesale: VP-TLS-005');
    expect(renderedTexts).not.toContain('Nguyễn Thị Kim Hương');
    expect(renderedTexts).not.toContain('Mã telesale: CT-QL-003');
    expect(renderedTexts).toContain('BIKEFORCE · BÁO CÁO HOẠT ĐỘNG TELESALE');
    expect(renderedTexts).not.toContain('NOEL AN LÀNH');
    expect(renderedTexts).not.toContain('TRI ÂN THẦY CÔ');
    expect(renderedTexts).not.toContain('CHÀO MỪNG NGÀY NHÀ GIÁO VIỆT NAM 20/11');
    expect(renderedTexts).not.toContain('PHỤ NỮ VIỆT NAM');
    expect(renderedTexts).not.toContain('HAPPY HALLOWEEN');
  });

  it('hiển thị tên Nguyễn Thị Thúy Hằng và mã VP-TLS-006 trên ảnh riêng', () => {
    const { context, texts } = recordingContext();
    drawReportCard(context, {
      accountName: 'Thúy Hằng Abraham Bike', conversations: 1, sentMessages: 2,
      receivedMessages: 3, incomingCalls: 4, outgoingCalls: 5, missedCalls: 0,
      callDuration: '7 phút', amis: null,
    });

    const renderedTexts = texts.map((call) => call.text);
    expect(renderedTexts).toContain('Nguyễn Thị Thúy Hằng');
    expect(renderedTexts).toContain('Mã telesale: VP-TLS-006');
    expect(renderedTexts).toContain('BIKEFORCE · BÁO CÁO HOẠT ĐỘNG TELESALE');
    expect(renderedTexts).not.toContain('NOEL AN LÀNH');
    expect(renderedTexts).not.toContain('TRI ÂN THẦY CÔ');
    expect(renderedTexts).not.toContain('Huỳnh Tố Vy');
    expect(renderedTexts).not.toContain('Mã telesale: VP-TLS-005');
  });

  it('tách tên nội dung khỏi cột chỉ tiêu và vẽ targetAmount ở đúng cột', () => {
    const { context, texts } = recordingContext();

    drawReportCard(context, {
      accountName: 'Tài khoản kiểm thử',
      conversations: 1,
      sentMessages: 2,
      receivedMessages: 3,
      incomingCalls: 4,
      outgoingCalls: 5,
      missedCalls: 6,
      callDuration: '7 phút',
      amis: {
        netSales: 320_000_000,
        sales: 350_000_000,
        returnSales: 30_000_000,
        noOfOrders: 8,
        targetAmount: 500_000_000,
        currentAmount: 420_000_000,
        receiveAmount: 380_000_000,
        syncedAt: '2026-09-03T02:15:00Z',
      },
    });

    const contentHeader = texts.find((call) => call.text === 'NỘI DUNG');
    const targetHeader = texts.find((call) => call.text === 'CHỈ TIÊU');
    const actualHeader = texts.find((call) => call.text === 'THỰC ĐẠT');
    const percentHeader = texts.find((call) => call.text === '% HOÀN THÀNH');
    const targetValue = texts.find((call) => call.text === '500.000.000');
    const actualValue = texts.find((call) => call.text === '420.000.000');

    expect([contentHeader?.text, targetHeader?.text, actualHeader?.text, percentHeader?.text]).toEqual([
      'NỘI DUNG',
      'CHỈ TIÊU',
      'THỰC ĐẠT',
      '% HOÀN THÀNH',
    ]);
    expect(contentHeader?.x).toBeLessThan(targetHeader?.x ?? 0);
    expect(targetHeader?.x).toBeLessThan(actualHeader?.x ?? 0);
    expect(actualHeader?.x).toBeLessThan(percentHeader?.x ?? 0);
    expect(targetValue?.x).toBe(targetHeader?.x);
    expect(actualValue?.x).toBe(actualHeader?.x);
  });

  it('giữ dấu gạch khi AMIS không giao chỉ tiêu doanh số', () => {
    const { context, texts } = recordingContext();

    drawReportCard(context, {
      accountName: 'Abraham Kế Toán Bánhàng',
      conversations: 1,
      sentMessages: 2,
      receivedMessages: 3,
      incomingCalls: 4,
      outgoingCalls: 5,
      missedCalls: 6,
      callDuration: '7 phút',
      amis: {
        netSales: 320_000_000,
        sales: 350_000_000,
        returnSales: 30_000_000,
        noOfOrders: 8,
        targetAmount: null,
        currentAmount: 458_661_000,
        receiveAmount: 721_709_926,
        syncedAt: '2026-09-03T02:15:00Z',
      },
    });

    expect(texts.some((call) => call.text === '458.661.000')).toBe(true);
    expect(texts.some((call) => call.text === '721.709.926')).toBe(true);
    expect(texts.some((call) => call.text === '0')).toBe(false);
  });

  it.each(['Cô Thy', 'Cô Lê'])('%s chỉ hiển thị số liệu SaleWork và không có mã telesale', (accountName) => {
    const { context, texts } = recordingContext();

    drawReportCard(context, {
      accountName,
      conversations: 10,
      sentMessages: 10,
      receivedMessages: 75,
      incomingCalls: 1,
      outgoingCalls: 4,
      missedCalls: 0,
      callDuration: '1.38 phút',
      amis: null,
    });

    const renderedTexts = texts.map((call) => call.text);
    expect(renderedTexts).toContain(accountName);
    expect(renderedTexts).toContain('Tình trạng thực hiện trong ngày');
    expect(renderedTexts).toContain('75');
    expect(renderedTexts).toContain('1.38 phút');
    expect(renderedTexts).not.toContain('Tình trạng thực hiện trong tháng');
    expect(renderedTexts).toContain('PHỤ NỮ VIỆT NAM');
    expect(renderedTexts).not.toContain('Số liệu MISA tính đến —');
    expect(renderedTexts).not.toContain('SL ĐH đã ghi  —');
    expect(renderedTexts.some((text) => text.startsWith('Mã telesale:'))).toBe(false);
  });
});
