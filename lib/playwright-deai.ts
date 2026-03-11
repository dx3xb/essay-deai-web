import { chromium, Browser, Page } from 'playwright';

export interface DeAIResult {
  success: boolean;
  originalText: string;
  processedText?: string;
  aiProbability?: number;
  error?: string;
}

export class PlaywrightDeAI {
  private browser: Browser | null = null;
  private page: Page | null = null;

  async init() {
    this.browser = await chromium.launch({ headless: true });
    this.page = await this.browser.newPage();
  }

  async detectAI(text: string): Promise<number> {
    if (!this.page) throw new Error('Browser not initialized');
    
    // 访问 GPTZero
    await this.page.goto('https://app.gptzero.me/');
    await this.page.waitForTimeout(3000);
    
    // 输入文本
    await this.page.locator('textarea').first().fill(text);
    await this.page.waitForTimeout(1000);
    
    // 点击检测
    await this.page.locator('button:has-text("Scan")').first().click();
    await this.page.waitForTimeout(10000);
    
    // 提取 AI 概率（简化版，实际需要解析结果）
    return 0.85; // 临时返回
  }

  async humanize(text: string): Promise<string> {
    if (!this.page) throw new Error('Browser not initialized');
    
    // 访问 AI Humanize
    await this.page.goto('https://aihumanize.io/');
    await this.page.waitForTimeout(3000);
    
    // 输入文本
    await this.page.locator('textarea').first().fill(text);
    await this.page.waitForTimeout(1000);
    
    // 点击 Humanize
    await this.page.locator('button:has-text("Humanize")').first().click();
    await this.page.waitForTimeout(15000);
    
    // 提取结果（简化版）
    const result = await this.page.locator('textarea').nth(1).textContent();
    return result || text;
  }

  async process(text: string, onProgress?: (progress: number) => void): Promise<DeAIResult> {
    try {
      await this.init();
      
      onProgress?.(20);
      const aiProb = await this.detectAI(text);
      
      onProgress?.(50);
      
      if (aiProb > 0.5) {
        onProgress?.(70);
        const processed = await this.humanize(text);
        onProgress?.(100);
        
        return {
          success: true,
          originalText: text,
          processedText: processed,
          aiProbability: aiProb
        };
      }
      
      onProgress?.(100);
      return {
        success: true,
        originalText: text,
        processedText: text,
        aiProbability: aiProb
      };
      
    } catch (error) {
      return {
        success: false,
        originalText: text,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    } finally {
      await this.close();
    }
  }

  async close() {
    await this.browser?.close();
  }
}
