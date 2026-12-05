import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getSaleWorkReport } from '@/services/salework';
import { getSaleWorkDisplayName } from './sales-account-map';

const query = vi.hoisted(() => ({ snapshots: vi.fn(), employees: vi.fn() }));

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    from: (table: string) => {
      if (table === 'salework_reports') {
        return { select: () => ({ order: query.snapshots }) };
      }
      if (table === 'amis_employee_metrics') {
        return { select: () => ({ eq: () => ({ in: query.employees }) }) };
      }
      throw new Error(`Unexpected table: ${table}`);
    },
  }),
}));

function snapshot(accountName: string, conversations: number) {
  return {
    account_name: accountName,
    conversations,
    sent_messages: 3,
    received_messages: 4,
    incoming_calls: 1,
    outgoing_calls: 2,
    missed_calls: 0,
    call_duration: '1.00 phút',
    updated_at: '2026-12-05T02:00:00Z',
  };
}

describe('báo cáo telesale Huỳnh Tố Vy', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-05T02:00:00Z'));
    vi.stubEnv('BIKEFORCE_SUPABASE_URL', 'https://example.invalid');
    vi.stubEnv('BIKEFORCE_SERVICE_ROLE_KEY', 'test-placeholder');
    query.snapshots.mockResolvedValue({
      data: [
        snapshot('Abraham Kế Toán Bánhàng', 10),
        { ...snapshot('__CRM70__:2026-12-05:VP-TLS-005', 7), outgoing_calls: 5, incoming_calls: 9, call_duration: 'CRM_TOTAL:90 giây' },
        snapshot('__CRM70__:2026-12-05:CT-QL-003', 700),
        snapshot('__CRM70__:2026-12-04:VP-TLS-005', 900),
      ],
      error: null,
    });
    query.employees.mockResolvedValue({
      data: [
        { employee_name: 'Huỳnh Tố Vy', sales: 123, net_sales: 123 },
        { employee_name: 'Nguyễn Thị Kim Hương', sales: 999, net_sales: 999 },
      ],
      error: null,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('tạo đúng một báo cáo, cộng CRM Vy đúng ngày một lần và bỏ nguồn chị Hương', async () => {
    const reports = await getSaleWorkReport();

    expect(reports).toHaveLength(1);
    expect(reports[0]).toMatchObject({
      accountName: 'Abraham Kế Toán Bánhàng',
      conversations: 17,
      sentMessages: 3,
      receivedMessages: 4,
      incomingCalls: 1,
      outgoingCalls: 7,
      callDuration: '2.30 phút',
      amis: { sales: 123, netSales: 123 },
    });
    expect(getSaleWorkDisplayName(reports[0]?.accountName ?? '')).toBe('Huỳnh Tố Vy');
    expect(query.employees).toHaveBeenCalledWith(
      'employee_name', expect.arrayContaining(['Huỳnh Tố Vy']),
    );
    expect(query.employees).not.toHaveBeenCalledWith(
      'employee_name', expect.arrayContaining(['Nguyễn Thị Kim Hương']),
    );
    expect(await getSaleWorkReport()).toEqual(reports);
  });

  it('không lấy số CRM hôm trước hoặc của chị Hương khi chưa có CRM Vy hôm nay', async () => {
    query.snapshots.mockResolvedValue({
      data: [
        snapshot('Abraham Kế Toán Bánhàng', 10),
        snapshot('__CRM70__:2026-12-05:CT-QL-003', 700),
        snapshot('__CRM70__:2026-12-04:VP-TLS-005', 900),
      ],
      error: null,
    });
    expect(await getSaleWorkReport()).toEqual([
      expect.objectContaining({ conversations: 10, outgoingCalls: 2 }),
    ]);
  });

  it('không nhầm thời gian gọi đi của snapshot CRM cũ thành Tổng thời gian gọi', async () => {
    query.snapshots.mockResolvedValue({
      data: [
        snapshot('Abraham Kế Toán Bánhàng', 10),
        { ...snapshot('__CRM70__:2026-12-05:VP-TLS-005', 7), outgoing_calls: 5, incoming_calls: 9, call_duration: '90 giây' },
      ],
      error: null,
    });

    expect(await getSaleWorkReport()).toEqual([
      expect.objectContaining({
        conversations: 17, outgoingCalls: 7, incomingCalls: 1, callDuration: '1.00 phút',
      }),
    ]);
  });

  it('tạo hai báo cáo riêng cho Vy và Hằng, mỗi báo cáo chỉ cộng CRM cùng mã đúng ngày', async () => {
    query.snapshots.mockResolvedValue({
      data: [
        snapshot('Abraham Kế Toán Bánhàng', 10),
        snapshot('Thúy Hằng Abraham Bike', 20),
        { ...snapshot('__CRM70__:2026-12-05:VP-TLS-005', 7), outgoing_calls: 5, incoming_calls: 9, call_duration: 'CRM_TOTAL:90 giây' },
        { ...snapshot('__CRM70__:2026-12-05:VP-TLS-006', 9), outgoing_calls: 6, incoming_calls: 8, call_duration: 'CRM_TOTAL:120 giây' },
        snapshot('__CRM70__:2026-12-04:VP-TLS-006', 900),
      ],
      error: null,
    });
    query.employees.mockResolvedValue({
      data: [
        { employee_name: 'Huỳnh Tố Vy', sales: 123, net_sales: 123 },
        { employee_name: 'Nguyễn Thị Thúy Hằng', sales: 456, net_sales: 456 },
      ],
      error: null,
    });

    const reports = await getSaleWorkReport();
    expect(reports).toHaveLength(2);
    expect(reports).toContainEqual(expect.objectContaining({
      accountName: 'Abraham Kế Toán Bánhàng', conversations: 17, outgoingCalls: 7,
      incomingCalls: 1, sentMessages: 3, receivedMessages: 4, callDuration: '2.30 phút',
      amis: expect.objectContaining({ sales: 123 }),
    }));
    expect(reports).toContainEqual(expect.objectContaining({
      accountName: 'Thúy Hằng Abraham Bike', conversations: 29, outgoingCalls: 8,
      incomingCalls: 1, sentMessages: 3, receivedMessages: 4, callDuration: '3.00 phút',
      amis: expect.objectContaining({ sales: 456 }),
    }));
    expect(getSaleWorkDisplayName('Thúy Hằng Abraham Bike')).toBe('Nguyễn Thị Thúy Hằng');
  });
});
