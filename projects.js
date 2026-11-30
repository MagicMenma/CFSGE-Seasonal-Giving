let givingSeasonMode='winter';
try{givingSeasonMode=sessionStorage.getItem('giving-season-mode')==='summer'?'summer':'winter';}catch{}
function setGivingSeasonMode(mode){givingSeasonMode=mode;try{sessionStorage.setItem('giving-season-mode',mode);}catch{}}
function seasonalProjectData(key){
  const original=projectData[key];
  if(givingSeasonMode!=='summer')return original;
  if(['winter','games','spring'].includes(key))return {...original,state:'finished',status:'Completed',progress:100,days:'',footer:'All stories read',description:key==='winter'?'Coats, boots and hats funded. Thank you.':key==='games'?'Family games delivered. Thank you.':'Spring essentials funded. Thank you.'};
  if(key==='summer')return {...original,state:'open',status:'Open now',progress:10,days:'43 days left'};
  return {...original,state:'upcoming',status:'Opens Sep 30',progress:0,days:'',footer:'Not taking gifts yet',description:'School supplies and fresh starts for local kids this fall.'};
}
/* Project screens share the same layout and data, so season changes stay consistent. */
const projectSeasons = ['winter', 'spring', 'summer', 'fall'];
const projectData = {
  winter: { title: 'Winter gifts for 120 families', image: 'project-winter.png', alt: 'A family choosing warm winter clothing', status: 'Open now', state: 'open', progress: 73, days: '18 days left', description: 'Coats, boots and hats for local kids this winter.' },
  games: { title: 'Family games night', image: 'project-games.png', alt: 'A family playing a board game together', status: 'Open now', state: 'open', progress: 30, days: '21 days left', description: 'Family games night' },
  spring: { title: 'Spring essentials for 30 kids', image: 'project-spring.png', alt: 'A parent and children enjoying a walk in their raincoats', status: 'Opens Feb 15', state: 'upcoming', description: 'Raincoats, boots and fresh starts for local kids this spring.', footer: 'Not taking gifts yet' },
  summer: { title: 'Send 20 kids to summer camp', image: 'project-summer.png', alt: 'Children and a camp leader around a lakeside campfire', status: 'Opens May 15', state: 'upcoming', description: 'A week of camp, new friends and a last night around the fire.', footer: 'Not taking gifts yet' },
  fall: { title: 'Back-to-school kits', image: 'project-fall.png', alt: 'A child receiving a backpack filled with school supplies', status: 'Finished', state: 'finished', description: '64 of 64 kits delivered before the first bell. Thank you, 58 neighbours.', footer: 'Story complete' }
};
const uiIcon = (name, size = 24) => {
  const paths = {
    projects: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    stories: '<path d="M20.8 4.6c-2.2-2.2-5.6-1.8-7.5.4L12 6.4 10.7 5C8.8 2.8 5.4 2.4 3.2 4.6.8 7 .9 10.5 3.3 13.3L12 22l8.7-8.7c2.4-2.8 2.5-6.3.1-8.7Z"/><path d="m8.2 11.8 2.5 2.5 5.1-5.1"/>',
    back: '<path d="m12 5-7 7 7 7M5 12h15"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
};
function bottomNavigation(season = 'winter', active = 'projects') {
  return `<nav class="bottom-navigation" aria-label="App navigation"><a href="#projects/${season}" ${active==='projects'?'aria-current="page"':''}>${uiIcon('projects')}<span>Projects</span></a><a href="#community${givingSeasonMode==='summer'?'/completed':''}" ${active==='stories'?'aria-current="page"':''}>${uiIcon('stories')}<span>Stories</span></a></nav>`;
}
function statusPill(data) {
  return `<span class="project-status ${data.state}">${data.state === 'open' ? '<i aria-hidden="true"></i>' : uiIcon(data.state === 'finished' ? 'check' : 'clock', 12)}${data.status}</span>`;
}
function projectCard(key) {
  const data = seasonalProjectData(key);
  const target = key === 'winter' ? (givingSeasonMode==='summer'?'href="#completed/winter"':'href="#project/winter"') : `href="#projects/${key === 'games' ? 'winter' : key}" data-project-preview="${key}"`;
  return `<article class="project-card ${data.state}"><a class="project-photo-link" ${target} aria-label="Read about ${data.title}"><img class="project-photo" src="assets/${data.image}" alt="${data.alt}"></a><div class="project-card-content">${statusPill(data)}<h2><a ${target}>${data.title}</a></h2>${(data.state === 'open'||(givingSeasonMode==='summer'&&data.state==='finished')) ? `<div class="compact-progress"><div class="progress-track" role="progressbar" aria-label="${data.title} funding progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${data.progress}"><span style="width:${data.progress}%"></span></div><span>${data.progress}%</span></div>` : `<p class="project-description">${data.description}</p>`}<div class="project-card-footer"><span>${data.days || data.footer}</span><a ${target}>${data.state === 'open' ? 'Give' : 'Read about it'} ${uiIcon('arrow', 18)}</a></div></div></article>`;
}
let previousProjectSeason = 'winter';
function projectsPage(season = 'winter') {
  if (!projectSeasons.includes(season)) season = 'winter';
  const keys = season === 'winter' ? ['winter', 'games'] : [season];
  const previousIndex = projectSeasons.indexOf(previousProjectSeason);
  previousProjectSeason = season;
  return `<div class="mobile-app"><main id="main" tabindex="-1" class="app-scroll" aria-labelledby="projects-heading"><header class="gift-promotion"><button type="button" data-preview="gift" aria-label="Learn about your free CFSGE NFC coin gift"><span><strong>Give &amp; Get A Gift!</strong><small>A new CFSGE NFC coin awaits</small></span><img src="assets/coin-winter.png" alt=""></button></header><div class="projects-content"><h1 id="projects-heading">Give a little,<br>four times a year.</h1><nav class="season-selector" aria-label="Choose a season" style="--previous-season-index:${previousIndex};--season-index:${projectSeasons.indexOf(season)}"><span class="season-highlight" aria-hidden="true"></span>${projectSeasons.map(s => `<a href="#projects/${s}" ${s === season ? 'aria-current="page"' : ''}>${s[0].toUpperCase() + s.slice(1)}</a>`).join('')}</nav><section class="project-list route-enter" aria-label="${season} projects">${keys.map(projectCard).join('')}</section></div></main>${bottomNavigation(season)}</div>`;
}
const winterStory = {
  title: 'The first boots that fit',
  quote: '“He wore his new boots to bed the first night. Now his feet aren’t cold at the bus stop.”',
  attribution: '— A mother of two, Brantford',
  description: 'Your gifts paid for 88 sets of boots, coats and hats, each sized at the community centre.'
};
function communityNotes() {
  return `<div class="community-note"><span class="note-avatar">M</span><div><blockquote>“My kids picked this one. We remember cold mornings.”</blockquote><span>Maya</span></div></div><div class="community-note"><span class="note-avatar anonymous">?</span><div><blockquote>“Paying forward the coat someone gave me years ago.”</blockquote><span>A neighbour</span></div></div>`;
}
function projectDetailPage() {
  const data = projectData.winter;
  return `<div class="mobile-app detail-app"><main id="main" tabindex="-1" class="app-scroll detail-scroll" aria-labelledby="detail-heading"><header class="project-hero"><img src="assets/project-winter.png" alt="${data.alt}"><div class="project-hero-fade"></div><a class="circle-back" href="#projects/winter" aria-label="Back to winter projects">${uiIcon('back', 20)}</a><div class="hero-status">${statusPill(data)}</div></header><section class="detail-heading"><h1 id="detail-heading">${data.title}</h1><p>${data.description}</p></section><section class="fundraising-card" aria-label="Project fundraising"><div class="raised-row"><span>Raised so far</span><strong>73%</strong></div><div class="progress-track" role="progressbar" aria-label="Funding progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="73"><span style="width:73%"></span></div><div class="fundraising-footer"><div class="supporters" aria-label="64 supporters"><span>Y</span><span>M</span><span>J</span><span>A</span><span>R</span><strong>64</strong></div><span class="days-left">${uiIcon('clock', 14)}18 days left</span></div></section><div class="detail-donate"><button class="button orange" type="button" data-donate>Donate to this project</button></div><section class="family-stories" aria-labelledby="family-stories-heading"><h2 id="family-stories-heading">Stories from families</h2><article class="featured-story"><img src="assets/impact-family.jpg" alt="A mother helping her child with winter boots at a bus stop"><div class="featured-story-copy"><h3>${winterStory.title}</h3><blockquote>${winterStory.quote}</blockquote><p class="featured-attribution">${winterStory.attribution}</p><p>${winterStory.description}</p><button type="button" class="text-action" data-preview="story">Read more ${uiIcon('arrow', 18)}</button></div></article></section><section class="neighbours-section" aria-labelledby="neighbours-heading"><h2 id="neighbours-heading">Why neighbours gave</h2><div class="community-notes">${communityNotes()}</div><a class="notes-link" href="#community-notes/winter">See community notes →</a></section></main>${bottomNavigation('winter')}</div>`;
}
function openProjectDialog(type, key) {
  const dialog = document.querySelector('#preview-end');
  const data = key && seasonalProjectData(key);
  let heading, content;
  if (data) {
    heading = data.title;
    content = `<img class="dialog-project-photo" src="assets/${data.image}" alt="${data.alt}">${statusPill(data)}<p>${data.description}</p><p class="dialog-preview-note">${data.state === 'upcoming' ? `${data.status}. Gifts are not being accepted yet.` : data.state === 'finished' ? 'This project is complete. Its full story will be added in the next stage.' : 'The full project detail will be added in the next stage.'}</p>`;
  } else if (type === 'gift') {
    heading = 'A free gift, with our thanks.';
    content = '<img class="dialog-coin" src="assets/coin-winter.png" alt="Winter 2026 NFC coin"><p>Your CFSGE NFC coin keeps your project’s stories close.</p><a class="button orange" href="#coin" data-close-dialog>Discover your story coin</a>';
  } else if (type === 'story') {
    heading = winterStory.title;
    content = `<img class="dialog-project-photo" src="assets/impact-family.jpg" alt="A mother and child at a winter bus stop"><blockquote>${winterStory.quote}</blockquote><p>${winterStory.attribution}</p><p>${winterStory.description}</p>`;
  } else if (type === 'notes') {
    heading = 'Why neighbours gave';
    content = `${communityNotes()}<p class="dialog-preview-note">Two community notes are included in this preview. The full list will be added later.</p>`;
  } else if (type === 'donate') {
    heading = 'Thank you for your generosity.';
    content = '<p>This is a website preview. The donation service will be connected in a later stage.</p><p>No payment is collected here.</p>';
  } else {
    heading = 'Your community stories';
    content = '<p>The Stories list will be added in the next stage. You can already read the featured story in the winter project.</p><a class="button orange" href="#project/winter" data-close-dialog>Read the winter story</a>';
  }
  dialog.innerHTML = `<h2 id="end-heading">${heading}</h2><div class="dialog-body">${content}</div><form method="dialog"><button class="button dialog-close">Close</button></form>`;
  dialog.setAttribute('aria-labelledby', 'end-heading');
  dialog.querySelectorAll('[data-close-dialog]').forEach(link => link.addEventListener('click', () => dialog.close()));
  dialog.showModal();
}
function initProjectInteractions() {
  document.querySelector('[data-donate]')?.addEventListener('click',()=>{donationBackRoute=location.hash;donationProject=location.hash.startsWith('#summer-story')?'summer':'winter';location.hash=donationProject==='summer'?'donation/summer':'donation';});
  document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => { if(button.dataset.preview==='gift'){giftBackRoute=location.hash;const fromProjects=location.hash.startsWith('#projects/');giftHelpReturn=fromProjects?('#projects/'+(givingSeasonMode==='summer'?'summer':'winter')):'#gift';giftHelpBack=location.hash;giftHelpAction=fromProjects?'Got it!':'Continue';location.hash='coin-help/1';}else openProjectDialog(button.dataset.preview); }));
  document.querySelectorAll('[data-project-preview]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); openProjectDialog('project', link.dataset.projectPreview); }));
  const dialog = document.querySelector('#preview-end');
  dialog.onclick = event => { if (event.target === dialog) { const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); } };
}

