import { connectToSharedAmisBrowser } from './shared-browser';

const DASHBOARD_RESPONSE = /\/crm\/g\d+\/api\/dashboard\/Dashboard\/\d+\/data/;

type DashboardRequest = {
  DashboardID?: unknown;
  DashboardName?: unknown;
  Param?: unknown;
};

function readParam(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return value;
  }
}

async function main(): Promise<void> {
  const shared = await connectToSharedAmisBrowser({ pageUrl: /amisapp\.misa\.vn/ });
  const seen = new Set<string>();

  shared.context.on('response', async (response) => {
    if (!DASHBOARD_RESPONSE.test(response.url())) return;
    try {
      const body = response.request().postDataJSON() as DashboardRequest | null;
      const key = `${String(body?.DashboardID)}|${String(body?.DashboardName)}`;
      if (seen.has(key)) return;
      seen.add(key);

      const json = await response.json() as { Data?: unknown; data?: unknown };
      const raw = json.Data ?? json.data;
      const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
      const record = typeof data === 'object' && data !== null ? data as Record<string, unknown> : {};
      const preview = Array.isArray(data)
        ? data.slice(0, 5)
        : Object.fromEntries(Object.entries(record).slice(0, 3));
      console.log(JSON.stringify({
        status: response.status(),
        dashboardId: body?.DashboardID,
        dashboardName: body?.DashboardName,
        requestBody: body?.DashboardID === 18 ? body : undefined,
        // This is the active CRM filter payload (month and organisation), not credentials.
        param: body?.DashboardID === 18 ? readParam(body.Param) : undefined,
        dataKeys: Object.keys(record),
        preview,
      }, null, 2));
    } catch {
      // A widget can return a non-JSON response while the dashboard is loading.
    }
  });

  try {
    await shared.page.goto('https://amisapp.misa.vn/crm/dashboard/main', {
      waitUntil: 'domcontentloaded', timeout: 90_000,
    });
    await shared.page.waitForTimeout(20_000);
  } finally {
    await shared.disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Không đọc được widget Dashboard CRM.');
  process.exitCode = 1;
});
