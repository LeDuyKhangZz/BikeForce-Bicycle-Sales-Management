import { connectToSharedAmisBrowser } from './shared-browser';
import { ensureSelected } from '../../lib/amis/ensure-selected';

const REPORT_URL =
  'https://actapp.misa.vn/app/RP/ReportList/RPDynamicViewer/ReceivableDetailByDebtAge';

async function main(): Promise<void> {
  const shared = await connectToSharedAmisBrowser({ closePageOnDisconnect: true });
  try {
    await shared.page.goto(REPORT_URL, { waitUntil: 'domcontentloaded', timeout: 90_000 });
    const parameterButton = shared.page
      .getByRole('button', { name: /(Chọn|Chá»n) tham/i })
      .first();
    await parameterButton.click({ timeout: 60_000 });

    // Bao cao nay bat buoc chon Khach hang. Luon kiem tra trang thai truoc
    // khi click de khong vo tinh bo chon "Chon tat ca" da co san.
    const selectAllLabels = shared.page
      .locator('label.con-ms-checkbox:visible')
      .filter({ hasText: /(Chọn tất cả|Chá»n táº¥t cáº£)/i });
    await selectAllLabels.first().waitFor({ state: 'visible', timeout: 30_000 });
    const selectAllCount = await selectAllLabels.count();
    console.log(`Found ${selectAllCount} visible \"Chon tat ca\" filters.`);
    for (let index = 0; index < selectAllCount; index += 1) {
      const label = selectAllLabels.nth(index);
      await ensureSelected({
        isChecked: () => label.locator('input[type="checkbox"]').isChecked(),
        select: () => label.click(),
      });
    }

    const viewReportButton = shared.page
      .getByRole('button', { name: /(Xem báo cáo|Xem bÃ¡o cÃ¡o)/i })
      .first();
    await viewReportButton.click({ timeout: 30_000 });
    await viewReportButton.waitFor({ state: 'hidden', timeout: 120_000 });
    await shared.page.getByText(/Tổng cộng|Tá»•ng cá»™ng/i).last().waitFor({
      state: 'visible',
      timeout: 120_000,
    });
    console.log(`URL: ${shared.page.url()}`);
    const headerRows = await shared.page.locator('thead tr:visible').evaluateAll((elements) =>
      elements.map((element) => Array.from(element.querySelectorAll('th')).map((cell) =>
        cell.textContent?.replace(/\s+/gu, ' ').trim() ?? '',
      )),
    );
    const totalRow = shared.page.locator('tr:visible').filter({ hasText: /Tổng cộng|Tá»•ng cá»™ng/i }).last();
    const totalCells = await totalRow.locator('td').evaluateAll((cells) =>
      cells.map((cell) => cell.textContent?.replace(/\s+/gu, ' ').trim() ?? ''),
    );
    const totalDebug = await totalRow.evaluate((element) => ({
      tagName: element.tagName,
      text: element.textContent?.replace(/\s+/gu, ' ').trim() ?? '',
      html: element.outerHTML.slice(0, 8_000),
    }));
    console.log(JSON.stringify({ headerRows, totalCells, totalDebug }, null, 2));
  } finally {
    await shared.disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
