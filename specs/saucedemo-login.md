# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com/
**Seed:** tests/seed.spec.js
**Date:** 2026-12-06

## Overview
Verify the SauceDemo login flow for a successful standard-user sign-in and the requested authentication and required-field failures. Each scenario starts from an unauthenticated login page so it can run independently.

## Preconditions
- The SauceDemo login page is reachable at the target URL.
- Start every scenario in a fresh browser context with no saved authentication state.
- The page identifies `standard_user` and `locked_out_user` as accepted usernames and shows `secret_sauce` as the password for all users.
- Use `secret_sauce` in every credential-based scenario; leave the password blank only in the empty-password scenario.

## Scenarios

### Scenario 1.1 — Successful standard_user login
- **Priority:** P0
- **Tags:** @smoke, @critical
- **Preconditions:** Fresh unauthenticated context; login form is visible.
- **Steps:**
  1. Fill Username with `standard_user` and Password with `secret_sauce` — expected: both values are entered.
  2. Select Login — expected: navigation to `/inventory.html`.
- **Assertions:**
  - The inventory page shows the “Products” heading.
  - The product list includes “Sauce Labs Backpack”.
- **Edge cases considered:**
  - Run with a fresh context so prior session state cannot satisfy the login.

### Scenario 1.2 — Locked-out user is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh unauthenticated context; login form is visible.
- **Steps:**
  1. Fill Username with `locked_out_user` and Password with `secret_sauce` — expected: both values are entered.
  2. Select Login — expected: remain on the login page and show an error alert.
- **Assertions:**
  - The alert says “Epic sadface: Sorry, this user has been locked out.”
  - The inventory page is not opened.
- **Edge cases considered:**
  - Confirm the rejection is the locked-out error, not a missing-field or invalid-credentials error.

### Scenario 1.3 — Empty username is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh unauthenticated context; login form is visible.
- **Steps:**
  1. Leave Username empty and fill Password with `secret_sauce` — expected: username remains blank.
  2. Select Login — expected: remain on the login page and show an error alert.
- **Assertions:**
  - The alert says “Epic sadface: Username is required.”
  - The inventory page is not opened.
- **Edge cases considered:**
  - Provide a password to isolate validation of the missing username.

### Scenario 1.4 — Empty password is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh unauthenticated context; login form is visible.
- **Steps:**
  1. Fill Username with `standard_user` and leave Password empty — expected: username is entered and password remains blank.
  2. Select Login — expected: remain on the login page and show an error alert.
- **Assertions:**
  - The alert says “Epic sadface: Password is required.”
  - The inventory page is not opened.
- **Edge cases considered:**
  - Provide a valid username to isolate validation of the missing password.

### Scenario 1.5 — Invalid credentials are rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Fresh unauthenticated context; login form is visible.
- **Steps:**
  1. Fill Username with `invalid_user` and Password with `secret_sauce` — expected: both values are entered.
  2. Select Login — expected: remain on the login page and show an error alert.
- **Assertions:**
  - The alert says “Epic sadface: Username and password do not match any user in this service.”
  - The inventory page is not opened.
- **Edge cases considered:**
  - Use a non-empty, unrecognized username with the documented password to distinguish invalid credentials from required-field errors.

## Not covered (and why)
- Other accepted accounts and their account-specific behaviors are excluded because they are outside the requested scenarios.
- Logout, session persistence, and inventory interactions are excluded because this plan focuses on login outcomes.
