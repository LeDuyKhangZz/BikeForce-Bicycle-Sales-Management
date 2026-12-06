import { z } from 'zod';

import { isValidVietnamDate } from '@/lib/date';
import { HATDE_BOARD_BRANCH_CODES } from '@/lib/hatde/board-branches';

const branchSchema = z.object({
  branch_code: z.enum(HATDE_BOARD_BRANCH_CODES, { error: 'Mã chi nhánh không hợp lệ.' }),
  revenue: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
  transactions: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
  vs_yesterday: z.number().finite(),
  vs_last_week: z.number().finite(),
});

export const hatdeBoardImageSchema = z.object({
  p_report_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày báo cáo phải có dạng YYYY-MM-DD.')
    .refine(isValidVietnamDate, 'Ngày báo cáo không hợp lệ.'),
  p_report_time: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, 'Giờ báo cáo phải có dạng HH:mm.'),
  p_total_revenue: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
  p_total_transactions: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
  p_branches: z.array(branchSchema).length(
    HATDE_BOARD_BRANCH_CODES.length,
    `Phải có đủ ${HATDE_BOARD_BRANCH_CODES.length} chi nhánh.`,
  ),
}).superRefine((input, context) => {
  const seen = new Set<string>();
  for (const [index, branch] of input.p_branches.entries()) {
    if (seen.has(branch.branch_code)) {
      context.addIssue({
        code: 'custom',
        path: ['p_branches', index, 'branch_code'],
        message: `Mã chi nhánh bị trùng: ${branch.branch_code}.`,
      });
    }
    seen.add(branch.branch_code);
  }
  for (const code of HATDE_BOARD_BRANCH_CODES) {
    if (!seen.has(code)) {
      context.addIssue({
        code: 'custom',
        path: ['p_branches'],
        message: `Thiếu mã chi nhánh: ${code}.`,
      });
    }
  }
});

export type HatdeBoardImageInput = z.infer<typeof hatdeBoardImageSchema>;
