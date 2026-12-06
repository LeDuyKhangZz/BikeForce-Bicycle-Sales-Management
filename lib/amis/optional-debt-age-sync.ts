export type OptionalDebtAgeSyncResult =
  | { ok: true }
  | { ok: false; message: string };

/** Lỗi của báo cáo tuổi nợ không được chặn đồng bộ AMIS theo nhân viên. */
export async function runOptionalDebtAgeSync(
  sync: () => Promise<unknown>,
): Promise<OptionalDebtAgeSyncResult> {
  try {
    await sync();
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : String(error),
    };
  }
}
