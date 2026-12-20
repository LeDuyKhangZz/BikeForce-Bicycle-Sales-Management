/** Mã ảnh n8n; độc lập với danh mục snapshot lưu DB. */
export const HATDE_BOARD_BRANCH_CODES = [
  'lotte_2310',
  'lotte_gold_coast',
  'lotte_vung_tau',
  'vinhomes_q9',
  'passio_dong_den',
  '333_nguyen_thi_thap',
  '77_oik_q11',
  '38_bo_bao_tan_thang',
  '36_duong_so_17a',
  'bep_trung_tam',
] as const;

export type HatdeBoardBranchCode = typeof HATDE_BOARD_BRANCH_CODES[number];

export const HATDE_BOARD_BRANCH_NAMES = {
  lotte_2310: 'LOTTE 23/10',
  lotte_gold_coast: 'LOTTE GOLD COAST NT',
  lotte_vung_tau: 'LOTTE VŨNG TÀU',
  vinhomes_q9: 'Vinhomes Q9',
  passio_dong_den: 'PASSIO ĐỒNG ĐEN',
  '333_nguyen_thi_thap': '333 NGUYỄN THỊ THẬP',
  '77_oik_q11': '77 OIK Q11',
  '38_bo_bao_tan_thang': '38 Bờ Bao Tân Thắng',
  '36_duong_so_17a': '36 Đường số 17A',
  bep_trung_tam: 'BẾP TRUNG TÂM',
} satisfies Record<HatdeBoardBranchCode, string>;
