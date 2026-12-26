# FoodieAI manual testing guide

## Start as a customer

1. Create an account at `/register`.
2. Log in at `/login`.
3. Open `/menu`, verify 100+ Indian dishes, search for a dish, and filter by cuisine.
4. Select **Add to cart** and verify the cart opens with that dish.
5. Increase, decrease, and remove quantities.
6. Open `/checkout`, verify contact details are pre-filled, and place an order.
7. Open `/orders` and verify only your orders appear.
8. Open `/profile`, edit the name, email and address, choose a PNG/JPG/WebP profile photo under 1 MB, save, and verify the avatar/details update.
9. Log out.

## Chatbot

1. Open the floating chat button.
2. Ask for a dinner recommendation.
3. Ask for a vegetarian dish or budget meal.
4. Verify the assistant returns a concise food response.
5. Verify a missing API key produces a clear setup message rather than exposing credentials.

## Negative tests

- Register with fewer than 8 password characters.
- Register with an existing email.
- Log in with an incorrect password.
- Try `/checkout` or `/orders` while logged out.
- Try placing an order with an empty cart.
- Send invalid chatbot messages or exceed chat rate limits.
- Reload the browser after login and verify the session remains available.

## API smoke tests

```powershell
npm run test
npm run lint
npm run build
```

Backend tests cover health, protected orders, chatbot validation, and unknown routes.
