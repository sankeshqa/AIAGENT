import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async goto(url: string) {
    await this.page.goto(url);
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1000);
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  async getPageURL(): Promise<string> {
    return this.page.url();
  }
}
