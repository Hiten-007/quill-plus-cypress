# Quill Plus | Automation Testing

An end-to-end UI automation testing framework built using Cypress and Cucumber, following Behavior-Driven Development (BDD) principles to ensure reliable, maintainable, and scalable test execution.

---

## Overview

Quill Plus Automation Testing is a modern UI test automation framework developed using **Cypress** with **Cucumber (BDD)** integration. The framework is designed with a simplified and well-structured folder architecture, custom preprocessors, and global step definitions to support smooth execution of feature files.

The project emphasizes reliability and consistency by centralizing reusable test setup, implementing stubs and mocks where required, and automating critical user journeys of the Quill Plus platform.

---

## Features

- End-to-end UI automation using Cypress  
- Behavior-Driven Development (BDD) with Cucumber  
- Custom Cypress-Cucumber preprocessors  
- Global and reusable step definitions  
- Centralized stubs and mocks for consistent test behavior  
- Simplified and scalable folder structure  
- Reliable and maintainable UI test execution  

---

## Automated Test Scenarios

The framework automates key user flows, including:

- Login Flow  
  - Valid OTP login  
  - Invalid OTP validation  
- Practice Test Flow  
  - Random subject selection  
  - Random chapter selection  
  - Full test attempt and submission  

---

## Tech Stack

- **Automation Tool:** Cypress  
- **BDD Framework:** Cucumber  
- **Language:** JavaScript  
- **Testing Style:** Behavior-Driven Development (BDD)  
- **Assertions:** Cypress built-in assertions  
- **Stubs & Mocks:** Cypress stubs and mocks  

---

## Framework Architecture

The project follows a clean and simplified structure:

cypress
├── e2e → Feature files and test scenarios
├── stepDefs → Global step definitions
├── support → Custom commands, hooks, utilities
├── fixtures → Test data, mocks, stubs
├── plugins → Cypress-Cucumber preprocessors

---

## How It Works

1. Feature files define scenarios using Gherkin syntax  
2. Global step definitions map scenarios to Cypress commands  
3. Custom preprocessors enable Cucumber execution  
4. Stubs and mocks ensure consistent test behavior  
5. Cypress executes tests with built-in retries and assertions  
6. Centralized setup improves test reliability and maintenance  

---