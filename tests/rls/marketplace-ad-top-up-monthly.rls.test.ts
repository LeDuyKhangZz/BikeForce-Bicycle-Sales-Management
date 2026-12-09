import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { authAdmin, closePool, sql } from '../integration/setup';
import { setUpRlsFixture, tearDownRlsFixture, type RlsFixture } from './setup';

let fixture: RlsFixture;
let insertedIds: string[] = [];

beforeAll(async () => {
  fixture = await setUpRlsFixture();
});

afterAll(async () => {
  if (insertedIds.length > 0) {
    await sql('delete from public.marketplace_ad_top_up_history where id = any($1)', [insertedIds]);
  }
  await tearDownRlsFixture();
  await closePool();
});

describe('monthly marketplace ad deposit summary', () => {
  it('counts only DEPOSIT events in the Vietnam calendar month, regardless of the lifetime total', async () => {
    const before = await fixture.clients.admin.rpc('get_marketplace_ad_finance_summary');
    expect(before.error).toBeNull();
    const baseMonthTotal = before.data?.find((row) => row.marketplace_code === 'SHOPEE_MONTH')?.ads_top_up ?? 0;

    const inserted = await sql<{ id: string }>(`
      insert into public.marketplace_ad_top_up_history
        (marketplace_code, event_type, previous_amount, deposit_amount, new_amount, created_at)
      values
        ('SHOPEE', 'DEPOSIT', 0, 10000000, 10000000,
          date_trunc('month', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh'),
        ('SHOPEE', 'DEPOSIT', 0, 20000000, 20000000,
          (date_trunc('month', now() at time zone 'Asia/Ho_Chi_Minh') - interval '1 second') at time zone 'Asia/Ho_Chi_Minh'),
        ('SHOPEE', 'OPENING_BALANCE', 30000000, 0, 30000000, now())
      returning id
    `);
    insertedIds = inserted.rows.map((row) => row.id);

    const after = await fixture.clients.admin.rpc('get_marketplace_ad_finance_summary');
    expect(after.error).toBeNull();
    expect(after.data?.find((row) => row.marketplace_code === 'SHOPEE_MONTH')?.ads_top_up)
      .toBe(baseMonthTotal + 10_000_000);
    expect(after.data?.find((row) => row.marketplace_code === 'SHOPEE')?.ads_top_up)
      .toBe(before.data?.find((row) => row.marketplace_code === 'SHOPEE')?.ads_top_up);
  });

  it('does not grant Sales or anon access to the finance summary', async () => {
    const automation = await authAdmin.rpc('get_marketplace_ad_finance_summary');
    expect(automation.error).toBeNull();
    expect(automation.data?.some((row) => row.marketplace_code === 'TIKTOK_MONTH')).toBe(true);
    expect((await fixture.clients.salesA.rpc('get_marketplace_ad_finance_summary')).error).not.toBeNull();
    expect((await fixture.anon.rpc('get_marketplace_ad_finance_summary')).error).not.toBeNull();
  });
});
