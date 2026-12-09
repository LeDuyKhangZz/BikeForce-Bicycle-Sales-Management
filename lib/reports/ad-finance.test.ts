import { afterEach, describe, expect, it, vi } from 'vitest';

import { buildAdFinanceViewModel, type AdFinanceRow } from '@/lib/reports/ad-finance';

const row = (marketplace_code: string, ads_top_up: number): AdFinanceRow => ({
  marketplace_code, ads_top_up, available_balance: null, balance_captured_at: null,
});

afterEach(() => vi.useRealTimers());

describe('monthly marketplace ad deposits', () => {
  it('shows December deposits on the report while keeping lifetime totals for the form', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-09T05:00:00Z'));

    const report = buildAdFinanceViewModel([
      row('TIKTOK', 242_200_000), row('SHOPEE', 38_880_000),
      row('TIKTOK_MONTH', 25_000_000), row('SHOPEE_MONTH', 10_000_000),
    ]);

    expect(report.metrics[0]).toEqual({ label: 'TikTok · Tiền nạp Ads', display: '25.000.000/T12' });
    expect(report.metrics[2]).toEqual({ label: 'Shopee · Tiền nạp Ads', display: '10.000.000/T12' });
    expect(report.tikTokTopUpDisplay).toContain('242.200.000');
    expect(report.shopeeTopUpDisplay).toContain('38.880.000');
  });

  it('starts a new month at Vietnam midnight and shows zero before a new deposit', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-31T16:59:00Z'));
    expect(buildAdFinanceViewModel([row('TIKTOK_MONTH', 5_000_000)]).metrics[0]?.display).toBe('5.000.000/T12');

    vi.setSystemTime(new Date('2026-12-31T17:01:00Z'));
    expect(buildAdFinanceViewModel([row('TIKTOK_MONTH', 0)]).metrics[0]?.display).toBe('0/T1');
    expect(buildAdFinanceViewModel([row('TIKTOK_MONTH', 1_000_000)]).metrics[0]?.display).toBe('1.000.000/T1');
    expect(buildAdFinanceViewModel([]).metrics[0]?.display).toBe('—/T1');
  });
});
