# Open issues

## #1 · Setting a quantity to 0 doesn't remove the item

**Reported by:** customer support

> A customer set the T-shirt quantity to 0 in the cart. The T-shirt stayed in the cart with quantity 1, and she was charged for it.

**Steps:**

1. `POST /carts` → cart `1`
2. `POST /carts/1/items` with `{ "productId": "tee", "qty": 2 }`
3. `PATCH /carts/1/items/tee` with `{ "qty": 0 }`

**Expected:** the cart is empty.
**Actual:** the cart has `tee` with `qty: 1`.

No test covers this case.
