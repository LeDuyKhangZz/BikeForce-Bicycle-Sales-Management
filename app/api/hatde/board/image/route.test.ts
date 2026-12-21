import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  createCanvas: vi.fn(),
  createClient: vi.fn(),
  draw: vi.fn(),
  getLatest: vi.fn(),
  loadImage: vi.fn(),
  toBuffer: vi.fn(),
}));

vi.mock('@napi-rs/canvas', () => ({
  createCanvas: mocks.createCanvas,
  GlobalFonts: { registerFromPath: vi.fn(() => true) },
  loadImage: mocks.loadImage,
}));
vi.mock('@/lib/hatde/board-image', () => ({
  drawHatdeBoardImage: mocks.draw,
  getHatdeBoardImageHeight: (count: number) => 1450 + Math.max(0, count - 7) * 120,
  HATDE_BOARD_IMAGE_HEIGHT: 1450,
  HATDE_BOARD_IMAGE_WIDTH: 1080,
}));
vi.mock('@/lib/supabase/admin', () => ({ createReportAutomationClient: mocks.createClient }));
vi.mock('@/services/hatde', () => ({ getLatestHatdeSnapshot: mocks.getLatest }));

import { HATDE_BOARD_BRANCH_CODES } from '@/lib/hatde/board-branches';
import { GET, POST } from './route';

const API_KEY = 'hatde-image-test-key';
const report = {
  snapshot: {
    id: '17abcf76-a9e4-42e4-8b99-e785b0e39fb3',
    report_date: '2026-10-11',
    report_time: '14:35',
    total_revenue: 1_000_000,
    total_transactions: 10,
    created_at: '2026-10-11T07:35:00Z',
  },
  branches: [],
};

function request(apiKey: string | null = API_KEY) {
  const headers = new Headers();
  if (apiKey !== null) headers.set('x-api-key', apiKey);
  return new Request('http://localhost/api/hatde/board/image', { headers });
}

const branchCodes = HATDE_BOARD_BRANCH_CODES;

function postBody() {
  return {
    p_report_date: '2026-12-21',
    p_report_time: '11:07',
    p_total_revenue: 531_000,
    p_total_transactions: 9,
    p_branches: branchCodes.map((branch_code, index) => ({
      branch_code,
      revenue: index === 0 ? 52_000 : 0,
      transactions: index === 0 ? 2 : 0,
      vs_yesterday: index === 0 ? -95.5 : 0,
      vs_last_week: index === 0 ? 100 : 0,
    })),
  };
}

function postRequest(body: unknown, apiKey: string | null = API_KEY) {
  const headers = new Headers({ 'content-type': 'application/json' });
  if (apiKey !== null) headers.set('x-api-key', apiKey);
  return new Request('http://localhost/api/hatde/board/image', {
    method: 'POST', headers, body: JSON.stringify(body),
  });
}

describe('GET /api/hatde/board/image', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('HATDE_BOARD_IMAGE_API_KEY', API_KEY);
    mocks.createClient.mockReturnValue({});
    mocks.getLatest.mockResolvedValue(report);
    mocks.loadImage.mockResolvedValue({});
    mocks.toBuffer.mockReturnValue(Buffer.from([137, 80, 78, 71]));
    mocks.createCanvas.mockReturnValue({ getContext: () => ({}), toBuffer: mocks.toBuffer });
  });

  it('trả 503 khi server chưa cấu hình API key', async () => {
    vi.stubEnv('HATDE_BOARD_IMAGE_API_KEY', '');
    const response = await GET(request());
    expect(response.status).toBe(503);
    expect(mocks.getLatest).not.toHaveBeenCalled();
  });

  it.each([['thiếu key', null], ['sai key', 'wrong-key']])('trả 401 khi %s', async (_label, key) => {
    const response = await GET(request(key));
    expect(response.status).toBe(401);
    expect(mocks.getLatest).not.toHaveBeenCalled();
  });

  it('trả 404 JSON khi chưa có snapshot', async () => {
    mocks.getLatest.mockResolvedValue(null);
    const response = await GET(request());
    expect(response.status).toBe(404);
    expect(response.headers.get('content-type')).toContain('application/json');
  });

  it('trả PNG 1080px và không cache khi có dữ liệu', async () => {
    const response = await GET(request());
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('image/png');
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    expect(response.headers.get('content-disposition')).toContain('bang-thi-dua-hat-de.png');
    expect(mocks.createCanvas).toHaveBeenCalledWith(1080, 1450);
    expect(mocks.draw).toHaveBeenCalledOnce();
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(new Uint8Array([137, 80, 78, 71]));
  });

  it('xuất ảnh với snapshot sáu chi nhánh có 77 OIK Q11', async () => {
    const codes = [
      'lotte_gold_coast', 'lotte_2310', 'lotte_vung_tau',
      'passio_dong_den', 'bep_trung_tam', '77_oik_q11',
    ];
    mocks.getLatest.mockResolvedValue({
      ...report,
      branches: codes.map((branch_code) => ({
        branch_code, revenue: 0, transactions: 0,
        vs_yesterday: -100, vs_last_week: -100,
      })),
    });

    const response = await GET(request());

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('image/png');
    expect(mocks.draw).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        branches: expect.arrayContaining([
          expect.objectContaining({ code: '77_oik_q11', name: '77 OIK Q11' }),
        ]),
      }),
      expect.anything(),
    );
  });

  it('tạo canvas với chiều cao 1450px khi có 7 chi nhánh', async () => {
    const validCodes = [
      'cn_15h',
      'lotte_gold_coast',
      'lotte_2310',
      'lotte_vung_tau',
      'passio_pho_quang',
      'passio_dong_den',
      'bep_trung_tam',
    ];
    const reportWith7 = {
      ...report,
      branches: validCodes.map((branch_code, index) => ({
        branch_code,
        rank: index + 1,
        revenue: 1_000_000,
        transactions: 10,
        diff_yesterday_revenue: 0,
        diff_yesterday_percent: 0,
        diff_last_week_revenue: 0,
        diff_last_week_percent: 0,
      })),
    };
    mocks.getLatest.mockResolvedValue(reportWith7);
    const response = await GET(request());
    expect(response.status).toBe(200);
    expect(mocks.createCanvas).toHaveBeenCalledWith(1080, 1450);
    expect(mocks.draw).toHaveBeenCalledOnce();
  });
});

describe('POST /api/hatde/board/image', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('HATDE_BOARD_IMAGE_API_KEY', API_KEY);
    mocks.loadImage.mockResolvedValue({});
    mocks.toBuffer.mockReturnValue(Buffer.from([137, 80, 78, 71]));
    mocks.createCanvas.mockReturnValue({ getContext: () => ({}), toBuffer: mocks.toBuffer });
  });

  it('render đủ 13 chi nhánh từ JSON, kể cả doanh thu 0, không đọc hoặc ghi DB', async () => {
    const response = await POST(postRequest(postBody()));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('image/png');
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    expect(mocks.createCanvas).toHaveBeenCalledWith(1080, 2170);
    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.getLatest).not.toHaveBeenCalled();
    const viewModel = mocks.draw.mock.calls[0]?.[1];
    expect(viewModel).toMatchObject({
      reportTime: '11:07',
      totalRevenueDisplay: '531.000 VND',
      totalTransactionsDisplay: '9',
    });
    expect(viewModel.branches).toHaveLength(13);
    expect(viewModel.branches).toContainEqual(expect.objectContaining({ code: '38_bo_bao_tan_thang', name: '38 Bờ Bao Tân Thắng' }));
    expect(viewModel.branches).toContainEqual(expect.objectContaining({ code: '36_duong_so_17a', name: '36 Đường số 17A' }));
    expect(viewModel.branches).toContainEqual(expect.objectContaining({ code: '157_duong_so_1', name: '157 ĐS 1 Q7' }));
    expect(viewModel.branches).toContainEqual(expect.objectContaining({ code: '201_ta_quang_buu', name: '201 Tạ Quang Bửu Q8' }));
    expect(viewModel.branches).toContainEqual(expect.objectContaining({ code: '195a_hoang_hoa_tham', name: '195A Hoàng Hoa Thám VT' }));
    expect(viewModel.branches[0]).toMatchObject({
      rank: 1,
      code: 'lotte_2310',
      name: 'LOTTE 23/10',
      revenueDisplay: '52.000 VND',
      vsYesterday: { display: '-95,5%', direction: 'DOWN' },
      vsLastWeek: { display: '+100%', direction: 'UP' },
    });
    expect(viewModel.branches.filter((branch: { revenueDisplay: string }) => branch.revenueDisplay === '0 VND')).toHaveLength(12);
  });

  it.each([null, 'wrong-key'])('chặn POST khi x-api-key thiếu hoặc sai: %s', async (key) => {
    const response = await POST(postRequest(postBody(), key));
    expect(response.status).toBe(401);
    expect(mocks.draw).not.toHaveBeenCalled();
    expect(mocks.createClient).not.toHaveBeenCalled();
  });

  it('báo lỗi JSON không hợp lệ', async () => {
    const response = await POST(new Request('http://localhost/api/hatde/board/image', {
      method: 'POST',
      headers: { 'x-api-key': API_KEY, 'content-type': 'application/json' },
      body: '{',
    }));
    expect(response.status).toBe(400);
    const result = await response.json();
    expect(result.error).toContain('JSON');
    expect(result.details).toContainEqual({ path: 'body', message: 'Body phải là JSON hợp lệ.' });
  });

  it('nhận payload ngày 21/12 đủ 13 mã, gồm 3 chi nhánh mới, số 0 và tỷ lệ âm', async () => {
    const body = postBody();
    body.p_report_date = '2026-12-21';
    body.p_report_time = '08:02';
    body.p_total_revenue = 4_131_000;
    body.p_total_transactions = 75;
    body.p_branches[0] = {
      branch_code: 'lotte_2310', revenue: 457_000, transactions: 11,
      vs_yesterday: -62.5, vs_last_week: -47.9,
    };
    const response = await POST(postRequest(body));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('image/png');
    expect(mocks.createCanvas).toHaveBeenCalledWith(1080, 2170);
    expect(mocks.draw.mock.calls[0]?.[1].branches).toContainEqual(expect.objectContaining({
      code: 'vinhomes_q9', name: 'Vinhomes Q9', revenueDisplay: '0 VND',
    }));
    expect(mocks.draw.mock.calls[0]?.[1].branches).toContainEqual(expect.objectContaining({
      code: '157_duong_so_1', name: '157 ĐS 1 Q7', revenueDisplay: '0 VND',
    }));
    expect(mocks.draw.mock.calls[0]?.[1].branches).toContainEqual(expect.objectContaining({
      code: '201_ta_quang_buu', name: '201 Tạ Quang Bửu Q8', revenueDisplay: '0 VND',
    }));
    expect(mocks.draw.mock.calls[0]?.[1].branches).toContainEqual(expect.objectContaining({
      code: '195a_hoang_hoa_tham', name: '195A Hoàng Hoa Thám VT', revenueDisplay: '0 VND',
    }));
    expect(mocks.draw.mock.calls[0]?.[1].branches).toContainEqual(expect.objectContaining({
      code: 'lotte_2310', vsYesterday: { value: -62.5, display: '-62,5%', direction: 'DOWN' },
      vsLastWeek: { value: -47.9, display: '-47,9%', direction: 'DOWN' },
    }));
  });

  it('nhận mẫu 08:02 với toàn bộ doanh thu và giao dịch bằng 0', async () => {
    const body = postBody();
    body.p_report_date = '2026-12-21';
    body.p_report_time = '08:02';
    body.p_total_revenue = 0;
    body.p_total_transactions = 0;
    body.p_branches = body.p_branches.map((branch) => ({
      ...branch, revenue: 0, transactions: 0, vs_yesterday: -100, vs_last_week: -100,
    }));
    const response = await POST(postRequest(body));
    expect(response.status).toBe(200);
    expect(mocks.createCanvas).toHaveBeenCalledWith(1080, 2170);
    expect(mocks.draw.mock.calls[0]?.[1].branches).toHaveLength(13);
  });

  it('trả path trường sai và từ chối mã 405 cũ', async () => {
    const body = postBody();
    body.p_branches = body.p_branches.map((branch, index) =>
      index === 3 ? { ...branch, branch_code: '405_pham_van_dong' as typeof branch.branch_code } : branch);
    const response = await POST(postRequest(body));
    expect(response.status).toBe(400);
    expect((await response.json()).details).toContainEqual({
      path: 'p_branches.3.branch_code', message: 'Mã chi nhánh không hợp lệ.',
    });
  });

  it('trả path cụ thể khi doanh thu chi nhánh âm', async () => {
    const body = postBody();
    body.p_branches = body.p_branches.map((branch, index) =>
      index === 4 ? { ...branch, revenue: -1 } : branch);
    const response = await POST(postRequest(body));
    expect(response.status).toBe(400);
    expect((await response.json()).details).toEqual(expect.arrayContaining([
      expect.objectContaining({ path: 'p_branches.4.revenue' }),
    ]));
  });

  it('báo cụ thể mã chi nhánh thiếu và trùng', async () => {
    const body = postBody();
    body.p_branches = body.p_branches.map((branch, index) =>
      index === 9 ? { ...branch, branch_code: 'lotte_2310' } : branch);
    const response = await POST(postRequest(body));
    expect(response.status).toBe(400);
    const result = await response.json();
    expect(result.details).toEqual(expect.arrayContaining([
      expect.objectContaining({ message: 'Mã chi nhánh bị trùng: lotte_2310.' }),
      expect.objectContaining({ message: 'Thiếu mã chi nhánh: bep_trung_tam.' }),
    ]));
    expect(mocks.draw).not.toHaveBeenCalled();
  });

  it('từ chối danh sách thiếu một chi nhánh và mã CUKCUK B001', async () => {
    const missing = postBody();
    missing.p_branches.pop();
    const missingResponse = await POST(postRequest(missing));
    expect(missingResponse.status).toBe(400);
    expect((await missingResponse.json()).details).toEqual(expect.arrayContaining([
      expect.objectContaining({ message: 'Phải có đủ 13 chi nhánh.' }),
      expect.objectContaining({ message: 'Thiếu mã chi nhánh: 195a_hoang_hoa_tham.' }),
    ]));

    const invalid = postBody();
    invalid.p_branches = invalid.p_branches.map((branch, index) =>
      index === 0 ? { ...branch, branch_code: 'B001' as typeof branch.branch_code } : branch);
    const invalidResponse = await POST(postRequest(invalid));
    expect(invalidResponse.status).toBe(400);
    expect((await invalidResponse.json()).details).toEqual(expect.arrayContaining([
      expect.objectContaining({ message: 'Mã chi nhánh không hợp lệ.' }),
    ]));

    const removedBranch = postBody();
    removedBranch.p_branches = removedBranch.p_branches.map((branch, index) =>
      index === 0 ? { ...branch, branch_code: 'tong_hop_lotte' as typeof branch.branch_code } : branch);
    const removedResponse = await POST(postRequest(removedBranch));
    expect(removedResponse.status).toBe(400);
    expect((await removedResponse.json()).details).toEqual(expect.arrayContaining([
      expect.objectContaining({ message: 'Mã chi nhánh không hợp lệ.' }),
    ]));
    expect(mocks.draw).not.toHaveBeenCalled();
  });
});
