# Sample Bookstore - Test Setup

Use this guide with the [test plan](02-Test-Plan.md) and [test cases](03-Test-Cases.md). For application installation and basic startup, see the [app README](../../../00-Sample-Bookstore/README.md).

## Disposable database

Use a separate database for testing. Resetting the test database deletes its orders, carts, reviews and other data; never reset a normal or shared database.

1. Open PowerShell in the `00-Sample-Bookstore` folder.
2. Set a unique database path and start the application:

   ```powershell
   $env:DB_FILE = Join-Path $env:TEMP ("bookstore-test-" + [guid]::NewGuid() + ".db")
   Write-Host $env:DB_FILE
   npm start
   ```

3. Keep the printed path for the fixture steps and leave this terminal running. Confirm the application starts successfully. If port 3000 is already in use, set `$env:PORT` in the same terminal before starting, then adjust the URLs below.
4. When a case requires a reset, use a separate PowerShell terminal. First confirm the URL points to your disposable instance, then run:

   ```powershell
   Invoke-RestMethod -Method Post -Uri 'http://localhost:3000/api/test/reset'
   ```

The [test plan](02-Test-Plan.md#shared-test-data) contains the shared login, API and checkout data.

## Controlled fixtures

Some cases need extra users, specific prices or limited stock. Apply fixtures only to the disposable database created above:

1. If needed, reset the disposable database, then stop the app with `Ctrl+C`.
2. Open another PowerShell terminal in `00-Sample-Bookstore\api`.
3. Set `DB_FILE` to the **same disposable path printed during startup**, select a fixture and run:

   ```powershell
   $env:DB_FILE = '<the disposable database path printed above>'
   $env:QA_FIXTURE = 'second-user' # change to the required fixture name
   @'
   const fs = require("node:fs");
   const { DatabaseSync } = require("node:sqlite");
   const bcrypt = require("bcryptjs");
   if (!process.env.DB_FILE || !fs.existsSync(process.env.DB_FILE)) {
     throw new Error("Set DB_FILE to an existing disposable test database");
   }
   const db = new DatabaseSync(process.env.DB_FILE);
   const fixture = process.env.QA_FIXTURE;
   if (fixture === "second-user") {
     db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)")
       .run("Fixture User", "fixture@example.test", bcrypt.hashSync("Fixture@123", 10), "user");
   } else if (["price-4999", "price-5000", "price-5001"].includes(fixture)) {
     db.prepare("UPDATE books SET price_cents = ? WHERE id = 1").run(Number(fixture.slice(6)));
   } else if (["stock-1", "stock-2"].includes(fixture)) {
     db.prepare("UPDATE books SET stock = ? WHERE id = 1").run(Number(fixture.slice(6)));
   } else if (fixture === "empty-books") {
     db.exec("PRAGMA foreign_keys = ON; DELETE FROM books;");
   } else {
     throw new Error("Choose a supported QA_FIXTURE");
   }
   db.close();
   console.log("Applied fixture:", fixture);
   '@ | node -
   ```

4. Restart the app against the same disposable database. Use the original app terminal, where `DB_FILE` is still set, and run `npm start`.

Fixture names: `second-user`, `price-4999`, `price-5000`, `price-5001`, `stock-1`, `stock-2`, and `empty-books`. The fixture user is `fixture@example.test` / `Fixture@123`.

For `price-*` tests, reset and restart the app before stopping it and applying each next fixture. Resetting removes previous fixture changes. For the competing-purchase case, apply `second-user` and `stock-2` in succession before restarting.

## Controlled network failures

Use Playwright or an equivalent interception tool. Log in first if required, then register a handler **before** the action that triggers the request. This example runs inside a Playwright test with a `page` fixture and forces a cart GET to return 500:

```javascript
await page.route('**/api/cart', route =>
  route.request().method() === 'GET'
    ? route.fulfill({ status: 500, contentType: 'application/json',
        body: JSON.stringify({ error: { code: 'TEST_FAILURE', message: 'Unavailable' } }) })
    : route.continue()
);
```

For another case, change the route pattern and HTTP method to the specified request. Remove the route with `page.unroute(...)` after the test. These are simulated failures, not evidence that a real outage occurred. For a no-code browser walkthrough of cart and profile failures, see the [defect report](04-Defect-Report.md#setup-for-simulated-errors).

To delay a catalog request without changing its response, register this handler before opening the catalog:

```javascript
await page.route(url => url.pathname === '/api/books' && url.searchParams.get('limit') === '8',
  async route => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    await route.continue();
  });
```
