import { formatVietnamDate } from '@/lib/date';
import { HATDE_BOARD_BRANCH_NAMES } from '@/lib/hatde/board-branches';
import { formatHatdeRevenue, formatHatdeTransactions } from '@/lib/hatde/format';
import { createHatdeComparison, type HatdeBoardViewModel } from '@/lib/hatde/view-model';
import type { HatdeBoardImageInput } from '@/lib/validation/hatde-board-image';

export function buildHatdeBoardViewModel(input: HatdeBoardImageInput): HatdeBoardViewModel {
  return {
    reportDateDisplay: formatVietnamDate(input.p_report_date),
    reportTime: input.p_report_time,
    totalRevenueDisplay: formatHatdeRevenue(input.p_total_revenue),
    totalTransactionsDisplay: formatHatdeTransactions(input.p_total_transactions),
    branches: [...input.p_branches]
      .sort((left, right) => right.revenue - left.revenue || left.branch_code.localeCompare(right.branch_code))
      .map((branch, index) => ({
        rank: index + 1,
        code: branch.branch_code,
        name: HATDE_BOARD_BRANCH_NAMES[branch.branch_code],
        revenueDisplay: formatHatdeRevenue(branch.revenue),
        transactionsDisplay: formatHatdeTransactions(branch.transactions),
        vsYesterday: createHatdeComparison(branch.vs_yesterday),
        vsLastWeek: createHatdeComparison(branch.vs_last_week),
      })),
  };
}
