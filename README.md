<p align="center">
<a href="#six-things-to-take-up-a-mountain"><picture><source media="(max-width: 768px)" srcset="./readme/m-poster.svg"><img src="./readme/poster.svg" width="100%" alt="Aotearoa Adventure Gear: an old travel poster that comes alive. The sun comes up over a mountain and a lake while six climbers get up the big letters with the shop's six products, and then it turns to night. Press to see what the shop does."></picture></a>
</p>

An online shop for outdoor gear, made for the web design paper BIT703. It isn't a real shop, so nothing you buy will turn up.

## Six things to take up a mountain

**Press a tag** to see what it does in the shop.

<!-- products: written by scripts/readme.mjs -->
<details>
<summary><picture><img src="./readme/pack-button.svg" height="66" align="middle" alt="Alpine Hiking Pack, $299: Fill your cart"></picture></summary>
<br>

<picture><img src="./readme/pack.svg" width="560" alt="Fill your cart. Pick a size. Change how many. Take things out. 15% GST worked out."></picture>

The cart adds everything up again each time you change it. See [`cart.html`](cart.html).

</details>

<details>
<summary><picture><img src="./readme/sleeping-bag-button.svg" height="66" align="middle" alt="Sleeping Bag, $229: Sleep on it"></picture></summary>
<br>

<picture><img src="./readme/sleeping-bag.svg" width="560" alt="Sleep on it. Close the tab. Have a think. Come back later. Your cart is still there."></picture>

The cart is kept in your browser, so it follows you from page to page and is there next time. That part is in [`js/custom.js`](js/custom.js).

</details>

<details>
<summary><picture><img src="./readme/tent-button.svg" height="66" align="middle" alt="Waterproof Tent, $549: Save on the big stuff"></picture></summary>
<br>

<picture><img src="./readme/tent.svg" width="560" alt="Save on the big stuff. Type ADVENTURE10. 10% off your order. Works at every step. The total updates."></picture>

The coupon box is on the cart, shipping and payment pages.

</details>

<details>
<summary><picture><img src="./readme/rope-button.svg" height="66" align="middle" alt="Climbing Rope, $149: Get caught when you slip"></picture></summary>
<br>

<picture><img src="./readme/rope.svg" width="560" alt="Get caught when you slip. 4 digit NZ postcodes. No expired cards. Neat card numbers. Red means fix it."></picture>

Every field at the checkout says what is wrong in plain words. The checks are in [`js/custom-validation.js`](js/custom-validation.js).

</details>

<details>
<summary><picture><img src="./readme/shoes-button.svg" height="66" align="middle" alt="Trail Running Shoes, $189: Get it fast"></picture></summary>
<br>

<picture><img src="./readme/shoes.svg" width="560" alt="Get it fast. Free over $600. 2 to 5 working days. Or next day for $20. See how far to go."></picture>

Under $600, the cart shows how much more you need for free shipping. See [`shipping.html`](shipping.html).

</details>

<details>
<summary><picture><img src="./readme/jacket-button.svg" height="66" align="middle" alt="Outdoor Jacket, $349: Handle any conditions"></picture></summary>
<br>

<picture><img src="./readme/jacket.svg" width="560" alt="Handle any conditions. Phones to big screens. Menu folds away. Photos load as needed. Back to top button."></picture>

The layout is Bootstrap, with our own colours and styles on top in [`css/custom.css`](css/custom.css).

</details>
<!-- end of products -->

## The track

| | Page | What you do there |
|---|---|---|
| 1 | [Home](index.html) | See the featured gear and flick through the carousel |
| 2 | [Shop](shop.html) | Search, or look through all six things |
| 3 | [Product](product.html) | Pick a size, read the reviews, add it to your cart |
| 4 | [Cart](cart.html) | Change how many, or use a coupon |
| 5 | [Shipping](shipping.html) | Fill in your address and choose how fast |
| 6 | [Payment](payment.html) | Pay by card or PayPal. It's only pretend, so don't use a real card |

## Try it

Download the repo and open `index.html`. There's nothing to install.

It's plain HTML, CSS and JavaScript with Bootstrap. `node scripts/readme.mjs` redraws the pictures on this page, using the names and prices in `js/custom.js`.
