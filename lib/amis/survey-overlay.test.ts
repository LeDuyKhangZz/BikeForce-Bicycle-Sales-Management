import { chromium } from '@playwright/test';
import { describe, expect, it } from 'vitest';

import { openMisaReportParameters } from './survey-overlay';

describe('openMisaReportParameters', () => {
  it('cho phép bấm nút báo cáo khi widget khảo sát MISA phủ lên nút', async () => {
    const browser = await chromium.launch({ headless: true });
    try {
      const page = await browser.newPage();
      await page.setContent(`
        <button style="position:absolute;left:20px;top:20px;width:160px;height:48px">Chọn tham số</button>
        <input aria-label="Ngày kết thúc" style="position:absolute;left:20px;top:110px;width:160px;height:48px" />
        <div class="misasurvey" style="position:absolute;left:0;top:0;width:200px;height:100px;z-index:2"></div>
        <script>document.querySelector('button').onclick = () => document.body.dataset.clicked = 'yes'</script>
      `);
      const button = page.getByRole('button', { name: 'Chọn tham số' });
      await expect(button.click({ timeout: 200 })).rejects.toThrow();
      await openMisaReportParameters(page);
      expect(await page.locator('body').getAttribute('data-clicked')).toBe('yes');

      await page.evaluate(() => {
        document.querySelector('.misasurvey')?.remove();
        const replacement = document.createElement('div');
        replacement.id = 'MISAAppEmbed_Container';
        replacement.style.cssText = 'position:absolute;left:0;top:0;width:200px;height:170px;z-index:2;pointer-events:auto';
        replacement.innerHTML = '<span class="misa-quickappdock-app-item-icon"></span>';
        document.body.append(replacement);
        document.body.removeAttribute('data-clicked');
      });
      await openMisaReportParameters(page);
      expect(await page.locator('body').getAttribute('data-clicked')).toBe('yes');
      await page.getByRole('textbox', { name: 'Ngày kết thúc' }).click();
      expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('Ngày kết thúc');
    } finally {
      await browser.close();
    }
  });
});
