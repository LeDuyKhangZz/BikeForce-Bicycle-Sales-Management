import { expect, test } from '@playwright/test';

import { E2E_ADMIN_EMAIL } from './accounts';
import { expectNoHorizontalScroll, signIn } from './helpers';

test('Admin xem trước ảnh Sàn TMĐT của Trịnh Vũ Phương Uyên', async ({ page }) => {
  await signIn(page, E2E_ADMIN_EMAIL);
  await page.goto('/admin/report-previews');

  await page.getByRole('link', { name: 'Xem trước báo cáo Sàn TMĐT của Trịnh Vũ Phương Uyên' }).click();

  await expect(page.getByText('Báo cáo Sàn TMĐT từ Pancake của Trịnh Vũ Phương Uyên.')).toBeVisible();
  await expect(page.getByRole('img', { name: 'Bản xem trước báo cáo Sàn TMĐT của Trịnh Vũ Phương Uyên' })).toHaveAttribute(
    'src',
    '/api/salework/report-image?account=Tr%E1%BB%8Bnh%20V%C5%A9%20Ph%C6%B0%C6%A1ng%20Uy%C3%AAn',
  );
  await expectNoHorizontalScroll(page);
});

test('Admin mở và đóng ảnh báo cáo toàn màn hình', async ({ page }) => {
  await signIn(page, E2E_ADMIN_EMAIL);
  await page.goto('/admin/report-previews');

  const previewLink = page.getByRole('link', { name: /Xem trước báo cáo đầu ngày/ }).first();
  await expect(previewLink).toBeVisible();
  await previewLink.click();

  const openButton = page.getByRole('button', { name: 'Xem toàn màn hình' });
  await expect(openButton).toBeVisible();
  await openButton.click();

  const dialog = page.getByRole('dialog', { name: 'Xem báo cáo toàn màn hình' });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('button', { name: 'Đóng' })).toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await expectNoHorizontalScroll(page);

  const imageBox = await dialog.getByRole('img').boundingBox();
  const viewport = page.viewportSize();
  expect(imageBox).not.toBeNull();
  expect(viewport).not.toBeNull();
  expect((imageBox?.x ?? -1) + (imageBox?.width ?? Number.POSITIVE_INFINITY)).toBeLessThanOrEqual(
    viewport?.width ?? 0,
  );
  expect((imageBox?.y ?? -1) + (imageBox?.height ?? Number.POSITIVE_INFINITY)).toBeLessThanOrEqual(
    viewport?.height ?? 0,
  );

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(openButton).toBeFocused();
});
