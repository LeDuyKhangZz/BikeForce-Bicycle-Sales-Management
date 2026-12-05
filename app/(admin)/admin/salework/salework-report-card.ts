import type { SaleWorkReport } from '@/services/salework';
import {
  getSaleWorkDisplayName,
  isSaleWorkOnlyReportAccount,
} from '@/lib/salework/sales-account-map';
import { isChristmasReportAccount, isHalloweenReportAccount, isNovemberReportAccount } from '@/lib/reports/salework-image-accounts';

export const CARD_WIDTH = 540;
export const CARD_HEIGHT = 960;
export const PAD = 30;
export const REPORT_BACKGROUND_PATH = '/images/background2010.png';

const DEFAULT_COLORS = {
  background: '#fff6f7',
  cream: 'rgba(255, 252, 251, 0.94)',
  creamStrong: 'rgba(255, 250, 249, 0.96)',
  border: '#f3bdc9',
  brand: '#171d2a',
  accent: '#e61d5d',
  accentStrong: '#dc1554',
  rule: '#efb5c3',
  textDark: '#30343f',
  textMuted: '#636976',
  tableHeaderBg: '#fff1f4',
  tableBorder: '#f3d5dc',
  orangeBoxBg: '#e92f67',
  orangeBoxText: '#ffffff',
  bottomBoxBg: 'rgba(255, 250, 249, 0.9)',
  bottomBoxText: '#30343f',
  placeholder: '#9a7480',
} as const;

export const COLORS = DEFAULT_COLORS;

const NOVEMBER_COLORS: Record<keyof typeof DEFAULT_COLORS, string> = {
  background: '#fffaf0',
  cream: '#ffffff',
  creamStrong: '#ffffff',
  border: '#d5a13b',
  brand: '#063c35',
  accent: '#8d5706',
  accentStrong: '#b47a0b',
  rule: '#d5a13b',
  textDark: '#063c35',
  textMuted: '#64706f',
  tableHeaderBg: '#f1f7f1',
  tableBorder: '#dfe9e2',
  orangeBoxBg: '#063c35',
  orangeBoxText: '#ffffff',
  bottomBoxBg: '#ffffff',
  bottomBoxText: '#063c35',
  placeholder: '#8b9693',
};

const CHRISTMAS_COLORS: Record<keyof typeof DEFAULT_COLORS, string> = {
  ...NOVEMBER_COLORS,
  background: '#fff8f4',
  border: '#bbd5ca',
  accent: '#a31d2d',
  accentStrong: '#a31d2d',
  rule: '#a31d2d',
  tableBorder: '#d8e8df',
};

export const PLACEHOLDER = '—';

// Dữ liệu SaleWork chưa có trường "mã telesale" nên khai báo thủ công tại đây.
// Thêm dòng mới khi có tài khoản mới cần gán mã.
export const TELESALE_CODES: Record<string, string> = {
  'Abraham Kế Toán Bánhàng': 'VP-TLS-005',
  'Thúy Hằng Abraham Bike': 'VP-TLS-006',
  'Hải TeleSale': 'VP-TLS-004',
};

export function getTelesaleCode(accountName: string): string {
  return TELESALE_CODES[accountName] ?? PLACEHOLDER;
}

export function getVietnameseDateLabel(date: Date): string {
  const formatted = date.toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function slugifyFilename(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

/** Định dạng số tiền kiểu Việt Nam: 1.234.567 (chấm ngăn nghìn, không thập phân). */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(Math.round(value));
}

/** Định dạng phần trăm hoàn thành mục tiêu: current/target * 100. */
export function formatPercent(current: number, target: number): string {
  if (!target) return PLACEHOLDER;
  return `${((current / target) * 100).toFixed(1)}%`;
}

/**
 * Interface tối giản cho 2D context — tương thích với cả:
 * - CanvasRenderingContext2D (trình duyệt)
 * - SKRSContext2D của @napi-rs/canvas (server, dùng trong route xuất ảnh cho n8n)
 */
export interface Canvas2DLike {
  fillStyle: string | CanvasGradient | CanvasPattern;
  strokeStyle: string | CanvasGradient | CanvasPattern;
  lineWidth: number;
  font: string;
  textAlign: string;
  textBaseline: string;
  beginPath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  arcTo(x1: number, y1: number, x2: number, y2: number, r: number): void;
  closePath(): void;
  fill(): void;
  stroke(): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  drawImage(image: CanvasImageSource, dx: number, dy: number, dw: number, dh: number): void;
  fillText(text: string, x: number, y: number): void;
  measureText(text: string): { width: number };
  scale(x: number, y: number): void;
}

function roundRect(ctx: Canvas2DLike, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function fillRoundedBox(
  ctx: Canvas2DLike,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill: string,
  stroke?: string,
): void {
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, width, height, radius);
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    roundRect(ctx, x + 0.5, y + 0.5, width - 1, height - 1, radius);
    ctx.stroke();
  }
}

function drawSnowflake(ctx: Canvas2DLike, x: number, y: number, size: number, color: string): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.moveTo(x - size * 0.7, y - size * 0.7);
  ctx.lineTo(x + size * 0.7, y + size * 0.7);
  ctx.moveTo(x - size * 0.7, y + size * 0.7);
  ctx.lineTo(x + size * 0.7, y - size * 0.7);
  ctx.stroke();
}

function drawSantaHat(ctx: Canvas2DLike): void {
  ctx.fillStyle = '#c81725';
  ctx.beginPath();
  ctx.moveTo(20, 39);
  ctx.lineTo(30, 13);
  ctx.lineTo(54, 27);
  ctx.lineTo(49, 39);
  ctx.closePath();
  ctx.fill();
  fillRoundedBox(ctx, 18, 36, 35, 8, 4, '#ffffff');
  fillRoundedBox(ctx, 50, 23, 9, 9, 5, '#ffffff');
}

function drawStocking(ctx: Canvas2DLike, x: number, y: number): void {
  ctx.fillStyle = '#c81725';
  ctx.beginPath();
  ctx.moveTo(x + 3, y);
  ctx.lineTo(x + 10, y);
  ctx.lineTo(x + 9, y + 10);
  ctx.lineTo(x + 14, y + 13);
  ctx.lineTo(x + 11, y + 18);
  ctx.lineTo(x + 2, y + 17);
  ctx.lineTo(x, y + 13);
  ctx.lineTo(x + 4, y + 10);
  ctx.closePath();
  ctx.fill();
  fillRoundedBox(ctx, x + 1, y - 2, 11, 5, 2, '#ffffff');
}

/** Vẽ toàn bộ thẻ báo cáo "Báo cáo cuối ngày" cho 1 tài khoản lên context đã cho. */
export function drawReportCard(
  ctx: Canvas2DLike,
  report: SaleWorkReport,
  backgroundImage?: CanvasImageSource,
): void {
  const w = CARD_WIDTH;
  const h = CARD_HEIGHT;
  const amis = report.amis;
  const displayName = getSaleWorkDisplayName(report.accountName);
  const isSaleWorkOnly = isSaleWorkOnlyReportAccount(report.accountName);
  const isNovember = isNovemberReportAccount(report.accountName);
  const isChristmas = isChristmasReportAccount(report.accountName);
  const COLORS = isChristmas ? CHRISTMAS_COLORS : isNovember ? NOVEMBER_COLORS : DEFAULT_COLORS;

  if (backgroundImage) {
    ctx.drawImage(backgroundImage, 0, 0, w, h);
  } else {
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.textBaseline = 'alphabetic';
  if (isChristmas) drawSantaHat(ctx);
  ctx.fillStyle = COLORS.brand;
  ctx.font = '700 29px ReportFont-Bold';
  ctx.fillText('BIKEFORCE', PAD, 50);
  if (isChristmas) {
    fillRoundedBox(ctx, PAD, 56, 230, 29, 14, '#bc1726');
    drawSnowflake(ctx, 45, 70, 6, '#ffffff');
    drawSnowflake(ctx, 244, 70, 6, '#ffffff');
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 17px ReportFont-Bold';
    ctx.fillText('Báo cáo cuối ngày', 62, 76);
  } else {
    ctx.fillStyle = COLORS.accent;
    ctx.font = '700 17px ReportFont-Bold';
    ctx.fillText('Báo cáo cuối ngày', PAD, 75);
  }

  const maxNameWidth = 335;
  let nameFontSize = 30;
  ctx.font = `700 ${nameFontSize}px ReportFont-Bold`;
  while (ctx.measureText(displayName).width > maxNameWidth && nameFontSize > 18) {
    nameFontSize -= 1;
    ctx.font = `700 ${nameFontSize}px ReportFont-Bold`;
  }
  ctx.fillStyle = isChristmas ? '#b71726' : COLORS.accent;
  ctx.fillText(displayName, PAD, 126);

  ctx.fillStyle = COLORS.brand;
  ctx.font = '400 14px ReportFont';
  if (!isSaleWorkOnly) {
    ctx.fillText(`Mã telesale: ${getTelesaleCode(report.accountName)}`, PAD, 155);
  }

  ctx.strokeStyle = COLORS.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, 174);
  ctx.lineTo(360, 174);
  ctx.stroke();

  fillRoundedBox(ctx, 414, 32, 96, 116, 12,
    isChristmas ? 'rgba(255, 245, 220, 0.96)' : 'rgba(255, 247, 227, 0.93)',
    isChristmas ? '#9f6330' : COLORS.border);
  if (isChristmas) {
    fillRoundedBox(ctx, 420, 38, 84, 104, 9, 'rgba(255, 250, 234, 0.65)', '#bb8d54');
  }
  const dateParts = getVietnameseDateLabel(new Date()).split(', ');
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.textDark;
  ctx.font = '600 12px ReportFont-Bold';
  ctx.fillText(dateParts[0] ?? '', 462, 60);
  ctx.fillStyle = COLORS.accentStrong;
  ctx.font = '700 20px ReportFont-Bold';
  ctx.fillText((dateParts[1] ?? '').replace(/\/\d{4}$/, ''), 462, 92);
  ctx.fillStyle = COLORS.textDark;
  ctx.font = '700 15px ReportFont-Bold';
  ctx.fillText((dateParts[1] ?? '').slice(-4), 462, 120);
  ctx.textAlign = 'left';

  // --- Tình trạng thực hiện trong tháng ---
  const tableX = 20;
  const tableW = 500;
  const tableTop = 250;
  const rowH = 44;
  const headerH = 38;
  const tableH = headerH + rowH * 2;

  if (!isSaleWorkOnly) {
  fillRoundedBox(ctx, 20, 205, 500, 200, 16, COLORS.cream, COLORS.border);
  fillRoundedBox(ctx, 34, 190, 330, 36, 18, COLORS.orangeBoxBg);
  if (isChristmas) {
    fillRoundedBox(ctx, 43, 188, 312, 5, 3, '#f6fbf8');
    drawSnowflake(ctx, 50, 207, 6, '#ffffff');
  }
  ctx.fillStyle = COLORS.orangeBoxText;
  ctx.font = '700 16px ReportFont-Bold';
  ctx.fillText('Tình trạng thực hiện trong tháng', isChristmas ? 68 : 54, 214);
  fillRoundedBox(ctx, tableX + 14, tableTop, tableW - 28, tableH, 10, COLORS.creamStrong, COLORS.tableBorder);
  if (isChristmas) {
    ctx.fillStyle = '#e9f1e6';
    ctx.fillRect(tableX + 14, tableTop, tableW - 28, headerH);
  }

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '400 10px ReportFont';
  const syncedLabel = amis
    ? new Date(amis.syncedAt).toLocaleString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : PLACEHOLDER;
  ctx.fillText(`Số liệu MISA tính đến ${syncedLabel}`, tableX + 28, tableTop - 10);

  const contentX = tableX + 28;
  const targetRightX = tableX + tableW * 0.56;
  const actualRightX = tableX + tableW * 0.78;
  const percentRightX = tableX + tableW - 24;

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '600 10px ReportFont-Bold';
  ctx.textAlign = 'left';
  ctx.fillText('NỘI DUNG', contentX, tableTop + 24);
  ctx.textAlign = 'right';
  ctx.fillText('CHỈ TIÊU', targetRightX, tableTop + 24);
  ctx.fillText('THỰC ĐẠT', actualRightX, tableTop + 24);
  ctx.fillText('% HOÀN THÀNH', percentRightX, tableTop + 24);

  const monthRows: Array<{ label: string; target: string; value: string; percent: string }> = [
    {
      label: 'Doanh số đã ghi',
      target:
        amis?.targetAmount !== null && amis?.targetAmount !== undefined && amis.targetAmount > 0
          ? formatCurrency(amis.targetAmount)
          : PLACEHOLDER,
      value: amis ? formatCurrency(amis.currentAmount) : PLACEHOLDER,
      percent:
        amis?.targetAmount !== null && amis?.targetAmount !== undefined && amis.targetAmount > 0
          ? formatPercent(amis.currentAmount, amis.targetAmount)
          : PLACEHOLDER,
    },
    {
      label: 'Doanh thu đã ghi',
      // SaleWork chưa có trường chỉ tiêu doanh thu tháng tương ứng với `netSales`.
      // Không lấy một số thực đạt khác làm chỉ tiêu chỉ để lấp đầy ô.
      target: PLACEHOLDER,
      value: amis?.receiveAmount !== null && amis?.receiveAmount !== undefined
        ? formatCurrency(amis.receiveAmount)
        : PLACEHOLDER,
      percent: PLACEHOLDER,
    },
  ];

  monthRows.forEach((row, index) => {
    const rowY = tableTop + headerH + rowH * index;
    const textY = rowY + rowH / 2 + 5;

    if (index > 0) {
      ctx.strokeStyle = COLORS.tableBorder;
      ctx.beginPath();
      ctx.moveTo(tableX + 8, rowY);
      ctx.lineTo(tableX + tableW - 8, rowY);
      ctx.stroke();
    }

    ctx.fillStyle = COLORS.textDark;
    ctx.font = '600 13px ReportFont-Bold';
    ctx.textAlign = 'left';
    ctx.fillText(row.label, contentX, textY);

    ctx.fillStyle = amis ? COLORS.accentStrong : COLORS.placeholder;
    ctx.font = '700 11px ReportFont-Bold';
    ctx.textAlign = 'right';
    ctx.fillText(row.target, targetRightX, textY);
    ctx.fillText(row.value, actualRightX, textY);
    ctx.fillText(row.percent, percentRightX, textY);
  });
  ctx.textAlign = 'left';
  }

  // --- Tình trạng thực hiện trong ngày ---
  const boxX = 20;
  const boxW = 500;
  const boxTop = isSaleWorkOnly ? 315 : 435;
  const lineItems: Array<{ label: string; value: string }> = [
    { label: 'Số lượng hội thoại tương tác', value: String(report.conversations) },
    { label: 'Số lượng tin nhắn đã gửi', value: String(report.sentMessages) },
    { label: 'Số lượng tin nhắn đã nhận', value: String(report.receivedMessages) },
    { label: 'Số lượng cuộc gọi đã gọi', value: String(report.outgoingCalls) },
    { label: 'Số lượng cuộc gọi đến đã nghe', value: String(report.incomingCalls) },
    { label: 'Tổng thời gian đã nghe máy', value: report.callDuration },
  ];
  const lineH = isSaleWorkOnly ? 47 : 34;
  const bottomBoxH = 82;

  fillRoundedBox(ctx, boxX, boxTop, boxW, isSaleWorkOnly ? 350 : 344, 16, COLORS.cream, COLORS.border);
  fillRoundedBox(ctx, 58, boxTop - 18, 350, 40, 20, COLORS.orangeBoxBg);
  if (isChristmas) {
    fillRoundedBox(ctx, 69, boxTop - 20, 326, 6, 3, '#f6fbf8');
    drawSnowflake(ctx, 75, boxTop + 1, 7, '#ffffff');
  }
  ctx.fillStyle = COLORS.orangeBoxText;
  ctx.font = '700 17px ReportFont-Bold';
  ctx.fillText('Tình trạng thực hiện trong ngày', isChristmas ? 94 : 84, boxTop + 8);

  let itemY = boxTop + 48;
  lineItems.forEach((item, index) => {
    if (index % 2 === 0) {
      ctx.fillStyle = isNovember || isChristmas ? '#f1f7f1' : 'rgba(255, 238, 243, 0.72)';
      ctx.fillRect(boxX + 18, itemY - 22, boxW - 36, lineH);
    }
    if (isChristmas) {
      drawStocking(ctx, boxX + 26, itemY - 13);
    } else {
      ctx.fillStyle = COLORS.accentStrong;
      ctx.fillRect(boxX + 29, itemY - 8, 7, 7);
    }
    ctx.fillStyle = COLORS.textDark;
    ctx.font = '400 13px ReportFont';
    ctx.fillText(item.label, boxX + 52, itemY);

    ctx.fillStyle = COLORS.accentStrong;
    ctx.font = '700 14px ReportFont-Bold';
    ctx.textAlign = 'right';
    ctx.fillText(item.value, boxX + boxW - 30, itemY);
    ctx.textAlign = 'left';
    itemY += lineH;
  });

  if (!isSaleWorkOnly) {
  const innerBoxY = itemY + 2;
  const innerBoxX = boxX + 24;
  const innerBoxW = boxW - 48;
  fillRoundedBox(ctx, innerBoxX, innerBoxY, innerBoxW, bottomBoxH, 12, COLORS.bottomBoxBg, COLORS.border);

  const orderRows: Array<{ label: string; value: string }> = [
    {
      label: 'SL ĐH đã ghi',
      value: amis ? formatCurrency(amis.noOfOrders) : PLACEHOLDER,
    },
    {
      label: 'Giá trị trung bình 1 đơn',
      value: amis && amis.noOfOrders > 0 ? formatCurrency(amis.netSales / amis.noOfOrders) : PLACEHOLDER,
    },
    {
      label: 'Giá trị hàng hóa trả hàng',
      value: amis ? formatCurrency(amis.returnSales) : PLACEHOLDER,
    },
  ];
  ctx.textAlign = 'center';
  orderRows.forEach((row, index) => {
    const rowY = innerBoxY + 20 + index * 20;
    ctx.fillStyle = COLORS.bottomBoxText;
    ctx.font = index === 0 ? '700 12px ReportFont-Bold' : '400 11px ReportFont';
    ctx.fillText(`${row.label}  ${row.value}`, innerBoxX + innerBoxW / 2, rowY);
  });
  ctx.textAlign = 'left';
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.accentStrong;
  if (isChristmas) {
    ctx.fillStyle = COLORS.brand;
    ctx.font = '700 11px ReportFont-Bold';
    ctx.fillText('BIKEFORCE · BÁO CÁO HOẠT ĐỘNG TELESALE', w / 2, 855);
    ctx.strokeStyle = COLORS.brand;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(111, 851);
    ctx.lineTo(132, 851);
    ctx.moveTo(408, 851);
    ctx.lineTo(429, 851);
    ctx.stroke();
  } else if (isNovember) {
    ctx.fillStyle = COLORS.brand;
    ctx.font = '700 29px ReportFont-Bold';
    ctx.fillText('TRI ÂN THẦY CÔ', w / 2, 858);
    ctx.fillStyle = COLORS.accent;
    ctx.font = '700 15px ReportFont-Bold';
    ctx.fillText('CHÀO MỪNG NGÀY NHÀ GIÁO VIỆT NAM 20/11', w / 2, 885);
  } else if (isHalloweenReportAccount(report.accountName)) {
    ctx.font = '700 31px ReportFont-Bold';
    ctx.fillText('HAPPY HALLOWEEN', w / 2, 858);
    ctx.font = '700 18px ReportFont-Bold';
    ctx.fillText('31/10', w / 2, 885);
  } else {
    ctx.font = '400 18px ReportFont';
    ctx.fillText('Chúc mừng ngày', w / 2, 825);
    ctx.font = '700 29px ReportFont-Bold';
    ctx.fillText('PHỤ NỮ VIỆT NAM', w / 2, 858);
    ctx.font = '700 18px ReportFont-Bold';
    ctx.fillText('20/10', w / 2, 885);
  }

  if (!isChristmas) {
    ctx.strokeStyle = COLORS.rule;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(184, 900);
    ctx.lineTo(356, 900);
    ctx.stroke();

    ctx.fillStyle = COLORS.textMuted;
    ctx.font = '600 11px ReportFont-Bold';
    ctx.fillText('BIKEFORCE · BÁO CÁO HOẠT ĐỘNG TELESALE', w / 2, 930);
  }
  ctx.textAlign = 'left';
}
