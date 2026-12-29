const API_URL = "https://ms-store-miniapp.onrender.com";

const tg = window.Telegram?.WebApp;
let account = null;

if (tg) {
  tg.ready();
  tg.expand();
}

async function loadAccount() {
  const view = document.getElementById("page-view");

  if (!tg || !tg.initData) {
    view.innerHTML = `
      <h3>⚠️ Telegram Login Required</h3>
      <p>Open MS STORE from the Telegram bot.</p>
    `;
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/me`, {
      headers: {
        Authorization: `tma ${tg.initData}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Account unavailable");
    }

    account = data;
    updateWallet();
  } catch (error) {
    view.innerHTML = `
      <h3>⚠️ Connection Error</h3>
      <p>${error.message}</p>
      <button onclick="loadAccount()">Retry</button>
    `;
  }
}

function updateWallet() {
  if (!account) return;

  const usd = Number(account.usd).toFixed(2);
  const bdt = Number(account.bdt).toFixed(2);

  document.querySelector(".welcome").textContent =
    "WELCOME BACK 👋";

  document.querySelector("main > h2").textContent =
    account.name || "MS STORE User";

  document.querySelector(".wallet h1").textContent =
    "$" + usd;

  document.querySelector(".balances").innerHTML = `
    <div>🇺🇸 USD <b>$${usd}</b></div>
    <div>🇧🇩 BDT <b>৳${bdt}</b></div>
  `;
}

function show(page) {
  const view = document.getElementById("page-view");

  const usd = account ? Number(account.usd).toFixed(2) : "0.00";
  const bdt = account ? Number(account.bdt).toFixed(2) : "0.00";

  const pages = {
    Home: `<h2>🏠 Welcome to MS STORE</h2><p>Your dashboard is ready.</p>`,

    Wallet: `
      <h2>💰 My Wallet</h2>
      <p>USD Balance: $${usd}</p>
      <p>BDT Balance: ৳${bdt}</p>
      <p>Account balance from server.</p>
    `,

    Exchange: `
      <h2>💱 Exchange</h2>
      <p>Exchange feature is not connected.</p>
    `,

    Tasks: `
      <h2>📋 Tasks</h2>
      <p>No active tasks available.</p>
    `,

    "Watch Ads": `
      <h2>📺 Watch Ads</h2>
      <p>Real advertisements are not connected.</p>
    `,

    Referral: `
      <h2>👥 Referral</h2>
      <p>Referral tracking is not connected.</p>
    `,

    Withdraw: `
      <h2>💸 Withdraw</h2>
      <p>Withdrawal feature is not connected.</p>
    `,

    Profile: `
      <h2>👤 My Profile</h2>
      <p>Name: ${account?.name || "Telegram User"}</p>
      <p>Account: Telegram</p>
    `
  };

  view.innerHTML = pages[page] || pages.Home;
  view.scrollIntoView({ behavior: "smooth" });
}

loadAccount();
