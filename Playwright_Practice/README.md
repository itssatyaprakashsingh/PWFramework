# Playwright Testing Framework

A modern Playwright testing framework built with TypeScript for automated browser testing. This repository contains comprehensive test examples and best practices for end-to-end testing with Playwright.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

### 1. **Code Editor**
- **VS Code** (Recommended) - [Download](https://code.visualstudio.com/)
- Or any other IDE like IntelliJ IDEA
### 2. **Node.js**
- **Node.js v16 or higher** - [Download](https://nodejs.org/)
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

## 🚀 Installation

### Step 1: Initialize Playwright Project

Run the following command to set up Playwright in your project:

```bash
npm init playwright@latest
```

### Step 2: Follow the Setup Prompts

When prompted, confirm or choose:
- **Language**: TypeScript (recommended) or JavaScript
- **Tests folder name**: `tests` (default) or `e2e`
- **Add GitHub Actions workflow**: Yes (recommended for CI/CD)
- **Install Playwright browsers**: Yes (default)

### Step 3: Install Dependencies

```bash
npm install
```

This command installs all required dependencies including:
- `@playwright/test` - The Playwright testing framework
- Browser binaries (Chromium, Firefox, WebKit)
- Related dependencies

## 📁 What Gets Installed

After initialization, your project structure looks like this:

```
playwright.config.ts         # Test configuration file
package.json                 # Project dependencies
package-lock.json            # Dependency lock file
tests/                       # Test directory
  example.spec.ts            # Sample test file
.gitignore
```

## ⚙️ Configuration

### Current Setup: `playwright.config.ts`

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 40000, // 40 seconds timeout
  use: {
    headless: false, // Run in headful mode (visible browser)
    browserName: 'chromium', // Browser to be used
  },
});
```

### Configuration Details

| Setting | Value | Description |
|---------|-------|-------------|
| **timeout** | 40000 ms | Maximum time for each test to run (40 seconds) |
| **headless** | false | Run tests in visible browser window |
| **browserName** | chromium | Target browser (Chromium) |

### Customizing Configuration

You can modify `playwright.config.ts` to:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Test directory
  testDir: './tests',
  
  // Timeout for entire test (40 seconds)
  timeout: 40000,
  
  // Expect timeout (5 seconds for assertions)
  expect: {
    timeout: 5000
  },
  
  // Test reporter
  reporter: 'html',
  
  // Browser configuration
  use: {
    headless: false,        // false = headful mode (visible)
    browserName: 'chromium', // 'chromium', 'firefox', 'webkit'
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  
  // Multiple browser configurations
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
  ],
});
```

## 🧪 Running Tests

### Run All Tests
```bash
npx playwright test
```

### Run Tests in Headful Mode
```bash
npx playwright test --headed
```

### Run Tests in a Specific Browser
```bash
npx playwright test --project=chromium
```

### Run Tests in Debug Mode
```bash
npx playwright test --debug
```

### Run a Specific Test File
```bash
npx playwright test tests/example.spec.ts
```

### Run Tests Matching a Pattern
```bash
npx playwright test -g "pattern"
```

### View Test Report
```bash
npx playwright show-report
```

## 📊 Project Structure

```
PWFramework/
│
├── Playwright_Practice/
│   ├── tests/                    # Test files directory
│   │   ├── example.spec.ts       # Sample test
│   │   └── *.spec.ts             # Your test files
│   │
│   ├── playwright.config.ts      # Playwright configuration
│   ├── package.json              # Project dependencies
│   ├── package-lock.json         # Dependency versions
│   └── README.md                 # This file
│
└── ...other files
```

## 📝 Writing Your First Test

Create a new file `tests/example.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('should navigate to example.com', async ({ page }) => {
  await page.goto('https://example.com');
  const title = await page.title();
  expect(title).toContain('Example');
});
```

Run the test:
```bash
npx playwright test tests/example.spec.ts
```

## 🔧 Useful Commands

| Command | Description |
|---------|-------------|
| `npm init playwright@latest` | Initialize Playwright |
| `npm install` | Install dependencies |
| `npx playwright test` | Run all tests |
| `npx playwright test --headed` | Run tests with browser visible |
| `npx playwright test --debug` | Run tests in debug mode |
| `npx playwright codegen` | Record test by interacting with browser |
| `npx playwright show-report` | Display HTML test report |

## 📖 Key Features

✅ **TypeScript Support** - Full type safety and IntelliSense  
✅ **Multi-browser Testing** - Chromium, Firefox, WebKit  
✅ **Headful/Headless Modes** - Run tests visually or headless  
✅ **Screenshots & Videos** - Capture test execution  
✅ **HTML Reports** - Detailed test result reports  
✅ **Debugging** - Built-in debugging tools  
✅ **API Testing** - Test backend APIs  
✅ **Mobile Testing** - Test on mobile devices  

## 🔗 Resources

- [Playwright Official Documentation](https://playwright.dev/)
- [Playwright TypeScript Documentation](https://playwright.dev/docs/intro)
- [Playwright GitHub Repository](https://github.com/microsoft/playwright)
- [VS Code Playwright Extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)

## 💡 Tips & Best Practices

1. **Always wait for elements** - Use Playwright's built-in waiting mechanisms
2. **Use test fixtures** - Organize setup and teardown with fixtures
3. **Organize tests logically** - Group related tests in folders
4. **Use meaningful names** - Make test names descriptive
5. **Handle timeouts** - Set appropriate timeouts for your tests
6. **Run tests in CI/CD** - Use GitHub Actions for automated testing

## ❓ Troubleshooting

### Browser not opening?
- Check if `headless: false` is set in `playwright.config.ts`
- Ensure you're not running in a headless environment (like Docker)

### Tests timing out?
- Increase the `timeout` value in configuration
- Check network connectivity and page load times

### Dependencies issues?
```bash
npm install
npx playwright install
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created by **itssatyaprakashsingh**

---

**Happy Testing! 🎉**