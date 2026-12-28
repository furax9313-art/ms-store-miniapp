function show(page) {
  const view = document.getElementById('page-view');

  const pages = {
    Home: `
      <h2>🏠 Welcome to MS STORE</h2>
      <p>Your dashboard is ready.</p>
    `,

    Wallet: `
      <h2>💰 My Wallet</h2>
      <div class="wallet">
        <p>USD Balance</p>
        <h2>$0.00</h2>
        <p>BDT Balance</p>
        <h2>৳0.00</h2>
      </div>
      <p>Demo balance. Live account connection is not active.</p>
    `,

    Exchange: `
      <h2>💱 Exchange</h2>
      <p>Demo exchange rate: 1 USD = ৳120</p>
      <p>Live exchange is not connected yet.</p>
    `,

    Tasks: `
      <h2>📋 Tasks</h2>
      <p>No active tasks available.</p>
      <p>New tasks will appear here.</p>
    `,

    'Watch Ads': `
      <h2>📺 Watch Ads</h2>
      <p>Daily Limit: 15 Ads</p>
      <p>Watched Ads: 0 / 15</p>
      <p>Today's Earnings: ৳0.00</p>
      <button onclick="alert('Real advertisements are not connected yet.')">
        ▶ Watch Ad
      </button>
      <p>Demo only. No real ads or earnings.</p>
    `,

    Referral: `
      <h2>👥 Referral</h2>
      <p>Your Referral Code</p>
      <h3>MS-DEMO</h3>
      <p>Referral tracking is not connected yet.</p>
    `,

    Withdraw: `
      <h2>💸 Withdraw</h2>
      <p>Withdrawal requests are not connected yet.</p>
      <p>No real payment can be made from this demo.</p>
    `,

    Profile: `
      <h2>👤 My Profile</h2>
      <p>Name: Sunny Boss</p>
      <p>Account: Demo</p>
      <p>Status: Not verified</p>
    `
  };

  view.innerHTML = pages[page] || pages.Home;
  view.scrollIntoView({ behavior: 'smooth' });
}
