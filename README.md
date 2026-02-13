# ☕ Coffee Cart Automation Project

This repository contains automated E2E tests for the [Coffee Cart](https://coffee-cart.app) educational application. The framework is built using **Playwright** with **TypeScript** and follows the **Page Object Model (POM)** pattern.

## 🚀 How to Run the Tests

Installation
1. Make sure you have Node.js installed, then run the following commands in your terminal:

npm install
npx playwright install

2. Create a .env file in the root directory and add the base URL:
BASE_URL=https://coffee-cart.app

3. Execution
Headless mode (default): npx playwright test
Headed mode (visible browser): npx playwright test --headed
UI Mode (interactive): npx playwright test --ui

Project Structure
pages/ — Page classes (Menu, Cart, Base) containing interaction logic.
components/ — Small UI components (e.g., Coffee Card).
fixtures/ — Custom fixtures for automatic page object instantiation in tests.
test-data/ — User credentials and static constants.
tests/ — Test scenarios (coffee.spec.ts).




