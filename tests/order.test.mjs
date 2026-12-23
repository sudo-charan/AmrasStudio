import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalizeMobile,
  contactError,
  safeQuantity,
  cartSubtotal,
  reconcileCart,
  getAddonPrices,
  csvCell,
  whatsappLink,
} from "../src/utils/order.ts";
const product = { id: "a", title: "Flower", basePrice: 120.35, inStock: true };
test("validates India delivery data", () => {
  assert.equal(normalizeMobile("+91 98765 43210"), "919876543210");
  assert.equal(contactError("Test Buyer", "9876543210", "", "123 Example Street", "403707"), "");
  assert.match(contactError("Test Buyer", "1234", "", "123 Example Street", "403707"), /mobile/);
  assert.match(contactError("Test Buyer", "9876543210", "", "123 Example Street", "003707"), /PIN/);
});
test("cart reconciles live stock and prices, quantities cap at 99", () => {
  const items = reconcileCart([{ product, quantity: 101 }], [{ ...product, basePrice: 200 }]);
  assert.equal(items[0].quantity, 99);
  assert.equal(cartSubtotal(items), 19800);
  assert.deepEqual(reconcileCart([{ product, quantity: 1 }], [{ ...product, inStock: false }]), []);
  assert.equal(safeQuantity(NaN), 1);
  assert.equal(cartSubtotal([{ product, quantity: 3 }]), 361.05);
});
test("uses catalog add-on pricing and disables unavailable add-ons", () => {
  assert.deepEqual(getAddonPrices([{ ...product, id: "fairy-lights", basePrice: 170 }]), {
    lights: 170,
    pearls: null,
    plushie: null,
  });
});
test("CSV protects formulas and WhatsApp encodes special characters", () => {
  assert.equal(csvCell("=1+1"), '"\'=1+1"');
  assert.equal(csvCell(' hi,"there"'), '" hi,""there"""');
  assert.equal(csvCell("\t=1"), '"\'\t=1"');
  assert.equal(
    whatsappLink("+91 98765 43210", "Hi & bye"),
    "https://wa.me/919876543210?text=Hi%20%26%20bye",
  );
});
