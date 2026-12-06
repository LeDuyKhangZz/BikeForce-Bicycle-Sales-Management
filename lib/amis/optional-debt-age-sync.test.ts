import { describe, expect, it, vi } from 'vitest';

import { runOptionalDebtAgeSync } from './optional-debt-age-sync';

describe('runOptionalDebtAgeSync', () => {
  it('không làm hỏng bước AMIS theo nhân viên khi báo cáo tuổi nợ lỗi', async () => {
    const sync = vi.fn().mockRejectedValue(new Error('Dòng tổng công nợ không đủ cột (0).'));
    const result = await runOptionalDebtAgeSync(sync);

    expect(sync).toHaveBeenCalledOnce();
    expect(result).toEqual({ ok: false, message: 'Dòng tổng công nợ không đủ cột (0).' });
  });

  it('xác nhận thành công khi đồng bộ tuổi nợ hoàn tất', async () => {
    const sync = vi.fn().mockResolvedValue(undefined);
    await expect(runOptionalDebtAgeSync(sync)).resolves.toEqual({ ok: true });
  });
});
