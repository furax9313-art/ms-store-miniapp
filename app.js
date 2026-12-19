
function show(page) {
  const view = document.getElementById('page-view');

  if (page === 'Watch Ads') {
    view.innerHTML = `
      <section style="background:#202020;padding:22px;border:1px solid #c9a43b;border-radius:18px;margin-top:25px;">
        <h2 style="color:#f5c84c;">📺 Watch Ads</h2>
        <p>Daily Limit: 15 Ads</p>
        <p>Watched Ads: 0 / 15</p>
        <p>Today's Earnings: Not available</p>
        <button onclick="alert('Real advertisements are not connected yet.')"
        style="width:100%;padding:16px;background:#d6ad3b;color:#111;border:0;border-radius:12px;font-weight:bold;">
        ▶ Watch Ad
        </button>
        <p style="color:#aaa;font-size:13px;">Demo page. No real ads or earnings yet.</p>
        <button onclick="show('Home')" style="padding:12px;margin-top:12px;">← Back Home</button>
      </section>`;
    view.scrollIntoView({behavior:'smooth'});
  } else {
    view.innerHTML = '';
    if (page !== 'Home') alert(page + ' section will be connected later.');
  }
}
