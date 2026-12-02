# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** src/tests/seed.spec.js
**Date:** 2026-12-02

## Overview
Validate successful login and common authentication failures on the SauceDemo login page. The baseline test confirms the target URL and the visible Username and Password controls; the expected login outcomes below should be confirmed against the live demo during test execution.

## Preconditions
- The SauceDemo demo site is reachable at the target URL.
- Each scenario starts independently from a fresh login page with no authenticated session.
- Use only the demo credentials specified for each scenario; the supplied password is `secret_sauce`.

## Scenarios

### Scenario 1.1 — standard_user logs in successfully
- **Priority:** P0
- **Tags:** @smoke, @critical
- **Preconditions:** Fresh login page is open.
- **Steps:**
  1. Enter `standard_user` in Username — expected: the username is present in the field.
  2. Enter `secret_sauce` in Password — expected: the password is accepted by the field.
  3. Submit the login form — expected: navigation to the products inventory page.
- **Assertions:**
  - The inventory page is displayed with a visible `Products` heading.
  - The URL is the inventory page rather than the login page.
- **Edge cases considered:**
  - Verify the login succeeds from a fresh session rather than relying on prior authentication.

### Scenario 1.2 — locked_out_user receives a locked-account error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh login page is open.
- **Steps:**
  1. Enter `locked_out_user` in Username — expected: the username is present in the field.
  2. Enter `secret_sauce` in Password — expected: the password is accepted by the field.
  3. Submit the login form — expected: login is rejected and an account-locked message is shown.
- **Assertions:**
  - The error identifies the user as locked out.
  - The user remains on the login page.
- **Edge cases considered:**
  - Confirm the rejection is not mistaken for a generic invalid-credentials error.

### Scenario 1.3 — empty username is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh login page is open.
- **Steps:**
  1. Leave Username empty and enter `secret_sauce` in Password — expected: Username remains empty and Password is populated.
  2. Submit the login form — expected: a required-username validation message is shown.
- **Assertions:**
  - The message indicates that a username is required.
  - The login page remains visible and no authenticated navigation occurs.
- **Edge cases considered:**
  - Ensure an empty username does not proceed even when a password is supplied.

### Scenario 1.4 — empty password is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh login page is open.
- **Steps:**
  1. Enter `standard_user` in Username and leave Password empty — expected: Username is populated and Password remains empty.
  2. Submit the login form — expected: a required-password validation message is shown.
- **Assertions:**
  - The message indicates that a password is required.
  - The login page remains visible and no authenticated navigation occurs.
- **Edge cases considered:**
  - Ensure an empty password produces password-specific validation rather than an invalid-credentials message.

### Scenario 1.5 — invalid credentials are rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh login page is open.
- **Steps:**
  1. Enter an invalid demo username (for example, `invalid_user`) in Username — expected: the username is present in the field.
  2. Enter `secret_sauce` in Password — expected: the password is accepted by the field.
  3. Submit the login form — expected: login is rejected with an invalid-credentials message.
- **Assertions:**
  - An error indicates that the username and password do not match an account.
  - The user remains on the login page.
- **Edge cases considered:**
  - Confirm this is distinct from the locked-account and required-field errors.

## Not covered (and why)
- Logout and inventory interactions are outside the requested login scenarios.
- Other SauceDemo account types and password combinations are not covered; only the requested demo users and password are in scope.
