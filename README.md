# Playwright Automation Project

A comprehensive Playwright test automation project with Page Object Model (POM) pattern.

## Project Structure

```
AI_Agents/
├── src/
│   └── pages/
│       ├── BasePage.ts         # Base page class
│       └── LoginPage.ts        # Login page object
├── tests/
│   ├── example.spec.ts         # Example tests
│   └── login.spec.ts           # Login page tests
├── playwright.config.ts        # Playwright configuration
└── package.json               # Dependencies
```

## Installation

```bash
npm install
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in UI mode
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed

# Debug tests
npm run test:debug

# Generate tests using codegen
npm run codegen

# View test report
npm run report
```

## Page Object Model Structure

Each page class extends `BasePage` and contains:
- **Locators**: Element selectors
- **Page Methods**: Actions specific to that page
- **Assertions**: Verification methods

Example:
```typescript
export class LoginPage extends BasePage {
  private readonly emailInput = '[data-testid="email"]';
  
  async login(email: string, password: string) {
    await this.page.fill(this.emailInput, email);
    // ... additional actions
  }
}
```

## Configuration

Edit `playwright.config.ts` to:
- Change browser configurations
- Set base URL
- Configure reporters
- Add web server setup

## Best Practices

- Use data-testid attributes for element selection
- Keep page objects focused and single-responsibility
- Use meaningful test names
- Organize tests by feature/page
- Use beforeEach hooks for common setup
