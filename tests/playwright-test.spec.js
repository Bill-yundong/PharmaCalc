import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REPORTDIR = path.join(__dirname, '..', 'test-reports');

class PlaywrightTestRunner {
  constructor() {
    this.browser = null;
    this.page = null;
    this.results = [];
  }

  async setup() {
    console.log('🚀 启动浏览器...');
    this.browser = await chromium.launch({ headless: false });
    this.page = await this.browser.newPage();
  }

  async teardown() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  async test(name, fn, filesCovered) {
    console.log(`\n🧪 测试: ${name}`);
    try {
      await fn(this.page);
      console.log(`   ✅ 测试通过`);
      this.results.push({ name, status: 'PASSED', filesCovered });
    } catch (e) {
      console.log(`   ❌ 测试失败: ${e.message}`);
      this.results.push({ name, status: 'FAILED', error: e.message, filesCovered });
    }
  }

  generatePlaywrightReport() {
    const passed = this.results.filter(r => r.status === 'PASSED');
    const failed = this.results.filter(r => r.status === 'FAILED');
    
    const reportPath = path.join(REPORTDIR, `playwright-report-${Date.now()}.json`);
    
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        total: this.results.length,
        passed: passed.length,
        failed: failed.length,
        passRate: ((passed.length / this.results.length * 100).toFixed(1) + '%'
      },
      results: this.results
    };
    
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    
    console.log(`\n📁 Playwright 测试报告已保存至: ${reportPath}`);
    console.log(`📊 Playwright 测试结果: ${passed.length} 通过, ${failed.length} 失败`);
    
    return reportPath;
  }
}

async function runE2ETests() {
  if (!fs.existsSync(REPORTDIR)) {
    fs.mkdirSync(REPORTDIR, { recursive: true });
  }

  const runner = new PlaywrightTestRunner();
  
  try {
    await runner.setup();
    
    await runner.test('应用页面加载', async (page) => {
      await page.goto('http://localhost:3000/');
      await page.waitForSelector('h1');
      const title = await page.textContent('h1');
      if (!title.includes('PharmaCalc')) {
        throw new Error('预期标题应包含 "PharmaCalc"');
      }
    }, ['src/App.svelte', 'index.html']);

    await runner.test('药物选择功能', async (page) => {
      await page.goto('http://localhost:3000/');
      await page.waitForSelector('.drug-item');
      const drugItems = await page.$$('.drug-item');
      if (drugItems.length < 5) {
        throw new Error('应该至少显示5种以上药物');
      }
    }, ['src/components/DrugSelector.svelte']);

    await runner.test('搜索功能', async (page) => {
      await page.goto('http://localhost:3000/');
      await page.fill('input[placeholder*="搜索"]', '阿司');
      await page.waitForTimeout(500);
    }, ['src/components/DrugSelector.svelte']);

    await runner.generatePlaywrightReport();
    
  } finally {
    await runner.teardown();
  }
}

export { runE2ETests };
