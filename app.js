const app = document.querySelector('#app');
const A = 'assets/';
const phone = '<svg viewBox="0 0 24 30" width="32" height="40" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="4" y="1.5" width="16" height="27" rx="3"/><path d="M9 5h6M11 25h2"/></svg>';
const footerName = 'Child and Family Services of Grand Erie Foundation';
const dots = active => `<nav class="page-dots" aria-label="Introduction pages">${['welcome','stories','coin'].map((p,i)=>`<a href="#${p}" aria-label="Page ${i+1}${i===active?', current page':''}" ${i===active?'aria-current="step"':''}></a>`).join('')}</nav>`;

function homepage() {
  return `<header class="site-header">
    <div class="contact-mini"><span>Phone: <a href="tel:5197174612">519-717-4612</a></span><span>Email: <a href="mailto:giving@cfsge.ca">giving@cfsge.ca</a></span><div class="socials" aria-label="Social media"><a href="https://www.instagram.com/" aria-label="Instagram">◎</a><a href="https://www.facebook.com/" aria-label="Facebook">f</a><a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a></div></div>
    <a class="site-logo" href="#home"><img src="${A}logo.png" alt="Child and Family Services of Grand Erie Foundation"></a>
    <div class="header-tools"><div class="utility"><button id="text-size" aria-label="Increase text size" aria-pressed="false">ᴀ A A</button><form id="site-search" role="search"><input aria-label="Search the website" placeholder="Search"><button aria-label="Search">⌕</button></form><label class="language">English</label></div><a class="button header-donate" href="#connect">DONATE</a><small>Charitable Organization # 88448 7026 RR0001</small></div>
  </header>
  <nav class="site-nav" aria-label="Main navigation"><a href="#about">About Us <span aria-hidden="true">▾</span></a><a href="#about">Friends of the Foundation</a><a href="#about">Partners</a><a href="#campaigns">Campaigns</a><a href="#contact">Contact Us</a></nav>
  <main id="main" tabindex="-1">
    <div class="site-content donate-banner"><a class="button" href="#connect"><img class="donate-icon" src="assets/donate-icon.png" alt=""> Donate Now!</a></div>
    <section class="seasonal-feature" aria-labelledby="seasonal-heading"><div class="site-content feature-grid"><img class="keychain" src="${A}seasonal-keychain.png" alt="Winter 2026 seasonal giving coin keychain; winter projects open now"><div><p class="site-eyebrow">NEW · SEASONAL GIVING</p><h1 id="seasonal-heading">Seasonal Giving</h1><p>One small gift. One visible local impact. Pick a winter project and follow its story.</p><a class="button" href="#connect">See winter projects <span aria-hidden="true">→</span></a></div></div></section>
    <section id="campaigns" class="site-content campaigns" aria-label="Other ways to get involved">
      ${[['Register Now!','The Season of Sharing Toy+ Drive Registration is OPEN!','toy-drive.png'],['Donate Monthly','Your support becomes a steady presence in the lives of children and families.','monthly.png'],['Join our Board',"If you have a heart for community and a head for collaboration, we’d love to hear from you.",'board.png']].map(([title,copy,img])=>`<article class="campaign"><div><h2>${title}</h2><p>${copy}</p><a class="button" href="https://cfsgefoundation.ca/">Click Here!</a></div><img src="${A}${img}" alt="${title} campaign"></article>`).join('')}
    </section>
    <section class="site-content ongoing-needs" aria-label="Ongoing needs"><img src="${A}needs.png" alt="Ongoing needs: shampoo, conditioner, body wash, deodorant, toothpaste, diapers, period products, cleaning products, laundry soap and gift cards. New items can be dropped off daily."></section>
    <section id="about" class="site-content foundation-mission"><p>The CFSGE Foundation, in partnership with our generous community, raises funds and resources to support programs that enhance the safety, well-being, equity, inclusion and confidence of children, youth and families served by <a href="https://cfsge.ca/">Child and Family Services of Grand Erie</a>. We prioritize supporting initiatives aligned with CFSGE’s strategic goals and extend beyond the funding provided by the Ontario Ministry of Children, Community and Social Services.</p><p>Communities Served:<br>Brantford | Brant | Haldimand | Norfolk | Mississaugas of the Credit First Nation</p></section>
    <section class="involvement"><a href="#campaigns">Campaigns</a><a href="#contact">Get Involved</a></section>
  </main>
  <footer id="contact" class="site-footer"><div class="site-content footer-grid"><div><p>The CFSGE Foundation, in partnership with our generous community, raises funds and resources to support programs that enhance the safety, well-being, equity, inclusion and confidence of children, youth and families served by Child and Family Services of Grand Erie.</p><strong>Communities Served</strong><p>Brantford | Brant | Haldimand | Norfolk | Mississaugas of the Credit First Nation</p><strong>Charitable Organization # 88448 7026 RR0001</strong><p class="newsletter">Subscribe to our newsletter “Community Circles”</p></div><div><strong>Address:</strong><p>221 Henry Street PO BOX<br>774 Stn Main<br>Brantford, ON N3T 5R7</p><strong>Email:</strong><p><a href="mailto:giving@cfsge.ca">giving@cfsge.ca</a></p></div><div><strong>Phone:</strong><p><a href="tel:5197174612">519-717-4612</a></p></div></div><div class="copyright"><div class="site-content">Copyright © 2026 · made by Interkom</div></div></footer>`;
}

function connect() {
  return `<div class="connect-page"><header class="connect-header"><a href="#home">CFSGE Foundation</a><span>SEASONAL GIVING</span></header><main id="main" tabindex="-1" class="connect-main"><section class="connect-panel" aria-labelledby="connect-title"><div class="phone-icon">${phone}</div><h1 id="connect-title">Your giving journey,<br>better on your phone.</h1><div class="qr-placeholder"><img src="assets/QRCode.png" alt="Scan this QR code to open Seasonal Giving on your phone"></div><p>Scan the QR code to access on phone</p><div class="continue-section"><a class="button" href="#welcome">Continue on this device <span aria-hidden="true">→</span></a></div></section></main><footer class="connect-footer">${footerName}</footer></div>`;
}

function storyCard() {
  return `<article class="story-card" aria-label="Example community impact story"><img class="story-photo" src="${A}story-photo.jpg" alt="A winter care package with warm gloves and a scarf"><div class="story-copy"><h2>The first boots that fit</h2><blockquote>“He wore his new boots to bed the first night. Now his feet aren’t cold at the bus stop.”</blockquote><p class="attribution">— A mother of two, Brantford</p><p class="story-description">Your gifts paid for 88 sets of boots, coats and hats, each sized at the community centre.</p><div class="audio-example" aria-label="Example voice note, 48 seconds"><span class="play-symbol" aria-hidden="true">▶</span><span class="waveform" aria-hidden="true">${[8,15,10,21,17,24,12,19,14,25,17,10,20,15,22,12,17,9,14,7].map(h=>`<i style="height:${h}px"></i>`).join('')}</span><span>0:48</span></div><div class="story-bottom"><span>✧ AI voice</span><span>Read more →</span></div></div></article>`;
}

function onboarding(route) {
  const welcome = route==='welcome', stories = route==='stories';
  const index = welcome?0:stories?1:2;
  const title = welcome?'Together, we make<br>a lasting impact.':stories?'Hear what<br>your gift did':'Keep the<br>story close';
  const subtitle = stories?'Short stories and voice notes from the families arrive by email. No app, no account needed.':'We’ll provide a free NFC coin keychain. Tap it with your phone to open your project’s stories.';
  return `<main id="main" tabindex="-1" class="onboarding ${route}" aria-labelledby="intro-title"><div class="intro-visual">${welcome?`<img class="welcome-photo" src="${A}welcome-hero.png" alt="Hands gently holding a pink heart">`:stories?storyCard():`<img class="story-coin-hero" src="${A}coin-hero.png" alt="CFSGE Foundation Winter 2026 NFC story coin with a keychain loop">`}</div><section class="intro-sheet">${welcome?`<img class="small-coin" src="${A}coin-winter.png" alt="Winter 2026 coin">`:''}<p class="intro-eyebrow">${welcome?'SEASONAL GIVING':stories?'HOW IT WORKS':'YOUR STORY COIN'}</p><h1 id="intro-title">${title}</h1>${welcome?'':`<p class="intro-description">${subtitle}</p>`}<div class="intro-actions">${dots(index)}${index<2?`<a class="button orange" href="#${welcome?'stories':'coin'}">Next</a>`:'<button class="button orange" id="see-projects">See projects</button>'}</div></section></main>`;
}

const titles={nfc2:"Summer Camp Summer 2027 · CFSGE",nfc:"Season of Sharing Winter 2026 · CFSGE","summer-story":"Summer stories · CFSGE",completed:"Project completed · CFSGE",community:"Community stories · CFSGE","community-notes":"Why neighbours gave · CFSGE",impact:"Stories from families · CFSGE",home:'CFSGE Foundation · Seasonal Giving',connect:'Continue to Seasonal Giving · CFSGE',welcome:'Welcome · Seasonal Giving',stories:'Hear what your gift did · Seasonal Giving',coin:'Your story coin · Seasonal Giving',projects:'Projects · Seasonal Giving',project:'Winter gifts for 120 families · Seasonal Giving',donation:'Choose amount · Seasonal Giving',handoff:'Going to CanadaHelps · Preview',checkout:'CanadaHelps payment · Preview', 'thank-you':'Thank you · Seasonal Giving',gift:'Choose your free NFC coin gift', 'coin-help':'How the coin works · CFSGE',delivery:'Get your gift · CFSGE','pickup-confirmed':'Pickup confirmed · CFSGE','coin-delivery':'Coin on its way · CFSGE'};
function render() {
  clearTimeout(donationTransitionTimer);
  cleanupStories();
  const rawRoute=location.hash.slice(1).trim();
  const requested=/^(nfc|nfc-new-user)$/i.test(rawRoute)?'nfc':(rawRoute||'home');
  if (['about','campaigns','contact'].includes(requested)) {
    if (!document.querySelector('.site-header')) app.innerHTML=homepage();
    document.body.className='home-view';
    requestAnimationFrame(()=>document.getElementById(requested)?.scrollIntoView());
    return;
  }
  const [routeKey, routeOption] = requested.split('/');
  if(routeKey==='summer-story'||routeKey==='completed'||(routeKey==='community'&&routeOption==='completed'))setGivingSeasonMode('summer');
  const route=Object.hasOwn(titles,routeKey)?routeKey:'home';
  document.body.className=['welcome','stories','coin'].includes(route)?'intro-view':`${route}-view`;
  app.innerHTML=route==='nfc2'?nfcSummerUserPage():route==='nfc'?nfcNewUserPage():route==='home'?homepage():route==='connect'?connect():route==='projects'?projectsPage(routeOption):route==='project'?projectDetailPage():donationRoutes.includes(route)?donationPage(route,routeOption):giftRoutes.includes(route)?giftRoutePage(route,routeOption):fulfillmentRoutes.includes(route)?fulfillmentPage(route,routeOption):route==='community'?(givingSeasonMode==='summer'?completedCommunityPage():communityPage()):route==='summer-story'?summerProjectPage(routeOption==='notes'):route==='completed'?completedProjectPage():route==='community-notes'?storyDetailPage(true):route==='impact'?storyDetailPage(false):onboarding(route);
  initProjectInteractions();
  initStoriesInteractions(route,routeOption);
  initSummerInteractions();
  initDonationInteractions(route);
  initGiftInteractions(route,routeOption);
  initFulfillmentInteractions(route);
  document.title=route==='projects'?`${projectSeasons.includes(routeOption) ? routeOption[0].toUpperCase()+routeOption.slice(1) : 'Winter'} projects · Seasonal Giving`:titles[route];
  window.scrollTo(0,0);
  document.querySelector('#main')?.focus({preventScroll:true});
  document.querySelector('#see-projects')?.addEventListener('click',()=>{setGivingSeasonMode('winter');location.hash='projects/winter';});
  document.querySelector('#text-size')?.addEventListener('click',e=>{const active=document.documentElement.classList.toggle('large-text');e.currentTarget.setAttribute('aria-pressed',String(active));});
  document.querySelector('#site-search')?.addEventListener('submit',e=>{e.preventDefault();location.hash='campaigns';});
  const intro=document.querySelector('.onboarding');
  if(intro){let x;intro.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;},{passive:true});intro.addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-x;const order=['welcome','stories','coin'];const i=order.indexOf(route);if(Math.abs(delta)>70){const next=order[i+(delta<0?1:-1)];if(next)location.hash=next;}},{passive:true});}
}
window.addEventListener('hashchange',render);
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,button,dialog'))return;const order=['welcome','stories','coin'];const i=order.indexOf(location.hash.slice(1));if(i>=0&&['ArrowLeft','ArrowRight'].includes(e.key)){const next=order[i+(e.key==='ArrowRight'?1:-1)];if(next)location.hash=next;}});
render();

function nfcNewUserPage(){return '<div class="nfc-entry-app"><main id="main" tabindex="-1" class="nfc-entry-scroll"><img class="nfc-entry-coin" src="assets/nfc-entry-coin.png" alt="Winter 2026 collection coin with winter clothing illustrations"><section class="nfc-entry-sheet" aria-labelledby="nfc-entry-title"><img class="nfc-entry-logo" src="assets/nfc-entry-logo.png" alt="Child and Family Services of Grand Erie Foundation"><p class="nfc-entry-detected">NFC detected</p><p class="nfc-entry-collection">From the coin collection #8</p><h1 id="nfc-entry-title">“Season of Sharing<br>Winter 2026”</h1></section></main><footer class="nfc-entry-footer"><a class="button orange" href="#impact/winter">View Projects</a></footer></div>';}





function nfcSummerUserPage(){return nfcNewUserPage().replace('class="nfc-entry-app"','class="nfc-entry-app nfc-summer-entry"').replace('assets/nfc-entry-coin.png','assets/nfc-entry-summer.png').replace('Winter 2026 collection coin with winter clothing illustrations','Summer 2027 collection coin with camping illustrations').replace('<p class="nfc-entry-collection">From the coin collection #8</p>','').replace('“Season of Sharing<br>Winter 2026”','“Summer Camp<br>Summer 2027”').replace('href="#impact/winter"','href="#summer-story"');}
