# POLARBEAR FINANCE
# MASTER PROJECT KNOWLEDGE BASE
## Part 1 — Project Foundation, Vision, Architecture and Technical Context

**Project name:** Polarbear Finance  
**Project identity:** 🐻‍❄️ Polarbear  
**Application type:** Personal Finance Management System  
**Development environment:** macOS  
**Project directory:** `~/Documents/INOUT`  
**Primary currency:** Indian Rupee (INR)  
**Currency symbol:** ₹  
**Primary timezone:** Asia/Kolkata  
**Frontend framework:** Next.js  
**Database:** Supabase / PostgreSQL  
**Authentication:** Supabase Auth  
**Automation:** Gmail + Google Apps Script  
**Visualization:** Recharts  
**Styling:** Tailwind CSS v4  
**Language:** TypeScript  

---

# SECTION 001 — PROJECT IDENTITY

001.001 Polarbear Finance is a personal financial management application.

001.002 The application is designed around the financial activities of an individual user.

001.003 The application combines manual financial tracking with automated transaction collection.

001.004 Its purpose is to reduce the need for manually entering every financial transaction.

001.005 It provides a centralized interface for understanding personal financial activity.

001.006 The application is designed to operate through a web browser.

001.007 It should be accessible from desktop computers.

001.008 It should also be accessible from mobile phones.

001.009 The application uses Supabase as its primary backend database platform.

001.010 The application uses Next.js for its web application architecture.

001.011 Google Apps Script is used for Gmail-based transaction automation.

001.012 Gmail acts as one of the transaction data sources.

001.013 The application is intended to replace or expand the original Google Sheets-based Polarbear workflow.

001.014 The project is not merely a static financial dashboard.

001.015 It is intended to function as a continuously updated financial tracking system.

001.016 Its data should originate from real transactions.

001.017 Its financial calculations should be based on actual stored records.

001.018 Its charts should reflect the same underlying financial data as its KPI cards.

001.019 Its automation should reduce repetitive user interaction.

001.020 Its design should remain simple enough for everyday use.

# SECTION 002 — ORIGINAL PROJECT MOTIVATION

002.001 The original Polarbear concept focused on automatic UPI transaction tracking.

002.002 Financial transactions were received through bank notifications and email messages.

002.003 The user wanted these notifications to be converted into structured financial records.

002.004 Gmail provided an accessible source for transaction notifications.

002.005 Google Apps Script provided an automation environment.

002.006 Google Sheets initially served as the transaction database and reporting interface.

002.007 The original workflow reduced manual transaction entry.

002.008 The original system was designed to identify transaction information from bank emails.

002.009 The automation extracted transaction amounts.

002.010 The automation extracted merchant or recipient names.

002.011 The automation extracted UPI reference numbers when available.

002.012 The automation recorded email identifiers.

002.013 The automation used identifiers to prevent duplicate processing.

002.014 The automation maintained Gmail labels to organize processed messages.

002.015 Google Sheets provided a backup and tracking mechanism.

002.016 Over time, the spreadsheet-based interface became insufficient for the broader project vision.

002.017 A dedicated web application offered more control over the user experience.

002.018 A dedicated database offered a more structured way to manage financial records.

002.019 A web dashboard could provide more advanced visualizations.

002.020 A dedicated application could combine transactions, categories, balances, and analytics.

002.021 This led to the development of Polarbear Finance as a Next.js application.

# SECTION 003 — PRODUCT VISION

003.001 Polarbear Finance should provide a single place to understand personal finances.

003.002 The user should be able to understand the current financial position without navigating multiple tools.

003.003 The Overview page should communicate the most important financial information.

003.004 The system should support both automatic and manual transaction creation.

003.005 The system should preserve transaction history.

003.006 The system should support categorization.

003.007 The system should support monthly financial reporting.

003.008 The system should calculate monthly financial summaries.

003.009 The system should distinguish income from expenses.

003.010 The system should distinguish transaction activity from stored opening balances.

003.011 The system should maintain historical financial records.

003.012 The system should support monthly saving calculations.

003.013 The system should maintain finalized monthly saving records.

003.014 The system should provide charts for understanding financial patterns.

003.015 The system should make data import possible.

003.016 The system should make data export possible.

003.017 The system should support automated data collection from Gmail.

003.018 The system should be responsive.

003.019 The system should remain lightweight.

003.020 The system should avoid unnecessary complexity.

003.021 The system should avoid requiring paid AI APIs for its core financial workflow.

003.022 The system should prioritize data correctness over decorative visualizations.

003.023 The system should avoid presenting calculated values without clear financial meaning.

003.024 The system should make it easy to verify individual transactions.

003.025 The system should be maintainable by one developer.

# SECTION 004 — CORE PRODUCT PRINCIPLES

004.001 Accuracy is more important than visual appearance.

004.002 Confirmed transactions should be distinguished from unconfirmed records.

004.003 A transaction should not affect financial totals merely because it exists in the database.

004.004 The transaction status should determine whether it contributes to confirmed financial calculations.

004.005 Monthly calculations should use a consistent month boundary.

004.006 Date interpretation should account for the Indian timezone.

004.007 Historical calculations should not change unexpectedly when a new month begins.

004.008 Monthly balance records should remain separate from transaction records.

004.009 Saving should be calculated using the defined financial rules.

004.010 Finalized savings should be treated differently from unfinalized monthly estimates.

004.011 Negative savings should remain negative.

004.012 Income should not be confused with savings.

004.013 Expenses should not be confused with net expenses.

004.014 The chart's net financial activity should not be confused with the monthly expense KPI.

004.015 Dashboard values should be derived from database information.

004.016 Hardcoded sample financial values should not be used in the real dashboard.

004.017 Automation should avoid duplicate transaction creation.

004.018 Imported records should be handled consistently.

004.019 The application should not expose private credentials.

004.020 The interface should remain usable on a small screen.

# SECTION 005 — TECHNOLOGY STACK

## 005.1 Next.js

005.001 Next.js is the primary web application framework.

005.002 The known project version is Next.js 16.5.3.

005.003 The application uses the App Router structure.

005.004 Application routes are organized under the `app` directory.

005.005 Server-side functionality can be implemented through Next.js route handlers.

005.006 The Gmail webhook endpoint is located under the API route structure.

005.007 The root page serves as the Overview dashboard.

005.008 Next.js provides the application build system.

005.009 The production build is executed using `npm run build`.

005.010 The development server is executed using `npm run dev`.

## 5.2 React

005.011 React is used to create the application's interactive interface.

005.012 The known React version is 19.3.1.

005.013 Client-side components manage interactive dashboard behaviour.

005.014 React state is used for changing interface values.

005.015 Effects are used where synchronization with external data or browser-side behaviour is necessary.

005.016 Components should be divided according to their responsibilities.

005.017 Reusable components should avoid duplicating financial calculations.

## 5.3 TypeScript

005.018 TypeScript provides static type checking.

005.019 TypeScript is used throughout the application.

005.020 Transaction objects have a known frontend interface.

005.021 Category objects have a known frontend interface.

005.022 Service return structures should remain consistent with their consumers.

005.023 Type errors should be resolved rather than bypassed unnecessarily.

## 5.4 Tailwind CSS

005.024 Tailwind CSS v4 is used for styling.

005.025 The application uses utility-based styling.

005.026 Design tokens should remain consistent.

005.027 Repeated visual patterns should use reusable components where practical.

005.028 Responsive utility classes should support different screen sizes.

## 5.5 Supabase

005.029 Supabase provides the database platform.

005.030 Supabase uses PostgreSQL.

005.031 Supabase Authentication is used for user login.

005.032 Database queries are executed through the Supabase client.

005.033 Row Level Security and database permissions are relevant to application access.

005.034 The application stores transaction information in Supabase.

005.035 The application stores categories in Supabase.

005.036 The application stores monthly balance information in Supabase.

005.037 Import logs are also stored in Supabase.

## 5.6 Recharts

005.038 Recharts provides chart visualization.

005.039 It is used for financial reporting components.

005.040 Chart values should be derived from the same underlying data used by the dashboard.

005.041 Charts should not independently invent financial definitions.

005.042 Chart labels should communicate the meaning of the values.

## 5.7 lucide-react

005.043 lucide-react supplies interface icons.

005.044 Icons should be visually consistent.

005.045 Icons should communicate their associated actions.

005.046 Icons should not replace important text labels where clarity is required.

# SECTION 006 — DEVELOPMENT ENVIRONMENT

006.001 The project is developed on macOS.

006.002 The primary project folder is `INOUT`.

006.003 Its known location is `~/Documents/INOUT`.

006.004 The project can be accessed using Terminal.

006.005 The development environment uses Node.js.

006.006 npm is used for dependency management and scripts.

006.007 Docker has also been installed in the user's development environment.

006.008 The known Docker version was 29.8.2.

006.009 The known Docker Compose version was 5.6.0.

006.010 Docker is not required for the documented standard local development commands.

006.011 The application can be started with the Next.js development server.

006.012 The local development URL is `http://localhost:3000`.

006.013 A network-accessible development URL was previously available on the local network.

006.014 That network URL can change depending on the active network.

006.015 Environment variables are stored in `.env.local`.

006.016 Environment variables should not be committed to a public repository.

006.017 The development server should be stopped before changing certain environment configurations.

006.018 The application should be rebuilt after significant TypeScript or application changes.

# SECTION 007 — BASIC DEVELOPMENT COMMANDS

007.001 Navigate to the project directory.

```bash
cd ~/Documents/INOUT
```

007.002 Install dependencies.

```bash
npm install
```

007.003 Start the development server.

```bash
npm run dev
```

007.004 Open the local application.

```text
http://localhost:3000
```

007.005 Build the application.

```bash
npm run build
```

007.006 Inspect package configuration.

```bash
cat package.json
```

007.007 Inspect the application directory.

```bash
ls -la app
```

007.008 Inspect the components directory.

```bash
ls -la components
```

007.009 Inspect the services directory.

```bash
ls -la lib/services
```

007.010 Read the dashboard service.

```bash
cat lib/services/dashboard.ts
```

007.011 Read the root page.

```bash
cat app/page.tsx
```

007.012 Inspect a specific section of a long file.

```bash
sed -n '1,200p' app/page.tsx
```

007.013 Inspect the next section.

```bash
sed -n '201,400p' app/page.tsx
```

007.014 Inspect installed package versions.

```bash
npm list next react typescript
```

007.015 Verify the production build after changes.

```bash
npm run build
```

# SECTION 008 — APPLICATION DIRECTORY ARCHITECTURE

008.001 The application uses the Next.js App Router.

008.002 The `app` directory contains route definitions.

008.003 The `components` directory contains reusable interface components.

008.004 The `lib` directory contains application utilities and services.

008.005 The `public` directory contains static assets.

008.006 The `.env.local` file contains local environment configuration.

008.007 The `package.json` file defines application scripts and dependencies.

008.008 The exact full directory tree can change during development.

008.009 The known architecture should be treated as a documented snapshot.

008.010 New files should follow the existing organizational pattern.

## Known Directory Snapshot

```text
INOUT/
│
├── app/
│   ├── page.tsx
│   ├── login/
│   ├── analytics/
│   ├── transactions/
│   ├── categories/
│   ├── import/
│   ├── export/
│   ├── settings/
│   ├── api/
│   │   └── gmail/
│   └── model-preview/
│
├── components/
│   ├── dashboard/
│   │   ├── dashboard-shell.tsx
│   │   ├── dashboard-overview.tsx
│   │   ├── dashboard-activity.tsx
│   │   ├── dashboard-analytics.tsx
│   │   ├── all-transactions.tsx
│   │   └── monthly-balance-modal.tsx
│   │
│   ├── add-transaction-dialog.tsx
│   └── logout-button.tsx
│
├── lib/
│   └── services/
│       ├── dashboard.ts
│       └── client.ts
│
├── public/
│
├── .env.local
├── package.json
└── ...
```

# SECTION 009 — APPLICATION ROUTES

009.001 `/` is the primary Overview route.

009.002 `/login` provides the login interface.

009.003 `/analytics` is a known analytics route.

009.004 `/transactions` is a known transactions route.

009.005 `/categories` provides category management.

009.006 `/import` provides CSV import functionality.

009.007 `/export` provides data export functionality.

009.008 `/settings` is a known settings route.

009.009 `/api/gmail` receives Gmail automation requests.

009.010 `/model-preview` is a known model preview route.

009.011 The existence of a route does not necessarily mean it is part of the main navigation.

009.012 The primary daily user experience is centered on Overview.

009.013 Transactions and Analytics should be visible within Overview.

009.014 Categories, Import, and Export are secondary functions.

009.015 Settings and Logout are accessible from the profile menu.

# SECTION 010 — PROJECT DESIGN PHILOSOPHY

010.001 Polarbear Finance uses a minimal visual direction.

010.002 The application should feel calm and organized.

010.003 The interface should not resemble a complicated accounting system.

010.004 The design should prioritize the user's most important financial information.

010.005 Large visual elements should be used only when they improve comprehension.

010.006 Cards should have consistent spacing.

010.007 Text should remain readable.

010.008 Primary values should have sufficient visual emphasis.

010.009 Secondary descriptions should not compete with financial values.

010.010 The interface should avoid excessive decoration.

010.011 The interface should use consistent border treatments.

010.012 Rounded surfaces should be used consistently.

010.013 Light and dark themes should retain the same information hierarchy.

010.014 The Polarbear identity should remain recognizable.

010.015 The design should work at desktop and mobile widths.

# SECTION 011 — LIGHT THEME DESIGN TOKENS

011.001 Linen is the primary light palette reference.

011.002 Linen uses `#F0E9DF`.

011.003 Cashmere uses `#D2C6B6`.

011.004 Warm Dove uses `#B7AA9A`.

011.005 Mushroom Stone uses `#8F8274`.

011.006 Soft Char uses `#6E655C`.

011.007 These values form the known light palette.

011.008 The palette should be applied consistently.

011.009 Text should maintain adequate contrast.

011.010 Important financial values should not become difficult to read.

011.011 Muted colors should be used for supporting information.

011.012 Background surfaces should remain visually distinct from cards.

011.013 Borders should not dominate the interface.

# SECTION 012 — DARK THEME DESIGN TOKENS

012.001 Deep Midnight Navy is part of the dark palette.

012.002 Deep Midnight Navy uses `#0D1B2A`.

012.003 Dark Slate Blue uses `#1B263B`.

012.004 Muted Blue uses `#415A77`.

012.005 These are the known dark theme palette references.

012.006 Dark mode should preserve readable text.

012.007 Dark mode should preserve the same information hierarchy as light mode.

012.008 Cards should remain distinguishable from the main background.

012.009 Charts should remain legible.

012.010 Icons should maintain adequate contrast.

# SECTION 013 — USER EXPERIENCE REQUIREMENTS

013.001 The Overview page should be the primary landing experience after authentication.

013.002 The user should see financial information without opening multiple pages.

013.003 Transactions should be accessible directly from Overview.

013.004 Analytics should be accessible directly from Overview.

013.005 Secondary management tools should not occupy unnecessary navigation space.

013.006 The Other menu should contain Categories.

013.007 The Other menu should contain Import.

013.008 The Other menu should contain Export.

013.009 The profile menu should provide access to Theme.

013.010 The profile menu should provide access to Settings.

013.011 The profile menu should provide Logout.

013.012 The top bar should display Total Saving.

013.013 The interface should remain consistent between navigation states.

013.014 The mobile interface should not require desktop-sized navigation.

013.015 Everyday financial information should be easy to locate.

# SECTION 014 — CORE APPLICATION MODULES

014.001 Dashboard module.

014.002 Transaction management module.

014.003 Analytics module.

014.004 Category management module.

014.005 CSV import module.

014.006 CSV export module.

014.007 Authentication module.

014.008 Profile and settings module.

014.009 Monthly balance module.

014.010 Gmail automation module.

014.011 Webhook integration module.

014.012 Database service module.

014.013 Financial calculation module.

014.014 Theme management module.

014.015 Responsive interface module.

# SECTION 015 — KNOWN COMPONENT RESPONSIBILITIES

015.001 `dashboard-shell.tsx` is a known dashboard shell component.

015.002 The dashboard shell is associated with the main dashboard interface.

015.003 `dashboard-overview.tsx` is a known overview component.

015.004 `dashboard-activity.tsx` is a known activity component.

015.005 `dashboard-analytics.tsx` is a known analytics component.

015.006 `all-transactions.tsx` is a known transaction listing component.

015.007 `monthly-balance-modal.tsx` is a known monthly balance interface component.

015.008 `add-transaction-dialog.tsx` is a known transaction creation component.

015.009 `logout-button.tsx` is a known logout component.

015.010 `dashboard.ts` is the known dashboard service.

015.011 `client.ts` is a known service client file.

015.012 Exact props and internal implementation details must be taken from the current source files.

015.013 Component names alone should not be used to infer unverified functionality.

015.014 Components should have clear responsibilities.

015.015 Financial calculations should remain consistent across components.

# SECTION 016 — PROJECT STATUS AND DOCUMENTATION LIMITATIONS

016.001 The last known production build completed successfully.

016.002 The build used Next.js 16.5.3.

016.003 TypeScript checking completed successfully in that recorded build.

016.004 Static page generation completed successfully in that recorded build.

016.005 The Gmail webhook had passed a transaction-saving test.

016.006 CSV import had been tested successfully.

016.007 Supabase permission problems had been resolved during development.

016.008 These statements describe the last known recorded status.

016.009 They do not guarantee the current local application has not changed.

016.010 The complete source code is not included in the available project history.

016.011 The complete SQL schema is not included in the available project history.

016.012 The exact current Google Apps Script source is not included in this documentation snapshot.

016.013 The exact current `.env.local` values are intentionally not reproduced.

016.014 The current tunnel URL should not be assumed from historical messages.

016.015 Future documentation should be updated when source files change.

---

## END OF PART 1

**Next part:** Application architecture in depth, App Router behaviour, component responsibilities, data flow, Supabase client structure, and service-layer design.

# PART 2 — APPLICATION ARCHITECTURE AND FRONTEND INTERNALS

## SECTION 017 — HIGH-LEVEL APPLICATION ARCHITECTURE

017.001 Polarbear Finance follows a frontend-and-backend web application architecture.

017.002 The frontend is implemented using Next.js and React.

017.003 TypeScript provides type definitions for application data.

017.004 Tailwind CSS provides the styling system.

017.005 Supabase provides authentication and persistent database storage.

017.006 The browser renders the application interface.

017.007 The application retrieves financial data from Supabase.

017.008 Retrieved information is transformed into frontend-compatible data.

017.009 Dashboard components display the resulting financial information.

017.010 User interactions can initiate database operations.

017.011 Gmail automation introduces an additional external data ingestion path.

017.012 Google Apps Script communicates with the application's Gmail API endpoint.

017.013 The API endpoint processes incoming automation requests.

017.014 Successfully processed transaction data can be stored in Supabase.

017.015 The Overview dashboard can then retrieve and display the stored transaction.

017.016 The application therefore has more than one transaction entry mechanism.

017.017 Manual entry is one transaction entry mechanism.

017.018 CSV import is another transaction entry mechanism.

017.019 Gmail automation is another transaction entry mechanism.

017.020 All mechanisms should eventually produce compatible transaction records.

## SECTION 018 — LOGICAL SYSTEM ARCHITECTURE

018.001 The frontend is responsible for displaying information.

018.002 The frontend is responsible for collecting user input.

018.003 The frontend should not independently redefine financial rules.

018.004 The service layer retrieves and processes dashboard data.

018.005 The database stores persistent financial information.

018.006 Supabase Authentication manages user identity and sessions.

018.007 API routes provide server-side HTTP endpoints.

018.008 External automation systems communicate through API endpoints.

018.009 Google Apps Script handles Gmail-specific processing.

018.010 Gmail provides incoming transaction notifications.

018.011 The database acts as the persistent source of application records.

018.012 The Overview page acts as the primary financial interface.

018.013 Analytics components provide deeper interpretation of financial data.

018.014 Import and export components support external data exchange.

018.015 Authentication protects access to the personal finance application.

## SECTION 019 — REQUEST AND DATA FLOW

019.001 A user opens the Polarbear Finance application.

019.002 The browser requests the relevant Next.js route.

019.003 Next.js resolves the requested page.

019.004 The page renders the required application components.

019.005 Client-side components initialize their required state.

019.006 The application obtains the relevant dashboard data.

019.007 The dashboard service communicates with Supabase.

019.008 Supabase returns the requested records when permissions allow.

019.009 The service processes the returned records.

019.010 Financial summaries are constructed.

019.011 The page receives the dashboard data.

019.012 KPI cards display the financial summaries.

019.013 Transaction components display transaction records.

019.014 Analytics components display aggregated information.

019.015 User interactions may trigger a refresh or a new database request.

019.016 The exact fetching mechanism should be verified in the current source code.

019.017 Do not assume that every component independently queries Supabase.

019.018 Prefer shared data when several components need the same information.

019.019 Avoid unnecessary duplicate database requests.

019.020 Preserve the distinction between raw database records and calculated summaries.

## SECTION 020 — APP ROUTER STRUCTURE

020.001 Next.js App Router organizes the application around the `app` directory.

020.002 Route directories determine URL paths.

020.003 A `page.tsx` file defines a page for its corresponding route.

020.004 A route can contain additional components and supporting files.

020.005 The root `app/page.tsx` corresponds to `/`.

020.006 The login route corresponds to `/login`.

020.007 The analytics route corresponds to `/analytics`.

020.008 The transactions route corresponds to `/transactions`.

020.009 The categories route corresponds to `/categories`.

020.010 The import route corresponds to `/import`.

020.011 The export route corresponds to `/export`.

020.012 The settings route corresponds to `/settings`.

020.013 The API route is located under `app/api/gmail`.

020.014 The API route is distinct from a normal visual page.

020.015 API route handlers process HTTP requests.

020.016 The application can have dedicated routes even when those routes are not displayed in the primary navigation.

020.017 Navigation visibility and route availability are separate concerns.

020.018 The current route architecture should be preserved unless the user explicitly requests a structural change.

## SECTION 021 — ROOT OVERVIEW PAGE

021.001 The root page is the central application experience.

021.002 The root route is `/`.

021.003 The root page is associated with `app/page.tsx`.

021.004 The page displays the primary financial dashboard.

021.005 It includes the financial KPI section.

021.006 It includes financial visualization components.

021.007 It includes transaction activity.

021.008 It includes analytics.

021.009 The Overview page should avoid unnecessary navigation requirements.

021.010 The user should be able to understand the primary financial situation from this page.

021.011 The page has used the `getDashboardData` service.

021.012 The service is imported from `@/lib/services/dashboard`.

021.013 The page has used React hooks including `useEffect`.

021.014 The page has used `useMemo`.

021.015 The page has used `useState`.

021.016 These hooks support state and derived interface behaviour.

021.017 Exact current hook responsibilities must be checked in the source file.

021.018 The page should not duplicate the same financial calculation in multiple unrelated places.

021.019 The page should not display stale values after a successful transaction update.

021.020 The page should keep its visual hierarchy consistent.

## SECTION 022 — DASHBOARD COMPONENT COMPOSITION

022.001 The dashboard is composed of multiple interface components.

022.002 A dashboard shell component is known to exist.

022.003 The shell provides a reusable dashboard structure.

022.004 The Overview component represents dashboard content.

022.005 The activity component represents activity-related content.

022.006 The analytics component represents financial analytics.

022.007 The All Transactions component displays transaction history.

022.008 The monthly balance modal provides a dedicated monthly balance interaction.

022.009 The add transaction dialog supports transaction creation.

022.010 The logout component provides authentication exit functionality.

022.011 Component boundaries should reflect meaningful responsibilities.

022.012 A component should not contain unrelated business logic merely because it is visually nearby.

022.013 Financial formulas should preferably be centralized.

022.014 Components should receive clear data and callback contracts.

022.015 A component should not assume that missing financial values are zero unless that behaviour is explicitly defined.

## SECTION 023 — DASHBOARD SHELL

023.001 The known shell file is `components/dashboard/dashboard-shell.tsx`.

023.002 The shell is associated with the overall dashboard layout.

023.003 It is part of the dashboard component architecture.

023.004 The shell should provide consistent application framing.

023.005 Navigation belongs to the broader dashboard experience.

023.006 The dashboard shell should remain visually consistent across its supported pages.

023.007 Theme presentation should remain consistent within the shell.

023.008 The shell should support responsive behaviour.

023.009 The shell should avoid duplicating page-specific financial calculations.

023.010 The exact implementation must be taken from the actual component file.

## SECTION 024 — DASHBOARD OVERVIEW COMPONENT

024.001 The known file is `components/dashboard/dashboard-overview.tsx`.

024.002 The component belongs to the Overview dashboard architecture.

024.003 It is separate from the root page file.

024.004 Its exact current props are not established by the available project notes.

024.005 Its current internal implementation should be inspected before modification.

024.006 It should use the shared financial data model where appropriate.

024.007 It should preserve the application design system.

024.008 It should avoid creating a second conflicting financial calculation system.

024.009 It should use consistent formatting for currency values.

024.010 Its responsibilities should remain distinct from analytics and transaction management.

## SECTION 025 — DASHBOARD ACTIVITY COMPONENT

025.001 The known file is `components/dashboard/dashboard-activity.tsx`.

025.002 The component is associated with dashboard activity.

025.003 Activity information should be based on real transaction records.

025.004 Activity records should use a consistent transaction representation.

025.005 Activity ordering should be explicit.

025.006 Newest-first ordering is a known desired display behaviour for transactions.

025.007 Activity values should not be treated as independent financial totals.

025.008 Displayed transaction information should match the corresponding stored record.

025.009 The exact current activity implementation should be verified before changes.

025.010 The component should not introduce duplicated transactions.

## SECTION 026 — ALL TRANSACTIONS COMPONENT

026.001 The known file is `components/dashboard/all-transactions.tsx`.

026.002 The component displays transaction history.

026.003 The component is intended to appear inside Overview.

026.004 It should not require the user to navigate to a separate page for ordinary transaction viewing.

026.005 It should display the transaction merchant or description.

026.006 It should display the transaction amount.

026.007 It should display the transaction type.

026.008 It should display the transaction date.

026.009 It should display the transaction category when available.

026.010 It should distinguish income from expenses.

026.011 It should preserve the sign and meaning of each amount.

026.012 It should use consistent Indian currency formatting.

026.013 It should support the desired newest-first ordering.

026.014 It should not silently discard valid transaction records.

026.015 It should not include unconfirmed records in confirmed financial totals.

026.016 Transaction visibility and financial inclusion are different concepts.

026.017 A transaction can be visible in a history interface without contributing to confirmed totals.

026.018 Transaction status should remain accessible to the relevant business logic.

026.019 The component should use the application's established transaction shape.

026.020 Any filtering behaviour should be explicit.

026.021 Any sorting behaviour should be deterministic.

026.022 Date sorting should use the underlying date value rather than a formatted display string.

026.023 Amount sorting should use numeric values.

026.024 Category labels should be resolved consistently.

026.025 Missing category values should not crash the interface.

## SECTION 027 — ADD TRANSACTION DIALOG

027.001 The known file is `components/add-transaction-dialog.tsx`.

027.002 The component supports manual transaction creation.

027.003 Manual entry is an important alternative to automated transaction ingestion.

027.004 A manually created transaction should use the same core data model as an imported transaction.

027.005 Transaction type should distinguish income and expenses.

027.006 Amount should be represented as a numeric financial value.

027.007 Transaction date should be stored in a consistent date representation.

027.008 Merchant or description should identify the transaction.

027.009 Category information should be compatible with the categories table.

027.010 The component should validate required information.

027.011 Invalid values should not be inserted as valid financial records.

027.012 The interface should provide useful validation feedback.

027.013 Successful creation should result in a persistent database record.

027.014 The Overview should reflect the new transaction.

027.015 The dashboard should refresh or update its state after successful creation.

027.016 The same transaction should not be inserted twice because of repeated submission.

027.017 Submission loading state should prevent accidental repeated actions where appropriate.

027.018 The exact current validation rules should be verified in the source.

027.019 The exact current database insert fields should be verified in the source.

027.020 The component should not independently redefine monthly savings formulas.

## SECTION 028 — MONTHLY BALANCE MODAL

028.001 The known file is `components/dashboard/monthly-balance-modal.tsx`.

028.002 The component is associated with monthly balance interactions.

028.003 Monthly balances are stored separately from transactions.

028.004 The known monthly balance field is `opening_balance`.

028.005 Monthly balance records are associated with a user.

028.006 Monthly balance records are associated with a month.

028.007 The known month identifier field is `month_start`.

028.008 Monthly saving is also stored in the monthly balance table.

028.009 A finalization timestamp is also known.

028.010 The known timestamp field is `finalized_at`.

028.011 The modal should preserve the meaning of opening balance.

028.012 Opening balance should not be confused with total income.

028.013 Opening balance should not be confused with monthly net activity.

028.014 Monthly saving should follow the established financial calculation.

028.015 Finalization should remain distinguishable from an ordinary monthly value.

028.016 The exact current modal actions must be verified from source code.

028.017 The exact finalization workflow must not be inferred from the component name alone.

028.018 The modal should provide understandable labels.

028.019 It should make the selected month clear.

028.020 It should prevent ambiguous financial edits.

## SECTION 029 — DASHBOARD ANALYTICS COMPONENT

029.001 The known file is `components/dashboard/dashboard-analytics.tsx`.

029.002 The component contains dashboard analytics functionality.

029.003 It is intended to appear below All Transactions in Overview.

029.004 It should present financial patterns rather than duplicate primary KPI cards.

029.005 Known analytics include Income versus Expenses.

029.006 Known analytics include Spending by Category.

029.007 Known analytics include Monthly Breakdown.

029.008 Income versus Expenses compares income and expenses over recent months.

029.009 Spending by Category displays expense distribution by category.

029.010 Monthly Breakdown displays monthly financial activity.

029.011 These visualizations should use actual financial records.

029.012 They should not use hardcoded sample values in the production dashboard.

029.013 Analytics should follow the confirmed transaction rule where appropriate.

029.014 Monthly aggregation should use consistent month boundaries.

029.015 Category aggregation should use the relevant category identifiers.

029.016 Category names should be resolved using category data.

029.017 Missing category references should be handled safely.

029.018 Chart totals should be traceable to their source records.

029.019 Chart definitions should be consistent with the dashboard financial model.

029.020 The analytics component has had work related to an `activeMonth` property.

029.021 The existence of that property in an earlier version does not prove that every chart is currently synchronized.

029.022 The actual current source should be treated as authoritative.

029.023 Chart synchronization is a known area requiring careful verification.

029.024 The Monthly Breakdown net calculation is `income - expenses`.

029.025 The Monthly Expense KPI calculation is `expenses - income`.

029.026 These values intentionally have opposite signs.

029.027 The application should label each calculation clearly.

## SECTION 030 — SERVICE LAYER

030.001 The known service directory is `lib/services`.

030.002 The known dashboard service file is `lib/services/dashboard.ts`.

030.003 The known client service file is `lib/services/client.ts`.

030.004 The service layer separates data access from interface presentation.

030.005 The dashboard service retrieves the data needed for the Overview.

030.006 The dashboard service processes transaction records.

030.007 The dashboard service retrieves categories.

030.008 The dashboard service retrieves payment accounts.

030.009 The dashboard service retrieves monthly balance information.

030.010 The dashboard service prepares financial summaries.

030.011 The dashboard service prepares category spending information.

030.012 The dashboard service prepares recent transaction information.

030.013 The page consumes the service result.

030.014 Components can then display the appropriate parts of the result.

030.015 Financial aggregation should not be independently reimplemented in every component.

030.016 Service errors should be handled intentionally.

030.017 Missing database records should be handled intentionally.

030.018 Null values should remain distinguishable from numeric zero.

030.019 The service should not silently convert unavailable financial information into misleading values.

030.020 Service return types should remain compatible with consuming components.

## SECTION 031 — DASHBOARD SERVICE RETURN STRUCTURE

031.001 The known service returns a profile property.

031.002 The known service returns all transaction records under `transactions`.

031.003 The known service returns categories.

031.004 The known service returns payment accounts.

031.005 The known service returns a monthly balance.

031.006 The known service returns a monthly balance finalization timestamp.

031.007 The known service returns finalized total saving.

031.008 The known service returns a summary object.

031.009 The summary object includes monthly expenses.

031.010 The summary object includes monthly income.

031.011 The summary object includes monthly net expense.

031.012 The service returns category spending information.

031.013 The service returns recent transactions.

031.014 The known structural representation is:

```typescript
{
  profile,
  transactions: allTransactions,
  categories: allCategories,
  accounts: allAccounts,
  monthlyBalance,
  monthlyBalanceFinalizedAt,
  finalizedTotalSaving,
  summary: {
    monthlyExpenses,
    monthlyIncome,
    monthlyNetExpense
  },
  categorySpending,
  recentTransactions
}
```

031.015 This structure is based on the recorded implementation context.

031.016 It should not be treated as a substitute for the current TypeScript interface.

031.017 Additional properties may exist in the actual source.

031.018 Some properties may have changed since the recorded snapshot.

031.019 A consuming component should use only properties defined by the actual service contract.

031.020 The service contract should be updated together with its consumers when changes are required.

## SECTION 032 — TRANSACTION DATA MODEL

032.001 Transactions represent individual financial events.

032.002 A transaction has a unique identifier.

032.003 A transaction has a transaction date.

032.004 A transaction has a merchant or description.

032.005 A transaction has an amount.

032.006 A transaction has a transaction type.

032.007 A transaction can reference a category.

032.008 A transaction has a status.

032.009 The known frontend TypeScript shape is:

```typescript
interface Transaction {
  id: string;
  transaction_date: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  category_id: string | null;
  status: string;
}
```

032.010 The identifier is represented as a string in the frontend.

032.011 The transaction date is represented as a string.

032.012 The merchant is represented as a string.

032.013 The amount is represented as a number.

032.014 The type is restricted to income or expense in this frontend interface.

032.015 The category identifier may be null.

032.016 The status is represented as a string.

032.017 The actual database schema may contain additional fields.

032.018 Additional automation identifiers should be documented from the actual schema.

032.019 Transaction amounts should be treated as numeric financial values.

032.020 Formatted currency strings should not be used as the underlying numeric amount.

## SECTION 033 — CATEGORY DATA MODEL

033.001 Categories classify financial transactions.

033.002 Categories are stored in a dedicated database table.

033.003 A category has an identifier.

033.004 A category has a name.

033.005 A category has a type.

033.006 A category may have a color.

033.007 The known frontend TypeScript interface is:

```typescript
interface Category {
  id: string;
  name: string;
  type: string;
  color: string | null;
}
```

033.008 Category identifiers connect transactions to category records.

033.009 Category names are useful for display.

033.010 Category types can distinguish different classification purposes.

033.011 Category colors can support visual distinction.

033.012 Category aggregation should use stable identifiers where possible.

033.013 Category names should not be assumed to be unique unless the database guarantees uniqueness.

033.014 Missing category records should be handled gracefully.

033.015 Category management should not corrupt existing transaction history.

## SECTION 034 — PAYMENT ACCOUNT DATA

034.001 The application has a known `payment_accounts` table.

034.002 The dashboard service returns account information.

034.003 Payment accounts represent a distinct data concept from categories.

034.004 A payment account can be associated with financial activity.

034.005 The exact current account fields are not established in the available project notes.

034.006 The exact relationships and constraints must be verified from Supabase.

034.007 Account-specific balances should not be invented from transaction category information.

034.008 Account-level analytics should use actual account relationships.

034.009 Account deletion should consider associated transaction history.

034.010 The account model should remain consistent across manual and automated transactions.

## SECTION 035 — CLIENT SERVICE

035.001 The known client service file is `lib/services/client.ts`.

035.002 The file is part of the application's service architecture.

035.003 Its exact current implementation is not available in the project context.

035.004 Its exact exports should be inspected before modifying imports.

035.005 Its responsibilities should not be inferred from its filename alone.

035.006 It should follow the application's existing Supabase client configuration.

035.007 Browser-side and server-side database access should use appropriate clients.

035.008 Client-side code should not receive privileged service-role credentials.

035.009 Environment configuration should be managed outside public frontend source code.

035.010 Any refactoring should preserve existing consumers.

## SECTION 036 — FRONTEND STATE MANAGEMENT

036.001 React state is used in the application.

036.002 The Overview page has used `useState`.

036.003 The Overview page has used `useEffect`.

036.004 The Overview page has used `useMemo`.

036.005 State should represent information that can change during interaction.

036.006 Derived financial values should be calculated from their source data.

036.007 Repeatedly storing the same derived value can cause synchronization problems.

036.008 `useMemo` can be used for expensive derived calculations where appropriate.

036.009 `useEffect` should be used for side effects.

036.010 Database requests should have a clear lifecycle.

036.011 Loading states should be represented intentionally.

036.012 Error states should be represented intentionally.

036.013 Empty states should be represented intentionally.

036.014 A missing value should not be silently treated as a valid financial amount.

036.015 State updates should not mutate existing arrays or objects directly.

036.016 A successful database operation should update or refresh the relevant interface state.

036.017 Components sharing the same dashboard data should not maintain contradictory copies unnecessarily.

036.018 The current application should be inspected before introducing a new state management library.

## SECTION 037 — DATA OWNERSHIP

037.001 Supabase stores persistent transaction records.

037.002 React state represents current interface state.

037.003 The dashboard service prepares information for dashboard consumption.

037.004 The Overview page coordinates the primary dashboard experience.

037.005 Individual components present their respective information.

037.006 Google Apps Script processes external email input.

037.007 The Gmail API endpoint receives automation requests.

037.008 Financial rules should have a clear authoritative implementation.

037.009 The same calculation should not have conflicting definitions in different files.

037.010 The database should remain the source of truth for persisted records.

037.011 A chart should not be considered authoritative merely because it visually displays a number.

037.012 A dashboard card should not override stored finalized financial records.

037.013 UI state should not be mistaken for persistent database state.

037.014 A successful local state update should not be described as a successful database save unless the database confirms it.

037.015 Data ownership should be clear during future refactoring.

## SECTION 038 — ERROR HANDLING

038.001 Supabase requests can fail.

038.002 Network requests can fail.

038.003 Authentication sessions can expire.

038.004 Database permissions can reject operations.

038.005 Invalid input can cause validation failures.

038.006 CSV files can contain malformed values.

038.007 Gmail messages can differ in formatting.

038.008 A webhook request can be unauthorized.

038.009 A duplicate transaction can be detected.

038.010 An automation request can contain incomplete information.

038.011 The interface should communicate actionable errors.

038.012 Error messages should not expose sensitive credentials.

038.013 The application should distinguish loading from failure.

038.014 Empty results should not automatically be treated as errors.

038.015 Database errors should be inspected rather than hidden.

038.016 Previous development encountered permission errors involving `transactions`.

038.017 Previous development encountered permission errors involving `import_logs`.

038.018 Those issues were resolved during the recorded development process.

038.019 Future permission errors should be diagnosed through Supabase policies and permissions.

038.020 Avoid bypassing security policies merely to make an interface work.

## SECTION 039 — DASHBOARD PERFORMANCE

039.001 The Overview page is the application's main information surface.

039.002 Its data requirements should be considered together.

039.003 Avoid unnecessary repeated database requests.

039.004 Avoid repeatedly calculating the same monthly aggregates in separate components.

039.005 Large transaction histories may require pagination or controlled display limits.

039.006 Chart datasets should contain only the required aggregation periods.

039.007 Expensive calculations should be moved into an appropriate shared layer.

039.008 React rendering should avoid unnecessary work.

039.009 Memoization should be used only when it improves actual performance or clarity.

039.010 Database indexes should be considered for frequently queried fields.

039.011 Actual index requirements must be based on observed query patterns.

039.012 Performance optimization should preserve financial correctness.

039.013 A faster incorrect financial calculation is not an acceptable optimization.

039.014 The application should remain usable on mobile devices.

039.015 Performance should be evaluated on real application data.

## SECTION 040 — FRONTEND DEVELOPMENT RULES

040.001 Preserve the existing application structure unless a change is required.

040.002 Inspect the current file before making a substantial replacement.

040.003 Preserve imports that remain necessary.

040.004 Remove imports only when they are genuinely unused.

040.005 Keep import statements on one line where practical.

040.006 Keep icon imports organized and concise.

040.007 Prefer complete-file replacements when they are safer than fragmented edits.

040.008 Explain where a replacement file belongs.

040.009 Explain terminal commands in plain language.

040.010 Wait for test output before proceeding to dependent steps.

040.011 Do not assume a build passed without its output.

040.012 Do not claim a feature works merely because its code compiles.

040.013 Test the affected workflow.

040.014 Preserve existing functionality.

040.015 Do not silently alter financial calculations.

040.016 Keep responsive behaviour.

040.017 Follow the existing design palette.

040.018 Keep the interface minimal.

040.019 Avoid introducing unnecessary packages.

040.020 Use the existing stack unless a change is justified.

---

# SECTION 041 — FRONTEND DATA CONTRACTS

041.001 A data contract defines the expected structure between application layers.

041.002 The transaction interface is one known data contract.

041.003 The category interface is another known data contract.

041.004 The dashboard service return structure is another known data contract.

041.005 Components should receive data in the expected shape.

041.006 Components should not silently reinterpret property names.

041.007 Database column names and frontend property names may differ.

041.008 Any mapping between database and frontend representations should be explicit.

041.009 Nullable fields should remain nullable.

041.010 Numeric values should remain numeric until display formatting.

041.011 Dates should remain machine-readable until display formatting.

041.012 Status values should retain their business meaning.

041.013 Transaction type should be consistent across ingestion methods.

041.014 Category references should point to valid category records where applicable.

041.015 Data contracts should be updated deliberately.

041.016 TypeScript interfaces should reflect actual application data.

041.017 Do not invent optional fields to suppress TypeScript errors.

041.018 Do not use `any` as a universal escape from type checking.

041.019 Validate external input before converting it into trusted application data.

041.020 Preserve compatibility when changing shared service interfaces.

# SECTION 042 — DATA REFRESH AND SYNCHRONIZATION

042.001 Financial information can change after manual entry.

042.002 Financial information can change after CSV import.

042.003 Financial information can change after Gmail automation.

042.004 Dashboard information should reflect successful database changes.

042.005 A component should not indefinitely display an outdated transaction list.

042.006 A successful insertion should be followed by a deliberate state update or refresh.

042.007 A failed insertion should not be presented as successful.

042.008 Refresh behaviour should be consistent across transaction creation paths.

042.009 The application should avoid unnecessary full-page reloads.

042.010 Shared dashboard state may be useful when several components display the same records.

042.011 A refreshed KPI should correspond to the refreshed transaction data.

042.012 A refreshed chart should correspond to the same reporting period as its labels.

042.013 A refreshed transaction list should use the same ordering rules.

042.014 The current implementation should be inspected before introducing polling.

042.015 Gmail automation should not require constant browser polling unless explicitly designed.

042.016 Database persistence and UI refresh are separate operations.

042.017 A record can be saved successfully while the browser still displays stale data.

042.018 A browser can display an optimistic update before persistence is confirmed.

042.019 The application should make that distinction clear.

042.020 Synchronization logic should be tested after every new ingestion method.

# SECTION 043 — DATE AND TIME REPRESENTATION

043.001 Transaction dates are stored in a machine-readable form.

043.002 The known frontend transaction date type is `string`.

043.003 Financial reporting uses the `Asia/Kolkata` timezone.

043.004 A month is a reporting period.

043.005 A date near midnight can belong to different calendar dates in different timezones.

043.006 UTC timestamps should not be blindly interpreted as Indian local dates.

043.007 Month grouping should be consistent across service calculations and charts.

043.008 Display formatting should not alter the stored transaction date.

043.009 Sorting should use normalized date values.

043.010 Invalid dates should be handled explicitly.

043.011 Date parsing should be tested with realistic input.

043.012 CSV import must account for date format differences.

043.013 Gmail parsing must account for email date representation.

043.014 The selected month should be normalized consistently.

043.015 The active month is represented in the known logic using a year-month prefix.

043.016 The active month calculation is:

```typescript
const activeMonth = selectedMonth
  ? selectedMonth.slice(0, 7)
  : currentMonth;
```

043.017 The selected month should be used consistently across dependent summaries.

043.018 A chart should not use a different month boundary from the KPI cards without a clear reason.

043.019 Historical monthly reports should remain reproducible.

043.020 Timezone changes should not unexpectedly shift historical transactions.

# SECTION 044 — CURRENCY REPRESENTATION

044.001 The application's primary currency is INR.

044.002 The currency symbol is `₹`.

044.003 Underlying amounts should remain numeric.

044.004 Currency formatting should occur at the presentation boundary.

044.005 Thousands separators should follow Indian number formatting where intended.

044.006 Negative values should be visibly distinguishable.

044.007 Zero should be displayed consistently.

044.008 Null should not automatically be formatted as zero.

044.009 Chart axis labels should use appropriate currency formatting.

044.010 Tooltips should display understandable amounts.

044.011 Tables should align financial values consistently.

044.012 Financial calculations should not use already formatted strings.

044.013 Rounding should be deliberate.

044.014 The application should avoid floating-point formatting inconsistencies.

044.015 Any future paise-level calculations should be handled consistently.

# SECTION 045 — FRONTEND ACCEPTANCE CRITERIA

045.001 The Overview route should load successfully.

045.002 The dashboard should display its primary financial cards.

045.003 The dashboard should display available transaction data.

045.004 The dashboard should display its financial visualizations.

045.005 The dashboard should not display invented transaction data.

045.006 The transaction list should show accurate amounts.

045.007 Income and expenses should be distinguishable.

045.008 Dates should display in the intended timezone.

045.009 Category names should display correctly.

045.010 The page should remain usable when there are no transactions.

045.011 The page should remain usable when monthly balance is unavailable.

045.012 The page should remain usable when a category is missing.

045.013 The page should communicate loading states.

045.014 The page should communicate errors.

045.015 The page should support mobile screen sizes.

045.016 The page should preserve the selected theme.

045.017 The page should refresh after a successful manual transaction.

045.018 The page should refresh after imported transactions.

045.019 The page should reflect transactions received through automation.

045.020 The financial calculations should follow the rules documented in Part 3.

---

## END OF PART 2

**Next part — Part 3: Financial data architecture and calculation engine.**

Topics:
- Transactions and their lifecycle.
- Confirmed versus unconfirmed records.
- Monthly income and expenses.
- Monthly Balance.
- Monthly Saving.
- Total Saving.
- Finalized monthly balances.
- Monthly Breakdown chart mathematics.
- Active-month selection.
- Historical calculations.
- Financial consistency and test cases.

# PART 3 — FINANCIAL DATA ARCHITECTURE AND CALCULATION ENGINE

## SECTION 046 — FINANCIAL SYSTEM OVERVIEW

046.001 Polarbear Finance is a transaction-driven personal finance application.

046.002 Financial records represent individual financial events.

046.003 Financial records are stored in Supabase.

046.004 Transactions are the primary source of income and expense activity.

046.005 Monthly balances are stored separately from transactions.

046.006 Categories classify transactions.

046.007 Payment accounts provide an additional financial classification dimension.

046.008 Transaction status determines whether a transaction contributes to confirmed calculations.

046.009 Monthly aggregation converts individual transactions into reporting values.

046.010 The dashboard displays aggregated financial information.

046.011 The analytics section presents additional interpretations of financial activity.

046.012 Monthly savings are derived using the established monthly balance logic.

046.013 Finalized savings are stored for historical reporting.

046.014 The system must distinguish transaction activity from account or opening balances.

046.015 The system must distinguish an estimated monthly value from a finalized monthly value.

046.016 Financial calculations should have explicit definitions.

046.017 Every displayed financial number should have a traceable source.

046.018 Financial formulas should not change simply because a UI component is redesigned.

046.019 Financial calculations should be tested independently of their visual presentation.

046.020 The financial model should remain consistent across Overview, Analytics, and transaction history.

# SECTION 047 — TRANSACTION AS A FINANCIAL EVENT

047.001 A transaction represents an individual financial event.

047.002 A transaction can represent money received.

047.003 A transaction can represent money spent.

047.004 A transaction has an amount.

047.005 A transaction has a date.

047.006 A transaction has a type.

047.007 A transaction can have a merchant or description.

047.008 A transaction can be associated with a category.

047.009 A transaction has a status.

047.010 A transaction is identified by its unique identifier.

047.011 Transactions are stored independently.

047.012 Multiple transactions can belong to the same month.

047.013 Multiple transactions can belong to the same category.

047.014 Multiple transactions can belong to the same payment account.

047.015 A transaction should not be confused with a monthly financial summary.

047.016 A transaction amount should not contain a preformatted currency string.

047.017 The underlying amount should be numeric.

047.018 The transaction date should remain machine-readable.

047.019 The transaction type should be explicit.

047.020 The transaction status should be preserved.

# SECTION 048 — TRANSACTION TYPES

048.001 The known frontend transaction type is `income`.

048.002 The other known frontend transaction type is `expense`.

048.003 Income represents money received.

048.004 Expense represents money spent.

048.005 The two types must remain distinguishable.

048.006 Income should increase income totals.

048.007 Expense should increase expense totals.

048.008 Expense should not be stored as a negative amount merely to indicate that it is an expense unless the database model explicitly defines that convention.

048.009 The known frontend model uses a separate `type` field.

048.010 Therefore, the amount and transaction type have separate responsibilities.

048.011 A ₹500 income transaction is represented by an amount of 500 and type `income`.

048.012 A ₹500 expense transaction is represented by an amount of 500 and type `expense`.

048.013 The sign of a chart's net value is calculated from income and expense totals.

048.014 The type should be used to classify transactions before aggregation.

048.015 A transaction with an unsupported type should not silently enter income or expense calculations.

048.016 Type validation should occur before insertion.

048.017 Imported records should be normalized to the supported transaction types.

048.018 Gmail-parsed records should also use the supported transaction types.

048.019 Manual entry should use the same type definitions.

048.020 All transaction entry methods should produce compatible data.

# SECTION 049 — TRANSACTION STATUS

049.001 Transactions have a status field.

049.002 The known financial rule requires confirmed transactions to contribute to confirmed financial calculations.

049.003 The status value used by this rule is `confirmed`.

049.004 The exact complete list of supported statuses is not established in the available project context.

049.005 The system should not invent additional status values without verifying the implementation.

049.006 A transaction can exist without being included in confirmed totals.

049.007 Transaction visibility and financial inclusion are different concepts.

049.008 A history table may display records with different statuses.

049.009 The financial aggregation must apply the confirmed status condition.

049.010 The known filtering condition is:

```typescript
status === "confirmed"
```

049.011 This condition should be applied before income and expense aggregation.

049.012 An unconfirmed transaction should not increase confirmed income.

049.013 An unconfirmed transaction should not increase confirmed expenses.

049.014 An unconfirmed transaction should not change confirmed monthly net expense.

049.015 An unconfirmed transaction should not change confirmed monthly chart values.

049.016 Status changes may change financial totals.

049.017 If a transaction becomes confirmed, the relevant totals should update.

049.018 If a confirmed transaction becomes unconfirmed, the relevant totals should decrease accordingly.

049.019 A transaction status change should be reflected consistently across dashboard components.

049.020 Status handling should be centralized where possible.

# SECTION 050 — CONFIRMED TRANSACTION FILTERING

050.001 Financial calculations begin with the relevant transaction set.

050.002 The relevant set is filtered by transaction status.

050.003 The known confirmed status is `confirmed`.

050.004 The filtering rule is:

```typescript
const confirmedTransactions = transactions.filter(
  (transaction) => transaction.status === "confirmed"
);
```

050.005 The filtered set is used for confirmed financial calculations.

050.006 Income aggregation should use confirmed income records.

050.007 Expense aggregation should use confirmed expense records.

050.008 Category spending should use the appropriate confirmed expense records.

050.009 Monthly chart calculations should use the appropriate confirmed records.

050.010 The same rule should be followed by the Overview and Analytics components.

050.011 A component should not independently include unconfirmed transactions in a confirmed total.

050.012 A transaction table may still display additional statuses where appropriate.

050.013 A visible transaction does not necessarily belong to the confirmed financial total.

050.014 Filtering should not mutate the original transaction collection.

050.015 A filtered array should be treated as a derived data set.

050.016 Status comparison should use the application's actual stored values.

050.017 Case normalization should not be added without checking current database conventions.

050.018 Null statuses should not be assumed to mean confirmed.

050.019 Missing statuses should be handled explicitly.

050.020 The filtering rule should be covered by tests.

# SECTION 051 — MONTHLY REPORTING PERIOD

051.001 Polarbear Finance organizes financial information by month.

051.002 A month represents a reporting period.

051.003 A monthly summary groups transactions into the same reporting month.

051.004 The application has a selected-month concept.

051.005 The application also has a current-month concept.

051.006 The active reporting month is derived from these values.

051.007 The known calculation is:

```typescript
const activeMonth = selectedMonth
  ? selectedMonth.slice(0, 7)
  : currentMonth;
```

051.008 The year-month representation is used for monthly selection.

051.009 A value such as `2026-12` identifies December 2026.

051.010 A transaction should belong to one reporting month.

051.011 The transaction's date determines its reporting period.

051.012 The timezone used for reporting is `Asia/Kolkata`.

051.013 Month grouping should use a consistent timezone interpretation.

051.014 Transactions around midnight require particular care.

051.015 A UTC timestamp can correspond to a different calendar date in India.

051.016 The application should avoid inconsistent date conversion.

051.017 The active month should be passed consistently to dependent components.

051.018 A chart showing one month should use the same reporting boundary as its corresponding KPI.

051.019 Historical month selection should not change the meaning of a stored opening balance.

051.020 Month boundaries should be tested explicitly.

# SECTION 052 — ACTIVE MONTH SELECTION

052.001 The active month is the reporting period currently used by dashboard calculations.

052.002 It can be determined from a selected month.

052.003 If a selected month exists, its year-month portion is used.

052.004 If no selected month exists, the current month is used.

052.005 The selected month is normalized using `slice(0, 7)`.

052.006 The known implementation is:

```typescript
const activeMonth = selectedMonth
  ? selectedMonth.slice(0, 7)
  : currentMonth;
```

052.007 The current month should be calculated using the intended timezone.

052.008 The active month should not depend on the browser's default timezone accidentally.

052.009 The same active month should be used when retrieving monthly income.

052.010 The same active month should be used when retrieving monthly expenses.

052.011 The same active month should be used when retrieving monthly balance information.

052.012 The same active month should be used when calculating monthly saving.

052.013 If a chart is intended to show multiple months, its reporting range should be defined separately.

052.014 A historical chart should not be forced into a single-month data set.

052.015 Selected-month behaviour should be tested.

052.016 Changing the selected month should update the relevant monthly summaries.

052.017 Changing the selected month should not alter transaction records.

052.018 Changing the selected month should not modify finalized historical data.

052.019 The active month is a reporting selection, not a transaction mutation.

052.020 Its behaviour should remain predictable.

# SECTION 053 — MONTHLY INCOME

053.001 Monthly income represents confirmed income transactions in the active month.

053.002 Only transactions with type `income` contribute.

053.003 Only confirmed transactions contribute.

053.004 Transactions outside the active month do not contribute.

053.005 Expenses do not contribute to monthly income.

053.006 Monthly income is an aggregation of individual transaction amounts.

053.007 A transaction amount should be numeric before aggregation.

053.008 The monthly income total should remain numeric.

053.009 Currency formatting should happen after calculation.

053.010 Monthly income should be consistent across KPI cards and relevant charts.

053.011 Monthly income should update after a new confirmed income transaction.

053.012 Monthly income should decrease if a confirmed income transaction is removed from the calculation set.

053.013 Monthly income should decrease if a transaction becomes unconfirmed.

053.014 Monthly income should update if a transaction date changes into or out of the active month.

053.015 Monthly income should update if its type changes.

053.016 Monthly income should not include a monthly opening balance.

053.017 Monthly income should not include finalized saving records.

053.018 Monthly income should not be calculated from formatted strings.

053.019 Monthly income should use the active reporting month.

053.020 Its definition should remain stable.

## Monthly Income Formula

Let:

- \(T\) represent all transactions.
- \(C\) represent confirmed transactions.
- \(M\) represent the active month.
- \(A(t)\) represent the amount of transaction \(t\).

Then:

\[
Income(M)=
\sum_{\substack{t \in T\\
status(t)=confirmed\\
type(t)=income\\
month(t)=M}} A(t)
\]

# SECTION 054 — MONTHLY EXPENSES

054.001 Monthly expenses represent confirmed expense transactions in the active month.

054.002 Only transactions with type `expense` contribute.

054.003 Only confirmed transactions contribute.

054.004 Transactions outside the active month do not contribute.

054.005 Income does not contribute to monthly expenses.

054.006 Monthly expenses are the sum of individual expense amounts.

054.007 Monthly expenses should remain a positive magnitude in the underlying aggregation when using the known amount-and-type model.

054.008 The net expense calculation applies income separately.

054.009 Monthly expenses should be consistent across the KPI and related analytics.

054.010 Monthly expenses should update after a new confirmed expense.

054.011 Monthly expenses should decrease if an expense becomes unconfirmed.

054.012 Monthly expenses should update if a transaction changes from expense to income.

054.013 Monthly expenses should update if a transaction date changes.

054.014 Monthly expenses should not include the opening balance.

054.015 Monthly expenses should not include stored monthly saving.

054.016 Monthly expenses should not be confused with total historical expenses.

054.017 Monthly expenses should not be confused with monthly net expense.

054.018 Currency formatting should happen after aggregation.

054.019 The active month should be used consistently.

054.020 Expense totals should be tested with transactions of both types.

## Monthly Expense Formula

\[
Expenses(M)=
\sum_{\substack{t \in T\\
status(t)=confirmed\\
type(t)=expense\\
month(t)=M}} A(t)
\]

# SECTION 055 — MONTHLY NET EXPENSE

055.001 Monthly net expense is a calculated financial value.

055.002 It is not the same as gross monthly expenses.

055.003 It is calculated by subtracting monthly income from monthly expenses.

055.004 The established formula is:

```typescript
monthlyNetExpense = monthlyExpenses - monthlyIncome;
```

055.005 The result can be positive.

055.006 The result can be zero.

055.007 The result can be negative.

055.008 A positive result means expenses exceed income.

055.009 A zero result means income equals expenses.

055.010 A negative result means income exceeds expenses.

055.011 This calculation is used by the monthly saving formula.

055.012 It should not be replaced with gross expenses.

055.013 It should not be replaced with income minus expenses.

055.014 The sign of the result has financial meaning.

055.015 The KPI should have a clear label.

055.016 A negative monthly net expense is not necessarily an error.

055.017 A negative monthly net expense means the month's income exceeded expenses.

055.018 The calculation should use confirmed monthly income and expenses.

055.019 It should use the same active month.

055.020 It should be derived from numeric values.

## Example

Assume:

```text
Monthly Income:   ₹5,000
Monthly Expenses: ₹3,000
```

Then:

```text
Monthly Net Expense = ₹3,000 - ₹5,000
                    = -₹2,000
```

The negative result means income exceeded expenses by ₹2,000.

## Another Example

```text
Monthly Income:   ₹1,000
Monthly Expenses: ₹3,500
```

Then:

```text
Monthly Net Expense = ₹3,500 - ₹1,000
                    = ₹2,500
```

The positive result means expenses exceeded income by ₹2,500.

# SECTION 056 — MONTHLY BALANCE

056.001 Monthly Balance is a separate financial concept from transaction totals.

056.002 Monthly Balance is retrieved from the `monthly_balances` table.

056.003 The known stored field is `opening_balance`.

056.004 The monthly balance record is associated with a user.

056.005 The monthly balance record is associated with a month.

056.006 The known month field is `month_start`.

056.007 The balance is used as an input to monthly saving calculation.

056.008 The balance is not the sum of monthly income.

056.009 The balance is not the sum of monthly expenses.

056.010 The balance is not monthly net expense.

056.011 The balance should not be calculated from a chart.

056.012 The stored value should be retrieved from the database.

056.013 If a monthly balance is unavailable, the application represents it as null.

056.014 Null has a different meaning from zero.

056.015 A zero balance is a valid numeric amount.

056.016 A null balance means no usable monthly balance value is available.

056.017 The UI should preserve this distinction.

056.018 The application should not silently turn null into zero.

056.019 The active month should determine the relevant balance record.

056.020 Historical monthly balances should be associated with their respective months.

# SECTION 057 — MONTHLY BALANCE DATABASE MODEL

057.001 The known table name is `monthly_balances`.

057.002 The known field `opening_balance` stores a monthly balance value.

057.003 The known field `monthly_saving` stores a monthly saving value.

057.004 The known field `finalized_at` stores a finalization timestamp.

057.005 The known field `user_id` associates the record with a user.

057.006 The known field `month_start` identifies the relevant month.

057.007 The exact column types should be confirmed from Supabase.

057.008 The exact constraints should be confirmed from Supabase.

057.009 The exact indexes should be confirmed from Supabase.

057.010 The exact default values should be confirmed from Supabase.

057.011 The exact relationships should be confirmed from Supabase.

057.012 The table should not be treated as an ordinary transaction table.

057.013 A monthly balance record represents a monthly financial reference point.

057.014 A transaction represents an individual financial event.

057.015 These two records have different responsibilities.

057.016 The database should preserve that separation.

057.017 Monthly balance retrieval should use the correct user identifier.

057.018 Monthly balance retrieval should use the correct month identifier.

057.019 A record from another month should not be used accidentally.

057.020 A record from another user should not be exposed.

# SECTION 058 — MONTHLY SAVING

058.001 Monthly Saving is calculated using the stored monthly balance.

058.002 Monthly Saving also uses monthly net expense.

058.003 The established formula is:

```typescript
const monthlySaving =
  monthlyBalance !== null
    ? monthlyBalance - monthlyNetExpense
    : null;
```

058.004 The calculation is conditional.

058.005 It runs only when `monthlyBalance` is not null.

058.006 If monthly balance is null, monthly saving is null.

058.007 A zero monthly balance is not null.

058.008 Therefore, a zero monthly balance still participates in the formula.

058.009 Monthly net expense is subtracted from monthly balance.

058.010 A positive monthly net expense reduces the calculated saving.

058.011 A negative monthly net expense increases the calculated saving.

058.012 The result can be positive.

058.013 The result can be zero.

058.014 The result can be negative.

058.015 Negative monthly saving must not be converted to a positive value.

058.016 Negative monthly saving should remain visible as a negative financial result.

058.017 The formula should not be replaced with income minus expenses alone.

058.018 The formula should not be replaced with expenses minus income alone.

058.019 The stored monthly balance is an essential input.

058.020 If the monthly balance is missing, the result remains unavailable.

## Mathematical Representation

Let:

- \(B(M)\) represent the stored monthly balance.
- \(E(M)\) represent monthly expenses.
- \(I(M)\) represent monthly income.
- \(N(M)\) represent monthly net expense.
- \(S(M)\) represent monthly saving.

Then:

\[
N(M)=E(M)-I(M)
\]

And, when the balance is available:

\[
S(M)=B(M)-N(M)
\]

Substituting:

\[
S(M)=B(M)-E(M)+I(M)
\]

## Example 1 — Positive Saving

```text
Monthly Balance:       ₹10,000
Monthly Income:         ₹5,000
Monthly Expenses:       ₹3,000
```

Calculation:

```text
Net Expense = 3,000 - 5,000
            = -2,000

Monthly Saving = 10,000 - (-2,000)
               = 12,000
```

## Example 2 — Negative Net Saving

```text
Monthly Balance:       ₹10,000
Monthly Income:         ₹2,000
Monthly Expenses:       ₹5,000
```

Calculation:

```text
Net Expense = 5,000 - 2,000
            = 3,000

Monthly Saving = 10,000 - 3,000
               = 7,000
```

## Example 3 — Missing Balance

```text
Monthly Balance: null
Monthly Income:   ₹2,000
Monthly Expenses: ₹1,000
```

Result:

```text
Monthly Saving: null
```

The application must not report ₹1,000 as monthly saving merely because income exceeded expenses.

# SECTION 059 — MONTHLY SAVING AND NET CASH FLOW

059.001 Monthly Saving and monthly net activity are different calculations.

059.002 Monthly net activity is derived from income and expenses.

059.003 Monthly Saving additionally depends on the stored monthly balance.

059.004 Monthly net activity does not require an opening balance.

059.005 Monthly Saving requires an available monthly balance.

059.006 A chart showing income minus expenses is not automatically a monthly saving chart.

059.007 A KPI displaying monthly saving should follow the stored balance formula.

059.008 These values should not be given interchangeable labels.

059.009 The application should explain what each value represents.

059.010 Financial visualizations should not imply that all calculated values have identical meanings.

059.011 The opening balance must remain distinguishable from new money received.

059.012 Monthly activity must remain distinguishable from the stored balance.

059.013 The application should not double-count income by adding it to an already updated balance without a defined accounting model.

059.014 The existing formula must remain authoritative unless the financial model is explicitly redesigned.

059.015 A future redesign should document the intended meaning of opening balance before changing any formula.

# SECTION 060 — TOTAL SAVING

060.001 Total Saving is a dashboard-level financial value.

060.002 The known implementation uses finalized monthly saving records.

060.003 The known source is the `monthly_balances` table.

060.004 The relevant stored field is `monthly_saving`.

060.005 The relevant finalization field is `finalized_at`.

060.006 Only finalized months contribute.

060.007 Unfinalized monthly values should not contribute to finalized Total Saving.

060.008 The total is calculated by summing finalized monthly saving values.

060.009 Negative monthly saving values must be included.

060.010 Negative values must remain negative.

060.011 A negative finalized month reduces Total Saving.

060.012 A positive finalized month increases Total Saving.

060.013 A zero finalized month does not change Total Saving.

060.014 Missing or null values require deliberate handling based on the actual database implementation.

060.015 The total should not be calculated from all transactions.

060.016 The total should not be calculated from all opening balances.

060.017 The total should not be calculated from all income records.

060.018 The total should not be calculated from all expense records.

060.019 The total represents the accumulated finalized monthly saving values.

060.020 The dashboard should distinguish Total Saving from current-month saving.

## Mathematical Representation

Let \(F\) be the set of finalized monthly balance records.

Let \(S_m\) be the stored `monthly_saving` for finalized month \(m\).

Then:

\[
TotalSaving=\sum_{m \in F} S_m
\]

## Example

| Month | Stored Monthly Saving | Finalized? |
|---|---:|---|
| January | ₹2,000 | Yes |
| February | ₹1,500 | Yes |
| March | -₹500 | Yes |
| April | ₹3,000 | No |

The total is:

```text
Total Saving = 2,000 + 1,500 - 500
             = ₹3,000
```

April is excluded because it is not finalized.

## Important Rule

The negative ₹500 from March must be included.

The unfinalized ₹3,000 from April must not be included.

# SECTION 061 — FINALIZED MONTHLY BALANCES

061.001 A finalized month is represented using the known `finalized_at` field.

061.002 Finalization distinguishes a completed monthly record from an unfinalized record.

061.003 Finalized monthly saving contributes to Total Saving.

061.004 Unfinalized monthly saving does not contribute to finalized Total Saving.

061.005 The finalization timestamp should be preserved.

061.006 The exact finalization workflow must be verified in the current application.

061.007 The exact operation that writes `monthly_saving` must be verified in the current application.

061.008 The database should remain the source of truth for finalization status.

061.009 A frontend-only flag should not replace persistent finalization state.

061.010 The application should not accidentally finalize the wrong month.

061.011 The month identifier should be checked before finalization.

061.012 The user identifier should be checked before finalization.

061.013 Finalized records should be treated consistently by the dashboard service.

061.014 Finalization should not cause duplicate monthly records.

061.015 Finalization should not silently erase historical values.

061.016 If editing finalized records is allowed, the policy should be explicitly defined.

061.017 The application should not assume that finalized values can never change unless that is guaranteed by implementation.

061.018 Historical reports should reflect stored finalized values.

061.019 Total Saving should update when a month is finalized.

061.020 Total Saving should update if a finalized saving value is legitimately corrected.

# SECTION 062 — MONTHLY BREAKDOWN CHART

062.001 Monthly Breakdown is a financial visualization.

062.002 It presents monthly income and expense information.

062.003 It also presents a net financial activity value.

062.004 The known chart formula is:

```typescript
net = income - expenses;
```

062.005 This is different from the Monthly Expense KPI calculation.

062.006 Monthly Expense KPI calculation is:

```typescript
monthlyNetExpense = monthlyExpenses - monthlyIncome;
```

062.007 The two formulas have opposite signs.

062.008 Both formulas are mathematically valid for their respective meanings.

062.009 The chart net represents income less expenses.

062.010 The KPI net expense represents expenses less income.

062.011 The chart should label its value clearly.

062.012 A chart should not call income minus expenses `monthlyNetExpense`.

062.013 A chart should not call expenses minus income `net savings` without defining the balance context.

062.014 The chart should use the relevant monthly aggregation.

062.015 The chart should display accurate month labels.

062.016 The chart should use consistent currency formatting.

062.017 The chart should update when source transactions change.

062.018 The chart should respect confirmed transaction status.

062.019 The chart should respect its intended reporting range.

062.020 The chart should not use hardcoded monthly examples in production.

## Chart Formula

\[
MonthlyNetActivity=Income-Expenses
\]

## Example

```text
Income:   ₹0
Expenses: ₹1,270

Net Activity = 0 - 1,270
             = -₹1,270
```

This explains the previously observed example:

```text
Dec 2026
-₹1,270

Income: ₹0
Expenses: ₹1,270
```

The negative value means that expenses exceeded income during the reporting month.

# SECTION 063 — MONTHLY BREAKDOWN AND KPI CONSISTENCY

063.001 The Monthly Breakdown chart and KPI cards may show related values.

063.002 Related values should still retain their distinct definitions.

063.003 Monthly Expense uses expenses minus income.

063.004 Monthly Breakdown net uses income minus expenses.

063.005 These values are opposites when calculated from the same source data.

063.006 If the chart shows -₹1,270, the corresponding net expense is ₹1,270.

063.007 The chart should not be modified simply to force its sign to match the KPI.

063.008 Instead, the chart label should explain its meaning.

063.009 The monthly balance is another separate input.

063.010 Monthly saving depends on monthly balance and monthly net expense.

063.011 The chart does not automatically represent monthly saving.

063.012 The three KPI cards should not be calculated using the same formula.

063.013 Each KPI must have its own financial definition.

063.014 The dashboard should communicate these distinctions.

063.015 A future chart redesign should preserve these rules unless the financial model is explicitly changed.

# SECTION 064 — MONTHLY FINANCIAL DATA EXAMPLE

064.001 Consider a reporting month with confirmed transactions.

064.002 The month contains ₹8,000 of income.

064.003 The month contains ₹5,000 of expenses.

064.004 The stored monthly balance is ₹20,000.

064.005 Monthly income is ₹8,000.

064.006 Monthly expenses are ₹5,000.

064.007 Monthly net expense is calculated as ₹5,000 minus ₹8,000.

064.008 Monthly net expense is -₹3,000.

064.009 Monthly saving is ₹20,000 minus -₹3,000.

064.010 Monthly saving is ₹23,000.

064.011 Monthly Breakdown net is ₹8,000 minus ₹5,000.

064.012 Monthly Breakdown net is ₹3,000.

064.013 The Monthly Breakdown chart therefore displays positive ₹3,000 net activity.

064.014 The Monthly Expense KPI displays -₹3,000 if it directly displays monthly net expense.

064.015 The Monthly Saving calculation displays ₹23,000.

064.016 These three values are not interchangeable.

064.017 Their differences arise from their distinct definitions.

064.018 The monthly balance is a stored input.

064.019 Income and expenses are aggregated from transactions.

064.020 The result should be reproducible from the underlying records.

# SECTION 065 — MONTHLY CALCULATION TEST CASES

065.001 A month with no transactions should have zero confirmed income and zero confirmed expenses, assuming successful retrieval.

065.002 If monthly balance is missing, monthly saving should remain null.

065.003 If monthly balance is zero, the monthly saving formula should still execute.

065.004 If income exceeds expenses, monthly net expense should be negative.

065.005 If expenses exceed income, monthly net expense should be positive.

065.006 If income equals expenses, monthly net expense should be zero.

065.007 If income exceeds expenses, Monthly Breakdown net should be positive.

065.008 If expenses exceed income, Monthly Breakdown net should be negative.

065.009 If income equals expenses, Monthly Breakdown net should be zero.

065.010 An unconfirmed income transaction should not increase monthly income.

065.011 An unconfirmed expense transaction should not increase monthly expenses.

065.012 A confirmed income transaction should increase monthly income.

065.013 A confirmed expense transaction should increase monthly expenses.

065.014 A transaction in another month should not affect the active month's KPI.

065.015 A transaction in the active month should affect the relevant KPI.

065.016 A finalized negative monthly saving should reduce Total Saving.

065.017 An unfinalized monthly saving should not contribute to Total Saving.

065.018 A finalized positive monthly saving should increase Total Saving.

065.019 A finalized zero monthly saving should not change Total Saving.

065.020 Null monthly balance should not be treated as zero.

# SECTION 066 — FINANCIAL TEST SCENARIOS

## Scenario A — No Transactions

066.001 Confirmed income is zero.

066.002 Confirmed expenses are zero.

066.003 Monthly net expense is zero.

066.004 Monthly Breakdown net activity is zero.

066.005 Monthly saving is zero only if a valid monthly balance of zero exists.

066.006 If monthly balance is null, monthly saving is null.

## Scenario B — Income Only

066.007 Income is ₹5,000.

066.008 Expenses are zero.

066.009 Monthly net expense is -₹5,000.

066.010 Monthly Breakdown net activity is ₹5,000.

066.011 If monthly balance is ₹10,000, monthly saving is ₹15,000.

## Scenario C — Expenses Only

066.012 Income is zero.

066.013 Expenses are ₹2,500.

066.014 Monthly net expense is ₹2,500.

066.015 Monthly Breakdown net activity is -₹2,500.

066.016 If monthly balance is ₹10,000, monthly saving is ₹7,500.

## Scenario D — Equal Income and Expenses

066.017 Income is ₹4,000.

066.018 Expenses are ₹4,000.

066.019 Monthly net expense is zero.

066.020 Monthly Breakdown net activity is zero.

066.021 If monthly balance is ₹10,000, monthly saving is ₹10,000.

## Scenario E — Unconfirmed Transaction

066.022 A ₹5,000 expense exists.

066.023 Its status is not `confirmed`.

066.024 It should not increase confirmed monthly expenses.

066.025 It should not change confirmed monthly net expense.

066.026 It should not change the confirmed Monthly Breakdown chart.

## Scenario F — Finalized Negative Saving

066.027 January finalized saving is ₹2,000.

066.028 February finalized saving is -₹1,000.

066.029 Total Saving is ₹1,000.

066.030 The negative value must not be removed.

## Scenario G — Unfinalized Month

066.031 January finalized saving is ₹2,000.

066.032 February unfinalized saving is ₹5,000.

066.033 Total Saving remains ₹2,000.

066.034 February is excluded until finalized.

# SECTION 067 — FINANCIAL DATA VALIDATION

067.001 Transaction amounts should be numeric.

067.002 Transaction amounts should be valid financial values.

067.003 Transaction types should be supported.

067.004 Transaction statuses should be handled consistently.

067.005 Transaction dates should be valid.

067.006 Category identifiers should reference appropriate records when present.

067.007 Monthly balance records should identify the correct month.

067.008 Monthly balance records should identify the correct user.

067.009 Monthly saving should use the correct stored opening balance.

067.010 Finalization timestamps should be interpreted consistently.

067.011 Imported amounts should be normalized before storage.

067.012 Gmail-parsed amounts should be normalized before storage.

067.013 Manual amounts should be validated before storage.

067.014 Currency formatting should not be written back as the numeric amount.

067.015 Invalid records should not silently enter financial calculations.

067.016 Null values should have explicit meaning.

067.017 Missing values should not automatically be replaced with zero.

067.018 Duplicate records should be addressed by ingestion logic.

067.019 Financial totals should be reproducible.

067.020 Validation should happen at appropriate application and database boundaries.

# SECTION 068 — FINANCIAL CALCULATION OWNERSHIP

068.001 The dashboard service is a known location for dashboard financial processing.

068.002 The Overview page has used dashboard service output.

068.003 The monthly saving formula is known to be calculated in `app/page.tsx` in the recorded implementation.

068.004 The monthly balance comes from the database.

068.005 Total Saving is based on finalized monthly saving records.

068.006 Monthly Breakdown uses income minus expenses.

068.007 The financial logic currently exists across the service and page-level calculation context.

068.008 This distribution should be understood before refactoring.

068.009 A future shared financial calculation module may reduce duplication.

068.010 Such a refactor should preserve every established formula.

068.011 The source of each financial value should be documented.

068.012 The dashboard service should not calculate a value differently from the Overview page.

068.013 Analytics should not create a contradictory definition.

068.014 Monthly Saving should not be calculated independently in multiple components.

068.015 Total Saving should not be approximated from transaction history.

068.016 Finalization should remain tied to stored database information.

068.017 Formula changes should require explicit product-level decisions.

068.018 Existing financial records should be tested against any proposed formula change.

068.019 Historical outputs should be compared before and after refactoring.

068.020 A successful build alone does not prove financial correctness.

# SECTION 069 — FINANCIAL REGRESSION TESTING

069.001 A regression test verifies that previously correct behaviour remains correct.

069.002 Financial formulas require regression testing.

069.003 Monthly income should be tested.

069.004 Monthly expenses should be tested.

069.005 Monthly net expense should be tested.

069.006 Monthly balance retrieval should be tested.

069.007 Monthly saving should be tested.

069.008 Total Saving should be tested.

069.009 Finalized-month filtering should be tested.

069.010 Negative monthly saving should be tested.

069.011 Unconfirmed transactions should be tested.

069.012 Historical-month selection should be tested.

069.013 Indian timezone boundaries should be tested.

069.014 Monthly Breakdown net activity should be tested.

069.015 Chart values should be compared with underlying transaction totals.

069.016 KPI values should be compared with service output.

069.017 Null balance behaviour should be tested.

069.018 Zero balance behaviour should be tested.

069.019 A chart should not silently change a value's financial meaning.

069.020 Financial regression tests should run after significant calculation changes.

# SECTION 070 — FINANCIAL INVARIANTS

070.001 Confirmed monthly income is the sum of confirmed income records in the active month.

070.002 Confirmed monthly expenses are the sum of confirmed expense records in the active month.

070.003 Monthly net expense equals expenses minus income.

070.004 Monthly Breakdown net equals income minus expenses.

070.005 Monthly net expense and Monthly Breakdown net are opposites for identical source totals.

070.006 Monthly balance is sourced from `monthly_balances.opening_balance`.

070.007 Monthly saving requires an available monthly balance.

070.008 Monthly saving equals monthly balance minus monthly net expense.

070.009 Total Saving uses finalized monthly saving values.

070.010 Negative finalized savings remain included.

070.011 Unfinalized months do not contribute to finalized Total Saving.

070.012 A null monthly balance is not equivalent to a zero monthly balance.

070.013 Transactions outside the active month do not affect active-month KPIs.

070.014 Unconfirmed transactions do not affect confirmed financial totals.

070.015 All financial values should be derived from consistent source data.

070.016 The display label should accurately describe the formula.

070.017 The application's timezone should be consistent.

070.018 The financial model should not be changed by styling modifications.

070.019 Financial calculations should be testable without rendering the dashboard.

070.020 Every future feature should preserve these invariants unless the user explicitly approves a financial model change.

---

## END OF PART 3

**Next part — Part 4: Supabase database architecture and data management.**

Topics:
- PostgreSQL and Supabase structure.
- All known tables.
- Table responsibilities.
- Transaction relationships.
- Categories and payment accounts.
- Monthly balances.
- Import logs.
- Authentication and user ownership.
- Row Level Security.
- Database permissions.
- Query design.
- Data integrity.
- Indexing and migrations.
- Database troubleshooting.

# PART 4 — SUPABASE DATABASE ARCHITECTURE AND DATA MANAGEMENT

# SECTION 071 — DATABASE ARCHITECTURE OVERVIEW

071.001 Polarbear Finance uses Supabase as its backend data platform.

071.002 Supabase provides PostgreSQL database functionality.

071.003 PostgreSQL stores the application's persistent financial information.

071.004 The application communicates with the database through Supabase clients.

071.005 Authentication is also provided through Supabase.

071.006 The database stores transaction records.

071.007 The database stores category records.

071.008 The database stores payment account records.

071.009 The database stores profile information.

071.010 The database stores import logs.

071.011 The database stores monthly balance records.

071.012 Each table represents a particular application data concept.

071.013 Tables should not be used interchangeably.

071.014 Database relationships connect related records.

071.015 Constraints protect data integrity.

071.016 Queries retrieve records for application functionality.

071.017 Database permissions control which operations are allowed.

071.018 Row Level Security can restrict access based on user identity.

071.019 Database design should preserve financial correctness.

071.020 The database is the persistent source of truth for saved financial records.

# SECTION 072 — KNOWN DATABASE TABLES

072.001 The project has a `profiles` table.

072.002 The project has a `categories` table.

072.003 The project has a `payment_accounts` table.

072.004 The project has a `transactions` table.

072.005 The project has an `import_logs` table.

072.006 The project has a `monthly_balances` table.

072.007 These are the known tables from the recorded development context.

072.008 Additional database objects may exist.

072.009 The complete schema has not been independently verified in this documentation.

072.010 Exact column types must be obtained from the actual Supabase schema.

072.011 Exact primary keys must be obtained from the actual Supabase schema.

072.012 Exact foreign keys must be obtained from the actual Supabase schema.

072.013 Exact constraints must be obtained from the actual Supabase schema.

072.014 Exact indexes must be obtained from the actual Supabase schema.

072.015 Exact database triggers must be obtained from the actual Supabase schema.

072.016 Exact database functions must be obtained from the actual Supabase schema.

072.017 A table's existence does not establish its complete schema.

072.018 Application interfaces should not be mistaken for database definitions.

072.019 Database documentation should be updated when migrations change the schema.

072.020 Schema changes should be tracked deliberately.

# SECTION 073 — PROFILES TABLE

073.001 The known table name is `profiles`.

073.002 The table represents application profile information.

073.003 The dashboard service returns a profile property.

073.004 The application previously had one profile row.

073.005 The exact profile columns are not established here.

073.006 The exact relationship between `profiles` and Supabase Auth must be verified.

073.007 The profile may be associated with an authenticated user.

073.008 The user identifier should be handled consistently.

073.009 Profile data should not be confused with financial transaction data.

073.010 Profile information should not be used as a substitute for authentication identity.

073.011 Profile access should be appropriately restricted.

073.012 A profile should not expose another user's private information.

073.013 Profile updates should be validated.

073.014 Missing profile data should be handled by the application.

073.015 Profile creation behaviour should be checked in the actual implementation.

073.016 Do not assume a database trigger creates profiles unless verified.

073.017 Profile deletion behaviour should be documented before implementation.

073.018 Profile relationships should remain consistent with authentication.

073.019 Profile queries should use the intended authenticated user.

073.020 Changes should preserve existing profile information.

# SECTION 074 — CATEGORIES TABLE

074.001 The known table name is `categories`.

074.002 Categories classify financial transactions.

074.003 The dashboard service retrieves category information.

074.004 Categories have a frontend identifier.

074.005 Categories have a frontend name.

074.006 Categories have a frontend type.

074.007 Categories can have a frontend color.

074.008 The known frontend interface is:

```typescript
interface Category {
  id: string;
  name: string;
  type: string;
  color: string | null;
}
```

074.009 The frontend interface does not establish every database column.

074.010 The category identifier connects a transaction to its classification.

074.011 Category names are used in the interface.

074.012 Category types help distinguish classification purposes.

074.013 Category colors can support visual analytics.

074.014 Spending by Category uses category information.

074.015 Category spending should be based on the appropriate confirmed expense records.

074.016 A category should not be assumed to exist merely because a transaction contains a category identifier.

074.017 Category references should be validated.

074.018 Category deletion should consider existing transactions.

074.019 Category renaming should not break transaction relationships.

074.020 Category management should preserve historical reporting.

# SECTION 075 — CATEGORY DATA RELATIONSHIPS

075.001 A transaction may reference a category.

075.002 The known transaction field is `category_id`.

075.003 The field may be null.

075.004 A null category identifier represents an unassigned category reference.

075.005 A non-null category identifier should refer to an appropriate category record.

075.006 The exact foreign-key constraint must be verified.

075.007 Category lookup should use stable identifiers.

075.008 Category names should be used for display.

075.009 Aggregation should avoid relying exclusively on category name strings.

075.010 Renaming a category should not require rewriting every transaction if relationships use identifiers.

075.011 The actual schema should determine whether this relationship is enforced by a foreign key.

075.012 Category deletion may require reassignment or a defined deletion policy.

075.013 Historical transactions should remain meaningful after category changes.

075.014 Missing categories should have a fallback display.

075.015 Category analytics should handle unassigned transactions.

075.016 The application should avoid dropping unassigned expenses from overall expense totals.

075.017 Category totals should reconcile with the included expense population when all categories are accounted for.

075.018 Category colors should not determine financial classification.

075.019 Category type should not be inferred from its color.

075.020 Category relationships should be tested after schema changes.

# SECTION 076 — PAYMENT ACCOUNTS TABLE

076.001 The known table name is `payment_accounts`.

076.002 The table represents payment account information.

076.003 The dashboard service returns account information.

076.004 Payment accounts are separate from categories.

076.005 A payment account can represent the source or destination associated with a transaction.

076.006 The exact current account fields are not established.

076.007 The exact account relationships are not established.

076.008 The exact account creation workflow is not established.

076.009 The exact account deletion workflow is not established.

076.010 The exact account balance calculation is not established.

076.011 Account data should not be invented from the dashboard interface.

076.012 Account records should use stable identifiers.

076.013 Account ownership should be enforced.

076.014 Account names should be displayed consistently.

076.015 Account changes should not silently corrupt transaction history.

076.016 Historical transactions should retain meaningful account references.

076.017 Account deletion should consider associated transactions.

076.018 Account-level reporting should use actual database relationships.

076.019 Account information should not be exposed to unauthorized users.

076.020 Future account features should preserve the existing financial model.

# SECTION 077 — TRANSACTIONS TABLE

077.001 The known table name is `transactions`.

077.002 It stores individual financial transaction records.

077.003 It is one of the core tables of Polarbear Finance.

077.004 The frontend transaction interface includes `id`.

077.005 The frontend transaction interface includes `transaction_date`.

077.006 The frontend transaction interface includes `merchant`.

077.007 The frontend transaction interface includes `amount`.

077.008 The frontend transaction interface includes `type`.

077.009 The frontend transaction interface includes `category_id`.

077.010 The frontend transaction interface includes `status`.

077.011 The exact complete database schema is not established here.

077.012 Additional fields may exist.

077.013 Automation-related identifiers may exist.

077.014 The exact account relationship must be verified.

077.015 The exact user ownership field must be verified in the actual schema.

077.016 The recorded project queries use user ownership concepts.

077.017 Transactions are retrieved by the dashboard service.

077.018 Confirmed transactions contribute to confirmed financial totals.

077.019 The transaction table supports multiple ingestion mechanisms.

077.020 All ingestion mechanisms should produce compatible records.

# SECTION 078 — TRANSACTION TABLE DATA INTEGRITY

078.001 Every transaction should have a valid identifier.

078.002 Every transaction should have a valid amount.

078.003 Every transaction should have a supported type.

078.004 Every transaction should have a valid date.

078.005 Every transaction should have a meaningful status.

078.006 Merchant or description information should be normalized.

078.007 Category references should be valid where present.

078.008 User ownership should be enforced.

078.009 Duplicate ingestion should be controlled.

078.010 Database constraints should protect important invariants.

078.011 The exact constraint definitions must be verified.

078.012 Amount values should use an appropriate numeric database type.

078.013 Currency values should not be stored as arbitrary formatted strings.

078.014 Date fields should use an appropriate database date or timestamp type.

078.015 Transaction types should follow a consistent convention.

078.016 Status values should follow a consistent convention.

078.017 Invalid records should be rejected or placed into an appropriate review process.

078.018 Transaction edits should preserve historical correctness.

078.019 Transaction deletion should be deliberate.

078.020 Transaction records should remain auditable where required by the application.

# SECTION 079 — IMPORT LOGS TABLE

079.001 The known table name is `import_logs`.

079.002 It is associated with import activity.

079.003 CSV import is a known application feature.

079.004 Gmail automation also processes incoming transaction data.

079.005 The exact current responsibilities of `import_logs` must be verified.

079.006 The exact columns are not established here.

079.007 The exact status values are not established here.

079.008 The exact relationships are not established here.

079.009 Import logging should not be confused with transaction storage.

079.010 A transaction is the financial record.

079.011 An import log represents an import-related operation or record.

079.012 Import logs can help diagnose import problems.

079.013 Import logs can help identify failed operations.

079.014 Import logs can help track import activity.

079.015 Import logging should not expose sensitive financial information unnecessarily.

079.016 User ownership should be enforced where applicable.

079.017 Import log creation should follow database permissions.

079.018 A successful transaction insertion and successful log insertion are distinct operations unless handled atomically.

079.019 The application should report partial failures accurately.

079.020 Import logs should be retained according to an intentional policy.

# SECTION 080 — MONTHLY BALANCES TABLE

080.001 The known table name is `monthly_balances`.

080.002 It stores monthly financial reference information.

080.003 The known field `opening_balance` is used by monthly saving calculations.

080.004 The known field `monthly_saving` stores monthly saving.

080.005 The known field `finalized_at` indicates finalization.

080.006 The known field `month_start` identifies the reporting month.

080.007 The known field `user_id` identifies the associated user.

080.008 Monthly balance records are distinct from transactions.

080.009 Monthly balance records should be associated with the correct user.

080.010 Monthly balance records should be associated with the correct month.

080.011 Monthly balance retrieval should use the active month.

080.012 Monthly saving is calculated from monthly balance and monthly net expense.

080.013 Total Saving uses finalized monthly saving records.

080.014 Unfinalized monthly saving should not contribute to finalized Total Saving.

080.015 Negative finalized monthly saving must remain included.

080.016 A missing balance should remain distinguishable from zero.

080.017 Historical records should not be overwritten unintentionally.

080.018 The exact uniqueness constraints should be verified.

080.019 The exact numeric types should be verified.

080.020 The exact finalization workflow should be verified.

# SECTION 081 — TABLE RESPONSIBILITY MATRIX

081.001 Each table should have a clear responsibility.

| Table | Known responsibility |
|---|---|
| `profiles` | Profile information |
| `categories` | Transaction classification |
| `payment_accounts` | Payment account records |
| `transactions` | Individual financial events |
| `import_logs` | Import activity |
| `monthly_balances` | Monthly balance and saving records |

081.002 The table names above are based on recorded project context.

081.003 The table descriptions summarize known usage.

081.004 They are not complete SQL schema definitions.

081.005 Database documentation should distinguish confirmed structure from assumptions.

081.006 A table should not become a general-purpose storage location for unrelated data.

081.007 Relationships should be explicit.

081.008 Database ownership should be consistent.

081.009 Data lifecycle should be defined.

081.010 Data retention should be considered.

# SECTION 082 — SUPABASE AUTHENTICATION

082.001 Polarbear Finance uses Supabase Authentication.

082.002 Email authentication is known to be enabled.

082.003 Public signup was later disabled during development.

082.004 The application includes a login route.

082.005 The application includes logout functionality.

082.006 The known logout component is `components/logout-button.tsx`.

082.007 Authentication identifies the signed-in user.

082.008 The user identity should determine access to personal financial records.

082.009 Authentication and database authorization are related but separate.

082.010 Being signed in should not automatically grant unrestricted access to every database row.

082.011 Database permissions should enforce data access.

082.012 Row Level Security should be considered for user-owned records.

082.013 Session handling should be consistent.

082.014 Expired sessions should be handled.

082.015 Logout should end the appropriate authentication session.

082.016 Login errors should be communicated clearly.

082.017 Authentication secrets should not be hardcoded into frontend files.

082.018 Service-role credentials should never be exposed to browser code.

082.019 The application should preserve its single-user product direction without relying on obscurity for security.

082.020 Phone access should use the same authentication protections as desktop access.

# SECTION 083 — ROW LEVEL SECURITY

083.001 Row Level Security is commonly abbreviated as RLS.

083.002 RLS can restrict access to database rows.

083.003 It can be used to isolate user-owned financial records.

083.004 The authenticated user's identity can be used in database policies.

083.005 A transaction belonging to one user should not be readable by another user.

083.006 A user should not be able to modify another user's transaction.

083.007 A user should not be able to delete another user's transaction.

083.008 Similar ownership protections should be considered for categories.

083.009 Similar ownership protections should be considered for payment accounts.

083.010 Similar ownership protections should be considered for monthly balances.

083.011 Similar ownership protections should be considered for import logs.

083.012 The exact current policies are not established here.

083.013 Do not assume RLS is enabled on every table.

083.014 Do not assume a policy exists merely because the UI hides another user's records.

083.015 Client-side filtering is not a substitute for database authorization.

083.016 RLS policies should be tested using realistic authenticated sessions.

083.017 Policy expressions should match actual table columns.

083.018 Policy expressions should use the correct ownership field.

083.019 Policy changes should be reviewed carefully.

083.020 Security should be tested after database migrations.

# SECTION 084 — DATABASE PERMISSIONS

084.001 Supabase database operations require appropriate permissions.

084.002 A successful login does not guarantee permission to query every table.

084.003 Database grants and RLS policies can affect access.

084.004 A query can fail because a table permission is missing.

084.005 A query can fail because an RLS policy rejects the operation.

084.006 A query can fail because the authenticated user does not satisfy a policy.

084.007 A query can fail because a referenced column does not exist.

084.008 A query can fail because the table name is incorrect.

084.009 A query can fail because the database connection or request fails.

084.010 The actual error message should be inspected.

084.011 Previous development encountered `permission denied for table transactions`.

084.012 Previous development also encountered an `import_logs` permission issue.

084.013 These issues were resolved during development.

084.014 Future permission problems should be diagnosed rather than bypassed.

084.015 Granting broad database access is not an acceptable default fix.

084.016 Service-role access should be restricted to trusted server-side environments.

084.017 Browser clients should use appropriately scoped credentials.

084.018 RLS policies should be designed around the user's actual access requirements.

084.019 Permission changes should be tested.

084.020 Existing security protections should be preserved.

# SECTION 085 — SUPABASE CLIENT CONFIGURATION

085.001 The application uses Supabase client functionality.

085.002 The known client service file is `lib/services/client.ts`.

085.003 The exact current implementation is not established here.

085.004 Client configuration should be centralized.

085.005 Environment variables should provide configuration values.

085.006 Public browser configuration may include the Supabase project URL.

085.007 Public browser configuration may include a publishable key.

085.008 The project has used the `PUBLISHABLE_KEY` convention.

085.009 The project previously distinguished this from an `ANON_KEY` convention.

085.010 The actual current environment variable names must be checked.

085.011 A publishable key is not a service-role secret.

085.012 A service-role key must not be exposed through a public environment variable.

085.013 Environment variable names should be consistent across code and deployment configuration.

085.014 Missing configuration should produce a useful development error.

085.015 Credentials should not be printed into logs.

085.016 Credentials should not be committed to source control.

085.017 `.env.local` is the known local environment file.

085.018 `.env.local` should remain private.

085.019 Production secrets should be configured through the deployment environment.

085.020 Client configuration changes should be tested in both development and production contexts.

# SECTION 086 — DATABASE QUERY DESIGN

086.001 Queries should retrieve only the information required.

086.002 Queries should use appropriate user ownership filters.

086.003 Queries should use appropriate month filters.

086.004 Queries should use appropriate status filters.

086.005 Queries should retrieve the fields needed by their consumers.

086.006 Queries should not rely on unspecified ordering.

086.007 Sorting should be explicit when order matters.

086.008 Recent transaction retrieval should use an explicit date order.

086.009 Monthly balance retrieval should use an explicit month condition.

086.010 Category retrieval should support category resolution.

086.011 Payment account retrieval should use the intended ownership context.

086.012 Queries should handle empty result sets.

086.013 Queries should handle null values.

086.014 Queries should handle permission errors.

086.015 Queries should handle malformed data.

086.016 Query performance should be monitored as records grow.

086.017 Repeated requests should be reviewed.

086.018 Large data sets may need pagination.

086.019 Database-side filtering can reduce unnecessary data transfer.

086.020 Query changes should preserve financial calculation semantics.

# SECTION 087 — MONTH FILTERING IN THE DATABASE

087.001 Monthly reporting requires correct month boundaries.

087.002 The application uses `month_start` for monthly balance records.

087.003 Transactions use `transaction_date` in the frontend model.

087.004 The exact database transaction date type must be verified.

087.005 Monthly transaction queries should use the intended reporting timezone.

087.006 Date boundaries should be explicit.

087.007 The beginning of a month should be inclusive.

087.008 The beginning of the following month should be exclusive when using range-based timestamp filtering.

087.009 This avoids ambiguous end-of-month timestamps.

087.010 A month range should not be calculated using a fixed number of days.

087.011 Calendar months have different lengths.

087.012 Leap years affect February.

087.013 Timezone conversion should happen consistently.

087.014 Historical month queries should use the same convention as current month queries.

087.015 The query should not accidentally include the next month's transactions.

087.016 The query should not accidentally exclude transactions at the start of the month.

087.017 Date range logic should be tested.

087.018 Monthly aggregation should reconcile with transaction history.

087.019 The service should document its month boundary logic.

087.020 Chart and KPI queries should use consistent reporting boundaries.

# SECTION 088 — DATABASE INDEXING

088.001 Indexes can improve database query performance.

088.002 Indexes should be based on actual query patterns.

088.003 User ownership filters may benefit from appropriate indexing.

088.004 Transaction date filters may benefit from appropriate indexing.

088.005 Status filtering may influence index design.

088.006 Month filtering may influence index design.

088.007 Foreign-key relationships should be reviewed.

088.008 Indexes consume storage.

088.009 Indexes can affect write performance.

088.010 Every index should have a reason.

088.011 The existing index list must be inspected before adding new indexes.

088.012 Do not assume that a missing index is the cause of a slow query.

088.013 Use query plans where appropriate.

088.014 Avoid duplicate indexes.

088.015 Composite indexes may help queries using multiple filters.

088.016 Composite index order matters.

088.017 Indexes should match real filtering and ordering patterns.

088.018 Database performance should be tested with realistic data volumes.

088.019 Index changes should be documented.

088.020 Index creation should be managed through deliberate schema changes.

# SECTION 089 — DATABASE MIGRATIONS

089.001 A migration changes the database schema or database configuration.

089.002 Migrations should be deliberate.

089.003 A migration should have a clear purpose.

089.004 A migration should preserve existing data unless data transformation is intended.

089.005 Destructive operations should be reviewed before execution.

089.006 Column renames should be coordinated with application code.

089.007 Column type changes should be reviewed for compatibility.

089.008 New columns should have appropriate defaults or nullability.

089.009 New relationships should be validated.

089.010 RLS policy changes should be included in schema review.

089.011 Database functions and triggers should be documented.

089.012 Existing application queries should be checked after a migration.

089.013 The application should be built after schema-dependent code changes.

089.014 A migration should be tested before production use.

089.015 Existing financial records should be checked after data migrations.

089.016 A migration should not silently alter historical calculations.

089.017 Backups should be considered before destructive changes.

089.018 Migration history should be preserved.

089.019 SQL should be stored in an organized project location if migration tooling is adopted.

089.020 Manual database changes should also be documented.

# SECTION 090 — DATABASE BACKUP AND RECOVERY

090.001 Financial information is important application data.

090.002 Database recovery should be considered.

090.003 Database backups should be configured according to the Supabase plan and product capabilities.

090.004 Backup availability should be verified rather than assumed.

090.005 Backup retention should be understood.

090.006 Recovery procedures should be documented.

090.007 CSV export provides a user-accessible data extraction mechanism.

090.008 CSV export should not be treated as a complete database backup.

090.009 A CSV may omit relationships and application metadata.

090.010 Import logs may not be represented in a transaction export.

090.011 Monthly balance records may require separate export coverage.

090.012 Category and account data may require separate backup coverage.

090.013 Recovery testing should be considered.

090.014 Restored records should be checked for consistency.

090.015 User ownership should remain intact after recovery.

090.016 Historical finalized values should be preserved.

090.017 Recovery procedures should avoid duplicate transaction creation.

090.018 Credentials should not be included in exported backup files.

090.019 Backup files should be stored securely.

090.020 Backup strategy should be reviewed as the application grows.

# SECTION 091 — DATABASE TROUBLESHOOTING

091.001 Database errors should be read carefully.

091.002 The failing table should be identified.

091.003 The failing operation should be identified.

091.004 The authenticated user should be identified.

091.005 The relevant policy should be inspected.

091.006 The relevant database grant should be inspected.

091.007 The referenced columns should be checked.

091.008 The query filters should be checked.

091.009 The returned error code should be recorded.

091.010 A permission error should not automatically be treated as a missing table.

091.011 An empty result should not automatically be treated as a permission error.

091.012 A successful query with zero rows is different from a failed query.

091.013 A missing column error is different from a type error.

091.014 A type error is different from an authentication error.

091.015 A network error is different from an RLS rejection.

091.016 Changes should target the actual cause.

091.017 Avoid making broad changes based on a single ambiguous message.

091.018 Verify the fix using the original failing operation.

091.019 Test related operations after permission changes.

091.020 Document recurring issues and their verified resolutions.

# SECTION 092 — DATABASE DEVELOPMENT SAFETY

092.001 Never expose a service-role key in frontend source.

092.002 Never paste private credentials into public documentation.

092.003 Never commit `.env.local`.

092.004 Never disable RLS merely to suppress a query error.

092.005 Never grant unrestricted access without understanding the consequences.

092.006 Never delete financial records without explicit intent.

092.007 Never change transaction amounts to make a chart appear correct.

092.008 Never overwrite finalized monthly data without understanding the workflow.

092.009 Never assume a SQL command is reversible.

092.010 Never run destructive migrations without reviewing their effects.

092.011 Use development data when testing risky changes.

092.012 Verify database ownership policies.

092.013 Keep database and application schemas synchronized.

092.014 Keep migration records.

092.015 Do not publish real financial data in screenshots or logs unnecessarily.

092.016 Do not include actual bank credentials in project documentation.

092.017 Do not include actual webhook secrets in project documentation.

092.018 Keep authentication tokens private.

092.019 Review exported data before sharing it.

092.020 Treat personal financial records as confidential application data.

# SECTION 093 — DATABASE ACCEPTANCE CRITERIA

093.001 All known tables should be identifiable in Supabase.

093.002 Each table should have a documented purpose.

093.003 Transaction records should persist.

093.004 Category records should persist.

093.005 Payment account records should persist.

093.006 Monthly balance records should persist.

093.007 Import activity should be handled consistently.

093.008 User ownership should be enforced.

093.009 Authentication should work.

093.010 Logout should work.

093.011 The application should retrieve authorized records.

093.012 Unauthorized records should not be accessible.

093.013 Transactions should retain their category relationships.

093.014 Monthly balances should be retrieved for the correct month.

093.015 Finalized saving records should be identifiable.

093.016 Database permissions should support intended application operations.

093.017 RLS policies should be tested.

093.018 Queries should handle empty results.

093.019 Query errors should be visible during development.

093.020 Database changes should preserve existing financial records.

# SECTION 094 — DATABASE DOCUMENTATION GAPS

094.001 The complete SQL schema is not included in the known project context.

094.002 The exact `profiles` columns need verification.

094.003 The exact `categories` columns need verification.

094.004 The exact `payment_accounts` columns need verification.

094.005 The exact `transactions` columns need verification.

094.006 The exact `import_logs` columns need verification.

094.007 The exact `monthly_balances` columns need verification.

094.008 Foreign-key definitions need verification.

094.009 Unique constraints need verification.

094.010 Check constraints need verification.

094.011 Index definitions need verification.

094.012 RLS policies need verification.

094.013 Database grants need verification.

094.014 Database triggers need verification.

094.015 Database functions need verification.

094.016 Storage bucket configuration, if any, needs verification.

094.017 Authentication configuration should be checked against the current Supabase project.

094.018 The actual migration history should be documented.

094.019 These gaps should not be filled with invented SQL definitions.

094.020 Future documentation should distinguish verified schema facts from proposed improvements.

---

## END OF PART 4

**Next part — Part 5: Gmail automation, Google Apps Script and UPI transaction ingestion.**

Topics:
- Gmail alert processing.
- HDFC transaction notification format.
- Gmail labels.
- Google Apps Script architecture.
- Email parsing.
- Amount and reference extraction.
- Duplicate detection.
- Webhook communication.
- Secret validation.
- API transaction insertion.
- Trigger scheduling.
- Quota handling.
- Failure recovery and automation testing.

# PART 5 — GMAIL AUTOMATION, GOOGLE APPS SCRIPT AND UPI TRANSACTION INGESTION

# SECTION 095 — AUTOMATION SYSTEM OVERVIEW

095.001 Polarbear Finance includes an automated transaction ingestion workflow.

095.002 The workflow was initially developed to reduce manual transaction entry.

095.003 The original source of transaction information is Gmail.

095.004 Bank transaction notification emails are received in Gmail.

095.005 Google Apps Script processes the relevant emails.

095.006 The script extracts transaction information from email content.

095.007 The extracted information is validated.

095.008 Duplicate transactions are checked.

095.009 Valid transaction information is sent to the Polarbear Finance backend.

095.010 The backend receives the information through an API endpoint.

095.011 The API endpoint is `/api/gmail`.

095.012 The backend processes the incoming request.

095.013 The transaction is saved to Supabase when validation succeeds.

095.014 The saved transaction becomes available to dashboard queries.

095.015 The Overview can then display the newly ingested transaction.

095.016 The automation reduces repetitive manual data entry.

095.017 The workflow is designed around personal finance tracking.

095.018 Gmail acts as an incoming notification source.

095.019 Google Apps Script acts as the automation processor.

095.020 Supabase remains the persistent database.

# SECTION 096 — COMPLETE AUTOMATION DATA FLOW

096.001 A UPI transaction takes place.

096.002 The bank generates a transaction notification.

096.003 Gmail receives the notification email.

096.004 The email is identified by the automation search process.

096.005 The email is checked against the expected sender.

096.006 The email is checked against the expected transaction notification format.

096.007 The script extracts the transaction details.

096.008 The script normalizes extracted values.

096.009 The script validates the transaction information.

096.010 The script checks whether the email was already processed.

096.011 The script checks the transaction reference where available.

096.012 The script determines whether the record can be processed.

096.013 The script sends valid data to the application API.

096.014 The API validates the request.

096.015 The API verifies the configured webhook secret.

096.016 The API processes the transaction payload.

096.017 The backend inserts the transaction into Supabase.

096.018 The backend returns a response.

096.019 The Apps Script interprets the response.

096.020 The script updates its processing state and labels.

096.021 The dashboard retrieves the new record.

096.022 The transaction becomes part of the application's financial data.

# SECTION 097 — AUTOMATION COMPONENTS

097.001 Gmail is the incoming email service.

097.002 Google Apps Script is the automation runtime.

097.003 Gmail search identifies candidate messages.

097.004 Gmail labels help organize processing states.

097.005 The email parser extracts transaction details.

097.006 Validation logic checks extracted information.

097.007 Duplicate detection prevents repeated insertion.

097.008 LockService helps coordinate script execution.

097.009 Script Properties store configuration values.

097.010 The webhook URL identifies the backend endpoint.

097.011 The webhook secret supports request authentication.

097.012 The Next.js API route receives webhook requests.

097.013 Supabase stores the transaction.

097.014 Import and processing logs help diagnose failures.

097.015 Google Sheets was part of the original tracking architecture.

097.016 The application later expanded beyond the original spreadsheet workflow.

097.017 The automation should have clearly defined responsibilities.

097.018 Each component should report failures to the next relevant layer.

097.019 No single component should silently assume that every later step succeeded.

097.020 End-to-end success should be verified through the saved transaction.

# SECTION 098 — GMAIL SOURCE CONFIGURATION

098.001 Gmail is used as a source of bank transaction notifications.

098.002 The recorded bank notification source is HDFC Bank.

098.003 The known sender address is `alerts@hdfcbank.bank.in`.

098.004 The known email subject is `You have done a UPI txn. Check details!`.

098.005 The automation uses sender and subject information to identify relevant messages.

098.006 Sender verification reduces accidental processing of unrelated emails.

098.007 Subject matching helps narrow the search.

098.008 Email body parsing extracts the transaction information.

098.009 Email formatting can change over time.

098.010 Parsing logic should be tested against actual notification examples.

098.011 Email content should not be trusted without validation.

098.012 Unrelated bank emails should not be interpreted as transactions.

098.013 Promotional emails should not be processed.

098.014 Account balance notifications should not automatically become transaction records.

098.015 Transaction notification formats should be documented separately for each supported bank.

098.016 The existing implementation is known to include HDFC-specific processing.

098.017 Support for additional banks would require separate parsing and validation.

098.018 Sender matching should be exact where the format permits.

098.019 The sender address should remain configurable where appropriate.

098.020 Bank-specific parsing should not be mixed into unrelated application calculations.

# SECTION 099 — GMAIL LABEL ARCHITECTURE

099.001 The automation uses Gmail labels.

099.002 The known source label is `UPI-Alerts`.

099.003 The known processed label is `UPI-Processed`.

099.004 The known review label is `UPI-Review`.

099.005 `UPI-Alerts` identifies the relevant incoming email group.

099.006 `UPI-Processed` identifies messages that have been processed successfully.

099.007 `UPI-Review` identifies messages requiring additional attention.

099.008 Labels provide a visible processing history in Gmail.

099.009 Labels help separate new messages from previously handled messages.

099.010 Labels are not the database's duplicate-detection mechanism.

099.011 Duplicate detection should also use stable identifiers.

099.012 A processed label should only be applied after the intended processing outcome is known.

099.013 A failed API request should not be treated as a successful insertion.

099.014 Messages requiring review should not silently disappear from the workflow.

099.015 Review messages should remain discoverable.

099.016 Label names should remain consistent with script configuration.

099.017 Missing labels should be handled deliberately.

099.018 Label creation should not cause the script to process unrelated messages.

099.019 Label transitions should be tested.

099.020 Gmail labels should make the automation understandable to the user.

# SECTION 100 — GOOGLE APPS SCRIPT ROLE

100.001 Google Apps Script runs the Gmail automation.

100.002 It provides access to Gmail services.

100.003 It can search for relevant email messages.

100.004 It can read email content.

100.005 It can inspect sender information.

100.006 It can retrieve message identifiers.

100.007 It can apply Gmail labels.

100.008 It can store configuration in Script Properties.

100.009 It can use time-driven triggers.

100.010 It can make HTTP requests to the backend.

100.011 It can use LockService for execution coordination.

100.012 It can write backup information to Google Sheets.

100.013 The script should separate configuration from processing logic.

100.014 Email parsing should be separated from API communication where practical.

100.015 Duplicate detection should be separated from formatting logic.

100.016 Error handling should cover Gmail operations.

100.017 Error handling should cover API operations.

100.018 Logs should describe the stage that failed.

100.019 Script execution should be repeatable without creating duplicate transactions.

100.020 The script should avoid unnecessary Gmail searches.

# SECTION 101 — SCRIPT CONFIGURATION

101.001 The automation requires configuration values.

101.002 The backend webhook URL is one configuration value.

101.003 The webhook secret is another configuration value.

101.004 Search limits can be configured.

101.005 Trigger scheduling can be configured.

101.006 Gmail labels can be configured.

101.007 Bank sender information can be configured.

101.008 Configuration should be centralized.

101.009 Configuration values should not be scattered throughout the parser.

101.010 The known secret property name is `GMAIL_WEBHOOK_SECRET`.

101.011 The known webhook configuration variable was named `POLARBEAR_API`.

101.012 The webhook URL can change when a temporary tunnel is restarted.

101.013 A changed URL must be reflected in the active script configuration.

101.014 A secret should not be placed directly into public source code.

101.015 Script Properties provide a location for private script configuration.

101.016 Missing configuration should stop processing safely.

101.017 The script should not send requests to an empty URL.

101.018 The script should not send unauthenticated requests intentionally.

101.019 Configuration should be checked before installing or running automation.

101.020 The actual current values should be verified in the live Apps Script project.

# SECTION 102 — EMAIL SEARCH AND COLLECTION

102.001 The automation searches Gmail for relevant messages.

102.002 Search conditions narrow the candidate email set.

102.003 Sender information can be included in the search conditions.

102.004 Subject information can be included in the search conditions.

102.005 Gmail labels can be included in the search conditions.

102.006 Processed messages should be excluded where appropriate.

102.007 The script has a configurable search limit.

102.008 The recorded configuration previously included `SEARCH_LIMIT`.

102.009 A historical value of `1` was used during troubleshooting.

102.010 This value should not be assumed to be the current setting.

102.011 Search limits help control execution time.

102.012 A small search limit can reduce processing load.

102.013 A search limit that is too small may delay processing.

102.014 A large search limit may increase execution time.

102.015 Gmail search results should be processed consistently.

102.016 The script should handle no matching messages.

102.017 The script should handle messages with missing content.

102.018 The script should avoid repeatedly scanning large processed message sets.

102.019 The script should consider Gmail service quotas.

102.020 Search behaviour should be tested with representative email volumes.

# SECTION 103 — EMAIL IDENTIFICATION

103.001 Each Gmail message has an identifier.

103.002 The email identifier can help distinguish one notification from another.

103.003 The project uses email identifiers in duplicate detection.

103.004 The original Google Sheets structure included an Email ID column.

103.005 The email identifier should be preserved through processing where supported.

103.006 A message identifier should not be confused with a UPI transaction reference.

103.007 One email can contain information about a transaction.

103.008 A transaction reference identifies the underlying financial event where available.

103.009 The two identifiers serve different purposes.

103.010 Email ID deduplication protects against reprocessing the same email.

103.011 Transaction reference deduplication helps protect against repeated ingestion of the same financial event.

103.012 Both identifiers can be useful.

103.013 The exact database columns for these identifiers must be verified.

103.014 The exact current API payload fields must be verified.

103.015 Missing identifiers should be handled according to a defined policy.

103.016 The script should not fabricate an email identifier.

103.017 The script should not fabricate a UPI reference.

103.018 Identifiers should be normalized consistently.

103.019 Identifier comparisons should not accidentally alter significant digits.

103.020 Duplicate handling should remain deterministic.

# SECTION 104 — EMAIL PARSING

104.001 The email parser converts notification content into structured transaction data.

104.002 Parsing begins with the message body.

104.003 The parser identifies relevant transaction details.

104.004 The parser extracts the transaction amount.

104.005 The parser extracts the merchant or recipient.

104.006 The parser extracts the UPI reference where available.

104.007 The parser extracts the transaction date where available.

104.008 The parser preserves the email identifier.

104.009 Other useful bank notification details may also be extracted.

104.010 Parsing should account for formatting variations.

104.011 Parsing should handle line breaks.

104.012 Parsing should handle extra spaces.

104.013 Parsing should handle currency symbols.

104.014 Parsing should handle commas in amounts.

104.015 Parsing should handle missing optional fields.

104.016 Parsing should reject records with missing essential information.

104.017 Parsing should avoid treating unrelated numbers as transaction amounts.

104.018 Parsing should avoid treating account balances as transaction amounts.

104.019 Parsing should avoid creating incomplete records silently.

104.020 Parser changes should be tested against actual notification samples.

# SECTION 105 — TRANSACTION AMOUNT EXTRACTION

105.001 The amount is a critical financial field.

105.002 The parser should identify the actual transaction amount.

105.003 The currency symbol may appear in the notification.

105.004 The amount may contain thousands separators.

105.005 The amount should be normalized into a numeric representation.

105.006 The numeric value should not contain a currency symbol.

105.007 The numeric value should not contain display-only formatting.

105.008 The application can apply rupee formatting later.

105.009 The amount should be positive in the expected transaction representation unless the data model explicitly defines another convention.

105.010 The transaction type should determine income or expense classification.

105.011 The parser should not infer transaction type solely from a negative sign unless the source format requires it.

105.012 The extracted amount should be checked for validity.

105.013 Zero-value transactions should be reviewed according to the application's rules.

105.014 Missing amounts should be rejected.

105.015 Invalid numeric strings should be rejected.

105.016 Decimal precision should be preserved.

105.017 Amount conversion should not introduce rounding errors.

105.018 Financial values should be tested with realistic examples.

105.019 The stored value should be compared with the original bank notification.

105.020 Amount extraction should be treated as a high-priority validation step.

# SECTION 106 — MERCHANT AND RECIPIENT EXTRACTION

106.001 The parser extracts the merchant or recipient name.

106.002 The known example recipient was `MUKESHBHAI PARSOTTAM`.

106.003 The name should be preserved as transaction description information.

106.004 The parser should avoid confusing bank names with merchant names.

106.005 The parser should avoid confusing account holder information with recipient information.

106.006 The original email should be the source of the extracted name.

106.007 Extra whitespace should be normalized.

106.008 Empty merchant values should be handled deliberately.

106.009 Unknown recipients should not be replaced with invented names.

106.010 The application may use a fallback description where the source does not provide a merchant.

106.011 A fallback should remain distinguishable from a verified merchant name.

106.012 Merchant normalization should not destroy meaningful spelling.

106.013 Merchant names may later support category suggestions.

106.014 Category suggestions should not change the transaction amount.

106.015 Merchant information should remain editable if the application supports editing.

106.016 Historical merchant names should be retained unless intentionally changed.

106.017 Merchant parsing should be tested against multiple notification examples.

106.018 Merchant parsing should not depend on one fixed character position.

106.019 The parser should handle unexpected line ordering where possible.

106.020 The extracted merchant should be reviewed when confidence is low.

# SECTION 107 — UPI REFERENCE EXTRACTION

107.001 UPI transaction notifications may include a transaction reference.

107.002 The project has used UPI reference information for duplicate detection.

107.003 The original Google Sheets structure included a UPI Reference column.

107.004 A recorded test reference was `244800374384`.

107.005 The recorded test reference contained twelve digits.

107.006 This example does not establish that every valid reference must have exactly twelve digits.

107.007 Reference extraction should follow the bank's actual notification format.

107.008 The parser should avoid truncating references.

107.009 The parser should avoid adding spaces to references.

107.010 Leading zeros should be preserved where present.

107.011 References should be treated as identifiers, not mathematical values.

107.012 Numeric conversion can remove leading zeros and should therefore be avoided.

107.013 The reference should be normalized as a string.

107.014 Missing references should be handled explicitly.

107.015 A missing reference should not be fabricated.

107.016 Email ID can provide an additional duplicate-detection mechanism.

107.017 The reference can help identify repeated transaction notifications.

107.018 Duplicate detection should account for unavailable references.

107.019 Reference comparison should use consistent normalization.

107.020 Reference extraction should be tested with real bank notification samples.

# SECTION 108 — TRANSACTION DATE EXTRACTION

108.001 The transaction date should represent the financial event date.

108.002 The email received date is not necessarily the transaction date.

108.003 The parser should prefer the transaction date provided by the bank.

108.004 If the bank notification does not provide a transaction date, a defined fallback may be required.

108.005 The fallback should not be confused with a verified transaction date.

108.006 Date parsing should handle the source's actual format.

108.007 Date parsing should account for timezone behaviour.

108.008 The application uses `Asia/Kolkata` for reporting logic.

108.009 The stored date should be compatible with the application data model.

108.010 Invalid dates should be rejected or sent for review.

108.011 Date strings should not be interpreted ambiguously.

108.012 Day and month ordering should be verified.

108.013 Month boundaries should be tested.

108.014 Year boundaries should be tested.

108.015 Historical transaction dates should remain accurate.

108.016 A delayed email should not automatically move a transaction into the wrong month.

108.017 Date parsing should be separated from display formatting.

108.018 Dashboard formatting should not change the underlying date.

108.019 Date conversion should be consistent across imports.

108.020 Date extraction should be tested using actual HDFC email examples.

# SECTION 109 — TRANSACTION VALIDATION

109.001 Extracted data should be validated before sending it to the backend.

109.002 Validation should check whether an amount exists.

109.003 Validation should check whether the amount is numeric.

109.004 Validation should check whether the amount is within an acceptable range.

109.005 Validation should check whether a merchant or description is available.

109.006 Validation should check whether the transaction date is valid.

109.007 Validation should check whether the transaction type is supported.

109.008 Validation should check whether the source email is expected.

109.009 Validation should check whether the message is already processed.

109.010 Validation should check duplicate identifiers.

109.011 Validation should reject malformed payloads.

109.012 Validation should distinguish missing optional fields from missing required fields.

109.013 Validation should not silently replace invalid values with zero.

109.014 Validation should not silently invent categories.

109.015 Validation should not mark a failed record as successfully processed.

109.016 Validation failures should be observable.

109.017 Reviewable records may be labelled `UPI-Review`.

109.018 The exact review criteria should be documented in the live script.

109.019 Validated records should be sent to the API.

109.020 The backend should independently validate incoming requests.

# SECTION 110 — DUPLICATE DETECTION

110.001 Duplicate detection prevents the same financial event from being inserted repeatedly.

110.002 The automation uses Email ID for duplicate detection.

110.003 The automation also uses UPI reference information where available.

110.004 These are two distinct identifiers.

110.005 Email ID identifies a source notification.

110.006 UPI reference identifies a financial transaction reference.

110.007 Duplicate detection should happen before API insertion where practical.

110.008 The backend should also protect against duplicate insertion.

110.009 Client-side duplicate checks alone are insufficient for concurrent requests.

110.010 Database-level uniqueness can provide stronger protection when correctly designed.

110.011 The actual database constraints must be verified before relying on them.

110.012 A duplicate should not create a second expense.

110.013 A duplicate should not increase monthly expense totals.

110.014 A duplicate should not affect monthly saving.

110.015 A duplicate should not appear twice in All Transactions.

110.016 Duplicate checks should handle missing references.

110.017 Duplicate checks should handle repeated email processing.

110.018 Duplicate checks should handle retry attempts after uncertain API responses.

110.019 Duplicate handling should be deterministic.

110.020 Duplicate prevention should be tested end to end.

# SECTION 111 — LOCKSERVICE AND EXECUTION CONTROL

111.001 The Apps Script uses LockService.

111.002 LockService helps coordinate concurrent script executions.

111.003 Time-driven triggers can overlap when processing takes longer than expected.

111.004 Overlapping executions can process the same messages.

111.005 A lock can reduce concurrent processing conflicts.

111.006 The script should acquire the appropriate lock before critical processing.

111.007 The script should release the lock reliably.

111.008 Lock acquisition should have a reasonable timeout.

111.009 Failure to acquire a lock should be handled deliberately.

111.010 The script should not remain locked indefinitely.

111.011 Error handling should not bypass lock cleanup.

111.012 LockService does not replace duplicate detection.

111.013 A lock does not guarantee database-level uniqueness.

111.014 A lock protects script execution coordination.

111.015 Database constraints protect persisted data.

111.016 Both mechanisms can complement each other.

111.017 Lock behaviour should be tested with overlapping executions.

111.018 Long-running operations should be monitored.

111.019 The script should avoid holding a lock longer than necessary.

111.020 Execution coordination should be documented.

# SECTION 112 — WEBHOOK ARCHITECTURE

112.001 The automation sends transaction information to a backend webhook.

112.002 The known API endpoint is `/api/gmail`.

112.003 The endpoint belongs to the Next.js application.

112.004 Google Apps Script sends an HTTP request.

112.005 The request contains structured transaction information.

112.006 The request should use the intended HTTP method.

112.007 The recorded successful workflow used POST.

112.008 A previous GET request returned HTTP 405.

112.009 HTTP 405 indicates that the requested method is not supported for that endpoint.

112.010 The webhook should reject unsupported methods.

112.011 The webhook should validate the request body.

112.012 The webhook should validate authentication information.

112.013 The webhook should validate transaction fields.

112.014 The webhook should save accepted records.

112.015 The webhook should return a meaningful response.

112.016 The script should interpret the response.

112.017 The webhook should not report success before persistence succeeds.

112.018 The endpoint should handle unexpected errors.

112.019 The endpoint should not expose internal credentials.

112.020 The endpoint should be tested independently from the Gmail parser.

# SECTION 113 — WEBHOOK SECRET VALIDATION

113.001 The webhook uses a shared secret.

113.002 The known Script Properties key is `GMAIL_WEBHOOK_SECRET`.

113.003 The secret helps authenticate incoming automation requests.

113.004 The secret should be configured in Google Apps Script.

113.005 The backend should have the corresponding expected secret.

113.006 The request should include the secret in the intended authentication mechanism.

113.007 The backend should compare the received value with its configured value.

113.008 A missing secret should cause rejection.

113.009 An incorrect secret should cause rejection.

113.010 A valid secret should allow further request validation.

113.011 Secret validation should happen before transaction insertion.

113.012 A secret should not be included in application responses.

113.013 A secret should not be printed into logs.

113.014 A secret should not be included in Git commits.

113.015 A secret should not be included in screenshots.

113.016 The secret should be stored in appropriate private configuration.

113.017 The secret should be rotated if it becomes exposed.

113.018 Rotation should update both the script and backend configuration.

113.019 The old secret should no longer be accepted after rotation.

113.020 Secret validation should be tested using both valid and invalid requests.

# SECTION 114 — API REQUEST AND RESPONSE

114.001 The Apps Script constructs an API request.

114.002 The request contains the transaction payload.

114.003 The request uses the configured webhook URL.

114.004 The request includes the required authentication information.

114.005 The request is sent through the Apps Script HTTP request service.

114.006 The response contains an HTTP status.

114.007 The response may contain structured data.

114.008 A successful response should indicate the intended operation succeeded.

114.009 A failed response should not be treated as success.

114.010 A successful transaction test returned a transaction identifier.

114.011 The returned identifier was used as confirmation that the backend saved the record.

114.012 The exact current response schema must be verified in the API implementation.

114.013 The script should parse response content carefully.

114.014 Unexpected response bodies should be handled.

114.015 Network errors should be handled.

114.016 HTTP errors should be handled.

114.017 Timeouts should be considered.

114.018 Retries should be designed to avoid duplicate insertion.

114.019 Error messages should identify the failed stage without exposing secrets.

114.020 API communication should be independently testable.

# SECTION 115 — HISTORICAL WEBHOOK TROUBLESHOOTING

115.001 The project previously encountered a GET request returning HTTP 405.

115.002 This indicated a method mismatch for the endpoint.

115.003 The project also encountered HTTP 401 responses.

115.004 HTTP 401 indicated an authentication problem.

115.005 The project also encountered HTTP 400 responses.

115.006 HTTP 400 indicated a request validation or payload problem.

115.007 These errors occurred during webhook integration.

115.008 The secret configuration was checked during troubleshooting.

115.009 The script verified that the secret property was loaded.

115.010 A successful API test later saved a transaction.

115.011 The successful test returned a transaction identifier.

115.012 This confirmed that the webhook could persist a transaction at that point.

115.013 These historical fixes do not prove that the current deployment configuration is unchanged.

115.014 The current endpoint should be verified before making changes.

115.015 The current secret configuration should be verified privately.

115.016 The current request method should be checked.

115.017 The current payload should be checked.

115.018 The current server response should be checked.

115.019 Troubleshooting should isolate one failing layer at a time.

115.020 A known successful test should be retained as a regression test.

# SECTION 116 — NEXT.JS API ROUTE

116.001 The backend endpoint is `/api/gmail`.

116.002 It is part of the Next.js App Router architecture.

116.003 The route receives requests from Google Apps Script.

116.004 The route validates incoming data.

116.005 The route verifies the webhook secret.

116.006 The route should reject unsupported HTTP methods.

116.007 The route should validate required transaction fields.

116.008 The route should normalize incoming values where appropriate.

116.009 The route should prevent malformed records from reaching the database.

116.010 The route uses Supabase to persist accepted transaction data.

116.011 The exact current API implementation must be inspected before changing it.

116.012 The route should use trusted server-side configuration.

116.013 The route should not expose service-role credentials.

116.014 The route should return a useful status code.

116.015 The route should return a useful response body.

116.016 The route should handle database insertion failures.

116.017 The route should handle duplicate requests safely.

116.018 The route should not trust the Apps Script to perform every validation step.

116.019 The route should not create a transaction if authentication fails.

116.020 The route should be tested independently and end to end.

# SECTION 117 — SUPABASE INSERTION

117.001 Validated transaction data is inserted into Supabase.

117.002 The target table is `transactions`.

117.003 The insertion should use the actual database schema.

117.004 Field names must match the database columns.

117.005 Field types must match the database column types.

117.006 User ownership must be handled correctly.

117.007 Transaction amount must be preserved.

117.008 Transaction date must be preserved.

117.009 Transaction type must be valid.

117.010 Merchant information should be preserved.

117.011 Category assignment should follow the application's rules.

117.012 Transaction status should follow the application's rules.

117.013 Optional identifiers should be handled according to the schema.

117.014 The insert result should be checked.

117.015 A database error should be returned or logged appropriately.

117.016 The API should not report success if the insert failed.

117.017 A successful insert should return an appropriate transaction identifier.

117.018 The dashboard should retrieve the saved transaction through its normal data service.

117.019 The ingestion workflow should not bypass financial calculation rules.

117.020 Insert behaviour should be tested with representative bank notifications.

# SECTION 118 — GOOGLE SHEETS BACKUP ARCHITECTURE

118.001 Google Sheets was part of the original Polarbear automation.

118.002 The original workbook contained a `Transactions` sheet.

118.003 The original workbook contained a `Categories` sheet.

118.004 The original workbook contained a `Dashboard` sheet.

118.005 The original workbook contained a `Settings` sheet.

118.006 The original transaction structure contained thirteen columns.

118.007 The original structure included a UPI Reference field.

118.008 The original structure included an Email ID field.

118.009 Google Sheets provided a convenient way to inspect processed transaction information.

118.010 The spreadsheet supported the original finance-tracking workflow.

118.011 The project later expanded into a dedicated Next.js application.

118.012 Supabase became the persistent backend database.

118.013 The spreadsheet's current operational role must be verified.

118.014 It should not be assumed that every current transaction is written to Sheets.

118.015 A backup sheet should not become an uncontrolled second source of truth.

118.016 Duplicate handling should remain consistent across storage destinations.

118.017 Spreadsheet backup failures should be distinguishable from database insertion failures.

118.018 Spreadsheet data should not silently override database records.

118.019 Any future backup workflow should be documented.

118.020 The current source of truth for dashboard transactions is Supabase.

# SECTION 119 — AUTOMATION TRIGGERS

119.001 The automation uses time-driven Apps Script triggers.

119.002 A trigger runs the configured processing function on a schedule.

119.003 The trigger enables processing without manually opening the script.

119.004 The project previously attempted a one-minute interval.

119.005 The project encountered Gmail quota concerns during earlier testing.

119.006 The trigger was changed to a five-minute interval.

119.007 The recorded `installTrigger` function set a five-minute interval.

119.008 Earlier script configuration also mentioned `AUTOMATION_MINUTES`.

119.009 The historical value of that configuration was `1`.

119.010 The install function's five-minute scheduling behaviour should be treated separately from that historical value.

119.011 The current installed trigger should be checked directly in Apps Script.

119.012 A trigger's existence should not be assumed from the presence of its installation function.

119.013 Duplicate triggers should be avoided.

119.014 Trigger installation should be repeatable.

119.015 Trigger removal should be deliberate.

119.016 Trigger failures should be monitored.

119.017 Processing frequency should balance responsiveness and quotas.

119.018 Long-running executions should be considered.

119.019 The script should handle missed or delayed executions.

119.020 Trigger scheduling should be documented as an operational setting.

# SECTION 120 — GMAIL QUOTAS AND EXECUTION LIMITS

120.001 Apps Script services have usage limits.

120.002 Gmail operations can consume service quotas.

120.003 Frequent searches can increase usage.

120.004 Frequent message reads can increase usage.

120.005 Excessive trigger frequency can create unnecessary execution load.

120.006 The project previously encountered a Gmail quota issue.

120.007 Moving to a five-minute trigger was part of the recorded adjustment.

120.008 Search limits can help control processing volume.

120.009 A small batch size can help reduce execution time.

120.010 A batch size that is too small can increase processing delay.

120.011 The automation should avoid repeatedly processing completed emails.

120.012 The automation should use labels and identifiers to narrow future searches.

120.013 API calls should only be made for eligible records.

120.014 Retry behaviour should avoid uncontrolled request loops.

120.015 Execution logs should help identify quota-related failures.

120.016 Quota errors should not be mistaken for malformed transaction data.

120.017 Quota handling should preserve unprocessed messages.

120.018 Processing should resume safely after quota recovery.

120.019 Trigger frequency should be reviewed when the transaction volume changes.

120.020 The automation should remain within applicable service limits.

# SECTION 121 — TUNNEL AND LOCAL DEVELOPMENT

121.001 The webhook needs a reachable backend URL.

121.002 During local development, the Next.js application runs on the developer's machine.

121.003 Gmail Apps Script cannot directly access a private localhost address.

121.004 A tunnel can expose the local development server through a public URL.

121.005 The project has used tunnel services during webhook development.

121.006 Cloudflare Tunnel and ngrok were both present in the development history.

121.007 The exact current tunnel provider must be verified.

121.008 The tunnel URL may change.

121.009 A changed tunnel URL must be reflected in the Apps Script configuration.

121.010 The path `/api/gmail` must remain correct.

121.011 The backend must be running when a local tunnel is used.

121.012 The tunnel must be active when the webhook request is sent.

121.013 A tunnel URL does not prove the endpoint is functioning.

121.014 The API should be tested through the same public URL used by Apps Script.

121.015 Local and production endpoints should be distinguished.

121.016 A development tunnel should not be treated as a permanent production deployment.

121.017 Temporary tunnel URLs should not be hardcoded into unrelated source files.

121.018 The current URL should be checked before changing it.

121.019 Tunnel errors should be distinguished from API errors.

121.020 Deployment architecture should be documented when the application moves to a permanent host.

# SECTION 122 — AUTOMATION ERROR HANDLING

122.001 Automation failures can occur at multiple stages.

122.002 Gmail search can fail.

122.003 Message retrieval can fail.

122.004 Email parsing can fail.

122.005 Transaction validation can fail.

122.006 Duplicate detection can fail.

122.007 Lock acquisition can fail.

122.008 Webhook communication can fail.

122.009 Secret validation can fail.

122.010 API request validation can fail.

122.011 Supabase insertion can fail.

122.012 Gmail label updates can fail.

122.013 Spreadsheet backup operations can fail.

122.014 Errors should identify the stage where failure occurred.

122.015 A failed transaction should not be marked successfully processed.

122.016 Retryable errors should be distinguishable from permanent errors.

122.017 Retries should be safe against duplicate insertion.

122.018 Reviewable errors should remain visible.

122.019 Error handling should preserve enough context for troubleshooting.

122.020 The script should not hide all errors behind a generic success message.

# SECTION 123 — RETRY AND IDEMPOTENCY

123.001 A webhook request may fail even when the script cannot determine whether the backend inserted the transaction.

123.002 This creates uncertainty during retry.

123.003 A retry can accidentally insert the same transaction again.

123.004 Idempotency means repeated processing of the same logical operation does not create repeated financial effects.

123.005 Email ID can help identify a repeated source message.

123.006 UPI reference can help identify a repeated financial event.

123.007 Backend duplicate protection should be considered.

123.008 Database uniqueness should be based on verified identifiers and business rules.

123.009 The current database uniqueness constraints are not established here.

123.010 Retry logic should use stable identifiers.

123.011 A retry should not change the original transaction amount.

123.012 A retry should not change the original transaction date.

123.013 A retry should not create a second expense.

123.014 A timeout should not automatically imply that insertion failed.

123.015 The backend result should be checked where possible.

123.016 A duplicate response can be treated as an already-completed outcome if the record is verified.

123.017 A permanent validation error should not be retried indefinitely.

123.018 A temporary network error may be retryable.

123.019 Retry attempts should be bounded.

123.020 Idempotency should be tested with repeated requests.

# SECTION 124 — AUTOMATION AND DASHBOARD INTEGRATION

124.001 A successfully ingested transaction becomes part of the transactions dataset.

124.002 The dashboard service retrieves transaction data.

124.003 The Overview displays the financial information.

124.004 All Transactions displays the transaction history.

124.005 Analytics can include the new record.

124.006 Monthly expenses should include a confirmed expense in the relevant month.

124.007 Monthly income should include a confirmed income in the relevant month.

124.008 Pending or unconfirmed transactions should not be treated as confirmed financial totals.

124.009 The active month should be determined using the existing month-selection logic.

124.010 Transaction dates should use the application's reporting timezone.

124.011 The ingestion process should not calculate monthly saving independently.

124.012 Monthly saving should remain owned by the established financial calculation logic.

124.013 Monthly Breakdown should reflect income minus expenses.

124.014 Monthly Expense should continue to use expenses minus income as its net-expense calculation.

124.015 Total Saving should continue to use finalized monthly saving records.

124.016 The same transaction should not be counted twice in separate dashboard components.

124.017 Dashboard refresh behaviour should be tested after ingestion.

124.018 Cached data should not indefinitely hide newly saved transactions.

124.019 A successful webhook should be followed by a dashboard verification.

124.020 End-to-end ingestion should preserve all existing financial invariants.

# SECTION 125 — HISTORICAL AUTOMATION TEST

125.001 The project used a test HDFC notification.

125.002 The recorded test recipient was `MUKESHBHAI PARSOTTAM`.

125.003 The recorded test amount was ₹100.

125.004 The recorded UPI reference was `244800374384`.

125.005 The automation processed HDFC notification messages.

125.006 The historical Gmail label contained 215 messages.

125.007 A previous test captured 169 messages.

125.008 These values describe a historical test.

125.009 They do not establish the current mailbox count.

125.010 The test demonstrated the usefulness of message filtering.

125.011 The test demonstrated the need for duplicate detection.

125.012 The test demonstrated the need for reliable email parsing.

125.013 The test demonstrated the need for API communication.

125.014 The test provided a concrete transaction example.

125.015 The test should be retained as a regression reference.

125.016 The parser should continue to handle the example correctly if the bank format remains compatible.

125.017 The amount should be compared with the original notification.

125.018 The transaction date should be checked against the original notification.

125.019 The resulting database record should be inspected.

125.020 The dashboard should show the transaction only once.

# SECTION 126 — AUTOMATION TESTING STRATEGY

126.001 Test the Gmail search independently.

126.002 Test the sender filter independently.

126.003 Test the subject filter independently.

126.004 Test the parser independently.

126.005 Test amount extraction independently.

126.006 Test merchant extraction independently.

126.007 Test UPI reference extraction independently.

126.008 Test date extraction independently.

126.009 Test missing-field handling.

126.010 Test malformed notification handling.

126.011 Test duplicate email handling.

126.012 Test duplicate UPI reference handling.

126.013 Test missing reference handling.

126.014 Test webhook authentication.

126.015 Test invalid webhook authentication.

126.016 Test unsupported HTTP methods.

126.017 Test malformed API payloads.

126.018 Test successful Supabase insertion.

126.019 Test repeated API requests.

126.020 Test dashboard visibility after insertion.

# SECTION 127 — AUTOMATION ACCEPTANCE CRITERIA

127.001 Relevant bank notifications should be identified.

127.002 Unrelated emails should be ignored.

127.003 Sender verification should work.

127.004 Subject filtering should work.

127.005 Transaction amount extraction should be accurate.

127.006 Merchant extraction should be accurate.

127.007 UPI reference extraction should be accurate where available.

127.008 Transaction date extraction should be accurate.

127.009 Invalid records should be rejected or reviewed.

127.010 Duplicate emails should not create duplicate transactions.

127.011 Duplicate references should be handled appropriately.

127.012 Concurrent executions should be controlled.

127.013 The webhook URL should be configurable.

127.014 The webhook secret should be validated.

127.015 The API should reject unsupported methods.

127.016 The API should reject malformed payloads.

127.017 Successful records should be persisted in Supabase.

127.018 Failed requests should not be marked as successful.

127.019 Trigger scheduling should work.

127.020 Gmail quota failures should not permanently lose unprocessed messages.

127.021 Successful records should appear in the dashboard.

127.022 Dashboard totals should remain financially correct.

# SECTION 128 — CURRENT AUTOMATION ARCHITECTURE SUMMARY

128.001 Gmail provides incoming bank notifications.

128.002 Google Apps Script searches for relevant messages.

128.003 Sender and subject checks identify candidate notifications.

128.004 The parser extracts financial details.

128.005 Validation checks the extracted data.

128.006 Duplicate detection checks email and transaction identifiers.

128.007 LockService coordinates script execution.

128.008 Script Properties hold private configuration.

128.009 The webhook URL points to the application API.

128.010 The webhook secret authenticates the request.

128.011 The Next.js API route receives the payload.

128.012 The API validates the request.

128.013 Supabase stores the accepted transaction.

128.014 The API returns a response.

128.015 Apps Script updates the message's processing state.

128.016 Gmail labels provide a visible status.

128.017 Google Sheets was part of the original backup workflow.

128.018 The dashboard retrieves saved transactions from Supabase.

128.019 Existing calculation rules determine the financial impact.

128.020 The complete workflow connects bank notifications to personal financial reporting.

# SECTION 129 — KNOWN IMPLEMENTATION FACTS AND OPEN QUESTIONS

129.001 The Gmail sender recorded in the project is `alerts@hdfcbank.bank.in`.

129.002 The recorded subject is `You have done a UPI txn. Check details!`.

129.003 The recorded source label is `UPI-Alerts`.

129.004 The recorded processed label is `UPI-Processed`.

129.005 The recorded review label is `UPI-Review`.

129.006 The recorded webhook endpoint path is `/api/gmail`.

129.007 The recorded webhook secret property is `GMAIL_WEBHOOK_SECRET`.

129.008 The recorded Apps Script configuration variable is `POLARBEAR_API`.

129.009 LockService is part of the automation.

129.010 A five-minute trigger was used after earlier quota problems.

129.011 A successful test saved a transaction through the API.

129.012 The test returned a transaction identifier.

129.013 Exact current Apps Script source code is not included in this documentation context.

129.014 Exact current parser regular expressions are not established.

129.015 Exact current payload field names are not established.

129.016 Exact current API response schema is not established.

129.017 Exact current retry rules are not established.

129.018 Exact current database duplicate constraints are not established.

129.019 Exact current tunnel URL is not established.

129.020 These implementation details should be verified against the active source files before making changes.

---

## END OF PART 5

**Next part — Part 6: CSV Import, Export, Transaction Management and Data Validation.**

Topics:
- CSV import architecture.
- File selection and parsing.
- Column mapping.
- Date normalization.
- Transaction validation.
- Duplicate prevention.
- Import logs.
- Export generation.
- Transaction management.
- Manual transaction creation.
- Editing and deleting records.
- Category assignment.
- Data consistency between import sources and the dashboard.

# PART 6 — CSV IMPORT, EXPORT, TRANSACTION MANAGEMENT AND DATA VALIDATION
# SECTION 130 — IMPORT AND EXPORT SYSTEM OVERVIEW
130.001 Polarbear Finance supports importing financial data through CSV files.
130.002 The application also provides an export section.
130.003 Import allows existing transaction information to enter the application.
130.004 Export allows stored information to be extracted from the application.
130.005 Both features support personal financial data management.
130.006 Import and export are separate operations.
130.007 Import creates or updates application data according to its implementation.
130.008 Export produces a representation of existing application data.
130.009 The application has a dedicated `/import` route.
130.010 The application has a dedicated `/export` route.
130.011 Import functionality should validate data before database insertion.
130.012 Export functionality should preserve the meaning of stored records.
130.013 Both operations should respect user ownership.
130.014 Both operations should use consistent date conventions.
130.015 Both operations should use consistent transaction type conventions.
130.016 Both operations should preserve monetary values.
130.017 Import should not create duplicate transactions.
130.018 Export should not accidentally omit relevant records.
130.019 Import and export should work with the application's financial model.
130.020 Neither operation should change established financial calculation rules.
# SECTION 131 — CSV IMPORT ARCHITECTURE
131.001 CSV stands for Comma-Separated Values.
131.002 CSV files represent tabular information in a text-based format.
131.003 Each row generally represents one record.
131.004 Each column generally represents one field.
131.005 A header row can identify the fields.
131.006 CSV files can be produced by banks and financial applications.
131.007 CSV import converts external tabular data into Polarbear transaction records.
131.008 The import page provides the user interface for the process.
131.009 The file is selected by the user.
131.010 The file contents are read by the application.
131.011 The CSV content is parsed into rows.
131.012 The application interprets the columns.
131.013 The application validates each row.
131.014 Valid records can be prepared for insertion.
131.015 Invalid records should be identified.
131.016 The application should communicate import results.
131.017 Import logs provide a record of import activity.
131.018 Database insertion should use the actual transactions schema.
131.019 Imported records should appear in the normal transaction history.
131.020 Imported records should follow the same financial rules as other transaction sources.
# SECTION 132 — CSV FILE SELECTION
132.001 The user begins by opening the Import section.
132.002 The user selects a CSV file.
132.003 The application should accept supported CSV files.
132.004 The application should reject unsupported file formats.
132.005 A file extension alone does not prove that a file contains valid CSV data.
132.006 File content should be checked where appropriate.
132.007 The selected filename can be displayed to the user.
132.008 The selected file should be read without changing its original contents.
132.009 Empty files should be rejected.
132.010 Files without usable rows should be rejected.
132.011 Files with only headers should not create transactions.
132.012 File size should be considered.
132.013 Large files may require processing limits or batching.
132.014 The application should handle read failures.
132.015 The application should handle malformed text.
132.016 The application should handle different line endings.
132.017 The application should handle UTF-8 text where supported.
132.018 The application should handle a byte-order mark if present.
132.019 The application should show a useful error when a file cannot be parsed.
132.020 File selection should not trigger database insertion before validation.
# SECTION 133 — CSV PARSING
133.001 Parsing converts CSV text into structured records.
133.002 The parser should recognize the header row.
133.003 The parser should identify the delimiter.
133.004 The parser should handle quoted values.
133.005 The parser should handle commas inside quoted values.
133.006 The parser should handle escaped quotation marks.
133.007 The parser should handle empty cells.
133.008 The parser should handle trailing empty columns.
133.009 The parser should handle newline characters inside quoted values where supported.
133.010 The parser should not assume every CSV file uses identical column ordering.
133.011 The parser should not assume every merchant name is simple text without punctuation.
133.012 Parsed rows should retain their original column values until normalization.
133.013 Normalization should happen after parsing.
133.014 Parsing errors should be distinguishable from validation errors.
133.015 Invalid row structures should be identified.
133.016 A row with too few columns may be incomplete.
133.017 A row with too many columns may indicate malformed input.
133.018 The parser should avoid silently shifting values into incorrect fields.
133.019 Parsed records should be tested against representative bank CSV files.
133.020 Parser changes should be regression-tested.
# SECTION 134 — FILE FORMAT VALIDATION
134.001 The project previously encountered an RTF file being used as a CSV input.
134.002 RTF is a rich-text document format.
134.003 RTF is not equivalent to CSV.
134.004 A file can have an unexpected extension.
134.005 A file can contain document markup instead of tabular data.
134.006 The application should detect clearly incompatible content.
134.007 The user should receive an understandable file-format error.
134.008 The application should not attempt to create transactions from arbitrary document text.
134.009 A CSV parser should not be expected to repair an unrelated document format.
134.010 File-format validation should happen before transaction mapping.
134.011 Empty files should be detected.
134.012 Files with invalid encoding should be handled.
134.013 Files with unexpected binary content should be rejected.
134.014 A valid CSV can still contain invalid financial records.
134.015 File validation and row validation are separate stages.
134.016 File validation should identify whether the document can be parsed.
134.017 Row validation should identify whether individual records are usable.
134.018 Import validation should report the relevant failure stage.
134.019 The original file should remain unchanged.
134.020 File-format validation should prevent misleading import results.
# SECTION 135 — COLUMN MAPPING
135.001 External CSV files may use different column names.
135.002 External CSV files may use different column ordering.
135.003 One bank may use a different format from another bank.
135.004 Column mapping translates external fields into application fields.
135.005 Date columns should map to the transaction date.
135.006 Description columns should map to merchant or transaction description.
135.007 Amount columns should map to transaction amount.
135.008 Transaction type columns should map to income or expense.
135.009 Reference columns may map to transaction identifiers where supported.
135.010 Category columns may map to category information where supported.
135.011 Account columns may map to payment account information where supported.
135.012 The exact current mapping implementation must be inspected.
135.013 The application should not assume every bank supplies a category.
135.014 The application should not assume every bank supplies a transaction type.
135.015 Debit and credit columns may require bank-specific interpretation.
135.016 Separate debit and credit columns should be mapped carefully.
135.017 Missing required columns should be reported.
135.018 Optional columns should not cause otherwise valid records to fail unnecessarily.
135.019 Column mapping should be tested with different header names.
135.020 Mapping should preserve the meaning of the original transaction.
# SECTION 136 — TRANSACTION NORMALIZATION
136.001 Normalization converts external values into the application's expected representation.
136.002 Normalization should happen before database insertion.
136.003 Merchant descriptions may require whitespace cleanup.
136.004 Amount strings may require numeric conversion.
136.005 Date strings may require date parsing.
136.006 Transaction types may require standardization.
136.007 Category names may require matching against existing categories.
136.008 Empty strings may need to become null values.
136.009 The conversion rules should be consistent.
136.010 Normalization should not invent missing financial information.
136.011 Normalization should not silently change transaction amounts.
136.012 Normalization should not reverse debit and credit meaning.
136.013 Normalization should preserve meaningful merchant descriptions.
136.014 Normalization should preserve transaction references.
136.015 Normalization should produce values compatible with the database.
136.016 The original imported values may be retained temporarily for error reporting.
136.017 Normalized records should be validated again.
136.018 Normalization should be tested independently.
136.019 The same source data should produce consistent normalized output.
136.020 Changes to normalization should be documented.
# SECTION 137 — DATE PARSING AND NORMALIZATION
137.001 Date parsing is an important part of CSV import.
137.002 The project previously encountered a date parser issue.
137.003 Date formats can vary between financial institutions.
137.004 A date may use day-month-year ordering.
137.005 A date may use month-day-year ordering.
137.006 A date may use year-month-day ordering.
137.007 A date may include a time component.
137.008 A date may include a timezone offset.
137.009 An ambiguous date should not be interpreted without a defined format.
137.010 The parser should use known source-specific formats when available.
137.011 Invalid dates should be rejected or flagged.
137.012 The application uses `Asia/Kolkata` for reporting logic.
137.013 Date conversion should be consistent with the application's reporting convention.
137.014 A transaction's historical date should not be replaced with the import date.
137.015 The import timestamp and transaction date are different concepts.
137.016 Month boundaries should be tested.
137.017 Year boundaries should be tested.
137.018 Leap-year dates should be tested.
137.019 The stored date should be compatible with dashboard queries.
137.020 Date parsing should be regression-tested after changes.
# SECTION 138 — AMOUNT NORMALIZATION
138.001 CSV amounts may be represented as strings.
138.002 Amount strings may contain currency symbols.
138.003 Amount strings may contain thousands separators.
138.004 Amount strings may contain decimal separators.
138.005 Amount strings may contain whitespace.
138.006 Amount normalization should remove display-only formatting.
138.007 The resulting value should be numeric.
138.008 Decimal precision should be preserved.
138.009 Invalid numeric strings should be rejected.
138.010 Empty amounts should be rejected when required.
138.011 Zero-value records should follow a defined validation policy.
138.012 Debit and credit values should be interpreted according to the source format.
138.013 A negative amount should not automatically be treated as an expense without checking the import convention.
138.014 Income and expense classification should remain explicit.
138.015 The application should avoid double-negating imported expenses.
138.016 The application should avoid converting income into expense.
138.017 The normalized amount should be compared with the source value.
138.018 Rounding should not be introduced unnecessarily.
138.019 Financial values should use appropriate database numeric storage.
138.020 Amount normalization should be covered by test cases.
# SECTION 139 — TRANSACTION TYPE DETECTION
139.001 Polarbear Finance distinguishes income and expense transactions.
139.002 The known frontend transaction types are `income` and `expense`.
139.003 External CSV formats may use different terminology.
139.004 A bank may use debit and credit labels.
139.005 A bank may use separate debit and credit columns.
139.006 A bank may use positive and negative amounts.
139.007 The import process should understand the source's convention.
139.008 Debit and expense are not universally interchangeable in every financial context.
139.009 Credit and income are not universally interchangeable in every financial context.
139.010 Transfer records may require separate treatment if supported.
139.011 The current application transaction type interface only establishes income and expense.
139.012 Unsupported transaction types should not be silently mapped.
139.013 Transaction type should be validated before insertion.
139.014 Transaction type should remain consistent with dashboard calculations.
139.015 Expense records should contribute to expense calculations.
139.016 Income records should contribute to income calculations.
139.017 Pending records should not automatically contribute to confirmed totals.
139.018 Type conversion should be tested for every supported bank format.
139.019 Type detection rules should be documented.
139.020 Import type detection should not change the financial calculation engine.
# SECTION 140 — IMPORT VALIDATION RULES
140.001 Each imported row should be validated.
140.002 Required fields should be present.
140.003 Amount should be numeric.
140.004 Transaction date should be valid.
140.005 Transaction type should be supported.
140.006 Merchant or description should satisfy the application's requirements.
140.007 Category references should be valid when supplied.
140.008 Payment account references should be valid when supplied.
140.009 User ownership should be assigned correctly.
140.010 Optional identifiers should be normalized.
140.011 Duplicate records should be identified.
140.012 Invalid rows should not be inserted as valid transactions.
140.013 Validation should distinguish row errors from file errors.
140.014 The application should identify which row failed where practical.
140.015 The application should explain the reason for failure.
140.016 The application should avoid exposing sensitive source data unnecessarily.
140.017 Validation should not silently discard records.
140.018 The import result should distinguish accepted and rejected records.
140.019 Validation should happen before committing the corresponding records.
140.020 Validation rules should be tested using both valid and invalid CSV files.
# SECTION 141 — IMPORT PROCESSING RESULTS
141.001 An import operation can contain multiple rows.
141.002 Some rows may be valid.
141.003 Some rows may be invalid.
141.004 Some rows may be duplicates.
141.005 The application should define how mixed-result imports are handled.
141.006 An all-or-nothing import provides atomic behaviour when implemented transactionally.
141.007 A partial import allows valid rows to be inserted while invalid rows are reported.
141.008 The exact current import behaviour must be verified.
141.009 The interface should report how many records were processed.
141.010 The interface should report how many records were successfully inserted.
141.011 The interface should report how many records were rejected.
141.012 The interface should report how many records were duplicates where supported.
141.013 The interface should not report a successful import when insertion failed.
141.014 The interface should not count parsed rows as saved rows.
141.015 The interface should distinguish validation success from database success.
141.016 Partial failures should be visible.
141.017 The user should be able to identify records requiring correction.
141.018 A retry should not duplicate records already inserted.
141.019 Import results should be consistent with database records.
141.020 Import result reporting should be tested.
# SECTION 142 — IMPORT LOGGING
142.001 The application has an `import_logs` table.
142.002 The table is associated with import activity.
142.003 CSV import is one known import feature.
142.004 The exact current import log schema must be verified.
142.005 Import logs can help identify previous import operations.
142.006 Import logs can support troubleshooting.
142.007 Import logs can distinguish import attempts from financial transactions.
142.008 A log entry should not be treated as a transaction.
142.009 The application should handle import log insertion failures.
142.010 The project previously encountered a permission issue involving `import_logs`.
142.011 That permission issue was resolved during development.
142.012 Future failures should be diagnosed using the actual error.
142.013 Import logging should follow the same ownership rules as other user data.
142.014 Log content should avoid unnecessary sensitive details.
142.015 The import operation should report whether logging succeeded where relevant.
142.016 A successful transaction insertion and a successful log insertion are separate outcomes unless made atomic.
142.017 Log retention should be intentional.
142.018 Log ordering should be explicit when displaying history.
142.019 Import logs should not become a substitute for application error monitoring.
142.020 Import logging should be tested alongside the import workflow.
# SECTION 143 — IMPORT DUPLICATE DETECTION
143.001 CSV import can contain transactions already present in the database.
143.002 A user may import the same file more than once.
143.003 A bank may include overlapping transaction periods in different downloads.
143.004 Duplicate prevention protects financial totals.
143.005 Duplicate detection should use stable identifiers where available.
143.006 UPI references may help identify repeated UPI transactions.
143.007 Email identifiers may help identify repeated email-sourced transactions.
143.008 CSV files may provide different reference fields.
143.009 The exact CSV duplicate-detection implementation is not established here.
143.010 A date-and-amount match alone may be insufficient to prove duplication.
143.011 Two legitimate purchases can have the same amount on the same date.
143.012 Merchant names may vary between bank statements.
143.013 Duplicate rules should consider the source's available identifiers.
143.014 Duplicate checks should be consistent across ingestion channels.
143.015 Backend protection should be considered for repeated submissions.
143.016 A duplicate should not be counted twice in monthly expenses.
143.017 A duplicate should not be counted twice in monthly income.
143.018 A duplicate should not change monthly saving incorrectly.
143.019 Duplicate behaviour should be tested with repeated files.
143.020 Duplicate detection should avoid deleting legitimate similar transactions.
# SECTION 144 — DATABASE INSERTION FROM CSV
144.001 Validated CSV rows are converted into database-ready records.
144.002 The target transaction table is `transactions`.
144.003 Inserted field names must match the actual database schema.
144.004 Required ownership information must be supplied.
144.005 Transaction dates must use the expected database representation.
144.006 Amounts must use the expected numeric representation.
144.007 Transaction types must use supported values.
144.008 Category identifiers must be valid where supplied.
144.009 Payment account identifiers must be valid where supplied.
144.010 Optional values should be handled consistently.
144.011 The database response should be checked.
144.012 Insertion errors should be communicated.
144.013 The application should not assume that a request succeeded merely because it was sent.
144.014 Inserted records should be retrieved or verified where appropriate.
144.015 Import logs should reflect the actual processing result.
144.016 The dashboard should retrieve inserted records through its normal service layer.
144.017 Import should not directly modify dashboard totals.
144.018 Dashboard totals should be derived from saved financial records.
144.019 Database insertion should preserve transaction history.
144.020 CSV insertion should follow the same transaction model as Gmail ingestion and manual entry.
# SECTION 145 — EXPORT SYSTEM OVERVIEW
145.001 Polarbear Finance has a dedicated Export route.
145.002 Export allows stored application data to be extracted.
145.003 Export is useful for personal record keeping.
145.004 Export can support offline analysis.
145.005 Export can support migration to another financial tool.
145.006 Export can provide a portable transaction history.
145.007 Export should reflect the saved database records.
145.008 Export should not fabricate transaction information.
145.009 Export should not change stored records.
145.010 Export should preserve monetary precision.
145.011 Export should preserve transaction dates.
145.012 Export should preserve transaction types.
145.013 Export should preserve merchant descriptions.
145.014 Export should preserve category information where included.
145.015 Export should use a predictable column structure.
145.016 Export should use a consistent encoding.
145.017 Export should handle empty datasets.
145.018 Export should handle large datasets appropriately.
145.019 Export should respect the current user's data access.
145.020 Export should be tested by importing the resulting file into a compatible parser.
# SECTION 146 — EXPORT DATA STRUCTURE
146.001 Export fields should have clear names.
146.002 Transaction identifier may be included where appropriate.
146.003 Transaction date should be included.
146.004 Merchant or description should be included.
146.005 Amount should be included.
146.006 Transaction type should be included.
146.007 Category information may be included.
146.008 Payment account information may be included.
146.009 Transaction status may be included.
146.010 Reference information may be included where available.
146.011 The exact current export columns are not established here.
146.012 The export should not expose internal secrets.
146.013 The export should not expose authentication tokens.
146.014 The export should not expose service-role credentials.
146.015 User identifiers should only be included when necessary.
146.016 Column ordering should be stable.
146.017 Date formats should be documented.
146.018 Amount formats should be documented.
146.019 Null values should be represented consistently.
146.020 Export format changes should be documented.
# SECTION 147 — EXPORT FILTERING AND DATE RANGES
147.001 Export may support exporting all transactions.
147.002 Export may support date-range filtering if implemented.
147.003 The exact current filter options must be verified.
147.004 A start date should be interpreted consistently.
147.005 An end date should be interpreted consistently.
147.006 Date filtering should use the reporting convention.
147.007 Month filtering should use calendar month boundaries.
147.008 Export should not unintentionally omit records at date boundaries.
147.009 The selected filters should be visible to the user.
147.010 Export results should match the selected filters.
147.011 An empty filtered result should be handled clearly.
147.012 Sorting should be deterministic.
147.013 Export ordering should be documented.
147.014 Filtering should not change stored records.
147.015 Filtering should not alter the financial calculation engine.
147.016 Export should use authorized database queries.
147.017 Large exports may require pagination.
147.018 Pagination should not skip records.
147.019 Pagination should not repeat records.
147.020 Export filtering should be tested with boundary dates.
# SECTION 148 — CSV ENCODING AND COMPATIBILITY
148.001 CSV is a text-based interchange format.
148.002 Encoding affects how characters are represented.
148.003 UTF-8 is a common encoding for CSV data.
148.004 Merchant names may contain non-ASCII characters.
148.005 Indian bank descriptions may contain different character sets.
148.006 Export should preserve meaningful characters.
148.007 Import should handle supported encodings.
148.008 A byte-order mark may affect header parsing.
148.009 Newline conventions may differ between systems.
148.010 Commas may appear inside quoted merchant descriptions.
148.011 Quotation marks may appear inside values.
148.012 Export should escape values correctly.
148.013 Export should not produce malformed rows.
148.014 Spreadsheet applications may interpret some values differently.
148.015 Dates should not depend on the user's spreadsheet locale.
148.016 Amounts should remain numeric where practical.
148.017 Leading zeros in identifiers should be preserved.
148.018 Reference identifiers should remain strings.
148.019 Export compatibility should be tested with common spreadsheet software.
148.020 CSV output should remain machine-readable.
# SECTION 149 — MANUAL TRANSACTION CREATION
149.001 Polarbear Finance supports manual transaction entry.
149.002 The known component is `components/add-transaction-dialog.tsx`.
149.003 The dialog provides an interface for adding a transaction.
149.004 Manual entry complements automated ingestion.
149.005 Manual entry is useful for transactions without bank notifications.
149.006 Manual entry is useful for correcting missing historical records.
149.007 The user supplies the transaction details.
149.008 The application validates the entered information.
149.009 The transaction is submitted to the backend.
149.010 The backend persists the record.
149.011 The dashboard retrieves the saved transaction.
149.012 The dialog should display validation errors.
149.013 Required fields should be clearly identified.
149.014 Amount should be validated.
149.015 Date should be validated.
149.016 Transaction type should be validated.
149.017 Merchant or description should be meaningful.
149.018 Category selection should use valid categories.
149.019 Successful insertion should be distinguishable from failed insertion.
149.020 Manual transactions should follow the same financial rules as imported transactions.
# SECTION 150 — TRANSACTION EDITING
150.001 Transaction editing allows an existing record to be corrected.
150.002 The exact current editing workflow should be verified.
150.003 Editing should identify the target transaction by its stable identifier.
150.004 Editing should verify that the record belongs to the authenticated user.
150.005 Editing should validate updated amounts.
150.006 Editing should validate updated dates.
150.007 Editing should validate updated transaction types.
150.008 Editing should validate category references.
150.009 Editing should preserve fields that were not intentionally changed.
150.010 Editing should not create a second transaction accidentally.
150.011 Editing should not change the transaction identifier.
150.012 Editing should preserve reference information where appropriate.
150.013 Editing should update the database record.
150.014 The dashboard should refresh or revalidate affected data.
150.015 Monthly totals should update after an amount change.
150.016 Monthly totals should update after a date change.
150.017 Monthly totals should update after a type change.
150.018 Category analytics should update after category reassignment.
150.019 Editing should be tested against historical records.
150.020 Financial invariants should remain valid after editing.
# SECTION 151 — TRANSACTION DELETION
151.001 Transaction deletion removes a saved financial record.
151.002 The exact current deletion workflow should be verified.
151.003 Deletion should target a stable transaction identifier.
151.004 Deletion should verify user ownership.
151.005 The interface should make the action understandable.
151.006 Accidental deletion should be considered.
151.007 Confirmation may be appropriate for destructive actions.
151.008 A failed deletion should be reported.
151.009 A successful deletion should update the transaction list.
151.010 A successful deletion should update relevant analytics.
151.011 A successful deletion should update monthly totals.
151.012 A successful deletion should update category spending.
151.013 A deleted transaction should no longer contribute to confirmed financial totals.
151.014 Deletion should not remove unrelated records.
151.015 Deletion should not alter monthly balance records unintentionally.
151.016 The application should consider imported transaction identifiers.
151.017 The application should consider duplicate detection after deletion.
151.018 The application should document whether deletion is permanent or recoverable.
151.019 Historical financial reporting should be checked after deletion.
151.020 Deletion behaviour should be tested before release.
# SECTION 152 — TRANSACTION STATUS MANAGEMENT
152.001 Transactions include a status field in the known frontend model.
152.002 Confirmed transactions contribute to the established confirmed totals.
152.003 Non-confirmed transactions are not automatically included in those totals.
152.004 The exact full list of status values is not established here.
152.005 Status should be validated.
152.006 Status should be consistent across ingestion sources.
152.007 A CSV import should not assign arbitrary status strings.
152.008 Gmail ingestion should follow the application's accepted status convention.
152.009 Manual entry should follow the same convention.
152.010 A status change can affect dashboard totals.
152.011 A pending transaction becoming confirmed can change monthly income or expense.
152.012 A confirmed transaction becoming unconfirmed can change monthly totals.
152.013 Status changes should be reflected consistently across components.
152.014 Status should not be inferred from merchant name.
152.015 Status should not be inferred from category.
152.016 Status should not be confused with import processing state.
152.017 Gmail message processing labels are not transaction statuses.
152.018 Import log statuses are not transaction statuses.
152.019 Status transitions should be documented.
152.020 Status changes should be tested against financial calculations.
# SECTION 153 — CATEGORY ASSIGNMENT
153.001 Categories classify transaction records.
153.002 A transaction may have a category identifier.
153.003 The known frontend field is `category_id`.
153.004 The field may be null.
153.005 Category assignment may occur during manual entry.
153.006 Category assignment may occur during import if supported.
153.007 Automated category assignment may be introduced as a future improvement.
153.008 The exact current automatic categorization rules are not established here.
153.009 An unknown merchant should not automatically receive an incorrect category.
153.010 Unassigned transactions should remain visible.
153.011 Category changes should update category analytics.
153.012 Category changes should not change the transaction amount.
153.013 Category changes should not change the transaction date.
153.014 Category changes should not change income or expense classification.
153.015 Category names should be resolved using category identifiers.
153.016 Deleted categories should not leave unexplained broken references.
153.017 Category assignment should be validated against the authenticated user's categories.
153.018 Historical category reporting should be considered.
153.019 Category assignment should be consistent across transaction sources.
153.020 Category rules should be tested independently of financial calculations.
# SECTION 154 — DATA CONSISTENCY ACROSS INGESTION SOURCES
154.001 Polarbear Finance has multiple transaction ingestion methods.
154.002 Gmail automation is one known ingestion method.
154.003 CSV import is another known ingestion method.
154.004 Manual entry is another known ingestion method.
154.005 Each method should create compatible transaction records.
154.006 Each method should use the same transaction type convention.
154.007 Each method should use the same date representation.
154.008 Each method should use the same amount representation.
154.009 Each method should use the same status convention.
154.010 Each method should follow the same ownership rules.
154.011 Each method should use valid category references.
154.012 Each method should handle optional fields consistently.
154.013 Each method should prevent duplicate financial effects.
154.014 Each method should validate before insertion.
154.015 Each method should report insertion failures.
154.016 The database should remain the shared persistence layer.
154.017 Dashboard calculations should not depend on the ingestion source.
154.018 A transaction should behave the same after saving regardless of its source.
154.019 Cross-source consistency should be tested.
154.020 Data normalization should be centralized where practical.
# SECTION 155 — IMPORT AND EXPORT ERROR HANDLING
155.001 File selection errors should be reported.
155.002 File reading errors should be reported.
155.003 File format errors should be reported.
155.004 CSV parsing errors should be reported.
155.005 Column mapping errors should be reported.
155.006 Date parsing errors should be reported.
155.007 Amount parsing errors should be reported.
155.008 Transaction validation errors should be reported.
155.009 Duplicate detection errors should be handled.
155.010 Database insertion errors should be reported.
155.011 Import log errors should be handled.
155.012 Export query errors should be reported.
155.013 Export formatting errors should be reported.
155.014 Empty export results should be handled.
155.015 Large-file limitations should be communicated.
155.016 Partial success should not be represented as complete success.
155.017 The user should receive actionable error information.
155.018 Technical details should be available in development logs.
155.019 Sensitive information should not be exposed in error messages.
155.020 Error handling should preserve the original financial data.
# SECTION 156 — IMPORT AND EXPORT TESTING
156.001 Test a valid CSV file.
156.002 Test an empty CSV file.
156.003 Test a header-only CSV file.
156.004 Test an invalid file extension.
156.005 Test an RTF document renamed as CSV.
156.006 Test a CSV with quoted merchant names.
156.007 Test a CSV containing commas inside quoted values.
156.008 Test a CSV with missing columns.
156.009 Test a CSV with extra columns.
156.010 Test a CSV with invalid dates.
156.011 Test a CSV with ambiguous dates.
156.012 Test a CSV with invalid amounts.
156.013 Test a CSV with debit and credit columns.
156.014 Test a CSV with duplicate transactions.
156.015 Test importing the same file twice.
156.016 Test database permission failures.
156.017 Test import log failures.
156.018 Test exporting an empty transaction dataset.
156.019 Test exporting a large transaction dataset.
156.020 Test importing a previously exported compatible file.
# SECTION 157 — DATA MANAGEMENT ACCEPTANCE CRITERIA
157.001 The Import page should open successfully.
157.002 The Export page should open successfully.
157.003 Supported CSV files should be readable.
157.004 Unsupported files should be rejected.
157.005 CSV headers should be interpreted correctly.
157.006 Amounts should be normalized correctly.
157.007 Dates should be normalized correctly.
157.008 Transaction types should be normalized correctly.
157.009 Invalid rows should be identified.
157.010 Valid rows should be saved successfully.
157.011 Duplicate records should not create duplicate financial effects.
157.012 Import logs should be handled correctly.
157.013 Imported records should appear in All Transactions.
157.014 Imported records should affect dashboard calculations correctly.
157.015 Export should produce a usable file.
157.016 Exported values should match saved database records.
157.017 Export should respect user ownership.
157.018 Manual transaction entry should work.
157.019 Transaction editing should preserve data integrity.
157.020 Transaction deletion should update dependent views correctly.
157.021 Status changes should update confirmed totals.
157.022 Category changes should update category analytics.
157.023 All ingestion methods should produce compatible records.
157.024 Financial calculation rules should remain unchanged.
# SECTION 158 — DATA MANAGEMENT IMPLEMENTATION GAPS
158.001 The complete CSV parser implementation is not included in the known context.
158.002 The exact current CSV column mapping is not established.
158.003 The exact current supported bank formats are not established.
158.004 The exact current import batch size is not established.
158.005 The exact current duplicate-detection algorithm for CSV is not established.
158.006 The exact current import result schema is not established.
158.007 The exact current import log schema is not established.
158.008 The exact current export column list is not established.
158.009 The exact current export filtering options are not established.
158.010 The exact current export pagination behaviour is not established.
158.011 The exact current transaction editing workflow is not established.
158.012 The exact current transaction deletion workflow is not established.
158.013 The exact current category assignment workflow is not established.
158.014 These details should be verified against the active project files.
158.015 Existing working import behaviour should not be replaced without inspecting it.
158.016 Existing working export behaviour should not be replaced without inspecting it.
158.017 Database schema should be inspected before changing import payloads.
158.018 Financial calculations should be regression-tested after data management changes.
158.019 Documentation should be updated when these details are verified.
158.020 The goal is consistent, accurate and maintainable financial data management.
# END OF PART 6
Next part — Part 7: Dashboard UI architecture, design system, navigation and responsive experience.

# PART 7 — DASHBOARD UI ARCHITECTURE, DESIGN SYSTEM, NAVIGATION AND RESPONSIVE EXPERIENCE
# SECTION 159 — FRONTEND EXPERIENCE OVERVIEW
159.001 Polarbear Finance is designed as a personal finance dashboard.
159.002 The frontend is built with Next.js and React.
159.003 TypeScript provides application type definitions.
159.004 Tailwind CSS v4 supports interface styling.
159.005 lucide-react provides interface icons.
159.006 Recharts supports financial visualizations.
159.007 The frontend communicates with Supabase-backed services.
159.008 The interface presents saved financial information.
159.009 The Overview is the central application experience.
159.010 The dashboard combines financial summaries and transaction information.
159.011 The interface should make important information easy to understand.
159.012 The interface should avoid unnecessary navigation.
159.013 The design should remain visually consistent.
159.014 The application should work on desktop and mobile devices.
159.015 The interface should use readable typography.
159.016 The interface should use consistent spacing.
159.017 The interface should use consistent component behaviour.
159.018 Financial values should be visually prominent.
159.019 Supporting information should remain easy to scan.
159.020 The frontend should reflect the application's calm personal-finance identity.
# SECTION 160 — FRONTEND TECHNOLOGY
160.001 Next.js provides the application framework.
160.002 The project uses Next.js 16.5.3 in the recorded build.
160.003 React provides component-based rendering.
160.004 The recorded React version is 19.3.1.
160.005 TypeScript provides static typing.
160.006 Tailwind CSS v4 provides utility-based styling.
160.007 lucide-react provides icons.
160.008 Recharts provides chart components.
160.009 Supabase provides authentication and database services.
160.010 The frontend uses the Next.js App Router.
160.011 The project uses client components where interactive browser state is needed.
160.012 Server-side functionality should remain on the server where appropriate.
160.013 Components should have clear responsibilities.
160.014 Data retrieval should be separated from visual presentation where practical.
160.015 Styling should be reusable.
160.016 Type definitions should be shared where appropriate.
160.017 Dependencies should be managed through the package manifest.
160.018 The production build should be checked after significant frontend changes.
160.019 Browser behaviour should be tested separately from build success.
160.020 Technology upgrades should not be performed unnecessarily.
# SECTION 161 — APPLICATION ROUTING
161.001 The application uses the Next.js App Router.
161.002 The root route `/` displays the Overview.
161.003 The `/login` route provides authentication access.
161.004 The `/analytics` route exists in the project.
161.005 The `/transactions` route exists in the project.
161.006 The `/categories` route exists in the project.
161.007 The `/import` route exists in the project.
161.008 The `/export` route exists in the project.
161.009 The `/settings` route exists in the project.
161.010 The `/api/gmail` route receives Gmail automation requests.
161.011 The `/model-preview` route was included in a recorded build.
161.012 Route existence does not establish that every route is a primary navigation destination.
161.013 The Overview is the intended central workspace.
161.014 Categories is accessible through the Other navigation group.
161.015 Import is accessible through the Other navigation group.
161.016 Export is accessible through the Other navigation group.
161.017 Settings is accessible through the profile menu.
161.018 Logout is accessible through the profile menu.
161.019 Transactions and Analytics should be embedded in the Overview experience.
161.020 Navigation should reflect the intended product structure.
# SECTION 162 — NAVIGATION DESIGN PRINCIPLES
162.001 Navigation should remain minimal.
162.002 The main navigation should prioritize the Overview.
162.003 The Overview should contain the most frequently used financial information.
162.004 Secondary tools should be grouped together.
162.005 Categories belongs in the secondary navigation group.
162.006 Import belongs in the secondary navigation group.
162.007 Export belongs in the secondary navigation group.
162.008 Settings should not occupy a primary navigation position.
162.009 Logout should not occupy a primary navigation position.
162.010 Profile actions should be grouped under the circular P menu.
162.011 Navigation labels should be understandable.
162.012 Icons should support labels rather than replace important meaning.
162.013 Active navigation states should be visible.
162.014 Navigation should work with keyboard interaction where practical.
162.015 Navigation should remain usable on smaller screens.
162.016 Navigation should not duplicate the same destination unnecessarily.
162.017 Navigation changes should preserve route functionality.
162.018 The user's preferred navigation structure should take priority over default template layouts.
162.019 The navigation should remain visually consistent.
162.020 Navigation should support a simple daily workflow.
# SECTION 163 — DASHBOARD SHELL
163.001 The known shell component is `components/dashboard/dashboard-shell.tsx`.
163.002 The shell provides the overall dashboard layout.
163.003 It organizes navigation and main content.
163.004 It establishes shared page structure.
163.005 It supports consistent spacing around dashboard content.
163.006 It provides the location for shared interface elements.
163.007 The shell should not duplicate financial calculations.
163.008 The shell should not independently calculate monthly saving.
163.009 The shell should not own transaction persistence.
163.010 The shell should coordinate layout rather than financial business logic.
163.011 The shell should remain responsive.
163.012 The shell should support the intended theme.
163.013 The shell should provide consistent page backgrounds.
163.014 The shell should avoid unnecessary nested scrolling.
163.015 The shell should support the top bar.
163.016 The shell should support the navigation structure.
163.017 The shell should provide a stable container for Overview sections.
163.018 Shared layout changes should be checked across all routes.
163.019 The shell should not break standalone Import or Export pages.
163.020 The shell should preserve the application's visual identity.
# SECTION 164 — OVERVIEW PAGE STRUCTURE
164.001 The root route is the central Overview page.
164.002 The page presents important financial information.
164.003 The page begins with the dashboard's primary summary area.
164.004 Monthly Balance is one of the primary financial metrics.
164.005 Monthly Expense is one of the primary financial metrics.
164.006 Monthly Saving is one of the primary financial metrics.
164.007 Financial Overview charts appear below the summary area.
164.008 All Transactions appears within the Overview.
164.009 Analytics appears within the Overview.
164.010 The footer appears after the primary dashboard content.
164.011 Transactions should not require navigating to another page for the main overview workflow.
164.012 Analytics should not require navigating to another page for the main overview workflow.
164.013 The standalone routes may remain available without being the primary navigation experience.
164.014 The Overview should maintain a logical reading order.
164.015 Important information should appear before supporting detail.
164.016 Financial cards should use consistent dimensions where practical.
164.017 Charts should have enough space to remain readable.
164.018 Transaction information should remain accessible.
164.019 The Overview should work at different viewport sizes.
164.020 The Overview should provide a complete daily finance summary.
# SECTION 165 — TOP BAR ARCHITECTURE
165.001 The dashboard includes a top bar.
165.002 The top bar contains shared dashboard actions.
165.003 Total Saving is displayed in the top bar.
165.004 The profile menu appears as a circular P control.
165.005 The profile menu provides access to additional actions.
165.006 Theme controls belong within the profile menu.
165.007 Settings belongs within the profile menu.
165.008 Logout belongs within the profile menu.
165.009 The top bar should remain visually balanced.
165.010 The Total Saving value should use the established finalized-saving calculation.
165.011 The top bar should not independently calculate Total Saving.
165.012 The displayed value should come from the appropriate dashboard data.
165.013 The profile control should have an accessible label.
165.014 The profile menu should close appropriately after navigation or action.
165.015 Menu actions should remain usable on mobile.
165.016 The top bar should not become crowded.
165.017 The top bar should use consistent icon sizing.
165.018 The top bar should support light and dark themes.
165.019 The top bar should not duplicate the Settings link elsewhere unnecessarily.
165.020 The top bar should remain consistent across dashboard sections.
# SECTION 166 — PROFILE MENU
166.001 The profile menu is represented by a circular P control.
166.002 The letter P acts as the profile menu visual identifier.
166.003 Theme controls are accessible from this menu.
166.004 Settings is accessible from this menu.
166.005 Logout is accessible from this menu.
166.006 The menu should be easy to discover.
166.007 The menu should not dominate the interface.
166.008 The menu should provide clear action labels.
166.009 The menu should support keyboard access.
166.010 The menu should close when appropriate.
166.011 The menu should avoid accidental logout.
166.012 Logout should call the established authentication functionality.
166.013 Settings should navigate to the settings route.
166.014 Theme selection should update the interface appearance.
166.015 Theme preference persistence should follow the actual implementation.
166.016 Menu positioning should avoid clipping.
166.017 Menu positioning should work near screen edges.
166.018 Menu actions should be tested on touch devices.
166.019 The menu should remain consistent with the design system.
166.020 The profile menu should contain only useful account-level actions.
# SECTION 167 — OTHER NAVIGATION GROUP
167.001 The user requested a secondary navigation group named Other.
167.002 Other groups less frequently used application tools.
167.003 Categories is one item in Other.
167.004 Import is one item in Other.
167.005 Export is one item in Other.
167.006 Other reduces clutter in the main navigation.
167.007 The group should have a clear label.
167.008 The group should be easy to expand or access.
167.009 The group should communicate its expanded state.
167.010 Secondary links should remain accessible.
167.011 Categories should open the category management route.
167.012 Import should open the import route.
167.013 Export should open the export route.
167.014 The group should not contain Settings.
167.015 The group should not contain Logout.
167.016 The group should not duplicate Overview.
167.017 The group should remain compact.
167.018 The group should support smaller screens.
167.019 The group should use consistent iconography.
167.020 The Other group should support a clean navigation hierarchy.
# SECTION 168 — KPI CARD ARCHITECTURE
168.001 The Overview contains primary financial KPI cards.
168.002 The known primary cards are Monthly Balance, Monthly Expense and Monthly Saving.
168.003 Each card represents a distinct financial concept.
168.004 Monthly Balance represents the stored monthly opening balance value used by the application.
168.005 Monthly Expense represents the monthly expense metric.
168.006 Monthly Saving represents the calculated monthly saving value.
168.007 The cards should not use interchangeable labels.
168.008 The cards should not display the same formula under different names.
168.009 The cards should use consistent monetary formatting.
168.010 The cards should display the selected reporting month.
168.011 The cards should handle missing monthly balance data.
168.012 A missing balance should not be presented as a confirmed zero.
168.013 A zero balance should remain distinguishable from missing data.
168.014 The cards should update when the active month changes.
168.015 The cards should update when confirmed transactions change.
168.016 The cards should use the shared financial data service.
168.017 The cards should not independently query unrelated data sources.
168.018 The cards should remain visually consistent.
168.019 The cards should be readable on mobile.
168.020 KPI presentation should preserve the financial rules documented in Part 3.
# SECTION 169 — MONTHLY BALANCE CARD
169.001 Monthly Balance is a primary Overview metric.
169.002 The known database source is `monthly_balances`.
169.003 The relevant stored field is `opening_balance`.
169.004 The monthly balance is retrieved for the active month.
169.005 The application can display the balance associated with that month.
169.006 A missing monthly balance is represented as null in the known service structure.
169.007 Null should not be converted into a false zero.
169.008 The card should communicate when a value is unavailable.
169.009 The card should use Indian rupee formatting.
169.010 The card should not derive its value from transaction totals.
169.011 The card should not substitute Total Saving.
169.012 The card should update when the selected month changes.
169.013 The card should preserve the difference between stored balance and calculated saving.
169.014 Monthly Balance should remain a distinct data concept.
169.015 The card should use a clear label.
169.016 The card should use a consistent visual hierarchy.
169.017 The card should avoid excessive explanatory text.
169.018 The card should support responsive layout.
169.019 The card should display correct values after refresh.
169.020 The card should not change the stored balance merely by rendering.
# SECTION 170 — MONTHLY EXPENSE CARD
170.001 Monthly Expense is a primary Overview metric.
170.002 It uses confirmed transaction data.
170.003 It includes the expenses belonging to the active month.
170.004 Monthly Expenses are supplied by the dashboard service summary.
170.005 The known service property is `monthlyExpenses`.
170.006 Monthly Expense is different from Monthly Net Expense.
170.007 Monthly Net Expense is expenses minus income.
170.008 The card's exact display convention should follow the established application implementation.
170.009 Income should not be silently subtracted from gross expenses unless the label explicitly represents net expense.
170.010 The card should update when confirmed expenses change.
170.011 The card should update when the active month changes.
170.012 The card should use Indian rupee formatting.
170.013 The card should not include pending transactions in confirmed totals.
170.014 The card should not count duplicate transactions.
170.015 The card should not include transactions from unrelated months.
170.016 The card should remain synchronized with the dashboard service.
170.017 The card should be understandable without opening Analytics.
170.018 The card should use consistent typography.
170.019 The card should support smaller screens.
170.020 The card should preserve the established financial calculation rules.
# SECTION 171 — MONTHLY SAVING CARD
171.001 Monthly Saving is a primary Overview metric.
171.002 It depends on Monthly Balance and Monthly Net Expense.
171.003 The known calculation is `monthlyBalance - monthlyNetExpense`.
171.004 Monthly Net Expense is expenses minus income.
171.005 The calculation is performed in the Overview page.
171.006 The card should not independently calculate a different saving value.
171.007 The card should handle a missing Monthly Balance.
171.008 A missing balance should result in an unavailable saving value under the known logic.
171.009 Negative saving values should remain negative.
171.010 Positive saving values should remain positive.
171.011 Zero saving should remain distinguishable from missing data.
171.012 The card should update when monthly expenses change.
171.013 The card should update when monthly income changes.
171.014 The card should update when Monthly Balance changes.
171.015 The card should use consistent currency formatting.
171.016 The card should not be confused with Total Saving.
171.017 Total Saving uses finalized monthly saving records.
171.018 Monthly Saving represents the active month's calculation.
171.019 The card should remain synchronized with the monthly breakdown.
171.020 The card should preserve the established financial formula.
# SECTION 172 — FINANCIAL OVERVIEW CHARTS
172.001 Financial Overview charts are part of the main dashboard.
172.002 Recharts is the known charting library.
172.003 Charts provide a visual representation of transaction information.
172.004 Chart data should come from the dashboard data layer.
172.005 Chart calculations should use consistent reporting periods.
172.006 Charts should not invent financial values.
172.007 Charts should use saved transaction data.
172.008 Charts should distinguish income from expenses.
172.009 Charts should use consistent currency formatting.
172.010 Chart labels should be readable.
172.011 Tooltips should provide useful detail.
172.012 Empty chart states should be handled.
172.013 Missing values should not be presented as genuine zero values without justification.
172.014 Chart scales should support accurate comparison.
172.015 Chart colours should be consistent with the design system.
172.016 Charts should adapt to different screen sizes.
172.017 Chart rendering should not block the entire dashboard unnecessarily.
172.018 Chart data should refresh after transaction changes.
172.019 Chart values should reconcile with the relevant transaction population.
172.020 Visualizations should preserve the financial definitions documented in Part 3.
# SECTION 173 — ALL TRANSACTIONS SECTION
173.001 All Transactions is embedded in the Overview.
173.002 The known component is `components/dashboard/all-transactions.tsx`.
173.003 The section displays saved transaction records.
173.004 The transaction interface includes an identifier.
173.005 The transaction interface includes a transaction date.
173.006 The transaction interface includes a merchant.
173.007 The transaction interface includes an amount.
173.008 The transaction interface includes a type.
173.009 The transaction interface includes a category identifier.
173.010 The transaction interface includes a status.
173.011 Transaction ordering should be explicit.
173.012 The user's preferred ordering is newest first.
173.013 The date display uses `Asia/Kolkata` in the recorded implementation.
173.014 Income and expense should be visually distinguishable.
173.015 Amounts should use consistent formatting.
173.016 Merchant names should be readable.
173.017 Category names should be resolved appropriately.
173.018 Empty transaction lists should have a useful empty state.
173.019 The section should not require a separate page to inspect ordinary recent activity.
173.020 Transaction changes should update the displayed list.
# SECTION 174 — TRANSACTION DISPLAY DESIGN
174.001 Transaction rows should have a consistent layout.
174.002 Merchant or description should be prominent.
174.003 Transaction date should be visible.
174.004 Category information may be shown as supporting detail.
174.005 Amount should be easy to scan.
174.006 Income and expense indicators should be consistent.
174.007 Long merchant names should not break the layout.
174.008 Large amounts should remain readable.
174.009 Small amounts should retain precision.
174.010 Null category values should have a sensible fallback.
174.011 Status should be shown where useful.
174.012 Repeated transactions should remain separate when they are legitimate events.
174.013 Duplicate records should not be hidden merely through visual styling.
174.014 Sorting should be deterministic.
174.015 Newest-first ordering should use the appropriate date field.
174.016 Equal-date records should have a stable secondary ordering where needed.
174.017 Transaction rows should support narrow screens.
174.018 Text should not overflow important controls.
174.019 Interactive row actions should have clear affordances.
174.020 The transaction list should remain visually calm.
# SECTION 175 — ANALYTICS SECTION
175.001 Analytics is embedded in the Overview.
175.002 The known component is `components/dashboard/dashboard-analytics.tsx`.
175.003 Analytics provides additional insight into financial activity.
175.004 The recorded implementation includes Income vs Expenses.
175.005 The recorded implementation includes Spending by Category.
175.006 The recorded implementation includes Monthly Breakdown.
175.007 Income vs Expenses compares income and expenses over time.
175.008 Spending by Category groups expense activity by category.
175.009 Monthly Breakdown compares monthly income and expenses.
175.010 The Monthly Breakdown net is income minus expenses.
175.011 Monthly Breakdown net should not be confused with Monthly Net Expense.
175.012 Monthly Net Expense is expenses minus income.
175.013 The chart should use the correct reporting month.
175.014 Category spending should use the intended transaction population.
175.015 Analytics should use consistent confirmed transaction rules where applicable.
175.016 The component should not duplicate the primary KPI cards.
175.017 The component should not create independent financial formulas that conflict with the service.
175.018 Analytics should update when the underlying transaction data changes.
175.019 Analytics should remain responsive.
175.020 Analytics should be understandable without accounting expertise.
# SECTION 176 — ANALYTICS SYNCHRONIZATION
176.001 The project previously encountered a chart and KPI synchronization concern.
176.002 The user specifically discussed the Monthly Breakdown chart.
176.003 An example display showed December with negative ₹1,270.
176.004 The same example showed income of ₹0.
176.005 The same example showed expenses of ₹1,270.
176.006 The chart's net result was negative ₹1,270.
176.007 This is consistent with income minus expenses.
176.008 The Monthly Expense KPI uses a different financial definition.
176.009 The Monthly Net Expense calculation is expenses minus income.
176.010 The two values can therefore have opposite signs.
176.011 Opposite signs do not automatically indicate a bug.
176.012 The active month should be passed to components where required.
176.013 The known analytics component had an `activeMonth` prop added during development.
176.014 The complete synchronization status requires inspection of the latest implementation.
176.015 KPI values and chart values should use compatible date boundaries.
176.016 Chart values should be derived from the same intended transaction population.
176.017 Monthly Breakdown should not use an unrelated date range.
176.018 The chart should refresh after transaction changes.
176.019 The active month should be clearly identifiable.
176.020 Financial definitions should remain explicit in code and documentation.
# SECTION 177 — MONTHLY BREAKDOWN VISUALIZATION
177.001 Monthly Breakdown provides a month-by-month view.
177.002 The recorded chart uses a six-month historical window.
177.003 Each month can display income.
177.004 Each month can display expenses.
177.005 Each month can display a net result.
177.006 The chart net result is income minus expenses.
177.007 Positive net values represent income exceeding expenses.
177.008 Negative net values represent expenses exceeding income.
177.009 Zero net represents equal income and expenses.
177.010 The chart should use consistent month ordering.
177.011 Month labels should be understandable.
177.012 Amounts should use consistent currency formatting.
177.013 Tooltips should distinguish income from expenses.
177.014 The chart should not silently replace missing months with misleading values.
177.015 The chart should show the correct historical period.
177.016 The chart should support responsive rendering.
177.017 The chart should update after transaction changes.
177.018 The chart should use the same reporting timezone.
177.019 The chart should be tested against known transaction examples.
177.020 The chart should not change Monthly Saving calculation rules.
# SECTION 178 — SPENDING BY CATEGORY VISUALIZATION
178.001 Spending by Category groups expense records.
178.002 The recorded implementation used all-time confirmed expenses.
178.003 Each category represents a grouping of financial activity.
178.004 Category totals should be calculated from appropriate transaction records.
178.005 Unassigned transactions should be handled deliberately.
178.006 Category names should be resolved using category records.
178.007 Category colours may be used for visual distinction.
178.008 Category colours should remain consistent.
178.009 A missing category should not remove an expense from overall expense totals.
178.010 The visualization should handle empty category data.
178.011 The visualization should handle a single category.
178.012 The visualization should handle many categories.
178.013 Labels should remain readable.
178.014 Tooltips should show meaningful monetary values.
178.015 Category totals should be reconcilable with the selected transaction population.
178.016 All-time and monthly category views should not be confused.
178.017 The reporting period should be clear.
178.018 Category analytics should update after category reassignment.
178.019 Category analytics should update after transaction deletion.
178.020 Category analytics should not change the underlying transaction data.
# SECTION 179 — THEME SYSTEM
179.001 Polarbear Finance supports a light and dark visual direction.
179.002 Light mode uses a warm neutral palette.
179.003 Dark mode uses a deep navy and muted blue palette.
179.004 Theme selection is available from the profile menu.
179.005 Theme changes should update the whole interface consistently.
179.006 Backgrounds should follow the active theme.
179.007 Cards should follow the active theme.
179.008 Text should maintain adequate contrast.
179.009 Borders should remain visible without becoming distracting.
179.010 Icons should remain readable.
179.011 Charts should remain legible in both themes.
179.012 Input fields should follow the active theme.
179.013 Dropdowns should follow the active theme.
179.014 Modals should follow the active theme.
179.015 Theme changes should not alter financial data.
179.016 Theme changes should not trigger unnecessary database updates.
179.017 Theme persistence should follow the actual implementation.
179.018 Theme behaviour should be tested after refresh.
179.019 Theme behaviour should be tested on mobile.
179.020 Theme design should remain consistent across routes.
# SECTION 180 — LIGHT MODE COLOUR PALETTE
180.001 The light theme uses Linen as its primary warm background tone.
180.002 Linen is `#F0E9DF`.
180.003 The light palette includes Cashmere.
180.004 Cashmere is `#D2C6B6`.
180.005 The light palette includes Warm Dove.
180.006 Warm Dove is `#B7AA9A`.
180.007 The light palette includes Mushroom Stone.
180.008 Mushroom Stone is `#8F8274`.
180.009 The light palette includes Soft Char.
180.010 Soft Char is `#6E655C`.
180.011 Linen supports the warm neutral visual foundation.
180.012 Cashmere can support secondary surfaces.
180.013 Warm Dove can support muted visual elements.
180.014 Mushroom Stone can support borders and secondary accents.
180.015 Soft Char can support muted text and darker neutral details.
180.016 Foreground text should remain sufficiently dark.
180.017 The interface should not use weak grey text for important information.
180.018 Contrast should remain accessible.
180.019 Colour assignments should be consistent.
180.020 The palette should not be replaced casually.
# SECTION 181 — DARK MODE COLOUR PALETTE
181.001 The dark theme uses Deep Midnight Navy.
181.002 Deep Midnight Navy is `#0D1B2A`.
181.003 The dark theme uses Dark Slate Blue.
181.004 Dark Slate Blue is `#1B263B`.
181.005 The dark theme uses Muted Blue.
181.006 Muted Blue is `#415A77`.
181.007 Deep Midnight Navy supports the darkest background surfaces.
181.008 Dark Slate Blue supports elevated surfaces.
181.009 Muted Blue supports secondary accents.
181.010 Text should maintain strong contrast against dark surfaces.
181.011 Cards should remain distinguishable.
181.012 Borders should remain visible.
181.013 Charts should use legible colours.
181.014 Buttons should remain recognizable.
181.015 Form controls should remain readable.
181.016 Dark mode should not simply invert every light-mode colour.
181.017 Theme tokens should define consistent component styling.
181.018 Dark mode should preserve the same hierarchy as light mode.
181.019 Dark mode should remain calm and understated.
181.020 Dark mode should not compromise data readability.
# SECTION 182 — TYPOGRAPHY AND TEXT COLOUR
182.001 Typography should support fast reading.
182.002 Primary financial values should have visual prominence.
182.003 Section headings should establish hierarchy.
182.004 Supporting labels should remain readable.
182.005 Transaction descriptions should be legible.
182.006 Dates should use consistent formatting.
182.007 Monetary values should use tabular numerals where appropriate.
182.008 Important text should not use excessively muted colours.
182.009 The user explicitly requested black or strong foreground text instead of overly grey text.
182.010 Secondary text should still have sufficient contrast.
182.011 Font sizes should remain consistent.
182.012 Font weights should communicate hierarchy.
182.013 Long descriptions should wrap appropriately.
182.014 Text truncation should not hide critical financial information.
182.015 Tooltips should use readable typography.
182.016 Buttons should use consistent text sizing.
182.017 Inputs should remain readable.
182.018 Typography should be responsive.
182.019 Text hierarchy should remain consistent across pages.
182.020 Typography should support the premium minimal visual identity.
# SECTION 183 — CARD DESIGN SYSTEM
183.001 Cards group related information.
183.002 KPI cards present individual financial metrics.
183.003 Chart cards group visualizations.
183.004 Transaction cards or rows group activity information.
183.005 Card backgrounds should follow the active theme.
183.006 Card borders should be subtle.
183.007 Card spacing should be consistent.
183.008 Card padding should be consistent.
183.009 Card corner radii should follow the design system.
183.010 Shadows should be used sparingly.
183.011 Important cards should not compete unnecessarily.
183.012 Card titles should be clear.
183.013 Card content should remain aligned.
183.014 Cards should adapt to available width.
183.015 Cards should not overflow on mobile.
183.016 Interactive cards should communicate their interaction.
183.017 Non-interactive cards should not appear clickable.
183.018 Cards should not hide important information behind hover-only behaviour.
183.019 Empty states should fit the card design.
183.020 Card styling should remain consistent across the application.
# SECTION 184 — SPACING AND LAYOUT SYSTEM
184.001 Layout spacing should be consistent.
184.002 The dashboard should use a predictable content width.
184.003 The sidebar should have stable dimensions where practical.
184.004 The top bar should align with the main content.
184.005 Section spacing should establish visual separation.
184.006 Card spacing should remain consistent.
184.007 Chart spacing should support readable axes.
184.008 Transaction rows should have sufficient vertical space.
184.009 Modals should have appropriate padding.
184.010 Forms should avoid unnecessary visual density.
184.011 The page should avoid excessive empty space.
184.012 The page should avoid cramped content.
184.013 Responsive breakpoints should be deliberate.
184.014 Horizontal scrolling should be avoided where possible.
184.015 Content should not be clipped.
184.016 Nested scrolling should be minimized.
184.017 The footer should remain after the main content.
184.018 Spacing should be consistent between Overview sections.
184.019 Shared spacing tokens should be used where practical.
184.020 Layout changes should be tested at multiple viewport widths.
# SECTION 185 — RESPONSIVE DESIGN
185.001 Polarbear Finance should work on desktop.
185.002 Polarbear Finance should work on mobile.
185.003 Phone access is an explicit product requirement.
185.004 The interface should not be designed only for a Mac desktop.
185.005 Sidebar behaviour should adapt to smaller screens.
185.006 The top bar should remain usable on mobile.
185.007 The profile menu should remain accessible.
185.008 KPI cards may need to stack on narrow screens.
185.009 Charts should resize to available width.
185.010 Chart labels should remain readable.
185.011 Transaction information should remain accessible.
185.012 Tables should avoid forcing unnecessary horizontal scrolling.
185.013 Secondary navigation should remain accessible.
185.014 Modals should fit within the viewport.
185.015 Dialog controls should be touch-friendly.
185.016 Input fields should be usable on mobile keyboards.
185.017 Buttons should have sufficient touch targets.
185.018 Text should not become excessively small.
185.019 Responsive layout should preserve information hierarchy.
185.020 Mobile testing should be part of release validation.
# SECTION 186 — INTERACTION DESIGN
186.001 Interactive controls should communicate their purpose.
186.002 Buttons should have clear labels.
186.003 Dropdowns should communicate their open state.
186.004 Modals should have a clear close action.
186.005 Forms should show validation feedback.
186.006 Loading states should communicate ongoing work.
186.007 Error states should explain what failed.
186.008 Success states should confirm completed actions.
186.009 Disabled controls should look disabled.
186.010 Hover states should not be the only interaction feedback.
186.011 Touch devices should receive equivalent interaction support.
186.012 Keyboard navigation should be considered.
186.013 Focus indicators should remain visible.
186.014 Destructive actions should be visually distinguishable.
186.015 Interactive elements should not overlap.
186.016 Repeated clicks should not create unintended duplicate requests.
186.017 Long-running actions should communicate progress.
186.018 Form submission should prevent invalid duplicate submissions.
186.019 Interaction behaviour should remain consistent.
186.020 User actions should produce predictable results.
# SECTION 187 — MODAL AND DIALOG ARCHITECTURE
187.001 The project includes an add transaction dialog.
187.002 The project includes a monthly balance modal.
187.003 Dialogs provide focused interactions.
187.004 Dialogs should remain visually separate from the page background.
187.005 Dialogs should have clear titles.
187.006 Dialogs should have clear action buttons.
187.007 Dialogs should support cancellation.
187.008 Dialogs should validate inputs.
187.009 Dialogs should show errors near the relevant fields where practical.
187.010 Dialogs should not close before an action completes unless intended.
187.011 Dialogs should avoid accidental submission.
187.012 Dialogs should support keyboard interaction.
187.013 Dialogs should have appropriate focus management.
187.014 Dialogs should work on smaller screens.
187.015 Dialogs should follow the active theme.
187.016 Dialogs should not duplicate backend logic.
187.017 Dialogs should use the appropriate service or API.
187.018 Dialogs should report success only after the operation succeeds.
187.019 Dialogs should update dependent dashboard information.
187.020 Dialog behaviour should be regression-tested.
# SECTION 188 — EMPTY, LOADING AND ERROR STATES
188.001 Empty states occur when no records are available.
188.002 Loading states occur while data is being retrieved.
188.003 Error states occur when an operation fails.
188.004 These states should be designed intentionally.
188.005 An empty transaction list should not look like a broken page.
188.006 An empty chart should explain that data is unavailable.
188.007 A missing monthly balance should remain distinguishable from zero.
188.008 Loading indicators should not imply that data has been saved.
188.009 Error messages should identify the failed operation.
188.010 Errors should not expose private credentials.
188.011 Retry actions may be appropriate for temporary failures.
188.012 Persistent errors should remain visible.
188.013 Empty states should guide the next useful action.
188.014 Loading states should avoid unnecessary layout shifts.
188.015 Error states should preserve existing data where possible.
188.016 Import failures should not be hidden.
188.017 Authentication failures should be communicated.
188.018 Database permission errors should be diagnosable.
188.019 All major routes should have appropriate state handling.
188.020 State handling should be tested in realistic network conditions.
# SECTION 189 — ACCESSIBILITY
189.001 Interface controls should have understandable labels.
189.002 Icons without visible text should have accessible names.
189.003 Keyboard navigation should be supported where practical.
189.004 Focus indicators should be visible.
189.005 Colour should not be the only way to distinguish income and expenses.
189.006 Text contrast should be sufficient.
189.007 Charts should have supporting labels or summaries.
189.008 Important financial information should not be available only through hover.
189.009 Form errors should be associated with relevant inputs.
189.010 Buttons should have clear action names.
189.011 Dialogs should support keyboard use.
189.012 Navigation should expose its current state.
189.013 Responsive layouts should preserve readable content.
189.014 Motion should not interfere with usability.
189.015 Disabled controls should be identifiable.
189.016 Touch targets should be large enough.
189.017 Screen-reader support should be considered.
189.018 Accessibility should be checked during component development.
189.019 Shared components should use consistent accessibility patterns.
189.020 Accessibility should remain part of future UI improvements.
# SECTION 190 — PERFORMANCE AND RENDERING
190.001 The dashboard should load efficiently.
190.002 Components should render only the data they need.
190.003 Unnecessary repeated queries should be avoided.
190.004 Expensive calculations should be reviewed.
190.005 Large transaction lists may require pagination.
190.006 Charts should not process unnecessary records.
190.007 Client-side state should be kept manageable.
190.008 Server and client responsibilities should be clear.
190.009 Interactive components should use client rendering where needed.
190.010 Static content should not require unnecessary client-side state.
190.011 Data fetching should have clear loading behaviour.
190.012 Re-rendering should be reviewed when performance becomes an issue.
190.013 Shared data should not be fetched independently by every component without reason.
190.014 Large data transformations should be considered carefully.
190.015 Image and icon usage should remain lightweight.
190.016 Production builds should be checked.
190.017 Browser performance should be checked separately.
190.018 Responsive charts should avoid excessive redraws.
190.019 Performance changes should preserve correctness.
190.020 A fast incorrect dashboard is not an acceptable result.
# SECTION 191 — FRONTEND FILE ORGANIZATION
191.001 The application uses an `app` directory.
191.002 The application uses a `components` directory.
191.003 The application uses a `lib` directory.
191.004 Dashboard components are grouped under `components/dashboard`.
191.005 The known shell component is `dashboard-shell.tsx`.
191.006 The known overview component is `dashboard-overview.tsx`.
191.007 The known activity component is `dashboard-activity.tsx`.
191.008 The known analytics component is `dashboard-analytics.tsx`.
191.009 The known transaction list component is `all-transactions.tsx`.
191.010 The known monthly balance component is `monthly-balance-modal.tsx`.
191.011 The known add transaction component is `add-transaction-dialog.tsx`.
191.012 The known logout component is `logout-button.tsx`.
191.013 The known dashboard service is `lib/services/dashboard.ts`.
191.014 The known client service is `lib/services/client.ts`.
191.015 Components should have clear names.
191.016 Shared logic should not be duplicated unnecessarily.
191.017 Data services should remain separate from visual components.
191.018 Types should be defined consistently.
191.019 File organization should support maintainability.
191.020 New components should follow the established project structure.
# SECTION 192 — CODE STYLE AND COMPONENT MAINTENANCE
192.001 Components should have focused responsibilities.
192.002 Large components should be split when doing so improves clarity.
192.003 Financial formulas should not be duplicated across components.
192.004 Imports should be organized consistently.
192.005 The preferred coding style keeps imports on one line where practical.
192.006 Icon imports should remain compact where practical.
192.007 TypeScript types should describe actual data structures.
192.008 Avoid unnecessary `any` types.
192.009 Props should be explicitly defined.
192.010 Shared interfaces should not drift between components.
192.011 State should be owned by the appropriate component.
192.012 Derived values should be calculated consistently.
192.013 Event handlers should perform their advertised actions.
192.014 Error handling should be explicit.
192.015 Unused code should be removed carefully.
192.016 Existing working logic should not be replaced without inspection.
192.017 Complete-file replacements should preserve unrelated functionality.
192.018 Code changes should be followed by a build.
192.019 Runtime behaviour should be tested after compilation.
192.020 Code should remain understandable to a developer maintaining the project.
# SECTION 193 — DESIGN CONSISTENCY ACROSS ROUTES
193.001 Overview should use the shared dashboard design.
193.002 Categories should use the shared dashboard design.
193.003 Import should use the shared dashboard design.
193.004 Export should use the shared dashboard design.
193.005 Settings should use the shared dashboard design.
193.006 Login may use a more focused authentication layout.
193.007 Shared navigation should remain consistent.
193.008 Shared typography should remain consistent.
193.009 Shared colour tokens should remain consistent.
193.010 Shared buttons should behave consistently.
193.011 Shared input styles should behave consistently.
193.012 Shared modals should follow the same visual rules.
193.013 Error states should have consistent presentation.
193.014 Loading states should have consistent presentation.
193.015 Page headings should have a consistent hierarchy.
193.016 Content widths should be deliberate.
193.017 Responsive behaviour should remain consistent.
193.018 Theme behaviour should remain consistent.
193.019 Route-specific differences should have a clear reason.
193.020 The application should feel like one coherent product.
# SECTION 194 — FRONTEND ACCEPTANCE CRITERIA
194.001 The Overview should load successfully.
194.002 The primary KPI cards should display correct data.
194.003 Monthly Balance should display the correct stored value.
194.004 Monthly Expense should display the correct monthly expense value.
194.005 Monthly Saving should use the established calculation.
194.006 Total Saving should display finalized monthly saving.
194.007 Financial Overview charts should render.
194.008 All Transactions should appear within the Overview.
194.009 Transactions should be ordered newest first.
194.010 Analytics should appear within the Overview.
194.011 Analytics should not duplicate the primary KPI cards.
194.012 Monthly Breakdown should use income minus expenses.
194.013 Category spending should use the intended expense records.
194.014 The Other group should contain Categories, Import and Export.
194.015 The profile menu should contain Theme, Settings and Logout.
194.016 Light mode should use the warm neutral palette.
194.017 Dark mode should use the established navy palette.
194.018 Text should remain readable.
194.019 The interface should work on desktop and mobile.
194.020 The frontend should preserve the application's financial calculation rules.
# SECTION 195 — FRONTEND IMPLEMENTATION GAPS
195.001 The complete current JSX of every component is not included in this documentation.
195.002 Exact component prop definitions may have changed.
195.003 Exact navigation implementation may have changed.
195.004 Exact responsive breakpoints are not established here.
195.005 Exact chart configuration is not established here.
195.006 Exact theme persistence implementation is not established here.
195.007 Exact accessibility implementation is not established here.
195.008 Exact loading state implementation is not established here.
195.009 Exact error boundary implementation is not established here.
195.010 Exact transaction action implementation is not established here.
195.011 These details should be checked against the current source files.
195.012 The recorded design requirements should remain the intended product direction.
195.013 Changes should preserve the navigation structure.
195.014 Changes should preserve the financial calculations.
195.015 Changes should preserve desktop usability.
195.016 Changes should preserve mobile usability.
195.017 Changes should preserve the established colour palettes.
195.018 Changes should preserve readable text.
195.019 Significant changes should be build-tested.
195.020 The frontend should continue to evolve without losing its minimal identity.
# END OF PART 7
Next part — Part 8: Development environment, project setup, build process, debugging and deployment architecture.

# PART 8 — DEVELOPMENT ENVIRONMENT, PROJECT SETUP, BUILD PROCESS, DEBUGGING AND DEPLOYMENT ARCHITECTURE

## 8.1 Development Environment Overview

Polarbear Finance is developed primarily on macOS. The development workflow uses the Mac terminal, Node.js, npm, Next.js, and Supabase.

The project is maintained locally in:

```bash
~/Documents/INOUT
```

The application package name observed in the terminal is `polarbear-finance`.

The development environment is designed to support:
- Local application development.
- Frontend component development.
- Database integration.
- Gmail automation testing.
- CSV import and export testing.
- Responsive testing on desktop and mobile browsers.
- Production build validation.

The project is a web application rather than a native iOS or Android application. Its responsive interface is intended to work across desktop, tablet, and mobile browsers.

### Development Environment

| Component | Known setup |
|---|---|
| Operating system | macOS |
| Project directory | `~/Documents/INOUT` |
| Framework | Next.js 16.5.3 |
| UI library | React 19.3.1 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Package manager | npm |
| Backend | Supabase |
| Database | PostgreSQL |
| Charts | Recharts |
| Icons | lucide-react |
| Automation | Google Apps Script |
| Container tools | Docker 29.8.2, Compose 5.6.0 |

Docker is installed on the development machine, but it is not a confirmed dependency of the current Polarbear Finance application. The existing application can be developed using its normal Node.js and npm workflow.

## 8.2 Project Directory Structure

The project is organized around Next.js App Router conventions, reusable React components, and shared service logic.

The main directories have the following responsibilities:

| Directory | Responsibility |
|---|---|
| `app/` | Application routes and pages |
| `components/` | Reusable interface components |
| `components/dashboard/` | Dashboard-specific components |
| `lib/` | Shared utilities and application logic |
| `lib/services/` | Data access and business services |
| `public/` | Static assets |
| `node_modules/` | Installed npm dependencies |

Important project files include:

- `package.json` — project metadata, dependencies, and scripts.
- `package-lock.json` — resolved npm dependency information, if this is the lockfile currently used.
- `.env.local` — local environment configuration.
- `next.config.*` — Next.js configuration.
- `tsconfig.json` — TypeScript configuration.
- `app/globals.css` — global styling and design tokens, if retained at this location.

The actual project structure should always be checked before moving or renaming files. Existing imports and route conventions depend on the directory structure.

## 8.3 Technology and Dependency Management

Polarbear Finance uses a modern JavaScript and TypeScript ecosystem.

The main technologies are:

- **Next.js:** Application framework and routing.
- **React:** Component-based interface development.
- **TypeScript:** Static typing and development reliability.
- **Tailwind CSS:** Utility-based styling.
- **Supabase:** Authentication and database services.
- **PostgreSQL:** Relational data storage.
- **Recharts:** Financial charts and visualizations.
- **lucide-react:** Interface icons.
- **Google Apps Script:** Gmail transaction automation.

The exact installed versions of every dependency should be verified from the current `package.json` and lockfile.

### Installing dependencies

From the project directory:

```bash
cd ~/Documents/INOUT
npm install
```

This installs the dependencies declared by the project.

The `node_modules` directory contains the installed packages. Application behaviour should be changed through project source files and dependency configuration, not by manually editing installed package files.

### Dependency management principles

1. Keep dependencies relevant to actual application functionality.
2. Avoid installing multiple packages that solve the same problem without a clear reason.
3. Preserve the existing lockfile.
4. Test the application after dependency changes.
5. Avoid unnecessary framework upgrades during unrelated feature development.
6. Review compatibility before upgrading Next.js, React, Supabase, or charting libraries.

## 8.4 Starting the Local Application

The main development command is:

```bash
cd ~/Documents/INOUT
npm run dev
```

Next.js starts the local development server.

The previously observed local address was:

```text
http://localhost:3000
```

The development server may also display a network address. One previously observed address was:

```text
http://192.168.0.106:3000
```

These addresses have different purposes.

- `localhost:3000` is used to access the application from the Mac itself.
- The local network address can be used by another device, such as a phone, when both devices can communicate over the same network.

The network IP address is not permanent. It can change when the Mac reconnects to a network.

### Mobile testing

To test Polarbear Finance on a phone:

1. Start the development server on the Mac.
2. Find the current network address shown in the terminal.
3. Connect the phone to the same accessible local network.
4. Open the network address in the phone browser.
5. Test the dashboard, navigation, dialogs, charts, and transaction interactions.

The development server must remain running during this test.

A local network address does not make the application publicly available on the internet. Public access requires a deployment or a separately configured tunnel.

## 8.5 Environment Configuration

Polarbear Finance uses environment variables to keep configuration separate from application source code.

The known local configuration file is:

```text
.env.local
```

It contains configuration required to connect the application to external services.

### Supabase configuration

The application requires the appropriate Supabase project URL and public client key.

The project history records the use of a Supabase publishable key. The actual environment variable names should be checked in the current source code rather than assumed.

### Gmail webhook configuration

The Gmail automation also uses a shared webhook secret.

The relevant configuration exists on two sides:

- Google Apps Script properties.
- Server-side application environment configuration.

Both sides must use matching secret values for authenticated webhook requests.

**Important configuration rules:**

- Never publish `.env.local`.
- Never put private credentials in frontend code.
- Never expose the Gmail webhook secret.
- Do not include real key values in project documentation.
- Restart the development server after environment changes when necessary.
- Check configuration before changing database permissions to troubleshoot a connection problem.

## 8.6 Supabase Connection Architecture

Supabase provides the backend services used by Polarbear Finance.

Its responsibilities include:

- User authentication.
- Transaction storage.
- Category storage.
- Payment account storage.
- Import history.
- Monthly financial balance records.
- Database access through PostgreSQL.

The application uses a shared Supabase client configuration.

Known service files include:

```text
lib/services/client.ts
lib/services/dashboard.ts
```

The client service handles the application's Supabase client setup. The dashboard service retrieves the information required by the dashboard.

The known database tables are:

| Table | Main responsibility |
|---|---|
| `profiles` | User profile information |
| `categories` | Transaction categories |
| `payment_accounts` | Payment account records |
| `transactions` | Financial transaction records |
| `import_logs` | Import activity and history |
| `monthly_balances` | Monthly financial balance and saving records |

The exact database column definitions, constraints, indexes, triggers, and RLS policies must be taken from the live schema or migration files. They should not be reconstructed from assumptions.

## 8.7 Next.js App Router Runtime

Polarbear Finance uses the Next.js App Router.

The application routes are organized through the `app/` directory.

Known routes include:

| Route | Purpose |
|---|---|
| `/` | Main Overview dashboard |
| `/login` | Authentication |
| `/analytics` | Analytics route |
| `/transactions` | Transactions route |
| `/categories` | Category management |
| `/import` | Import functionality |
| `/export` | Export functionality |
| `/settings` | Application settings |
| `/api/gmail` | Gmail webhook endpoint |
| `/model-preview` | Model preview route |

The main user experience is centered on the Overview dashboard. Transactions and analytics are also intended to appear directly within that dashboard rather than requiring the user to navigate away for routine financial monitoring.

The existence of a route does not necessarily mean that it is a primary navigation destination. Some routes may remain available for supporting workflows or compatibility.

## 8.8 Production Build Process

The project uses the following command to validate its production build:

```bash
cd ~/Documents/INOUT
npm run build
```

The build process checks whether Next.js can compile the application and prepare it for production.

The build output provides information about:

- Next.js compilation.
- TypeScript validation.
- Static page generation.
- Route generation.
- Build completion or failure.
- Warnings produced by the framework or dependencies.

### Previously confirmed build status

A previous Polarbear Finance build completed successfully.

The observed build included:

- Next.js 16.5.3.
- Successful compilation.
- Successful TypeScript checks.
- Successful static page generation.
- Route output for the application's known pages and API endpoint.

A Supabase JavaScript compatibility warning concerning Node.js 20 and below was also observed. It was non-blocking in that build.

The warning should not be confused with a failed build. It should be reviewed separately if the runtime environment or dependency requirements change.

## 8.9 Understanding Build Failures

A build failure can originate from several different layers.

### TypeScript errors

TypeScript errors occur when code violates the application's declared types.

Examples include:

- Passing a string where a number is expected.
- Referencing a property that does not exist.
- Providing an incorrect component prop.
- Returning an unexpected data structure.
- Using a nullable value without handling the null case.

For Polarbear Finance, nullable financial values deserve particular attention.

For example, a monthly balance can be unavailable before a month is finalized. The frontend must not silently treat that missing value as zero unless the financial rules explicitly require it.

### Import errors

Import errors can occur when:

- A file is moved.
- A component is renamed.
- A path alias is incorrect.
- A dependency is missing.
- The filename capitalization does not match the import.

### Runtime errors

Runtime errors may appear even when the production build succeeds.

Examples include:

- Failed database requests.
- Invalid date conversion.
- Missing environment configuration.
- Unexpected null values.
- Incorrect API request methods.
- Browser-side rendering problems.

A successful build confirms important compilation checks, but it does not prove that every financial workflow works correctly.

## 8.10 TypeScript Debugging Approach

TypeScript should be treated as an important part of the application's reliability.

When an error appears:

1. Identify the exact file and line reported.
2. Read the surrounding component or service.
3. Check the interface or type definition.
4. Compare the expected data shape with the actual returned data.
5. Correct the underlying mismatch.
6. Run the build again.

For example, the frontend transaction structure includes:

```ts
interface Transaction {
  id: string;
  transaction_date: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  category_id: string | null;
  status: string;
}
```

The interface describes the expected frontend transaction structure. If the database query or transformation returns a different structure, the mismatch should be resolved intentionally.

Avoid using `any` simply to silence errors. Doing so can hide incorrect financial data handling.

## 8.11 Supabase Database Debugging

Some earlier development issues involved database permissions.

The application encountered permission errors involving:

- `transactions`
- `import_logs`

These issues were resolved during development by correcting the relevant database permissions.

This history demonstrates an important distinction: a database connection can work while a particular operation still fails because the current role or policy does not allow it.

### Database troubleshooting sequence

When a database operation fails:

1. Identify the exact table involved.
2. Identify the operation: SELECT, INSERT, UPDATE, or DELETE.
3. Check which Supabase client and user context are performing the request.
4. Inspect the applicable Row Level Security policies.
5. Check the table's grants and relevant database permissions.
6. Check whether the application is using the expected Supabase project.
7. Retry the operation after correcting the underlying issue.

Do not disable Row Level Security as a general troubleshooting shortcut. The correct policy should support the intended application behaviour.

## 8.12 CSV Import Debugging History

CSV import was successfully tested after resolving two notable issues.

### Incorrect file format

One earlier import attempt involved a file with an RTF format rather than a genuine CSV file.

Changing a filename extension does not convert the underlying file format.

The import process should receive a valid CSV file containing structured rows and columns.

### Date parsing

A date parsing issue was also encountered.

Financial transaction dates need consistent interpretation because incorrect date parsing can place transactions in the wrong month.

The import workflow should validate:

- Date values.
- Amount values.
- Transaction descriptions.
- Income or expense classification.
- Category mapping.
- Required fields.
- Duplicate transaction information, where supported.

### Import history permissions

The import workflow also encountered an `import_logs` permission issue, which was subsequently corrected.

The successful import process should preserve both the imported transaction data and the appropriate import history.

## 8.13 Gmail Webhook Debugging History

The Gmail automation communicates with Polarbear Finance through the `/api/gmail` endpoint.

The integration has previously experienced several HTTP errors during development.

| Observed response | Context |
|---|---|
| `405 Method Not Allowed` | A GET request was made to an endpoint intended for POST requests |
| `401 Unauthorized` | Authentication or webhook secret validation failed |
| `400 Bad Request` | The request did not satisfy the endpoint's expected input requirements |

These errors were encountered during the earlier integration and the authentication/request issues were subsequently addressed.

### HTTP method handling

The Gmail webhook is designed around POST requests.

A browser visit to the endpoint may send a GET request. A 405 response in that situation does not automatically mean that the Gmail automation is broken.

### Authentication handling

The webhook uses a shared secret.

The Google Apps Script configuration and the application-side validation must agree on that secret.

If the secret is missing or mismatched, the request should not be treated as authenticated.

### Request validation

The endpoint should validate incoming data before attempting to save a transaction.

The application should distinguish between:

- Authentication failure.
- Unsupported HTTP method.
- Invalid request body.
- Database insertion failure.
- Successful transaction creation.

This distinction makes future troubleshooting much easier.

## 8.14 Tunnel and External Connectivity

The Gmail automation needs a way to reach the application endpoint.

During development, the project used tunnelling services, including ngrok and Cloudflare Tunnel.

A tunnel can expose a local development server through a temporary public URL.

This makes it possible for an external service, such as Google Apps Script, to send requests to a locally running application.

However, tunnel URLs may change.

Therefore:

- The currently active tunnel URL should be checked before updating the script.
- The webhook URL in Google Apps Script must match the active endpoint.
- An old tunnel URL should not be assumed to remain valid.
- The local application must be running and reachable.
- The API route must accept the request method used by the script.

The previously used tunnel URLs are historical development details, not permanent configuration values.

## 8.15 Application Logging and Troubleshooting

Troubleshooting should follow the flow of the operation rather than changing several unrelated files at once.

For example, if an imported transaction does not appear on the dashboard, the investigation should follow this sequence:

1. Check whether the import file was accepted.
2. Check whether the parser extracted the expected values.
3. Check whether the transaction was inserted into Supabase.
4. Check whether the transaction status is correct.
5. Check whether the dashboard query includes that transaction.
6. Check whether the frontend refreshed its data.
7. Check whether the transaction belongs to the currently selected reporting month.

This method helps identify the exact stage where the problem occurs.

### Useful terminal commands

Start the development server:

```bash
npm run dev
```

Run the production build:

```bash
npm run build
```

Inspect the project root:

```bash
ls -la
```

Inspect a known source file:

```bash
cat lib/services/dashboard.ts
```

Inspect a particular section of a file:

```bash
sed -n '1,200p' app/page.tsx
```

These commands are useful for understanding the actual code before making changes.

## 8.16 Browser Testing

Browser testing is necessary because a successful build does not guarantee correct application behaviour.

The main areas to test are:

- Login and logout.
- Overview dashboard loading.
- Monthly financial calculations.
- Transaction creation.
- Transaction listing.
- Category assignment.
- Analytics charts.
- Monthly balance behaviour.
- Import workflow.
- Export workflow.
- Theme switching.
- Profile menu.
- Responsive layout.
- Gmail webhook integration.

The browser console and network panel can help identify frontend errors and failed API requests.

Testing should include both normal and unusual cases, such as empty transaction lists, missing monthly balances, and months containing only expenses.

## 8.17 Mobile and Desktop Compatibility

Polarbear Finance is intended to be accessible from both a Mac browser and a phone browser.

Responsive behaviour should be checked across different screen widths.

Important considerations include:

- Sidebar behaviour on narrow screens.
- KPI card arrangement.
- Chart dimensions.
- Transaction table readability.
- Dialog sizing.
- Touch-friendly controls.
- Text wrapping.
- Profile menu placement.
- Scroll behaviour.

A desktop layout should not simply be compressed to fit a phone. Important financial information should remain readable and usable.

## 8.18 Deployment Architecture

The known project history establishes local development and external service integration. It does not establish a completed production deployment for Polarbear Finance.

A production deployment would need to provide:

- Hosting for the Next.js application.
- Production environment variables.
- Access to the intended Supabase project.
- A stable public API endpoint.
- A reliable Gmail webhook destination.
- Appropriate authentication configuration.
- A process for future application updates.

A portfolio website or a separate project URL should not be treated as proof that Polarbear Finance itself has been deployed.

The production hosting provider, deployment URL, domain configuration, and production environment settings should be documented only after they have been confirmed.

## 8.19 Local Development Versus Production

| Area | Local development | Production |
|---|---|---|
| Application address | Localhost or LAN address | Public application URL |
| Server | Local Next.js process | Hosted application runtime |
| Configuration | Local `.env.local` | Hosting environment variables |
| Database | Supabase project | Intended production Supabase project |
| Webhook | Local tunnel or reachable endpoint | Stable public endpoint |
| Testing | Development testing | Release and live workflow testing |

The local environment is useful for implementation and debugging. Production should provide a stable and controlled environment for everyday financial use.

The two environments should not accidentally point to different databases without the developer being aware of it.

## 8.20 Release and Build Checklist

Before considering a change complete, the following checks should be performed.

### Code quality
- [ ] The modified files are saved.
- [ ] Imports resolve correctly.
- [ ] TypeScript types are consistent.
- [ ] No unrelated code has been removed.
- [ ] Existing financial formulas remain unchanged unless explicitly requested.

### Application functionality
- [ ] Overview loads successfully.
- [ ] Monthly Balance behaves correctly.
- [ ] Monthly Expense uses the correct financial calculation.
- [ ] Monthly Saving follows the established formula.
- [ ] Transactions display the expected information.
- [ ] Analytics charts show the correct data.
- [ ] Categories load correctly.
- [ ] Import and export workflows remain functional.

### Backend functionality
- [ ] Supabase connection works.
- [ ] Database permissions are correct.
- [ ] Authentication works.
- [ ] Gmail webhook authentication works.
- [ ] Duplicate transaction handling remains effective.
- [ ] Import history is recorded correctly.

### Interface quality
- [ ] Light theme works.
- [ ] Dark theme works.
- [ ] Text remains readable.
- [ ] Mobile layout is usable.
- [ ] Dialogs and menus work.
- [ ] Navigation behaves as intended.

### Build validation
Run:

```bash
npm run build
```

The change should not be considered fully validated merely because the development server starts.

## 8.21 Operational Acceptance Criteria

The development environment is considered operational when:

1. The project can be opened from its known directory.
2. Dependencies can be installed using npm.
3. The development server starts successfully.
4. The application can be opened in a browser.
5. Supabase connectivity works.
6. Authentication behaves as expected.
7. The dashboard can retrieve financial information.
8. Transactions can be created and displayed.
9. Financial calculations follow the established rules.
10. CSV import works with valid files.
11. The Gmail webhook can process valid authenticated requests.
12. The application can complete a production build.
13. The interface remains usable on mobile and desktop browsers.

## 8.22 Development Environment — Final Architecture Summary

The development architecture of Polarbear Finance combines a local macOS development environment, a Next.js application, TypeScript-based frontend code, Supabase backend services, and external Gmail automation.

The local development workflow is intentionally straightforward:

```text
Mac Development Environment
          |
          v
     Project Folder
     ~/Documents/INOUT
          |
          v
      Next.js App
          |
          +------------------+
          |                  |
          v                  v
      React UI          API Routes
          |                  |
          v                  v
    Dashboard Data       Gmail Webhook
          |                  |
          v                  ^
       Supabase              |
          ^                  |
          |                  |
          +------------------+
                             |
                       Google Apps Script
                             |
                           Gmail
```

The application is developed and tested locally, while Supabase and Gmail provide the external services required for persistent data and transaction automation.

The key development principle is to preserve the working architecture, validate changes through the build process, and test financial workflows independently of visual changes.

# END OF PART 8

**Next part — Part 9: Gmail Automation, Google Apps Script, UPI Transaction Parsing, Webhook Integration, Deduplication and Automated Financial Data Synchronization.**


# PART 9 — GMAIL AUTOMATION, GOOGLE APPS SCRIPT, UPI TRANSACTION PARSING, WEBHOOK INTEGRATION, DEDUPLICATION AND AUTOMATED FINANCIAL DATA SYNCHRONIZATION

## 9.1 Overview of the Gmail Automation System

One of the most important features of Polarbear Finance is its automated transaction collection system.

The purpose of this system is to reduce manual transaction entry by collecting financial notifications from Gmail and forwarding the relevant transaction information to Polarbear Finance.

The original workflow was designed around UPI transaction notifications received through bank emails.

Instead of requiring the user to manually enter every transaction, Google Apps Script processes eligible Gmail messages and extracts transaction information.

The extracted information is then sent to the Polarbear Finance backend through an API endpoint.

The main automation flow is:

```text
Bank Transaction Notification
              |
              v
             Gmail
              |
              v
       Gmail Label Filter
              |
              v
       Google Apps Script
              |
              v
      Transaction Parser
              |
              v
       Data Validation
              |
              v
      Duplicate Detection
              |
              v
       Webhook Request
              |
              v
     Next.js API Endpoint
              |
              v
           Supabase
              |
              v
     Polarbear Finance
```

The central objective is to make transaction recording as automatic as possible while preserving the accuracy of financial records.

## 9.2 Why Gmail Automation Was Introduced

Manual transaction entry creates several problems for a personal finance application.

The user needs to remember each transaction, enter the amount, choose the category, select the transaction date, and provide a description.

This becomes inconvenient when transactions occur throughout the day across multiple payment applications.

Gmail automation addresses this problem by using financial notification emails as a transaction data source.

The automation is intended to:

- Detect incoming bank transaction notifications.
- Identify relevant financial messages.
- Extract transaction details.
- Determine whether a message contains usable transaction information.
- Avoid importing the same notification repeatedly.
- Send validated information to Polarbear Finance.
- Store the resulting transaction in Supabase.
- Make the transaction available to the dashboard.

The system is particularly useful for UPI transactions because bank notifications often contain structured information about the payment.

## 9.3 Original UPI Automation Architecture

The initial Polarbear automation was designed around Google Sheets.

The earlier architecture used:

- Gmail for receiving bank notifications.
- Google Apps Script for message processing.
- Google Sheets for transaction storage.
- Categories for transaction classification.
- Dashboard sheets for financial summaries.

The spreadsheet structure included the following sheets:

| Sheet | Responsibility |
|---|---|
| `Transactions` | Stores transaction records |
| `Categories` | Stores category information |
| `Dashboard` | Displays financial summaries |
| `Settings` | Stores automation configuration |

The original system provided a useful foundation for transaction collection and parsing.

Polarbear Finance later expanded this architecture by introducing a dedicated Next.js application and Supabase as its primary data store.

The earlier Google Sheets workflow remains important historical context for understanding the automation's evolution.

## 9.4 Gmail as a Transaction Data Source

Gmail acts as the source from which the automation retrieves transaction notifications.

The system does not need to read every email in the mailbox.

Instead, it focuses on messages that match the intended bank notification criteria.

A known HDFC Bank notification sender is:

```text
alerts@hdfcbank.bank.in
```

A known subject pattern is:

```text
You have done a UPI txn. Check details!
```

These details were used to identify relevant HDFC UPI notification messages.

The automation should distinguish between genuine transaction notifications and unrelated emails.

A sender and subject filter helps narrow the messages that need processing.

## 9.5 Gmail Label Architecture

The earlier automation used Gmail labels to organize message processing.

The known labels are:

| Gmail label | Purpose |
|---|---|
| `UPI-Alerts` | Identifies messages eligible for transaction processing |
| `UPI-Processed` | Marks messages that have been processed |
| `UPI-Review` | Identifies messages requiring review |

These labels help separate message discovery from message processing status.

### UPI-Alerts

The `UPI-Alerts` label identifies relevant transaction notifications.

Messages with this label become candidates for the Apps Script processing workflow.

### UPI-Processed

The `UPI-Processed` label indicates that a message has already been handled by the automation.

This helps prevent repeated processing during later script executions.

### UPI-Review

The `UPI-Review` label provides a way to separate messages that cannot be confidently processed automatically.

Examples may include messages with missing information, unsupported formats, or ambiguous transaction details.

The exact current label transition rules should be verified against the latest Apps Script implementation.

## 9.6 Google Apps Script Responsibilities

Google Apps Script is the automation layer between Gmail and Polarbear Finance.

Its responsibilities include:

1. Finding eligible Gmail messages.
2. Reading message content.
3. Extracting transaction information.
4. Validating extracted values.
5. Checking for duplicates.
6. Assigning or identifying categories where supported.
7. Sending transaction information to the webhook.
8. Recording processing outcomes.
9. Applying Gmail labels.
10. Maintaining a backup or audit trail where configured.

Google Apps Script is useful because it can interact directly with Gmail and run automatically through time-based triggers.

It avoids the need to keep a separate computer process running just to check for new Gmail messages.

## 9.7 Gmail Message Processing Lifecycle

A transaction email passes through several stages before it becomes a financial record.

### Stage 1 — Message discovery

The script searches for messages matching the configured criteria.

The criteria may include the relevant Gmail label, sender, subject, and processing state.

### Stage 2 — Message retrieval

The script retrieves the relevant message content.

The message content is then passed to the transaction parsing logic.

### Stage 3 — Transaction extraction

The parser attempts to identify the financial details contained in the email.

### Stage 4 — Validation

The extracted information is checked to determine whether it is suitable for transaction creation.

### Stage 5 — Duplicate detection

The script checks whether the same notification or transaction has already been handled.

### Stage 6 — Webhook submission

A valid transaction is sent to the Polarbear Finance API endpoint.

### Stage 7 — Processing result

The automation records whether the transaction was successfully submitted or needs further attention.

### Stage 8 — Gmail label update

The message is organized according to the processing outcome.

The important principle is that an email should not be considered successfully processed merely because the script has read it. The backend operation must also be considered.

## 9.8 Transaction Parsing

Transaction parsing converts an email message into structured financial information.

A bank notification may contain information such as:

- Transaction amount.
- Recipient or merchant.
- Transaction date.
- UPI reference number.
- Payment description.
- Transaction direction.
- Other bank-specific details.

The parser attempts to extract the relevant values from the message.

A successful parsing operation transforms unstructured or semi-structured email content into a transaction object that the application can understand.

### Example transaction

One previously captured test transaction contained:

| Field | Example |
|---|---|
| Recipient | MUKESHBHAI PARSOTTAM |
| Amount | ₹100 |
| UPI reference | `244800374384` |

This example demonstrates the type of information the automation was designed to capture.

It is a historical test example, not a claim about a current transaction.

## 9.9 Transaction Data Structure

The parser should produce a consistent structure before the information is sent to the backend.

A conceptual transaction payload may contain:

```json
{
  "merchant": "Example Merchant",
  "amount": 100,
  "transaction_date": "2026-12-24",
  "type": "expense",
  "upi_reference": "244800374384",
  "email_id": "example-message-id"
}
```

This is an illustrative representation of the data fields, not a verified copy of the current webhook schema.

The actual API payload must be determined from the current Google Apps Script and Next.js endpoint.

The application should maintain a consistent distinction between:

- Merchant or recipient.
- Transaction amount.
- Transaction date.
- Income or expense type.
- External transaction reference.
- Source email identifier.

## 9.10 Amount Extraction and Validation

The amount is one of the most important values extracted from a financial notification.

The parser must identify the actual transaction amount rather than accidentally extracting another number from the email.

For example, a notification may contain multiple numeric values, including:

- Transaction amount.
- Account balance.
- Reference number.
- Date.
- Other identifiers.

The parsing logic should use the message structure and relevant text patterns to distinguish these values.

The extracted amount should be validated before submission.

Validation should consider:

- Whether the amount exists.
- Whether it can be interpreted as a number.
- Whether it is greater than zero.
- Whether it is expressed in the expected currency.
- Whether the value represents the actual transaction amount.

Polarbear Finance uses Indian rupees as its primary currency representation.

## 9.11 Merchant and Recipient Extraction

The merchant field identifies the other party associated with a transaction.

For an expense, it may represent a merchant, shop, service provider, or payment recipient.

For income, it may represent a sender or another source of money.

The parser should extract the most useful description available from the bank notification.

Merchant names should remain readable and should not be replaced with unrelated text.

A clean merchant field improves:

- Transaction history readability.
- Category assignment.
- Spending analysis.
- Merchant-based filtering.
- Future financial reporting.

If the parser cannot confidently identify the merchant, the transaction should retain a suitable fallback description or be routed for review according to the implemented rules.

## 9.12 Transaction Date Extraction

Transaction dates determine the reporting period to which a financial event belongs.

A date parsing error can place a transaction in the wrong month and consequently affect:

- Monthly Balance.
- Monthly Expense.
- Monthly Saving.
- Monthly Breakdown.
- Income and expense trends.

The automation should convert bank notification dates into a consistent representation before submission.

Polarbear Finance uses `Asia/Kolkata` for its known monthly reporting logic.

The date should be interpreted carefully because the email timestamp and the actual transaction date may not always represent the same event.

The exact date precedence should be defined by the parser and verified against the current implementation.

## 9.13 UPI Reference Extraction

The UPI reference number is an important identifier associated with a payment.

It can help distinguish one transaction from another, particularly when two payments have the same amount or merchant name.

The earlier HDFC test example included the reference:

```text
244800374384
```

The automation was designed to extract this reference and retain it with the transaction data.

Reference numbers should be treated as identifiers rather than amounts.

They should not be converted into floating-point values or subjected to financial arithmetic.

## 9.14 Email ID as a Unique Processing Identifier

The Gmail message ID provides another important identifier.

Even if the same transaction details appear in more than one processing attempt, the original email message has its own identifier.

The earlier automation used Email ID as part of its duplicate detection strategy.

This allows the system to recognize that a particular email message has already been handled.

The email ID is useful because it identifies the source notification independently of the merchant name and amount.

## 9.15 Duplicate Transaction Prevention

Duplicate prevention is essential for maintaining accurate financial records.

Without duplicate detection, repeated script executions could import the same bank notification more than once.

This would incorrectly increase expenses or income.

The earlier automation used two important identifiers:

1. Gmail Email ID.
2. UPI reference number.

These identifiers serve complementary purposes.

| Identifier | Duplicate prevention purpose |
|---|---|
| Email ID | Identifies an already processed Gmail message |
| UPI reference | Helps identify an already imported underlying UPI transaction |

Using both identifiers provides stronger protection than relying on the transaction amount and merchant name alone.

Two legitimate transactions can have the same merchant and amount, so those fields should not independently determine duplication.

## 9.16 LockService and Concurrent Execution

The earlier Apps Script implementation used Google Apps Script `LockService`.

The purpose of a lock is to reduce the possibility of overlapping executions processing the same messages simultaneously.

Without coordination, two script executions could potentially discover the same unprocessed notification.

Both executions might attempt to send it to the backend.

Locking helps serialize critical processing work.

The lock should be acquired and released carefully so that an execution failure does not leave the automation unnecessarily blocked.

The exact lock type, timeout, and implementation should be verified from the current script.

## 9.17 Processing Limits and Gmail Quotas

Google Apps Script and Gmail operations are subject to service quotas and execution limits.

The earlier automation encountered a Gmail quota issue when using a very frequent processing schedule.

The configuration history included:

- A `SEARCH_LIMIT` value of `1`.
- An `AUTOMATION_MINUTES` value of `1`.
- A trigger installation function configured to run every five minutes.

These are historical observed settings and should not be assumed to represent the latest script configuration.

The trigger was changed to a five-minute interval after the quota issue.

The practical objective is to balance:

- How quickly new transactions are imported.
- How many Gmail operations each execution performs.
- Script execution duration.
- Gmail service quotas.
- The number of pending messages.

A five-minute trigger is a polling schedule, not a guarantee that every transaction appears in the dashboard exactly five minutes after it occurs.

## 9.18 Time-Based Trigger Architecture

Google Apps Script supports time-based triggers that execute a function automatically.

The Polarbear automation uses a time-based trigger to check for new transaction notifications.

The general lifecycle is:

```text
Time-Based Trigger
        |
        v
Automation Function
        |
        v
Search Eligible Emails
        |
        v
Process Matching Messages
        |
        v
Submit Valid Transactions
        |
        v
Record Processing Results
```

The trigger removes the need for the user to manually execute the script for every transaction.

The current trigger configuration should be inspected inside Apps Script before changing its frequency.

## 9.19 Webhook Integration with Next.js

The Gmail automation sends parsed transaction information to the Polarbear Finance backend through an HTTP webhook.

The known endpoint is:

```text
/api/gmail
```

The endpoint is part of the Next.js application.

The webhook acts as the receiving layer between Google Apps Script and the application database.

Its responsibilities include:

- Receiving the request.
- Checking the HTTP method.
- Validating authentication.
- Reading the submitted transaction information.
- Validating required fields.
- Saving the transaction to Supabase.
- Returning an appropriate response.

The webhook allows the Apps Script process to communicate with the application without requiring direct database credentials inside the automation script.

## 9.20 Webhook Authentication

The integration uses a shared secret identified in the project configuration as:

```text
GMAIL_WEBHOOK_SECRET
```

The secret is stored as configuration rather than embedded in publicly visible source code.

The Apps Script request must include the authentication information expected by the API.

The Next.js endpoint must validate that information before accepting the transaction.

The secret should not appear in:

- Public Git repositories.
- Documentation examples containing real values.
- Browser-visible application code.
- Screenshots shared publicly.
- Error messages returned to users.

The actual secret value is intentionally excluded from this documentation.

## 9.21 HTTP Method Handling

The Gmail endpoint is intended to receive POST requests.

A GET request made by opening the endpoint in a browser can return:

```text
405 Method Not Allowed
```

This is consistent with an endpoint that does not support GET.

The earlier development history included a GET request returning 405.

This should be distinguished from an actual failure in the Apps Script POST workflow.

A webhook test should use the same HTTP method and request structure expected by the real automation.

## 9.22 Webhook Error History

During the earlier integration, several HTTP responses were observed.

| Response | Earlier context |
|---|---|
| 405 | GET request sent to a POST-oriented endpoint |
| 401 | Authentication or shared-secret validation problem |
| 400 | Request validation or body format problem |

The authentication and request issues were subsequently addressed during development.

The history is useful because it demonstrates that a webhook integration has multiple independent stages.

A successful network connection does not prove that authentication is valid.

Valid authentication does not prove that the request body is correct.

A valid request does not prove that the database insertion succeeded.

Each stage should be diagnosed independently.

## 9.23 Successful Webhook Testing

The project history records a successful API test in which a transaction was saved.

The response included a transaction identifier.

This confirmed that the integration could complete the essential operation:

```text
Apps Script
     |
     v
HTTP POST
     |
     v
/api/gmail
     |
     v
Authentication
     |
     v
Request Validation
     |
     v
Supabase Insert
     |
     v
Transaction ID Response
```

This was an important milestone in moving the automation from a spreadsheet-based workflow toward the Polarbear Finance database.

## 9.24 Google Sheets Backup and Historical Records

The original automation used Google Sheets as its main transaction storage destination.

The earlier workflow included transaction backups and processing records.

The historical spreadsheet structure included:

- Transactions.
- Categories.
- Dashboard.
- Settings.

The transaction sheet used 13 columns, including UPI Reference and Email ID.

The later Polarbear Finance architecture uses Supabase as the application's primary financial database.

Google Sheets should therefore be understood as part of the earlier automation design and backup history, not automatically as the current primary database.

Any ongoing backup behaviour should be verified from the latest Apps Script.

## 9.25 Transaction Categorization

Transaction categorization helps turn imported financial events into useful spending information.

The earlier automation included categorization functionality.

The purpose is to associate transactions with meaningful categories rather than leaving every imported transaction unclassified.

Category information can later support:

- Spending by Category charts.
- Monthly expense analysis.
- Transaction filtering.
- Category-level financial summaries.

The exact current categorization rules and matching patterns are not fully established in the available project history.

They should be documented from the actual Apps Script and application code rather than invented.

## 9.26 Transaction Status and Dashboard Visibility

An imported transaction must have an appropriate status before it contributes to confirmed financial reporting.

The dashboard's known financial calculation logic filters transactions using:

```ts
transaction.status === "confirmed"
```

This means that transaction ingestion and financial reporting are separate concerns.

A transaction may be received and stored without necessarily contributing to the confirmed monthly totals.

The automation and backend should preserve the intended status semantics.

A transaction that needs review should not silently be treated as a confirmed financial event.

## 9.27 End-to-End Transaction Synchronization

The complete automation connects several independent systems.

Each system has a specific responsibility.

| System | Responsibility |
|---|---|
| Bank | Generates transaction notification |
| Gmail | Receives the notification |
| Gmail labels | Organize eligible and processed messages |
| Apps Script | Runs the automation |
| Parser | Extracts transaction fields |
| Validation | Checks extracted information |
| Deduplication | Prevents repeated imports |
| Webhook | Transfers transaction information |
| Next.js API | Receives and validates the request |
| Supabase | Stores the transaction |
| Dashboard service | Retrieves financial records |
| Overview | Displays updated financial information |

The system is successful when a valid bank notification becomes one correctly stored financial record and is reflected in the relevant dashboard calculations.

## 9.28 Automation Failure Scenarios

Several types of failure can interrupt the workflow.

### Gmail discovery failure

The script may not find an eligible message because the label, sender, subject, or search criteria do not match.

### Parsing failure

The email may contain a format that the current parser does not support.

### Validation failure

Required transaction details may be missing or invalid.

### Duplicate detection

The message may already have been processed.

### Authentication failure

The webhook may reject a request because the secret is missing or incorrect.

### Request validation failure

The API may reject the request because the submitted data does not match the expected structure.

### Database failure

Supabase may reject the insertion because of permissions, constraints, or other database errors.

### Synchronization delay

A successful insertion may not immediately appear in the dashboard if the frontend has not refreshed its data.

These scenarios should be treated separately because each requires a different troubleshooting approach.

## 9.29 Reliability and Data Integrity Principles

The Gmail automation handles financial information, so data integrity is more important than processing speed.

The system should follow these principles:

1. Do not create a transaction from an incomplete message.
2. Do not silently discard a message that requires review.
3. Do not import the same notification repeatedly.
4. Preserve transaction identifiers.
5. Validate amounts and dates.
6. Keep the transaction source identifiable.
7. Distinguish processing success from database success.
8. Avoid marking a message as fully processed before the required backend operation succeeds.
9. Maintain a clear processing history where supported.
10. Keep the dashboard's confirmed transaction rules consistent.

The goal is reliable financial records rather than simply maximizing the number of emails processed.

## 9.30 Testing the Gmail Automation

The automation should be tested at multiple levels.

### Parser testing

Verify that the parser extracts:

- Merchant or recipient.
- Amount.
- Transaction date.
- UPI reference.
- Email ID.
- Transaction type where supported.

### Duplicate testing

Submit the same email twice and confirm that it does not create duplicate financial records.

Where supported, test whether the same UPI reference is recognized across separate notifications.

### Authentication testing

Verify that a valid shared secret is accepted and invalid authentication is rejected.

### Database testing

Verify that a successful request creates the expected transaction in Supabase.

### Dashboard testing

Verify that the transaction appears in the correct location and contributes to financial totals only when its status and reporting period qualify.

### Trigger testing

Verify that the time-based trigger executes the intended automation function.

## 9.31 Gmail Automation Acceptance Criteria

The Gmail automation can be considered functionally complete when:

- Relevant bank emails can be identified.
- Eligible messages can be retrieved.
- Transaction fields can be extracted correctly.
- Amounts and dates are validated.
- UPI references are preserved.
- Email IDs are retained.
- Duplicate processing is prevented.
- Invalid messages can be separated for review.
- Webhook authentication works.
- The API accepts valid requests.
- Transactions are saved to Supabase.
- Successful processing is recorded appropriately.
- Dashboard data reflects newly imported confirmed transactions.
- Repeated trigger executions do not repeatedly create the same transaction.

## 9.32 Final Automation Architecture Summary

The Gmail integration is the bridge between real-world financial notifications and the Polarbear Finance application.

Its architecture combines Gmail message discovery, Google Apps Script processing, transaction parsing, duplicate prevention, authenticated API communication, and Supabase storage.

The complete conceptual architecture is:

```text
               BANK
                 |
                 v
          UPI Notification
                 |
                 v
               GMAIL
                 |
                 v
          Gmail Label Filter
                 |
                 v
        GOOGLE APPS SCRIPT
                 |
        +--------+--------+
        |                 |
        v                 v
   Email Parser      Message Checks
        |                 |
        +--------+--------+
                 |
                 v
         Transaction Data
                 |
                 v
          Data Validation
                 |
                 v
         Duplicate Detection
                 |
                 v
          Authenticated POST
                 |
                 v
          NEXT.JS API ROUTE
              /api/gmail
                 |
                 v
           SUPABASE DATABASE
                 |
                 v
          DASHBOARD SERVICE
                 |
                 v
          POLARBEAR FINANCE
                 |
                 v
           FINANCIAL OVERVIEW
```

The long-term purpose of this system is to make Polarbear Finance a low-maintenance personal finance application where supported bank notifications can become structured financial records without requiring repetitive manual entry.

# END OF PART 9

**Next part — Part 10: CSV Import and Export, Transaction Lifecycle, Data Validation, Financial Reporting, Analytics Synchronization, Testing Strategy and Long-Term Product Roadmap.**

# PART 10 — CSV IMPORT AND EXPORT, TRANSACTION LIFECYCLE, DATA VALIDATION, FINANCIAL REPORTING, ANALYTICS SYNCHRONIZATION, TESTING STRATEGY AND LONG-TERM PRODUCT ROADMAP

## 10.1 Overview

Polarbear Finance is designed to bring personal financial information into one centralized application and make that information useful through organized transactions, financial calculations, visualizations, and automated collection.

The application supports multiple ways of working with financial data.

These include:
- Manual transaction creation.
- Gmail-based transaction automation.
- CSV transaction imports.
- Transaction storage in Supabase.
- Monthly financial calculations.
- Category-based spending analysis.
- Monthly financial visualizations.
- CSV data export.

This part documents the import and export architecture, transaction lifecycle, validation requirements, reporting behaviour, analytics synchronization, testing principles, and future development direction.

## 10.2 CSV Import System

The CSV import feature allows financial records to be transferred into Polarbear Finance from an external file.

It is particularly useful when the user already has transaction data stored in:
- Bank statements.
- Spreadsheet applications.
- Personal finance tools.
- Previously maintained transaction records.
- Other systems capable of producing CSV files.

The import workflow reduces the need to enter historical transactions manually.

The known application route is:

```text
/import
```

The import page is part of the Next.js application.

The backend stores financial records in Supabase, while the import workflow also uses the `import_logs` table to maintain import history.

## 10.3 CSV Import Workflow

The conceptual import process is:

```text
CSV File
   |
   v
File Selection
   |
   v
File Validation
   |
   v
CSV Parsing
   |
   v
Column Identification
   |
   v
Data Normalization
   |
   v
Transaction Validation
   |
   v
Duplicate Checks
   |
   v
Supabase Insertion
   |
   v
Import History
   |
   v
Dashboard Refresh
```

Each stage has a distinct responsibility.

A successful file selection does not automatically mean that every row is valid.

Likewise, a successfully parsed file does not guarantee that all its records have been inserted into the database.

The application should distinguish between file acceptance, data validation, database insertion, and final synchronization.

## 10.4 CSV File Format Requirements

A CSV file stores tabular data as rows and columns.

Each row represents a record, while each column represents a field.

For financial imports, the useful fields generally include:

| Field | Purpose |
|---|---|
| Date | Transaction date |
| Description | Merchant or transaction details |
| Amount | Transaction value |
| Type | Income or expense |
| Category | Financial category |
| Account | Payment account, where supported |

The actual column names accepted by the current import implementation must be verified from the import page and parser.

Different banks and financial applications may use different column names.

For example, one file may use `Transaction Date`, while another may use `Date`.

A robust import process should either recognize supported alternatives or provide a clear mapping mechanism.

## 10.5 File Format Validation

The application should verify that the uploaded file is a genuine CSV file.

A filename extension alone is not sufficient to establish the underlying file format.

During earlier development, an RTF document was mistakenly used where a CSV file was expected.

This demonstrated why file validation matters.

The import system should distinguish between:
- Valid CSV files.
- Empty files.
- Files with missing headers.
- Files with malformed rows.
- Unsupported file formats.
- Files whose contents cannot be parsed.

A user-friendly error should explain the problem instead of silently accepting invalid content.

## 10.6 CSV Parsing

CSV parsing converts the file contents into structured rows.

The parser must account for common formatting variations.

Examples include:
- Commas inside quoted descriptions.
- Empty fields.
- Different line endings.
- Currency symbols.
- Negative amounts.
- Date formats.
- Extra spaces.
- Different column names.

A description containing a comma should not accidentally be split into multiple columns when it is properly enclosed in quotation marks.

The parser should also avoid assuming that every row contains exactly the same number of populated values.

Malformed records should be identified before database insertion.

## 10.7 Data Normalization

Imported financial records may use different formats.

Normalization converts those values into a consistent structure suitable for Polarbear Finance.

Examples include:

**Date normalization**

Convert accepted date representations into the date format expected by the application.

**Amount normalization**

Convert currency-formatted text into a numeric amount.

**Description normalization**

Remove unnecessary surrounding whitespace while preserving meaningful merchant information.

**Transaction type normalization**

Map supported source values into the application's income and expense classifications.

**Category normalization**

Match an imported category to an existing category when the implementation supports that mapping.

Normalization should not change the underlying financial meaning of a transaction.

## 10.8 Date Parsing and Reporting Accuracy

Date parsing is particularly important because financial reporting is organized by month.

An incorrectly interpreted date can move a transaction into a different reporting period.

For example, a date such as:

```text
03/04/2026
```

can represent different calendar dates depending on the source format.

The import process must use an explicit and consistent date interpretation.

Polarbear Finance uses `Asia/Kolkata` in its known monthly reporting logic.

Date handling should therefore be consistent across:
- Manual transactions.
- Gmail-imported transactions.
- CSV-imported transactions.
- Dashboard queries.
- Monthly financial calculations.
- Analytics charts.

The application should not silently interpret ambiguous dates using an unintended locale.

## 10.9 Amount Validation

Amounts should be converted into numeric values before they enter financial calculations.

The import process should validate:
- The amount exists.
- The amount can be parsed.
- The value is finite.
- The value follows the expected financial representation.
- The transaction type is known.
- Currency formatting does not introduce parsing errors.

A currency symbol should not remain embedded in a numeric field if the database expects a numeric value.

Polarbear Finance uses Indian rupees as its primary currency.

The exact database precision and numeric constraints should be confirmed from the actual schema.

## 10.10 Transaction Type Classification

Every imported transaction must have a meaningful financial direction.

The known frontend transaction types are:

```ts
type: "income" | "expense";
```

Income increases the amount received.

Expense represents money spent.

The import process should map supported source values to these classifications.

For example, source values such as `Credit` or `Debit` may need to be mapped according to the file's documented meaning.

The system should not assume that every source file uses the same classification convention.

An incorrect mapping can reverse financial reporting.

## 10.11 Category Mapping

Categories provide context for transaction records.

An imported transaction may already contain a category, or it may need to be associated with an existing Polarbear Finance category.

The application's known category structure is:

```ts
interface Category {
  id: string;
  name: string;
  type: string;
  color: string | null;
}
```

The category identifier is used to connect a transaction to a category record.

A category name in an external file is not necessarily identical to the category name stored in Supabase.

The import process should avoid creating incorrect category relationships through careless text matching.

Unmatched categories should be handled according to the actual import implementation.

## 10.12 Duplicate Detection During Import

Historical transaction imports can contain records that already exist in the database.

Duplicate prevention is therefore important.

A duplicate check may consider available identifiers and transaction information.

Potential matching information includes:
- External transaction reference.
- Transaction date.
- Amount.
- Merchant.
- Source identifier.

The Gmail automation already uses Email ID and UPI reference as important identifiers.

However, the exact duplicate detection rules for CSV imports have not been fully established in the available project history.

The CSV importer should not be assumed to use the same deduplication mechanism as the Gmail automation unless the source code confirms it.

Two genuine transactions can share the same merchant, amount, and date.

Therefore, matching on those three fields alone may incorrectly identify legitimate transactions as duplicates.

## 10.13 Database Insertion

After validation, accepted transaction records can be submitted to Supabase.

The known primary transaction table is:

```text
transactions
```

The import history table is:

```text
import_logs
```

The import workflow should maintain a clear distinction between:
- Rows successfully inserted.
- Rows rejected during validation.
- Rows identified as duplicates.
- Rows that failed during database insertion.

The exact batch insertion strategy and import log schema should be verified against the current implementation.

The earlier project encountered an `import_logs` permission error, which was subsequently resolved.

This demonstrates that import functionality depends on both transaction table permissions and import history permissions.

## 10.14 Import History

The `import_logs` table provides a place to record import activity.

Import history is useful for understanding what happened during a file upload.

Depending on the implemented schema, an import record may contain information such as:
- Import source.
- File name.
- Processing status.
- Number of processed records.
- Number of successful records.
- Number of rejected records.
- Import timestamp.

These are conceptual examples. The exact fields should be documented from the current Supabase schema.

Import history is important because a user should be able to distinguish a fully successful import from one that only partially succeeded.

## 10.15 CSV Import Development History

The import workflow was successfully tested after resolving two important problems.

### Problem 1: Incorrect file type

An RTF file was mistakenly supplied where a CSV file was expected.

The issue was resolved by using a valid CSV file rather than relying on the filename extension.

### Problem 2: Date parsing

A date parsing problem affected the import process.

The date handling was corrected so that transaction dates could be processed in the expected format.

### Problem 3: Import history permissions

The import process also encountered a Supabase permission issue involving `import_logs`.

The relevant permissions were corrected, allowing the import workflow to proceed.

These development issues should be retained as useful troubleshooting history.

## 10.16 CSV Export System

The export functionality provides a way to retrieve financial information from Polarbear Finance.

The known application route is:

```text
/export
```

Exporting is useful for:
- Maintaining personal backups.
- Reviewing transaction history externally.
- Preparing spreadsheet reports.
- Performing independent calculations.
- Migrating financial data.
- Maintaining a copy of records outside the application.

CSV is a practical format because it can be opened by spreadsheet applications and processed by other tools.

The exact current export columns and filtering options should be verified from the implementation.

## 10.17 Export Data Structure

A useful transaction export should contain enough information to preserve the meaning of each record.

Potential fields include:

| Field | Purpose |
|---|---|
| Transaction ID | Record identification |
| Date | Transaction date |
| Merchant | Transaction description |
| Amount | Financial value |
| Type | Income or expense |
| Category | Assigned category |
| Status | Transaction state |
| Account | Associated payment account, where supported |

The export should preserve the distinction between income and expense.

It should also avoid accidentally exporting presentation-formatted amounts as unusable text when numeric values are expected.

The actual exported schema should follow the implemented export logic.

## 10.18 Import and Export Consistency

Import and export should work together as complementary features.

A well-designed workflow should make it possible to export financial records and later use a compatible import process where supported.

This requires consistency in:
- Column names.
- Date representation.
- Amount representation.
- Transaction types.
- Category mapping.
- Status handling.
- Required fields.

A CSV export is not automatically guaranteed to be re-importable.

That capability depends on whether the export format matches the import parser's accepted structure.

## 10.19 Transaction Lifecycle

A transaction moves through several stages during its lifetime in Polarbear Finance.

The conceptual lifecycle is:

```text
Transaction Created
        |
        v
Data Validation
        |
        v
Database Storage
        |
        v
Transaction Status
        |
        v
Dashboard Retrieval
        |
        v
Financial Calculations
        |
        v
Analytics and Reporting
```

Transactions can originate from:
- Manual entry.
- Gmail automation.
- CSV import.

Regardless of the source, they ultimately need to follow consistent data and financial rules.

## 10.20 Transaction Creation

A transaction may be created through the application's manual entry interface or through an automated import process.

The known manual transaction component is:

```text
components/add-transaction-dialog.tsx
```

The manual creation workflow should capture the information required for a valid financial event.

The frontend transaction interface includes:

```ts
interface Transaction {
  id: string;
  transaction_date: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  category_id: string | null;
  status: string;
}
```

This is the known frontend representation, not a complete declaration of every database column.

## 10.21 Transaction Validation

Validation should happen before a transaction becomes part of the financial record system.

Important checks include:
- Required transaction information exists.
- Amount is valid.
- Transaction date is valid.
- Type is supported.
- Category reference is valid where supplied.
- Status follows the application's expected values.
- Duplicate rules are respected.

Validation should be applied consistently regardless of transaction source.

Manual entry, Gmail automation, and CSV imports should not create incompatible versions of the same financial event.

## 10.22 Confirmed Transaction Filtering

One of the most important financial rules in Polarbear Finance is the distinction between stored transactions and confirmed transactions.

The known dashboard calculation logic filters transactions using:

```ts
transaction.status === "confirmed"
```

This means that not every stored record necessarily contributes to financial totals.

The distinction is important because:
- A transaction may require review.
- An imported record may be incomplete.
- A transaction may have a non-confirmed state.
- Financial reports should use the intended confirmed dataset.

The dashboard's confirmed transaction filter must remain consistent across the relevant financial calculations.

## 10.23 Transaction Retrieval

The dashboard service retrieves financial records from Supabase.

The known service file is:

```text
lib/services/dashboard.ts
```

The service returns a structured collection of dashboard information.

The known return structure includes:

```ts
{
  profile,
  transactions: allTransactions,
  categories: allCategories,
  accounts: allAccounts,
  monthlyBalance,
  monthlyBalanceFinalizedAt,
  finalizedTotalSaving,
  summary: {
    monthlyExpenses,
    monthlyIncome,
    monthlyNetExpense
  },
  categorySpending,
  recentTransactions
}
```

This structure provides the frontend with information required for the Overview dashboard and financial reporting.

## 10.24 Monthly Financial Reporting

Monthly reporting is one of the central functions of Polarbear Finance.

The dashboard uses an active reporting month.

The known month-selection logic is:

```ts
const activeMonth = selectedMonth
  ? selectedMonth.slice(0, 7)
  : currentMonth;
```

This allows the application to use a selected reporting month when one is provided, otherwise falling back to the current month.

The active month determines which transactions contribute to the monthly income and expense figures.

The reporting logic uses `Asia/Kolkata` as its known timezone.

## 10.25 Monthly Income

Monthly Income represents confirmed income transactions within the active reporting month.

Conceptually:

```text
Monthly Income =
Sum of confirmed income transactions
within the active month
```

Only transactions classified as income should contribute.

Transactions outside the active month should not affect the selected month's income total.

## 10.26 Monthly Expenses

Monthly Expenses represents confirmed expense transactions within the active reporting month.

Conceptually:

```text
Monthly Expenses =
Sum of confirmed expense transactions
within the active month
```

Only confirmed expense records should contribute to the figure.

This metric is intended to communicate how much money was spent during the reporting period.

## 10.27 Monthly Net Expense

Polarbear Finance uses the following calculation:

```ts
monthlyNetExpense = monthlyExpenses - monthlyIncome;
```

This is an important financial distinction.

Monthly Net Expense is not the same as the chart's net cash-flow value.

If expenses exceed income, Monthly Net Expense is positive.

If income exceeds expenses, Monthly Net Expense becomes negative.

This calculation is used by the Monthly Saving formula.

## 10.28 Monthly Balance

Monthly Balance is based on the stored `opening_balance` value in `monthly_balances` for the active month.

The known database fields include:

- `opening_balance`
- `monthly_saving`
- `finalized_at`
- `user_id`
- `month_start`

The dashboard service returns:
- `monthlyBalance`
- `monthlyBalanceFinalizedAt`

The value may be unavailable when a monthly balance has not been established.

The frontend should preserve this nullable behaviour rather than assuming that a missing balance is automatically zero.

## 10.29 Monthly Saving

The known calculation in the Overview page is:

```ts
const monthlySaving =
  monthlyBalance !== null
    ? monthlyBalance - monthlyNetExpense
    : null;
```

This formula must be preserved.

Monthly Saving is calculated from the stored Monthly Balance and Monthly Net Expense.

It should not be replaced with a different formula simply because another savings calculation seems more conventional.

The result depends on the meaning of Monthly Balance within the application's existing financial model.

## 10.30 Total Saving

Total Saving is calculated from finalized monthly records.

The known behaviour is:

```text
Total Saving =
Sum of monthly_saving
across finalized months
```

Negative monthly saving values must remain negative.

The calculation should not exclude negative months or convert them into positive values.

This metric represents the accumulated result of finalized monthly saving records.

It is different from a simple sum of all transaction balances.

## 10.31 Monthly Breakdown Chart

The Monthly Breakdown chart displays monthly financial activity.

The chart's net value follows:

```text
Net = Income - Expenses
```

This is intentionally the opposite sign from the Monthly Net Expense KPI.

The two calculations answer different questions.

| Metric | Formula | Meaning |
|---|---|---|
| Monthly Net Expense | Expenses − Income | Net expense position |
| Monthly Breakdown Net | Income − Expenses | Net cash-flow position |
| Monthly Saving | Monthly Balance − Monthly Net Expense | Saving under the application's balance model |

These values should not be forced to share one formula.

## 10.32 Example of Financial Calculation Consistency

Consider a hypothetical reporting month with:

- Monthly Balance: ₹10,000
- Monthly Income: ₹0
- Monthly Expenses: ₹1,270

The calculation becomes:

```text
Monthly Net Expense = 1,270 - 0
                    = ₹1,270

Monthly Saving = 10,000 - 1,270
               = ₹8,730

Monthly Breakdown Net = 0 - 1,270
                      = -₹1,270
```

The three displayed values represent different financial concepts.

The Monthly Expense KPI shows the expense amount.

The Monthly Saving KPI uses the stored balance and net expense.

The Monthly Breakdown chart shows negative net cash flow for that month.

This distinction is essential when checking whether charts and KPI cards are behaving correctly.

## 10.33 Analytics Synchronization

Analytics should use consistent transaction data and reporting definitions.

The dashboard previously had synchronization concerns where chart values and main KPI figures did not appear aligned.

The earlier analytics implementation included:
- Income versus Expenses.
- Spending by Category.
- Monthly Breakdown.

The historical implementation used different reporting windows for different charts.

For example:
- Income versus Expenses used a recent transaction-month window.
- Spending by Category used confirmed expenses across all available history.
- Monthly Breakdown used a six-month history.

These are historical implementation details and should be verified against the current source files.

Different charts can legitimately use different date ranges, but their data definitions must remain clear.

## 10.34 Analytics and KPI Consistency Rules

The following rules should be maintained:

1. Use confirmed transactions for financial reporting where required.
2. Use the same income and expense classifications across charts and KPI cards.
3. Apply the correct reporting month.
4. Use consistent timezone handling.
5. Do not mix all-time category totals with current-month totals without clearly communicating the difference.
6. Do not treat missing Monthly Balance as zero without an explicit business rule.
7. Preserve the distinction between Monthly Net Expense and Monthly Breakdown Net.
8. Ensure that chart labels communicate the reporting period.
9. Avoid duplicating KPI cards inside the Analytics section.
10. Refresh chart data when the underlying transaction data changes.

## 10.35 Financial Data Refresh

When a new transaction is inserted, the dashboard may need to retrieve updated information.

The expected flow is:

```text
New Transaction
       |
       v
Supabase Database
       |
       v
Dashboard Data Retrieval
       |
       v
Financial Calculations
       |
       v
KPI Cards and Charts
```

The exact refresh mechanism should be verified in the current frontend implementation.

Possible approaches include explicit data retrieval after a successful operation or a controlled refresh of the relevant dashboard state.

The important requirement is that the dashboard should not continue displaying outdated figures after a successful transaction change.

## 10.36 Data Integrity Across Transaction Sources

Polarbear Finance supports multiple transaction sources.

| Source | Data entry mechanism |
|---|---|
| Manual | Add Transaction interface |
| Gmail | Apps Script webhook |
| CSV | Import page |

All three sources should ultimately produce records that follow the same financial data conventions.

This means that:
- Transaction dates should use consistent representations.
- Amounts should be numeric.
- Transaction types should be standardized.
- Category references should be valid.
- Status values should follow the application's rules.
- Duplicate prevention should be appropriate to the source.

The database should remain the central record store rather than allowing each source to maintain a separate version of financial truth.

## 10.37 Testing Strategy

Polarbear Finance should be tested at multiple levels.

### Component testing

Individual interface components should be checked for correct rendering and interaction.

Examples include:
- KPI cards.
- Transaction lists.
- Dialogs.
- Category selectors.
- Navigation menus.
- Charts.

### Service testing

Data services should be checked for correct retrieval and transformation.

Examples include:
- Dashboard data retrieval.
- Monthly totals.
- Category spending.
- Monthly balance selection.
- Finalized Total Saving.

### Integration testing

The application should be tested across connected systems.

Examples include:
- Manual transaction creation and Supabase insertion.
- Gmail webhook and Supabase insertion.
- CSV import and transaction storage.
- Database updates and dashboard refresh.

### End-to-end testing

A complete financial workflow should be tested from input to final display.

For example:

```text
CSV Upload
    |
    v
Validation
    |
    v
Supabase Insertion
    |
    v
Dashboard Retrieval
    |
    v
Monthly Calculation
    |
    v
Updated KPI and Charts
```

## 10.38 Financial Regression Testing

Financial formulas should be tested whenever changes affect transaction processing or dashboard calculations.

Important regression cases include:

**Income-only month**

Verify that income is included correctly and expenses remain zero.

**Expense-only month**

Verify that expenses are included correctly and income remains zero.

**Mixed month**

Verify that income and expenses are both included.

**Negative net expense**

Verify that income greater than expenses produces a negative Monthly Net Expense.

**Missing Monthly Balance**

Verify that Monthly Saving remains unavailable when the balance is null.

**Finalized month**

Verify that its stored monthly saving contributes to Total Saving.

**Negative finalized saving**

Verify that negative monthly saving remains negative in the accumulated total.

**Non-confirmed transaction**

Verify that it does not contribute to confirmed financial reporting.

**Different reporting month**

Verify that selecting another month changes the active reporting period correctly.

## 10.39 Import and Export Testing

The import and export features should be tested independently.

### Import test cases

- Valid CSV file.
- Empty CSV file.
- Missing required columns.
- Invalid date.
- Invalid amount.
- Quoted merchant description.
- Duplicate transaction.
- Unknown category.
- Database insertion failure.
- Import history insertion failure.

### Export test cases

- Empty transaction history.
- Multiple transaction records.
- Income and expense records.
- Different categories.
- Special characters in descriptions.
- Correct date representation.
- Correct numeric amount representation.

The export should preserve financial meaning, and the import should reject or identify records it cannot safely interpret.

## 10.40 User Experience and Error Handling

The application should communicate the result of important actions.

Examples include:
- Transaction successfully added.
- Import completed.
- Some rows rejected.
- Invalid file format.
- Export generated.
- Database request failed.
- Authentication required.

Errors should be understandable without exposing internal credentials or unnecessary technical details.

For development, detailed errors can be inspected in the terminal or browser console.

For normal application use, messages should explain what happened and what the user can do next.

## 10.41 Data Backup and Portability

A personal finance application should make financial information portable.

CSV export provides one method of retrieving transaction information.

The original automation also used Google Sheets as a historical backup destination.

The current backup strategy should be documented according to the actual implementation.

A complete backup strategy may eventually include:
- Transaction exports.
- Database backups.
- Category exports.
- Monthly balance exports.
- Import history.
- Configuration documentation without secret values.

A backup should be periodically checked to ensure that it can actually be read and restored.

## 10.42 Long-Term Product Direction

Polarbear Finance began as a personal finance automation concept and evolved into a dedicated web application.

Its longer-term direction is to become a reliable personal financial workspace.

The central priorities are:

1. Accurate transaction records.
2. Automated transaction collection.
3. Consistent financial calculations.
4. Clear monthly reporting.
5. Useful analytics.
6. Simple user experience.
7. Reliable access across devices.
8. Data portability.
9. Maintainable application architecture.

New features should support these priorities rather than introducing unnecessary complexity.

## 10.43 Potential Future Improvements

The following ideas represent possible future development directions, not confirmed implemented features.

### Improved CSV Import

Potential improvements include:
- Column mapping.
- Import preview.
- Better duplicate detection.
- Row-level validation messages.
- Import summaries.
- Support for more bank statement formats.

### Improved Gmail Automation

Potential improvements include:
- More bank notification formats.
- Better parser testing.
- Improved failure tracking.
- Additional transaction source identification.
- More detailed processing summaries.

### Financial Reporting

Potential improvements include:
- Custom reporting periods.
- Yearly financial summaries.
- Monthly comparisons.
- More detailed category analysis.
- Better historical trend visualizations.

### Transaction Management

Potential improvements include:
- Transaction editing.
- Transaction deletion with appropriate confirmation.
- Better search.
- Advanced filters.
- Improved merchant categorization.
- Recurring transaction support.

### Mobile Experience

Potential improvements include:
- Better mobile navigation.
- Improved transaction entry.
- More compact charts.
- Faster dashboard loading.
- Improved touch interactions.

## 10.44 Product Development Priorities

Future development should be prioritized according to financial correctness and everyday usefulness.

| Priority | Area | Reason |
|---|---|---|
| Critical | Financial calculation correctness | Protects the accuracy of reporting |
| High | Transaction reliability | Keeps financial records trustworthy |
| High | Dashboard synchronization | Prevents stale or inconsistent information |
| High | Import/export reliability | Supports data portability |
| Medium | Analytics improvements | Improves financial understanding |
| Medium | Mobile usability | Makes the application easier to access |
| Medium | Automation expansion | Reduces manual entry |
| Future | Advanced reporting | Adds deeper financial insights |

A visually attractive feature should not be prioritized over a defect that can produce incorrect financial totals.

## 10.45 Project-Wide Functional Acceptance Criteria

Polarbear Finance should satisfy the following overall requirements.

### Application
- The application starts successfully.
- The main dashboard loads.
- Authentication behaves correctly.
- Navigation works.
- Theme switching works.
- Desktop and mobile layouts remain usable.

### Transactions
- Manual transaction entry works.
- Transactions are stored in Supabase.
- Transaction information is displayed correctly.
- Transaction status is respected.
- Imported transactions follow the same data conventions.

### Automation
- Gmail notifications can be identified.
- Supported transaction information is parsed.
- Duplicate notifications are handled.
- Webhook authentication works.
- Valid transactions reach Supabase.

### Import and export
- Valid CSV files can be imported.
- Invalid records are handled clearly.
- Import activity is recorded.
- Financial data can be exported.
- Exported data preserves the relevant transaction information.

### Financial reporting
- Monthly Income is correct.
- Monthly Expenses are correct.
- Monthly Net Expense uses Expenses minus Income.
- Monthly Balance uses the stored monthly balance.
- Monthly Saving uses the established formula.
- Total Saving includes finalized monthly saving values.
- Monthly Breakdown uses Income minus Expenses.

### Reliability
- The application builds successfully.
- Database permissions support intended operations.
- Environment configuration is maintained correctly.
- Errors are handled clearly.
- Financial calculations are regression-tested.

## 10.46 Final System Architecture

The complete conceptual architecture of Polarbear Finance combines the user interface, data services, database, import/export functionality, and Gmail automation.

```text
                    USER
                      |
                      v
              POLARBEAR FINANCE
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Overview   Categories   Import/Export
          |           |           |
          +-----------+-----------+
                      |
                      v
               DASHBOARD SERVICE
                      |
                      v
                  SUPABASE
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
     Transactions  Categories  Monthly Balances
          ^
          |
          |
    +-----+-----------------------+
    |                             |
    v                             v
Manual Entry                 CSV Import
    ^                             ^
    |                             |
    |                             |
    +----------+------------------+
               |
               |
        GMAIL AUTOMATION
               |
               v
             GMAIL
               |
               v
       GOOGLE APPS SCRIPT
               |
               v
          WEBHOOK API
               |
               v
            SUPABASE
```

This architecture allows financial information to enter the system through different channels while keeping Supabase as the central application database.

## 10.47 Final Project Philosophy

Polarbear Finance is intended to be a practical personal finance system rather than a complicated financial platform.

The product should make it easier to understand where money comes from, where it goes, and how monthly financial performance changes over time.

Its core philosophy is built around five principles:

**Automation:** Reduce repetitive transaction entry wherever reliable data sources are available.

**Accuracy:** Preserve correct transaction records and financial calculations.

**Clarity:** Present financial information in a simple, readable dashboard.

**Control:** Allow the user to inspect, import, export, and manage their own financial data.

**Simplicity:** Keep the application focused on useful personal finance workflows rather than unnecessary features.

The most important long-term requirement is that every transaction and every financial visualization should represent the same underlying financial reality.

# END OF PART 10

# END OF THE INITIAL 10-PART PROJECT DOCUMENTATION SERIES

The ten-part series establishes the available project context, architecture, financial rules, development environment, automation workflows, and future direction. It should be treated as documentation based on the known project history, not as a substitute for inspecting the latest source code, live Supabase schema, and current Apps Script before making implementation changes.