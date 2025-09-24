# FinancialPortfolio

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.0.2.

# Project summary

A small Angular (standalone components) app demonstrating a Financial Portfolio Dashboard with:

Summary cards (Total Investment, Current Value, Gain/Loss)

Asset Allocation (Chart.js pie chart)

Portfolio Performance (Chart.js line chart)

Investment form (Reactive Forms) with validation and review flow

Topbar (sticky, responsive) with router navigation

The project uses Chart.js for charts and Bootstrap 5 for layout & styling. Data for charts is mocked inside a PortfolioService.

# Prerequisites

Angular version 20 

node js version 20


# Installation

Run these commands in the project root:

npm install

# install Chart.js if not present

npm install chart.js

# install Bootstrap if you prefer local install

npm install bootstrap


# Project structure
src/
  app/
    components/
      dashboard/
        dashboard-index.component.ts
        dashboard.component.html
        dashboard.component.css
      charts/
        performance-chart.component.ts
        asset-allocation.component.ts
      investment/
        investment-form.component.ts
      topbar/
        topbar.component.ts
    models/
      portfolio.model.ts
      asset.model.ts
      investment.model.ts
    services/
      portfolio.service.ts
    app.routes.ts
    main.ts
  index.html
  styles.css

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
