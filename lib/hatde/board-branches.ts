/** Mã ảnh n8n; độc lập với danh mục snapshot lưu DB. */
export const HATDE_BOARD_BRANCH_CODES = [
  'lotte_2310',
  'lotte_gold_coast',
  'lotte_vung_tau',
  '405_pham_van_dong',
  'passio_dong_den',
  '333_nguyen_thi_thap',
  '77_oik_q11',
  '157_duong_so_1',
  'bep_trung_tam',
  'tong_hop_lotte',
] as const;

export type HatdeBoardBranchCode = typeof HATDE_BOARD_BRANCH_CODES[number];

export const HATDE_BOARD_BRANCH_NAMES = {
  lotte_2310: 'LOTTE 23/10',
  lotte_gold_coast: 'LOTTE GOLD COAST NT',
  lotte_vung_tau: 'LOTTE VŨNG TÀU',
  '405_pham_van_dong': '405 PHẠM VĂN ĐỒNG',
  passio_dong_den: 'PASSIO ĐỒNG ĐEN',
  '333_nguyen_thi_thap': '333 NGUYỄN THỊ THẬP',
  '77_oik_q11': '77 OIK Q11',
  '157_duong_so_1': '157 ĐƯỜNG SỐ 1',
  bep_trung_tam: 'BẾP TRUNG TÂM',
  tong_hop_lotte: 'TỔNG HỢP LOTTE',
} satisfies Record<HatdeBoardBranchCode, string>;
