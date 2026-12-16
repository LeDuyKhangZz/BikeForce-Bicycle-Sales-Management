import { describe, expect, it } from 'vitest';

import { buildHatdeBoardViewModel } from './board-view-model';
import { hatdeBoardImageSchema } from '@/lib/validation/hatde-board-image';

const codes = [
  'lotte_2310', 'lotte_gold_coast', 'lotte_vung_tau', 'vinhomes_q9',
  'passio_dong_den', '333_nguyen_thi_thap', '77_oik_q11',
  '157_duong_so_1', 'bep_trung_tam',
];

describe('buildHatdeBoardViewModel', () => {
  it('xếp hạng theo doanh thu, giữ số 0 và giữ nguyên tổng/tỷ lệ từ n8n', () => {
    const input = hatdeBoardImageSchema.parse({
      p_report_date: '2026-12-06',
      p_report_time: '11:07',
      p_total_revenue: 531_000,
      p_total_transactions: 9,
      p_branches: codes.map((branch_code, index) => ({
        branch_code,
        revenue: index === 7 ? 100_000 : index === 0 ? 52_000 : 0,
        transactions: index === 7 ? 4 : index === 0 ? 2 : 0,
        vs_yesterday: index === 0 ? -95.5 : 0,
        vs_last_week: index === 0 ? 100 : 0,
      })),
    });

    const result = buildHatdeBoardViewModel(input);

    expect(result.reportDateDisplay).toContain('06/12/2026');
    expect(result.reportTime).toBe('11:07');
    expect(result.totalRevenueDisplay).toBe('531.000 VND');
    expect(result.totalTransactionsDisplay).toBe('9');
    expect(result.branches).toHaveLength(9);
    expect(result.branches).toContainEqual(expect.objectContaining({ code: 'vinhomes_q9', name: 'Vinhomes Q9' }));
    expect(result.branches[0]).toMatchObject({ rank: 1, code: '157_duong_so_1', name: '157 ĐƯỜNG SỐ 1' });
    expect(result.branches[1]).toMatchObject({
      rank: 2,
      code: 'lotte_2310',
      vsYesterday: { value: -95.5, display: '-95,5%', direction: 'DOWN' },
      vsLastWeek: { value: 100, display: '+100%', direction: 'UP' },
    });
    expect(result.branches.filter((branch) => branch.revenueDisplay === '0 VND')).toHaveLength(7);
    expect(result.branches.at(-1)?.rank).toBe(9);
  });
});
