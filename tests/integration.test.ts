import { describe, expect, it } from "vitest";
import { EnsureKitError, assert, ensure, is } from "../src/index.js";

/**
 * Realistic integration tests simulating real-world programs built with EnsureKit.
 */
describe("real-world programs using EnsureKit", () => {
  describe("Program 1: HTTP Order Creation Handler", () => {
    type Currency = "USD" | "EUR" | "GBP";

    interface Order {
      readonly customerId: string;
      readonly quantity: number;
      readonly unitPrice: number;
      readonly currency: Currency;
      readonly total: number;
      readonly contactEmail?: string;
      readonly couponCode?: string;
    }

    type HttpResponse =
      | { readonly status: 201; readonly body: Order }
      | { readonly status: 400; readonly errorCode: string; readonly message: string };

    function handleCreateOrder(rawBody: unknown): HttpResponse {
      try {
        const body = ensure.plainObject(rawBody);
        const customerId = ensure.nonEmptyString(body.customerId, "customerId is required");
        const quantity = ensure.positive(ensure.integer(body.quantity));
        const unitPrice = ensure.nonNegative(body.unitPrice);
        const currency = ensure.oneOf(body.currency, ["USD", "EUR", "GBP"]);

        const contactEmail = is.email(body.contactEmail) ? body.contactEmail : undefined;
        const couponCode = is.nonEmptyString(body.couponCode) ? body.couponCode.trim() : undefined;

        const order: Order = {
          customerId,
          quantity,
          unitPrice,
          currency,
          total: Number((quantity * unitPrice).toFixed(2)),
          ...(contactEmail !== undefined ? { contactEmail } : {}),
          ...(couponCode !== undefined ? { couponCode } : {}),
        };

        return { status: 201, body: order };
      } catch (err) {
        if (err instanceof EnsureKitError) {
          return {
            status: 400,
            errorCode: err.code,
            message: err.message,
          };
        }
        throw err;
      }
    }

    it("processes a valid order payload and computes totals", () => {
      const response = handleCreateOrder({
        customerId: "cust_123",
        quantity: 3,
        unitPrice: 19.99,
        currency: "EUR",
        contactEmail: "buyer@example.com",
        couponCode: "  SAVE10  ",
      });

      expect(response).toEqual({
        status: 201,
        body: {
          customerId: "cust_123",
          quantity: 3,
          unitPrice: 19.99,
          currency: "EUR",
          total: 59.97,
          contactEmail: "buyer@example.com",
          couponCode: "SAVE10",
        },
      });
    });

    it("omits optional fields when email or coupon are invalid or nullish", () => {
      const response = handleCreateOrder({
        customerId: "cust_456",
        quantity: 1,
        unitPrice: 0,
        currency: "USD",
        contactEmail: "not-an-email",
        couponCode: "   ",
      });

      expect(response).toEqual({
        status: 201,
        body: {
          customerId: "cust_456",
          quantity: 1,
          unitPrice: 0,
          currency: "USD",
          total: 0,
        },
      });
    });

    it("maps validation failures to structured 400 responses without leaking secrets", () => {
      const badQuantity = handleCreateOrder({
        customerId: "cust_123",
        quantity: 2.5,
        unitPrice: 10,
        currency: "USD",
      });
      expect(badQuantity).toMatchObject({
        status: 400,
        errorCode: "INVALID_VALUE",
      });

      const badCurrency = handleCreateOrder({
        customerId: "cust_123",
        quantity: 2,
        unitPrice: 10,
        currency: "SECRET_TOKEN_XYZ",
      });
      expect(badCurrency).toMatchObject({
        status: 400,
        errorCode: "VALUE_NOT_ALLOWED",
      });
      if (badCurrency.status === 400) {
        expect(badCurrency.message).not.toContain("SECRET_TOKEN_XYZ");
      }

      const missingCustomer = handleCreateOrder({
        customerId: "   ",
        quantity: 1,
        unitPrice: 10,
        currency: "GBP",
      });
      expect(missingCustomer).toEqual({
        status: 400,
        errorCode: "EMPTY_VALUE",
        message: "customerId is required",
      });
    });
  });

  describe("Program 2: Application Config Loader", () => {
    interface AppConfig {
      readonly env: "development" | "staging" | "production";
      readonly serviceName: string;
      readonly port: number;
      readonly enableMetrics: boolean;
    }

    function loadConfig(rawEnv: unknown): AppConfig {
      assert.plainObject(rawEnv, "Configuration must be a plain object");

      const env = ensure.oneOf(rawEnv.NODE_ENV, ["development", "staging", "production"]);
      const serviceName = ensure.nonEmptyString(rawEnv.SERVICE_NAME);
      const port = is.integer(rawEnv.PORT) && is.positive(rawEnv.PORT) ? rawEnv.PORT : 3000;
      const enableMetrics = is.boolean(rawEnv.ENABLE_METRICS) ? rawEnv.ENABLE_METRICS : false;

      return { env, serviceName, port, enableMetrics };
    }

    it("loads valid config with explicit fallbacks for optional settings", () => {
      expect(
        loadConfig({
          NODE_ENV: "production",
          SERVICE_NAME: "billing-api",
          PORT: 8080,
          ENABLE_METRICS: true,
        }),
      ).toEqual({
        env: "production",
        serviceName: "billing-api",
        port: 8080,
        enableMetrics: true,
      });

      expect(
        loadConfig({
          NODE_ENV: "development",
          SERVICE_NAME: "billing-api",
          PORT: NaN,
        }),
      ).toEqual({
        env: "development",
        serviceName: "billing-api",
        port: 3000,
        enableMetrics: false,
      });
    });

    it("throws EnsureKitError when required config values are invalid", () => {
      expect(() => loadConfig(null)).toThrow(EnsureKitError);
      expect(() =>
        loadConfig({
          NODE_ENV: "local",
          SERVICE_NAME: "billing-api",
        }),
      ).toThrow(EnsureKitError);
    });
  });

  describe("Program 3: In-Memory User Session Processor", () => {
    interface UserRecord {
      readonly id: string;
      name: string;
      credits: number;
    }

    function applyCreditUpdate(
      users: Map<string, UserRecord>,
      userId: unknown,
      delta: unknown,
      note?: unknown,
    ): { readonly user: UserRecord; readonly note?: string } {
      const id = ensure.nonEmptyString(userId);
      const user = users.get(id);
      assert.defined(user, "User not found");

      const amount = ensure.positive(delta);
      user.credits += amount;

      if (is.nullish(note)) {
        return { user };
      }

      return {
        user,
        note: ensure.nonEmptyString(note),
      };
    }

    it("updates user credits and narrows user record via assert.defined", () => {
      const store = new Map<string, UserRecord>([["u1", { id: "u1", name: "Ada", credits: 10 }]]);

      const result = applyCreditUpdate(store, "u1", 25, "Referral bonus");
      expect(result.user.credits).toBe(35);
      expect(result.note).toBe("Referral bonus");

      const second = applyCreditUpdate(store, "u1", 5);
      expect(second.user.credits).toBe(40);
      expect(second.note).toBeUndefined();
    });

    it("rejects missing users and non-positive credit deltas", () => {
      const store = new Map<string, UserRecord>();
      expect(() => applyCreditUpdate(store, "missing", 10)).toThrow("User not found");

      store.set("u1", { id: "u1", name: "Ada", credits: 10 });
      expect(() => applyCreditUpdate(store, "u1", 0)).toThrow(EnsureKitError);
      expect(store.get("u1")?.credits).toBe(10);
    });
  });
});
