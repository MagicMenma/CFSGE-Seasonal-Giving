/* Prototype only: no payment or personal data is submitted to a service. */
let donationAmount = 0;
let donationProject='winter';
let donationBackRoute='#project/winter';
let donationHideName = true;
let donationTransitionTimer;
const donationRoutes = ['donation', 'handoff', 'checkout', 'thank-you'];
const formatDonation = value => new Intl.NumberFormat('en-CA', { maximumFractionDigits: 2 }).format(value);
function donationHeader() {
  return `<header class="donation-header"><a class="donation-back" href="${donationBackRoute}" aria-label="Back to project">${uiIcon('back',20)}</a><h1>Donation</h1></header>`;
}
function chooseAmountPage(option) {
  if(option==='summer')donationProject='summer';
  else if(!option)donationProject='winter';
  if (option === 'selected' && !donationAmount) donationAmount = 30;
  return `<div class="donation-app"><main id="main" tabindex="-1" class="amount-screen" aria-labelledby="amount-heading">${donationHeader()}<section class="donation-project-summary" aria-label="Your selected project"><img src="assets/${projectData[donationProject].image}" alt="${projectData[donationProject].alt}"><div><h2>${projectData[donationProject].title}</h2><p>${donationProject==='summer'?'10% funded':'88 of 120 gifts funded'}</p></div></section><form id="amount-form" class="amount-form" novalidate><h2 id="amount-heading">How much would you like to give?</h2><fieldset class="amount-options"><legend class="visually-hidden">Choose a donation amount in Canadian dollars</legend>${[15,20,30,50].map(amount => `<label class="amount-option"><input type="radio" name="amount" value="${amount}" ${donationAmount === amount ? 'checked' : ''}><span>$${amount}</span></label>`).join('')}</fieldset><label class="custom-label" for="custom-amount">Or enter your own amount</label><div class="custom-amount"><span aria-hidden="true">$</span><input id="custom-amount" name="customAmount" type="text" inputmode="decimal" autocomplete="off" aria-describedby="amount-error" placeholder="Other amount (min. $15)" value="${donationAmount && ![15,20,30,50].includes(donationAmount) ? donationAmount : ''}"></div><p id="amount-error" class="amount-error" aria-live="polite"></p><div class="amount-bottom"><p>Secure payment by CanadaHelps</p><button class="button orange" id="amount-continue" type="submit" ${donationAmount < 15 ? 'disabled' : ''}>${donationAmount >= 15 ? 'Continue · $' + formatDonation(donationAmount) : 'Continue'}</button></div></form></main></div>`;
}
function handoffPage() {
  return `<div class="donation-app"><main id="main" tabindex="-1" class="handoff-screen" aria-labelledby="handoff-heading"><div class="handoff-spinner" role="status" aria-label="Preparing payment preview"></div><h1 id="handoff-heading">You’re going to CanadaHelps<br>to pay securely</h1><p>CanadaHelps processes the payment and emails your tax receipt. You’ll come straight back here when it’s done.</p><span class="payment-demo-note">Prototype preview · No external payment is opened</span><a class="handoff-cancel" href="#donation">Back to donation</a></main></div>`;
}
function checkoutPreviewPage() {
  const amount = donationAmount >= 15 ? donationAmount : 30;
  return `<div class="donation-app checkout-app"><header class="checkout-header"><div><strong>CanadaHelps</strong><span>${uiIcon('check',12)} Payment page preview</span></div><a href="#donation" aria-label="Close payment preview">×</a></header><div class="checkout-info">Demo only — no payment is collected and no receipt is sent.</div><main id="main" tabindex="-1" class="checkout-content" aria-labelledby="checkout-heading"><p class="checkout-eyebrow">You are donating to</p><h1 id="checkout-heading">Child and Family Services of Grand Erie Foundation</h1><p class="checkout-designation">Designated to: ${projectData[donationProject].title}</p><form id="payment-preview-form"><label>Donation amount<input aria-label="Donation amount" value="$${amount.toFixed(2)}" readonly></label><label>Email for your tax receipt<input aria-label="Email for your tax receipt" value="you@example.com" readonly aria-describedby="payment-demo-explanation"></label><label>Card number<input aria-label="Card number" value="•••• •••• •••• ••••" disabled></label><div class="payment-field-row"><label>Expiry<input aria-label="Expiry" value="MM / YY" disabled></label><label>CVC<input aria-label="CVC" value="•••" disabled></label></div><p class="checkout-receipt" id="payment-demo-explanation">This is a prototype. Payment fields are examples only; no real card or email details are needed.</p><button class="button checkout-complete" type="submit">Complete secure donation</button></form></main></div>`;
}
function thankYouPage() {
  return `<div class="donation-app thank-you-app"><main id="main" tabindex="-1" class="thank-you-screen" aria-labelledby="thank-you-heading"><section class="thank-envelope"><img class="envelope-art" src="assets/thank-envelope.png" alt=""><img class="thank-badge" src="assets/thank-badge.png" alt="Thank you so much — Winter gifts for 120 families"><div class="thank-letter"><h1 id="thank-you-heading">Thank you, Diana!</h1><p>You helped fund Winter gifts<br>for 120 families.</p><div class="honour-setting"><div><label for="hide-honour-name">Hide my name on the Honour List</label><p>Your gift still counts — only your name is hidden.</p></div><input id="hide-honour-name" type="checkbox" role="switch" ${donationHideName ? 'checked' : ''}></div></div></section><nav class="share-options" aria-label="Share Seasonal Giving">${[['Instagram','IG'],['Facebook','f'],['X','X']].map(([name,symbol])=>`<button type="button" data-share="${name}" aria-label="Share on ${name}"><span><img src="assets/social-${name.toLowerCase()}.svg" width="24" height="24" alt=""></span><small>${name}</small></button>`).join('')}</nav><p class="share-feedback" id="share-feedback" role="status"></p><div class="thank-actions"><a class="button orange" href="#projects/winter">Continue</a><button class="button gift-outline" type="button" data-preview="gift">Get Free Gift - CFSGE NFC Coin</button><p>No account needed — we’ll email your story updates.</p></div></main></div>`;
}
function donationPage(route, option) {
  return route === 'donation' ? chooseAmountPage(option) : route === 'handoff' ? handoffPage() : route === 'checkout' ? checkoutPreviewPage() : thankYouPage();
}
function updateAmountControls(value, custom = false) {
  const valid = Number.isFinite(value) && value >= 15;
  donationAmount = valid ? Math.round(value * 100) / 100 : 0;
  const button = document.querySelector('#amount-continue');
  button.disabled = !valid;
  button.textContent = valid ? 'Continue · $' + formatDonation(donationAmount) : 'Continue';
  const error = document.querySelector('#amount-error');
  error.textContent = custom && !valid && document.querySelector('#custom-amount').value ? 'Please enter an amount of at least $15.' : '';
  document.querySelector('#custom-amount').setAttribute('aria-invalid', String(Boolean(error.textContent)));
}
function initDonationInteractions(route) {
  clearTimeout(donationTransitionTimer);
  if (route === 'donation') {
    document.querySelectorAll('input[name="amount"]').forEach(input => input.addEventListener('change', () => {
      document.querySelector('#custom-amount').value = '';
      updateAmountControls(Number(input.value));
      if (location.hash !== '#donation/selected') history.replaceState(null, '', '#donation/selected');
    }));
    const custom = document.querySelector('#custom-amount');
    custom.addEventListener('input', () => {
      document.querySelectorAll('input[name="amount"]').forEach(input => { input.checked = false; });
      const normalized = custom.value.trim();
      const value = /^\d+(?:\.\d{0,2})?$/.test(normalized) ? Number(normalized) : NaN;
      updateAmountControls(value, true);
    });
    document.querySelector('#amount-form').addEventListener('submit', event => { event.preventDefault(); if (donationAmount >= 15) location.hash = 'handoff'; });
  }
  if (route === 'handoff') donationTransitionTimer = setTimeout(() => { if (location.hash === '#handoff') location.hash = 'checkout'; }, 1000);
  if (route === 'checkout') document.querySelector('#payment-preview-form').addEventListener('submit', event => { event.preventDefault(); location.hash = 'thank-you'; });
  if (route === 'thank-you') {
    document.querySelector('#hide-honour-name').addEventListener('change', event => { donationHideName = event.target.checked; });
    document.querySelectorAll('[data-share]').forEach(button => button.addEventListener('click', async () => {
      const url = new URL(location.href); url.hash = 'projects/winter';
      const feedback = document.querySelector('#share-feedback');
      if (url.protocol === 'file:') { feedback.textContent = 'Open the published website to share its public link.'; return; }
      try {
        if (navigator.share) await navigator.share({ title: 'CFSGE Seasonal Giving', text: 'Explore local community projects with CFSGE.', url: url.href });
        else { await navigator.clipboard.writeText(url.href); feedback.textContent = `Link copied — ready to share on ${button.dataset.share}.`; }
      } catch (error) { if (error.name !== 'AbortError') feedback.textContent = 'You can copy the website address from your browser to share it.'; }
    }));
  }
}

