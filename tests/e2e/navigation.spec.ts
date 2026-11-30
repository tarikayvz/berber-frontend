import { test, expect } from '@playwright/test'
for(const path of ['/admin','/isletme','/calisan','/musteri','/bildirimler']){
 test(`Misafir erişimi: ${path}`,async({page})=>{await page.goto(path);await expect(page).toHaveURL(/\/giris$/)})
}
test('Kayıt formu açılır',async({page})=>{await page.goto('/kayit');await expect(page.locator('input[name=name]')).toBeVisible();await expect(page.locator('input[name=confirm]')).toBeVisible()})
test('Giriş hatası gösterilir (mock API)',async({page})=>{await page.route('**/api/auth/login',route=>route.fulfill({status:401,json:{message:'Unauthorized'}}));await page.goto('/giris');await page.locator('input[name=email]').fill('test@example.com');await page.locator('input[name=password]').fill('Test1234!');await page.locator('button[type=submit]').click();await expect(page.getByRole('alert')).toContainText('Kimlik doğrulaması')})
