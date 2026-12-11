import type { Page } from '@playwright/test';

/** MISA có các widget nổi che nút tham số dù nút đã hiển thị và bật. */
export async function openMisaReportParameters(page: Page): Promise<void> {
  // Áp dụng cả cho widget được tạo sau đó; các input trong popup vẫn cần click thật.
  await page.addStyleTag({ content: `
    .misasurvey, .misasurvey *,
    #MISAAppEmbed_Container, #MISAAppEmbed_Container * {
      pointer-events: none !important;
    }
  ` });
  const button = page.getByRole('button', { name: /Chọn tham số/i }).first();
  await button.waitFor({ state: 'visible', timeout: 60_000 });
  await button.evaluate((node) => {
    if (!(node instanceof HTMLButtonElement) || node.disabled) {
      throw new Error('Nút Chọn tham số MISA chưa sẵn sàng.');
    }
    node.click();
  });
}
