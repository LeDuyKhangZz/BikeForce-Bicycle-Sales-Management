import { config } from 'dotenv';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(here, '.env'), quiet: true, override: true });

async function main(): Promise<void> {
  const reportUrl = process.env.DASHBOARD_REPORT26_SYNC_URL?.trim() || '';
  const url = reportUrl.replace(/\/amis-report-sync$/, '/amis-regional-sales-sync');
  const secret = process.env.DASHBOARD_REPORT_SYNC_SECRET?.trim() || '';
  if (!url || !secret) throw new Error('Thiếu cấu hình đồng bộ Dashboard.');
  const response = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-amis-report-sync-secret': secret },
    body: JSON.stringify({
      month: '2026-11', generatedAt: new Date().toISOString(),
      parameters: { source: 'AMIS CRM Dashboard 18', organizationUnit: 'Phòng kinh doanh', revenueStatus: 'Đã ghi' },
      rows: [
        { name: 'Hồ Chí Minh', value: 145024450, organizationUnitId: 15, misaCode: '0001/0013/0014/0014' },
        { name: 'Miền Tây', value: 167455500, organizationUnitId: 16, misaCode: '0001/0013/0014/0016' },
        { name: 'Miền Trung - Tây Nguyên', value: 169718310, organizationUnitId: 13, misaCode: '0001/0013/0014/0017' },
      ],
    }),
  });
  if (!response.ok) throw new Error(`Dashboard HTTP ${response.status}`);
  console.log('Đã thay snapshot doanh số khu vực tháng 11 bằng dữ liệu widget AMIS.');
}

main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : 'Không thể cập nhật snapshot.'); process.exitCode = 1; });
