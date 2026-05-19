# TODO - Payment Gateway Implementation

## Plan Summary
- Build a realistic frontend payment gateway simulation for GalaxyTop
- Generate unique payment codes per method (VA, Minimarket, E-Wallet, QRIS, Pulsa)
- Add 24h countdown timer & transaction status tracking
- Save orders to localStorage with history page
- Update modal flow: Step 4 becomes payment instruction page

## Steps

### 1. Update index.html
- [ ] Add "Cek Pesanan" section for order history
- [ ] Restructure modal step-4 to show payment instructions
- [ ] Add payment instruction overlay/modal

### 2. Update script.js
- [ ] Add PAYMENT_METHODS config with specific codes/instructions per method
- [ ] Add generateOrderId(), generateVANumber(), generatePayCode() helpers
- [ ] Add startPayment() to initiate order & show instructions
- [ ] Add checkPaymentStatus() simulation
- [ ] Add cancelOrder() functionality
- [ ] Add localStorage order persistence
- [ ] Update processPayment() to show instructions instead of instant success
- [ ] Add renderOrderHistory() for Cek Pesanan section

### 3. Update styles.css
- [ ] Add payment instruction card styles
- [ ] Add countdown timer styles
- [ ] Add status badge styles (pending, processing, success, cancelled)
- [ ] Add order history table/card styles
- [ ] Add copy-to-clipboard button styles

### 4. Testing
- [ ] Test order flow end-to-end
- [ ] Test localStorage persistence
- [ ] Test responsive on mobile

