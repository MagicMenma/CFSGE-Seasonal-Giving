let giftSize = '';
let giftBackRoute = '#thank-you';
let giftHelpReturn = '#gift';
let giftHelpBack = '#gift';
const giftRoutes = ['gift', 'coin-help'];
const giftHelpIcon = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></svg>';
function giftPage(option) {
  giftSize = ['loonie','quarter'].includes(option) ? option : '';
  const name = giftSize === 'quarter' ? 'Quarter' : 'Loonie';
  return `<div class="gift-app"><main id="main" tabindex="-1" class="gift-screen" aria-labelledby="gift-heading"><header class="gift-navigation"><a class="gift-back" href="${giftBackRoute}" aria-label="Back">${uiIcon('back',20)}</a><a class="gift-help" href="#coin-help/1" aria-label="How the NFC coin works">${giftHelpIcon}</a></header><h1 id="gift-heading">Choose your<br>free NFC coin gift</h1><section class="gift-hero" aria-label="Your free NFC coin"><img src="assets/gift-coin.png" alt="Winter 2026 CFSGE NFC coin" class="gift-half-coin"><div class="gift-introduction"><span class="gift-free-tag">FREE &amp; FREE SHIPPING</span><p>Keep a piece of Grand Erie with you.<br><br>Tap the coin with your phone to explore the community milestones you help make possible.</p></div></section><section class="gift-sizes"><h2 id="gift-size-heading">Choose a size</h2><div class="gift-size-options" role="radiogroup" aria-labelledby="gift-size-heading"><label class="gift-size-option loonie ${giftSize === 'quarter' ? 'not-selected' : ''}"><input type="radio" name="coinSize" value="loonie" ${giftSize === 'loonie' ? 'checked' : ''}><span class="gift-size-surface"><strong>Loonie Size</strong><small>(Recommended)</small><img src="assets/loonie.png" alt=""></span></label><label class="gift-size-option quarter ${giftSize === 'loonie' ? 'not-selected' : ''}"><input type="radio" name="coinSize" value="quarter" ${giftSize === 'quarter' ? 'checked' : ''}><span class="gift-size-surface"><strong>Quarter<br>Size</strong></span></label></div></section><div class="gift-actions"><button class="button orange" type="button" id="gift-next" ${giftSize ? '' : 'disabled'}>${giftSize ? `Next step with ${name} Size coin` : 'Send me the coin'}</button><a class="button gift-skip" href="#projects/winter">${giftSize ? 'No thanks, skip the gift' : 'No thanks, skip the coin'}</a></div></main></div>`;
}
const coinGuides = [
  {eyebrow:'FOR EVERY FRIEND OF CFSGE',title:'A free gift,<br>with our thanks.',image:'guide-gift.png',alt:'CFSGE offering a thank-you gift to a Friend',body:['As a thank-you for your generosity, your NFC coin is a free gift from us to you.']},
  {eyebrow:'01 / STAY CONNECTED',title:'Tap it any time to open<br>a project’s story.',image:'guide-tap.png',alt:'Holding an NFC coin near the back of a phone',body:['Hold your coin near the back of your phone. Tap the notification to see the difference your gift is making.','Move the coin slowly if needed. The NFC reader location varies by phone.']},
  {eyebrow:'02 / EVERYDAY CONVENIENCE',title:'Small coin.<br>Everyday convenience.',image:'guide-cart.png',alt:'Inserting a coin into a shopping cart coin slot',body:['Insert your coin into a compatible shopping cart’s coin slot to unlock it. Return the cart to get your coin back.','Choose a slot that matches your coin’s size. It should slide in easily.']}
];
function coinHelpPage(option) {
  const step = Math.min(3,Math.max(1,Number(option)||1));
  const guide = coinGuides[step-1];
  return `<div class="gift-guide-app"><main id="main" tabindex="-1" class="guide-scroll" aria-labelledby="guide-title"><header class="guide-header"><a class="gift-back" href="${step===1 ? giftHelpBack : '#coin-help/'+(step-1)}" aria-label="${step===1 ? (giftHelpBack.startsWith('#gift') ? 'Back to coin size selection' : 'Back to thank you') : 'Previous guide page'}">${uiIcon('back',20)}</a><span>Your CFSGE NFC coin</span></header><section class="guide-content route-enter"><p class="guide-eyebrow">${guide.eyebrow}</p><h1 id="guide-title">${guide.title}</h1><img class="guide-image ${step===1?'wide':'square'}" src="assets/${guide.image}" alt="${guide.alt}"><div class="guide-copy">${guide.body.map(p=>`<p>${p}</p>`).join('')}</div></section></main>${step===3 ? `<footer class="guide-bottom-action"><a class="button orange" href="${giftHelpReturn}">Continue</a></footer>` : `<nav class="guide-pagination" aria-label="How the coin works pages">${coinGuides.map((g,i)=>`<a href="#coin-help/${i+1}" aria-label="Guide page ${i+1}: ${g.eyebrow}" ${i+1===step?'aria-current="step"':''}><span></span></a>`).join('')}</nav>`}</div>`;
}
function giftRoutePage(route, option) { return route === 'gift' ? giftPage(option) : coinHelpPage(option); }
function initGiftInteractions(route, option) {
  if (route === 'gift') {
    document.querySelector('.gift-help').addEventListener('click',()=>{giftHelpReturn=location.hash;giftHelpBack=location.hash;});
    document.querySelectorAll('input[name="coinSize"]').forEach(input=>input.addEventListener('change',()=>{location.hash='gift/'+input.value;}));
    document.querySelector('#gift-next').addEventListener('click',()=>{
      if(!giftSize)return;
      const dialog=document.querySelector('#preview-end');
      const size=giftSize==='loonie'?'Loonie':'Quarter';
      dialog.innerHTML=`<h2 id="end-heading">${size} Size selected</h2><p>Your coin size is ready for the next step. Delivery and office pickup will be added in the next stage.</p><form method="dialog"><button class="button orange">Back to your coin</button></form>`;
      dialog.showModal();
    });
  }
  if (route === 'coin-help') {
    const page=document.querySelector('.guide-scroll');let startX=0;
    page.addEventListener('touchstart',event=>{startX=event.changedTouches[0].clientX;},{passive:true});
    page.addEventListener('touchend',event=>{const delta=event.changedTouches[0].clientX-startX;const step=Number(option)||1;const next=step+(delta<0?1:-1);if(Math.abs(delta)>70&&next>=1&&next<=3)location.hash='coin-help/'+next;},{passive:true});
  }
}
